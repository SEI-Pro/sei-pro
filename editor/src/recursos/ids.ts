import { ID_NUCLEO } from "../nucleo/interruptor";

/**
 * Ids dos recursos do editor ja portados para TS. E a unica lista que o content script
 * (`init_editor.js`) importa: so ids, nenhum codigo de recurso. O mesmo id e o nome do modulo
 * legado em `dist/js/modules/editor/<id>.js` que passa a ceder.
 */
const IDS_PORTADOS: readonly string[] = [
  "ghs-unlock",
  "page-break",
  "session-break",
  "checkbox",
  "cap-letter",
  "align",
  "font-size",
  "style-editor",
  "quick-table",
  "folha-papel",
  "tiny-url",
  "latex",
  "copy-style",
  "link-pro",
  "table-styles",
  "sumario",
  "dados-processo",
  "importar-doc",
  "citacao",
  "image-quality",
  "processo-publico",
  "ref-interna",
  "nota-rodape",
  "qr-code",
  "legis",
  "ditado",
  "image-editor",
  "sigilo",
  "link-sei-lote",
  "review",
  "image-base64",
  "image-background",
  "minuta-watermark",
  "context-menu",
  "auto-cleanup",
  "escrita-interativa",
  "styles-frequentes",
  "mini-toolbar",
  "icones-pro",
];

/** Acrescenta o id `nucleo` (o `init.js` deixa de carregar o monolito). Exportada para o teste. */
export function idsComNucleo(ids: readonly string[]): readonly string[] {
  return [...ids, ID_NUCLEO];
}

// Le o define direto (e nao `NUCLEO_ATIVO`): o esbuild so dobra a condicao quando ela e literal neste modulo; assim, com o
// interruptor desligado, o ramo e o proprio literal "nucleo" nao entram em `init_editor.js`. Em teste (tsx) nao ha define.
export const IDS_RECURSOS: readonly string[] =
  typeof __SPRO_NUCLEO__ !== "undefined" && __SPRO_NUCLEO__ ? idsComNucleo(IDS_PORTADOS) : IDS_PORTADOS;
