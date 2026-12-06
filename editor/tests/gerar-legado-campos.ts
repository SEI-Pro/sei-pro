/**
 * Congela os campos dinamicos do legado em `legado-campos.json`.
 * Extrai com o acorn as funcoes puras de `dist/js/sei-pro-editor.js` (`textoCamposDinamicosPro`,
 * `substituirCampoDinamicoPro`, `converterLinksProtocoloCK5Pro`, `arrayDadosEditor`) e de `dist/js/sei-functions-pro.js`
 * (`camposDinamicosProcesso`, `sumTagValue` e os ajudantes que elas chamam) e as avalia em Node com o jQuery e o
 * moment e o jmespath do `dist/js/lib`, o DOM do linkedom, a data fixa 2026-12-06, `siglaUnidadeAtual = "SEPRO"` e os dados de
 * `fixtures/dados-processo.json`. Sem o plugin do QR Code o `getQRProcesso` devolve "" (o QR e testado a parte).
 * O monolito e as funcoes de D6 do `sei-functions-pro.js` foram apagados: as duas fontes vem do commit `REF_LEGADO` da
 * master (`fonte-legado.ts`); as bibliotecas, do `dist/js/lib` atual.
 * Uso: `npx tsx tests/gerar-legado-campos.ts`.
 * O teste (`tests/nucleo/campos-dinamicos.ts`) le so o JSON.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as acorn from "acorn";
import { parseHTML } from "linkedom";
import { fonteLegada } from "./fonte-legado";

const aqui = dirname(fileURLToPath(import.meta.url));
const dist = join(aqui, "../../dist/js");

/** Fonte das declaracoes `function <nome>` de um arquivo do legado (no commit `REF_LEGADO`). */
function extrair(arquivo: string, nomes: string[]): string {
  const fonte = fonteLegada(arquivo);
  const arvore = acorn.parse(fonte, { ecmaVersion: "latest", allowReturnOutsideFunction: true }) as unknown as {
    body: Array<{ type: string; id?: { name: string }; start: number; end: number }>;
  };
  return nomes
    .map((nome) => {
      const no = arvore.body.find((n) => n.type === "FunctionDeclaration" && n.id?.name === nome);
      if (!no) throw new Error(`${nome} nao encontrada em ${arquivo}`);
      return fonte.slice(no.start, no.end);
    })
    .join("\n");
}

/** Biblioteca UMD do `dist/js/lib` avaliada como CommonJS. */
function umd(arquivo: string): unknown {
  const modulo = { exports: {} as unknown };
  new Function("module", "exports", readFileSync(join(dist, "lib", arquivo), "utf8"))(modulo, modulo.exports);
  return modulo.exports;
}

const URL_EDITOR =
  "https://sei.exemplo.gov.br/sei/controlador.php?acao=editor_montar&id_procedimento=100000123&id_documento=100000204&infra_hash=x";
const { window, document } = parseHTML("<!doctype html><html><head></head><body></body></html>");
// o jQuery le `location.href` ao carregar (ajaxSettings); o linkedom nao tem `location`
// e `document.implementation.createHTMLDocument` (parseHTML), que o linkedom nao tem
(window as unknown as { location: unknown }).location = { href: URL_EDITOR };
Object.defineProperty(document, "implementation", {
  value: { createHTMLDocument: () => parseHTML("<!doctype html><html><head></head><body></body></html>").document },
});
const jq = (umd("jquery-3.7.1.min.js") as (w: unknown) => unknown)(window);
const momentReal = umd("moment.min.js") as ((...a: unknown[]) => unknown) & Record<string, unknown>;
const AGORA = "2026-12-06T12:00:00";
const moment = Object.assign((...a: unknown[]) => (a.length ? momentReal(...a) : momentReal(AGORA)), momentReal);

