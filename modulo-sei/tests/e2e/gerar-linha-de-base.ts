// Gera tests/e2e/linha-de-base.json: o que a EXTENSAO acrescenta as quatro telas com o modulo DESLIGADO.
// Pre-requisito: 'MdSeiPro' => array('Ativo' => false) no ConfiguracaoSEI.php do sei5-local (o script confere).
//   cd modulo-sei && npx tsx tests/e2e/gerar-linha-de-base.ts
// Duas rodadas: Chrome sem nada e Chrome com a extensao (copia de dist/ casando com localhost). A linha de base
// e, por tela e quadro, cada id/classe com Pro/spro/seipro que so aparece com a extensao, com a contagem.
import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { type BrowserContext, chromium, type Frame } from "@playwright/test";
import { Coletor, elementosPro, marca, percorrerTelas, perfilTemporario, prepararExtensaoLocal, type Tela } from "./helpers";

type PorQuadro = Record<string, Record<string, number>>;
type PorTela = Partial<Record<Tela, PorQuadro>>;

async function rodada(ctx: BrowserContext): Promise<{ telas: PorTela; faltou: Record<string, string> }> {
  const coletor = new Coletor();
  coletor.ligar(ctx);
  const page = ctx.pages()[0] ?? (await ctx.newPage());
  const telas: PorTela = {};
  const faltou = await percorrerTelas(ctx, page, coletor, async (tela, quadros: Record<string, Frame>) => {
    telas[tela] = {};
    for (const [nome, f] of Object.entries(quadros)) {
      const m = await marca(f);
      if (m.meta) throw new Error(`modulo ligado em ${tela}/${nome}: desligue-o no ConfiguracaoSEI.php antes de gerar a linha de base`);
      (telas[tela] as PorQuadro)[nome] = await elementosPro(f);
    }
  });
  return { telas, faltou };
}

const limpo = await (async () => {
  const perfil = await perfilTemporario();
  const ctx = await chromium.launchPersistentContext(perfil.dir, { headless: true, viewport: { width: 1400, height: 900 } });
  try {
    return await rodada(ctx);
  } finally {
    await ctx.close();
    await perfil.apagar();
  }
})();

const comExtensao = await (async () => {
  const ext = await prepararExtensaoLocal();
  const perfil = await perfilTemporario();
  const ctx = await chromium.launchPersistentContext(perfil.dir, {
    headless: false,
    viewport: { width: 1400, height: 900 },
    args: [`--disable-extensions-except=${ext.dir}`, `--load-extension=${ext.dir}`],
  });
  try {
    return await rodada(ctx);
  } finally {
    await ctx.close();
    await perfil.apagar();
    await ext.apagar();
  }
})();

const telas: PorTela = {};
for (const [tela, quadros] of Object.entries(comExtensao.telas) as [Tela, PorQuadro][]) {
  telas[tela] = {};
  for (const [nome, elementos] of Object.entries(quadros)) {
    const antes = limpo.telas[tela]?.[nome] ?? {};
    const so: Record<string, number> = {};
    for (const k of Object.keys(elementos).sort()) if (!(k in antes)) so[k] = elementos[k];
    (telas[tela] as PorQuadro)[nome] = so;
  }
}

const saida = join(dirname(fileURLToPath(import.meta.url)), "linha-de-base.json");
await writeFile(
  saida,
  `${JSON.stringify(
    {
      descricao:
        "ids/classes com Pro|spro|seipro que a extensao acrescenta (modulo desligado), por tela e quadro, com a contagem; gerado por gerar-linha-de-base.ts",
      geradoEm: new Date().toISOString().slice(0, 10),
      telas,
      faltou: { semExtensao: limpo.faltou, comExtensao: comExtensao.faltou },
    },
    null,
    2,
  )}\n`,
);
console.log(`linha de base: ${saida}`);
for (const [tela, quadros] of Object.entries(telas)) {
  for (const [nome, el] of Object.entries(quadros ?? {})) console.log(`  ${tela}/${nome}: ${Object.keys(el).length}`);
}
console.log("faltou:", JSON.stringify({ semExtensao: limpo.faltou, comExtensao: comExtensao.faltou }));
