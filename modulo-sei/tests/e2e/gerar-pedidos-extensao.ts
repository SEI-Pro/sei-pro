// Gera tests/e2e/pedidos-extensao.json: o que a EXTENSAO sozinha pede ao SEI no roteiro da fase 2 (roteiro-fase2.ts),
// por passo, com o modulo DESLIGADO. E a referencia do "nenhum pedido extra ao SEI" do fase2.spec.ts.
// Pre-requisito: 'MdSeiPro' => array('Ativo' => false) no ConfiguracaoSEI.php do sei5-local (o script confere).
//   cd modulo-sei && npx tsx tests/e2e/gerar-pedidos-extensao.ts
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { Coletor, marca, perfilTemporario, prepararExtensaoLocal } from "./helpers";
import { executarRoteiro } from "./roteiro-fase2";

function contarPorPasso(pedidos: Coletor["pedidosSei"]): Record<string, Record<string, number>> {
  const r: Record<string, Record<string, number>> = {};
  for (const p of pedidos) {
    const k = `${p.metodo} ${p.acao}`;
    r[p.passo] ??= {};
    r[p.passo][k] = (r[p.passo][k] ?? 0) + 1;
  }
  return r;
}

const PASTA_FALHAS = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "saida", "e2e-resultados");
await mkdir(PASTA_FALHAS, { recursive: true });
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
  if (!sw.url().startsWith("chrome-extension://")) throw new Error("extensao nao carregou");
  const coletor = new Coletor();
  coletor.ligar(ctx);
  const page = ctx.pages()[0] ?? (await ctx.newPage());
  const { obs, falhas } = await executarRoteiro(ctx, page, coletor, "extensao", PASTA_FALHAS);
  await coletor.concluir();
  // O interruptor: sem a marca na pagina de topo (o modulo desligado nao injeta nada).
  const m = await marca(page.mainFrame());
  if (m.meta) throw new Error("modulo ligado: desligue-o no ConfiguracaoSEI.php antes de gerar a referencia");
  const saida = join(dirname(fileURLToPath(import.meta.url)), "pedidos-extensao.json");
  await writeFile(
    saida,
    `${JSON.stringify(
      {
        descricao:
          "pedidos ao SEI (METODO acao -> quantidade) por passo do roteiro-fase2.ts, extensao sozinha com o modulo desligado; gerado por gerar-pedidos-extensao.ts",
        geradoEm: new Date().toISOString().slice(0, 10),
        falhas,
        obs,
        porPasso: contarPorPasso(coletor.pedidosSei),
      },
      null,
      2,
    )}\n`,
  );
  console.log(`referencia: ${saida}`);
  console.log("falhas:", JSON.stringify(falhas));
} finally {
  await ctx.close();
  await perfil.apagar();
  await ext.apagar();
}
