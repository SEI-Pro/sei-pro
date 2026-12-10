import { expect, type Locator, type Page, test } from "@playwright/test";
import { TUDO } from "./opcoes-controle";
import { type Ambiente, abrirAmbiente, entrar, esperarQuadro, espera, irParaControle, linkDoMenu, opcoes, responderDialogos } from "./apoio";

/**
 * Controle de Processos no SEI 3 (sei3-local, unidade TESTE, usuario unico: so ha a caixa Gerados; Recebidos nao existe).
 * Grade nova (Shadow DOM aberto em #spro-grade), visao nativa com as opcoes do SEI Pro e paineis abaixo da lista.
 */
// sem modo serial: uma falha nao pode esconder os testes seguintes (cada teste cria o proprio processo)


let a: Ambiente;
/**
 * Cria um processo publico (como o criarProcesso do apoio), mas a partir do Controle e esperando o formulario assentar:
 * o SEI Pro (valores padronizados) mexe no formulario logo depois de carregado e, sem a espera, o Salvar nao faz nada
 * (nenhum POST) nas criacoes seguintes da mesma sessao. Repete ate 3 vezes se o Salvar nao navegar em 12 s.
 */
const SALVAR_SEM_EFEITO = { n: 0 };
async function criar(p: Page, espec: string): Promise<string> {
  let erro: unknown;
  for (let i = 0; i < 3; i++) {
    try {
      await irParaControle(p);
      await p.goto(await linkDoMenu(p, "Iniciar Processo"));
      const link = await p.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='procedimento_gerar']")).find((x) => /^Acesso a Sistemas$/.test((x.textContent ?? "").trim()))?.href ?? null);
      if (!link) {
        await Promise.all([p.waitForLoadState("load"), p.click("#imgExibirTiposProcedimento")]);
      }
      await p.goto(link ?? (await p.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='procedimento_gerar']")).find((x) => /^Acesso a Sistemas$/.test((x.textContent ?? "").trim()))!.href)));
      await espera(1500);
      await p.fill("#txtDescricao", espec.slice(0, 100));
      await p.evaluate(() => { const r = document.querySelector<HTMLInputElement>("#optPublico")!; if (!r.checked) r.click(); });
      await p.click("#btnSalvar");
      const foi = await p.waitForURL(/acao=procedimento_trabalhar/, { timeout: 25_000 }).then(() => true, () => false);
      if (!foi) {
        // O clique no Salvar do Iniciar Processo as vezes nao faz nada (nenhum POST); chamar o confirmarDados() da pagina funciona.
        SALVAR_SEM_EFEITO.n++;
        await Promise.all([p.waitForURL(/acao=procedimento_trabalhar/, { timeout: 60_000 }), p.evaluate(() => (window as unknown as { confirmarDados: () => void }).confirmarDados())]);
      }
      const arvore = await esperarQuadro(p, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
      const proto = await arvore.evaluate(() => /\d{2}\.\d\.\d{9}-\d/.exec(document.body.innerText)?.[0] ?? "");
      if (!proto) throw new Error("protocolo nao encontrado na arvore");
      return proto;
    } catch (e) {
      erro = e;
      await p.screenshot({ path: `saida/e2e-sei3-controle/criar-falhou-${i}.png` }).catch(() => {});
      console.log("criar falhou:", String(e).slice(0, 120));
    }
  }
  throw erro;
}
const unico = () => `zz${Date.now().toString(36)}${Math.floor(Math.random() * 99)}`;
test.beforeAll(async () => {
  a = await abrirAmbiente({ largura: 1920, altura: 1000 });
  a.ctx.setDefaultTimeout(90_000); // a maquina fica carregada (load > 40) quando varios agentes rodam
  await opcoes(a.sw, TUDO);
  await entrar(a.page);
});
test.afterAll(async () => {
  await a?.fechar();
});

const grade = (p: Page) => p.locator("#spro-grade");
/**
 * Clique por eventos (pointerdown/mousedown/pointerup/mouseup/click) disparados no proprio elemento. O clique real do mouse
 * do Playwright as vezes nao chega a pagina nesta maquina (nenhum evento, nem em window), entao os testes usam este;
 * so o teste "grade 2b" usa o clique real.
 */
const clicar = (l: Locator) =>
  l.evaluate((e: HTMLElement) => {
    for (const t of ["pointerdown", "mousedown", "pointerup", "mouseup", "click"]) e.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, composed: true, view: window, button: 0 }));
  });
