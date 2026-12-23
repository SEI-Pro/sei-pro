/**
 * A Font Awesome 5 da extensao num documento: a folha `css/fontawesome.pro.min.css` e os `@font-face` com o endereco
 * absoluto das fontes (o que o `loadFontIcons`/`insertFontIcon` do legado punham). Nao repete se o documento ja a tem.
 */
export const SELETOR_FONTE_ICONES = 'link[data-style="seipro-fonticon"], style[data-style="seipro-fonticon"]';

export interface FaceDaFonte {
  familia: "Pro" | "Duotone";
  peso: number;
  nome: string;
}

export const FACES_BASICAS: readonly FaceDaFonte[] = [
  { familia: "Pro", peso: 900, nome: "fa-solid-900" },
  { familia: "Pro", peso: 400, nome: "fa-regular-400" },
];

function fontFace({ familia, peso, nome }: FaceDaFonte, url: (caminho: string) => string): string {
  const arq = (ext: string) => url(`webfonts/pro/${nome}.${ext}`);
  return `@font-face {
  font-family: "Font Awesome 5 ${familia}";
  font-style: normal;
  font-weight: ${peso};
  font-display: block;
  src: url("${arq("eot")}") !important;
  src: url("${arq("eot")}?#iefix") format("embedded-opentype"), url("${arq("woff2")}") format("woff2"), url("${arq("woff")}") format("woff"), url("${arq("ttf")}") format("truetype"), url("${arq("svg")}#fontawesome") format("svg") !important;
}`;
}

/** `url` e o `chrome.runtime.getURL` (ou a base da extensao). `faces` alem das basicas sao as do Estilo Avancado. */
export function carregarFonteIcones(doc: Document, url: (caminho: string) => string, faces: readonly FaceDaFonte[] = FACES_BASICAS): void {
  if (doc.querySelector(SELETOR_FONTE_ICONES)) return;
  const casa = doc.head ?? doc.documentElement;
  const folha = doc.createElement("link");
  folha.setAttribute("rel", "stylesheet");
  folha.setAttribute("type", "text/css");
  folha.setAttribute("data-style", "seipro-fonticon");
  folha.setAttribute("href", url("css/fontawesome.pro.min.css"));
  const estilo = doc.createElement("style");
  estilo.setAttribute("type", "text/css");
  estilo.setAttribute("data-style", "seipro-fonticon");
  estilo.textContent = faces.map((f) => fontFace(f, url)).join("\n");
  casa.append(folha, estilo);
}
