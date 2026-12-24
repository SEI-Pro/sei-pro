/**
 * Marca no <html> de que o pacote está ativo. Nasceu para o `init.js` não carregar o `sei-pro-projetos.js` (removido em
 * 09/12/2026, com o Atividades); hoje nenhum código da extensão a lê. Só o manifest Lab traz o módulo.
 */
export const ATRIBUTO_ATIVO = "data-seipro-projetos";

export function marcarAtivo(doc: Document): void {
  doc.documentElement?.setAttribute(ATRIBUTO_ATIVO, "1");
}
