/**
 * Shift seleciona um intervalo de caixas de seleção (o `checkboxRangerSelectShift` do legado): clicar numa caixa e depois,
 * com Shift, em outra, deixa todas as visíveis entre as duas no mesmo estado da última clicada. Os cliques reais nas
 * caixas do meio rodam o `onclick` do SEI (`infraSelecionarItens`), que mantém a seleção dele em dia.
 */
import { intervalo } from "../modelo/tabela";

export function ligarShift(doc: Document): () => void {
  let ultima: HTMLInputElement | null = null;
  const caixasVisiveis = (): HTMLInputElement[] =>
    [...doc.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')].filter(
      (c) => !c.disabled && !c.closest("[hidden], tr[style*='display: none'], tr[style*='display:none']"),
    );
  const aoClicar = (ev: Event) => {
    const alvo = ev.target as HTMLInputElement | null;
    if (!alvo || alvo.tagName !== "INPUT" || alvo.type !== "checkbox") return;
    if ((ev as MouseEvent).shiftKey && ultima && ultima !== alvo) {
      const todas = caixasVisiveis();
      const a = todas.indexOf(ultima);
      const b = todas.indexOf(alvo);
      if (a !== -1 && b !== -1) {
        const [ini, fim] = intervalo(a, b);
        const estado = alvo.checked;
        // O clique do usuário já valeu para a caixa dele; as do meio seguem o mesmo estado.
        for (const c of todas.slice(ini, fim + 1)) if (c !== alvo && c.checked !== estado) c.click();
      }
    }
    ultima = alvo;
  };
  doc.addEventListener("click", aoClicar);
  return () => doc.removeEventListener("click", aoClicar);
}

/** Em todas as telas, menos a Pesquisa (tem o próprio formulário) e o Controle (o `sei-pro.js` ainda o liga lá). */
export function recursoShift({ doc }: { doc: Document }): void | (() => void) {
  if (doc.querySelector("#frmPesquisaProtocolo, #seiSearch, #frmProcedimentoControlar")) return;
  return ligarShift(doc);
}
