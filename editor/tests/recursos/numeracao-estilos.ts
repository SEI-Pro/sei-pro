import {
  classeSimples,
  classesNumeradas,
  corrigirSubitens,
  cssFonteDoNumero,
  divSemAtributos,
  ehNumerado,
  recurso,
} from "../../src/recursos/numeracao-estilos";
import { checar, igual, secao } from "../util";

// biome-ignore lint/suspicious/noExplicitAny: falsos minimos do model do CKEditor 5
type Qualquer = any;

/** Documento falso so com as folhas de estilo (selectorText + style), como o navegador expoe. */
function docCom(regras: Array<[string, Record<string, string>]>): Document {
  const cssRules = regras.map(([selectorText, style]) => ({ selectorText, style }));
  return {
    styleSheets: [
      { cssRules },
      {
        get cssRules() {
          throw new Error("outra origem");
        },
      },
    ],
  } as unknown as Document;
}

/** Elemento falso do model: nome, atributos e filhos. */
function el(nome: string, atributos: Record<string, unknown> = {}, filhos: Qualquer[] = []): Qualquer {
  const e: Qualquer = {
    nome,
    filhos,
    pai: null,
    is: (tipo: string, n?: string) => tipo === "element" && (n === undefined || n === nome),
    getAttribute: (k: string) => atributos[k],
    getAttributeKeys: () => Object.keys(atributos)[Symbol.iterator](),
    getChildren: () => e.filhos[Symbol.iterator](),
    isAttached: () => true,
  };
  for (const f of filhos) f.pai = e;
  return e;
}

/** Editor falso: um root, post-fixer guardado, writer que achata (unwrap) e percorre a arvore. */
function editorCom(raiz: Qualquer): { ed: Qualquer; posFixers: Qualquer[] } {
  const posFixers: Qualquer[] = [];
  const percorrer = (no: Qualquer): Qualquer[] => no.filhos.flatMap((f: Qualquer) => [{ item: f }, ...percorrer(f)]);
  const writer = {
    createRangeIn: (r: Qualquer) => ({ getWalker: () => percorrer(r) }),
    unwrap: (d: Qualquer) => {
      const irmaos = d.pai.filhos;
      irmaos.splice(irmaos.indexOf(d), 1, ...d.filhos);
      for (const f of d.filhos) f.pai = d.pai;
    },
  };
  const ed = {
    model: {
      document: { getRootNames: () => ["main"], getRoot: () => raiz, registerPostFixer: (fn: Qualquer) => posFixers.push(fn) },
      enqueueChange: (_o: unknown, fn: Qualquer) => fn(writer),
    },
  };
  return { ed, posFixers };
}

const nomes = (raiz: Qualquer) => raiz.filhos.map((f: Qualquer) => f.nome);

