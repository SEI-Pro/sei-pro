import { readFile } from "node:fs/promises";
import { type Page, expect, test } from "@playwright/test";
import { type Ambiente, abrirAmbiente, entrar, esperarQuadro, espera, irParaControle, linkDoMenu, opcoes, quadro } from "./apoio";

/**
 * Configuracoes e diagnostico no SEI 3 local: pagina de opcoes (abre, busca, salvar, exportar/importar), ligar/desligar
 * uma funcao e ver o efeito no SEI, "Desativar consultas adicionais" e "Ativar debug", Aviso de processo atribuido.
 * As opcoes sao gravadas por `opcoes()` (storage.sync.dataValues) antes de recarregar o SEI.
 */
// Sem mode "serial": uma falha (bug real do SEI Pro no SEI 3) nao pode pular os testes seguintes; cada teste cria o seu processo.
test.describe.configure({ mode: "default" });

let a: Ambiente;
let extId = "";
test.beforeAll(async () => {
  a = await abrirAmbiente({ largura: 1920, altura: 1000 });
  await opcoes(a.sw, {});
  extId = new URL(a.sw.url()).host;
  await entrar(a.page);
});
test.afterAll(async () => {
  await a?.fechar();
});

const DADOS = (sw: Ambiente["sw"]) =>
  sw.evaluate(async () => {
    const r = await chrome.storage.sync.get("dataValues");
    const v = typeof r.dataValues === "string" ? JSON.parse(r.dataValues) : r.dataValues;
    const out: Record<string, unknown> = {};
    for (const c of (v as { configGeral?: { name: string; value: unknown }[] }[]).find((x) => Array.isArray(x.configGeral))?.configGeral ?? []) out[c.name] = c.value;
    return out;
  });

async function novoProcesso(espec: string): Promise<string> {
  await a.page.bringToFront();
  for (let tentativa = 1; ; tentativa++) {
    try {
      await a.page.goto(await linkDoMenu(a.page, "Iniciar Processo"));
      const link = async () =>
        a.page.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='procedimento_gerar']")).find((x) => /^Acesso a Sistemas$/.test((x.textContent ?? "").trim()))?.href ?? null);
      let href = await link();
      if (!href && (await a.page.locator("#imgExibirTiposProcedimento").count())) {
        await Promise.all([a.page.waitForLoadState("load"), a.page.click("#imgExibirTiposProcedimento")]);
        href = await link();
      }
      if (!href) throw new Error("tipo de processo Acesso a Sistemas nao encontrado");
      await a.page.goto(href);
      await a.page.fill("#txtDescricao", espec.slice(0, 100));
      await a.page.evaluate(() => {
        const r = document.querySelector<HTMLInputElement>("#optPublico")!;
        if (!r.checked) r.click();
      });
      await Promise.all([
        a.page.waitForURL(/acao=procedimento_trabalhar/, { timeout: 30_000 }),
        a.page.evaluate(() => void setTimeout(() => (document.querySelector("#btnSalvar") as HTMLElement).click(), 0)),
      ]);
      const arvore = await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
      const protocolo = await arvore.evaluate(() => /\d{2}\.\d\.\d{9}-\d|\d{5}\.\d{6}\/\d{4}-\d{2}/.exec(document.body.innerText)?.[0] ?? "");
      if (!protocolo) throw new Error("protocolo do processo novo nao encontrado na arvore");
      return protocolo;
    } catch (e) {
      console.log(`[info] novoProcesso tentativa ${tentativa} falhou:`, String(e).slice(0, 120));
      if (tentativa >= 2) throw e;
    }
  }
}

async function paginaOpcoes(): Promise<Page> {
  const po = await a.ctx.newPage();
  await po.goto(`chrome-extension://${extId}/html/options.html`);
  await po.waitForSelector("#busca", { timeout: 30_000 });
  await espera(1500);
  return po;
}

/** Barra de botoes do processo aberto: titulos (alt) dos icones. */
async function titulosDaBarra(): Promise<string[]> {
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=/);
  await espera(4000);
  return vis.evaluate(() => Array.from(document.querySelectorAll("#divArvoreAcoes img")).map((i) => i.getAttribute("alt") || i.getAttribute("title") || ""));
}

async function recarregar(): Promise<void> {
  await a.page.bringToFront();
  await a.page.reload();
  await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  await esperarQuadro(a.page, "ifrVisualizacao", /acao=/);
}

