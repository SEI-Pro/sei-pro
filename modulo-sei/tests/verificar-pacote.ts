import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const manifestoCaminho = resolve(RAIZ, "..", "dist", "manifest.json");
const versao: string = JSON.parse(readFileSync(manifestoCaminho, "utf8")).version;

// O build roda num diretorio temporario (--saida), sem tocar em modulo-sei/saida; apagado no fim (passe ou falhe:
// cada rodada deixava ~55 MB).
const saida = mkdtempSync(join(tmpdir(), "seipro-pacote-"));
const pararNoFim: Array<() => void> = [];
process.on("exit", () => {
  for (const f of pararNoFim) f();
  rmSync(saida, { recursive: true, force: true });
});
execFileSync("node", ["--import", "tsx", join(RAIZ, "build.mjs"), "--manifesto", manifestoCaminho, "--saida", saida], {
  cwd: RAIZ,
  stdio: "pipe",
});

const pacote = join(saida, "seipro");
for (const arq of [
  "MdSeiProIntegracao.php",
  "MdSeiProInjetor.php",
  "MdSeiProIA.php",
  "ia.php",
  "injecao.php",
  "compat/chrome-shim.js",
  "ext/manifest.json",
  "ext/js/ponte-config.js",
  "ext/js/ponte-config-opcoes.js",
  "ext/js/ponte-config-ferramentas.js",
  "ext/js/ponte-config-pagina.js",
  "ext/js/sei-pro-ferramentaspdf.js",
]) {
  assert.ok(existsSync(join(pacote, arq)), `falta ${arq}`);
}
// O corte do legado (plano 7): nem os arquivos escritos a mao nem o jQuery e as bibliotecas que so eles usavam.
const APAGADOS = [
  "js/sei-functions-pro.js",
  "js/init.js",
  "js/init_all.js",
  "js/sei-pro.js",
  "js/lib/jquery-3.7.1.min.js",
  "js/lib/jquery-ui.min.js",
  "js/lib/jquery-preservar-plugins-pro.js",
  "js/lib/jmespath.min.js",
  "js/lib/moment.min.js",
  "js/lib/purify.min.js",
  "css/jquery-ui.css",
  "css/images/ui-icons_444444_256x240.png",
];
for (const arq of APAGADOS) assert.ok(!existsSync(join(pacote, "ext", arq)), `${arq} nao deveria ir no pacote`);
{
  const manifesto = readFileSync(manifestoCaminho, "utf8");
  for (const arq of APAGADOS) assert.ok(!manifesto.includes(`"${arq}"`), `manifest ainda cita ${arq}`);
}
assert.ok(!existsSync(join(pacote, "ext/background.js")), "background.js nao deve ir no pacote");

function listar(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? listar(join(dir, e.name)) : [join(dir, e.name)]));
}
const todos = listar(join(pacote, "ext"));
assert.ok(!todos.some((f) => f.endsWith(".map")), "*.map nao deve ir no pacote");
assert.ok(!todos.some((f) => /\/manifest_[^/]*\.json$/.test(f)), "manifest_*.json nao deve ir no pacote");
for (const f of todos) {
  const rel = relative(join(pacote, "ext"), f);
  assert.ok(!rel.split("/").some((p) => p.startsWith(".")), `dotfile no pacote: ${rel}`);
  assert.ok(!/(^|\/)jsconfig\.json$/.test(rel) && !/\.php$/.test(rel), `arquivo de desenvolvimento/servidor no pacote: ${rel}`);
}

