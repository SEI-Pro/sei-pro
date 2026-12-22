/**
 * Pontos de entrada legados da extensao (dist/js/init*.js escritos a mao e protecao-sessao.js).
 *
 * Cada arquivo e executado inteiro numa caixa de areia (node:vm) com $, chrome, document e window falsos, e o que ele
 * FAZ ao carregar fica num registro (pedidos $.getScript com a aridade, timers, ouvintes, classes no body, gravacoes
 * em storage, mutacoes via jQuery). Tres cenarios:
 *  - extensao sem o modulo: os pedidos sao exatamente os de antes (lista fixa, conferida contra a versao anterior
 *    a esta mudanca), com a mesma aridade de $.getScript;
 *  - copia da extensao com a marca do modulo na pagina (meta como 1o filho de <head>, SEIPRO_MODULO invisivel):
 *    nenhum efeito;
 *  - copia do modulo (mundo da pagina, SEIPRO_MODULO definido): nada do que esta em SEIPRO_MODULO.carregados e
 *    pedido, e o que dois arquivos pedem e pedido uma vez so.
 * Alem disso, confere no texto que sproCedeAoModulo/sproGetScript sao identicas nos oito arquivos e que nao sobrou
 * $.getScript(getUrlExtension(...)) fora de comentario.
 *
 * VERIFICAR_LEGADOS_DIST=<dir com os .js> roda contra outra copia (ex.: a anterior, para ver o teste falhar);
 * VERIFICAR_LEGADOS_DUMP=1 so imprime o registro completo do cenario "extensao" de cada arquivo (para diff).
 */
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

// biome-ignore lint/suspicious/noExplicitAny: fakes de teste
type Qualquer = any;

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIST_JS = process.env.VERIFICAR_LEGADOS_DIST ?? resolve(RAIZ, "..", "dist", "js");
const DUMP = process.env.VERIFICAR_LEGADOS_DUMP === "1";

const ARQUIVOS = [
  "init_all.js",
  "init.js",
  "init_arvore.js",
  "init_pwd.js",
  "protecao-sessao.js",
] as const;

function fonte(arq: string): string {
  return readFileSync(join(DIST_JS, arq), "utf8");
}

interface Cenario {
  /** extensao = sem marca; cede = marca e SEIPRO_MODULO invisivel; modulo = marca e SEIPRO_MODULO definido */
  modo: "extensao" | "cede" | "modulo";
  carregados?: string[];
  url?: string;
  /** seletores jQuery que "existem" na pagina (length 1) */
  presentes?: string[];
  local?: Record<string, string>;
  referrer?: string;
  readyState?: "loading" | "interactive" | "complete";
  /** <head> sem filhos ainda (document_start) */
  headVazio?: boolean;
  /** elemento ja no <head> ANTES da meta (style da copia do modulo; meta charset de um documento de usuario) */
  antes?: "style" | "meta-charset";
  jmespathVerdadeiro?: boolean;
  /** pagina sem jQuery (documento_visualizar no modo modulo: o modulo nao injeta a jQuery da extensao) */
  semJquery?: boolean;
}

interface Caixa {
  registro: string[];
  ctx: vm.Context;
  rodar(arq: string): void;
  /** executa timers e callbacks de getScript pendentes */
  esvaziar(): void;
  /** simula o parser pondo o 1o elemento em <head> (e o observador sendo avisado) */
  analisarHead(primeiro: "meta-modulo" | "meta-charset"): void;
  disparar(alvo: "document" | "window", tipo: string): void;
}

class StorageFalso {
  constructor(
    private readonly nome: string,
    private readonly registro: string[],
    private readonly mapa = new Map<string, string>(),
  ) {}
  getItem(k: string) {
    return this.mapa.has(k) ? this.mapa.get(k)! : null;
  }
  setItem(k: string, v: string) {
    this.registro.push(`${this.nome}.setItem ${k}`);
    this.mapa.set(k, String(v));
  }
  removeItem(k: string) {
    this.registro.push(`${this.nome}.removeItem ${k}`);
    this.mapa.delete(k);
  }
}