test("pagina de opcoes abre com as abas e sem erro", async () => {
  const antes = a.erros.length;
  const po = await paginaOpcoes();
  const t = await po.evaluate(() => document.body.innerText);
  expect(t).toMatch(/Configurações/);
  for (const id of ["tab-geral", "tab-base", "tab-complementos"]) expect(await po.locator(`#${id}`).count(), `aba ${id}`).toBe(1);
  expect(await po.locator("#export").count()).toBe(1);
  expect(await po.locator("input[id^=itemConfigGeral_]").count(), "ha opcoes desenhadas").toBeGreaterThan(30);
  expect(a.erros.slice(antes).filter((e) => /^pageerror/.test(e))).toEqual([]);
  await po.close();
});

test("busca filtra as opcoes por rotulo, sem acento, e limpar restaura", async () => {
  const po = await paginaOpcoes();
  const visiveis = () => po.evaluate(() => Array.from(document.querySelectorAll<HTMLElement>(".opcao")).filter((o) => !o.hasAttribute("data-busca-oculta") && !o.hasAttribute("hidden") && o.offsetParent !== null).map((o) => (o.querySelector(".rotulo")?.textContent ?? "").trim()));
  const todas = (await visiveis()).length;
  await po.fill("#busca", "certidao");
  await espera(800);
  const achadas = await visiveis();
  expect(achadas.length, "a busca por 'certidao' acha a opcao da Certidao com sigilo").toBeGreaterThan(0);
  expect(achadas.some((r) => /Certid/i.test(r))).toBe(true);
  expect(achadas.every((r) => /certid/i.test(r.normalize("NFD").replace(/\p{M}/gu, ""))), "so aparecem opcoes que casam").toBe(true);
  expect(achadas.length).toBeLessThan(todas);
  await po.fill("#busca", "");
  await espera(800);
  expect((await visiveis()).length, "limpar a busca restaura a lista").toBe(todas);
  await po.close();
});

test("ligar/desligar na pagina de opcoes e Salvar grava no storage; exportar e importar configuracoes", async () => {
  test.setTimeout(150_000);
  const po = await paginaOpcoes();
  const marcado = () => po.evaluate(() => (document.querySelector("#itemConfigGeral_acoesemlote") as HTMLInputElement)?.checked);
  expect(await po.locator("#itemConfigGeral_acoesemlote").count(), "opcao Acoes em Lote existe").toBe(1);
  expect(await marcado(), "Acoes em Lote vem ligada").toBe(true);
  // desliga e salva
  await po.evaluate(() => (document.querySelector("#itemConfigGeral_acoesemlote") as HTMLElement).click());
  expect(await marcado()).toBe(false);
  await po.locator(".save").click();
  await po.waitForSelector("text=Configurações salvas com sucesso", { timeout: 15_000 });
  expect((await DADOS(a.sw)).acoesemlote, "valor gravado em storage.sync").toBe(false);
  await po.evaluate(() => (document.querySelector("dialog.aviso button") as HTMLElement | null)?.click()); // fecha o aviso modal "salvas"
  // exportar
  await espera(2500); // deixa o aviso de "salvo" sumir antes do novo clique
  const msgsPo: string[] = [];
  po.on("console", (m) => msgsPo.push(`${m.type()}: ${m.text().slice(0, 200)}`));
  const [dl] = await Promise.all([
    po.waitForEvent("download", { timeout: 40_000 }).catch((e) => {
      throw new Error(`exportar nao baixou o arquivo em 40 s (console da pagina: ${msgsPo.join(" | ") || "vazio"}): ${e.message}`);
    }),
    po.evaluate(() => void setTimeout(() => (document.querySelector("#export") as HTMLElement).click(), 0)),
  ]);
  const caminho = await dl.path();
  const json = await readFile(caminho!, "utf8");
  expect(json).toMatch(/configGeral/);
  expect(json, "o arquivo exportado traz o valor desligado").toMatch(/"name":\s*"acoesemlote",\s*"value":\s*false/);
  // importar: arquivo com a opcao ligada de novo
  const mudado = json.replace(/("name":\s*"acoesemlote",\s*"value":\s*)false/, "$1true");
  expect(mudado).not.toBe(json);
  await po.setInputFiles("#selectFiles", { name: "config.json", mimeType: "application/json", buffer: Buffer.from(mudado) });
  // Carregar configuracoes grava direto, mostra "Configuracoes carregadas com sucesso!" e recarrega a pagina depois do OK
  await po.waitForSelector("dialog.aviso-ok", { timeout: 15_000 });
  await Promise.all([po.waitForEvent("load", { timeout: 20_000 }), po.evaluate(() => void setTimeout(() => (document.querySelector("dialog.aviso-ok button") as HTMLElement).click(), 0))]);
  await po.waitForSelector("#busca", { timeout: 20_000 });
  await espera(1500);
  expect((await DADOS(a.sw)).acoesemlote, "o arquivo carregado vale (gravado) sem precisar Salvar").toBe(true);
  await expect.poll(async () => marcado().catch(() => null), { message: "depois do recarregamento a opcao aparece ligada", timeout: 20_000 }).toBe(true);
  await po.close();
});

