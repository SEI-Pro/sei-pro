/**
 * Testes dos carregadores com navegador de mentira (linkedom + objetos falsos).
 */
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { build } from "esbuild";
import { parseHTML } from "linkedom";
import { iniciarProtecaoSessao } from "../src/protecao-sessao/protecao";

// biome-ignore lint/suspicious/noExplicitAny: fakes de teste
type Qualquer = any;

let total = 0;
async function teste(nome: string, corpo: () => void | Promise<void>): Promise<void> {
  await corpo();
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

console.log(`verificar: ${total} ok`);
