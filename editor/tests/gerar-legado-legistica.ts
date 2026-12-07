/**
 * Congela o comportamento do `sei-legis.js` (modo "Enumerar norma" do editor) em `legado-legistica.json`.
 * O legado (`dist/js/sei-legis.js`), o jQuery 3.7.1 e `removeAcentos`/`romanToInt` de `dist/js/sei-functions-pro.js`
 * vem do commit `REF` pelo `git show` (o `sei-legis.js` da master atual e identico). Rodam num jsdom
 * (`runScripts: 'outside-only'`, `window.eval`) com os mesmos stubs do ambiente do editor, um jsdom novo por caso.
 *
 * O golden e "o legado com as correcoes deliberadas" (decisao 4 do plano), aplicadas como remendos textuais no
 * fonte antes de avalia-lo (cada um falha se o trecho nao existir):
 *  1. `<strong>` de Secao e Subsecao que nao era fechado;
 *  2. "§ ." na referencia cruzada a partir do § 10 (`ordPar` de `getNameRef`);
 *  3. `console.log(thisClassParag, classParag)` no artigo;
 *  4. textos dos alertas: "dever ser" -> "devem ser" e "u00EDrgula" -> "virgula" com acento.
 * A decisao 4 tambem manda que paragrafo que a legistica nao altera nao perca `&nbsp;`: o legado troca `&nbsp;` por
 * espaco em TODO `<p>`, entao nenhum caso poe `&nbsp;` em paragrafo que ele nao altera (o golden nao o exercita).
 * Alem dos remendos: `observeKey`, `initLegis` e `iframeLegis` nao sao chamados (so `getLegis`); `getLegis` recebe
 * `$(document)` (no SEI recebe `$(iframe).contents()`); `resolverNormasLegisPro` e sincrono e devolve `caso.normas`.
 * O `data-ref` do legado e aleatorio: o JSON guarda a saida crua em `saida` ja normalizada por `normalizarLegistica`
 * (`legistica-normalizar.ts`), a mesma funcao que o teste do motor TS usa.
 *
 * Uso (de dentro de `editor/`): `npx tsx tests/gerar-legado-legistica.ts`.
 * Outro commit: `SPRO_LEGADO_REF=<commit> npx tsx tests/gerar-legado-legistica.ts` (os remendos podem nao casar).
 * O teste do motor TS le so o JSON. Este gerador NAO entra no `verificar.ts`.
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as acorn from "acorn";
import { JSDOM } from "jsdom";
import { normalizarLegistica } from "./legistica-normalizar";

/** Ref fixa do legado: a master de 07/12 (o `sei-legis.js` e identico ao da master atual). */
const REF = process.env.SPRO_LEGADO_REF ?? "2e7b3e7c";

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, "../..");

