/**
 * Marca no <html> de que o pacote está ativo. Nasceu para o `init.js` não carregar o `sei-pro-favoritos.js` (apagado);
 * hoje nenhum código a lê.
 */
export const ATRIBUTO_ATIVO = "data-seipro-favoritos";

export function marcarAtivo(doc: Document): void {
  doc.documentElement?.setAttribute(ATRIBUTO_ATIVO, "1");
}
