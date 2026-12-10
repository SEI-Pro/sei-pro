import { expect, type Frame, type Page, test } from "@playwright/test";
import { type Ambiente, abrirAmbiente, criarDocumento, entrar, esperarQuadro, espera, irParaControle, linkDoMenu, opcoes, quadro, RAIZ_SEI3 } from "./apoio";
import { novoProcesso } from "./apoio-arvore";

/**
 * Aparencia, menu e navegacao no SEI 3 local (3.1.7): Estilo Avancado (claro e escuro), Menu Suspenso, Ordenar itens do menu,
 * caixas de selecao inteligentes, titulo da aba, enderecos amigaveis, autopreencher senha e protecao da sessao.
 */
// sem modo serial: uma falha nao pode pular o resto (o worker reabre o ambiente depois de uma falha)

let a: Ambiente;
const SAIDA = "saida/e2e-sei3-aparencia";
test.beforeAll(async () => {
  (await import("node:fs")).mkdirSync(SAIDA, { recursive: true });
  a = await abrirAmbiente({ largura: 1920, altura: 1000 });
  await opcoes(a.sw, { ordenarmenu: true });
  await entrar(a.page);
});
test.afterAll(async () => {
  await a?.fechar();
});

const marcasDoHtml = (alvo: Page | Frame) => alvo.evaluate(() => Array.from(document.documentElement.attributes, (x) => `${x.name}=${x.value}`).filter((n) => n.startsWith("data-spro")));

