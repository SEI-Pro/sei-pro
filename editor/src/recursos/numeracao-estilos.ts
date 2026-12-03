import type { Contexto, Recurso } from "./tipos";

/**
 * Numeracao dos estilos de paragrafo no SEI 5 (CKEditor 5). Duas correcoes, cada uma com sua opcao:
 *
 * 1) `numeracaosubitens`: os estilos de paragrafo numerado do orgao (ex.: Item_Nivel1/Item_Nivel2) numeram com contadores
 *    CSS; o nivel 1 faz `counter-reset` do nivel 2. Se o paragrafo de nivel 1 fica dentro de um `<div>` sem atributos
 *    (residuo de texto colado), o reset so vale dentro desse div e os subitens de fora continuam a contagem (2., 2.6, 2.7).
 *    Um post-fixer no model desfaz esses `htmlDiv`; vale para a tela e para o que e salvo. E o que o "recortar e colar
 *    de novo" faz a mao.
 * 2) `numerolistafonte`: o SEI desenha o numero da lista (`ol.infra-editor__lista li::before`) com a fonte do editor, e
 *    nao com a do estilo do paragrafo do item. CSS gerado a partir dos estilos do proprio orgao; so a tela do editor.
 */

// biome-ignore lint/suspicious/noExplicitAny: model/writer do CKEditor 5 sem tipos neste projeto
type Qualquer = any;

export const ID_CSS_FONTE_NUMERO = "seipro-numero-lista-fonte";

/** Percorre as regras de estilo de todas as folhas acessiveis (inclui @media). */
function cadaRegra(doc: Document, fn: (r: CSSStyleRule) => void): void {
  for (const folha of Array.from(doc.styleSheets)) {
    let regras: CSSRuleList | null = null;
    try {
      regras = folha.cssRules;
    } catch {
      continue; // folha de outra origem
    }
    const andar = (lista: CSSRuleList): void => {
      for (const r of Array.from(lista)) {
        const grupo = r as CSSGroupingRule;
        const estilo = r as CSSStyleRule;
        if (grupo.cssRules && !estilo.selectorText) andar(grupo.cssRules);
        else if (estilo.selectorText && estilo.style) fn(estilo);
      }
    };
    if (regras) andar(regras);
  }
}

/** ".Classe", "p.Classe", ".Classe::before" -> "Classe". */
export function classeSimples(seletor: string): string | null {
  const m = seletor.trim().match(/^(?:p)?\.([\w\u00C0-\u017F-]+)(?:::?before)?$/);
  return m ? (m[1] as string) : null;
}

/** Classes de paragrafo do orgao que numeram com contador CSS (counter-reset / counter-increment / counter()). */
export function classesNumeradas(doc: Document): Set<string> {
  const s = new Set<string>();
  cadaRegra(doc, (r) => {
    const st = r.style;
    const usa =
      (st.counterReset && st.counterReset !== "none") ||
      (st.counterIncrement && st.counterIncrement !== "none") ||
      /counter\(/.test(st.content || "");
    if (!usa) return;
    for (const sel of r.selectorText.split(",")) {
      const c = classeSimples(sel);
      if (c) s.add(c);
    }
  });
  return s;
}

/** Paragrafo do model com estilo numerado (atributo `estilo` do SEI ou classe liberada pelo GHS). */
export function ehNumerado(item: Qualquer, numeradas: Set<string>): boolean {
  if (!item?.is?.("element", "paragraph")) return false;
  const estilo = item.getAttribute("estilo");
  if (estilo && numeradas.has(estilo)) return true;
  const ghs = item.getAttribute("htmlPAttributes");
  return !!ghs?.classes?.some((c: string) => numeradas.has(c));
}

/** `htmlDiv` sem classe, estilo nem atributos (nem de lista): nao tem funcao no documento. */
export function divSemAtributos(el: Qualquer): boolean {
  const chaves = Array.from(el.getAttributeKeys() as Iterable<string>);
  if (chaves.some((k) => k !== "htmlDivAttributes")) return false;
  const a = el.getAttribute("htmlDivAttributes");
  return !a || (!a.classes?.length && !(a.styles && Object.keys(a.styles).length) && !(a.attributes && Object.keys(a.attributes).length));
}

function divsParaDesfazer(writer: Qualquer, editor: Qualquer, numeradas: Set<string>): Qualquer[] {
  const achados: Qualquer[] = [];
  for (const nome of editor.model.document.getRootNames() as string[]) {
    const raiz = editor.model.document.getRoot(nome);
    if (!raiz?.isAttached()) continue;
    for (const { item } of writer.createRangeIn(raiz).getWalker({ ignoreElementEnd: true })) {
      if (item.is("element", "htmlDiv") && divSemAtributos(item) && Array.from(item.getChildren()).some((f) => ehNumerado(f, numeradas)))
        achados.push(item);
    }
  }
  return achados;
}

/** Registra o post-fixer e corrige, uma vez, o documento que ja abriu com o problema (fora do desfazer). */
export function corrigirSubitens(editor: Qualquer, doc: Document): void {
  if (!editor || editor.__seiProNumeracao) return;
  editor.__seiProNumeracao = true;
  let numeradas: Set<string> | null = null;
  const lista = () => {
    if (!numeradas) numeradas = classesNumeradas(doc);
    return numeradas;
  };
  // ponytail: varre o documento inteiro a cada alteracao; trocar pelo differ se pesar em documento muito grande.
  editor.model.document.registerPostFixer((writer: Qualquer) => {
    const divs = divsParaDesfazer(writer, editor, lista());
    for (const d of divs.reverse()) writer.unwrap(d);
    return divs.length > 0;
  });
  editor.model.enqueueChange({ isUndoable: false }, (writer: Qualquer) => {
    for (const d of divsParaDesfazer(writer, editor, lista()).reverse()) writer.unwrap(d);
  });
}

/** CSS que faz o numero da lista (li::before) usar a fonte e o tamanho do estilo do paragrafo do item. */
export function cssFonteDoNumero(doc: Document, escapar: (s: string) => string): string {
  const css: string[] = [];
  cadaRegra(doc, (r) => {
    const c = classeSimples(r.selectorText);
    if (!c || !r.style.fontFamily || /::?before$/.test(r.selectorText)) return;
    const tamanho = r.style.fontSize ? `font-size:${r.style.fontSize};` : "";
    css.push(
      `.ck-content ol.infra-editor__lista li:has(> p.${escapar(c)}:first-child)::before{font-family:${r.style.fontFamily};${tamanho}}`,
    );
  });
  return css.join("\n");
}

export function aplicarFonteDoNumero(doc: Document, win: Window): void {
  if (doc.getElementById(ID_CSS_FONTE_NUMERO)) return;
  const escapar = (win as Qualquer).CSS?.escape ?? ((s: string) => s);
  const css = cssFonteDoNumero(doc, escapar);
  if (!css) return;
  const el = doc.createElement("style");
  el.id = ID_CSS_FONTE_NUMERO;
  el.textContent = css;
  doc.head.appendChild(el);
}

export const recurso: Recurso = {
  id: "numeracao-estilos",
  globais: () => ({}),
  iniciar(c: Contexto) {
    if (c.adaptador.versao !== 5) return;
    try {
      if (c.checkOpcao("numeracaosubitens")) corrigirSubitens(c.adaptador.getInstance(), c.doc);
      if (c.checkOpcao("numerolistafonte")) aplicarFonteDoNumero(c.doc, c.win);
    } catch {
      /* editor nao pronto: segue sem a correcao */
    }
  },
};
