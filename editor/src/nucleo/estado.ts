import type { Editor } from "../adaptador";
import type { Contexto } from "../recursos/tipos";

/**
 * Globais da instância atual do CK4: `oEditor` e o `<input id="idEditor">`, lidos por `adaptador/ck4.ts`. (Nasceram para
 * o `sei-functions-pro.js`, apagado.) Os recursos TS não os leem. Só no CK4 (no CK5 nunca existiram).
 */
export function marcarInstanciaAtual(c: Contexto, editor: Editor): void {
  if (c.adaptador.versao !== 4) return;
  const nome = (editor as { name?: string }).name ?? "";
  const w = c.win as unknown as Record<string, unknown>;
  w.oEditor = editor;
  w.idEditor = nome;
  let campo = c.doc.getElementById("idEditor") as HTMLInputElement | null;
  if (!campo) {
    campo = c.doc.createElement("input");
    campo.type = "hidden";
    campo.id = "idEditor";
    (c.doc.getElementById("divComandos") ?? c.doc.body).append(campo);
  }
  campo.value = nome;
}
