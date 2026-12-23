/**
 * Testes dos carregadores com navegador de mentira (linkedom + objetos falsos).
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { build } from "esbuild";
import { parseHTML } from "linkedom";
import { iniciarAviso } from "../src/aviso-copias/aviso";
import { autopreencherSenha, telaDeSenha } from "../src/login/senha";
import { iniciarProtecaoSessao } from "../src/protecao-sessao/protecao";

// biome-ignore lint/suspicious/noExplicitAny: fakes de teste
type Qualquer = any;

let total = 0;
async function teste(nome: string, corpo: () => void | Promise<void>): Promise<void> {
  const log = console.log;
  console.log = () => {}; // o carregador de login escreve no console
  try {
    await corpo();
  } finally {
    console.log = log;
  }
  console.log(`OK ${++total}: ${nome}`);
}
const tique = () => new Promise<void>((r) => setTimeout(r, 0));

/** O bundle de uma entrada (o mesmo que o build.mjs gera, sem gravar). */
async function pacote(entrada: string): Promise<string> {
  const r = await build({
    entryPoints: [fileURLToPath(new URL(entrada, import.meta.url))],
    bundle: true,
    format: "iife",
    write: false,
  });
  return r.outputFiles[0].text;
}

function guarda(inicial: Record<string, string> = {}) {
  const mapa = new Map(Object.entries(inicial));
  return {
    mapa,
    getItem: (k: string) => mapa.get(k) ?? null,
    setItem: (k: string, v: string) => void mapa.set(k, String(v)),
  };
}

// ---------------------------------------------------------------- protecao de sessao

const CONFIG = (valor: unknown) => JSON.stringify([{ configGeral: [{ name: "protegersessao", value: valor }] }]);
const LIGADA = CONFIG(true);
const PROCESSO = "https://sei.exemplo.gov.br/sei/controlador.php?acao=procedimento_trabalhar&infra_hash=x";
const LOGIN_SIP = "https://sip.exemplo.gov.br/";

interface OpcoesSessao {
  url?: string;
  referrer?: string;
  config?: string;
  inicio?: number;
  abertaEm?: number;
  readyState?: string;
  head?: string;
  corpo?: string;
  opener?: object | null;
  sessao?: Record<string, string>;
}

function navegadorSessao(o: OpcoesSessao = {}) {
  const { document, Event, HTMLElement } = parseHTML(
    `<!DOCTYPE html><html><head>${o.head ?? '<meta charset="utf-8">'}</head><body>${o.corpo ?? ""}</body></html>`,
  );
  const estado = { readyState: o.readyState ?? "complete", visibilidade: "visible" };
  Object.defineProperty(document, "readyState", { configurable: true, get: () => estado.readyState });
  Object.defineProperty(document, "visibilityState", { configurable: true, get: () => estado.visibilidade });
  Object.defineProperty(document, "referrer", { configurable: true, value: o.referrer ?? "" });
  const focados: Element[] = [];
  (HTMLElement as Qualquer).prototype.focus = function (this: Element) {
    focados.push(this);
  };
  const inicial: Record<string, string> = {};
  if (o.config !== undefined) inicial.configBasePro = o.config;
  if (o.inicio !== undefined) inicial.seipro_sessaoInicio = String(o.inicio);
  const url = new URL(o.url ?? PROCESSO);
  const trocas: string[] = [];
  const ouvintes: Record<string, Array<(e: unknown) => void>> = {};
  let fechou = 0;
  const win: Qualquer = {
    location: { href: url.href, origin: url.origin, pathname: url.pathname, search: url.search, replace: (u: string) => trocas.push(u) },
    localStorage: guarda(inicial),
    sessionStorage: guarda(o.sessao),
    performance: { timeOrigin: o.abertaEm ?? 5000.7 },
    opener: o.opener ?? null,
    close: () => fechou++,
    addEventListener: (tipo: string, fn: (e: unknown) => void) => {
      ouvintes[tipo] = [...(ouvintes[tipo] ?? []), fn];
    },
  };
  win.top = win;
  const aviso = () => document.getElementById("seiproAvisoSessao");
  const clicar = (acao: string) =>
    aviso()!
      .querySelector(`button[data-acao="${acao}"]`)!
      .dispatchEvent(new Event("click", { bubbles: true }));
  const emitir = (tipo: string) => document.dispatchEvent(new Event(tipo));
  return { document, win, estado, focados, trocas, ouvintes, aviso, clicar, emitir, fechadas: () => fechou };
}

async function iniciarSessao(o: OpcoesSessao) {
  const n = navegadorSessao(o);
  iniciarProtecaoSessao(n.document as unknown as Document, n.win);
  await tique();
  return n;
}

await teste("sessao: opcao ligada e referrer do SIP gravam o inicio da sessao (hora de abertura da pagina)", async () => {
  for (const referrer of [LOGIN_SIP, "https://sei.exemplo.gov.br/sip/x.php", "https://sei.exemplo.gov.br/login.php"]) {
    const n = await iniciarSessao({ config: LIGADA, referrer });
    assert.equal(n.win.localStorage.getItem("seipro_sessaoInicio"), "5000", referrer);
    assert.equal(n.aviso(), null, "a propria pagina do login nunca e antiga");
  }
});

