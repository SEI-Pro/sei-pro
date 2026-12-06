import type { Editor } from "../adaptador";
import type { Contexto } from "../recursos/tipos";
import { INTERVALO_MS, legadoCarregado, montarBarraQuandoPronta, quandoPronto } from "./barra/montar";
import { inserirIconesNasSecoes, ligarCorpoCk4, prepararInstanciaCk4, repararBotaoSalvar } from "./ck4/instancias";
import { chamarGlobal, instalarCompat } from "./compat";
import { aplicarCssCk4, aplicarCssCk5 } from "./css-conteudo";

/** Espera pela barra do editor: como `addButton(9000)` do legado (-100 a cada 500 ms): 90 tentativas, ~45 s. */
const TENTATIVAS_DA_BARRA = 90;

/**
 * O `initFunctions` do monolito, na ordem, pelo nome em `window` (recursos TS e `sei-functions-pro.js`). Ficam de fora
 * os que outras tarefas portam (colar e redimensionar imagem, certidao, documento automatico, arrastar imagem) e o
 * `updateDialogDefinitionPro`, que depende de funcoes que so existem no monolito (Task 9).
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
  "getStylesOnEditor",
  "checkLoadJqueryUI",
];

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
}

/** Documento (iframe) do corpo da secao CK4; null se a instancia ainda nao o tem. */
function documentoDaSecao(c: Contexto, editor: Editor): Document | null {
  return c.adaptador.getBodyContainer(editor)?.ownerDocument ?? null;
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
  montarBarraQuandoPronta(c, TENTATIVAS_DA_BARRA);
  for (const editor of instancias) prepararInstanciaCk4(c, editor);
  for (const editor of instancias) {
    if (c.adaptador.somenteLeitura(editor)) continue; // Cabecalho e Titulo do SEI 4.1 nunca tiveram os eventos do corpo
    const doc = documentoDaSecao(c, editor);
    if (doc && doc !== c.doc) ligarCorpoCk4(c, doc, editor);
  }
  if (legadosAgendados.has(c.doc)) return;
  legadosAgendados.add(c.doc);
  const iniciar = () => iniciarLegados(c);
  quandoPronto(c, () => legadoCarregado(c), iniciar, TENTATIVAS_DA_BARRA, INTERVALO_MS, iniciar);
}
