/**
 * Congela em `legado-nomes-monolito.json` os nomes declarados no topo de `dist/js/sei-pro-editor.js` (funcoes e
 * `var`/`let`/`const`), que viravam globais da pagina. O monolito foi apagado: a fonte vem do commit `REF_LEGADO` da
 * master (`fonte-legado.ts`). Uso: `npx tsx tests/gerar-legado-nomes-monolito.ts`. O teste (`verificar-sem-monolito.ts`)
 * le so o JSON.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as acorn from "acorn";
import { fonteLegada } from "./fonte-legado";

const aqui = dirname(fileURLToPath(import.meta.url));
const fonte = fonteLegada("sei-pro-editor.js");
const arvore = acorn.parse(fonte, { ecmaVersion: "latest", allowReturnOutsideFunction: true }) as unknown as {
  body: Array<{ type: string; id?: { name: string }; declarations?: Array<{ id: { type: string; name?: string } }> }>;
};
const nomes = new Set<string>();
for (const no of arvore.body) {
  if (no.type === "FunctionDeclaration" && no.id) nomes.add(no.id.name);
  if (no.type === "VariableDeclaration") {
    for (const d of no.declarations ?? []) if (d.id.type === "Identifier" && d.id.name) nomes.add(d.id.name);
  }
}
const lista = [...nomes].sort();
writeFileSync(join(aqui, "legado-nomes-monolito.json"), `${JSON.stringify(lista, null, 2)}\n`);
console.log(`${lista.length} nomes`);
