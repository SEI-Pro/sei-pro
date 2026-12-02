// Ponta a ponta da fase 1 no SEI 5 local, com o modulo LIGADO (padrao do sei5-local).
//   cd modulo-sei && npm run build && npx playwright test -c tests/e2e
// So navega (login, Controle de Processos, processo 26.0.000000001-8, documento, editor fechado sem salvar).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { type BrowserContext, chromium, expect, type Frame, type Page, test } from "@playwright/test";
import {
  Coletor,
  elementosPro,
  erroDoModulo,
  marca,
  mensagensSemDestino,
  percorrerTelas,
  perfilTemporario,
  prepararExtensaoLocal,
  recursos,
  type Tela,
} from "./helpers";

const AQUI = dirname(fileURLToPath(import.meta.url));
const SAIDA = join(AQUI, "..", "..", "saida", "e2e-resultados");
const linhaDeBase = JSON.parse(readFileSync(join(AQUI, "linha-de-base.json"), "utf8")) as {
  telas: Record<Tela, Record<string, Record<string, number>>>;
};

/**
 * Ruling 17 (revisao final da fase 1): no modo modulo os paineis embutidos do Controle que dependem do service worker
 * (Monitorados, Demandas, Projetos) nao sao montados. Saem da comparacao com a linha de base so os elementos deles e o
 * botao de ordenar paineis (ordem-paineis, que so aparece com 2 ou mais paineis).
 */
const SEM_PAINEIS_NO_MODO_MODULO = new Set([
  "#favoritesPro",
  ".spro-fav-corpo",
  ".spro-fav-titulo",
  "#demandasPro",
  "#spro-dem-alertas-estilo",
  "#spro-dem-painel-estilo",
  ".spro-dem-alertas",
  ".spro-dem-corpo",
  ".spro-dem-recolher",
  ".spro-dem-titulo",
  "#projetosPro",
  "#spro-prj-alertas-estilo",
  "#spro-prj-painel-estilo",
  ".spro-prj-alertas",
  ".spro-prj-corpo",
  ".spro-prj-recolher",
  ".spro-prj-titulo",
  ".spro-pnl-botao",
]);

/** Ruido do proprio SEI/Chrome, que existe com ou sem o SEI Pro. */
const RUIDO = /Permissions policy violation: unload is not allowed/;

interface Quadro {
  url: string;
  meta: boolean;
  metaPrimeira: boolean;
  carregados: string[] | null;
  /** Arquivos do modulo pedidos alem dos injetados (getScript dos scripts do SEI Pro). */
  pedidosExtras: string[];
  /** Arquivos do modulo pedidos mais de uma vez no mesmo documento. */
  duplicados: string[];
  elementos: Record<string, number>;
}

async function medirQuadro(f: Frame): Promise<Quadro> {
  const m = await marca(f);
  const base = m.modulo?.base ?? "/sei/modulos/seipro/";
  const doModulo = (await recursos(f)).map((u) => u.replace(/^https?:\/\/[^/]+/, "")).filter((u) => u.startsWith(base));
  const vistos = new Map<string, number>();
  for (const u of doModulo) vistos.set(u, (vistos.get(u) ?? 0) + 1);
  const injetados = new Set((m.modulo?.carregados ?? []).map((c) => `${base}ext/${c}`));
  return {
    url: m.url,
    meta: m.meta,
    metaPrimeira: m.metaPrimeira,
    carregados: m.modulo?.carregados ?? null,
    pedidosExtras: [...vistos.keys()].filter((u) => u.endsWith(".js") && !injetados.has(u) && !u.endsWith("/compat/chrome-shim.js")),
    duplicados: [...vistos.entries()].filter(([u, n]) => n > 1 && /\.js$/.test(u)).map(([u, n]) => `${u} x${n}`),
    elementos: await elementosPro(f),
  };
}

async function percorrer(ctx: BrowserContext, page: Page) {
  const coletor = new Coletor();
  coletor.ligar(ctx);
  const telas: Partial<Record<Tela, Record<string, Quadro>>> = {};
  const faltou = await percorrerTelas(ctx, page, coletor, async (tela, quadros) => {
    const r: Record<string, Quadro> = {};
    for (const [nome, f] of Object.entries(quadros)) r[nome] = await medirQuadro(f);
    telas[tela] = r;
  });
  await coletor.concluir();
  return { coletor, telas, faltou };
}

function anotar(tipo: string, descricao: unknown): void {
  test.info().annotations.push({ type: tipo, description: typeof descricao === "string" ? descricao : JSON.stringify(descricao) });
}

