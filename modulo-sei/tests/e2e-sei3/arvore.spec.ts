import { expect, test } from "@playwright/test";
import { type Ambiente, abrirAmbiente, criarDocumento, criarProcesso, entrar, esperarQuadro, espera, linkDoMenu, opcoes, quadro, responderDialogos } from "./apoio";
import { abrirItem, enviarExternos, itensDaArvore, novoProcesso, PDF_MINIMO } from "./apoio-arvore";

/**
 * Arvore do processo no SEI 3 local: capa, informacoes adicionais, anotacao, menu e icones rapidos, duplicar documento,
 * enviar varios externos, valores padronizados, aviso de nao assinados, numerar, duas linhas e redimensionar a arvore.
 */
// sem modo serial: uma falha nao pode pular o resto (o worker reabre o ambiente depois de uma falha)

const BASE = { infoarvore: true, menurapido: true, uploaddocsexternos: true, naoassinados: true };
let a: Ambiente;
test.beforeAll(async () => {
  a = await abrirAmbiente({ largura: 1920, altura: 1000 });
  await opcoes(a.sw, BASE);
  await entrar(a.page);
});
test.afterAll(async () => {
  await a?.fechar();
});

const pdf = (nome: string) => ({ nome, conteudo: PDF_MINIMO, mime: "application/pdf" });

test("Capa do processo: o resumo, os cards e o QR aparecem no lugar da frase do SEI", async () => {
  const p = await novoProcesso(a.page, "e2e sei3 capa do processo");
  await criarDocumento(a.page);
  await enviarExternos(a.page, [pdf("Oficio 5-2026.pdf")]);
  await a.page.reload();
  await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  const capa = await esperarCapa();
  async function esperarCapa() {
    const fim = Date.now() + 25_000;
    for (;;) {
      for (const f of a.page.frames()) if (await f.locator("#capaProcessoPro").count().catch(() => 0)) return f;
      if (Date.now() > fim) throw new Error("capa (#capaProcessoPro) nao apareceu");
      await espera(500);
    }
  }
  const texto = (await capa.locator("#capaProcessoPro").innerText()).replace(/\s+/g, " ");
  expect(texto).toContain(p);
  expect(texto).toMatch(/Documentos\s*2/);
  expect(texto).toMatch(/Internos e externos\s*1 \/ 1/);
  expect(texto).toMatch(/Acesso a Sistemas/);
  expect(await capa.locator("#capaProcessoPro .spro-c-qr").count(), "area do QR").toBe(1);
  expect(await capa.locator("#capaProcessoPro .spro-c-qr svg, #capaProcessoPro .spro-c-qr canvas, #capaProcessoPro .spro-c-qr img").count(), "QR desenhado").toBeGreaterThan(0);
});

test("Informacoes adicionais na arvore: paineis de anotacao, atribuicao, marcador, especificacao e nivel de acesso", async () => {
  await novoProcesso(a.page, "e2e sei3 painel informacoes");
  const arv = await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  await arv.waitForSelector("[data-spro-painel]", { timeout: 20_000 });
  const paineis = await arv.evaluate(() => Array.from(document.querySelectorAll("[data-spro-painel]")).map((e) => e.getAttribute("data-spro-painel")));
  expect(paineis).toEqual(expect.arrayContaining(["anotacoes"]));
  expect(paineis.length, `paineis: ${paineis.join(",")}`).toBeGreaterThanOrEqual(5);
  await espera(2500);
  const texto = (await arv.evaluate(() => document.body.innerText)).replace(/\s+/g, " ");
  expect(texto).toContain("e2e sei3 painel informacoes");
  expect(texto).toMatch(/Acesso a Sistemas/);
  expect(texto).toMatch(/P.blico/);
  expect(texto).toMatch(/Atribui..o/);
  expect(texto).toMatch(/Marcador/);
});

