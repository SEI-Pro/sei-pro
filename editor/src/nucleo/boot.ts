import type { Editor } from "../adaptador";
import type { Contexto } from "../recursos/tipos";
import { executarAutomaticos } from "./automaticos";
import { INTERVALO_MS, legadoCarregado, montarBarraQuandoPronta, quandoPronto } from "./barra/montar";
import {
  inserirIconesNasSecoes,
  ligarCorpoCk4,
  ligarRedimensionarNasSecoes,
  prepararInstanciaCk4,
  repararBotaoSalvar,
} from "./ck4/instancias";
import { chamarGlobal, instalarCompat } from "./compat";
import { aplicarCssCk4, aplicarCssCk5 } from "./css-conteudo";
import { ligarDialogosNativosCk4 } from "./dialogos-ck4";
import { ligarColagemCk4, ligarColagemCk5 } from "./imagens/colar";
import { ligarSoltarCk4 } from "./imagens/soltar";
import { estilosDoEditor, guardarEstilos, ligarDicasDoPainel } from "./teclas";

/** Espera pela barra do editor: como `addButton(9000)` do legado (-100 a cada 500 ms): 90 tentativas, ~45 s. */
const TENTATIVAS_DA_BARRA = 90;

/**
 * O `initFunctions` do monolito, na ordem, pelo nome em `window` (recursos TS e `sei-functions-pro.js`). Ficam de fora
 * os que outras tarefas portam (colar, redimensionar e arrastar imagem ja estao no `iniciarNucleo`; certidao e
 * documento automatico rodam no fim de `iniciarLegados`; os dialogos nativos de link do CK4, o antigo
 * `updateDialogDefinitionPro`, sao ligados no `iniciarNucleo`).
 */
export const INICIALIZADORES_LEGADOS: readonly string[] = [
  "initContextMenuPro",
  "initFolhaEditorPro",
  "getDialogPageImageBackground",
  "initDialogUploadImgBase64",
  "getDialogSigilo",
  "getDialogReview",
  "getDialogDitado",
  "getDialogBatchImgQuality",
  "initDialogImageEditorPro",
  "reloadModalLink",
  "checkLoadJqueryUI",
];

/** O `initDropImages` do legado esperava 1 s antes de ligar o arrasto de imagem nos corpos. */
const ATRASO_SOLTAR_MS = 1000;

/** Erros esperados no CK5 de quem ainda usa API do CK4 (o `tryRun` do legado os silenciava). */
const API_CK4_AUSENTE = /reading 'add'|reading 'replace'|CKEDITOR\.on is not a function|CKEDITOR\.dom/;

/** O `tryRun` do legado: uma falha avisa no console e nao impede os seguintes. */
function tentar(c: Contexto, nome: string, fn: () => void): void {
  try {
    fn();
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    if (c.adaptador.versao === 5 && API_CK4_AUSENTE.test(msg)) return;
    console.warn(`[SEIPro] ${nome} falhou:`, msg);
  }
}

/** `id_procedimento` da URL do editor (nao ha nas telas de texto padrao e de modelo). */
function idProcedimento(c: Contexto): string | null {
  try {
    return new URL(String(c.win.location?.href ?? "")).searchParams.get("id_procedimento") || null;
  } catch {
    return null;
  }
}

/** Inicializadores, fonte de icones da pagina, reparo do Salvar (CK4) e dados do processo: o fim do `initFunctions`. */
function iniciarLegados(c: Contexto): void {
  for (const nome of INICIALIZADORES_LEGADOS) tentar(c, nome, () => chamarGlobal(c, nome));
  tentar(c, "insertFontIcon", () => chamarGlobal(c, "insertFontIcon", "head"));
  if (c.adaptador.versao === 4) {
    tentar(c, "insertFontIcon", () => inserirIconesNasSecoes(c));
    tentar(c, "repairSaveButtonBug", () => repararBotaoSalvar(c));
  }
  tentar(c, "getDadosIframeProcessoPro", () => {
    const id = idProcedimento(c);
    const limite = (c.win as unknown as { checkHostLimit?: () => unknown }).checkHostLimit;
    if (id && typeof limite === "function" && !limite()) chamarGlobal(c, "getDadosIframeProcessoPro", id, "editor");
  });
  // o antigo `setDocCertidao`/`setDocAutomatico`: depois dos inicializadores, ja com o `sei-functions-pro.js`
  tentar(c, "setDocCertidao", () => void executarAutomaticos(c, String(c.win.location?.href ?? ""), c.win.sessionStorage));
}

