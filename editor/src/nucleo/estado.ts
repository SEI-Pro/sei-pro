import type { Editor } from "../adaptador";
import type { Contexto } from "../recursos/tipos";

/**
 * Estado legado so para o `sei-functions-pro.js` (`enableButtonSavePro`, `loadGoogleDocs`), que ainda le
 * `oEditor`, `idEditor` e o `<input id="idEditor">`. Os recursos TS nao os leem. So no CK4 (no CK5 nunca existiram).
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
