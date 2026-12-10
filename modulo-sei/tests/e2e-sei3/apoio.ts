// Apoio da suite do SEI 3 local (sei3-local: http://localhost:8310/sei, teste/teste, SEI 3.1.7 com base 3.1.0).
//
// A EXTENSAO roda sozinha: o sei3-local monta o pacote do modulo SEI Pro e, com ele na pagina, a extensao cede. A rota
// do contexto tira do HTML o que o injetor do modulo poe (meta, config, shim, scripts, folhas e o registro de
// carregados), sem mexer no container. Assim a extensao age como na casa de quem usa o SEI 3 sem o modulo.
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { type BrowserContext, chromium, type Frame, type Page, type Worker } from "@playwright/test";
import { DIST, semInjecao } from "../e2e/helpers";

export const RAIZ_SEI3 = "http://localhost:8310/sei/";
/** Processos de teste do sei3-local (publicos, unidade TESTE). */
export const PROCESSO_BASE = "26.0.000000002-6";

/** O que sobrou do modulo no HTML depois da rota (deve ficar vazio). */
export const restosDoModulo: string[] = [];

export const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Tira do HTML tudo o que o injetor do modulo insere, inclusive o registro de carregados (`SEIPRO_MODULO.carregados`). */
/**
 * Pagina que chegou por redirecionamento (POST -> 302, como o Salvar do Iniciar Processo): o Playwright nao intercepta
 * a requisicao redirecionada, entao ela vem COM o modulo SEI Pro do sei3-local, e a extensao cede a ele. Recarrega por
 * GET (que passa pelo filtro) quando a janela de topo tem o modulo.
 */
export async function recarregarSemModulo(page: Page): Promise<void> {
  await page.waitForLoadState("load").catch(() => {});
  if (!(await page.evaluate(() => "SEIPRO_MODULO" in window))) return;
  await page.goto(page.url().split("#")[0]);
}

