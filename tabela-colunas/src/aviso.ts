/** Os avisos da ferramenta: o dialogo do SEI Pro, com o CSS base posto uma vez no documento do editor. */

import { criarAbrirModal, criarAlertar } from '@comum/ui/dialogo';

export const TITULO = 'Tabela com colunas em %';

export function avisar(doc: Document, texto: string, css: string): void {
  if (!doc.querySelector('style[data-seipro-tabela-colunas="base"]')) {
    const estilo = doc.createElement('style');
    estilo.setAttribute('data-seipro-tabela-colunas', 'base');
    estilo.textContent = css;
    (doc.head ?? doc.documentElement).append(estilo);
  }
  criarAlertar(criarAbrirModal())(texto, TITULO);
}
