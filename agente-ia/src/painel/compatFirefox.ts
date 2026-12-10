/**
 * Firefox (manifest MV2): `chrome.*` não devolve promessa (só aceita callback), e o painel e o estúdio usam
 * `chrome.storage.local.set(...).catch(...)`, `await chrome.runtime.sendMessage(...)` etc. Sem isto a página
 * quebra no primeiro `.catch` ("chrome.storage.local.set(...) is undefined"). O `browser.*` do Firefox é a mesma
 * API com promessas: nas páginas da extensão no Firefox, `chrome` passa a ser `browser`. No Chrome não há
 * `browser` e nada muda. Tem de ser o PRIMEIRO import da entrada (os imports rodam em ordem).
 */
const g = globalThis as { browser?: unknown; chrome?: unknown };
if (typeof g.browser === "object" && g.browser !== null && globalThis.location?.protocol === "moz-extension:") {
  try {
    g.chrome = g.browser;
  } catch {
    /* propriedade só de leitura: fica o chrome do Firefox */
  }
}
export {};
