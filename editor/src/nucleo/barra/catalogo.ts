import { ferramentasIALigadas } from "../../recursos/context-menu";
import type { Contexto } from "../../recursos/tipos";

/**
 * Os botoes do SEI Pro na barra do editor, como dados (o `htmlButton` + `setClickButtons` do monolito).
 * Grupos (onde cada um entra na barra; ver `montar.ts`):
 *   padrao           o bloco principal, no fim da barra
 *   tabelas          antes da "Tabela" (CK4) / grupo proprio depois de "Inserir tabela" (CK5)
 *   antesDoRecortar  antes de "Recortar" (so CK4: o CK5 nunca teve esse grupo)
 *   depoisDasLetras  depois de "minuscula" (CK4) / de "Transformar o texto" (CK5)
 *   antesDaLista     antes da "Lista numerada" (CK4) / depois dela (CK5)
 *   depoisDaImagem   depois da imagem base64 (CK4) / do botao de arquivo (CK5)
 *   linkSeiLote      depois de "Inserir link ou converter" (so CK5)
 *   novoBloco        sigilo, revisao, legistica, ditado, folha e estilo avancado, no fim da barra
 */
export type GrupoBarra =
  | "padrao"
  | "tabelas"
  | "antesDoRecortar"
  | "depoisDasLetras"
  | "antesDaLista"
  | "depoisDaImagem"
  | "linkSeiLote"
  | "novoBloco";

/** O que decide quais botoes entram e como (lido uma vez, na montagem). */
export interface AmbienteBarra {
  versao: 4 | 5;
  /** Ha formulario do editor de documento (`#frmEditor` no CK4, `.infra-editor__editor-completo` no CK5). */
  temFrmEditor: boolean;
  ferramentasIA: boolean;
  revisao: boolean;
  ditado: boolean;
  /** `window.isNewSEI` (SEI 4+). */
  seiNovo: boolean;
  /** `localStorage.seiSlim_editor` (Estilo Avancado do editor). */
  estiloAvancadoEditor: boolean;
  /** `localStorage.seiSlim` (estilo antigo do SEI Pro). */
  seiSlim: boolean;
}

export interface BotaoPro {
  /** Classe que identifica o botao (e o que os recursos procuram no DOM). */
  classe: string;
  /** Sufixo da classe do icone CK4 (`cke_button__<cke>_icon`); vazio = sem essa classe. */
  cke: string;
  titulo: string;
  /** Classes do `<i>` do CK5 (Font Awesome). */
  iconeCk5: string;
  /** Icone CK4: `icons/...` (relativo a base da extensao), `/sei/...` (relativo a origem do SEI) ou `data:`. */
  iconeCk4: string;
  grupo: GrupoBarra;
  /** Nome do global chamado com o botao (`window[acao](botao, argumento?)`) ou uma acao propria do nucleo. */
  acao: string | { abrir: "agente" | "ajudaLegis" };
  argumento?: string;
  quando?: (a: AmbienteBarra) => boolean;
  /** CSS somado ao fundo do icone CK4. */
  estiloExtra?: string;
  /** `!important` no fundo do icone CK4 quando o estilo antigo (`seiSlim`) esta desligado. */
  important?: boolean;
  /** Estado inicial de botao liga/desliga; `botoesDoGrupo` o resolve pelo ambiente. */
  inicial?: "cke_button_on" | "cke_button_off";
}

const so4 = (a: AmbienteBarra) => a.versao === 4;
const so5 = (a: AmbienteBarra) => a.versao === 5;
const comFrmEditor = (a: AmbienteBarra) => a.temFrmEditor;