function gravar(nome: string, dados: unknown): void {
  mkdirSync(SAIDA, { recursive: true });
  writeFileSync(join(SAIDA, `medidas-${nome}.json`), `${JSON.stringify(dados, null, 1)}\n`);
}

function resumoEventos(coletor: Coletor, tela: string): string[] {
  const r = new Map<string, number>();
  for (const e of coletor.da(tela)) {
    if (RUIDO.test(e.texto)) continue;
    const k = `${e.tipo}: ${e.texto.slice(0, 160)} @ ${e.url.replace(/^https?:\/\/[^/]+/, "").slice(0, 120)}`;
    r.set(k, (r.get(k) ?? 0) + 1);
  }
  return [...r.entries()].map(([k, n]) => (n > 1 ? `${k} (x${n})` : k));
}

test("modulo ligado, Chrome sem a extensao: marca nas quatro telas, barra do SEI Pro, sem erros do shim", async ({ context, page }) => {
  const { coletor, telas, faltou } = await percorrer(context, page);

  for (const [tela, quadros] of Object.entries(telas)) {
    for (const [nome, q] of Object.entries(quadros ?? {})) {
      expect.soft(q.meta, `${tela}/${nome}: meta seipro-modulo`).toBe(true);
      expect.soft(q.metaPrimeira, `${tela}/${nome}: marca como 1a <meta> de <head>`).toBe(true);
      expect.soft(q.carregados, `${tela}/${nome}: window.SEIPRO_MODULO`).not.toBeNull();
      anotar(`carregou:${tela}/${nome}`, { injetados: q.carregados, pedidosExtras: q.pedidosExtras, duplicados: q.duplicados });
    }
    anotar(`erros:${tela}`, resumoEventos(coletor, tela));
  }
  anotar("erros:login", resumoEventos(coletor, "login"));

  // As quatro telas alcancadas (documento interno nao assinado do processo de teste).
  expect.soft(faltou, "telas nao alcancadas").toEqual({});
  expect(Object.keys(telas).sort()).toEqual(["controle", "documento", "editor", "processo"]);

  // Controle de Processos com o SEI Pro funcionando: tudo o que a extensao acrescenta, o modulo acrescenta.
  // (Menos os paineis embutidos que dependem do service worker: no modo modulo eles nao sao montados -- Ruling 17.)
  const noControle = telas.controle?.topo.elementos ?? {};
  const faltando = Object.keys(linhaDeBase.telas.controle.topo).filter((k) => !(k in noControle));
  anotar("linha-de-base:controle:faltando", faltando);
  expect(
    faltando.filter((k) => !SEM_PAINEIS_NO_MODO_MODULO.has(k)),
    "elementos da linha de base ausentes no Controle de Processos",
  ).toEqual([]);
  expect(
    ["#favoritesPro", "#demandasPro", "#projetosPro"].filter((k) => k in noControle),
    "paineis embutidos montados no modo modulo",
  ).toEqual([]);
  // Nas outras telas, o mesmo (anotado por quadro; falta = expect.soft, para o relatorio ver tudo de uma vez).
  for (const [tela, quadros] of Object.entries(linhaDeBase.telas) as [Tela, Record<string, Record<string, number>>][]) {
    if (tela === "controle") continue;
    for (const [nome, elementos] of Object.entries(quadros)) {
      const tem = telas[tela]?.[nome]?.elementos ?? {};
      const falta = Object.keys(elementos).filter((k) => !(k in tem));
      anotar(`linha-de-base:${tela}/${nome}:faltando`, falta);
      expect.soft(falta, `elementos da linha de base ausentes em ${tela}/${nome}`).toEqual([]);
    }
  }

  // Nenhum erro vindo do shim, nenhum identificador declarado duas vezes.
  const ruins = coletor.eventos.filter(erroDoModulo);
  expect(ruins, "erros do shim / identificador declarado duas vezes").toEqual([]);

  // controlador_ajax.php nunca recebe a injecao (respostas que a propria pagina pediu; nenhum pedido extra).
  anotar("ajax", coletor.ajax);
  expect(coletor.ajax.length, "a navegacao deveria passar por controlador_ajax.php").toBeGreaterThan(0);
  expect(coletor.ajax.filter((a) => a.marca)).toEqual([]);

  const semDestino = mensagensSemDestino(coletor.eventos);
  anotar("mensagens-sem-destino", semDestino);
  gravar("modulo", { telas, faltou, eventos: coletor.eventos, ajax: coletor.ajax, cabecas: coletor.cabecas, semDestino });
});

