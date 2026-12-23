import { ATRIBUTO_BASE, ATRIBUTO_CEDENCIA, ATRIBUTO_NOME, ATRIBUTO_PAGINAS } from "../contrato";

const MARCA_SCRIPT = "data-seipro-editor";

/**
 * Content script do editor (mundo ISOLADO), em duas coisas, nesta ordem:
 *  1. grava no `<html>` os ids dos recursos e o do nucleo (o atributo e visivel aos dois mundos: diz que o editor e o do
 *     pacote TS). SINCRONO, antes de tudo;
 *  2. injeta o bundle do mundo da pagina (`js/editor/pagina.js`), onde existe o CKEditor.
 * Sem ids nao faz nada. Idempotente.
 */
export function executarInit(
  doc: Document,
  ids: readonly string[],
  runtime: { getURL(caminho: string): string; getManifest?(): { short_name?: string; homepage_url?: string } },
): void {
  if (ids.length === 0) return;
  doc.documentElement.setAttribute(ATRIBUTO_CEDENCIA, ids.join(","));
  if (doc.querySelector(`script[${MARCA_SCRIPT}="pagina"]`)) return;
  const s = doc.createElement("script");
  s.setAttribute(MARCA_SCRIPT, "pagina");
  s.setAttribute("src", runtime.getURL("js/editor/pagina.js"));
  s.setAttribute(ATRIBUTO_BASE, runtime.getURL(""));
  const manifest = runtime.getManifest?.();
  s.setAttribute(ATRIBUTO_NOME, manifest?.short_name ?? "");
  s.setAttribute(ATRIBUTO_PAGINAS, manifest?.homepage_url ?? "");
  (doc.head ?? doc.documentElement).append(s);
}
