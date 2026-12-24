import { depsDaExtensao } from "./deps";
import { iniciarOpcoes } from "./iniciar";

declare const browser: unknown;

iniciarOpcoes(document, window, depsDaExtensao({ chrome, browser: typeof browser === "undefined" ? undefined : browser }));