await teste("sessao: referrer comum nao grava o inicio", async () => {
  for (const referrer of ["", "https://sei.exemplo.gov.br/sei/controlador.php", "https://outro.gov.br/", "nao e url"]) {
    const n = await iniciarSessao({ config: LIGADA, referrer });
    assert.equal(n.win.localStorage.getItem("seipro_sessaoInicio"), null, referrer);
  }
});

await teste("sessao: opcao desligada, ausente, nao booleana ou ilegivel nao faz nada", async () => {
  for (const config of [undefined, CONFIG(false), CONFIG("true"), "{", "[]", JSON.stringify([{ configGeral: [] }])]) {
    const n = await iniciarSessao({ config, referrer: LOGIN_SIP, inicio: 9000 });
    assert.equal(n.win.localStorage.getItem("seipro_sessaoInicio"), "9000", String(config));
    assert.equal(n.aviso(), null, String(config));
  }
});

await teste("sessao: aba aberta antes do ultimo login mostra o aviso e para os quadros", async () => {
  const n = await iniciarSessao({ config: LIGADA, inicio: 9000, corpo: '<iframe src="controlador.php?x=1"></iframe>' });
  const aviso = n.aviso()!;
  assert.equal(aviso.getAttribute("role"), "alertdialog");
  assert.equal(aviso.getAttribute("aria-modal"), "true");
  assert.match(aviso.getAttribute("style") ?? "", /position:\s*fixed.*z-index:\s*2147483647/);
  assert.match(aviso.textContent!, /Esta aba é de uma sessão anterior do SEI/);
  assert.match(aviso.textContent!, /derrubar o seu login atual \(Hash inválido\)\./);
  assert.match(aviso.textContent!, /SEI Pro: proteção de sessão\. Pode ser desligada nas Configurações\./);
  assert.equal(n.document.querySelector("iframe")!.getAttribute("src"), null);
  assert.equal(aviso.querySelector('button[data-acao="fechar"]'), null, "sem opener nao ha Fechar janela");
  assert.equal(aviso.querySelector('[data-parte="confirmar"]')!.hasAttribute("hidden"), true);
  assert.equal(n.focados.at(-1)?.getAttribute("data-acao"), "abrir");
  n.clicar("abrir");
  assert.deepEqual(n.trocas, ["https://sei.exemplo.gov.br/sei/"]);
});

await teste("sessao: 'ver' pede a segunda confirmacao e 'mostrar' remove o aviso e marca o html", async () => {
  const n = await iniciarSessao({ config: LIGADA, inicio: 9000 });
  const confirmar = () => n.aviso()!.querySelector('[data-parte="confirmar"]')!;
  n.clicar("ver");
  assert.equal(confirmar().hasAttribute("hidden"), false);
  assert.equal(n.focados.at(-1)?.getAttribute("data-acao"), "mostrar");
  assert.equal(n.document.documentElement.hasAttribute("data-seipro-sessao-antiga"), false);
  n.clicar("voltar");
  assert.equal(confirmar().hasAttribute("hidden"), true);
  assert.equal(n.focados.at(-1)?.getAttribute("data-acao"), "ver");
  n.clicar("ver");
  n.clicar("mostrar");
  assert.equal(n.aviso(), null);
  assert.equal(n.document.documentElement.getAttribute("data-seipro-sessao-antiga"), "1");
});

await teste("sessao: aba aberta por script oferece Fechar janela", async () => {
  const n = await iniciarSessao({ config: LIGADA, inicio: 9000, opener: {} });
  n.clicar("fechar");
  assert.equal(n.fechadas(), 1);
});

await teste("sessao: login em outra aba (storage) e volta a aba (visibilitychange) reconferem", async () => {
  const porStorage = await iniciarSessao({ config: LIGADA, inicio: 1000 });
  assert.equal(porStorage.aviso(), null);
  porStorage.win.localStorage.setItem("seipro_sessaoInicio", "9000");
  porStorage.ouvintes.storage[0]({ key: "outra" });
  assert.equal(porStorage.aviso(), null);
  porStorage.ouvintes.storage[0]({ key: "seipro_sessaoInicio" });
  assert.ok(porStorage.aviso());

  const porVisibilidade = await iniciarSessao({ config: LIGADA, inicio: 1000 });
  porVisibilidade.win.localStorage.setItem("seipro_sessaoInicio", "9000");
  porVisibilidade.estado.visibilidade = "hidden";
  porVisibilidade.emitir("visibilitychange");
  assert.equal(porVisibilidade.aviso(), null);
  porVisibilidade.estado.visibilidade = "visible";
  porVisibilidade.emitir("visibilitychange");
  porVisibilidade.emitir("visibilitychange");
  assert.equal(porVisibilidade.document.querySelectorAll("#seiproAvisoSessao").length, 1);
});

