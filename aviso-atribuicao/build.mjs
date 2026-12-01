#!/usr/bin/env node
/**
 * Build do Aviso de processo atribuido.
 *
 *   dist/js/init_aviso_atribuicao.js  content script do Controle (IIFE, mundo isolado)
 *   dist/js/aviso-atribuicao-bg.js    parte do background (IIFE; fonte chega na Task 5)
 * JS todo ASCII (portao de bytes abaixo).
 */
import { build } from "esbuild";
import { existsSync } from "node:fs";
import { mkdir, readFile, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(AQUI, "..", "dist");

const comum = {
  bundle: true,
  minify: true,
  target: ["chrome116", "firefox102"],
  // Acentos saem como \uXXXX: regra do projeto para JS da extensao.
  charset: "ascii",
  logLevel: "warning",
  legalComments: "none",
  banner: { js: "/* GERADO por aviso-atribuicao/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */" },
};

// Entrada cuja fonte ainda nao existe e pulada com aviso.
const ENTRADAS = [
  { fonte: "src/pagina/main.ts", saida: "js/init_aviso_atribuicao.js", format: "iife" },
  { fonte: "src/background/main.ts", saida: "js/aviso-atribuicao-bg.js", format: "iife" },
];

const SAIDAS = [];
for (const { fonte, saida, format } of ENTRADAS) {
  if (!existsSync(resolve(AQUI, fonte))) {
    console.log(`  (pulado) ${fonte} ainda nao existe; ${saida} nao foi gerado`);
    continue;
  }
  await mkdir(dirname(join(DIST, saida)), { recursive: true });
  await build({ ...comum, entryPoints: [resolve(AQUI, fonte)], outfile: join(DIST, saida), format });
  SAIDAS.push(saida);
}

// Regra do projeto: JS da extensao so com ASCII (conferencia byte a byte).
for (const f of SAIDAS) {
  const bytes = await readFile(join(DIST, f));
  const i = bytes.findIndex((b) => b > 0x7f);
  if (i >= 0) {
    console.error(`ERRO: byte nao-ASCII em dist/${f} (posicao ${i}): ${bytes.subarray(Math.max(0, i - 40), i + 10).toString("utf8")}`);
    process.exit(1);
  }
}

console.log("\nAviso de atribuicao -- build");
for (const f of SAIDAS) console.log(`  ${f.padEnd(32)} ${Math.round((await stat(join(DIST, f))).size / 1024)} KB`);
