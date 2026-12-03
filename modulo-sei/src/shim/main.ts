// Ponto de entrada do chrome-shim.js (bundle do esbuild; a Task 4 define __SEIPRO_MANIFESTO__).
import { storageEmMemoria } from "./armazenamento";
import { type ConfiguracaoModulo, configuracaoDoSrc } from "./configuracao";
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

const janela = window as unknown as { SEIPRO_MODULO?: ConfiguracaoModulo };
// Paginas ext/html: sem injetor nao ha SEIPRO_MODULO; deriva do src deste script (<base>compat/chrome-shim.js).
if (!janela.SEIPRO_MODULO) {
  const src = (document.currentScript as HTMLScriptElement | null)?.src;
  if (src) janela.SEIPRO_MODULO = configuracaoDoSrc(src, (__SEIPRO_MANIFESTO__ as { version: string }).version);
}
const dados = janela.SEIPRO_MODULO;

instalarShim(window, {
  base: dados?.base ?? "/sei/modulos/seipro/",
  manifesto: __SEIPRO_MANIFESTO__,
  local: storageOuMemoria("localStorage"),
  sessao: storageOuMemoria("sessionStorage"),
});
