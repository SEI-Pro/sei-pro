/**
 * Linha numerada: cada parágrafo com texto do documento interno ganha a classe `linhaNumerada` (o CSS a numera com um
 * contador). O documento interno fica no `#ifrArvoreHtml`, dentro do quadro `documento_visualizar`.
 */
export const CLASSE_LINHA = "linhaNumerada";
const ID_ESTILO = "seipro-linha-numerada";

const CSS = `html{counter-reset:seipro_counter}
.linhaNumerada{position:relative;top:0;margin-left:40px !important;line-height:initial !important}
.linhaNumerada:after{counter-increment:seipro_counter !important;content:counter(seipro_counter) ".";position:absolute;top:0;left:-38px;color:#ccc;font-family:monospace;font-size:.8em;margin:0 !important;text-indent:0}
td .linhaNumerada,td .linhaNumerada:after{counter-increment:none !important;content:none !important}`;

export function marcarParagrafos(doc: Document): number {
  let n = 0;
  if (!doc.getElementById(ID_ESTILO)) {
    const estilo = doc.createElement("style");
    estilo.id = ID_ESTILO;
    estilo.textContent = CSS;
    (doc.head ?? doc.documentElement).append(estilo);
  }
  for (const p of Array.from(doc.querySelectorAll("p"))) {
    if (!(p.textContent ?? "").trim() || p.classList.contains(CLASSE_LINHA)) continue;
    p.classList.add(CLASSE_LINHA);
    n++;
  }
  return n;
}

/** Marca o documento do `#ifrArvoreHtml` (agora ou quando ele carregar). Devolve true se achou o quadro. */
export function numerarLinhas(doc: Document, win: Window): boolean {
  const ifr = doc.getElementById("ifrArvoreHtml") as HTMLIFrameElement | null;
  if (!ifr) return false;
  const aplicar = (): void => {
    try {
      const interno = ifr.contentDocument;
      if (interno?.body) marcarParagrafos(interno);
    } catch {
      // Quadro de outra origem: não é o documento do SEI.
    }
  };
  aplicar();
  ifr.addEventListener("load", aplicar);
  void win;
  return true;
}

/** Recurso da barra: no SEI 3 o `#ifrArvoreHtml` fica no próprio quadro da barra (no 4.1+, um nível abaixo). */
export function recursoLinhas(quadros: (doc: Document) => Document[]): (c: { doc: Document; win: Window; config: { linhaNumerada: boolean } }) => void {
  return (c) => {
    if (!c.config.linhaNumerada) return;
    for (const d of [c.doc, ...quadros(c.doc)]) numerarLinhas(d, c.win);
  };
}
