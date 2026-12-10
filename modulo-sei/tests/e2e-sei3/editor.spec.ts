import { expect, type Frame, type Page, test } from "@playwright/test";
import { type Ambiente, abrirAmbiente, abrirEditorNovoDocumento, criarProcesso, entrar, esperarQuadro, espera, opcoes, quadro, restosDoModulo, visualizacaoDoProcesso } from "./apoio";
import { clicarBotao, cursorEm, definirHtml, descreverDialogo, dialogo, escutarConsole, fecharDialogos, html, prepararEditor, selecionar } from "./apoio-editor";

/**
 * Editor do SEI 3 (CKEditor 4.5.6) com a extensao do dist: detecao, barra do SEI Pro e cada funcao do editor.
 * Documento Despacho publico num processo novo; uma janela de editor serve a todos os testes (cada um poe o proprio HTML).
 */
let a: Ambiente;
let ed: Page;
let processo = "";
let nome = "";
const consoleSeiPro: string[] = [];
const MINHA_PAGINA_ERRO: string[] = [];

/** Clica o botao "Inserir"/"Aplicar"/... do dialogo do SEI Pro aberto. */
const confirmar = async (rotulo: RegExp | string = /^(Inserir|Aplicar|OK)$/) => {
  await ed.locator("dialog[open] button.spro-botao.primario").filter({ hasText: rotulo }).first().click();
  await espera(600);
};
const aba = async (id: string) => {
  await ed.locator(`dialog[open] #${id}`).click();
  await espera(300);
};
/** Texto puro do corpo. */
const texto = () => ed.evaluate(() => (window as any).__ed.corpo().innerText as string);
const corpoFrame = () => ed.frameLocator(`#cke_${nome} iframe.cke_wysiwyg_frame`);
/** Selecao REAL (triplo clique no corpo): dispara o selectionChange que habilita os botoes que pedem selecao. */
const selecionarComMouse = async (sel: string) => {
  await corpoFrame().locator(sel).first().click({ clickCount: 3 });
  await espera(500);
};
const aviso = async () =>
  ed.evaluate(() => Array.from(document.querySelectorAll(".spro-aviso, #alertaBoxPro, .alertaBoxPro, [data-spro-aviso], .spro-toast")).map((e) => (e as HTMLElement).innerText).join(" | "));
const botoesPro = () => ed.evaluate(() => Array.from(document.querySelectorAll(".cke_buttonPro")).length);

const TEXTO_BASE =
  '<p id="a" class="Texto_Justificado">texto de teste do SEI Pro.</p><p id="b" class="Texto_Justificado">Segundo paragrafo.</p><p id="c" class="Texto_Justificado">fim</p>';
const TABELA = '<table id="t" border="1" style="width:50%"><tbody><tr><td><p id="td">Beta</p></td><td><p>2</p></td></tr><tr><td><p>Alfa</p></td><td><p>1</p></td></tr></tbody></table><p id="c" class="Texto_Justificado">fim</p>';

test.beforeAll(async () => {
  a = await abrirAmbiente({ largura: 1920, altura: 1000 });
  await opcoes(a.sw, { escrivainterativa: true, estilosfrequentes: true, revisaotexto: true, ditado: true });
  await entrar(a.page);
  a.ctx.on("page", (p) => p.on("pageerror", (e) => MINHA_PAGINA_ERRO.push(`${p.url().replace(/.*acao=([a-z_]+).*/, "$1")}: ${String(e.message).slice(0, 300)}`)));
  consoleSeiPro.push(...escutarConsole(a.ctx));
  processo = await criarProcesso(a.page, "e2e editor sei3");
  ed = await abrirEditorNovoDocumento(a.page);
  nome = await prepararEditor(ed);
  await ed.evaluate(() => ((window as any).__ed.corpo().ownerDocument.defaultView.focus(), 1));
});
test.afterEach(async () => {
  if (!ed || ed.isClosed()) return;
  await fecharDialogos(ed);
  await ed.evaluate(() => document.querySelectorAll(".cke_dialog_background_cover").forEach((e) => e.remove())).catch(() => {});
  await espera(150);
});
test.afterAll(async () => {
  await a?.fechar();
});

const CLASSES_ESPERADAS_CK4 = [
  "getQuickTableButtom", "getTablestylesButtom", "getBatchImgQualityButtom", "getInsertCheckboxButtom", "getCopyStyleButtom",
  "getAlignLeftButtom", "getAlignCenterButtom", "getAlignRightButtom", "getAlignJustifyButtom", "getAlignButtom",
  "getCapLetterButtom", "getFontSizeUpButtom", "getFontSizeDownButtom", "importDocButtom", "getLinkLegisButtom",
  "getCitacaoDocumentoButtom", "getNotaRodapeButtom", "getRefInternaButtom", "getSumarioButtom", "getDadosProcessoButtom",
  "getTinyUrlButtom", "getQrCodeButtom", "getPageBreakButtom", "getSessionBreakButtom", "getLatexButtom", "getProcessoPublicoButton",
  "getMinutaWatermarkButton", "pageImageBackgroundButtom", "getMarkSigiloButton", "getBoxSigiloButton", "getReviewButton",
  "getCtrReviewButton", "getLegisButtom", "helpLegisButtom", "getDitadoButton", "getCtrDitadoButton", "getPaperViewButtom",
];

async function pngBuffer(w = 400, h = 300): Promise<Buffer> {
  const b64 = await ed.evaluate(([w, h]) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d")!;
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#f00");
    g.addColorStop(1, "#00f");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    return c.toDataURL("image/png").split(",")[1];
  }, [w, h] as [number, number]);
  return Buffer.from(b64, "base64");
}


test.describe("0. deteccao e barra", () => {
  test("editor detectado (sem '[SEIPro] editor nao detectado'), sem modulo na janela e barra do SEI Pro montada", async () => {
    const v = await ed.evaluate(() => ({
      attr: document.documentElement.getAttribute("data-seipro-editor-ts") ?? "",
      versao: (window as any).CKEDITOR.version as string,
      instancias: Object.keys((window as any).CKEDITOR.instances).length,
      modulo: !!document.querySelector("meta[name=seipro-modulo]"),
    }));
    console.log(`[info] CKEditor ${v.versao}; ${v.instancias} instancias; atributo=${v.attr.split(",").length} recursos (termina em ${v.attr.split(",").pop()}); processo ${processo}`);
    expect(v.versao).toMatch(/^4\.5\.6/);
    expect(v.attr.split(",").pop()).toBe("nucleo");
    expect(v.modulo, "a janela do editor nao pode ter meta[name=seipro-modulo]").toBe(false);
    expect(restosDoModulo, "restos do modulo no HTML").toEqual([]);
    expect(consoleSeiPro.filter((m) => /editor nao detectado|editor não detectado/i.test(m)), `console SEIPro: ${consoleSeiPro.join(" // ")}`).toEqual([]);
    const total = await botoesPro();
    console.log(`[info] botoes Pro no total (todas as instancias): ${total}`);
    expect(total).toBeGreaterThan(0);
  });

  test("a instancia editavel tem cada botao esperado do catalogo (CK4) e nenhum a mais", async () => {
    const achados = await ed.evaluate((n) => {
      const barra = document.querySelector(`#cke_${n}`)!;
      return Array.from(barra.querySelectorAll(".cke_buttonPro")).map((e) => e.className.split(/\s+/).find((c) => /(Buttom|Button)$/.test(c)) ?? e.className);
    }, nome);
    const unicos = [...new Set(achados)];
    console.log(`[info] botoes Pro na barra do corpo (${nome}): ${achados.length} (${unicos.length} distintos)`);
    const faltam = CLASSES_ESPERADAS_CK4.filter((c) => !unicos.includes(c));
    const extras = unicos.filter((c) => !CLASSES_ESPERADAS_CK4.includes(c) && c !== "getPlataformAIButtom" && c !== "getTarjaSigiloButton");
    expect(faltam, "botoes esperados ausentes").toEqual([]);
    expect(extras, "botoes inesperados").toEqual([]);
  });
});

