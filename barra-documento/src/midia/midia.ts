/**
 * Vídeo e imagem no visualizador. Vídeo: o SEI só mostra o link de download; aqui entra um `<video>` com esse link, abaixo da
 * área de informação (como o legado, `loadDocVideoPro`). Imagem: a primeira imagem do documento abre ajustada à largura e o
 * clique alterna o zoom (`initDocImagemPro`/`zoomImagemPro`). Nenhum dos dois faz requisição além da própria mídia.
 */
import type { Contexto } from "../pagina/iniciar";
import { enderecoDoAnexo, esperarAnexo, lerSelecionado, quadroDoConteudo } from "../pagina/quadro";

export const ID_VIDEO = "divVideo";
export const CLASSE_ZOOM = "zoomInPro";
const MARCA_ZOOM = "data-spro-zoom";
const TEXTO_SEM_VIDEO = "Seu navegador não suporta reproduzir vídeos. Baixe o arquivo para visualizá-lo.";

/** Documentos (DOM) dos quadros filhos de mesma origem, em profundidade. */
export function quadrosFilhos(doc: Document, limite = 3): Document[] {
  const saida: Document[] = [];
  if (limite <= 0) return saida;
  for (const ifr of Array.from(doc.querySelectorAll("iframe"))) {
    try {
      const filho = ifr.contentDocument;
      if (filho) saida.push(filho, ...quadrosFilhos(filho, limite - 1));
    } catch {
      // Quadro de outra origem: não é do SEI.
    }
  }
  return saida;
}

export function alternarZoom(img: HTMLElement): void {
  if (img.classList.contains(CLASSE_ZOOM)) {
    img.classList.remove(CLASSE_ZOOM);
    img.style.width = "";
    img.style.cursor = "zoom-out";
  } else {
    img.classList.add(CLASSE_ZOOM);
    img.style.width = "100%";
    img.style.cursor = "zoom-in";
  }
}

/** Primeira imagem de um quadro filho (as ilustrações da barra ficam no próprio quadro, não nos filhos). */
function primeiraImagem(doc: Document): HTMLImageElement | null {
  for (const filho of quadrosFilhos(doc)) {
    const img = filho.querySelector("img");
    if (img) return img as HTMLImageElement;
  }
  return null;
}

export function instalarZoom(img: HTMLElement): void {
  if (img.hasAttribute(MARCA_ZOOM)) return;
  img.setAttribute(MARCA_ZOOM, "");
  img.classList.add(CLASSE_ZOOM);
  img.style.width = "100%";
  img.style.cursor = "zoom-in";
  img.addEventListener("click", () => alternarZoom(img));
}

/** Espera (até `ms`, a cada `passo`) um valor aparecer; os quadros internos do SEI carregam depois do script. */
function esperarPor<T>(win: Window, ler: () => T | null, ms = 9000, passo = 500): Promise<T | null> {
  return new Promise((resolve) => {
    let restante = ms;
    const tentar = (): void => {
      const v = ler();
      if (v) return resolve(v);
      restante -= passo;
      if (restante <= 0) return resolve(null);
      win.setTimeout(tentar, passo);
    };
    tentar();
  });
}

export function inserirVideo(doc: Document, referencia: Element, endereco: string): void {
  const ja = doc.getElementById(ID_VIDEO);
  // Já está no lugar com a mesma mídia (a barra redesenhada chama de novo): não recria, senão o vídeo reinicia.
  if (ja?.querySelector("source")?.getAttribute("src") === endereco && ja.previousElementSibling === referencia) return;
  ja?.remove();
  const caixa = doc.createElement("div");
  caixa.id = ID_VIDEO;
  caixa.setAttribute("style", "width:100%;margin-top: 10px;display: inline-block;clear: both;background: #505050;height: inherit;");
  const video = doc.createElement("video");
  video.setAttribute("width", "100%");
  video.setAttribute("height", "100%");
  video.setAttribute("controls", "");
  video.setAttribute("loop", "");
  video.muted = true;
  video.setAttribute("muted", "");
  video.setAttribute("autoplay", "");
  const fonte = doc.createElement("source");
  fonte.setAttribute("src", endereco);
  video.append(fonte, doc.createTextNode(TEXTO_SEM_VIDEO));
  video.addEventListener("loadedmetadata", () => {
    video.currentTime = 0;
  });
  caixa.append(video);
  referencia.after(caixa);
}

export function recursoMidia(): (c: Contexto) => void {
  return (c) => {
    const { doc, win } = c;
    const sel = lerSelecionado(win);
    const formato = sel?.doc?.formato ?? "";
    if (/video/.test(formato)) {
      void esperarAnexo(doc, win, 9000).then((anexo) => {
        if (!anexo) return;
        const endereco = enderecoDoAnexo(anexo, win);
        const area = anexo.link.closest("#divArvoreInformacao, #divInformacao");
        if (endereco && area) inserirVideo(anexo.doc, area, endereco);
      });
    } else if (/imagem/.test(formato)) {
      void esperarPor(win, () => primeiraImagem(doc) ?? quadroDoConteudo(doc, win)?.contentDocument?.querySelector("img") ?? null).then((img) => {
        if (img) instalarZoom(img);
      });
    }
  };
}
