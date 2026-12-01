// Ponto de entrada do chrome-shim.js (bundle do esbuild; a Task 4 define __SEIPRO_MANIFESTO__).
import { storageEmMemoria } from "./armazenamento";
import { instalarShim } from "./instalar";

declare const __SEIPRO_MANIFESTO__: object;

function storageOuMemoria(nome: "localStorage" | "sessionStorage"): Storage {
  try {
    const s = window[nome];
    if (s) return s;
  } catch {
    // acesso negado (dados do site bloqueados)
  }
  return storageEmMemoria();
}

const dados = (window as unknown as { SEIPRO_MODULO?: { base?: string } }).SEIPRO_MODULO;

instalarShim(window, {
  base: dados?.base ?? "/sei/modulos/seipro/",
  manifesto: __SEIPRO_MANIFESTO__,
  local: storageOuMemoria("localStorage"),
  sessao: storageOuMemoria("sessionStorage"),
});