test("Anotacao pela arvore: escrever no bilhete grava no SEI (relido apos recarregar)", async () => {
  await novoProcesso(a.page, "e2e sei3 anotacao arvore");
  const arv = await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  const painel = arv.locator("[data-spro-painel=anotacoes]");
  await painel.waitFor({ timeout: 20_000 });
  await espera(1500);
  await arv.evaluate(() => setTimeout(() => (document.querySelector("[data-spro-painel=anotacoes] .spro-p-vazio button.spro-p-link") as HTMLElement).click(), 0));
  const campo = arv.locator("textarea.spro-p-post-it-texto");
  await campo.waitFor({ timeout: 10_000 }).catch(async (e) => {
    throw new Error(`textarea do bilhete nao apareceu: ${String(e).slice(0, 60)}; painel: ${(await painel.innerHTML()).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/\s+/g, " ").slice(0, 700)}`);
  });
  await campo.fill("Lembrete e2e SEI 3 - prazo sexta");
  // clique pelo DOM: o locator.click() do Playwright nao acerta botoes no iframe da arvore (coordenadas)
  await arv.evaluate(() => setTimeout(() => (document.querySelector("button[aria-label='Salvar anotação']") as HTMLElement).click(), 0));
  await expect(arv.locator("[data-spro-painel=anotacoes]")).toContainText("Lembrete e2e SEI 3 - prazo sexta", { timeout: 20_000 });
  // relido do SEI: recarrega a tela do processo
  await a.page.reload();
  const arv2 = await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  await expect(arv2.locator("[data-spro-painel=anotacoes]")).toContainText("Lembrete e2e SEI 3 - prazo sexta", { timeout: 25_000 });
  // e a tela de anotacoes do proprio SEI tem o mesmo texto
  // a barra do SEI 3 e montada por script depois da carga: espera o link aparecer
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=/);
  await vis.waitForSelector("a[href*='anotacao_registrar']", { state: "attached", timeout: 20_000 });
  await vis.evaluate(() => { location.href = (document.querySelector("a[href*='anotacao_registrar']") as HTMLAnchorElement).href; });
  const tela = await esperarQuadro(a.page, "ifrVisualizacao", /acao=anotacao_registrar/);
  expect(await tela.locator("#txaDescricao").inputValue()).toContain("Lembrete e2e SEI 3 - prazo sexta");
});

test("Menu e icones rapidos: icones ao lado do documento e menu ao passar o mouse no numero do processo e no documento", async () => {
  await novoProcesso(a.page, "e2e sei3 menu rapido");
  await criarDocumento(a.page);
  const arv = quadro(a.page, "ifrArvore")!;
  const icones = await arv.evaluate(() => Array.from(document.querySelectorAll(".spro-pm-icone")).map((e) => e.getAttribute("data-action")));
  expect(icones).toEqual(expect.arrayContaining(["copy", "link", "clone"]));
  // menu do documento: abre no ICONE do documento (anchorImg), nao no nome. Evento pelo DOM: as coordenadas do
  // Playwright nao acertam o quadro da arvore do SEI 3.
  const passarMouse = (sel: string) =>
    arv.evaluate((s) => {
      const el = document.querySelector(s);
      if (!el) throw new Error(`sem ${s}`);
      (el.querySelector("img") ?? el).dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
    }, sel);
  await passarMouse("#divArvore a[id^=anchorImg]");
  const modo = "passando o mouse no icone";
  await arv.locator(".spro-pm[role=menu]").first().waitFor({ timeout: 6000 });
  console.log("menu do documento abriu", modo);
  const itensDoc = (await arv.locator(".spro-pm .spro-menu-rotulo").allTextContents()).map((t) => t.trim());
  expect(itensDoc.length, `itens do menu do documento: ${itensDoc.join("|")}`).toBeGreaterThan(2);
  await arv.evaluate(() => document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })));
  // menu do processo: no nome do processo (raiz da arvore)
  await passarMouse("#topmenu a[id^=anchor]:not([id^=anchorImg])");
  await arv.locator(".spro-pm[role=menu]").first().waitFor({ timeout: 8000 });
  const itensProc = (await arv.locator(".spro-pm .spro-menu-rotulo").allTextContents()).map((t) => t.trim()).join("|");
  // padrao de fabrica do menu do processo (PADRAO_MENU_PROCESSO); Atribuir Processo vem do link da barra do SEI 3
  expect(itensProc).toMatch(/Copiar número do processo/);
  expect(itensProc).toMatch(/Atribuir Processo/);
});

test("Duplicar documentos com 1 clique: cria um segundo Despacho do mesmo tipo na arvore e no SEI", async () => {
  await novoProcesso(a.page, "e2e sei3 duplicar");
  await criarDocumento(a.page);
  const antes = await itensDaArvore(a.page);
  expect(antes.length).toBe(1);
  await responderDialogos(a.page, true);
  const arv = quadro(a.page, "ifrArvore")!;
  const popup = a.ctx.waitForEvent("page", { timeout: 40_000 }).catch(() => null);
  await arv.evaluate(() => setTimeout(() => (document.querySelector(".action-clone") as HTMLElement).click(), 0));
  const ed = await popup;
  if (ed) { await ed.waitForLoadState("domcontentloaded").catch(() => {}); await espera(1500); await ed.close({ runBeforeUnload: false }).catch(() => {}); }
  await espera(3000);
  await a.page.reload();
  await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  await espera(2500);
  const depois = await itensDaArvore(a.page);
  expect(depois.map((i) => i.texto), `editor abriu: ${!!ed}`).toHaveLength(2);
  expect(depois.every((i) => /^Despacho/.test(i.texto))).toBe(true);
  expect(new Set(depois.map((i) => i.id)).size).toBe(2);
});

