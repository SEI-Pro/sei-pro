#!/usr/bin/env node
/**
 * Empacota o modulo SEI Pro.
 *
 *   tsx build.mjs [--manifesto ../dist/manifest.json] [--saida saida]
 *
 * Gera <saida>/seipro/ (o que vai para [SEI]/sei/web/modulos/seipro) e
 * <saida>/mod-sei-pro-<versao>.zip. JS gerado so com ASCII.
 */
import { execFileSync } from "node:child_process";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { gerarTabela, tabelaParaPhp } from "./src/tabela/gerarTabela.ts";

const AQUI = dirname(fileURLToPath(import.meta.url));

function arg(nome, padrao) {
  const i = process.argv.indexOf(`--${nome}`);
  return i >= 0 && process.argv[i + 1] ? resolve(process.argv[i + 1]) : padrao;
}

const manifestoCaminho = arg("manifesto", resolve(AQUI, "..", "dist", "manifest.json"));
const saida = arg("saida", join(AQUI, "saida"));
const distDir = dirname(manifestoCaminho);
const manifesto = JSON.parse(await readFile(manifestoCaminho, "utf8"));
const versao = manifesto.version;
const pacote = join(saida, "seipro");

// Esvazia saida/seipro SEM recria-la: o bind mount do Docker segue o inode da pasta.
await mkdir(pacote, { recursive: true });
for (const nome of await readdir(pacote)) await rm(join(pacote, nome), { recursive: true, force: true });
await mkdir(join(pacote, "compat"), { recursive: true });

// 1. Tabela de injecao (jQuery fica de fora: a pagina do SEI ja carrega a dela)
const tabela = gerarTabela(manifesto, { removerJs: ["js/lib/jquery-3.4.1.min.js", "js/lib/jquery-ui.min.js"] });
await writeFile(join(pacote, "injecao.php"), tabelaParaPhp(tabela, versao));

// 2. Cola de PHP (por ultimo entre os PHP: a classe so e valida com a tabela ja no lugar)
for (const f of ["MdSeiProIntegracao.php", "MdSeiProInjetor.php"]) {
  await cp(join(AQUI, "php", f), join(pacote, f));
}

// 3. Shim chrome.* (IIFE; manifesto embutido)
const arquivoShim = join(pacote, "compat", "chrome-shim.js");
await build({
  entryPoints: [join(AQUI, "src", "shim", "main.ts")],
  outfile: arquivoShim,
  bundle: true,
  format: "iife",
  minify: true,
  target: ["chrome116", "firefox102"],
  charset: "ascii",
  logLevel: "warning",
  legalComments: "none",
  define: { __SEIPRO_MANIFESTO__: JSON.stringify(manifesto) },
  banner: { js: "/* GERADO por modulo-sei/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */" },
});
const bytes = await readFile(arquivoShim);
const i = bytes.findIndex((b) => b > 0x7f);
if (i >= 0) {
  console.error(`ERRO: byte nao-ASCII em chrome-shim.js (posicao ${i})`);
  process.exit(1);
}

// 4. Copia da extensao, sem o service worker, manifestos extras e mapas
await cp(distDir, join(pacote, "ext"), {
  recursive: true,
  filter: (origem) => {
    const nome = basename(origem);
    if (origem === join(distDir, "background.js")) return false;
    if (/^manifest_.*\.json$/.test(nome)) return false;
    return !nome.endsWith(".map");
  },
});

// 5. Zip (pasta raiz seipro/)
const zip = join(saida, `mod-sei-pro-${versao}.zip`);
await rm(zip, { force: true });
execFileSync("zip", ["-qr", zip, "seipro"], { cwd: saida });

console.log(`modulo-sei ${versao}: ${pacote}\n  ${zip}`);
