/**
 * Ponte entre os quadros de uma aba (shim): central no topo + um quadro por documento.
 * MessageChannel real do Node e janelas falsas. Cada caso fecha os seus quadros (pagehide) no fim:
 * porta esquecida aberta segura o processo, entao vazamento aparece como teste que nao termina.
 */
import assert from "node:assert/strict";
import { criarCentral } from "../src/shim/ponte/central";
import { ligarQuadro } from "../src/shim/ponte/quadro";
import type { Central, Papel, Port, Remetente } from "../src/shim/ponte/tipos";

// biome-ignore lint/suspicious/noExplicitAny: fakes de teste
type Qualquer = any;

class StorageFalso {
  mapa = new Map<string, string>();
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
    this.mapa.set(k, String(v));
  }
  removeItem(k: string) {
    this.mapa.delete(k);
  }
  clear() {
    this.mapa.clear();
  }
}

class JanelaFalsa {
  closed = false;
  document = {};
  private ouvintes = new Map<string, Set<(e: { persisted?: boolean }) => void>>();
  addEventListener(tipo: string, fn: (e: { persisted?: boolean }) => void) {
    if (!this.ouvintes.has(tipo)) this.ouvintes.set(tipo, new Set());
    this.ouvintes.get(tipo)?.add(fn);
  }
  removeEventListener(tipo: string, fn: (e: { persisted?: boolean }) => void) {
    this.ouvintes.get(tipo)?.delete(fn);
  }
  disparar(tipo: string, e: { persisted?: boolean } = {}) {
    for (const fn of [...(this.ouvintes.get(tipo) ?? [])]) fn({ ...e });
  }
}

/**
 * Espera a condicao (as portas entregam em outra tarefa). Conta voltas, nao milissegundos: no verificar.ts os
 * outros arquivos de teste rodam no mesmo processo e podem prender o laco de eventos por mais de um segundo.
 */
async function ate(cond: () => boolean, rotulo: string, voltas = 2000): Promise<void> {
  for (let i = 0; !cond(); i++) {
    if (i >= voltas) throw new Error(`tempo esgotado: ${rotulo}`);
    await new Promise((r) => setTimeout(r, 1));
  }
}
/** Deixa passar algumas tarefas (para afirmar que algo NAO aconteceu). */
const folga = () => new Promise((r) => setTimeout(r, 30));

interface Aba {
  central: Central;
  quadro(papel: Papel, o?: { topo?: boolean; url?: string }): { janela: JanelaFalsa; api: ReturnType<typeof ligarQuadro> };
  fechar(): void;
  erro: { atual: { message: string } | undefined };
}

