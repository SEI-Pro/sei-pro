/**
 * HTML publicado pelo Google (Docs exportado ou Planilhas "na Web") no formato do SEI, num documento inerte: as regras das
 * classes do `<style>` (lidas como texto, sem CSSOM) viram marcas (`em`, `strong`, `u`, `s`, `sub`, `sup`), as classes de
 * paragrafo do SEI e estilo em linha. Porta a `DocsToSEI`/`convertCSSToStyle` do legado, que nunca chegou a rodar.
 * So mexe no documento importado; o que executa sai depois, no sanitizador.
 */

type Estilo = Map<string, string>;

const MANTIDOS_NO_SPAN = ["color", "background-color"];
const MANTIDOS_NA_LISTA = [
  "margin",
  "margin-left",
  "margin-top",
  "margin-right",
  "padding",
  "padding-left",
  "padding-top",
  "padding-right",
  ...MANTIDOS_NO_SPAN,
];

/** `text-align` -> classe do SEI no texto e a variante dentro de celula. */
const ESQUERDA: [string, string] = ["Texto_Alinhado_Esquerda", "Tabela_Texto_Alinhado_Esquerda"];
const CLASSES_DE_ALINHAMENTO: Record<string, [string, string]> & { left: [string, string] } = {
  left: ESQUERDA,
  center: ["Texto_Centralizado", "Tabela_Texto_Centralizado"],
  right: ["Texto_Alinhado_Direita", "Tabela_Texto_Alinhado_Direita"],
  justify: ["Texto_Justificado", "Tabela_Texto_Justificado"],
};

function declaracoes(corpo: string): Estilo {
  const estilo: Estilo = new Map();
  for (const parte of corpo.split(";")) {
    const doisPontos = parte.indexOf(":");
    const nome = parte.slice(0, doisPontos).trim().toLowerCase();
    const valor = parte.slice(doisPontos + 1).trim();
    if (doisPontos > 0 && nome && valor) estilo.set(nome, valor);
  }
  return estilo;
}

