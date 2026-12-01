import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gerarTabela, padraoParaRegex, tabelaParaPhp } from "../src/tabela/gerarTabela";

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
const jquery = "js/lib/jquery-3.4.1.min.js";
const t = gerarTabela(m, { removerJs: [jquery, "js/lib/jquery-ui.min.js"] });
assert.equal(t.length, m.content_scripts.length);
assert.ok(t.every((b) => !b.js.includes(jquery)));
assert.ok(t.every((b) => new Set(b.incluir).size === b.incluir.length));
assert.equal(t[0].runAt, "document_start");
assert.equal(t[1].runAt, "document_idle");
assert.equal(t[0].allFrames, false);
assert.ok(t.some((b) => b.allFrames));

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