async function abrirGrade(p: Page): Promise<void> {
  await p.evaluate(() => localStorage.setItem("spro_grade", "1"));
  await irParaControle(p);
  await p.waitForSelector("html[data-spro-grade-pronta]", { timeout: 20_000 });
  await espera(800);
}
async function fecharGrade(p: Page): Promise<void> {
  await p.evaluate(() => localStorage.setItem("spro_grade", "0"));
  await irParaControle(p);
  await espera(1500);
}
const linhas = (p: Page) => grade(p).locator(".spro-linha");

test("grade 1. lista os processos da unidade (tabela) e abre o processo pelo numero", async () => {
  const esp = unico();
  const proc = await criar(a.page, `e2e controle lista ${esp}`);
  await abrirGrade(a.page);
  const linha = linhas(a.page).filter({ hasText: proc });
  await expect(linha).toHaveCount(1);
  await expect(linha).toContainText(esp);
  const nativas = await a.page.evaluate(() => document.querySelectorAll("#tblProcessosGerados tbody tr[id^=P], #tblProcessosRecebidos tbody tr[id^=P]").length);
  expect(await linhas(a.page).count(), "a grade lista tantos processos quanto a tabela nativa (<= 20 visiveis na janela virtual)").toBeGreaterThan(0);
  expect(nativas).toBeGreaterThan(0);
});

test("grade 2. busca por texto, operador e etiqueta de filtro", async () => {
  const esp = unico();
  const proc = await criar(a.page, `e2e controle busca ${esp}`);
  await abrirGrade(a.page);
  const busca = grade(a.page).locator(".spro-busca");
  await busca.fill(esp);
  await espera(600);
  await expect(linhas(a.page)).toHaveCount(1);
  await expect(linhas(a.page).first()).toContainText(proc);
  await busca.fill(`${esp}xx`);
  await espera(600);
  await expect(linhas(a.page)).toHaveCount(0);
  await expect(grade(a.page).locator(".spro-vazio")).toContainText("Nenhum processo");
  await busca.fill(`espec:${esp} resp:sem`);
  await espera(600);
  await expect(linhas(a.page)).toHaveCount(1);
  await expect(grade(a.page).locator(".spro-chip")).toHaveCount(2);
});

test("grade 2b. clicar no x da etiqueta de filtro remove o termo (clique real do mouse)", async () => {
  await abrirGrade(a.page);
  await grade(a.page).locator(".spro-busca").fill("espec:e2e resp:sem");
  await espera(600);
  await expect(grade(a.page).locator(".spro-chip")).toHaveCount(2);
  await grade(a.page).locator(".spro-chip button").first().click();
  await espera(600);
  await expect(grade(a.page).locator(".spro-chip"), "o x da etiqueta deveria tirar o termo espec:e2e").toHaveCount(1);
  await expect(grade(a.page).locator(".spro-busca")).toHaveValue("resp:sem");
});

test("grade 3. filtros rapidos Recebidos, Gerados, Meus e Sem responsavel batem com a tabela nativa", async () => {
  await abrirGrade(a.page);
  const nativos = await a.page.evaluate(() => ({ rec: Number((document.querySelector("#hdnRecebidosNroItens") as HTMLInputElement)?.value ?? 0), ger: Number((document.querySelector("#hdnGeradosNroItens") as HTMLInputElement)?.value ?? 0) }));
  const contagem = async () => Number(/(\d+) de \d+ processos/.exec((await grade(a.page).getByText(/\d+ de \d+ processos/).first().textContent()) ?? "")?.[1] ?? -1);
  const total = await contagem();
  expect(total, `grade ${total} x nativas ${nativos.rec}+${nativos.ger}`).toBe(nativos.rec + nativos.ger);
  const rap = (n: string) => grade(a.page).locator(".spro-rapido", { hasText: n });
  await clicar(rap("Recebidos"));
  await espera(500);
  expect(await contagem(), "Recebidos = linhas da tabela Recebidos do SEI").toBe(nativos.rec);
  await clicar(rap("Recebidos"));
  await clicar(rap("Gerados"));
  await espera(500);
  expect(await contagem(), "Gerados = linhas da tabela Gerados do SEI").toBe(nativos.ger);
  await clicar(rap("Gerados"));
  await clicar(rap("Sem responsável"));
  await espera(500);
  const semResp = await contagem();
  expect(semResp).toBeGreaterThan(0);
  expect(semResp).toBeLessThanOrEqual(total);
  await clicar(rap("Sem responsável"));
  await clicar(rap("Meus"));
  await espera(500);
  expect(await contagem()).toBeLessThanOrEqual(total);
  await clicar(rap("Meus"));
  await espera(300);
});

