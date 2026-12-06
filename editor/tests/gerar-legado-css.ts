/**
 * Congela o CSS do conteudo do monolito legado em `legado-css-conteudo.json`.
 * Extrai `cssConteudoSEIPro` com o acorn e a avalia em Node com `isSeiSlim` injetado.
 * O monolito foi apagado: a fonte vem do commit `REF_LEGADO` da master (`fonte-legado.ts`).
 * Uso: `npx tsx tests/gerar-legado-css.ts`.
 * O teste (`tests/nucleo/css-conteudo.ts`) le so o JSON.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as acorn from "acorn";
import { fonteLegada } from "./fonte-legado";

const aqui = dirname(fileURLToPath(import.meta.url));
const fonte = fonteLegada("sei-pro-editor.js");
const arvore = acorn.parse(fonte, { ecmaVersion: "latest", allowReturnOutsideFunction: true }) as unknown as {
  body: Array<{ type: string; id?: { name: string }; start: number; end: number }>;
};
const no = arvore.body.find((n) => n.type === "FunctionDeclaration" && n.id?.name === "cssConteudoSEIPro");
if (!no) throw new Error("cssConteudoSEIPro nao encontrada no monolito");
const codigo = fonte.slice(no.start, no.end);

const fabrica = new Function("isSeiSlim", `${codigo}\nreturn cssConteudoSEIPro;`) as (s: boolean) => (escuro: unknown) => string;
const saida: Record<string, string> = {};
for (const escuro of [false, true]) {
  for (const slim of [false, true]) {
    saida[`${escuro ? "escuro" : "claro"}_${slim ? "Pro" : "Free"}`] = fabrica(slim)(escuro);
  }
}
writeFileSync(join(aqui, "legado-css-conteudo.json"), `${JSON.stringify(saida, null, 2)}\n`);
console.log("legado-css-conteudo.json: ", Object.keys(saida).join(", "));
