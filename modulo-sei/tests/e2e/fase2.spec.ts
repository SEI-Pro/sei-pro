// Ponta a ponta da fase 2 no SEI 5 local (spec 2026-12-02, Objetivos item 8), Chrome SEM a extensao, modulo ligado.
//   cd modulo-sei && npm run build && npx playwright test -c tests/e2e fase2
// Referencia dos pedidos ao SEI: tests/e2e/pedidos-extensao.json (gerar-pedidos-extensao.ts, extensao sozinha com o
// modulo desligado pelo interruptor). O roteiro (roteiro-fase2.ts) e o mesmo nos dois modos.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, expect, test } from "@playwright/test";
import {
  Coletor,
  type ContagemPorPasso,
  contarPorPasso,
  type Evento,
  mensagensSemDestino,
  perfilTemporario,
  prepararExtensaoLocal,
} from "./helpers";
import { executarRoteiro, type Gaveta } from "./roteiro-fase2";

const AQUI = dirname(fileURLToPath(import.meta.url));
const SAIDA = join(AQUI, "..", "..", "saida", "e2e-resultados");
const REFERENCIA = join(AQUI, "pedidos-extensao.json");

/**
 * Canais e mensagens que a fase 2 atende e que tem sempre quem receba (o app abre junto com o pedido, ou o tratador
 * vive no topo): nenhum pode aparecer sem destino (aviso "sem receptor" da ponte) em passo nenhum.
 */
const SEMPRE_ATENDIDOS =
  /"(spro-acoes-lote|seipro-documentos-lote|seipro-processos-lote|seipro-comparador|seipro-link-permanente|seipro-(favoritos|historico|projetos|demandas)|abrirPainel|openOptionsPage|avisoAtribuicao:notificar|avisoAtribuicao:podeRecarregar)"/;

/**
 * Canais ponto a ponto com um app que pode nao estar aberto (como no Chrome, connect sem receptor da onDisconnect):
 * a aba conecta ao *-lateral pelo anuncio que o painel deixou no storage, e as Ferramentas de PDF pelo aviso de
 * abertura. Fora destes passos (gaveta/aba do PDF fechada) "sem destino" e o esperado; nestes, o app esta aberto.
 */
const ATENDIDOS_NO_PASSO: Record<string, RegExp> = {
  "gaveta-favoritos": /"seipro-favoritos-lateral"/,
  "gaveta-navegar": /"seipro-favoritos-lateral"/,
  "gaveta-historico": /"seipro-historico-lateral"/,
  "gaveta-projetos": /"seipro-projetos-lateral"/,
  "ferramentas-pdf": /"seipro-ferramentas-pdf"/,
};

/** Erro vindo do shim ou das paginas da extensao servidas pelo modulo (ext/html e o que elas carregam de ext/). */
function erroDoModuloFase2(e: Evento): boolean {
  if (e.tipo !== "pageerror" && e.tipo !== "console.error") return false;
  return (
    /\/modulos\/seipro\/(compat\/|ext\/html\/)/.test(`${e.url} ${e.texto}`) || /Identifier '.*' has already been declared/.test(e.texto)
  );
}

function anotar(tipo: string, descricao: unknown): void {
  test.info().annotations.push({ type: tipo, description: typeof descricao === "string" ? descricao : JSON.stringify(descricao) });
}

function gravar(nome: string, dados: unknown): void {
  mkdirSync(SAIDA, { recursive: true });
  writeFileSync(join(SAIDA, `medidas-${nome}.json`), `${JSON.stringify(dados, null, 1)}\n`);
}

/**
 * Passos so do modulo (o painel lateral da extensao nao e alcancavel pelo Playwright): o que o SEI pode receber neles.
 * gaveta-fechar: nada (Esc e X so mexem no DOM). gaveta-navegar: so as navegacoes do proprio SEI -- ir ao Controle e
 * abrir o processo --, no maximo o que a extensao pede nos passos equivalentes (monitorar-recarregar = Controle
 * recarregado; processo = abrir o processo), somados.
 */
function permitidoSoNoModulo(passo: string, extensao: ContagemPorPasso): Record<string, number> | null {
  if (passo === "gaveta-fechar") return {};
  if (passo !== "gaveta-navegar") return null;
  const r: Record<string, number> = {};
  for (const p of ["monitorar-recarregar", "processo"]) for (const [k, n] of Object.entries(extensao[p] ?? {})) r[k] = (r[k] ?? 0) + n;
  return r;
}

