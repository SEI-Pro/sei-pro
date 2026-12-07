import { readFileSync } from "node:fs";
import { parseHTML } from "linkedom";
import { criarAdaptador } from "../../src/adaptador";
import { htmlParaNos } from "../../src/adaptador/html";
import { recurso as legistica } from "../../src/recursos/legistica";
import type { Contexto } from "../../src/recursos/tipos";
import { codigosDeAlerta, textoDosAlertas } from "../../src/util/legistica/alertas";
import { enumerarNorma } from "../../src/util/legistica/enumerar";
import { letraDeAlinea, ordinal, romano } from "../../src/util/legistica/numeracao";
import { aplicarNormas, atualizarReferenciasInternas, type NormaRef, siglasExternas } from "../../src/util/legistica/referencias";
import { tique } from "../dialogo";
import { type CasoEditor, criarCk4, type FalsoCk4, nosDoisEditores } from "../falsos";
import { normalizarLegistica } from "../legistica-normalizar";
import { checar, igual, secao } from "../util";

type Fn = (...a: unknown[]) => unknown;
type Caso = { nome: string; secao: string; manterEstilo: boolean; normas: Record<string, NormaRef>; saida: string };

const GOLDEN = JSON.parse(readFileSync(new URL("../legado-legistica.json", import.meta.url), "utf8")) as Caso[];

// ---------------------------------------------------------------------------------------------------------------
// Serializacao: a do padrao HTML (a mesma do jsdom que gerou o golden). O `innerHTML` do linkedom difere em dois
// pontos que o golden exercita: nao escapa `&` em atributo e escreve o U+00A0 como `&#160;` em vez de `&nbsp;`.
// ---------------------------------------------------------------------------------------------------------------

