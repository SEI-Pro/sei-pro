#!/usr/bin/env node
/**
 * Build da Base de Conhecimento em pastas.
 *
 *   dist/js/init_base_conhecimento.js      content script (IIFE, mundo isolado, todos os frames, document_start): so o
 *                                          CARREGADOR (src/main.ts): marca o <html>, olha a URL e, nas telas da Base
 *                                          de Conhecimento com a opcao ligada, importa o pacote da pagina
 *   dist/js/base-conhecimento/pagina.js    pacote da pagina (ESM, src/pagina/principal.ts): arvore, sincronia,
 *                                          dialogos e CSS; precisa estar no web_accessible_resources do manifest Lab
 *   dist/js/base-conhecimento/painel.js    pagina ESM da aba externa Conhecimento do painel lateral
 *
 * MODULO SO DO LAB: a opcao tem `visivelEm: "lab"`. Na receita do pacote oficial (Chrome e Firefox), saem o
 * content script js/init_base_conhecimento.js e a pasta js/base-conhecimento/ (arquivos e WAR).
 *
 * Portoes (o build grava e depois reprova; confira que a saida nao tem linha "ERRO:"):
 *   - JS so ASCII (byte a byte);
 *   - DOM seguro: nenhuma escrita de innerHTML/outerHTML, nenhum insertAdjacentHTML;
 *   - a divisao: o carregador (que roda em todo frame) sem o pacote pesado e abaixo do teto;
 *   - o pacote da pagina no WAR do dist/manifest.json, e nenhuma entrada js/base-conhecimento/ do WAR sem arquivo.
 */
import { copyFile, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const AQUI = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(AQUI, "..", "dist");

const comum = {
  bundle: true,
  minify: true,
  target: ["chrome116", "firefox115"],
  // Acentos saem como \uXXXX: regra do projeto para JS da extensao.
  charset: "ascii",
  logLevel: "warning",
  legalComments: "none",
  loader: { ".css": "text" },
  banner: { js: "/* GERADO por base-conhecimento/build.mjs. NAO EDITE. Rode: npm run build */" },
  metafile: true,
};

const CONTENT_SCRIPT = "js/init_base_conhecimento.js";
const PAGINA = "js/base-conhecimento/pagina.js";
const PAINEL = "js/base-conhecimento/painel.js";
/** O carregador roda em todo frame: acima disto, algo pesado entrou nele. */
const TETO_CARREGADOR = 8 * 1024;
/** Modulos que nao podem entrar no carregador. */
const PESADOS = ["src/pagina/principal.ts", "src/pagina/montar.ts", "src/arvore/repositorio.ts", "src/ui/painel.ts", "src/ui/painel.css"];
const ESCRITA_HTML = /\.(innerHTML|outerHTML)\s*=(?!=)|insertAdjacentHTML/;

let falhou = false;
const erro = (m) => {
  console.error(`ERRO: ${m}`);
  falhou = true;
};
const modulosDe = (meta) =>
  Object.values(meta.outputs).flatMap((o) => Object.keys(o.inputs).map((i) => relative(AQUI, resolve(i)).split("\\").join("/")));

await rm(join(DIST, "js", "base-conhecimento"), { recursive: true, force: true });
await mkdir(join(DIST, "js", "base-conhecimento"), { recursive: true });

const carregador = await build({
  ...comum,
  entryPoints: [resolve(AQUI, "src/main.ts")],
  outfile: join(DIST, CONTENT_SCRIPT),
  format: "iife",
});
await build({ ...comum, entryPoints: [resolve(AQUI, "src/pagina/principal.ts")], outfile: join(DIST, PAGINA), format: "esm" });
await build({ ...comum, entryPoints: [resolve(AQUI, "src/painel/main.ts")], outfile: join(DIST, PAINEL), format: "esm" });
await copyFile(resolve(AQUI, "estatico/painel.html"), join(DIST, "html", "base-conhecimento.html"));
const cssBase = await readFile(resolve(AQUI, "../sei-comum/src/ui/base.css"), "utf8");
const cssPainel = await readFile(resolve(AQUI, "estatico/painel.css"), "utf8");
await writeFile(join(DIST, "css", "base-conhecimento.css"), `/* GERADO por base-conhecimento/build.mjs. NAO EDITE. */\n${cssBase}\n${cssPainel}`);

for (const saida of [CONTENT_SCRIPT, PAGINA, PAINEL]) {
  const bytes = await readFile(join(DIST, saida));
  const i = bytes.findIndex((b) => b > 0x7f);
  if (i >= 0) erro(`byte nao-ASCII em dist/${saida} (posicao ${i})`);
  if (ESCRITA_HTML.test(bytes.toString("utf8"))) erro(`dist/${saida}: innerHTML/outerHTML/insertAdjacentHTML no pacote`);
}

const doCarregador = modulosDe(carregador.metafile);
for (const m of PESADOS) if (doCarregador.includes(m)) erro(`dist/${CONTENT_SCRIPT}: o carregador leva ${m} (o pacote vai por import())`);
const tamanho = (await stat(join(DIST, CONTENT_SCRIPT))).size;
if (tamanho > TETO_CARREGADOR) erro(`dist/${CONTENT_SCRIPT}: ${tamanho} bytes (teto ${TETO_CARREGADOR}); o carregador roda em todo frame`);

const manifest = JSON.parse(await readFile(join(DIST, "manifest.json"), "utf8"));
const war = (manifest.web_accessible_resources ?? []).flatMap((w) => w.resources ?? []);
if (!war.includes(PAGINA)) erro(`dist/manifest.json: ${PAGINA} fora do web_accessible_resources (o import() do content script falharia)`);
for (const r of war.filter((x) => x.startsWith("js/base-conhecimento/")))
  if (r !== PAGINA) erro(`dist/manifest.json: ${r} no web_accessible_resources sem arquivo gerado`);
const temContentScript = (manifest.content_scripts ?? []).some((c) => c.js?.includes(CONTENT_SCRIPT));
if (!temContentScript) erro(`dist/manifest.json: sem o content script ${CONTENT_SCRIPT}`);

const kb = async (f) => `${((await stat(join(DIST, f))).size / 1024).toFixed(1)} KB`;
console.log("\nBase de Conhecimento -- build");
for (const f of [CONTENT_SCRIPT, PAGINA, PAINEL, "html/base-conhecimento.html", "css/base-conhecimento.css"])
  console.log(`  ${f.padEnd(36)} ${await kb(f)}`);
if (falhou) process.exit(1);
console.log("  portoes: ASCII, DOM seguro, carregador leve e pacote da pagina no WAR ok");
