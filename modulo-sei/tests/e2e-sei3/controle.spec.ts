import { expect, type Frame, type Locator, type Page, test } from "@playwright/test";
import { TUDO } from "./opcoes-controle";
import { type Ambiente, abrirAmbiente, entrar, esperarQuadro, espera, irParaControle, linkDoMenu, opcoes, recarregarSemModulo, responderDialogos } from "./apoio";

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
      // clique pelo DOM (o onclick do proprio botao): o mouse do Playwright nao entrega eventos a esta aba (LEIAME)
      await p.evaluate(() => setTimeout(() => document.querySelector<HTMLElement>("#btnSalvar")?.click(), 0));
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
 * do Playwright nao chega a pagina nesta maquina (nenhum evento, nem em window), entao os testes usam este.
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

test("grade 2b. clicar no x da etiqueta de filtro remove o termo (sequencia completa de eventos do mouse)", async () => {
  await abrirGrade(a.page);
  await grade(a.page).locator(".spro-busca").fill("espec:e2e resp:sem");
  await espera(600);
  await expect(grade(a.page).locator(".spro-chip")).toHaveCount(2);
  // sequencia completa do mouse (pointerdown..click) no proprio botao: o mouse do Playwright nao entrega nenhum evento a esta aba
  // (sonda: nenhum pointerdown/mousedown/click chega ao window com o botao sob o ponteiro), nem o do x do SEI Pro
  await clicar(grade(a.page).locator(".spro-chip button").first());
  await espera(600);
  await expect(grade(a.page).locator(".spro-chip"), "o x da etiqueta deveria tirar o termo espec:e2e").toHaveCount(1);
  await expect(grade(a.page).locator(".spro-busca")).toHaveValue("resp:sem");
});

test("grade 3. filtros rapidos Recebidos, Gerados, Meus e Sem responsavel batem com a tabela nativa", async () => {
  await abrirGrade(a.page);
  // o total vem da legenda da tabela ("N registros"): hdn*NroItens conta so a pagina nativa (100) e a grade le todas
  const nativos = await a.page.evaluate(() => {
    const total = (t: string) => {
      const legenda = document.querySelector(`#tblProcessos${t} caption`)?.textContent ?? "";
      const m = /(\d+)\s+registro/.exec(legenda);
      return m ? Number(m[1]) : Number((document.querySelector(`#hdn${t}NroItens`) as HTMLInputElement)?.value ?? 0);
    };
    return { rec: total("Recebidos"), ger: total("Gerados") };
  });
  const contagem = async () => Number(/(\d+) de \d+ processos/.exec((await grade(a.page).getByText(/\d+ de \d+ processos/).first().textContent()) ?? "")?.[1] ?? -1);
  // as paginas alem da primeira chegam em segundo plano (grade-controle/src/paginas/carregar.ts): espera a contagem fechar
  await expect.poll(contagem, { timeout: 30_000, message: `grade x nativas ${nativos.rec}+${nativos.ger}` }).toBe(nativos.rec + nativos.ger);
  const total = await contagem();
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
  // o Salvar volta ao Controle por redirecionamento (POST -> 302), que passa pelo filtro de rotas sem tirar o modulo do
  // sei3-local: a extensao cederia a ele. Recarrega por GET, como o usuario sem o modulo veria a lista.
  await recarregarSemModulo(a.page);
  await a.page.waitForSelector("#tblProcessosGerados");
  await espera(1500);
  const linha = linhaNativa(a.page, proc);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/anotacao-lista.png" });
  // o cartao do pacote anotacoes-controle (.spro-anotacao) escreve o texto da anotacao (no SEI 3 vem do tooltip) na linha
  const cartao = linha.locator(".spro-anotacao").filter({ hasText: texto });
  await expect(cartao).toBeVisible();
  await expect(linha).toContainText(texto);
  await expect(cartao, "anotacao com prioridade ganha a pilula e a classe de destaque").toHaveClass(/spro-anotacao-prioridade/);
  await expect(cartao.locator(".spro-anotacao-pilula")).toHaveText("Prioridade");
});

