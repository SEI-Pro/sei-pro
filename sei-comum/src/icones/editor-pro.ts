/**
 * Desenhos dos botoes do SEI Pro na barra do editor do SEI 5 (CK5) e de tres icones nativos do CK5 (cor do texto,
 * cor de fundo, salvar), contribuidos no PR #205 (@willmedina87). Grade 24x24, so traco (as formas com `fill`
 * proprio sao pontos e faixas).
 *
 * - Padrao do SEI 5: o recurso `icones-pro` do editor aplica os botoes do SEI Pro sempre, na cor do CK5.
 * - Estilo Avancado: `gerarCssIconesEditor` (estilo-avancado/src/icones/css.ts) sobrepoe a cor do tema e o traco do
 *   conjunto (Duotom) e troca tambem os tres nativos.
 * - SEI 4 (CK4) fica com os icones antigos.
 *
 * Chave = classe do botao da barra do editor (`classe` em `editor/src/nucleo/barra/catalogo.ts`).
 */
import type { Forma } from "../ui/dom";
import { svgDeFormas, uriSvg } from "./svg";

/**
 * Tamanho na barra do CK5. Os icones nativos tem caixa de 20 px com o desenho ocupando ~18 px (viewBox 20). Os
 * nossos ocupam ~17,8 das 24 unidades da grade: a grade vai a 1 px por unidade (mascara de 24 px) e a caixa cresce
 * para 24 px com margem de -2 px, para o botao continuar ocupando 20 px e nenhum desenho (os maiores chegam a 20,3
 * unidades) ser cortado. Medido no SEI 5.0.0 em 03/12/2026.
 */
export const GRADE_EDITOR_PX = 24;
const CAIXA_CK5 = 20;

export interface OpcoesCssEditor {
  /** Prefixo dos seletores (ex.: `:root[data-spro-tema-ativo]`); vazio no padrao. */
  prefixo?: string;
  /** Cor do icone (o `background-color` da mascara). */
  cor: string;
  /** Cor do icone com o botao ligado. */
  corLigado: string;
  /** Opacidade do preenchimento dos corpos fechados (Duotom). */
  preenchido?: number;
  /** Largura do traco (Duotom usa 1,5). */
  traco?: number;
  /** Troca tambem os tres nativos do CK5 (so o Estilo Avancado). */
  nativos?: boolean;
}

/** CSS que troca os icones dos botoes do SEI Pro (e, se pedido, de tres nativos) na barra do CK5. */
export function cssIconesEditorCk5(o: OpcoesCssEditor): string {
  const p = o.prefixo ? `${o.prefixo} ` : "";
  const desenho = (formas: Forma[]) => uriSvg(svgDeFormas(formas, o.preenchido ?? 0, o.traco));
  const margem = (GRADE_EDITOR_PX - CAIXA_CK5) / -2;
  const tamanho =
    `width: ${GRADE_EDITOR_PX}px !important;\n  height: ${GRADE_EDITOR_PX}px !important;\n  margin: ${margem}px !important;\n` +
    `  -webkit-mask-repeat: no-repeat;\n  mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  mask-position: center;\n` +
    `  -webkit-mask-size: ${GRADE_EDITOR_PX}px ${GRADE_EDITOR_PX}px;\n  mask-size: ${GRADE_EDITOR_PX}px ${GRADE_EDITOR_PX}px;`;
  const base = `${p}.ck.ck-toolbar button.cke_buttonPro > i`;
  const partes = [
    // A largura e a altura vao com !important: a barra em cartoes do Estilo Avancado (`sei-slim.css`, seletor mais
    // especifico) da `width: auto` ao <i>, que com a fonte zerada sumiria.
    `${base} {\n  display: inline-block !important;\n  ${tamanho}\n  font-size: 0 !important;\n  line-height: 0;\n  background-color: ${o.cor};\n}`,
    `${base}::before {\n  content: "" !important;\n}`,
    `${p}.ck.ck-toolbar button.cke_buttonPro:is(.ck-on, .cke_button_on, [aria-pressed="true"]) > i {\n  background-color: ${o.corLigado};\n}`,
  ];
  for (const [classe, formas] of Object.entries(ICONES_EDITOR)) {
    const m = desenho(formas);
    partes.push(`${p}.ck.ck-toolbar button.cke_buttonPro.${classe} > i {\n  -webkit-mask-image: ${m};\n  mask-image: ${m};\n}`);
  }
  if (o.nativos) {
    for (const nativo of ICONES_NATIVOS_EDITOR) {
      const m = desenho(nativo.formas);
      const seletores = nativo.seletor
        .split(",")
        .map((x) => `${p}.ck.ck-toolbar ${x.trim()} > svg.ck-icon:not(.ck-dropdown__arrow)`);
      partes.push(
        `${seletores.join(",\n")} {\n  ${tamanho}\n  background-color: currentColor;\n  -webkit-mask-image: ${m};\n  mask-image: ${m};\n}`,
      );
      partes.push(`${seletores.map((x) => `${x} > *`).join(",\n")} {\n  display: none;\n}`);
    }
  }
  return partes.join("\n");
}

