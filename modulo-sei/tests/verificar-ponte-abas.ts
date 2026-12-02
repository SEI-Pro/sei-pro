/**
 * Ponte entre abas (shim): cada aba tem a sua central no topo; os topos conversam por um BroadcastChannel.
 * BroadcastChannel real do Node (mesmo nome = mesmo barramento no processo), MessageChannel real e janelas
 * falsas. Cada caso usa um nome de canal proprio e fecha as suas abas (pagehide + close do canal) no fim:
 * canal ou porta esquecidos abertos seguram o processo.
 */
import assert from "node:assert/strict";
import { criarCentral } from "../src/shim/ponte/central";
import { ligarQuadro } from "../src/shim/ponte/quadro";
import type { BroadcastChannelLike, Central, Papel, Port, Remetente } from "../src/shim/ponte/tipos";
import { ate, capturarWarn, folga, JanelaFalsa, type Qualquer, StorageFalso } from "./apoio-ponte";

let sequencia = 0;
const novoNome = () => `seipro-modulo-ponte-teste-${++sequencia}`;

/** Deixa os avisos de presenca (ola/app) correrem entre as abas. */
async function assentar(): Promise<void> {
  for (let i = 0; i < 5; i++) await folga();
}

/** Canal que registra o que esta aba posta (e repassa ao canal real). */
class CanalEspiao implements BroadcastChannelLike {
  enviadas: Array<{ k?: string }> = [];
  constructor(private real: BroadcastChannel) {}
  postMessage(m: unknown) {
    this.enviadas.push(m as { k?: string });
    this.real.postMessage(m);
  }
  get onmessage() {
    return this.real.onmessage as BroadcastChannelLike["onmessage"];
  }
  set onmessage(fn: BroadcastChannelLike["onmessage"]) {
    this.real.onmessage = fn as Qualquer;
  }
  close() {
    this.real.close();
  }
}

interface Aba {
  central: Central;
  sessao: StorageFalso;
  canal: BroadcastChannelLike;
  erro: { atual: { message: string } | undefined };
  quadro(papel: Papel, o?: { topo?: boolean; url?: string }): { janela: JanelaFalsa; api: ReturnType<typeof ligarQuadro> };
  /** pagehide em todos os quadros (o topo por ultimo) e fecha o canal. */
  fechar(): void;
}

function montarAba(nome: string, o: { sessao?: StorageFalso; espiao?: boolean } = {}): Aba & { espiao?: CanalEspiao } {
  const sessao = o.sessao ?? new StorageFalso();
  const real = new BroadcastChannel(nome);
  const espiao = o.espiao ? new CanalEspiao(real) : undefined;
  const canal: BroadcastChannelLike = espiao ?? (real as unknown as BroadcastChannelLike);
  const central = criarCentral({ sessao: sessao as Qualquer, canal });
  const janelas: Array<{ janela: JanelaFalsa; topo: boolean }> = [];
  const erro = { atual: undefined as { message: string } | undefined };
  let fechada = false;
  return {
    central,
    sessao,
    canal,
    espiao,
    erro,
    quadro(papel, q = {}) {
      const janela = new JanelaFalsa();
      janelas.push({ janela, topo: q.topo ?? false });
      const api = ligarQuadro({ janela, central, papel, url: q.url ?? `https://sei/${papel}`, topo: q.topo ?? false, erro });
      return { janela, api };
    },
    fechar() {
      if (fechada) return;
      fechada = true;
      for (const j of janelas.filter((x) => !x.topo)) j.janela.disparar("pagehide", { persisted: false });
      for (const j of janelas.filter((x) => x.topo)) j.janela.disparar("pagehide", { persisted: false });
      canal.close();
    },
  };
}

const casos: Array<[string, () => Promise<void>]> = [];
const caso = (nome: string, fn: () => Promise<void>) => void casos.push([nome, fn]);

caso("app de topo de outra aba recebe", async () => {
  const nome = novoNome();
  const a = montarAba(nome);
  const b = montarAba(nome);
  const pagina = a.quadro("pagina", { topo: true });
  const app = b.quadro("app", { topo: true, url: "https://sei/ext/html/ferramentas.html" });
  const recebidas: Port[] = [];
  app.api.onConnect.addListener((p) => void recebidas.push(p));
  await assentar();
  pagina.api.connect({ name: "seipro-ferramentas-pdf" });
  await ate(() => recebidas.length === 1, "app de topo da outra aba recebe");
  assert.equal(recebidas[0].name, "seipro-ferramentas-pdf");
  a.fechar();
  b.fechar();
});

