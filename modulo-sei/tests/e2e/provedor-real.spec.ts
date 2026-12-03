// Ponta a ponta da fase 3 com um PROVEDOR REAL (OpenRouter por padrao), no SEI 5 local, Chrome sem a extensao.
// Opcional: so roda com a chave na variavel de ambiente (nunca no codigo nem em arquivo do repositorio).
//
//   cd modulo-sei && npm run build
//   SEIPRO_E2E_CONFIG_SEI=<sei5-local>/config/ConfiguracaoSEI.php \
//   SEIPRO_E2E_REAL_CHAVE=sk-or-... \
//   [SEIPRO_E2E_REAL_URL=https://openrouter.ai/api/v1] \
//   [SEIPRO_E2E_REAL_MODELO=openai/gpt-5-mini] [SEIPRO_E2E_REAL_AUXILIAR=openai/gpt-5-mini] \
//   npx playwright test -c tests/e2e provedor-real
//
// A chave so existe no ConfiguracaoSEI.php provisorio (config-sei.ts o devolve byte a byte no fim). O teste confere
// que ela nao aparece em nenhum pedido, resposta, cabecalho, DOM ou armazenamento do navegador.
//
// Custo: poucas chamadas curtas ao modelo. So leitura no SEI (a unica ferramenta pedida e contexto_tela).
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { type BrowserContext, chromium, expect, type Page, test } from "@playwright/test";
import { CONFIG_SEI, ConfiguracaoProvisoria, type ModeloIA, type VarianteIA } from "./config-sei";
import { ESPERA_TELA, entrar, espera, irParaProcesso, PROCESSO, perfilTemporario, quadro } from "./helpers";

const AQUI = dirname(fileURLToPath(import.meta.url));
const SAIDA = join(AQUI, "..", "..", "saida", "e2e-resultados");
const IA_PHP = "/sei/modulos/seipro/ia.php";
const CONTAINER = process.env.SEIPRO_E2E_CONTAINER ?? "sei5-local-app-1";
const LOG_USO = "/tmp/seipro-e2e-real-uso.tsv";

const CHAVE = process.env.SEIPRO_E2E_REAL_CHAVE ?? "";
const URL_REAL = process.env.SEIPRO_E2E_REAL_URL ?? "https://openrouter.ai/api/v1";
const PADRAO: ModeloIA = { id: process.env.SEIPRO_E2E_REAL_MODELO ?? "openai/gpt-5-mini", nome: "Modelo padrao (real)", imagem: true };
const AUXILIAR: ModeloIA = { id: process.env.SEIPRO_E2E_REAL_AUXILIAR ?? "openai/gpt-5-mini", nome: "Modelo auxiliar (real)" };
/** Chave invalida com a mesma forma da real: o provedor responde 401, e ela tambem nao pode vazar. */
const CHAVE_INVALIDA = `sk-or-v1-${"0e2e".repeat(16)}`;
const INEXISTENTE: ModeloIA = { id: "seipro-e2e/modelo-inexistente", nome: "Modelo inexistente" };

const MSG_SESSAO = "Sua sessão do SEI expirou; recarregue a página.";

let cfg: ConfiguracaoProvisoria;
const variante = (v: Partial<VarianteIA> = {}): VarianteIA => ({
  url: URL_REAL,
  chave: CHAVE,
  logUso: LOG_USO,
  modelos: { padrao: PADRAO, auxiliar: AUXILIAR },
  ...v,
});

test.beforeAll(async () => {
  test.skip(!CONFIG_SEI, "SEIPRO_E2E_CONFIG_SEI nao definido (caminho do ConfiguracaoSEI.php do sei5-local)");
  test.skip(!CHAVE, "SEIPRO_E2E_REAL_CHAVE nao definida (chave do provedor real)");
  test.skip(process.env.SEIPRO_E2E_IA === "1", "rodada das fases 1 e 2 com IA: a configuracao e do globalSetup");
  cfg = new ConfiguracaoProvisoria();
  await cfg.preparar();
});

test.afterAll(async () => {
  try {
    await cfg?.restaurar();
  } finally {
    logUso("apagar");
  }
});