export function semModulo(html: string): string {
  // Os blocos `if(window===window.top){...}` do injetor (registro de carregados e document.write das folhas/scripts
  // nos quadros) escapam o "<" como \\u003C: [^<]* nao passa do proprio </script>.
  return semInjecao(html).replace(/<script>if\(window===window\.top\)\{[^<]*?(?:SEIPRO_MODULO|modulos\/seipro)[^<]*<\/script>/g, "");
}

/**
 * Copia o dist (o da master, ou outro com SEIPRO_E2E_DIST, ex.: o de uma tag) e faz cada padrao *://*.br/<resto> de
 * matches/exclude_matches ganhar o equivalente *://localhost/<resto> (o mesmo casamento que o usuario tem no .br).
 */
export async function prepararExtensao(dist = process.env.SEIPRO_E2E_DIST || DIST): Promise<{ dir: string; versao: string; apagar: () => Promise<void> }> {
  const dir = await mkdtemp(join(tmpdir(), "seipro-e2e3-ext-"));
  await cp(resolve(dist), dir, { recursive: true, filter: (o) => !o.endsWith(".map") });
  const caminho = join(dir, "manifest.json");
  const m = JSON.parse(await readFile(caminho, "utf8"));
  const somar = (lista: string[]) => [...lista, ...lista.filter((p) => p.startsWith("*://*.br/")).map((p) => `*://localhost/${p.slice(9)}`)];
  for (const b of m.content_scripts) {
    b.matches = somar(b.matches);
    if (b.exclude_matches) b.exclude_matches = somar(b.exclude_matches);
  }
  for (const w of m.web_accessible_resources ?? []) if (Array.isArray(w.matches)) w.matches.push("*://localhost/*");
  await writeFile(caminho, JSON.stringify(m));
  return { dir, versao: m.version, apagar: () => rm(dir, { recursive: true, force: true }) };
}

export interface Ambiente {
  ctx: BrowserContext;
  sw: Worker;
  page: Page;
  versao: string;
  /** Erros de pagina (pageerror) e console.error que nao sao 404 de recurso, por pagina/quadro. */
  erros: string[];
  fechar: () => Promise<void>;
}

/** Erros conhecidos do proprio SEI 3 (nao do SEI Pro). */
const ERROS_DO_SEI = [/Failed to load resource/, /favicon/];

export async function abrirAmbiente(o: { largura?: number; altura?: number } = {}): Promise<Ambiente> {
  const ext = await prepararExtensao();
  const perfil = await mkdtemp(join(tmpdir(), "seipro-e2e3-perfil-"));
  const ctx = await chromium.launchPersistentContext(perfil, {
    headless: process.env.SEIPRO_E2E_VISIVEL ? false : true,
    channel: "chromium",
    viewport: { width: o.largura ?? 1920, height: o.altura ?? 1000 },
    acceptDownloads: true,
    args: [`--disable-extensions-except=${ext.dir}`, `--load-extension=${ext.dir}`],
  });
  ctx.setDefaultTimeout(30_000);
  await ctx.route(/localhost:8310\/sei\/.*\.php/, async (route) => {
    if (!["document", "iframe"].includes(route.request().resourceType()) && route.request().frame()?.parentFrame() === null && route.request().resourceType() !== "document") return route.continue();
    if (route.request().resourceType() !== "document") return route.continue();
    // Sem seguir redirecionamento: o POST do login (e outros) responde 302, e o navegador precisa ver a troca de URL.
    const r = await route.fetch({ maxRedirects: 0 }).catch(() => null);
    if (!r) return route.abort().catch(() => {});
    if (!/html/.test(r.headers()["content-type"] ?? "")) return route.fulfill({ response: r });
    // navegacao interrompida (outra ja comecou): a resposta foi descartada e ninguem espera por ela
    const bruto = await r.body().catch(() => null);
    if (!bruto) return route.abort().catch(() => {});
    const corpo = semModulo(bruto.toString("latin1"));
    if (/modulos\/seipro/.test(corpo)) restosDoModulo.push(`${route.request().url().replace(/.*acao=([a-z_]+).*/, "$1")}: ${corpo.match(/.{0,80}modulos\/seipro.{0,80}/)?.[0]}`);
    return route.fulfill({ response: r, body: Buffer.from(corpo, "latin1") });
  });
  const sw = ctx.serviceWorkers()[0] ?? (await ctx.waitForEvent("serviceworker"));
  const erros: string[] = [];
  const ouvidas = new WeakSet<Page>();
  const ouvir = (p: Page) => {
    if (ouvidas.has(p)) return;
    ouvidas.add(p);
    const doSei = () => /localhost:8310|^chrome-extension:/.test(p.url());
    p.on("pageerror", (e) => doSei() && erros.push(`pageerror ${p.url().replace(/.*acao=([a-z_]+).*/, "$1")}: ${String(e.message).slice(0, 300)}`));
    p.on("console", (m) => {
      if (m.type() !== "error" || !doSei()) return;
      const t = m.text();
      if (ERROS_DO_SEI.some((r) => r.test(t))) return;
      erros.push(`console ${p.url().replace(/.*acao=([a-z_]+).*/, "$1")}: ${t.slice(0, 300)}`);
    });
    p.on("dialog", (d) => { if (process.env.SEIPRO_E2E_LOG) console.log("[dialog]", d.type(), d.message().slice(0, 120)); void d.accept().catch((e) => console.log("[dialog-erro]", String(e).slice(0, 120))); });
  };
  ctx.on("page", ouvir);
  const page = ctx.pages()[0] ?? (await ctx.newPage());
  ouvir(page);
  return {
    ctx,
    sw,
    page,
    versao: ext.versao,
    erros,
    fechar: async () => {
      await ctx.close();
      await ext.apagar();
      await rm(perfil, { recursive: true, force: true });
    },
  };
}

/** Login no SIP 2.1 do sei3-local. */
export async function entrar(page: Page): Promise<void> {
  await page.goto(RAIZ_SEI3);
  await page.waitForSelector("#txtUsuario");
  await page.waitForLoadState("load");
  await espera(800);
  await page.waitForSelector("#txtUsuario");
  await page.fill("#txtUsuario", "teste");
  await page.evaluate(() => {
    for (const i of Array.from(document.querySelectorAll<HTMLInputElement>('input[type="password"]'))) i.value = "teste";
  });
  // clique pelo DOM: depois que um teste abre e fecha a janela do editor, os eventos de entrada do Playwright deixam
  // de chegar a esta aba (sem requisicao, sem console, sem dialogo); o login em si funciona
  await Promise.all([
    page.waitForURL(/acao=procedimento_controlar/, { timeout: 30_000 }).catch((e) => {
      throw new Error(`login nao chegou ao Controle; parou em ${page.url()}: ${String(e).slice(0, 80)}`);
    }),
    page.evaluate(() => setTimeout(() => (document.querySelector("#sbmLogin") as HTMLElement).click(), 0)),
  ]);
}

/** Grava as opcoes do painel (configGeral) como a pagina de opcoes faria. */
export async function opcoes(sw: Worker, geral: Record<string, unknown>, extra: Record<string, unknown> = {}): Promise<void> {
  await sw.evaluate(
    async ({ geral, extra }) => {
      const configGeral = Object.entries(geral).map(([name, value]) => ({ name, value }));
      await chrome.storage.sync.set({ dataValues: JSON.stringify([{ configGeral }]), ...extra });
    },
    { geral, extra },
  );
}

/** Pesquisa rapida pelo processo; devolve quando a tela do processo carrega. */
export async function irParaProcesso(page: Page, numero = PROCESSO_BASE): Promise<void> {
  await page.fill("#txtPesquisaRapida", numero);
  await Promise.all([page.waitForURL(/acao=procedimento_trabalhar/, { timeout: 30_000 }), page.press("#txtPesquisaRapida", "Enter")]);
}

/** Quadro pelo nome (ifrArvore, ifrVisualizacao, ifrConteudoVisualizacao...). */
export function quadro(page: Page, nome: string): Frame | null {
  // fora do iframe oculto do legado (#frmCheckerProcessoPro repete a tela do processo, quando existe)
  const fora = (f: Frame): boolean => {
    for (let p: Frame | null = f; p; p = p.parentFrame()) if (p.name() === "frmCheckerProcessoPro") return false;
    return true;
  };
  return page.frames().find((f) => f.name() === nome && fora(f)) ?? null;
}

export async function esperarQuadro(page: Page, nome: string, url: RegExp, ms = 20_000): Promise<Frame> {
  const fim = Date.now() + ms;
  for (;;) {
    const f = quadro(page, nome);
    if (f && url.test(f.url())) {
      await f.waitForLoadState("load").catch(() => {});
      return f;
    }
    if (Date.now() > fim) throw new Error(`quadro ${nome} (${url}) nao carregou; tem: ${page.frames().map((x) => `${x.name()}=${x.url().slice(-60)}`).join(" | ")}`);
    await espera(250);
  }
}

/**
 * No Chromium headless, o window.confirm() de um content script (mundo isolado) e suprimido ("another browser modal
 * dialog was already showing") e volta false. O teste troca confirm/alert no MUNDO ISOLADO da extensao (contextos que o
 * CDP lista como isolated), em todos os quadros da pagina, pela resposta pedida. Vale ate a proxima carga do quadro.
 */
export async function responderDialogos(page: Page, resposta = true): Promise<number> {
  const cdp = await page.context().newCDPSession(page);
  const ctxs: { id: number; name: string; auxData?: { type?: string } }[] = [];
  cdp.on("Runtime.executionContextCreated", (e: { context: (typeof ctxs)[number] }) => ctxs.push(e.context));
  await cdp.send("Runtime.enable");
  await espera(300);
  let n = 0;
  for (const c of ctxs) {
    if (c.auxData?.type !== "isolated") continue;
    await cdp
      .send("Runtime.evaluate", { contextId: c.id, expression: `window.confirm = () => ${resposta}; window.alert = () => {}; 1` })
      .then(() => n++)
      .catch(() => {});
  }
  await cdp.send("Runtime.disable").catch(() => {});
  await cdp.detach().catch(() => {});
  return n;
}

/** Link assinado de um item do menu lateral do SEI (pelo texto). */
export async function linkDoMenu(page: Page, texto: string | RegExp): Promise<string> {
  const href = await page.evaluate(
    ({ fonte, flags }) => {
      const re = new RegExp(fonte, flags);
      const a = Array.from(document.querySelectorAll<HTMLAnchorElement>("#infraMenu a[href], #main-menu a[href], a[href*='controlador.php']")).find((x) =>
        re.test((x.textContent ?? "").trim()),
      );
      return a?.href ?? null;
    },
    typeof texto === "string" ? { fonte: `^${texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, flags: "i" } : { fonte: texto.source, flags: texto.flags },
  );
  if (!href) throw new Error(`item de menu "${texto}" nao encontrado`);
  return href;
}

/**
 * Inicia um processo publico (Iniciar Processo > tipo > Salvar) e devolve o protocolo. A tela de tipos do SEI 3 traz
 * o tipo como link GET (procedimento_gerar&id_tipo_procedimento=).
 */
export async function criarProcesso(page: Page, especificacao: string, tipo = /^Acesso a Sistemas$/): Promise<string> {
  await page.goto(await linkDoMenu(page, "Iniciar Processo"));
  const acharLink = () =>
    page.evaluate(
      ({ fonte, flags }) => {
        const re = new RegExp(fonte, flags);
        return Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='procedimento_gerar']")).find((a) => re.test((a.textContent ?? "").trim()))?.href ?? null;
      },
      { fonte: tipo.source, flags: tipo.flags },
    );
  let link = await acharLink();
  if (!link && (await page.locator("#imgExibirTiposProcedimento").count())) {
    // a tela abre so com os mais usados: "Exibir todos os tipos" reenvia o formulario
    await Promise.all([page.waitForLoadState("load"), page.click("#imgExibirTiposProcedimento")]);
    link = await acharLink();
  }
  if (!link) throw new Error(`tipo de processo ${tipo} nao encontrado`);
  await page.goto(link);
  await page.fill("#txtDescricao", especificacao.slice(0, 100));
  // sem page.check(): com "Valores padronizados" ligada o SEI Pro marca Publico sozinho, e o check() do Playwright, que corre
  // com essa marcacao, falha com "did not change its state"
  await page.evaluate(() => { const r = document.querySelector<HTMLInputElement>("#optPublico")!; if (!r.checked) r.click(); });
  // clique pelo DOM: o do Playwright as vezes nao chega a aba do SEI e a navegacao nunca vem
  await Promise.all([
    page.waitForURL(/acao=procedimento_trabalhar/, { timeout: 30_000 }),
    page.evaluate(() => setTimeout(() => document.querySelector<HTMLElement>("#btnSalvar")?.click(), 0)),
  ]);
  await recarregarSemModulo(page);
  const arvore = await esperarQuadro(page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  const protocolo = await arvore.evaluate(() => {
    const m = /\d{2}\.\d\.\d{9}-\d|\d{5}\.\d{6}\/\d{4}-\d{2}/.exec(document.body.innerText);
    return m?.[0] ?? "";
  });
  if (!protocolo) throw new Error("protocolo do processo novo nao encontrado na arvore");
  return protocolo;
}

/** Volta ao Controle de Processos pelo menu. */
export async function irParaControle(page: Page): Promise<void> {
  await page.goto(await linkDoMenu(page, "Controle de Processos"));
  await page.waitForURL(/acao=procedimento_controlar/);
}

/**
 * A visualizacao com a barra do PROCESSO (onde fica "Incluir Documento"). Depois de criar um documento o SEI 3 deixa
 * a visualizacao no documento novo: abre a raiz da arvore.
 */
export async function visualizacaoDoProcesso(page: Page): Promise<Frame> {
  const vis = await esperarQuadro(page, "ifrVisualizacao", /acao=/);
  if (await vis.locator("a[href*='documento_escolher_tipo']").count()) return vis;
  const arvore = await esperarQuadro(page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  // No SEI 3 a barra da visualizacao vem do no SELECIONADO na arvore: e preciso clicar a raiz (navegar nao basta).
  const clicou = await arvore.evaluate(() => {
    const a = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[id^='anchor']:not([id^='anchorImg'])[href*='acao=arvore_visualizar']")).find((x) => !/id_documento=\d/.test(x.href));
    if (!a) return false;
    setTimeout(() => a.click(), 0);
    return true;
  });
  if (!clicou) return vis;
  await espera(500);
  const nova = await esperarQuadro(page, "ifrVisualizacao", /acao=/);
  await nova.waitForSelector("a[href*='documento_escolher_tipo']", { timeout: 20_000 }).catch(() => {});
  return await esperarQuadro(page, "ifrVisualizacao", /acao=/);
}

/**
 * Cria um documento interno no processo aberto (ifrVisualizacao > Incluir Documento > tipo > Salvar), como publico,
 * fecha o editor que o SEI abre em janela popup e devolve o texto do item novo na arvore. `tipo`: texto do link do tipo
 * (ex.: /^Despacho$/); precisa haver o processo aberto na tela (criarProcesso ou irParaProcesso).
 */
export async function criarDocumento(page: Page, tipo: RegExp | string = /^Despacho$/): Promise<string> {
  const re = typeof tipo === "string" ? new RegExp(`^${tipo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`) : tipo;
  const vis = await visualizacaoDoProcesso(page);
  await vis.evaluate(() => {
    const a = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='documento_escolher_tipo']"))[0];
    if (!a) throw new Error(`link Incluir Documento nao encontrado em ${location.href.replace(/infra_hash=\w+/, "")} (${document.querySelectorAll("a").length} links; ${Array.from(document.querySelectorAll("img[title]")).map((i) => i.getAttribute("title")).slice(0, 8).join("|")})`);
    location.href = a.href;
  });
  const tipos = await esperarQuadro(page, "ifrVisualizacao", /acao=documento_escolher_tipo/);
  const link = async () =>
    tipos.evaluate(
      ({ fonte, flags }) => {
        const r = new RegExp(fonte, flags);
        return Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='documento_gerar']")).find((x) => r.test((x.textContent ?? "").trim()))?.href ?? null;
      },
      { fonte: re.source, flags: re.flags },
    );
  let href = await link();
  if (!href && (await tipos.locator("#imgExibirSeries").count())) {
    await Promise.all([tipos.waitForLoadState("load"), tipos.click("#imgExibirSeries")]);
    href = await (await esperarQuadro(page, "ifrVisualizacao", /acao=documento_escolher_tipo/)).evaluate(
      ({ fonte, flags }) => {
        const r = new RegExp(fonte, flags);
        return Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='documento_gerar']")).find((x) => r.test((x.textContent ?? "").trim()))?.href ?? null;
      },
      { fonte: re.source, flags: re.flags },
    );
  }
  if (!href) throw new Error(`tipo de documento ${tipo} nao encontrado`);
  await tipos.evaluate((h) => { location.href = h; }, href);
  const form = await esperarQuadro(page, "ifrVisualizacao", /acao=documento_gerar/);
  await form.waitForSelector("#frmDocumentoCadastro");
  await form.evaluate(() => {
    (document.querySelector("#optPublico") as HTMLInputElement | null)?.click();
  });
  const popup = page.context().waitForEvent("page", { timeout: 30_000 }).catch(() => null);
  await form.evaluate(() => setTimeout(() => (document.querySelector("#btnSalvar") as HTMLElement).click(), 0));
  const ed = await popup;
  if (ed) {
    await ed.waitForLoadState("domcontentloaded").catch(() => {});
    await espera(1500);
    await ed.close({ runBeforeUnload: false }).catch(() => {});
  }
  await esperarQuadro(page, "ifrVisualizacao", /acao=(?:arvore|documento)_visualizar|acao=procedimento_visualizar/);
  await espera(1500);
  const arvore = await esperarQuadro(page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  const item = await arvore.evaluate(() => {
    const spans = Array.from(document.querySelectorAll("#divArvore a span")).map((s) => (s.textContent ?? "").trim()).filter((t) => /\d{7}\)?$/.test(t));
    return spans[spans.length - 1] ?? "";
  });
  if (!item) throw new Error("documento novo nao apareceu na arvore");
  return item;
}

/**
 * Cria um documento interno publico no processo aberto e devolve a JANELA do editor (popup `editor_montar`) ja aberta,
 * sem fecha-la (ao contrario de criarDocumento). `tipo`: texto do link do tipo (ex.: /^Despacho$/).
 */
export async function abrirEditorNovoDocumento(page: Page, tipo: RegExp | string = /^Despacho$/): Promise<Page> {
  const re = typeof tipo === "string" ? new RegExp(`^${tipo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`) : tipo;
  const vis = await visualizacaoDoProcesso(page);
  await vis.evaluate(() => {
    const a = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='documento_escolher_tipo']"))[0];
    if (!a) throw new Error(`link Incluir Documento nao encontrado em ${location.href.replace(/infra_hash=\w+/, "")} (${document.querySelectorAll("a").length} links; ${Array.from(document.querySelectorAll("img[title]")).map((i) => i.getAttribute("title")).slice(0, 8).join("|")})`);
    location.href = a.href;
  });
  const tipos = await esperarQuadro(page, "ifrVisualizacao", /acao=documento_escolher_tipo/);
  const achar = (f: Frame) =>
    f.evaluate(
      ({ fonte, flags }) => {
        const r = new RegExp(fonte, flags);
        return Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='documento_gerar']")).find((x) => r.test((x.textContent ?? "").trim()))?.href ?? null;
      },
      { fonte: re.source, flags: re.flags },
    );
  let href = await achar(tipos);
  if (!href && (await tipos.locator("#imgExibirSeries").count())) {
    await Promise.all([tipos.waitForLoadState("load"), tipos.click("#imgExibirSeries")]);
    href = await achar(await esperarQuadro(page, "ifrVisualizacao", /acao=documento_escolher_tipo/));
  }
  if (!href) throw new Error(`tipo de documento ${tipo} nao encontrado`);
  await tipos.evaluate((h) => { location.href = h; }, href);
  const form = await esperarQuadro(page, "ifrVisualizacao", /acao=documento_gerar/);
  await form.waitForSelector("#frmDocumentoCadastro");
  await form.evaluate(() => (document.querySelector("#optPublico") as HTMLInputElement | null)?.click());
  const popup = page.context().waitForEvent("page", { timeout: 30_000 });
  await form.evaluate(() => setTimeout(() => (document.querySelector("#btnSalvar") as HTMLElement).click(), 0));
  const ed = await popup;
  await aguardarEditor(ed);
  return ed;
}

/** Espera o editor do SEI 3 (CKEditor 4) da janela: ha instancia gravavel e a barra do SEI Pro montada. */
export async function aguardarEditor(ed: Page, ms = 40_000): Promise<void> {
  await ed.waitForLoadState("domcontentloaded").catch(() => {});
  await ed.waitForFunction(
    () => {
      const C = (window as unknown as { CKEDITOR?: { instances: Record<string, { readOnly: boolean; status: string }> } }).CKEDITOR;
      return !!C && Object.values(C.instances).some((i) => !i.readOnly && i.status === "ready") && document.querySelector("[class*='Buttom'][class*='cke_button']");
    },
    undefined,
    { timeout: ms },
  );
  await espera(1500);
}

/** Abre o editor de um documento ja existente: com a visualizacao do documento aberta, clica "Editar Conteudo" (popup). */
export async function reabrirEditor(page: Page): Promise<Page> {
  const conteudo = await esperarQuadro(page, "ifrVisualizacao", /acao=/);
  const href = await conteudo.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='editor_montar']"))[0]?.href ?? "");
  if (!href) throw new Error("link Editar Conteudo (editor_montar) nao encontrado na barra do documento");
  const popup = page.context().waitForEvent("page", { timeout: 30_000 });
  await conteudo.evaluate((h) => setTimeout(() => window.open(h, "_blank"), 0), href);
  const ed = await popup;
  await aguardarEditor(ed);
  return ed;
}
