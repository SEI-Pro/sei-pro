/**
 * Uma página no visualizador de chancela: canvas pdf.js + camada interativa
 * onde o usuário seleciona, arrasta e redimensiona textos e imagens.
 *
 * Segue os mesmos cuidados de memória e cancelamento de `paginaTarjar.ts`:
 * - libera o bitmap (`canvas.width = canvas.height = 0`) ao sair da tela;
 * - cancela render anterior quando o zoom muda;
 * - congela reconstrução do overlay durante drag/resize para nunca perder
 *   `setPointerCapture`.
 */

import {
  rgbParaHex,
  type ElementoChancela,
} from "@/lib/ferramentas/chancelar";
import { el, limpar } from "@/ui/dom";

export interface DimensaoPaginaChancela {
  larguraExibida: number;
  alturaExibida: number;
}

export interface OpcoesPaginaChancela {
  numero: number;
  dimensao: DimensaoPaginaChancela;
  escala: number;
  renderizar(
    numero: number,
    canvas: HTMLCanvasElement,
    escala: number,
  ): { promessa: Promise<void>; cancelar(): void };
  urlDaImagem(id: string): string | null;
  aoSelecionar(id: string | null): void;
  aoMover(id: string, xFrac: number, yFrac: number): void;
  aoRedimensionarImagem(id: string, larguraPt: number, alturaPt: number): void;
  aoRedimensionarTexto(id: string, tamanhoFonte: number): void;
  aoRemover(id: string): void;
  aoFalhar?(erro: unknown): void;
}

export interface PaginaChancela {
  raiz: HTMLElement;
  numero: number;
  renderizar(): void;
  liberar(): void;
  definirEscala(escala: number): void;
  sincronizarElementos(elementos: ElementoChancela[], selecionadoId: string | null): void;
  destruir(): void;
}