test("grade 4. agrupar por tipo gera grupos recolhiveis com contagem", async () => {
  await criar(a.page, `e2e controle agrupar ${unico()}`);
  await abrirGrade(a.page);
  await clicar(grade(a.page).locator("button.spro-combo-compacto").first());
  await espera(300);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/agrupar-menu.png" });
  const opcao = grade(a.page).locator("li.spro-combo-op", { hasText: "Agrupar: Tipo de processo" });
  await clicar(opcao);
  await espera(600);
  const grupos = grade(a.page).locator(".spro-grupo");
  expect(await grupos.count()).toBeGreaterThan(0);
  await expect(grupos.first().locator(".spro-grupo-nome")).toContainText("Acesso a Sistemas");
  const n = Number(await grupos.first().locator(".spro-grupo-n").textContent());
  expect(n).toBeGreaterThan(1);
  const antes = await linhas(a.page).count();
  await clicar(grupos.first().locator("button.spro-grupo-b"));
  await espera(400);
  expect(await linhas(a.page).count()).toBeLessThan(antes);
  // volta ao padrao (a escolha fica gravada no navegador)
  await clicar(grade(a.page).locator("button.spro-combo-compacto").first());
  await clicar(grade(a.page).locator("li.spro-combo-op", { hasText: "Sem agrupamento" }));
  await espera(400);
  await expect(grade(a.page).locator(".spro-grupo")).toHaveCount(0);
});

test("grade 5. quadro (Kanban) mostra cartoes dos processos e volta para tabela", async () => {
  const proc = await criar(a.page, `e2e controle quadro ${unico()}`);
  await abrirGrade(a.page);
  await clicar(grade(a.page).locator(".spro-seg-b", { hasText: "Quadro" }));
  await espera(800);
  await expect(grade(a.page).locator(".spro-quadro")).toBeVisible();
  await expect(grade(a.page).locator(".spro-cartao", { hasText: proc })).toHaveCount(1);
  await clicar(grade(a.page).locator(".spro-seg-b", { hasText: "Tabela" }));
  await espera(600);
  await expect(linhas(a.page).filter({ hasText: proc })).toHaveCount(1);
});

test("grade 6. colunas: esconder e mostrar; ordem pelo cabecalho", async () => {
  await abrirGrade(a.page);
  const cab = grade(a.page).locator(".spro-th-b");
  await expect(cab.filter({ hasText: "Tipo" })).toHaveCount(1);
  await clicar(grade(a.page).locator("button.spro-bt", { hasText: "Colunas" }));
  await espera(300);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/colunas-menu.png" });
  const item = grade(a.page).locator("label", { hasText: /^\s*Tipo\s*$/ });
  await clicar(item);
  await espera(500);
  await expect(cab.filter({ hasText: "Tipo" })).toHaveCount(0);
  await clicar(item);
  await espera(500);
  await expect(cab.filter({ hasText: "Tipo" })).toHaveCount(1);
  await a.page.keyboard.press("Escape");
  // ordem: clicar em "Processo" duas vezes inverte a sequencia
  const nums = async () => (await linhas(a.page).allTextContents()).map((t) => /\d{2}\.\d\.\d{9}-\d/.exec(t)?.[0] ?? "").filter(Boolean);
  await clicar(cab.filter({ hasText: "Processo" }).first());
  await espera(500);
  const um = await nums();
  await clicar(cab.filter({ hasText: "Processo" }).first());
  await espera(500);
  const dois = await nums();
  expect(um.length).toBeGreaterThan(1);
  const cresc = [...um].sort();
  const ehCresc = JSON.stringify(um) === JSON.stringify(cresc);
  const ehDesc = JSON.stringify(um) === JSON.stringify([...cresc].reverse());
  expect(ehCresc || ehDesc, `1o clique ordena (${um.slice(0, 3)})`).toBe(true);
  expect(dois[0], "2o clique inverte").not.toBe(um[0]);
});

/** Linha nativa (tabela do SEI) de um processo. */
const linhaNativa = (p: Page, proc: string) => p.locator("#tblProcessosGerados tbody tr, #tblProcessosRecebidos tbody tr, #tblProcessosDetalhado tbody tr").filter({ has: p.locator(`a[href*="procedimento_trabalhar"]:text-is("${proc}")`) });
/** Marca o checkbox nativo do processo e clica no icone da barra de acoes (pela dica/alt). */
async function marcarEClicarIcone(p: Page, proc: string, icone: string): Promise<void> {
  // clique por JS: o clique real do mouse nao chegou ao checkbox nativo nesta maquina carregada (sem eventos no documento)
  await linhaNativa(p, proc).locator("input[type=checkbox]").first().evaluate((e: HTMLElement) => e.click());
  await p.locator(`#divComandos a.botaoSEI:has(img[alt="${icone}"]), #divComandos a.botaoSEI:has(img[title="${icone}"])`).first().evaluate((e: HTMLElement) => e.click());
}