/** Le (ou apaga) o registro de uso dentro do container do SEI. */
function logUso(acao: "ler" | "apagar"): string[] {
  try {
    if (acao === "apagar") {
      execFileSync("docker", ["exec", CONTAINER, "rm", "-f", LOG_USO]);
      return [];
    }
    return execFileSync("docker", ["exec", CONTAINER, "sh", "-c", `cat ${LOG_USO} 2>/dev/null || true`])
      .toString()
      .split("\n")
      .filter(Boolean);
  } catch {
    return [];
  }
}

/** Observacoes do teste: anotacao no relatorio e saida/e2e-resultados/medidas-real-<nome>.json (sem a chave). */
function gravar(nome: string, obs: unknown): void {
  const json = JSON.stringify(obs, null, 1);
  const limpo = CHAVE ? json.split(CHAVE).join("[CHAVE]") : json;
  test.info().annotations.push({ type: "obs", description: limpo.slice(0, 4000) });
  mkdirSync(SAIDA, { recursive: true });
  writeFileSync(join(SAIDA, `medidas-real-${nome}.json`), `${limpo}\n`);
}

/** Chromium sem a extensao, headless novo, bloqueador de pop-ups ligado (como em fase3.spec.ts). */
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

interface RespostaIA {
  url: string;
  metodo: string;
  status: number;
  tipo: string;
  corpo: string;
  lido: boolean;
  pedido: unknown;
}

/** Tudo o que o navegador mandou e recebeu, para varrer segredos; e as respostas do ia.php com o pedido de cada uma. */
class Varredura {
  textos: { onde: string; texto: string }[] = [];
  ia: RespostaIA[] = [];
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
            corpo = (await r.body()).toString("utf8");
            lido = true;
          } catch {
            // redirecionamento (sem corpo)
          }
          this.textos.push({ onde: `resposta ${r.url()}`, texto: corpo });
          if (r.url().includes(IA_PHP)) {
            let pedido: unknown = null;
            try {
              pedido = JSON.parse(r.request().postData() ?? "null");
            } catch {
              pedido = r.request().postData();
            }
            this.ia.push({ url: r.url(), metodo: r.request().method(), status: r.status(), tipo, corpo, lido, pedido });
          }
        })(),
      );
    });
  }

  async concluir(): Promise<void> {
    await Promise.allSettled(this.pendentes);
  }

  /** Onde o segredo (inteiro ou um pedaco do meio) apareceu. */
  achados(segredo: string): string[] {
    const pedaco = segredo.slice(10, 26);
    return this.textos.filter((t) => t.texto.includes(segredo) || t.texto.includes(pedaco)).map((t) => t.onde);
  }

  chats(): RespostaIA[] {
    return this.ia.filter((r) => /[?&]op=chat\b|\/chat\/completions/.test(r.url));
  }
}

/** DOM e armazenamento de todas as paginas e quadros (o segredo nao pode estar la). */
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
            let ls = "";
            let ss = "";
            try {
              ls = dump(localStorage);
              ss = dump(sessionStorage);
            } catch {
              // sem acesso
            }
            return `${document.documentElement?.outerHTML ?? ""}\n${ls}\n${ss}`;
          })
          .catch(() => ""),
      );
    }
  }
  return partes.join("\n");
}

const semSegredo = (texto: string, segredo: string) => !texto.includes(segredo) && !texto.includes(segredo.slice(10, 26));

async function modelosDoOrgao(page: Page) {
  return page.evaluate(async (url) => {
    const r = await fetch(url, { credentials: "same-origin", headers: { "X-SEIPro-Agente": "1" } });
    return { status: r.status, corpo: await r.text() };
  }, `${IA_PHP}?op=models`);
}

/** Clica no icone do Agente na barra do processo e devolve a janela propria (pop-up). */
async function abrirAgente(ctx: BrowserContext, page: Page): Promise<Page> {
  const f = quadro(page, "ifrConteudoVisualizacao");
  if (!f) throw new Error("sem ifrConteudoVisualizacao");
  await f.locator("#iconAIActions").waitFor({ state: "visible", timeout: 20_000 });
  const [jan] = await Promise.all([ctx.waitForEvent("page", { timeout: 15_000 }), f.locator("#iconAIActions").click()]);
  await jan.waitForURL(/\/ext\/html\/agente\.html/, { timeout: 15_000 });
  await jan.waitForSelector("textarea[aria-label=Mensagem]");
  return jan;
}

