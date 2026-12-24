/** `<script src>` da extensao no mundo da pagina, uma vez por documento e nunca o que o Modulo SEI Pro ja carregou. */
export function injetarScript(doc: Document, win: Window, src: string, caminho: string, marca: string): void {
  const modulo = (win as Window & { SEIPRO_MODULO?: { carregados?: unknown } }).SEIPRO_MODULO;
  if (Array.isArray(modulo?.carregados) && modulo.carregados.includes(caminho)) return;
  if (doc.querySelector(`script[${marca}]`)) return;
  const script = doc.createElement("script");
  script.setAttribute(marca, "1");
  script.setAttribute("src", src);
  (doc.head ?? doc.documentElement).append(script);
}
