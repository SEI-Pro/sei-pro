/** Texto -> HTML seguro (o `textoParaHtmlPro`): `& < > " '` viram entidades; o texto nunca vira marcacao. */
export function escaparHtml(texto: string): string {
  return texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