await teste("sessao: quadro (nao e a janela de topo) nao faz nada", async () => {
  const n = navegadorSessao({ config: LIGADA, inicio: 9000, referrer: LOGIN_SIP });
  n.win.top = {};
  iniciarProtecaoSessao(n.document as unknown as Document, n.win);
  await tique();
  assert.equal(n.aviso(), null);
  assert.equal(n.win.localStorage.getItem("seipro_sessaoInicio"), "9000");
});

const RAIZ_VAZIA = {
  url: "https://sei.exemplo.gov.br/sei/",
  config: LIGADA,
  corpo:
    '<div id="divInfraAreaDados">  </div><a href="/x?acao=procedimento_controlar&h=corpo">a</a>' +
    '<div id="infraMenu"><a href="controlador.php?acao=procedimento_controlar&h=menu">b</a></div>',
};
const comHref = (n: ReturnType<typeof navegadorSessao>) => {
  for (const a of n.document.querySelectorAll("a")) Object.defineProperty(a, "href", { value: a.getAttribute("href") });
};
async function paginaInicial(o: OpcoesSessao) {
  const n = navegadorSessao({ ...o, readyState: "loading" });
  comHref(n);
  iniciarProtecaoSessao(n.document as unknown as Document, n.win);
  await tique();
  assert.deepEqual(n.trocas, [], "so depois do DOMContentLoaded");
  n.estado.readyState = "interactive";
  n.emitir("DOMContentLoaded");
  return n;
}

await teste("sessao: pagina inicial vazia vai para o Controle pelo link do menu, uma vez a cada 15 s", async () => {
  for (const url of [
    RAIZ_VAZIA.url,
    "https://sei.exemplo.gov.br/sei/inicializar.php",
    PROCESSO.replace("procedimento_trabalhar", "principal"),
  ]) {
    const n = await paginaInicial({ ...RAIZ_VAZIA, url });
    assert.deepEqual(n.trocas, ["controlador.php?acao=procedimento_controlar&h=menu"], url);
    assert.ok(Number(n.win.sessionStorage.getItem("seipro_irControle")) > 0);
  }
  const recente = await paginaInicial({ ...RAIZ_VAZIA, sessao: { seipro_irControle: String(Date.now() - 5000) } });
  assert.deepEqual(recente.trocas, []);
  const velha = await paginaInicial({ ...RAIZ_VAZIA, sessao: { seipro_irControle: String(Date.now() - 20000) } });
  assert.equal(velha.trocas.length, 1);
});

await teste("sessao: nao sai da pagina com conteudo, fora do inicio, desligada ou em aba antiga", async () => {
  const casos: OpcoesSessao[] = [
    { ...RAIZ_VAZIA, corpo: RAIZ_VAZIA.corpo.replace('"divInfraAreaDados">  <', '"divInfraAreaDados">oi<') },
    { ...RAIZ_VAZIA, url: PROCESSO },
    { ...RAIZ_VAZIA, config: CONFIG(false) },
    { ...RAIZ_VAZIA, inicio: 9000 },
  ];
  for (const caso of casos) assert.deepEqual((await paginaInicial(caso)).trocas, []);
});

await teste("sessao: em document_start espera o 1o elemento de <head> e cede quando e a meta do modulo", async () => {
  for (const [primeiro, cede] of [
    ['name="seipro-modulo"', true],
    ['charset="utf-8"', false],
  ] as const) {
    const n = navegadorSessao({ config: LIGADA, referrer: LOGIN_SIP, readyState: "loading", head: "" });
    let avisar = () => {};
    let desligado = false;
    n.win.MutationObserver = class {
      constructor(fn: () => void) {
        avisar = fn;
      }
      observe() {}
      disconnect() {
        desligado = true;
      }
    };
    iniciarProtecaoSessao(n.document as unknown as Document, n.win);
    await tique();
    assert.equal(n.win.localStorage.getItem("seipro_sessaoInicio"), null, "ainda nao decidiu");
    n.document.head.innerHTML = `<meta ${primeiro}>`;
    avisar();
    await tique();
    assert.ok(desligado);
    assert.equal(n.win.localStorage.getItem("seipro_sessaoInicio"), cede ? null : "5000", primeiro);
    assert.equal(!!n.ouvintes.storage, !cede);
  }
});

await teste("sessao: sem <body> o aviso espera o DOMContentLoaded", async () => {
  const n = navegadorSessao({ config: LIGADA, inicio: 9000, readyState: "loading" });
  const corpo = n.document.body;
  Object.defineProperty(n.document, "body", { configurable: true, get: () => (n.estado.readyState === "loading" ? null : corpo) });
  iniciarProtecaoSessao(n.document as unknown as Document, n.win);
  await tique();
  assert.equal(n.aviso(), null);
  n.estado.readyState = "interactive";
  n.emitir("DOMContentLoaded");
  assert.ok(n.aviso());
});

