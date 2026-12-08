// Ponta a ponta da fase 3 no SEI 5 local (spec 2026-12-02-modulo-sei-fase3, Objetivos item 8): o Agente de IA pelo
// servidor do orgao, Chrome SEM a extensao, modulo ligado, IA apontando para o provedor falso (provedor-falso.ts).
//
//   cd modulo-sei && npm run build
//   SEIPRO_E2E_CONFIG_SEI=<sei5-local>/config/ConfiguracaoSEI.php npx playwright test -c tests/e2e fase3
//
// O teste liga a IA no ConfiguracaoSEI.php do sei5-local so durante a rodada e o devolve byte a byte no fim
// (config-sei.ts). Sem SEIPRO_E2E_CONFIG_SEI, pula. Com SEIPRO_E2E_IA=1 (fases 1 e 2 rodadas com IA), tambem pula:
// la quem mexe no arquivo e o globalSetup.
//
// O bloqueador de pop-ups do Chromium fica LIGADO (o Playwright o desliga por padrao): a janela do Agente so abre se o
// clique do usuario ainda valer depois do salto por postMessage ate a central do topo.
//
// So leitura no SEI: a unica ferramenta que o provedor falso pede e contexto_tela (le a tela, sem pedido ao SEI); o
// editor de um documento e aberto (botao do Agente nele) e fechado sem salvar.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { type BrowserContext, chromium, expect, type Frame, type Page, test } from "@playwright/test";
import { CONFIG_SEI, ConfiguracaoProvisoria, MODELOS, type VarianteIA } from "./config-sei";
import {
  abrirDocumento,
  abrirEditor,
  ESPERA_TELA,
  entrar,
  espera,
  irParaProcesso,
  PROCESSO,
  perfilTemporario,
  quadro,
  RAIZ_SEI,
} from "./helpers";
import { iniciarProvedorFalso, type ProvedorFalso } from "./provedor-falso";

