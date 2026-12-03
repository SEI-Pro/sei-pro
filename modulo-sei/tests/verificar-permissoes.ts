/** permissions.contains/request do shim: o que o modo modulo consegue dar no lugar das permissoes opcionais. */
import assert from "node:assert/strict";
import { criarPermissoes } from "../src/shim/background/permissoes";

function notificacao(inicial: string, resposta?: string) {
  const n = {
    permission: inicial,
    pedidos: 0,
    async requestPermission() {
      n.pedidos++;
      if (resposta) n.permission = resposta;
      return n.permission;
    },
  };
  return n;
}

const casos: Array<[string, () => Promise<void>]> = [];
const caso = (nome: string, fn: () => Promise<void>) => void casos.push([nome, fn]);

caso("idle: sempre concedida (o carimbo de atividade substitui o chrome.idle)", async () => {
  const p = criarPermissoes(undefined);
  assert.equal(await p.contem({ permissions: ["idle"] }), true);
  assert.equal(await p.pedir({ permissions: ["idle"] }), true);
});

caso("notifications ja concedida no site: contem e pedir sem perguntar", async () => {
  const n = notificacao("granted");
  const p = criarPermissoes(n);
  assert.equal(await p.contem({ permissions: ["notifications", "idle"] }), true);
  assert.equal(await p.pedir({ permissions: ["notifications", "idle"] }), true);
  assert.equal(n.pedidos, 0);
});

caso("notifications ainda nao decidida: contem e falso; pedir pergunta ao navegador (o clique do usuario)", async () => {
  const n = notificacao("default", "granted");
  const p = criarPermissoes(n);
  assert.equal(await p.contem({ permissions: ["notifications"] }), false);
  assert.equal(await p.pedir({ permissions: ["notifications", "idle"] }), true);
  assert.equal(n.pedidos, 1);
});

caso("notifications recusada (ou o usuario recusa agora): falso", async () => {
  assert.equal(await criarPermissoes(notificacao("denied")).pedir({ permissions: ["notifications"] }), false);
  const n = notificacao("default", "denied");
  assert.equal(await criarPermissoes(n).pedir({ permissions: ["notifications"] }), false);
});

caso("sem Notification (SEI em HTTP sem TLS): falso, sem lancar", async () => {
  const p = criarPermissoes(undefined);
  assert.equal(await p.contem({ permissions: ["notifications"] }), false);
  assert.equal(await p.pedir({ permissions: ["notifications"] }), false);
});

caso("requestPermission que lanca: falso", async () => {
  const n = {
    permission: "default",
    requestPermission: async () => {
      throw new Error("bloqueado");
    },
  };
  assert.equal(await criarPermissoes(n).pedir({ permissions: ["notifications"] }), false);
});

caso("outras permissoes (downloads) e origens de host: falso", async () => {
  const p = criarPermissoes(notificacao("granted"));
  assert.equal(await p.pedir({ permissions: ["downloads"] }), false);
  assert.equal(await p.pedir({ origins: ["https://sheets.googleapis.com/*"] }), false);
  assert.equal(await p.contem({ permissions: ["idle"], origins: ["https://*/*"] }), false);
});

caso("pedido vazio ou invalido: falso", async () => {
  const p = criarPermissoes(notificacao("granted"));
  assert.equal(await p.pedir(undefined), false);
  assert.equal(await p.pedir({}), false);
});

for (const [nome, fn] of casos) {
  await fn();
  console.log(`ok: ${nome}`);
}