test.describe("1. inserir conteudo", () => {
  test("Inserir conteudo externo: arquivo HTML entra no corpo", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#c", true);
    await clicarBotao(ed, "importDocButtom");
    await expect(dialogo(ed)).toContainText("Inserir conteúdo externo");
    // nao substituir o documento todo
    const sub = ed.locator("dialog[open] #replaceText");
    if (await sub.isChecked()) await sub.uncheck();
    await ed.locator("dialog[open] #fileInputImportHTMLDocx").setInputFiles({
      name: "externo.html",
      mimeType: "text/html",
      buffer: Buffer.from("<html><body><p>Paragrafo importado de teste XYZ.</p><table border='1'><tr><td>c1</td><td>c2</td></tr></table></body></html>"),
    });
    await espera(500);
    await confirmar("Inserir");
    await espera(1000);
    const h = await html(ed);
    expect(h).toContain("Paragrafo importado de teste XYZ.");
    expect(h).toContain("texto de teste do SEI Pro.");
    expect(h).toMatch(/<td[^>]*>[\s\S]*c1/);
  });

  test("Inserir conteudo externo: abas Google Docs e Google Planilhas abrem a interface (servico externo nao exercitado)", async () => {
    await clicarBotao(ed, "importDocButtom");
    await aba("impTab_docs");
    await expect(ed.locator("dialog[open] #urlGDocs")).toBeVisible();
    await aba("impTab_sheets");
    await expect(ed.locator("dialog[open] #urlGSheets")).toBeVisible();
    await expect(ed.locator("dialog[open] #replaceTextSheets")).toBeAttached();
  });

  test("Dados do processo: inserir o numero do processo no texto", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#c", true);
    await clicarBotao(ed, "getDadosProcessoButtom");
    await expect(dialogo(ed)).toContainText("Dados do processo");
    const opcoesLista = await ed.locator("dialog[open] #listDados option").allTextContents();
    console.log("[info] dados do processo:", opcoesLista.slice(0, 20).join(" ; "));
    const val = await ed.locator("dialog[open] #listDados option", { hasText: /^Processo/ }).first().getAttribute("value");
    await ed.locator("dialog[open] #listDados").selectOption(val!);
    await confirmar("Inserir");
    expect(await texto()).toContain(processo);
  });

  test("Campos dinamicos: #processo_texto, #hoje e #ano sao substituidos pela aba Substituir campos", async () => {
    await definirHtml(ed, '<p class="Texto_Justificado">Proc #processo_texto em #hoje, ano #ano.</p>');
    await cursorEm(ed, "p");
    await clicarBotao(ed, "getDadosProcessoButtom");
    await aba("dadosTab_substituir");
    await ed.locator("dialog[open]").getByRole("button", { name: "Substituir campos dinâmicos" }).click();
    await espera(1000);
    const t = await texto();
    expect(t).toContain(processo);
    expect(t).toContain(String(new Date().getFullYear()));
    expect(t).not.toContain("#processo_texto");
  });

  test("Campos dinamicos: campo personalizado (aba Personalizados) pode ser salvo e entra na lista", async () => {
    await clicarBotao(ed, "getDadosProcessoButtom");
    await aba("dadosTab_personalizados");
    await ed.locator("dialog[open] #dinNome").fill("meucampoe2e");
    await ed.locator("dialog[open] #dinValor").fill("valor e2e do campo");
    await ed.locator("dialog[open] #buttonNewDynamicField").click();
    await espera(1500);
    const txt = await ed.locator("dialog[open]").innerText();
    console.log("[info] personalizados:", txt.replace(/\s+/g, " ").slice(0, 300));
    expect(txt).toMatch(/meucampoe2e|salv|gravad/i);
  });

  test("Referencia de documentos do processo: documento marcado entra como link ancoraSei", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#c", true);
    await clicarBotao(ed, "getCitacaoDocumentoButtom");
    await expect(dialogo(ed)).toContainText("Documentos do processo");
    await ed.locator("dialog[open] input[type=checkbox]").first().check();
    await confirmar("Inserir");
    const h = await html(ed);
    expect(h).toMatch(/class="ancoraSei"[^>]*id="lnkSei\d+"|id="lnkSei\d+"[^>]*class="ancoraSei"/);
    expect(await texto()).toMatch(/Despacho TESTE\s\(SEI n. \d{7}\)/);
  });

  test("Converter numeros SEI em links: acionado pelo dialogo de link do SEI (CK4)", async () => {
    await definirHtml(ed, `<p class="Texto_Justificado">Veja o documento 0000038 e o processo ${processo}.</p>`);
    await cursorEm(ed, "p");
    // botao "Inserir link para processo ou documento do SEI" (linksei): dialogo nativo do SEI (CKEDITOR.dialog) com o botao do SEI Pro
    await ed.locator(`#cke_${nome} a.cke_button__linksei`).first().click();
    await ed.waitForSelector(".cke_dialog", { timeout: 10000 });
    await espera(800);
    const botao = ed.locator(".cke_dialog").getByText(/Converter todos os números do texto/i).first();
    const existe = await botao.count();
    console.log("[info] dialogo de link do CK:", (await ed.locator(".cke_dialog").first().innerText()).replace(/\s+/g, " ").slice(0, 200));
    expect(existe, "botao 'Converter todos os numeros do texto' no dialogo do SEI de link").toBeGreaterThan(0);
    await botao.click();
    await espera(1500);
    await expect(ed.locator("dialog[open]")).toContainText("Converter números SEI em links");
    console.log("[info] lote:", (await descreverDialogo(ed)).slice(0, 400));
    await ed.locator("dialog[open] #linkSeiLoteConverter").click();
    await espera(4000);
    const h = await html(ed);
    console.log("[info] html apos converter:", h.replace(/\s+/g, " ").slice(0, 400));
    expect(h, "o numero do documento virou link do SEI").toMatch(/<a[^>]+(ancoraSei|id_documento|data-id)/);
  });

  test("Link de legislacao: dialogo abre; Lei 8.666/1993 pesquisada e inserida (usa a API de legislacao do SEI Pro)", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#c", true);
    await clicarBotao(ed, "getLinkLegisButtom");
    await expect(dialogo(ed)).toContainText("Adicionar link de legislação");
    await ed.locator("dialog[open] #legis_tipoNorma").selectOption({ label: "Lei" });
    await ed.locator("dialog[open] #legis_numeroNorma").fill("8666");
    await ed.locator("dialog[open] #legis_periodoNorma").selectOption({ label: "No ano" });
    await ed.locator("dialog[open] #legis_anoNorma").fill("1993");
    await ed.locator("dialog[open] #searchLegis_uiElement").click();
    await espera(5000);
    console.log("[info] legis:", (await ed.locator("dialog[open]").innerText()).replace(/\s+/g, " ").slice(0, 500));
    await confirmar("Inserir");
    const h = await html(ed);
    expect(h).toMatch(/8\.?666/);
    expect(h).toMatch(/<a[^>]+href=/);
  });

  test("Link de documento publico: dialogo abre com campo do processo e captcha (consulta publica externa nao exercitada)", async () => {
    await clicarBotao(ed, "getProcessoPublicoButton");
    await expect(dialogo(ed)).toContainText("Adicionar link de documento público");
    await expect(ed.locator("dialog[open] #processoPub")).toBeVisible();
    await expect(ed.locator("dialog[open] #captchaPub")).toBeVisible();
  });

  test("Nota de rodape: texto livre entra com chamada e rodape; Atualizar e Remover", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#a", true);
    await clicarBotao(ed, "getNotaRodapeButtom");
    await ed.locator("dialog[open] #textNotaRodape").fill("Texto da nota e2e.");
    await confirmar("Inserir");
    let h = await html(ed);
    console.log("[info] nota:", h.replace(/\s+/g, " ").slice(0, 700));
    expect(h).toContain("Texto da nota e2e.");
    await clicarBotao(ed, "getNotaRodapeButtom");
    await aba("ntTab_atualizar");
    await ed.locator("dialog[open] #btnNrUpdate").click();
    await espera(800);
    expect(await html(ed)).toContain("Texto da nota e2e.");
    await fecharDialogos(ed);
    await clicarBotao(ed, "getNotaRodapeButtom");
    await aba("ntTab_remover");
    await ed.locator("dialog[open] #btnNrRemove").click();
    await espera(800);
    h = await html(ed);
    expect(h).not.toContain("Texto da nota e2e.");
  });

  test("Referencias internas: paragrafo numerado vira link [prefixo N] no cursor", async () => {
    await definirHtml(ed, '<p class="Item_Nivel1">Primeiro titulo</p><p class="Paragrafo_Numerado_Nivel1">Paragrafo um.</p><p class="Paragrafo_Numerado_Nivel1">Paragrafo dois.</p><p class="Texto_Justificado" id="c">Conforme </p>');
    await cursorEm(ed, "#c", true);
    await clicarBotao(ed, "getRefInternaButtom");
    await expect(dialogo(ed)).toContainText("Inserir referência interna");
    console.log("[info] refinterna:", (await descreverDialogo(ed)).slice(0, 500));
    await ed.locator("dialog[open] #selectRef").selectOption({ index: 1 });
    await confirmar("Inserir");
    const h = await html(ed);
    expect(h).toMatch(/refInternaPro/);
    expect(h).toMatch(/href="#/);
  });

  test("Sumario: titulos com o estilo escolhido viram lista de links", async () => {
    await definirHtml(ed, '<p class="Item_Nivel1">Introducao</p><p class="Texto_Justificado">corpo</p><p class="Item_Nivel1">Conclusao</p><p class="Texto_Justificado" id="c">fim</p>');
    await cursorEm(ed, "#c");
    await clicarBotao(ed, "getSumarioButtom");
    await ed.locator("dialog[open] #listStyle1").selectOption("Item_Nivel1").catch(async () => {
      await ed.locator("dialog[open] #listStyle1").selectOption({ index: (await ed.locator("dialog[open] #listStyle1 option").count()) - 1 });
    });
    const sel = await ed.locator("dialog[open] #listStyle1").inputValue();
    console.log("[info] estilo do titulo 1:", sel, "| opcoes:", (await ed.locator("dialog[open] #listStyle1 option").allTextContents()).join(","));
    await confirmar("Inserir");
    const h = await html(ed);
    expect(await texto()).toContain("SUMÁRIO");
    expect(h).toMatch(/<a href="#[^"]+">Introducao<\/a>/);
    expect(h).toMatch(/<a href="#[^"]+">Conclusao<\/a>/);
  });

  test("Equacoes: LaTeX vira imagem (usa codecogs.com)", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#c", true);
    await clicarBotao(ed, "getLatexButtom");
    await ed.locator("dialog[open] #MathText").fill("x^2 + y^2 = z^2");
    await espera(4000);
    await confirmar("Inserir");
    const h = await html(ed);
    expect(h, `aviso: ${await aviso()}`).toMatch(/<img[^>]+alt="x\^2 \+ y\^2 = z\^2"/);
  });

  test("QR Code: texto vira imagem no corpo", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#c", true);
    await clicarBotao(ed, "getQrCodeButtom");
    await ed.locator("dialog[open] #qrCodeText").fill("https://seipro.app/e2e");
    await espera(800);
    await confirmar("Inserir");
    await espera(1500);
    const h = await html(ed);
    expect(h, `aviso: ${await aviso()}`).toMatch(/<img[^>]+src="data:image/);
  });

  test("Link curto TinyURL: dialogo abre (geracao do link depende do servico externo)", async () => {
    await clicarBotao(ed, "getTinyUrlButtom");
    await expect(dialogo(ed)).toContainText("Gerar link curto do TinyURL");
    await expect(ed.locator("dialog[open] #urlTiny")).toBeVisible();
    await expect(ed.locator("dialog[open] #aliasTiny")).toBeVisible();
  });
  test.skip("Link curto TinyURL: gerar o link (servico externo, TinyURL)", async () => {
    test.skip(true, "depende do servico externo TinyURL");
  });

  test("Caixa de selecao: o botao existe na barra do SEI 3 e insere a caixa", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#a", true);
    const n = await ed.locator(`#cke_${nome} .getInsertCheckboxButtom`).count();
    expect(n, "botao 'Inserir caixa de selecao' ausente da barra do editor do SEI 3 (o catalogo o ancora depois do botao nativo base64image, que a barra do SEI 3.1.7 nao tem: editor/src/nucleo/barra/montar.ts:177)").toBeGreaterThan(0);
    await clicarBotao(ed, "getInsertCheckboxButtom");
    const h = await html(ed);
    expect(h).toMatch(/checkboxSEI/);
    expect(h).toContain("\u2610");
  });

  test("Caixa de selecao: a logica (global do recurso) insere e o clique alterna a marca", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#a", true);
    await ed.evaluate((n) => (window as any).getInsertCheckboxButtom(document.querySelector(`#cke_${n} .cke_toolbox`)), nome);
    await espera(500);
    let h = await html(ed);
    expect(h).toMatch(/checkboxSEI/);
    expect(h).toContain("\u2610");
    await corpoFrame().locator(".checkboxSEI").first().click();
    await espera(400);
    h = await html(ed);
    expect(h, "o clique marca a caixa").toContain("\u2611");
  });
});

