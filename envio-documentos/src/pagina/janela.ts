/**
 * A janela de envio: um `dialog.spro-dialogo` no documento de topo (o quadro da árvore é estreito demais). Três
 * momentos na mesma janela: preparar (lista de arquivos, ordem, processos a confirmar), enviar (progresso por arquivo,
 * pergunta de tipo) e resultado. Só a vista: quem envia é o `executar` que o chamador passa. Todo texto entra por
 * `h()` (nunca como HTML). Sem botão Cancelar na preparação (o X e o Esc fecham); enquanto envia, o X e o Esc ficam
 * travados e o botão "Interromper" para depois do arquivo em andamento.
 */
import { h, icone } from "@comum/ui/dom";
import type { SerieExterna } from "@nucleo/dominio/documentoExterno";
import type { CallbacksControle, ProcessoDoControle } from "../envio/controle";
import { type Fila, formatarBytes, type ItemFila } from "../modelo/fila";
import { type ResultadoProcesso, resumoGeral } from "../modelo/resumo";

export interface PedidoJanela {
  /** Documento onde o modal abre (o de topo). */
  topo: Document;
  titulo: string;
  fila: Fila;
  /** Controle: os processos marcados, para o usuário confirmar. */
  processos?: readonly ProcessoDoControle[];
  /** Começa sozinha ao abrir (arquivos já escolhidos, sem pedido de ordenar). */
  iniciarSozinha: boolean;
  escuro: boolean;
  executar(cb: CallbacksControle, sinal: AbortSignal): Promise<ResultadoProcesso[]>;
  aoFechar(resultados: ResultadoProcesso[]): void;
}

export interface Janela {
  el: HTMLDialogElement;
  fechar(): void;
}

const TEXTO_ESTADO: Record<ItemFila["estado"], string> = {
  espera: "Aguardando",
  enviando: "Enviando",
  ok: "Enviado",
  erro: "Falhou",
  cancelado: "Cancelado",
  incerto: "Conferir",
};

