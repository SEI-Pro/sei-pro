// Roteiro da fase 2 no SEI 5 local: as mesmas acoes do usuario no modo modulo e na extensao sozinha (modulo
// desligado pelo interruptor), para comparar o que cada um pede ao SEI. Cada passo grava o que viu em `obs`; um passo
// que falha registra o erro e o roteiro segue (o relatorio mostra tudo de uma vez).
//
// Dados locais criados: o processo de teste vira Monitorado (lista da unidade, no navegador) e entra num projeto
// "Projeto e2e" (So eu, no navegador). Nada e assinado nem enviado; nada e gravado no SEI. A opcao "historicoproc"
// e desligada no ultimo passo (perfil descartavel).
import type { BrowserContext, Frame, Page } from "@playwright/test";
import { type Coletor, ESPERA_TELA, entrar, espera, irParaProcesso, PROCESSO, quadro } from "./helpers";

/** Processo com documento externo em PDF (nota-tecnica-a.pdf), para as Ferramentas de PDF. */
export const PROCESSO_COM_PDF = "26.0.000000003-4";
export const NOME_PROJETO = "Projeto e2e";

export type Modo = "modulo" | "extensao";
export type Obs = Record<string, unknown>;

export interface Gaveta {
  existe: boolean;
  src: string | null;
  estado: { aberta: boolean; aba: string; largura: number } | null;
  /** Borda direita da area global do SEI (deve ficar a esquerda da gaveta). */
  direitaAreaGlobal: number | null;
  larguraJanela: number;
}

export async function gaveta(page: Page): Promise<Gaveta> {
  return page.evaluate(() => {
    const g = document.getElementById("seipro-gaveta");
    let estado = null;
    try {
      estado = JSON.parse(sessionStorage.getItem("seipro-modulo/gaveta") ?? "null");
    } catch {
      // sem sessao
    }
    const area = document.getElementById("divInfraAreaGlobal");
    return {
      existe: !!g,
      src: g?.querySelector("iframe")?.getAttribute("src") ?? null,
      estado,
      direitaAreaGlobal: area ? Math.round(area.getBoundingClientRect().right) : null,
      larguraJanela: innerWidth,
    };
  });
}

/** Quadro de um app (`html/<nome>.html`), embutido/modal (`dentroDoPainel` falso) ou dentro da gaveta/painel. */
export function app(page: Page, nome: string, dentroDoPainel = false): Frame | undefined {
  const re = new RegExp(`/html/${nome}\\.html`);
  return page.frames().find((f) => re.test(f.url()) && /\/html\/painel\.html/.test(f.parentFrame()?.url() ?? "") === dentroDoPainel);
}

async function esperarApp(page: Page, nome: string, dentroDoPainel = false, ms = 15_000): Promise<Frame> {
  const fim = Date.now() + ms;
  for (;;) {
    const f = app(page, nome, dentroDoPainel);
    if (f) return f;
    if (Date.now() > fim) throw new Error(`app ${nome} nao apareceu`);
    await espera(250);
  }
}

/** Texto visivel do quadro, linhas juntas por " | " (para o relatorio e para as conferencias). */
async function texto(f: Frame | undefined, max = 600): Promise<string> {
  if (!f) return "";
  try {
    const t = await f.evaluate(() => document.body?.innerText ?? "");
    return t.replace(/\s*\n+\s*/g, " | ").slice(0, max);
  } catch (e) {
    return `(erro ao ler: ${String(e).slice(0, 80)})`;
  }
}

/** Espera o texto aparecer no quadro (o app conversa com a aba antes de desenhar os dados). */
async function esperarTexto(f: Frame, re: RegExp, ms = 15_000): Promise<boolean> {
  const fim = Date.now() + ms;
  while (Date.now() < fim) {
    if (re.test(await texto(f, 5000))) return true;
    await espera(300);
  }
  return false;
}

/**
 * Fecha o modal do app pelo Esc de verdade (teclado, foco no documento de topo) e confere que saiu. Sem recurso a
 * evento sintetico: se a tecla nao fechar, o passo registra que nao fechou.
 */
