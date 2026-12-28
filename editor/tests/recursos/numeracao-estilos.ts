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
    parent: null,
    is: (tipo: string, n?: string) => tipo === "element" && (n === undefined || n === nome),
    getAttribute: (k: string) => atributos[k],
    getAttributeKeys: () => Object.keys(atributos)[Symbol.iterator](),
    getChildren: () => e.filhos[Symbol.iterator](),
    isAttached: () => true,
  };
  for (const f of filhos) f.parent = e;
  return e;
}

/** Editor falso: um root, post-fixer guardado, differ montado pelo teste, writer que achata (unwrap) e percorre a arvore. */
function editorCom(raiz: Qualquer) {
  const posFixers: Qualquer[] = [];
  const percursos: Qualquer[] = [];
  let mudancas: Qualquer[] = [];
  const percorrer = (no: Qualquer): Qualquer[] => no.filhos.flatMap((f: Qualquer) => [{ item: f }, ...percorrer(f)]);
  const writer = {
    createRangeIn: (r: Qualquer) => {
      percursos.push(r);
      return { getWalker: () => percorrer(r) };
    },
    unwrap: (d: Qualquer) => {
      const irmaos = d.parent.filhos;
      irmaos.splice(irmaos.indexOf(d), 1, ...d.filhos);
      for (const f of d.filhos) f.parent = d.parent;
    },
  };
  const ed = {
    model: {
      document: {
        getRootNames: () => ["main"],
        getRoot: () => raiz,
        registerPostFixer: (fn: Qualquer) => posFixers.push(fn),
        differ: { getChanges: () => mudancas },
      },
      enqueueChange: (_o: unknown, fn: Qualquer) => fn(writer),
    },
  };
  /** Roda o post-fixer com as mudancas dadas; devolve o retorno e os trechos percorridos. */
  const mudar = (m: Qualquer[]) => {
    mudancas = m;
    percursos.length = 0;
    return { refaz: posFixers[0](writer), percursos: [...percursos] };
  };
  const inserir = (pai: Qualquer, no: Qualquer): Qualquer => {
    pai.filhos.push(no);
    no.parent = pai;
    return { type: "insert", name: no.nome, position: { nodeAfter: no } };
  };
  return { ed, posFixers, mudar, inserir };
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
  const { ed, posFixers, mudar, inserir } = editorCom(raiz);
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
  const colado = mudar([inserir(raiz, el("htmlDiv", {}, [p("Item_Nivel1")]))]);
  checar("colagem: desfaz o bloco novo e pede nova passada", colado.refaz === true && nomes(raiz).at(-1) === "paragraph");
  checar("colagem: percorre so o que entrou, nao o documento", !colado.percursos.includes(raiz) && colado.percursos.length === 1);
  const digitado = mudar([{ type: "insert", name: "$text", position: { nodeAfter: null } }]);
  igual("digitar texto nao percorre nada", [digitado.refaz, digitado.percursos.length], [false, 0]);
  const comum = p("Texto_Corpo_10");
  inserir(raiz, el("htmlDiv", {}, [comum]));
  comum.getAttribute = () => "Item_Nivel1";
  const estilo = mudar([{ type: "attribute", attributeKey: "estilo", range: { start: { nodeAfter: comum } } }]);
  checar("aplicar estilo numerado dentro do bloco tambem o desfaz", estilo.refaz === true && comum.parent === raiz);
  const fora = el("htmlDiv", {}, [p("Item_Nivel1"), el("htmlDiv", {}, [p("Item_Nivel2")])]);
  mudar([inserir(raiz, fora)]);
  checar(
    "blocos aninhados: os dois saem",
    raiz.filhos.slice(-2).every((f: Qualquer) => f.nome === "paragraph"),
  );

  secao("numeracao-estilos: estilos do orgao que chegam depois");
  const tarde = docCom([[".notas-rodape__citacao::before", { content: "counter(nota)" }]]);
  const outra = editorCom(el("$root", {}, []));
  corrigirSubitens(outra.ed, tarde);
  (tarde.styleSheets as unknown as unknown[]).push({ cssRules: [{ selectorText: ".Item_Nivel1", style: { counterReset: "n2" } }] });
  const raizTarde = el("$root", {}, []);
  const depois = outra.mudar([outra.inserir(raizTarde, el("htmlDiv", {}, [p("Item_Nivel1")]))]);
  checar("folha nova refaz a lista de classes", depois.refaz === true && nomes(raizTarde).at(-1) === "paragraph");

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