const codigo = [
  extrair("sei-pro-editor.js", [
    "textoCamposDinamicosPro",
    "substituirCampoDinamicoPro",
    "converterLinksProtocoloCK5Pro",
    "arrayDadosEditor",
  ]),
  extrair("sei-functions-pro.js", [
    "sumTagValue",
    "getHtmlListDocumentos",
    "getQRProcesso",
    "camposDinamicosProcesso",
    "textoParaHtmlPro",
    "joinAnd",
    "hasNumber",
    "getParamsUrlPro",
    "getCitacaoDoc",
    "setMomentPtBr",
  ]),
].join("\n");

type Legado = {
  definir(d: unknown, citacaodoc?: string): void;
  textoCamposDinamicosPro(p: Element[]): string;
  substituirCampoDinamicoPro(html: string, regex: RegExp, sub: () => string): string;
  converterLinksProtocoloCK5Pro(raiz: Element): void;
  arrayDadosEditor(): unknown[];
  camposDinamicosProcesso(tags: string[]): Record<string, unknown>;
  sumTagValue(tag: string): string;
};

const jmespath = umd("jmespath.min.js");
const legado = new Function(
  "$",
  "jQuery",
  "moment",
  "jmespath",
  "window",
  `var dadosProcessoPro, siglaUnidadeAtual = "SEPRO", url_host = window.location.href.split('?')[0], configCitacao;
  function getConfigValue(nome) { return nome === 'citacaodoc' ? configCitacao : undefined; }
  ${codigo}
  return {
    definir: function (d, c) { dadosProcessoPro = d; configCitacao = c; },
    textoCamposDinamicosPro: textoCamposDinamicosPro,
    substituirCampoDinamicoPro: substituirCampoDinamicoPro,
    converterLinksProtocoloCK5Pro: converterLinksProtocoloCK5Pro,
    arrayDadosEditor: arrayDadosEditor,
    camposDinamicosProcesso: camposDinamicosProcesso,
    sumTagValue: sumTagValue,
  };`,
)(jq, jq, moment, jmespath, { location: { href: URL_EDITOR } }) as Legado;

// o moment do legado fica em pt-br (o arrayDadosEditor chama setMomentPtBr; os outros usam o locale global)
legado.definir(JSON.parse(readFileSync(join(aqui, "fixtures/dados-processo.json"), "utf8")));
legado.arrayDadosEditor();
const dados = () => JSON.parse(readFileSync(join(aqui, "fixtures/dados-processo.json"), "utf8"));

// ---------- textoCamposDinamicosPro ----------
const CORPOS_TEXTO = [
  "<p>Processo #processo de #hoje</p><p>Interessados:&nbsp;#interessados</p>",
  '<p><style>.x{color:#e4e4e4}</style>Cor #campo</p><p class="sigiloSEI_sigilo_mark">#_contem_2_marcas_sigilo</p>',
  "<p><script>var a='#nao';</script>Antes&nbsp;#depois</p><table><tbody><tr><td><p>#celula</p></td></tr></tbody></table>",
];
const texto = CORPOS_TEXTO.map((html) => {
  const { document: d } = parseHTML(`<!doctype html><html><body>${html}</body></html>`);
  return { html, saida: legado.textoCamposDinamicosPro([...d.querySelectorAll("p")] as unknown as Element[]) };
});

// ---------- substituirCampoDinamicoPro ----------
const CASOS_SUBSTITUIR: Array<[string, string, string]> = [
  ["#processo e #processo", "#processo", "i"],
  ["<style>.a{color:#processo}</style>texto #processo", "#processo", "i"],
  ["<script>x='#hoje'</script><style>#hoje{}</style>sem campo", "#hoje", "i"],
  ["#Hoje<STYLE>#hoje</STYLE> #hoje", "#hoje", "i"],
  ["#documento\\+1 #documento+1", "#documento\\+1", "i"],
  ["#processo_texto e #processo", "#processo_texto", "i"],
];
const substituir = CASOS_SUBSTITUIR.map(([html, fonte, flags]) => ({
  html,
  regex: fonte,
  flags,
  saida: legado.substituirCampoDinamicoPro(html, new RegExp(fonte, flags), () => "[X]"),
}));