test.describe("2. formatacao e tabelas", () => {
  test("Enumerar normas (legistica): liga o modo e enumera Art./inciso", async () => {
    await definirHtml(ed, '<p class="Texto_Justificado" id="a">art. Fica instituido o teste.</p><p class="Texto_Justificado" id="b">I - primeiro inciso;</p>');
    await clicarBotao(ed, "getLegisButtom");
    await espera(1500);
    const on = await ed.evaluate((n) => document.querySelector(`#cke_${n} .getLegisButtom`)!.classList.contains("cke_button_on"), nome);
    expect(on, "botao ligado").toBe(true);
    const marcas = await ed.evaluate(() => (window as any).__ed.corpo().querySelectorAll(".legis").length);
    console.log("[info] spans .legis:", marcas, "|", (await html(ed)).replace(/\s+/g, " ").slice(0, 300));
    expect(marcas).toBeGreaterThan(0);
    await clicarBotao(ed, "getLegisButtom");
  });

  test("Enumerar normas: botao Ajuda abre janela", async () => {
    const popup = a.ctx.waitForEvent("page", { timeout: 15000 }).catch(() => null);
    await clicarBotao(ed, "helpLegisButtom");
    const p = await popup;
    console.log("[info] ajuda legistica:", p?.url());
    expect(p, "janela de ajuda da legistica").not.toBeNull();
    await p?.close().catch(() => {});
  });

  test("Tabela rapida: escolher 2x3 insere tabela de 2 linhas por 3 colunas", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#a", true);
    await clicarBotao(ed, "getQuickTableButtom");
    const celula = ed.locator(".divQuickTable td[data-row='1'][data-col='2']").first();
    await celula.hover();
    await celula.click();
    await espera(600);
    const dim = await ed.evaluate(() => {
      const t = (window as any).__ed.corpo().querySelector("table") as HTMLTableElement | null;
      return t ? [t.rows.length, t.rows[0].cells.length] : null;
    });
    expect(dim).toEqual([2, 3]);
  });

  test("Estilo de tabela: Adicionar estilo aplica estilo a tabela sob o cursor", async () => {
    await definirHtml(ed, TABELA);
    await cursorEm(ed, "#td");
    const antes = await html(ed);
    await clicarBotao(ed, "getTablestylesButtom");
    await expect(dialogo(ed)).toContainText(/estilo/i);
    console.log("[info] estilo tabela:", (await descreverDialogo(ed)).slice(0, 400));
    await confirmar("Aplicar");
    const depois = await html(ed);
    expect(depois).not.toBe(antes);
    expect(depois).toMatch(/<table[^>]+(class|style)=/);
  });

  test("Estilo de tabela: o botao fica desativado fora de tabela e ativo dentro", async () => {
    await definirHtml(ed, TEXTO_BASE + TABELA);
    await corpoFrame().locator("#a").click();
    await espera(500);
    const dis = () => ed.evaluate((n) => document.querySelector(`#cke_${n} .getTablestylesButtom`)!.classList.contains("cke_button_disabled"), nome);
    expect(await dis(), "fora de tabela").toBe(true);
    await corpoFrame().locator("#td").click();
    await espera(500);
    expect(await dis(), "dentro da tabela").toBe(false);
  });

  async function menuContexto(seletor: string, item: RegExp) {
    await cursorEm(ed, seletor);
    await corpoFrame().locator(seletor).first().click({ button: "right" });
    await espera(800);
    // o menu do CK4 mora num iframe de painel
    const painel = ed.frameLocator("iframe.cke_panel_frame").last();
    const alvo = painel.locator("a.cke_menubutton").filter({ hasText: item }).first();
    await alvo.click({ timeout: 8000 });
    await espera(800);
  }

  test("Duplicar tabela (menu de contexto)", async () => {
    await definirHtml(ed, TABELA);
    await menuContexto("#td", /Duplicar Tabela/);
    const n = await ed.evaluate(() => (window as any).__ed.corpo().querySelectorAll("table").length);
    expect(n).toBe(2);
  });

  test("Ordenar tabela A -> Z e Z -> A (menu de contexto)", async () => {
    await definirHtml(ed, TABELA);
    await menuContexto("#td", /Classificar A/);
    const col = () => ed.evaluate(() => Array.from((window as any).__ed.corpo().querySelectorAll("table tr")).map((tr: any) => tr.cells[0].innerText.trim()));
    const asc = await col();
    expect(asc, "A -> Z").toEqual(["Alfa", "Beta"]);
    await menuContexto("table td p", /Classificar Z/);
    expect(await col(), "Z -> A").toEqual(["Beta", "Alfa"]);
  });

  test("Tabela com colunas em %: SEI 5 apenas; no CK4 o botao nao aparece (por desenho)", async () => {
    const n = await ed.locator(`#cke_${nome} .getTabelaColunasButtom`).count();
    expect(n).toBe(0);
  });

  test("Modelo limpo: botao Salvar com modelo limpo e do SEI 5; na tela Gerar Documento do SEI 3 nao aparece (por desenho)", async () => {
    // no SEI 3 a barra da visualizacao segue o no selecionado: o "Incluir Documento" so aparece com a raiz da arvore
    await visualizacaoDoProcesso(a.page);
    const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=/);
    await vis.waitForSelector("a[href*='documento_escolher_tipo']", { state: "attached", timeout: 15_000 });
    const href = await vis.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='documento_escolher_tipo']"))[0]?.href ?? "");
    expect(href).not.toBe("");
    await vis.evaluate((h) => { location.href = h; }, href);
    const tipos = await esperarQuadro(a.page, "ifrVisualizacao", /acao=documento_escolher_tipo/);
    const l = await tipos.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='documento_gerar']")).find((x) => /^Despacho$/.test((x.textContent ?? "").trim()))?.href ?? "");
    await tipos.evaluate((h) => { location.href = h; }, l);
    const form = await esperarQuadro(a.page, "ifrVisualizacao", /acao=documento_gerar/);
    await form.waitForSelector("#frmDocumentoCadastro");
    await form.evaluate(() => (document.querySelector("#optProtocoloDocumentoTextoBase") as HTMLElement | null)?.click());
    await espera(1500);
    const tem = await form.evaluate(() => !!Array.from(document.querySelectorAll("button,input[type=button],input[type=submit],a")).find((e) => /modelo limpo/i.test((e as HTMLElement).innerText || (e as HTMLInputElement).value || "")));
    expect(tem).toBe(false);
  });

  test("Alinhar texto: esquerda, centro, direita e justificado trocam a classe do paragrafo", async () => {
    const casos: [string, string][] = [
      ["getAlignLeftButtom", "Texto_Alinhado_Esquerda"],
      ["getAlignCenterButtom", "Texto_Centralizado"],
      ["getAlignRightButtom", "Texto_Alinhado_Direita"],
      ["getAlignJustifyButtom", "Texto_Justificado"],
    ];
    await definirHtml(ed, TEXTO_BASE);
    for (const [botao, classe] of casos) {
      await definirHtml(ed, botao === "getAlignJustifyButtom" ? '<p id="a" class="Texto_Centralizado">texto</p>' : TEXTO_BASE);
      await selecionar(ed, "#a");
      const aberto = await ed.evaluate((n) => document.querySelector(`#cke_${n} .getAlignButtom`)!.classList.contains("cke_button_on"), nome);
      if (!aberto) await clicarBotao(ed, "getAlignButtom");
      await clicarBotao(ed, botao);
      const cls = await ed.evaluate(() => (window as any).__ed.corpo().querySelector("#a").className);
      expect(cls, botao).toContain(classe);
    }
  });

  test("Aumentar e reduzir fonte: selecao ganha font-size +2px / -2px", async () => {
    await definirHtml(ed, '<p id="a" class="Texto_Justificado">texto de teste</p>');
    await selecionarComMouse("#a");
    const base = await ed.evaluate(() => parseFloat(getComputedStyle((window as any).__ed.corpo().querySelector("#a")).fontSize));
    await clicarBotao(ed, "getFontSizeUpButtom");
    let h = await html(ed);
    expect(h).toMatch(new RegExp(`font-size:\\s*${base + 2}px`));
    await selecionarComMouse("#a span");
    await clicarBotao(ed, "getFontSizeDownButtom");
    h = await html(ed);
    console.log("[info] fonte base", base, h.replace(/\s+/g, " ").slice(0, 200));
    expect(h, "reduzir fonte: volta ao tamanho base").toMatch(new RegExp(`font-size:\\s*${base}px`));
  });

  test("Aumentar/reduzir fonte e primeira letra ficam desativados sem selecao", async () => {
    await definirHtml(ed, '<p id="a" class="Texto_Justificado">texto</p>');
    await corpoFrame().locator("#a").click();
    await espera(500);
    for (const b of ["getFontSizeUpButtom", "getFontSizeDownButtom", "getCapLetterButtom"]) {
      const dis = await ed.evaluate(([n, b]) => document.querySelector(`#cke_${n} .${b}`)!.classList.contains("cke_button_disabled"), [nome, b]);
      expect(dis, `${b} desativado sem selecao`).toBe(true);
    }
  });

  test("Primeira letra maiuscula (exceto artigos e preposicoes)", async () => {
    await definirHtml(ed, '<p id="a" class="Texto_Justificado">a lei de licitacoes e o caso do porto</p>');
    await selecionarComMouse("#a");
    await clicarBotao(ed, "getCapLetterButtom");
    const t = (await texto()).trim();
    expect(t).toMatch(/^A Lei de Licitacoes e o Caso do Porto$/);
  });

  test("Copiar formatacao: captura negrito+cor num ponto e aplica na selecao seguinte", async () => {
    await definirHtml(ed, '<p class="Texto_Justificado"><strong><span style="color:#ff0000" id="o">origem</span></strong></p><p class="Texto_Justificado" id="d">destino</p>');
    await cursorEm(ed, "#o");
    await clicarBotao(ed, "getCopyStyleButtom");
    const on = await ed.evaluate((n) => document.querySelector(`#cke_${n} .getCopyStyleButtom`)!.classList.contains("cke_button_on"), nome);
    expect(on, "pincel ligado").toBe(true);
    await selecionar(ed, "#d");
    // a aplicacao ocorre no mouseup sobre o corpo
    await corpoFrame().locator("#d").dblclick();
    await espera(800);
    const h = await html(ed);
    console.log("[info] pincel:", h.replace(/\s+/g, " ").slice(0, 400));
    expect(h.split("destino")[0].split("<p").pop()).toMatch(/strong|#ff0000|color/i);
  });

  test("Teclas de atalho dos estilos: Ctrl+Alt+Shift+1 aplica o 1o estilo da lista ao paragrafo", async () => {
    await definirHtml(ed, '<p id="a" class="Texto_Justificado">paragrafo</p>');
    await cursorEm(ed, "#a");
    await corpoFrame().locator("#a").click();
    const antes = await ed.evaluate(() => (window as any).__ed.corpo().querySelector("#a").className);
    await ed.keyboard.press("Control+Alt+Shift+1");
    await espera(600);
    const depois = await ed.evaluate(() => (window as any).__ed.corpo().querySelector("#a")?.className ?? (window as any).__ed.corpo().querySelector("p").className);
    console.log("[info] atalho: antes=", antes, "depois=", depois);
    expect(depois).not.toBe(antes);
  });

  test("Quebra de pagina e de secao inserem as marcas", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#b");
    await clicarBotao(ed, "getPageBreakButtom");
    await cursorEm(ed, "#c");
    await clicarBotao(ed, "getSessionBreakButtom");
    const h = await html(ed);
    expect(h).toMatch(/class="pageBreakPro"/);
    expect(h).toMatch(/class="sessionBreakPro"/);
  });

  test("Imagem de fundo e configuracoes de impressao: dialogo aplica layout/margens e fecha", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await clicarBotao(ed, "pageImageBackgroundButtom");
    await expect(dialogo(ed)).toContainText("Configurações de Página para Impressão");
    await ed.locator("dialog[open] #fileInputImportImage").setInputFiles({ name: "fundo.png", mimeType: "image/png", buffer: await pngBuffer(300, 200) });
    await espera(800);
    await ed.locator("dialog[open] #tipoLayout").selectOption("landscape");
    await ed.locator("dialog[open] #textoCabecalho").fill("CABECALHO E2E");
    await confirmar("OK");
    await espera(800);
    const h = await html(ed);
    console.log("[info] fundo:", h.replace(/\s+/g, " ").slice(0, 500));
    expect(h).toMatch(/landscape|CABECALHO E2E/);
  });

  test("Marca d'agua MINUTA: insere e outro clique oferece trocar/remover", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await clicarBotao(ed, "getMinutaWatermarkButton");
    await espera(800);
    let h = await html(ed);
    expect(h).toMatch(/minutaAncora/);
    expect(h).toMatch(/MINUTA|MODELO/);
    await clicarBotao(ed, "getMinutaWatermarkButton");
    await espera(800);
    console.log("[info] 2o clique marca:", (await descreverDialogo(ed)).slice(0, 300), "| aviso:", await aviso());
    h = await html(ed);
    expect(h).toMatch(/minutaAncora/);
  });
});

