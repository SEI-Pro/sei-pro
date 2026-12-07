/**
 * "Mover ícone de excluir para o fim" (opção `movericone`): no SEI 3 o Excluir fica no meio da barra de ações do
 * documento, entre ícones de uso frequente. Move agora e, por 10 s, sempre que a barra ganha um filho novo (o SEI
 * monta a barra no onload e outras funções do SEI Pro anexam ícones depois).
 */

const SELETOR_EXCLUIR = 'a[onclick*="excluirDocumento("]';
const DURACAO_MS = 10_000;

export function moverExcluirParaOFim(doc: Document, win: Window): () => void {
  const mover = (): void => {
    const barra = doc.getElementById("divArvoreAcoes");
    const excluir = barra?.querySelector(`:scope > ${SELETOR_EXCLUIR}`) ?? barra?.querySelector(SELETOR_EXCLUIR);
    if (barra && excluir && barra.lastElementChild !== excluir) barra.append(excluir);
  };
  mover();

  const Observador = (win as Window & { MutationObserver?: typeof MutationObserver }).MutationObserver ?? MutationObserver;
  const barra = doc.getElementById("divArvoreAcoes");
  const alvo = barra ?? doc.body ?? doc.documentElement;
  // Mover o próprio ícone também é uma mutação: na volta ele já é o último e nada acontece.
  const observador = new Observador(mover);
  observador.observe(alvo, { childList: true, subtree: !barra });

  let ligado = true;
  const relogio = win.setTimeout(() => desligar(), DURACAO_MS);
  function desligar(): void {
    if (!ligado) return;
    ligado = false;
    observador.disconnect();
    win.clearTimeout(relogio);
  }
  return desligar;
}
