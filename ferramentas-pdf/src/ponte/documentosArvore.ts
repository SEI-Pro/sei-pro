/**
 * Os documentos da arvore, no formato que a ponte consome. A leitura e a do sei-nucleo; as regras de "externo" e do nome
 * sao as do `setDataDocs` do SEI Pro, que ela substitui, salvo o formulario, que o legado dava como externo.
 */

import { lerDocumentosDaPagina } from "@nucleo/dominio/arvore";

/** Um documento da arvore. */
export interface DocumentoDaArvore {
  id_documento: string;
  nome: string;
  numero?: string;
  /** Falso para documento nato do SEI (HTML), formulario e e-mail; verdadeiro para o resto. */
  externo: boolean;
  cancelado?: boolean;
  /** Link direto do arquivo. E o que permite baixa-lo. */
  src?: string;
}

export function documentosDaArvore(html: string): DocumentoDaArvore[] {
  return lerDocumentosDaPagina({ html }).map((d) => ({
    id_documento: d.id,
    nome: d.rotulo ?? d.titulo,
    numero: d.numero,
    externo: !/documento_interno|email|formulario/i.test(d.icone ?? ""),
    cancelado: d.cancelado,
    src: d.src || undefined,
  }));
}