const VAZIOS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const escTexto = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/\u00a0/g, "&nbsp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
const escAtributo = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/\u00a0/g, "&nbsp;")
    .replace(/"/g, "&quot;");

function serializarNo(no: Node): string {
  if (no.nodeType === 3) return escTexto((no as Text).data);
  if (no.nodeType === 8) return `<!--${(no as Comment).data}-->`;
  if (no.nodeType !== 1) return "";
  const el = no as Element;
  const nome = el.localName;
  const atributos = Array.from(el.attributes)
    .map((a) => ` ${a.name}="${escAtributo(a.value)}"`)
    .join("");
  if (VAZIOS.has(nome)) return `<${nome}${atributos}>`;
  return `<${nome}${atributos}>${serializar(el)}</${nome}>`;
}
/** O HTML dos filhos de `el`, serializado como o navegador (e o jsdom) o faz. */
export function serializar(el: Node): string {
  return Array.from(el.childNodes).map(serializarNo).join("");
}

/** Corpo linkedom avulso com o HTML dado (a secao do documento, como `body` do iframe do CK4). */
function corpoCom(html: string): HTMLElement {
  const { document } = parseHTML(`<!doctype html><html><head></head><body>${html}</body></html>`);
  return document.body as unknown as HTMLElement;
}

/** Todos os nos debaixo de `raiz`, em ordem: para provar que um passe nao trocou nenhum (identidade). */
function todosOsNos(raiz: Node): Node[] {
  const lista: Node[] = [];
  const andar = (n: Node) => {
    for (const f of Array.from(n.childNodes)) {
      lista.push(f);
      andar(f);
    }
  };
  andar(raiz);
  return lista;
}

const pipeline = (corpo: HTMLElement, caso: Pick<Caso, "manterEstilo" | "normas">) => {
  enumerarNorma(corpo, { manterEstilo: caso.manterEstilo });
  atualizarReferenciasInternas(corpo);
  aplicarNormas(corpo, caso.normas);
};

// ---------------------------------------------------------------------------------------------------------------
// Recurso: rede falsa e contexto
// ---------------------------------------------------------------------------------------------------------------

type Chamada = { url: string; init?: RequestInit };
const resposta = (corpo: unknown, status = 200) =>
  ({ ok: status >= 200 && status < 300, status, json: async () => corpo }) as unknown as Response;
function redeFalsa(responder: (c: Chamada) => Response | Promise<Response>) {
  const chamadas: Chamada[] = [];
  const rede = async (url: string, init?: RequestInit) => {
    const c = { url, init };
    chamadas.push(c);
    return responder(c);
  };
  return { rede: rede as unknown as typeof fetch, chamadas };
}
const LEI_8666_API = {
  tipo: "lei",
  numero: 8666,
  titulo: "Lei nº 8.666, de 21 de junho de 1993",
  apelido: "Lei de Licitações",
  url: "https://www.planalto.gov.br/ccivil_03/leis/l8666cons.htm",
};

function ctxDe(c: { win: Window; doc: Document }, rede: typeof fetch, extra: Partial<Contexto> = {}): Contexto {
  return {
    adaptador: criarAdaptador(c.win),
    doc: c.doc,
    win: c.win,
    base: "",
    checkOpcao: () => true,
    verifyOpcao: () => false,
    fetch: rede,
    ...extra,
  };
}

const evento = (el: Element, tipo: string, extra: object = {}): Event => {
  const Ev = (el.ownerDocument.defaultView as unknown as { Event: typeof Event }).Event;
  const e = new Ev(tipo, { bubbles: true, cancelable: true });
  Object.assign(e, extra);
  el.dispatchEvent(e);
  return e;
};
const enter = (corpo: Element) => evento(corpo, "keydown", { key: "Enter", keyCode: 13 });

/** Botao "Enumerar norma" como a barra do CK4 o cria (nasce desligado). */
function botaoLegis(doc: Document): HTMLElement {
  const b = doc.createElement("a");
  b.className = "cke_button getLegisButtom cke_button_off";
  doc.body.append(b);
  return b;
}
const travas = (i: { eventosDisparados: string[] }) => i.eventosDisparados.filter((e) => e === "lockSnapshot").length;

export async function verificarLegistica(): Promise<void> {
  secao("legistica: numeracao");
  igual("numeracao: romano(4) e romano(49)", [romano(4), romano(49), romano(1), romano(1994)], ["IV", "XLIX", "I", "MCMXCIV"]);
  igual(
    "numeracao: letraDeAlinea(1, 26, 27, 52)",
    [letraDeAlinea(1), letraDeAlinea(26), letraDeAlinea(27), letraDeAlinea(52)],
    ["a", "z", "aa", "az"],
  );
  igual("numeracao: ordinal(1), ordinal(9) e ordinal(10)", [ordinal(1), ordinal(9), ordinal(10)], ["1º", "9º", "10."]);

  secao("legistica: alertas");
  igual("alertas: artigo sem ponto e com minuscula", codigosDeAlerta("Art. a norma vale", "art", "art"), [0, 1]);
  igual("alertas: rotulo tirado sem diferenciar maiusculas (Inc.)", codigosDeAlerta("Inc. correto;", "inc", "inc"), []);
  igual("alertas: inciso com maiuscula", codigosDeAlerta("inc. Errado;", "inc", "inc"), [3]);
  igual("alertas: inciso terminado em 'e' nao alerta", codigosDeAlerta("inc. um e", "inc", "inc"), []);
  igual("alertas: item sem pontuacao e com maiuscula", codigosDeAlerta("Item. Errado", "item", "item"), [4, 5]);
  igual("alertas: paragrafo comeca pelo §, nunca alerta a maiuscula", codigosDeAlerta("§ texto.", "par", "par"), []);
  checar(
    "alertas: texto dos codigos 0 e 1 corrigido (devem ser)",
    textoDosAlertas([0, 1]).startsWith("Artigos e parágrafos devem ser terminados") && textoDosAlertas([0, 1]).includes("letra maiúscula"),
    textoDosAlertas([0, 1]),
  );
  checar("alertas: 'ponto e vírgula' no texto dos itens", textoDosAlertas([4]).includes("ponto e vírgula (;)"), textoDosAlertas([4]));
  igual("alertas: item terminado em ':' alerta (a regra nao aceita dois pontos)", codigosDeAlerta("item. lista:", "item", "item"), [4]);
  checar(
    "alertas: o texto dos itens so promete o que a regra aceita (ponto final ou ponto e virgula, sem dois pontos)",
    textoDosAlertas([4]).includes("ponto final (.) ou ponto e vírgula (;)") && !textoDosAlertas([4]).includes(":"),
    textoDosAlertas([4]),
  );

  secao("legistica: golden do legado (sei-legis.js com as correcoes deliberadas)");
  for (const caso of GOLDEN) {
    try {
      const corpo = corpoCom(caso.secao);
      pipeline(corpo, caso);
      igual(`golden: ${caso.nome}`, normalizarLegistica(serializar(corpo)), caso.saida);
    } catch (e) {
      checar(`golden: ${caso.nome}`, false, e instanceof Error ? (e.stack ?? e.message) : String(e));
    }
  }

  secao("legistica: idempotente");
  for (const caso of GOLDEN) {
    try {
      const corpo = corpoCom(caso.secao);
      enumerarNorma(corpo, { manterEstilo: caso.manterEstilo });
      const html = serializar(corpo);
      const nos = todosOsNos(corpo);
      enumerarNorma(corpo, { manterEstilo: caso.manterEstilo });
      const nos2 = todosOsNos(corpo);
      checar(
        `idempotente: ${caso.nome}: o 2o passe do enumerarNorma da o mesmo HTML e nao troca nenhum no`,
        serializar(corpo) === html && nos.length === nos2.length && nos.every((n, i) => n === nos2[i]),
        { antes: html, depois: serializar(corpo) },
      );
      // o ciclo inteiro (enumerar + referencias + normas) tambem: o Enter seguinte nao reescreve o que ja esta certo.
      // Excecao herdada do legado: a 2a "@sigla" igual no mesmo paragrafo so e embrulhada no ciclo seguinte (a 1a ja
      // virou o titulo da norma e o "ja tem refext com esse texto" deixa de valer), e dali em diante nao muda mais.
      const corpoB = corpoCom(caso.secao);
      pipeline(corpoB, caso);
      if (caso.nome.startsWith("referencias externas: @Lei8666 repetida")) {
        pipeline(corpoB, caso);
        igual(
          `idempotente: ${caso.nome}: a 2a @Lei8666 do paragrafo vira referencia no ciclo seguinte (como no legado)`,
          Array.from(corpoB.querySelectorAll("p")[1]?.querySelectorAll(".legis.refext.refok a") ?? []).map((a) => a.textContent),
          ["Lei nº 8.666, de 1993", "Lei nº 8.666, de 1993"],
        );
      }
      const htmlB = serializar(corpoB);
      const nosB = todosOsNos(corpoB);
      pipeline(corpoB, caso);
      const nosB2 = todosOsNos(corpoB);
      checar(
        `idempotente: ${caso.nome}: o ciclo completo repetido nao muda nada`,
        serializar(corpoB) === htmlB && nosB.length === nosB2.length && nosB.every((n, i) => n === nosB2[i]),
        { antes: htmlB, depois: serializar(corpoB) },
      );
    } catch (e) {
      checar(`idempotente: ${caso.nome}`, false, e instanceof Error ? (e.stack ?? e.message) : String(e));
    }
  }
  {
    // paragrafo que a legistica nao altera guarda o &nbsp; (decisao 4); o alterado o troca por espaco
    const corpo = corpoCom("<p>Texto&nbsp;livre, sem dispositivo.</p><p>Art. Primeiro&nbsp;artigo.</p>");
    enumerarNorma(corpo, { manterEstilo: false });
    const [p1, p2] = Array.from(corpo.querySelectorAll("p"));
    checar("nbsp: paragrafo intocado guarda o &nbsp;", p1?.textContent === "Texto\u00a0livre, sem dispositivo.", p1?.textContent);
    checar("nbsp: paragrafo enumerado troca o &nbsp; por espaco", p2?.textContent === "Art. 1º Primeiro artigo.", p2?.textContent);
  }

  secao("legistica: sem innerHTML com conteudo do documento ou da API");
  {
    const corpo = corpoCom("<p>art. &lt;img src=x onerror=alert(1)&gt;</p>");
    enumerarNorma(corpo, { manterEstilo: false });
    atualizarReferenciasInternas(corpo);
    checar(
      "sem innerHTML: o texto '<img onerror>' do paragrafo continua texto",
      !corpo.querySelector("img") &&
        (corpo.textContent ?? "").includes("<img src=x onerror=alert(1)>") &&
        !!corpo.querySelector("span.legis.art"),
      serializar(corpo),
    );
    const corpo2 = corpoCom("<p>Art. Aplica-se a @Lei1.</p>");
    enumerarNorma(corpo2, { manterEstilo: false });
    aplicarNormas(corpo2, { lei1: { titulo: "<b>x</b>", url: "javascript:alert(1)" } });
    const a = corpo2.querySelector(".legis.refext a");
    checar(
      "sem innerHTML: norma com titulo '<b>x</b>' e url javascript: vira <a> sem href e com o texto literal",
      !!a && !a.hasAttribute("href") && a.textContent === "<b>x</b>" && !corpo2.querySelector("b"),
      serializar(corpo2),
    );
    const fontes = ["numeracao", "enumerar", "referencias", "alertas"]
      .map((m) => `../../src/util/legistica/${m}.ts`)
      .concat("../../src/recursos/legistica.ts")
      .map((f) => readFileSync(new URL(f, import.meta.url), "utf8"));
    checar(
      "sem innerHTML: nenhum arquivo do motor ou do recurso usa innerHTML/outerHTML/insertAdjacentHTML",
      fontes.every((f) => !/innerHTML|outerHTML|insertAdjacentHTML/.test(f)),
    );
  }

  secao("legistica: robustez (o legado lancava)");
  // "Sensato": nada lanca e a ancora sai so com os niveis que existem (sem CAP. antes, a secao nao inventa capitulo).
  try {
    const corpo = corpoCom("<p>Sec. Das disposições gerais</p><p>Sub. Dos requisitos</p>");
    enumerarNorma(corpo, { manterEstilo: false });
    const [sec, sub] = Array.from(corpo.querySelectorAll("span.legis a"));
    igual(
      "robustez: Sec. e Sub. sem CAP. antes enumeram com a ancora sem o capitulo",
      [sec?.getAttribute("name"), sec?.getAttribute("data-sec"), sec?.hasAttribute("data-cap"), sub?.getAttribute("name")],
      ["secaoi", "i", false, "secaoisubsecaoi"],
    );
    igual(
      "robustez: Sec. e Sub. sem CAP. antes: os rotulos",
      Array.from(corpo.querySelectorAll("span.legis")).map((s) => s.textContent),
      ["Seção I", "Subseção I"],
    );
  } catch (e) {
    checar("robustez: Sec. e Sub. sem CAP. antes", false, String(e));
  }
  // "Sensato": a alinea sem inciso antes fica pendurada direto no artigo (sem data-inc), e o item idem.
  try {
    const corpo = corpoCom("<p>Art. Fica instituído:</p><p>Alin. primeira;</p><p>Item. primeiro.</p>");
    enumerarNorma(corpo, { manterEstilo: false });
    const [, alin, item] = Array.from(corpo.querySelectorAll("span.legis"));
    const ancoraAlin = alin?.querySelector("a");
    igual(
      "robustez: Alin. sem Inc. antes enumera a) com a ancora sem o inciso",
      [alin?.textContent, ancoraAlin?.getAttribute("name"), ancoraAlin?.hasAttribute("data-inc"), ancoraAlin?.getAttribute("data-alin")],
      ["a)", "art1a", false, "a"],
    );
    igual("robustez: Item. depois da alinea sem inciso tambem enumera", item?.textContent, "1.");
  } catch (e) {
    checar("robustez: Alin. sem Inc. antes", false, String(e));
  }
  // "Sensato": a norma repetida cujo titulo nao tem virgula (nao da para tirar o dia e o mes) mantem o titulo inteiro.
  try {
    const CF = { titulo: "Constituição da República Federativa do Brasil de 1988", url: "https://www.planalto.gov.br/cf.htm" };
    const corpo = corpoCom("<p>Art. Conforme a @CF.</p><p>Art. De novo a @CF.</p>");
    pipeline(corpo, { manterEstilo: false, normas: { cf: CF } });
    igual(
      "robustez: @CF repetida (titulo sem virgula) mantem o titulo inteiro nas duas",
      Array.from(corpo.querySelectorAll(".legis.refext.refok a")).map((a) => a.textContent),
      [CF.titulo, CF.titulo],
    );
  } catch (e) {
    checar("robustez: @CF repetida", false, String(e));
  }
  // "Sensato": cada referencia resolve para o seu dispositivo; a mais curta nao casa o prefixo da mais longa ja trocada.
  try {
    const corpo = corpoCom(
      [
        ...Array.from({ length: 10 }, (_, i) => `<p>Art. Artigo ${i + 1}.</p>`),
        ...Array.from({ length: 10 }, (_, i) => `<p>§ Parágrafo ${i + 1}.</p>`),
        "<p>Art. Conforme #art10§10 e #art10.</p>",
      ].join(""),
    );
    pipeline(corpo, { manterEstilo: false, normas: {} });
    const ultimo = Array.from(corpo.querySelectorAll("p")).at(-1) as Element;
    igual(
      "robustez: #art10 depois de #art10§10 no mesmo paragrafo: cada uma para o seu dispositivo",
      Array.from(ultimo.querySelectorAll("a[href]")).map((a) => [a.getAttribute("href"), a.textContent]),
      [
        ["#art10§10", "art. 10, § 10"],
        ["#art10", "art. 10"],
      ],
    );
    checar("robustez: #art10 depois de #art10§10: nenhuma referencia com erro", !ultimo.querySelector(".error"), serializar(ultimo));
  } catch (e) {
    checar("robustez: #art10 depois de #art10§10", false, String(e));
  }

  secao("legistica: removeEnum nao come texto (numeracao digitada a mao, so o nome exato do nivel + numeral)");
  {
    const intocados = [
      "Departamento 3 da casa",
      "Parte 2 do anexo",
      "Anexo técnico disponível",
      "Capítulo da história",
      "Artigos 5 e 6 citados",
    ];
    const corpo = corpoCom([...intocados.map((t) => `<p>${t}</p>`), "<p>artigo 5º da Lei</p>", "<p>Art. 10. Décimo.</p>"].join(""));
    enumerarNorma(corpo, { manterEstilo: false });
    const ps = Array.from(corpo.querySelectorAll("p"));
    igual(
      "removeEnum nao come texto: 'Departamento 3', 'Parte 2', 'Anexo tecnico', 'Capitulo da', 'Artigos 5' ficam como estao",
      ps.slice(0, intocados.length).map((p) => serializarNo(p)),
      intocados.map((t) => `<p>${t}</p>`),
    );
    const artigo = ps[intocados.length] as Element;
    checar(
      "removeEnum nao come texto: 'artigo 5º da Lei' vira dispositivo e so 'artigo 5º' e trocado ('da Lei' fica)",
      artigo.querySelector("span.legis.auto.art")?.textContent === "Art. 1º" && artigo.textContent === "Art. 1º da Lei",
      serializarNo(artigo),
    );
    checar(
      "removeEnum nao come texto: 'Art. 10.' (numero com ponto) vira o artigo seguinte",
      (ps[intocados.length + 1] as Element).textContent === "Art. 2º Décimo.",
      serializarNo(ps[intocados.length + 1] as Element),
    );
  }

  secao("legistica: numero digitado com 'o' de ordinal, virgula ou sufixo de dispositivo acrescido");
  {
    // "9o" (letra o no lugar do ordinal) e "5º," (pontuacao colada) sao numeros digitados: trocados pelo enumerado,
    // sem duplicar. A virgula e o ponto e virgula ficam no texto, depois do numero (o ponto do "10." some, como hoje).
    const corpo = corpoCom(
      [
        "<p>Art. 9o Fica criado.</p>",
        "<p>§ 2o Texto.</p>",
        "<p>Art. 5º, caput.</p>",
        "<p>Art. 7O; seguinte.</p>",
        "<p>Art. 1º-A Acrescido.</p>",
        "<p>§ 3º-B Acrescido.</p>",
        "<p>§4º-A Acrescido.</p>",
      ].join(""),
    );
    enumerarNorma(corpo, { manterEstilo: false });
    const ps = Array.from(corpo.querySelectorAll("p"));
    const texto = (i: number) => (ps[i] as Element).textContent;
    igual("digitado: 'Art. 9o Fica criado.' vira 'Art. 1º Fica criado.' (sem o 9o duplicado)", texto(0), "Art. 1º Fica criado.");
    igual("digitado: '§ 2o Texto.' (unico do artigo) vira 'Parágrafo único. Texto.'", texto(1), "Parágrafo único. Texto.");
    igual("digitado: 'Art. 5º, caput.' vira 'Art. 2º, caput.' (a virgula fica depois do numero)", texto(2), "Art. 2º, caput.");
    igual("digitado: 'Art. 7O; seguinte.' (O maiusculo) vira 'Art. 3º; seguinte.'", texto(3), "Art. 3º; seguinte.");
    igual(
      "digitado: dispositivo acrescido ('Art. 1º-A', '§ 3º-B', '§4º-A') fica como esta, sem rotulo prefixado",
      ps.slice(4).map((p) => serializarNo(p)),
      ["<p>Art. 1º-A Acrescido.</p>", "<p>§ 3º-B Acrescido.</p>", "<p>§4º-A Acrescido.</p>"],
    );
    // com "@sigla" o 1o passe cria o span.legis.refext; o 2o passe nao pode tomar o paragrafo por dispositivo
    const comArroba = corpoCom("<p>Art. 1º-A Conforme @Lei8666.</p>");
    enumerarNorma(comArroba, { manterEstilo: false });
    enumerarNorma(comArroba, { manterEstilo: false });
    checar(
      "digitado: 'Art. 1º-A' com @sigla continua sem rotulo no 2o passe",
      !comArroba.querySelector("span.legis.art") && comArroba.textContent === "Art. 1º-A Conforme @Lei8666.",
      serializar(comArroba),
    );
  }

  secao("legistica: paragrafo que comeca por referencia interna resolvida nao vira dispositivo (idempotencia)");
  {
    // O texto da referencia resolvida ("Anexo I", "Capítulo II", "art. 2º") e da legistica, nao numeracao digitada:
    // nem o passo 1 (digitado) nem o 3 (1o token) podem le-lo, senao o 2o passe cria um nivel a mais. ("CAPÍTULO"
    // sozinho nao e rotulo reconhecido, so "ANEXO" e: fica como esta, como no legado.)
    const casos: Array<[string, string, string[]]> = [
      [
        "#anexoi",
        "<p>Art. Um.</p><p>ANEXO I</p><p>Art. Dois.</p><p>#anexoi contem a tabela.</p><p>ANEXO</p><p>Art. Tres.</p>",
        ["Art. 1º Um.", "ANEXO I", "Art. 1º Dois.", "Anexo I contem a tabela.", "ANEXO II", "Art. 1º Tres."],
      ],
      [
        "#capituloii",
        "<p>CAPÍTULO I</p><p>Art. Um.</p><p>CAPÍTULO II</p><p>Art. Dois.</p><p>#capituloii trata do resto.</p><p>CAPÍTULO</p><p>Art. Tres.</p>",
        ["CAPÍTULO I", "Art. 1º Um.", "CAPÍTULO II", "Art. 2º Dois.", "Capítulo II trata do resto.", "CAPÍTULO", "Art. 3º Tres."],
      ],
      [
        "#art2",
        "<p>Art. Um.</p><p>Art. Dois.</p><p>#art2 aplica-se.</p><p>Art. Tres.</p>",
        ["Art. 1º Um.", "Art. 2º Dois.", "art. 2º aplica-se.", "Art. 3º Tres."],
      ],
    ];
    for (const [nome, html, esperado] of casos) {
      const corpo = corpoCom(html);
      pipeline(corpo, { manterEstilo: false, normas: {} });
      const um = serializar(corpo);
      igual(
        `referencia no inicio (${nome}): 1o passe`,
        Array.from(corpo.querySelectorAll("p")).map((p) => p.textContent),
        esperado,
      );
      pipeline(corpo, { manterEstilo: false, normas: {} });
      igual(`referencia no inicio (${nome}): o 2o passe nao muda nada`, serializar(corpo), um);
      checar(
        `referencia no inicio (${nome}): o paragrafo da referencia fica sem classe nem span de dispositivo`,
        (() => {
          const p = Array.from(corpo.querySelectorAll("p")).find((x) => x.querySelector(".legis.ref")) as Element;
          return !p.hasAttribute("class") && !Array.from(p.querySelectorAll(".legis")).some((s) => !s.classList.contains("ref"));
        })(),
        serializar(corpo),
      );
    }
    // "@sigla" no meio dos casos do achado 1 continua idempotente
    const arroba = corpoCom("<p>Art. 1º-A Conforme @Lei8666.</p><p>Art. 9o Conforme @Lei8666.</p>");
    const normas = { lei8666: { titulo: "Lei nº 8.666, de 21 de junho de 1993", url: "https://x.test/" } };
    pipeline(arroba, { manterEstilo: false, normas });
    const umA = serializar(arroba);
    igual(
      "referencia no inicio: 'Art. 1º-A @Lei8666' e 'Art. 9o @Lei8666' no 1o passe",
      Array.from(arroba.querySelectorAll("p")).map((p) => p.textContent),
      // a 2a citacao da mesma norma sai abreviada (aplicarNormas, como o legado)
      ["Art. 1º-A Conforme Lei nº 8.666, de 21 de junho de 1993.", "Art. 1º Conforme Lei nº 8.666, de 1993."],
    );
    pipeline(arroba, { manterEstilo: false, normas });
    igual("referencia no inicio: 'Art. 1º-A @Lei8666' e 'Art. 9o @Lei8666' idempotentes", serializar(arroba), umA);
  }

  secao("legistica: siglasExternas");
  {
    const corpo = corpoCom("<p>Art. Aplica-se a @Lei8666, a @CF e a @Lei8666/art5.</p>");
    enumerarNorma(corpo, { manterEstilo: false });
    igual("siglasExternas: siglas das referencias externas nao resolvidas, sem repetir", siglasExternas(corpo), ["lei8666", "cf"]);
    aplicarNormas(corpo, { lei8666: { titulo: "Lei nº 8.666, de 21 de junho de 1993", url: "https://x.test/" } });
    igual("siglasExternas: a resolvida sai; a sem norma (erro) continua para a proxima tentativa", siglasExternas(corpo), ["cf"]);
  }

  secao("legistica: recurso, CK4 falso");
  {
    const f = criarCk4({
      secoes: [
        { nome: "txaEditor_1", titulo: "Cabeçalho", html: "<p>Art. Cabeçalho não se enumera.</p>", somenteLeitura: true },
        { nome: "txaEditor_2", titulo: "Corpo do Texto", html: "<p>Art. Primeiro, conforme a @Lei8666.</p><p>Art. Segundo.</p>" },
      ],
    });
    const rede = redeFalsa((x) =>
      x.url.includes("/normas/resolver") ? resposta({ resultados: { lei8666: LEI_8666_API } }) : resposta({}, 404),
    );
    const ctx = ctxDe(f, rede.rede);
    const g = legistica.globais(ctx) as Record<string, Fn>;
    checar("recurso: o global e initLegis (o nome que o catalogo da barra chama)", typeof g.initLegis === "function");
    legistica.iniciar?.(ctx);
    const botao = botaoLegis(f.doc);
    const botao2 = botaoLegis(f.doc);
    const cab = f.instancia("txaEditor_1");
    const corpo = f.instancia("txaEditor_2");
    const cabAntes = serializar(cab.corpo);

    g.initLegis(botao);
    checar(
      "recurso: initLegis liga (cke_button_on em todo .getLegisButtom)",
      [botao, botao2].every((b) => b.classList.contains("cke_button_on") && !b.classList.contains("cke_button_off")),
    );
    igual(
      "recurso: initLegis enumera a instancia editavel",
      Array.from(corpo.corpo.querySelectorAll("span.legis.art")).map((s) => s.textContent),
      ["Art. 1º", "Art. 2º"],
    );
    igual("recurso: a instancia somente leitura fica intocada", serializar(cab.corpo), cabAntes);
    await tique();
    igual("recurso: @Lei8666 chama a rede falsa uma vez", rede.chamadas.length, 1);
    igual("recurso: a chamada leva a sigla lei8666", JSON.parse(String(rede.chamadas[0]?.init?.body ?? "{}")).refs, ["lei8666"]);
    checar(
      "recurso: a norma resolvida entra no documento (refok com o titulo e o apelido)",
      corpo.corpo.querySelector(".legis.refext.refok a")?.textContent === "Lei nº 8.666, de 21 de junho de 1993 (Lei de Licitações)",
      serializar(corpo.corpo),
    );

    // Enter com o modo ligado: o CK4 ja criou o paragrafo novo como o CK4 real o cria (a classe do de cima e um <br>,
    // com o cursor nele); a legistica roda depois (setTimeout 0)
    corpo.corpo.append(
      ...htmlParaNos(corpo.corpo.ownerDocument, '<p>Art. Terceiro.</p><p class="Texto_Justificado_Recuo_Primeira_Linha"><br></p>'),
    );
    const brDoCursor = corpo.corpo.querySelectorAll("p")[3]?.firstChild;
    const travasAntes = travas(corpo);
    enter(corpo.corpo);
    checar(
      "recurso: o Enter nao enumera na hora (espera o CK4 criar o paragrafo)",
      !corpo.corpo.querySelectorAll("p")[2]?.querySelector(".legis"),
    );
    await tique();
    const ps = Array.from(corpo.corpo.querySelectorAll("p"));
    checar(
      "recurso: Enter com o modo ligado reenumera",
      ps[2]?.querySelector("span.legis.art")?.textContent === "Art. 3º",
      serializar(corpo.corpo),
    );
    checar(
      "recurso: o paragrafo novo do cursor (<p class><br></p> do CK4) fica intocado: o mesmo <br>, a mesma classe",
      ps[3]?.childNodes.length === 1 &&
        ps[3]?.firstChild === brDoCursor &&
        (brDoCursor as Element | undefined)?.localName === "br" &&
        ps[3]?.getAttribute("class") === "Texto_Justificado_Recuo_Primeira_Linha",
      ps[3] ? serializarNo(ps[3]) : "",
    );
    igual("recurso: a enumeracao de um Enter e um withEdit (um passo de desfazer)", travas(corpo) - travasAntes, 1);
    igual("recurso: o Enter sem @ novo nao chama a rede de novo", rede.chamadas.length, 1);

    // Alerta: delegacao no corpo (vale para o span criado depois, sem ouvinte proprio)
    corpo.corpo.append(...htmlParaNos(corpo.corpo.ownerDocument, "<p>Art. sem ponto final</p>"));
    enter(corpo.corpo);
    await tique();
    const alerta = corpo.corpo.querySelector("span.legis.alert") as Element;
    checar(
      "alerta: o artigo sem ponto final ganha o alerta",
      !!alerta?.querySelector("span.tooltips[data-text-tip='0,1']"),
      serializar(corpo.corpo),
    );
    evento(alerta.querySelector("a") ?? alerta, "mouseover");
    const tip = alerta.querySelector("span.tooltips") as HTMLElement;
    checar(
      "alerta: passar o mouse mostra o span.tooltips com o texto dos codigos",
      (tip?.textContent ?? "").includes(textoDosAlertas([0, 1])) && !/display:\s*none/.test(tip?.getAttribute("style") ?? ""),
      tip?.getAttribute("style"),
    );
    checar(
      "alerta: e o 'dois cliques para ignorar alerta'",
      tip?.querySelector(".ignoretext")?.textContent === "dois cliques para ignorar alerta",
    );
    evento(alerta, "mouseout");
    checar(
      "alerta: tirar o mouse esvazia e esconde",
      tip?.childNodes.length === 0 && /display:\s*none/.test(tip?.getAttribute("style") ?? ""),
    );
    evento(alerta, "dblclick");
    checar(
      "alerta: duplo clique poe ignoretip e tira o alerta",
      alerta.classList.contains("ignoretip") && !alerta.classList.contains("alert") && !alerta.querySelector("span.tooltips"),
      serializar(alerta),
    );
    // span com alerta posto por fora (sem passar pelo motor): a delegacao no corpo o atende do mesmo jeito
    corpo.corpo.append(
      ...htmlParaNos(
        corpo.corpo.ownerDocument,
        '<p><span contenteditable="false" class="legis inc alert" data-ref="x"><span class="tooltips" style="display:none" data-text-tip="3"></span><a name="z"></a>I -</span> X</p>',
      ),
    );
    const avulso = corpo.corpo.querySelector('span[data-ref="x"]') as Element;
    evento(avulso, "mouseover");
    checar(
      "alerta: delegacao no corpo (span criado depois, sem ouvinte proprio)",
      (avulso.querySelector("span.tooltips")?.textContent ?? "").includes(textoDosAlertas([3])),
    );
    evento(avulso, "mouseout");
    avulso.closest("p")?.remove();

    // Enter no meio de um artigo ja enumerado: o CK4 parte o paragrafo e o cursor fica no pedaco novo. O pedaco (texto
    // do usuario) nao some, nao duplica e nao e recriado; o artigo de cima so tem o que muda (o span), o texto dele fica.
    const segundo = corpo.corpo.querySelectorAll("p")[1] as Element;
    const textoDoSegundo = Array.from(segundo.childNodes).find((n) => n.nodeType === 3) as Text;
    const pedaco = corpo.corpo.ownerDocument.createElement("p");
    const textoDoCursor = corpo.corpo.ownerDocument.createTextNode("continuação do segundo artigo");
    pedaco.append(textoDoCursor);
    segundo.after(pedaco);
    enter(corpo.corpo);
    await tique();
    checar(
      "recurso: Enter no meio de um artigo: o pedaco do cursor fica intacto (mesmo no de texto, sem classe nem span)",
      pedaco.isConnected &&
        pedaco.childNodes.length === 1 &&
        pedaco.firstChild === textoDoCursor &&
        textoDoCursor.data === "continuação do segundo artigo" &&
        !pedaco.hasAttribute("class"),
      serializar(pedaco),
    );
    checar(
      "recurso: Enter no meio de um artigo: o texto do artigo de cima e o mesmo no",
      textoDoSegundo.isConnected && textoDoSegundo.parentNode === segundo,
    );
    igual(
      "recurso: Enter no meio de um artigo: a numeracao segue",
      Array.from(corpo.corpo.querySelectorAll("span.legis.art")).map((s) => s.textContent),
      ["Art. 1º", "Art. 2º", "Art. 3º", "Art. 4º"],
    );

    // Desligar: contenteditable="true" em todo .legis; Enter nao faz mais nada
    g.initLegis(botao);
    checar(
      "recurso: desligar volta o botao para cke_button_off",
      botao.classList.contains("cke_button_off") && !botao.classList.contains("cke_button_on"),
    );
    const legis = Array.from(corpo.corpo.querySelectorAll(".legis"));
    checar(
      "recurso: desligar poe contenteditable=true em todo .legis",
      legis.length > 0 && legis.every((s) => s.getAttribute("contenteditable") === "true"),
      serializar(corpo.corpo),
    );
    corpo.corpo.append(...htmlParaNos(corpo.corpo.ownerDocument, "<p>Art. Quarto.</p>"));
    const antesDesligado = serializar(corpo.corpo);
    const travasDesligado = travas(corpo);
    enter(corpo.corpo);
    await tique();
    igual("recurso: Enter com o modo desligado nao faz nada", serializar(corpo.corpo), antesDesligado);
    igual("recurso: Enter com o modo desligado nao abre passo de desfazer", travas(corpo), travasDesligado);
    evento(corpo.corpo.querySelector("span.legis.alert") ?? corpo.corpo, "mouseover");
    checar("alerta: com o modo desligado o mouse nao escreve no documento", serializar(corpo.corpo) === antesDesligado);

    // Corpo trocado (setData / Codigo-Fonte recria o iframe): o ouvinte vai para o corpo novo; o velho nao age mais
    g.initLegis(botao);
    const velho = corpo.corpo;
    corpo.trocarDocumento("<p>Art. Novo corpo.</p>");
    corpo.fire("contentDom");
    const novo = corpo.corpo;
    novo.append(...htmlParaNos(novo.ownerDocument, "<p>Art. Segundo do novo.</p>"));
    const velhoAntes = serializar(velho);
    enter(velho);
    await tique();
    checar(
      "recurso: Enter no corpo velho (trocado) nao age em nenhum dos dois",
      serializar(velho) === velhoAntes && !novo.querySelector(".legis"),
      serializar(novo),
    );
    enter(novo);
    await tique();
    igual(
      "recurso: o corpo novo recebe o ouvinte do Enter (contentDom)",
      Array.from(novo.querySelectorAll("span.legis.art")).map((s) => s.textContent),
      ["Art. 1º", "Art. 2º"],
    );
    const t0 = travas(corpo);
    corpo.fire("contentDom");
    enter(novo);
    await tique();
    igual("recurso: contentDom repetido nao duplica o ouvinte (um withEdit por Enter)", travas(corpo) - t0, 1);
  }

  secao("legistica: foco (o withEdit do CK4 chama focus)");
  {
    const f = criarCk4({
      secoes: [
        { nome: "txaEditor_1", titulo: "Cabeçalho", html: "<p>cab</p>", somenteLeitura: true },
        { nome: "txaEditor_2", titulo: "Processo", html: "<p>Art. Primeiro.</p>" },
        { nome: "txaEditor_3", titulo: "Corpo do Texto", html: "<p>Art. Conforme a @Lei8666.</p>" },
      ],
    });
    const focos: string[] = [];
    for (const nome of ["txaEditor_1", "txaEditor_2", "txaEditor_3"]) {
      const i = f.instancia(nome);
      const original = i.focus.bind(i);
      i.focus = () => {
        focos.push(nome);
        original();
      };
    }
    let liberar: (r: Response) => void = () => {};
    const rede = redeFalsa(() => new Promise<Response>((r) => (liberar = r)));
    const ctx = ctxDe(f, rede.rede);
    const g = legistica.globais(ctx) as Record<string, Fn>;
    legistica.iniciar?.(ctx);
    const botao = botaoLegis(f.doc);
    f.focar("txaEditor_2");
    g.initLegis(botao);
    igual("foco: ligar com duas secoes editaveis devolve o foco a que o tinha (nao fica na ultima)", focos.at(-1), "txaEditor_2");
    checar("foco: e as duas foram enumeradas", !!f.instancia("txaEditor_3").corpo.querySelector("span.legis.art"));
    // durante a consulta o usuario vai para outra secao; a resposta tardia aplica a norma sem puxar o foco de volta
    f.focar("txaEditor_1");
    focos.length = 0;
    liberar(resposta({ resultados: { lei8666: LEI_8666_API } }));
    await tique();
    checar("foco: a resposta tardia aplicou a norma", !!f.instancia("txaEditor_3").corpo.querySelector(".legis.refext.refok"));
    igual("foco: a resposta tardia devolve o foco a secao em que o usuario esta", focos.at(-1), "txaEditor_1");
    // desligar tambem passa por todas as secoes
    f.focar("txaEditor_2");
    focos.length = 0;
    g.initLegis(botao);
    igual("foco: desligar devolve o foco a que o tinha", focos.at(-1), "txaEditor_2");
  }

  secao("legistica: recurso nos dois editores (no CK5 so alterna o botao)");
  await nosDoisEditores("legistica", async (c: CasoEditor) => {
    const rede = redeFalsa(() => resposta({ resultados: {} }));
    const ctx = ctxDe(c, rede.rede);
    const g = legistica.globais(ctx) as Record<string, Fn>;
    legistica.iniciar?.(ctx);
    const botao = botaoLegis(c.doc);
    const corpo = c.versao === 4 ? (c.ed as FalsoCk4).instancia("txaEditor_1").corpo : c.doc.body;
    corpo.append(...htmlParaNos(corpo.ownerDocument, "<p>Art. Único.</p>"));
    const paragrafos = () => Array.from(corpo.querySelectorAll("p")).map(serializarNo).join("");
    const antes = paragrafos();
    g.initLegis(botao);
    checar(`legistica [CK${c.versao}]: initLegis liga o botao`, botao.classList.contains("cke_button_on"));
    if (c.versao === 4) checar("legistica [CK4]: enumera", !!corpo.querySelector("span.legis.art"));
    else igual("legistica [CK5]: nao escreve no documento", paragrafos(), antes);
    g.initLegis(botao);
    checar(`legistica [CK${c.versao}]: initLegis de novo desliga`, botao.classList.contains("cke_button_off"));
    igual(`legistica [CK${c.versao}]: nenhuma chamada de rede`, rede.chamadas.length, 0);
  });
}
