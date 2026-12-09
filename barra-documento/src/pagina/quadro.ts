/**
 * Leitura do quadro `arvore_visualizar` (onde o content script roda) e da tela do processo acima dele.
 *
 * Quadros: SEI 3, a tela do processo tem `#ifrArvore` e `#ifrVisualizacao` (`arvore_visualizar`, com a barra e o link do
 * anexo), e o documento interno fica em `#ifrArvoreHtml`. SEI 4.1+, `#ifrConteudoVisualizacao` (`arvore_visualizar`) traz a
 * barra e, dentro dele, `#ifrVisualizacao` (`arvore_processar_html`) traz o documento e o link do anexo.
 */

import { type Arvore, type DocumentoArvore, lerArvore } from "@nucleo/dominio/arvore";
import { paginaDe } from "@nucleo/sessao/pagina";
import { documentosDaPasta } from "./pasta";

const SELETOR_LINK = "#divArvoreInformacao a.ancoraVisualizacaoArvore, #divInformacao a.ancoraArvoreDownload";
/** Até quantos níveis acima do quadro procurar a janela com a árvore. */
const NIVEIS_ATE_O_PROCESSO = 4;
export const SELETOR_BARRA = "#divArvoreAcoes";

/** Janela da tela do processo (a que tem o `#ifrArvore`), subindo a partir do quadro. */
export function janelaDoProcesso(win: Window): Window | null {
  let janela: Window = win;
  for (let nivel = 0; nivel <= NIVEIS_ATE_O_PROCESSO; nivel++) {
    try {
      if (janela.document.getElementById("ifrArvore")) return janela;
      if (!janela.parent || janela.parent === janela) return null;
      janela = janela.parent;
    } catch {
      return null;
    }
  }
  return null;
}

export function documentoDaArvore(win: Window): Document | null {
  try {
    const janela = janelaDoProcesso(win);
    return (janela?.document.getElementById("ifrArvore") as HTMLIFrameElement | null)?.contentDocument ?? null;
  } catch {
    return null;
  }
}

/** Regra do `isNewSEI` do legado: SEI 3 é o topo sem o menu lateral (`#divInfraSidebarMenu ul#infraMenu`). */
export function ehSei3(win: Window): boolean {
  try {
    const topo = win.top;
    return topo ? !topo.document.querySelector("#divInfraSidebarMenu ul#infraMenu") : false;
  } catch {
    return false;
  }
}

export function parametroDaUrl(url: string | null | undefined, nome: string): string | null {
  if (!url) return null;
  try {
    return new URL(url, "http://sei.invalido/").searchParams.get(nome);
  } catch {
    return null;
  }
}

const soDigitos = (v: string | null): string | null => (v && /^\d+$/.test(v) ? v : null);

/** Nó (`<a class="infraArvoreNo">`) do documento selecionado na árvore. */
export function noSelecionado(arvore: Document | null): HTMLAnchorElement | null {
  return arvore?.querySelector(".infraArvoreNoSelecionado")?.closest("a") ?? null;
}

/** Id do documento mostrado: o do nó selecionado da árvore e, na falta, o da URL do quadro. */
export function idDocumento(win: Window, arvore: Document | null): string | null {
  const doNo = soDigitos(parametroDaUrl(noSelecionado(arvore)?.getAttribute("href"), "id_documento"));
  return doNo ?? soDigitos(parametroDaUrl(win.location?.href, "id_documento"));
}

/** Id do processo do quadro. */
export function idProcedimento(win: Window): string | null {
  return soDigitos(parametroDaUrl(win.location?.href, "id_procedimento"));
}

export interface Selecionado {
  /** Documento (DOM) da árvore da tela do processo. */
  docArvore: Document;
  arvore: Arvore;
  /** Id do documento mostrado, ou null na tela do processo. */
  id: string | null;
  /** O documento na árvore (null se está numa pasta que o SEI ainda não abriu; os de pasta aberta vêm do `#ifrPasta`). */
  doc: DocumentoArvore | null;
}

/**
 * O que a árvore da tela diz sobre o documento mostrado, lido do DOM por `lerArvore` do núcleo (sem requisição): tipo,
 * nível de acesso, assinatura e o link do conteúdo. É o que o legado tirava de ícones e de `arrayLinksArvoreAll`.
 */
