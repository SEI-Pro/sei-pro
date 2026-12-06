/**
 * Interruptor do nucleo (a virada do monolito `sei-pro-editor.js` para TS). Ligado: o bundle assume o
 * papel do monolito e do adapter legado e o `init.js` nao os carrega. O `editor/build.mjs` o fixa em
 * `true`; sem o atributo `data-seipro-editor-ts` (bundle nao carregou) o legado ainda roda.
 */

/** Id gravado em `data-seipro-editor-ts` quando o nucleo assume; o `init.js` o procura pelo literal. */
export const ID_NUCLEO = "nucleo";

/** `__SPRO_NUCLEO__` e trocado pelo esbuild; em teste (tsx) nao existe e vale o padrao do build, `true`. */
export const NUCLEO_ATIVO: boolean = typeof __SPRO_NUCLEO__ !== "undefined" ? __SPRO_NUCLEO__ : true;
