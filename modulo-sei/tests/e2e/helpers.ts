// Ajudantes dos testes ponta a ponta no SEI 5 local (sei5-local, http://localhost:8800/sei, teste/teste).
// Navegacao so de leitura: nada e criado nem salvo no SEI.
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { BrowserContext, ConsoleMessage, Frame, Page, Request } from "@playwright/test";

const AQUI = dirname(fileURLToPath(import.meta.url));
export const DIST = resolve(AQUI, "..", "..", "..", "dist");
export const RAIZ_SEI = "http://localhost:8800/sei/";
export const PROCESSO = "26.0.000000001-8";
/** Espera por tela: os scripts do SEI Pro montam a barra com setTimeout de ate alguns segundos. */
export const ESPERA_TELA = 8000;

export const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Login: a pagina tem dois #pwdSenha (um oculto); preenche os dois. */
export async function entrar(page: Page): Promise<void> {
  await page.goto(RAIZ_SEI);
  await page.waitForSelector("#txtUsuario");
  await page.fill("#txtUsuario", "teste");
  await page.evaluate(() => {
    for (const i of Array.from(document.querySelectorAll<HTMLInputElement>('#pwdSenha, input[type="password"]'))) i.value = "teste";
  });
  await Promise.all([page.waitForURL(/acao=procedimento_controlar/, { timeout: 30_000 }), page.click("#sbmAcessar")]);
}

/** Pesquisa rapida pelo processo (o de teste, por padrao); devolve quando a tela do processo carrega. */
export async function irParaProcesso(page: Page, numero = PROCESSO): Promise<void> {
  await page.fill("#txtPesquisaRapida", numero);
  await Promise.all([page.waitForURL(/acao=procedimento_trabalhar/, { timeout: 30_000 }), page.press("#txtPesquisaRapida", "Enter")]);
}

/** Quadro pelo nome, fora do iframe oculto do SEI Pro (#frmCheckerProcessoPro repete a tela do processo). */
export function quadro(page: Page, nome: string): Frame | null {
  const fora = (f: Frame): boolean => {
    for (let p: Frame | null = f; p; p = p.parentFrame()) if (p.name() === "frmCheckerProcessoPro") return false;
    return true;
  };
  return page.frames().find((f) => f.name() === nome && fora(f)) ?? null;
}

/** Clica no 1o documento interno da arvore (o Oficio 0000015, se existir). */
export async function abrirDocumento(page: Page): Promise<string | null> {
  const arvore = quadro(page, "ifrArvore");
  if (!arvore) return null;
  const ancoras = await arvore.evaluate(() =>
    Array.from(document.querySelectorAll("a[id^='anchor']"))
      .filter((a) => /^anchor\d+$/.test(a.id) && a.id !== "anchor1")
      .map((a) => ({ id: a.id, texto: (a.textContent ?? "").trim() })),
  );
  const alvo = ancoras.find((a) => /0000015/.test(a.texto)) ?? ancoras[0];
  if (!alvo) return null;
  await arvore.click(`#${alvo.id}`);
  return alvo.texto;
}

const SELETOR_EDITAR = 'a:has(img[title*="Editar Conte"]), a:has(img[alt*="Editar Conte"])';

/**
 * Abre o editor do documento ja visualizado (botao "Editar Conteudo"), sem salvar.
 * Devolve a janela do editor ou null se o botao nao existir (documento assinado, por exemplo).
 */
export async function abrirEditor(ctx: BrowserContext, page: Page): Promise<Page | null> {
  const barra = quadro(page, "ifrConteudoVisualizacao");
  if (!barra || (await barra.locator(SELETOR_EDITAR).count()) === 0) return null;
  const [janela] = await Promise.all([
    ctx.waitForEvent("page", { timeout: 20_000 }),
    barra.evaluate((sel) => (document.querySelector(sel) as HTMLElement).click(), SELETOR_EDITAR),
  ]);
  await janela.waitForLoadState("load");
  return janela;
}

export interface Marca {
  url: string;
  meta: boolean;
  /** A regra da extensao para ceder: a marca e a 1a <meta> filha de <head>. */
  metaPrimeira: boolean;
  modulo: { versao: string; base: string; carregados: string[] } | null;
}

