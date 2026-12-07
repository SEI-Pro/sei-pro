/**
 * Leitura do quadro `arvore_visualizar` (onde o content script roda) e da tela do processo acima dele.
 *
 * SEI 3: o link do anexo fica no próprio quadro (`#divInformacao a.ancoraArvoreDownload`). SEI 4.1 e 5: o quadro
 * monta, no onload, o `#ifrVisualizacao` interno (`arvore_processar_html`), e é nele que fica
 * `#divArvoreInformacao a.ancoraVisualizacaoArvore`.
 */

const SELETOR_LINK = "#divArvoreInformacao a.ancoraVisualizacaoArvore, #divInformacao a.ancoraArvoreDownload";
/** Até quantos níveis acima do quadro procurar a janela com a árvore. */
const NIVEIS_ATE_O_PROCESSO = 4;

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

function idDocumento(url: string): string | null {
  try {
    const id = new URL(url, "http://sei.invalido/").searchParams.get("id_documento");
    return id && /^\d+$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

/** Documento da árvore (`#ifrArvore`) da tela do processo, subindo a partir do quadro. */
function documentoDaArvore(win: Window): Document | null {
  let janela: Window = win;
  for (let nivel = 0; nivel <= NIVEIS_ATE_O_PROCESSO; nivel++) {
    try {
      const ifr = janela.document.getElementById("ifrArvore") as HTMLIFrameElement | null;
      if (ifr) return ifr.contentDocument;
      if (!janela.parent || janela.parent === janela) return null;
      janela = janela.parent;
    } catch {
      return null;
    }
  }
  return null;
}

/** Regra do legado: o ícone do documento selecionado na árvore (`#anchorImg<id> img`) tem "zip" no `src`. */
export function ehZip(doc: Document, win: Window): boolean {
  const id = idDocumento(win.location?.href || doc.URL);
  if (!id) return false;
  try {
    const src = documentoDaArvore(win)?.querySelector(`#anchorImg${id} img`)?.getAttribute("src") ?? "";
    return src.includes("zip");
  } catch {
    return false;
  }
}

/** Regra do `isNewSEI` do legado: SEI 3 é o topo sem o menu lateral (`#divInfraSidebarMenu ul#infraMenu`). */
export function ehSei3(win: Window): boolean {
  try {
    const topo = win.top;
    if (!topo) return false;
    return !topo.document.querySelector("#divInfraSidebarMenu ul#infraMenu");
  } catch {
    return false;
  }
}
