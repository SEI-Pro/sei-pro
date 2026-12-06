import type { Editor } from "../adaptador";
import { textoAleatorio } from "../util/aleatorio";
import type { Contexto, Recurso } from "./tipos";

const CAIXA = /[\u2610\u2611]/;

/** Primeiro no de texto (em ordem de documento) com o caractere da caixa. */
function noDaCaixa(no: Node): Text | null {
  for (const filho of Array.from(no.childNodes)) {
    if (filho.nodeType === 3 && CAIXA.test(filho.nodeValue ?? "")) return filho as Text;
    const achado = noDaCaixa(filho);
    if (achado) return achado;
  }
  return null;
}

/**
 * CK4: marca/desmarca a caixa (o `toggleCheckboxSEI` do monolito). Troca so o caractere (documentos antigos tem o texto
 * do item dentro do span), insere o caractere se nao houver e alterna `checked`; um passo de desfazer (`saveSnapshot`
 * antes e depois). Nada em instancia somente leitura.
 */
export function alternarCaixaCk4(el: Element, editor: Editor | null): void {
  const ed = editor as { readOnly?: boolean; fire?(evento: string): unknown } | null;
  if (ed?.readOnly) return;
  const marcar = !el.classList.contains("checked");
  const caractere = marcar ? "\u2611" : "\u2610";
  ed?.fire?.("saveSnapshot");
  const no = noDaCaixa(el);
  if (no) no.nodeValue = (no.nodeValue ?? "").replace(CAIXA, caractere);
  else el.insertBefore(el.ownerDocument.createTextNode(caractere), el.firstChild);
  el.classList.toggle("checked", marcar);
  ed?.fire?.("saveSnapshot");
}

/** Caixa de selecao do SEI: ancora com `data-id` unico; o clique alterna `&#9744;`/`&#9745;` (`toggleCheckboxSEI`, no monolito). */
const caixa = () =>
  `<span class="ancoraSei checkboxSEI" data-id="${textoAleatorio(16)}" style="font-size: 1.5em;font-weight: bold;">&#9744;</span>&nbsp;`;

export const recurso: Recurso = {
  id: "checkbox",
  globais: (c: Contexto) => ({
    getInsertCheckboxButtom(this_: Element | null) {
      const ed = c.adaptador.getInstance(this_);
      if (!ed) return;
      c.adaptador.withEdit(ed, () => c.adaptador.insertHtml(ed, caixa()));
    },
  }),
};
