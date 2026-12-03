/** Tratadores do background na central (aviso de atribuicao), carimbo de atividade, openOptionsPage e randomUUID. */
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import { ativoNosUltimos, CHAVE_ATIVIDADE, ligarCarimbo } from "../src/shim/background/atividade";
import { type NotificationLike, registrarTratadores } from "../src/shim/background/tratadores";
import { instalarRandomUUID, instalarShim } from "../src/shim/instalar";
import type { Tratador } from "../src/shim/ponte/tipos";
import { StorageFalso } from "./apoio-ponte";

// biome-ignore lint/suspicious/noExplicitAny: fakes de teste
type Qualquer = any;

const MIN = 60000;

function montar(permission: string, local: Storage = new StorageFalso() as Qualquer, agora = () => 1000000) {
  const tratadores = new Map<string, Tratador>();
  const criadas: NotificacaoFalsa[] = [];
  class NotificacaoFalsa {
    static permission = permission;
    onclick: (() => void) | null = null;
    constructor(
      public titulo: string,
      public opcoes: Qualquer,
    ) {
      criadas.push(this);
    }
  }
  let focou = 0;
  registrarTratadores({ tratar: (t: string, f: Tratador) => void tratadores.set(t, f) } as Qualquer, {
    local,
    agora,
    notificacao: NotificacaoFalsa as unknown as NotificationLike,
    urlIcone: "/b/ext/icons/icon-128.png",
    focar: () => void focou++,
  });
  const rem = {} as Qualquer;
  return { tratadores, criadas, focou: () => focou, chamar: (tipo: string, msg: unknown) => tratadores.get(tipo)?.(msg, rem) };
}

// notificar
{
  const t = montar("granted");
  assert.deepEqual(await t.chamar("avisoAtribuicao:notificar", { tipo: "avisoAtribuicao:notificar", titulo: "T", mensagem: "M" }), {
    ok: true,
  });
  assert.equal(t.criadas.length, 1);
  assert.equal(t.criadas[0].titulo, "T");
  assert.deepEqual(t.criadas[0].opcoes, { body: "M", icon: "/b/ext/icons/icon-128.png" });
  t.criadas[0].onclick?.();
  assert.equal(t.focou(), 1);
  console.log("ok: notificar com permissão cria notificação");
}
{
  const t = montar("denied");
  assert.deepEqual(await t.chamar("avisoAtribuicao:notificar", { titulo: "T", mensagem: "M" }), { ok: true });
  assert.equal(t.criadas.length, 0);
  console.log("ok: notificar sem permissão não cria e responde ok");
}
{
  const t = montar("granted");
  await t.chamar("avisoAtribuicao:notificar", { titulo: "t".repeat(300), mensagem: "m".repeat(250) });
  assert.equal(t.criadas[0].titulo.length, 200);
  assert.equal(t.criadas[0].opcoes.body.length, 200);
  console.log("ok: texto cortado em 200");
}

// podeRecarregar
{
  const agora = 100 * MIN;
  const local = new StorageFalso();
  const t = montar("granted", local as Qualquer, () => agora);
  assert.deepEqual(await t.chamar("avisoAtribuicao:podeRecarregar", {}), { ok: false });
  console.log("ok: sem carimbo → ok false");
  local.setItem(CHAVE_ATIVIDADE, String(agora - 10 * MIN));
  assert.deepEqual(await t.chamar("avisoAtribuicao:podeRecarregar", {}), { ok: true });
  console.log("ok: podeRecarregar com carimbo de 10 min → ok true");
  local.setItem(CHAVE_ATIVIDADE, String(agora - 16 * MIN));
  assert.deepEqual(await t.chamar("avisoAtribuicao:podeRecarregar", {}), { ok: false });
  console.log("ok: carimbo de 16 min → ok false");
  local.setItem(CHAVE_ATIVIDADE, "lixo");
  assert.deepEqual(await t.chamar("avisoAtribuicao:podeRecarregar", {}), { ok: false });
}
{
  const quebrado = {
    getItem() {
      throw new Error("SecurityError");
    },
    setItem() {
      throw new Error("SecurityError");
    },
  } as unknown as Storage;
  const t = montar("granted", quebrado);
  assert.deepEqual(await t.chamar("avisoAtribuicao:podeRecarregar", {}), { ok: false });
  const ouvintes = new Map<string, () => void>();
  ligarCarimbo({ addEventListener: (tipo, fn) => void ouvintes.set(tipo, fn) }, quebrado, () => 1);
  assert.doesNotThrow(() => ouvintes.get("keydown")?.());
  assert.equal(ativoNosUltimos(quebrado, 1), false);
  console.log("ok: localStorage que lança → podeRecarregar ok false, sem exceção");
}