/** Textos visiveis com contraste abaixo do limite contra o primeiro fundo opaco acima deles (ignora desabilitados). */
const textosIlegiveis = (alvo: Page | Frame, limite: number) =>
  alvo.evaluate((limite) => {
    // rgb(r, g, b[, a]) em 0-255; color(srgb r g b [/ a]) (o que o color-mix devolve) em 0-1
    const rgb = (c: string) => {
      const n = (c.match(/[\d.]+/g) ?? []).map(Number);
      if (!/^color\(srgb/.test(c)) return n;
      return [n[0]! * 255, n[1]! * 255, n[2]! * 255, ...(n.length > 3 ? [n[3]!] : [])];
    };
    const lum = ([r, g, b]: number[]) => {
      const f = (v: number) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(r!) + 0.7152 * f(g!) + 0.0722 * f(b!);
    };
    // fundo efetivo: compoe as camadas translucidas sobre o primeiro fundo opaco acima
    const fundo = (el: Element | null): number[] => {
      const camadas: number[][] = [];
      for (let e = el; e; e = e.parentElement) {
        if (getComputedStyle(e).backgroundImage !== "none") return [-1, -1, -1]; // fundo em gradiente/imagem: nao da para medir
        const c = rgb(getComputedStyle(e).backgroundColor);
        if (c.length >= 3 && (c[3] ?? 1) > 0) {
          camadas.push(c);
          if ((c[3] ?? 1) >= 0.99) break;
        }
      }
      let base = (camadas[camadas.length - 1]?.[3] ?? 0) >= 0.99 ? camadas.pop()!.slice(0, 3) : [255, 255, 255];
      while (camadas.length) {
        const c = camadas.pop()!;
        const al = c[3] ?? 1;
        base = [0, 1, 2].map((i) => c[i]! * al + base[i]! * (1 - al));
      }
      return base;
    };
    const ruins: string[] = [];
    const area = document.querySelector("#divInfraAreaTelaD") ?? document.body;
    for (const el of Array.from(area.querySelectorAll<HTMLElement>("*"))) {
      const texto = Array.from(el.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent?.trim()).join("").trim();
      if (!texto || el.offsetParent === null || el.closest("[disabled], .infraTextoDesabilitado, script, style, option")) continue;
      const cor = rgb(getComputedStyle(el).color);
      const fd = fundo(el);
      if (fd[0] === -1) continue;
      const [x, y] = [lum(cor), lum(fd)];
      const razao = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
      if (razao < limite) ruins.push(`${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""} "${texto.slice(0, 30)}" ${razao.toFixed(2)} cor=${getComputedStyle(el).color} fundo=rgb(${fd.join(",")}) .${String(el.className).slice(0, 50)} <${el.parentElement?.tagName.toLowerCase()}.${String(el.parentElement?.className ?? "").slice(0, 40)}>`);
    }
    return ruins;
  }, limite);

async function tema(modo: "claro" | "escuro" | null) {
  await opcoes(a.sw, { ordenarmenu: true }, { spro_tema: modo ? { versao: 1, ativo: true, modo } : { versao: 1, ativo: false, modo: "auto" } });
}

for (const modo of ["claro", "escuro"] as const) {
  test(`Estilo Avancado ${modo}: o tema aplica e nao deixa texto ilegivel no Controle, no processo e na arvore`, async () => {
    await tema(modo);
    // processo primeiro (ver novoProcesso), Controle depois
    await novoProcesso(a.page, `e2e sei3 tema ${modo}`);
    await espera(3500);
    const arv = await esperarQuadro(a.page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
    const vis = await esperarQuadro(a.page, "ifrVisualizacao", /acao=/);
    await a.page.screenshot({ path: `${SAIDA}/tema-${modo}-processo.png` });
    const marcasArv = (await marcasDoHtml(arv)).join(" ");
    const ruinsArv = await textosIlegiveis(arv, 3);
    const ruinsVis = await textosIlegiveis(vis, 3);
    await irParaControle(a.page);
    await espera(3500);
    await a.page.screenshot({ path: `${SAIDA}/tema-${modo}-controle.png` });
    const marcas = await marcasDoHtml(a.page);
    const fundoBody = await a.page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const lumBody = (fundoBody.match(/\d+/g) ?? []).slice(0, 3).map(Number).reduce((x, v) => x + v, 0) / 3;
    const ruinsControle = await textosIlegiveis(a.page, 3);
    expect(marcas.join(" "), "marcas do tema no <html> do Controle").toMatch(/data-spro-tema-ativo/);
    expect(marcasArv, "marcas do tema no quadro da arvore").toMatch(/data-spro-tema-ativo/);
    if (modo === "escuro") expect(lumBody, `fundo do body ${fundoBody}`).toBeLessThan(110);
    else expect(lumBody, `fundo do body ${fundoBody}`).toBeGreaterThan(150);
    expect.soft(ruinsControle, `Controle (${modo}) com contraste < 3:1`).toEqual([]);
    expect.soft(ruinsVis, `visualizacao do processo (${modo}) com contraste < 3:1`).toEqual([]);
    expect.soft(ruinsArv, `arvore e paineis (${modo}) com contraste < 3:1`).toEqual([]);
  });
}

test("Estilo Avancado desligado: o SEI volta ao visual original (sem marca de tema)", async () => {
  await tema(null);
  await irParaControle(a.page);
  await a.page.reload();
  await espera(2500);
  expect((await marcasDoHtml(a.page)).join(" ")).not.toMatch(/data-spro-tema-ativo/);
});

test("Menu Suspenso: o menu vira camada aberta e fechada pelo botao da barra", async () => {
  await opcoes(a.sw, { menususpenso: true });
  await irParaControle(a.page);
  await a.page.reload();
  await a.page.waitForFunction(() => document.documentElement.hasAttribute("data-spro-menu-suspenso"), null, { timeout: 15_000 });
  const marcas = await marcasDoHtml(a.page);
  expect(marcas).toContain("data-spro-menu-suspenso=antigo");
  expect(marcas).toContain("data-spro-menu=fechado");
  const caixaFechado = await a.page.evaluate(() => document.getElementById("divInfraAreaTelaE")!.getBoundingClientRect().right);
  // alavancas: o link "Menu" da barra (#lnkInfraMenuSistema) e o bloco do logo (#divInfraBarraSistemaE)
  const tentativas: string[] = [];
  await a.page.evaluate(() => {
    const w = window as unknown as { __h: string[] };
    w.__h = [];
    new MutationObserver(() => w.__h.push(`${document.documentElement.getAttribute("data-spro-menu")}@${Math.round(performance.now())}`)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-spro-menu"] });
  });
  for (const sel of ["#lnkInfraMenuSistema", "#divInfraBarraSistemaE"]) {
    if ((await a.page.evaluate(() => document.documentElement.getAttribute("data-spro-menu"))) === "aberto") break;
    const alvo = a.page.locator(sel).first();
    const caixa = await alvo.boundingBox().catch(() => null);
    const topo = caixa ? await a.page.evaluate(({ x, y }) => { const e = document.elementFromPoint(x, y); return `${e?.tagName}#${e?.id}.${e?.className}`; }, { x: caixa.x + caixa.width / 2, y: caixa.y + caixa.height / 2 }) : "sem caixa";
    await alvo.click({ timeout: 5000 }).catch((e) => tentativas.push(`${sel}: ${String(e).slice(0, 80)}`));
    if ((await a.page.evaluate(() => document.documentElement.getAttribute("data-spro-menu"))) !== "aberto") { await a.page.evaluate((q) => (document.querySelector(q) as HTMLElement).click(), sel); await espera(600); tentativas.push(`${sel}: reclique por evaluate`); }
    await espera(1000);
    tentativas.push(`${sel} (elemento no ponto: ${topo}) -> ${await a.page.evaluate(() => document.documentElement.getAttribute("data-spro-menu"))}`);
  }
  const estado = { menu: await a.page.evaluate(() => document.documentElement.getAttribute("data-spro-menu")), historico: await a.page.evaluate(() => (window as unknown as { __h: string[] }).__h), tentativas };
  expect(estado.menu, `estado apos clicar na barra: ${JSON.stringify(estado)}`).toBe("aberto");
  await espera(600);
  const caixaAberto = await a.page.evaluate(() => document.getElementById("divInfraAreaTelaE")!.getBoundingClientRect().right);
  expect(caixaAberto, "menu entra na tela ao abrir").toBeGreaterThan(caixaFechado);
  // Esc pelo DOM: no headless deste ambiente o keyboard.press nao chega a janela do SEI 3 (sonda: nenhum keydown no window)
  await a.page.evaluate(() => (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true })));
  await a.page.waitForFunction(() => document.documentElement.getAttribute("data-spro-menu") === "fechado", null, { timeout: 10_000 });
  // desligar ao vivo: some a marca sem recarregar
  await opcoes(a.sw, { menususpenso: false });
  await a.page.waitForFunction(() => !document.documentElement.hasAttribute("data-spro-menu-suspenso"), null, { timeout: 10_000 });
});

test("Ordenar itens do menu: arrastar um item muda a ordem e ela vale depois de recarregar", async () => {
  await opcoes(a.sw, { ordenarmenu: true });
  await irParaControle(a.page);
  await a.page.reload();
  await espera(2500);
  const ler = () => a.page.evaluate(() => Array.from(document.querySelectorAll("#main-menu > li")).map((l) => (l.querySelector("a")?.textContent ?? "").trim()));
  const antes = await ler();
  expect(antes.length, "itens do menu").toBeGreaterThan(4);
  // arrastar e soltar HTML5 sintetico (dragstart no item 1, dragover na metade de baixo do item 4, drop): o Playwright nao
  // consegue iniciar o DnD nativo de um <li draggable> do SmartMenus de forma estavel no headless
  await a.page.evaluate(() => {
    const lis = Array.from(document.querySelectorAll("#main-menu > li"));
    const dt = new DataTransfer();
    const alvo = lis[4]!;
    const c = alvo.getBoundingClientRect();
    const ev = (t: string, el: Element, y = 0) => el.dispatchEvent(new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: dt, clientX: c.left + 10, clientY: y }));
    ev("dragstart", lis[1]!.querySelector("a")!);
    ev("dragover", alvo.querySelector("a")!, c.top + 5);
    ev("dragover", alvo.querySelector("a")!, c.top + 6);
    ev("drop", alvo.querySelector("a")!, c.top + 6);
    ev("dragend", lis[1]!);
  });
  await espera(1000);
  const depois = await ler();
  expect(depois, "ordem apos arrastar").not.toEqual(antes);
  await a.page.reload();
  await espera(2500);
  expect(await ler(), "ordem persistida apos recarregar").toEqual(depois);
});