export const ICONES_EDITOR: Record<string, Forma[]> = {
  // Escrita, formatacao e tipografia
  getCopyStyleButtom: [
    ["rect", { x: "4", y: "4", width: "14", height: "5.5", rx: "1.5" }],
    ["path", { d: "M18 6.8h1.5a1 1 0 0 1 1 1V11a1.5 1.5 0 0 1-1.5 1.5H11v3" }],
    ["rect", { x: "9.5", y: "15.5", width: "3", height: "5", rx: "1" }],
  ],
  getAlignButtom: [["path", { d: "M4 6h16M4 10h11M4 14h16M4 18h11" }]],
  getAlignLeftButtom: [["path", { d: "M4 6h16M4 10h11M4 14h16M4 18h11" }]],
  getAlignCenterButtom: [["path", { d: "M4 6h16M7 10h10M4 14h16M7 18h10" }]],
  getAlignRightButtom: [["path", { d: "M4 6h16M9 10h11M4 14h16M9 18h11" }]],
  getAlignJustifyButtom: [["path", { d: "M4 6h16M4 10h16M4 14h16M4 18h16" }]],
  // Primeira Letra Maiuscula: "Aa" limpo com traco de destaque sob o "A"
  getCapLetterButtom: [
    ["path", { d: "M3.5 16 7.2 6.5 10.9 16M4.7 13.2h5" }],
    ["path", { d: "M3.5 19h7.4" }],
    ["circle", { cx: "17", cy: "13.5", r: "2.8" }],
    ["path", { d: "M19.8 10.7v5.6" }],
  ],
  // Tamanho da fonte (pt): "T" nitido + seta vertical dupla de altura
  getFontSizePickerButtom: [
    ["path", { d: "M3.5 6.5h9M8 6.5v12M5.8 18.5h4.4" }],
    ["path", { d: "M17.5 6.5v12M15 9l2.5-2.5L20 9M15 16l2.5 2.5L20 16" }],
  ],
  // Aumentar fonte: "A" + seta para cima bem legivel
  getFontSizeUpButtom: [
    ["path", { d: "M3.5 18 8 6.5 12.5 18M5 14.2h6" }],
    ["path", { d: "M17.5 14V6.5M14.5 9.5 17.5 6.5l3 3" }],
  ],
  // Diminuir fonte: "A" + seta para baixo bem legivel
  getFontSizeDownButtom: [
    ["path", { d: "M3.5 18 8 6.5 12.5 18M5 14.2h6" }],
    ["path", { d: "M17.5 6.5V14M14.5 11l3 3 3-3" }],
  ],
  // Tabelas, imagens e elementos
  // Tabela rapida: grade 2x2 + sinal "+" bem destacado
  getQuickTableButtom: [
    ["rect", { x: "3.5", y: "4.5", width: "12.5", height: "12.5", rx: "2" }],
    ["path", { d: "M3.5 10.5h12.5M9.75 4.5v12.5" }],
    ["path", { d: "M18.5 14.5v6M15.5 17.5h6" }],
  ],
  // Estilo de tabela: grade com cabecalho + pincel/varinha clara no canto
  getTablestylesButtom: [
    ["path", { d: "M4 6.5A2 2 0 0 1 6 4.5h10a2 2 0 0 1 2 2V11H4z", fill: "#000", "fill-opacity": "0.22" }],
    ["path", { d: "M4 11v6.5a2 2 0 0 0 2 2h4.5M10.5 11v8.5M4 15h6.5" }],
    ["path", { d: "m14.5 19.5 5.5-5.5-2-2-5.5 5.5-.5 2.5z" }],
  ],
  // Reduzir qualidade das imagens: moldura de foto + seta de compressao
  getBatchImgQualityButtom: [
    ["rect", { x: "3.5", y: "5", width: "13.5", height: "11", rx: "2" }],
    ["circle", { cx: "7.5", cy: "9", r: "1", fill: "#000", stroke: "none" }],
    ["path", { d: "m4.5 14.5 3.5-3.2 2.5 2.2 2-1.8 3.5 2.8" }],
    ["path", { d: "M19.5 13v7M17 17.5l2.5 2.5 2.5-2.5" }],
  ],
  getInsertCheckboxButtom: [
    ["rect", { x: "4.5", y: "4.5", width: "15", height: "15", rx: "2.5" }],
    ["path", { d: "m8.5 12.2 2.4 2.4 4.8-5.2" }],
  ],
  pageImageBackgroundButtom: [
    ["path", { d: "M7 9V4.5h10V9" }],
    ["rect", { x: "4", y: "9", width: "16", height: "8", rx: "2" }],
    ["path", { d: "M7 14.5h10V20H7z" }],
  ],
  // Marca d'agua (Minuta de Documento): gota d'agua nitida
  getMinutaWatermarkButton: [
    ["path", { d: "M12 3.2C12 3.2 5.8 10.1 5.8 14.5a6.2 6.2 0 0 0 12.4 0C18.2 10.1 12 3.2 12 3.2z" }],
    ["path", { d: "M9.4 14.8a2.7 2.7 0 0 0 2.6 2.6" }],
  ],
  // Conteudo, referencias, links e utilitarios
  getPlataformAIButtom: [
    ["path", { d: "M12 3.5 13.8 9.2 19.5 11 13.8 12.8 12 18.5 10.2 12.8 4.5 11 10.2 9.2z" }],
    ["path", { d: "M18.5 4.5v2.5M17.25 5.75h2.5" }],
  ],
  importDocButtom: [
    ["path", { d: "M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z" }],
    ["path", { d: "M14 4v5h5" }],
    ["path", { d: "M12 16v-5m-2.5 2.5L12 11l2.5 2.5" }],
  ],
  getLinkLegisButtom: [
    ["path", { d: "M12 4v16M6 20h12M5 8h14" }],
    ["path", { d: "m7 8-2.5 5.5a2.8 2.8 0 0 0 5 0zM17 8l-2.5 5.5a2.8 2.8 0 0 0 5 0z" }],
  ],
  // Referencia de documento do processo: folha + seta de citacao/referencia
  getCitacaoDocumentoButtom: [
    ["path", { d: "M6 4h7.5L18 8.5V19a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 19V5.5A1.5 1.5 0 0 1 6 4z" }],
    ["path", { d: "M13.5 4v4.5H18" }],
    ["path", { d: "M8 14.5h5.5M11.5 12l2.5 2.5-2.5 2.5" }],
  ],
  // Nota de rodape: texto em cima, linha divisoria e nota "1" destacada na base
  getNotaRodapeButtom: [
    ["path", { d: "M5 5.5h14M5 9.5h10M4 14h16" }],
    ["path", { d: "M5.5 19.5v-3.5l-1 .8" }],
    ["path", { d: "M9 18h10" }],
  ],
  // Referencia interna: marcador/bookmark (bem distinto de link externo)
  getRefInternaButtom: [
    ["path", { d: "M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z" }],
    ["path", { d: "M9.5 9.5h5" }],
  ],
  // Sumario: indice hierarquico com marcadores e recuo
  getSumarioButtom: [
    ["circle", { cx: "5", cy: "6.5", r: "1.1", fill: "#000", stroke: "none" }],
    ["path", { d: "M8.5 6.5h11" }],
    ["circle", { cx: "7.5", cy: "11.5", r: "1", fill: "#000", stroke: "none" }],
    ["path", { d: "M11 11.5h8.5" }],
    ["circle", { cx: "7.5", cy: "16", r: "1", fill: "#000", stroke: "none" }],
    ["path", { d: "M11 16h8.5" }],
    ["circle", { cx: "5", cy: "20", r: "1.1", fill: "#000", stroke: "none" }],
    ["path", { d: "M8.5 20h7" }],
  ],
  // Dados do processo: pasta/dossie com linhas de metadados
  getDadosProcessoButtom: [
    ["path", { d: "M3.5 7.5A1.5 1.5 0 0 1 5 6h4.2l1.8 2H19a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z" }],
    ["path", { d: "M7.5 12.5h9M7.5 15.8h6" }],
  ],
  // Link curto TinyURL: corrente compacta
  getTinyUrlButtom: [
    ["path", { d: "M9.5 14.5 14.5 9.5" }],
    ["path", { d: "M10.5 7.5 12.6 5.4a3.3 3.3 0 1 1 4.7 4.7L15.2 12.2" }],
    ["path", { d: "m13.5 16.5-2.1 2.1a3.3 3.3 0 1 1-4.7-4.7l2.1-2.1" }],
  ],
  getQrCodeButtom: [
    ["rect", { x: "4.5", y: "4.5", width: "5.5", height: "5.5", rx: "1" }],
    ["rect", { x: "14", y: "4.5", width: "5.5", height: "5.5", rx: "1" }],
    ["rect", { x: "4.5", y: "14", width: "5.5", height: "5.5", rx: "1" }],
    ["path", { d: "M14 14h2v2h-2zM18 14h1.5M14 18.5h5.5M18 16.5v2" }],
  ],
  // Quebra de pagina: duas folhas com linha tracejada no meio
  getPageBreakButtom: [
    ["path", { d: "M6 8.5V4.5h12v4M6 15.5v4h12v-4" }],
    ["path", { d: "M3.5 12h3.5M10.25 12h3.5M17 12h3.5" }],
  ],
  // Quebra de secao: divisoria dupla continua + marcador lateral
  getSessionBreakButtom: [
    ["path", { d: "M6 7.5V4.5h12v3M6 16.5v3h12v-3" }],
    ["path", { d: "M4 10.7h16M4 13.3h16" }],
  ],
  getLatexButtom: [["path", { d: "M17.5 6H7l5.5 6L7 18h10.5" }]],
  getProcessoPublicoButton: [
    ["circle", { cx: "12", cy: "12", r: "8" }],
    ["path", { d: "M4.5 9.5h15M4.5 14.5h15M12 4a11 11 0 0 1 0 16M12 4a11 11 0 0 0 0 16" }],
  ],
  getLinkSeiLoteButtom: [
    ["path", { d: "m14.5 4.5 5 5-9.5 9.5H5v-5z" }],
    ["path", { d: "m12 7 5 5" }],
    ["path", { d: "M5 4.5v3M3.5 6h3" }],
  ],
  // Sigilo, revisao, legistica, ditado e estilo
  getMarkSigiloButton: [
    ["rect", { x: "5", y: "10.5", width: "14", height: "9.5", rx: "2" }],
    ["path", { d: "M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" }],
    ["circle", { cx: "12", cy: "15.2", r: "1", fill: "#000", stroke: "none" }],
  ],
  getBoxSigiloButton: [
    ["path", { d: "M12 3.5 5 6.5v5.5c0 4.5 3 7.5 7 8.8 4-1.3 7-4.3 7-8.8V6.5z" }],
    ["path", { d: "m9.5 12.2 1.8 1.8 3.5-3.8" }],
  ],
  // Ativar revisao: folha com caneta de revisao
  getReviewButton: [
    ["path", { d: "M11 4.5H6.5A1.5 1.5 0 0 0 5 6v12.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14" }],
    ["path", { d: "M17.5 4.5a2 2 0 0 1 2.8 2.8l-7.5 7.5-3.3.8.8-3.3z" }],
  ],
  // Gerenciar revisoes: balao de comentario com check
  getCtrReviewButton: [
    ["path", { d: "M5 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.5L5 19.5z" }],
    ["path", { d: "m9 10.5 2 2 4-4" }],
  ],
  getDitadoButton: [
    ["rect", { x: "9", y: "4", width: "6", height: "10", rx: "3" }],
    ["path", { d: "M6 11a6 6 0 0 0 12 0M12 17v3.5M9 20.5h6" }],
  ],
  // Configuracoes do ditado: controles deslizantes limpos (nitido em 17px)
  getCtrDitadoButton: [
    ["path", { d: "M4.5 7.5h15M4.5 12h15M4.5 16.5h15" }],
    ["circle", { cx: "9", cy: "7.5", r: "2", fill: "#000" }],
    ["circle", { cx: "15", cy: "12", r: "2", fill: "#000" }],
    ["circle", { cx: "10.5", cy: "16.5", r: "2", fill: "#000" }],
  ],
  getLegisButtom: [["path", { d: "M5 6.5h14M9 6.5V19M15 6.5V17a2 2 0 0 0 2 2h1" }]],
  helpLegisButtom: [
    ["circle", { cx: "12", cy: "12", r: "8.5" }],
    ["path", { d: "M9.8 9.2a2.4 2.4 0 0 1 4.4 1.2c0 1.4-2.2 1.8-2.2 3.1" }],
    ["circle", { cx: "12", cy: "16.7", r: "0.9", fill: "#000", stroke: "none" }],
  ],
  getNewStyleButton: [
    ["path", { d: "M12 4a8 8 0 1 0 0 16h1.2a2.2 2.2 0 0 0 1.6-3.7 1.8 1.8 0 0 1 1.3-3h1.4A2.5 2.5 0 0 0 20 10.8 7.5 7.5 0 0 0 12 4z" }],
    ["circle", { cx: "8.5", cy: "10", r: "1", fill: "#000", stroke: "none" }],
    ["circle", { cx: "11.5", cy: "7.8", r: "1", fill: "#000", stroke: "none" }],
    ["circle", { cx: "15", cy: "9.5", r: "1", fill: "#000", stroke: "none" }],
  ],
  // Ver o texto como folha de papel: folha lisa com linhas de texto e sombra em "L" (folha erguida sobre a mesa).
  // Sem o canto dobrado, para nao confundir com Importar documento, Citacao e Referencia interna.
  getPaperViewButtom: [
    ["rect", { x: "4.5", y: "3.5", width: "12", height: "15", rx: "1.5" }],
    ["path", { d: "M7.5 8h6M7.5 11h6M7.5 14h3.5" }],
    ["path", { d: "M19.5 6.5v12a2 2 0 0 1-2 2h-10" }],
  ],
};

