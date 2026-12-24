/**
 * Content script `js/ponte-config-opcoes.js`: o que sai das opcoes do usuario para o `localStorage` do SEI. O manifest o
 * lista SO onde o `init.js` rodava (listas, processo, quadros do Controle e editor): a chave do Atividades nao pode ir
 * parar num site qualquer que case com os padroes amplos do `ponte-config.js`.
 */
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { carregarAtividades, guardarConfigNaPagina } from "../base/config";
import { passo } from "../passo";

export const MARCA = "data-seipro-ponte-config-opcoes";

export interface DepsOpcoes {
  lerDataValues(): Promise<unknown>;
  /** Mudanca do `dataValues` na area `sync` (outro computador, a pagina de opcoes). */
  aoMudarDataValues(receber: (novo: unknown) => void): void;
}

export function iniciarOpcoes(doc: Document, win: Window, deps: DepsOpcoes): void {
  if (extensaoDeveCeder(doc, win)) return;
  if (!doc.documentElement || doc.documentElement.hasAttribute(MARCA)) return;
  doc.documentElement.setAttribute(MARCA, "1");

  passo(() => deps.aoMudarDataValues((novo) => passo(() => guardarConfigNaPagina(win.localStorage, novo))));
  void (async () => {
    let dataValues: unknown;
    try {
      dataValues = await deps.lerDataValues();
    } catch (e) {
      return console.warn("[SEI Pro]", e); // sem acesso as opcoes (extensao recarregada): o cache fica como esta
    }
    passo(() => guardarConfigNaPagina(win.localStorage, dataValues));
    passo(() => carregarAtividades(win.localStorage, dataValues, win.location.search));
  })();
}
