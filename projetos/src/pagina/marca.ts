/**
 * Sinal de que o pacote está ativo, no <html>. Antes servia para o `init.js` não carregar o `sei-pro-projetos.js`
 * (legado removido em 09/12/2026, junto com o Atividades); a marca continua porque o pacote do Firefox e as provas a
 * usam. O content script roda no document_start. Só o manifest Lab traz o módulo novo.
 */
export const ATRIBUTO_ATIVO = "data-seipro-projetos";

export function marcarAtivo(doc: Document): void {
  doc.documentElement?.setAttribute(ATRIBUTO_ATIVO, "1");
}