test("convivencia: extensao instalada e modulo ligado, a extensao cede", async () => {
  const ext = await prepararExtensaoLocal();
  const perfil = await perfilTemporario();
  const ctx = await chromium.launchPersistentContext(perfil.dir, {
    headless: false,
    viewport: { width: 1400, height: 900 },
    args: [`--disable-extensions-except=${ext.dir}`, `--load-extension=${ext.dir}`],
  });
  try {
    // A extensao esta mesmo carregada (service worker do background no ar).
    const sw = ctx.serviceWorkers()[0] ?? (await ctx.waitForEvent("serviceworker", { timeout: 15_000 }));
    expect(sw.url()).toMatch(/^chrome-extension:\/\//);

    const page = ctx.pages()[0] ?? (await ctx.newPage());
    const { coletor, telas, faltou } = await percorrer(ctx, page);
    expect.soft(faltou, "telas nao alcancadas").toEqual({});

    const duplicados: string[] = [];
    const ausentesControle: string[] = [];
    for (const [tela, quadros] of Object.entries(telas) as [Tela, Record<string, Quadro>][]) {
      for (const [nome, q] of Object.entries(quadros)) {
        expect.soft(q.meta, `${tela}/${nome}: meta seipro-modulo`).toBe(true);
        expect.soft(q.carregados, `${tela}/${nome}: window.SEIPRO_MODULO`).not.toBeNull();
        const base = linhaDeBase.telas[tela]?.[nome] ?? {};
        for (const [k, n] of Object.entries(base)) {
          const agora = q.elementos[k] ?? 0;
          if (agora > n) duplicados.push(`${tela}/${nome} ${k}: ${agora} (extensao sozinha: ${n})`);
          if (tela === "controle" && agora === 0 && !SEM_PAINEIS_NO_MODO_MODULO.has(k)) ausentesControle.push(k);
        }
      }
      anotar(`erros:${tela}`, resumoEventos(coletor, tela));
    }
    anotar("convivencia:duplicados", duplicados);
    anotar("convivencia:ausentes-controle", ausentesControle);
    expect(duplicados, "elementos da linha de base duplicados").toEqual([]);
    expect(ausentesControle, "elementos da linha de base ausentes no Controle").toEqual([]);

    // Nas paginas com o modulo (controlador.php e as paginas da extensao servidas pelo SEI) a pagina nao pede nada a
    // chrome-extension:// (a extensao cedeu). Excecao conhecida, registrada no relatorio da fase 1: o
    // sei-functions-pro.js do manifesto roda no mundo isolado da extensao sem porta de saida (nao e ponto de entrada)
    // e, no processo, poe o Chosen e a fonte de icones nos quadros da visualizacao com a URL da extensao.
    const doModulo = coletor.pedidosExtensao.filter((p) => /\/sei\/(controlador\.php|modulos\/seipro\/)/.test(p.urlQuadro));
    const pendenteSfp = (p: { url: string; quadro: string }) =>
      /^(ifrConteudoVisualizacao|ifrVisualizacao)$/.test(p.quadro) &&
      /\/(js\/lib\/chosen\.jquery\.min\.js|js\/sei-pro-visualizacao-chosen\.js|css\/fontawesome\.pro\.min\.css)(\?|$)/.test(p.url);
    anotar("convivencia:pedidos-chrome-extension:pendente-sei-functions-pro", doModulo.filter(pendenteSfp));
    anotar(
      "convivencia:pedidos-chrome-extension",
      doModulo.filter((p) => !pendenteSfp(p)),
    );
    expect(
      doModulo.filter((p) => !pendenteSfp(p)),
      "pedidos chrome-extension:// em paginas com o modulo",
    ).toEqual([]);

    // Nenhum erro por carga dupla. Fora da conta so o artefato da receita local (Task 6, igual sem o modulo): o
    // padrao amplo *://localhost/*controlador*.php?acao=* casa o init.js da extensao em mais de um bloco e a 2a copia
    // morre no proprio "const compareVersionNumbers_init" (mundo isolado), antes de chegar a porta de saida.
    const artefatoReceita = (e: { texto: string }) => /Identifier 'compareVersionNumbers_init' has already been declared/.test(e.texto);
    anotar("convivencia:artefato-receita", coletor.eventos.filter(artefatoReceita).length);
    const ruins = coletor.eventos.filter((e) => erroDoModulo(e) && !artefatoReceita(e));
    expect(ruins, "erros do shim / identificador declarado duas vezes (mundo da pagina)").toEqual([]);

    gravar("convivencia", { telas, faltou, eventos: coletor.eventos, pedidosExtensao: coletor.pedidosExtensao, duplicados });
  } finally {
    await ctx.close();
    await perfil.apagar();
    await ext.apagar();
  }
});