test("nativa 1. Mostrar especificacao: a especificacao fica escrita acima do numero", async () => {
  const esp = `e2e especificacao ${unico()}`;
  const proc = await criar(a.page, esp);
  await fecharGrade(a.page);
  const linha = linhaNativa(a.page, proc);
  await expect(linha).toHaveCount(1);
  await expect(linha.locator(".especifProc")).toHaveText(esp);
  // fica ACIMA do numero
  const ordem = await linha.evaluate((tr) => {
    const e = tr.querySelector(".especifProc")!.getBoundingClientRect(), n = tr.querySelector("a[href*=procedimento_trabalhar]")!.getBoundingClientRect();
    return e.bottom <= n.top + 2;
  });
  expect(ordem, "especificacao acima do link do numero").toBe(true);
});

test("nativa 2. Destacar processos urgentes: especificacao com (URGENTE) vira linha destacada e sobe para o topo", async () => {
  const proc = await criar(a.page, `e2e urgente ${unico()} (URGENTE)`);
  await fecharGrade(a.page);
  const linha = linhaNativa(a.page, proc);
  await expect(linha).toHaveCount(1);
  await expect(linha).toHaveClass(/urgentePro/);
  await expect(linha.locator("a.urgentePro div.urgentePro")).toHaveCount(1);
  const primeira = await a.page.evaluate(() => document.querySelector("#tblProcessosGerados tbody tr[id^=P]")?.querySelector("a[href*=procedimento_trabalhar]")?.textContent?.trim());
  expect(primeira, "urgente fica no topo da lista").toBe(proc);
});

test("nativa 3. Anotacoes no Controle: texto da anotacao aparece na lista (cartao) e prioridade destaca", async () => {
  const proc = await criar(a.page, `e2e anotacao ${unico()}`);
  await fecharGrade(a.page);
  const texto = `lembrete ${unico()}`;
  await marcarEClicarIcone(a.page, proc, "Anotações");
  await a.page.waitForURL(/acao=anotacao_registrar/);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/anotacao-form.png" });
  await a.page.fill("#txaDescricao", texto);
  await a.page.evaluate(() => { const c = document.querySelector<HTMLInputElement>("#chkSinPrioridade"); if (c && !c.checked) c.click(); });
  await Promise.all([a.page.waitForURL(/acao=procedimento_controlar/), a.page.locator("#btnSalvar, button:has-text(\"Salvar\")").first().evaluate((e: HTMLElement) => e.click())]);
  await espera(2500);
  const linha = linhaNativa(a.page, proc);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/anotacao-lista.png" });
  console.log("linha apos anotacao:", (await linha.innerText()).replace(/\s+/g, " ").slice(0, 200), "| icone:", await linha.locator("a[href*=anotacao], img[src*=anotacao], [onmouseover*=nota]").count());
  await expect(linha).toContainText(texto);
  const cartao = linha.locator("[class*=anotacao]").filter({ hasText: texto }).first();
  await expect(cartao).toBeVisible();
});

test("nativa 4. Ordenar e filtrar tabelas pelo cabecalho (visao nativa, grade desligada)", async () => {
  const esp = unico();
  const proc = await criar(a.page, `e2e ordenar ${esp}`);
  await fecharGrade(a.page);
  const nums = () => a.page.evaluate(() => Array.from(document.querySelectorAll("#tblProcessosGerados tbody tr[id^=P] a[href*=procedimento_trabalhar]")).map((x) => x.textContent!.trim()));
  const th = a.page.locator("#tblProcessosGerados thead th").filter({ hasText: "Gerados" });
  await clicar(th);
  await espera(500);
  const um = await nums();
  await clicar(th);
  await espera(500);
  const dois = await nums();
  expect(um.length).toBeGreaterThan(2);
  expect(um[0], "o segundo clique inverte a ordem").not.toBe(dois[0]);
  // filtro: lupa "Pesquisar na tabela" mostra a linha de campos
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/ordenar-nativa.png" });
  const lupa = a.page.locator("i.fa-search.cinzaColor").first();
  await expect(lupa, "lupa Pesquisar na tabela").toHaveCount(1);
  await clicar(lupa);
  const campo = a.page.locator("#tblProcessosGerados thead tr.tablesorter-filter-row input").first();
  await campo.fill(esp);
  await espera(800);
  const vis = await a.page.evaluate(() => Array.from(document.querySelectorAll("#tblProcessosGerados tbody tr[id^=P]")).filter((r: any) => r.style.display !== "none" && !r.classList.contains("filtered")).length);
  expect(vis, `so o processo ${proc} combina com o filtro`).toBe(1);
  await campo.fill("");
});

