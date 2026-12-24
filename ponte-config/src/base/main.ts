/** Entrada: aqui entra o `chrome.runtime` (ou o shim do Modulo SEI Pro). */
import { iniciar } from "./iniciar";

iniciar(document, window, { url: (caminho) => chrome.runtime.getURL(caminho) });