test.describe("3. imagens e links", () => {
  test("Enviar imagens: copiar imagem de site (HTML com <img http> + arquivo) e colar vira <img src=data:> (colar so arquivo nao chega ao CK 4.5, como no legado)", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#b");
    const b64 = (await pngBuffer()).toString("base64");
    await ed.evaluate(async (b) => {
      const alvo = (window as any).__ed.ed.editable().$ as HTMLElement;
      const win = alvo.ownerDocument.defaultView as any;
      const bin = atob(b);
      const u = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      const dt = new win.DataTransfer();
      dt.setData("text/html", '<html><body><!--StartFragment--><img src="https://exemplo.org/foto.png"><!--EndFragment--></body></html>');
      dt.items.add(new win.File([u], "img.png", { type: "image/png" }));
      alvo.dispatchEvent(new win.ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true }));
    }, b64);
    await espera(3500);
    const h = await html(ed);
    console.log("[info] colar imagem:", h.replace(/\s+/g, " ").replace(/base64,[^"]+/g, "base64,...").slice(0, 300));
    expect(h).toMatch(/<img[^>]+src="data:image\/(png|jpeg)/);
    expect(h).not.toMatch(/<img[^>]+src="https?:/);
  });

  test("Enviar imagens: botao de imagem na barra do editor (base64image)", async () => {
    const n = await ed.locator(`#cke_${nome} a.cke_button__base64image, #cke_${nome} a.cke_button__image`).count();
    expect(n, "a barra do editor do SEI 3.1.7 nao tem botao de imagem; as funcoes ancoradas nele (Reduzir qualidade, Caixa de selecao) ficam sem botao").toBeGreaterThan(0);
  });

  test("Editar/formatar imagem (menu de contexto): Formatar Imagem reabre o dialogo preenchido", async () => {
    const png = await pngBuffer();
    const b64 = png.toString("base64");
    await definirHtml(ed, `<p class="Texto_Justificado"><img id="im" src="data:image/png;base64,${b64}" width="200" height="150"></p>`);
    await corpoFrame().locator("#im").click({ button: "right" });
    await espera(800);
    const painel = ed.frameLocator("iframe.cke_panel_frame").last();
    const itens = await painel.locator("a.cke_menubutton").allInnerTexts();
    console.log("[info] menu da imagem:", itens.join(" | "));
    expect(itens.join("|")).toMatch(/Formatar Imagem/);
    expect(itens.join("|")).toMatch(/Editar Imagem/);
    // O Playwright recusa o clique ("element is inside a hidden frame") embora o item esteja no painel aberto: clica pelo
    // DOM, no painel visivel (ou no ultimo), como o onclick do CK4 (CKEDITOR.tools.callFunction) espera.
    const clicou = await ed.evaluate(() => {
      const quadros = Array.from(document.querySelectorAll<HTMLIFrameElement>("iframe.cke_panel_frame"));
      const visiveis = quadros.filter((f) => f.offsetParent !== null);
      for (const f of [...visiveis.reverse(), ...quadros.reverse()]) {
        const item = Array.from(f.contentDocument?.querySelectorAll<HTMLAnchorElement>("a.cke_menubutton") ?? []).find((x) => /Formatar Imagem/.test(x.textContent ?? ""));
        if (item) {
          setTimeout(() => item.click(), 0);
          return true;
        }
      }
      return false;
    });
    expect(clicou, "item Formatar Imagem no painel").toBe(true);
    await espera(1200);
    await expect(dialogo(ed)).toBeVisible();
    console.log("[info] formatar:", (await descreverDialogo(ed)).slice(0, 300));
  });

  test("Editar imagem (Filerobot, menu de contexto): editor de imagem abre", async () => {
    const png = await pngBuffer();
    await definirHtml(ed, `<p class="Texto_Justificado"><img id="im" src="data:image/png;base64,${png.toString("base64")}" width="200" height="150"></p>`);
    await corpoFrame().locator("#im").click({ button: "right" });
    await espera(800);
    const painel = ed.frameLocator("iframe.cke_panel_frame").last();
    await painel.locator("a.cke_menubutton").filter({ hasText: /Editar Imagem/ }).first().click();
    await espera(6000);
    const abriu = await ed.evaluate(() => !!document.querySelector(".FIE_root, [class*='FIE_'], #filerobot-image-editor, [id*=filerobot], dialog[open]"));
    console.log("[info] editor de imagem aberto:", abriu, "| aviso:", await aviso());
    expect(abriu, "o editor de imagem (Filerobot) abriu").toBe(true);
  });

  test("Redimensionar imagens: duplo clique abre Formatar Imagem e a largura em % vai para a imagem", async () => {
    const png = await pngBuffer();
    await definirHtml(ed, `<p class="Texto_Justificado"><img id="im" src="data:image/png;base64,${png.toString("base64")}" width="200" height="150"></p>`);
    await corpoFrame().locator("#im").dblclick();
    await espera(1200);
    await expect(dialogo(ed)).toBeVisible();
    console.log("[info] campos formatar imagem:", (await descreverDialogo(ed)).split("campos:")[1]?.slice(0, 600));
    await ed.locator("dialog[open] #b64_width").fill("50%");
    await ed.locator("dialog[open] #b64_width").dispatchEvent("change");
    await confirmar(/^(Aplicar|OK|Inserir)$/);
    await espera(1500);
    const h = await html(ed);
    console.log("[info] imagem redimensionada:", h.replace(/\s+/g, " ").replace(/base64,[^"]+/, "base64,...").slice(0, 300));
    expect(h).toMatch(/50%/);
  });

  test("Reduzir qualidade das imagens: botao existe e o dialogo comprime as imagens do corpo", async () => {
    const png = await pngBuffer(900, 700);
    await definirHtml(ed, `<p class="Texto_Justificado"><img id="im" src="data:image/png;base64,${png.toString("base64")}"></p>`);
    const antes = (await html(ed)).length;
    const n = await ed.locator(`#cke_${nome} .getBatchImgQualityButtom`).count();
    expect(n, "botao 'Reduzir qualidade das imagens' ausente da barra do SEI 3 (mesma ancora base64image, montar.ts:177)").toBeGreaterThan(0);
    await clicarBotao(ed, "getBatchImgQualityButtom");
    await expect(dialogo(ed)).toBeVisible();
    const campo = ed.locator("dialog[open] input[type=range], dialog[open] input[type=number]").first();
    await campo.fill("30").catch(async () => campo.evaluate((e: any) => { e.value = 30; e.dispatchEvent(new Event("input", { bubbles: true })); }));
    await confirmar(/^(Aplicar|OK|Reduzir|Inserir)$/);
    await espera(3000);
    const depois = (await html(ed)).length;
    expect(depois, "HTML com imagem recomprimida menor").toBeLessThan(antes);
  });

  test("Reduzir qualidade das imagens: a logica (global do recurso) abre o dialogo", async () => {
    const png = await pngBuffer(900, 700);
    await definirHtml(ed, `<p class="Texto_Justificado"><img id="im" src="data:image/png;base64,${png.toString("base64")}"></p>`);
    const antes = (await html(ed)).length;
    await ed.evaluate((n) => (window as any).openDialogBatchImgQuality(document.querySelector(`#cke_${n} .cke_toolbox`)), nome);
    await espera(800);
    await expect(dialogo(ed)).toBeVisible();
    console.log("[info] qualidade:", (await descreverDialogo(ed)).slice(0, 300));
    const campo = ed.locator("dialog[open] input[type=range], dialog[open] input[type=number]").first();
    await campo.fill("30").catch(async () => campo.evaluate((e: any) => { e.value = 30; e.dispatchEvent(new Event("input", { bubbles: true })); }));
    await confirmar(/^(Aplicar|OK|Reduzir|Inserir)$/);
    await espera(3000);
    expect((await html(ed)).length).toBeLessThan(antes);
  });

  test("Hiperlinks: clique no link mostra balao com Abrir (a propria URL), Copiar, Editar e Remover; Remover tira o link e mantem o texto", async () => {
    await definirHtml(ed, '<p class="Texto_Justificado">Veja <a id="lk" href="https://exemplo.gov.br/um">o endereco</a> aqui.</p>');
    await corpoFrame().locator("#lk").click();
    await espera(800);
    const balao = ed.locator(".linkDisplayPro");
    await expect(balao).toBeVisible();
    await expect(balao.locator("a[target=_blank]")).toHaveAttribute("href", "https://exemplo.gov.br/um");
    expect((await balao.locator("button").allInnerTexts()).sort()).toEqual(["Copiar", "Editar", "Remover"]);
    await balao.locator("button.spro-remover").click();
    await espera(600);
    const h = await html(ed);
    expect(h, "link removido").not.toMatch(/exemplo\.gov\.br\/um/);
    expect(h, "texto fica").toContain("o endereco");
  });

  test("Hiperlinks: Editar troca texto e URL", async () => {
    await definirHtml(ed, '<p class="Texto_Justificado">Veja <a id="lk" href="https://exemplo.gov.br/um">o endereco</a> aqui.</p>');
    await corpoFrame().locator("#lk").click();
    await espera(800);
    await ed.locator(".linkDisplayPro button.spro-editar").click();
    await espera(600);
    await ed.locator("dialog[open] #linkProUrl").fill("https://exemplo.gov.br/dois");
    await ed.locator("dialog[open] #linkProNome").fill("novo texto");
    await confirmar("Salvar");
    const h = await html(ed);
    expect(h).toContain("https://exemplo.gov.br/dois");
    expect(h).toContain("novo texto");
    expect(h).not.toContain("exemplo.gov.br/um");
  });

  test("Hiperlinks: Abrir abre a URL em nova janela (link do balao)", async () => {
    await definirHtml(ed, '<p class="Texto_Justificado">Veja <a id="lk" href="https://exemplo.gov.br/um">o endereco</a> aqui.</p>');
    await corpoFrame().locator("#lk").click();
    await espera(800);
    const href = await ed.locator(".linkDisplayPro a[target=_blank]").getAttribute("href");
    expect(href).toBe("https://exemplo.gov.br/um");
  });
});

test.describe("4. revisao, sigilo, ditado, escrita interativa", () => {
  test("Revisao de texto: digitar sobre a selecao marca apagado e inserido; Gerenciar revisoes aceita todas", async () => {
    await definirHtml(ed, '<p class="Texto_Justificado" id="a">palavra</p>');
    await clicarBotao(ed, "getReviewButton");
    const on = await ed.evaluate((n) => document.querySelector(`#cke_${n} .getReviewButton`)!.classList.contains("cke_button_on"), nome);
    expect(on).toBe(true);
    await selecionar(ed, "#a");
    await ed.keyboard.type("x");
    await espera(800);
    const h = await html(ed);
    console.log("[info] revisao:", h.replace(/\s+/g, " ").slice(0, 500));
    expect(h).toMatch(/<s>[^<]*palavra|<s[^>]*>/);
    expect(h).toMatch(/<u>|<u[ >]/);
    await clicarBotao(ed, "getReviewButton"); // desliga
    await clicarBotao(ed, "getCtrReviewButton");
    await expect(dialogo(ed)).toContainText("Gerenciar Revisões");
    await ed.locator("#reviewAcceptAll").click();
    await espera(800);
    const final = await html(ed);
    expect(final).not.toMatch(/<s>|reviewSeiPro|F0F8FF/i);
    expect(final).toContain("x");
  });

  test("Marcas de sigilo: marcar a selecao, tarjar e remover", async () => {
    await definirHtml(ed, '<p class="Texto_Justificado" id="a">dado sigiloso aqui</p>');
    await selecionar(ed, "#a");
    await clicarBotao(ed, "getMarkSigiloButton");
    let h = await html(ed);
    expect(h).toMatch(/sigiloSEI/);
    await clicarBotao(ed, "getBoxSigiloButton");
    await aba("sigiloTab_tarjar");
    await ed.locator("#btnSigiloApply").click();
    await espera(1000);
    h = await html(ed);
    console.log("[info] tarja:", h.replace(/\s+/g, " ").slice(0, 400));
    expect(h, "tarja aplicada").toMatch(/sigiloSEI/);
    expect(h).not.toContain("dado sigiloso aqui");
    await fecharDialogos(ed);
    await clicarBotao(ed, "getBoxSigiloButton");
    await aba("sigiloTab_remover");
    await ed.locator("#btnSigiloRemove").click();
    await espera(1000);
    expect(await html(ed)).toContain("dado sigiloso aqui");
  });

  test("Sigilo: localizar dados pessoais acha CPF e e-mail", async () => {
    await definirHtml(ed, '<p class="Texto_Justificado" id="a">CPF 123.456.789-09 e e-mail fulano@exemplo.com.br</p>');
    await clicarBotao(ed, "getBoxSigiloButton");
    await ed.locator("#btnSigiloEmailCpf").click();
    await espera(1000);
    const h = await html(ed);
    expect(h).toMatch(/sigiloSEI/);
  });

  test("Ditado: dialogo de configuracao abre e botao liga/desliga (reconhecimento de voz nao exercitado)", async () => {
    await clicarBotao(ed, "getCtrDitadoButton");
    await expect(dialogo(ed)).toContainText("Configurações do Ditado");
    await expect(ed.locator("dialog[open] #wslanguages")).toBeVisible();
    await fecharDialogos(ed);
    await clicarBotao(ed, "getDitadoButton");
    const estado = await ed.evaluate((n) => document.querySelector(`#cke_${n} .getDitadoButton`)!.className, nome);
    console.log("[info] botao ditado:", estado, "| aviso:", await aviso());
    await clicarBotao(ed, "getDitadoButton");
  });
  test.skip("Ditado: reconhecimento de voz (microfone)", async () => {
    test.skip(true, "depende de microfone/servico de voz do navegador");
  });

  test("Escrita interativa '#': lista de dados do processo; escolher o 1o insere o valor", async () => {
    await definirHtml(ed, '<p class="Texto_Justificado" id="a">Processo </p>');
    await corpoFrame().locator("#a").click();
    await ed.keyboard.press("End");
    await ed.keyboard.type(" #proc", { delay: 100 });
    await espera(1000);
    const lista = await ed.evaluate(() => Array.from(document.querySelectorAll(".seipro-escrita-lista, .seipro-escrita-item")).map((e) => `${e.tagName}.${e.className}:${(e as HTMLElement).innerText.slice(0, 80)}`));
    console.log("[info] lista #:", lista.join(" ; "));
    expect(lista.length, "lista da escrita interativa apareceu").toBeGreaterThan(0);
    await ed.keyboard.press("Enter");
    await espera(800);
    expect(await texto()).toMatch(/\d{2}\.\d\.\d{9}-\d|Processo.*\d/);
  });

  test("Escrita interativa '@': lista de unidades (consulta o autocompletar do SEI)", async () => {
    await definirHtml(ed, '<p class="Texto_Justificado" id="a">Para </p>');
    await corpoFrame().locator("#a").click();
    await ed.keyboard.press("End");
    await ed.keyboard.type(" @TES", { delay: 100 });
    await espera(3000);
    const lista = await ed.evaluate(() => Array.from(document.querySelectorAll(".seipro-escrita-lista, .seipro-escrita-item")).map((e) => (e as HTMLElement).innerText.slice(0, 80)));
    console.log("[info] lista @:", lista.join(" ; "));
    expect(lista.join(" ")).toMatch(/TES/i);
    await ed.keyboard.press("Enter");
    await espera(800);
    expect(await html(ed)).toMatch(/interessadoSeiPro/);
  });

  test("Salvar automaticamente: funcao indisponivel (pagina diz isso); nenhuma gravacao automatica ocorre", async () => {
    const posts: string[] = [];
    const ouvir = (r: import("@playwright/test").Request) => r.method() === "POST" && /editor_salvar|acao=editor/.test(r.url()) && posts.push(r.url());
    ed.on("request", ouvir);
    await definirHtml(ed, '<p class="Texto_Justificado">alterado para o salvamento automatico</p>');
    await espera(8000);
    ed.off("request", ouvir);
    console.log("[info] salvamento automatico: gravacoes automaticas em 8 s:", posts.length, "(estado documentado: indisponivel desde a 1.0)");
    expect(posts).toEqual([]);
  });
});

test.describe("5b. QR Code e equacao gravam no SEI 3", () => {
  /** Clica Salvar do SEI e devolve o que o SEI respondeu (dialogo nativo ou POST). */
  async function salvarEObservar() {
    const eventos = { dialogos: [] as string[], posts: [] as string[] };
    const aoDialogo = (d: import("@playwright/test").Dialog) => eventos.dialogos.push(d.message());
    const aoResposta = (r: import("@playwright/test").Response) => r.request().method() === "POST" && eventos.posts.push(`${r.status()}`);
    ed.on("dialog", aoDialogo);
    ed.on("response", aoResposta);
    await ed.locator(`#cke_${nome} a.cke_button__save`).first().click();
    await espera(5000);
    ed.off("dialog", aoDialogo);
    ed.off("response", aoResposta);
    return eventos;
  }

  test("QR Code inserido pode ser salvo (o SEI nao pode recusar a imagem)", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#c", true);
    await clicarBotao(ed, "getQrCodeButtom");
    await ed.locator("dialog[open] #qrCodeText").fill("https://seipro.app/e2e");
    await espera(500);
    await confirmar("Inserir");
    await espera(1200);
    const h = await html(ed);
    const fmt = h.match(/<img[^>]+src="data:image\/(\w+)/)?.[1];
    console.log("[info] formato da imagem do QR:", fmt);
    const ev = await salvarEObservar();
    console.log("[info] salvar com QR:", JSON.stringify(ev));
    expect(ev.dialogos, `o SEI 3 recusou ao salvar (imagem do QR em data:image/${fmt})`).toEqual([]);
    expect(ev.posts).toContain("200");
  });

  test("Equacao inserida pode ser salva (o SEI nao pode recusar a imagem)", async () => {
    await definirHtml(ed, TEXTO_BASE);
    await cursorEm(ed, "#c", true);
    await clicarBotao(ed, "getLatexButtom");
    await ed.locator("dialog[open] #MathText").fill("x^2");
    await espera(4000);
    await confirmar("Inserir");
    const h = await html(ed);
    const fmt = h.match(/<img[^>]+src="data:image\/(\w+)/)?.[1];
    console.log("[info] formato da imagem da equacao:", fmt);
    const ev = await salvarEObservar();
    console.log("[info] salvar com equacao:", JSON.stringify(ev));
    expect(ev.dialogos, `o SEI 3 recusou ao salvar (imagem da equacao em data:image/${fmt})`).toEqual([]);
    expect(ev.posts).toContain("200");
  });
});

test.describe("5. persistencia: o que os comandos inserem fica gravado depois de salvar", () => {
  test("caixa, quebra de pagina/secao, nota, tabela rapida, marca, alinhamento, sigilo e dados do processo sobrevivem ao Salvar e a reabertura", async () => {
    await definirHtml(ed, '<p class="Texto_Justificado" id="a">Paragrafo de persistencia.</p><p class="Texto_Justificado" id="b">Segundo.</p>');
    await cursorEm(ed, "#a", true);
    await ed.evaluate((n) => (window as any).getInsertCheckboxButtom(document.querySelector(`#cke_${n} .cke_toolbox`)), nome);
    await cursorEm(ed, "#b");
    await clicarBotao(ed, "getPageBreakButtom");
    await clicarBotao(ed, "getSessionBreakButtom");
    await selecionar(ed, "#b");
    await clicarBotao(ed, "getAlignButtom");
    await clicarBotao(ed, "getAlignCenterButtom");
    await fecharDialogos(ed);
    await selecionar(ed, "#a");
    await clicarBotao(ed, "getMarkSigiloButton");
    await cursorEm(ed, "#b", true);
    await clicarBotao(ed, "getNotaRodapeButtom");
    await ed.locator("dialog[open] #textNotaRodape").fill("Nota persistida e2e.");
    await confirmar("Inserir");
    await cursorEm(ed, "#b", true);
    await clicarBotao(ed, "getQuickTableButtom");
    const c = ed.locator(".divQuickTable td[data-row='1'][data-col='1']").first();
    await c.hover();
    await c.click();
    await espera(600);
    await clicarBotao(ed, "getMinutaWatermarkButton");
    await cursorEm(ed, "#b", true);
    await clicarBotao(ed, "getDadosProcessoButtom");
    const val = await ed.locator("dialog[open] #listDados option", { hasText: /^Processo/ }).first().getAttribute("value");
    await ed.locator("dialog[open] #listDados").selectOption(val!);
    await confirmar("Inserir");
    const antes = await html(ed);
    // salvar pelo botao do SEI
    const salvar = ed.locator(`#cke_${nome} a.cke_button__save`).first();
    const gravacoes: string[] = [];
    ed.on("response", async (r) => {
      if (r.request().method() === "POST") gravacoes.push(`${r.status()} ${(await r.text().catch(() => "")).slice(0, 120).replace(/\s+/g, " ")} | corpo enviado ${(r.request().postData() || "").length} bytes, campo do corpo ${(decodeURIComponent((r.request().postData() || "").replace(/\+/g, " ")).match(new RegExp(`${nome}=([^&]*)`))?.[1] ?? "(ausente)").length} chars`);
    });
    ed.on("console", (m) => gravacoes.push(`console.${m.type()}: ${m.text().slice(0, 200)}`));
    ed.on("pageerror", (e) => gravacoes.push(`pageerror: ${String(e.message).slice(0, 200)}`));
    ed.on("dialog", (d) => gravacoes.push(`dialogo nativo: ${d.message().slice(0, 200)}`));
    await salvar.click();
    await espera(5000);
    await espera(2000);
    console.log("[info] gravacoes (POST):", gravacoes.join(" || "));
    console.log("[info] html antes de salvar:", antes.replace(/\s+/g, " ").slice(0, 900));

    // reabrir: a visualizacao do documento no processo
    await a.page.reload();
    await esperarQuadro(a.page, "ifrArvore", /acao=/);
    await espera(1500);
    const arvore = quadro(a.page, "ifrArvore")!;
    await arvore.evaluate(() => {
      const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[target='ifrVisualizacao']")).filter((x) => /\d{7}/.test(x.textContent ?? ""));
      (links[links.length - 1] ?? document.querySelectorAll<HTMLAnchorElement>("a[target='ifrVisualizacao']")[0]).click();
    });
    await espera(4000);
    let conteudo: Frame | null = null;
    for (let k = 0; k < 20 && !conteudo; k++) {
      conteudo = a.page.frames().find((f) => f.name() === "ifrArvoreHtml" && f.url() !== "about:blank") ?? null;
      if (!conteudo) await espera(500);
    }
    const salvo = conteudo ? await conteudo.evaluate(() => document.body.innerHTML) : "";
    const corpoSalvo = salvo;
    console.log("[info] html salvo:", corpoSalvo.replace(/\s+/g, " ").slice(0, 1500));
    expect(corpoSalvo, "Paragrafo de persistencia").toContain("Paragrafo de persistencia");
    const checks: [string, RegExp][] = [
      ["caixa de selecao", /checkboxSEI/],
      ["quebra de pagina", /pageBreakPro|page-break-after/],
      ["quebra de secao", /sessionBreakPro/],
      ["alinhamento ao centro", /Texto_Centralizado/],
      ["marca de sigilo", /sigiloSEI/],
      ["nota de rodape", /Nota persistida e2e/],
            ["tabela rapida", /<table/],
      ["marca d'agua", /minutaAncora|MINUTA|MODELO/],
      ["dados do processo", new RegExp(processo.replace(/[.]/g, "\\."))],
    ];
    const faltam = checks.filter(([, r]) => !r.test(corpoSalvo)).map(([n]) => n);
    expect(faltam, "itens que nao ficaram gravados").toEqual([]);
  });
});

test("sem pageerror vindo do SEI Pro (nem do editor)", async () => {
  const doEd = a.erros.filter((e) => /^pageerror/.test(e)).concat(MINHA_PAGINA_ERRO);
  expect(doEd).toEqual([]);
  const falhas = consoleSeiPro.filter((m) => /falhou|ReferenceError|TypeError/.test(m));
  expect(falhas, "console [SEIPro]").toEqual([]);
});