/** Na ordem em que aparecem na barra (dentro de cada grupo); textos literais do monolito. */
export const CATALOGO: readonly BotaoPro[] = [
  // tabelas
  {
    classe: "getQuickTableButtom",
    cke: "quicktable",
    titulo: "Tabela Rápida",
    iconeCk5: "fab fa-bolt rosaColor",
    iconeCk4: "icons/menu/quicktable.png",
    grupo: "tabelas",
    acao: "getQuickTable",
  },
  {
    classe: "getTablestylesButtom",
    cke: "tablestyles",
    titulo: "Adicionar estilo à tabela",
    iconeCk5: "fab fa-paint-brush rosaColor",
    iconeCk4: "icons/menu/table.png",
    grupo: "tabelas",
    acao: "getSyleSelectedTable",
  },
  // fas (Solid): a Brands, que o css/sei-pro.css impoe ao .fab, nao tem este icone; o modulo troca por um SVG ao carregar
  {
    classe: "getTabelaColunasButtom",
    cke: "tabelacolunas",
    titulo: "Tabela com colunas em %",
    iconeCk5: "fas fa-columns rosaColor",
    iconeCk4: "",
    grupo: "tabelas",
    acao: "getTabelaColunasButtom",
    quando: so5,
  },
  // depois da imagem
  {
    classe: "getBatchImgQualityButtom",
    cke: "batch_quality_pro",
    titulo: "Reduzir qualidade das imagens",
    iconeCk5: "fab fa-compress azulColor",
    iconeCk4: "icons/menu/batchimgquality.png",
    grupo: "depoisDaImagem",
    acao: "openDialogBatchImgQuality",
  },
  {
    classe: "getInsertCheckboxButtom",
    cke: "insert_checkbox_pro",
    titulo: "Inserir caixa de seleção",
    iconeCk5: "fab fa-check-square azulColor",
    iconeCk4: "icons/menu/insertcheckbox.png",
    grupo: "depoisDaImagem",
    acao: "getInsertCheckboxButtom",
  },
  // antes de recortar
  {
    classe: "getCopyStyleButtom",
    cke: "copy_style_pro",
    titulo: "Copiar formatação",
    iconeCk5: "fab fa-brush rosaColor",
    iconeCk4: "icons/menu/copystyle.png",
    grupo: "antesDoRecortar",
    acao: "setCopyStyle",
  },
  // antes da lista (os quatro primeiros ficam no dropdown `.divAlignText`)
  {
    classe: "getAlignLeftButtom",
    cke: "align_left_pro",
    titulo: "Alinhar texto à esquerda",
    iconeCk5: "fab fa-align-left roxoColor",
    iconeCk4: "icons/menu/alignleft.png",
    grupo: "antesDaLista",
    acao: "setAlignText",
    argumento: "left",
  },
  {
    classe: "getAlignCenterButtom",
    cke: "align_center_pro",
    titulo: "Alinhar texto ao centro",
    iconeCk5: "fab fa-align-center roxoColor",
    iconeCk4: "icons/menu/aligncenter.png",
    grupo: "antesDaLista",
    acao: "setAlignText",
    argumento: "center",
  },
  {
    classe: "getAlignRightButtom",
    cke: "align_right_pro",
    titulo: "Alinhar texto à direita",
    iconeCk5: "fab fa-align-right roxoColor",
    iconeCk4: "icons/menu/alignright.png",
    grupo: "antesDaLista",
    acao: "setAlignText",
    argumento: "right",
  },
  {
    classe: "getAlignJustifyButtom",
    cke: "align_justify_pro",
    titulo: "Alinhar texto justificadamente",
    iconeCk5: "fab fa-align-justify roxoColor",
    iconeCk4: "icons/menu/alignjustify.png",
    grupo: "antesDaLista",
    acao: "setAlignText",
    argumento: "justify",
  },
  {
    classe: "getAlignButtom",
    cke: "align_pro",
    titulo: "Alinhar texto",
    iconeCk5: "fab fa-align-left roxoColor",
    iconeCk4: "icons/menu/aligncenter.png",
    grupo: "antesDaLista",
    acao: "openAlignText",
  },
  // depois das letras
  {
    classe: "getCapLetterButtom",
    cke: "capletter_pro",
    titulo: "Primeira Letra Maiúscula (Exceto artigos e preposições)",
    iconeCk5: "fab fa-font-case cianoColor",
    iconeCk4: "icons/menu/capletter.png",
    grupo: "depoisDasLetras",
    acao: "convertFirstLetter",
  },
  {
    classe: "getFontSizePickerButtom",
    cke: "fontsize_picker_pro",
    titulo: "Tamanho da fonte (pt)",
    iconeCk5: "fab fa-text-height cianoColor",
    iconeCk4: "icons/menu/fontsizeup.png",
    grupo: "depoisDasLetras",
    acao: "openFontSizePicker",
  },
  {
    classe: "getFontSizeUpButtom",
    cke: "fontsize_up_pro",
    titulo: "Aumentar tamanho da fonte",
    iconeCk5: "fab fa-sort-alpha-up cianoColor",
    iconeCk4: "icons/menu/fontsizeup.png",
    grupo: "depoisDasLetras",
    acao: "changeFontSize",
    argumento: "up",
  },
  {
    classe: "getFontSizeDownButtom",
    cke: "fontsize_down_pro",
    titulo: "Diminuir tamanho da fonte",
    iconeCk5: "fab fa-sort-alpha-down cianoColor",
    iconeCk4: "icons/menu/fontsizedown.png",
    grupo: "depoisDasLetras",
    acao: "changeFontSize",
    argumento: "down",
  },
  // link SEI em lote (no CK4 o acionamento fica no proprio dialogo nativo de link)
  {
    classe: "getLinkSeiLoteButtom",
    cke: "linkseilote_pro",
    titulo: "Converter os números de documentos e processos do texto em links",
    iconeCk5: "fab fa-magic azulColor",
    iconeCk4: "",
    grupo: "linkSeiLote",
    acao: "converterNumerosSeiEmLotePro",
    quando: so5,
  },
  // padrao
  {
    classe: "getPlataformAIButtom",
    cke: "openai",
    titulo: "Agente de inteligência artificial",
    iconeCk5: "fab fa-robot roxoColor",
    iconeCk4: "icons/menu/openai.png",
    grupo: "padrao",
    acao: { abrir: "agente" },
    quando: (a) => a.ferramentasIA,
  },
  {
    classe: "importDocButtom",
    cke: "externalfile",
    titulo: "Inserir conteúdo externo",
    iconeCk5: "fab fa-upload vermelhoColor",
    iconeCk4: "icons/menu/import.png",
    grupo: "padrao",
    acao: "importDocPro",
  },
  {
    classe: "getLinkLegisButtom",
    cke: "linklegis",
    titulo: "Adicionar link de legislação",
    iconeCk5: "fab fa-balance-scale-right verdeColor",
    iconeCk4: "icons/menu/legis.png",
    grupo: "padrao",
    acao: "getLegisSEI",
  },
  {
    classe: "getCitacaoDocumentoButtom",
    cke: "citacaodoc",
    titulo: "Inserir referência de documento do processo",
    iconeCk5: "fab fa-folder-tree amareloColor",
    iconeCk4: "icons/menu/citacao.png",
    grupo: "padrao",
    acao: "getCitacaoDocumento",
    quando: comFrmEditor,
  },
  {
    classe: "getNotaRodapeButtom",
    cke: "notarodape",
    titulo: "Inserir nota de rodapé",
    iconeCk5: "fab fa-comment-alt-dots cianoColor",
    iconeCk4: "icons/menu/notarodape.png",
    grupo: "padrao",
    acao: "getNotaRodape",
  },
  {
    classe: "getRefInternaButtom",
    cke: "refinterna",
    titulo: "Inserir referência interna",
    iconeCk5: "fab fa-retweet cianoColor",
    iconeCk4: "icons/menu/refinterna.png",
    grupo: "padrao",
    acao: "getRefInterna",
  },
  {
    classe: "getSumarioButtom",
    cke: "sumario",
    titulo: "Inserir sumário",
    iconeCk5: "fab fa-list-alt roxoColor",
    iconeCk4: "icons/menu/sumario.png",
    grupo: "padrao",
    acao: "getSumarioDocumento",
  },
  {
    classe: "getDadosProcessoButtom",
    cke: "dadosprocesso",
    titulo: "Inserir dados do processo",
    iconeCk5: "fab fa-book-spells rosaColor",
    iconeCk4: "icons/menu/dadosprocesso.png",
    grupo: "padrao",
    acao: "getDadosEditor",
    quando: comFrmEditor,
  },
  {
    classe: "getTinyUrlButtom",
    cke: "tinyurl",
    titulo: "Gerar link curto do TinyURL",
    iconeCk5: "fab fa-compress-arrows-alt azulColor",
    iconeCk4: "icons/menu/tinyurl.png",
    grupo: "padrao",
    acao: "getTinyUrl",
  },
  {
    classe: "getQrCodeButtom",
    cke: "qrcode",
    titulo: "Gerar Código QR",
    iconeCk5: "fab fa-qrcode rosaColor",
    iconeCk4: "icons/menu/qrcode.png",
    grupo: "padrao",
    acao: "getQrCode",
  },
  {
    classe: "getPageBreakButtom",
    cke: "pagebreak",
    titulo: "Inserir Quebra de Página",
    iconeCk5: "fab fa-page-break azulColor",
    iconeCk4: "icons/menu/pagebreak.png",
    grupo: "padrao",
    acao: "getPageBreak",
    important: true,
  },
  {
    classe: "getSessionBreakButtom",
    cke: "sessionbreak",
    titulo: "Inserir Quebra de Seção",
    iconeCk5: "fab fa-page-break verdeColor",
    iconeCk4: "icons/menu/sessionbreak.png",
    grupo: "padrao",
    acao: "getSessionBreak",
  },
  {
    classe: "getLatexButtom",
    cke: "latex",
    titulo: "Inserir Equação",
    iconeCk5: "fab fa-sigma vermelhoColor",
    iconeCk4: "icons/menu/latex.png",
    grupo: "padrao",
    acao: "openDialogLatex",
  },
  {
    classe: "getProcessoPublicoButton",
    cke: "processopublico",
    titulo: "Adicionar Link de Documento Público",
    iconeCk5: "fab fa-globe-americas azulColor",
    iconeCk4: "icons/menu/docpublico.png",
    grupo: "padrao",
    acao: "openDialogProcessoPublicoPro",
  },
  {
    classe: "getMinutaWatermarkButton",
    cke: "watermark",
    titulo: "Adicionar Marca D'água de MINUTA/MODELO",
    iconeCk5: "fab fa-layer-plus verdeColor",
    iconeCk4: "icons/menu/watermark.png",
    grupo: "padrao",
    acao: "getMinutaWatermark",
  },
  {
    classe: "pageImageBackgroundButtom",
    cke: "pageimagebackground",
    titulo: "Adicionar Image de Fundo e Configurações de Página para Impressão",
    iconeCk5: "fab fa-print roxoColor",
    iconeCk4: "icons/menu/imagepage.png",
    grupo: "padrao",
    acao: "pageImageBackground",
  },
  // bloco novo, na ordem da barra: sigilo, revisao, legistica, ditado, folha, estilo avancado
  {
    classe: "getMarkSigiloButton",
    cke: "mark_sigilo_pro",
    titulo: "Adicionar / Remover marca de sigilo no texto",
    iconeCk5: "fab fa-lock-open-alt azulColor",
    iconeCk4: "icons/menu/marksigilo.png",
    grupo: "novoBloco",
    acao: "getMarkSigilo",
  },
  {
    classe: "getBoxSigiloButton",
    cke: "boxsigilo",
    titulo: "Gerenciar marcas de sigilo do documento",
    iconeCk5: "fab fa-user-unlock azulColor",
    iconeCk4: "icons/menu/boxsigilo.png",
    grupo: "novoBloco",
    acao: "getBoxSigilo",
  },
  {
    classe: "getReviewButton",
    cke: "review",
    titulo: "Ativar revisão de texto",
    iconeCk5: "fab fa-user-edit azulColor",
    iconeCk4: "icons/menu/review.png",
    grupo: "novoBloco",
    acao: "getBoxReview",
    quando: (a) => a.revisao,
  },
  {
    classe: "getCtrReviewButton",
    cke: "ctr_review",
    titulo: "Gerenciar revisões de texto",
    iconeCk5: "fab fa-comments azulColor",
    iconeCk4: "icons/menu/ctrreview.png",
    grupo: "novoBloco",
    acao: "getBoxCtrReview",
    quando: (a) => a.revisao,
  },
  {
    classe: "getLegisButtom",
    cke: "legis",
    titulo: "Enumerar norma",
    iconeCk5: "fab fa-pi azulColor",
    iconeCk4: "icons/menu/seilegis.png",
    grupo: "novoBloco",
    acao: "initLegis",
    // a legistica so enumera no CK4 (no CK5 nunca funcionou): os dois botoes ficam fora do CK5 ate o porte para o modelo
    quando: so4,
  },
  {
    classe: "helpLegisButtom",
    cke: "legis_help",
    titulo: "Ajuda",
    iconeCk5: "fab fa-info-circle azulColor",
    iconeCk4: "/sei/editor/ck/skins/moonocolor/icons.png",
    grupo: "novoBloco",
    acao: { abrir: "ajudaLegis" },
    estiloExtra: ";background-position: 0 -168px;",
    quando: so4,
  },
  {
    classe: "getDitadoButton",
    cke: "ditado",
    titulo: "Ativar ditado de texto",
    iconeCk5: "fab fa-microphone-alt rosaColor",
    iconeCk4: "icons/editor/webspeech.png",
    grupo: "novoBloco",
    acao: "getBoxDitado",
    quando: (a) => a.ditado,
  },
  {
    classe: "getCtrDitadoButton",
    cke: "ctr_ditado",
    titulo: "Gerenciar configurações do ditado",
    iconeCk5: "fab fa-cogs rosaColor",
    iconeCk4: "icons/editor/webspeech-settings.png",
    grupo: "novoBloco",
    acao: "getBoxCtrDitado",
    quando: (a) => a.ditado,
  },
  {
    classe: "getPaperViewButtom",
    cke: "folhapapel",
    titulo: "Ver o texto como folha de papel",
    iconeCk5: "fab fa-file-alt azulColor",
    iconeCk4:
      "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27%3E%3Cpath d=%27M4 1.5h5.5L13 5v9.5H4z%27 fill=%27%23fff%27 stroke=%27%234285f4%27 stroke-width=%271.3%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M9.5 1.5V5H13M6 8h5M6 10.5h5M6 13h3%27 fill=%27none%27 stroke=%27%234285f4%27 stroke-width=%271.1%27 stroke-linecap=%27round%27/%3E%3C/svg%3E",
    grupo: "novoBloco",
    acao: "getPaperViewButtom",
  },
  {
    classe: "getNewStyleButton",
    cke: "newstyle",
    titulo: "Ativar estilo avançado",
    iconeCk5: "fab fa-palette azulColor",
    iconeCk4: "icons/menu/newstyle.png",
    grupo: "novoBloco",
    acao: "getBoxStyleEditor",
    quando: (a) => a.seiNovo,
    inicial: "cke_button_off",
  },
];

