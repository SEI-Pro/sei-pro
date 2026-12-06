import type { Contexto } from "../recursos/tipos";
import { instalarCompat } from "./compat";

/** Ponto de entrada do nucleo: a ordem do antigo `addButton` + `initFunctions`. As proximas tarefas o preenchem. */
export function iniciarNucleo(c: Contexto): void {
  instalarCompat(c);
}
