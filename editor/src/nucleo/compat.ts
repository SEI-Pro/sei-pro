import type { Editor, ItemMenu } from "../adaptador";
import type { Contexto } from "../recursos/tipos";
import { abrirHtml, type DefLegado } from "../ui/legado";

/** Funcoes do SEI 3/4 que o `sei-functions-pro.js` chama e que nao existem no SEI 5. */
const STUBS_INFRA = [
  "infraTooltipMostrar",
  "infraTooltipOcultar",
  "infraAbrirJanela",
  "infraArvoreAcao",
  "infraArvoreNo",
  "infraClientHeight",
  "infraClientWidth",
  "infraFormatarTamanhoBytes",
  "infraMenuSistemaEsquema",
] as const;

/** Modulo legado que continua sendo carregado pelo bundle (antes, pelo `loadModules` do adapter). */
const MODULO_TABELA_COLUNAS = "tabela-colunas";

export interface FachadaAdapter {
  readonly version: 0 | 4 | 5;
  waitReady(ms?: number): Promise<unknown>;
  getInstance(ref?: Element | null): Editor | null;
  getAllInstances(): Editor[];
  openDialog(def: DefLegado): unknown;
  addContextMenu(e: Editor, construtor: (alvo: Element | null) => ItemMenu[]): void;
  registerFeature(def: { id: string }): { id: string } | null;
  getFeatures(): { id: string }[];
}

/** O que `window.SeiProEditorAdapter` oferece a quem fica no legado (`tabela-colunas`) e ao registro dos recursos. */
export function fachadaAdapter(c: Contexto): FachadaAdapter {
  const recursos: { id: string }[] = [];
  return {
    get version() {
      return c.adaptador.versao;
    },
    waitReady: (ms) => c.adaptador.waitReady(ms ?? 15000),
    getInstance: (ref) => c.adaptador.getInstance(ref),
    getAllInstances: () => c.adaptador.getAllInstances(),
    openDialog: (def) => abrirHtml(c.win, c.doc, def ?? {}),
    addContextMenu: (e, construtor) => c.adaptador.addContextMenu(e, construtor),
    registerFeature(def) {
      if (!def?.id) return null;
      const i = recursos.findIndex((r) => r.id === def.id);
      if (i >= 0) recursos[i] = def;
      else recursos.push(def);
      return def;
    },
    getFeatures: () => recursos.slice(),
  };
}

/** Idempotente: stubs so onde faltam, classe `seiEditor`, fachada (se nao houver adapter) e o `tabela-colunas`. */
export function instalarCompat(c: Contexto): void {
  const w = c.win as unknown as Record<string, unknown>;
  for (const nome of STUBS_INFRA) if (typeof w[nome] === "undefined") w[nome] = () => {};
  c.doc.body.classList.add("seiEditor");
  if (!w.SeiProEditorAdapter) w.SeiProEditorAdapter = fachadaAdapter(c);
  if (c.base && !c.doc.querySelector(`script[data-seipro-editor="${MODULO_TABELA_COLUNAS}"]`)) {
    const s = c.doc.createElement("script");
    s.setAttribute("data-seipro-editor", MODULO_TABELA_COLUNAS);
    s.src = `${c.base}js/modules/editor/${MODULO_TABELA_COLUNAS}.js`;
    (c.doc.head ?? c.doc.documentElement).append(s);
  }
}

/**
 * Chama o global `nome` da pagina, se existir (globais dos recursos TS e do `sei-functions-pro.js`), com `window` como
 * `this`. Sem ele, nada: o legado os chamava pelo nome e quebrava quando faltavam.
 */
export function chamarGlobal(c: Contexto, nome: string, ...args: unknown[]): unknown {
  const fn = (c.win as unknown as Record<string, unknown>)[nome];
  return typeof fn === "function" ? (fn as (...a: unknown[]) => unknown).apply(c.win, args) : undefined;
}
