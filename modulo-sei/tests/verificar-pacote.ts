import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const manifestoCaminho = resolve(RAIZ, "..", "dist", "manifest.json");
const versao: string = JSON.parse(readFileSync(manifestoCaminho, "utf8")).version;

// O build roda num diretorio temporario (--saida), sem tocar em modulo-sei/saida.
const saida = mkdtempSync(join(tmpdir(), "seipro-pacote-"));
execFileSync("node", ["--import", "tsx", join(RAIZ, "build.mjs"), "--manifesto", manifestoCaminho, "--saida", saida], {
  cwd: RAIZ,
  stdio: "pipe",
});

const pacote = join(saida, "seipro");
for (const arq of [
  "MdSeiProIntegracao.php",
  "MdSeiProInjetor.php",
  "injecao.php",
  "compat/chrome-shim.js",
  "ext/manifest.json",
  "ext/js/init_all.js",
]) {
  assert.ok(existsSync(join(pacote, arq)), `falta ${arq}`);
}
assert.ok(!existsSync(join(pacote, "ext/background.js")), "background.js nao deve ir no pacote");
assert.ok(!existsSync(join(pacote, "ext/manifest_antaq.json")), "manifest_*.json nao deve ir no pacote");

function listar(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? listar(join(dir, e.name)) : [join(dir, e.name)]));
}
const todos = listar(join(pacote, "ext"));
assert.ok(!todos.some((f) => f.endsWith(".map")), "*.map nao deve ir no pacote");
assert.ok(!todos.some((f) => /\/manifest_[^/]*\.json$/.test(f)), "manifest_*.json nao deve ir no pacote");

// shim: ASCII puro e com o manifesto embutido (traz a versao)
const shim = readFileSync(join(pacote, "compat/chrome-shim.js"));
assert.ok(!shim.some((b) => b > 0x7f), "chrome-shim.js deve ser ASCII");
assert.ok(shim.toString("latin1").includes(versao), "chrome-shim.js deve conter a versao do manifesto");

// php -l em todos os .php do pacote
for (const arq of listar(pacote).filter((f) => f.endsWith(".php"))) {
  execFileSync("php", ["-l", arq], { stdio: "pipe" });
}

// injecao.php devolve a tabela com a versao do manifesto e sem as libs removidas
const json = execFileSync("php", ["-r", `echo json_encode(require '${join(pacote, "injecao.php")}');`]).toString();
const tabela = JSON.parse(json);
assert.equal(tabela.versao, versao);
assert.ok(!json.includes("jquery-3.4.1.min.js"), "jquery deve ser removido da tabela");

// Injetor contra a tabela REAL gerada: a Controle de Processos tem de receber os scripts da extensao
// (regressao: excluir de host concreto virava '^/.*$' e anulava todos os blocos).
const php = `
require ${JSON.stringify(join(pacote, "MdSeiProInjetor.php"))};
$t = require ${JSON.stringify(join(pacote, "injecao.php"))};
$i = new MdSeiProInjetor($t, array('script'=>'/sei/controlador.php',
  'uri'=>'/sei/controlador.php?acao=procedimento_controlar&infra_sistema=100000100&infra_unidade_atual=110000001&infra_hash=abc',
  'cabecalhos'=>array('Content-Type: text/html; charset=iso-8859-1'), 'destino'=>'document'),
  array('versao'=>'x','base'=>'/sei/modulos/seipro/'));
echo $i->processarPedaco('<html><head><title>t</title></head><body></body></html>', PHP_OUTPUT_HANDLER_FINAL);
`;
const saidaHtml = execFileSync("php", ["-r", php]).toString();
for (const js of ["js/init_all.js", "js/init_estilo.js", "js/sei-functions-pro.js"]) {
  assert.ok(saidaHtml.includes(`ext/${js}`), `Controle de Processos sem ${js}`);
}
assert.ok(!saidaHtml.includes("jquery-3.4.1.min.js"));

const zip = join(saida, `mod-sei-pro-${versao}.zip`);
assert.ok(existsSync(zip), "falta o zip");
assert.ok(execFileSync("unzip", ["-l", zip]).toString().includes("seipro/MdSeiProIntegracao.php"));

console.log("verificar-pacote: ok");
