/**
 * Sinal de que o pacote esta ativo no <html>. O legado nao le mais este atributo (a janela antiga foi apagada no
 * plano 9); quem o le e o `barra-documento`. O content script roda no document_start, entao o atributo existe
 * antes de qualquer clique no botao ou no menu.
 */
import { ATRIBUTO_ATIVO } from "../modelo/constantes";

export function marcarAtivo(doc: Document): void {
  doc.documentElement?.setAttribute(ATRIBUTO_ATIVO, "1");
}
