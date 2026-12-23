/**
 * O editor nao depende mais do legado: nenhum fonte de `editor/src` cita (identificador ou texto) um nome declarado no
 * topo do `sei-functions-pro.js` ou do `sei-pro.js`. Os comentarios ficam de fora (o parser os descarta).
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "acorn";
import ts from "typescript";
import { checar, igual, secao } from "./util";

const SRC = fileURLToPath(new URL("../src", import.meta.url));
const LEGADOS = ["sei-functions-pro.js", "sei-pro.js"].map((n) => fileURLToPath(new URL(`../../dist/js/${n}`, import.meta.url)));

/** Excecoes: nome -> por que o editor pode cita-lo. */
const EXCECOES: Record<string, string> = {
  loadGoogleDocs: "importar do Google Docs ainda e do legado; chamado so no clique, se existir",
  checkLoadFileRobot: "o editor de imagem do legado; chamado so no clique, se existir",
  dadosProcessoPro: "global escrito pelo proprio editor; o legado so adota o que ja existe",
  isNewSEI: "chave do optionsPro no localStorage, nao o global",
  infraFormatarTamanhoBytes: "funcao do SEI: o nucleo poe um stub quando ela falta (SEI 5)",
};

function declarados(): Set<string> {
  const nomes = new Set<string>();
  for (const arquivo of LEGADOS) {
    const fonte = readFileSync(arquivo, "utf8");
    for (const no of parse(fonte, { ecmaVersion: "latest" }).body) {
      if (no.type === "FunctionDeclaration") nomes.add(no.id.name);
      if (no.type === "VariableDeclaration") for (const d of no.declarations) if (d.id.type === "Identifier") nomes.add(d.id.name);
    }
    for (const m of fonte.matchAll(/\bwindow\.([A-Za-z_$][\w$]*)\s*=[^=]/g)) nomes.add(m[1] ?? "");
  }
  return nomes;
}

function arquivos(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? arquivos(join(dir, e.name)) : e.name.endsWith(".ts") ? [join(dir, e.name)] : [],
  );
}

export function verificarSemLegado(): void {
  secao("sem leituras de nomes do legado");
  const nomes = declarados();
  checar("a lista do legado foi lida", nomes.has("checkConfigValue"));
  const achados = new Set<string>();
  for (const arquivo of arquivos(SRC)) {
    const fonte = ts.createSourceFile(arquivo, readFileSync(arquivo, "utf8"), ts.ScriptTarget.Latest, true);
    const visitar = (no: ts.Node): void => {
      const nome = ts.isIdentifier(no) || ts.isStringLiteralLike(no) ? no.text : null;
      if (nome !== null && nomes.has(nome) && !(nome in EXCECOES)) achados.add(`${relative(SRC, arquivo)} ${nome}`);
      ts.forEachChild(no, visitar);
    };
    visitar(fonte);
  }
  igual("nenhum fonte de editor/src cita nome declarado no legado", [...achados].sort(), []);
}