export function lerSelecionado(win: Window): Selecionado | null {
  const docArvore = documentoDaArvore(win);
  if (!docArvore) return null;
  try {
    const arvore = lerArvore(paginaDe(docArvore));
    const id = idDocumento(win, docArvore);
    let doc = id ? (arvore.documentos.find((d) => d.id === id) ?? null) : null;
    // Documento de pasta aberta depois: os `Nos[n]` dele estão no `#ifrPasta`, não nos scripts da árvore.
    if (id && !doc) doc = documentosDaPasta(docArvore).find((d) => d.id === id) ?? null;
    return { docArvore, arvore, id, doc };
  } catch {
    return null;
  }
}

export function linkDoAnexo(doc: Document): HTMLAnchorElement | null {
  return doc.querySelector<HTMLAnchorElement>(SELETOR_LINK);
}

/** Documento que mostra o link do anexo: o próprio quadro (SEI 3) ou o `#ifrVisualizacao` interno (SEI 4.1+). */
export function documentoDoAnexo(doc: Document): Document | null {
  if (linkDoAnexo(doc)) return doc;
  try {
    const interno = (doc.getElementById("ifrVisualizacao") as HTMLIFrameElement | null)?.contentDocument;
    if (interno && linkDoAnexo(interno)) return interno;
  } catch {
    // Quadro interno de outra origem: não é o anexo do SEI.
  }
  return null;
}

/** O documento interno exibido: `#ifrVisualizacao` (SEI 4.1+) ou `#ifrArvoreHtml` (SEI 3) dentro do quadro da barra. */
export function quadroDoConteudo(doc: Document, win: Window): HTMLIFrameElement | null {
  const ids = ehSei3(win) ? ["ifrArvoreHtml", "ifrVisualizacao"] : ["ifrVisualizacao", "ifrArvoreHtml"];
  for (const id of ids) {
    const q = doc.getElementById(id) as HTMLIFrameElement | null;
    if (q) return q;
  }
  return null;
}

export function documentoDoConteudo(doc: Document, win: Window): Document | null {
  try {
    const d = quadroDoConteudo(doc, win)?.contentDocument ?? null;
    // O texto do documento interno fica no `#ifrArvoreHtml` (dentro do `documento_visualizar`, no SEI 4.1+).
    const interno = (d?.getElementById("ifrArvoreHtml") as HTMLIFrameElement | null)?.contentDocument ?? null;
    return interno?.body ? interno : d;
  } catch {
    return null;
  }
}

export interface Anexo {
  doc: Document;
  link: HTMLAnchorElement;
}

function acharAnexo(doc: Document): Anexo | null {
  const alvo = documentoDoAnexo(doc);
  const link = alvo ? linkDoAnexo(alvo) : null;
  return alvo && link ? { doc: alvo, link } : null;
}

/** O link é o do download do anexo (e não o de uma âncora qualquer da área de informação)? */
export const ehDownloadDeAnexo = (link: Element): boolean => (link.getAttribute("href") ?? "").includes("acao=documento_download_anexo");

/**
 * Espera o link do anexo: mutações no quadro e o `load` do `#ifrVisualizacao` interno (o SEI 4.1+ ainda o está montando
 * quando o script roda), por até `ms`. Resolve com o anexo ou null.
 */
export function esperarAnexo(doc: Document, win: Window, ms = 6000): Promise<Anexo | null> {
  const ja = acharAnexo(doc);
  if (ja) return Promise.resolve(ja);
  return new Promise((resolve) => {
    const Observador = (win as Window & { MutationObserver?: typeof MutationObserver }).MutationObserver ?? MutationObserver;
    const interno = doc.getElementById("ifrVisualizacao");
    let feito = false;
    const concluir = (anexo: Anexo | null): void => {
      if (feito) return;
      feito = true;
      observador.disconnect();
      interno?.removeEventListener("load", verificar);
      win.clearTimeout(relogio);
      resolve(anexo);
    };
    const verificar = (): void => {
      const anexo = acharAnexo(doc);
      if (anexo) concluir(anexo);
    };
    const observador = new Observador(verificar);
    observador.observe(doc.body ?? doc.documentElement, { childList: true, subtree: true });
    interno?.addEventListener("load", verificar);
    const relogio = win.setTimeout(() => concluir(null), ms);
  });
}

/** Endereço absoluto do link do anexo (resolvido contra o documento em que ele está), só se for da origem do quadro. */
export function enderecoDoAnexo(anexo: Anexo, win: Window): string | null {
  try {
    const base = anexo.doc.defaultView?.location?.href;
    const abs = new URL(anexo.link.getAttribute("href") ?? "", base && base !== "about:blank" ? base : win.location.href);
    return abs.origin === new URL(win.location.href).origin ? abs.href : null;
  } catch {
    return null;
  }
}
