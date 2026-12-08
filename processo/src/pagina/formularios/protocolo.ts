/**
 * Bloco "Protocolo / Data de Autuação" do Alterar Processo da árvore: o número do processo e a data de autuação, só de
 * leitura, logo depois da barra de comandos superior. Os valores vêm dos campos ocultos do próprio formulário (nenhuma
 * requisição). Os campos novos não têm `name`: não vão no POST do SEI.
 */
import { garantirEstilo } from "../estilo";
import { ehAlterarProcessoDaArvore } from "./marcas";

export const ID_BLOCO_PROTOCOLO = "divProtocoloExibir";

function valorOculto(doc: Document, id: string): string | null {
  const el = doc.getElementById(id) as HTMLInputElement | null;
  return el ? el.value : null;
}

function campo(doc: Document, id: string, rotulo: string, valor: string, lado: "left" | "right"): HTMLElement {
  const caixa = doc.createElement("div");
  caixa.className = `spro-protocolo-${lado}`;
  const label = doc.createElement("label");
  label.id = `lbl${id.slice(3)}`;
  label.className = "infraLabelObrigatorio";
  label.htmlFor = id;
  label.textContent = rotulo;
  const input = doc.createElement("input");
  input.type = "text";
  input.id = id;
  input.className = "infraText infraReadOnly";
  input.readOnly = true;
  input.value = valor;
  caixa.append(label, input);
  return caixa;
}

export function mostrarProtocoloEAutuacao(doc: Document): void {
  const form = doc.getElementById("frmProcedimentoCadastro");
  const barra = doc.getElementById("divInfraBarraComandosSuperior");
  if (!form || !barra || !ehAlterarProcessoDaArvore(form) || doc.getElementById(ID_BLOCO_PROTOCOLO)) return;
  garantirEstilo(doc);
  // O número do processo fica em #hdnProtocoloFormatado no 3.1.7, 4.1.5 e 5.0 (medido); o outro nome é o de versões antigas.
  const protocolo = valorOculto(doc, "hdnProtocoloProcedimentoFormatado") ?? valorOculto(doc, "hdnProtocoloFormatado") ?? "";
  const bloco = doc.createElement("div");
  bloco.id = ID_BLOCO_PROTOCOLO;
  bloco.className = "infraAreaDados spro-protocolo";
  bloco.append(
    campo(doc, "txtProtocoloExibir", "Protocolo:", protocolo, "left"),
    campo(doc, "txtDtaGeracaoExibir", "Data de Autuação:", valorOculto(doc, "hdnDtaGeracao") ?? "", "right"),
  );
  barra.after(bloco);
}