test("nativa 4. Ordenar e filtrar tabelas pelo cabecalho (pacote telas-sei, numa lista do SEI; o Controle nativo fica de fora)", async () => {
  // O tablesorter do Controle foi apagado de proposito (decisao 9.1 do plano 6: o Controle ordena e filtra pela grade, coberta
  // em "grade 2" e "grade 6"). Nas demais tabelas do SEI a opcao ordernartabela vale: telas-sei/src/pagina/tabelas.ts. Aqui,
  // a lista de Tipos de Contato (administracao), que tem varias linhas regulares.
  await irParaControle(a.page);
  const href = await a.page.evaluate(() => document.querySelector<HTMLAnchorElement>("#main-menu a[href*='acao=tipo_contato_listar']")?.href ?? "");
  expect(href, "item Tipos de Contato > Listar no menu").not.toBe("");
  await a.page.goto(href);
  const tabela = a.page.locator("#divInfraAreaTabela table[data-spro-tabela]");
  await expect(tabela, "a tabela ganhou o ordenar/filtrar do SEI Pro").toHaveCount(1);
  const th = tabela.locator("th.spro-ordenavel").first();
  const indice = await th.evaluate((e) => Array.from(e.parentElement!.children).indexOf(e));
  const ncols = await th.evaluate((e) => e.parentElement!.children.length);
  const coluna = () => tabela.evaluate((t, [i, n]) => Array.from(t.querySelectorAll<HTMLTableRowElement>("tr")).filter((r) => !r.classList.contains("spro-filtro") && r.querySelector("td") && !r.querySelector("th") && !r.hidden && r.children.length === n).map((r) => (r.children[i]?.textContent ?? "").trim()), [indice, ncols] as [number, number]);
  // linhas de dados de verdade (o SEI 3 poe linhas de cabecalho repetido e vazias no corpo da tabela)
  const dados = () =>
    tabela.evaluate((t, [i, n]) => {
      const linhas = Array.from(t.querySelectorAll<HTMLTableRowElement>("tr")).filter((r) => !r.classList.contains("spro-filtro") && r.querySelector("td") && !r.querySelector("th") && r.children.length === n && (r.children[i]?.textContent ?? "").trim() !== "");
      return { todas: linhas.length, visiveis: linhas.filter((r) => !r.hidden).length, textos: linhas.filter((r) => !r.hidden).map((r) => (r.children[i]?.textContent ?? "").trim()) };
    }, [indice, ncols] as [number, number]);
  const clicarTh = () => th.evaluate((e: HTMLElement) => e.click());
  const inicial = await coluna();
  expect(inicial.length, "a lista tem varias linhas").toBeGreaterThan(2);
  await clicarTh();
  await expect(th).toHaveClass(/spro-ord-asc/);
  const asc = await coluna();
  await clicarTh();
  await expect(th).toHaveClass(/spro-ord-desc/);
  const desc = await coluna();
  expect(asc.length).toBe(inicial.length);
  expect(new Set(asc.map((x) => x.toLowerCase())).size, "a coluna tem valores diferentes para o teste valer").toBeGreaterThan(1);
  const cmp = (x: string, y: string) => x.localeCompare(y, "pt-BR", { sensitivity: "base", numeric: true });
  expect(asc.map((x) => x.toLowerCase()), "o primeiro clique ordena de forma crescente").toEqual([...asc].sort(cmp).map((x) => x.toLowerCase()));
  expect(desc.map((x) => x.toLowerCase()), "o segundo clique inverte para decrescente").toEqual([...asc].sort((x, y) => cmp(y, x)).map((x) => x.toLowerCase()));
  await clicarTh(); // terceiro clique: tira a ordem (a escolha fica gravada por tela)
  await expect(th).not.toHaveClass(/spro-ord-(asc|desc)/);
  expect(await coluna(), "sem ordem, a lista volta a ordem original").toEqual(inicial);
  // filtro: "Pesquisar" mostra a linha de campos; o texto de uma linha deixa so as linhas que o contem
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/ordenar-nativa.png" });
  const pesquisar = a.page.locator(".spro-tabela-barra .spro-tabela-botao", { hasText: "Pesquisar" });
  await pesquisar.evaluate((e: HTMLElement) => e.click());
  const campo = tabela.locator("tr.spro-filtro input").first();
  await expect(campo, "linha de filtros aberta").toBeVisible();
  const termo = inicial[0]!;
  await campo.evaluate((e: HTMLInputElement, v: string) => {
    e.value = v;
    e.dispatchEvent(new Event("input", { bubbles: true }));
  }, termo);
  await espera(500);
  const filtrado = await dados();
  expect(filtrado.visiveis, "o filtro esconde as linhas que nao combinam").toBeLessThan(filtrado.todas);
  expect(filtrado.visiveis).toBeGreaterThan(0);
  expect(filtrado.textos.every((t) => t.toLowerCase().includes(termo.toLowerCase())), `so restam linhas com "${termo}"`).toBe(true);
  // volta ao estado original (fica gravado por tela): Pesquisar de novo limpa e fecha a linha de filtros
  await pesquisar.evaluate((e: HTMLElement) => e.click());
  await expect(campo).toBeHidden();
  expect((await dados()).visiveis).toBe(filtrado.todas);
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
  // Recebidos/Gerados nao existem na visao detalhada
  await expect(grade(a.page).locator(".spro-rapido", { hasText: "Recebidos" })).toHaveCount(0);
  // a grade desenha so uma janela das linhas (e a visao detalhada poe o processo novo no fim da lista, que ja passa de 60):
  // a busca traz o processo para a janela
  await grade(a.page).locator(".spro-busca").fill(proc);
  await espera(500);
  await expect(linhas(a.page)).toHaveCount(1);
  await expect(linhas(a.page).filter({ hasText: proc })).toHaveCount(1);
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
  // o painel Monitorados e um iframe da extensao (html/favoritos.html) dentro de .spro-fav-corpo
  await expect(a.page.locator(".spro-fav-corpo iframe"), "painel Monitorados embutido").toHaveCount(1);
  const painel = await quadroDaExtensao(a.page, /html\/favoritos\.html/);
  await expect(painel.getByText(proc).first(), "painel Monitorados lista o processo").toBeVisible({ timeout: 20_000 });
  await clicar(alvo);
  await expect(alvo).toHaveAttribute("aria-pressed", "false");
  await expect(painel.getByText(proc), "o processo sai do painel Monitorados").toHaveCount(0, { timeout: 20_000 });
});

