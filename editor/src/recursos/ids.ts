import { ID_NUCLEO } from "../contrato";

/**
 * Ids dos recursos do editor ja portados para TS. E a unica lista que o content script
 * (`init_editor.js`) importa: so ids, nenhum codigo de recurso. O id era o nome do modulo legado
 * (`dist/js/modules/editor/<id>.js`, ja apagado) que o recurso substituiu.
 */
export const IDS_PORTADOS: readonly string[] = [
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
  "legistica",
  "numeracao-estilos",
  "colar-word-abnt",
];

/** O que vai para `data-seipro-editor-ts`: os recursos e, no fim, o id do nucleo. */
export const IDS_RECURSOS: readonly string[] = [...IDS_PORTADOS, ID_NUCLEO];
