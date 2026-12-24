import { injetarFerramentas } from "./injetar";

injetarFerramentas(document, window, (caminho) => chrome.runtime.getURL(caminho));
