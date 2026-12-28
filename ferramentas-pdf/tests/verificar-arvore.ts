/**
 * A leitura da arvore pela ponte (sei-nucleo) devolve o mesmo que o `setDataDocs` do SEI Pro devolvia, nas arvores dos
 * tres SEIs (fixtures do sei-nucleo). Diferencas aceitas: entidades HTML chegam decodificadas (o legado mostrava
 * "&amp;"), o documento movido nao entra (nunca teve arquivo para trazer) e o formulario e nato do SEI (o legado o dava
 * como externo, e trazer o arquivo falhava: o SEI devolve HTML).
 */

import { readdirSync, readFileSync } from "node:fs";
import { documentosDaArvore } from "@/ponte/documentosArvore";
// @ts-ignore copia congelada do legado, em JavaScript
import { setDataDocs } from "./legado-set-data-docs.js";

let passou = 0;
let falhou = 0;

function igual(nome: string, obtido: unknown, esperado: unknown) {
  const a = JSON.stringify(obtido);
  const b = JSON.stringify(esperado);
  if (a === b) passou += 1;
  else falhou += 1;
  console.log(a === b ? `  ok    ${nome}` : `  FALHA ${nome} -- ${a} != ${b}`);
}

interface Legado {
  id_documento: string;
  nome: string;
  numero: string;
  externo: boolean;
  cancelado: boolean;
  src?: string;
  image: string;
}

const externoEsperado = (d: Legado) => d.externo && !/formulario/i.test(d.image);
const decodificar = (s: string) => s.replace(/\\&/g, "&").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

console.log("\n== arvore: equivalencia com o setDataDocs ==");

const base = new URL("../../sei-nucleo/tests/fixtures/", import.meta.url);
const vistas: string[] = [];
for (const versao of ["sei3", "sei41", "sei5"]) {
  for (const arquivo of readdirSync(new URL(`${versao}/`, base))) {
    const bytes = readFileSync(new URL(`${versao}/${arquivo}`, base));
    let html = bytes.toString("utf8");
    if (html.includes("\uFFFD")) html = bytes.toString("latin1");
    if (!html.includes('infraArvoreNo("DOCUMENTO"')) continue;
    vistas.push(versao);
    // o documento movido ("160177-100612") e o unico no que o legado lia a mais
    const antigo = (setDataDocs(html, "1") as Legado[]).filter((d) => !d.id_documento.includes("-"));
    igual(
      `${versao}/${arquivo}: mesmos ${antigo.length} documentos`,
      documentosDaArvore(html).map((d) => [d.id_documento, d.nome, d.numero, d.externo, d.cancelado, d.src ?? ""]),
      antigo.map((d) => [d.id_documento, decodificar(d.nome), d.numero, externoEsperado(d), d.cancelado, d.src ?? ""]),
    );
  }
}
igual("ha arvore dos tres SEIs", [...new Set(vistas)], ["sei3", "sei41", "sei5"]);

console.log("\n== arvore: casos que os fixtures nao tem ==");

/** Um no como o SEI escreve: rotulo e dica repetidos e o numero por ultimo. */
function no(i: number, id: string, rotulo: string, icone: string, numero: string, dica = rotulo): string {
  const args = ["DOCUMENTO", id, "99", "controlador.php?acao=arvore_visualizar", "ifr", rotulo, dica, icone, icone, icone];
  return `Nos[${i}] = new infraArvoreNo(${args.map((a) => `"${a}"`).join(",")},true,true,null,null,"noVisitado","${numero}");`;
}
const sintetico = [
  no(0, "1", 'Laudo, anexo \\"A\\" (0000101)', "svg/documento_pdf.svg", "0000101"),
  "Nos[0].src = 'controlador.php?acao=documento_download_anexo&id_documento=1';",
  no(1, "2", "Anexo sem arquivo (0000102)", "svg/documento_pdf.svg", "0000102"),
  no(2, "3", "Despacho (0000103)", "svg/documento_cancelado.svg", "0000103", "Documento Cancelado\\nMotivo: erro"),
  no(3, "4", "E-mail (0000104)", "svg/documento_email.svg", "0000104"),
  no(4, "5", "Recibo 0000105", "svg/documento_formulario2.svg", "0000105"),
  "Nos[4].src = 'controlador.php?acao=documento_visualizar&id_documento=5';",
  no(5, "6", "Cadastro (0000106)", "svg/documento_formulario1.svg?5.0.0", "0000106"),
  no(6, "7", "Cadastro (0000107)", "imagens/sei_formulario1.gif", "0000107"),
  no(7, "8", "Recibo 0000108", "imagens/sei_formulario2.gif", "0000108"),
].join("\n");
igual(
  "virgula e aspas no nome, sem anexo, cancelado, e-mail e formulario",
  documentosDaArvore(sintetico).map((d) => [d.id_documento, d.nome, d.externo, d.cancelado, d.src ?? ""]),
  [
    ["1", 'Laudo, anexo "A" (0000101)', true, false, "controlador.php?acao=documento_download_anexo&id_documento=1"],
    ["2", "Anexo sem arquivo (0000102)", true, false, ""],
    ["3", "Despacho (0000103)", true, true, ""],
    ["4", "E-mail (0000104)", false, false, ""],
    // formulario e nato do SEI, mesmo com link: documento_visualizar devolve HTML. Os .gif sao os icones do SEI 3
    ["5", "Recibo 0000105", false, false, "controlador.php?acao=documento_visualizar&id_documento=5"],
    ["6", "Cadastro (0000106)", false, false, ""],
    ["7", "Cadastro (0000107)", false, false, ""],
    ["8", "Recibo 0000108", false, false, ""],
  ],
);

console.log(`\n${passou} conferem, ${falhou} falham\n`);
process.exit(falhou === 0 ? 0 : 1);
