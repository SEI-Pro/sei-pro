/**
 * O legado escrito a mao saiu (o que restava dele esta em ponte-config/, com os testes la). Aqui se confere o que e do
 * manifest e do dist/: os arquivos nao voltam, o manifest nao os cita, e os blocos que dependiam deles seguem cobertos.
 */
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "dist");
const DIST_JS = resolve(DIST, "js");
const texto = readFileSync(resolve(DIST, "manifest.json"), "utf8");
interface Bloco {
  js?: string[];
  css?: string[];
  all_frames?: boolean;
  run_at?: string;
  matches: string[];
  exclude_matches?: string[];
}
const manifest: { content_scripts: Bloco[]; web_accessible_resources: { resources: string[] }[] } = JSON.parse(texto);
const blocos = manifest.content_scripts;

// 1) Apagados: nao existem e nada no manifest os cita.
for (const arq of [
  "js/sei-functions-pro.js",
  "js/init.js",
  "js/init_all.js",
  "js/sei-pro.js",
  "js/sei-pro-arvore.js",
  "js/init_arvore.js",
  "js/init_db.js",
  "js/lib/jquery-3.7.1.min.js",
  "js/lib/jquery-ui.min.js",
  "js/lib/jquery-preservar-plugins-pro.js",
  "js/lib/jmespath.min.js",
  "js/lib/moment.min.js",
  "js/lib/purify.min.js",
  "css/jquery-ui.css",
]) {
  assert.ok(!existsSync(resolve(DIST, arq)), `${arq} deveria ter sido apagado`);
  assert.ok(!texto.includes(`"${arq}"`), `manifest ainda cita ${arq}`);
}
assert.ok(!texto.includes("ui-icons_"), "manifest ainda cita as imagens da jQuery UI");
// Nenhuma opcao ou base de dados entra pela URL (D1).
for (const arq of readdirSync(DIST_JS).filter((f) => f.endsWith(".js"))) {
  const src = readFileSync(resolve(DIST_JS, arq), "utf8");
  for (const termo of ["'set_option'", "'set_database'"]) assert.ok(!src.includes(termo), `${arq}: sobrou ${termo}`);
}

// 2) Os quatro blocos que carregavam o legado seguem com o ponte-config; o PDF so nas listas e no Controle.
const com = (arq: string) => blocos.filter((b) => b.js?.includes(arq));
assert.equal(com("js/ponte-config.js").length, 4, "ponte-config em quatro blocos");
assert.deepEqual(
  com("js/ponte-config.js").map((b) => b.js),
  [
    ["js/ponte-config.js"],
    ["js/ponte-config.js", "js/ponte-config-opcoes.js", "js/init_ferramentaspdf.js", "js/ponte-config-ferramentas.js"],
    ["js/ponte-config.js", "js/ponte-config-opcoes.js", "js/ponte-config-ferramentas.js"],
    ["js/ponte-config.js", "js/ponte-config-opcoes.js"],
  ],
);
assert.ok(com("js/ponte-config.js")[2]!.all_frames, "o bloco do Controle vale em todos os quadros");
assert.equal(com("js/ponte-config.js")[3]!.run_at, "document_end", "o bloco do editor");
const war = manifest.web_accessible_resources.flatMap((w) => w.resources);
for (const arq of ["js/ponte-config-pagina.js", "js/sei-pro-ferramentaspdf.js"]) {
  assert.ok(war.includes(arq), `${arq} fora do web_accessible_resources`);
  assert.ok(existsSync(resolve(DIST, arq)), `falta ${arq}`);
}

// 3) css/sei-slim.css segue injetado por um bloco sem js; o bloco do login so tem o init_pwd.js.
assert.ok(
  blocos.some((b) => b.css?.includes("css/sei-slim.css") && !b.js),
  "manifest: falta o bloco so de css com css/sei-slim.css",
);
assert.deepEqual(
  com("js/init_pwd.js").map((b) => b.js),
  [["js/init_pwd.js"]],
  "manifest: o bloco do login so tem js/init_pwd.js",
);

// 4) O quadro da arvore fica so com o bloco de CSS (o css/sei-pro.css pinta o que o processo/ desenha).
assert.ok(
  blocos.some(
    (b) => b.all_frames && !b.js && b.css?.includes("css/sei-pro.css") && b.matches.some((m) => m.includes("acao=procedimento_visualizar")),
  ),
  "manifest: falta o bloco so de css do quadro da arvore",
);

// 5) Na ANS o SEI responde na raiz (/controlador.php), que o bloco geral do processo/ exclui: bloco proprio.
const doProcesso = com("js/init_processo_arvore.js");
const ans = doProcesso.filter((b) => b.matches.every((m) => m.startsWith("*://sip-sei.ans.gov.br/")));
assert.equal(ans.length, 1, "manifest: falta o bloco do processo/ para a ANS");
assert.deepEqual(
  ans[0]!.matches,
  [
    "*://sip-sei.ans.gov.br/controlador.php?acao=procedimento_trabalhar*",
    "*://sip-sei.ans.gov.br/controlador.php?acao=procedimento_visualizar*",
  ],
  "manifest: a ANS recebe so a janela do processo e o quadro da arvore",
);
assert.ok(ans[0]!.all_frames && ans[0]!.run_at === "document_start" && !ans[0]!.exclude_matches, "manifest: bloco da ANS");
const geral = doProcesso.filter((b) => b !== ans[0]);
assert.ok(geral.length === 1 && geral[0]!.exclude_matches?.includes("*://sip-sei.ans.gov.br/controlador.php*"));

console.log("verificar-legados: ok");