export async function marca(frame: Frame): Promise<Marca> {
  return frame.evaluate(() => {
    const w = window as unknown as { SEIPRO_MODULO?: { versao: string; base: string; carregados: string[] } };
    const m = w.SEIPRO_MODULO;
    const primeira = document.head?.querySelector(":scope > meta");
    return {
      url: location.pathname + location.search.replace(/infra_hash=[0-9a-f]+/, "infra_hash=H"),
      meta: !!document.querySelector('meta[name="seipro-modulo"]'),
      metaPrimeira: !!primeira && primeira.getAttribute("name") === "seipro-modulo",
      modulo: m ? { versao: m.versao, base: m.base, carregados: [...m.carregados] } : null,
    };
  });
}

/** ids e classes com Pro/spro/seipro no documento do quadro, com a contagem de cada um ("#id", ".classe"). */
export async function elementosPro(frame: Frame): Promise<Record<string, number>> {
  return frame.evaluate(() => {
    const re = /Pro|spro|seipro/;
    const r: Record<string, number> = {};
    for (const el of Array.from(document.querySelectorAll("*"))) {
      if (el.id && re.test(el.id)) r[`#${el.id}`] = (r[`#${el.id}`] ?? 0) + 1;
      for (const c of Array.from(el.classList)) if (re.test(c)) r[`.${c}`] = (r[`.${c}`] ?? 0) + 1;
    }
    return r;
  });
}