// CSS: nada de chrome-extension:// nem moz-extension:// (no modulo os esquemas nao existem); os alvos reescritos
// existem dentro de ext/.
const PREFIXO_EXT = "chrome-extension://__MSG_@@extension_id__/";
const PREFIXOS = /(?:chrome|moz)-extension:\/\/__MSG_@@extension_id__\//g;
let reescritos = 0;
for (const f of todos.filter((x) => x.endsWith(".css"))) {
  const css = readFileSync(f, "latin1");
  assert.ok(!/(chrome|moz)-extension:\/\//.test(css), `${relative(pacote, f)}: sobrou chrome-/moz-extension://`);
  const rel = relative(join(pacote, "ext"), f);
  const original = readFileSync(resolve(RAIZ, "..", "dist", rel), "latin1");
  for (const m of original.matchAll(/(?:chrome|moz)-extension:\/\/__MSG_@@extension_id__\/([^"')?#]+)/g)) {
    assert.ok(existsSync(join(pacote, "ext", m[1])), `${rel}: alvo ${m[1]} nao esta no pacote`);
    reescritos++;
  }
  assert.equal(css, original.replace(PREFIXOS, "../"), `${rel}: so o prefixo deveria mudar`);
}
assert.ok(reescritos >= 60, `poucos url() reescritos no CSS (${reescritos})`);
assert.ok(
  readFileSync(resolve(RAIZ, "..", "dist", "css", "sei-slim.css"), "latin1").includes(PREFIXO_EXT),
  "dist/css nao pode ser alterado",
);

// Paginas da extensao servidas pelo SEI (ext/html, sob /sei/, onde os content scripts da extensao casam): a marca
// do modulo como 1a <meta> do <head>, para a extensao instalada ceder tambem nelas. O dist/ nao muda.
const paginas = readdirSync(join(pacote, "ext", "html")).filter((n) => n.endsWith(".html"));
assert.ok(paginas.includes("favoritos.html") && paginas.length > 5, "ext/html sem as paginas da extensao");
for (const nome of paginas) {
  const html = readFileSync(join(pacote, "ext", "html", nome), "utf8");
  assert.match(
    html,
    new RegExp(`<head(\\s[^>]*)?><meta name="seipro-modulo" content="${versao.replace(/\./g, "\\.")}">`, "i"),
    `${nome}: sem a marca`,
  );
  assert.equal(html.split('name="seipro-modulo"').length, 2, `${nome}: marca repetida`);
  const original = readFileSync(resolve(RAIZ, "..", "dist", "html", nome), "utf8");
  assert.ok(!original.includes("seipro-modulo"), `dist/html/${nome} nao pode ser alterado`);
  // versionado como o do topo (o injetor poe ?v<versao>): sem isso o cache do navegador guardava o shim antigo
  const TAG_SHIM = `<script src="../../compat/chrome-shim.js?v${versao}"></script>`;
  assert.ok(html.includes(`content="${versao}">${TAG_SHIM}`), `${nome}: shim deve vir logo apos a marca`);
  assert.equal(html.split("chrome-shim.js").length, 2, `${nome}: shim repetido`);
  const primeiroScript = html.search(/<script/i);
  assert.equal(primeiroScript, html.indexOf(TAG_SHIM), `${nome}: outro <script> antes do shim`);
  assert.equal(html.replace(/<meta name="seipro-modulo"[^>]*>/, "").replace(TAG_SHIM, ""), original, `${nome}: resto da pagina alterado`);
}
assert.ok(paginas.includes("agente.html"), "ext/html/agente.html deve continuar no pacote");
assert.ok(existsSync(join(pacote, "compat", "chrome-shim.js")), "o shim apontado pelas paginas existe");

// shim: ASCII puro e com o manifesto embutido (traz a versao)
const shim = readFileSync(join(pacote, "compat/chrome-shim.js"));
assert.ok(!shim.some((b) => b > 0x7f), "chrome-shim.js deve ser ASCII");
assert.ok(shim.toString("latin1").includes(versao), "chrome-shim.js deve conter a versao do manifesto");
assert.ok(
  // uma unica ocorrencia: a constante do filtro em execucao (instalar.ts); o manifesto embutido nao traz nenhuma
  shim.toString("latin1").split("init_agente").length - 1 === 1,
  "manifesto embutido no chrome-shim.js nunca lista init_agente.js (a gaveta nao tem aba Agente)",
);
assert.ok(shim.toString("latin1").includes("ponte-config.js"), "manifesto embutido ainda traz os demais scripts");
assert.ok(
  readFileSync(join(pacote, "ext", "manifest.json"), "utf8").includes("init_agente.js"),
  "ext/manifest.json copiado continua o original",
);
assert.ok(existsSync(join(pacote, "ext", "js", "init_agente.js")), "init_agente.js continua no pacote (so vem na tabela com IA)");

// php -l em todos os .php do pacote
for (const arq of listar(pacote).filter((f) => f.endsWith(".php"))) {
  execFileSync("php", ["-l", arq], { stdio: "pipe" });
  // O SEI roda em ISO-8859-1: os .php do pacote sao ASCII puro (UTF-8 so por escapes "\xC3\xA3").
  const i = readFileSync(arq).findIndex((b) => b > 0x7f);
  assert.ok(i < 0, `${relative(pacote, arq)}: byte nao-ASCII na posicao ${i}`);
}

// injecao.php devolve a tabela com a versao do manifesto e sem as libs removidas
const json = execFileSync("php", ["-r", `echo json_encode(require '${join(pacote, "injecao.php")}');`]).toString();
const tabela = JSON.parse(json);
assert.equal(tabela.versao, versao);
assert.ok(!/jquery/i.test(json), "nenhum jQuery na tabela");
{
  type B = { js: string[]; so_com_ia?: boolean };
  const doAgente = tabela.blocos.filter((b: B) => b.js.includes("js/init_agente.js"));
  assert.equal(doAgente.length, 1, "injecao.php traz o bloco do Agente");
  assert.equal(doAgente[0].so_com_ia, true, "bloco do Agente marcado so_com_ia");
  assert.ok(
    tabela.blocos.filter((b: B) => !b.js.includes("js/init_agente.js")).every((b: B) => !b.so_com_ia),
    "so o bloco do Agente e so_com_ia",
  );
}
assert.ok(json.includes("ponte-config.js"), "injecao.php ainda traz os demais scripts");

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
for (const js of ["js/ponte-config.js", "js/init_estilo.js", "js/ponte-config-ferramentas.js"]) {
  assert.ok(saidaHtml.includes(`ext/${js}`), `Controle de Processos sem ${js}`);
}
assert.ok(!/jquery/i.test(saidaHtml));

// As opcoes (perfil e chave do Atividades no localStorage) so onde o init.js rodava, tambem sob o modulo: o manifest
// embutido na tabela e o que decide. Numa pagina qualquer de /sei/ entra a base, nao as opcoes.
{
  const receber = (uri: string) =>
    execFileSync("php", ["-r", php.replace(/'uri'=>'[^']*'/, `'uri'=>'${uri}'`)]).toString();
  assert.ok(saidaHtml.includes("ext/js/ponte-config-opcoes.js"), "Controle de Processos sem as opcoes");
  assert.ok(receber("/sei/controlador.php?acao=editor_montar&infra_hash=abc").includes("ext/js/ponte-config-opcoes.js"));
  const qualquer = receber("/sei/controlador.php?acao=usuario_externo_listar&infra_hash=abc");
  assert.ok(qualquer.includes("ext/js/ponte-config.js"));
  assert.ok(!qualquer.includes("ponte-config-opcoes.js"), "pagina qualquer recebeu as opcoes");
}

// Classe de integracao com stubs minimos do SEI. Cenarios: injecao.php ausente (sem fatal),
// CLI (sem buffer) e web em controlador.php (com buffer).
const pre = `
abstract class SeiIntegracao {}
class InfraLog { public static $ERRO = 'E'; }
class LogSEI { public static $n = 0; public static function getInstance() { return new LogSEI(); } public function gravar($m, $n) { self::$n++; } }
class ConfiguracaoSEI { public static function getInstance() { return new ConfiguracaoSEI(); } public function getValor($g, $c = null, $e = true, $p = null) { return $p; } }
`;
function rodarPhp(dir: string, corpo: string): string {
  const codigo = `${pre}\nrequire ${JSON.stringify(join(dir, "MdSeiProIntegracao.php"))};\n${corpo}`;
  return execFileSync("php", ["-r", codigo]).toString();
}
const semTabela = join(saida, "sem-tabela");
execFileSync("cp", ["-R", pacote, semTabela]);
execFileSync("rm", [join(semTabela, "injecao.php")]);
const r1 = rodarPhp(
  semTabela,
  `$m = new MdSeiProIntegracao(); echo $m->getVersao(), '|', $m->getNome(); $_SERVER['SCRIPT_NAME']='/sei/controlador.php'; $m->inicializar('5.0.0'); $m->getVersao(); echo '|', ob_get_level(), '|', LogSEI::$n;`,
);
// O registro da falha so acontece em pagina web do controlador (cenarios HTTP abaixo); getVersao e CLI nao gravam.
assert.equal(r1, "0|SEI Pro|0|0", "injecao.php ausente: sem fatal, sem buffer, sem log fora da pagina web");
const semInjetor = join(saida, "sem-injetor");
execFileSync("cp", ["-R", pacote, semInjetor]);
execFileSync("rm", [join(semInjetor, "MdSeiProInjetor.php")]);
const r1b = rodarPhp(semInjetor, `$m = new MdSeiProIntegracao(); echo $m->getVersao(), '|', class_exists('MdSeiProInjetor') ? 's' : 'n';`);
assert.equal(r1b, `${versao}|n`, "MdSeiProInjetor.php ausente: carregar a integracao nao e fatal");
const r2 = rodarPhp(pacote, `$m = new MdSeiProIntegracao(); $m->inicializar('5.0.0'); echo ob_get_level(), '|', $m->getVersao();`);
assert.equal(r2, "0|" + versao, "CLI: nao registra buffer");
const r3 = rodarPhp(
  pacote,
  `$_SERVER['SCRIPT_NAME']='/sei/controlador.php'; $m = new MdSeiProIntegracao(); $m->inicializar('5.0.0'); echo ob_get_level();`,
);
// php -r e CLI: PHP_SAPI === 'cli' impede o buffer em qualquer cenario
assert.equal(r3, "0", "CLI nunca registra buffer, mesmo em controlador.php");

// Acesso direto ao arquivo (sem o SEI): nao pode ser fatal.
const direto = execFileSync("php", [
  "-r",
  `require ${JSON.stringify(join(pacote, "MdSeiProIntegracao.php"))}; echo class_exists('MdSeiProIntegracao') ? 'classe' : 'inerte';`,
]).toString();
assert.equal(direto, "inerte", "sem SeiIntegracao o arquivo fica inerte");

// Pagina web de verdade (servidor embutido do PHP: PHP_SAPI 'cli-server', nao 'cli'), com os stubs do SEI. O
// roteador carrega a integracao da pasta ?p=, chama inicializar() e imprime uma pagina HTML; o LogSEI vai a um arquivo.
const web = join(saida, "web");
mkdirSync(join(web, "tmp"), { recursive: true });
const arqLog = join(web, "log.txt");
writeFileSync(arqLog, "");
writeFileSync(
  join(web, "roteador.php"),
  `<?php
abstract class SeiIntegracao {}
class InfraLog { public static $ERRO = 'E'; }
class LogSEI { public static function getInstance() { return new LogSEI(); } public function gravar($m, $n) { file_put_contents(${JSON.stringify(arqLog)}, $m . "\n", FILE_APPEND); } }
class ConfiguracaoSEI { public static function getInstance() { return new ConfiguracaoSEI(); } public function getValor($g, $c = null, $e = true, $p = null) { return $p; } }
$_SERVER['SCRIPT_NAME'] = isset($_GET['s']) ? $_GET['s'] : '/sei/controlador.php';
require ${JSON.stringify(saida)} . '/' . basename($_GET['p']) . '/MdSeiProIntegracao.php';
$m = new MdSeiProIntegracao();
if (isset($_GET['v'])) { echo 'versao=' . $m->getVersao(); return; }
$m->inicializar(isset($_GET['sv']) ? $_GET['sv'] : '5.0.0');
header('Content-Type: text/html; charset=iso-8859-1');
if (isset($_GET['h'])) { echo '<html><head><style>'; for ($i = 0; $i < (int) $_GET['h']; $i += 50) { echo str_repeat('a', 50 * 1024); } echo '</style></head><body>ok</body></html>'; return; }
echo '<html><head><title>t</title></head><body>ok</body></html>';
`,
);
const porta = 20000 + Math.floor(Math.random() * 20000);
const servidor = spawn("php", ["-S", `127.0.0.1:${porta}`, join(web, "roteador.php")], {
  cwd: web,
  env: { ...process.env, TMPDIR: join(web, "tmp") },
  stdio: "ignore",
});
// unref: o processo filho nao segura o node vivo; o kill no fim (ou na falha) derruba o servidor.
servidor.unref();
pararNoFim.push(() => servidor.kill());
function pedir(consulta: string, cabecalhos: string[] = []): string {
  const args = ["-s", "--max-time", "5"];
  for (const c of cabecalhos) args.push("-H", c);
  return execFileSync("curl", [...args, `http://127.0.0.1:${porta}/sei/controlador.php?${consulta}`]).toString("latin1");
}
const pausa = new Int32Array(new SharedArrayBuffer(4));
for (let i = 0; ; i++) {
  try {
    if (pedir("p=seipro&v=1").startsWith("versao=")) break;
  } catch {
    // servidor ainda subindo
  }
  assert.ok(i < 50, "servidor embutido do PHP nao subiu");
  Atomics.wait(pausa, 0, 0, 100);
}
const linhasLog = () => readFileSync(arqLog, "utf8").split("\n").filter(Boolean);
// navegacao: injeta (caminho web positivo do inicializar)
assert.match(
  pedir("p=seipro", ["Sec-Fetch-Mode: navigate", "Sec-Fetch-Dest: document"]),
  /<head><meta name="seipro-modulo"/,
  "web: navegacao injeta",
);
assert.match(pedir("p=seipro"), /<head><meta name="seipro-modulo"/, "web: sem Sec-Fetch-* (HTTP) injeta");
// versao do SEI: do 3.0 em diante injeta (SEI 3.1.7 testado); antes do 3.0 (sem modulos) a pagina sai intacta
assert.match(pedir("p=seipro&sv=3.1.0"), /<head><meta name="seipro-modulo"/, "web: SEI 3.1 injeta");
assert.match(pedir("p=seipro&sv=4.0.0"), /<head><meta name="seipro-modulo"/, "web: SEI 4.0 injeta");
assert.equal(pedir("p=seipro&sv=2.6.0"), "<html><head><title>t</title></head><body>ok</body></html>", "web: SEI 2.6 nao injeta");
// XHR/fetch ao controlador.php: Sec-Fetch-Mode chega ao injetor e a resposta sai intacta
const intacta = "<html><head><title>t</title></head><body>ok</body></html>";
assert.equal(pedir("p=seipro", ["Sec-Fetch-Mode: cors", "Sec-Fetch-Dest: empty"]), intacta, "web: fetch nao injeta");
assert.equal(pedir("p=seipro", ["Sec-Fetch-Mode: same-origin"]), intacta, "web: XHR nao injeta");
assert.deepEqual(linhasLog(), [], "web: modulo saudavel nao grava log");
// injecao.php ausente: getVersao fora do controlador nao grava; no controlador, um registro so em varias paginas
assert.equal(pedir("p=sem-tabela&v=1&s=/sei/outro.php"), "versao=0");
assert.deepEqual(linhasLog(), [], "web: getVersao fora do controlador nao grava log");
for (let i = 0; i < 3; i++) assert.equal(pedir("p=sem-tabela"), intacta, "web: sem tabela, pagina intacta");
assert.deepEqual(linhasLog(), ["SEIPRO{tabela}: injecao.php ausente"], "web: sem tabela, um registro por intervalo (nao por pagina)");
// MdSeiProInjetor.php ausente: sem fatal, pagina intacta, registro (a marca do intervalo expira: apagada aqui)
rmSync(join(web, "tmp", "seipro-modulo-falha.marca"));
assert.equal(pedir("p=sem-injetor"), intacta, "web: sem injetor, pagina intacta e sem fatal");
assert.equal(pedir("p=sem-injetor"), intacta);
assert.deepEqual(
  linhasLog(),
  ["SEIPRO{tabela}: injecao.php ausente", "SEIPRO{injetor}: MdSeiProInjetor.php ausente"],
  "web: sem injetor, um registro",
);
// head de 100 KB cabe no limite: injeta e nao registra; head de 600 KB: pagina intacta e um registro por intervalo
const antesLimite = linhasLog().length;
assert.match(pedir("p=seipro&h=100"), /<head><meta name="seipro-modulo"/, "web: head de 100 KB injeta");
assert.equal(linhasLog().length, antesLimite, "web: head de 100 KB nao grava log");
for (let i = 0; i < 2; i++) {
  const grande = pedir("p=seipro&h=600");
  assert.ok(!grande.includes("seipro-modulo"), "web: head de 600 KB sai sem injecao");
  assert.ok(grande.endsWith("</style></head><body>ok</body></html>") && grande.length > 600 * 1024, "web: head de 600 KB sai intacto");
}
const novas = linhasLog().slice(antesLimite);
assert.equal(novas.length, 1, "web: desistencia por limite registrada uma vez por intervalo");
assert.match(
  novas[0],
  /^SEIPRO\{injetor\}: sem <\/head> nos primeiros 512 KB; pagina sem SEI Pro \(\/sei\/controlador\.php\?p=seipro&h=600\)$/,
  "web: mensagem da desistencia traz a URI",
);
servidor.kill();

const zip = join(saida, `mod-sei-pro-${versao}.zip`);
assert.ok(existsSync(zip), "falta o zip");
assert.ok(execFileSync("unzip", ["-l", zip]).toString().includes("seipro/MdSeiProIntegracao.php"));

// Fonte de teste: dist/ num repositorio git com lixo local e arquivos que nunca vao ao pacote. So o versionado
// (menos as exclusoes) chega a ext/.
{
  const fx = mkdtempSync(join(saida, "fixture-"));
  const d = join(fx, "dist");
  const arquivos: Record<string, string> = {
    "manifest.json": JSON.stringify({
      manifest_version: 3,
      name: "x",
      version: "1.2.3",
      content_scripts: [{ matches: ["*://*/sei/*"], js: ["js/a.js"], css: ["css/a.css"], run_at: "document_idle" }],
    }),
    "background.js": "//sw",
    "js/a.js": "//a",
    "js/a.js.map": "{}",
    "js/x.php": "<?php",
    "css/a.css": `@font-face{src:url("${PREFIXO_EXT}webfonts/f.woff2")}@supports (-moz-appearance:none){a{content:url("moz-extension://__MSG_@@extension_id__/webfonts/f.woff2")}}`,
    "webfonts/f.woff2": "w",
    "html/p.html": "<html><head><title>p</title></head><body></body></html>",
    "manifest_x.json": "{}",
    "jsconfig.json": "{}",
    ".htaccess": "Options +Indexes",
    ".vscode/settings.json": "{}",
  };
  for (const [rel, conteudo] of Object.entries(arquivos)) {
    mkdirSync(dirname(join(d, rel)), { recursive: true });
    writeFileSync(join(d, rel), conteudo);
  }
  execFileSync("git", ["init", "-q", fx]);
  execFileSync("git", ["-C", fx, "add", "-f", "--", ...Object.keys(arquivos).map((r) => `dist/${r}`)]);
  // nao versionados (lixo local)
  writeFileSync(join(d, "nao-versionado.js"), "//x");
  writeFileSync(join(d, ".DS_Store"), "x");
  writeFileSync(join(d, "js", "local.js"), "//x");
  const saidaFx = join(fx, "saida");
  execFileSync("node", ["--import", "tsx", join(RAIZ, "build.mjs"), "--manifesto", join(d, "manifest.json"), "--saida", saidaFx], {
    cwd: RAIZ,
    stdio: "pipe",
  });
  const ext = join(saidaFx, "seipro", "ext");
  const presentes = listar(ext)
    .map((f) => relative(ext, f))
    .sort();
  assert.deepEqual(
    presentes,
    ["css/a.css", "html/p.html", "js/a.js", "manifest.json", "webfonts/f.woff2"],
    "fonte de teste: so o versionado e permitido chega a ext/",
  );
  assert.equal(
    readFileSync(join(ext, "css/a.css"), "utf8"),
    '@font-face{src:url("../webfonts/f.woff2")}@supports (-moz-appearance:none){a{content:url("../webfonts/f.woff2")}}',
    "fonte de teste: CSS reescrito",
  );
  // fora de um repositorio git o build recusa (nao ha como saber o que e versionado)
  const solto = join(saida, "solto");
  execFileSync("cp", ["-R", d, solto]);
  rmSync(join(fx, ".git"), { recursive: true, force: true });
  let falhou = false;
  try {
    execFileSync(
      "node",
      ["--import", "tsx", join(RAIZ, "build.mjs"), "--manifesto", join(solto, "manifest.json"), "--saida", join(fx, "s2")],
      {
        cwd: RAIZ,
        stdio: "pipe",
      },
    );
  } catch {
    falhou = true;
  }
  assert.ok(falhou, "dist fora de repositorio git: o build deveria recusar");
}

console.log("verificar-pacote: ok");
