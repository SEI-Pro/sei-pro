import { expect, test } from "@playwright/test";
import { type Ambiente, abrirAmbiente, criarDocumento, criarProcesso, entrar, esperarQuadro, espera, opcoes, quadro } from "./apoio";
import { abrirItem, criarZip, enviarExternos, itensDaArvore, novoProcesso, PDF_MINIMO } from "./apoio-arvore";

/**
 * Visualizacao de documentos no SEI 3 local: abrir em nova aba e baixar Word/HTML, Hashcode, video, ZIP, paragrafos
 * numerados e o icone de excluir no fim da barra.
 */
// sem modo serial: uma falha nao pode pular o resto (o worker reabre o ambiente depois de uma falha)

const BASE = { infoarvore: true, menurapido: true, uploaddocsexternos: true, visualizarzip: true, movericone: true };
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

test("Abrir em nova aba e baixar em Word/HTML: tres botoes no canto do visualizador e os downloads chegam", async () => {
  await novoProcesso(a.page, "e2e sei3 nova aba e download");
  await criarDocumento(a.page);
  const [d] = await itensDaArvore(a.page);
  await abrirItem(a.page, d!.id);
  const vis = quadro(a.page, "ifrVisualizacao")!;
  await vis.waitForSelector("a.openNewTab", { timeout: 15_000 });
  expect(await vis.locator("a.openNewTab").count()).toBe(3);
  // nova aba
  const href = await vis.locator("a.openNewTab").first().getAttribute("href");
  const [aba] = await Promise.all([a.ctx.waitForEvent("page", { timeout: 15_000 }).catch((e) => { throw new Error(`botao "Abrir em nova aba" nao abriu aba (href=${href}): ${String(e).slice(0, 60)}`); }), vis.evaluate(() => setTimeout(() => (document.querySelector("a.openNewTab") as HTMLElement).click(), 0))]);
  await aba.waitForLoadState("domcontentloaded");
  expect(aba.url()).toMatch(/acao=documento_visualizar/);
  expect(await aba.locator("body").innerText()).toMatch(/DESPACHO/i);
  await aba.close();
  // HTML
  const [dlHtml] = await Promise.all([a.page.waitForEvent("download", { timeout: 30_000 }), vis.evaluate((k) => setTimeout(() => (document.querySelector(`a.openNewTab[data-spro-tip*='${k}']`) as HTMLElement).click(), 0), "HTML")]);
  expect(dlHtml.suggestedFilename()).toMatch(/\.html?$/i);
  // DOCX
  const [dlDocx] = await Promise.all([a.page.waitForEvent("download", { timeout: 30_000 }), vis.evaluate((k) => setTimeout(() => (document.querySelector(`a.openNewTab[data-spro-tip*='${k}']`) as HTMLElement).click(), 0), "DOCX")]);
  expect(dlDocx.suggestedFilename()).toMatch(/\.docx$/i);
  const caminho = await dlDocx.path();
  const { readFile } = await import("node:fs/promises");
  expect((await readFile(caminho)).subarray(0, 2).toString(), "DOCX e um ZIP (PK)").toBe("PK");
});

test("Verificar Hashcode: o botao aparece no documento externo e a conferencia com o mesmo arquivo bate", async () => {
  await novoProcesso(a.page, "e2e sei3 hashcode");
  await enviarExternos(a.page, [pdf("Oficio 9-2026.pdf")]);
  const [d] = await itensDaArvore(a.page);
  await abrirItem(a.page, d!.id);
  const vis = quadro(a.page, "ifrVisualizacao")!;
  await vis.waitForSelector("#iconIntegrityPro", { timeout: 15_000 });
  await vis.evaluate(() => setTimeout(() => (document.querySelector("#iconIntegrityPro") as HTMLElement).click(), 0));
  // o modal do SEI Pro (<dialog class="spro-dialogo">, barra-documento/src/hash) abre na pagina de topo ou num quadro
  const fim = Date.now() + 30_000;
  let onde: typeof vis | typeof a.page | null = null;
  while (!onde) {
    for (const f of [a.page.mainFrame(), ...a.page.frames()]) if (await f.locator("dialog.spro-dialogo[open]").count().catch(() => 0)) onde = f as never;
    if (onde) break;
    if (Date.now() > fim) throw new Error("dialogo do Hashcode nao abriu");
    await espera(500);
  }
  const dlg = (onde as typeof a.page).locator("dialog.spro-dialogo[open]").last();
  await expect(dlg).toContainText(/[0-9a-f]{32,}/i, { timeout: 30_000 });
  const hash = (await dlg.innerText()).match(/[0-9a-f]{64}/i)?.[0] ?? (await dlg.innerText()).match(/[0-9a-f]{32,}/i)?.[0];
  console.log("dialogo Hashcode:", (await dlg.innerText()).replace(/\s+/g, " ").slice(0, 300));
  const { createHash } = await import("node:crypto");
  const esperado = [createHash("sha256").update(PDF_MINIMO).digest("hex"), createHash("sha1").update(PDF_MINIMO).digest("hex"), createHash("md5").update(PDF_MINIMO).digest("hex")];
  expect(esperado.map((h) => h.toLowerCase()), `hash mostrado ${hash}`).toContain(hash!.toLowerCase());
});

