/**
 * Ferramentas de PDF: poe no mundo da pagina o lado que atende os pedidos (`js/sei-pro-ferramentaspdf.js`). O par dele,
 * `js/init_ferramentaspdf.js`, roda no mundo isolado (manifest). A ferramenta (pdf.js, Tesseract) vive na pagina da
 * extensao e nao entra na pagina do SEI. No editor, nao entra.
 */
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { ehEditor } from "../editor";
import { injetarScript } from "../injetar";

export function injetarFerramentas(doc: Document, win: Window, url: (caminho: string) => string): void {
  if (extensaoDeveCeder(doc, win) || ehEditor(doc)) return;
  if ((win as Window & { loadFerramentasPdfPro?: boolean }).loadFerramentasPdfPro !== undefined) return;
  injetarScript(doc, win, url("js/sei-pro-ferramentaspdf.js"), "js/sei-pro-ferramentaspdf.js", "data-seipro-ferramentas-pdf");
}