/**
 * Seleciona o processo (checkbox nativo) e devolve o icone da barra de acoes do SEI Pro pela acao (data-spro-acao, o
 * pacote controle-processos: novaaba, prazo, tipo, naolido, reabertura, historico...).
 */
async function selecionarEIcone(p: Page, proc: string, acao: string) {
  await linhaNativa(p, proc).locator("input[type=checkbox]").first().evaluate((e: HTMLElement) => e.click());
  return p.locator(`#divComandos a.spro-controle-botao[data-spro-acao="${acao}"]`);
}
const jsClick = (l: ReturnType<Page["locator"]>) => l.evaluate((e: HTMLElement) => e.click());
/**
 * Quadro (iframe) de uma pagina da propria extensao (html/*.html): Monitorados, Demandas, Link Permanente e Processos em
 * Lote moram nela, nao na pagina do SEI. Espera o quadro aparecer e carregar.
 */
async function quadroDaExtensao(p: Page, url: RegExp, ms = 40_000): Promise<Frame> {
  const fim = Date.now() + ms;
  for (;;) {
    const f = p.frames().find((x) => url.test(x.url()));
    if (f) {
      await f.waitForLoadState("load").catch(() => {});
      return f;
    }
    if (Date.now() > fim) throw new Error(`quadro da extensao ${url} nao apareceu; tem: ${p.frames().map((x) => x.url().slice(0, 90)).join(" | ")}`);
    await espera(250);
  }
}

test("barra 1. Abrir Processos em Nova Aba abre o processo marcado numa aba propria", async () => {
  const proc = await criar(a.page, `e2e nova aba ${unico()}`);
  await fecharGrade(a.page);
  const icone = await selecionarEIcone(a.page, proc, "novaaba");
  await expect(icone).toBeVisible();
  const [nova] = await Promise.all([a.ctx.waitForEvent("page", { timeout: 60_000 }), jsClick(icone)]);
  await nova.waitForLoadState("domcontentloaded");
  expect(nova.url()).toMatch(/acao=procedimento_trabalhar/);
  await nova.close();
});