/**
 * O que o modulo pediu a mais que a extensao, passo a passo. Passo que a extensao tambem executa e em que ela nao
 * pediu nada conta como {} (qualquer pedido do modulo ali e excedente); passo so do modulo usa permitidoSoNoModulo.
 */
function excedentes(modulo: ContagemPorPasso, extensao: ContagemPorPasso): string[] {
  const r: string[] = [];
  for (const [passo, pedidos] of Object.entries(modulo)) {
    const ref = permitidoSoNoModulo(passo, extensao) ?? extensao[passo] ?? {};
    for (const [k, n] of Object.entries(pedidos)) {
      const m = ref[k] ?? 0;
      if (n > m) r.push(`${passo}: ${k} (modulo ${n}, ${PASSOS_SO_DO_MODULO.has(passo) ? "permitido" : "extensao"} ${m})`);
    }
  }
  return r;
}

const PASSOS_SO_DO_MODULO = new Set(["gaveta-navegar", "gaveta-fechar"]);

const estadoAba = (g: unknown) => (g as Gaveta | undefined)?.estado?.aba ?? null;

test("fase 2, modulo ligado, Chrome sem a extensao: paineis, gaveta, apps em iframe, PDF e opcoes", async () => {
  test.setTimeout(600_000);
  const perfil = await perfilTemporario();
  // Notificacoes do site ja concedidas: a chave do Aviso de atribuicao (permissions.request) fica ligada. O headless
  // novo (channel "chromium"): o headless shell nao tem notificacoes (Notification.permission fica "denied").
  const ctx = await chromium.launchPersistentContext(perfil.dir, {
    headless: true,
    channel: "chromium",
    viewport: { width: 1400, height: 900 },
    permissions: ["notifications"],
  });
  try {
    // Dentro do runner, acoes sem prazo esperariam para sempre (um aviso por cima de um botao): 30 s, como fora dele.
    ctx.setDefaultTimeout(30_000);
    const coletor = new Coletor();
    coletor.ligar(ctx);
    const page = ctx.pages()[0] ?? (await ctx.newPage());
    const { obs, falhas } = await executarRoteiro(ctx, page, coletor, "modulo", { pastaFalhas: SAIDA });
    await coletor.concluir();
    const semDestino = mensagensSemDestino(coletor.eventos);
    const porPasso = contarPorPasso(coletor.pedidosSei);
    gravar("fase2", { obs, falhas, semDestino, eventos: coletor.eventos, pedidosSei: coletor.pedidosSei, porPasso });
    anotar("obs", obs);
    anotar("falhas", falhas);
    anotar("mensagens-sem-destino", semDestino);

    expect.soft(falhas, "passos do roteiro que falharam").toEqual({});

    // Step 1: os tres paineis embutidos montados; o monitorado aparece depois de recarregar.
    expect.soft(obs.paineis, "paineis embutidos no Controle").toEqual({ "#favoritesPro": 1, "#demandasPro": 1, "#projetosPro": 1 });
    for (const [nome, t] of Object.entries((obs.textoPaineis ?? {}) as Record<string, string>)) {
      expect.soft(t, `painel ${nome} desenhado`).not.toBe("");
      expect.soft(t, `painel ${nome} sem erro`).not.toMatch(/Não foi possível|chrome is not defined/);
    }
    expect.soft(obs.alvoPressionado, "alvo do processo pressionado").toBe("true");
    expect.soft(obs.monitoradoListado, "monitorado listado depois de recarregar").toBe(true);
    expect.soft(obs.projetoCriado, "projeto criado no painel Projetos").toBe(true);

    // Step 2: gaveta na aba certa, sobrevive a navegacao, nao cobre o SEI; Esc e X fecham.
    const gf = obs.gavetaFavoritos as Gaveta | undefined;
    expect.soft(estadoAba(gf), "Monitorados (arvore) -> gaveta na aba favoritos").toBe("favoritos");
    expect.soft(gf?.src ?? "", "iframe da gaveta").toMatch(/\/modulos\/seipro\/ext\/html\/painel\.html#aba=favoritos$/);
    // A medida nao pode sumir em silencio: #divInfraAreaGlobal (SEI 5) tem de existir.
    expect.soft(gf?.direitaAreaGlobal ?? null, "#divInfraAreaGlobal medido com a gaveta aberta").not.toBeNull();
    expect
      .soft(gf?.direitaAreaGlobal ?? Number.POSITIVE_INFINITY, "a area do SEI termina antes da gaveta")
      .toBeLessThanOrEqual((gf?.larguraJanela ?? 0) - (gf?.estado?.largura ?? 0) + 1);
    expect.soft(obs.gavetaFavoritosListou, "a gaveta lista o monitorado").toBe(true);
    expect.soft(estadoAba(obs.gavetaNoControle), "gaveta remontada no Controle").toBe("favoritos");
    expect.soft((obs.gavetaNoControle as Gaveta | undefined)?.existe, "gaveta no Controle").toBe(true);
    expect.soft(estadoAba(obs.gavetaAposAbrirProcesso), "abrir processo pela gaveta mantem a aba").toBe("favoritos");
    expect.soft((obs.gavetaAposAbrirProcesso as Gaveta | undefined)?.existe, "gaveta aberta apos abrir o processo").toBe(true);
    for (const k of ["gavetaAposEscNoApp", "gavetaAposEsc", "gavetaAposX"]) {
      const g = obs[k] as Gaveta | undefined;
      expect.soft(g?.existe, `${k}: gaveta fechada`).toBe(false);
      expect.soft(g?.estado ?? null, `${k}: estado apagado`).toBeNull();
    }
    expect.soft(estadoAba(obs.gavetaHistorico), "Historico -> gaveta na aba historico").toBe("historico");
    expect.soft(estadoAba(obs.gavetaProjetos), "Projetos -> gaveta na aba projetos").toBe("projetos");
    expect.soft(obs.gavetaProjetosMostra, "a gaveta mostra o projeto").toBe(true);

    // Step 3: uma operacao de cada app em iframe (o app abriu, conversou com a aba e o modal ficou aberto ate o Esc).
    for (const nome of ["processos-lote", "link-permanente", "acoes-lote", "documentos-lote", "comparador-documentos"]) {
      const o = (obs[nome] ?? {}) as { ok?: boolean; aindaAberto?: boolean; fechou?: boolean };
      expect.soft(o.ok, `${nome}: conversou com a aba`).toBe(true);
      expect.soft(o.aindaAberto, `${nome}: modal aberto (o prazo de contato nao o fechou)`).toBe(true);
      expect.soft(o.fechou, `${nome}: Esc fecha o modal`).toBe(true);
    }
    expect.soft(obs.pdfAchouSei, "Ferramentas de PDF achou a aba do SEI").toBe(true);
    expect.soft(String(obs.pdfDocumentos ?? ""), "Ferramentas de PDF lista o PDF do processo").toMatch(/Nota T[ée]cnica|nota-tecnica/i);
    expect
      .soft(
        semDestino.filter((l) => SEMPRE_ATENDIDOS.test(l)),
        "canais da fase 2 sem destino",
      )
      .toEqual([]);
    const semDestinoNoPasso = Object.entries(ATENDIDOS_NO_PASSO).flatMap(([passo, re]) =>
      mensagensSemDestino(coletor.da(passo))
        .filter((l) => re.test(l))
        .map((l) => `${passo}: ${l}`),
    );
    expect.soft(semDestinoNoPasso, "canal ponto a ponto sem destino com o app aberto").toEqual([]);

    // Step 4: opcoes pela nova aba; a opcao alterada vale depois de recarregar.
    expect.soft(obs.opcoesUrl, "pagina de opcoes servida pelo modulo").toMatch(/\/modulos\/seipro\/ext\/html\/options\.html$/);
    expect.soft(obs.opcaoAntes, "historicoproc ligada no inicio").toBe(true);
    expect.soft(obs.opcaoDepoisDoClique, "historicoproc desligada").toBe(false);
    expect.soft(obs.opcoesSalvas, "Salvar confirma").toBe(true);
    expect.soft(obs.avisoAtribuicaoFicouLigado, "Aviso de atribuicao pode ser ligado (permissoes)").toBe(true);
    expect.soft(obs.menuHistoricoAposRecarregar, "item Historico some do menu depois de recarregar").toBe(0);
    expect.soft(obs.opcaoAoReabrir, "a opcao continua desligada ao reabrir").toBe(false);

    // Step 5: zero erros do shim / ext/html; pedidos ao SEI so os que a extensao faria nas mesmas acoes.
    const ruins = coletor.eventos.filter(erroDoModuloFase2);
    anotar("erros-do-modulo", ruins);
    expect.soft(ruins, "erros de console do shim ou de ext/html").toEqual([]);
    // A referencia tem de existir e ter rodado inteira (passo que falhou na extensao nao serve de comparacao).
    const referencia = JSON.parse(readFileSync(REFERENCIA, "utf8")) as { falhas: Record<string, string>; porPasso: ContagemPorPasso };
    expect(referencia.falhas, "pedidos-extensao.json gerado sem falhas").toEqual({});
    const mais = excedentes(porPasso, referencia.porPasso);
    anotar("pedidos-a-mais-que-a-extensao", mais);
    anotar("pedidos-por-passo", porPasso);
    expect.soft(mais, "pedidos ao SEI alem dos que a extensao faz nas mesmas acoes").toEqual([]);
  } finally {
    await ctx.close();
    await perfil.apagar();
  }
});

test("fase 2, convivencia: o mesmo roteiro com a extensao instalada e o modulo ligado", async () => {
  test.setTimeout(600_000);
  const ext = await prepararExtensaoLocal();
  const perfil = await perfilTemporario();
  const ctx = await chromium.launchPersistentContext(perfil.dir, {
    headless: false,
    // Janela com extensao (headful): o tamanho vem da janela, nao da emulacao. Com viewport emulado, os modais em
    // iframe da extensao se centravam numa janela maior e ficavam fora da tela.
    viewport: null,
    args: ["--window-size=1400,900", `--disable-extensions-except=${ext.dir}`, `--load-extension=${ext.dir}`],
  });
  try {
    const sw = ctx.serviceWorkers()[0] ?? (await ctx.waitForEvent("serviceworker", { timeout: 15_000 }));
    expect(sw.url()).toMatch(/^chrome-extension:\/\//);
    // Dentro do runner, acoes sem prazo esperariam para sempre (um aviso por cima de um botao): 30 s, como fora dele.
    ctx.setDefaultTimeout(30_000);
    const coletor = new Coletor();
    coletor.ligar(ctx);
    const page = ctx.pages()[0] ?? (await ctx.newPage());
    const { obs, falhas } = await executarRoteiro(ctx, page, coletor, "modulo", { pastaFalhas: SAIDA });
    await coletor.concluir();
    // Paginas com o modulo: controlador.php e as paginas da extensao servidas pelo SEI (paineis, gaveta, apps, PDF).
    const doModulo = coletor.pedidosExtensao.filter((p) => /\/sei\/(controlador\.php|modulos\/seipro\/)/.test(p.urlQuadro));
    const artefatoReceita = (e: { texto: string }) => /Identifier 'compareVersionNumbers_init' has already been declared/.test(e.texto);
    const ruins = coletor.eventos.filter((e) => erroDoModuloFase2(e) && !artefatoReceita(e));
    gravar("fase2-convivencia", { obs, falhas, pedidosExtensao: coletor.pedidosExtensao, eventos: coletor.eventos });
    anotar("obs", obs);
    anotar("falhas", falhas);
    anotar("convivencia:pedidos-chrome-extension", doModulo);

    expect.soft(falhas, "passos do roteiro que falharam").toEqual({});
    // A excecao da fase 1 (Chosen/FontAwesome do sei-functions-pro.js nos quadros da visualizacao) sumiu: zero, sem filtro.
    expect.soft(doModulo, "pedidos chrome-extension:// em paginas com o modulo").toEqual([]);
    expect.soft(ruins, "erros do shim / ext/html").toEqual([]);
    // Nada duplicado: uma gaveta, um painel de cada no Controle, a mesma gaveta nas abas certas.
    expect.soft(obs.paineis, "paineis embutidos (um de cada)").toEqual({ "#favoritesPro": 1, "#demandasPro": 1, "#projetosPro": 1 });
    expect.soft(estadoAba(obs.gavetaFavoritos), "gaveta (nao o painel lateral da extensao)").toBe("favoritos");
    expect.soft(estadoAba(obs.gavetaProjetos), "gaveta na aba projetos").toBe("projetos");
    expect.soft(obs.opcoesUrl, "opcoes servidas pelo modulo").toMatch(/\/modulos\/seipro\/ext\/html\/options\.html$/);
  } finally {
    await ctx.close();
    await perfil.apagar();
    await ext.apagar();
  }
});