// ---------- converterLinksProtocoloCK5Pro ----------
const CASOS_LINKS = [
  '<p>Processo <span contenteditable="false" data-cke-linksei="1" style="text-indent:0px;"><a id="lnkSei1" class="ancoraSei" style="text-indent:0px;">00000.000000/2026-00</a></span> fim</p>',
  '<p><span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei2" style="text-indent:0;">0000001</a></span></p>',
  '<p><span data-cke-linksei="1"><a id="lnkSei3" class="ancoraSei">a</a> b</span><a class="ancoraSei" id="outro">c</a></p>',
];
const links = CASOS_LINKS.map((html) => {
  const { document: d } = parseHTML(`<!doctype html><html><body>${html}</body></html>`);
  legado.converterLinksProtocoloCK5Pro(d.body as unknown as Element);
  return { html, saida: d.body.innerHTML };
});

// ---------- arrayDadosEditor ----------
legado.definir(dados());
const lista = legado.arrayDadosEditor();

// ---------- camposDinamicosProcesso ----------
const CONJUNTOS_TAGS = [
  ["processo", "hoje"],
  ["processo_texto", "interessados_lista", "assuntos_lista", "observacoes_lista", "documentos_lista", "totaldocumentos", "acesso_texto"],
];
const campos = CONJUNTOS_TAGS.map((tags) => {
  legado.definir(dados());
  return { tags, saida: legado.camposDinamicosProcesso(tags) };
});
legado.definir(dados(), "citacaodoc_4");
const camposCitacao4 = { tags: ["documentos"], citacaodoc: "citacaodoc_4", saida: legado.camposDinamicosProcesso(["documentos"]) };
// sem txtProtocoloExibir/txtDtaGeracaoExibir (cai nos hidden), sem observacoes, sem documentos, tipo vazio
const parcial = dados();
delete parcial.propProcesso.txtProtocoloExibir;
delete parcial.propProcesso.txtDtaGeracaoExibir;
parcial.propProcesso.hdnNomeTipoProcedimento = "  ";
parcial.propProcesso.txaObservacoes = [];
delete parcial.listDocumentos;
legado.definir(parcial);
const camposParcial = { tags: ["processo"], saida: legado.camposDinamicosProcesso(["processo"]) };

// ---------- sumTagValue ----------
const TAGS_SOMA = [
  "hoje+1",
  "hoje-1",
  "hoje+7",
  "hoje-5",
  "hoje+40",
  "ano",
  "ano+1",
  "assunto1",
  "assunto2",
  "assunto3",
  "interessado1",
  "interessado3",
  "interessado4",
  "observacao1",
  "observacao2",
  "observacao5",
  "documento1",
  "documento2",
  "documento5",
  "documento+1",
  "documento+3",
  "documento-1",
  "documento-3",
  "documento-6",
  "documento-ultimo",
  "documento-atual",
  "semvalor-1",
  "campo2",
];
legado.definir(dados());
const soma = TAGS_SOMA.map((tag) => ({ tag, saida: legado.sumTagValue(tag) }));

const saida = {
  hoje: "2026-12-06",
  unidade: "SEPRO",
  url: URL_EDITOR,
  texto,
  substituir,
  links,
  lista,
  campos: [...campos, camposCitacao4, { ...camposParcial, parcial: true }],
  soma,
};
const arquivo = join(aqui, "legado-campos.json");
writeFileSync(arquivo, `${JSON.stringify(saida, null, 2)}\n`);
// no formato do biome, para o `npm run checar` passar
execFileSync(join(aqui, "../node_modules/.bin/biome"), ["format", "--write", arquivo], { stdio: "ignore" });
console.log(
  "legado-campos.json:",
  Object.entries(saida)
    .map(([k, v]) => `${k}=${Array.isArray(v) ? v.length : typeof v}`)
    .join(" "),
);
void document;