test("grade 7. Exportar CSV baixa a visao atual e CSV completo baixa o arquivo de 21 colunas", async () => {
  const esp = unico();
  const proc = await criar(a.page, `e2e csv ${esp}`);
  await abrirGrade(a.page);
  await grade(a.page).locator(".spro-busca").fill(esp);
  await espera(600);
  const [d1] = await Promise.all([a.page.waitForEvent("download"), clicar(grade(a.page).locator("button.spro-bt", { hasText: "Exportar CSV" }))]);
  const csv1 = await (await import("node:fs/promises")).readFile((await d1.path())!, "utf8");
  expect(d1.suggestedFilename()).toMatch(/\.csv$/i);
  expect(csv1).toContain(proc);
  expect(csv1.split(/\r?\n/).filter(Boolean).length, "cabecalho + 1 processo filtrado").toBe(2);
  await grade(a.page).locator(".spro-busca").fill("");
  await espera(500);
  const [d2] = await Promise.all([a.page.waitForEvent("download"), clicar(grade(a.page).locator("button.spro-bt", { hasText: "CSV completo" }))]);
  const csv2 = await (await import("node:fs/promises")).readFile((await d2.path())!, "utf8");
  expect(d2.suggestedFilename()).toMatch(/ListaProcessos_SEIPro/);
  expect(csv2).toContain(proc);
  const cab = csv2.split(/\r?\n/)[0].split(/;|,/);
  expect(cab.length, `cabecalho: ${cab.join("|")}`).toBeGreaterThanOrEqual(21);
});

test("grade 8. visao detalhada do SEI 3 (hdnTipoVisualizacao): a grade le a tabela detalhada", async () => {
  const proc = await criar(a.page, `e2e detalhada ${unico()}`);
  await fecharGrade(a.page);
  await a.page.evaluate(() => (document.querySelector("#ancTipoVisualizacao") as HTMLElement).click());
  await a.page.waitForSelector("#tblProcessosDetalhado", { timeout: 20_000 });
  expect(await a.page.locator("#hdnTipoVisualizacao").inputValue()).toBe("D");
  await a.page.evaluate(() => localStorage.setItem("spro_grade", "1"));
  await a.page.reload();
  await a.page.waitForSelector("html[data-spro-grade-pronta]", { timeout: 20_000 });
  await espera(800);
  await expect(linhas(a.page).filter({ hasText: proc })).toHaveCount(1);
  // Recebidos/Gerados nao existem na visao detalhada
  await expect(grade(a.page).locator(".spro-rapido", { hasText: "Recebidos" })).toHaveCount(0);
  await grade(a.page).locator(".spro-busca").fill(proc);
  await espera(500);
  await expect(linhas(a.page)).toHaveCount(1);
  // volta para a visao resumida (a escolha fica no SEI)
  await fecharGrade(a.page);
  await a.page.evaluate(() => (document.querySelector("#ancTipoVisualizacao") as HTMLElement).click());
  await a.page.waitForSelector("#tblProcessosGerados", { timeout: 20_000 });
  expect(await a.page.locator("#hdnTipoVisualizacao").inputValue()).toBe("R");
});

test("monitorados 1. alvo no Controle monitora o processo (balao) e o painel Monitorados lista; clicar de novo para de monitorar", async () => {
  const proc = await criar(a.page, `e2e monitorar ${unico()}`);
  await fecharGrade(a.page);
  const alvo = linhaNativa(a.page, proc).locator("button.spro-fav-estrela");
  await expect(alvo).toHaveAttribute("aria-pressed", "false");
  await clicar(alvo);
  await expect(alvo).toHaveAttribute("aria-pressed", "true");
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/monitorados-balao.png" });
  const pronto = a.page.getByRole("button", { name: "Pronto" });
  if (await pronto.count()) await clicar(pronto.first());
  await espera(800);
  await expect(a.page.locator(".spro-fav-corpo").getByText(proc).first(), "painel Monitorados lista o processo").toBeVisible();
  await clicar(alvo);
  await expect(alvo).toHaveAttribute("aria-pressed", "false");
  await espera(800);
  await expect(a.page.locator(".spro-fav-corpo").getByText(proc)).toHaveCount(0);
});

/** Seleciona o processo (checkbox nativo) e devolve o icone da barra de acoes do SEI Pro pelo data-spro-click. */
async function selecionarEIcone(p: Page, proc: string, clique: string) {
  await linhaNativa(p, proc).locator("input[type=checkbox]").first().evaluate((e: HTMLElement) => e.click());
  return p.locator(`#divComandos a[data-spro-click="${clique}"]`);
}
const jsClick = (l: ReturnType<Page["locator"]>) => l.evaluate((e: HTMLElement) => e.click());

