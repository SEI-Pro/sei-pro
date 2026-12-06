import { valorOpcaoLegada } from "@comum/opcoes/legadas";
import type { Editor } from "../adaptador";
import { lerConfigBase } from "../opcoes";
import { criarEscritaInterativa, type EscritaInterativa } from "../recursos/escrita-interativa";
import type { Contexto } from "../recursos/tipos";

/**
 * Teclas do editor CK4 que o antigo monolito (apagado) tratava em `stylesEditorKeystroke` e `setOnKeyEditor`: atalhos dos estilos de
 * formatacao do SEI (Ctrl/Alt/Shift + 0-9, A-Z), dicas das combinacoes no painel "Estilos de Formatacao" e as teclas
 * da escrita interativa (`#` e `@`).
 */

/** Os modificadores do `CKEDITOR` (so o que as combinacoes usam). */
export interface ModificadoresCk {
  CTRL: number;
  ALT: number;
  SHIFT: number;
}

/** O que o CK4 expoe da instancia para os atalhos. */
interface Ck4Atalhos {
  addCommand(nome: string, def: { exec(editor: Ck4Atalhos): unknown }): void;
  setKeystroke(tecla: number, comando: unknown): void;
  getSelection(): { getStartElement(): { $?: Element } | null } | null;
}

/** O evento `key` do CK4. */
interface EventoTecla {
  data?: { keyCode?: number };
  cancel(): void;
  stop(): void;
}

/** Estilos de formatacao com atalho: do 0 ao 9 e do A ao Z. */
const MAX_ATALHOS = 36;
/** Espera entre a tecla e a leitura do que foi digitado (o `setTimeout` do legado). */
const ATRASO_DIGITAR_MS = 10;
/** Espera para repetir as dicas do painel, que o CK4 pode montar depois do clique. */
const ATRASO_PAINEL_MS = 50;

const CSS_PAINEL =
  ".cke_panel_listItem a p { overflow: hidden; }" +
  " .cke_panel_listItem a { padding-right: 160px; position: relative; }" +
  " sup { position: absolute; right: 10px; font-family: monospace; background: #ccc; padding: 3px 5px;" +
  " border-radius: 5px; opacity: 0.5; top: calc(50% - 10px); }";

/**
 * Nomes dos estilos de formatacao que o SEI configura no editor (o antigo `getStylesOnEditor`): o `<script>` inline da pagina
 * com `stylesheetParser_validSelectors` traz as classes entre parenteses. Sem `:before`, sem repetidos, em ordem alfabetica (como o `uniqPro` do legado); vazio se nao
 * houver. Vale o ultimo `<script>` que traga a chave, como no legado. So le o DOM (sem requisicao).
 */
export function estilosDoEditor(doc: Document): string[] {
  let estilos: string[] = [];
  for (const script of Array.from(doc.querySelectorAll("script"))) {
    if (script.hasAttribute("src")) continue;
    const texto = script.textContent ?? "";
    if (!texto.includes("stylesheetParser_validSelectors")) continue;
    estilos = [];
    if (!texto.includes("/")) continue;
    const achados: string[] = [];
    for (const parte of texto.split("/")) {
      if (!parte.includes("(")) continue;
      const m = parte.replace("(p)", "").match(/\(([^)]+)\)/);
      if (m) achados.push(m[0], m[1] as string);
    }
    const unido = achados
      .map((v) => v.replace("(", "").replace(")", ""))
      .join("|")
      .replace(":before", "")
      .replace("||", "|")
      .replace(/\\r\\n/g, "");
    if (!unido.includes("|")) continue;
    estilos = Array.from(new Set(unido.split("|")))
      .sort() // o `uniqPro` do legado ordena; os atalhos 0-9, A-Z seguem essa ordem
      .filter((v) => v !== "" && !v.includes("before"));
  }
  return estilos;
}

/**
 * A lista fica em memoria, por pagina. O legado a gravava no storage em `stylesEditor`, e so o monolito a lia; os dois
 * foram apagados, entao nada mais le nem grava a chave. Quem ja usou o legado guarda a chave antiga (inocua, nao e limpa).
 */
const estilosPorPagina = new WeakMap<Document, string[]>();

export function guardarEstilos(c: Contexto, estilos: string[]): void {
  estilosPorPagina.set(c.doc, estilos);
}

export function estilosGuardados(c: Contexto): string[] {
  return estilosPorPagina.get(c.doc) ?? [];
}

/** Tecla (codigo) do atalho do estilo de indice `i`: 0-9 viram '0'-'9' e 10-35 viram 'A'-'Z'; fora disso, sem atalho. */
export function teclaDoAtalho(i: number): number | null {
  if (i < 0 || i >= MAX_ATALHOS) return null;
  return i <= 9 ? 48 + i : 55 + i;
}

/** Modificadores da combinacao escolhida nas opcoes; vazio ou desconhecida valem como a primeira (Ctrl+Alt+Shift). */
export function modificadores(combinacao: string, ck: ModificadoresCk): number {
  switch (combinacao) {
    case "combinacaoteclas_2":
      return ck.CTRL + ck.SHIFT;
    case "combinacaoteclas_3":
      return ck.CTRL + ck.ALT;
    case "combinacaoteclas_4":
      return ck.ALT + ck.SHIFT;
    default:
      return ck.CTRL + ck.ALT + ck.SHIFT;
  }
}

