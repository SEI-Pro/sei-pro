/**
 * Destaque dos documentos com "(URGENTE)" no nome: classe `urgentePro` no link e um `div.urgentePro` como primeiro filho
 * (o CSS pinta por ele). Vale para os dois alvos do visualizador (SEI 3/4.0 e 4.1+). Idempotente: decorador da árvore,
 * então reaplica quando uma pasta é aberta.
 */
const LINKS = 'a[id^="anchor"][target="ifrVisualizacao"], a[id^="anchor"][target="ifrConteudoVisualizacao"]';

export function destacarUrgentes(doc: Document): void {
  for (const link of doc.querySelectorAll(LINKS)) {
    if (!(link.textContent ?? "").includes("(URGENTE)")) continue;
    link.classList.add("urgentePro");
    if (link.firstElementChild?.classList.contains("urgentePro")) continue;
    const marca = doc.createElement("div");
    marca.className = "urgentePro";
    link.prepend(marca);
  }
}
