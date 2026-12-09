/**
 * Fim das dependencias do monolito: nenhum arquivo de `editor/src` le `w.<nome>`, `win.<nome>` ou `window.<nome>` de
 * um nome declarado no topo de `dist/js/sei-pro-editor.js`. A lista (`legado-nomes-monolito.json`) foi congelada por
 * `gerar-legado-nomes-monolito.ts`, para o teste continuar valendo depois que o monolito for apagado (Task 11).
 * Excecoes: os nomes de compat que o proprio nucleo define (D4), lidos por `sei-functions-pro.js`.
 */
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { REF_LEGADO_PADRAO } from "./fonte-legado";
import { checar, igual, secao } from "./util";

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, "../src");

const NOMES_DO_MONOLITO: string[] = JSON.parse(readFileSync(join(aqui, "legado-nomes-monolito.json"), "utf8"));
/** Compat definido pelo nucleo (D4): `window.oEditor` e `window.idEditor`. */
const COMPAT_DO_NUCLEO = ["oEditor", "idEditor"];

function arquivos(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? arquivos(join(dir, e.name)) : e.name.endsWith(".ts") ? [join(dir, e.name)] : [],
  );
}

/** Leituras proibidas: `<chave>: arquivo:linha w.nome`. */
export function leiturasDeGlobaisDoMonolito(): string[] {
  const proibidos = NOMES_DO_MONOLITO.filter((n) => !COMPAT_DO_NUCLEO.includes(n));
  const re = new RegExp(`\\b(?:w|win|window)\\.(${proibidos.join("|")})\\b`, "g");
  const achados: string[] = [];
  for (const arquivo of arquivos(raiz)) {
    const linhas = readFileSync(arquivo, "utf8").split("\n");
    linhas.forEach((linha, i) => {
      if (/^\s*(\/\/|\*|\/\*)/.test(linha)) return; // comentario
      for (const m of linha.matchAll(re)) achados.push(`${relative(raiz, arquivo)}:${i + 1} ${m[0]}`);
    });
  }
  return achados;
}

export function verificarSemMonolito(): void {
  secao("sem dependencia dos globais do monolito");
  checar("a lista do monolito foi congelada", NOMES_DO_MONOLITO.length > 50, { total: NOMES_DO_MONOLITO.length });
  checar(
    "a lista traz os nomes que os recursos liam",
    ["hasSelection", "menuPlataformAI", "setParamEditor"].every((n) => NOMES_DO_MONOLITO.includes(n)),
  );
  igual("so oEditor e idEditor sao excecao", COMPAT_DO_NUCLEO, ["oEditor", "idEditor"]);
  igual("nenhum arquivo de editor/src le global do monolito", leiturasDeGlobaisDoMonolito(), []);
  igual("nenhum arquivo de editor/src declara global do monolito (D5)", declaracoesDeGlobaisD5(), []);
  const funcoes = readFileSync(join(aqui, "../../dist/js/sei-functions-pro.js"), "utf8");
  checar(
    "sei-functions-pro.js não zera dadosProcessoPro já entregue",
    !/^\s*var\s+dadosProcessoPro\s*=\s*\{\s*\}\s*;/m.test(funcoes) &&
      /var\s+dadosProcessoPro\s*=\s*window\.dadosProcessoPro\s*\|\|\s*\{\s*\}/.test(funcoes),
  );
  checar(
    "a referencia do legado e o hash completo do commit da master (8bd98ebf...)",
    /^[0-9a-f]{40}$/.test(REF_LEGADO_PADRAO) && REF_LEGADO_PADRAO.startsWith("8bd98ebf"),
    REF_LEGADO_PADRAO,
  );
}

/** Nomes de D5 (agora importados do nucleo) que tambem nao podem sobrar declarados como membro de `window`. */
const NOMES_D5 = ["arrayDadosEditor", "replaceDadosEditor", "qualidadeImagens", "qualityImages", "hasSelection", "setParamEditor"];

/** Declaracoes orfas (`nome?(` ou `nome?:` numa interface) dos nomes de D5: `arquivo:linha nome`. */
export function declaracoesDeGlobaisD5(): string[] {
  const re = new RegExp(`^\\s*(${NOMES_D5.join("|")})\\?\\s*[(:]`);
  const achados: string[] = [];
  for (const arquivo of arquivos(raiz)) {
    readFileSync(arquivo, "utf8")
      .split("\n")
      .forEach((linha, i) => {
        const m = re.exec(linha);
        if (m) achados.push(`${relative(raiz, arquivo)}:${i + 1} ${m[1]}`);
      });
  }
  return achados;
}