async function fecharModal(page: Page, atributo: string): Promise<boolean> {
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur?.());
  await page.keyboard.press("Escape");
  await espera(700);
  return (await page.locator(`[${atributo}]`).count()) === 0;
}

async function irAoControle(page: Page): Promise<void> {
  await Promise.all([page.waitForURL(/acao=procedimento_controlar/, { timeout: 30_000 }), page.locator("#lnkControleProcessos").click()]);
}

/** Abre um processo pela pesquisa rapida a partir do Controle (waitForURL nao confunde com o processo atual). */
async function abrirProcesso(page: Page, numero = PROCESSO): Promise<void> {
  if (!/acao=procedimento_controlar/.test(page.url())) {
    await irAoControle(page);
    await espera(2000);
  }
  await irParaProcesso(page, numero);
}

export interface Resultado {
  obs: Obs;
  /** Passos que lancaram (passo -> mensagem). */
  falhas: Record<string, string>;
}

/**
 * Executa o roteiro. No modo "extensao" os passos que olham a gaveta so clicam (o painel lateral do Chrome nao e
 * alcancavel pelo Playwright) e o passo "gaveta-navegar" (abrir um processo pela lista da gaveta) fica de fora.
 */
export async function executarRoteiro(
  ctx: BrowserContext,
  page: Page,
  coletor: Coletor,
  modo: Modo,
  opcoes: {
    /** Pasta para a captura de tela de cada passo que falhar. */
    pastaFalhas?: string;
    /** Chamado logo depois do login; se lancar, o roteiro para (ex.: o interruptor do modulo no estado errado). */
    aoEntrar?: (page: Page) => Promise<void>;
  } = {},
): Promise<Resultado> {
  const { pastaFalhas, aoEntrar } = opcoes;
  let fatal: unknown = null;
  const obs: Obs = {};
  const falhas: Record<string, string> = {};
  const modulo = modo === "modulo";
  const passo = async (nome: string, fn: () => Promise<void>) => {
    coletor.tela = nome;
    if (process.env.SEIPRO_E2E_PASSOS) console.log(`[roteiro ${modo}] ${new Date().toISOString().slice(11, 19)} ${nome}`);
    try {
      await fn();
    } catch (e) {
      falhas[nome] = String((e as Error)?.message ?? e)
        .split("\n")[0]
        .slice(0, 300);
      if (pastaFalhas) await page.screenshot({ path: `${pastaFalhas}/falha-${modo}-${nome}.png` }).catch(() => undefined);
    }
  };

  // 1. Controle de Processos: os tres paineis embutidos montados e desenhados.
  await passo("controle", async () => {
    await entrar(page);
    if (aoEntrar) {
      try {
        await aoEntrar(page);
      } catch (e) {
        fatal = e;
        throw e;
      }
    }
    await espera(ESPERA_TELA);
    // Quantos de cada (1 = montado, sem duplicar).
    const paineis: Record<string, number> = {};
    for (const s of ["#favoritesPro", "#demandasPro", "#projetosPro"]) paineis[s] = await page.locator(s).count();
    obs.paineis = paineis;
    obs.textoPaineis = {
      favoritos: await texto(app(page, "favoritos"), 300),
      demandas: await texto(app(page, "demandas"), 300),
      projetos: await texto(app(page, "projetos"), 300),
    };
  });

  if (fatal) throw fatal;

  // 2. Adicionar o processo de teste aos Monitorados pelo alvo da linha e ve-lo listado depois de recarregar.
  await passo("monitorar", async () => {
    const alvo = page.locator("tr#P1 .spro-fav-estrela").first();
    if ((await alvo.getAttribute("aria-pressed")) !== "true") await alvo.click();
    await espera(1500);
    obs.alvoPressionado = await alvo.getAttribute("aria-pressed");
    coletor.tela = "monitorar-recarregar";
    await page.reload();
    await espera(ESPERA_TELA);
    const f = await esperarApp(page, "favoritos");
    obs.monitoradoListado = await esperarTexto(f, new RegExp(PROCESSO.replace(/\./g, "\\.")));
    obs.textoMonitorados = await texto(f, 400);
  });

  // 3. Criar um projeto (So eu) no painel Projetos do Controle.
  await passo("projeto-criar", async () => {
    const f = await esperarApp(page, "projetos");
    await f.getByRole("button", { name: "Criar projeto" }).first().click();
    await f.locator('input[name="nome"]').fill(NOME_PROJETO);
    await f.locator('input[name="vis"][value="eu"]').check();
    await f.getByRole("button", { name: "Criar projeto" }).last().click();
    obs.projetoCriado = await esperarTexto(f, new RegExp(NOME_PROJETO));
  });

  // 4. Apps em iframe abertos pelo menu do SEI: Processos em Lote e Link Permanente.
  const abrirPeloMenu = async (sel: string, nome: string, atributo: string, conferir: (f: Frame) => Promise<boolean>) => {
    await passo(nome, async () => {
      await page
        .locator(sel)
        .first()
        .evaluate((a) => (a as HTMLElement).click());
      const f = await esperarApp(page, nome);
      const ok = await conferir(f);
      await espera(1000);
      obs[nome] = { ok, aindaAberto: (await page.locator(`[${atributo}]`).count()) > 0, texto: await texto(f, 300) };
      (obs[nome] as Obs).fechou = await fecharModal(page, atributo);
    });
  };
  await abrirPeloMenu("#processosLotePro", "processos-lote", "data-spro-processos-lote-modal", async (f) => {
    // Os tipos de processo vem da aba (pedido "tipos" pela porta): "selecione o tipo" so depois da lista carregada
    // ("carregando tipos de processo..." antes; "tipos indisponiveis" se a aba nao respondeu).
    return esperarTexto(f, /selecione o tipo de processo/);
  });
  await abrirPeloMenu("#pesquisaLinkPermanentePro", "link-permanente", "data-spro-link-permanente-modal", async (f) => {
    await esperarTexto(f, /Pesquisar Link Permanente/);
    const campo = f.locator("textarea, input[type='text'], input:not([type])").first();
    await campo.fill(PROCESSO);
    await f.getByRole("button", { name: "Pesquisar" }).first().click();
    // A aba localiza o protocolo e devolve o link permanente (pedido "localizar" pela porta).
    return esperarTexto(f, /Encontrado.*26\.0\.000000001-8.*controlador\.php/, 15_000);
  });

  // 5. Processo de teste e os apps da barra do processo: Acoes em Lote, Documentos em Lote, Comparador.
  await passo("processo", async () => {
    await abrirProcesso(page);
    await espera(ESPERA_TELA);
  });
  const abrirNaBarra = async (sel: string, nome: string, atributo: string, re: RegExp) => {
    await passo(nome, async () => {
      const barra = quadro(page, "ifrConteudoVisualizacao");
      if (!barra) throw new Error("sem ifrConteudoVisualizacao");
      await barra
        .locator(sel)
        .first()
        .evaluate((a) => (a as HTMLElement).click());
      const f = await esperarApp(page, nome);
      const ok = await esperarTexto(f, re);
      await espera(1000);
      obs[nome] = { ok, aindaAberto: (await page.locator(`[${atributo}]`).count()) > 0, texto: await texto(f, 300) };
      (obs[nome] as Obs).fechou = await fecharModal(page, atributo);
    });
  };
  // Acoes em Lote lista os documentos do processo (lidos pela aba): o Oficio 0000015.
  await abrirNaBarra("#iconBatchActions", "acoes-lote", "data-spro-acoes-lote-modal", /0000015/);
  // Documentos em Lote: os modelos do processo (Oficio 0000015) vem da aba.
  await abrirNaBarra("#iconBatchDocs", "documentos-lote", "data-spro-documentos-lote-modal", /Escolha o modelo/);
  // Comparador: o contexto (documento A selecionado na arvore) vem da aba.
  await abrirNaBarra(
    "#iconCompareDocs",
    "comparador-documentos",
    "data-spro-comparador-modal",
    /Nenhum documento selecionado|Selecione o documento/,
  );

  // 6. Gaveta de Monitorados pelo botao da arvore (no modulo: gaveta no topo; na extensao: painel lateral do Chrome).
  await passo("gaveta-favoritos", async () => {
    const arvore = quadro(page, "ifrArvore");
    if (!arvore) throw new Error("sem ifrArvore");
    await arvore.locator(".spro-fav-abrir").click();
    await espera(3000);
    if (!modulo) return;
    obs.gavetaFavoritos = await gaveta(page);
    const lista = await esperarApp(page, "favoritos", true);
    obs.gavetaFavoritosListou = await esperarTexto(lista, new RegExp(PROCESSO.replace(/\./g, "\\.")));
  });

  if (modulo) {
    // 7. A gaveta sobrevive a navegacao; abrir o processo pela lista da gaveta a mantem aberta na mesma aba.
    await passo("gaveta-navegar", async () => {
      await irAoControle(page);
      await espera(ESPERA_TELA);
      obs.gavetaNoControle = await gaveta(page);
      const lista = await esperarApp(page, "favoritos", true);
      await esperarTexto(lista, new RegExp(PROCESSO.replace(/\./g, "\\.")));
      await Promise.all([page.waitForURL(/acao=procedimento_trabalhar/, { timeout: 30_000 }), lista.getByText(PROCESSO).first().click()]);
      await espera(ESPERA_TELA);
      obs.gavetaAposAbrirProcesso = await gaveta(page);
    });

    // 8. Esc e X fecham e apagam o estado. Esc com o foco no app da gaveta (a lista de Monitorados, iframe dentro do
    // painel: onde o foco fica quando o usuario mexe na gaveta) e com o foco no documento de topo.
    await passo("gaveta-fechar", async () => {
      const arvore = () => quadro(page, "ifrArvore");
      const lista = await esperarApp(page, "favoritos", true);
      await lista.locator("body").click({ position: { x: 5, y: 5 } });
      await page.keyboard.press("Escape");
      await espera(500);
      obs.gavetaAposEscNoApp = await gaveta(page);
      await arvore()?.locator(".spro-fav-abrir").click();
      await espera(1500);
      await page.locator("#seipro-gaveta .seipro-gaveta-titulo").click();
      await page.keyboard.press("Escape");
      await espera(500);
      obs.gavetaAposEsc = await gaveta(page);
      await arvore()?.locator(".spro-fav-abrir").click();
      await espera(1500);
      await page.locator("#seipro-gaveta .seipro-gaveta-fechar").click();
      await espera(500);
      obs.gavetaAposX = await gaveta(page);
    });
  }

  // 9. Historico: menu do SEI -> modal -> "Abrir na barra lateral".
  await passo("gaveta-historico", async () => {
    await page
      .locator("#historicoProcessosPro")
      .first()
      .evaluate((a) => (a as HTMLElement).click());
    const f = await esperarApp(page, "historico");
    await f.getByRole("button", { name: "Abrir na barra lateral" }).click();
    await espera(3000);
    if (!modulo) return;
    obs.gavetaHistorico = await gaveta(page);
    obs.gavetaHistoricoTexto = await texto(await esperarApp(page, "historico", true).catch(() => undefined), 300);
    await page.locator("#seipro-gaveta .seipro-gaveta-fechar").click();
    await espera(500);
  });

  // 10. Projetos: o processo entra no projeto pelo balao da arvore; "Abrir no painel" abre a aba Projetos.
  await passo("gaveta-projetos", async () => {
    const arvore = quadro(page, "ifrArvore");
    if (!arvore) throw new Error("sem ifrArvore");
    await arvore.locator(".spro-prj-ic").click();
    await espera(1500);
    const adicionar = arvore.getByRole("button", { name: "Adicionar", exact: true });
    if (await adicionar.count()) {
      await adicionar.click();
      await espera(1500);
    }
    await arvore.getByRole("button", { name: "Abrir no painel" }).first().click();
    await espera(3000);
    if (!modulo) return;
    obs.gavetaProjetos = await gaveta(page);
    const f = await esperarApp(page, "projetos", true);
    obs.gavetaProjetosMostra = await esperarTexto(f, new RegExp(NOME_PROJETO));
    await page.locator("#seipro-gaveta .seipro-gaveta-fechar").click();
    await espera(500);
  });

  // 11. Ferramentas de PDF em nova aba a partir de um processo com PDF: acha a aba do SEI e lista os documentos.
  await passo("ferramentas-pdf", async () => {
    await abrirProcesso(page, PROCESSO_COM_PDF);
    await espera(ESPERA_TELA);
    const barra = quadro(page, "ifrConteudoVisualizacao");
    if (!barra) throw new Error("sem ifrConteudoVisualizacao");
    const [aba] = await Promise.all([ctx.waitForEvent("page", { timeout: 20_000 }), barra.locator("#iconFerramentasPdf").first().click()]);
    try {
      await aba.waitForLoadState("load");
      await espera(3000);
      obs.pdfUrl = aba.url().replace(/^chrome-extension:\/\/[a-z]+/, "chrome-extension://ID");
      await aba.getByText("Juntar PDF", { exact: true }).first().click();
      const trazer = aba.getByRole("button", { name: /Trazer do processo aberto/ });
      await trazer.waitFor({ state: "visible", timeout: 20_000 });
      obs.pdfAchouSei = true;
      await trazer.click();
      const dialogo = aba.locator("dialog[open]");
      await dialogo.waitFor({ state: "visible", timeout: 20_000 });
      await espera(500);
      obs.pdfDocumentos = (await dialogo.innerText()).replace(/\s*\n+\s*/g, " | ").slice(0, 300);
      await aba.keyboard.press("Escape");
    } finally {
      await aba.close();
    }
  });

  // 12. Opcoes do SEI Pro (pelo menu do Historico) em nova aba: desligar "Historico de processos" e ver o item do
  // menu sumir depois de recarregar o SEI; a opcao continua desligada ao reabrir a pagina de opcoes.
  await passo("opcoes", async () => {
    await page
      .locator("#historicoProcessosPro")
      .first()
      .evaluate((a) => (a as HTMLElement).click());
    const f = await esperarApp(page, "historico");
    await f.getByRole("button", { name: "Mais ações do histórico" }).click();
    await espera(500);
    const [aba] = await Promise.all([ctx.waitForEvent("page", { timeout: 20_000 }), f.getByText("Opções do SEI Pro").click()]);
    let url = "";
    try {
      await aba.waitForLoadState("load");
      await espera(3000);
      url = aba.url();
      obs.opcoesUrl = url.replace(/^chrome-extension:\/\/[a-z]+/, "chrome-extension://ID");
      if (modulo) {
        // Aviso de atribuicao: a chave pede "notifications" e "idle" (permissions.request). Com a notificacao do site
        // ja concedida (o teste concede), a chave fica ligada; depois volta a desligada para nao mudar o resto.
        // Na extensao o pedido abre o dialogo de permissao do navegador, que o Playwright nao alcanca: so no modulo.
        const aviso = aba.locator("#itemConfigGeral_avisoatribuicao");
        await aviso.click();
        await espera(1500);
        obs.avisoAtribuicaoFicouLigado = await aviso.isChecked();
        if (obs.avisoAtribuicaoFicouLigado) await aviso.click();
      }
      const caixa = aba.locator("#itemConfigGeral_historicoproc");
      obs.opcaoAntes = await caixa.isChecked();
      await caixa.click();
      obs.opcaoDepoisDoClique = await caixa.isChecked();
      await aba.locator(".save").first().click();
      obs.opcoesSalvas = await aba
        .getByText("Configurações salvas com sucesso")
        .first()
        .waitFor({ state: "visible", timeout: 10_000 })
        .then(
          () => true,
          () => false,
        );
      await espera(1000);
    } finally {
      await aba.close();
    }
    await fecharModal(page, "data-spro-historico-modal");
    coletor.tela = "opcoes-recarregar";
    await page.reload();
    await espera(ESPERA_TELA);
    obs.menuHistoricoAposRecarregar = await page.locator("#historicoProcessosPro").count();
    const outra = await ctx.newPage();
    try {
      await outra.goto(url);
      await espera(3000);
      obs.opcaoAoReabrir = await outra.locator("#itemConfigGeral_historicoproc").isChecked();
    } finally {
      await outra.close();
    }
  });

  coletor.tela = "fim";
  return { obs, falhas };
}
