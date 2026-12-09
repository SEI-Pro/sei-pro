// Gaveta e janelas no SEI 5 local, modulo ligado, Chrome sem a extensao (achados 1-3 da revisao final da fase 2).
//   cd modulo-sei && npm run build && npx playwright test -c tests/e2e gaveta-janelas
// So DOM e navegacao do proprio SEI: nada e criado nem salvo.
//   1. Com a gaveta aberta, janelas abertas por window.open (como o editor do SEI), a aba de opcoes
//      (openOptionsPage) e o painel.html aberto como janela nao remontam a gaveta (herdam a copia do sessionStorage).
//   2. Em 1366x768 com a gaveta aberta, um dialogo largo do SEI Pro (jQuery UI, centralizado na janela) fica por cima
//      da gaveta: o X e os botoes a direita sao clicaveis.
//   3. Sem a IA do orgao, as entradas do Agente de IA nao aparecem na barra do processo nem na arvore; com ela
//      (SEIPRO_E2E_IA=1), o icone da barra do processo aparece e o estilo que esconde fica de fora.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, expect, type Page, test } from "@playwright/test";
import { ESPERA_TELA, entrar, espera, irParaProcesso, perfilTemporario, quadro } from "./helpers";

const AQUI = dirname(fileURLToPath(import.meta.url));
const SAIDA = join(AQUI, "..", "..", "saida", "e2e-resultados");
const BASE = "/sei/modulos/seipro/";

const temGaveta = (p: Page) => p.evaluate(() => !!document.getElementById("seipro-gaveta"));

async function abrirGaveta(page: Page): Promise<void> {
  await page.evaluate(() =>
    (window as unknown as { chrome: { runtime: { sendMessage(m: unknown): Promise<unknown> } } }).chrome.runtime.sendMessage({
      tipo: "abrirPainel",
      aba: "favoritos",
    }),
  );
  await page.waitForSelector("#seipro-gaveta");
}