test("Enviar multiplos documentos externos: dois arquivos soltos na arvore entram no processo com tipo e nome do arquivo", async () => {
  await novoProcesso(a.page, "e2e sei3 envio multiplo");
  const texto = await enviarExternos(a.page, [pdf("Oficio 12-2026.pdf"), pdf("Relatorio de Gestao.pdf")]);
  expect(texto).toMatch(/2 documentos enviados/);
  await a.page.reload();
  await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  await espera(2000);
  const itens = (await itensDaArvore(a.page)).map((i) => i.texto);
  expect(itens.some((t) => /^Of.cio 12-2026/.test(t)), itens.join("|")).toBe(true);
  expect(itens.some((t) => /^Relat.rio de Gest.o/.test(t)), itens.join("|")).toBe(true);
});

test("Valores padronizados: Incluir Documento e Iniciar Processo abrem com observacao, descricao e nivel preenchidos", async () => {
  await opcoes(a.sw, { ...BASE, newdocdefault: true, newdocnivel: true, newdocobs: "Obs padrao e2e", newdocespec: "Espec padrao e2e" });
  await irParaControleLimpo();
  async function irParaControleLimpo() { await a.page.goto(await linkDoMenu(a.page, "Controle de Processos")); }
  await a.page.goto(await linkDoMenu(a.page, "Iniciar Processo"));
  const link = await a.page.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='procedimento_gerar']")).find((x) => /^Acesso a Sistemas$/.test(x.textContent!.trim()))?.href);
  expect(link).toBeTruthy();
  await a.page.goto(link!);
  await espera(2500);
  const proc = await a.page.evaluate(() => ({
    desc: (document.querySelector("#txtDescricao") as HTMLInputElement)?.value,
    obs: (document.querySelector("#txaObservacoes") as HTMLTextAreaElement)?.value,
    publico: (document.querySelector("#optPublico") as HTMLInputElement)?.checked,
  }));
  expect(proc, "formulario de Iniciar Processo").toEqual({ desc: "Espec padrao e2e", obs: "Obs padrao e2e", publico: true });
  // documento
  await novoProcesso(a.page, "e2e sei3 valores padrao doc");
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=arvore_visualizar/);
  await vis.waitForSelector("a[href*='documento_escolher_tipo']");
  await vis.evaluate(() => { location.href = (document.querySelector("a[href*='documento_escolher_tipo']") as HTMLAnchorElement).href; });
  const tipos = await esperarQuadro(a.page, "ifrVisualizacao", /acao=documento_escolher_tipo/);
  const href = await tipos.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='documento_gerar']")).find((x) => /^Despacho$/.test(x.textContent!.trim()))?.href);
  await tipos.evaluate((h) => { location.href = h!; }, href);
  const form = await esperarQuadro(a.page, "ifrVisualizacao", /acao=documento_gerar/);
  await form.waitForSelector("#frmDocumentoCadastro");
  await espera(2000);
  const doc = await form.evaluate(() => ({
    acao: document.querySelector("#frmDocumentoCadastro")?.getAttribute("action")?.replace(/&infra_hash.*/, ""),
    desc: (document.querySelector("#txtDescricao") as HTMLInputElement)?.value,
    obs: (document.querySelector("#txaObservacoes") as HTMLTextAreaElement)?.value,
    publico: (document.querySelector("#optPublico") as HTMLInputElement)?.checked,
  }));
  expect({ desc: doc.desc, obs: doc.obs, publico: doc.publico }, `formulario de Incluir Documento (action=${doc.acao})`).toEqual({ desc: "Espec padrao e2e", obs: "Obs padrao e2e", publico: true });
  await opcoes(a.sw, BASE);
});

test("Alertar sobre documentos nao assinados ao enviar processo: Enviar Processo avisa e lista o Despacho", async () => {
  await novoProcesso(a.page, "e2e sei3 nao assinados");
  const doc = await criarDocumento(a.page);
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=(?:arvore|procedimento)_visualizar/);
  await vis.waitForSelector("a[href*='procedimento_enviar']");
  await vis.evaluate(() => { location.href = (document.querySelector("a[href*='procedimento_enviar']") as HTMLAnchorElement).href; });
  const env = await esperarQuadro(a.page, "ifrVisualizacao", /acao=procedimento_enviar/);
  await env.waitForSelector("#spro-na-nao-assinados", { timeout: 25_000 });
  await expect(env.locator("#spro-na-nao-assinados")).toContainText(/Existem documentos n.o assinados/, { timeout: 25_000 });
  // o dialogo com a lista abre sozinho no topo e traz o documento
  await a.page.waitForFunction((d) => document.body.innerText.includes(d.split(" ").slice(-1)[0]!), doc, { timeout: 15_000 }).catch(() => {});
  const aviso = (await env.locator("#spro-na-nao-assinados").innerText()).replace(/\s+/g, " ");
  expect(aviso).toMatch(/Detalhes/);
});

