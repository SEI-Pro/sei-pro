/**
 * Chrome com o evento "unload" desativado (Permissions-Policy): o jQuery do SEI (3.7) registra um "unload" na janela do
 * iframe toda vez que a consulta alterna de documento e enche o console de "Permissions policy violation". So esse
 * registro e descartado (handler minusculo que apenas chama uma funcao, o `setDocument` do jQuery); o "unload" de
 * qualquer outro codigo, inclusive do SEI, segue intacto.
 */
const HANDLER_DO_JQUERY = /^function\s*\w*\s*\(\s*\)\s*\{\s*\w+\(\s*\)\s*;?\s*\}$/;

type Janela = Window & { __sproUnloadJquery?: boolean };

function ehHandlerDoJquery(f: unknown): boolean {
  return typeof f === "function" && HANDLER_DO_JQUERY.test(Function.prototype.toString.call(f));
}

function tratar(win: Janela | null, nivel: number): void {
  try {
    if (!win || nivel > 3) return;
    if (!win.__sproUnloadJquery && typeof win.addEventListener === "function") {
      const original = win.addEventListener;
      win.addEventListener = function (this: Window, ...args: unknown[]) {
        if (args[0] === "unload" && ehHandlerDoJquery(args[1])) return;
        return (original as (...a: unknown[]) => void).apply(this, args);
      } as typeof win.addEventListener;
      win.__sproUnloadJquery = true;
      // iframes que carregam depois, dentro desta janela
      win.document.addEventListener(
        "load",
        (ev) => {
          const t = ev.target as HTMLIFrameElement | null;
          if (t && (t.tagName === "IFRAME" || t.tagName === "FRAME")) tratar(t.contentWindow, nivel + 1);
        },
        true,
      );
    }
    for (const f of win.document.querySelectorAll<HTMLIFrameElement>("iframe, frame")) tratar(f.contentWindow, nivel + 1);
  } catch {
    // iframe de outra origem: nao se aplica
  }
}

export function silenciarUnloadDoJquery(win: Window & { MutationObserver?: typeof MutationObserver }): void {
  tratar(win, 0);
  const Observador = win.MutationObserver;
  if (!Observador) return;
  // So quando entra um iframe: a pagina do SEI muda o tempo todo e o resto nao interessa.
  new Observador((mutacoes) => {
    const entrouQuadro = mutacoes.some((m) =>
      [...m.addedNodes].some((n) => {
        const el = n as Element;
        return el.nodeType === 1 && (el.tagName === "IFRAME" || el.tagName === "FRAME" || !!el.querySelector?.("iframe, frame"));
      }),
    );
    if (entrouQuadro) tratar(win, 0);
  }).observe(win.document.documentElement, { childList: true, subtree: true });
}
