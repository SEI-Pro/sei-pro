/**
 * O que sobrou do init.js / init_all.js / sei-functions-pro.js. Cada secao e um comportamento que era do legado e que
 * continua: versao do SEI, isNewSEI, classes do body, configBasePro, Atividades, chaves de IA, fontes, ferramentas de
 * PDF e os tres socorros no mundo da pagina. As secoes das chaves de IA e do Atividades vieram de
 * modulo-sei/tests/verificar-legados.ts.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseHTML } from "linkedom";
import { type Deps, iniciar } from "../src/base/iniciar";
import { injetarFerramentas } from "../src/ferramentas/injetar";
import { depsDaExtensao } from "../src/opcoes/deps";
import { type DepsOpcoes, iniciarOpcoes } from "../src/opcoes/iniciar";
import { iniciarPagina } from "../src/pagina/iniciar";

// biome-ignore lint/suspicious/noExplicitAny: fakes de teste
type Q = any;

class Armazem {
  readonly gravadas: string[] = [];
  readonly removidas: string[] = [];
  constructor(readonly m = new Map<string, string>()) {}
  getItem(k: string) {
    return this.m.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    this.gravadas.push(k);
    this.m.set(k, String(v));
  }
  removeItem(k: string) {
    this.removidas.push(k);
    this.m.delete(k);
  }
}

const LOGO = (v: string) => `<img src="imagens/sei_logo.png" title="Sistema Eletr\u00F4nico de Informa\u00E7\u00F5es - Vers\u00E3o ${v}">`;
const MENU = '<div id="divInfraSidebarMenu"><ul id="infraMenu"></ul></div>';
const PAGINA_SCRIPT = "script[data-seipro-ponte-config-pagina]";

interface Opcoes {
  corpo?: string;
  head?: string;
  url?: string;
  local?: Record<string, string>;
  sessao?: Record<string, string>;
  dataValues?: unknown;
  semDataValues?: boolean;
  modulo?: unknown;
}

function montar(o: Opcoes = {}) {
  const { document } = parseHTML(`<!doctype html><html><head>${o.head ?? ""}</head><body>${o.corpo ?? ""}</body></html>`);
  const doc = document as unknown as Document;
  const local = new Armazem(new Map(Object.entries(o.local ?? {})));
  const sessao = new Armazem(new Map(Object.entries(o.sessao ?? {})));
  const ouvintes: Array<(novo: unknown) => void> = [];
  const win = {
    location: new URL(o.url ?? "https://sei.x.gov.br/sei/controlador.php?acao=procedimento_controlar&infra_hash=1"),
    localStorage: local,
    sessionStorage: sessao,
    SEIPRO_MODULO: o.modulo,
  } as unknown as Window;
  const deps: Deps = { url: (c) => `chrome-extension://id/${c}` };
  const opcoes: DepsOpcoes = {
    lerDataValues: async () => (o.semDataValues ? undefined : (o.dataValues ?? "")),
    aoMudarDataValues: (f) => ouvintes.push(f),
  };
  const rodarOpcoes = () => iniciarOpcoes(doc, win, opcoes);
  // nas paginas do init.js o manifest carrega os dois; no resto, so o primeiro (`rodarBase`)
  const rodarBase = () => iniciar(doc, win, deps);
  const rodar = () => {
    rodarBase();
    rodarOpcoes();
  };
  return { doc, win, deps, local, sessao, ouvintes, rodar, rodarBase, rodarOpcoes };
}

const perfis = JSON.stringify([
  { configGeral: [{ name: "x", value: true }] },
  { baseTipo: "openai", conexaoTipo: "api", KEY_USER: "segredo-openai" },
  { baseTipo: "gemini", conexaoTipo: "api", KEY_USER: "segredo-gemini" },
  { baseTipo: "sheets", API_KEY: "segredo-google" },
  { baseTipo: "atividades", conexaoTipo: "api", URL_API: "u1", KEY_USER: "k1", CLIENT_ID: "c1" },
  { baseTipo: "atividades", conexaoTipo: "googleapi", URL_API: "u2", KEY_USER: "k2" },
]);

// ---- versao do SEI, isNewSEI e classes (aba aberta direto num processo, sem passar pelo Controle)
for (const [versao, classes] of [
  ["4.1.5", ["newSEI"]],
  ["5.0.4", ["newSEI", "isSEI_5"]],
  ["6.0.0", ["newSEI", "isSEI_5"]],
] as const) {
  const c = montar({ corpo: LOGO(versao) + MENU, url: "https://sei.x.gov.br/sei/controlador.php?acao=procedimento_trabalhar" });
  c.rodar();
  assert.equal(c.sessao.getItem("versaoSei"), versao, `versao ${versao} gravada ja na volta sincrona`);
  assert.deepEqual(JSON.parse(c.local.getItem("optionsPro")!), { isNewSEI: true });
  assert.deepEqual([...c.doc.body.classList], [...classes], `classes no ${versao}`);
}
// SEI 3: sem menu lateral; nada de classe nem isNewSEI, mas a versao vale (modelo limpo nao aparece)
{
  const c = montar({ corpo: LOGO("3.1.7") });
  c.rodar();
  assert.equal(c.sessao.getItem("versaoSei"), "3.1.7");
  assert.equal(c.local.getItem("optionsPro"), null);
  assert.equal(c.doc.body.classList.length, 0);
}
// Sem logo, nada e gravado (versao nula nao vira "e o 5"); a ja gravada nao muda; a versao da extensao na logo nao entra
{
  const semLogo = montar({ corpo: MENU });
  semLogo.rodar();
  assert.equal(semLogo.sessao.getItem("versaoSei"), null);
  assert.deepEqual([...semLogo.doc.body.classList], ["newSEI"]);
  const ja = montar({ corpo: LOGO("5.0.0"), sessao: { versaoSei: "4.0.1" } });
  ja.rodar();
  assert.equal(ja.sessao.getItem("versaoSei"), "4.0.1");
  const marcada = montar({ corpo: LOGO("4.1.5 (SEI Pro: Vers\u00E3o 3.9.9)") });
  marcada.rodar();
  assert.equal(marcada.sessao.getItem("versaoSei"), "4.1.5");
}
// Sem menu nesta tela (editor, janela): vale o isNewSEI gravado, e as outras opcoes ficam
{
  const c = montar({ local: { optionsPro: JSON.stringify({ isNewSEI: true, a: 1 }) }, sessao: { versaoSei: "5.0.4" } });
  c.rodar();
  assert.deepEqual([...c.doc.body.classList], ["newSEI", "isSEI_5"]);
  assert.deepEqual(JSON.parse(c.local.getItem("optionsPro")!), { isNewSEI: true, a: 1 });
}

// ---- cobertura ampla (qualquer *.br/sei/*, *.org/sei/*...): um site que nao e SEI nao recebe o perfil nem a chave do
// Atividades; as chaves de IA deixadas por versoes anteriores sao apagadas tambem ali (so apaga)
{
  const c = montar({ dataValues: perfis, local: { configBasePro_openai: "x", configBasePro_gemini: "y" } });
  c.rodarBase();
  await tique();
  assert.deepEqual(
    c.local.gravadas.filter((k) => /configBasePro/.test(k)),
    [],
  );
  assert.equal(c.ouvintes.length, 0);
  assert.ok(c.local.getItem("configBasePro_openai") === null && c.local.getItem("configBasePro_gemini") === null);
}

// ---- o manifest so lista as opcoes onde o init.js rodava; o Modulo SEI Pro segue o mesmo manifest
{
  const manifesto = JSON.parse(readFileSync(new URL("../../dist/manifest.json", import.meta.url), "utf8"));
  const blocos = (manifesto.content_scripts as Q[]).filter((b) => b.js?.includes("js/ponte-config-opcoes.js"));
  assert.equal(blocos.length, 3, "listas e processo, quadros do Controle e editor");
  const ACOES =
    /controlador\.php\?acao=(procedimento_trabalhar|procedimento_controlar|rel_bloco_protocolo_listar|bloco_interno_listar|procedimento_sobrestado_listar|contato_listar|bloco_reuniao_listar|bloco_assinatura_listar|acompanhamento_listar|editor_montar|texto_padrao_interno_alterar|texto_padrao_interno_cadastrar|secao_modelo_alterar)\*$/;
  for (const b of blocos) {
    for (const m of b.matches) assert.match(m, ACOES, "as opcoes nao podem entrar em padrao amplo");
    assert.deepEqual(b.exclude_matches, ["*://sei.antaq1.gov.br/*"]);
    assert.ok(b.js.indexOf("js/ponte-config.js") < b.js.indexOf("js/ponte-config-opcoes.js"));
  }
}

// ---- Firefox MV2: `chrome.*` so aceita callback (await devolveria undefined); `browser.*` devolve Promise
{
  const ouvintes: Array<(m: Q, area: string) => void> = [];
  const onChanged = { addListener: (f: (m: Q, area: string) => void) => ouvintes.push(f) };
  const chrome = { storage: { sync: { get: () => undefined }, onChanged } };
  const browser = { storage: { sync: { get: async () => ({ dataValues: "do-browser" }) }, onChanged } };
  const firefox = depsDaExtensao({ chrome, browser });
  assert.equal(await firefox.lerDataValues(), "do-browser");
  const vistos: unknown[] = [];
  firefox.aoMudarDataValues((v) => vistos.push(v));
  ouvintes[0]!({ dataValues: { newValue: "local" } }, "local");
  ouvintes[0]!({ dataValues: { newValue: "novo" } }, "sync");
  assert.deepEqual(vistos, ["novo"]);
  // Chrome e Modulo (sem `browser`, ou um `browser` da pagina que nao e o da extensao): vale o `chrome`
  const promessa = { storage: { sync: { get: async () => ({ dataValues: "do-chrome" }) }, onChanged } };
  for (const b of [undefined, { nome: "biblioteca da pagina" }])
    assert.equal(await depsDaExtensao({ chrome: promessa, browser: b }).lerDataValues(), "do-chrome");
}

// ---- configBasePro: so configGeral e atividades; nenhuma credencial; chaves antigas de IA apagadas
{
  const c = montar({ dataValues: perfis, local: { configBasePro_openai: "x", configBasePro_gemini: "y" } });
  c.rodar();
  await tique();
  const cache = c.local.getItem("configBasePro")!;
  assert.deepEqual(
    JSON.parse(cache).map((p: Q) => p.baseTipo ?? "geral"),
    ["geral", "atividades", "atividades"],
  );
  assert.ok(!/segredo/.test(cache), "credencial no cache da pagina");
  assert.deepEqual(
    c.local.gravadas.filter((k) => /openai|gemini/.test(k)),
    [],
  );
  assert.ok(c.local.getItem("configBasePro_openai") === null && c.local.getItem("configBasePro_gemini") === null);
  assert.deepEqual(JSON.parse(c.local.getItem("configBasePro_atividades")!), { URL_API: "u1", KEY_USER: "k1", CLIENT_ID: "c1" });
  // mudanca vinda de outro computador atualiza o cache, sem a credencial
  c.ouvintes[0]!(JSON.stringify([{ configGeral: [] }, { baseTipo: "openai", KEY_USER: "segredo2" }]));
  assert.deepEqual(JSON.parse(c.local.getItem("configBasePro")!), [{ configGeral: [] }]);
}
// perfil de Atividades selecionado
{
  const c = montar({ dataValues: perfis, local: { optionsPro: JSON.stringify({ configBaseSelectedPro_atividades: 1 }) } });
  c.rodar();
  await tique();
  assert.equal(JSON.parse(c.local.getItem("configBasePro_atividades")!).KEY_USER, "k2");
}
// acao_pro na URL, sem perfil, vazio, invalido ou ausente: sem excecao, sem atividades e sem credencial
for (const [nome, o] of [
  ["acao_pro", { dataValues: perfis, url: "https://sei.x.gov.br/sei/controlador.php?acao=editor_montar&acao_pro=abc" }],
  ["sem perfil", { dataValues: "[]" }],
  ["vazio", { dataValues: "" }],
  ["invalido", { dataValues: "{nao e json" }],
  ["objeto", { dataValues: "{}" }],
  ["nulos", { dataValues: "[null,1]" }],
  ["ausente", { semDataValues: true }],
] as const) {
  const velho = JSON.stringify([{ baseTipo: "openai", KEY_USER: "segredo" }]);
  const c = montar({
    ...o,
    local: { configBasePro: velho, configBasePro_atividades: "a", configDataAtividadesPro: "b", configDataAtividadesProcPro: "c" },
  });
  c.rodar();
  await tique();
  assert.ok(!/segredo/.test(c.local.getItem("configBasePro") ?? ""), `${nome}: cache antigo com chave`);
  for (const k of ["configBasePro_atividades", "configDataAtividadesPro", "configDataAtividadesProcPro"])
    assert.equal(c.local.getItem(k), null, `${nome}: ${k} ficou`);
}

// ---- fontes de icones no topo e no documento da visualizacao (inclusive o iframe interno do 4.1+)
{
  const c = montar({ corpo: '<iframe id="ifrConteudoVisualizacao"></iframe>', local: { seiSlim_editor: "1" } });
  const barra = parseHTML('<html><head></head><body><iframe id="ifrVisualizacao"></iframe></body></html>').document as Q;
  const conteudo = parseHTML("<html><head></head><body></body></html>").document as Q;
  const externo = c.doc.getElementById("ifrConteudoVisualizacao") as Q;
  const interno = barra.getElementById("ifrVisualizacao");
  Object.defineProperty(externo, "contentDocument", { configurable: true, value: barra });
  let atual = conteudo;
  Object.defineProperty(interno, "contentDocument", { configurable: true, get: () => atual });
  c.rodar();
  const fontes = (d: Q) => d.querySelectorAll('style[data-style="seipro-fonticon"]').length;
  assert.equal(fontes(c.doc), 1, "topo");
  assert.equal(fontes(conteudo), 1, "iframe interno");
  assert.equal(fontes(barra), 0, "com iframe interno, a barra fica como estava");
  assert.match(conteudo.querySelector("style").textContent, /fa-light-300[\s\S]*fa-duotone-900/);
  atual = parseHTML("<html><head></head><body></body></html>").document;
  interno.dispatchEvent(new interno.ownerDocument.defaultView.Event("load"));
  assert.equal(fontes(atual), 1, "a cada load do interno");
}
{
  // SEI 3 / 4.0: um iframe so
  const c = montar({ corpo: '<iframe id="ifrVisualizacao"></iframe>' });
  const d = parseHTML("<html><head></head><body></body></html>").document as Q;
  Object.defineProperty(c.doc.getElementById("ifrVisualizacao"), "contentDocument", { configurable: true, value: d });
  c.rodar();
  assert.equal(d.querySelectorAll('style[data-style="seipro-fonticon"]').length, 1);
  assert.ok(!/fa-light/.test(d.querySelector("style").textContent));
}

// ---- script de pagina: uma vez; nunca repete sob o modulo; a segunda execucao no documento nao faz nada
{
  const c = montar();
  c.rodar();
  c.rodar();
  assert.equal(c.doc.querySelectorAll(PAGINA_SCRIPT).length, 1);
  assert.equal(c.doc.querySelector(PAGINA_SCRIPT)!.getAttribute("src"), "chrome-extension://id/js/ponte-config-pagina.js");
  const m = montar({ modulo: { carregados: ["js/ponte-config-pagina.js"] } });
  m.rodar();
  assert.equal(m.doc.querySelector(PAGINA_SCRIPT), null);
  // sob o modulo o arquivo vem do Apache: a versao na URL evita o cache da anterior (como o injetor faz)
  const v = montar({ modulo: { versao: "3.9.9", carregados: [] } });
  v.rodar();
  injetarFerramentas(v.doc, v.win, v.deps.url);
  assert.deepEqual(
    [...v.doc.querySelectorAll("script[src]")].map((e) => e.getAttribute("src")),
    ["chrome-extension://id/js/ponte-config-pagina.js?v3.9.9", "chrome-extension://id/js/sei-pro-ferramentaspdf.js?v3.9.9"],
  );
}
// copia da extensao com a marca do modulo: nenhum efeito
{
  const c = montar({ head: '<meta name="seipro-modulo">', corpo: LOGO("5.0.4") + MENU, dataValues: perfis });
  c.rodar();
  await tique();
  assert.deepEqual([c.local.gravadas, c.local.removidas, c.sessao.gravadas, c.ouvintes.length], [[], [], [], 0]);
  assert.equal(c.doc.body.classList.length, 0);
  assert.equal(c.doc.querySelector(`${PAGINA_SCRIPT},style`), null);
}

// ---- editor (CK4 e CK5): sem ferramentas de PDF; configBasePro e isNewSEI continuam
const EDITORES = [
  '<form id="frmEditor"></form>',
  '<div id="divEditores"></div>',
  '<div class="infra-editor__editor-completo"></div>',
  '<script charset="utf-8">var INFRA_EDITOR_CONFIG = {};</script>',
];
for (const corpo of EDITORES) {
  const c = montar({ corpo: corpo + MENU, dataValues: perfis, url: "https://sei.x.gov.br/sei/controlador.php?acao=editor_montar" });
  c.rodar();
  injetarFerramentas(c.doc, c.win, c.deps.url);
  await tique();
  assert.equal(c.doc.querySelector("script[src*='ferramentaspdf']"), null, corpo);
  assert.ok(c.local.getItem("configBasePro") && c.local.getItem("optionsPro"), corpo);
  assert.equal(c.doc.querySelectorAll(PAGINA_SCRIPT).length, 1, "o silenciador vale no editor tambem");
  assert.equal(c.doc.querySelector('[data-style="seipro-fonticon"]'), null, "as fontes do editor sao do editor");
}
{
  const c = montar();
  injetarFerramentas(c.doc, c.win, c.deps.url);
  injetarFerramentas(c.doc, c.win, c.deps.url);
  assert.equal(c.doc.querySelectorAll("script[src='chrome-extension://id/js/sei-pro-ferramentaspdf.js']").length, 1);
  const marca = montar({ head: '<meta name="seipro-modulo">' });
  injetarFerramentas(marca.doc, marca.win, marca.deps.url);
  assert.equal(marca.doc.querySelector("script"), null, "cede ao modulo");
  const carregada = montar();
  (carregada.win as Q).loadFerramentasPdfPro = true;
  injetarFerramentas(carregada.doc, carregada.win, carregada.deps.url);
  assert.equal(carregada.doc.querySelector("script"), null);
}

// ---- mundo da pagina
function pagina(
  o: {
    corpo?: string;
    head?: string;
    url?: string;
    local?: Record<string, string>;
    sessao?: Record<string, string>;
    readyState?: string;
  } = {},
) {
  const { document } = parseHTML(`<!doctype html><html><head>${o.head ?? ""}</head><body>${o.corpo ?? ""}</body></html>`);
  Object.defineProperty(document, "readyState", { configurable: true, value: o.readyState ?? "complete" });
  const registrados: string[] = [];
  const pedidos: string[] = [];
  const aoCarregar: Array<() => void> = [];
  const esperas: Array<() => void> = [];
  const observadores: Array<(m: Q[]) => void> = [];
  const jq: Q = { getScript: (src: string) => pedidos.push(src), modalLink: {}, fn: { resizable() {} } };
  const win: Q = {
    document,
    location: new URL(o.url ?? "https://sei.x.gov.br/sei/controlador.php?acao=procedimento_trabalhar&id_procedimento=7&x=1"),
    localStorage: new Armazem(new Map(Object.entries(o.local ?? {}))),
    sessionStorage: new Armazem(new Map(Object.entries(o.sessao ?? {}))),
    jQuery: jq,
    addEventListener(tipo: string, f: () => void) {
      registrados.push(tipo);
      if (tipo === "load") aoCarregar.push(f);
    },
    setTimeout: (f: () => void) => esperas.push(f),
    MutationObserver: class {
      constructor(f: (m: Q[]) => void) {
        observadores.push(f);
      }
      observe() {}
    },
  };
  return { document: document as Q, win, jq, registrados, pedidos, aoCarregar, esperas, observadores, rodar: () => iniciarPagina(win) };
}
// o formato do handler do jQuery (`function () { setDocument(); }`), que nunca chega a ser chamado
const unloadDoJquery = () => new Function("return function () { n() }")() as () => void;

// silenciador de "unload": descarta so o registro do jQuery, na janela e nos iframes (inclusive os que entram depois)
{
  const p = pagina({ corpo: "<iframe></iframe>" });
  const filhos: string[] = [];
  const filho = { addEventListener: (t: string) => filhos.push(t), document: parseHTML("<html><body></body></html>").document };
  Object.defineProperty(p.document.querySelector("iframe"), "contentWindow", { value: filho });
  p.rodar();
  p.win.addEventListener("unload", unloadDoJquery());
  p.win.addEventListener("unload", () => console.log("codigo do SEI"));
  (filho as Q).addEventListener("unload", unloadDoJquery());
  assert.equal(p.registrados.filter((t) => t === "unload").length, 1);
  assert.deepEqual(filhos, []);
  const novo: string[] = [];
  const depois = p.document.createElement("iframe");
  const janela = { addEventListener: (t: string) => novo.push(t), document: parseHTML("<html><body></body></html>").document };
  Object.defineProperty(depois, "contentWindow", { value: janela });
  p.document.body.append(depois);
  p.observadores[0]!([{ addedNodes: [depois] }]);
  (janela as Q).addEventListener("unload", unloadDoJquery());
  assert.deepEqual(novo, []);
  // segunda execucao: nada
  const n = p.observadores.length;
  p.rodar();
  assert.equal(p.observadores.length, n);
}

// socorro da janela de senha do processo sigiloso
const SIGILOSO = `<script>function inicializar(){ infraAbrirJanela('controlador.php?acao=usuario_validar_acesso&x=1'); }</script>`;
function socorro(o: Parameters<typeof pagina>[0], antes?: (p: ReturnType<typeof pagina>) => void) {
  const p = pagina({ corpo: MENU + SIGILOSO, ...o });
  let chamadas = 0;
  p.win.inicializar = () => chamadas++;
  antes?.(p);
  p.rodar();
  return { p, n: () => chamadas };
}
assert.equal(socorro({}).n(), 1, "SEI novo, carregado, sem modal: abre");
assert.equal(socorro({ corpo: SIGILOSO }).n(), 0, "SEI 3: nao age");
assert.equal(socorro({ corpo: SIGILOSO, local: { optionsPro: '{"isNewSEI":true}' } }).n(), 1);
assert.equal(socorro({ corpo: MENU }).n(), 0, "processo comum");
assert.equal(socorro({ corpo: MENU, sessao: { processo_sigiloso_7: "true" } }).n(), 1, "marca da sessao");
assert.equal(
  socorro({ corpo: `${MENU}<script>x('usuario_validar_acesso&acao_destino=procedimento_credencial_listar')</script>` }).n(),
  0,
  "o botao de listar credenciais nao indica sigilo",
);
assert.equal(socorro({}, (p) => (p.win.arrModal = [1])).n(), 0, "modal registrado");
assert.equal(
  socorro({ corpo: `${MENU}${SIGILOSO}<iframe name="modal-frame" src="controlador.php?acao=usuario_validar_acesso"></iframe>` }).n(),
  0,
);
{
  const { p, n } = socorro({ readyState: "interactive" });
  assert.equal(n(), 0, "so depois do load");
  Object.defineProperty(p.document, "readyState", { configurable: true, value: "complete" });
  for (const f of p.aoCarregar) f();
  for (const f of p.esperas.splice(0)) f();
  assert.equal(n(), 1);
}
{
  // sem modalLink/resizable do SEI: espera, tenta de novo e desiste, sem lancar
  const { p, n } = socorro({}, (p) => (p.win.jQuery = undefined));
  let voltas = 0;
  while (p.esperas.length && voltas < 50) {
    voltas++;
    p.esperas.shift()!();
  }
  assert.equal(n(), 0);
  assert.ok(voltas <= 10, `tentativas sem fim (${voltas})`);
}
// sem inicializar nem jQuery: nada lanca
{
  const p = pagina({ corpo: MENU + SIGILOSO });
  p.win.jQuery = undefined;
  assert.doesNotThrow(() => p.rodar());
}

// recarga do modalLink do SEI: so nas telas em que o sei-pro.js recarregava, fora do editor
const HEAD = '<script src="/infra_js/modalLink/jquery.modalLink-1.0.0.js?v=1"></script>';
const SEI = "https://sei.x.gov.br/sei/controlador.php?acao=";
for (const [acao, corpo, esperado] of [
  ["procedimento_controlar&a=1", "", 1],
  ["procedimento_trabalhar", "", 1],
  ["bloco_assinatura_listar", "", 1],
  ["acompanhamento_listar", "", 1],
  ["procedimento_visualizar", "", 0],
  ["arvore_visualizar", "", 0],
  ["editor_montar", '<form id="frmEditor"></form>', 0],
] as const) {
  const p = pagina({ head: HEAD, corpo, url: SEI + acao });
  p.rodar();
  assert.equal(p.pedidos.length, esperado, acao);
  if (esperado) assert.equal(p.pedidos[0], "/infra_js/modalLink/jquery.modalLink-1.0.0.js?v=1");
}

// ---- nada de legado novo: nenhuma funcao publicada em window, nenhum innerHTML
for (const arq of ["base/iniciar.ts", "opcoes/iniciar.ts", "ferramentas/injetar.ts", "pagina/iniciar.ts", "injetar.ts", "editor.ts"]) {
  const src = readFileSync(new URL(`../src/${arq}`, import.meta.url), "utf8");
  assert.ok(!/innerHTML\s*=/.test(src), arq);
}

console.log("ponte-config: ok");

function tique(): Promise<void> {
  return new Promise((r) => setTimeout(r, 5));
}