function montarAba(sessao: Storage = new StorageFalso() as Qualquer): Aba {
  const central = criarCentral({ sessao });
  const janelas: JanelaFalsa[] = [];
  const erro = { atual: undefined as { message: string } | undefined };
  return {
    central,
    erro,
    quadro(papel, o = {}) {
      const janela = new JanelaFalsa();
      janelas.push(janela);
      const api = ligarQuadro({ janela, central, papel, url: o.url ?? `https://sei/${papel}`, topo: o.topo ?? false, erro });
      return { janela, api };
    },
    fechar() {
      for (const j of janelas) j.disparar("pagehide", { persisted: false });
    },
  };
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

const casos: Array<[string, () => Promise<void>]> = [];
const caso = (nome: string, fn: () => Promise<void>) => void casos.push([nome, fn]);

caso("entrega só a apps", async () => {
  const aba = montarAba();
  const pagina = aba.quadro("pagina", { topo: true });
  const apps = [aba.quadro("app"), aba.quadro("app")];
  const outraPagina = aba.quadro("pagina");
  const recebidos: string[] = [];
  apps[0].api.onConnect.addListener(() => void recebidos.push("app0"));
  apps[1].api.onConnect.addListener(() => void recebidos.push("app1"));
  outraPagina.api.onConnect.addListener(() => void recebidos.push("pagina"));
  pagina.api.connect({ name: "canal" });
  await ate(() => recebidos.length === 2, "dois apps");
  await folga();
  assert.deepEqual(recebidos.sort(), ["app0", "app1"]);
  aba.fechar();
});

caso("não entrega ao próprio quadro", async () => {
  const aba = montarAba();
  const a = aba.quadro("app", { topo: true });
  const b = aba.quadro("app");
  const recebidos: string[] = [];
  a.api.onConnect.addListener(() => void recebidos.push("a"));
  b.api.onConnect.addListener(() => void recebidos.push("b"));
  a.api.connect({ name: "c" });
  await ate(() => recebidos.length === 1, "b recebe");
  await folga();
  assert.deepEqual(recebidos, ["b"]);
  aba.fechar();
});

caso("sender correto", async () => {
  const aba = montarAba();
  const topo = aba.quadro("pagina", { topo: true, url: "https://sei/controlador.php?acao=x" });
  const iframe = aba.quadro("pagina", { url: "https://sei/arvore" });
  const app = aba.quadro("app");
  const portas: Port[] = [];
  app.api.onConnect.addListener((p) => void portas.push(p));
  const daPagina = topo.api.connect({ name: "n" });
  assert.equal(daPagina.name, "n");
  assert.equal(daPagina.sender, undefined);
  await ate(() => portas.length === 1, "porta do topo");
  const s = portas[0].sender as Remetente;
  assert.equal(portas[0].name, "n");
  assert.equal(s.tab.id, aba.central.aba.id);
  assert.equal(s.tab.windowId, aba.central.aba.windowId);
  assert.equal(s.frameId, 0);
  assert.equal(s.url, "https://sei/controlador.php?acao=x");
  assert.equal(s.id, "seipro-modulo");
  // quadro interno: frameId > 0 e estavel
  iframe.api.connect({ name: "n" });
  iframe.api.connect({ name: "n" });
  await ate(() => portas.length === 3, "portas do iframe");
  const f1 = (portas[1].sender as Remetente).frameId;
  assert.ok(f1 > 0);
  assert.equal((portas[2].sender as Remetente).frameId, f1);
  assert.equal((portas[1].sender as Remetente).url, "https://sei/arvore");
  aba.fechar();
});

caso("mensagens nos dois sentidos", async () => {
  const aba = montarAba();
  const pagina = aba.quadro("pagina", { topo: true });
  const app = aba.quadro("app");
  const noApp: unknown[] = [];
  const naPagina: unknown[] = [];
  let doApp: Port | undefined;
  app.api.onConnect.addListener((p) => {
    doApp = p;
    p.onMessage.addListener((m, porta) => {
      noApp.push(m);
      assert.equal(porta, p);
      p.postMessage({ eco: m });
    });
  });
  const porta = pagina.api.connect({ name: "c" });
  porta.onMessage.addListener((m) => void naPagina.push(m));
  // enviada antes da entrega: chega mesmo assim, na ordem
  porta.postMessage({ rpc: "pedido", id: 1 });
  porta.postMessage({ rpc: "pedido", id: 2 });
  await ate(() => naPagina.length === 2, "ecos");
  assert.deepEqual(noApp, [
    { rpc: "pedido", id: 1 },
    { rpc: "pedido", id: 2 },
  ]);
  assert.deepEqual(naPagina, [{ eco: { rpc: "pedido", id: 1 } }, { eco: { rpc: "pedido", id: 2 } }]);
  // copia: mexer no objeto enviado nao muda o recebido
  const obj = { lista: [1] };
  porta.postMessage(obj);
  obj.lista.push(2);
  await ate(() => noApp.length === 3, "copia");
  assert.deepEqual(noApp[2], { lista: [1] });
  // nao clonavel lanca no postMessage, como no Chrome
  assert.throws(() => porta.postMessage({ f() {} }));
  assert.ok(doApp);
  aba.fechar();
});

caso("disconnect avisa o outro lado", async () => {
  const aba = montarAba();
  const pagina = aba.quadro("pagina", { topo: true });
  const app = aba.quadro("app");
  const doApp: Port[] = [];
  let caiuNoApp = 0;
  app.api.onConnect.addListener((p) => {
    doApp.push(p);
    p.onDisconnect.addListener(() => void caiuNoApp++);
  });
  // pagina desconecta -> app sabe
  const p1 = pagina.api.connect({ name: "c" });
  let caiuNaPagina1 = 0;
  p1.onDisconnect.addListener(() => void caiuNaPagina1++);
  await ate(() => doApp.length === 1, "entrega 1");
  p1.disconnect();
  await ate(() => caiuNoApp === 1, "app ouviu o disconnect");
  assert.equal(caiuNaPagina1, 0); // quem desconecta nao recebe o proprio onDisconnect
  assert.throws(() => p1.postMessage(1), /disconnected port/);
  assert.throws(() => doApp[0].postMessage(1), /disconnected port/);
  // app desconecta (recusa) -> pagina sabe, sem lastError
  const p2 = pagina.api.connect({ name: "c" });
  let erroNaQueda: unknown = "nao rodou";
  p2.onDisconnect.addListener((porta) => {
    assert.equal(porta, p2);
    erroNaQueda = aba.erro.atual;
  });
  await ate(() => doApp.length === 2, "entrega 2");
  doApp[1].disconnect();
  await ate(() => erroNaQueda !== "nao rodou", "pagina ouviu o disconnect");
  assert.equal(erroNaQueda, undefined);
  assert.equal(caiuNoApp, 1);
  doApp[1].disconnect(); // segunda vez: nada
  aba.fechar();
});

caso("saída do quadro desconecta", async () => {
  const aba = montarAba();
  const pagina = aba.quadro("pagina", { topo: true });
  const app = aba.quadro("app");
  let recebeu = 0;
  app.api.onConnect.addListener(() => void recebeu++);
  const porta = pagina.api.connect({ name: "c" });
  let caiu = 0;
  let erroNaSaida: unknown = "nao rodou";
  porta.onDisconnect.addListener(() => {
    caiu++;
    erroNaSaida = aba.erro.atual;
  });
  await ate(() => recebeu === 1, "entrega");
  await folga(); // o "aceita" do app chega a central
  app.janela.disparar("pagehide", { persisted: false });
  await ate(() => caiu === 1, "pagina ouviu a saida do app");
  assert.equal(erroNaSaida, undefined); // o app tinha aceitado: queda comum, sem lastError
  // depois de sair, o app nao recebe mais nada
  let caiu2 = 0;
  const cap = capturarWarn();
  const p2 = pagina.api.connect({ name: "c" });
  p2.onDisconnect.addListener(() => void caiu2++);
  await ate(() => caiu2 === 1, "sem receptor apos a saida");
  cap.restaurar();
  assert.deepEqual(cap.avisos, ['seipro-modulo: runtime.connect("c") sem destino (sem extensao)']);
  assert.equal(recebeu, 1);

  // o outro sentido: a pagina sai e o app sabe
  const app2 = aba.quadro("app");
  let quedaNoApp = 0;
  app2.api.onConnect.addListener((p) => p.onDisconnect.addListener(() => void quedaNoApp++));
  const outraPagina = aba.quadro("pagina");
  outraPagina.api.connect({ name: "c" });
  await folga();
  outraPagina.janela.disparar("pagehide", { persisted: false });
  await ate(() => quedaNoApp === 1, "app ouviu a saida da pagina");

  // quadro morto detectado ao entregar (sem pagehide): janela fechada
  const app3 = aba.quadro("app");
  let recebeu3 = 0;
  app3.api.onConnect.addListener(() => void recebeu3++);
  app3.janela.closed = true;
  const p3 = pagina.api.connect({ name: "c" });
  let caiu3 = 0;
  p3.onDisconnect.addListener(() => void caiu3++);
  // app2 segue vivo e recebe; app3 nao
  await folga();
  assert.equal(recebeu3, 0);
  assert.equal(caiu3, 0);
  // agora o documento do app2 foi trocado sem pagehide: descoberto na proxima entrega, as portas dele caem
  (app2.janela as Qualquer).document = {};
  const p4 = pagina.api.connect({ name: "c" });
  let caiu4 = 0;
  p4.onDisconnect.addListener(() => void caiu4++);
  await ate(() => caiu3 === 1 && caiu4 === 1, "app2 morto: as portas dele caem");

  // registro cancelado direto na central (a funcao devolvida por registrar)
  const recebidas: MessagePort[] = [];
  const cancelar = aba.central.registrar({
    id: "manual",
    papel: "app",
    url: "https://sei/manual",
    topo: false,
    janela: new JanelaFalsa(),
    aoConectar: (_n, p) => void recebidas.push(p),
    aoMensagem: async () => ({ atendida: false }),
  });
  const p5 = pagina.api.connect({ name: "c" });
  let caiu5 = 0;
  p5.onDisconnect.addListener(() => void caiu5++);
  await ate(() => recebidas.length === 1, "entrega ao registro manual");
  cancelar();
  await ate(() => caiu5 === 1, "cancelar o registro derruba a porta");
  recebidas[0].close();
  aba.fechar();
});

caso("volta do bfcache registra de novo", async () => {
  const aba = montarAba();
  const pagina = aba.quadro("pagina", { topo: true });
  const app = aba.quadro("app");
  let recebeu = 0;
  let caiuNoApp = 0;
  app.api.onConnect.addListener((p) => {
    recebeu++;
    p.onDisconnect.addListener(() => void caiuNoApp++);
  });
  const p1 = pagina.api.connect({ name: "c" });
  let caiu1 = 0;
  p1.onDisconnect.addListener(() => void caiu1++);
  await ate(() => recebeu === 1, "entrega");
  app.janela.disparar("pagehide", { persisted: true });
  await ate(() => caiu1 === 1, "porta cai ao entrar no bfcache");
  app.janela.disparar("pageshow", { persisted: true });
  pagina.api.connect({ name: "c" });
  await ate(() => recebeu === 2, "recebe de novo depois de voltar");
  assert.equal(caiuNoApp, 0); // a ponta do proprio quadro fecha em silencio
  aba.fechar();
});

caso("sem receptor desconecta", async () => {
  const aba = montarAba();
  const pagina = aba.quadro("pagina", { topo: true });
  aba.quadro("pagina"); // pagina nao conta como receptor
  const cap = capturarWarn();
  const porta = pagina.api.connect({ name: "sozinho" });
  let erroNaQueda: { message: string } | undefined;
  let caiu = 0;
  porta.onDisconnect.addListener(() => {
    caiu++;
    erroNaQueda = aba.erro.atual;
  });
  porta.postMessage({ rpc: "pedido", id: 1, op: "ola" });
  assert.equal(caiu, 0); // assincrono
  await ate(() => caiu === 1, "queda sem receptor");
  assert.match(erroNaQueda?.message ?? "", /Receiving end does not exist/);
  assert.equal(aba.erro.atual, undefined);
  // app sem ouvinte de onConnect tambem nao aceita
  aba.quadro("app");
  const p2 = pagina.api.connect({ name: "sozinho" });
  let erro2: { message: string } | undefined;
  let caiu2 = 0;
  p2.onDisconnect.addListener(() => {
    caiu2++;
    erro2 = aba.erro.atual;
  });
  await ate(() => caiu2 === 1, "queda com app sem ouvinte");
  assert.match(erro2?.message ?? "", /Receiving end does not exist/);
  cap.restaurar();
  // uma linha por canal e uma por canal+op
  assert.deepEqual(cap.avisos, [
    'seipro-modulo: runtime.connect("sozinho") sem destino (sem extensao)',
    'seipro-modulo: porta "sozinho" postMessage("ola") sem destino (sem extensao)',
  ]);
  aba.fechar();
});

caso("tabs.getCurrent em app e em página", async () => {
  const aba = montarAba();
  const app = aba.quadro("app");
  const pagina = aba.quadro("pagina", { topo: true });
  assert.deepEqual(await app.api.tabsGetCurrent(), { id: aba.central.aba.id, windowId: 1 });
  assert.equal(await pagina.api.tabsGetCurrent(), undefined);
  assert.deepEqual(await app.api.windowsGetCurrent(), { id: 1 });
  assert.deepEqual(await pagina.api.windowsGetCurrent(), { id: 1 });
  const outra = criarCentral({ sessao: new StorageFalso() as Qualquer, windowId: 7 });
  assert.equal(outra.aba.windowId, 7);
  aba.fechar();
});

caso("sendMessage com tratador responde", async () => {
  const aba = montarAba();
  const pagina = aba.quadro("pagina", { topo: true, url: "https://sei/p" });
  const vistos: Array<[unknown, Remetente]> = [];
  aba.central.tratar("abrirPainel", (msg, r) => {
    vistos.push([msg, r]);
    return { ok: true };
  });
  aba.central.tratar("assincrono", async () => ({ depois: 1 }));
  aba.central.tratar("naoEComigo", () => undefined);
  // promessa
  assert.deepEqual(await pagina.api.sendMessage({ tipo: "abrirPainel", aba: "x" }), { ok: true });
  assert.deepEqual(vistos[0][0], { tipo: "abrirPainel", aba: "x" });
  assert.equal(vistos[0][1].tab.id, aba.central.aba.id);
  assert.equal(vistos[0][1].frameId, 0);
  assert.equal(vistos[0][1].url, "https://sei/p");
  // callback
  const r = await new Promise((ok) => pagina.api.sendMessage({ tipo: "assincrono" }, ok));
  assert.deepEqual(r, { depois: 1 });
  // app responde por sendResponse (sincrono e com return true); o remetente nao recebe a propria mensagem
  const app = aba.quadro("app");
  const ouvidosNoApp: unknown[] = [];
  app.api.onMessage.addListener((msg, rem, responder) => {
    ouvidosNoApp.push(msg);
    const m = msg as { tipo?: string };
    if (m.tipo === "sync") responder({ de: "app", frameId: rem.frameId });
    if (m.tipo === "async") {
      setTimeout(() => responder("tarde"), 5);
      return true;
    }
    return undefined;
  });
  assert.deepEqual(await pagina.api.sendMessage({ tipo: "sync" }), { de: "app", frameId: 0 });
  assert.equal(await pagina.api.sendMessage({ tipo: "async" }), "tarde");
  const ouvidosAntes = ouvidosNoApp.length;
  const capProprio = capturarWarn();
  assert.equal(await app.api.sendMessage({ tipo: "sync" }), undefined);
  capProprio.restaurar();
  assert.equal(ouvidosNoApp.length, ouvidosAntes);
  assert.deepEqual(capProprio.avisos, ['seipro-modulo: runtime.sendMessage("sync") sem efeito (sem extensao)']);
  // tratador que lanca nao derruba ninguem
  const erroOriginal = console.error;
  console.error = () => {};
  aba.central.tratar("lanca", () => {
    throw new Error("x");
  });
  const cap = capturarWarn();
  assert.equal(await pagina.api.sendMessage({ tipo: "lanca" }), undefined);
  cap.restaurar();
  console.error = erroOriginal;
  aba.fechar();
});

caso("sendMessage sem destino devolve undefined", async () => {
  const aba = montarAba();
  const pagina = aba.quadro("pagina", { topo: true });
  aba.central.tratar("naoEComigo", () => undefined);
  const app = aba.quadro("app");
  app.api.onMessage.addListener(() => undefined); // ouve e nao responde
  const cap = capturarWarn();
  assert.equal(await pagina.api.sendMessage({ tipo: "naoEComigo" }), undefined);
  assert.equal(await pagina.api.sendMessage({ tipo: "naoEComigo" }), undefined);
  assert.equal(await new Promise((ok) => pagina.api.sendMessage({ tipo: "outro" }, ok)), undefined);
  assert.equal(await pagina.api.sendMessage("solta"), undefined);
  cap.restaurar();
  assert.deepEqual(cap.avisos, [
    'seipro-modulo: runtime.sendMessage("naoEComigo") sem efeito (sem extensao)',
    'seipro-modulo: runtime.sendMessage("outro") sem efeito (sem extensao)',
    'seipro-modulo: runtime.sendMessage("?") sem efeito (sem extensao)',
  ]);
  // nao clonavel rejeita
  await assert.rejects(pagina.api.sendMessage({ f() {} }));
  aba.fechar();
});

caso("aba.id estável na mesma sessão e com sessionStorage que lança", async () => {
  const sessao = new StorageFalso();
  const a = criarCentral({ sessao: sessao as Qualquer });
  assert.ok(Number.isInteger(a.aba.id) && a.aba.id > 0);
  assert.equal(a.aba.windowId, 1);
  assert.equal(sessao.getItem("seipro-modulo/aba"), String(a.aba.id));
  // nova carga do topo na mesma aba (mesma sessao): mesmo id
  assert.equal(criarCentral({ sessao: sessao as Qualquer }).aba.id, a.aba.id);
  // outra aba (outra sessao): id sorteado
  assert.equal(criarCentral({ sessao: new StorageFalso() as Qualquer, aleatorio: () => 0.5 }).aba.id, 1073741824);
  assert.equal(criarCentral({ sessao: new StorageFalso() as Qualquer, aleatorio: () => 0 }).aba.id, 1);
  // valor gravado invalido: sorteia de novo
  const torta = new StorageFalso();
  torta.setItem("seipro-modulo/aba", "-3");
  const c = criarCentral({ sessao: torta as Qualquer, aleatorio: () => 0.25 });
  assert.equal(c.aba.id, 536870912);
  // sessionStorage que lanca: id em memoria, sem lancar
  const quebrado = {
    getItem() {
      throw new Error("SecurityError");
    },
    setItem() {
      throw new Error("SecurityError");
    },
  } as Qualquer;
  const q = criarCentral({ sessao: quebrado });
  assert.ok(Number.isInteger(q.aba.id) && q.aba.id > 0);
});

for (const [nome, fn] of casos) {
  try {
    await fn();
  } catch (e) {
    console.error(`verificar-ponte: falhou "${nome}"`);
    throw e;
  }
}