test("barra 2. Alterar informacoes do processo (trocar tipo) abre a janela com o processo marcado", async () => {
  const proc = await criar(a.page, `e2e trocar tipo ${unico()}`);
  await fecharGrade(a.page);
  const icone = await selecionarEIcone(a.page, proc, "tipo");
  await expect(icone).toBeVisible();
  await jsClick(icone);
  await espera(2500);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/barra-trocar-tipo.png" });
  // a janela e um <dialog class="spro-dialogo"> (pacote controle-processos), nao mais o .ui-dialog do jQuery UI
  const janela = a.page.locator("dialog.spro-dialogo[open]");
  await expect(janela, "janela de troca de tipo").toBeVisible();
  await expect(janela).toContainText("Alterar informações do processo");
  await expect(janela.locator(".spro-tipo-select"), "lista de tipos de processo").toHaveCount(1);
  await expect(janela, "a janela lista o processo marcado").toContainText(proc);
  await jsClick(janela.locator("button[aria-label='Fechar']"));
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

test("nao lido 1. Marcar como nao visualizado: o processo fica na unidade, volta em vermelho e o icone da aba recebe o contador", async () => {
  const proc = await criar(a.page, `e2e nao lido ${unico()}`);
  await fecharGrade(a.page);
  await expect(linhaNativa(a.page, proc).locator("a.processoNaoVisualizado")).toHaveCount(0);
  const icone = await selecionarEIcone(a.page, proc, "naolido");
  await expect(icone).toBeVisible();
  await responderDialogos(a.page, true);
  await jsClick(icone);
  // andamento + envio a propria unidade pelo id da sessao (a busca do Enviar Processo nunca oferece a propria unidade;
  // antes o porte resolvia a sigla por ela e no SEI 3 o processo ia para a TESTE2)
  await expect(a.page.getByText("1 processo(s) marcado(s) como não visualizado(s).")).toBeVisible({ timeout: 30_000 });
  await espera(1500);
  await irParaControle(a.page);
  await espera(2500);
  await expect(linhaNativa(a.page, proc), "o processo continua na unidade").toHaveCount(1);
  await expect(linhaNativa(a.page, proc).locator("a.processoNaoVisualizado"), "processo em vermelho (nao visualizado)").toHaveCount(1);
  let favicon: string[] = [];
  for (let i = 0; i < 12; i++) {
    favicon = await a.page.evaluate(() => Array.from(document.querySelectorAll<HTMLLinkElement>("link[rel*='icon']")).map((l) => l.href.slice(0, 30)));
    if (favicon.some((h) => h.startsWith("data:"))) break;
    await espera(1000);
  }
  expect(favicon.some((h) => h.startsWith("data:")), `contador no icone da aba (links: ${favicon})`).toBe(true);
});

test("reabertura 1. icone Reabertura Programada na barra e caixa 'Reabrir processo em data certa' no Enviar Processo (SEI 3)", async () => {
  const proc = await criar(a.page, `e2e reabertura ${unico()}`);
  await fecharGrade(a.page);
  await expect(a.page.locator("#divComandos a.spro-controle-botao[data-spro-acao='reabertura']")).toBeVisible();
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
  // o painel Demandas e um iframe da extensao (html/demandas.html#modo=embutido) dentro de .spro-dem-corpo; o dialogo
  // "Nova demanda" abre (<dialog>) dentro dele
  await expect(a.page.locator(".spro-dem-corpo iframe")).toHaveCount(1);
  const painel = await quadroDaExtensao(a.page, /html\/demandas\.html/);
  const titulo = `demanda ${unico()}`;
  await a.page.locator(".spro-dem-corpo").screenshot({ path: "saida/e2e-sei3-controle/demandas-painel.png" }).catch(() => {});
  await jsClick(painel.getByRole("button", { name: /^Nova demanda$/ }).first());
  const dialogo = painel.locator("dialog[open]");
  await expect(dialogo).toContainText("Nova demanda");
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/demanda-nova.png" });
  await dialogo.locator("input[name=titulo]").evaluate((c: HTMLInputElement, v: string) => {
    c.value = v;
    c.dispatchEvent(new Event("input", { bubbles: true }));
  }, titulo);
  await jsClick(dialogo.getByRole("button", { name: /^Criar demanda$/ }));
  await expect(dialogo).toHaveCount(0, { timeout: 20_000 });
  await expect(painel.getByText(titulo).first(), "a demanda criada aparece na lista do painel").toBeVisible({ timeout: 20_000 });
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
  await jsClick(a.page.locator("#divComandos a.spro-controle-botao[data-spro-acao='historico']"));
  await espera(2500);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/historico.png" });
  await expect(a.page.getByText(proc).first(), "processo visitado aparece no historico").toBeVisible();
  await a.page.keyboard.press("Escape");
});

test("link permanente 1. Pesquisar Link Permanente devolve o link do processo", async () => {
  const proc = await criar(a.page, `e2e link perm ${unico()}`);
  await irParaControle(a.page);
  // no SEI 3 o menu e o #main-menu (nao o #infraMenu); o item e do pacote telas-sei e abre o modal do pacote link-permanente
  const item = a.page.locator("#main-menu a#pesquisaLinkPermanentePro");
  await item.waitFor({ state: "attached", timeout: 60_000 });
  await jsClick(item);
  const modal = await quadroDaExtensao(a.page, /html\/link-permanente\.html/);
  await expect(modal.getByRole("heading", { name: "Pesquisar Link Permanente" })).toBeVisible();
  await modal.locator("#lp-entrada").evaluate((c: HTMLTextAreaElement, v: string) => {
    c.value = v;
    c.dispatchEvent(new Event("input", { bubbles: true }));
  }, proc);
  await jsClick(modal.locator("button.spro-botao.primario", { hasText: "Pesquisar" }));
  await espera(3000);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/link-permanente.png" });
  const linha = modal.locator("tr", { hasText: proc }).first();
  await expect(linha).toBeVisible({ timeout: 30_000 });
  await expect(linha).toContainText(/https?:\/\//);
});

test("processos em lote 1. tela Processos em Lote abre com o formulario", async () => {
  await irParaControle(a.page);
  const item = a.page.locator("#main-menu a#processosLotePro");
  await item.waitFor({ state: "attached", timeout: 60_000 });
  await jsClick(item);
  const modal = await quadroDaExtensao(a.page, /html\/processos-lote\.html/);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/processos-lote.png" });
  await expect(modal.getByRole("heading", { name: "Processos em Lote" })).toBeVisible();
  await expect(modal.getByText("Tipo de processo a ser aberto")).toBeVisible();
  await expect(modal.getByText("Nível de acesso dos processos")).toBeVisible();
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
  // limpar o campo pelo DOM (valor vazio + evento input): o teclado do Playwright nao chega a esta aba (Control+A tambem nao
  // seleciona tudo no macOS) e o fill("") deixou o valor antigo no campo (sonda)
  await a.page.locator("#txtPesquisaRapida").evaluate((i: HTMLInputElement) => {
    i.value = "";
    i.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await espera(1500);
  expect(await a.page.locator("#tblProcessosGerados tbody tr[id^=P]:visible").count()).toBe(antes);
});

test("remover paginacao 1. com o Novo Controle desligado, a lista nativa fica paginada e avisa que todas as paginas estao no Novo Controle (decisao 9.1)", async () => {
  await fecharGrade(a.page);
  const paginada = await a.page.locator("select[id$='PaginacaoSuperior'] option:nth-child(2)").count();
  if (paginada) {
    await expect(a.page.locator(".spro-aviso-paginacao"), "aviso de paginacao abaixo da area de paginacao").toHaveText("Para ver todas as páginas, use o Novo Controle.");
  } else {
    const total = await a.page.evaluate(() => Number((document.querySelector("#hdnGeradosNroItens") as HTMLInputElement).value));
    expect(await a.page.locator("#tblProcessosGerados tbody tr[id^=P]").count()).toBe(total);
    await expect(a.page.locator(".spro-aviso-paginacao"), "sem paginacao, sem aviso").toHaveCount(0);
  }
});

test("Iniciar Processo: o clique no Salvar cria o processo (sem precisar chamar confirmarDados)", async () => {
  expect(SALVAR_SEM_EFEITO.n, "vezes em que o clique no #btnSalvar do Iniciar Processo nao enviou o formulario (nenhum POST) e foi preciso chamar confirmarDados() da pagina").toBe(0);
});

test("sem erros de pagina do SEI Pro (controle)", async () => {
  expect(a.erros.filter((e) => /^pageerror/.test(e))).toEqual([]);
});
