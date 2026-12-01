import assert from "node:assert/strict";
import { type ApiBg, ligarServicoAviso } from "@aviso/background/servico";

type Ouvinte = (m: unknown, s: unknown, r: (x: unknown) => void) => boolean | undefined;

function montar(opc: { idle?: string; notif?: boolean } = {}) {
  const reg = {
    criados: [] as Array<{ id: string; o: Record<string, unknown> }>,
    tabs: [] as unknown[],
    janelas: [] as unknown[],
    limpos: [] as string[],
    cliques: [] as Array<(id: string) => void>,
    onAdded: [] as Array<() => void>,
    msg: null as Ouvinte | null,
  };
  const notifications = {
    create: (id: string, o: Record<string, unknown>) => void reg.criados.push({ id, o }),
    clear: (id: string) => void reg.limpos.push(id),
    onClicked: { addListener: (f: (id: string) => void) => void reg.cliques.push(f) },
  };
  const api: ApiBg = {
    runtime: {
      id: "ext",
      getURL: (c) => `chrome-extension://ext/${c}`,
      onMessage: { addListener: (f) => void (reg.msg = f as Ouvinte) },
    },
    permissions: { onAdded: { addListener: (f) => void reg.onAdded.push(f) } },
    tabs: {
      update: async (id, p) => {
        reg.tabs.push([id, p]);
        return id === 99 ? undefined : { windowId: 5 };
      },
    },
    windows: { update: async (id, p) => void reg.janelas.push([id, p]) },
  };
  if (opc.notif) api.notifications = notifications;
  if (opc.idle) api.idle = { queryState: async () => opc.idle as string };
  return { api, reg, notifications };
}

function enviar(reg: ReturnType<typeof montar>["reg"], msg: unknown, sender: unknown): Promise<unknown> {
  return new Promise((ok) => {
    const r = reg.msg?.(msg, sender, ok);
    if (r !== true) ok("sem-resposta");
  });
}
const OK = { id: "ext", tab: { id: 7 } };
const tick = () => new Promise((r) => setTimeout(r, 0));

// remetente estranho
{
  const { api, reg } = montar({ idle: "active" });
  ligarServicoAviso(api);
  assert.equal(await enviar(reg, { tipo: "avisoAtribuicao:podeRecarregar" }, { id: "outra", tab: { id: 1 } }), "sem-resposta");
  assert.equal(await enviar(reg, { tipo: "avisoAtribuicao:podeRecarregar" }, { id: "ext" }), "sem-resposta");
}
// ociosidade
for (const [estado, esperado] of [["active", true], ["idle", false], ["locked", false]] as const) {
  const { api, reg } = montar({ idle: estado });
  ligarServicoAviso(api);
  assert.deepEqual(await enviar(reg, { tipo: "avisoAtribuicao:podeRecarregar" }, OK), { ok: esperado });
}
{
  const { api, reg } = montar();
  ligarServicoAviso(api);
  assert.deepEqual(await enviar(reg, { tipo: "avisoAtribuicao:podeRecarregar" }, OK), { ok: false });
}
// sem notifications
{
  const { api, reg } = montar();
  ligarServicoAviso(api);
  await enviar(reg, { tipo: "avisoAtribuicao:notificar", titulo: "t", mensagem: "m" }, OK);
  assert.equal(reg.criados.length, 0);
}
// com notifications
{
  const { api, reg } = montar({ notif: true });
  ligarServicoAviso(api);
  await enviar(reg, { tipo: "avisoAtribuicao:notificar", titulo: "x".repeat(300), mensagem: "y".repeat(250) }, OK);
  assert.equal(reg.criados.length, 1);
  assert.ok(reg.criados[0].id.startsWith("aviso-atribuicao:7:"));
  assert.equal((reg.criados[0].o.title as string).length, 200);
  assert.equal((reg.criados[0].o.message as string).length, 200);
  assert.equal(reg.criados[0].o.iconUrl, "chrome-extension://ext/icons/icon-128.png");
  assert.equal(reg.cliques.length, 1);
  reg.cliques[0]("aviso-atribuicao:7:123");
  await tick();
  assert.deepEqual(reg.tabs, [[7, { active: true }]]);
  assert.deepEqual(reg.janelas, [[5, { focused: true }]]);
  assert.deepEqual(reg.limpos, ["aviso-atribuicao:7:123"]);
  reg.cliques[0]("rotina-pendente:x");
  await tick();
  assert.equal(reg.tabs.length, 1);
  assert.equal(reg.limpos.length, 1);
  // aba fechada: so limpa
  reg.cliques[0]("aviso-atribuicao:99:1");
  await tick();
  assert.equal(reg.janelas.length, 1);
  assert.equal(reg.limpos.length, 2);
}
// permissao concedida depois
{
  const { api, reg, notifications } = montar();
  ligarServicoAviso(api);
  assert.equal(reg.cliques.length, 0);
  api.notifications = notifications;
  reg.onAdded.forEach((f) => f());
  reg.onAdded.forEach((f) => f());
  await enviar(reg, { tipo: "avisoAtribuicao:notificar", titulo: "t", mensagem: "m" }, OK);
  assert.equal(reg.cliques.length, 1);
}
// create devolvendo promessa rejeitada (API de promessa, permissao revogada): nada de rejeicao sem tratamento
{
  const soltas: unknown[] = [];
  const pegar = (e: unknown) => void soltas.push(e);
  process.on("unhandledRejection", pegar);
  try {
    const { api, reg, notifications } = montar({ notif: true });
    api.notifications = { ...notifications, create: () => Promise.reject(new Error("sem permissao")) };
    ligarServicoAviso(api);
    assert.deepEqual(await enviar(reg, { tipo: "avisoAtribuicao:notificar", titulo: "t", mensagem: "m" }, OK), { ok: true });
    await tick();
    await tick();
  } finally {
    process.off("unhandledRejection", pegar);
  }
  assert.deepEqual(soltas, [], "create rejeitado nao vira unhandledRejection");
}
console.log("  background: ok");
