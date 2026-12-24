/**
 * Marca no <html> de que o pacote está ativo, posta no document_start. Quem a lê: o menu (`telas-sei`), a barra do
 * Controle de Processos e a barra do documento, para só oferecer o histórico quando o módulo está presente.
 */
import { ATRIBUTO_ATIVO } from "../modelo/constantes";

export function marcarAtivo(doc: Document): void {
  doc.documentElement?.setAttribute(ATRIBUTO_ATIVO, "1");
}
