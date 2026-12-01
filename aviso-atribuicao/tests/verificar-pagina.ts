import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chaveBase, chaveUltimaCarga } from "@aviso/modelo/base";
import { aoCarregar, type DepsAviso, type MensagemAviso, tentarRecarga } from "@aviso/pagina/controle";
import { leituraCompletaDosMeus, meusNaTela, telaOcupada, urlDeRecarga } from "@aviso/pagina/leitura";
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

// Tela ocupada: nunca recarrega por cima do que o usuario esta fazendo
{
  const bloqueia = (nome: string, preparar: (doc: Document) => void) => {
    const doc = abrir();
    preparar(doc);
    assert.equal(telaOcupada(doc), true, `${nome}: tela ocupada`);
    return criar(doc);
  };
  const casos: Array<[string, (doc: Document) => void]> = [
    [
      "modal de modulo (Processos em Lote, mesmo minimizado)",
      (doc) => {
        const f = doc.createElement("iframe");
        f.setAttribute("data-spro-processos-lote-modal", "1");
        doc.body.append(f);
      },
    ],
    [
      "modal de outro modulo (marcador generico)",
      (doc) => {
        const f = doc.createElement("iframe");
        f.setAttribute("data-spro-comparador-modal", "1");
        doc.body.append(f);
      },
    ],
    [
      "dialog aberto",
      (doc) => {
        const dl = doc.createElement("dialog");
        dl.setAttribute("open", "");
        doc.body.append(dl);
      },
    ],
    [
      "dialogo jQuery UI visivel",
      (doc) => {
        const dl = doc.createElement("div");
        dl.className = "ui-dialog ui-widget";
        dl.setAttribute("style", "display: block;");
        doc.body.append(dl);
      },
    ],
    [
      "checkbox marcado na Grade (shadow root)",
      (doc) => {
        const host = doc.createElement("div");
        host.id = "spro-grade";
        doc.body.append(host);
        const sombra = host.attachShadow({ mode: "open" });
        const cb = doc.createElement("input");
        cb.type = "checkbox";
        cb.className = "spro-cb";
        sombra.append(cb);
        cb.checked = true;
      },
    ],
    [
      "checkbox marcado na visualizacao detalhada",
      (doc) => {
        const t = doc.createElement("table");
        t.id = "tblProcessosDetalhado";
        const cb = doc.createElement("input");
        cb.type = "checkbox";
        t.append(cb);
        doc.body.append(t);
        cb.checked = true;
      },
    ],
  ];
  for (const [nome, preparar] of casos) {
    const c = bloqueia(nome, preparar);
    assert.equal(await tentarRecarga(c.deps), false, `${nome}: nao recarrega`);
    assert.equal(c.estado.recargas, 0, `${nome}: sem recarga`);
    assert.equal(c.enviadas.length, 0, `${nome}: sem mensagem`);
  }

  // O que nao bloqueia: dialogo jQuery UI fechado, dialog fechado, iframe qualquer, configuracao da Grade marcada
  const livre = abrir();
  const fechado = livre.createElement("div");
  fechado.className = "ui-dialog";
  fechado.setAttribute("style", "display: none;");
  const dl = livre.createElement("dialog");
  const qualquer = livre.createElement("iframe");
  qualquer.setAttribute("data-spro-outra-coisa", "1");
  const host = livre.createElement("div");
  host.id = "spro-grade";
  livre.body.append(fechado, dl, qualquer, host);
  const cfgGrade = livre.createElement("input");
  cfgGrade.type = "checkbox";
  host.attachShadow({ mode: "open" }).append(cfgGrade);
  cfgGrade.checked = true;
  assert.equal(telaOcupada(livre), false, "nada aberto");
  const c = criar(livre);
  assert.equal(await tentarRecarga(c.deps), true, "nada aberto: recarrega");
  assert.equal(c.estado.recargas, 1);
}