caso("app em iframe de outra aba não recebe", async () => {
  const nome = novoNome();
  const a = montarAba(nome);
  const b = montarAba(nome);
  const pagina = a.quadro("pagina", { topo: true });
  b.quadro("pagina", { topo: true });
  const appB = b.quadro("app");
  let recebeuB = 0;
  appB.api.onConnect.addListener(() => void recebeuB++);
  await assentar();
  const cap = capturarWarn();
  const porta = pagina.api.connect({ name: "favoritos" });
  let erroNaQueda: { message: string } | undefined;
  let caiu = 0;
  porta.onDisconnect.addListener(() => {
    caiu++;
    erroNaQueda = a.erro.atual;
  });
  await ate(() => caiu === 1, "sem receptor na propria aba");
  cap.restaurar();
  assert.match(erroNaQueda?.message ?? "", /Receiving end does not exist/);
  await folga();
  assert.equal(recebeuB, 0);
  // e a pagina da aba B conectando chega ao app da propria aba B, nao a aba A
  const appA = a.quadro("app");
  let recebeuA = 0;
  appA.api.onConnect.addListener(() => void recebeuA++);
  const paginaB = b.quadro("pagina");
  paginaB.api.connect({ name: "favoritos" });
  await ate(() => recebeuB === 1, "app da propria aba recebe");
  await folga();
  assert.equal(recebeuA, 0);
  a.fechar();
  b.fechar();
});

caso("só o app de topo recebe na outra aba, não o app em iframe dela", async () => {
  const nome = novoNome();
  const a = montarAba(nome);
  const b = montarAba(nome);
  const pagina = a.quadro("pagina", { topo: true });
  const topoB = b.quadro("app", { topo: true });
  const iframeB = b.quadro("app");
  const recebidos: string[] = [];
  topoB.api.onConnect.addListener(() => void recebidos.push("topo"));
  iframeB.api.onConnect.addListener(() => void recebidos.push("iframe"));
  await assentar();
  pagina.api.connect({ name: "c" });
  await ate(() => recebidos.length === 1, "entrega ao app de topo");
  await assentar();
  assert.deepEqual(recebidos, ["topo"]);
  a.fechar();
  b.fechar();
});

caso("sender.tab.id é da aba de origem", async () => {
  const nome = novoNome();
  const a = montarAba(nome);
  const b = montarAba(nome);
  a.quadro("pagina", { topo: true, url: "https://sei/controlador.php?acao=procedimento_trabalhar" });
  const arvore = a.quadro("pagina", { url: "https://sei/arvore" });
  const app = b.quadro("app", { topo: true });
  const recebidas: Port[] = [];
  app.api.onConnect.addListener((p) => void recebidas.push(p));
  await assentar();
  arvore.api.connect({ name: "c" });
  await ate(() => recebidas.length === 1, "entrega");
  const s = recebidas[0].sender as Remetente;
  assert.notEqual(a.central.aba.id, b.central.aba.id);
  assert.equal(s.tab.id, a.central.aba.id);
  assert.equal(s.tab.windowId, a.central.aba.windowId);
  assert.ok(s.frameId > 0);
  assert.equal(s.url, "https://sei/arvore");
  assert.equal(s.id, "seipro-modulo");
  // o app sabe que a porta nao e da propria aba
  assert.deepEqual(await app.api.tabsGetCurrent(), { id: b.central.aba.id, windowId: 1 });
  a.fechar();
  b.fechar();
});

