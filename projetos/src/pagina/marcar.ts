/**
 * Efeito de importação: marca o <html> (`marca.ts`). É o PRIMEIRO
 * import de `main.ts`, então roda antes de qualquer outro módulo do pacote ser
 * avaliado (o calendário de feriados de 2000 a 2100, o núcleo do SEI): no
 * `document_start`. A prova empacota o content script e confere a ordem
 * (tests/pagina/verificar-pagina.ts).
 */

import { marcarAtivo } from "./marca";

marcarAtivo(document);