/** Documento (iframe) do corpo da secao CK4; null se a instancia ainda nao o tem. */
function documentoDaSecao(c: Contexto, editor: Editor): Document | null {
  return c.adaptador.getBodyContainer(editor)?.ownerDocument ?? null;
}

/** Colar imagem (CK4 em cada secao editavel; CK5 na instancia) e o redimensionador do CK4: o `loadPasteImgToBase64` e o `loadResizeImg`. */
function iniciarImagens(c: Contexto, instancias: Editor[]): void {
  if (c.adaptador.versao === 5) {
    tentar(c, "loadPasteImgToBase64", () => ligarColagemCk5(c, c.adaptador.getInstance() as Editor));
    return;
  }
  for (const editor of instancias) {
    if (!c.adaptador.somenteLeitura(editor)) tentar(c, "loadPasteImgToBase64", () => ligarColagemCk4(c, editor));
  }
  tentar(c, "loadResizeImg", () => ligarRedimensionarNasSecoes(c));
}

/** Arrasto de imagem nos corpos das secoes editaveis (o `initDropImages`). */
function ligarSoltarNasSecoes(c: Contexto): void {
  for (const editor of c.adaptador.getAllInstances()) {
    if (c.adaptador.somenteLeitura(editor)) continue;
    const doc = documentoDaSecao(c, editor);
    if (doc && doc !== c.doc) tentar(c, "initDropImages", () => ligarSoltarCk4(c, doc, editor));
  }
}

/** Estilos de formatacao do SEI (o `getStylesOnEditor`): lidos do DOM uma vez, ficam em memoria e ligam as dicas do painel. */
function iniciarEstilos(c: Contexto): void {
  const estilos = estilosDoEditor(c.doc);
  guardarEstilos(c, estilos);
  ligarDicasDoPainel(c, estilos);
}

const legadosAgendados = new WeakSet<object>();

/**
 * Ponto de entrada do nucleo: a ordem do antigo `addButton` + `initFunctions`. A barra espera (ate ~45 s) pela barra do
 * editor e pelo `sei-functions-pro.js`; o preparo das instancias nao espera por ela. Os inicializadores esperam so pelo
 * `sei-functions-pro.js` (varios vem dele), como o legado, e rodam assim mesmo se ele nao chegar. Idempotente.
 */
export function iniciarNucleo(c: Contexto): void {
  instalarCompat(c);
  const ck4 = c.adaptador.versao === 4;
  const instancias = ck4 ? c.adaptador.getAllInstances() : [];
  if (c.adaptador.versao === 5) aplicarCssCk5(c.doc);
  for (const editor of instancias) {
    const doc = documentoDaSecao(c, editor);
    // CSS em toda secao (inclusive somente leitura: Cabecalho e Titulo do SEI 4.1); o preparo o religa depois de setData.
    if (doc && doc !== c.doc) aplicarCssCk4(c, doc, editor);
  }
  if (ck4) tentar(c, "getStylesOnEditor", () => iniciarEstilos(c));
  if (ck4) tentar(c, "updateDialogDefinitionPro", () => ligarDialogosNativosCk4(c));
  montarBarraQuandoPronta(c, TENTATIVAS_DA_BARRA);
  // por instancia: uma secao que lanca nao derruba as demais nem o resto do boot
  for (const editor of instancias) tentar(c, "prepararInstanciaCk4", () => prepararInstanciaCk4(c, editor));
  for (const editor of instancias) {
    if (c.adaptador.somenteLeitura(editor)) continue; // Cabecalho e Titulo do SEI 4.1 nunca tiveram os eventos do corpo
    const doc = documentoDaSecao(c, editor);
    if (doc && doc !== c.doc) tentar(c, "ligarCorpoCk4", () => ligarCorpoCk4(c, doc, editor));
  }
  iniciarImagens(c, instancias);
  if (legadosAgendados.has(c.doc)) return;
  legadosAgendados.add(c.doc);
  if (ck4 && c.checkOpcao("editarimagens")) c.win.setTimeout(() => ligarSoltarNasSecoes(c), ATRASO_SOLTAR_MS);
  const iniciar = () => iniciarLegados(c);
  quandoPronto(c, () => legadoCarregado(c), iniciar, TENTATIVAS_DA_BARRA, INTERVALO_MS, iniciar);
}
