import { SELETOR_TABELAS } from '../leitura/tabela';

/**
 * Onde a grade entra (ela é posta ANTES deste elemento).
 * - SEI 4.1/5: antes de `#divTabelaProcesso`, a caixa das tabelas.
 * - SEI 3, visão resumida: Recebidos e Gerados vêm em duas metades flutuantes (`#divRecebidos` à esquerda e
 *   `#divGerados` à direita, `width: 48% !important` no CSS da página). Posta dentro de uma delas (o pai da
 *   tabela), a grade ficava com meia largura; antes da primeira metade ela ocupa a largura toda.
 * - SEI 3, visão detalhada: antes da área da tabela única.
 */
export function ancoraDaGrade(doc: Document): Element | null {
  return (
    doc.getElementById('divTabelaProcesso') ??
    doc.getElementById('divRecebidos') ??
    doc.getElementById('divGerados') ??
    doc.querySelector(SELETOR_TABELAS)?.parentElement ??
    null
  );
}