caso("mensagens e disconnect atravessam", async () => {
  const nome = novoNome();
  const a = montarAba(nome);
  const b = montarAba(nome);
  const pagina = a.quadro("pagina", { topo: true });
  const app = b.quadro("app", { topo: true });
  const noApp: unknown[] = [];
  const doApp: Port[] = [];
  let caiuNoApp = 0;
  app.api.onConnect.addListener((p) => {
    doApp.push(p);
    p.onMessage.addListener((m) => {
      noApp.push(m);
      p.postMessage({ eco: m });
    });
    p.onDisconnect.addListener(() => void caiuNoApp++);
  });
  await assentar();
  const porta = pagina.api.connect({ name: "c" });
  const naPagina: unknown[] = [];
  porta.onMessage.addListener((m) => void naPagina.push(m));
  // enviadas antes da entrega: chegam, na ordem
  porta.postMessage({ rpc: "pedido", id: 1 });
  porta.postMessage({ rpc: "pedido", id: 2 });
  await ate(() => naPagina.length === 2, "ecos");
  assert.deepEqual(noApp, [
    { rpc: "pedido", id: 1 },
    { rpc: "pedido", id: 2 },
  ]);
  assert.deepEqual(naPagina, [{ eco: { rpc: "pedido", id: 1 } }, { eco: { rpc: "pedido", id: 2 } }]);
  // pagina desconecta -> app sabe
  let caiuNaPagina = 0;
  porta.onDisconnect.addListener(() => void caiuNaPagina++);
  porta.disconnect();
  await ate(() => caiuNoApp === 1, "app ouviu o disconnect");
  assert.equal(caiuNaPagina, 0);
  assert.throws(() => doApp[0].postMessage(1), /disconnected port/);
  // app desconecta -> pagina sabe, sem lastError (o app tinha aceitado)
  const p2 = pagina.api.connect({ name: "c" });
  let erroNaQueda: unknown = "nao rodou";
  p2.onDisconnect.addListener(() => {
    erroNaQueda = a.erro.atual;
  });
  await ate(() => doApp.length === 2, "entrega 2");
  doApp[1].disconnect();
  await ate(() => erroNaQueda !== "nao rodou", "pagina ouviu o disconnect do app");
  assert.equal(erroNaQueda, undefined);
  assert.equal(caiuNoApp, 1);
  // app de topo sem ouvinte de onConnect nao aceita: "sem receptor", como na aba
  const c = montarAba(nome);
  c.quadro("app", { topo: true });
  b.fechar();
  await assentar();
  const cap = capturarWarn();
  const p3 = pagina.api.connect({ name: "c" });
  let erro3: { message: string } | undefined;
  let caiu3 = 0;
  p3.onDisconnect.addListener(() => {
    caiu3++;
    erro3 = a.erro.atual;
  });
  await ate(() => caiu3 === 1, "queda com app de topo sem ouvinte");
  cap.restaurar();
  assert.match(erro3?.message ?? "", /Receiving end does not exist/);
  a.fechar();
  c.fechar();
});

caso("saída da aba de origem desconecta o app", async () => {
  const nome = novoNome();
  const a = montarAba(nome);
  const b = montarAba(nome);
  const pagina = a.quadro("pagina", { topo: true });
  const arvore = a.quadro("pagina", { url: "https://sei/arvore" });
  const app = b.quadro("app", { topo: true });
  const doApp: Port[] = [];
  let caiuNoApp = 0;
  app.api.onConnect.addListener((p) => {
    doApp.push(p);
    p.onDisconnect.addListener(() => void caiuNoApp++);
  });
  await assentar();
  pagina.api.connect({ name: "c" });
  arvore.api.connect({ name: "c" });
  await ate(() => doApp.length === 2, "entregas");
  await folga(); // os "aceita" voltam pelo canal (sem eles, a arvore, ainda viva, veria "sem receptor")
  // so o topo sai (sem pagehide nos iframes): a aba inteira saiu, as duas portas caem
  pagina.janela.disparar("pagehide", { persisted: false });
  await ate(() => caiuNoApp === 2, "app ouviu a saida da aba de origem");

  // o outro sentido: o app de topo sai e a pagina da outra aba sabe, sem lastError
  const a2 = montarAba(nome);
  const pagina2 = a2.quadro("pagina", { topo: true });
  await assentar();
  const p = pagina2.api.connect({ name: "c" });
  let erroNaSaida: unknown = "nao rodou";
  p.onDisconnect.addListener(() => {
    erroNaSaida = a2.erro.atual;
  });
  await ate(() => doApp.length === 3, "entrega da segunda aba");
  await folga(); // o "aceita" volta pelo canal
  b.fechar();
  await ate(() => erroNaSaida !== "nao rodou", "pagina ouviu a saida do app");
  assert.equal(erroNaSaida, undefined);
  // depois da saida, o app nao conta mais como receptor
  await assentar();
  const cap = capturarWarn();
  const p2 = pagina2.api.connect({ name: "c" });
  let caiu2 = 0;
  p2.onDisconnect.addListener(() => void caiu2++);
  await ate(() => caiu2 === 1, "sem receptor apos a saida do app");
  cap.restaurar();
  a.fechar();
  a2.fechar();
});

