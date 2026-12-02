import assert from "node:assert/strict";
import { CAMPOS_SENSIVEIS, semSensiveis } from "../src/shim/armazenamento";
import { configuracaoDoSrc } from "../src/shim/configuracao";
import { instalarShim } from "../src/shim/instalar";

// biome-ignore lint/suspicious/noExplicitAny: fakes de teste
type Qualquer = any;

class StorageFalso {
  mapa = new Map<string, string>();
  quebrar = false;
  get length() {
    return this.mapa.size;
  }
  key(i: number) {
    return Array.from(this.mapa.keys())[i] ?? null;
  }
  getItem(k: string) {
    return this.mapa.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    if (this.quebrar) throw new Error("QuotaExceededError");
    this.mapa.set(k, String(v));
  }
  removeItem(k: string) {
    this.mapa.delete(k);
  }
  clear() {
    this.mapa.clear();
  }
}

function criarAlvo(): Qualquer {
  const ouvintes: Record<string, Array<(e: unknown) => void>> = {};
  return {
    addEventListener(tipo: string, fn: (e: unknown) => void) {
      ouvintes[tipo] = [...(ouvintes[tipo] ?? []), fn];
    },
    dispatch(tipo: string, e: unknown) {
      for (const fn of ouvintes[tipo] ?? []) fn(e);
    },
  };
}

const manifesto = { name: "SEI Pro", version: "9.9.9" };
function montar() {
  const alvo = criarAlvo();
  const local = new StorageFalso();
  const sessao = new StorageFalso();
  instalarShim(alvo, { base: "/sei/modulos/seipro/", manifesto, local: local as Qualquer, sessao: sessao as Qualquer });
  return { alvo, local, sessao, chrome: alvo.chrome as Qualquer };
}

function capturarWarn(): { avisos: string[]; restaurar: () => void } {
  const original = console.warn;
  const avisos: string[] = [];
  console.warn = (...a: unknown[]) => void avisos.push(a.join(" "));
  return {
    avisos,
    restaurar: () => {
      console.warn = original;
    },
  };
}

const pc = <T>(fn: (cb: (r: T) => void) => void) => new Promise<T>((res) => fn(res));

/** Espera a condicao (a ponte entrega em outra tarefa). Conta voltas: outros testes dividem o processo. */
async function ate(cond: () => boolean, voltas = 2000): Promise<void> {
  for (let i = 0; !cond(); i++) {
    if (i >= voltas) throw new Error("tempo esgotado");
    await new Promise((r) => setTimeout(r, 1));
  }
}