test("Reproduzir video: documento de video ganha o player com loop e sem som", async () => {
  test.skip(true, "o SEI 3 local so aceita pdf e zip no upload (extensoes permitidas da instancia): nao da para criar documento de video");
  await novoProcesso(a.page, "e2e sei3 video");
  const texto = await enviarExternos(a.page, [{ nome: "Gravacao da audiencia.mp4", conteudo: Buffer.from("00000020667479706d703432", "hex"), mime: "video/mp4" }]);
  const itens = await itensDaArvore(a.page);
  expect(itens.length, `envio do video: ${texto}`).toBe(1);
  await abrirItem(a.page, itens[0]!.id);
  const vis = quadro(a.page, "ifrVisualizacao")!;
  await vis.waitForSelector("#divVideo video", { timeout: 20_000 });
  const v = await vis.evaluate(() => {
    const e = document.querySelector("#divVideo video") as HTMLVideoElement;
    return { loop: e.loop, muted: e.muted, controls: e.controls, src: e.querySelector("source")?.getAttribute("src") ?? "" };
  });
  expect(v).toMatchObject({ loop: true, muted: true, controls: true });
  expect(v.src).toMatch(/documento_download_anexo/);
});

test("Pre-visualizar ZIP: lista os arquivos do pacote e baixa so o escolhido", async () => {
  await novoProcesso(a.page, "e2e sei3 zip");
  await enviarExternos(a.page, [{ nome: "pacote.zip", conteudo: criarZip({ "a.txt": "ola", "pasta/b.txt": "mundo" }), mime: "application/zip" }]);
  const [d] = await itensDaArvore(a.page);
  await abrirItem(a.page, d!.id);
  const vis = quadro(a.page, "ifrVisualizacao")!;
  await vis.waitForSelector("button.seipro-zip-ver", { timeout: 15_000 });
  await vis.evaluate(() => setTimeout(() => (document.querySelector("button.seipro-zip-ver") as HTMLElement).click(), 0));
  await vis.waitForSelector(".seipro-zip-lista li", { timeout: 20_000 }).catch(async (e) => {
    const estado = await vis.evaluate(() => document.querySelector("#divZip")?.textContent?.replace(/\s+/g, " ") ?? "sem #divZip");
    throw new Error(`lista do ZIP nao apareceu; estado do bloco: ${estado}; ${String(e).slice(0, 80)}`);
  });
  const lista = (await vis.locator(".seipro-zip-lista").innerText()).replace(/\s+/g, " ");
  expect(lista).toContain("a.txt");
  expect(lista).toContain("b.txt");
  const [dl] = await Promise.all([a.page.waitForEvent("download", { timeout: 30_000 }), vis.evaluate(() => setTimeout(() => { const b = Array.from(document.querySelectorAll<HTMLElement>(".seipro-zip-lista button")).find((x) => /b\.txt/.test(x.textContent ?? "")); b!.click(); }, 0))]);
  expect(dl.suggestedFilename()).toBe("b.txt");
  const { readFile } = await import("node:fs/promises");
  expect((await readFile((await dl.path())!)).toString()).toBe("mundo");
});

test("Paragrafos numerados: com a opcao ligada o texto do documento ganha a classe de numeracao", async () => {
  await novoProcesso(a.page, "e2e sei3 paragrafos");
  await criarDocumento(a.page);
  const [d] = await itensDaArvore(a.page);
  const contar = async () => {
    await abrirItem(a.page, d!.id);
    const vis = quadro(a.page, "ifrVisualizacao")!;
    const fr = vis.childFrames().find((f) => f.name() === "ifrArvoreHtml") ?? vis.childFrames()[0]!;
    await espera(2500);
    return fr.evaluate(() => document.querySelectorAll("p.linhaNumerada").length);
  };
  await opcoes(a.sw, { ...BASE, linhanumerada: true });
  await a.page.reload();
  const ligado = await contar();
  expect(ligado, "paragrafos numerados com a opcao ligada").toBeGreaterThan(0);
  await opcoes(a.sw, BASE);
  await a.page.reload();
  expect(await contar(), "desligada, nenhum").toBe(0);
});

test("Mover icone de excluir para o fim: Excluir fica depois dos icones do SEI Pro (e antes, com a opcao desligada)", async () => {
  await novoProcesso(a.page, "e2e sei3 mover excluir");
  await criarDocumento(a.page);
  const [d] = await itensDaArvore(a.page);
  const posicao = async () => {
    await abrirItem(a.page, d!.id);
    const vis = quadro(a.page, "ifrVisualizacao")!;
    await espera(2500);
    return vis.evaluate(() => {
      const nomes = Array.from(document.querySelectorAll("#divArvoreAcoes a")).map((x) => x.querySelector("img")?.getAttribute("alt") ?? x.textContent?.trim() ?? "");
      return { nomes, ultimo: nomes[nomes.length - 1], idx: nomes.indexOf("Excluir"), total: nomes.length };
    });
  };
  const ligado = await posicao();
  expect(ligado.ultimo, `barra: ${ligado.nomes.join(" | ")}`).toBe("Excluir");
  await opcoes(a.sw, { ...BASE, movericone: false });
  await a.page.reload();
  const desligado = await posicao();
  expect(desligado.idx, `desligado: ${desligado.nomes.join(" | ")}`).toBeLessThan(desligado.total - 1);
  await opcoes(a.sw, BASE);
});

test("sem erros de pagina do SEI Pro", async () => {
  expect(a.erros.filter((e) => /^pageerror/.test(e))).toEqual([]);
});