/** As regras por classe gerada: `.c3{...}` no Docs, `.ritz .waffle .s0{...}` nas Planilhas. */
function regrasDasClasses(doc: Document): Map<string, Estilo> {
  const regras = new Map<string, Estilo>();
  for (const folha of doc.querySelectorAll("style")) {
    const css = (folha.textContent ?? "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/@import\s+(url\([^)]*\)|[^;{]*)\s*;?/g, "");
    for (const [, seletores = "", corpo = ""] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      for (const seletor of seletores.split(",")) {
        const classe = /^(?:\.[\w-]+\s+)*\.([cs]\d+)$/.exec(seletor.trim())?.[1];
        if (!classe) continue;
        const estilo = regras.get(classe) ?? new Map();
        for (const [k, v] of declaracoes(corpo)) estilo.set(k, v);
        regras.set(classe, estilo);
      }
    }
  }
  return regras;
}

function gravarEstilo(el: Element, novo: Iterable<[string, string]>): void {
  const estilo = declaracoes(el.getAttribute("style") ?? "");
  for (const [k, v] of novo) estilo.set(k, v);
  const texto = [...estilo].map(([k, v]) => `${k}:${v};`).join("");
  if (texto) el.setAttribute("style", texto);
  else el.removeAttribute("style");
}

const so = (estilo: Estilo, nomes: string[]): Array<[string, string]> => [...estilo].filter(([k]) => nomes.includes(k));

/** Poe o conteudo de `el` dentro de um elemento `tag` novo. */
function embrulhar(el: Element, tag: string): Element {
  const novo = el.ownerDocument.createElement(tag);
  while (el.firstChild) novo.append(el.firstChild);
  el.append(novo);
  return novo;
}

function marcas(el: Element, estilo: Estilo): void {
  const peso = estilo.get("font-weight") ?? "";
  const decoracao = estilo.get("text-decoration") ?? "";
  const alinhamento = estilo.get("vertical-align") ?? "";
  if (estilo.get("font-style") === "italic") embrulhar(el, "em");
  if (peso === "bold" || peso === "bolder" || Number.parseFloat(peso) >= 600) embrulhar(el, "strong");
  if (decoracao.includes("underline")) embrulhar(el, "u");
  if (decoracao.includes("line-through")) embrulhar(el, "s");
  if (alinhamento === "sub") embrulhar(el, "sub");
  else if (alinhamento === "super") embrulhar(el, "sup");
}

function classeDoParagrafo(p: Element, estilo: Estilo): string {
  if (p.classList.contains("Tabela_Texto_Alinhado_Esquerda")) return "Tabela_Texto_Alinhado_Esquerda";
  const alinhamento = p.classList.contains("Texto_Centralizado") ? "center" : (estilo.get("text-align") ?? "");
  const [normal, naTabela] = CLASSES_DE_ALINHAMENTO[alinhamento] ?? CLASSES_DE_ALINHAMENTO.left;
  return p.closest("td, th") ? naTabela : normal;
}

/** Planilha publicada: todas as abas, o nome de cada uma antes dela, sem a barra de abas, o rodape e os numeros de linha. */
function arrumarPlanilha(doc: Document): void {
  const janela = doc.getElementById("sheets-viewport");
  if (!janela) return;
  for (const aba of janela.querySelectorAll("div[id]")) {
    const nome = doc.getElementById(`sheet-button-${aba.id}`)?.textContent;
    if (!nome) continue;
    const estilo = declaracoes(aba.getAttribute("style") ?? "");
    if (estilo.get("display") === "none") estilo.delete("display");
    aba.removeAttribute("style");
    gravarEstilo(aba, estilo);
    const paragrafo = (negrito?: string) => {
      const p = doc.createElement("p");
      p.setAttribute("class", "Texto_Alinhado_Esquerda");
      const dentro = doc.createElement(negrito ? "strong" : "br");
      if (negrito) dentro.textContent = negrito;
      p.append(dentro);
      return p;
    };
    aba.prepend(paragrafo(), paragrafo(nome), paragrafo());
  }
  gravarEstilo(janela, [["display", "contents"]]);
  for (const el of doc.querySelectorAll("#top-bar, #footer, tbody th.row-headers-background, thead th.row-header")) el.remove();
}

export function converterGoogle(doc: Document): void {
  const regras = regrasDasClasses(doc);
  const corpo = doc.body;
  // os paragrafos novos (nomes das abas, itens de lista) ja nascem com a classe: a lista e tirada antes
  const elementos = [...corpo.querySelectorAll("*")];
  for (const el of elementos) {
    const classes = [...el.classList].filter((c) => /^[cs]\d+$/.test(c));
    const estilo: Estilo = new Map();
    for (const [classe, declarado] of regras) if (classes.includes(classe)) for (const [k, v] of declarado) estilo.set(k, v);
    const tag = el.tagName;
    for (const c of classes) el.classList.remove(c);
    if (el.getAttribute("class") === "") el.removeAttribute("class");

    if (tag === "P") {
      marcas(el, estilo);
      el.classList.add(classeDoParagrafo(el, estilo));
    } else if (tag === "SPAN") {
      // span sem classe (o que envolve imagem, p.ex.) nao e tocado
      if (!classes.length) continue;
      marcas(el, estilo);
      gravarEstilo(el, so(estilo, MANTIDOS_NO_SPAN));
      if (!el.attributes.length) el.replaceWith(...el.childNodes);
    } else if (tag === "LI" || tag === "UL" || tag === "OL") {
      gravarEstilo(el, so(estilo, MANTIDOS_NA_LISTA));
      if (tag === "LI" && !el.querySelector("p.Tabela_Texto_Alinhado_Esquerda")) {
        const p = embrulhar(el, "p");
        p.setAttribute("class", "Tabela_Texto_Alinhado_Esquerda");
        p.setAttribute("style", "display:contents;");
      }
    } else if (tag === "TABLE") {
      gravarEstilo(el, [["margin", "auto"]]);
    } else if (classes.length) {
      gravarEstilo(el, estilo);
    }
  }
  arrumarPlanilha(doc);
}