test("gaveta nao reaparece em janelas do SEI; dialogo largo por cima dela; Agente escondido", async () => {
  test.setTimeout(240_000);
  const perfil = await perfilTemporario();
  const ctx = await chromium.launchPersistentContext(perfil.dir, { headless: true, viewport: { width: 1366, height: 768 } });
  const obs: Record<string, unknown> = {};
  try {
    ctx.setDefaultTimeout(30_000);
    const page = ctx.pages()[0] ?? (await ctx.newPage());
    await entrar(page);
    await espera(ESPERA_TELA);
    await abrirGaveta(page);
    obs.gavetaNoControle = await temGaveta(page);

    // 1a. window.open de uma pagina do SEI (como o editor, janelaEditor_*): mesma origem, sem noopener.
    const [popup] = await Promise.all([
      ctx.waitForEvent("page"),
      page.evaluate(() => void window.open(location.href, "janelaEditor_e2e", "width=900,height=600")),
    ]);
    await popup.waitForLoadState("load");
    await espera(3000);
    obs.popupHerdouEstado = await popup.evaluate(() => sessionStorage.getItem("seipro-modulo/gaveta") !== null);
    obs.gavetaNoPopup = await temGaveta(popup);
    await popup.close();

    // 1b. Opcoes por chrome.runtime.openOptionsPage (nome de janela fixo: o 2o pedido reaproveita a aba).
    const [opcoes] = await Promise.all([
      ctx.waitForEvent("page"),
      page.evaluate(() =>
        (window as unknown as { chrome: { runtime: { openOptionsPage(): Promise<void> } } }).chrome.runtime.openOptionsPage(),
      ),
    ]);
    await opcoes.waitForLoadState("load");
    await espera(2000);
    obs.opcoesUrl = new URL(opcoes.url()).pathname;
    obs.gavetaNasOpcoes = await temGaveta(opcoes);
    const paginasAntes = ctx.pages().length;
    await page.evaluate(() =>
      (window as unknown as { chrome: { runtime: { openOptionsPage(): Promise<void> } } }).chrome.runtime.openOptionsPage(),
    );
    await espera(2000);
    obs.opcoesReaproveitada = ctx.pages().length === paginasAntes;
    await opcoes.close();

    // 1c. painel.html aberto como janela: app de topo, sem gaveta (seria o painel dentro do painel).
    const [painel] = await Promise.all([
      ctx.waitForEvent("page"),
      page.evaluate((b) => void window.open(`${b}ext/html/painel.html#aba=favoritos`, "_blank"), BASE),
    ]);
    await painel.waitForLoadState("load");
    await espera(2000);
    obs.gavetaNoPainelJanela = await temGaveta(painel);
    await painel.close();
    obs.gavetaContinuaNoControle = await temGaveta(page);

    // 2. Dialogo largo do SEI Pro (Icones, 800 px; centralizado na janela) com a gaveta de 400 px aberta.
    // (o openBoxIconsFA foi apagado no plano 9: abre-se o alerta do SEI Pro e alarga-se o dialogo a 800 px.)
    await page.evaluate(() => {
      const w = window as unknown as { alertaBoxPro(s: string, i: string, t: string): void; $(s: string): { dialog(a: string, b: object): void } };
      w.alertaBoxPro("Info", "info-circle", "x");
      w.$("#alertaBoxPro").dialog("option", { width: 800, position: { my: "center", at: "center", of: window } });
    });
    await page.waitForSelector(".ui-dialog:visible");
    await espera(500);
    obs.dialogo = await page.evaluate(() => {
      const d = [...document.querySelectorAll<HTMLElement>(".ui-dialog")].find((e) => e.offsetParent !== null);
      const g = document.getElementById("seipro-gaveta");
      if (!d || !g) return null;
      const r = d.getBoundingClientRect();
      const x = d.querySelector<HTMLElement>(".ui-dialog-titlebar-close");
      const rx = x?.getBoundingClientRect();
      const noX = rx ? document.elementFromPoint(rx.left + rx.width / 2, rx.top + rx.height / 2) : null;
      // canto direito do conteudo do dialogo (sob a gaveta antes da correcao)
      const noCanto = document.elementFromPoint(r.right - 10, r.top + r.height / 2);
      return {
        janela: innerWidth,
        dialogo: { esquerda: Math.round(r.left), direita: Math.round(r.right), largura: Math.round(r.width) },
        bordaGaveta: Math.round(g.getBoundingClientRect().left),
        zGaveta: getComputedStyle(g).zIndex,
        zDialogo: getComputedStyle(d).zIndex,
        xClicavel: !!x && !!noX && (noX === x || x.contains(noX)),
        cantoNoDialogo: !!noCanto && d.contains(noCanto),
      };
    });
    await page.screenshot({ path: join(SAIDA, "gaveta-dialogo-1366.png") });
    await page.keyboard.press("Escape");

    // 3. Agente de IA: sem IA, icone da barra do processo e da arvore escondidos; com IA, visiveis.
    await irParaProcesso(page);
    await espera(ESPERA_TELA);
    obs.ia = await page.evaluate(() => (window as unknown as { SEIPRO_MODULO?: { ia?: boolean } }).SEIPRO_MODULO?.ia === true);
    const agente = async (nome: string) => {
      const f = quadro(page, nome);
      if (!f) return null;
      return f.evaluate(() => ({
        estilo: !!document.getElementById("seipro-modulo-sem-agente"),
        visiveis: [...document.querySelectorAll<HTMLElement>(".iconPro_agenteia, #iconAIActions, .getPlataformAIButtom")].filter(
          (e) => getComputedStyle(e).display !== "none",
        ).length,
        presentes: document.querySelectorAll(".iconPro_agenteia, #iconAIActions").length,
      }));
    };
    obs.agenteVisualizacao = await agente("ifrConteudoVisualizacao");
    obs.agenteArvore = await agente("ifrArvore");
  } finally {
    mkdirSync(SAIDA, { recursive: true });
    writeFileSync(join(SAIDA, "medidas-gaveta-janelas.json"), `${JSON.stringify(obs, null, 1)}\n`);
    test.info().annotations.push({ type: "obs", description: JSON.stringify(obs) });
    await ctx.close();
    await perfil.apagar();
  }

  expect.soft(obs.gavetaNoControle, "gaveta aberta no Controle").toBe(true);
  expect.soft(obs.popupHerdouEstado, "a janela aberta herda a copia da sessao (o caso do achado)").toBe(true);
  expect.soft(obs.gavetaNoPopup, "janela aberta pelo SEI sem gaveta").toBe(false);
  expect.soft(obs.opcoesUrl, "opcoes servidas pelo modulo").toBe(`${BASE}ext/html/options.html`);
  expect.soft(obs.gavetaNasOpcoes, "aba de opcoes sem gaveta").toBe(false);
  expect.soft(obs.opcoesReaproveitada, "2o openOptionsPage reaproveita a aba").toBe(true);
  expect.soft(obs.gavetaNoPainelJanela, "painel.html como janela sem gaveta").toBe(false);
  expect.soft(obs.gavetaContinuaNoControle, "a gaveta continua na aba do SEI").toBe(true);
  const d = obs.dialogo as { dialogo: { direita: number }; bordaGaveta: number; xClicavel: boolean; cantoNoDialogo: boolean } | null;
  expect.soft(d, "dialogo aberto").not.toBeNull();
  expect.soft((d?.dialogo.direita ?? 0) > (d?.bordaGaveta ?? 0), "o dialogo invade a area da gaveta (o caso do achado)").toBe(true);
  expect.soft(d?.xClicavel, "X do dialogo clicavel com a gaveta aberta").toBe(true);
  expect.soft(d?.cantoNoDialogo, "canto direito do dialogo por cima da gaveta").toBe(true);
  expect.soft(obs.ia, "IA do orgao como pedido na rodada (SEIPRO_E2E_IA)").toBe(process.env.SEIPRO_E2E_IA === "1");
  for (const k of ["agenteVisualizacao", "agenteArvore"]) {
    const a = obs[k] as { estilo: boolean; visiveis: number } | null;
    if (obs.ia) {
      expect.soft(a?.estilo, `${k}: com IA, sem o estilo que esconde o Agente`).toBe(false);
      continue;
    }
    expect.soft(a?.estilo, `${k}: estilo do modo modulo`).toBe(true);
    expect.soft(a?.visiveis, `${k}: nenhuma entrada do Agente visivel`).toBe(0);
  }
  if (obs.ia) {
    const v = obs.agenteVisualizacao as { visiveis: number } | null;
    expect.soft(v?.visiveis, "com IA: icone do Agente visivel na barra do processo").toBeGreaterThan(0);
  }
});
