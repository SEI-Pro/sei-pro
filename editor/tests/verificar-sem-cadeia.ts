/**
 * Plano 4 (H1): a cadeia automatica do iframe oculto `#frmCheckerProcessoPro` saiu do legado. Confere, no texto de
 * `dist/js`, que as funcoes da cadeia nao estao mais declaradas, que ninguem as chama, que o calco do editor continua e
 * que os consumidores que sobraram degradam em vez de quebrar.
 */
import { readFileSync } from "node:fs";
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
    "sei-pro-all.js",
    "sei-pro-visualizacao.js",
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
  checar("getCheckerProcessoPro fica (sai no plano 9)", declara(sfp, "getCheckerProcessoPro"));
  checar("getLinksArvore nao le dadosProcessoPro.listLinks", !/dadosProcessoPro\.listLinks/.test(arv));
  const vis = dist("sei-pro-visualizacao.js");
  for (const n of ["insertIconDynamicField", "appendIconDynamicField", "openCamposDinamicosForm", "updateDadosProcesso"]) {
    checar(`sei-functions-pro.js nao declara ${n} (campos dinamicos de formulario, 9.6)`, !declara(sfp, n));
    checar(`ninguem cita ${n}`, !todos.some((t) => cita(t, n)));
  }
  checar("a barra da visualizacao nao chama mais insertIconDynamicField", !/insertIconDynamicField/.test(vis));
  checar("nenhum icone #iconDynamicField desenhado", !todos.some((t) => /iconDynamicField/.test(t)));
  checar("checkProcessoSigilosoId nao le processosSigilososPro (sem escritor)", !todos.some((t) => /processosSigilososPro/.test(t)));
}