/** Cada mudanca do texto visivel do Agente, com a hora (para ver a resposta chegando aos poucos). */
async function gravarMudancas(jan: Page): Promise<void> {
  await jan.evaluate(() => {
    const w = window as unknown as { __e2eMudancas?: { t: number; texto: string }[] };
    if (w.__e2eMudancas) return;
    const lista: { t: number; texto: string }[] = [];
    w.__e2eMudancas = lista;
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

// biome-ignore lint/performance/useDomNodeTextContent: texto visivel
const textoNaTela = (p: Page): Promise<string> => p.evaluate(() => document.body.innerText);

async function esperarNoAgente(jan: Page, teste: (txt: string) => boolean, prazo: number, rotulo: string): Promise<string> {
  const ate = Date.now() + prazo;
  let txt = "";
  while (Date.now() < ate) {
    txt = await textoNaTela(jan);
    if (teste(txt)) return txt;
    await espera(250);
  }
  throw new Error(`o Agente nao mostrou ${rotulo} em ${prazo} ms; texto: ${txt.slice(-800)}`);
}

/** Espera o texto do Agente parar de mudar por `quieto` ms (fim da resposta, inclusive rodadas de ferramenta). */
async function esperarSilencio(jan: Page, quieto = 4000, prazo = 120_000): Promise<string> {
  const ate = Date.now() + prazo;
  let ultimo = await textoNaTela(jan);
  let desde = Date.now();
  while (Date.now() < ate) {
    await espera(500);
    const agora = await textoNaTela(jan);
    if (agora !== ultimo) {
      ultimo = agora;
      desde = Date.now();
    } else if (Date.now() - desde >= quieto) {
      return agora;
    }
  }
  return ultimo;
}

const ocorrencias = (txt: string, s: string) => txt.split(s).length - 1;

/** Contrato SSE: toda linha nao vazia e "data:" ou comentario ":"; nada do PHP no meio. */
const sseLimpo = (c: string) => c.length > 0 && c.split("\n").every((l) => l === "" || l.startsWith("data:") || l.startsWith(":"));
const lixoPhp = (c: string) => /<b>|Warning:|Notice:|Fatal error|Deprecated:|Stack trace|<html/i.test(c);

interface Mensagem {
  role?: string;
  content?: unknown;
  tool_calls?: { function?: { name?: string } }[];
}
const mensagens = (pedido: unknown): Mensagem[] => (pedido as { messages?: Mensagem[] } | null)?.messages ?? [];

test("provedor real: modelos do orgao, resposta aos poucos, ferramenta na aba do SEI, uso registrado; chave fora do navegador", async () => {
  test.setTimeout(420_000);
  logUso("apagar");
  await cfg.aplicar(variante());
  const { ctx, page, fechar } = await abrirNavegador();
  const varredura = new Varredura();
  varredura.ligar(ctx);
  const obs: Record<string, unknown> = { url: URL_REAL, modelos: { padrao: PADRAO.id, auxiliar: AUXILIAR.id } };
  try {
    await entrar(page);
    await espera(ESPERA_TELA);
    await irParaProcesso(page);
    await espera(ESPERA_TELA);

    const m = await modelosDoOrgao(page);
    obs.listaDeModelos = { status: m.status, corpo: JSON.parse(m.corpo) };

    const jan = await abrirAgente(ctx, page);
    await gravarMudancas(jan);

    // 1a pergunta: so texto, resposta em varios pedacos.
    const FIM = "SEIPROFIM";
    const t1 = Date.now();
    await perguntar(
      jan,
      `Sem usar nenhuma ferramenta, escreva tres frases curtas sobre o que e um processo administrativo e termine a ultima com a palavra ${FIM}.`,
    );
    await esperarNoAgente(jan, (t) => ocorrencias(t, FIM) >= 2, 150_000, "a 1a resposta");
    const tela1 = await esperarSilencio(jan);
    const m1 = (await mudancas(jan)).filter((x) => x.t >= t1);
    const parciais = new Set(m1.filter((x) => ocorrencias(x.texto, FIM) === 1).map((x) => x.texto.length));
    const ultimoParcial = m1.filter((x) => ocorrencias(x.texto, FIM) === 1).at(-1)?.t ?? null;
    const primeiroComFim = m1.find((x) => ocorrencias(x.texto, FIM) >= 2)?.t ?? null;
    obs.pergunta1 = {
      segundos: ((primeiroComFim ?? Date.now()) - t1) / 1000,
      tamanhosParciais: parciais.size,
      ultimoParcialAntesDoFimMs: ultimoParcial && primeiroComFim ? primeiroComFim - ultimoParcial : null,
      trecho: tela1.slice(tela1.indexOf(FIM) + FIM.length, tela1.lastIndexOf(FIM) + FIM.length).slice(-600),
      sessao: tela1.includes(MSG_SESSAO),
    };

    // 2a pergunta: o modelo real pede contexto_tela; o Agente le a aba do SEI e devolve o resultado.
    const antes2 = varredura.chats().length;
    await perguntar(
      jan,
      "Use a ferramenta que le a tela do SEI aberta e me diga apenas o numero do processo que esta aberto, no formato NN.N.NNNNNNNNN-N.",
    );
    await esperarNoAgente(jan, (t) => t.includes(PROCESSO), 150_000, "o numero do processo");
    const tela2 = await esperarSilencio(jan);
    await varredura.concluir();
    const chats2 = varredura.chats().slice(antes2);
    const ultimoPedido = chats2.at(-1)?.pedido;
    obs.pergunta2 = {
      chamadas: chats2.map((c) => ({ status: c.status, modelo: (c.pedido as { model?: string } | null)?.model })),
      ferramentasOferecidas: ((chats2[0]?.pedido as { tools?: { function?: { name?: string } }[] } | null)?.tools ?? []).length,
      pediuFerramentas: mensagens(ultimoPedido)
        .flatMap((x) => x.tool_calls ?? [])
        .map((t) => t.function?.name),
      resultadoComProcesso: mensagens(ultimoPedido).some(
        (x) => x.role === "tool" && (typeof x.content === "string" ? x.content : JSON.stringify(x.content)).includes(PROCESSO),
      ),
      respostaFinal: tela2.slice(-400),
    };

    // A chave: em nenhum pedido/resposta/cabecalho do navegador, nem no DOM/armazenamento.
    await varredura.concluir();
    const retrato = await retratoDoNavegador([page, jan]);
    obs.chave = {
      noNavegador: varredura.achados(CHAVE),
      noRetrato: !semSegredo(retrato, CHAVE),
      textosVarridos: varredura.textos.length,
    };
    obs.respostasIA = varredura.ia.map((r) => ({
      metodo: r.metodo,
      op: new URL(r.url).search,
      status: r.status,
      tipo: r.tipo,
      lido: r.lido,
      bytes: r.corpo.length,
      sseLimpo: /event-stream/.test(r.tipo) ? r.lido && sseLimpo(r.corpo) : null,
      comentariosSse: /event-stream/.test(r.tipo) ? r.corpo.split("\n").filter((l) => l.startsWith(":")).length : null,
      temUsage: /event-stream/.test(r.tipo) ? r.corpo.includes('"usage"') : null,
      lixoPhp: lixoPhp(r.corpo),
    }));
    // Registro de uso (TSV): data, usuario, unidade, modelo, entrada, saida, duracao, status.
    obs.logUso = logUso("ler").map((l) => {
      const [data, usuario, unidade, modelo, entrada, saida, duracao, status] = l.split("\t");
      return { data, usuario, unidade, modelo, entrada, saida, duracao, status };
    });
  } finally {
    gravar("conversa", obs);
    await fechar();
  }

  const lista = obs.listaDeModelos as { status: number; corpo: { data?: { id: string; padrao?: boolean; auxiliar?: boolean }[] } };
  expect.soft(lista.status, "ia.php?op=models 200").toBe(200);
  expect
    .soft(
      (lista.corpo.data ?? []).map((x) => x.id),
      "modelos do orgao",
    )
    .toEqual(expect.arrayContaining([PADRAO.id, AUXILIAR.id]));
  expect.soft(JSON.stringify(lista.corpo), "a lista nao traz Url nem Chave").not.toMatch(/openrouter\.ai|sk-or/);
  const p1 = obs.pergunta1 as { tamanhosParciais: number; sessao: boolean };
  expect.soft(p1.tamanhosParciais, "a 1a resposta apareceu aos poucos").toBeGreaterThan(2);
  expect.soft(p1.sessao, "nenhum aviso de sessao").toBe(false);
  const p2 = obs.pergunta2 as {
    chamadas: { status: number; modelo: string }[];
    ferramentasOferecidas: number;
    pediuFerramentas: string[];
    resultadoComProcesso: boolean;
  };
  expect.soft(p2.chamadas.length, "rodada da ferramenta + rodada final").toBeGreaterThanOrEqual(2);
  expect
    .soft(
      p2.chamadas.every((c) => c.status === 200),
      "todas as chamadas 200",
    )
    .toBe(true);
  expect.soft(p2.chamadas[0]?.modelo, "modelo padrao do orgao").toBe(PADRAO.id);
  expect.soft(p2.ferramentasOferecidas, "o Agente ofereceu ferramentas").toBeGreaterThan(0);
  expect.soft(p2.pediuFerramentas, "o modelo pediu contexto_tela").toContain("contexto_tela");
  expect.soft(p2.resultadoComProcesso, "o resultado da ferramenta (lido na aba do SEI) voltou ao provedor").toBe(true);
  const ch = obs.chave as { noNavegador: string[]; noRetrato: boolean; textosVarridos: number };
  expect.soft(ch.noNavegador, "a chave nao passou pelo navegador").toEqual([]);
  expect.soft(ch.noRetrato, "a chave nao esta no DOM/armazenamento").toBe(false);
  expect.soft(ch.textosVarridos, "a varredura viu o trafego").toBeGreaterThan(50);
  const ia = obs.respostasIA as { op: string; status: number; sseLimpo: boolean | null; temUsage: boolean | null; lixoPhp: boolean }[];
  const fluxos = ia.filter((r) => /op=chat/.test(r.op) && r.status === 200);
  expect.soft(fluxos.length, "fluxos de chat lidos").toBeGreaterThanOrEqual(3);
  expect
    .soft(
      fluxos.every((r) => r.sseLimpo === true),
      "SSE limpo (so data: e comentarios)",
    )
    .toBe(true);
  expect
    .soft(
      ia.some((r) => r.lixoPhp),
      "nada do PHP nas respostas",
    )
    .toBe(false);
  const uso = obs.logUso as { modelo: string; entrada: string; saida: string; status: string }[];
  expect.soft(uso.length, "uma linha de uso por chamada de chat").toBe(fluxos.length);
  expect
    .soft(
      uso.every((u) => u.status === "200" && Number(u.entrada) > 0 && Number(u.saida) > 0),
      "uso com tokens de entrada e saida (usage repassado pelo provedor)",
    )
    .toBe(true);
  expect
    .soft(
      uso.every((u) => [PADRAO.id, AUXILIAR.id].includes(u.modelo)),
      "so modelos do orgao no uso",
    )
    .toBe(true);
});

test("provedor real: chave recusada (401) vira aviso do orgao, sem pedir login; a chave invalida tambem nao vaza", async () => {
  test.setTimeout(240_000);
  await cfg.aplicar(variante({ chave: CHAVE_INVALIDA }));
  const { ctx, page, fechar } = await abrirNavegador();
  const varredura = new Varredura();
  varredura.ligar(ctx);
  const obs: Record<string, unknown> = {};
  try {
    await entrar(page);
    await espera(ESPERA_TELA);
    await irParaProcesso(page);
    await espera(ESPERA_TELA);
    const jan = await abrirAgente(ctx, page);
    await perguntar(jan, "Diga ola.");
    const tela = await esperarNoAgente(jan, (t) => /recusou o pedido|expirou|erro/i.test(t), 90_000, "um aviso de erro");
    await esperarSilencio(jan, 3000, 30_000);
    await varredura.concluir();
    const retrato = await retratoDoNavegador([page, jan]);
    obs.tela = tela.slice(-500);
    obs.respostas = varredura.chats().map((r) => ({ status: r.status, tipo: r.tipo, corpo: r.corpo.slice(0, 400) }));
    obs.vazou = [...varredura.achados(CHAVE_INVALIDA), ...(semSegredo(retrato, CHAVE_INVALIDA) ? [] : ["retrato"])];
  } finally {
    gravar("chave-recusada", obs);
    await fechar();
  }
  expect.soft(obs.tela, "aviso do orgao").toContain("O serviço de IA do órgão recusou o pedido (401)");
  expect.soft(obs.tela, "nao manda recarregar por sessao").not.toContain(MSG_SESSAO);
  const r = obs.respostas as { status: number; tipo: string }[];
  expect.soft(r.length, "uma chamada (401 nao se repete)").toBe(1);
  expect.soft(r[0]?.status, "401 repassado").toBe(401);
  expect.soft(obs.vazou, "a chave invalida nao passou pelo navegador").toEqual([]);
});

test("provedor real: modelo que o provedor nao conhece vira erro legivel, sem travar nem pedir login", async () => {
  test.setTimeout(240_000);
  await cfg.aplicar(variante({ modelos: { padrao: INEXISTENTE, auxiliar: AUXILIAR } }));
  const { ctx, page, fechar } = await abrirNavegador();
  const varredura = new Varredura();
  varredura.ligar(ctx);
  const obs: Record<string, unknown> = {};
  try {
    await entrar(page);
    await espera(ESPERA_TELA);
    await irParaProcesso(page);
    await espera(ESPERA_TELA);
    const jan = await abrirAgente(ctx, page);
    await perguntar(jan, "Diga ola.");
    const tela = await esperarNoAgente(
      jan,
      (t) => /modelo|model|404|400|erro|recusou/i.test(t.split("Diga ola.").at(-1) ?? ""),
      90_000,
      "um aviso",
    );
    const fim = await esperarSilencio(jan, 3000, 30_000);
    await varredura.concluir();
    const retrato = await retratoDoNavegador([page, jan]);
    obs.tela = (fim || tela).slice(-500);
    obs.respostas = varredura.chats().map((r) => ({
      status: r.status,
      tipo: r.tipo,
      modelo: (r.pedido as { model?: string } | null)?.model,
      corpo: r.corpo.slice(0, 400),
    }));
    obs.vazou = [...varredura.achados(CHAVE), ...(semSegredo(retrato, CHAVE) ? [] : ["retrato"])];
  } finally {
    gravar("modelo-inexistente", obs);
    await fechar();
  }
  const r = obs.respostas as { status: number; modelo: string; corpo: string }[];
  expect.soft(r.length, "houve chamada").toBeGreaterThan(0);
  expect.soft(r[0]?.modelo, "pedido com o modelo configurado").toBe(INEXISTENTE.id);
  expect.soft(r[0]?.status, "erro do provedor repassado (4xx)").toBeGreaterThanOrEqual(400);
  expect.soft(r[0]?.status, "erro do provedor repassado (4xx)").toBeLessThan(500);
  // So a mensagem do erro chega ao navegador (a OpenRouter manda tambem o user_id, id da organizacao do orgao).
  expect.soft(Object.keys(JSON.parse(r[0]?.corpo ?? "{}")), "corpo so com error").toEqual(["error"]);
  expect.soft(Object.keys(JSON.parse(r[0]?.corpo ?? "{}").error ?? {}).sort(), "error so com message e code").toEqual(["code", "message"]);
  expect.soft(r[0]?.corpo, "sem user_id").not.toMatch(/user_id|org_/);
  expect.soft(obs.tela, "nao manda recarregar por sessao").not.toContain(MSG_SESSAO);
  expect.soft(obs.vazou, "a chave nao passou pelo navegador").toEqual([]);
});