/** Deferred minimo, so o que sproGetScript e os chamadores usam. */
function deferredFalso(): Qualquer {
  let resolvido = false;
  let args: unknown[] = [];
  const fila: Array<(...a: unknown[]) => void> = [];
  const d: Qualquer = {
    done(fn: (...a: unknown[]) => void) {
      if (resolvido) fn(...args);
      else fila.push(fn);
      return d;
    },
    // biome-ignore lint/suspicious/noThenProperty: imita o jqXHR/Deferred do jQuery, que tem .then
    then(fn: (...a: unknown[]) => void) {
      return d.done(fn);
    },
    resolve(...a: unknown[]) {
      resolvido = true;
      args = a;
      for (const fn of fila.splice(0)) fn(...args);
      return d;
    },
    promise() {
      return d;
    },
  };
  return d;
}

const MUTADORES = new Set([
  "addClass",
  "removeClass",
  "append",
  "appendTo",
  "remove",
  "hide",
  "show",
  "css",
  "attr",
  "on",
  "focus",
  "val",
  "trigger",
]);
const METODOS_JQ = new Set([...MUTADORES, "find", "contents", "each", "text", "html", "prop", "closest", "first", "last", "filter"]);

function montar(c: Cenario): Caixa {
  const registro: string[] = [];
  const timers: Array<() => void> = [];
  const ouvintes: Record<string, Array<(e: unknown) => void>> = {};
  const presentes = new Set(c.presentes ?? []);
  const url = new URL(c.url ?? "https://sei.exemplo.gov.br/sei/controlador.php?acao=procedimento_controlar&infra_hash=x");

  // jQuery falso: $(seletor) devolve uma cadeia; so os mutadores entram no registro.
  function cadeia(sel: string): Qualquer {
    const alvo = () => undefined;
    return new Proxy(alvo, {
      get(_t, p) {
        if (p === "length") return presentes.has(sel) ? 1 : 0;
        if (p === "toArray") return () => [];
        if (p === "hasClass") return () => false;
        if (p === "ready")
          return (fn: () => void) => {
            fn();
            return cadeia(sel);
          };
        if (typeof p === "string" && METODOS_JQ.has(p))
          return (...a: unknown[]) => {
            if (MUTADORES.has(p)) registro.push(`$(${sel}).${p}(${a.filter((x) => typeof x === "string").join(",")})`);
            return cadeia(`${sel}>${p}`);
          };
        return undefined;
      },
    });
  }
  const $: Qualquer = (sel: unknown) => cadeia(typeof sel === "string" ? sel : sel === undefined ? "" : "[obj]");
  $.getScript = (...a: unknown[]) => {
    registro.push(`getScript/${a.length} ${String(a[0])}`);
    const d = deferredFalso();
    if (typeof a[1] === "function") d.done(a[1]);
    timers.push(() => d.resolve("", "success", {}));
    return d.promise();
  };
  $.Deferred = deferredFalso;

  function elemento(nome: string, atributos: Record<string, string> = {}): Qualquer {
    return { localName: nome, getAttribute: (k: string) => atributos[k] ?? null };
  }
  const filhos: Qualquer[] = [];
  const head: Qualquer = {
    get firstElementChild() {
      return filhos[0] ?? null;
    },
    querySelector: (s: string) => (s === ":scope > meta" ? (filhos.find((e) => e.localName === "meta") ?? null) : null),
  };
  if (!c.headVazio) {
    if (c.antes === "style") filhos.push(elemento("style", { "data-style": "seipro" }));
    if (c.antes === "meta-charset") filhos.push(elemento("meta", { charset: "utf-8" }));
    filhos.push(c.modo === "extensao" ? elemento("meta", { charset: "utf-8" }) : elemento("meta", { name: "seipro-modulo" }));
  }
  const classesBody: Qualquer = { add: (k: string) => registro.push(`body.classList.add ${k}`) };
  const observadores: Qualquer[] = [];
  const doc: Qualquer = {
    head,
    body: { classList: classesBody, appendChild: () => registro.push("body.appendChild") },
    documentElement: {
      hasAttribute: () => false,
      setAttribute: (k: string) => registro.push(`html.setAttribute ${k}`),
    },
    readyState: c.readyState ?? "complete",
    referrer: c.referrer ?? "",
    visibilityState: "visible",
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    addEventListener: (tipo: string, fn: (e: unknown) => void) => {
      registro.push(`document.addEventListener ${tipo}`);
      ouvintes[`document:${tipo}`] = [...(ouvintes[`document:${tipo}`] ?? []), fn];
    },
    removeEventListener: (tipo: string, fn: (e: unknown) => void) => {
      ouvintes[`document:${tipo}`] = (ouvintes[`document:${tipo}`] ?? []).filter((f) => f !== fn);
    },
  };
  const navegador: Qualquer = {
    runtime: {
      getURL: (p: string) => `chrome-extension://idext/${p}`,
      getManifest: () => ({ short_name: "SEI Pro", version: "9.9.9", homepage_url: "https://seipro.app", icons: {} }),
    },
    storage: {
      sync: {
        get: (_d: unknown, cb: (i: unknown) => void) => {
          registro.push("chrome.storage.sync.get");
          cb({ dataValues: "" });
        },
      },
      local: {
        get: (_d: unknown, cb: (i: unknown) => void) => {
          registro.push("chrome.storage.local.get");
          cb({});
        },
      },
      onChanged: { addListener: () => registro.push("chrome.storage.onChanged.addListener") },
    },
  };
  class ObservadorFalso {
    constructor(private readonly fn: () => void) {
      observadores.push(this);
    }
    observe() {
      registro.push("MutationObserver.observe");
    }
    disconnect() {
      registro.push("MutationObserver.disconnect");
      observadores.splice(observadores.indexOf(this), 1);
    }
    avisar() {
      this.fn();
    }
  }
  const local = new StorageFalso("localStorage", registro, new Map(Object.entries(c.local ?? {})));
  const sessao = new StorageFalso("sessionStorage", registro);

  const g: Qualquer = {
    $,
    jQuery: $,
    chrome: navegador,
    document: doc,
    localStorage: local,
    sessionStorage: sessao,
    location: url,
    name: "",
    opener: null,
    performance: { timeOrigin: 1_000_000 },
    MutationObserver: ObservadorFalso,
    URL,
    URLSearchParams,
    console: { log: (...a: unknown[]) => registro.push(`console.log ${a.map(String).join(" ")}`), warn: () => {} },
    setTimeout: (fn: () => void, ms: number) => {
      registro.push(`setTimeout ${ms}`);
      timers.push(fn);
      return timers.length;
    },
    addEventListener: (tipo: string, fn: (e: unknown) => void) => {
      registro.push(`window.addEventListener ${tipo}`);
      ouvintes[`window:${tipo}`] = [...(ouvintes[`window:${tipo}`] ?? []), fn];
    },
  };
  if (c.jmespathVerdadeiro) g.jmespath = { search: () => true };
  if (c.semJquery) {
    delete g.$;
    delete g.jQuery;
  }
  if (c.modo === "modulo") g.SEIPRO_MODULO = { versao: "9.9.9", base: "/sei/modulos/seipro/", carregados: c.carregados ?? [] };
  g.window = g;
  g.self = g;
  g.top = g;
  g.parent = g;
  const ctx = vm.createContext(g);

  return {
    registro,
    ctx,
    rodar(arq: string) {
      vm.runInContext(fonte(arq), ctx, { filename: arq });
    },
    esvaziar() {
      for (let i = 0; i < 1000 && timers.length; i++) timers.shift()!();
      assert.equal(timers.length, 0, "timers sem fim");
    },
    analisarHead(primeiro) {
      filhos.splice(
        0,
        filhos.length,
        primeiro === "meta-modulo" ? elemento("meta", { name: "seipro-modulo" }) : elemento("meta", { charset: "utf-8" }),
      );
      for (const o of [...observadores]) o.avisar();
    },
    disparar(alvo, tipo) {
      if (alvo === "document" && tipo === "DOMContentLoaded") doc.readyState = "interactive";
      for (const fn of [...(ouvintes[`${alvo}:${tipo}`] ?? [])]) fn({});
    },
  };
}