caso("tráfego da mesma aba não usa o canal", async () => {
  const nome = novoNome();
  const a = montarAba(nome, { espiao: true });
  const b = montarAba(nome);
  const pagina = a.quadro("pagina", { topo: true });
  const app = a.quadro("app");
  b.quadro("pagina", { topo: true });
  b.quadro("app").api.onConnect.addListener(() => {});
  await assentar();
  // so o anuncio de inicio da aba (ola) passou pelo canal
  assert.deepEqual(
    a.espiao?.enviadas.map((m) => m.k),
    ["ola"],
  );
  app.api.onConnect.addListener((p) => {
    p.onMessage.addListener((m) => p.postMessage({ eco: m }));
  });
  app.api.onMessage.addListener((_m, _r, responder) => void responder("ok"));
  const porta = pagina.api.connect({ name: "c" });
  const ecos: unknown[] = [];
  porta.onMessage.addListener((m) => void ecos.push(m));
  porta.postMessage({ rpc: 1 });
  await ate(() => ecos.length === 1, "eco na mesma aba");
  assert.equal(await pagina.api.sendMessage({ tipo: "x" }), "ok");
  porta.disconnect();
  app.janela.disparar("pagehide", { persisted: false });
  await assentar();
  assert.deepEqual(
    a.espiao?.enviadas.map((m) => m.k),
    ["ola"],
  );
  a.fechar();
  b.fechar();
});

caso("aba.id único entre abas com o mesmo sessionStorage", async () => {
  const nome = novoNome();
  // aba duplicada (ou window.open com opener): o sessionStorage veio copiado com o mesmo id
  const original = new StorageFalso();
  original.setItem("seipro-modulo/aba", "5");
  const copia = new StorageFalso();
  copia.setItem("seipro-modulo/aba", "5");
  const a = montarAba(nome, { sessao: original });
  const topoA = a.quadro("pagina", { topo: true });
  const b = montarAba(nome, { sessao: copia });
  const appB = b.quadro("app", { topo: true });
  assert.equal(a.central.aba.id, 5);
  await ate(() => b.central.aba.id !== 5, "a copia troca de id");
  await assentar();
  // a mais antiga fica com o id; a copia grava o novo na propria sessao
  assert.equal(a.central.aba.id, 5);
  assert.notEqual(b.central.aba.id, 5);
  assert.equal(b.sessao.getItem("seipro-modulo/aba"), String(b.central.aba.id));
  assert.equal(original.getItem("seipro-modulo/aba"), "5");
  assert.deepEqual(await appB.api.tabsGetCurrent(), { id: b.central.aba.id, windowId: 1 });

  // navegacao na aba A: o topo sai (a pagina anterior fica no bfcache, com o canal aberto, e nao responde)
  // e a pagina nova (mesma sessao) mantem o id
  topoA.janela.disparar("pagehide", { persisted: true });
  const a2 = montarAba(nome, { sessao: original });
  a2.quadro("pagina", { topo: true });
  await assentar();
  assert.equal(a2.central.aba.id, 5);
  a.fechar();

  // duas abas novas ao mesmo tempo com o mesmo id: so uma troca
  const s1 = new StorageFalso();
  s1.setItem("seipro-modulo/aba", "77");
  const s2 = new StorageFalso();
  s2.setItem("seipro-modulo/aba", "77");
  const c1 = montarAba(nome, { sessao: s1 });
  const c2 = montarAba(nome, { sessao: s2 });
  await ate(() => c1.central.aba.id !== c2.central.aba.id, "ids distintos");
  await assentar();
  assert.notEqual(c1.central.aba.id, c2.central.aba.id);
  assert.ok([c1.central.aba.id, c2.central.aba.id].includes(77));

  // a original saiu do SEI (bfcache, inativa) e foi duplicada: a copia nasce com o id e ninguem responde; a
  // original volta do bfcache e anuncia o mesmo id com `desde` mais antigo -> a copia (mais nova) troca
  const so = new StorageFalso();
  so.setItem("seipro-modulo/aba", "31");
  const sc = new StorageFalso();
  sc.setItem("seipro-modulo/aba", "31");
  const d = montarAba(nome, { sessao: so });
  const topoD = d.quadro("pagina", { topo: true });
  topoD.janela.disparar("pagehide", { persisted: true });
  const e = montarAba(nome, { sessao: sc });
  e.quadro("pagina", { topo: true });
  await assentar();
  assert.equal(e.central.aba.id, 31); // nenhuma central ativa com o id
  topoD.janela.disparar("pageshow", { persisted: true });
  await ate(() => e.central.aba.id !== 31, "a copia troca quando a original volta");
  await assentar();
  assert.equal(d.central.aba.id, 31);
  assert.equal(sc.getItem("seipro-modulo/aba"), String(e.central.aba.id));
  for (const x of [a2, b, c1, c2, d, e]) x.fechar();
});

for (const [nome, fn] of casos) {
  try {
    await fn();
  } catch (e) {
    console.error(`verificar-ponte-abas: falhou "${nome}"`);
    throw e;
  }
}
