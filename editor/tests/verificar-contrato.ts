import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { RECURSOS } from "../src/recursos/indice";
import type { Contexto } from "../src/recursos/tipos";
import { contratoDoModulo } from "./contrato";
import { paginaFalsa } from "./falsos";
import { checar, igual, secao } from "./util";

const DIST_REAL = fileURLToPath(new URL("../../dist", import.meta.url));

function distFalso(arquivos: Record<string, string>): string {
  const raiz = mkdtempSync(join(tmpdir(), "spro-contrato-"));
  mkdirSync(join(raiz, "js", "modules", "editor"), { recursive: true });
  for (const [nome, conteudo] of Object.entries(arquivos)) writeFileSync(join(raiz, nome), conteudo);
  return raiz;
}

export function verificarContrato(): void {
  secao("contrato de nomes globais (detector)");

  const fix = distFalso({
    "js/modules/editor/foo.js":
      "(function(){ window.foo = function(){}; window.soNoModulo = function(){}; window.viaWindow = function(){}; window.emComentario = function(){}; window.chave = function(){}; window.prop = function(){}; })();",
    "js/outro-legado.js":
      "function x(){ foo(this); window.viaWindow(); var o = { chave: 1 }; o.prop(); } // emComentario()\n/* emComentario() */",
  });
  const c = contratoDoModulo(fix, "foo");
  igual("exportados: todo window.X = ...", c.exportados.sort(), ["chave", "emComentario", "foo", "prop", "soNoModulo", "viaWindow"]);
  igual(
    "necessarios: so os chamados por codigo vivo de outro arquivo (comentario, chave de objeto e .prop nao contam)",
    c.necessarios.sort(),
    ["foo", "viaWindow"],
  );

  // os modulos portados foram apagados: o contrato deles vem do JSON congelado (gerado com este detector antes da remocao)
  const congeladoReal = JSON.parse(readFileSync(fileURLToPath(new URL("./contrato-legado.json", import.meta.url)), "utf8")) as Record<
    string,
    { exportados: string[]; necessarios: string[] }
  >;
  igual("ref-interna (congelado): o monolito chamava getRefInterna", congeladoReal["ref-interna"]?.necessarios, ["getRefInterna"]);
  igual("link-pro (congelado): getDialogLinkPro, hideLinkTips e showLinkTips", [...(congeladoReal["link-pro"]?.necessarios ?? [])].sort(), [
    "getDialogLinkPro",
    "hideLinkTips",
    "showLinkTips",
  ]);
  checar(
    "table-styles (congelado): inclui o que o context-menu legado chama",
    ["getSyleSelectedTable", "openDialogSyleTable"].every((n) => congeladoReal["table-styles"]?.necessarios.includes(n)),
  );
  // o sei-legis.js (unico que chamava resolverNormasLegisPro) foi apagado: a legistica TS so precisa de initLegis
  igual("legis (congelado): o nucleo chama getDialogLegisSEI e getLegisSEI", [...(congeladoReal.legis?.necessarios ?? [])].sort(), [
    "getDialogLegisSEI",
    "getLegisSEI",
  ]);
  igual("legistica (congelado): o nucleo chama initLegis", congeladoReal.legistica?.necessarios, ["initLegis"]);

  // O monolito e o adapter legado foram apagados (Task 11 do plano do monolito): quem chamava os globais dos recursos
  // agora e o nucleo TS, e o contrato dos modulos portados segue congelado em tests/contrato-legado.json.
  secao("contrato: monolito e adapter legado apagados");
  checar(
    "dist/js/sei-pro-editor.js e dist/js/sei-pro-editor-adapter.js nao existem",
    !existsSync(`${DIST_REAL}/js/sei-pro-editor.js`) && !existsSync(`${DIST_REAL}/js/sei-pro-editor-adapter.js`),
  );

  secao("contrato de nomes globais (recursos TS)");
  const { doc, win } = paginaFalsa();
  const ctx: Contexto = { adaptador: {} as Contexto["adaptador"], doc, win, base: "", checkOpcao: () => true, verifyOpcao: () => false };
  // Os modulos legados portados foram APAGADOS (Task 28): o contrato deles fica congelado em
  // tests/contrato-legado.json (gerado antes da remocao, com o detector acima). Modulo que ainda existe e usa o detector ao vivo.
  const congelado = JSON.parse(readFileSync(fileURLToPath(new URL("./contrato-legado.json", import.meta.url)), "utf8")) as Record<
    string,
    { necessarios: string[] }
  >;
  checar(
    "todo modulo com contrato congelado e um recurso portado",
    Object.keys(congelado).every((id) => RECURSOS.some((r) => r.id === id)),
  );
  // o outro sentido: todo recurso portado tem o contrato do legado (congelado) ou ainda tem o modulo legado para ler ao vivo
  igual(
    "todo recurso tem contrato congelado ou modulo legado vivo",
    RECURSOS.filter((r) => !congelado[r.id] && !existsSync(`${DIST_REAL}/js/modules/editor/${r.id}.js`)).map((r) => r.id),
    [],
  );
  for (const r of RECURSOS) {
    const { necessarios } = congelado[r.id] ?? contratoDoModulo(DIST_REAL, r.id);
    const globais = Object.keys(r.globais(ctx));
    igual(
      `recurso ${r.id}: exporta todo global que o legado ainda chama`,
      necessarios.filter((n) => !globais.includes(n)),
      [],
    );
  }
}
