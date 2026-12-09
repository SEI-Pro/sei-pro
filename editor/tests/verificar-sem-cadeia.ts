/**
 * Plano 9 (H2): o elemento `#frmCheckerProcessoPro` e tudo que o criava ou lia saiu. Confere que nenhum arquivo proprio de `dist/js`
 * o cita, que as funcoes apagadas nao voltam e que o manifest nao lista arquivo que nao existe.
 *
 * Plano 4 (H1): a cadeia automatica do iframe oculto `#frmCheckerProcessoPro` saiu do legado. Confere, no texto de
 * `dist/js`, que as funcoes da cadeia nao estao mais declaradas, que ninguem as chama, que o calco do editor continua e
 * que os consumidores que sobraram degradam em vez de quebrar.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { checar, secao } from "./util";

const aqui = dirname(fileURLToPath(import.meta.url));
/** Texto do arquivo sem comentarios de bloco nem linhas de comentario (so o codigo conta). */
const dist = (arq: string): string =>
  readFileSync(join(aqui, "../../dist/js", arq), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");

/** Entrada da cadeia (sei-pro.js) e as funcoes que so ela chamava (sei-functions-pro.js). */
const ENTRADA = ["initDadosProcesso"];
const CADEIA = [
  "getDadosIframeProcessoPro",
  "checkDadosIframeProcessoPro",
  "getDadosProcessoPro",
  "getLinksProcessoPro",
  "getLinksArvorePro",
  "getDadosPesquisaPro",
  "getListaAtribuicaoProcesso",
  "marcarProcessoSigilosoPro",
  "ajaxDadosProcessoPro",
  "ajaxDadosDocumentosPro",
  "checkDadosIframeDocumentosPro",
  "arrayDadosIframeDocumentosPro",
  "getDadosAndamentoPro",
  "setHistoryProcessosPro",
  "updateTitlePage",
  "getPartesTituloEditorPro",
  "reverseArray",
];

const declara = (texto: string, nome: string): boolean => new RegExp(`^\\s*function\\s+${nome}\\s*\\(`, "m").test(texto);
const cita = (texto: string, nome: string): boolean =>
  new RegExp(`(^|[^\\w$.])${nome}\\b(?!\\s*\\()|\\b${nome}\\s*\\(`).test(
    texto.replace(new RegExp(`^\\s*function\\s+${nome}\\s*\\(`, "gm"), ""),
  );

export function verificarSemCadeia(): void {
  secao("plano 4: sem a cadeia do iframe oculto");
  const sp = dist("sei-pro.js");
  const sfp = dist("sei-functions-pro.js");
  const arv = dist("sei-pro-arvore.js");
  const todos = [
    "sei-pro.js",
    "sei-functions-pro.js",
    "sei-pro-arvore.js",
    "init.js",
    "init_arvore.js",
  ].map(dist);

  for (const n of ENTRADA) checar(`sei-pro.js nao declara ${n}`, !declara(sp, n));
  for (const n of CADEIA) checar(`sei-functions-pro.js nao declara ${n}`, !declara(sfp, n));
  for (const n of [...ENTRADA, ...CADEIA]) {
    checar(`ninguem cita ${n}`, !todos.some((t) => cita(t, n)));
  }
  checar(
    "o calco do editor continua (dadosProcessoPro vem de window)",
    /var\s+dadosProcessoPro\s*=\s*window\.dadosProcessoPro\s*\|\|\s*\{\s*\}/.test(sfp),
  );
  checar("getCheckerProcessoPro saiu (plano 9)", !declara(sfp, "getCheckerProcessoPro"));
  checar("getLinksArvore nao le dadosProcessoPro.listLinks", !/dadosProcessoPro\.listLinks/.test(arv));
  for (const n of ["insertIconDynamicField", "appendIconDynamicField", "openCamposDinamicosForm", "updateDadosProcesso"]) {
    checar(`sei-functions-pro.js nao declara ${n} (campos dinamicos de formulario, 9.6)`, !declara(sfp, n));
    checar(`ninguem cita ${n}`, !todos.some((t) => cita(t, n)));
  }
  checar("nenhum icone #iconDynamicField desenhado", !todos.some((t) => /iconDynamicField/.test(t)));
  checar("checkProcessoSigilosoId nao le processosSigilososPro (sem escritor)", !todos.some((t) => /processosSigilososPro/.test(t)));
}

const DIST = join(aqui, "../../dist");
/** Arquivos `.js` proprios de `dist/js` (sem `lib/`, `vendor/` e o CKEditor), com o caminho relativo a `dist/`. */
function proprios(pasta = "js"): string[] {
  const achados: string[] = [];
  for (const nome of readdirSync(join(DIST, pasta))) {
    const rel = `${pasta}/${nome}`;
    if (statSync(join(DIST, rel)).isDirectory()) {
      if (nome !== "lib") achados.push(...proprios(rel));
    } else if (nome.endsWith(".js")) achados.push(rel);
  }
  return achados;
}

/** Funcoes do iframe oculto e das Acoes em lote legadas que o plano 9 apagou (nenhuma pode voltar). */
const APAGADAS_PLANO_9 = [
  "getCheckerProcessoPro",
  "getDocumentosActions",
  "getBatchActionsPro",
  "batchActionsPro",
  "batchActionsSinglePro",
  "openDialogDoc",
  "openWindowEditor",
  "getListDocumentosArvore",
  "pullDadosProcessoSession",
  "setSessionProcessosPro",
  "getDadosProcessoSession",
  "mergeAllAndamentosProcesso",
  "setSelectAllTr",
  "updateTipSelectAll",
  "saveDuplicateArvore",
  "getDataRecebimentoPro",
];

/** Bibliotecas que perderam o consumidor no plano 9 (arquivos e entradas do manifest). */
const BIBLIOTECAS_APAGADAS = [
  "js/lib/jkanban.min.js",
  "js/lib/frappe-gantt.js",
  "js/lib/jquery.tablesorter.combined.min.js",
  "js/lib/favico-0.3.10.min.js",
  "js/lib/jquery.toolbar.min.js",
  "js/lib/jquery-visible.min.js",
  "js/lib/crypto-js.min.js",
  "js/lib/moment-weekday-calc.js",
  "js/lib/moment-duration-format.min.js",
  "js/lib/chosen.jquery.min.js",
  "js/lib/chosenImage.jquery.js",
  "js/lib/jquery.maskedinput.min.js",
  "js/lib/html2canvas.min.js",
  "js/lib/jschardet.min.js",
  "js/lib/papaparse.js",
  "js/lib/pdfjs.js",
  "js/lib/pdf.worker.min.js",
  "css/jkanban.min.css",
  "css/frappe-gantt.css",
  "css/jquery.toolbar.css",
  "css/chosen.min.css",
  "js/sei-pro-icons.js",
  "js/sei-pro-db-transition.js",
];

export function verificarSemIframeOculto(): void {
  secao("plano 9: sem o iframe oculto");
  for (const arq of proprios()) {
    const texto = readFileSync(join(DIST, arq), "utf8");
    checar(`${arq} nao cita frmCheckerProcessoPro nem getCheckerProcessoPro`, !/frmCheckerProcessoPro|getCheckerProcessoPro/.test(texto));
  }
  const legados = ["sei-pro.js", "sei-functions-pro.js", "sei-pro-arvore.js", "init.js", "init_all.js", "init_arvore.js"].map(dist);
  for (const n of APAGADAS_PLANO_9) {
    checar(`${n} nao esta declarada no legado`, !legados.some((t) => declara(t, n)));
    checar(`ninguem cita ${n} no legado`, !legados.some((t) => cita(t, n)));
  }
  checar("a ponte da arvore dispara o evento das Acoes em lote direto", /spro-acoes-lote-abrir/.test(dist("sei-pro-arvore.js")));

  secao("plano 9: manifest sem arquivo inexistente nem biblioteca apagada");
  const manifesto = JSON.parse(readFileSync(join(DIST, "manifest.json"), "utf8")) as {
    content_scripts: { js?: string[]; css?: string[] }[];
    web_accessible_resources: { resources: string[] }[];
  };
  const listados = new Set<string>();
  for (const c of manifesto.content_scripts) for (const a of [...(c.js ?? []), ...(c.css ?? [])]) listados.add(a);
  for (const r of manifesto.web_accessible_resources) for (const a of r.resources) if (!a.includes("*")) listados.add(a);
  const faltam = [...listados].filter((a) => !existsSync(join(DIST, a)));
  checar(`todo arquivo do manifest existe${faltam.length ? ` (faltam: ${faltam.join(", ")})` : ""}`, faltam.length === 0);
  for (const b of BIBLIOTECAS_APAGADAS) {
    checar(`${b} nao existe nem consta do manifest`, !existsSync(join(DIST, b)) && !listados.has(b));
  }
}
