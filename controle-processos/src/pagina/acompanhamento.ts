/**
 * Ícone de acompanhamento especial na linha do Controle, só com o grupo que a lista guardada informa (nenhuma requisição:
 * a lista é relida pelo botão de reabertura programada, decisão 9.2). O grupo vai em `data-spro-grupo` (a grade lê dali).
 */
import { h, icone } from "@comum/ui/dom";
import { grupoDoProcesso, type ItemAcompanhamento } from "../modelo/acompanhamento";
import { linhasDeProcesso, TABELAS } from "../modelo/linhas";

export const CLASSE_ICONE = "acompanhamentoesp_icon";

export function aplicarIconesAcompanhamento(doc: Document, itens: ItemAcompanhamento[]): number {
  for (const velho of Array.from(doc.querySelectorAll(TABELAS.split(", ").map((t) => `${t} .${CLASSE_ICONE}`).join(", ")))) velho.remove();
  let n = 0;
  for (const { tr, id } of linhasDeProcesso(doc)) {
    const grupo = grupoDoProcesso(itens, id);
    if (!grupo) continue;
    // A segunda célula (a dos símbolos); a coluna das anotações, quando existe, não conta.
    const celula = Array.from(tr.children).filter((c) => c.tagName === "TD" && !c.classList.contains("spro-anotacao-coluna"))[1];
    if (!celula) continue;
    celula.append(
      h("span", { class: CLASSE_ICONE, role: "img", title: `Acompanhamento Especial: ${grupo}`, "aria-label": `Acompanhamento Especial: ${grupo}`, "data-spro-grupo": grupo }, icone("olho", 15)),
    );
    n += 1;
  }
  return n;
}