async function main() {
  // --- regex e semSensiveis
  assert.equal(String(CAMPOS_SENSIVEIS), String(/^(KEY_USER|API_KEY)$|api[_-]?key|secret|(?<!de)senha|password|token(?!s)/i));
  assert.deepEqual(semSensiveis({ a: [{ KEY_USER: "x", ok: 1, n: { apiKey: 1, Senha: 2, b: 3 } }], token: "t" }), {
    a: [{ ok: 1, n: { b: 3 } }],
  });
  assert.equal(semSensiveis(5), 5);

  // --- runtime
  {
    const { alvo, chrome } = montar();
    assert.equal(chrome.runtime.getURL("js/x.js"), "/sei/modulos/seipro/ext/js/x.js");
    assert.equal(chrome.runtime.getURL("/js/x.js"), "/sei/modulos/seipro/ext/js/x.js");
    assert.equal(chrome.runtime.getManifest(), manifesto);
    assert.equal(chrome.runtime.id, "seipro-modulo");
    assert.equal(alvo.browser, alvo.chrome);
    assert.equal(chrome.runtime.lastError, undefined);
  }

  // --- alvo com extensao real: nada muda
  {
    const real = { runtime: { id: "real" } };
    const alvo: Qualquer = { chrome: real, addEventListener() {} };
    instalarShim(alvo, { base: "/b/", manifesto, local: new StorageFalso() as Qualquer, sessao: new StorageFalso() as Qualquer });
    assert.equal(alvo.chrome, real);
    assert.equal(alvo.chrome.runtime.id, "real");
    assert.equal(alvo.browser, undefined);
    assert.equal(alvo.chrome.storage, undefined);
  }

  // --- window.chrome parcial (pagina comum) e preservado e completado
  {
    const loadTimes = () => 1;
    const alvo: Qualquer = { chrome: { loadTimes }, addEventListener() {} };
    instalarShim(alvo, { base: "/b/", manifesto, local: new StorageFalso() as Qualquer, sessao: new StorageFalso() as Qualquer });
    assert.equal(alvo.chrome.loadTimes, loadTimes);
    assert.equal(alvo.chrome.runtime.id, "seipro-modulo");
    assert.equal(alvo.browser, alvo.chrome);
  }

  // --- storage.get: formas de chave, callback e promessa
  {
    const { chrome } = montar();
    const st = chrome.storage.local;
    await st.set({ a: 1, b: { x: [1, 2] } });
    assert.deepEqual(await st.get("a"), { a: 1 });
    assert.deepEqual(await st.get(["a", "b"]), { a: 1, b: { x: [1, 2] } });
    assert.deepEqual(await st.get({ a: 9, c: 7 }), { a: 1, c: 7 });
    assert.deepEqual(await st.get(null), { a: 1, b: { x: [1, 2] } });
    assert.deepEqual(await st.get("inexistente"), {});
    assert.deepEqual(await pc((cb) => st.get("a", cb)), { a: 1 });
    assert.deepEqual(await pc((cb) => st.get(["a"], cb)), { a: 1 });
    assert.deepEqual(await pc((cb) => st.get({ z: 3 }, cb)), { z: 3 });
    assert.deepEqual(await pc((cb) => st.get(cb)), { a: 1, b: { x: [1, 2] } });
    assert.equal(await pc((cb) => st.set({ q: 1 }, () => cb("feito"))), "feito");
    // copia: alterar o retorno nao altera o armazenado
    const r = await st.get("b");
    r.b.x.push(99);
    assert.deepEqual((await st.get("b")).b.x, [1, 2]);
    // areas separadas
    assert.deepEqual(await chrome.storage.sync.get("a"), {});
    assert.equal(chrome.storage.local.getBytesInUse === undefined, false);
    assert.equal(await st.getBytesInUse(null), 0);
  }

  // --- persistencia no Storage e remove/clear so no prefixo
  {
    const { chrome, local, sessao } = montar();
    local.setItem("outra", "1");
    await chrome.storage.local.set({ k: "v" });
    await chrome.storage.sync.set({ k: "s" });
    await chrome.storage.session.set({ k: "ss" });
    assert.equal(local.getItem("seipro-modulo/local/k"), '"v"');
    assert.equal(local.getItem("seipro-modulo/sync/k"), '"s"');
    assert.equal(sessao.getItem("seipro-modulo/session/k"), '"ss"');
    assert.equal(local.getItem("seipro-modulo/session/k"), null);
    await chrome.storage.local.remove("k");
    assert.equal(local.getItem("seipro-modulo/local/k"), null);
    assert.deepEqual(await chrome.storage.local.get("k"), {});
    await chrome.storage.local.set({ a: 1, b: 2 });
    await chrome.storage.local.clear();
    assert.deepEqual(await chrome.storage.local.get(null), {});
    assert.equal(local.getItem("outra"), "1");
    assert.equal(local.getItem("seipro-modulo/sync/k"), '"s"');
    // lido de Storage preexistente (nova pagina)
    local.setItem("seipro-modulo/local/pre", "[1]");
    assert.deepEqual(await chrome.storage.local.get(null), { pre: [1] });
    // remove com array
    await chrome.storage.local.set({ r1: 1, r2: 2 });
    await chrome.storage.local.remove(["r1", "r2"]);
    assert.deepEqual(await chrome.storage.local.get(["r1", "r2"]), {});
  }

  // --- onChanged (global e por area) e evento storage de outra aba
  {
    const { alvo, chrome } = montar();
    const globais: unknown[][] = [];
    const daArea: unknown[][] = [];
    const g = (...a: unknown[]) => void globais.push(a);
    const l = (...a: unknown[]) => void daArea.push(a);
    chrome.storage.onChanged.addListener(g);
    chrome.storage.local.onChanged.addListener(l);
    assert.equal(chrome.storage.onChanged.hasListener(g), true);
    await chrome.storage.local.set({ k: 1 });
    assert.deepEqual(globais[0], [{ k: { newValue: 1 } }, "local"]);
    assert.deepEqual(daArea[0], [{ k: { newValue: 1 } }]);
    await chrome.storage.local.set({ k: 2 });
    assert.deepEqual(globais[1], [{ k: { oldValue: 1, newValue: 2 } }, "local"]);
    await chrome.storage.local.remove("k");
    assert.deepEqual(globais[2], [{ k: { oldValue: 2 } }, "local"]);
    // outra aba
    alvo.dispatch("storage", { key: "seipro-modulo/sync/k", oldValue: '"a"', newValue: '"b"' });
    assert.equal(globais.length, 3); // assincrono: ainda nao disparou
    await Promise.resolve();
    assert.deepEqual(globais[3], [{ k: { oldValue: "a", newValue: "b" } }, "sync"]);
    assert.equal(daArea.length, 3); // area local nao foi notificada
    assert.deepEqual(await chrome.storage.sync.get("k"), { k: "b" });
    alvo.dispatch("storage", { key: "outra", oldValue: null, newValue: "1" });
    await Promise.resolve();
    assert.equal(globais.length, 4);
    chrome.storage.onChanged.removeListener(g);
    assert.equal(chrome.storage.onChanged.hasListener(g), false);
    await chrome.storage.local.set({ k: 3 });
    assert.equal(globais.length, 4);
    // ouvinte que lanca nao quebra o set
    const erro = console.error;
    console.error = () => {};
    chrome.storage.local.onChanged.addListener(() => {
      throw new Error("x");
    });
    await chrome.storage.local.set({ k: 4 });
    console.error = erro;
  }

  // --- campos sensiveis: memoria completa, Storage sem eles
  {
    const { chrome, local } = montar();
    await chrome.storage.local.set({ dataValues: [{ KEY_USER: "x", configGeral: { a: 1 } }], API_KEY: "z" });
    const bruto = Array.from(local.mapa.values()).join("|");
    assert.equal(bruto.includes('"x"'), false);
    assert.equal(bruto.includes("KEY_USER"), false);
    assert.equal(bruto.includes("configGeral"), true);
    assert.equal(local.getItem("seipro-modulo/local/API_KEY"), null);
    const r = await chrome.storage.local.get(["dataValues", "API_KEY"]);
    assert.equal(r.dataValues[0].KEY_USER, "x");
    assert.equal(r.API_KEY, "z");
  }

  // --- dataValues como STRING JSON (formato real da extensao) e recarga
  {
    const { chrome, local, sessao } = montar();
    const original = JSON.stringify([{ KEY_USER: "x", configGeral: { a: 1 } }]);
    await chrome.storage.sync.set({ dataValues: original });
    const bruto = local.getItem("seipro-modulo/sync/dataValues") ?? "";
    assert.equal(bruto.includes("KEY_USER"), false);
    assert.equal(bruto.includes('\\"x\\"'), false);
    assert.equal(bruto.includes("configGeral"), true);
    assert.equal((await chrome.storage.sync.get("dataValues")).dataValues, original);
    // segunda instancia sobre o mesmo Storage (recarga da pagina)
    const alvo2 = criarAlvo();
    instalarShim(alvo2, { base: "/b/", manifesto, local: local as Qualquer, sessao: sessao as Qualquer });
    const recarregado = (await alvo2.chrome.storage.sync.get("dataValues")).dataValues;
    assert.equal(recarregado.includes("KEY_USER"), false);
    assert.equal(recarregado.includes("configGeral"), true);
    // strings comuns ou JSON invalido ficam intactas
    assert.equal(semSensiveis("texto"), "texto");
    assert.equal(semSensiveis("{quebrado"), "{quebrado");
    // nomes: sobrevivem / nao sobrevivem
    await chrome.storage.local.set({
      v: { desenhar: 1, tokensUsados: 2, novaSenha: 3, tokenColetaHistorico: 4, apiKey: 5, KEY_USER: 6 },
    });
    const gravado = JSON.parse(local.getItem("seipro-modulo/local/v") ?? "{}");
    assert.deepEqual(gravado, { desenhar: 1, tokensUsados: 2 });
  }

  // --- callbacks e ouvintes sao assincronos; excecao no callback nao vaza
  {
    const { chrome } = montar();
    let rodou = false;
    chrome.storage.local.get("a", () => {
      rodou = true;
    });
    assert.equal(rodou, false);
    await Promise.resolve();
    assert.equal(rodou, true);
    const ouvidos: unknown[] = [];
    chrome.storage.onChanged.addListener((m: unknown) => void ouvidos.push(m));
    chrome.storage.local.set({ z: 1 });
    assert.equal(ouvidos.length, 0);
    await Promise.resolve();
    assert.equal(ouvidos.length, 1);
    const erro = console.error;
    const erros: unknown[] = [];
    console.error = (...a: unknown[]) => void erros.push(a);
    assert.doesNotThrow(() => {
      chrome.storage.local.get("z", () => {
        throw new Error("boom");
      });
    });
    await new Promise((r) => setTimeout(r, 0));
    console.error = erro;
    assert.equal(erros.length, 1);
    assert.equal(chrome.runtime.lastError, undefined);
  }

  // --- Storage que lanca no setItem
  {
    const { chrome, local } = montar();
    const cap = capturarWarn();
    local.quebrar = true;
    const visto: Array<string | undefined> = [];
    const aposCallback = await pc<string | undefined>((res) => {
      chrome.storage.local.set({ k: 1 }, () => {
        visto.push(chrome.runtime.lastError?.message);
        res(chrome.runtime.lastError?.message);
      });
    });
    assert.match(aposCallback ?? "", /QuotaExceeded/);
    assert.equal(chrome.runtime.lastError, undefined); // so durante o callback
    await assert.rejects(chrome.storage.local.set({ k: 2 }), /QuotaExceeded/);
    await chrome.storage.sync.set({ k: 3 }).catch(() => {});
    cap.restaurar();
    assert.equal(cap.avisos.length, 1); // uma vez so
    // a pagina segue funcionando com os valores em memoria
    assert.deepEqual(await chrome.storage.local.get("k"), { k: 2 });
    // callback de sucesso nao ve lastError
    local.quebrar = false;
    assert.equal(await pc((res) => chrome.storage.local.set({ k: 5 }, () => res(chrome.runtime.lastError))), undefined);
  }

  // --- sendMessage / connect sem ninguem que atenda (ponte ligada: o alvo e o proprio topo)
  {
    const { alvo, chrome } = montar();
    assert.ok(alvo.__seiproPonte, "o topo cria a central");
    const cap = capturarWarn();
    assert.equal(await chrome.runtime.sendMessage({ tipo: "abrirPainel" }), undefined);
    await chrome.runtime.sendMessage({ tipo: "abrirPainel" });
    await chrome.runtime.sendMessage({ tipo: "outro" });
    assert.equal(await pc((cb) => chrome.runtime.sendMessage({ tipo: "cb" }, cb)), undefined);
    assert.equal(
      chrome.runtime.sendMessage({ tipo: "cb" }, () => {}),
      undefined,
    ); // com callback, como no Chrome
    cap.restaurar();
    assert.equal(cap.avisos.filter((a) => a.includes("abrirPainel")).length, 1);
    assert.equal(cap.avisos.length, 3);
    const capPorta = capturarWarn();
    const quedas: Array<string | undefined> = [];
    const porta = chrome.runtime.connect({ name: "x" });
    porta.onDisconnect.addListener(() => void quedas.push(chrome.runtime.lastError?.message));
    chrome.runtime.connect({ name: "x" });
    porta.postMessage({ a: 1 });
    porta.postMessage({ rpc: "pedido", id: 1, op: "listar" });
    porta.postMessage({ rpc: "pedido", id: 2, op: "listar" });
    porta.postMessage({ tipo: "ola" });
    porta.onMessage.addListener(() => {});
    assert.equal(porta.name, "x");
    const vazia = chrome.runtime.connect();
    assert.equal(vazia.name, "");
    assert.deepEqual(quedas, []); // a queda "sem receptor" e assincrona
    await ate(() => capPorta.avisos.length === 5);
    capPorta.restaurar();
    // uma linha por canal e uma por canal+op/tipo (o insumo do que ainda falta)
    assert.deepEqual(capPorta.avisos, [
      'seipro-modulo: runtime.connect("x") sem receptor',
      'seipro-modulo: porta "x" postMessage("?") sem receptor',
      'seipro-modulo: porta "x" postMessage("listar") sem receptor',
      'seipro-modulo: porta "x" postMessage("ola") sem receptor',
      'seipro-modulo: runtime.connect("") sem receptor',
    ]);
    assert.deepEqual(quedas, ["Could not establish connection. Receiving end does not exist."]);
    assert.equal(chrome.runtime.lastError, undefined);
    porta.disconnect(); // ja caida: nada
    assert.throws(() => porta.postMessage(1), /disconnected port/);
    // stubs e ponte usados pelos content scripts
    chrome.runtime.onMessage.addListener(() => {});
    chrome.runtime.onConnect.addListener(() => {});
    assert.deepEqual(await chrome.windows.getCurrent(), { id: 1 });
    assert.deepEqual(await pc((cb) => chrome.windows.getCurrent({}, cb)), { id: 1 });
    assert.equal(await chrome.tabs.getCurrent(), undefined); // pagina, como no content script
    assert.equal(await pc((cb) => chrome.tabs.getCurrent(cb)), undefined);
    assert.equal(await chrome.permissions.contains({ origins: ["https://x/*"] }), false);
    assert.equal(await chrome.permissions.request({ permissions: ["downloads"] }), false);
    // idle: o carimbo de atividade substitui o chrome.idle; com callback, como o chrome.*
    assert.equal(await chrome.permissions.request({ permissions: ["idle"] }), true);
    assert.equal(await pc((cb) => chrome.permissions.contains({ permissions: ["idle"] }, cb)), true);
    assert.deepEqual(await chrome.alarms.getAll(), []);
    await chrome.alarms.create("a", { periodInMinutes: 1 });
    await chrome.alarms.clear("a");
    assert.equal(await chrome.notifications.create({}), "");
    assert.equal(await chrome.runtime.openOptionsPage(), undefined); // sem window.open no fake: nao lanca
  }

  // --- openOptionsPage: janela com nome fixo, para reaproveitar a aba de opcoes ja aberta
  {
    const { alvo, chrome } = montar();
    const abertas: unknown[][] = [];
    alvo.open = (...a: unknown[]) => void abertas.push(a);
    await chrome.runtime.openOptionsPage();
    await pc((cb) => chrome.runtime.openOptionsPage(cb));
    assert.deepEqual(abertas, [
      ["/sei/modulos/seipro/ext/html/options.html", "seiProOpcoes"],
      ["/sei/modulos/seipro/ext/html/options.html", "seiProOpcoes"],
    ]);
    alvo.dispatch("pagehide", { persisted: false });
  }

  // --- quadro sem acesso ao topo (outra origem): inerte, como na fase 1
  {
    const alvo = criarAlvo();
    alvo.top = {
      get __seiproPonte() {
        throw new Error("SecurityError");
      },
    };
    instalarShim(alvo, { base: "/b/", manifesto, local: new StorageFalso() as Qualquer, sessao: new StorageFalso() as Qualquer });
    const chrome = alvo.chrome as Qualquer;
    const capPorta = capturarWarn();
    const porta = chrome.runtime.connect({ name: "x" });
    chrome.runtime.connect({ name: "x" });
    porta.postMessage({ a: 1 });
    porta.postMessage({ rpc: "pedido", id: 1, op: "listar" });
    porta.postMessage({ tipo: "ola" });
    porta.disconnect();
    assert.equal(chrome.runtime.connect().name, "");
    assert.equal(await chrome.runtime.sendMessage({ tipo: "t" }), undefined);
    capPorta.restaurar();
    assert.deepEqual(capPorta.avisos, [
      'seipro-modulo: runtime.connect("x") sem destino (sem extensao)',
      'seipro-modulo: porta "x" postMessage("?") sem destino (sem extensao)',
      'seipro-modulo: porta "x" postMessage("listar") sem destino (sem extensao)',
      'seipro-modulo: porta "x" postMessage("ola") sem destino (sem extensao)',
      'seipro-modulo: runtime.connect("") sem destino (sem extensao)',
      'seipro-modulo: runtime.sendMessage("t") sem efeito (sem extensao)',
    ]);
    assert.deepEqual(await chrome.windows.getCurrent(), { id: -1 });
    assert.equal(await chrome.tabs.getCurrent(), undefined);
    // iframe cujo topo nao tem central (topo sem o shim): tambem inerte
    const semCentral = criarAlvo();
    semCentral.top = {};
    instalarShim(semCentral, { base: "/b/", manifesto, local: new StorageFalso() as Qualquer, sessao: new StorageFalso() as Qualquer });
    assert.deepEqual(await semCentral.chrome.windows.getCurrent(), { id: -1 });
  }

  // --- pagina no topo conecta; app em iframe (sob <base>ext/) aceita como conexaoDaAba.ts
  {
    const base = "/sei/modulos/seipro/";
    const topo = criarAlvo();
    topo.location = { href: "https://sei.gov/sei/controlador.php?acao=procedimento_controlar", pathname: "/sei/controlador.php" };
    instalarShim(topo, { base, manifesto, local: new StorageFalso() as Qualquer, sessao: new StorageFalso() as Qualquer });
    const app = criarAlvo();
    app.top = topo;
    app.location = { href: `https://sei.gov${base}ext/html/favoritos.html`, pathname: `${base}ext/html/favoritos.html` };
    instalarShim(app, { base, manifesto, local: new StorageFalso() as Qualquer, sessao: new StorageFalso() as Qualquer });
    assert.equal(app.__seiproPonte, undefined); // so o topo guarda a central
    const minhaAba = await app.chrome.tabs.getCurrent();
    assert.equal(minhaAba.id, topo.__seiproPonte.aba.id);
    assert.equal(minhaAba.windowId, 1);
    const recebidas: Qualquer[] = [];
    app.chrome.runtime.onConnect.addListener((p: Qualquer) => {
      if (p.name !== "favoritos" || p.sender?.tab?.id !== minhaAba.id || p.sender?.frameId !== 0) return p.disconnect();
      recebidas.push(p);
      p.onMessage.addListener((m: Qualquer) => p.postMessage({ rpc: "resposta", id: m.id, ok: true, valor: "oi" }));
    });
    const porta = topo.chrome.runtime.connect({ name: "favoritos" });
    const respostas: unknown[] = [];
    porta.onMessage.addListener((m: unknown) => void respostas.push(m));
    porta.postMessage({ rpc: "pedido", id: 1, op: "ola" });
    await ate(() => respostas.length === 1);
    assert.deepEqual(respostas[0], { rpc: "resposta", id: 1, ok: true, valor: "oi" });
    assert.equal(recebidas[0].sender.url, "https://sei.gov/sei/controlador.php?acao=procedimento_controlar");
    // o app manda mensagem; a pagina nao e destino de sendMessage (como content script), entao sem destino
    const cap = capturarWarn();
    assert.equal(await app.chrome.runtime.sendMessage({ tipo: "abrirPainel" }), undefined);
    cap.restaurar();
    assert.equal(cap.avisos.length, 1);
    // o topo troca de documento: o app (que morre junto) sai e a porta cai
    let caiu = 0;
    porta.onDisconnect.addListener(() => void caiu++);
    app.dispatch("pagehide", { persisted: false });
    await ate(() => caiu === 1);
    topo.dispatch("pagehide", { persisted: false });
  }

  // --- entre abas: a pagina do SEI numa aba conecta e o app de topo de outra aba (Ferramentas de PDF) recebe,
  // pelo BroadcastChannel da propria janela
  {
    const base = "/sei/modulos/seipro/";
    const abertos: BroadcastChannel[] = [];
    class Canal extends BroadcastChannel {
      constructor(nome: string) {
        super(nome);
        abertos.push(this);
      }
    }
    const sei = criarAlvo();
    sei.BroadcastChannel = Canal;
    sei.location = { href: "https://sei.gov/sei/controlador.php?acao=arvore_visualizar", pathname: "/sei/controlador.php" };
    instalarShim(sei, { base, manifesto, local: new StorageFalso() as Qualquer, sessao: new StorageFalso() as Qualquer });
    const pdf = criarAlvo();
    pdf.BroadcastChannel = Canal;
    pdf.location = { href: `https://sei.gov${base}ext/html/ferramentas.html`, pathname: `${base}ext/html/ferramentas.html` };
    instalarShim(pdf, { base, manifesto, local: new StorageFalso() as Qualquer, sessao: new StorageFalso() as Qualquer });
    assert.equal(abertos.length, 2);
    const ditos: Qualquer[] = [];
    pdf.chrome.runtime.onConnect.addListener((p: Qualquer) => {
      if (p.name !== "seipro-ferramentas-pdf") return;
      p.onMessage.addListener((m: Qualquer) => void ditos.push({ m, aba: p.sender?.tab?.id }));
    });
    await new Promise((r) => setTimeout(r, 50)); // a presenca do app corre pelo canal
    const porta = sei.chrome.runtime.connect({ name: "seipro-ferramentas-pdf" });
    porta.postMessage({ canal: "seipro-ferramentas-pdf", tipo: "ola" });
    await ate(() => ditos.length === 1);
    assert.equal(ditos[0].aba, sei.__seiproPonte.aba.id);
    assert.notEqual(sei.__seiproPonte.aba.id, pdf.__seiproPonte.aba.id);
    sei.dispatch("pagehide", { persisted: false });
    pdf.dispatch("pagehide", { persisted: false });
    for (const c of abertos) c.close();
  }

  // --- namespace na sessao ('new_extension'), como getPathExtensionPro() de init_all.js grava.
  // No modo modulo o sei-functions-pro.js roda ANTES do init_all.js (ordem do manifesto) e le URL_SPRO da
  // sessao; na 1a pagina da aba ela estava vazia e os icones da barra saiam como "undefinedicons/...".
  {
    const m = { name: "SEI Pro", short_name: "SEI Pro Lab", version: "9.9.9", homepage_url: "https://h", icons: { 16: "i.png" } };
    const alvo = criarAlvo();
    const sessao = new StorageFalso();
    sessao.setItem("new_extension", JSON.stringify({ URL_SPRO: "chrome-extension://outra/" }));
    instalarShim(alvo, { base: "/sei/modulos/seipro", manifesto: m, local: new StorageFalso() as Qualquer, sessao: sessao as Qualquer });
    assert.deepEqual(JSON.parse(sessao.getItem("new_extension") ?? "null"), {
      URL_SPRO: "/sei/modulos/seipro/ext/",
      NAMESPACE_SPRO: "SEI Pro Lab",
      URLPAGES_SPRO: "https://h",
      VERSION_SPRO: "9.9.9",
      ICON_SPRO: { 16: "i.png" },
    });
    // URL_SPRO = getURL('js/sei-pro.js') sem 'js/sei-pro.js', a mesma conta de pathExtensionSEIPro()
    assert.equal(alvo.chrome.runtime.getURL("js/sei-pro.js").replace("js/sei-pro.js", ""), "/sei/modulos/seipro/ext/");
    // extensao antiga (SPro) usa outra chave, que o _P() nao le; sessao quebrada nao derruba o shim
    const antiga = new StorageFalso();
    instalarShim(criarAlvo(), {
      base: "/b/",
      manifesto: { short_name: "SPro" },
      local: new StorageFalso() as Qualquer,
      sessao: antiga as Qualquer,
    });
    assert.equal(antiga.getItem("new_extension"), null);
    assert.equal(JSON.parse(antiga.getItem("old_extension") ?? "null").URL_SPRO, "/b/ext/");
    const quebrada = new StorageFalso();
    quebrada.quebrar = true;
    const a3 = criarAlvo();
    instalarShim(a3, { base: "/b/", manifesto: m, local: new StorageFalso() as Qualquer, sessao: quebrada as Qualquer });
    assert.equal(a3.chrome.runtime.id, "seipro-modulo");
  }
}

// sem SEIPRO_MODULO (paginas ext/html) a base sai do src do shim: <base>compat/chrome-shim.js
{
  const cfg = configuracaoDoSrc("https://sei.exemplo.gov.br/sei/modulos/seipro/compat/chrome-shim.js?v1", "9.9.9");
  assert.deepEqual(cfg, { versao: "9.9.9", base: "/sei/modulos/seipro/", carregados: [] });
}

await main();
