import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as acorn from "acorn";
import { parseHTML } from "linkedom";
import { ATRIBUTO_CEDENCIA, ID_NUCLEO } from "../src/contrato";
import { executarInit } from "../src/ponte/executar";
import { IDS_PORTADOS, IDS_RECURSOS } from "../src/recursos/ids";
import { checar, igual, secao } from "./util";

const INIT = new URL("../../dist/js/init.js", import.meta.url);
const INIT_EDITOR = new URL("../../dist/js/init_editor.js", import.meta.url);
const BUILD = new URL("../build.mjs", import.meta.url);
const SONDA_NUCLEO = new URL("../vivo/sondas/nucleo.cjs", import.meta.url);

interface No {
  type: string;
  start: number;
  end: number;
  id?: { name: string };
  [k: string]: unknown;
}

export function verificarCedencia(): void {
  // O monolito e o adapter legado foram apagados (Task 11), e o sei-legis.js tambem (legistica em TS, 07/12/2026): o
  // init.js so carrega as bibliotecas no editor; a barra e o resto vem do bundle TS que o init_editor.js injeta.
  secao("cedencia: loadScriptPro do init.js sem o legado do editor");
  const fonteInit = readFileSync(INIT, "utf8");
  const astInit = acorn.parse(fonteInit, { ecmaVersion: "latest" }) as unknown as No;
  let loadScript = "";
  const procura = (n: unknown): void => {
    if (!n || typeof n !== "object") return;
    if (Array.isArray(n)) {
      n.forEach(procura);
      return;
    }
    const no = n as No;
    if (no.type === "FunctionDeclaration" && no.id?.name === "loadScriptPro") loadScript = fonteInit.slice(no.start, no.end);
    for (const k of Object.keys(no)) if (k !== "type") procura(no[k]);
  };
  procura(astInit);
  checar("achou loadScriptPro", loadScript.length > 0);
  checar(
    "nao carrega mais o adapter legado nem o monolito",
    !loadScript.includes("sei-pro-editor-adapter.js") && !loadScript.includes("sei-pro-editor.js"),
  );
  checar("nao depende mais do atributo do bundle", !loadScript.includes(ATRIBUTO_CEDENCIA));
  checar(
    "moment, qrcode e loadFilesUI continuam no ramo do editor, e o sei-legis.js nao",
    ["moment.min.js", "jquery-qrcode", "loadFilesUI()"].every((t) => loadScript.includes(t)) && !loadScript.includes("sei-legis.js"),
  );
  checar(
    "os dois arquivos sairam do dist/js",
    ["sei-pro-editor.js", "sei-pro-editor-adapter.js"].every((f) => !existsSync(fileURLToPath(new URL(`../../dist/js/${f}`, INIT)))),
  );
  const raiz = fileURLToPath(new URL("../../dist/js/modules/editor/", import.meta.url));
  igual(
    "nenhum recurso portado tem modulo legado em dist/js/modules/editor",
    IDS_PORTADOS.filter((id) => existsSync(`${raiz}${id}.js`)),
    [],
  );

  secao("cedencia: nucleo sempre no atributo");
  igual("IDS_RECURSOS = recursos portados + nucleo, no fim", [...IDS_RECURSOS], [...IDS_PORTADOS, ID_NUCLEO]);
  igual("o id do nucleo e 'nucleo'", ID_NUCLEO, "nucleo");
  checar("'nucleo' aparece uma vez", IDS_RECURSOS.indexOf(ID_NUCLEO) === IDS_RECURSOS.lastIndexOf(ID_NUCLEO));
  const initEditor = readFileSync(INIT_EDITOR, "utf8");
  checar('o init_editor.js versionado leva o literal "nucleo"', /["']nucleo["']/.test(initEditor));
  checar("o build.mjs nao tem mais o interruptor (__SPRO_NUCLEO__)", !readFileSync(BUILD, "utf8").includes("__SPRO_NUCLEO__"));
  checar("a sonda do nucleo (vivo/) tambem nao o define", !readFileSync(SONDA_NUCLEO, "utf8").includes("__SPRO_NUCLEO__"));

  secao("cedencia: init_editor.js");
  const novo = () => parseHTML("<!doctype html><html><head></head><body></body></html>").document as unknown as Document;
  const runtime = {
    getURL: (c: string) => `chrome-extension://abc/${c}`,
    getManifest: () => ({ short_name: "SEI Pro Lab", homepage_url: "https://seipro.app" }),
  };

  const d1 = novo();
  const ordem: string[] = [];
  const anexar = d1.head.append.bind(d1.head);
  d1.head.append = ((...nos: Node[]) => {
    ordem.push(`anexou:${d1.documentElement.getAttribute(ATRIBUTO_CEDENCIA)}`);
    return anexar(...nos);
  }) as typeof d1.head.append;
  executarInit(d1, ["page-break", "checkbox"], runtime);
  igual("o atributo e gravado ANTES de o script ser anexado", ordem, ["anexou:page-break,checkbox"]);
  const s = d1.querySelector("script");
  igual("o script aponta para o bundle da pagina", s?.getAttribute("src"), "chrome-extension://abc/js/editor/pagina.js");
  igual("o script leva a base da extensao em data-base", s?.getAttribute("data-base"), "chrome-extension://abc/");

  igual(
    "o script leva o nome e a pagina do manifest",
    [s?.getAttribute("data-nome"), s?.getAttribute("data-paginas")],
    ["SEI Pro Lab", "https://seipro.app"],
  );

  executarInit(d1, ["page-break", "checkbox"], runtime);
  igual("segunda execucao nao injeta o script de novo", d1.querySelectorAll("script").length, 1);

  const d2 = novo();
  executarInit(d2, [], runtime);
  checar(
    "sem ids: nao grava atributo e nao injeta",
    d2.documentElement.getAttribute(ATRIBUTO_CEDENCIA) === null && !d2.querySelector("script"),
  );
}

export function verificarManifest(): void {
  secao("manifest: bloco do init_editor.js");
  const m = JSON.parse(readFileSync(fileURLToPath(new URL("../../dist/manifest.json", import.meta.url)), "utf8")) as {
    content_scripts: Array<{ matches: string[]; js: string[]; exclude_matches?: string[]; run_at?: string }>;
    web_accessible_resources: Array<{ resources: string[]; exclude_matches?: string[] }>;
  };
  const bloco = (js: string) => m.content_scripts.find((c) => c.js?.includes(js));
  const editor = bloco("js/init_editor.js");
  const legado = m.content_scripts.find((c) => c.js?.includes("js/init.js") && c.matches.some((x) => /acao=editor_montar/.test(x)));
  checar("existe o bloco do init_editor.js e o do editor legado", !!editor && !!legado);
  igual("o bloco novo tem os mesmos matches do editor legado", editor?.matches, legado?.matches);
  igual(
    "o bloco novo tem os mesmos exclude_matches do editor legado (nao carrega no host de outra variante)",
    editor?.exclude_matches,
    legado?.exclude_matches,
  );
  checar("o legado de fato exclui algum host (a comparacao acima nao e vazia)", (legado?.exclude_matches?.length ?? 0) > 0);
  checar(
    "o bundle da pagina e recurso acessivel",
    m.web_accessible_resources.some((r) => r.resources.includes("js/editor/pagina.js")),
  );
  checar(
    "o monolito e o adapter legado sairam dos recursos acessiveis",
    !m.web_accessible_resources.some((r) => r.resources.some((x) => /sei-pro-editor(-adapter)?\.js$/.test(x))),
  );
  checar(
    "dist/js/sei-legis.js nao existe e nao esta nos recursos acessiveis (legistica em TS)",
    !existsSync(fileURLToPath(new URL("../../dist/js/sei-legis.js", import.meta.url))) &&
      !m.web_accessible_resources.some((r) => r.resources.includes("js/sei-legis.js")),
  );
  checar(
    "js/modules/editor/*.js continua acessivel (o nucleo injeta o tabela-colunas.js)",
    m.web_accessible_resources.some((r) => r.resources.includes("js/modules/editor/*.js")),
  );
}
