import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as acorn from "acorn";
import { parseHTML } from "linkedom";
import { ATRIBUTO_CEDENCIA } from "../src/contrato";
import { ID_NUCLEO } from "../src/nucleo/interruptor";
import { executarInit } from "../src/ponte/executar";
import { IDS_RECURSOS } from "../src/recursos/ids";
import { checar, igual, secao } from "./util";

const INIT = new URL("../../dist/js/init.js", import.meta.url);
const ADAPTER = new URL("../../dist/js/sei-pro-editor-adapter.js", import.meta.url);
const INIT_EDITOR = new URL("../../dist/js/init_editor.js", import.meta.url);
const BUILD = new URL("../build.mjs", import.meta.url);

interface No {
  type: string;
  start: number;
  end: number;
  id?: { name: string };
  declarations?: Array<{ id: { name: string }; init: No }>;
  [k: string]: unknown;
}

/** Acha, no codigo do adapter legado, a funcao `loadModules` e a lista `MODULES` (sem executar o adapter). */
function extrairDoAdapter(): { fonteLoad: string; modulos: string[] } {
  const fonte = readFileSync(ADAPTER, "utf8");
  const ast = acorn.parse(fonte, { ecmaVersion: "latest" }) as unknown as No;
  let fonteLoad = "";
  let fonteModulos = "";
  const visita = (n: unknown): void => {
    if (!n || typeof n !== "object") return;
    if (Array.isArray(n)) {
      n.forEach(visita);
      return;
    }
    const no = n as No;
    if (no.type === "FunctionDeclaration" && no.id?.name === "loadModules") fonteLoad = fonte.slice(no.start, no.end);
    if (no.type === "VariableDeclaration") {
      for (const d of no.declarations ?? []) if (d.id.name === "MODULES") fonteModulos = fonte.slice(d.init.start, d.init.end);
    }
    for (const k of Object.keys(no)) if (k !== "type") visita(no[k]);
  };
  visita(ast);
  return { fonteLoad, modulos: new Function(`return ${fonteModulos}`)() as string[] };
}

/** Executa o `loadModules` do legado com o `<html>` marcado como `atributo` (null = sem atributo); devolve o que ele pediu. */
function rodar(fonteLoad: string, modulos: string[], atributo: string | null): string[] {
  const { document } = parseHTML("<html><body></body></html>");
  if (atributo !== null) document.documentElement.setAttribute(ATRIBUTO_CEDENCIA, atributo);
  const pedidos: string[] = [];
  const jq = { getScript: (url: string) => pedidos.push(url.replace("BASE/js/modules/editor/", "")) };
  const janela = { jQuery: jq };
  const fn = new Function("MODULES", "resolveExtBase", "window", "document", `${fonteLoad}; return loadModules;`);
  fn(modulos, () => "BASE/", janela, document)();
  return pedidos;
}

export function verificarCedencia(): void {
  secao("cedencia: loadModules do adapter legado");
  const { fonteLoad, modulos } = extrairDoAdapter();
  checar("achou loadModules e MODULES no adapter legado", fonteLoad.length > 0 && modulos.length > 0);

  igual("sem atributo: pede todos os modulos", rodar(fonteLoad, modulos, null), modulos);
  const sem = rodar(fonteLoad, modulos, "tabela-colunas");
  checar("com 'tabela-colunas': nao pede esses dois", !sem.includes("tabela-colunas.js") && !sem.includes("tabela-colunas.js"));
  igual("com 'tabela-colunas': pede os demais", sem.length, modulos.length - 1);
  igual("atributo vazio: pede todos", rodar(fonteLoad, modulos, ""), modulos);
  igual("id desconhecido: pede todos", rodar(fonteLoad, modulos, "inexistente"), modulos);
  // Um recurso portado cujo modulo legado AINDA existe fica em MODULES (cedido pelo atributo); so sai de MODULES, junto com o
  // arquivo, na tarefa de limpeza. Os dois estados precisam andar juntos: nunca em MODULES sem arquivo, nunca arquivo orfao.
  const raiz = fileURLToPath(new URL("../../dist/js/modules/editor/", import.meta.url));
  checar(
    "para cada id de IDS_RECURSOS: esta em MODULES se e somente se o arquivo legado ainda existe",
    IDS_RECURSOS.filter((id) => id !== ID_NUCLEO).every((id) => modulos.includes(`${id}.js`) === existsSync(`${raiz}${id}.js`)),
  );

  // init.js (isolado) so carrega adapter e monolito quando o id do nucleo NAO esta no <html>.
  secao("cedencia: loadScriptPro do init.js");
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
  const leitura = loadScript.indexOf("data-seipro-editor-ts");
  const literal = loadScript.indexOf("'nucleo'");
  const cargaAdapter = loadScript.indexOf('sproGetScript("js/sei-pro-editor-adapter.js"');
  const cargaMonolito = loadScript.indexOf('sproGetScript("js/sei-pro-editor.js"');
  checar("achou loadScriptPro e as duas cargas", loadScript.length > 0 && cargaAdapter > 0 && cargaMonolito > 0);
  checar(
    "le data-seipro-editor-ts e o literal 'nucleo' antes das duas cargas",
    leitura > 0 && literal > leitura && literal < cargaAdapter && literal < cargaMonolito,
  );
  checar(
    "moment, qrcode, sei-legis e loadFilesUI continuam incondicionais",
    ["moment.min.js", "jquery-qrcode", "sei-legis.js", "loadFilesUI()"].every(
      (t) => loadScript.indexOf(t) > 0 && (loadScript.indexOf(t) < leitura || loadScript.indexOf(t) > cargaMonolito),
    ),
  );

  // A virada: o build padrao grava `nucleo` no atributo (o init.js deixa de carregar o monolito e o adapter legado).
  secao("cedencia: nucleo no build padrao");
  checar("IDS_RECURSOS contem 'nucleo'", IDS_RECURSOS.includes(ID_NUCLEO));
  igual(
    "'nucleo' aparece uma vez, no fim",
    [IDS_RECURSOS.indexOf(ID_NUCLEO), IDS_RECURSOS.lastIndexOf(ID_NUCLEO)],
    [IDS_RECURSOS.length - 1, IDS_RECURSOS.length - 1],
  );
  const initEditor = readFileSync(INIT_EDITOR, "utf8");
  checar('o init_editor.js versionado (build padrao) leva o literal "nucleo"', /["']nucleo["']/.test(initEditor));
  checar("o build.mjs fixa __SPRO_NUCLEO__ em true", /__SPRO_NUCLEO__:\s*"true"/.test(readFileSync(BUILD, "utf8")));

  secao("cedencia: init_editor.js");
  const novo = () => parseHTML("<!doctype html><html><head></head><body></body></html>").document as unknown as Document;
  const runtime = { getURL: (c: string) => `chrome-extension://abc/${c}` };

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
  const bloco = (js: string) => m.content_scripts.find((c) => c.js.includes(js));
  const editor = bloco("js/init_editor.js");
  const legado = m.content_scripts.find((c) => c.js.includes("js/init.js") && c.matches.some((x) => /acao=editor_montar/.test(x)));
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
}
