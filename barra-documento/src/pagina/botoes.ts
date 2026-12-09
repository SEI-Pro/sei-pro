/**
 * Botões da barra de ações (`#divArvoreAcoes`): mesma marcação do legado (`<a id class="botaoSEI"><img class="infraCorBarraSistema">`),
 * para o Estilo Avançado (mapa de ícones por id) e o CSS do SEI Pro seguirem valendo. A barra é a do quadro onde o script
 * roda; o SEI recarrega o quadro a cada clique na árvore e o script roda de novo, então não há o que reagendar. Se o próprio
 * SEI redesenha a barra com o quadro aberto, `vigiar` põe os botões de volta.
 */
import type { ConfigBarra } from "../modelo/opcoes";
import { abrirAgente, abrirPacote, ACOES_LOTE, COMPARADOR, DOCUMENTOS_LOTE, HISTORICO } from "./despacho";
import { SELETOR_BARRA } from "./quadro";

/** Marca dos botões que esta barra criou. */
export const MARCA_BOTAO = "data-spro-barra";

export interface DefBotao {
  id: string;
  titulo: string;
  /** Caminho de um arquivo da extensão ou, se começar por `data:`, a própria imagem. */
  imagem: string;
  /** Página da extensão aberta em outra aba. */
  link?: string;
  /** Clique (sem `link`). */
  ao?: () => void;
}

export interface Ambiente {
  doc: Document;
  win: Window;
  /** `chrome.runtime.getURL`. */
  url: (caminho: string) => string;
  avisar: (texto: string) => void;
}

/** Ícone de traço do Histórico, embutido (vale em todas as versões e dispensa liberar arquivo no manifest). A marca deixa o Estilo Avançado trocá-lo. */
export function iconeHistorico(): string {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#0b5f91" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><!--spro-historico--><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 4v4.5H8"/><path d="M12 7.5V12l3 1.8"/></svg>';
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** Os botões que só despacham, na ordem do legado. */
export function definicoes(c: ConfigBarra, a: Ambiente): DefBotao[] {
  const r: DefBotao[] = [];
  if (c.acoesLote)
    r.push({ id: "iconBatchActions", titulo: "Ações em Lote", imagem: "icons/menu/acao_lote.svg", ao: () => abrirPacote(a.win, ACOES_LOTE, a.avisar) });
  if (c.documentosLote)
    r.push({
      id: "iconBatchDocs",
      titulo: "Iniciar Documentos em Lote",
      imagem: "icons/menu/doc_lote.svg",
      ao: () => abrirPacote(a.win, DOCUMENTOS_LOTE, a.avisar),
    });
  if (c.comparar)
    r.push({
      id: "iconCompareDocs",
      titulo: "Iniciar Comparador de Documentos",
      imagem: "icons/menu/compare_doc.svg",
      ao: () => abrirPacote(a.win, COMPARADOR, a.avisar),
    });
  if (c.ferramentasPdf)
    r.push({ id: "iconFerramentasPdf", titulo: "Ferramentas de PDF", imagem: "icons/menu/ferramentas_pdf.svg", link: "html/ferramentas-pdf.html" });
  if (c.agenteIa) r.push({ id: "iconAIActions", titulo: "Agente de IA", imagem: "icons/menu/botpro_icon.svg", ao: () => abrirAgente(a.win) });
  if (c.estudioFluxo) r.push({ id: "iconEstudioFluxo", titulo: "Estúdio de Fluxo", imagem: "icons/menu/fluxos.svg", link: "html/fluxos.html" });
  if (c.historico)
    r.push({
      id: "iconHistoricoProcessos",
      titulo: "Histórico de Processos Visitados",
      imagem: iconeHistorico(),
      ao: () => abrirPacote(a.win, HISTORICO, a.avisar),
    });
  return r;
}

export function criarBotao(a: Ambiente, def: DefBotao): HTMLAnchorElement {
  const { doc } = a;
  const link = doc.createElement("a");
  link.id = def.id;
  link.className = "botaoSEI";
  link.setAttribute(MARCA_BOTAO, "");
  link.setAttribute("data-spro-tip", def.titulo);
  link.setAttribute("tabindex", "452");
  if (def.link) {
    link.href = a.url(def.link);
    link.target = "_blank";
    link.rel = "noopener";
    // O SEI reescreve o `target` dos links da barra para o quadro da visualização: o clique abre a aba de qualquer jeito.
    link.addEventListener("click", (ev) => {
      ev.preventDefault();
      a.win.open(link.href, "_blank", "noopener");
    });
  } else {
    link.href = "#";
    link.addEventListener("click", (ev) => {
      ev.preventDefault();
      def.ao?.();
    });
  }
  const img = doc.createElement("img");
  img.className = "infraCorBarraSistema";
  img.setAttribute("tabindex", "452");
  img.src = def.imagem.startsWith("data:") ? def.imagem : a.url(def.imagem);
  img.alt = def.titulo;
  img.title = def.titulo;
  link.append(img);
  return link;
}

/** Põe os botões que faltam no fim da barra. Devolve quantos entrou. Idempotente. */
export function instalar(barra: Element, a: Ambiente, defs: readonly DefBotao[]): number {
  let n = 0;
  for (const def of defs) {
    if (barra.ownerDocument.getElementById(def.id)) continue;
    barra.append(criarBotao(a, def));
    n += 1;
  }
  return n;
}

/**
 * Espera a barra ter os botões do SEI (um link `controlador.php?acao=`), por até `ms`, como o legado (`waitLoadPro`).
 * Resolve com a barra ou null.
 */
export function esperarBarra(doc: Document, win: Window, ms = 9000): Promise<Element | null> {
  const pronta = (): Element | null => {
    const b = doc.querySelector(SELETOR_BARRA);
    return b?.querySelector('a[href*="controlador.php?acao="]') ? b : null;
  };
  const ja = pronta();
  if (ja) return Promise.resolve(ja);
  return new Promise((resolve) => {
    const Observador = (win as Window & { MutationObserver?: typeof MutationObserver }).MutationObserver ?? MutationObserver;
    let feito = false;
    const concluir = (b: Element | null): void => {
      if (feito) return;
      feito = true;
      obs.disconnect();
      win.clearTimeout(relogio);
      resolve(b);
    };
    const obs = new Observador(() => {
      const b = pronta();
      if (b) concluir(b);
    });
    obs.observe(doc.documentElement, { childList: true, subtree: true });
    const relogio = win.setTimeout(() => concluir(null), ms);
  });
}

/** Se o SEI redesenhar a barra, chama `montar` de novo (idempotente). */
export function vigiar(barra: Element, win: Window, montar: () => void): () => void {
  const Observador = (win as Window & { MutationObserver?: typeof MutationObserver }).MutationObserver ?? MutationObserver;
  let agendado = false;
  const obs = new Observador(() => {
    if (agendado) return;
    agendado = true;
    queueMicrotask(() => {
      agendado = false;
      montar();
    });
  });
  obs.observe(barra, { childList: true });
  return () => obs.disconnect();
}