await teste("sessao (bundle): a copia da extensao cede ao modulo; a do modulo (sem chrome nem jQuery) age", async () => {
  const codigo = await pacote("../src/protecao-sessao/main.ts");
  for (const [modulo, age] of [
    [false, false],
    [true, true],
  ]) {
    const n = navegadorSessao({ config: LIGADA, inicio: 9000, head: '<meta name="seipro-modulo">' });
    const g: Qualquer = { ...n.win, document: n.document, URL, URLSearchParams };
    g.window = g;
    g.top = g;
    if (modulo) g.SEIPRO_MODULO = {};
    vm.runInContext(codigo, vm.createContext(g));
    await tique();
    assert.equal(!!n.aviso(), age);
  }
});

// ---------------------------------------------------------------- login (autopreencher senha)

const SIP = "https://sip.exemplo.gov.br/sip/login.php?sigla_sistema=SEI";
const EXTERNO = "https://sei.exemplo.gov.br/sei/controlador_externo.php?acao=usuario_externo_logar&id=0";
const ASSINAR = "https://sei.exemplo.gov.br/sei/controlador.php?acao=documento_assinar&id=1";
const ASSINAR_EXTERNO = "https://sei.exemplo.gov.br/sei/controlador_externo.php?acao=usuario_externo_assinar&id=1";

const CAMPOS =
  '<input type="text" id="pwdSenha" placeholder="Senha" style="">' + '<input type="password" name="pwdSenha" style="display: none">';
const FORMULARIO = '<form><input id="txtUsuario"><input id="txtEmail">' + CAMPOS + '<button type="button" id="btnAssinar"></button></form>';
const OPCAO = (valor: unknown) => JSON.stringify([{ configGeral: [{ name: "autopreenchersenha", value: valor }] }]);

interface OpcoesLogin {
  url?: string;
  corpo?: string;
  head?: string;
  /** dataValues do chrome.storage.sync; null = sem chrome (copia do modulo); "erro" = get lanca */
  sync?: string | null;
  local?: string;
}

function navegadorLogin(o: OpcoesLogin = {}) {
  const dom = parseHTML(`<!DOCTYPE html><html><head>${o.head ?? ""}</head><body>${o.corpo ?? FORMULARIO}</body></html>`);
  const { document, Event, HTMLElement } = dom;
  (globalThis as Qualquer).Event = Event;
  const focados: Element[] = [];
  const clicados: string[] = [];
  (HTMLElement as Qualquer).prototype.focus = function (this: Element) {
    focados.push(this);
  };
  const timers: Array<() => void> = [];
  const win: Qualquer = {
    location: { href: o.url ?? SIP },
    localStorage: guarda(o.local === undefined ? {} : { configBasePro: o.local }),
    setTimeout: (fn: () => void, ms: number) => {
      assert.equal(ms, 100);
      timers.push(fn);
    },
  };
  const chaves: unknown[] = [];
  if (o.sync === null) delete (globalThis as Qualquer).chrome;
  else
    (globalThis as Qualquer).chrome = {
      storage: {
        sync: {
          get: (padrao: unknown, cb: (i: unknown) => void) => {
            chaves.push(padrao);
            if (o.sync === "erro") throw new Error("sem acesso");
            cb({ dataValues: o.sync ?? OPCAO(true) });
          },
        },
      },
    };
  const el = <T = Qualquer>(sel: string) => document.querySelector(sel) as unknown as T;
  const mascarado = () => el("#pwdSenha");
  const real = () => el('input[type="password"][name="pwdSenha"]:not(#pwdSenha)');
  const evento = (alvo: Qualquer, tipo: string, extra: object = {}) => {
    const e = Object.assign(new Event(tipo, { bubbles: true, cancelable: true }), extra);
    alvo.dispatchEvent(e);
    return e;
  };
  const ligado = () => mascarado().style.display === "none";
  const rodar = () => autopreencherSenha(document as unknown as Document, win);
  const botao = el("#btnAssinar");
  if (botao) botao.click = () => clicados.push(mascarado().value);
  return { document, win, timers, focados, clicados, chaves, el, mascarado, real, evento, ligado, rodar };
}

await teste("login: as quatro telas e uma quinta sem tela", () => {
  assert.equal(telaDeSenha(SIP), "login");
  assert.equal(telaDeSenha(EXTERNO), "login_externo");
  assert.equal(telaDeSenha(ASSINAR), "assinar");
  assert.equal(telaDeSenha(ASSINAR_EXTERNO), "assinar_externo");
  assert.equal(telaDeSenha(PROCESSO), "");
  assert.equal(telaDeSenha("https://sei.exemplo.gov.br/sei/controlador_externo.php?acao=usuario_externo_controle&x=login.php"), "");
});

