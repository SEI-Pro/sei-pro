/**
 * Plano 9 (H2): o elemento `#frmCheckerProcessoPro` e tudo que o criava ou lia saiu. Confere que nenhum arquivo proprio de
 * `dist/js` o cita e que o manifest nao lista arquivo que nao existe nem biblioteca apagada. As conferencias sobre as
 * funcoes do legado sairam com o `sei-pro.js`, o `sei-functions-pro.js` e o `init.js` (plano 7 do fim do legado).
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { checar, secao } from "./util";

const aqui = dirname(fileURLToPath(import.meta.url));
const DIST = join(aqui, "../../dist");
/** Arquivos `.js` proprios de `dist/js` (sem `lib/`, `vendor/` e o CKEditor), com o caminho relativo a `dist/`. */
function proprios(pasta = "js"): string[] {
  const achados: string[] = [];
  for (const nome of readdirSync(join(DIST, pasta))) {
    const rel = `${pasta}/${nome}`;
    if (statSync(join(DIST, rel)).isDirectory()) {
      if (nome !== "lib") achados.push(...proprios(rel));
    } else if (nome.endsWith(".js")) achados.push(rel);
  }
  return achados;
}

/** Bibliotecas que perderam o consumidor no plano 9 (arquivos e entradas do manifest). */
const BIBLIOTECAS_APAGADAS = [
  "js/lib/jkanban.min.js",
  "js/lib/frappe-gantt.js",
  "js/lib/jquery.tablesorter.combined.min.js",
  "js/lib/favico-0.3.10.min.js",
  "js/lib/jquery.toolbar.min.js",
  "js/lib/jquery-visible.min.js",
  "js/lib/crypto-js.min.js",
  "js/lib/moment-weekday-calc.js",
  "js/lib/moment-duration-format.min.js",
  "js/lib/chosen.jquery.min.js",
  "js/lib/chosenImage.jquery.js",
  "js/lib/jquery.maskedinput.min.js",
  "js/lib/html2canvas.min.js",
  "js/lib/jschardet.min.js",
  "js/lib/papaparse.js",
  "js/lib/pdfjs.js",
  "js/lib/pdf.worker.min.js",
  "css/jkanban.min.css",
  "css/frappe-gantt.css",
  "css/jquery.toolbar.css",
  "css/chosen.min.css",
  "js/sei-pro-icons.js",
  "js/sei-pro-db-transition.js",
];

export function verificarSemIframeOculto(): void {
  secao("plano 9: sem o iframe oculto");
  for (const arq of proprios()) {
    const texto = readFileSync(join(DIST, arq), "utf8");
    checar(`${arq} nao cita frmCheckerProcessoPro nem getCheckerProcessoPro`, !/frmCheckerProcessoPro|getCheckerProcessoPro/.test(texto));
  }
  secao("plano 9: manifest sem arquivo inexistente nem biblioteca apagada");
  const manifesto = JSON.parse(readFileSync(join(DIST, "manifest.json"), "utf8")) as {
    content_scripts: { js?: string[]; css?: string[] }[];
    web_accessible_resources: { resources: string[] }[];
  };
  const listados = new Set<string>();
  for (const c of manifesto.content_scripts) for (const a of [...(c.js ?? []), ...(c.css ?? [])]) listados.add(a);
  for (const r of manifesto.web_accessible_resources) for (const a of r.resources) if (!a.includes("*")) listados.add(a);
  const faltam = [...listados].filter((a) => !existsSync(join(DIST, a)));
  checar(`todo arquivo do manifest existe${faltam.length ? ` (faltam: ${faltam.join(", ")})` : ""}`, faltam.length === 0);
  for (const b of BIBLIOTECAS_APAGADAS) {
    checar(`${b} nao existe nem consta do manifest`, !existsSync(join(DIST, b)) && !listados.has(b));
  }
}
