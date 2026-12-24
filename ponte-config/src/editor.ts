/** A pagina e um editor do SEI (CK4 ou CK5)? Nela nao entram as fontes daqui, as ferramentas de PDF nem a recarga do modalLink. */
export function ehEditor(doc: Document): boolean {
  if (doc.querySelector(".infra-editor__editor-completo, #frmEditor, #divEditores")) return true;
  // O CK5 traz o container depois; a configuracao esta num dos <script charset="utf-8"> (nem sempre no ultimo).
  return [...doc.querySelectorAll('script[charset="utf-8"]')].some((s) => !!s.textContent?.includes("INFRA_EDITOR_CONFIG"));
}
