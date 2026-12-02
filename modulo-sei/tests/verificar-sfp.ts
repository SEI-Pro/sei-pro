/**
 * dist/js/sei-functions-pro.js (escrito a mao, 14 mil linhas) cede ao modulo SEI Pro.
 *
 * Verificacao estrutural, pelo parser do TypeScript (ts.createSourceFile em modo JS):
 *  (a) existe `function sproCedeAoModulo` com texto identico ao de init_all.js;
 *  (b) todo statement de topo com efeito ao carregar (chamada, atribuicao a membro, IIFE, `if` fora do guarda,
 *      inicializador de var/let/const que grava) esta dentro de `if (!sproCedeAoModulo()) { ... }`; ficam soltas
 *      so declaracoes (function/class), var/let/const cujo inicializador apenas LE (lista LEITURAS) e `x = leitura`;
 *  (c) nenhum byte acima de 0x7F (acentos como \uXXXX).
 * O arquivo nao e carregado numa caixa de areia: com 14 mil linhas e centenas de dependencias do SEI, os fakes de
 * verificar-legados.ts nao bastam; o comportamento fica garantido pela estrutura (b) e pelo e2e de convivencia.
 *
 * VERIFICAR_SFP_ARQUIVO=<arquivo.js> roda contra outra copia (ex.: a anterior, para ver o teste falhar).
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIST_JS = resolve(RAIZ, "..", "dist", "js");
const ARQUIVO = process.env.VERIFICAR_SFP_ARQUIVO ?? resolve(DIST_JS, "sei-functions-pro.js");

const bytes = readFileSync(ARQUIVO);
const texto = bytes.toString("utf8");
const sf = ts.createSourceFile("sei-functions-pro.js", texto, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);

function textoDaCede(codigo: string, rotulo: string): string {
  const s = ts.createSourceFile(rotulo, codigo, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  const f = s.statements.find((n) => ts.isFunctionDeclaration(n) && n.name?.text === "sproCedeAoModulo");
  assert.ok(f, `${rotulo}: sem function sproCedeAoModulo`);
  return f.getText(s);
}

// (a)
const modelo = textoDaCede(readFileSync(resolve(DIST_JS, "init_all.js"), "utf8"), "init_all.js");
assert.equal(textoDaCede(texto, "sei-functions-pro.js"), modelo, "sproCedeAoModulo difere da de init_all.js");

// (b)
function ehGuarda(n: ts.Statement): boolean {
  if (!ts.isIfStatement(n) || n.elseStatement) return false;
  const c = n.expression;
  return (
    ts.isPrefixUnaryExpression(c) &&
    c.operator === ts.SyntaxKind.ExclamationToken &&
    ts.isCallExpression(c.operand) &&
    ts.isIdentifier(c.operand.expression) &&
    c.operand.expression.text === "sproCedeAoModulo" &&
    c.operand.arguments.length === 0 &&
    ts.isBlock(n.thenStatement)
  );
}

/**
 * Chamadas que so LEEM (DOM, storage, string): permitidas em inicializador de var/let/const e em atribuicao de topo.
 * Conferidas uma a uma em dist/js/sei-functions-pro.js; quem grava (getIsNewSEI grava em optionsPro, setSeiVersionPro)
 * nao esta aqui e precisa de guarda.
 */
const LEITURAS = new Set([
  "$",
  "split",
  "attr",
  "text",
  "trim",
  "find",
  "val",
  "eq",
  "getSeiVersionPro",
  "compareVersionNumbers",
  "getParamsUrlPro",
  "getNameSpaceSessionPro",
  "getLoginSEIPro",
  "localStorageRestorePro",
]);
/**
 * `new function () { ... }` (ex.: CSSJSON): o corpo roda ao carregar. So passa se toda chamada fora de funcoes aninhadas
 * estiver guardada por `sproCedeAoModulo() || chamada()` (CSSJSON.init escreve em String.prototype).
 */
function construtorSemEfeito(e: ts.NewExpression): boolean {
  if (!ts.isFunctionExpression(e.expression) || (e.arguments?.length ?? 0) > 0) return false;
  let ok = true;
  const visita = (n: ts.Node, guardada: boolean): void => {
    if (!ok) return;
    if (ts.isFunctionExpression(n) || ts.isArrowFunction(n) || ts.isFunctionDeclaration(n)) return;
    if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.BarBarToken) {
      const esq = n.left;
      if (ts.isCallExpression(esq) && nomeDoCallee(esq.expression) === "sproCedeAoModulo") {
        visita(esq, false);
        visita(n.right, true);
        return;
      }
    }
    if (ts.isCallExpression(n) && !guardada && nomeDoCallee(n.expression) !== "sproCedeAoModulo") ok = false;
    if (ts.isNewExpression(n) && !guardada) ok = false;
    ts.forEachChild(n, (f) => visita(f, guardada));
  };
  visita(e.expression.body, false);
  return ok;
}

