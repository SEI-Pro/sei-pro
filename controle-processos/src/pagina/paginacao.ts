/**
 * Aviso discreto na lista nativa do Controle: com `removepaginacao` ligada e o Novo Controle (grade) desligado, a lista mostra só
 * a primeira página (decisão 9.1) e o carregamento de todas as páginas é da grade. Só texto; some se a grade ligar depois.
 */
import { h } from "@comum/ui/dom";

export const CLASSE_AVISO = "spro-aviso-paginacao";
const MARCA_GRADE = "data-spro-grade";
const SELETOR_PAGINACAO = 'select[id$="PaginacaoSuperior"] option:nth-child(2), select[id$="PaginacaoInferior"] option:nth-child(2)';

export function listaPaginada(doc: Document): boolean {
  return !!doc.querySelector(SELETOR_PAGINACAO);
}

/** Cria (ou remove) o aviso conforme o estado atual. Devolve se está na tela. */
export function avisoDePaginacao(doc: Document, ligado: boolean): boolean {
  const atual = Array.from(doc.querySelectorAll(`.${CLASSE_AVISO}`));
  const deve = ligado && listaPaginada(doc) && !doc.documentElement.hasAttribute(MARCA_GRADE);
  if (!deve) {
    for (const a of atual) a.remove();
    return false;
  }
  if (atual.length) return true;
  const area = doc.querySelector<HTMLElement>(".infraAreaPaginacao");
  if (!area) return false;
  area.after(h("p", { class: CLASSE_AVISO, style: "margin:2px 0;font-size:.85em;opacity:.8" }, "Para ver todas as páginas, use o Novo Controle."));
  return true;
}

/** Acompanha a marca da grade: se ela ligar (ou desligar) depois, o aviso se ajusta. */
export function acompanharAviso(doc: Document, win: Window, ligado: boolean): void {
  avisoDePaginacao(doc, ligado);
  const Observador = (win as Window & typeof globalThis).MutationObserver;
  if (!Observador || !ligado) return;
  new Observador(() => avisoDePaginacao(doc, ligado)).observe(doc.documentElement, { attributes: true, attributeFilter: [MARCA_GRADE] });
}
