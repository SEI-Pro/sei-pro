import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gerarTabela, padraoParaRegex, semArquivos, tabelaParaPhp } from "../src/tabela/gerarTabela";

// padraoParaRegex: descarta esquema e host; '*' vira '.*'; o resto e escapado
assert.equal(
  padraoParaRegex("*://*.br/*controlador.php?acao=procedimento_trabalhar*"),
  "^/.*controlador\\.php\\?acao=procedimento_trabalhar.*$",
);
assert.equal(padraoParaRegex("*://*.br/sei/*"), "^/sei/.*$");
assert.equal(padraoParaRegex("http://localhost/sei/*"), "^/sei/.*$");
assert.equal(padraoParaRegex("*://sip-sei.ans.gov.br/*"), "^/.*$");
assert.equal(padraoParaRegex("*://*.br/a#b/*"), "^/a\\#b/.*$");

// gerarTabela com o manifesto real do dist
const m = JSON.parse(readFileSync("../dist/manifest.json", "utf8"));
type Bloco = { js?: string[]; css?: string[] };
const jquery = "js/lib/jquery-3.4.1.min.js";
const t = gerarTabela(m, { removerJs: [jquery, "js/lib/jquery-ui.min.js"] });
assert.equal(t.length, m.content_scripts.length);
assert.ok(t.every((b) => !b.js.includes(jquery)));
assert.ok(t.every((b) => new Set(b.incluir).size === b.incluir.length));
assert.equal(t[0].runAt, "document_start");
assert.equal(t[1].runAt, "document_idle");
assert.equal(t[0].allFrames, false);
assert.ok(t.some((b) => b.allFrames));

// semArquivos tira init_agente.js e a entrada que fica vazia; preserva o resto e nao muda o original
{
  const antes = JSON.stringify(m);
  const s = semArquivos(m, ["js/init_agente.js"]);
  const arquivos = (x: typeof m) => x.content_scripts.flatMap((b: Bloco) => [...(b.js ?? []), ...(b.css ?? [])]);
  assert.ok(arquivos(m).includes("js/init_agente.js"));
  assert.ok(!arquivos(s).includes("js/init_agente.js"));
  assert.equal(s.content_scripts.length, m.content_scripts.length - 1);
  assert.equal(JSON.stringify(m), antes, "semArquivos nao muda o original");
  assert.equal(s.version, m.version);
  const outros = m.content_scripts.filter((b: Bloco) => !(b.js ?? []).includes("js/init_agente.js"));
  assert.deepEqual(s.content_scripts, outros);
  // bloco com varios arquivos: so os pedidos saem, o bloco fica
  const misto = { content_scripts: [{ js: ["a.js", "b.js"], css: ["c.css"], matches: ["x"] }] };
  const r = semArquivos(misto, ["a.js", "c.css"]);
  assert.deepEqual(r.content_scripts, [{ js: ["b.js"], css: [], matches: ["x"] }]);
  assert.equal(misto.content_scripts[0].js.length, 2);
}

// soComIA: so o bloco do Agente (js/init_agente.js) leva a marca; os outros nao
{
  const ia = gerarTabela(m, { removerJs: [jquery], soComIA: ["js/init_agente.js"] });
  const doAgente = ia.filter((b) => b.js.includes("js/init_agente.js"));
  assert.equal(doAgente.length, 1);
  assert.equal(doAgente[0].soComIA, true);
  assert.ok(ia.filter((b) => !b.js.includes("js/init_agente.js")).every((b) => b.soComIA !== true));
  assert.equal(ia.length, m.content_scripts.length, "o bloco do Agente continua na tabela");
  assert.ok(
    t.every((b) => b.soComIA !== true),
    "sem a opcao, nenhum bloco e marcado",
  );
  const phpIa = tabelaParaPhp(ia, m.version);
  assert.equal(phpIa.split("'so_com_ia'=>true").length - 1, 1, "so um bloco so_com_ia no PHP");
}

// tabelaParaPhp: ASCII puro e PHP valido
const php = tabelaParaPhp(t, m.version);
assert.ok([...php].every((c) => c.charCodeAt(0) < 128));
assert.ok(php.startsWith("<?php return array("));
const arquivo = join(mkdtempSync(join(tmpdir(), "modulo-sei-")), "tabela.php");
writeFileSync(arquivo, php);
const incluir = `include ${JSON.stringify(arquivo)}`;
const total = execFileSync("php", ["-r", `var_export(count((${incluir})["blocos"]));`], { encoding: "utf8" });
assert.equal(total.trim(), String(m.content_scripts.length));
const versao = execFileSync("php", ["-r", `var_export((${incluir})["versao"]);`], { encoding: "utf8" });
assert.equal(versao.trim(), `'${m.version}'`);
