import type { Editor } from "../adaptador";
import type { Contexto } from "../recursos/tipos";
import { instalarCompat } from "./compat";
import { aplicarCssCk4, aplicarCssCk5, religarCssNoContentDom } from "./css-conteudo";

/** Documento (iframe) do corpo da secao CK4; null se a instancia ainda nao o tem. */
function documentoDaSecao(c: Contexto, editor: Editor): Document | null {
  return c.adaptador.getBodyContainer(editor)?.ownerDocument ?? null;
}

/** Ponto de entrada do nucleo: a ordem do antigo `addButton` + `initFunctions`. As proximas tarefas o preenchem. */
export function iniciarNucleo(c: Contexto): void {
  instalarCompat(c);
  if (c.adaptador.versao === 5) {
    aplicarCssCk5(c.doc);
    return;
  }
  for (const editor of c.adaptador.getAllInstances()) {
    const doc = documentoDaSecao(c, editor);
    // CSS em toda secao (inclusive somente leitura: Cabecalho e Titulo do SEI 4.1); o listener religa depois de setData.
    if (doc && doc !== c.doc) aplicarCssCk4(c, doc, editor);
    religarCssNoContentDom(c, editor);
  }
}
