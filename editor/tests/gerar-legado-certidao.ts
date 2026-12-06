/**
 * Congela o modelo da certidao do legado em `legado-certidao.json`.
 * Extrai com o acorn `setDocCertidao` de `dist/js/sei-pro-editor.js` e a executa com o nome `NOME` e o conteudo
 * `CONTEUDO` no lugar do `sessionStorage`, e com `reescreverDocumentoPro` registrando o HTML que receberia o corpo.
 * O monolito foi apagado: a fonte vem do commit `REF_LEGADO` da master (`fonte-legado.ts`).
 * Uso: `npx tsx tests/gerar-legado-certidao.ts`.
 * O teste (`tests/nucleo/automaticos.ts`) le so o JSON.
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
const no = arvore.body.find((n) => n.type === "FunctionDeclaration" && n.id?.name === "setDocCertidao");
if (!no) throw new Error("setDocCertidao nao encontrada");
const codigo = fonte.slice(no.start, no.end);

const NOME = "NOME";
const CONTEUDO = "CONTEUDO";
let modelo: string | null = null;
const corpo = { find: () => "corpo" };
new Function(
  "sessionStorageRestorePro",
  "getParamsUrlPro",
  "isCK5Pro",
  "setCKEDITOR_instances",
  "initAddButtonTarjaSigilo",
  "getEditorAutomaticoPro",
  "reescreverDocumentoPro",
  "actionsMarkSigilo",
  "enableButtonSavePro",
  "submitEditorPro",
  "sessionStorageRemovePro",
  "$",
  "window",
  `var oEditor; ${codigo}; setDocCertidao();`,
)(
  (k: string) => (k === "dadosDocCertidao" ? CONTEUDO : NOME),
  () => ({ acao_pro: "set_certidao" }),
  () => false,
  () => {},
  () => {},
  () => ({ iframe: { contents: () => corpo }, editor: { name: "e", focus() {}, fire() {} } }),
  (_alvo: unknown, html: string) => {
    modelo = html;
  },
  () => {},
  () => {},
  () => {},
  () => {},
  () => ({ val() {} }),
  { location: { href: "x" } },
);
if (!modelo) throw new Error("o legado nao gerou o modelo");
writeFileSync(join(aqui, "legado-certidao.json"), `${JSON.stringify({ nome: NOME, conteudo: CONTEUDO, modelo }, null, 2)}\n`);
console.log("legado-certidao.json gravado:", (modelo as string).length, "caracteres");