/** O texto da combinacao nas dicas do painel (`CMD`/`OPTION` no Mac). */
export function rotuloCombinacao(combinacao: string, mac: boolean): string {
  switch (combinacao) {
    case "combinacaoteclas_2":
      return mac ? "CMD + SHIFT" : "CTRL + SHIFT";
    case "combinacaoteclas_3":
      return mac ? "CMD + OPTION" : "CTRL + ALT";
    case "combinacaoteclas_4":
      return mac ? "OPTION + SHIFT" : "ALT + SHIFT";
    default:
      return mac ? "CMD + OPTION + SHIFT" : "CTRL + ALT + SHIFT";
  }
}

/** `combinacaoteclas` do perfil gravado em `localStorage.configBasePro`; "" se ausente. */
export function combinacaoConfigurada(win: Window): string {
  try {
    const valor = valorOpcaoLegada(lerConfigBase(win.localStorage), "combinacaoteclas");
    return typeof valor === "string" ? valor : "";
  } catch {
    return "";
  }
}

function ehMac(win: Window): boolean {
  return String(win.navigator?.platform ?? "")
    .toUpperCase()
    .includes("MAC");
}

const atalhosLigados = new WeakSet<object>();

/**
 * Atalhos dos estilos de formatacao (com `teclasatalho` ligada), uma vez por instancia: um comando por estilo que poe a
 * classe no `<p>` do inicio da selecao e, para os 36 primeiros, `setKeystroke(modificadores + tecla)`.
 */
export function ligarAtalhosCk4(c: Contexto, editor: Editor, estilos: string[]): void {
  if (!c.checkOpcao("teclasatalho") || !estilos.length || atalhosLigados.has(editor)) return;
  const ck = (c.win as unknown as { CKEDITOR?: ModificadoresCk }).CKEDITOR;
  if (!ck) return;
  atalhosLigados.add(editor);
  const ed = editor as unknown as Ck4Atalhos;
  const mods = modificadores(combinacaoConfigurada(c.win), ck);
  estilos.forEach((estilo, i) => {
    ed.addCommand(estilo, {
      exec(e) {
        const el = e.getSelection()?.getStartElement()?.$;
        if (el && el.tagName === "P") el.setAttribute("class", estilo);
      },
    });
    const tecla = teclaDoAtalho(i);
    if (tecla !== null) ed.setKeystroke(mods + tecla, estilo);
  });
}

/** No documento do painel de estilos: o CSS uma vez e a combinacao (`<sup>`) antes do conteudo de cada estilo. */
export function dicasNoPainel(docPainel: Document, estilos: string[], combinacao: string, mac: boolean): void {
  const cabeca = docPainel.head ?? docPainel.documentElement;
  if (!docPainel.querySelector('style[data-style="seipro-styleeditor"]') && cabeca) {
    const estilo = docPainel.createElement("style");
    estilo.setAttribute("data-style", "seipro-styleeditor");
    estilo.textContent = CSS_PAINEL;
    cabeca.append(estilo);
  }
  for (const antiga of Array.from(docPainel.querySelectorAll("sup"))) antiga.remove();
  const rotulo = rotuloCombinacao(combinacao, mac);
  const links = Array.from(docPainel.querySelectorAll("li.cke_panel_listItem a"));
  estilos.forEach((estilo, i) => {
    const tecla = teclaDoAtalho(i);
    if (tecla === null) return;
    const sup = docPainel.createElement("sup");
    const forte = docPainel.createElement("strong");
    forte.textContent = String.fromCharCode(tecla);
    sup.append(docPainel.createTextNode(`${rotulo} + `), forte);
    for (const link of links) if (link.getAttribute("title") === estilo) link.prepend(sup.cloneNode(true));
  });
}

const dicasLigadas = new WeakSet<object>();

/** Um clique delegado no combo "Estilos de Formatacao": poe as dicas nos paineis (`iframe.cke_panel_frame`) da pagina. */
export function ligarDicasDoPainel(c: Contexto, estilos: string[]): void {
  if (!c.checkOpcao("teclasatalho") || !estilos.length || dicasLigadas.has(c.doc)) return;
  dicasLigadas.add(c.doc);
  const poner = () => {
    const combinacao = combinacaoConfigurada(c.win);
    const mac = ehMac(c.win);
    for (const quadro of Array.from(c.doc.querySelectorAll<HTMLIFrameElement>("iframe.cke_panel_frame"))) {
      const doc = quadro.contentDocument;
      if (doc) dicasNoPainel(doc, estilos, combinacao, mac);
    }
  };
  c.doc.addEventListener(
    "click",
    (ev) => {
      if (!(ev.target as Element | null)?.closest?.('a.cke_combo_button[href*="Estilos de Format"]')) return;
      poner();
      c.win.setTimeout(poner, ATRASO_PAINEL_MS); // o painel pode montar depois do clique
    },
    true,
  );
}

const teclasLigadas = new WeakSet<object>();

/**
 * Teclas da escrita interativa no CK4 (o `onKeyEditorPro`), uma vez por instancia: a tecla que a lista consome
 * (setas, Enter, Tab, Esc) e cancelada; as demais, 10 ms depois, deixam a lista reagir ao que foi digitado.
 */
export function ligarTeclasEscritaCk4(
  c: Contexto,
  editor: Editor,
  escrita: Pick<EscritaInterativa, "ck4Tecla" | "ck4AoDigitar"> = criarEscritaInterativa(c).api,
): void {
  if (teclasLigadas.has(editor)) return;
  teclasLigadas.add(editor);
  c.adaptador.on(editor, "key", function aoTeclar(evt: unknown) {
    const e = evt as EventoTecla;
    if (escrita.ck4Tecla(editor, Number(e.data?.keyCode))) {
      e.cancel();
      e.stop();
      return;
    }
    c.win.setTimeout(() => escrita.ck4AoDigitar(editor), ATRASO_DIGITAR_MS);
  });
}