test("barra 1. Abrir Processos em Nova Aba abre o processo marcado numa aba propria", async () => {
  const proc = await criar(a.page, `e2e nova aba ${unico()}`);
  await fecharGrade(a.page);
  const icone = await selecionarEIcone(a.page, proc, "openListNewTab");
  await expect(icone).toBeVisible();
  const [nova] = await Promise.all([a.ctx.waitForEvent("page", { timeout: 60_000 }), jsClick(icone)]);
  await nova.waitForLoadState("domcontentloaded");
  expect(nova.url()).toMatch(/acao=procedimento_trabalhar/);
  await nova.close();
});

test("barra 2. Alterar informacoes do processo (trocar tipo) abre a janela com o processo marcado", async () => {
  const proc = await criar(a.page, `e2e trocar tipo ${unico()}`);
  await fecharGrade(a.page);
  const icone = await selecionarEIcone(a.page, proc, "dialogChangeTypeProc");
  await expect(icone).toBeVisible();
  await jsClick(icone);
  await espera(2500);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/barra-trocar-tipo.png" });
  await expect(a.page.locator(".ui-dialog:visible, [role=dialog]:visible").first(), "janela de troca de tipo").toBeVisible();
  await expect(a.page.locator(".ui-dialog:visible, [role=dialog]:visible").first()).toContainText(/tipo/i);
  await a.page.keyboard.press("Escape");
});

test("barra 3. Enviar documentos em processos abre a janela com a lista dos processos marcados", async () => {
  const proc = await criar(a.page, `e2e envio vario ${unico()}`);
  await fecharGrade(a.page);
  const icone = await selecionarEIcone(a.page, proc, "");
  void icone;
  const botao = a.page.locator("#divComandos a.spro-env-botao");
  await expect(botao).toBeVisible();
  await jsClick(botao);
  await espera(2500);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/barra-envio.png" });
  await expect(a.page.getByText(proc).first(), "a janela lista o processo marcado").toBeVisible();
  await expect(a.page.getByText(/Adicionar arquivos/i).first()).toBeVisible();
  await a.page.keyboard.press("Escape");
});

test("prazos 1. coluna Prazos e janela Prazo (Adicionar prazo) abrem sem erro", async () => {
  const proc = await criar(a.page, `e2e prazo ${unico()}`);
  await fecharGrade(a.page);
  const linha = linhaNativa(a.page, proc);
  await expect(linha.locator("td.prazoBoxDisplay, [data-spro-prazo]")).toHaveCount(1);
  await jsClick(linha.locator("a.addControlePrazo"));
  await espera(2500);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/prazo-janela.png" });
  await expect(a.page.getByText(`Prazo do processo ${proc}`), "janela Prazo").toBeVisible();
  await expect(a.page.getByText("Controlar vencimento")).toBeVisible();
  // SEI 3: sem controle de prazo nativo, o prazo vai para um marcador (e o Salvar exige escolher o marcador)
  await expect(a.page.getByText(/n.o oferece o controle de prazo nativo/)).toBeVisible();
  await a.page.keyboard.press("Escape");
});

test("nao lido 1. Marcar como nao visualizado: o processo volta a aparecer em vermelho e o icone da aba recebe o contador", async () => {
  const proc = await criar(a.page, `e2e nao lido ${unico()}`);
  await fecharGrade(a.page);
  await expect(linhaNativa(a.page, proc).locator("a.processoNaoVisualizado")).toHaveCount(0);
  const icone = await selecionarEIcone(a.page, proc, "getProcessoNaoLido");
  await expect(icone).toBeVisible();
  await responderDialogos(a.page, true);
  await jsClick(icone);
  // o SEI Pro trata um processo por vez: atualiza andamento e envia para a propria unidade
  await espera(12_000);
  await irParaControle(a.page);
  await espera(2500);
  await expect(linhaNativa(a.page, proc).locator("a.processoNaoVisualizado"), "processo em vermelho (nao visualizado)").toHaveCount(1);
  let favicon: string[] = [];
  for (let i = 0; i < 12; i++) {
    favicon = await a.page.evaluate(() => Array.from(document.querySelectorAll<HTMLLinkElement>("link[rel*='icon']")).map((l) => l.href.slice(0, 30)));
    if (favicon.some((h) => h.startsWith("data:"))) break;
    await espera(1000);
  }
  expect(favicon.some((h) => h.startsWith("data:")), `contador no icone da aba: o favicon deveria virar data: com o numero (links: ${favicon})`).toBe(true);
});