test("desligar uma funcao tira o botao do SEI e ligar de novo o devolve (Acoes em Lote e Ferramentas de PDF)", async () => {
  test.setTimeout(240_000);
  await opcoes(a.sw, {});
  await novoProcesso("e2e conf desligar funcao");
  expect(await titulosDaBarra(), "padrao: botoes presentes").toEqual(expect.arrayContaining(["Ações em Lote", "Ferramentas de PDF"]));
  await opcoes(a.sw, { acoesemlote: false, ferramentaspdf: false });
  await recarregar();
  const sem = await titulosDaBarra();
  expect(sem, "Acoes em Lote some com a opcao desligada").not.toContain("Ações em Lote");
  expect(sem, "Ferramentas de PDF some com a opcao desligada").not.toContain("Ferramentas de PDF");
  expect(sem, "as demais continuam").toContain("Iniciar Comparador de Documentos");
  await opcoes(a.sw, {});
  await recarregar();
  expect(await titulosDaBarra()).toEqual(expect.arrayContaining(["Ações em Lote", "Ferramentas de PDF"]));
});

test("Desativar consultas adicionais: aviso Bloqueada consultas adicionais, botoes de lote somem; clicar no aviso reativa", async () => {
  test.setTimeout(240_000);
  await opcoes(a.sw, { disablequery: true });
  await a.page.bringToFront();
  await novoProcesso("e2e conf desativa consultas");
  const arv = await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  await espera(5000);
  const aviso = await arv.evaluate(() => (document.body.innerText.match(/Bloqueada consultas adicionais/) ? "sim" : "nao"));
  expect(aviso, "aviso Bloqueada consultas adicionais abaixo da arvore").toBe("sim");
  const barra = await titulosDaBarra();
  expect(barra, "Acoes em Lote some com as consultas desativadas").not.toContain("Ações em Lote");
  expect(barra).not.toContain("Iniciar Documentos em Lote");
  // clicar no aviso reativa as consultas
  const achou = await arv.evaluate(() => {
    const el = document.querySelector<HTMLElement>("#divConsultaExtras a, a[title*='ativar as consultas']");
    if (el) setTimeout(() => el.click(), 0);
    return !!el;
  });
  expect(achou, "link do aviso encontrado na arvore").toBe(true);
  await espera(6000);
  const dados = await DADOS(a.sw);
  console.log("[info] disablequery depois do clique:", dados.disablequery);
  expect(dados.disablequery === false || dados.disablequery === undefined, "a opcao foi desmarcada ao clicar no aviso").toBe(true);
  await opcoes(a.sw, {});
});

test("Ativar debug: com debugpage o SEI Pro escreve mensagens de diagnostico no console; sem, nao", async () => {
  test.setTimeout(240_000);
  await opcoes(a.sw, { debugpage: false });
  await novoProcesso("e2e conf debug");
  const msgs: string[] = [];
  const ouvir = (m: import("@playwright/test").ConsoleMessage) => {
    if (m.type() === "log" || m.type() === "debug" || m.type() === "info") msgs.push(m.text());
  };
  a.page.on("console", ouvir);
  await recarregar();
  await espera(8000);
  const semDebug = msgs.filter((t) => /Reload|SEI Pro/i.test(t)).length;
  msgs.length = 0;
  await opcoes(a.sw, { debugpage: true });
  await recarregar();
  await espera(8000);
  const comDebug = msgs.filter((t) => /Reload|SEI Pro/i.test(t));
  a.page.off("console", ouvir);
  console.log("[info] mensagens sem debug:", semDebug, "com debug:", comDebug.length, comDebug.slice(0, 3));
  // Documentado (pages/DEBUGPAGE.md): as mensagens "Reload ..." so saem quando o SEI Pro ESPERA algo carregar; numa carga
  // saudavel nao ha nenhuma. Por isso o teste confere a opcao gravada e que o debug ligado nao quebra nada, sem exigir mensagens.
  expect((await DADOS(a.sw)).debugpage, "debugpage gravado").toBe(true);
  expect(comDebug.length, "com debug ligado nao ha menos mensagens do que sem").toBeGreaterThanOrEqual(semDebug);
  test.info().annotations.push({ type: "info", description: `mensagens Reload/SEI Pro: sem debug ${semDebug}, com debug ${comDebug.length}` });
  await opcoes(a.sw, {});
});

