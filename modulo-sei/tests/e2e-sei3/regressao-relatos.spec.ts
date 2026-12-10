import { expect, test } from "@playwright/test";
import { type Ambiente, abrirAmbiente, criarProcesso, entrar, esperarQuadro, espera, irParaControle, opcoes, quadro, responderDialogos } from "./apoio";

/**
 * Relatos do SEI 3 (IFRO, SEI 3.1.x, monitor 1920x1080), dezembro de 2026:
 *  1. Novo Controle de Processos com meia largura: no SEI 3 Recebidos e Gerados sao duas metades flutuantes
 *     (#divRecebidos / #divGerados, 48%) e a grade entrava dentro de uma delas.
 *  2. "Termo de Abertura" nao criado: "A tela do SEI nao tem o formulario esperado (#frmDocumentoCadastro)". No SEI 3 o
 *     tipo de documento e um link GET (documento_gerar&id_serie=); postar hdnIdSerie so redesenha a tela de tipos.
 *  3. Botao do documento de abertura criava OUTRO termo: o SEI 3 mostra documento sem numero como
 *     "Termo de Abertura TESTE 0000025" (sigla da unidade antes do no SEI) e o tipo nao era reconhecido.
 */
test.describe.configure({ mode: "serial" });

let a: Ambiente;
let processo = "";
test.beforeAll(async () => {
  a = await abrirAmbiente({ largura: 1920, altura: 1000 });
  await opcoes(a.sw, { docprocessonovo: true, docprocessonovo_tipo: "298|Termo de Abertura", docprocessonovo_auto: false });
  await entrar(a.page);
});
test.afterAll(async () => {
  await a?.fechar();
});

test("1. grade do Controle ocupa a largura toda da area de trabalho (SEI 3, 1920px)", async () => {
  await a.page.evaluate(() => localStorage.setItem("spro_grade", "1"));
  await irParaControle(a.page);
  await a.page.waitForSelector("html[data-spro-grade-pronta]", { timeout: 20_000 });
  const m = await a.page.evaluate(() => {
    const g = document.querySelector("#spro-grade")!.getBoundingClientRect();
    const area = document.querySelector("#frmProcedimentoControlar #divComandos, #frmProcedimentoControlar")!.getBoundingClientRect();
    const dentroDeMetade = !!document.querySelector("#divRecebidos #spro-grade, #divGerados #spro-grade");
    return { grade: Math.round(g.width), area: Math.round(area.width), dentroDeMetade };
  });
  expect(m.dentroDeMetade, "a grade nao fica dentro de #divRecebidos/#divGerados").toBe(false);
  expect(m.grade, `grade ${m.grade}px x area ${m.area}px`).toBeGreaterThan(m.area * 0.95);
});

test("2. botao do documento de abertura cria o Termo no SEI 3 e o poe em primeiro", async () => {
  processo = await criarProcesso(a.page, "e2e sei3 - relato termo de abertura");
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=/);
  await vis.waitForSelector("a[data-spro-doc-abertura]", { timeout: 20_000 });
  await responderDialogos(a.page, true);
  await vis.evaluate(() => setTimeout(() => (document.querySelector("a[data-spro-doc-abertura]") as HTMLElement).click(), 0));
  const aviso = await a.page.waitForSelector("[data-spro-termo-aviso]", { timeout: 60_000 });
  const texto = (await aviso.textContent()) ?? "";
  expect(texto).toMatch(/Termo de Abertura .*criado e posto em primeiro/);
  expect(texto).not.toMatch(/formul.rio esperado/);
  await espera(2000);
  const arvore = quadro(a.page, "ifrArvore")!;
  // 1o documento da arvore: o 1o texto terminado em no SEI (7 digitos), fora o protocolo do processo
  const primeiro = await arvore.evaluate(() => Array.from(document.querySelectorAll("a span")).map((s) => (s.textContent ?? "").trim()).find((t) => /\b\d{7}\)?$/.test(t)) ?? "");
  expect(primeiro).toMatch(/^Termo de Abertura/);
});

test("3. segundo clique reconhece o Termo ja em primeiro (\"tipo SIGLA nº\") e nao cria outro", async () => {
  await a.page.reload();
  const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=/);
  await vis.waitForSelector("a[data-spro-doc-abertura]", { timeout: 20_000 });
  await espera(1500);
  await responderDialogos(a.page, true);
  await vis.evaluate(() => setTimeout(() => (document.querySelector("a[data-spro-doc-abertura]") as HTMLElement).click(), 0));
  const aviso = await a.page.waitForSelector("[data-spro-termo-aviso]", { timeout: 60_000 });
  expect((await aviso.textContent()) ?? "").toMatch(/j. . o primeiro documento do processo/);
  const termos = await quadro(a.page, "ifrArvore")!.evaluate(() => Array.from(document.querySelectorAll("span")).filter((s) => /^Termo de Abertura\b/.test(s.textContent ?? "")).length);
  expect(termos, `processo ${processo}`).toBe(1);
});

test("sem erros de pagina do SEI Pro", async () => {
  expect(a.erros.filter((e) => /^pageerror/.test(e))).toEqual([]);
});