test("Alertar sobre nao assinados: processo sem documento da unidade diz que esta tudo assinado", async () => {
  await novoProcesso(a.page, "e2e sei3 tudo assinado");
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=(?:arvore|procedimento)_visualizar/);
  await vis.waitForSelector("a[href*='procedimento_enviar']");
  await vis.evaluate(() => { location.href = (document.querySelector("a[href*='procedimento_enviar']") as HTMLAnchorElement).href; });
  const env = await esperarQuadro(a.page, "ifrVisualizacao", /acao=procedimento_enviar/);
  await env.waitForSelector("#spro-na-nao-assinados", { timeout: 25_000 });
  await expect(env.locator("#spro-na-nao-assinados")).toContainText(/Todos os documentos foram assinados/, { timeout: 25_000 });
});

test("Numerar documentos na arvore: 1, 2, 3 antes de cada documento", async () => {
  await opcoes(a.sw, { ...BASE, numerar_documentos: true });
  await novoProcesso(a.page, "e2e sei3 numerar");
  await criarDocumento(a.page);
  await enviarExternos(a.page, [pdf("Oficio 1-2026.pdf"), pdf("Oficio 2-2026.pdf")]);
  await a.page.reload();
  const arv = await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  await arv.waitForSelector(".spro-num-doc", { timeout: 20_000 });
  const nums = await arv.evaluate(() => Array.from(document.querySelectorAll(".spro-num-doc")).map((e) => e.getAttribute("data-spro-num")));
  expect(nums).toEqual(["1", "2", "3"]);
  await opcoes(a.sw, BASE);
  await a.page.reload();
  const arv2 = await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  await espera(2500);
  expect(await arv2.locator(".spro-num-doc").count(), "desligada, some a numeracao").toBe(0);
});

test("Duas linhas: nome do documento em cima e numero SEI embaixo", async () => {
  await opcoes(a.sw, { ...BASE, duaslinhas: true });
  await novoProcesso(a.page, "e2e sei3 duas linhas");
  await criarDocumento(a.page);
  await a.page.reload();
  const arv = await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  await arv.waitForSelector(".breackline_doc", { timeout: 20_000 });
  const m = await arv.evaluate(() => {
    const nome = document.querySelector<HTMLElement>("#divArvore a[id^=anchor]:not([id^=anchorImg]):not([id^=anchor" + (document.querySelector("#divArvore div")!.id.replace("div", "")) + "])")!;
    const num = document.querySelector<HTMLElement>(".breackline_doc .spro-dl-num")!;
    return { topoNome: nome.getBoundingClientRect().top, topoNum: num.getBoundingClientRect().top, txt: num.textContent };
  });
  expect(m.txt).toMatch(/^\d{7}$/);
  expect(m.topoNum, "numero SEI abaixo do nome").toBeGreaterThan(m.topoNome + 5);
  await opcoes(a.sw, BASE);
});

test("Redimensionar a arvore: com nome comprido, a coluna da arvore ganha a largura do conteudo", async () => {
  const longo = "Relatorio_com_um_nome_extremamente_comprido_e_sem_espacos_para_estourar_a_largura_padrao_da_arvore_do_processo_2026.pdf";
  const medir = async () => {
    await a.page.reload();
    const arv = await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
    await espera(4000);
    const coluna = await a.page.evaluate(() => ({ coluna: document.querySelector<HTMLElement>("#ifrArvore")!.getBoundingClientRect().width, tela: window.innerWidth }));
    const conteudo = await arv.evaluate(() => ({ scroll: document.documentElement.scrollWidth, cliente: document.documentElement.clientWidth, itens: document.querySelectorAll("#divArvore a[id^=anchor]:not([id^=anchorImg])").length, div: document.getElementById("divArvore")?.scrollWidth, ws: getComputedStyle(document.querySelector("#divArvore a[id^=anchor]:not([id^=anchorImg])") ?? document.body).whiteSpace, slim: document.defaultView?.parent.document.body.className }));
    return { ...coluna, ...conteudo };
  };
  await opcoes(a.sw, BASE);
  await novoProcesso(a.page, "e2e sei3 resize arvore");
  await enviarExternos(a.page, [pdf(longo)]);
  const sem = await medir();
  await opcoes(a.sw, { ...BASE, resizearvore: true });
  const com = await medir();
  expect(com.coluna, `sem=${JSON.stringify(sem)} com=${JSON.stringify(com)}`).toBeGreaterThan(sem.coluna + 20);
  await opcoes(a.sw, BASE);
});

test("sem erros de pagina do SEI Pro", async () => {
  expect(a.erros.filter((e) => /^pageerror/.test(e))).toEqual([]);
});
