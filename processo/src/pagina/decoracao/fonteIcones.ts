/**
 * A Font Awesome 5 Pro no quadro da árvore, de que os ícones do SEI Pro dependem: a folha da extensão e os `@font-face`
 * com o endereço absoluto das fontes (o mesmo que o `loadFontIcons` do legado punha).
 */
const SELETOR = 'link[data-style="seipro-fonticon"], style[data-style="seipro-fonticon"]';

function fontFace(peso: number, nome: string, url: (caminho: string) => string): string {
  const arq = (ext: string) => url(`webfonts/pro/${nome}.${ext}`);
  return `@font-face {
  font-family: "Font Awesome 5 Pro";
  font-style: normal;
  font-weight: ${peso};
  font-display: block;
  src: url("${arq("eot")}") !important;
  src: url("${arq("eot")}?#iefix") format("embedded-opentype"), url("${arq("woff2")}") format("woff2"), url("${arq("woff")}") format("woff"), url("${arq("ttf")}") format("truetype"), url("${arq("svg")}#fontawesome") format("svg") !important;
}`;
}

/** `url` é o `chrome.runtime.getURL`. */
export function carregarFonteIcones(doc: Document, url: (caminho: string) => string): void {
  if (doc.querySelector(SELETOR)) return;
  const casa = doc.head ?? doc.documentElement;
  const folha = doc.createElement("link");
  folha.setAttribute("rel", "stylesheet");
  folha.setAttribute("type", "text/css");
  folha.setAttribute("data-style", "seipro-fonticon");
  folha.setAttribute("href", url("css/fontawesome.pro.min.css"));
  const faces = doc.createElement("style");
  faces.setAttribute("type", "text/css");
  faces.setAttribute("data-style", "seipro-fonticon");
  faces.textContent = `${fontFace(900, "fa-solid-900", url)}\n${fontFace(400, "fa-regular-400", url)}`;
  casa.append(folha, faces);
}
