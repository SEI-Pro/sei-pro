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
import { existsSync } from "node:fs";
import { copyFile, cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { gerarTabela, semArquivos, tabelaParaPhp } from "./src/tabela/gerarTabela.ts";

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
// O Agente de IA vem na tabela, marcado so_com_ia (o injetor so o emite quando o orgao configurou IA). O manifesto
// embutido no shim NUNCA lista js/init_agente.js: a gaveta decide a aba "Agente" por ele, e no modo modulo o Agente
// abre em janela propria. (O ext/manifest.json copiado para o pacote continua o original.)
const manifestoModulo = semArquivos(manifesto, ["js/init_agente.js"]);

// Esvazia saida/seipro SEM recria-la: o bind mount do Docker segue o inode da pasta.
await mkdir(pacote, { recursive: true });
for (const nome of await readdir(pacote)) await rm(join(pacote, nome), { recursive: true, force: true });
await mkdir(join(pacote, "compat"), { recursive: true });

// 1. Tabela de injecao (jQuery fica de fora: a pagina do SEI ja carrega a dela)
const tabela = gerarTabela(manifesto, {
  removerJs: ["js/lib/jquery-3.7.1.min.js", "js/lib/jquery-ui.min.js"],
  soComIA: ["js/init_agente.js"],
});
await writeFile(join(pacote, "injecao.php"), tabelaParaPhp(tabela, versao));

// 2. Cola de PHP (por ultimo entre os PHP: a classe so e valida com a tabela ja no lugar)
for (const f of ["MdSeiProIntegracao.php", "MdSeiProInjetor.php", "MdSeiProIA.php", "ia.php"]) {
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
  define: { __SEIPRO_MANIFESTO__: JSON.stringify(manifestoModulo) },
  banner: { js: "/* GERADO por modulo-sei/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */" },
});
const bytes = await readFile(arquivoShim);
const i = bytes.findIndex((b) => b > 0x7f);
if (i >= 0) {
  console.error(`ERRO: byte nao-ASCII em chrome-shim.js (posicao ${i})`);
  process.exit(1);
}

// 4. Copia da extensao: so o que esta versionado no git (lixo local do dist/ -- .vscode, .DS_Store, arquivos nao
// rastreados -- nao vai para o Apache do orgao), sem o service worker, manifestos extras e mapas e, por defesa, sem
// dotfiles, PHP, .htaccess e jsconfig.json.
function arquivosVersionados(dir) {
  let lista;
  try {
    lista = execFileSync("git", ["-C", dir, "ls-files", "-z", "--", "."], { stdio: ["ignore", "pipe", "pipe"] });
  } catch {
    console.error(`ERRO: ${dir} precisa estar num repositorio git (o pacote leva so arquivos versionados)`);
    process.exit(1);
  }
  return lista.toString("utf8").split("\0").filter(Boolean);
}
function foraDoPacote(rel) {
  const partes = rel.split("/");
  const nome = partes[partes.length - 1];
  if (rel === "background.js") return true;
  if (/^manifest_.*\.json$/.test(nome)) return true;
  if (nome.endsWith(".map")) return true;
  if (partes.some((p) => p.startsWith("."))) return true;
  if (/\.(php\d?|phtml|phar)$/i.test(nome)) return true;
  return nome === "jsconfig.json";
}
const extDir = join(pacote, "ext");
let copiados = 0;
for (const rel of arquivosVersionados(distDir)) {
  if (foraDoPacote(rel)) continue;
  const origem = join(distDir, rel);
  if (!existsSync(origem)) continue; // apagado na copia de trabalho e ainda nao no commit
  await mkdir(dirname(join(extDir, rel)), { recursive: true });
  await copyFile(origem, join(extDir, rel));
  copiados++;
}
if (!existsSync(join(extDir, "manifest.json"))) {
  console.error(`ERRO: ${manifestoCaminho} nao esta versionado no git`);
  process.exit(1);
}

// 4a. CSS com url("chrome-extension://__MSG_@@extension_id__/...") (FontAwesome, sei-slim; e o moz-extension:// do
// ramo @supports do Firefox): no modulo esses esquemas nao existem; viram caminho relativo dentro de ext/ (so na
// copia do pacote; o dist/ nao muda). Bytes preservados.
const PREFIXO_EXT = /(?:chrome|moz)-extension:\/\/__MSG_@@extension_id__\//g;
async function listarArquivos(dir) {
  const saidaLista = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const c = join(dir, e.name);
    if (e.isDirectory()) saidaLista.push(...(await listarArquivos(c)));
    else saidaLista.push(c);
  }
  return saidaLista;
}
for (const arq of (await listarArquivos(extDir)).filter((f) => f.endsWith(".css"))) {
  const css = await readFile(arq, "latin1");
  if (!css.match(PREFIXO_EXT)) continue;
  const ate = relative(dirname(arq), extDir).split(sep).join("/");
  await writeFile(arq, css.replace(PREFIXO_EXT, ate === "" ? "" : `${ate}/`), "latin1");
}

// 4b. As paginas da extensao (ext/html) ficam sob /sei/ quando servidas pelo SEI (paineis embutidos no Controle,
// janelas), onde os content scripts da extensao casam. A marca do modulo como 1a <meta> do <head> faz a extensao
// instalada ceder tambem nelas (ali nao ha SEIPRO_MODULO); para as proprias paginas ela nao muda nada.
// Logo apos a marca vem o shim chrome.* (antes de qualquer outro script; deriva a base do proprio src, sem a query).
// ?v<versao>, como o injetor faz no topo: uma versao nova do modulo nao reaproveita o shim antigo do cache.
const dirHtml = join(pacote, "ext", "html");
for (const nome of await readdir(dirHtml)) {
  if (!nome.endsWith(".html")) continue;
  const caminho = join(dirHtml, nome);
  const html = await readFile(caminho, "utf8");
  const m = /<head(\s[^>]*)?>/i.exec(html);
  if (!m) {
    console.error(`ERRO: ext/html/${nome} sem <head>`);
    process.exit(1);
  }
  const fim = m.index + m[0].length;
  await writeFile(caminho, `${html.slice(0, fim)}<meta name="seipro-modulo" content="${versao}"><script src="../../compat/chrome-shim.js?v${encodeURIComponent(versao)}"></script>${html.slice(fim)}`);
}

// 5. Zip (pasta raiz seipro/)
const zip = join(saida, `mod-sei-pro-${versao}.zip`);
await rm(zip, { force: true });
execFileSync("zip", ["-qr", zip, "seipro"], { cwd: saida });

console.log(`modulo-sei ${versao}: ${pacote} (${copiados} arquivos da extensao)\n  ${zip}`);
