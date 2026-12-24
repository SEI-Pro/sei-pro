/**
 * Marca no <html> de que o pacote está ativo, posta no document_start. O menu (`telas-sei`) a lê para só oferecer o
 * link permanente quando o módulo está presente.
 */
import { ATRIBUTO_ATIVO } from "../modelo/constantes";

export function marcarAtivo(doc: Document): void {
  doc.documentElement?.setAttribute(ATRIBUTO_ATIVO, "1");
}