/** Icones nativos do CK5 (pelo texto da dica/rotulo do botao, que e o que o SEI 5 expoe). */
export const ICONES_NATIVOS_EDITOR: Array<{ seletor: string; formas: Forma[] }> = [
  {
    seletor: `button[data-cke-tooltip-text*="Cor da fonte" i], button[data-cke-tooltip-text*="Cor do texto" i], button[data-cke-tooltip-text*="Cor de fonte" i], button[aria-label*="Cor da fonte" i], button[aria-label*="Cor do texto" i], button[data-cke-tooltip-text*="Font Color" i]`,
    formas: [
      ["path", { d: "M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2", "stroke-width": "2" }],
      ["rect", { x: "4", y: "17.6", width: "16", height: "3", rx: "0.8", fill: "#000", stroke: "none" }],
    ],
  },
  {
    seletor: `button[data-cke-tooltip-text*="Cor de fundo" i], button[data-cke-tooltip-text*="Cor do fundo" i], button[data-cke-tooltip-text*="plano de fundo" i], button[data-cke-tooltip-text*="Realce" i], button[aria-label*="Cor de fundo" i], button[aria-label*="plano de fundo" i], button[data-cke-tooltip-text*="Font Background" i]`,
    formas: [
      ["path", { d: "m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z" }],
      ["path", { d: "m6.6 11.4-2.5 5 2.5 2.5 5-2.5" }],
      ["rect", { x: "4", y: "19", width: "16", height: "2.4", rx: "0.7", fill: "#000", stroke: "none" }],
    ],
  },
  {
    seletor: `button[data-cke-tooltip-text*="Salvar" i], button[aria-label*="Salvar" i]`,
    formas: [
      [
        "path",
        {
          d: "M5 5.5A1.5 1.5 0 0 1 6.5 4h9.4a1.5 1.5 0 0 1 1.06.44l1.6 1.6A1.5 1.5 0 0 1 19 7.1V18.5A1.5 1.5 0 0 1 17.5 20h-11A1.5 1.5 0 0 1 5 18.5z",
        },
      ],
      ["path", { d: "M8 4v4.5h6.5V4" }],
      ["rect", { x: "8", y: "13.5", width: "8", height: "6.5", rx: "0.6" }],
    ],
  },
];