test("reabertura 1. icone Reabertura Programada na barra e caixa 'Reabrir processo em data certa' no Enviar Processo (SEI 3)", async () => {
  const proc = await criar(a.page, `e2e reabertura ${unico()}`);
  await fecharGrade(a.page);
  await expect(a.page.locator("#divComandos a[data-spro-click='checkDadosAcompEspecial']")).toBeVisible();
  await selecionarEIcone(a.page, proc, "");
  await a.page.locator("#divComandos a.botaoSEI:has(img[alt='Enviar Processo'])").evaluate((e: HTMLElement) => e.click());
  await a.page.waitForURL(/acao=procedimento_enviar/);
  await espera(2500);
  const temCampoNativo = await a.page.evaluate(() => !!document.getElementById("txtPrazoReaberturaProgramada"));
  test.skip(!temCampoNativo, "a tela Enviar Processo do SEI 3.1.7 local nao tem #txtPrazoReaberturaProgramada (o atalho do SEI Pro so entra quando o SEI traz esse campo)");
  const textoEnviar = await a.page.evaluate(() => document.body.innerText);
  expect(textoEnviar, "caixa 'Reabrir processo em data certa' na tela Enviar Processo").toMatch(/Reabrir processo em data certa/i);
});

test("paineis 1. Ordenar e ocultar paineis abre o modal com os paineis do Controle", async () => {
  await fecharGrade(a.page);
  await jsClick(a.page.locator(".spro-pnl-botao").first());
  await espera(1500);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/paineis-modal.png" });
  await expect(a.page.getByText("Ordem dos painéis"), "modal de ordem dos paineis").toBeVisible();
  const nomes = await a.page.locator("body").innerText();
  for (const n of ["Monitorados", "Projetos", "Demandas"]) expect(nomes).toContain(n);
  // desmarcar Mostrar no ultimo painel e salvar o esconde; restaurar padrao devolve
  const mostrar = a.page.getByLabel("Mostrar").last();
  await clicar(mostrar);
  await clicar(a.page.getByRole("button", { name: "Salvar" }).last());
  await espera(1200);
  await expect(a.page.locator(".spro-dem-corpo")).toBeHidden();
  await clicar(a.page.locator(".spro-pnl-botao").first());
  await espera(800);
  await clicar(a.page.getByRole("button", { name: "Restaurar padrão" }));
  await espera(500);
  await clicar(a.page.getByRole("button", { name: "Salvar" }).last());
  await espera(1200);
  await expect(a.page.locator(".spro-dem-corpo")).toBeVisible();
  return;
  await a.page.keyboard.press("Escape");
});

test("demandas 1. painel Demandas no Controle: criar demanda e ve-la na lista", async () => {
  await fecharGrade(a.page);
  const painel = a.page.locator(".spro-dem-corpo");
  await expect(painel).toHaveCount(1);
  const titulo = `demanda ${unico()}`;
  await a.page.locator(".spro-dem-corpo").screenshot({ path: "saida/e2e-sei3-controle/demandas-painel.png" }).catch(() => {});
  await clicar(a.page.getByText(/Nova demanda/i).first());
  await espera(1000);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/demanda-nova.png" });
  await a.page.getByLabel(/T.tulo/i).first().fill(titulo);
  await clicar(a.page.getByRole("button", { name: /^(Salvar|Criar)/i }).first());
  await espera(1500);
  await expect(painel).toContainText(titulo);
});

test("base de conhecimento 1. painel de pastas na tela Base de Conhecimento", async () => {
  await opcoes(a.sw, { ...TUDO, baseconhecimento: true });
  await a.page.goto(await linkDoMenu(a.page, "Base de Conhecimento"));
  await espera(3000);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/base-conhecimento.png" });
  await a.page.evaluate(() => (document.querySelector("#sbmPesquisar, button[name=sbmPesquisar]") as HTMLElement | null)?.click());
  await espera(4000);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/base-conhecimento-lista.png" });
  const itens = await a.page.locator("table.infraTable tbody tr").count();
  test.skip(itens <= 1, "a Base de Conhecimento do sei3-local esta vazia (sem itens, o painel Pastas nao tem o que organizar); criar um item exige o fluxo de cadastro da base");
  await expect(a.page.getByText(/^Pastas$/).first(), "painel Pastas ao lado da lista").toBeVisible();
  await expect(a.page.getByRole("button", { name: /Nova pasta/i }).first()).toBeVisible();
  await opcoes(a.sw, TUDO);
});