/** inicializadores de IIFE que so montam um objeto local (conferidos) */
const MONTAGENS = new Set(["SEIPRO_PURIFY_FRAGMENTO"]);

function nomeDoCallee(c: ts.Expression): string {
  if (ts.isIdentifier(c)) return c.text;
  if (ts.isPropertyAccessExpression(c)) return c.name.text;
  return "?";
}

/** true se a expressao nao tem efeito: so literais, leituras da lista, operadores e funcoes apenas declaradas */
function semEfeito(e: ts.Node | undefined): boolean {
  if (!e) return true;
  if (ts.isFunctionExpression(e) || ts.isArrowFunction(e) || ts.isClassExpression(e)) return true;
  if (ts.isCallExpression(e)) {
    if (!LEITURAS.has(nomeDoCallee(e.expression))) return false;
    const alvo = ts.isPropertyAccessExpression(e.expression) ? e.expression.expression : undefined;
    return semEfeito(alvo) && e.arguments.every((a) => semEfeito(a));
  }
  if (ts.isNewExpression(e)) return construtorSemEfeito(e);
  if (ts.isConditionalExpression(e) && ts.isCallExpression(e.condition) && nomeDoCallee(e.condition.expression) === "sproCedeAoModulo") {
    // `sproCedeAoModulo() ? valorInerte : chamadaQueGrava()`: a chamada so roda quando a copia nao cede
    return semEfeito(e.whenTrue);
  }
  if (
    ts.isBinaryExpression(e) &&
    e.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
    e.operatorToken.kind <= ts.SyntaxKind.LastAssignment
  ) {
    return false;
  }
  if (ts.isPostfixUnaryExpression(e) || ts.isDeleteExpression(e)) return false;
  let ok = true;
  ts.forEachChild(e, (f) => {
    if (ok && !semEfeito(f)) ok = false;
  });
  return ok;
}

function inicializadorSeguro(d: ts.VariableDeclaration): boolean {
  return (ts.isIdentifier(d.name) && MONTAGENS.has(d.name.text)) || semEfeito(d.initializer);
}

/** `x = <leitura>;` com x identificador: so repassa uma leitura para uma variavel de topo */
function atribuicaoLocal(n: ts.Statement): boolean {
  return (
    ts.isExpressionStatement(n) &&
    ts.isBinaryExpression(n.expression) &&
    n.expression.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
    ts.isIdentifier(n.expression.left) &&
    semEfeito(n.expression.right)
  );
}

const soltos: string[] = [];
let guardas = 0;
for (const n of sf.statements) {
  if (ts.isFunctionDeclaration(n) || ts.isClassDeclaration(n) || ts.isEmptyStatement(n)) continue;
  if (ts.isVariableStatement(n) && n.declarationList.declarations.every(inicializadorSeguro)) continue;
  if (atribuicaoLocal(n)) continue;
  if (ehGuarda(n)) {
    guardas++;
    continue;
  }
  const { line } = sf.getLineAndCharacterOfPosition(n.getStart(sf));
  soltos.push(`linha ${line + 1}: ${n.getText(sf).split("\n")[0].slice(0, 90)}`);
}
assert.deepEqual(soltos, [], `statements de topo com efeito fora de if (!sproCedeAoModulo()):\n  ${soltos.join("\n  ")}`);
assert.ok(guardas > 0, "nenhum guarda encontrado");

// (c)
// O arquivo ja trazia 381 bytes nao ASCII antes desta mudanca (comentarios, uma regex e tres mensagens de console):
// o teto abaixo impede acrescentar mais (a ferramenta de edicao converte \uXXXX em UTF-8 sem avisar), e as linhas que
// mencionam o guarda tem de ser ASCII puro.
const NAO_ASCII_ANTES = 381;
const qtdNaoAscii = bytes.reduce((s, b) => s + (b > 0x7f ? 1 : 0), 0);
assert.ok(qtdNaoAscii <= NAO_ASCII_ANTES, `bytes nao ASCII subiram de ${NAO_ASCII_ANTES} para ${qtdNaoAscii}: use \\uXXXX`);
const guardaNaoAscii = texto.split("\n").filter((l) => l.includes("sproCedeAoModulo") && [...l].some((c) => c.charCodeAt(0) > 0x7f));
assert.deepEqual(guardaNaoAscii, [], "linha do guarda com caractere nao ASCII");

console.log(`verificar-sfp: ok (${guardas} guardas, ${sf.statements.length} statements de topo)`);
