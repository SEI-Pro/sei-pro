/**
 * Fonte do legado do editor para os geradores `gerar-legado-*.ts`. O monolito (`dist/js/sei-pro-editor.js`), o adapter
 * legado e as funcoes de D6 do `sei-functions-pro.js` foram apagados (Task 11 do plano do monolito): os geradores leem
 * os arquivos do commit da master em que eles ainda existiam, pelo `git show`. Os testes leem so os JSON congelados.
 * Outro commit: `SPRO_LEGADO_REF=<commit> npx tsx tests/gerar-legado-<x>.ts`.
 */
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/** Ultimo commit da master com o monolito, o adapter e as funcoes de D6 (identicos aos da branch do nucleo). */
export const REF_LEGADO_PADRAO = "8bd98ebffabd4989b9df4223fdce9da4ecc9a7bc";
export const REF_LEGADO = process.env.SPRO_LEGADO_REF ?? REF_LEGADO_PADRAO;

const raiz = join(dirname(fileURLToPath(import.meta.url)), "../..");

/** Conteudo de `dist/js/<arquivo>` no commit `REF_LEGADO`. */
export function fonteLegada(arquivo: string): string {
  return execFileSync("git", ["show", `${REF_LEGADO}:dist/js/${arquivo}`], {
    cwd: raiz,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
}
