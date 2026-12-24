/**
 * Marca no <html> de que o pacote está ativo, posta no document_start (existe antes de qualquer clique no botão ou no
 * menu). A barra do documento a lê para despachar a abertura a este pacote.
 */
import { ATRIBUTO_ATIVO } from "@dl/modelo/constantes";

export function marcarAtivo(doc: Document): void {
  doc.documentElement?.setAttribute(ATRIBUTO_ATIVO, "1");
}