const PROCESSO = "https://sei.exemplo.gov.br/sei/controlador.php?acao=procedimento_trabalhar&id_procedimento=1&infra_hash=x";
const EDITOR = "https://sei.exemplo.gov.br/sei/controlador.php?acao=editor_montar&id_documento=1&infra_hash=x";
const LOGIN = "https://sei.exemplo.gov.br/sip/login.php?sigla_orgao_sistema=X&sigla_sistema=SEI";
const LOGIN_EXTERNO = "https://sei.exemplo.gov.br/sei/controlador_externo.php?acao=usuario_externo_logar&id_orgao_acesso_externo=0";
/** Os dois campos que o MaskedPassword do SEI 4+ deixa na pagina (seletores do init_pwd.js). */
const SENHA_MASCARADA = ['#pwdSenha:not([type="password"])', 'input[type="password"][name="pwdSenha"]:not(#pwdSenha)'];
const SESSAO_LIGADA = {
  configBasePro: JSON.stringify([{ configGeral: [{ name: "protegersessao", value: true }] }]),
  seipro_sessaoInicio: "1",
};

/** Cenarios do modo extensao por arquivo (o mesmo cenario serve para "cede" e "modulo"). */
const CENARIOS: Record<(typeof ARQUIVOS)[number], Omit<Cenario, "modo">[]> = {
  "init_all.js": [{}],
  "init.js": [
    { url: PROCESSO },
    { url: EDITOR, presentes: ["#frmEditor"] },
  ],
  "init_arvore.js": [{}],
  "init_pwd.js": [
    { url: LOGIN, presentes: ["#divIdentificacaoSistema", ...SENHA_MASCARADA], jmespathVerdadeiro: true },
    { url: LOGIN_EXTERNO, presentes: SENHA_MASCARADA, jmespathVerdadeiro: true },
  ],
  "protecao-sessao.js": [{ url: PROCESSO, local: SESSAO_LIGADA, referrer: "https://sei.exemplo.gov.br/sip/login.php" }],
};