await teste("login: opcao no storage.sync, so no localStorage, desligada e ilegivel", () => {
  const casos: Array<[OpcoesLogin, boolean]> = [
    [{ sync: OPCAO(true) }, true],
    [{ sync: OPCAO("true") }, true],
    [{ sync: OPCAO(false), local: OPCAO(true) }, false],
    [{ sync: JSON.stringify([{ baseTipo: "x" }, { configGeral: [] }, ...JSON.parse(OPCAO(true))]) }, true],
    [{ sync: "", local: OPCAO(true) }, true],
    [{ sync: "{", local: OPCAO(true) }, true],
    [{ sync: "erro", local: OPCAO(true) }, true],
    [{ sync: null, local: OPCAO(true) }, true],
    [{ sync: null, local: OPCAO(1) }, true],
    [{ sync: null, local: OPCAO("true") }, false],
    [{ sync: null, local: OPCAO(false) }, false],
    [{ sync: null, local: "{" }, false],
    [{ sync: null, local: "" }, false],
    [{ sync: null }, false],
    [{ sync: "" }, false],
  ];
  for (const [o, esperado] of casos) {
    const n = navegadorLogin(o);
    n.rodar();
    assert.equal(n.ligado(), esperado, JSON.stringify(o));
  }
  const n = navegadorLogin();
  n.rodar();
  assert.deepEqual(n.chaves, [{ dataValues: "" }]);
});

await teste("login: fora das quatro telas nem le a opcao", () => {
  const n = navegadorLogin({ url: PROCESSO });
  n.rodar();
  assert.deepEqual(n.chaves, []);
  assert.equal(n.ligado(), false);
});

await teste("login: campos criados 500 ms depois sao esperados; desiste depois de 3 s", () => {
  const n = navegadorLogin({ corpo: "<div></div>" });
  n.rodar();
  for (let i = 0; i < 5; i++) n.timers.shift()!();
  n.el("div").innerHTML = CAMPOS;
  n.timers.shift()!();
  assert.equal(n.ligado(), true);
  assert.equal(n.timers.length, 0);

  const nunca = navegadorLogin({ corpo: '<input type="text" id="pwdSenha">' });
  nunca.rodar();
  let voltas = 0;
  while (nunca.timers.length) {
    nunca.timers.shift()!();
    voltas++;
  }
  assert.equal(voltas, 30);
  assert.equal(nunca.ligado(), false);
});

await teste("login: o valor do campo real vai para o #pwdSenha em input, change, clique, submit e Enter", () => {
  const n = navegadorLogin();
  n.rodar();
  let mudancas = 0;
  n.mascarado().addEventListener("change", () => mudancas++);
  const casos: Array<[string, () => void]> = [
    ["input", () => n.evento(n.real(), "input")],
    ["change", () => n.evento(n.real(), "change")],
    ["click", () => n.evento(n.el("#txtUsuario"), "click")],
    ["submit", () => n.evento(n.el("form"), "submit")],
    ["enter", () => n.evento(n.el("#txtUsuario"), "keydown", { key: "Enter" })],
  ];
  for (const [nome, disparar] of casos) {
    n.real().value = `senha-${nome}`;
    disparar();
    assert.equal(n.mascarado().value, `senha-${nome}`, nome);
  }
  assert.equal(mudancas, casos.length);
  n.evento(n.el("#txtUsuario"), "click");
  assert.equal(mudancas, casos.length, "sem mudanca de valor nao repete");
  n.real().value = "outra";
  n.evento(n.el("#txtUsuario"), "keydown", { key: "a" });
  assert.equal(n.mascarado().value, "senha-enter");
});

await teste("login: campo real visivel, placeholder, autocomplete, classes e foco", () => {
  for (const url of [SIP, EXTERNO]) {
    const n = navegadorLogin({ url });
    n.rodar();
    const real = n.real();
    assert.equal(n.mascarado().style.display, "none");
    assert.notEqual(real.style.display, "none");
    assert.equal(real.getAttribute("placeholder"), "Senha");
    assert.equal(real.getAttribute("autocomplete"), "current-password");
    assert.equal(n.el("#txtUsuario").getAttribute("autocomplete"), "username");
    assert.equal(n.el("#txtEmail").getAttribute("autocomplete"), "username");
    assert.equal(real.style.borderTopLeftRadius, "0");
    assert.equal(real.style.borderBottomLeftRadius, "0");
    assert.equal(real.getAttribute("class"), "form-control masked");
    assert.equal(n.focados.length, url === SIP ? 1 : 0, url);
  }
  const proprio = navegadorLogin({ corpo: CAMPOS.replace('name="pwdSenha"', 'name="pwdSenha" placeholder="Outra"') });
  proprio.rodar();
  assert.equal(proprio.real().getAttribute("placeholder"), "Outra");
});

await teste("login: campo escondido por folha de estilo vira inline-block", () => {
  const n = navegadorLogin({ corpo: CAMPOS });
  Object.defineProperty(n.document, "defaultView", { value: { getComputedStyle: () => ({ display: "none" }) } });
  n.rodar();
  assert.equal(n.real().style.display, "inline-block");
});

