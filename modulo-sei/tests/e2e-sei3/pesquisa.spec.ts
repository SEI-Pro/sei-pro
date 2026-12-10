import { expect, type Page, test } from "@playwright/test";
import { TUDO } from "./opcoes-controle";
import { type Ambiente, abrirAmbiente, entrar, espera, linkDoMenu, opcoes } from "./apoio";

/**
 * Tela Pesquisa do SEI 3 (Solr em :8984): ferramentas (visualizacao rapida, Baixar Lista, Copiar) e rolagem infinita.
 * O Solr do sei3-local pode nao ter indexado processos/documentos recentes: o teste tenta varios termos e, se nenhum
 * trouxer resultado, registra isso e pula (o que nao da para provar sem resultado).
 */
let a: Ambiente;
test.beforeAll(async () => {
  a = await abrirAmbiente({ largura: 1920, altura: 1000 });
  a.ctx.setDefaultTimeout(90_000);
  await opcoes(a.sw, { ...TUDO, rolageminfinita: false });
  await entrar(a.page);
});
test.afterAll(async () => {
  await a?.fechar();
});

/** Pesquisa e devolve quantos resultados vieram (0 se o Solr nao achou nada). */
async function pesquisar(p: Page, texto: string, em: "P" | "D"): Promise<number> {
  await p.goto(await linkDoMenu(p, "Pesquisa"));
  await p.waitForSelector("#q");
  await p.evaluate((em) => (document.querySelector(em === "P" ? "#optProcessos" : "#optDocumentos") as HTMLElement).click(), em);
  // o campo "Texto para Pesquisa" (#q) some em alguns modos: cai na Descricao
  const campo = (await p.locator("#q").isVisible()) ? "#q" : "#txtDescricaoPesquisa";
  await p.fill(campo, texto);
  await p.evaluate(() => (document.querySelector("#sbmPesquisar") as HTMLElement).click());
  await p.waitForLoadState("load");
  await espera(3500);
  return p.locator("table.resultado tr, .resultado tr, td.resTituloEsquerda, a.protocoloNormal").count();
}

async function comResultados(p: Page): Promise<string | null> {
  for (const [t, em] of [["Despacho", "D"], ["teste", "D"], ["e2e", "D"], ["Acesso", "P"], ["e2e", "P"]] as const) {
    if ((await pesquisar(p, t, em)) > 0) return `${em}:${t}`;
  }
  return null;
}

test("pesquisa 1. ferramentas: Baixar Lista, Copiar e visualizacao rapida aparecem nos resultados", async () => {
  const achou = await comResultados(a.page);
  await a.page.screenshot({ path: "saida/e2e-sei3-controle/pesquisa-ferramentas.png" });
  test.skip(!achou, "Solr do sei3-local nao devolveu resultado para Acesso/e2e/teste/Despacho (nao indexou); nada a testar nos resultados");
  await expect(a.page.getByText(/Baixar Lista/i).first()).toBeVisible();
  await expect(a.page.getByText(/^Copiar$/i).first()).toBeVisible();
  // visualizacao rapida: icone de olho ao lado de cada resultado
  const olho = a.page.locator("[class*=spro][class*=olho], [class*=spro][class*=preview], [data-spro-visualizar], a[title*='Visualiza' i], button[title*='Visualiza' i]").first();
  await expect(olho, "icone de visualizacao rapida").toBeVisible();
});

test("pesquisa 2. Baixar Lista baixa um CSV com os resultados da pagina", async () => {
  const achou = await comResultados(a.page);
  test.skip(!achou, "Solr nao devolveu resultados");
  // clique pelo DOM: o clique do Playwright nem sempre chega a aba do SEI (LEIAME)
  const [d] = await Promise.all([
    a.page.waitForEvent("download"),
    a.page.evaluate(() => {
      const b = Array.from(document.querySelectorAll<HTMLElement>(".spro-pesquisa-ferramentas button")).find((x) => /Baixar Lista/i.test(x.textContent ?? ""));
      setTimeout(() => b?.click(), 0);
    }),
  ]);
  expect(d.suggestedFilename()).toMatch(/\.csv$/i);
  const txt = await (await import("node:fs/promises")).readFile((await d.path())!, "utf8");
  expect(txt.split(/\r?\n/).filter(Boolean).length, "cabecalho + resultados").toBeGreaterThan(1);
});

test("pesquisa 3. rolagem infinita acrescenta a proxima pagina ao chegar ao fim", async () => {
  await opcoes(a.sw, { ...TUDO, rolageminfinita: true });
  const achou = await comResultados(a.page);
  test.skip(!achou, "Solr nao devolveu resultados");
  const conta = () => a.page.locator("a.protocoloNormal, td.resTituloEsquerda").count();
  const antes = await conta();
  test.skip(antes < 10, `so ${antes} resultados: nao ha segunda pagina para a rolagem carregar`);
  await a.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await espera(4000);
  expect(await conta(), "a segunda pagina foi acrescentada").toBeGreaterThan(antes);
  await opcoes(a.sw, { ...TUDO, rolageminfinita: false });
});

test("sem erros de pagina do SEI Pro (pesquisa)", async () => {
  expect(a.erros.filter((e) => /^pageerror/.test(e))).toEqual([]);
});
