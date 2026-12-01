import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chaveBase, chaveUltimaCarga } from "@aviso/modelo/base";
import { aoCarregar, type DepsAviso, type MensagemAviso, tentarRecarga } from "@aviso/pagina/controle";
import { meusNaTela, urlDeRecarga } from "@aviso/pagina/leitura";
import type { ConfigAviso } from "@comum/opcoes/avisoAtribuicao";
import { parseHTML } from "linkedom";

const URL_CONTROLE = "https://sei.exemplo.gov.br/sei/controlador.php?acao=procedimento_controlar&infra_unidade_atual=110000001";
const HOST = "sei.exemplo.gov.br";
const HTML = readFileSync(new URL("./fixtures/caixa.html", import.meta.url), "utf8");

function abrir(comUsuario = true): Document {
  const { document } = parseHTML(HTML);
  if (comUsuario) {
    const u = document.createElement("a");
    u.id = "lnkUsuarioSistema";
    u.setAttribute("title", "Teste Um (teste01/SP)");
    const un = document.createElement("a");
    un.id = "lnkInfraUnidade";
    un.setAttribute("onclick", "trocar('controlador.php?infra_unidade_atual=110000001')");
    un.textContent = "UNID";
    document.body.append(u, un);
  }
  return document as unknown as Document;
}

const CFG: ConfigAviso = { ligado: true, intervaloMin: 30, inicio: 0, fim: 10 };
// Segunda 30/11/2026 as 10h, mas a faixa 0-10 nao cobre as 10h: usa faixa ampla via relogio em 5h.
const T = new Date(2026, 10, 30, 5, 0).getTime();

function criar(doc: Document, over: Partial<DepsAviso> = {}, cfg: Partial<ConfigAviso> = {}, local = new Map<string, unknown>()) {
  const enviadas: MensagemAviso[] = [];
  const estado = { recargas: 0, agora: T };
  const deps: DepsAviso = {
    doc,
    url: URL_CONTROLE,
    agora: () => estado.agora,
    local: {
      get: async (k) => local.get(k),
      set: async (k, v) => void local.set(k, v),
    },
    config: async () => ({ ...CFG, ...cfg }),
    enviar: async (m) => {
      enviadas.push(m);
      return { ok: true };
    },
    recarregar: () => void estado.recargas++,
    oculto: () => true,
    esperar: async () => {},
    sorteio: () => 0.5,
    ...over,
  };
  return { deps, local, enviadas, estado };
}

// Leitura: login sem diferenciar maiusculas
{
  const doc = abrir();
  assert.equal(meusNaTela(doc, URL_CONTROLE, "TESTE01").length, 4);
  assert.equal(meusNaTela(doc, URL_CONTROLE, " teste02 ").length, 1);
  assert.equal(meusNaTela(doc, URL_CONTROLE, "ninguem").length, 0);
}

// Desligado: nao le nem grava
{
  const c = criar(abrir(), {}, { ligado: false });
  assert.deepEqual(await aoCarregar(c.deps), []);
  assert.equal(c.local.size, 0);
  assert.equal(c.enviadas.length, 0);
}

// Sem login legivel: nada
{
  const c = criar(abrir(false));
  assert.deepEqual(await aoCarregar(c.deps), []);
  assert.equal(c.local.size, 0);
}

// Primeira carga grava base; atribuicao nova notifica uma vez
{
  const doc = abrir();
  const c = criar(doc);
  assert.deepEqual(await aoCarregar(c.deps), []);
  assert.equal(c.enviadas.length, 0);
  assert.equal(c.local.get(chaveUltimaCarga(HOST)), T);
  assert.ok(c.local.has(chaveBase(HOST, "110000001", "teste01")));

  const alvo = [...doc.querySelectorAll("tr[id^='P']")].find((tr) => /teste02/.test(tr.textContent ?? ""));
  assert.ok(alvo, "linha do teste02 no fixture");
  const ancora = alvo.querySelector("a.ancoraSigla");
  assert.ok(ancora);
  ancora.textContent = "teste01";
  const novos = await aoCarregar(c.deps);
  assert.equal(novos.length, 1);
  assert.equal(c.enviadas.filter((m) => m.tipo === "avisoAtribuicao:notificar").length, 1);
  // Mesma tela de novo: nada novo
  assert.deepEqual(await aoCarregar(c.deps), []);
  assert.equal(c.enviadas.length, 1);
}

// Recarga
{
  const visivel = criar(abrir(), { oculto: () => false });
  assert.equal(await tentarRecarga(visivel.deps), false);
  assert.equal(visivel.estado.recargas, 0);

  const ok = criar(abrir());
  assert.equal(await tentarRecarga(ok.deps), true);
  assert.equal(ok.estado.recargas, 1);
  assert.deepEqual(ok.enviadas, [{ tipo: "avisoAtribuicao:podeRecarregar" }]);
  assert.equal(ok.local.get(chaveUltimaCarga(HOST)), T);

  const desligado = criar(abrir(), {}, { ligado: false });
  assert.equal(await tentarRecarga(desligado.deps), false);
  assert.equal(desligado.enviadas.length, 0);

  const negado = criar(abrir(), { enviar: async () => ({ ok: false }) });
  assert.equal(await tentarRecarga(negado.deps), false);
  assert.equal(negado.estado.recargas, 0);

  const semResposta = criar(abrir(), { enviar: async () => undefined });
  assert.equal(await tentarRecarga(semResposta.deps), false);

  // Intervalo ainda nao cumprido
  const recente = criar(abrir(), {}, {}, new Map([[chaveUltimaCarga(HOST), T - 60_000]]));
  assert.equal(await tentarRecarga(recente.deps), false);
  assert.equal(recente.enviadas.length, 0);

  // Outra aba grava a ultimaCarga durante a espera: desiste
  const local = new Map<string, unknown>();
  const outra = criar(abrir(), { esperar: async () => void local.set(chaveUltimaCarga(HOST), T + 1) }, {}, local);
  assert.equal(await tentarRecarga(outra.deps), false);
  assert.equal(outra.estado.recargas, 0);

  // Checkbox marcado: nao recarrega
  const doc = abrir();
  const chk = doc.querySelector<HTMLInputElement>("#tblProcessosRecebidos input[type=checkbox]");
  assert.ok(chk);
  chk.checked = true;
  const marcado = criar(doc);
  assert.equal(await tentarRecarga(marcado.deps), false);
  assert.equal(marcado.estado.recargas, 0);
  assert.equal(marcado.enviadas.length, 0);
}

// URL de recarga por GET
{
  const doc = abrir();
  assert.equal(urlDeRecarga(doc, URL_CONTROLE), URL_CONTROLE, "sem link de menu: a atual");
  const menu = (href: string) => {
    const d = abrir();
    const a = d.createElement("a");
    a.setAttribute("href", href);
    d.body.append(a);
    return d;
  };
  assert.equal(
    urlDeRecarga(menu("controlador.php?acao=procedimento_controlar&acao_origem=principal&infra_hash=abc"), URL_CONTROLE),
    "https://sei.exemplo.gov.br/sei/controlador.php?acao=procedimento_controlar&acao_origem=principal&infra_hash=abc",
  );
  assert.equal(
    urlDeRecarga(menu("https://outro.exemplo.gov.br/sei/controlador.php?acao=procedimento_controlar"), URL_CONTROLE),
    URL_CONTROLE,
    "outra origem e ignorada",
  );
}