test("Caixas de selecao inteligentes: select vira caixa pesquisavel (combo do SEI Pro, antes Chosen) e a unidade continua trocavel", async () => {
  await opcoes(a.sw, { substituiselecao: true, trocaunidade: true });
  await irParaControle(a.page);
  await a.page.reload();
  await espera(3500);
  const info = await a.page.evaluate(() => ({
    chosen: document.querySelectorAll("select[data-spro-caixa]").length,
    selects: Array.from(document.querySelectorAll("select")).map((s) => `${s.id}:${s.options.length}`),
  }));
  console.log("selects do Controle:", JSON.stringify(info));
  // So vira caixa o select com 2 opcoes ou mais (telas-sei/src/pagina/caixas.ts). No Controle o da unidade pode ter uma so;
  // a tela de Pesquisa sempre tem varios (orgao, tipo de processo, serie...).
  const { linkDoMenu } = await import("./apoio");
  await a.page.goto(await linkDoMenu(a.page, "Pesquisa"));
  await espera(3000);
  const naPesquisa = await a.page.evaluate(() => ({
    caixas: document.querySelectorAll("select[data-spro-caixa]").length,
    elegiveis: Array.from(document.querySelectorAll("select")).filter((s) => s.options.length >= 2).length,
  }));
  expect(naPesquisa.elegiveis, "a Pesquisa tem select com 2+ opcoes").toBeGreaterThan(0);
  expect(info.chosen + naPesquisa.caixas, `caixas com busca (Controle ${info.chosen}, Pesquisa ${naPesquisa.caixas} de ${naPesquisa.elegiveis} elegiveis)`).toBeGreaterThan(0);
  // troca rapida de unidade: o select da unidade segue funcionando (mesma unidade, sem derrubar a sessao)
  await irParaControle(a.page);
  const unidade = a.page.locator("#selInfraUnidades");
  if (await unidade.count()) {
    const valor = await unidade.inputValue();
    await unidade.selectOption(valor).catch(() => {});
    await espera(3000);
    await a.page.waitForLoadState("load");
  }
  expect(a.page.url()).toMatch(/controlador\.php/);
});