function limitar(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function criarPaginaChancela(opcoes: OpcoesPaginaChancela): PaginaChancela {
  const {
    numero,
    dimensao,
    renderizar,
    urlDaImagem,
    aoSelecionar,
    aoMover,
    aoRedimensionarImagem,
    aoRedimensionarTexto,
    aoRemover,
    aoFalhar,
  } = opcoes;

  let escala = opcoes.escala;
  let desenhada = false;
  let renderEmCurso: { cancelar(): void } | null = null;
  let congelado = false;
  let elementosAtuais: ElementoChancela[] = [];
  let selecionadoAtual: string | null = null;

  const canvas = el("canvas", { "aria-hidden": "true" });
  const camada = el("div", { class: "chancela-camada" });
  const seloPagina = el("span", { class: "chancela-numero" }, `Página ${numero}`);

  const raiz = el(
    "div",
    {
      class: "chancela-pagina",
      dataset: { pagina: String(numero) },
      onpointerdown: (ev: PointerEvent) => {
        if (ev.target === raiz || ev.target === canvas || ev.target === camada) {
          aoSelecionar(null);
        }
      },
    },
    canvas,
    camada,
    seloPagina,
  );

  aplicarDimensao();

  function aplicarDimensao() {
    raiz.style.width = `${dimensao.larguraExibida * escala}px`;
    raiz.style.height = `${dimensao.alturaExibida * escala}px`;
  }

  function renderizarAgora() {
    if (desenhada) return;
    renderEmCurso?.cancelar();
    const tarefa = renderizar(numero, canvas, escala);
    renderEmCurso = tarefa;
    void tarefa.promessa
      .then(() => {
        desenhada = true;
        renderEmCurso = null;
      })
      .catch((e: unknown) => {
        renderEmCurso = null;
        const nome = (e as { name?: string })?.name ?? "";
        if (nome === "RenderingCancelledException" || nome === "AbortException") return;
        aoFalhar?.(e);
      });
  }

  function liberar() {
    renderEmCurso?.cancelar();
    renderEmCurso = null;
    desenhada = false;
    canvas.width = 0;
    canvas.height = 0;
  }

  function iniciarArrasto(
    ev: PointerEvent,
    item: ElementoChancela,
    no: HTMLElement,
  ) {
    if (ev.button !== 0) return;
    ev.stopPropagation();
    ev.preventDefault();

    if (selecionadoAtual !== item.id) {
      selecionadoAtual = item.id;
      aoSelecionar(item.id);
    }

    const ret = raiz.getBoundingClientRect();
    if (!(ret.width > 0) || !(ret.height > 0)) return;

    const inicioX = ev.clientX;
    const inicioY = ev.clientY;
    const xBase = item.xFrac;
    const yBase = item.yFrac;
    let xAtual = xBase;
    let yAtual = yBase;
    let moveu = false;

    congelado = true;
    no.setPointerCapture(ev.pointerId);

    const aoPointerMove = (e: PointerEvent) => {
      const dx = (e.clientX - inicioX) / ret.width;
      const dy = (e.clientY - inicioY) / ret.height;
      if (Math.abs(e.clientX - inicioX) > 2 || Math.abs(e.clientY - inicioY) > 2) {
        moveu = true;
      }
      xAtual = limitar(xBase + dx, 0, 0.98);
      yAtual = limitar(yBase + dy, 0, 0.98);
      no.style.left = `${xAtual * 100}%`;
      no.style.top = `${yAtual * 100}%`;
    };

    const encerrar = (e: PointerEvent) => {
      no.removeEventListener("pointermove", aoPointerMove);
      no.removeEventListener("pointerup", encerrar);
      no.removeEventListener("pointercancel", encerrar);
      if (no.hasPointerCapture(e.pointerId)) no.releasePointerCapture(e.pointerId);
      congelado = false;
      if (moveu) {
        aoMover(item.id, xAtual, yAtual);
      } else {
        sincronizarElementos(elementosAtuais, selecionadoAtual);
      }
    };

    no.addEventListener("pointermove", aoPointerMove);
    no.addEventListener("pointerup", encerrar);
    no.addEventListener("pointercancel", encerrar);
  }

  function iniciarRedimensionar(
    ev: PointerEvent,
    item: ElementoChancela,
    no: HTMLElement,
    alca: HTMLElement,
  ) {
    if (ev.button !== 0) return;
    ev.stopPropagation();
    ev.preventDefault();

    const inicioX = ev.clientX;
    congelado = true;
    alca.setPointerCapture(ev.pointerId);

    if (item.tipo === "imagem") {
      const razao = item.alturaPt / Math.max(1, item.larguraPt);
      const larguraBase = item.larguraPt;
      let larguraNova = larguraBase;
      let alturaNova = item.alturaPt;
      const imgNo = no.querySelector<HTMLElement>(".chancela-imagem");

      const aoPointerMove = (e: PointerEvent) => {
        const deltaPt = (e.clientX - inicioX) / Math.max(0.1, escala);
        larguraNova = Math.round(limitar(larguraBase + deltaPt, 16, dimensao.larguraExibida));
        alturaNova = Math.round(larguraNova * razao);
        if (imgNo) {
          imgNo.style.width = `${larguraNova * escala}px`;
          imgNo.style.height = `${alturaNova * escala}px`;
        }
      };

      const encerrar = (e: PointerEvent) => {
        alca.removeEventListener("pointermove", aoPointerMove);
        alca.removeEventListener("pointerup", encerrar);
        alca.removeEventListener("pointercancel", encerrar);
        if (alca.hasPointerCapture(e.pointerId)) alca.releasePointerCapture(e.pointerId);
        congelado = false;
        aoRedimensionarImagem(item.id, larguraNova, alturaNova);
      };

      alca.addEventListener("pointermove", aoPointerMove);
      alca.addEventListener("pointerup", encerrar);
      alca.addEventListener("pointercancel", encerrar);
    } else {
      const fonteBase = item.tamanhoFonte;
      let fonteNova = fonteBase;
      const txtNo = no.querySelector<HTMLElement>(".chancela-texto");

      const aoPointerMove = (e: PointerEvent) => {
        const delta = (e.clientX - inicioX) / Math.max(4, 6 * escala);
        fonteNova = Math.round(limitar(fonteBase + delta, 6, 72));
        if (txtNo) txtNo.style.fontSize = `${fonteNova * escala}px`;
      };

      const encerrar = (e: PointerEvent) => {
        alca.removeEventListener("pointermove", aoPointerMove);
        alca.removeEventListener("pointerup", encerrar);
        alca.removeEventListener("pointercancel", encerrar);
        if (alca.hasPointerCapture(e.pointerId)) alca.releasePointerCapture(e.pointerId);
        congelado = false;
        aoRedimensionarTexto(item.id, fonteNova);
      };

      alca.addEventListener("pointermove", aoPointerMove);
      alca.addEventListener("pointerup", encerrar);
      alca.addEventListener("pointercancel", encerrar);
    }
  }

  function aoTeclarNoItem(ev: KeyboardEvent, item: ElementoChancela) {
    const passoPt = ev.shiftKey ? 10 : 1;
    const dx = passoPt / Math.max(1, dimensao.larguraExibida);
    const dy = passoPt / Math.max(1, dimensao.alturaExibida);
    if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      aoMover(item.id, limitar(item.xFrac - dx, 0, 0.98), item.yFrac);
    } else if (ev.key === "ArrowRight") {
      ev.preventDefault();
      aoMover(item.id, limitar(item.xFrac + dx, 0, 0.98), item.yFrac);
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      aoMover(item.id, item.xFrac, limitar(item.yFrac - dy, 0, 0.98));
    } else if (ev.key === "ArrowDown") {
      ev.preventDefault();
      aoMover(item.id, item.xFrac, limitar(item.yFrac + dy, 0, 0.98));
    } else if (ev.key === "Delete" || ev.key === "Backspace") {
      ev.preventDefault();
      aoRemover(item.id);
    }
  }

  function sincronizarElementos(elementos: ElementoChancela[], selecionadoId: string | null) {
    elementosAtuais = elementos;
    selecionadoAtual = selecionadoId;
    if (congelado) return;

    limpar(camada);
    for (const item of elementos) {
      const selecionado = item.id === selecionadoId;
      let conteudo: HTMLElement;

      if (item.tipo === "texto") {
        const textoExibido = item.texto.trim() ? item.texto : "(texto vazio)";
        conteudo = el(
          "div",
          {
            class: item.fundoBranco ? "chancela-texto chancela-texto--fundo" : "chancela-texto",
            estilo: {
              fontSize: `${item.tamanhoFonte * escala}px`,
              fontWeight: item.negrito ? "700" : "400",
              color: rgbParaHex(item.cor),
              opacity: String(item.opacidade),
              padding: item.fundoBranco ? `${3 * escala}px` : "0",
            },
          },
          textoExibido,
        );
      } else {
        const url = urlDaImagem(item.id);
        conteudo = el("img", {
          class: "chancela-imagem",
          src: url ?? "",
          alt: item.nomeImagem,
          draggable: false,
          estilo: {
            width: `${item.larguraPt * escala}px`,
            height: `${item.alturaPt * escala}px`,
            opacity: String(item.opacidade),
          },
        });
      }

      const no = el(
        "div",
        {
          class: selecionado ? "chancela-item chancela-item--selecionado" : "chancela-item",
          tabindex: "0",
          role: "button",
          "aria-label":
            item.tipo === "texto"
              ? `Texto na página ${numero}: ${item.texto.slice(0, 40)}`
              : `Imagem na página ${numero}: ${item.nomeImagem}`,
          dataset: { item: item.id },
          estilo: {
            left: `${item.xFrac * 100}%`,
            top: `${item.yFrac * 100}%`,
            transform: item.rotacao ? `rotate(${item.rotacao}deg)` : "none",
          },
          onkeydown: (ev: KeyboardEvent) => aoTeclarNoItem(ev, item),
        },
        conteudo,
      );

      no.addEventListener("pointerdown", (ev) => iniciarArrasto(ev, item, no));

      if (selecionado) {
        const alca = el("span", {
          class: "chancela-alca",
          title: "Arraste para redimensionar",
          "aria-hidden": "true",
        });
        alca.addEventListener("pointerdown", (ev) => iniciarRedimensionar(ev, item, no, alca));
        no.appendChild(alca);
      }

      camada.appendChild(no);
    }
  }

  return {
    raiz,
    numero,
    renderizar: renderizarAgora,
    liberar,
    definirEscala(nova: number) {
      if (nova === escala) return;
      escala = nova;
      desenhada = false;
      aplicarDimensao();
      sincronizarElementos(elementosAtuais, selecionadoAtual);
      if (canvas.width > 0) renderizarAgora();
    },
    sincronizarElementos,
    destruir() {
      liberar();
    },
  };
}