// Caixa paginada x leitura completa dos "atribuidos a mim"
{
  /** A caixa do fixture com as duas areas e o titulo batendo com as linhas (o que o SEI mostra com o recorte inteiro na tela). */
  const caixaCompleta = () => {
    const doc = abrir();
    for (const id of ["divRecebidos", "divGerados"]) {
      const d = doc.createElement("div");
      d.id = id;
      doc.body.append(d);
    }
    for (const id of ["#tblProcessosRecebidos", "#tblProcessosGerados"]) {
      const t = doc.querySelector(id);
      assert.ok(t);
      const cap = t.querySelector("caption");
      assert.ok(cap);
      cap.textContent = `Processos (${t.querySelectorAll("tr[id^='P']").length} registros):`;
    }
    return doc;
  };
  const meus = (doc: Document, v: string) => doc.getElementById("hdnMeusProcessos")?.setAttribute("value", v);

  assert.equal(leituraCompletaDosMeus(caixaCompleta()), false, "sem filtro: nao e o caso dos meus");
  const so = caixaCompleta();
  meus(so, "M");
  assert.equal(leituraCompletaDosMeus(so), true, "so 'atribuidos a mim' com o recorte inteiro: completa");
  // O SEI mostra a caixinha do filtro com o X (ancLiberarMeusProcessos): nao conta como outro filtro.
  so.body.insertAdjacentHTML(
    "afterbegin",
    '<div id="divFiltroMeusProcessos" class="caixaFiltroControle"><p>Atribuídos a mim</p><a id="ancLiberarMeusProcessos"></a></div>',
  );
  assert.equal(leituraCompletaDosMeus(so), true, "com a caixinha do proprio filtro: completa");
  assert.equal(so.getElementById("divFiltroMeusProcessos")?.className, "caixaFiltroControle", "nao mexe na tela viva");
  assert.equal(so.getElementById("hdnMeusProcessos")?.getAttribute("value"), "M", "nao mexe na tela viva");

  const comMarcador = caixaCompleta();
  meus(comMarcador, "M");
  comMarcador.getElementById("hdnIdMarcador110000001")?.setAttribute("value", "12");
  assert.equal(leituraCompletaDosMeus(comMarcador), false, "meus + marcador: nao completa");

  const paginada = abrir();
  meus(paginada, "M");
  assert.equal(leituraCompletaDosMeus(paginada), false, "meus, mas paginada: nao completa");

  // aoCarregar: com a leitura completa dos meus, quem saiu da base sai na hora (sem esperar a retencao)
  const doc = caixaCompleta();
  meus(doc, "M");
  const chave = chaveBase(HOST, "110000001", "teste01");
  const local = new Map<string, unknown>([[chave, { ids: { "999999": T - 1000 } }]]);
  const c = criar(doc, {}, {}, local);
  await aoCarregar(c.deps);
  const base = c.local.get(chave) as { ids: Record<string, number> };
  assert.equal("999999" in base.ids, false, "leitura completa: o ausente sai da base");

  const pag = abrir();
  meus(pag, "M");
  const local2 = new Map<string, unknown>([[chave, { ids: { "999999": T - 1000 } }]]);
  const c2 = criar(pag, {}, {}, local2);
  await aoCarregar(c2.deps);
  assert.equal("999999" in (c2.local.get(chave) as { ids: Record<string, number> }).ids, true, "paginada: fica ate a retencao");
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

  // O link do menu do SEI vence um link qualquer que venha antes no DOM
  const d = abrir();
  const solto = d.createElement("a");
  solto.setAttribute("href", "controlador.php?acao=procedimento_controlar&acao_origem=arvore_visualizar&infra_hash=solto");
  const sidebar = d.createElement("div");
  sidebar.id = "divInfraSidebarMenu";
  const ul = d.createElement("ul");
  ul.id = "infraMenu";
  const li = d.createElement("li");
  const doMenu = d.createElement("a");
  doMenu.setAttribute("href", "controlador.php?acao=procedimento_controlar&acao_origem=principal&infra_hash=menu");
  li.append(doMenu);
  ul.append(li);
  sidebar.append(ul);
  d.body.prepend(solto);
  d.body.append(sidebar);
  assert.equal(
    urlDeRecarga(d, URL_CONTROLE),
    "https://sei.exemplo.gov.br/sei/controlador.php?acao=procedimento_controlar&acao_origem=principal&infra_hash=menu",
    "o menu vence",
  );
}