test("Titulo da aba traz especificacao e numero do processo", async () => {
  await opcoes(a.sw, {});
  await irParaControle(a.page);
  const p = await novoProcesso(a.page, "e2e sei3 titulo da aba");
  await a.page.waitForFunction(() => /^e2e sei3 titulo da aba \| SEI - Processo /.test(document.title), null, { timeout: 15_000 }).catch(() => {});
  expect(await a.page.title()).toBe(`e2e sei3 titulo da aba | SEI - Processo ${p}`);
});

test("Enderecos amigaveis: a barra de enderecos mostra o processo e o documento (so replaceState, sem recarregar)", async () => {
  await opcoes(a.sw, { urlamigavel: true });
  await irParaControle(a.page);
  const p = await novoProcesso(a.page, "e2e sei3 url amigavel");
  const { criarDocumento } = await import("./apoio");
  await a.page.evaluate(() => { (window as unknown as { __marca: number }).__marca = 42; });
  const doc = await criarDocumento(a.page);
  const sei = /(\d{7})\)?$/.exec(doc)?.[1];
  await a.page.waitForFunction((p) => location.hash.includes(p), p, { timeout: 15_000 }).catch(() => {});
  const url = a.page.url();
  expect(url.split("#")[1] ?? "", `url ${url}`).toContain(p);
  expect(await a.page.evaluate(() => (window as unknown as { __marca?: number }).__marca), "a pagina nao foi recarregada").toBe(42);
  // documento: hash ganha @numero SEI quando se clica nele na arvore
  const arv = quadro(a.page, "ifrArvore")!;
  await arv.evaluate(() => (document.querySelector("#divArvore a[id^=anchor]:not([id^=anchorImg]):not(:first-of-type)") as HTMLElement)?.click());
  await a.page.waitForFunction((s) => location.hash.includes(`@${s}`), sei, { timeout: 15_000 }).catch(() => {});
  expect(a.page.url().split("#")[1] ?? "", `url ${a.page.url()}`).toContain(`${p}@${sei}`);
});

test("Autopreencher senha ligado nao quebra o login do SIP 2.1", async () => {
  // a pagina diz SEI 4 e 5: no SEI 3 so se confere que o login continua entrando (sessao nova, com a opcao ligada)
  await opcoes(a.sw, { autopreenchersenha: true });
  await a.ctx.clearCookies();
  await entrar(a.page);
  expect(a.page.url()).toMatch(/acao=procedimento_controlar/);
  expect(await a.page.locator("#divInfraAreaTelaE").count()).toBe(1);
});

test("Proteger a sessao: aba aberta antes do ultimo login recebe o aviso e fica bloqueada", async () => {
  await opcoes(a.sw, { protegersessao: true });
  await a.page.goto("http://localhost:8310/sei/");
  await irParaControle(a.page);
  await a.page.reload();
  await espera(2000);
  expect(await a.page.locator("#seiproAvisoSessao").count(), "sem login novo, nenhum aviso").toBe(0);
  // outra aba "faz login" (o modulo grava o horario do login em localStorage.seipro_sessaoInicio; as abas ouvem o evento storage)
  const b = await a.ctx.newPage();
  await b.goto("http://localhost:8310/sei/");
  await b.evaluate(() => localStorage.setItem("seipro_sessaoInicio", String(Date.now() + 1000)));
  await a.page.waitForSelector("#seiproAvisoSessao", { timeout: 15_000 });
  const texto = (await a.page.locator("#seiproAvisoSessao").textContent()) ?? "";
  expect(texto).toMatch(/Abrir SEI atualizado/);
  await b.close();
});

test("sem erros de pagina do SEI Pro", async () => {
  expect(a.erros.filter((e) => /^pageerror/.test(e))).toEqual([]);
});
