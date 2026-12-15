/**
 * Confirmação antes de chancelar um PDF com assinatura digital.
 *
 * Reescrever o arquivo invalida assinaturas criptográficas embutidas
 * (ICP-Brasil / Gov.br). O arquivo original no computador do usuário permanece
 * intacto, e o diálogo deixa isso explícito antes de gerar a cópia chancelada.
 */

import { el } from "@/ui/dom";

export function confirmarChancelaAssinado(quantidade: number): Promise<boolean> {
  return new Promise((resolver) => {
    const dialogo = el(
      "dialog",
      { class: "fpdf-confirmar" },
      el(
        "form",
        { method: "dialog" },
        el(
          "h3",
          {},
          `Aplicar ${quantidade} ${quantidade === 1 ? "chancela" : "chancelas"} em documento assinado?`,
        ),
        el(
          "p",
          { class: "fpdf-confirmar__aviso" },
          "Este documento possui assinatura digital embutida. Inserir texto ou imagem altera o arquivo e INVALIDA essa assinatura na cópia gerada.",
        ),
        el(
          "p",
          {},
          "O arquivo original no seu computador não é alterado. Continue apenas se precisar gerar uma cópia chancelada.",
        ),
        el(
          "footer",
          { class: "fpdf-confirmar__rodape" },
          el(
            "button",
            {
              type: "button",
              class: "fpdf-botao fpdf-botao--texto",
              onclick: () => fechar(false),
            },
            "Cancelar",
          ),
          el(
            "button",
            {
              type: "button",
              class: "fpdf-botao fpdf-botao--primario",
              onclick: () => fechar(true),
            },
            "Gerar cópia chancelada",
          ),
        ),
      ),
    );

    function fechar(resposta: boolean) {
      dialogo.close();
      dialogo.remove();
      resolver(resposta);
    }

    dialogo.addEventListener("cancel", () => fechar(false));
    document.body.appendChild(dialogo);
    dialogo.showModal();
  });
}