await teste("login: telas de assinatura tem largura propria e o Enter clica em Assinar com o valor copiado", () => {
  for (const [url, largura, margem] of [
    [ASSINAR, "25%", undefined],
    [ASSINAR_EXTERNO, "140px", "4px"],
  ] as const) {
    const n = navegadorLogin({ url });
    n.rodar();
    const real = n.real();
    assert.equal(real.style.width, largura);
    assert.equal(real.style.marginTop || undefined, margem);
    assert.equal(real.getAttribute("class"), "infraText masked");
    assert.equal(n.el("#txtUsuario").getAttribute("autocomplete"), null);
    assert.equal(n.focados.length, 1);
    real.value = "s3";
    assert.equal(n.evento(real, "keydown", { key: "a" }).defaultPrevented, false);
    assert.deepEqual(n.clicados, []);
    assert.equal(n.evento(real, "keydown", { key: "Enter" }).defaultPrevented, true);
    assert.deepEqual(n.clicados, ["s3"]);
    n.evento(real, "keydown", { which: 13 });
    assert.equal(n.clicados.length, 2);
  }
});

await teste("login: SEI 3 (#pwdSenha ja e password) nao muda nada", () => {
  const n = navegadorLogin({ corpo: '<input type="password" id="pwdSenha" name="pwdSenha">' });
  const antes = n.document.body.innerHTML;
  n.rodar();
  while (n.timers.length) n.timers.shift()!();
  assert.equal(n.document.body.innerHTML, antes);
});

await teste("login (bundle): a copia da extensao cede ao modulo; a do modulo (sem chrome nem jQuery) age", async () => {
  const codigo = await pacote("../src/login/main.ts");
  for (const modulo of [false, true]) {
    const n = navegadorLogin({ head: '<meta name="seipro-modulo">', sync: null, local: OPCAO(true) });
    const g: Qualquer = { ...n.win, document: n.document, Event: (globalThis as Qualquer).Event, console: { log: () => {} } };
    g.window = g;
    if (modulo) g.SEIPRO_MODULO = {};
    vm.runInContext(codigo, vm.createContext(g));
    assert.equal(n.ligado(), modulo);
  }
});

// ---------------------------------------------------------------- service worker

const LOJA_CHROME = "pdbbapplhjopafpgidbgceccbbmehcjj";
const HISTORICO = "https://seipro.app/pages/HISTORICO.html";

async function carregarFundo(o: { firefox?: boolean; versao?: string; id?: string; checkTypes?: string } = {}) {
  const abas: string[] = [];
  const gravacoes: unknown[] = [];
  const importados: string[] = [];
  const instalados: Array<(d: unknown) => void> = [];
  const ouvinte = { addListener: () => {} };
  const api: Qualquer = {
    runtime: {
      onInstalled: { addListener: (f: (d: unknown) => void) => instalados.push(f) },
      onMessage: ouvinte,
      onConnect: ouvinte,
      getManifest: () => ({ version: o.versao ?? "2.3" }),
      id: o.id ?? LOJA_CHROME,
    },
    storage: {
      local: {
        get: (_chave: string, cb?: (v: unknown) => void) => {
          const v = { CheckTypes: o.checkTypes };
          if (o.firefox) return Promise.resolve(v);
          cb!(v);
        },
        set: (v: unknown) => {
          gravacoes.push(v);
          return Promise.resolve();
        },
      },
    },
    tabs: { create: (a: { url: string }) => void abas.push(a.url) },
  };
  const g: Qualquer = { importScripts: (u: string) => importados.push(u), console: { log: () => {} }, URLSearchParams };
  g.self = g;
  if (o.firefox) {
    api.runtime.getBrowserInfo = () => Promise.resolve({ version: "140.0" });
    g.browser = api;
  } else g.chrome = api;
  vm.runInContext(await pacote("../src/fundo/main.ts"), vm.createContext(g));
  const instalar = async (detalhes: object) => {
    instalados[0](detalhes);
    await tique();
    return abas;
  };
  return { g, abas, gravacoes, importados, instalar };
}

await teste("fundo: carrega o aviso de atribuicao por importScripts e tolera a falha dele", async () => {
  const n = await carregarFundo();
  assert.deepEqual(n.importados, ["js/aviso-atribuicao-bg.js"]);
  assert.ok(Array.isArray(n.g.portasDoAgente));
});

await teste("fundo: atualizacao de versao com novidades abre o historico com o convite", async () => {
  const n = await carregarFundo();
  assert.deepEqual(await n.instalar({ reason: "update", previousVersion: "2.2.5" }), [`${HISTORICO}#avaliar=chrome&versao=2.3`]);
  assert.deepEqual(n.gravacoes, [], "nao grava InstallOrUpdate");
});

await teste("fundo: correcao (3o numero) abre o historico sem fragmento", async () => {
  const n = await carregarFundo({ versao: "2.3.1" });
  assert.deepEqual(await n.instalar({ reason: "update", previousVersion: "2.3" }), [HISTORICO]);
});

await teste("fundo: browser_update, chrome_update e mesma versao nao abrem nada", async () => {
  const n = await carregarFundo();
  await n.instalar({ reason: "browser_update" });
  await n.instalar({ reason: "chrome_update" });
  await n.instalar({ reason: "shared_module_update" });
  assert.deepEqual(await n.instalar({ reason: "update", previousVersion: "2.3" }), []);
});

