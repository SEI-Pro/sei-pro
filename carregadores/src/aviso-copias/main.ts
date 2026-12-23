/** Content script do aviso de copias duplicadas do SEI Pro (so no quadro do topo; a logica fica em `aviso.ts`). */
import { iniciarAviso } from "./aviso";

iniciarAviso(document, window, chrome.runtime, (url) =>
  fetch(url, { method: "HEAD", cache: "no-store" }).then(
    (r) => r.ok,
    () => false,
  ),
);