/** Recursos pedidos pelo documento do quadro (Resource Timing), sem query string. */
export async function recursos(frame: Frame): Promise<string[]> {
  return frame.evaluate(() => performance.getEntriesByType("resource").map((e) => e.name.replace(/[?#].*$/, "")));
}

export interface Evento {
  tela: string;
  tipo: string;
  texto: string;
  url: string;
}

/** Pedido a um .php do SEI/SIP (o que a pagina, os apps ou o background pediram ao servidor). */
export interface PedidoSei {
  /** O passo do roteiro (Coletor.tela) em que o pedido saiu. */
  passo: string;
  metodo: string;
  /** Parametro acao da URL; sem ele, o caminho (ex.: /sei/controlador_ajax.php). */
  acao: string;
  /** resourceType do Playwright: document, xhr, fetch, script... */
  tipo: string;
  /** Quadro que pediu (pathname + acao), "sw" para o service worker da extensao. */
  quadro: string;
}

/** acao de uma URL do SEI (ou o caminho, se nao houver). */
export function acaoDe(url: string): string {
  try {
    const u = new URL(url);
    return u.searchParams.get("acao") ?? u.pathname;
  } catch {
    return url;
  }
}

export type ContagemPorPasso = Record<string, Record<string, number>>;

/** Pedidos por passo: "METODO acao" -> quantidade (sem o tipo de recurso, que muda com a montagem). */
export function contarPorPasso(pedidos: PedidoSei[]): ContagemPorPasso {
  const r: ContagemPorPasso = {};
  for (const p of pedidos) {
    const k = `${p.metodo} ${p.acao}`;
    r[p.passo] ??= {};
    r[p.passo][k] = (r[p.passo][k] ?? 0) + 1;
  }
  return r;
}

export interface Cabeca {
  url: string;
  /** Bytes antes de </head> na resposta recebida. */
  ate: number;
  /** O mesmo, sem o que o modulo inseriu: o tamanho que o injetor reteve (limite de 64 KB). */
  original: number;
  marca: boolean;
}

/** Tira da resposta o que o injetor do modulo inseriu (meta, config, shim, link e script de modulos/seipro). */
export function semInjecao(html: string): string {
  return html
    .replace(/<meta name="seipro-modulo"[^>]*>/g, "")
    .replace(/<script>window\.SEIPRO_MODULO=.*?<\/script>/g, "")
    .replace(/<script(?: defer)? src="[^"]*\/modulos\/seipro\/[^"]*"><\/script>/g, "")
    .replace(/<link rel="stylesheet" href="[^"]*\/modulos\/seipro\/[^"]*">/g, "");
}

/**
 * Ouve console (error/warning), erros de pagina, pedidos com falha/4xx, pedidos chrome-extension://, respostas de
 * controlador_ajax.php e o tamanho do <head> de cada documento HTML do SEI.
 */
export class Coletor {
  tela = "inicio";
  eventos: Evento[] = [];
  pedidosExtensao: { tela: string; url: string; quadro: string; urlQuadro: string }[] = [];
  pedidosSei: PedidoSei[] = [];
  ajax: { url: string; status: number; marca: boolean }[] = [];
  cabecas: Cabeca[] = [];
  private pendentes: Promise<unknown>[] = [];

  ligar(ctx: BrowserContext): void {
    for (const p of ctx.pages()) this.ligarPagina(p);
    ctx.on("page", (p) => this.ligarPagina(p));
    ctx.on("request", (r: Request) => {
      if (/^https?:\/\/[^/]+\/(sei|sip)\/[^?#]*\.php/.test(r.url())) {
        let quadro = "sw";
        try {
          const u = new URL(r.frame().url());
          quadro = `${u.pathname}${u.searchParams.get("acao") ? `?acao=${u.searchParams.get("acao")}` : ""}`;
        } catch {
          // service worker / sem quadro
        }
        this.pedidosSei.push({ passo: this.tela, metodo: r.method(), acao: acaoDe(r.url()), tipo: r.resourceType(), quadro });
        return;
      }
      if (!r.url().startsWith("chrome-extension://")) return;
      let quadro = "?";
      let urlQuadro = "";
      try {
        quadro = r.frame().name() || "topo";
        urlQuadro = r.frame().url();
      } catch {
        // service worker / sem quadro
      }
      this.pedidosExtensao.push({ tela: this.tela, url: r.url(), quadro, urlQuadro });
    });
  }

  /** Espera as leituras de corpo em andamento. */
  async concluir(): Promise<void> {
    await Promise.allSettled(this.pendentes);
  }

  private ligarPagina(page: Page): void {
    page.on("console", (m: ConsoleMessage) => {
      if (m.type() !== "error" && m.type() !== "warning") return;
      this.eventos.push({ tela: this.tela, tipo: `console.${m.type()}`, texto: m.text(), url: m.location()?.url ?? "" });
    });
    page.on("pageerror", (e) =>
      this.eventos.push({ tela: this.tela, tipo: "pageerror", texto: e.message, url: (e.stack ?? "").split("\n").slice(1, 3).join(" ") }),
    );
    page.on("requestfailed", (r) =>
      this.eventos.push({ tela: this.tela, tipo: "requestfailed", texto: r.failure()?.errorText ?? "", url: r.url() }),
    );
    page.on("response", (r) => {
      if (r.status() >= 400) this.eventos.push({ tela: this.tela, tipo: `http.${r.status()}`, texto: "", url: r.url() });
      const url = r.url();
      if (/\/controlador_ajax\.php/.test(url)) {
        this.pendentes.push(
          r.body().then(
            (b) => this.ajax.push({ url, status: r.status(), marca: b.toString("latin1").includes("seipro-modulo") }),
            () => undefined,
          ),
        );
      } else if (r.request().resourceType() === "document" && /\/(sei|sip)\//.test(url)) {
        this.pendentes.push(
          r.body().then(
            (b) => {
              const html = b.toString("latin1");
              const ate = html.search(/<\/head>/i);
              if (ate < 0) return;
              const original = semInjecao(html).search(/<\/head>/i);
              this.cabecas.push({ url, ate, original, marca: html.includes('name="seipro-modulo"') });
            },
            () => undefined,
          ),
        );
      }
    });
  }

  da(tela: string): Evento[] {
    return this.eventos.filter((e) => e.tela === tela);
  }
}

/** Erro que pesa contra o modulo: vindo do shim ou de identificador declarado duas vezes. */
export function erroDoModulo(e: Evento): boolean {
  if (e.tipo === "console.warning") return false; // avisos do shim ("sem efeito", "sem receptor") sao esperados
  return /compat\/chrome-shim\.js/.test(`${e.url} ${e.texto}`) || /Identifier '.*' has already been declared/.test(e.texto);
}

/**
 * Avisos do shim: mensagens sem destino (sendMessage por tipo, connect por nome, postMessage por op). Sem a ponte:
 * "sem efeito/destino (sem extensao)"; com a ponte: "sem receptor".
 */
export function mensagensSemDestino(eventos: Evento[]): string[] {
  const r = new Set<string>();
  for (const e of eventos) {
    const m = /^seipro-modulo: (.*) sem (?:efeito|destino|receptor)/.exec(e.texto);
    if (m) r.add(m[1]);
  }
  return [...r].sort();
}

/**
 * Copia dist/ para uma pasta temporaria e faz a extensao casar com localhost (ela so casa com *.br etc.).
 * Mesma receita da Task 6: localhost nos matches de todo bloco com *.br, login.php nos excludes de login
 * e localhost em web_accessible_resources.
 */
export async function prepararExtensaoLocal(): Promise<{ dir: string; apagar: () => Promise<void> }> {
  const dir = await mkdtemp(join(tmpdir(), "seipro-e2e-ext-"));
  await cp(DIST, dir, { recursive: true, filter: (o) => !o.endsWith(".map") });
  const caminho = join(dir, "manifest.json");
  const m = JSON.parse(await readFile(caminho, "utf8"));
  for (const b of m.content_scripts) {
    if (b.matches.some((x: string) => x.startsWith("*://*.br/"))) {
      b.matches.push("*://localhost/sei/*", "*://localhost/sip/*", "*://localhost/*controlador*.php?acao=*");
    }
    if ((b.exclude_matches ?? []).some((x: string) => x.includes("login.php"))) b.exclude_matches.push("*://localhost/*login.php*");
  }
  for (const w of m.web_accessible_resources ?? []) if (Array.isArray(w.matches)) w.matches.push("*://localhost/*");
  await writeFile(caminho, JSON.stringify(m));
  return { dir, apagar: () => rm(dir, { recursive: true, force: true }) };
}

/**
 * Como prepararExtensaoLocal, mas fiel ao manifesto: cada padrao *://*.br/<resto> de matches E exclude_matches ganha o
 * equivalente exato *://localhost/<resto>, sem padroes largos. Serve quando o teste depende de QUAL content script casa
 * cada tela (ex.: o login do usuario externo e do init_estilo_login.js e fica fora do init_estilo.js).
 */
export async function prepararExtensaoLocalFiel(): Promise<{ dir: string; apagar: () => Promise<void> }> {
  const dir = await mkdtemp(join(tmpdir(), "seipro-e2e-ext-"));
  await cp(DIST, dir, { recursive: true, filter: (o) => !o.endsWith(".map") });
  const caminho = join(dir, "manifest.json");
  const m = JSON.parse(await readFile(caminho, "utf8"));
  const somar = (lista: string[]) => [
    ...lista,
    ...lista.filter((p) => p.startsWith("*://*.br/")).map((p) => `*://localhost/${p.slice(9)}`),
  ];
  for (const b of m.content_scripts) {
    b.matches = somar(b.matches);
    if (b.exclude_matches) b.exclude_matches = somar(b.exclude_matches);
  }
  for (const w of m.web_accessible_resources ?? []) if (Array.isArray(w.matches)) w.matches.push("*://localhost/*");
  await writeFile(caminho, JSON.stringify(m));
  return { dir, apagar: () => rm(dir, { recursive: true, force: true }) };
}

export type Tela = "controle" | "processo" | "documento" | "editor";
export const TELAS: Tela[] = ["controle", "processo", "documento", "editor"];

/**
 * Percorre as quatro telas (login -> Controle de Processos -> processo -> documento -> editor) e chama
 * `aoChegar` em cada uma, depois da espera, com os quadros que interessam. O editor e fechado sem salvar.
 * Devolve as telas que nao foi possivel alcancar (com o motivo).
 */
export async function percorrerTelas(
  ctx: BrowserContext,
  page: Page,
  coletor: Coletor,
  aoChegar: (tela: Tela, quadros: Record<string, Frame>) => Promise<void>,
): Promise<Record<string, string>> {
  const faltou: Record<string, string> = {};
  coletor.tela = "login";
  await entrar(page);

  coletor.tela = "controle";
  await espera(ESPERA_TELA);
  await aoChegar("controle", { topo: page.mainFrame() });

  coletor.tela = "processo";
  await irParaProcesso(page);
  await espera(ESPERA_TELA);
  const arvore = quadro(page, "ifrArvore");
  await aoChegar("processo", arvore ? { topo: page.mainFrame(), ifrArvore: arvore } : { topo: page.mainFrame() });

  coletor.tela = "documento";
  const doc = await abrirDocumento(page);
  if (!doc) {
    faltou.documento = "nenhum documento na arvore";
    faltou.editor = "sem documento";
    return faltou;
  }
  await espera(ESPERA_TELA);
  const quadros: Record<string, Frame> = {};
  for (const nome of ["ifrConteudoVisualizacao", "ifrVisualizacao"]) {
    const f = quadro(page, nome);
    if (f) quadros[nome] = f;
  }
  await aoChegar("documento", quadros);

  coletor.tela = "editor";
  const janela = await abrirEditor(ctx, page);
  if (!janela) {
    faltou.editor = `botao "Editar Conteudo" ausente em ${doc}`;
    return faltou;
  }
  await espera(ESPERA_TELA + 2000);
  await aoChegar("editor", { topo: janela.mainFrame() });
  await janela.close();
  return faltou;
}

/** Perfil novo e descartavel para launchPersistentContext. */
export async function perfilTemporario(): Promise<{ dir: string; apagar: () => Promise<void> }> {
  const dir = await mkdtemp(join(tmpdir(), "seipro-e2e-perfil-"));
  return { dir, apagar: () => rm(dir, { recursive: true, force: true }) };
}
