/**
 * As marcas que o `processo/` põe no <html> em `document_start` (diagnóstico e sinais entre peças) e as perguntas sobre
 * qual quadro é este. A marca dos painéis só vai nos quadros da árvore (acao=procedimento_visualizar), nunca no topo.
 */
import { ATRIBUTO_AVISO, ATRIBUTO_GANTT, ATRIBUTO_MENU, ATRIBUTO_PAINEIS, ATRIBUTO_TITULO } from "./../modelo/constantes";

export function ehQuadroDaArvore(janela: Pick<Window, "location" | "top">): boolean {
  return janela !== janela.top && /[?&]acao=procedimento_visualizar(&|$)/.test(janela.location.search);
}

export function marcarAtivo(doc: Document): void {
  doc.documentElement?.setAttribute(ATRIBUTO_PAINEIS, "1");
}

/** O menu da árvore e os ícones fixos são de `menuDoc/`. Também síncrono, só nos quadros da árvore. */
export function marcarMenu(doc: Document): void {
  doc.documentElement?.setAttribute(ATRIBUTO_MENU, "1");
}

/**
 * Sinal para o legado: com este atributo, `initGanttHistoryProc` (o link “Histórico de tramitação do processo” da capa
 * legada) não monta mais o frappe-gantt: dispara o evento `spro-processo-gantt-abrir` no documento do quadro da árvore,
 * onde o `gantt/ligar.ts` abre o modal. Síncrono, só no quadro da árvore.
 */
export function marcarGantt(doc: Document): void {
  doc.documentElement?.setAttribute(ATRIBUTO_GANTT, "1");
}

/** A janela de topo da tela do processo (`acao=procedimento_trabalhar`): é nela que o legado desenha a capa. */
export function ehTopoDoProcesso(janela: Pick<Window, "location" | "top">): boolean {
  return janela === janela.top && /[?&]acao=procedimento_trabalhar(&|$)/.test(janela.location.search);
}

/**
 * A janela de topo é a tela do processo? Com a URL amigável (`urlAmigavel.ts`) o endereço dela vira `/sei/#protocolo` e
 * perde o `acao=`: aí vale a marca que `marcarTituloEAviso` pôs no `document_start`, quando o endereço ainda era o original.
 * Para quem olha o topo de dentro de um quadro (a árvore, que recarrega depois da troca do endereço).
 */
export function topoEhDoProcesso(topo: Window): boolean {
  if (ehTopoDoProcesso(topo)) return true;
  try {
    return topo.document?.documentElement?.hasAttribute(ATRIBUTO_TITULO) ?? false;
  } catch {
    return false;
  }
}

/**
 * Sinais para o legado, também na JANELA DE TOPO e em `document_start`: `updateTitlePage` (modo processo) não grava mais o
 * título da aba, que passa a vir de `titulo.ts`, e a antiga verificação de não assinados do Enviar Processo (que coletava o
 * histórico completo só para montar o aviso, e já foi apagada do legado) é substituída por `aviso/`. Cada um cede por um atributo próprio.
 */
export function marcarTituloEAviso(doc: Document): void {
  doc.documentElement?.setAttribute(ATRIBUTO_TITULO, "1");
  doc.documentElement?.setAttribute(ATRIBUTO_AVISO, "1");
}

/**
 * A classe `newSEI` no corpo do quadro da árvore, de que o CSS depende (o do pacote e o legado): o layout novo do SEI
 * (4.0+) é o que tem o menu lateral `ul#infraMenu` em `#divInfraSidebarMenu` na janela de topo (o mesmo critério do
 * `isNewSEI` do legado e de `menu-suspenso/src/layout.ts`). Se o topo ainda está
 * carregando sem o menu, olha de novo quando ele terminar.
 */
export function marcarLayoutNovo(doc: Document, topo: Document): void {
  const aplicar = (): boolean => {
    if (!topo.querySelector("#divInfraSidebarMenu ul#infraMenu")) return false;
    if (doc.body && !doc.body.classList.contains("newSEI")) doc.body.classList.add("newSEI");
    return true;
  };
  if (!aplicar() && topo !== doc && topo.readyState === "loading") topo.addEventListener("DOMContentLoaded", aplicar, { once: true });
}