await teste("fundo: no Firefox le CheckTypes por promessa e grava a versao do navegador", async () => {
  const n = await carregarFundo({ firefox: true });
  await tique();
  assert.equal(JSON.stringify(n.gravacoes), '[{"version":"140.0"}]');
  assert.deepEqual(await n.instalar({ reason: "install" }), ["https://seipro.app/"]);
  const calado = await carregarFundo({ firefox: true, checkTypes: "hidemsgupdate" });
  assert.deepEqual(await calado.instalar({ reason: "update", previousVersion: "2.2" }), []);
});

// ---------------------------------------------------------------- aviso de copias duplicadas

const ESTA = "a".repeat(32);
const OUTRA = "b".repeat(32);
const base = (host: string) => `chrome-extension://${host}/`;

interface OpcoesAviso {
  registradas?: object[];
  head?: string;
  sessao?: Record<string, string>;
  /** Arquivos que respondem ao HEAD. */
  existentes?: string[];
  short?: string;
  url?: string;
  quadro?: boolean;
}

async function aviso(o: OpcoesAviso = {}) {
  const { document, Event } = parseHTML(`<!DOCTYPE html><html><head>${o.head ?? ""}</head><body><p>sei</p></body></html>`);
  if (o.registradas) document.documentElement.setAttribute("data-spro-copias", JSON.stringify(o.registradas));
  const atrasos: number[] = [];
  const pendentes: Array<() => void> = [];
  const win: Qualquer = {
    sessionStorage: guarda(o.sessao),
    setTimeout: (f: () => void, ms: number) => (atrasos.push(ms), pendentes.push(f)),
  };
  win.top = o.quadro ? {} : win;
  const runtime = {
    id: ESTA,
    getURL: () => o.url ?? base(ESTA),
    getManifest: () => ({ name: "SEI Pro Lab", short_name: o.short ?? "SEI Pro Lab", version: "3.9.8" }),
  };
  const sondadas: string[] = [];
  const sondar = async (url: string) => (sondadas.push(url), (o.existentes ?? []).includes(url));
  const rodar = () => iniciarAviso(document as unknown as Document, win, runtime as Qualquer, sondar);
  rodar();
  const correr = async () => {
    for (const f of pendentes.splice(0)) {
      f();
      await tique();
    }
  };
  await correr();
  const barra = () => document.getElementById("sproAlertaCopias");
  return { document, win, Event, atrasos, sondadas, barra, rodar, correr };
}
const OUTRA_REGISTRADA = { host: OUTRA, nome: "SEI Pro", versao: "3.9.7", origem: "https://clients2.google.com/service/update2/crx" };

await teste("aviso: duas copias registradas mostram a barra e esta se registra", async () => {
  const n = await aviso({ registradas: [OUTRA_REGISTRADA] });
  assert.deepEqual(n.atrasos, [0, 3000, 10000]);
  const registro = JSON.parse(n.document.documentElement.getAttribute("data-spro-copias")!);
  assert.deepEqual(registro[1], { host: ESTA, id: ESTA, nome: "SEI Pro Lab", versao: "3.9.8", origem: "descompactada" });
  const b = n.barra()!;
  assert.equal(b.getAttribute("role"), "alert");
  assert.equal(b.querySelector("strong")!.textContent, "\u26A0 2 c\u00F3pias do SEI Pro ativas neste navegador");
  assert.ok(
    b.textContent!.includes(
      "chrome://extensions. C\u00F3pias: SEI Pro 3.9.7 (Chrome Web Store) e SEI Pro Lab 3.9.8 (sem compacta\u00E7\u00E3o).",
    ),
    b.textContent!,
  );
  assert.equal(n.document.querySelectorAll("#sproAlertaCopias").length, 1);
});

await teste("aviso: uma copia so nao mostra nada e nao se inicia duas vezes", async () => {
  const n = await aviso();
  n.rodar();
  assert.equal(n.barra(), null);
  assert.deepEqual(n.atrasos, [0, 3000, 10000]);
  assert.deepEqual(n.sondadas, []);
});

await teste("aviso: quadro interno, extensao SPro, copia do modulo e pagina com o modulo nao registram", async () => {
  for (const o of [
    { quadro: true },
    { short: "SPro" },
    { url: "https://sei.gov.br/sei/modulos/seipro/ext/" },
    { head: '<meta name="seipro-modulo" content="1">' },
  ]) {
    const n = await aviso({ ...o, registradas: [OUTRA_REGISTRADA] });
    assert.equal(n.barra(), null, JSON.stringify(o));
    assert.equal(JSON.parse(n.document.documentElement.getAttribute("data-spro-copias")!).length, 1, JSON.stringify(o));
  }
});