/** O botao de tarja de sigilo: so CK4, so nos fluxos que o pedem (`adicionarBotaoTarja`), depois da marca de sigilo. */
export const BOTAO_TARJA: BotaoPro = {
  classe: "getTarjaSigiloButton",
  cke: "",
  titulo: "Adicionar tarja de sigilo no texto",
  iconeCk5: "",
  iconeCk4: "icons/menu/tarjasigilo.png",
  grupo: "novoBloco",
  acao: "getTarjaSigilo",
};

/** Os botoes do grupo que valem neste ambiente, na ordem; o `inicial` sai do Estilo Avancado do editor. */
export function botoesDoGrupo(g: GrupoBarra, a: AmbienteBarra): BotaoPro[] {
  return CATALOGO.filter((b) => b.grupo === g && (!b.quando || b.quando(a))).map((b) =>
    b.inicial ? { ...b, inicial: a.estiloAvancadoEditor ? "cke_button_on" : "cke_button_off" } : b,
  );
}

/** Le uma chave do `localStorage` da pagina sem estourar quando ele falta ou esta bloqueado. */
function ligadoNoLocal(win: Window, chave: string): boolean {
  try {
    return !!win.localStorage?.getItem(chave);
  } catch {
    return false;
  }
}

/** Ha formulario do editor de documento (sem ele: texto padrao, secao de modelo; `#cke_txaConteudo`). */
export function temFrmEditor(c: Contexto): boolean {
  return !!c.doc.querySelector(".infra-editor__editor-completo, #frmEditor");
}

export function ambienteBarra(c: Contexto): AmbienteBarra {
  return {
    versao: c.adaptador.versao === 5 ? 5 : 4,
    temFrmEditor: temFrmEditor(c),
    ferramentasIA: ferramentasIALigadas(c.win),
    revisao: c.checkOpcao("revisaotexto"),
    ditado: c.checkOpcao("ditado"),
    seiNovo: !!(c.win as unknown as { isNewSEI?: unknown }).isNewSEI,
    estiloAvancadoEditor: ligadoNoLocal(c.win, "seiSlim_editor"),
    seiSlim: ligadoNoLocal(c.win, "seiSlim"),
  };
}