/**
 * Pedidos $.getScript esperados no modo extensao, na ordem, com a aridade (1 = so a URL, 2 = URL e callback).
 * Tirados da versao anterior a esta mudanca (a0226239) com este mesmo harness: o comportamento sem o modulo nao muda.
 * init.js: refeito do init.js da master com o jquery-preservar-plugins-pro.js (#111) e a trava dos plugins do jQuery
 * (sproPortaoJqueryPro, 04/12/2026; o tablesorter saiu da trava no plano 9 do item 4, 09/12/2026; o preservar passou a vir
 * ANTES do jQuery novo, como gancho, 10/12/2026: smartmenus do SEI 3) (VERIFICAR_LEGADOS_DUMP=1).
 * Editor: sem o adapter legado e o monolito (apagados; o editor vem do pacote TS, js/init_editor.js).
 */
const X = "chrome-extension://idext/";
const PEDIDOS_EXTENSAO: Record<string, string[][]> = {
  "init_all.js": [
    [
      "1 js/sei-functions-pro.js",
      "1 js/lib/jquery-ui.min.js",
      "1 js/lib/jmespath.min.js",
      "1 js/lib/purify.min.js",
      "1 js/lib/moment.min.js",
    ],
  ],
  "init.js": [
    [
      "2 js/lib/jquery-preservar-plugins-pro.js",
      "1 js/lib/jmespath.min.js",
      "1 js/lib/purify.min.js",
      "1 js/lib/moment.min.js",
      "1 js/sei-functions-pro.js",
      "2 js/lib/jquery-3.7.1.min.js",
      "1 js/lib/jquery-ui.min.js",
      "1 js/sei-pro.js",
      "1 js/sei-pro-ferramentaspdf.js",
      "2 js/lib/jquery-ui.min.js",
    ],
    [
      "2 js/lib/jquery-preservar-plugins-pro.js",
      "1 js/lib/jmespath.min.js",
      "1 js/lib/purify.min.js",
      "1 js/lib/moment.min.js",
      "1 js/sei-functions-pro.js",
      "2 js/lib/jquery-3.7.1.min.js",
      "2 js/lib/jquery-ui.min.js",
      "1 js/lib/moment.min.js",
      "1 js/lib/jquery-qrcode-0.18.0.min.js",
      "1 js/lib/jquery-ui.min.js",
    ],
  ],
  "init_arvore.js": [
    [
      "1 js/lib/jmespath.min.js",
      "1 js/lib/purify.min.js",
      "1 js/lib/moment.min.js",
      "1 js/sei-functions-pro.js",
      "1 js/sei-pro-arvore.js",
    ],
  ],
  "init_pwd.js": [[], []],
  "protecao-sessao.js": [[]],
};