await teste("aviso: copia antiga, so com sei-functions-pro.js, e confirmada pelo arquivo velho", async () => {
  const css = `<link href="${base(OUTRA)}css/jquery-ui.css" rel="stylesheet">`;
  const n = await aviso({ head: css, existentes: [`${base(OUTRA)}js/sei-functions-pro.js`] });
  assert.deepEqual(n.sondadas, [`${base(OUTRA)}js/aviso_copias.js`, `${base(OUTRA)}js/sei-functions-pro.js`]);
  assert.ok(n.barra()!.textContent!.includes(`outra c\u00F3pia (ID ${OUTRA.slice(0, 8)}\u2026)`));
});

await teste("aviso: copia nova e confirmada pelo aviso_copias.js; candidato sem arquivo nao conta", async () => {
  const sessao = { new_extension: JSON.stringify({ URL_SPRO: base(OUTRA) }) };
  const n = await aviso({ sessao, existentes: [`${base(OUTRA)}js/aviso_copias.js`] });
  assert.deepEqual(n.sondadas, [`${base(OUTRA)}js/aviso_copias.js`]);
  assert.ok(n.barra());
  const outra = await aviso({ sessao });
  assert.equal(outra.barra(), null);
  assert.equal(outra.sondadas.length, 2, "um par de pedidos por host e pagina");
});

await teste("aviso: fechado nao volta na mesma aba para o mesmo conjunto", async () => {
  const n = await aviso({ registradas: [OUTRA_REGISTRADA] });
  n.barra()!.querySelector("button")!.dispatchEvent(new n.Event("click"));
  assert.equal(n.barra(), null);
  const chave = `${ESTA},${OUTRA}`;
  assert.equal(n.win.sessionStorage.getItem("sproAlertaCopiasFechado"), chave);
  const depois = await aviso({ registradas: [OUTRA_REGISTRADA], sessao: { sproAlertaCopiasFechado: chave } });
  assert.equal(depois.barra(), null);
});

await teste("aviso: os dados lidos do <html> entram so como texto", async () => {
  const n = await aviso({ registradas: [{ host: OUTRA, nome: "<img src=x onerror=alert(1)>" }] });
  assert.equal(n.barra()!.querySelector("img"), null);
  assert.ok(n.barra()!.textContent!.includes("<img src=x onerror=alert(1)>"));
});

await teste("aviso: o manifest traz os dois blocos do quadro do topo e libera o arquivo", () => {
  const m = JSON.parse(readFileSync(new URL("../../dist/manifest.json", import.meta.url), "utf8"));
  const avisos = m.content_scripts.filter((b: Qualquer) => b.js?.includes("js/aviso_copias.js"));
  const geral = {
    matches: [
      "*://*.br/sei/*",
      "*://*.br/sip/*",
      "*://*.br/*/sei/*",
      "*://*.br/*/sip/*",
      "*://*.br/*controlador*.php?acao=*",
      "*://*.org/sei/*",
      "*://*.rio/sei/*",
      "*://*.org/sip/*",
      "*://*.rio/sip/*",
      "*://*.org/*controlador*.php?acao=*",
      "*://*.rio/*controlador*.php?acao=*",
      "*://sip-sei.ans.gov.br/*",
    ],
    exclude_matches: [
      "*://sei.antaq1.gov.br/*",
      "*://*.br/*login.php*",
      "*://*.br/sip/*controlador.php*",
      "*://*.br/sei/*controlador_externo.php*",
      "*://*.br/*/sip/*controlador.php*",
      "*://*.br/*/sei/*controlador_externo.php*",
      "*://*.org/*login.php*",
      "*://*.rio/*login.php*",
      "*://*.org/sip/*controlador.php*",
      "*://*.rio/sip/*controlador.php*",
      "*://*.org/sei/*controlador_externo.php*",
      "*://*.rio/sei/*controlador_externo.php*",
      "*://sip-sei.ans.gov.br/login.php*",
      "*://sip-sei.ans.gov.br/controlador.php*",
      "*://sip-sei.ans.gov.br/controlador_externo.php*",
      "*://sistemas.unir.br/sip/*",
    ],
    js: ["js/aviso_copias.js"],
  };
  const telas = [
    "procedimento_trabalhar",
    "procedimento_controlar",
    "rel_bloco_protocolo_listar",
    "bloco_interno_listar",
    "procedimento_sobrestado_listar",
    "contato_listar",
    "bloco_reuniao_listar",
    "bloco_assinatura_listar",
    "acompanhamento_listar",
  ];
  const acoes = ["*.br", "*.org", "*.rio", "sip-sei.ans.gov.br"].flatMap((host) =>
    telas.map((t) => `*://${host}/${host.startsWith("*") ? "*" : ""}controlador.php?acao=${t}*`),
  );
  assert.equal(avisos.length, 2);
  assert.deepEqual(avisos[0], geral);
  assert.deepEqual(
    { ...avisos[1], matches: [...avisos[1].matches].sort() },
    { matches: acoes.sort(), exclude_matches: ["*://sei.antaq1.gov.br/*"], js: ["js/aviso_copias.js"] },
  );
  assert.ok(m.web_accessible_resources[0].resources.includes("js/aviso_copias.js"));
});

console.log(`verificar: ${total} ok`);