function doRef(caminho: string): string {
  return execFileSync("git", ["show", `${REF}:${caminho}`], { cwd: raiz, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}

// ---------------------------------------------------------------------------------------------------------------
// Fontes
// ---------------------------------------------------------------------------------------------------------------

const jquery = doRef("dist/js/lib/jquery-3.7.1.min.js");
const funcoesPro = doRef("dist/js/sei-functions-pro.js");

/** Troca `antes` por `depois` em todo o fonte; lanca se `antes` nao existir (o legado mudou). */
function remendar(fonte: string, antes: string, depois: string, minimo = 1): string {
  const n = fonte.split(antes).length - 1;
  if (n < minimo) throw new Error(`remendo nao casou (${n} ocorrencias): ${antes}`);
  return fonte.split(antes).join(depois);
}

let legis = doRef("dist/js/sei-legis.js");
// 1. <strong> aberto duas vezes: o negrito da Secao/Subsecao nunca fechava e engolia o resto do paragrafo.
legis = remendar(legis, "'<strong>'+resultSec+'<strong>'", "'<strong>'+resultSec+'</strong>'");
legis = remendar(legis, "'<strong>'+resultSub+'<strong>'", "'<strong>'+resultSub+'</strong>'");
// 2. getNameRef: a partir do § 10 a referencia cruzada saia "§ ." (ordPar virava so o ponto); agora o numero.
legis = remendar(legis, ": '.';\n        par = ( par != '' )", ": par+'';\n        par = ( par != '' )");
// 3. console.log de depuracao no artigo.
legis = remendar(legis, "console.log(thisClassParag, classParag);", "");
// 4. Textos dos alertas: concordancia ("dever ser" -> "devem ser") e a vogal que faltava em "virgula".
legis = remendar(legis, "dever ser", "devem ser", 6);
legis = remendar(legis, "ponto e u00EDrgula", "ponto e v\\u00EDrgula");
// 5. Ancoras de alinea e de item no ramo `iPar > 0`: o `name` saia sem a letra da alinea (e sem a alinea/item no item),
//    duplicando ancoras e quebrando `#art1§1Ia`. Passa a seguir a composicao do ramo `else` com a parte do paragrafo.
//    Os `data-*` nao mudam. (Depois de `alin`, o legado zera `letterAlin`, entao o item sob alinea fica sem letra no name.)
legis = remendar(
  legis,
  `iPar+ordInc.toLowerCase()+'" data-art="'+iArt+'" data-par="'+iPar+'" data-inc="'+ordInc.toLowerCase()+'" data-alin="'+letterAlin+'"></a>'`,
  `iPar+ordInc.toLowerCase()+letterAlin+'" data-art="'+iArt+'" data-par="'+iPar+'" data-inc="'+ordInc.toLowerCase()+'" data-alin="'+letterAlin+'"></a>'`,
);
legis = remendar(
  legis,
  `iPar+ordInc.toLowerCase()+'" data-art="'+iArt+'" data-par="'+iPar+'" data-inc="'+ordInc.toLowerCase()+'" data-alin="'+letterAlin+'" data-item=`,
  `iPar+ordInc.toLowerCase()+letterAlin+indexItem+'" data-art="'+iArt+'" data-par="'+iPar+'" data-inc="'+ordInc.toLowerCase()+'" data-alin="'+letterAlin+'" data-item=`,
);
// 6. checkText: `text.replace(disp+'.', '')` so tirava o rotulo minusculo; digitado como a ajuda manda (`Inc.`, `Alin.`,
//    `Item.`, `Art.`) o rotulo ficava no texto e gerava alerta espurio. Agora sem diferenciar maiusculas, so no inicio.
//    O ponto vai como `[.]`: dentro do template TS, `\\.` perderia a barra e `'\.'` em string JS vale so `.` (coringa).
//    Para `par` (rotulo `§`, disp `'par'`) nada muda: o texto nunca comeca com "par.".
legis = remendar(legis, `text.replace(disp+'.', '')`, `text.replace(new RegExp('^' + disp + '[.]', 'i'), '')`);

/** Extrai com o acorn o codigo de `removeAcentos` (funcao) e `romanToInt` (var = function) do sei-functions-pro. */
function extrair(fonte: string, nome: string): string {
  const arvore = acorn.parse(fonte, { ecmaVersion: "latest", allowReturnOutsideFunction: true }) as unknown as {
    body: Array<{ type: string; id?: { name: string }; declarations?: Array<{ id: { name: string } }>; start: number; end: number }>;
  };
  const no = arvore.body.find(
    (n) =>
      (n.type === "FunctionDeclaration" && n.id?.name === nome) ||
      (n.type === "VariableDeclaration" && n.declarations?.some((d) => d.id.name === nome)),
  );
  if (!no) throw new Error(`${nome} nao encontrada em sei-functions-pro.js`);
  return fonte.slice(no.start, no.end);
}
const auxiliares = `${extrair(funcoesPro, "removeAcentos")}\n${extrair(funcoesPro, "romanToInt")}\n`;

// ---------------------------------------------------------------------------------------------------------------
// Execucao de um caso
// ---------------------------------------------------------------------------------------------------------------

type Norma = { titulo: string; apelido?: string; url: string };
type Caso = {
  nome: string;
  secao: string;
  manterEstilo: boolean;
  normas: Record<string, Norma>;
  /** Entrada que ja e ponto fixo do legado (saida igual a entrada): o golden prova que nada muda. */
  idempotente?: boolean;
};
type Janela = {
  eval(codigo: string): unknown;
  document: Document;
  $: (alvo: unknown, contexto?: unknown) => JQ;
  getLegis: (iframe: JQ) => void;
  [chave: string]: unknown;
};
type JQ = {
  html(h?: string): JQ | string;
  prepend(h: string): JQ;
  after(h: string): JQ;
};

/** Roda o legado sobre o caso e devolve o HTML cru do corpo (com os `data-ref` aleatorios). */
function executar(caso: Caso): string {
  const dom = new JSDOM("<!doctype html><html><body></body></html>", { runScripts: "outside-only" });
  const w = dom.window as unknown as Janela;
  w.eval(jquery);
  const $ = w.$;
  w.reescreverDocumentoPro = (alvo: unknown, html: string, modo?: string) => {
    const el = $(alvo);
    if (modo === "prepend") el.prepend(html);
    else if (modo === "after") el.after(html);
    else el.html(html);
    return el;
  };
  w.htmlPro = (alvo: unknown, html: string) => $(alvo).html(html);
  w.lerHtmlPro = (h: string) => $(h);
  w.textoParaHtmlPro = (t: unknown) =>
    String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  w.verifyConfigValue = (n: string) => n === "estilolegistica" && caso.manterEstilo;
  w.resolverNormasLegisPro = (_refs: string[], cb: (n: Record<string, Norma>) => void) => cb(caso.normas);
  w.avisarPro = (m: string) => {
    throw new Error(`avisarPro chamado: ${m}`);
  };
  w.eval(auxiliares);
  w.eval(legis);
  w.getRefLegis = [];
  w.document.body.innerHTML = caso.secao;
  w.getLegis($(w.document));
  const saida = w.document.body.innerHTML;
  dom.window.close();
  return saida;
}

/** Troca os `data-ref`/`data-anchor` aleatorios por valores fixos, para a entrada de um caso derivado ser deterministica. */
function congelarRefs(html: string): string {
  const fixos = new Map<string, string>();
  return html.replace(/(data-ref|data-anchor)="([^"]*)"/g, (_t, atributo: string, valor: string) => {
    let f = fixos.get(valor);
    if (!f) {
      f = `refcongelada${String(fixos.size + 1).padStart(3, "0")}`;
      fixos.set(valor, f);
    }
    return `${atributo}="${f}"`;
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Casos
// ---------------------------------------------------------------------------------------------------------------

const p = (texto: string, classe?: string): string => `<p${classe ? ` class="${classe}"` : ""}>${texto}</p>`;
const juntar = (...ps: string[]): string => ps.join("\n");

const LEI_8666: Norma = {
  titulo: "Lei nº 8.666, de 21 de junho de 1993",
  apelido: "Lei de Licitações",
  url: "http://www.planalto.gov.br/ccivil_03/leis/l8666cons.htm",
};
const CF: Norma = {
  titulo: "Constituição da República Federativa do Brasil de 1988",
  url: "http://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
};

/** Documento ja enumerado (como o legado o deixa), com `data-ref` fixos, para o caso do artigo inserido no meio. */
const span = (tipo: string, ref: string, ancora: string, enumeracao: string): string =>
  `<span contenteditable="false" class="legis ${tipo}" data-ref="${ref}">${ancora}${enumeracao}</span>`;
const jaEnumerado = juntar(
  `<p class="Texto_Justificado_Recuo_Primeira_Linha">${span("art", "refartigo0000001", '<a name="art1" data-art="1"></a>', "Art. 1º")} Primeiro artigo.</p>`,
  `<p class="Texto_Justificado_Recuo_Primeira_Linha">${span("art", "refartigo0000002", '<a name="art2" data-art="2"></a>', "Art. 2º")} Segundo artigo, citado em #art2 mais abaixo.</p>`,
  `<p class="Texto_Justificado_Recuo_Primeira_Linha">${span("art", "refartigo0000003", '<a name="art3" data-art="3"></a>', "Art. 3º")} Terceiro artigo, conforme <a href="#art2"><span contenteditable="false" class="legis ref" data-anchor="refartigo0000002">art. 2º</span></a>.</p>`,
);
const jaEnumeradoComNovo = jaEnumerado.replace("Primeiro artigo.</p>", "Primeiro artigo.</p>\n<p>Art. Artigo novo inserido no meio.</p>");

const casos: Caso[] = [
  {
    nome: "anexo: ANEXO. numera e reinicia as demais contagens",
    secao: juntar(
      p("ANEXO."),
      p("Tabela de valores"),
      p("Art. Primeiro artigo do primeiro anexo."),
      p("ANEXO."),
      p("Tabela de prazos"),
      p("Art. Primeiro artigo do segundo anexo."),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "titulo: TIT. com dois titulos e capitulo dentro deles",
    secao: juntar(
      p("TIT."),
      p("Das disposições preliminares"),
      p("CAP."),
      p("Do objeto"),
      p("TIT."),
      p("Das disposições finais"),
      p("CAP."),
      p("Da vigência"),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "capitulo: CAP. sem titulo, com duas secoes e uma subsecao",
    secao: juntar(
      p("CAP."),
      p("Da autorização"),
      p("Sec."),
      p("Das disposições gerais"),
      p("Sub."),
      p("Dos requisitos"),
      p("Sec."),
      p("Dos prazos"),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "secao e subsecao: negrito existente e sem negrito (correcao do strong aberto)",
    // Sec. e Sub. leem `ordCap`/`ordSec` globais do legado: sem CAP. antes, o legado lanca ReferenceError.
    secao: juntar(
      p("CAP. Do objeto"),
      p("Sec. Das disposições gerais"),
      p("<strong>Sec.</strong> Do prazo"),
      p("Sub. Dos requisitos"),
      p("<strong>Sub.</strong> Da forma"),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "dispositivos: uma linha por referencia dinamica (Art., §, Inc., Alin., Item.)",
    secao: juntar(
      p("Art. Fica instituído o regime."),
      p("§ O regime vale por um ano."),
      p("Inc. cumprir o prazo;"),
      p("Alin. entregar o plano;"),
      p("Item. protocolar o plano."),
      p("Item. aguardar a resposta."),
      p("Alin. pagar a taxa;"),
      p("Inc. manter o cadastro."),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "norma completa: dois capitulos, artigos com paragrafos, incisos e alineas",
    secao: juntar(
      p("CAP."),
      p("DO OBJETO"),
      p("Art. Esta norma disciplina o transporte."),
      p("§ O transporte de que trata o caput:"),
      p("Inc. é de interesse público;"),
      p("Inc. depende de autorização."),
      p("§ Aplicam-se as seguintes regras:"),
      p("Inc. a autorização é intransferível:"),
      p("Alin. vale por cinco anos;"),
      p("Alin. pode ser renovada."),
      p("CAP."),
      p("DA AUTORIZAÇÃO"),
      p("Art. A autorização será concedida pela ANTAQ:"),
      p("Inc. mediante requerimento;"),
      p("Inc. após análise técnica;"),
      p("Inc. com a vistoria do terminal."),
      p("Art. A autorização pode ser revogada."),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "artigo inserido no meio: renumera e atualiza a referencia #art2",
    secao: jaEnumeradoComNovo,
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "alinea e item sob paragrafo: § -> Inc. -> Alin. -> Item. e referencia cruzada a alinea (#art1§1Ia)",
    secao: juntar(
      p("Art. Fica instituído o regime, conforme #art1§1Ia e #art1§2Ib."),
      p("§ Primeiro parágrafo:"),
      p("Inc. primeiro inciso:"),
      p("Alin. primeira alínea:"),
      p("Item. primeiro item;"),
      p("Item. segundo item."),
      p("Alin. segunda alínea."),
      p("§ Segundo parágrafo:"),
      p("Inc. inciso do segundo parágrafo:"),
      p("Alin. alínea a;"),
      p("Alin. alínea b."),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "maiusculas na 1a passada: Art., Inc., Alin., Item. digitados como a ajuda manda nao geram alerta espurio",
    secao: juntar(
      p("Art. A norma vale."),
      p("Inc. correto;"),
      p("Alin. correta;"),
      p("Item. correto."),
      p("Art. a norma comeca em minuscula."),
      p("Inc. Errado com maiúscula;"),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "texto sem rotulo que comeca por Artigo nao e dispositivo; o rotulo digitado e tirado so no inicio, com ponto literal",
    secao: juntar(p("Artigo único: nada a enumerar neste parágrafo."), p("Art. a norma vale."), p("Art. Artigo correto.")),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "paragrafo unico: um so § no artigo vira Paragrafo unico",
    secao: juntar(
      p("Art. A norma entra em vigor na data da publicação."),
      p("§ Este parágrafo é o único do artigo."),
      p("Art. Fica revogada a norma anterior."),
      p("§ Primeiro parágrafo."),
      p("§ Segundo parágrafo."),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "digitado a mao (renumerado): CAPITULO II, Secao I, Art. 9o, Paragrafo unico, I -, a), 1.",
    secao: juntar(
      p("CAPÍTULO II"),
      p("DA AUTORIZAÇÃO PARA OPERAR"),
      p("Seção I"),
      p("Das disposições gerais"),
      p("Art. 9º Somente poderá prestar o serviço a EBN autorizada pela ANTAQ:"),
      p("I - a empresa brasileira;"),
      p("a) com sede no País;"),
      p("1. com capital nacional."),
      p("Parágrafo único. A autorização é intransferível."),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "referencias cruzadas: #art8IIa achada, #art99 nao achada, caput, paragrafo e capitulo",
    secao: juntar(
      p("CAP."),
      p("DISPOSIÇÕES"),
      p("Art. Primeiro, conforme #art8IIa e #art99."),
      p("Art. Segundo."),
      p("Art. Terceiro."),
      p("Art. Quarto."),
      p("Art. Quinto."),
      p("Art. Sexto."),
      p("Art. Sétimo, veja #art7§1 e #capituloI."),
      p("§ Único parágrafo do sétimo."),
      p("Art. Oitavo, ver #art8I, #art8iia e #art8§1I."),
      p("Inc. primeiro inciso;"),
      p("Inc. segundo inciso:"),
      p("Alin. alínea do segundo inciso."),
      p("Art. Nono, inciso do caput em #art9I."),
      p("Inc. inciso do caput;"),
      p("§ Primeiro."),
      p("Inc. inciso do primeiro parágrafo, em #art9§1I."),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    // Bug do legado que o golden evita: `#art10` depois de `#art10§10` no mesmo paragrafo casa o PREFIXO do href ja
    // inserido (`text.replace('#'+value, ...)` troca a 1a ocorrencia) e o HTML sai quebrado. Aqui nenhuma referencia
    // e prefixo de outra no mesmo paragrafo.
    nome: "artigo 10 em diante e § 10: ponto no ordinal e referencia sem ponto solto",
    secao: juntar(
      ...Array.from({ length: 10 }, (_, i) => p(`Art. Artigo número ${i + 1}.`)),
      ...Array.from({ length: 11 }, (_, i) => p(`§ Parágrafo número ${i + 1} do artigo dez.`)),
      p("Art. Último, conforme #art10§10 e #art10§9."),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    // Bug do legado que o golden evita: `getDeclaraLegis` lanca TypeError quando a MESMA norma aparece duas vezes e o
    // titulo dela nao tem virgula (ex.: @CF repetida), porque faz `newText[1].trim()`. Por isso @CF aparece uma vez so.
    nome: "referencias externas: @Lei8666 repetida, @CF e @Lei1 sem norma",
    secao: juntar(
      p("Art. Aplica-se a @Lei8666, a @CF e a @Lei1."),
      p("Art. A @Lei8666 também se aplica aqui, bem como a @Lei8666."),
      p("Art. Veja @Lei8666/art5."),
    ),
    manterEstilo: false,
    normas: { lei8666: LEI_8666, cf: CF },
  },
  {
    nome: "referencia externa com texto hostil: titulo e apelido sao escapados",
    secao: p("Art. Aplica-se a @Lei8666."),
    manterEstilo: false,
    normas: {
      lei8666: { titulo: "Lei <b>8.666</b>, de 21 de junho de 1993", apelido: 'A & B "x"', url: 'http://x.test/?a=1&b="2"' },
    },
  },
  {
    nome: "alertas: artigo sem ponto final, minuscula, inciso com maiuscula e item",
    secao: juntar(
      p("Art. a norma vale"),
      p("§ Parágrafo correto."),
      p("Inc. Inciso com maiúscula;"),
      p("Inc. inciso sem fechamento"),
      p("Alin. Alínea errada"),
      p("Item. Item com maiúscula"),
      p("Item. item correto;"),
      p("Art. Artigo correto:"),
      p("Inc. inciso que termina em e"),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "alerta ignorado: span.ignoretip no dispositivo mantem o alerta fora",
    secao: juntar(
      p(
        '<span contenteditable="false" class="legis art ignoretip" data-ref="refignorado0001"><a name="art1" data-art="1"></a>Art. 1º</span> artigo sem ponto final',
      ),
      p("Art. outro artigo sem ponto final"),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "tabela: paragrafos dentro de table ficam intocados",
    secao: juntar(
      p("Art. Artigo fora da tabela."),
      "<table><tbody><tr><td><p>Art. Dentro da tabela, não enumerar.</p><p>§ Nem este.</p></td></tr></tbody></table>",
      p("Art. Segundo artigo fora da tabela."),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "estilo ligado: manterEstilo preserva a classe de cada paragrafo",
    secao: juntar(
      p("CAP.", "Texto_Alinhado_Esquerda"),
      p("Art. Artigo com estilo próprio.", "Texto_Justificado"),
      p("§ Parágrafo sem classe."),
      p("Inc. inciso com classe;", "Item_Inciso_Romano"),
    ),
    manterEstilo: true,
    normas: {},
  },
  {
    nome: "estilo desligado: a legistica impoe a classe de cada tipo de dispositivo",
    secao: juntar(
      p("CAP.", "Texto_Alinhado_Esquerda"),
      p("Art. Artigo com estilo próprio.", "Texto_Justificado"),
      p("§ Parágrafo sem classe."),
      p("Inc. inciso com classe;", "Item_Inciso_Romano"),
    ),
    manterEstilo: false,
    normas: {},
  },
  {
    nome: "dispositivos sem texto: so a referencia (o &nbsp; so entra onde o legado o poe)",
    secao: juntar(p("Art."), p("§"), p("Inc."), p("Alin."), p("Item.")),
    manterEstilo: false,
    normas: {},
  },
];

// Segunda passada: a entrada e a SAIDA do legado sobre um texto digitado (refs congeladas), como no uso real (Enter de novo).
// O `cleanLegis` volta o texto dos spans para minusculo e os alertas passam a ser os de verdade.
const baseSegundaPassada: Caso = {
  nome: "base",
  secao: juntar(
    p("Art. Fica instituído o regime, conforme @Lei8666 e #art2."),
    p("Inc. cumprir o prazo;"),
    p("Inc. manter o cadastro"),
    p("Art. a segunda regra vale"),
    p("§ Parágrafo único do segundo."),
    p("Alin. alínea sem pontuação final"),
  ),
  manterEstilo: false,
  normas: { lei8666: LEI_8666 },
};
casos.push({
  nome: "segunda passada: documento ja enumerado, refext ja resolvida e alertas reavaliados",
  secao: congelarRefs(executar(baseSegundaPassada)),
  idempotente: true,
  manterEstilo: false,
  normas: { lei8666: LEI_8666 },
});
casos.push({
  nome: "segunda passada: apos inserir um artigo no inicio tudo renumera e a referencia segue o dispositivo",
  secao: `<p>Art. Artigo novo no começo.</p>\n${congelarRefs(executar(baseSegundaPassada))}`,
  manterEstilo: false,
  normas: { lei8666: LEI_8666 },
});

const saida = casos.map((c) => ({
  nome: c.nome,
  secao: c.secao,
  manterEstilo: c.manterEstilo,
  normas: c.normas,
  saida: normalizarLegistica(executar(c)),
}));

// Cada caso precisa mudar o HTML (ou, no da tabela, so os paragrafos de fora): um golden igual a entrada nao prova nada.
// Excecao: os marcados `idempotente`, onde o ponto fixo e justamente o que se congela.
casos.forEach((c, i) => {
  if (!c.idempotente && normalizarLegistica(c.secao) === saida[i].saida) throw new Error(`caso sem efeito: ${c.nome}`);
});

writeFileSync(join(aqui, "legado-legistica.json"), `${JSON.stringify(saida, null, 2)}\n`);
console.log(`legado-legistica.json: ${saida.length} casos (REF ${REF})`);