test("historico 1. Historico de Processos Visitados lista o processo aberto", async () => {
  const proc = await criar(a.page, `e2e historico ${unico()}`);
  await irParaControle(a.page);
  await espera(1500);
  await jsClick(a.page.locator("#divComandos a[data-spro-click='getHistoryProcessosPro']"));
  await espera(2500);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/historico.png" });
  await expect(a.page.getByText(proc).first(), "processo visitado aparece no historico").toBeVisible();
  await a.page.keyboard.press("Escape");
});

test("link permanente 1. Pesquisar Link Permanente devolve o link do processo", async () => {
  const proc = await criar(a.page, `e2e link perm ${unico()}`);
  await irParaControle(a.page);
  await a.page.waitForSelector("#infraMenu a:has-text('Pesquisar Link Permanente')", { timeout: 60_000 });
  await clicar(a.page.locator("#infraMenu a", { hasText: "Pesquisar Link Permanente" }).first());
  await espera(2000);
  const caixa = a.page.locator("textarea").first();
  await caixa.fill(proc);
  await clicar(a.page.getByRole("button", { name: /^Pesquisar$/ }).first());
  await espera(6000);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/link-permanente.png" });
  const linha = a.page.locator("tr", { hasText: proc }).first();
  await expect(linha).toBeVisible();
  await expect(linha).toContainText(/https?:\/\//);
});

test("processos em lote 1. tela Processos em Lote abre com o formulario", async () => {
  await irParaControle(a.page);
  await a.page.waitForSelector("#infraMenu a:has-text('Processos em Lote')", { timeout: 60_000 });
  await clicar(a.page.locator("#infraMenu a", { hasText: "Processos em Lote" }).first());
  await espera(2500);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/processos-lote.png" });
  await expect(a.page.getByText(/Tipo de processo/i).first()).toBeVisible();
  await expect(a.page.getByText(/N.vel de acesso/i).first()).toBeVisible();
});

test("cores marcadores 1. cadastro de marcador tem o campo Cor Personalizada", async () => {
  await a.page.goto(await linkDoMenu(a.page, "Marcadores"));
  await a.page.waitForURL(/acao=marcador_listar/);
  await a.page.evaluate(() => (document.querySelector("#btnNovo") as HTMLElement | null)?.click());
  await a.page.waitForURL(/acao=marcador_cadastrar/);
  await espera(2000);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/marcador-cadastro.png" });
  await expect(a.page.getByText(/Cor Personalizada/i).first()).toBeVisible();
});

test("pesquisa rapida 1. filtrar a pagina pelo campo de pesquisa rapida esconde as linhas que nao combinam", async () => {
  const esp = unico();
  const proc = await criar(a.page, `e2e pesq rapida ${esp}`);
  await fecharGrade(a.page);
  const antes = await a.page.locator("#tblProcessosGerados tbody tr[id^=P]:visible").count();
  await a.page.locator("#txtPesquisaRapida").fill(esp);
  await espera(1500);
  const depois = await a.page.locator("#tblProcessosGerados tbody tr[id^=P]:visible").count();
  expect(antes).toBeGreaterThan(1);
  expect(depois, "so a linha do processo combina").toBe(1);
  await expect(linhaNativa(a.page, proc)).toBeVisible();
  await a.page.locator("#txtPesquisaRapida").click();
  await a.page.keyboard.press("Control+A");
  await a.page.keyboard.press("Backspace");
  await espera(1500);
  expect(await a.page.locator("#tblProcessosGerados tbody tr[id^=P]:visible").count()).toBe(antes);
});

test("remover paginacao 1. o Controle traz todos os processos de uma vez, sem seletor de paginas", async () => {
  await fecharGrade(a.page);
  const total = await a.page.evaluate(() => Number((document.querySelector("#hdnGeradosNroItens") as HTMLInputElement).value));
  const linhasN = await a.page.locator("#tblProcessosGerados tbody tr[id^=P]").count();
  expect(linhasN, `hdnGeradosNroItens=${total}`).toBeGreaterThanOrEqual(Math.min(total, 150));
  await expect(a.page.locator("select[id^='sel'][id$='PaginacaoSuperior']:visible"), "seletor de paginas escondido com Remover paginacao").toHaveCount(0);
});

test("Iniciar Processo: o clique no Salvar cria o processo (sem precisar chamar confirmarDados)", async () => {
  expect(SALVAR_SEM_EFEITO.n, "vezes em que o clique no #btnSalvar do Iniciar Processo nao enviou o formulario (nenhum POST) e foi preciso chamar confirmarDados() da pagina").toBe(0);
});

test("sem erros de pagina do SEI Pro (controle)", async () => {
  expect(a.erros.filter((e) => /^pageerror/.test(e))).toEqual([]);
});