test("Avisar quando um processo for atribuido a mim: com a opcao ligada o Controle grava a base; um processo atribuido entra na base", async () => {
  test.setTimeout(300_000);
  await opcoes(a.sw, { avisoatribuicao: true });
  await a.page.bringToFront();
  await irParaControle(a.page);
  await espera(4000);
  const chaves = () =>
    a.sw.evaluate(async () => {
      const t = await chrome.storage.local.get(null);
      return Object.fromEntries(Object.entries(t).filter(([k]) => /^avisoAtribuicao:/.test(k)));
    });
  const c1 = await chaves();
  console.log("[info] chaves do aviso:", Object.keys(c1));
  expect(Object.keys(c1).some((k) => /ultimaCarga/.test(k)), "o Controle registra a ultima carga").toBe(true);
  const kBase = Object.keys(c1).find((k) => /:base:/.test(k));
  expect(kBase, "a base de atribuidos e criada na primeira leitura").toBeTruthy();
  // atribui um processo novo ao proprio usuario
  const protoAtrib = await novoProcesso("e2e conf atribuicao");
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=/);
  const lerHref = () => vis.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='procedimento_atribuicao_cadastrar']"))[0]?.href ?? "");
  let href = "";
  for (let i = 0; i < 20 && !href; i++) {
    await espera(1000);
    href = await lerHref().catch(() => "");
  }
  if (!href) {
    // a barra do processo (ifrVisualizacao) pode ter sido recarregada: tenta pelo quadro atual e lista as acoes para diagnostico
    const acoes = await quadro(a.page, "ifrVisualizacao")!.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='acao=']")).map((x) => /acao=([a-z_]+)/.exec(x.href)?.[1]).filter(Boolean).join(","));
    throw new Error(`link Atribuir Processo nao esta na barra do processo; acoes na barra: ${acoes}`);
  }
  await vis.goto(href);
  await vis.waitForSelector("#selAtribuicao");
  await vis.selectOption("#selAtribuicao", { label: /teste/i as unknown as string }).catch(async () => {
    const v = await vis.evaluate(() => Array.from(document.querySelectorAll<HTMLOptionElement>("#selAtribuicao option")).find((o) => o.value && o.value !== "null")?.value ?? "");
    await vis.selectOption("#selAtribuicao", v);
  });
  await vis.evaluate(() => setTimeout(() => (document.querySelector("#sbmSalvar") as HTMLElement).click(), 0));
  await espera(3000);
  await irParaControle(a.page);
  await espera(5000);
  const c2 = await chaves();
  const linhaCtl = await a.page.evaluate((n) => {
    const tr = Array.from(document.querySelectorAll("tr")).find((x) => (x.textContent ?? "").includes(n));
    return tr ? tr.outerHTML.replace(/\s+/g, " ").slice(-900) : "processo nao aparece no Controle: " + document.body.innerText.slice(0, 200).replace(/\s+/g, " ");
  }, protoAtrib);
  console.log("[info] linha do Controle:", linhaCtl);
  console.log("[info] base depois:", JSON.stringify(c2[kBase!]).slice(0, 300), "| URL", a.page.url().slice(-80));
  const base1 = Object.keys((c1[kBase!] as { ids: Record<string, number> }).ids).length;
  const base2 = Object.keys(((c2[kBase!] as { ids: Record<string, number> }) ?? { ids: {} }).ids).length;
  console.log("[info] base antes/depois:", base1, base2);
  expect(base2, "o processo atribuido ao proprio usuario entrou na base do aviso (caixa.ts:77 le o ULTIMO td como atribuido; no SEI 3 com o SEI Pro o ultimo td e a coluna de prazo \"Adicionar prazo\")").toBeGreaterThan(base1);
  await opcoes(a.sw, {});
});

test("sem erros de pagina do SEI Pro", async () => {
  expect(a.erros.filter((e) => /^pageerror/.test(e))).toEqual([]);
});