export function verificarNumeracaoEstilos(): void {
  secao("numeracao-estilos: classes numeradas e fonte do numero");
  igual("classeSimples", ["p.Item_Nivel1", ".Item_Nivel2::before", ".a .b", "div.x"].map(classeSimples), [
    "Item_Nivel1",
    "Item_Nivel2",
    null,
    null,
  ]);
  const doc = docCom([
    [".Item_Nivel1", { counterIncrement: "n1", counterReset: "n2", fontFamily: "Times New Roman", fontSize: "12pt" }],
    [".Item_Nivel2::before", { content: 'counter(n1) "." counter(n2)' }],
    [".Texto_Corpo_10", { fontFamily: "Arial", fontSize: "10pt" }],
    [".Sem_Contador", { counterReset: "none", fontFamily: "Arial" }],
  ]);
  igual(
    "acha as classes que numeram com contador (e ignora folha de outra origem)",
    [...classesNumeradas(doc)],
    ["Item_Nivel1", "Item_Nivel2"],
  );
  const css = cssFonteDoNumero(doc, (s) => s);
  checar(
    "numero da lista com a fonte e o tamanho do estilo",
    css.includes("li:has(> p.Texto_Corpo_10:first-child)::before{font-family:Arial;font-size:10pt;}"),
  );
  checar("regra ::before nao gera fonte", !css.includes("Item_Nivel2"));

  secao("numeracao-estilos: div sem atributos com paragrafo numerado");
  const num = new Set(["Item_Nivel1", "Item_Nivel2"]);
  checar("estilo do SEI numerado", ehNumerado(el("paragraph", { estilo: "Item_Nivel1" }), num));
  checar("classe GHS numerada", ehNumerado(el("paragraph", { htmlPAttributes: { classes: ["x", "Item_Nivel2"] } }), num));
  checar("paragrafo comum nao", !ehNumerado(el("paragraph", { estilo: "Texto_Corpo_10" }), num));
  checar("div vazio de atributos", divSemAtributos(el("htmlDiv")));
  checar("div com classe fica", !divSemAtributos(el("htmlDiv", { htmlDivAttributes: { classes: ["algo"] } })));
  checar("div item de lista fica", !divSemAtributos(el("htmlDiv", { listItemId: "a1" })));

  const p = (estilo: string) => el("paragraph", { estilo });
  const raiz = el("$root", {}, [
    p("Item_Nivel1"),
    p("Item_Nivel2"),
    el("htmlDiv", {}, [p("Item_Nivel1")]),
    p("Item_Nivel2"),
    el("htmlDiv", { htmlDivAttributes: { classes: ["algo"] } }, [p("Item_Nivel1")]),
    el("htmlDiv", {}, [p("Texto_Corpo_10")]),
    el("blockQuote", {}, [p("Item_Nivel1")]),
  ]);
  const docNum = docCom([
    [".Item_Nivel1", { counterReset: "n2" }],
    [".Item_Nivel2", { counterIncrement: "n2" }],
  ]);
  const { ed, posFixers } = editorCom(raiz);
  corrigirSubitens(ed, docNum);
  igual("ao abrir: desfaz so o div sem atributos com numerado", nomes(raiz), [
    "paragraph",
    "paragraph",
    "paragraph",
    "paragraph",
    "htmlDiv",
    "htmlDiv",
    "blockQuote",
  ]);
  igual("registra um post-fixer (colagens depois)", posFixers.length, 1);
  corrigirSubitens(ed, docNum);
  igual("idempotente", posFixers.length, 1);
  raiz.filhos.push(el("htmlDiv", {}, [p("Item_Nivel1")]));
  raiz.filhos.at(-1).pai = raiz;
  const { createRangeIn, unwrap } = (() => {
    const percorrer = (no: Qualquer): Qualquer[] => no.filhos.flatMap((f: Qualquer) => [{ item: f }, ...percorrer(f)]);
    return {
      createRangeIn: (r: Qualquer) => ({ getWalker: () => percorrer(r) }),
      unwrap: (d: Qualquer) => {
        const irmaos = d.pai.filhos;
        irmaos.splice(irmaos.indexOf(d), 1, ...d.filhos);
      },
    };
  })();
  checar("post-fixer: corrige colagem nova e pede nova passada", posFixers[0]({ createRangeIn, unwrap }) === true);
  checar("post-fixer: sem nada a corrigir devolve false", posFixers[0]({ createRangeIn, unwrap }) === false);

  secao("numeracao-estilos: opcoes");
  let chamadas = 0;
  const ctx = (opcoes: Record<string, boolean>): Qualquer => ({
    adaptador: { versao: 5, getInstance: () => ({ model: { document: { registerPostFixer: () => chamadas++ } } }) },
    doc: { getElementById: () => ({}) },
    win: {},
    checkOpcao: (n: string) => opcoes[n] !== false,
  });
  recurso.iniciar?.(ctx({ numeracaosubitens: false, numerolistafonte: false }));
  igual("opcoes desligadas: nao registra nada", chamadas, 0);
  recurso.iniciar?.({ ...ctx({}), adaptador: { versao: 4, getInstance: () => null } });
  igual("CK4: nao faz nada", chamadas, 0);
}
