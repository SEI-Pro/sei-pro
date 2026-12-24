/**
 * `<script src>` da extensao no mundo da pagina, uma vez por documento e nunca o que o Modulo SEI Pro ja carregou. Sob o
 * modulo o arquivo vem do Apache: `?v<versao>` (como o injetor faz) para uma versao nova nao reaproveitar o cache.
 */
export function injetarScript(doc: Document, win: Window, src: string, caminho: string, marca: string): void {
  const modulo = (win as Window & { SEIPRO_MODULO?: { carregados?: unknown; versao?: unknown } }).SEIPRO_MODULO;
  if (Array.isArray(modulo?.carregados) && modulo.carregados.includes(caminho)) return;
  if (doc.querySelector(`script[${marca}]`)) return;
  const script = doc.createElement("script");
  script.setAttribute(marca, "1");
  const versao = modulo?.versao;
  script.setAttribute("src", typeof versao === "string" && versao ? `${src}?v${encodeURIComponent(versao)}` : src);
  (doc.head ?? doc.documentElement).append(script);
}