export function abrirJanela(p: PedidoJanela): Janela {
  const { topo, fila } = p;
  let fase: "preparar" | "enviando" | "pronto" = "preparar";
  let resultados: ResultadoProcesso[] = [];
  const controle = new AbortController();
  let arrastando: number | null = null;

  const dlg = h("dialog", { class: "spro-dialogo spro-env-dialogo", "aria-label": p.titulo });
  if (p.escuro) dlg.setAttribute("data-tema", "escuro");
  dlg.style.width = "min(560px, calc(100vw - 24px))";

  const x = h(
    "button",
    { type: "button", class: "spro-botao-icone", "aria-label": "Fechar (Esc)", title: "Fechar (Esc)" },
    icone("fechar", 16),
  );
  const aviso = h("div", { class: "spro-env-aviso", role: "status", "aria-live": "polite", hidden: true });
  const cabecalhoProcessos = h("div", { class: "spro-env-processos" });
  const lista = h("ul", { class: "spro-env-lista" });
  const pergunta = h("div", { class: "spro-env-pergunta", hidden: true });
  const seletor = h("input", { type: "file", multiple: true, hidden: true });
  const adicionar = h("button", { type: "button", class: "spro-botao" }, icone("mais", 16), "Adicionar arquivos");
  const enviar = h("button", { type: "button", class: "spro-botao primario" }, icone("subir", 16), "Enviar documentos");
  const interromper = h("button", { type: "button", class: "spro-botao", hidden: true }, "Interromper");
  const fechar = h("button", { type: "button", class: "spro-botao", hidden: true }, "Fechar");
  const rodape = h("div", { class: "spro-dialogo-rodape" }, adicionar, interromper, enviar, fechar);
  const corpo = h("div", { class: "spro-dialogo-corpo" }, aviso, cabecalhoProcessos, lista, pergunta, seletor, rodape);

  dlg.append(
    h("header", {}, h("span", { class: "spro-dialogo-icone", "aria-hidden": "true" }, icone("subir", 18)), h("h2", {}, p.titulo), x),
    corpo,
  );

  const dizer = (texto: string): void => {
    aviso.textContent = texto;
    aviso.hidden = !texto;
  };

  if (p.processos?.length) {
    cabecalhoProcessos.append(
      h(
        "p",
        {},
        `${p.processos.length === 1 ? "O processo abaixo será aberto" : `Os ${p.processos.filter((x) => !x.recusa).length} processos sem restrição abaixo serão abertos`}, um por vez, e os documentos serão incluídos em cada um:`,
      ),
      h(
        "ul",
        { class: "spro-env-numeros" },
        ...p.processos.map((proc) => {
          const nota = proc.recusa ? `não será enviado: ${proc.recusa}` : proc.aviso;
          return h("li", { class: proc.recusa ? "pendente" : undefined }, nota ? `${proc.numero} (${nota})` : proc.numero);
        }),
      ),
    );
  } else {
    cabecalhoProcessos.hidden = true;
  }

  const linha = (item: ItemFila, posicao: number): HTMLElement => {
    const aberta = fase === "preparar";
    const estado = h("span", { class: `spro-env-estado ${item.estado}` }, textoDoEstado(item));
    const li = h(
      "li",
      { class: "spro-env-item", "data-estado": item.estado, draggable: aberta ? "true" : undefined, "data-id": String(item.id) },
      h("span", { class: "spro-env-nome", title: item.arquivo.name }, item.arquivo.name),
      h("span", { class: "spro-env-tamanho" }, formatarBytes(item.arquivo.size)),
      estado,
    );
    if (item.estado === "enviando") {
      li.append(h("progress", { class: "spro-env-progresso", max: "100", value: String(Math.round(item.progresso * 100)) }));
    }
    if (item.mensagem && (item.estado === "erro" || item.estado === "ok" || item.estado === "cancelado" || item.estado === "incerto")) {
      li.append(h("span", { class: "spro-env-mensagem", title: item.mensagem }, item.mensagem));
    }
    if (aberta) {
      li.append(
        h(
          "span",
          { class: "spro-env-acoes" },
          h(
            "button",
            {
              type: "button",
              class: "spro-botao-icone pequeno",
              "aria-label": `Subir ${item.arquivo.name}`,
              title: "Subir",
              disabled: posicao === 0,
              onclick: () => {
                fila.mover(item.id, -1);
                desenhar();
              },
            },
            icone("setaCima", 14),
          ),
          h(
            "button",
            {
              type: "button",
              class: "spro-botao-icone pequeno",
              "aria-label": `Descer ${item.arquivo.name}`,
              title: "Descer",
              disabled: posicao === fila.tamanho - 1,
              onclick: () => {
                fila.mover(item.id, 1);
                desenhar();
              },
            },
            icone("setaBaixo", 14),
          ),
          h(
            "button",
            {
              type: "button",
              class: "spro-botao-icone pequeno",
              "aria-label": `Remover ${item.arquivo.name}`,
              title: "Remover",
              onclick: () => {
                fila.remover(item.id);
                desenhar();
              },
            },
            icone("lixeira", 14),
          ),
        ),
      );
      li.addEventListener("dragstart", () => {
        arrastando = item.id;
      });
      li.addEventListener("dragover", (ev) => {
        if (arrastando !== null) ev.preventDefault();
      });
      li.addEventListener("drop", (ev) => {
        if (arrastando === null) return;
        ev.preventDefault();
        ev.stopPropagation();
        fila.colocarNo(arrastando, item.id);
        arrastando = null;
        desenhar();
      });
    }
    return li;
  };

  function desenhar(): void {
    lista.replaceChildren(...fila.itens.map((item, i) => linha(item, i)));
    const preparando = fase === "preparar";
    adicionar.hidden = !preparando;
    enviar.hidden = !preparando;
    enviar.disabled = fila.tamanho === 0;
    interromper.hidden = fase !== "enviando";
    fechar.hidden = fase === "enviando";
    x.disabled = fase === "enviando";
    if (fase === "enviando") dlg.setAttribute("aria-busy", "true");
    else dlg.removeAttribute("aria-busy");
    if (preparando) dizer(fila.tamanho === 0 ? "Escolha os arquivos a enviar." : "");
  }

  const perguntarTipo = (item: ItemFila, series: SerieExterna[]): Promise<string | null> =>
    new Promise((resolver) => {
      const sel = h("select", { class: "spro-campo", "aria-label": `Tipo do documento ${item.arquivo.name}` });
      for (const s of series) sel.append(h("option", { value: s.valor }, s.nome));
      const encerrar = (id: string | null): void => {
        pergunta.hidden = true;
        pergunta.replaceChildren();
        resolver(id);
      };
      pergunta.replaceChildren(
        h("p", {}, `Que tipo de documento é “${item.arquivo.name}”? O nome do arquivo não define o tipo.`),
        sel,
        h(
          "div",
          { class: "spro-env-pergunta-botoes" },
          h("button", { type: "button", class: "spro-botao", onclick: () => encerrar(null) }, "Pular este arquivo"),
          h("button", { type: "button", class: "spro-botao primario", onclick: () => encerrar(sel.value || null) }, "Usar este tipo"),
        ),
      );
      pergunta.hidden = false;
      sel.focus({ preventScroll: true });
    });

  const callbacks: CallbacksControle = {
    aoMudar: () => desenhar(),
    perguntarTipo,
    aoIniciarProcesso: (proc, posicao, total) => {
      if (total > 1) dizer(`Processo ${posicao + 1} de ${total}: ${proc.numero}`);
    },
    aoTerminarProcesso: () => {},
  };

  async function comecar(): Promise<void> {
    if (fase !== "preparar" || fila.tamanho === 0) return;
    fase = "enviando";
    fila.reiniciarTodos();
    desenhar();
    try {
      resultados = await p.executar(callbacks, controle.signal);
      dizer(resumoGeral(resultados));
    } catch (e) {
      dizer(e instanceof Error && e.message ? e.message : "O envio falhou.");
    }
    fase = "pronto";
    pergunta.hidden = true;
    desenhar();
    if (p.processos?.length) mostrarResultadoPorProcesso();
    fechar.focus({ preventScroll: true });
  }

  function mostrarResultadoPorProcesso(): void {
    cabecalhoProcessos.hidden = false;
    cabecalhoProcessos.replaceChildren(
      h(
        "ul",
        { class: "spro-env-numeros" },
        ...resultados.map((r) =>
          h(
            "li",
            { class: r.erro || r.arquivos.some((a) => a.estado !== "ok") ? "pendente" : "certo" },
            `${r.processo}: ${r.erro ? `não enviado (${r.erro})` : resumoCurto(r)}`,
          ),
        ),
      ),
    );
  }

  const aoFechar = (): void => {
    if (fase === "enviando") return;
    if (dlg.open) dlg.close();
  };
  x.addEventListener("click", aoFechar);
  fechar.addEventListener("click", aoFechar);
  dlg.addEventListener("cancel", (ev) => {
    if (fase === "enviando") ev.preventDefault();
  });
  dlg.addEventListener("close", () => {
    dlg.remove();
    p.aoFechar(resultados);
  });
  interromper.addEventListener("click", () => {
    controle.abort();
    interromper.disabled = true;
    dizer("Interrompendo: o arquivo em andamento termina e os demais não são enviados.");
  });
  enviar.addEventListener("click", () => void comecar());
  adicionar.addEventListener("click", () => seletor.click());
  seletor.addEventListener("change", () => {
    if (seletor.files) fila.adicionar(Array.from(seletor.files));
    seletor.value = "";
    desenhar();
  });
  // Soltar arquivos na própria janela também os acrescenta (útil no Controle, onde a janela abre sem arquivos).
  dlg.addEventListener("dragover", (ev) => {
    if (fase === "preparar" && ev.dataTransfer?.types?.includes("Files")) ev.preventDefault();
  });
  dlg.addEventListener("drop", (ev) => {
    if (fase !== "preparar" || !ev.dataTransfer?.files?.length) return;
    ev.preventDefault();
    fila.adicionar(Array.from(ev.dataTransfer.files));
    desenhar();
  });

  desenhar();
  topo.body.append(dlg);
  dlg.showModal();
  if (p.iniciarSozinha && fila.tamanho > 0) void comecar();
  else (fila.tamanho === 0 ? adicionar : enviar).focus({ preventScroll: true });
  return { el: dlg, fechar: aoFechar };
}

function textoDoEstado(item: ItemFila): string {
  return item.estado === "enviando" ? `Enviando ${Math.round(item.progresso * 100)}%` : TEXTO_ESTADO[item.estado];
}

function resumoCurto(r: ResultadoProcesso): string {
  const ok = r.arquivos.filter((a) => a.estado === "ok").length;
  return `${ok} de ${r.arquivos.length} enviado${r.arquivos.length === 1 ? "" : "s"}`;
}
