/**
 * Interruptor do nucleo (a virada do monolito `sei-pro-editor.js` para TS). Com ele ligado o bundle
 * assume o papel do monolito e do adapter legado e o `init.js` nao os carrega. Fica `false` ate a
 * ultima tarefa do plano, que o fixa em `true`.
 */

/** Id gravado em `data-seipro-editor-ts` quando o nucleo assume; o `init.js` o procura pelo literal. */
export const ID_NUCLEO = "nucleo";

/** `__SPRO_NUCLEO__` e trocado pelo esbuild; em teste (tsx) nao existe e vale `false`. */
export const NUCLEO_ATIVO: boolean = typeof __SPRO_NUCLEO__ !== "undefined" ? __SPRO_NUCLEO__ : false;