const AQUI = dirname(fileURLToPath(import.meta.url));
const SAIDA = join(AQUI, "..", "..", "saida", "e2e-resultados");
const OUTRO = "26.0.000000003-4";
const IA_PHP = "/sei/modulos/seipro/ia.php";
const CHAVE = `sk-falsa-e2e-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
/** Pedaco do meio da chave: pega vazamento parcial (redacao malfeita). */
const PEDACO_CHAVE = CHAVE.slice(8, 24);
const LOG_USO = "/tmp/seipro-e2e-uso.tsv";
const MSG_SESSAO = "Sua sessão do SEI expirou; recarregue a página.";
const POPUP_BLOQUEADO = "Permita janelas pop-up do SEI para abrir o Agente de IA.";

let prov: ProvedorFalso;
let cfg: ConfiguracaoProvisoria;
let variante: VarianteIA;

test.beforeAll(async () => {
  test.skip(!CONFIG_SEI, "SEIPRO_E2E_CONFIG_SEI nao definido (caminho do ConfiguracaoSEI.php do sei5-local)");
  test.skip(process.env.SEIPRO_E2E_IA === "1", "rodada das fases 1 e 2 com IA: a configuracao e do globalSetup");
  prov = await iniciarProvedorFalso({ atraso: 250 });
  variante = { url: prov.urlContainer, chave: CHAVE, logUso: LOG_USO };
  cfg = new ConfiguracaoProvisoria();
  await cfg.preparar();
});

test.afterAll(async () => {
  try {
    await cfg?.restaurar();
  } finally {
    await prov?.fechar();
  }
});

/** Observacoes do teste: anotacao no relatorio e saida/e2e-resultados/medidas-fase3-<nome>.json. */
function gravar(nome: string, obs: unknown): void {
  test.info().annotations.push({ type: "obs", description: JSON.stringify(obs) });
  mkdirSync(SAIDA, { recursive: true });
  writeFileSync(join(SAIDA, `medidas-fase3-${nome}.json`), `${JSON.stringify(obs, null, 1)}\n`);
}

/** Chromium sem a extensao, headless novo, bloqueador de pop-ups ligado. */
async function abrirNavegador(): Promise<{ ctx: BrowserContext; page: Page; fechar: () => Promise<void> }> {
  const perfil = await perfilTemporario();
  const ctx = await chromium.launchPersistentContext(perfil.dir, {
    headless: true,
    channel: "chromium",
    viewport: { width: 1400, height: 900 },
    ignoreDefaultArgs: ["--disable-popup-blocking"],
  });
  ctx.setDefaultTimeout(30_000);
  const page = ctx.pages()[0] ?? (await ctx.newPage());
  return {
    ctx,
    page,
    fechar: async () => {
      await ctx.close();
      await perfil.apagar();
    },
  };
}

/**
 * Tudo o que o navegador mandou e recebeu (cabecalhos, corpos de pedido, corpos de resposta de texto), para varrer a
 * chave. Tambem guarda as respostas do ia.php (status, tipo, corpo).
 */
class Varredura {
  textos: { onde: string; texto: string }[] = [];
  ia: { url: string; metodo: string; status: number; tipo: string; corpo: string; lido: boolean }[] = [];
  /** Corpos de texto que o Playwright nao conseguiu ler (nao podem passar em branco pela varredura). */
  falhasCorpo: { url: string; erro: string }[] = [];
  corposLidos = 0;
  private pendentes: Promise<unknown>[] = [];

  ligar(ctx: BrowserContext): void {
    ctx.on("request", (r) => {
      this.pendentes.push(
        r.allHeaders().then(
          (h) =>
            this.textos.push({ onde: `pedido ${r.method()} ${r.url()}`, texto: `${r.url()}\n${JSON.stringify(h)}\n${r.postData() ?? ""}` }),
          () => undefined,
        ),
      );
    });
    ctx.on("response", (r) => {
      this.pendentes.push(
        (async () => {
          const h = await r.allHeaders().catch(() => ({}) as Record<string, string>);
          this.textos.push({ onde: `cabecalhos ${r.url()}`, texto: JSON.stringify(h) });
          const tipo = h["content-type"] ?? "";
          if (!/text|json|javascript|event-stream|xml/i.test(tipo)) return;
          let corpo = "";
          let lido = false;
          try {
            corpo = (await r.body()).toString("latin1");
            lido = true;
            this.corposLidos++;
          } catch (e) {
            this.falhasCorpo.push({ url: r.url(), erro: String((e as Error).message ?? e).slice(0, 200) });
          }
          this.textos.push({ onde: `resposta ${r.url()}`, texto: corpo });
          if (r.url().includes(IA_PHP)) this.ia.push({ url: r.url(), metodo: r.request().method(), status: r.status(), tipo, corpo, lido });
        })(),
      );
    });
  }

  async concluir(): Promise<void> {
    await Promise.allSettled(this.pendentes);
  }

  /** Onde a chave (ou um pedaco dela) apareceu. */
  achados(): string[] {
    return this.textos.filter((t) => t.texto.includes(CHAVE) || t.texto.includes(PEDACO_CHAVE)).map((t) => t.onde);
  }

  /** Respostas do ia.php cujo corpo nao foi lido. */
  iaSemCorpo(): string[] {
    return this.ia.filter((r) => !r.lido).map((r) => `${r.metodo} ${r.url} ${r.status}`);
  }

  /** Corpos SSE de chat/completions efetivamente lidos e varridos (nao vazios, com "data:" e "[DONE]"). */
  fluxosVarridos(): string[] {
    const varridos = new Set(this.textos.filter((t) => t.onde.startsWith("resposta ")).map((t) => t.texto));
    return this.ia
      .filter((r) => r.lido && /event-stream/.test(r.tipo) && /\/chat\/completions|[?&]op=chat\b/.test(r.url))
      .map((r) => r.corpo)
      .filter((c) => c.length > 0 && /^data: /m.test(c) && c.includes("data: [DONE]") && varridos.has(c));
  }
}

/** O que o Agente e as paginas guardam no navegador (localStorage/sessionStorage) e o DOM: a chave nao pode estar la. */
async function retratoDoNavegador(paginas: Page[]): Promise<string> {
  const partes: string[] = [];
  for (const p of paginas) {
    if (p.isClosed()) continue;
    for (const f of p.frames()) {
      partes.push(
        await f
          .evaluate(() => {
            const dump = (s: Storage) => {
              const r: Record<string, string | null> = {};
              for (let i = 0; i < s.length; i++) r[s.key(i) ?? ""] = s.getItem(s.key(i) ?? "");
              return JSON.stringify(r);
            };
            let ss = "";
            let ls = "";
            try {
              ls = dump(localStorage);
              ss = dump(sessionStorage);
            } catch {
              // sem acesso (about:blank)
            }
            return `${document.documentElement?.outerHTML ?? ""}\n${ls}\n${ss}`;
          })
          .catch(() => ""),
      );
    }
  }
  return partes.join("\n");
}

async function chamarIA(page: Page, caminho: string, init: { metodo?: string; corpo?: unknown; cabecalho?: boolean } = {}) {
  return page.evaluate(
    async ({ url, metodo, corpo, cabecalho }) => {
      const r = await fetch(url, {
        method: metodo,
        credentials: "same-origin",
        headers: { ...(cabecalho ? { "X-SEIPro-Agente": "1" } : {}), ...(corpo ? { "Content-Type": "application/json" } : {}) },
        body: corpo ? JSON.stringify(corpo) : undefined,
      });
      return { status: r.status, tipo: r.headers.get("content-type") ?? "", corpo: await r.text() };
    },
    { url: `${IA_PHP}${caminho}`, metodo: init.metodo ?? "GET", corpo: init.corpo ?? null, cabecalho: init.cabecalho !== false },
  );
}

const codigoDe = (corpo: string): string | null => {
  try {
    return (JSON.parse(corpo) as { error?: { codigo?: string } }).error?.codigo ?? null;
  } catch {
    return null;
  }
};

/** Entradas do Agente no quadro: quantas existem e quantas estao visiveis; e se ha o estilo que as esconde. */
async function entradasDoAgente(f: Frame | null) {
  if (!f) return null;
  return f.evaluate(() => {
    const todas = [...document.querySelectorAll<HTMLElement>(".iconPro_agenteia, #iconAIActions, .getPlataformAIButtom")];
    return {
      presentes: todas.length,
      visiveis: todas.filter((e) => getComputedStyle(e).display !== "none" && e.getClientRects().length > 0).length,
      estilo: !!document.getElementById("seipro-modulo-sem-agente"),
    };
  });
}

const modulo = (p: Page) =>
  p.evaluate(() => {
    const m = (window as unknown as { SEIPRO_MODULO?: { ia?: boolean; carregados?: string[] } }).SEIPRO_MODULO;
    return m ? { ia: m.ia ?? null, agente: (m.carregados ?? []).includes("js/init_agente.js") } : null;
  });

const manifestoTemAgente = (p: Page) =>
  p.evaluate(() => {
    const c = (window as unknown as { chrome?: { runtime?: { getManifest?: () => { content_scripts?: { js?: string[] }[] } } } }).chrome;
    const m = c?.runtime?.getManifest?.();
    return m ? (m.content_scripts ?? []).some((b) => (b.js ?? []).includes("js/init_agente.js")) : null;
  });

/** Clica no icone do Agente na barra do processo (#iconAIActions, em ifrConteudoVisualizacao). */
async function clicarIconeDoAgente(page: Page): Promise<void> {
  const f = quadro(page, "ifrConteudoVisualizacao");
  if (!f) throw new Error("sem ifrConteudoVisualizacao");
  await f.locator("#iconAIActions").waitFor({ state: "visible", timeout: 20_000 });
  await f.locator("#iconAIActions").click();
}

/** Abre o Agente pelo icone e devolve a janela (pop-up). */
async function abrirAgente(ctx: BrowserContext, page: Page): Promise<Page> {
  const [jan] = await Promise.all([ctx.waitForEvent("page", { timeout: 15_000 }), clicarIconeDoAgente(page)]);
  await jan.waitForURL(/\/ext\/html\/agente\.html/, { timeout: 15_000 });
  await jan.waitForSelector("textarea[aria-label=Mensagem]");
  return jan;
}

/** Registra no proprio documento do Agente cada mudanca de texto (com a hora), para ver a resposta chegando aos poucos. */
async function gravarMudancas(jan: Page): Promise<void> {
  await jan.evaluate(() => {
    const w = window as unknown as { __e2eMudancas?: { t: number; texto: string }[] };
    if (w.__e2eMudancas) return;
    const lista: { t: number; texto: string }[] = [];
    w.__e2eMudancas = lista;
    // innerText (e nao textContent): o texto como o usuario o ve, sem o que esta escondido.
    // biome-ignore lint/performance/useDomNodeTextContent: texto visivel
    new MutationObserver(() => lista.push({ t: Date.now(), texto: document.body.innerText })).observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
    });
  });
}

const mudancas = (jan: Page) =>
  jan.evaluate(() => (window as unknown as { __e2eMudancas?: { t: number; texto: string }[] }).__e2eMudancas ?? []);

async function perguntar(jan: Page, texto: string): Promise<void> {
  await jan.fill("textarea[aria-label=Mensagem]", texto);
  await jan.press("textarea[aria-label=Mensagem]", "Enter");
}

/** O texto como o usuario o ve (innerText, e nao textContent: sem o que esta escondido). */
// biome-ignore lint/performance/useDomNodeTextContent: texto visivel
const textoNaTela = (p: Page): Promise<string> => p.evaluate(() => document.body.innerText);

async function esperarNoAgente(jan: Page, re: RegExp, prazo = 30_000): Promise<string> {
  const ate = Date.now() + prazo;
  let txt = "";
  while (Date.now() < ate) {
    txt = await textoNaTela(jan);
    if (re.test(txt)) return txt;
    await espera(150);
  }
  throw new Error(`o Agente nao mostrou ${re} em ${prazo} ms; texto: ${txt.slice(-600)}`);
}

const ocorrencias = (txt: string, s: string) => txt.split(s).length - 1;

interface Mensagem {
  role?: string;
  content?: unknown;
}

/** Conteudo das mensagens de um papel ("tool" = resultados de ferramenta, "user" = perguntas) de um pedido. */
const mensagensDe = (json: unknown, papel: string): string[] =>
  ((json as { messages?: Mensagem[] } | null)?.messages ?? [])
    .filter((m) => m.role === papel)
    .map((m) => (typeof m.content === "string" ? m.content : JSON.stringify(m.content)));

const resultadoDeFerramenta = (json: unknown): string => mensagensDe(json, "tool").join("\n");
const perguntasDoUsuario = (json: unknown): string[] => mensagensDe(json, "user");

/**
 * Abre o 1o documento e o editor do SEI a partir da aba `sei`, clica no botao do Agente do editor e conta paginas
 * novas e navegacoes da janela do Agente. Fecha o editor e o que mais tiver aberto.
 */
async function agenteDoEditor(ctx: BrowserContext, sei: Page, jan: Page, navegacoes: () => number, conversa: string) {
  const documento = await abrirDocumento(sei);
  await espera(ESPERA_TELA);
  const editor = documento ? await abrirEditor(ctx, sei) : null;
  if (!editor) return { botao: false, documento };
  await espera(ESPERA_TELA + 2000);
  const antes = new Set(ctx.pages());
  const navAntes = navegacoes();
  await editor.locator(".getPlataformAIButtom").first().click();
  await espera(3000);
  const novas = ctx.pages().filter((p) => !antes.has(p));
  const r = {
    botao: true,
    paginasNovas: novas.length,
    navegacoes: navegacoes() - navAntes,
    conversa: (await textoNaTela(jan)).includes(conversa),
    aviso: await editor.evaluate(() => document.getElementById("seipro-modulo-aviso")?.textContent ?? null),
    novas: novas.map((p) => ({ url: p.url().replace(/^https?:\/\/[^/]+/, ""), nome: "" })),
  };
  for (const [i, p] of novas.entries()) {
    r.novas[i].nome = await p.evaluate(() => window.name).catch(() => "");
    await p.close();
  }
  await editor.close();
  return r;
}

test("sem IA: nenhuma entrada do Agente; ia.php 401 sem login e 404 com login", async () => {
  test.setTimeout(180_000);
  await cfg.aplicar(null);
  const { page, fechar } = await abrirNavegador();
  const obs: Record<string, unknown> = {};
  try {
    // Pagina de login (mesma origem, sem sessao): o ia.php recusa antes de tudo.
    await page.goto(RAIZ_SEI);
    obs.semLogin = await chamarIA(page, "/models");
    await entrar(page);
    await espera(ESPERA_TELA);
    obs.modulo = await modulo(page);
    obs.manifestoTemAgente = await manifestoTemAgente(page);
    obs.models = await chamarIA(page, "/models");
    obs.chat = await chamarIA(page, "/chat/completions", {
      metodo: "POST",
      corpo: { model: MODELOS.padrao.id, messages: [{ role: "user", content: "oi" }], stream: true },
    });
    await irParaProcesso(page);
    await espera(ESPERA_TELA);
    obs.visualizacao = await entradasDoAgente(quadro(page, "ifrConteudoVisualizacao"));
    obs.arvore = await entradasDoAgente(quadro(page, "ifrArvore"));
  } finally {
    gravar("semIA", obs);
    await fechar();
  }
  const semLogin = obs.semLogin as { status: number; corpo: string };
  expect.soft(semLogin.status, "sem login: 401").toBe(401);
  expect.soft(codigoDe(semLogin.corpo)).toBe("sessao");
  expect.soft(obs.modulo, "modulo ligado, sem IA, sem init_agente").toEqual({ ia: false, agente: false });
  expect.soft(obs.manifestoTemAgente, "manifesto do shim sem init_agente").toBe(false);
  const models = obs.models as { status: number; corpo: string };
  expect.soft(models.status, "ia.php/models sem IA: 404").toBe(404);
  expect.soft(codigoDe(models.corpo)).toBe("config");
  expect.soft((obs.chat as { status: number }).status, "chat sem IA: 404").toBe(404);
  for (const k of ["visualizacao", "arvore"]) {
    const a = obs[k] as { visiveis: number; estilo: boolean } | null;
    expect.soft(a?.estilo, `${k}: estilo que esconde o Agente`).toBe(true);
    expect.soft(a?.visiveis, `${k}: nenhuma entrada do Agente visivel`).toBe(0);
  }
  expect.soft(prov.chats().length, "o provedor nao recebeu nada").toBe(0);
});

test("MdSeiPro/Ativo false com IA configurada: nada do modulo nem do Agente; ia.php recusa", async () => {
  test.setTimeout(180_000);
  await cfg.aplicar(variante, { ativo: false });
  const { page, fechar } = await abrirNavegador();
  const obs: Record<string, unknown> = {};
  try {
    await entrar(page);
    await espera(ESPERA_TELA);
    obs.modulo = await modulo(page);
    obs.meta = await page.evaluate(() => !!document.querySelector('meta[name="seipro-modulo"]'));
    obs.models = await chamarIA(page, "/models");
    obs.chat = await chamarIA(page, "/chat/completions", {
      metodo: "POST",
      corpo: { model: MODELOS.padrao.id, messages: [{ role: "user", content: "oi" }], stream: true },
    });
    await irParaProcesso(page);
    await espera(ESPERA_TELA);
    obs.visualizacao = await entradasDoAgente(quadro(page, "ifrConteudoVisualizacao"));
  } finally {
    gravar("inativo", obs);
    await fechar();
  }
  expect.soft(obs.modulo, "sem SEIPRO_MODULO").toBeNull();
  expect.soft(obs.meta, "sem a marca do modulo").toBe(false);
  expect.soft((obs.models as { status: number }).status, "models com o modulo inativo: 404").toBe(404);
  expect.soft(codigoDe((obs.models as { corpo: string }).corpo)).toBe("config");
  expect.soft((obs.chat as { status: number }).status, "chat com o modulo inativo: 404").toBe(404);
  expect.soft((obs.visualizacao as { presentes: number } | null)?.presentes ?? 0, "nenhuma entrada do Agente").toBe(0);
  expect.soft(prov.chats().length, "o provedor nao recebeu nada").toBe(0);
});

test("com IA: janela propria, resposta aos poucos, ferramenta na aba do SEI, conversa segue em outro processo e na aba com foco; chave fora do navegador", async () => {
  test.setTimeout(420_000);
  await cfg.aplicar(variante);
  const { ctx, page, fechar } = await abrirNavegador();
  const varredura = new Varredura();
  varredura.ligar(ctx);
  const obs: Record<string, unknown> = {};
  const inicioPedidos = prov.pedidos.length;
  try {
    await entrar(page);
    await espera(ESPERA_TELA);
    obs.modulo = await modulo(page);
    obs.manifestoTemAgente = await manifestoTemAgente(page);

    // A gaveta nao tem a aba "Agente" (no modo modulo o Agente e janela propria).
    await page.evaluate(() =>
      (window as unknown as { chrome: { runtime: { sendMessage(m: unknown): Promise<unknown> } } }).chrome.runtime.sendMessage({
        tipo: "abrirPainel",
        aba: "favoritos",
      }),
    );
    await page.waitForSelector("#seipro-gaveta iframe");
    const gaveta = page.frameLocator("#seipro-gaveta iframe");
    await gaveta.locator("[role=tab]").first().waitFor({ timeout: 20_000 });
    obs.abasDaGaveta = (await gaveta.locator("[role=tab]").allInnerTexts()).map((t) => t.trim());
    await page.keyboard.press("Escape");
    await page.evaluate(() => document.getElementById("seipro-gaveta")?.remove());

    // Controle negativo do bloqueador: sem gesto do usuario (6 s depois da ultima acao), window.open e recusado e o
    // pedido abrirAgente mostra o aviso na pagina.
    obs.bloqueador = await page.evaluate(
      () =>
        new Promise((ok) =>
          setTimeout(() => {
            const w = window.open("about:blank", "e2eControleBloqueio");
            const bloqueado = w === null;
            w?.close();
            (window as unknown as { chrome: { runtime: { sendMessage(m: unknown): Promise<unknown> } } }).chrome.runtime
              .sendMessage({ tipo: "abrirAgente" })
              .then(() =>
                setTimeout(() => ok({ bloqueado, aviso: document.getElementById("seipro-modulo-aviso")?.textContent ?? null }), 500),
              );
          }, 6000),
        ),
    );
    obs.paginasDepoisDoBloqueio = ctx.pages().length;

    // Processo aberto; o icone da barra abre a janela do Agente (gesto real: clique no quadro, salto ate o topo).
    await irParaProcesso(page);
    await espera(ESPERA_TELA);
    obs.visualizacao = await entradasDoAgente(quadro(page, "ifrConteudoVisualizacao"));
    const jan = await abrirAgente(ctx, page);
    obs.janela = {
      url: new URL(jan.url()).pathname,
      nome: await jan.evaluate(() => window.name),
      largura: await jan.evaluate(() => outerWidth),
    };
    let navegacoes = 0;
    jan.on("framenavigated", (f) => {
      if (f === jan.mainFrame()) navegacoes++;
    });
    await gravarMudancas(jan);

    // Configuracao no modo modulo: sem servico, endereco nem chave; modelos do orgao (padrao e auxiliar).
    await jan.click("button[aria-label='Configuração']");
    const dlg = jan.locator("dialog[open], .modal, [role=dialog]").last();
    await dlg.waitFor();
    await espera(1500);
    obs.configuracao = await jan.evaluate(() => {
      const d = [...document.querySelectorAll<HTMLElement>("dialog[open], .modal, [role=dialog]")].pop();
      const sel = (rotulo: string) => {
        const s = d?.querySelector<HTMLSelectElement>(`select[aria-label="${rotulo}"]`);
        return s ? { valor: s.value, opcoes: [...s.options].map((o) => o.value) } : null;
      };
      return {
        // biome-ignore lint/performance/useDomNodeTextContent: texto visivel
        texto: (d?.innerText ?? "").slice(0, 3000),
        // textContent: o grupo "Servico de IA" fica recolhido (innerText nao ve o que esta fechado)
        todoTexto: d?.textContent ?? "",
        chave: !!d?.querySelector('input[aria-label="Chave do serviço"], input[type=password]'),
        url: !!d?.querySelector('input[aria-label="Endereço do serviço"], select[aria-label="Atalho de endereço"]'),
        servico: [...(d?.querySelectorAll("select") ?? [])].some((s) => [...s.options].some((o) => /openrouter/i.test(o.value))),
        modelo: sel("Modelo"),
        auxiliar: sel("Modelo das tarefas auxiliares"),
      };
    });
    await jan.keyboard.press("Escape");
    await espera(500);

    // 1a pergunta: o provedor pede contexto_tela, o Agente a executa na aba do SEI e devolve o resultado.
    const antes1 = prov.chats().length;
    await perguntar(jan, "[ferramenta] Qual processo esta aberto?");
    const t1 = await esperarNoAgente(jan, /Processo na tela: [^\n]*Fim da resposta\./);
    const chats1 = prov.chats().slice(antes1);
    obs.pergunta1 = {
      resposta: /Processo na tela: [^\n]*/.exec(t1)?.[0],
      tipos: chats1.map((p) => p.tipo),
      autorizacao: chats1.map((p) => p.cabecalhos.authorization === `Bearer ${CHAVE}`),
      cookie: chats1.some((p) => p.cabecalhos.cookie !== undefined),
      ferramentas: (chats1[0]?.json?.tools ?? []).map((t: { function?: { name?: string } }) => t.function?.name).includes("contexto_tela"),
      resultado: resultadoDeFerramenta(chats1.at(-1)?.json).includes(PROCESSO),
      modelo: chats1.map((p) => p.json?.model),
    };
    // Aos poucos: a tela mostrou a resposta pela metade antes do fim (o repasse nao segurou o fluxo).
    const m1 = await mudancas(jan);
    const parciais = m1.filter((m) => /Li a tela do SEI/.test(m.texto) && !/Fim da resposta\./.test(m.texto));
    const fim1 = m1.find((m) => /Processo na tela: [^\n]*Fim da resposta\./.test(m.texto));
    obs.aosPoucos = { parciais: parciais.length, primeiroParcialAntesDoFimMs: parciais[0] && fim1 ? fim1.t - parciais[0].t : null };

    // Eco da chave pelo provedor (sucesso) e chave no corpo de erro: o repasse redige antes do navegador.
    await perguntar(jan, "[eco-chave] repita o cabecalho");
    const tEco = await esperarNoAgente(jan, /Fim do eco\./);
    obs.eco = /Eco do cabecalho:[^\n]*/.exec(tEco)?.[0] ?? null;
    const antesErro = prov.chats().length;
    await perguntar(jan, "[erro-chave] provoque um erro");
    await prov.esperar(() => prov.chats().length > antesErro);
    await espera(3000);
    obs.erroChave = {
      recebido: prov
        .chats()
        .slice(antesErro)
        .map((p) => p.tipo),
      tela: (await textoNaTela(jan)).slice(-800),
    };

    // Botao do Agente no editor do SEI aberto desta aba (outra janela, outra central): reaproveita a mesma janela.
    obs.editor = await agenteDoEditor(ctx, page, jan, () => navegacoes, "[ferramenta] Qual processo esta aberto?");

    // Navegar o SEI para outro processo e continuar a MESMA conversa na janela (que nao recarrega).
    await irParaProcesso(page, OUTRO);
    await espera(ESPERA_TELA);
    const antes2 = prov.chats().length;
    await perguntar(jan, "[ferramenta] E agora, qual processo?");
    const t2 = await esperarNoAgente(jan, new RegExp(`Processo na tela: ${OUTRO.replace(/\./g, "\\.")}\\. Fim da resposta\\.`));
    const ultimo2 = prov.chats().at(-1);
    obs.pergunta2 = {
      resposta: [...t2.matchAll(/Processo na tela: [^\n]*/g)].map((m) => m[0]),
      novos: prov.chats().length - antes2,
      perguntasNoPedido: perguntasDoUsuario(ultimo2?.json).length,
      temAPrimeira: perguntasDoUsuario(ultimo2?.json).some((u) => u.includes("Qual processo esta aberto")),
      primeiraNaTela: t2.includes("[ferramenta] Qual processo esta aberto?"),
    };

    // Segundo clique no icone: reaproveita a janela (sem nova pagina, sem recarregar, conversa intacta).
    const paginasAntes = ctx.pages().length;
    await clicarIconeDoAgente(page);
    await espera(3000);
    obs.reaproveitou = {
      paginas: ctx.pages().length - paginasAntes,
      navegacoes,
      conversa: (await textoNaTela(jan)).includes("[ferramenta] E agora, qual processo?"),
      aviso: await page.evaluate(() => document.getElementById("seipro-modulo-aviso")?.textContent ?? null),
    };

    // Duas abas do SEI: o Agente usa a que teve foco por ultimo.
    const page2 = await ctx.newPage();
    // Nova aba com a tela atual do SEI (como "abrir em nova aba"), depois o outro processo nela.
    await page2.goto(page.url());
    await page2.waitForSelector("#txtPesquisaRapida");
    await irParaProcesso(page2, PROCESSO);
    await espera(ESPERA_TELA);
    await page2.bringToFront();
    await page2.click("body", { position: { x: 5, y: 5 } }).catch(() => undefined);
    await espera(1500);
    await perguntar(jan, "[ferramenta] Qual a aba com foco?");
    const t3 = await esperarNoAgente(jan, /Qual a aba com foco\?[\s\S]*Processo na tela: [^\n]*Fim da resposta\./);
    const resp3 = [...t3.matchAll(/Processo na tela: (\d{2}\.\d\.\d{9}-\d)/g)].map((m) => m[1]).at(-1);
    await page.bringToFront();
    await page.click("body", { position: { x: 5, y: 5 } }).catch(() => undefined);
    await espera(1500);
    await perguntar(jan, "[ferramenta] E a outra aba?");
    const t4 = await esperarNoAgente(jan, /E a outra aba\?[\s\S]*Processo na tela: [^\n]*Fim da resposta\./);
    const resp4 = [...t4.matchAll(/Processo na tela: (\d{2}\.\d\.\d{9}-\d)/g)].map((m) => m[1]).at(-1);
    obs.duasAbas = { abaNova: resp3, abaOriginal: resp4 };

    // Aba aberta sem relacao com a que abriu o Agente (ctx.newPage, sem opener): o window.open por nome nao alcanca
    // a janela do Agente de outro grupo de janelas do navegador. So registro (ver o relatorio da fase 3).
    obs.editorOutraAba = await agenteDoEditor(ctx, page2, jan, () => navegacoes, "[ferramenta] E agora, qual processo?");
    await page2.close();

    // A chave: em nenhum pedido/resposta do navegador, nem no DOM/armazenamento das paginas.
    await varredura.concluir();
    const retrato = await retratoDoNavegador([page, jan]);
    obs.chave = {
      chegouAoProvedor: prov.pedidos.slice(inicioPedidos).filter((p) => p.cabecalhos.authorization === `Bearer ${CHAVE}`).length,
      noNavegador: varredura.achados(),
      noRetrato: retrato.includes(CHAVE) || retrato.includes(PEDACO_CHAVE),
      textosVarridos: varredura.textos.length,
      corposLidos: varredura.corposLidos,
      falhasCorpo: varredura.falhasCorpo,
      iaSemCorpo: varredura.iaSemCorpo(),
      // Redirecionamento (login do SEI/SIP) nao tem corpo; qualquer outra falha de leitura conta contra a varredura.
      // Resposta do proprio SEI descartada porque o quadro navegou antes da leitura (ex.: o AJAX de hipoteses legais da
      // arvore) tambem nao tem corpo; a chave nunca passa pelo SEI. Do modulo (ia.php e modulos/seipro) nada pode faltar.
      corposNaoLidos: varredura.falhasCorpo.filter(
        (f) =>
          !/unavailable for redirect responses/.test(f.erro) &&
          !(/navigated away from/.test(f.erro) && !f.url.includes(IA_PHP) && !f.url.includes("/modulos/seipro/")),
      ),
      redirecionamentosSemCorpo: varredura.falhasCorpo.length,
      // Os fluxos SSE do repasse (lidos e varridos): quantos, e se entre eles esta o eco (o provedor repetiu a chave
      // no fluxo de sucesso) com a chave trocada pela marca de redacao, e o erro 400 com a marca.
      fluxosVarridos: varredura.fluxosVarridos().length,
      ecoNoFluxoVarrido: varredura.fluxosVarridos().some((c) => c.includes("Eco do cabecalho") && c.includes("[chave do")),
      erroVarrido: varredura.ia.some((r) => r.lido && r.status === 400 && r.corpo.includes("[chave do")),
    };
    obs.respostasIA = varredura.ia.map((r) => ({
      metodo: r.metodo,
      caminho: new URL(r.url).pathname.replace(IA_PHP, "") + new URL(r.url).search,
      status: r.status,
      tipo: r.tipo,
      // Contrato SSE: toda linha nao vazia e "data:" ou comentario ":"; nada do PHP no meio do fluxo.
      lido: r.lido,
      bytes: r.corpo.length,
      sseLimpo: /event-stream/.test(r.tipo)
        ? r.lido && r.corpo.length > 0 && r.corpo.split("\n").every((l) => l === "" || l.startsWith("data:") || l.startsWith(":"))
        : null,
      lixoPhp: /<b>|Warning:|Notice:|Fatal error|Deprecated:|Stack trace|<html/i.test(r.corpo),
    }));
  } finally {
    gravar("comIA", obs);
    await fechar();
  }

  expect.soft(obs.modulo, "IA ligada: ia true e init_agente injetado").toEqual({ ia: true, agente: true });
  expect.soft(obs.manifestoTemAgente, "manifesto do shim continua sem init_agente (gaveta sem aba Agente)").toBe(false);
  expect.soft(obs.abasDaGaveta, "a gaveta tem abas").toContain("Monitorados");
  expect
    .soft(
      (obs.abasDaGaveta as string[]).some((a) => /agente/i.test(a)),
      "a gaveta nao tem a aba Agente",
    )
    .toBe(false);
  expect.soft(obs.bloqueador, "sem gesto: pop-up bloqueado e aviso na pagina").toEqual({ bloqueado: true, aviso: POPUP_BLOQUEADO });
  expect.soft((obs.visualizacao as { visiveis: number }).visiveis, "icone do Agente visivel na barra do processo").toBeGreaterThan(0);
  expect
    .soft(obs.janela, "janela propria seiProAgente com o agente.html")
    .toMatchObject({ url: "/sei/modulos/seipro/ext/html/agente.html", nome: "seiProAgente" });
  const c = obs.configuracao as {
    todoTexto: string;
    chave: boolean;
    url: boolean;
    servico: boolean;
    texto: string;
    modelo: { valor: string; opcoes: string[] } | null;
    auxiliar: { valor: string; opcoes: string[] } | null;
  };
  expect.soft(c.chave, "configuracao sem campo de chave").toBe(false);
  expect.soft(c.url, "configuracao sem endereco").toBe(false);
  expect.soft(c.servico, "configuracao sem escolha de servico").toBe(false);
  expect.soft(c.todoTexto, "linha do orgao").toContain("Serviço de IA fornecido pelo órgão");
  expect.soft(c.modelo?.opcoes, "modelos do orgao").toEqual(expect.arrayContaining([MODELOS.padrao.id, MODELOS.auxiliar.id]));
  expect.soft(c.modelo?.valor, "modelo padrao do orgao").toBe(MODELOS.padrao.id);
  expect.soft(c.auxiliar?.valor, "modelo auxiliar do orgao").toBe(MODELOS.auxiliar.id);
  const p1 = obs.pergunta1 as Record<string, unknown>;
  expect.soft(p1.resposta, "resposta com o processo lido na aba do SEI").toBe(`Processo na tela: ${PROCESSO}. Fim da resposta.`);
  expect.soft(p1.tipos, "rodada 1 pede a ferramenta, rodada 2 recebe o resultado").toEqual(["ferramenta", "pos-ferramenta"]);
  expect.soft(p1.autorizacao, "a chave chega ao provedor").toEqual([true, true]);
  expect.soft(p1.cookie, "o cookie do SEI nao vai ao provedor").toBe(false);
  expect.soft(p1.ferramentas, "contexto_tela entre as ferramentas").toBe(true);
  expect.soft(p1.resultado, "o resultado da ferramenta voltou ao provedor").toBe(true);
  expect.soft(p1.modelo, "modelo padrao do orgao").toEqual([MODELOS.padrao.id, MODELOS.padrao.id]);
  const ap = obs.aosPoucos as { parciais: number; primeiroParcialAntesDoFimMs: number | null };
  expect.soft(ap.parciais, "a resposta apareceu pela metade antes do fim").toBeGreaterThan(0);
  expect.soft(ap.primeiroParcialAntesDoFimMs ?? 0, "o 1o pedaco chegou bem antes do ultimo").toBeGreaterThan(400);
  expect.soft(obs.eco, "eco da chave redigido").not.toContain(PEDACO_CHAVE);
  expect.soft(obs.eco, "eco chegou").toMatch(/Eco do cabecalho:/);
  expect.soft((obs.erroChave as { recebido: string[] }).recebido[0], "o erro com a chave foi provocado").toBe("erro-chave");
  expect.soft((obs.erroChave as { tela: string }).tela, "erro sem a chave na tela").not.toContain(PEDACO_CHAVE);
  const p2 = obs.pergunta2 as Record<string, unknown>;
  expect
    .soft((p2.resposta as string[]).at(-1), "depois de navegar, a ferramenta le o outro processo")
    .toBe(`Processo na tela: ${OUTRO}. Fim da resposta.`);
  expect.soft(p2.temAPrimeira, "a mesma conversa (a 1a pergunta vai no pedido)").toBe(true);
  expect.soft(p2.primeiraNaTela, "a conversa continua na tela").toBe(true);
  expect
    .soft(obs.reaproveitou, "2o clique reaproveita a janela sem recarregar")
    .toEqual({ paginas: 0, navegacoes: 0, conversa: true, aviso: null });
  expect
    .soft(obs.editor, "botao do editor (aberto desta aba) reaproveita a janela do Agente")
    .toEqual({ botao: true, paginasNovas: 0, navegacoes: 0, conversa: true, aviso: null, novas: [] });
  expect.soft(obs.duasAbas, "o Agente usa a aba com foco").toEqual({ abaNova: PROCESSO, abaOriginal: OUTRO });
  const ch = obs.chave as {
    chegouAoProvedor: number;
    noNavegador: string[];
    noRetrato: boolean;
    corposLidos: number;
    iaSemCorpo: string[];
    corposNaoLidos: unknown[];
    fluxosVarridos: number;
    ecoNoFluxoVarrido: boolean;
    erroVarrido: boolean;
  };
  expect.soft(ch.chegouAoProvedor, "a chave chegou ao provedor").toBeGreaterThan(0);
  expect.soft(ch.noNavegador, "a chave em nenhum pedido/resposta do navegador").toEqual([]);
  expect.soft(ch.noRetrato, "a chave fora do DOM e do armazenamento").toBe(false);
  // A varredura nao pode passar em branco: todo corpo do ia.php lido, fluxos SSE do chat lidos e varridos.
  expect.soft(ch.corposLidos, "corpos de resposta lidos").toBeGreaterThan(20);
  expect.soft(ch.iaSemCorpo, "todo corpo de resposta do ia.php foi lido").toEqual([]);
  expect.soft(ch.corposNaoLidos, "nenhum corpo de texto ficou sem ler (fora redirecionamentos)").toEqual([]);
  expect.soft(ch.fluxosVarridos, "fluxos SSE do chat lidos (data: ... [DONE]) e varridos").toBeGreaterThanOrEqual(6);
  expect.soft(ch.ecoNoFluxoVarrido, "o fluxo com o eco da chave foi varrido e chegou redigido").toBe(true);
  expect.soft(ch.erroVarrido, "o erro 400 com a chave foi varrido e chegou redigido").toBe(true);
  const ia = obs.respostasIA as { caminho: string; status: number; sseLimpo: boolean | null; lixoPhp: boolean }[];
  expect.soft(ia.length, "o navegador falou com o ia.php").toBeGreaterThan(0);
  // O Agente usa a forma ?op= (independe de PATH_INFO no servidor web).
  expect
    .soft(
      ia.some((r) => r.caminho === "?op=chat" && r.status === 200),
      "o Agente chamou ia.php?op=chat",
    )
    .toBe(true);
  expect
    .soft(
      ia.some((r) => r.caminho === "?op=models" && r.status === 200),
      "o Agente chamou ia.php?op=models",
    )
    .toBe(true);
  expect
    .soft(
      ia.filter((r) => r.status >= 500),
      "nenhum 5xx do ia.php",
    )
    .toEqual([]);
  expect
    .soft(
      ia.filter((r) => r.sseLimpo === false || r.lixoPhp),
      "fluxo SSE sem nada do PHP no meio",
    )
    .toEqual([]);
});

test("com IA: sem login 401 sem chamar o provedor; sessao expirada no meio da resposta e com a janela aberta", async () => {
  test.setTimeout(300_000);
  await cfg.aplicar(variante);
  const { ctx, page, fechar } = await abrirNavegador();
  const varredura = new Varredura();
  varredura.ligar(ctx);
  const obs: Record<string, unknown> = {};
  try {
    await entrar(page);
    await irParaProcesso(page);
    await espera(ESPERA_TELA);
    const jan = await abrirAgente(ctx, page);
    await perguntar(jan, "Oi");
    await esperarNoAgente(jan, /Resposta falsa em pedacos\. Fim da resposta\./);

    // Cookie removido: o ia.php responde 401 e o provedor nao recebe nada.
    const cookies = await ctx.cookies();
    await ctx.clearCookies();
    const antes = prov.pedidos.length;
    obs.semCookieModels = await chamarIA(page, "/models");
    obs.semCookieChat = await chamarIA(page, "/chat/completions", {
      metodo: "POST",
      corpo: { model: MODELOS.padrao.id, messages: [{ role: "user", content: "oi" }], stream: true },
    });
    await perguntar(jan, "Sem cookie");
    const tSemCookie = await esperarNoAgente(jan, /Sem cookie[\s\S]*Sua sessão do SEI expirou/);
    obs.semCookie = { provedor: prov.pedidos.length - antes, mensagem: ocorrencias(tSemCookie, MSG_SESSAO) };

    // Devolve o cookie: a mesma janela volta a funcionar.
    await ctx.addCookies(cookies);
    await perguntar(jan, "De novo");
    await esperarNoAgente(jan, /De novo[\s\S]*Resposta falsa em pedacos\. Fim da resposta\./);

    // Sessao derrubada NO MEIO da resposta: o provedor pede a ferramenta e, antes de responder, o cookie some;
    // a 2a rodada (com o resultado da ferramenta) recebe 401 e o Agente mostra a mensagem da sessao.
    prov.opcoes.aoReceber = async (p) => {
      if (p.json?.messages?.at(-1)?.role === "user" && /\[expirar\]/.test(JSON.stringify(p.json.messages.at(-1)))) await ctx.clearCookies();
    };
    const antesMeio = prov.chats().length;
    await perguntar(jan, "[ferramenta][expirar] leia a tela");
    const tMeio = await esperarNoAgente(jan, /\[expirar\] leia a tela[\s\S]*Sua sessão do SEI expirou/);
    prov.opcoes.aoReceber = undefined;
    obs.noMeio = {
      rodadas: prov
        .chats()
        .slice(antesMeio)
        .map((p) => p.tipo),
      mensagem: tMeio.includes(MSG_SESSAO),
    };

    // Sessao encerrada no servidor (Sair do SEI) com a janela aberta: o cookie continua, a sessao nao.
    await ctx.addCookies(cookies);
    await perguntar(jan, "Antes de sair");
    await esperarNoAgente(jan, /Antes de sair[\s\S]*Resposta falsa em pedacos\. Fim da resposta\./);
    await Promise.all([page.waitForURL(/login|sip/, { timeout: 30_000 }), page.click("#lnkInfraSairSistema")]);
    const antesSair = prov.pedidos.length;
    await perguntar(jan, "Depois de sair");
    const tSair = await esperarNoAgente(jan, /Depois de sair[\s\S]*Sua sessão do SEI expirou/);
    obs.depoisDeSair = { provedor: prov.pedidos.length - antesSair, mensagem: tSair.includes(MSG_SESSAO) };
    obs.semHtmlDeLogin = await jan.evaluate(() => ({
      campos: document.querySelectorAll("#txtUsuario, #pwdSenha, input[type=password]").length,
      quadros: document.querySelectorAll("iframe").length,
      formularioNoTexto: /txtUsuario|pwdSenha|<form/i.test(document.body.textContent ?? ""),
    }));
    await varredura.concluir();
    obs.respostas401 = varredura.ia.filter((r) => r.status === 401).map((r) => ({ tipo: r.tipo, codigo: codigoDe(r.corpo) }));
    obs.iaSemCorpo = varredura.iaSemCorpo();
  } finally {
    gravar("sessao", obs);
    await fechar();
  }
  const sm = obs.semCookieModels as { status: number; corpo: string };
  expect.soft(sm.status, "sem cookie: models 401").toBe(401);
  expect.soft(codigoDe(sm.corpo)).toBe("sessao");
  expect.soft((obs.semCookieChat as { status: number }).status, "sem cookie: chat 401").toBe(401);
  expect
    .soft(obs.semCookie, "sem cookie: o provedor nao recebe nada e o Agente diz que a sessao expirou")
    .toEqual({ provedor: 0, mensagem: 1 });
  expect.soft(obs.noMeio, "sessao caiu no meio: 1a rodada so, mensagem da sessao").toEqual({ rodadas: ["ferramenta"], mensagem: true });
  expect
    .soft(obs.depoisDeSair, "depois de Sair: o provedor nao recebe nada e o Agente diz que a sessao expirou")
    .toEqual({ provedor: 0, mensagem: true });
  expect.soft(obs.semHtmlDeLogin, "nenhum HTML de login na janela do Agente").toEqual({ campos: 0, quadros: 0, formularioNoTexto: false });
  expect.soft(obs.iaSemCorpo, "todo corpo de resposta do ia.php foi lido").toEqual([]);
  const r401 = obs.respostas401 as { tipo: string; codigo: string | null }[];
  expect.soft(r401.length, "houve 401 do ia.php").toBeGreaterThan(0);
  expect
    .soft(
      r401.every((r) => /json/.test(r.tipo) && r.codigo === "sessao"),
      "401 sempre JSON 'sessao'",
    )
    .toBe(true);
});

test("com IA: resposta longa nao trava o SEI; o 1o pedaco chega antes do fim; fechar a janela corta o provedor", async () => {
  test.setTimeout(300_000);
  await cfg.aplicar(variante);
  prov.opcoes.atrasoLento = 500;
  prov.opcoes.pedacosLento = 40;
  const { ctx, page, fechar } = await abrirNavegador();
  const obs: Record<string, unknown> = {};
  try {
    await entrar(page);
    const urlControle = page.url();
    await irParaProcesso(page);
    await espera(ESPERA_TELA);
    const jan = await abrirAgente(ctx, page);
    await gravarMudancas(jan);

    // Resposta lenta (~20 s); enquanto ela corre, o SEI navega na outra aba.
    const antes = prov.chats().length;
    await perguntar(jan, "[lento] escreva bastante");
    await prov.esperar(() => prov.chats().length > antes);
    const lento = prov.chats()[antes];
    await esperarNoAgente(jan, /parte-2 /);
    const nav: Record<string, number> = {};
    // Abrir outro processo pela pesquisa rapida: conta ate o "load" do novo documento (com os quadros) e confere que
    // a arvore e a do outro processo. Depois, o Controle de Processos.
    let t = Date.now();
    await page.fill("#txtPesquisaRapida", OUTRO);
    await Promise.all([page.waitForEvent("load", { timeout: 30_000 }), page.press("#txtPesquisaRapida", "Enter")]);
    nav.processo = Date.now() - t;
    const arvore = quadro(page, "ifrArvore");
    const arvoreDoOutro = (await arvore?.evaluate((n) => (document.body.textContent ?? "").includes(n), OUTRO)) ?? false;
    t = Date.now();
    await page.goto(urlControle);
    nav.controle = Date.now() - t;
    const naTelaDoControle = await page.evaluate(
      () => !!document.querySelector("#txtPesquisaRapida") && /procedimento_controlar/.test(location.search),
    );
    obs.navegacao = {
      ...nav,
      arvoreDoOutro,
      naTelaDoControle,
      provedorAindaEscrevendo: !lento.terminou && !lento.desconectou,
      pedacosAteAqui: lento.pedacos.length,
    };
    await esperarNoAgente(jan, /Fim da resposta lenta\./, 60_000);
    const m = await mudancas(jan);
    const primeiro = m.find((x) => /parte-1 /.test(x.texto));
    obs.fluxo = {
      primeiroNaTelaAntesDoFimDoProvedorMs: primeiro && lento.fim ? lento.fim - primeiro.t : null,
      duracaoProvedorMs: lento.fim ? lento.fim - lento.inicio : null,
      terminou: lento.terminou,
    };

    // Fecha a janela do Agente no meio de outra resposta lenta: o ia.php para de ler e o provedor ve a conexao fechada.
    const antes2 = prov.chats().length;
    await perguntar(jan, "[lento] de novo");
    await prov.esperar(() => prov.chats().length > antes2);
    const corte = prov.chats()[antes2];
    await esperarNoAgente(jan, /de novo[\s\S]*parte-3 /);
    const fechouEm = Date.now();
    await jan.close();
    await prov.esperar(() => corte.desconectou || corte.terminou, 30_000);
    obs.fechar = {
      desconectou: corte.desconectou,
      terminou: corte.terminou,
      pedacos: corte.pedacos.length,
      totalPrevisto: (prov.opcoes.pedacosLento ?? 40) + 4,
      msAteOProvedorVer: corte.fim ? corte.fim - fechouEm : null,
    };
  } finally {
    gravar("longa", obs);
    await fechar();
  }
  const n = obs.navegacao as {
    processo: number;
    controle: number;
    arvoreDoOutro: boolean;
    naTelaDoControle: boolean;
    provedorAindaEscrevendo: boolean;
  };
  expect.soft(n.arvoreDoOutro, "o outro processo abriu (arvore dele)").toBe(true);
  expect.soft(n.naTelaDoControle, "o Controle de Processos abriu").toBe(true);
  expect.soft(n.provedorAindaEscrevendo, "o SEI navegou enquanto a resposta ainda vinha").toBe(true);
  expect.soft(n.processo, "abrir processo durante a resposta: < 10 s").toBeLessThan(10_000);
  expect.soft(n.controle, "Controle durante a resposta: < 10 s").toBeLessThan(10_000);
  const f = obs.fluxo as { primeiroNaTelaAntesDoFimDoProvedorMs: number | null; terminou: boolean };
  expect.soft(f.terminou, "a resposta lenta terminou").toBe(true);
  expect
    .soft(f.primeiroNaTelaAntesDoFimDoProvedorMs ?? 0, "o 1o pedaco apareceu > 10 s antes do provedor terminar")
    .toBeGreaterThan(10_000);
  const fe = obs.fechar as {
    desconectou: boolean;
    terminou: boolean;
    pedacos: number;
    totalPrevisto: number;
    msAteOProvedorVer: number | null;
  };
  expect.soft(fe.desconectou, "o provedor viu a conexao fechada").toBe(true);
  expect.soft(fe.terminou, "a resposta cortada nao terminou").toBe(false);
  expect.soft(fe.pedacos, "parou antes do fim").toBeLessThan(fe.totalPrevisto);
  expect.soft(fe.msAteOProvedorVer ?? 99_999, "o provedor viu o fechamento em < 15 s").toBeLessThan(15_000);
});