// carimbo
{
  let agora = 1000;
  const local = new StorageFalso();
  const ouvintes = new Map<string, { fn: () => void; opcoes: Qualquer }>();
  ligarCarimbo({ addEventListener: (tipo, fn, opcoes) => void ouvintes.set(tipo, { fn, opcoes }) }, local as Qualquer, () => agora);
  assert.deepEqual([...ouvintes.keys()].sort(), ["keydown", "pointerdown", "wheel"]);
  for (const { opcoes } of ouvintes.values()) assert.deepEqual(opcoes, { capture: true, passive: true });
  ouvintes.get("keydown")?.fn();
  assert.equal(local.getItem(CHAVE_ATIVIDADE), "1000");
  agora = 1000 + 29999;
  ouvintes.get("wheel")?.fn();
  assert.equal(local.getItem(CHAVE_ATIVIDADE), "1000");
  agora = 1000 + 30000;
  ouvintes.get("pointerdown")?.fn();
  assert.equal(local.getItem(CHAVE_ATIVIDADE), "31000");
  console.log("ok: carimbo grava no máximo a cada 30 s");
}

// carimbo no futuro (relogio que voltou): conta como inativo e nao impede gravar um novo
{
  const local = new StorageFalso();
  local.setItem(CHAVE_ATIVIDADE, "5000");
  assert.equal(ativoNosUltimos(local as Qualquer, 4999), false, "carimbo no futuro = inativo");
  assert.equal(ativoNosUltimos(local as Qualquer, 5000), true);
  assert.equal(ativoNosUltimos(local as Qualquer, 5000 + 900000), true);
  assert.equal(ativoNosUltimos(local as Qualquer, 5000 + 900001), false);
  let agora = 100000;
  const ouvintes = new Map<string, () => void>();
  ligarCarimbo({ addEventListener: (tipo, fn) => void ouvintes.set(tipo, fn) }, local as Qualquer, () => agora);
  ouvintes.get("keydown")?.();
  assert.equal(local.getItem(CHAVE_ATIVIDADE), "100000");
  agora = 40000; // o relogio voltou: a ultima gravacao ficou no futuro
  ouvintes.get("keydown")?.();
  assert.equal(local.getItem(CHAVE_ATIVIDADE), "40000");
  assert.equal(ativoNosUltimos(local as Qualquer, 40000), true);
  console.log("ok: carimbo no futuro conta como inativo e nao impede gravar um novo");
}

// randomUUID
{
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
  const crypto: Qualquer = { getRandomValues: (a: Uint8Array) => webcrypto.getRandomValues(a) };
  const alvo = { crypto };
  instalarRandomUUID(alvo);
  const ids = new Set(Array.from({ length: 50 }, () => crypto.randomUUID()));
  assert.equal(ids.size, 50);
  for (const id of ids) assert.match(id, UUID);
  console.log("ok: randomUUID instalado quando falta");

  const existente = () => "original";
  const c2: Qualquer = { getRandomValues: webcrypto.getRandomValues.bind(webcrypto), randomUUID: existente };
  instalarRandomUUID({ crypto: c2 });
  assert.equal(c2.randomUUID, existente);
  assert.doesNotThrow(() => instalarRandomUUID({}));
  console.log("ok: randomUUID existente não é trocado");

  // pelo instalarShim, em todo quadro
  const c3: Qualquer = { getRandomValues: webcrypto.getRandomValues.bind(webcrypto) };
  instalarShim(
    { crypto: c3, addEventListener() {} },
    {
      base: "/b/",
      manifesto: {},
      local: new StorageFalso() as Qualquer,
      sessao: new StorageFalso() as Qualquer,
    },
  );
  assert.match(c3.randomUUID(), UUID);
}

// openOptionsPage e tratadores pelo shim do topo
{
  const abertas: unknown[][] = [];
  const local = new StorageFalso();
  const notificacoes: string[] = [];
  class Notif {
    static permission = "granted";
    constructor(titulo: string) {
      notificacoes.push(titulo);
    }
  }
  const alvo: Qualquer = {
    addEventListener() {},
    open: (...a: unknown[]) => void abertas.push(a),
    Notification: Notif,
  };
  instalarShim(alvo, { base: "/sei/modulos/seipro/", manifesto: {}, local: local as Qualquer, sessao: new StorageFalso() as Qualquer });
  const rt = alvo.chrome.runtime;
  await rt.openOptionsPage();
  assert.deepEqual(abertas[0], ["/sei/modulos/seipro/ext/html/options.html", "seiProOpcoes"]);
  let cbChamado = false;
  assert.equal(
    rt.openOptionsPage(() => {
      cbChamado = true;
    }),
    undefined,
  );
  await Promise.resolve();
  assert.equal(cbChamado, true);
  assert.equal(abertas.length, 2);
  console.log("ok: openOptionsPage abre options.html");

  assert.deepEqual(await rt.sendMessage({ tipo: "avisoAtribuicao:notificar", titulo: "X", mensagem: "Y" }), { ok: true });
  assert.deepEqual(notificacoes, ["X"]);
  assert.deepEqual(await rt.sendMessage({ tipo: "avisoAtribuicao:podeRecarregar" }), { ok: false });
  console.log("ok: tratadores registrados na central do topo");
}