function pedidos(registro: string[]): string[] {
  return registro.filter((l) => l.startsWith("getScript/")).map((l) => l.replace(/^getScript\/(\d) /, "$1 ").replace(X, ""));
}

function executar(arq: (typeof ARQUIVOS)[number], c: Cenario): Caixa {
  const caixa = montar(c);
  caixa.rodar(arq);
  caixa.esvaziar();
  return caixa;
}

if (DUMP) {
  const saida: Record<string, string[][]> = {};
  for (const arq of ARQUIVOS) saida[arq] = CENARIOS[arq].map((c) => executar(arq, { ...c, modo: "extensao" }).registro);
  console.log(JSON.stringify(saida, null, 1));
  process.exit(0);
}

// 1) Texto: as duas funcoes identicas nos oito arquivos; nenhum $.getScript(getUrlExtension(...)) fora delas e de comentarios.
function extrairFuncao(src: string, nome: string): string {
  const ini = src.indexOf(`function ${nome}(`);
  assert.ok(ini !== -1, `falta function ${nome}`);
  const fim = src.indexOf("\n}\n", ini);
  return src.slice(ini, fim + 2);
}
function semComentarios(src: string): string {
  return src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'\\])\/\/.*$/gm, "$1");
}
const referencia = fonte(ARQUIVOS[0]);
for (const arq of ARQUIVOS) {
  const src = fonte(arq);
  assert.ok(![...src].some((ch) => ch.charCodeAt(0) > 0x7f), `${arq}: nao e ASCII puro`);
  for (const nome of ["sproCedeAoModulo", "sproGetScript"]) {
    assert.equal(extrairFuncao(src, nome), extrairFuncao(referencia, nome), `${arq}: ${nome} difere de ${ARQUIVOS[0]}`);
  }
  const corpo = semComentarios(src).replace(extrairFuncao(src, "sproGetScript"), "");
  assert.ok(!/\$\.getScript\(getUrlExtension\(/.test(corpo), `${arq}: sobrou $.getScript(getUrlExtension(...))`);
}

// 1b) O estilo antigo acabou: a chave seiSlim (nunca gravada) nao e mais lida (seiSlim_editor continua).
for (const arq of ["sei-functions-pro.js", "init.js", "init_all.js", "init_arvore.js"]) {
  assert.ok(!fonte(arq).includes("getItem('seiSlim')"), `${arq}: ainda le seiSlim`);
}

// 2) Modo extensao: mesmos pedidos de antes, com a mesma aridade.
for (const arq of ARQUIVOS) {
  CENARIOS[arq].forEach((c, i) => {
    const caixa = executar(arq, { ...c, modo: "extensao" });
    assert.deepEqual(pedidos(caixa.registro), PEDIDOS_EXTENSAO[arq][i], `${arq} [cenario ${i}]: pedidos no modo extensao`);
    // o arquivo faz algo alem de declarar funcoes (sem isso o teste do "cede" nao provaria nada)
    assert.ok(caixa.registro.length > 0, `${arq} [cenario ${i}]: nenhum efeito no modo extensao`);
  });
}

// 3) Copia da extensao com a marca do modulo: nenhum efeito.
for (const arq of ARQUIVOS) {
  CENARIOS[arq].forEach((c, i) => {
    const caixa = executar(arq, { ...c, modo: "cede" });
    assert.deepEqual(caixa.registro, [], `${arq} [cenario ${i}]: a copia da extensao deveria ceder ao modulo`);
  });
}

// 3b) A marca vale como 1a <meta> do <head>, nao como 1o elemento: um <style> que a copia do modulo pos no inicio
// do <head> antes de a entrada em document_idle rodar nao reativa a extensao; outra meta antes (documento de usuario) sim.
for (const arq of ARQUIVOS) {
  CENARIOS[arq].forEach((c, i) => {
    const caixa = executar(arq, { ...c, modo: "cede", antes: "style" });
    assert.deepEqual(caixa.registro, [], `${arq} [cenario ${i}]: style antes da meta, a copia da extensao deveria ceder`);
    const usuario = executar(arq, { ...c, modo: "cede", antes: "meta-charset" });
    assert.ok(usuario.registro.length > 0, `${arq} [cenario ${i}]: meta do modulo depois de outra meta nao deveria desligar a extensao`);
  });
}

// 4) Copia do modulo (mundo da pagina): o que o modulo ja carregou nao e pedido; o resto segue, uma vez so.
{
  const carregados = [
    "js/sei-functions-pro.js",
    "js/lib/jmespath.min.js",
    "js/lib/purify.min.js",
    "js/lib/moment.min.js",
    "js/init_all.js",
    "js/init.js",
  ];
  const caixa = montar({ modo: "modulo", carregados, url: PROCESSO });
  caixa.rodar("init_all.js");
  caixa.rodar("init.js");
  caixa.esvaziar();
  const lista = pedidos(caixa.registro);
  for (const p of carregados) assert.ok(!lista.some((l) => l.endsWith(` ${p}`)), `modulo: ${p} ja carregado e foi pedido de novo`);
  const caminhos = lista.map((l) => l.slice(2));
  assert.deepEqual(caminhos, [...new Set(caminhos)], `modulo: pedido repetido entre init_all.js e init.js: ${caminhos.join(", ")}`);
  // o que nao esta carregado e pedido (o callback de arquivo ja carregado e conferido na secao 5)
  assert.ok(
    caminhos.includes("js/sei-pro.js") && caminhos.includes("js/sei-pro-ferramentaspdf.js"),
    "modulo: arquivos nao carregados deveriam ser pedidos",
  );
}

// 5) sproGetScript isolada: retorno com .done/.then nos tres caminhos; callback de caminho ja carregado; aridade.
{
  const ext = montar({ modo: "extensao" });
  ext.rodar("init_arvore.js");
  ext.registro.length = 0;
  const r1 = ext.ctx.sproGetScript("js/a.js");
  const r2 = ext.ctx.sproGetScript("js/a.js", () => {});
  assert.deepEqual(
    ext.registro,
    [`getScript/1 ${X}js/a.js`, `getScript/2 ${X}js/a.js`],
    "extensao: sempre pede, com a aridade da chamada antiga",
  );
  assert.equal(typeof r1.done, "function");
  assert.equal(typeof r2.then, "function");

  const mod = montar({ modo: "modulo", carregados: ["js/b.js"] });
  mod.rodar("init_arvore.js");
  mod.registro.length = 0;
  let chamado = 0;
  const r3 = mod.ctx.sproGetScript("js/b.js", () => chamado++);
  assert.equal(chamado, 1, "modulo: callback de caminho carregado deve rodar");
  assert.equal(typeof r3.done, "function");
  assert.equal(typeof r3.then, "function");
  const r4 = mod.ctx.sproGetScript("js/c.js");
  mod.ctx.sproGetScript("js/c.js", () => chamado++);
  assert.equal(pedidos(mod.registro).length, 1, "modulo: segundo pedido do mesmo caminho nao vai a rede");
  assert.equal(typeof r4.done, "function");
  mod.esvaziar();
  assert.equal(chamado, 2, "modulo: callback do segundo pedido roda quando o primeiro termina");
}

// 6) protecao-sessao.js em document_start: espera o 1o elemento de <head> para decidir.
{
  const base = {
    url: PROCESSO,
    local: SESSAO_LIGADA,
    referrer: "https://sei.exemplo.gov.br/sip/login.php",
    readyState: "loading" as const,
    headVazio: true,
  };
  // sem o modulo: decide quando o parser poe o 1o elemento (meta charset) e faz o de sempre
  const ext = montar({ ...base, modo: "extensao" });
  ext.rodar("protecao-sessao.js");
  assert.ok(!ext.registro.includes("localStorage.setItem seipro_sessaoInicio"), "ainda nao devia ter decidido");
  ext.analisarHead("meta-charset");
  assert.ok(ext.registro.includes("localStorage.setItem seipro_sessaoInicio"), "sem o modulo: marca o inicio da sessao");
  assert.ok(ext.registro.includes("window.addEventListener storage"), "sem o modulo: ouve o login em outra aba");
  assert.ok(ext.registro.includes("MutationObserver.disconnect"), "observador desligado");
  // com o modulo: a meta aparece como 1o elemento -> cede
  const cede = montar({ ...base, modo: "cede" });
  cede.rodar("protecao-sessao.js");
  cede.analisarHead("meta-modulo");
  assert.ok(!cede.registro.some((l) => /seipro_sessaoInicio|storage$|visibilitychange/.test(l)), "com o modulo: a copia da extensao cede");
  // sem MutationObserver/observador ainda sem aviso: o DOMContentLoaded decide
  const tarde = montar({ ...base, modo: "extensao" });
  tarde.rodar("protecao-sessao.js");
  tarde.disparar("document", "DOMContentLoaded");
  assert.ok(tarde.registro.includes("localStorage.setItem seipro_sessaoInicio"), "DOMContentLoaded decide no limite");
}

// 7) Copia do modulo numa pagina sem jQuery (documento_visualizar): init_pwd.js nao lanca
// "$ is not defined" e nao faz nada; com jQuery, a copia do modulo segue trabalhando.
for (const arq of ["init_pwd.js"] as const) {
  CENARIOS[arq].forEach((c, i) => {
    const caixa = montar({ ...c, modo: "modulo", semJquery: true });
    assert.doesNotThrow(() => {
      caixa.rodar(arq);
      caixa.esvaziar();
    }, `${arq} [cenario ${i}]: modo modulo sem jQuery lancou`);
    assert.deepEqual(caixa.registro, [], `${arq} [cenario ${i}]: modo modulo sem jQuery deveria ficar quieto`);
    const comJquery = executar(arq, { ...c, modo: "modulo" });
    assert.ok(comJquery.registro.length > 0, `${arq} [cenario ${i}]: modo modulo com jQuery deveria seguir trabalhando`);
  });
}

// 8) Nenhuma opcao ou base de dados entra pela URL (init_db.js apagado, D1). O css/sei-slim.css segue injetado por um
// bloco sem js, e o init_pwd.js recebe o jmespath (que vinha daquele bloco) no bloco dele.
{
  assert.ok(!existsSync(join(DIST_JS, "init_db.js")), "init_db.js deveria ter sido apagado");
  for (const arq of readdirSync(DIST_JS).filter((f) => f.endsWith(".js"))) {
    for (const termo of ["'set_option'", "'set_database'"]) {
      assert.ok(!fonte(arq).includes(termo), `${arq}: sobrou ${termo}`);
    }
  }
  const manifest = JSON.parse(readFileSync(resolve(RAIZ, "..", "dist", "manifest.json"), "utf8"));
  const blocos: { js?: string[]; css?: string[] }[] = manifest.content_scripts;
  assert.ok(
    blocos.some((b) => b.css?.includes("css/sei-slim.css") && !b.js),
    "manifest: falta o bloco so de css com css/sei-slim.css",
  );
  for (const b of blocos.filter((x) => x.js?.includes("js/init_pwd.js"))) {
    assert.ok(b.js!.includes("js/lib/jmespath.min.js"), "manifest: init_pwd.js sem o jmespath (verifyConfigValue daria sempre falso)");
  }
}

// 9) Carga da configuracao no init.js sem o sei-functions-pro.js (bloco do editor em sip-sei.ans.gov.br): nada lanca,
// e as chaves de OpenAI/Gemini nao vao para o localStorage do SEI; o que versoes anteriores gravaram e apagado em toda
// carga, mesmo com o chrome.storage vazio. Os perfis das Opcoes (chrome.storage) nao mudam.
{
  const src = fonte("init.js");
  const jmespath = readFileSync(join(DIST_JS, "lib", "jmespath.min.js"), "utf8");
  const perfis = ["openai", "gemini", "atividades"].map((baseTipo) => ({ baseTipo, conexaoTipo: "api", KEY_USER: "k", URL_API: "u" }));
  const funcoes = [
    "classBodyPro",
    "loadDataBaseProStorage",
    "loadScriptDataBasePro",
    "removeLocalStorageAtividades",
    "loadDataBaseApiAtividadesPro",
  ]
    .map((nome) => extrairFuncao(src, nome))
    .join("\n");
  for (const busca of ["?acao=editor_montar&infra_hash=x", "?acao=editor_montar&acao_pro=abc"]) {
    for (const dataValues of ["", JSON.stringify(perfis), "[]"]) {
      const gravadas: string[] = [];
      const removidas: string[] = [];
      const classes: string[] = [];
      const g: Qualquer = {
        localStorage: { setItem: (k: string) => gravadas.push(k), removeItem: (k: string) => removidas.push(k) },
        location: new URL(`https://sip-sei.ans.gov.br/controlador.php${busca}`),
        URLSearchParams,
        $: () => ({ addClass: (c: string) => classes.push(c) }),
      };
      g.window = g;
      g.self = g;
      const ctx = vm.createContext(g);
      vm.runInContext(jmespath, ctx);
      vm.runInContext(funcoes, ctx);
      const caso = `${busca} dataValues=${dataValues.slice(0, 12)}`;
      assert.doesNotThrow(() => {
        g.classBodyPro();
        g.loadDataBaseProStorage({ dataValues });
      }, caso);
      assert.deepEqual(classes, busca.includes("acao_pro") ? ["SeiPro_abc"] : [], caso);
      assert.deepEqual(gravadas.filter((k) => /openai|gemini/.test(k)), [], `${caso}: chave de IA gravada`);
      for (const k of ["configBasePro_openai", "configBasePro_gemini"]) assert.ok(removidas.includes(k), `${caso}: nao apagou ${k}`);
      const carrega = dataValues.includes("atividades") && !busca.includes("acao_pro");
      assert.deepEqual(gravadas, carrega ? ["configBasePro_atividades"] : [], caso);
    }
  }
}

console.log("verificar-legados: ok");
