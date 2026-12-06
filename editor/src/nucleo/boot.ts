import type { Editor } from "../adaptador";
import type { Contexto } from "../recursos/tipos";
import { ambienteBarra } from "./barra/catalogo";
import { montarBarra, quandoExistir } from "./barra/montar";
import { instalarCompat } from "./compat";
import { aplicarCssCk4, aplicarCssCk5, religarCssNoContentDom } from "./css-conteudo";

/** Espera pela barra do editor: como `addButton(9000)` do legado (-100 a cada 500 ms): 90 tentativas, ~45 s. */
const TENTATIVAS_DA_BARRA = 90;

/** Documento (iframe) do corpo da secao CK4; null se a instancia ainda nao o tem. */
function documentoDaSecao(c: Contexto, editor: Editor): Document | null {
  return c.adaptador.getBodyContainer(editor)?.ownerDocument ?? null;
}

/** Ponto de entrada do nucleo: a ordem do antigo `addButton` + `initFunctions`. As proximas tarefas o preenchem. */
export function iniciarNucleo(c: Contexto): void {
  instalarCompat(c);
  const ck5 = c.adaptador.versao === 5;
  if (ck5) aplicarCssCk5(c.doc);
  else
    for (const editor of c.adaptador.getAllInstances()) {
      const doc = documentoDaSecao(c, editor);
      // CSS em toda secao (inclusive somente leitura: Cabecalho e Titulo do SEI 4.1); o listener religa depois de setData.
      if (doc && doc !== c.doc) aplicarCssCk4(c, doc, editor);
      religarCssNoContentDom(c, editor);
    }
  // a barra do editor pode chegar depois do boot: espera por ela (a cada 500 ms, ~45 s, como o legado)
  quandoExistir(c, ck5 ? ".ck.ck-toolbar__items" : "span.cke_toolbox", () => montarBarra(c, ambienteBarra(c)), TENTATIVAS_DA_BARRA);
}
