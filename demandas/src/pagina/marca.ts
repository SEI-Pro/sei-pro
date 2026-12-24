/**
 * Marca no <html> de que o Gestor de Demandas está ativo. Nasceu para o `init.js` legado (apagado); hoje nenhum código
 * a lê. Só o manifest Lab traz o módulo.
 */
export const ATRIBUTO_ATIVO = "data-seipro-demandas";

export function marcarAtivo(doc: Document): void {
  doc.documentElement?.setAttribute(ATRIBUTO_ATIVO, "1");
}
