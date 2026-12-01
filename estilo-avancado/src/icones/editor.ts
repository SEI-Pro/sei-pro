/**
 * Icones vetoriais editoriais (grade 24x24, traco 1.75px arredondado) para todos
 * os botoes proprios do SEI Pro na barra do editor (CK5 e CK4), inspirados na
 * clareza do Google Docs com identidade propria do SEI Pro.
 *
 * Cada entrada mapeia a classe CSS do botao injetado por sei-pro-editor.js para
 * o corpo SVG (silhueta monocromatica pintada por mascara em `currentColor`).
 */

const svgEditor = (corpo: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${corpo}</svg>`;

export const ICONES_EDITOR: Record<string, string> = {
  // Escrita, formatacao e tipografia
  getCopyStyleButtom: svgEditor(
    `<rect x="4" y="4" width="14" height="5.5" rx="1.5"/><path d="M18 6.8h1.5a1 1 0 0 1 1 1V11a1.5 1.5 0 0 1-1.5 1.5H11v3"/><rect x="9.5" y="15.5" width="3" height="5" rx="1"/>`,
  ),
  getAlignButtom: svgEditor(`<path d="M4 6h16M4 10h11M4 14h16M4 18h11"/>`),
  getAlignLeftButtom: svgEditor(`<path d="M4 6h16M4 10h11M4 14h16M4 18h11"/>`),
  getAlignCenterButtom: svgEditor(`<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>`),
  getAlignRightButtom: svgEditor(`<path d="M4 6h16M9 10h11M4 14h16M9 18h11"/>`),
  getAlignJustifyButtom: svgEditor(`<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>`),
  getCapLetterButtom: svgEditor(
    `<path d="M3.5 17 7.5 7l4 10M4.8 14h5.4"/><circle cx="17.2" cy="14" r="3"/><path d="M20.2 11v6"/>`,
  ),
  getFontSizeUpButtom: svgEditor(
    `<path d="M4 18 8.5 7l4.5 11M5.4 14.5h6.2"/><path d="M18 7v7M14.5 10.5h7"/>`,
  ),
  getFontSizeDownButtom: svgEditor(
    `<path d="M4 18 8.5 7l4.5 11M5.4 14.5h6.2"/><path d="M14.5 11h7"/>`,
  ),

  // Tabelas, imagens e elementos
  getQuickTableButtom: svgEditor(
    `<rect x="3.5" y="5" width="13" height="12" rx="2"/><path d="M3.5 9.5h13M9.5 5v12"/><path d="M18.5 13.5v6M15.5 16.5h6"/>`,
  ),
  getTablestylesButtom: svgEditor(
    `<rect x="3.5" y="5" width="14" height="13" rx="2"/><path d="M3.5 9.5h14M10.5 5v13"/><path d="m16.5 18.5 4-4"/>`,
  ),
  getBatchImgQualityButtom: svgEditor(
    `<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9.5 10.5 12 8 14.5M16 9.5 13.5 12 16 14.5"/>`,
  ),
  getInsertCheckboxButtom: svgEditor(
    `<rect x="4.5" y="4.5" width="15" height="15" rx="2.5"/><path d="m8.5 12.2 2.4 2.4 4.8-5.2"/>`,
  ),
  pageImageBackgroundButtom: svgEditor(
    `<path d="M7 9V4.5h10V9"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14.5h10V20H7z"/>`,
  ),
  getMinutaWatermarkButton: svgEditor(
    `<path d="M12 4 20 8.5 12 13 4 8.5z"/><path d="m4 12.5 8 4.5 8-4.5"/><path d="m4 16.5 8 4.5 8-4.5"/>`,
  ),

  // Conteudo, referencias, links e utilitarios
  getPlataformAIButtom: svgEditor(
    `<path d="M12 3.5 13.8 9.2 19.5 11 13.8 12.8 12 18.5 10.2 12.8 4.5 11 10.2 9.2z"/><path d="M18.5 4.5v2.5M17.25 5.75h2.5"/>`,
  ),
  importDocButtom: svgEditor(
    `<path d="M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z"/><path d="M14 4v5h5"/><path d="M12 16v-5m-2.5 2.5L12 11l2.5 2.5"/>`,
  ),
  getLinkLegisButtom: svgEditor(
    `<path d="M12 4v16M6 20h12M5 8h14"/><path d="m7 8-2.5 5.5a2.8 2.8 0 0 0 5 0zM17 8l-2.5 5.5a2.8 2.8 0 0 0 5 0z"/>`,
  ),
  getCitacaoDocumentoButtom: svgEditor(
    `<path d="M5 4.5h9l4.5 4.5V19.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M14 4.5V9h4.5"/><path d="M8.5 13h7M8.5 16.5h4.5"/>`,
  ),
  getNotaRodapeButtom: svgEditor(
    `<path d="M5 6h14M5 10h10M4 15h16M5 18.5h8"/><path d="M18 10.5V7m-1.2 1.2L18 7"/>`,
  ),
  getRefInternaButtom: svgEditor(
    `<path d="M9.5 14.5 14.5 9.5"/><path d="M11 7.5 13.2 5.3a3.2 3.2 0 0 1 4.5 4.5L15.5 12"/><path d="m13 16.5-2.2 2.2a3.2 3.2 0 0 1-4.5-4.5L8.5 12"/>`,
  ),
  getSumarioButtom: svgEditor(`<path d="M5 6.5h14M8 11h11M8 15h11M5 19h8"/>`),
  getDadosProcessoButtom: svgEditor(
    `<rect x="4" y="4.5" width="16" height="15" rx="2"/><path d="M8 9h8M8 12.5h5M8 16h6"/>`,
  ),
  getTinyUrlButtom: svgEditor(
    `<path d="M10 13a4 4 0 0 0 5.66 0l2.12-2.12a4 4 0 0 0-5.66-5.66L10.7 6.64"/><path d="M14 11a4 4 0 0 0-5.66 0l-2.12 2.12a4 4 0 1 0 5.66 5.66l1.4-1.4"/>`,
  ),
  getQrCodeButtom: svgEditor(
    `<rect x="4.5" y="4.5" width="5.5" height="5.5" rx="1"/><rect x="14" y="4.5" width="5.5" height="5.5" rx="1"/><rect x="4.5" y="14" width="5.5" height="5.5" rx="1"/><path d="M14 14h2v2h-2zM18 14h1.5M14 18.5h5.5M18 16.5v2"/>`,
  ),
  getPageBreakButtom: svgEditor(
    `<path d="M5 8.5V5h14v3.5M5 15.5V19h14v-3.5"/><path d="M3.5 12h3M10.5 12h3M17.5 12h3"/>`,
  ),
  getSessionBreakButtom: svgEditor(
    `<path d="M5 7.5V5h14v2.5M5 16.5V19h14v-2.5"/><path d="M4 12h16M9 9.5 12 12l-3 2.5"/>`,
  ),
  getLatexButtom: svgEditor(`<path d="M17.5 6H7l5.5 6L7 18h10.5"/>`),
  getProcessoPublicoButton: svgEditor(
    `<circle cx="12" cy="12" r="8"/><path d="M4.5 9.5h15M4.5 14.5h15M12 4a11 11 0 0 1 0 16M12 4a11 11 0 0 0 0 16"/>`,
  ),
  getLinkSeiLoteButtom: svgEditor(
    `<path d="m14.5 4.5 5 5-9.5 9.5H5v-5z"/><path d="m12 7 5 5"/><path d="M5 4.5v3M3.5 6h3"/>`,
  ),

  // Sigilo, revisao, legistica, ditado e estilo
  getMarkSigiloButton: svgEditor(
    `<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/><circle cx="12" cy="15.2" r="1" fill="#000" stroke="none"/>`,
  ),
  getBoxSigiloButton: svgEditor(
    `<path d="M12 3.5 5 6.5v5.5c0 4.5 3 7.5 7 8.8 4-1.3 7-4.3 7-8.8V6.5z"/><path d="m9.5 12.2 1.8 1.8 3.5-3.8"/>`,
  ),
  getReviewButton: svgEditor(
    `<path d="M5 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.5L5 19.5z"/><path d="M8.5 9h7M8.5 12.2h4.5"/>`,
  ),
  getCtrReviewButton: svgEditor(
    `<path d="M4.5 6.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-6L4.5 17.5z"/><path d="M16.5 9.5h1a2 2 0 0 1 2 2v6l-2.5-2h-4.5"/>`,
  ),
  getDitadoButton: svgEditor(
    `<rect x="9" y="4" width="6" height="10" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5M9 20.5h6"/>`,
  ),
  getCtrDitadoButton: svgEditor(
    `<circle cx="12" cy="12" r="3"/><path d="M12 4v2.5M12 17.5V20M4 12h2.5M17.5 12H20M6.3 6.3l1.8 1.8M15.9 15.9l1.8 1.8M17.7 6.3l-1.8 1.8M8.1 15.9l-1.8 1.8"/>`,
  ),
  getLegisButtom: svgEditor(`<path d="M5 6.5h14M9 6.5V19M15 6.5V17a2 2 0 0 0 2 2h1"/>`),
  helpLegisButtom: svgEditor(
    `<circle cx="12" cy="12" r="8.5"/><path d="M9.8 9.2a2.4 2.4 0 0 1 4.4 1.2c0 1.4-2.2 1.8-2.2 3.1"/><circle cx="12" cy="16.7" r="0.9" fill="#000" stroke="none"/>`,
  ),
  getNewStyleButton: svgEditor(
    `<path d="M12 4a8 8 0 1 0 0 16h1.2a2.2 2.2 0 0 0 1.6-3.7 1.8 1.8 0 0 1 1.3-3h1.4A2.5 2.5 0 0 0 20 10.8 7.5 7.5 0 0 0 12 4z"/><circle cx="8.5" cy="10" r="1" fill="#000" stroke="none"/><circle cx="11.5" cy="7.8" r="1" fill="#000" stroke="none"/><circle cx="15" cy="9.5" r="1" fill="#000" stroke="none"/>`,
  ),
};
