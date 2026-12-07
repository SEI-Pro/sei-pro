import { textoAleatorio } from "../aleatorio";
import { valorRomano } from "../capitalizar";
import { codigosDeAlerta, type TipoDispositivo } from "./alertas";
import { letraDeAlinea, ordinal, romano } from "./numeracao";

/**
 * Motor do modo "Enumerar norma" (porte de `removeEnum`, `cleanLegis`, `updateLegis` e `getParUnico` de
 * `sei-legis.js`, legado apagado em 07/12/2026). Funcoes puras sobre o DOM da secao: nada de texto HTML. O legado
 * reescrevia cada `<p>` inteiro (`html().replace(...)` + reparse), o que recriava todos os nos e fazia o cursor pular; aqui:
 *  - o "primeiro token" do paragrafo e achado nos nos de texto (o texto que o legado via, com o rotulo de cada
 *    `span.legis.<tipo>` ja enumerado de volta ao rotulo curto, como o `cleanLegis` fazia) e trocado por elementos
 *    criados; o `span.legis.<tipo>` que ja existe tem so os filhos trocados (ancora `a[name][data-*]` + texto);
 *  - cada mudanca compara antes de escrever: o paragrafo que ja esta certo nao e tocado;
 *  - `&nbsp;` e U+200B viram espaco so nos paragrafos que a legistica altera (o legado trocava em todos).
 *
 * O que o legado faz e o motor reproduz de proposito (o golden `tests/legado-legistica.json` o congela): contadores
 * "velhos" (a alinea depois de um artigo sem inciso usa o ultimo inciso visto), a subsecao que nao reinicia a cada
 * secao, o item que nao reinicia a cada inciso e cujo `name` nao leva a letra da alinea, o paragrafo unico decidido
 * pela ausencia de `art<N>§2` na secao inteira. O que o legado nao aguentava (lancava) e aqui sai sensato: secao,
 * subsecao ou alinea sem o nivel de cima ganham a ancora so com os niveis que existem.
 */

export type TipoLegis = "anexo" | "tit" | "cap" | "sec" | "sub" | "art" | "par" | "inc" | "alin" | "item";

/** Ordem do legado: a do `cleanLegis` (o ultimo tipo presente na classe vence) e a da busca do tipo no 1o token. */
const TIPOS: readonly TipoLegis[] = ["anexo", "tit", "cap", "sec", "sub", "art", "par", "inc", "alin", "item"];

/** Rotulo curto (o texto que o `cleanLegis` punha no span) e chave que identifica o tipo no 1o token. */
export const ROTULO_CURTO: Record<TipoLegis, string> = {
  anexo: "anexo.",
  tit: "tit.",
  cap: "cap.",
  sec: "sec.",
  sub: "sub.",
  art: "art.",
  par: "§",
  inc: "inc.",
  alin: "alin.",
  item: "item.",
};

const ESTRUTURA = new Set<TipoLegis>(["anexo", "tit", "cap", "sec", "sub"]);
const DISPOSITIVOS = new Set<TipoLegis>(["art", "par", "inc", "alin", "item"]);
/** Tipos cujo span NOVO leva um espaco depois (o `'</span> '` do legado). */
const COM_ESPACO = new Set<TipoLegis>(["inc", "alin", "item"]);
/** Tipos que ganham `&nbsp;` no fim quando o dispositivo nasce sem texto (o `spaceBlank` do legado). */
const COM_NBSP = DISPOSITIVOS;

const CLASSE_ESTRUTURA = "Texto_Centralizado";
const CLASSE_DISPOSITIVO = "Texto_Justificado_Recuo_Primeira_Linha";

export interface OpcoesEnumerar {
  /** Opcao `estilolegistica`: manter a classe de cada paragrafo (senao a legistica impoe a de cada tipo). */
  manterEstilo: boolean;
  /** `data-ref` dos spans novos; o padrao e aleatorio (16 caracteres, o `randomString` do legado). */
  gerarRef?: () => string;
}

// ---------------------------------------------------------------------------------------------------------------
// Utilitarios de DOM
// ---------------------------------------------------------------------------------------------------------------

const espacos = (s: string) => s.replace(/[\u00a0\u200b]/g, " ");
const semAcento = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const ehTexto = (n: Node): n is Text => n.nodeType === 3;
const ehElemento = (n: Node): n is Element => n.nodeType === 1;

/** O tipo de um `.legis.<tipo>` (o ultimo da ordem presente na classe), ou null. */
export function tipoDoSpan(el: Element): TipoLegis | null {
  if (!el.classList.contains("legis")) return null;
  let tipo: TipoLegis | null = null;
  for (const t of TIPOS) if (el.classList.contains(t)) tipo = t;
  return tipo;
}

/**
 * Os paragrafos que a legistica le, na ordem: fora de tabela e sem `data-comment="true"`. Os de tabela ganham
 * `data-comment="true"` (o `getNotComment` do legado), so se ainda nao o tem.
 */
export function paragrafosDaSecao(corpo: HTMLElement): HTMLElement[] {
  const lista: HTMLElement[] = [];
  for (const p of Array.from(corpo.querySelectorAll<HTMLElement>("p"))) {
    if (p.closest("table")) {
      if (p.getAttribute("data-comment") !== "true") p.setAttribute("data-comment", "true");
      continue;
    }
    if (p.getAttribute("data-comment") === "true") continue;
    lista.push(p);
  }
  return lista;
}

/** Pedaco do texto do paragrafo: um no de texto ou um span de dispositivo (que conta como o rotulo curto). */
interface Trecho {
  inicio: number;
  texto: string;
  no: Text | null;
  span: Element | null;
}

function trechos(p: Element): Trecho[] {
  const lista: Trecho[] = [];
  let pos = 0;
  const andar = (pai: Node) => {
    for (const n of Array.from(pai.childNodes)) {
      if (ehTexto(n)) {
        const texto = espacos(n.data);
        lista.push({ inicio: pos, texto, no: n, span: null });
        pos += texto.length;
      } else if (ehElemento(n)) {
        const tipo = tipoDoSpan(n);
        if (tipo) {
          const texto = ROTULO_CURTO[tipo];
          lista.push({ inicio: pos, texto, no: null, span: n });
          pos += texto.length;
        } else andar(n);
      }
    }
  };
  andar(p);
  return lista;
}

const textoDe = (ts: Trecho[]) => ts.map((t) => t.texto).join("");

type Local = { span: Element } | { no: Text; de: number; ate: number };

/** Onde fica o trecho [inicio, inicio+tamanho) do texto: dentro de um span de dispositivo ou inteiro num no de texto. */
function localizar(ts: Trecho[], inicio: number, tamanho: number): Local | null {
  for (const t of ts) {
    if (!t.texto.length || inicio < t.inicio || inicio >= t.inicio + t.texto.length) continue;
    if (t.span) return { span: t.span };
    if (t.no && inicio + tamanho <= t.inicio + t.texto.length) return { no: t.no, de: inicio - t.inicio, ate: inicio - t.inicio + tamanho };
    return null;
  }
  return null;
}

/**
 * O 1o caractere visivel (`inicio`) esta em texto de um `.legis` que nao e dispositivo: a referencia interna
 * resolvida ("Anexo I", "Cap\u00edtulo II", "art. 2\u00ba"), a externa ou a com erro. Esse texto e da legistica, nao
 * numeracao digitada: nem o digitado nem o 1o token o leem (senao o 2o passe cria um dispositivo a mais).
 */
function comecaEmLegis(ts: Trecho[], inicio: number): boolean {
  const t = ts.find((x) => x.texto.length > 0 && inicio >= x.inicio && inicio < x.inicio + x.texto.length);
  return !!t?.no?.parentElement?.closest(".legis");
}

/**
 * Troca o trecho [de, ate) do no de texto pelos nos dados; o texto em volta fica em nos de texto. Devolve o no de
 * texto com o que sobra depois do trecho (ou null).
 */
export function substituirTrecho(no: Text, de: number, ate: number, nos: Node[]): Text | null {
  const doc = no.ownerDocument;
  const depois = no.data.slice(ate);
  no.data = no.data.slice(0, de);
  const resto = depois ? doc.createTextNode(depois) : null;
  no.after(...nos, ...(resto ? [resto] : []));
  if (!no.data) no.remove();
  return resto;
}

/** Assinatura de uma lista de nos para comparar "ja esta certo": textos vizinhos juntos, atributos em ordem, estilo sem espacos. */
export function assinatura(nos: ArrayLike<Node>): string {
  let saida = "";
  let texto = "";
  const fechar = () => {
    if (texto) saida += `T${JSON.stringify(texto)}`;
    texto = "";
  };
  for (const n of Array.from(nos)) {
    if (ehTexto(n)) {
      texto += n.data;
      continue;
    }
    fechar();
    if (!ehElemento(n)) continue;
    const atributos = Array.from(n.attributes)
      .map((a) => `${a.name}=${JSON.stringify(a.name === "style" ? a.value.replace(/[\s;]+$/g, "").replace(/\s+/g, "") : a.value)}`)
      .sort()
      .join(" ");
    saida += `<${n.localName} ${atributos}>${assinatura(n.childNodes)}</>`;
  }
  fechar();
  return saida;
}

// ---------------------------------------------------------------------------------------------------------------
// Numeracao (o estado do `updateLegis`)
// ---------------------------------------------------------------------------------------------------------------

interface Contagem {
  anexo: number;
  tit: number;
  cap: number;
  sec: number;
  sub: number;
  art: number;
  par: number;
  inc: number;
  alin: number;
  item: number;
  /** Ultimo numero romano (minusculo) visto de cada nivel; null se o nivel nunca apareceu. */
  ordTit: string | null;
  ordCap: string | null;
  ordSec: string | null;
  ordInc: string | null;
}

const contagemNova = (): Contagem => ({
  anexo: 0,
  tit: 0,
  cap: 0,
  sec: 0,
  sub: 0,
  art: 0,
  par: 0,
  inc: 0,
  alin: 0,
  item: 0,
  ordTit: null,
  ordCap: null,
  ordSec: null,
  ordInc: null,
});

interface Numero {
  rotulo: string;
  atributos: Array<[string, string]>;
}

/** Ancora de nivel estrutural: `name` com os niveis que existem e um `data-<nivel>` por nivel. */
function ancoraEstrutural(niveis: Array<[string, string, string | null]>): Array<[string, string]> {
  const presentes = niveis.filter((n): n is [string, string, string] => n[2] !== null);
  return [
    ["name", presentes.map(([prefixo, , v]) => prefixo + v).join("")],
    ...presentes.map(([, dado, v]): [string, string] => [dado, v]),
  ];
}

/** O numero do proximo dispositivo do tipo (e o avanco dos contadores, com os mesmos zeramentos do legado). */
function proximo(tipo: TipoLegis, c: Contagem): Numero {
  switch (tipo) {
    case "anexo": {
      const r = romano(c.anexo + 1);
      Object.assign(c, { anexo: c.anexo + 1, tit: 0, cap: 0, sec: 0, sub: 0, art: 0, par: 0, inc: 0, alin: 0 });
      return { rotulo: `ANEXO ${r}`, atributos: ancoraEstrutural([["anexo", "data-anexo", r.toLowerCase()]]) };
    }
    case "tit": {
      const r = romano(c.tit + 1);
      Object.assign(c, { tit: c.tit + 1, cap: 0, sec: 0, sub: 0, ordTit: r.toLowerCase() });
      return { rotulo: `TÍTULO ${r}`, atributos: ancoraEstrutural([["titulo", "data-tit", c.ordTit]]) };
    }
    case "cap": {
      const r = romano(c.cap + 1);
      const tit = c.tit > 0 ? c.ordTit : null;
      Object.assign(c, { cap: c.cap + 1, sec: 0, sub: 0, ordCap: r.toLowerCase() });
      return {
        rotulo: `CAPÍTULO ${r}`,
        atributos: ancoraEstrutural([
          ["titulo", "data-tit", tit],
          ["capitulo", "data-cap", c.ordCap],
        ]),
      };
    }
    case "sec": {
      const r = romano(c.sec + 1);
      const tit = c.tit > 0 ? c.ordTit : null;
      Object.assign(c, { sec: c.sec + 1, ordSec: r.toLowerCase() });
      return {
        rotulo: `Seção ${r}`,
        atributos: ancoraEstrutural([
          ["titulo", "data-tit", tit],
          ["capitulo", "data-cap", c.ordCap],
          ["secao", "data-sec", c.ordSec],
        ]),
      };
    }
    case "sub": {
      const r = romano(c.sub + 1);
      const tit = c.tit > 0 ? c.ordTit : null;
      c.sub += 1;
      return {
        rotulo: `Subseção ${r}`,
        atributos: ancoraEstrutural([
          ["titulo", "data-tit", tit],
          ["capitulo", "data-cap", c.ordCap],
          ["secao", "data-sec", c.ordSec],
          ["subsecao", "data-sub", r.toLowerCase()],
        ]),
      };
    }
    case "art": {
      const n = c.art + 1;
      Object.assign(c, { art: n, par: 0, inc: 0, alin: 0 });
      return {
        rotulo: `Art. ${ordinal(n)}`,
        atributos: [
          ["name", `art${n}`],
          ["data-art", String(n)],
        ],
      };
    }
    case "par": {
      const n = c.par + 1;
      Object.assign(c, { par: n, inc: 0, alin: 0 });
      return {
        rotulo: `§ ${ordinal(n)}`,
        atributos: [
          ["name", `art${c.art}§${n}`],
          ["data-art", String(c.art)],
          ["data-par", String(n)],
        ],
      };
    }
    case "inc": {
      const r = romano(c.inc + 1);
      const inc = r.toLowerCase();
      Object.assign(c, { inc: c.inc + 1, alin: 0, ordInc: inc });
      return { rotulo: `${r} -`, atributos: ancoraDeDispositivo(c, inc, []) };
    }
    case "alin": {
      const letra = letraDeAlinea(c.alin + 1);
      Object.assign(c, { alin: c.alin + 1, item: 0 });
      return { rotulo: `${letra})`, atributos: ancoraDeDispositivo(c, `${c.ordInc ?? ""}${letra}`, [["data-alin", letra]]) };
    }
    case "item": {
      const n = c.item + 1;
      c.item = n;
      // o legado zera a letra da alinea depois de cada `Alin.`: o item sai sem ela no `name` e com `data-alin=""`
      return {
        rotulo: `${n}.`,
        atributos: ancoraDeDispositivo(c, `${c.ordInc ?? ""}${n}`, [
          ["data-alin", ""],
          ["data-item", String(n)],
        ]),
      };
    }
  }
}

/** `name` art<N>[§<P>]<sufixo> e os `data-*` de inciso/alinea/item (o inciso so se ja houve um). */
function ancoraDeDispositivo(c: Contagem, sufixo: string, extra: Array<[string, string]>): Array<[string, string]> {
  const par = c.par > 0 ? `§${c.par}` : "";
  const atributos: Array<[string, string]> = [
    ["name", `art${c.art}${par}${sufixo}`],
    ["data-art", String(c.art)],
  ];
  if (c.par > 0) atributos.push(["data-par", String(c.par)]);
  if (c.ordInc !== null) atributos.push(["data-inc", c.ordInc]);
  return [...atributos, ...extra];
}

// ---------------------------------------------------------------------------------------------------------------
// Digitado a mao (o `removeEnum`): "CAPITULO II", "Art. 9o", "I -", "a)", "1.", "Paragrafo unico."
// ---------------------------------------------------------------------------------------------------------------

/**
 * Numero de artigo ou paragrafo digitado (o 2o token inteiro, nada mais): "9", "9\u00ba", "9\u00b0", "9o", "9\u00aa",
 * "10." e, com pontuacao colada, "5\u00ba," e "5\u00ba;". O grupo 1 e o que sai (com o ponto, que o numero enumerado
 * repoe); a virgula ou o ponto e virgula (grupo 2) fica no texto, depois do numero novo ("Art. 1\u00ba, caput.").
 */
const RE_NUMERO = /^(\d+[\u00ba\u00b0o\u00aa]?\.?)([,;]?)$/i;
/** "\u00a79\u00ba" num token so (mesmas regras do `RE_NUMERO`). */
const RE_PAR_JUNTO = /^(\u00a7\d+[\u00ba\u00b0o\u00aa]?\.?)([,;]?)$/i;
/** Hifen, travessao ou meia-risca depois do romano do inciso. */
const TRACOS = new Set(["-", "\u2014", "\u2013"]);
const normal = (s: string) => semAcento(s).toLowerCase();
const ehRomano = (s: string) => valorRomano(s) > 0;

/**
 * O tipo e o trecho do inicio do texto que e numeracao digitada a mao, ou null. Mais estrito que o `removeEnum` do
 * legado, que comia texto do usuario ("Departamento 3", "Parte 2" viravam artigo; "Anexo tecnico" virava anexo): o
 * 1o token tem de ser exatamente o nome do nivel (sem diferenciar maiusculas nem acento) e o 2o o numeral esperado.
 * So o rotulo e o numero sao trocados; o resto do paragrafo fica. "recusado": artigo ou paragrafo com numero que o
 * motor nao entende ("Art. 1\u00ba-A", o dispositivo acrescido, ou "\u00a7 3:"): o paragrafo fica como esta, sem
 * rotulo prefixado (o 1o token o faria virar dispositivo com o numero digitado sobrando no texto).
 */
function detectarDigitado(texto: string): { tipo: TipoLegis; trecho: string } | "recusado" | null {
  const tokens = texto.trim().split(" ");
  const a = tokens[0] ?? "";
  const b = tokens[1];
  const na = normal(a);
  if (b === undefined) return na === "anexo" ? { tipo: "anexo", trecho: a } : null;
  const nb = normal(b);
  const dois = `${a} ${b}`;
  if (na === "anexo" && (ehRomano(b) || nb === "unico")) return { tipo: "anexo", trecho: dois };
  if (na === "titulo" && ehRomano(b)) return { tipo: "tit", trecho: dois };
  if (na === "capitulo" && ehRomano(b)) return { tipo: "cap", trecho: dois };
  if (na === "secao" && ehRomano(b)) return { tipo: "sec", trecho: dois };
  if (na === "subsecao" && ehRomano(b)) return { tipo: "sub", trecho: dois };
  const ehArtigo = na === "art" || na === "art." || na === "artigo";
  if (ehArtigo || a === "\u00a7") {
    const m = RE_NUMERO.exec(b);
    if (m) return { tipo: ehArtigo ? "art" : "par", trecho: `${a} ${m[1]}` };
    if (/^\d/.test(b)) return "recusado";
  }
  const junto = RE_PAR_JUNTO.exec(a);
  if (junto) return { tipo: "par", trecho: junto[1] as string };
  if (/^\u00a7\d/.test(a)) return "recusado";
  if ((na === "paragrafo" || na === "par" || na === "par.") && (nb === "unico" || nb === "unico.")) return { tipo: "par", trecho: dois };
  if (ehRomano(a) && TRACOS.has(b)) return { tipo: "inc", trecho: dois };
  if (/^[a-zA-Z]{1,3}\)$/.test(a)) return { tipo: "alin", trecho: a };
  if (/^\d+\.$/.test(a)) return { tipo: "item", trecho: a };
  return null;
}

// ---------------------------------------------------------------------------------------------------------------
// Referencias externas digitadas ("@Lei8666"): viram `span.legis.refext` (a consulta a API e de `referencias.ts`)
// ---------------------------------------------------------------------------------------------------------------

const RE_ARROBA = /(?:^|\s)@([a-zA-Z./#\u00a7\d]+)/g;

/** Embrulha cada "@sigla" do paragrafo num `span.legis.refext` (uma vez por sigla, como o legado). Devolve se mudou. */
function embrulharArrobas(p: Element, texto: string): boolean {
  if (!texto.includes("@")) return false;
  let mudou = false;
  for (const m of texto.matchAll(RE_ARROBA)) {
    let valor = m[1] as string;
    if (valor.endsWith(".")) valor = valor.slice(0, -1);
    if (!valor) continue;
    const jaTem = Array.from(p.querySelectorAll(".legis.refext")).some((s) => (s.textContent ?? "").includes(valor));
    if (jaTem) continue;
    const alvo = `@${valor}`;
    for (const no of textosLivres(p)) {
      const dados = espacos(no.data);
      let i = dados.indexOf(alvo);
      while (i > 0 && !/\s/.test(dados.charAt(i - 1))) i = dados.indexOf(alvo, i + 1);
      if (i < 0) continue;
      const span = p.ownerDocument.createElement("span");
      span.className = "legis refext";
      span.setAttribute("contenteditable", "false");
      span.textContent = no.data.slice(i, i + alvo.length);
      substituirTrecho(no, i, i + alvo.length, [span]);
      mudou = true;
      break;
    }
  }
  return mudou;
}

/** Nos de texto do elemento fora de qualquer `.legis` (o texto que o usuario digitou). */
export function textosLivres(raiz: Element, tambemForaDeLink = false): Text[] {
  const lista: Text[] = [];
  const andar = (pai: Node) => {
    for (const n of Array.from(pai.childNodes)) {
      if (ehTexto(n)) lista.push(n);
      else if (ehElemento(n) && !n.classList.contains("legis") && !(tambemForaDeLink && n.localName === "a")) andar(n);
    }
  };
  andar(raiz);
  return lista;
}

// ---------------------------------------------------------------------------------------------------------------
// O motor
// ---------------------------------------------------------------------------------------------------------------

/** O que um paragrafo deve virar (calculado na 1a volta; o paragrafo unico depende da secao inteira). */
interface Plano {
  p: HTMLElement;
  mudou: boolean;
  tipo: TipoLegis | null;
  numero: Numero | null;
  local: Local | null;
  /** O span de dispositivo foi criado nesta passada (digitado a mao): conta como novo para o `&nbsp;`. */
  criadoAgora: boolean;
  classe: string | null;
  alertas: number[];
  nbsp: boolean;
}

/**
 * Enumera os dispositivos da secao (`corpo` = o `body` do iframe da secao no CK4). Depois dele, as referencias
 * (`atualizarReferenciasInternas`) e as normas (`aplicarNormas`).
 */
export function enumerarNorma(corpo: HTMLElement, op: OpcoesEnumerar): void {
  const gerarRef = op.gerarRef ?? (() => textoAleatorio(16));
  const doc = corpo.ownerDocument;
  const c = contagemNova();
  const planos: Plano[] = [];

  for (const p of paragrafosDaSecao(corpo)) {
    let mudou = false;
    let criado: Element | null = null;
    let recusado = false;
    // 1. numeracao digitada a mao, so em paragrafo sem span de dispositivo (o `removeEnum`; o legado exigia nenhum
    //    `.legis`, e o "Art. 1\u00ba-A @Lei" recusado ganhava a refext no 1o passe e virava dispositivo no 2o)
    if (!Array.from(p.querySelectorAll(".legis")).some((s) => tipoDoSpan(s))) {
      const ts = trechos(p);
      const texto = textoDe(ts);
      const digitado = comecaEmLegis(ts, texto.length - texto.trimStart().length) ? null : detectarDigitado(texto);
      if (digitado === "recusado") recusado = true;
      else if (digitado) {
        const inicio = texto.length - texto.trimStart().length;
        const local = localizar(ts, inicio, digitado.trecho.length);
        if (local && "no" in local) {
          const span = doc.createElement("span");
          span.setAttribute("contenteditable", "false");
          span.className = `legis auto ${digitado.tipo}`;
          span.setAttribute("data-ref", gerarRef());
          span.textContent = ROTULO_CURTO[digitado.tipo];
          substituirTrecho(local.no, local.de, local.ate, [span]);
          criado = span;
          mudou = true;
        }
      }
    }
    // 2. "@sigla" -> span.legis.refext
    if (embrulharArrobas(p, textoDe(trechos(p)).trim())) mudou = true;

    // 3. o tipo pelo 1o token
    const ts = trechos(p);
    const texto = textoDe(ts);
    const aparado = texto.trim();
    const token = aparado.split(" ")[0] ?? "";
    const minusculo = token.toLowerCase();
    const emLegis = comecaEmLegis(ts, texto.length - texto.trimStart().length);
    const tipo = token && !recusado && !emLegis ? (TIPOS.find((t) => minusculo.includes(ROTULO_CURTO[t])) ?? null) : null;
    const plano: Plano = {
      p,
      mudou,
      tipo,
      numero: null,
      local: null,
      criadoAgora: false,
      classe: null,
      alertas: [],
      nbsp: false,
    };
    if (tipo) {
      plano.numero = proximo(tipo, c);
      plano.local = localizar(ts, texto.length - texto.trimStart().length, token.length);
      plano.criadoAgora = !!plano.local && (!("span" in plano.local) || plano.local.span === criado);
      plano.classe = op.manterEstilo ? null : ESTRUTURA.has(tipo) ? CLASSE_ESTRUTURA : CLASSE_DISPOSITIVO;
      if (DISPOSITIVOS.has(tipo)) plano.alertas = codigosDeAlerta(aparado, tipo as TipoDispositivo, tipo);
      plano.nbsp = COM_NBSP.has(tipo) && texto.replace(ROTULO_CURTO[tipo], "").trim() === "";
    }
    planos.push(plano);
  }

  // paragrafo unico: o § 1º de artigo sem `art<N>§2` na secao (o `getParUnico`)
  const nomes = new Set(planos.flatMap((pl) => pl.numero?.atributos.filter(([k]) => k === "name").map(([, v]) => v) ?? []));
  for (const pl of planos) {
    if (pl.tipo !== "par" || !pl.numero) continue;
    const art = pl.numero.atributos.find(([k]) => k === "data-art")?.[1] ?? "";
    if (nomes.has(`art${art}§2`)) continue;
    pl.numero.rotulo = pl.numero.rotulo.replace("§ 1º", "Parágrafo único.");
    pl.numero.atributos.push(["data-parunico", "true"]);
  }

  for (const pl of planos) aplicarPlano(pl, gerarRef);
}

/** Ha `<strong>` no paragrafo fora de span de dispositivo (o rotulo deles era apagado pelo `cleanLegis`). */
function temNegrito(p: Element): boolean {
  return Array.from(p.querySelectorAll("strong")).some((s) => {
    for (let el = s.parentElement; el && el !== p; el = el.parentElement) if (tipoDoSpan(el)) return false;
    return true;
  });
}

function aplicarPlano(pl: Plano, gerarRef: () => string): void {
  const { p, tipo, numero, local } = pl;
  const doc = p.ownerDocument;
  let mudou = pl.mudou;
  const ignorado = !!p.querySelector("span.ignoretip");
  const comAlerta = pl.alertas.length > 0 && !ignorado;

  if (pl.classe !== null && p.getAttribute("class") !== pl.classe) {
    p.setAttribute("class", pl.classe);
    mudou = true;
  }

  // filhos do span do dispositivo: [balao do alerta] + ancora + rotulo (Secao/Subsecao sem negrito no paragrafo: em <strong>)
  const filhos = (negrito: boolean): Node[] => {
    if (!tipo || !numero) return [];
    const a = doc.createElement("a");
    for (const [k, v] of numero.atributos) a.setAttribute(k, v);
    const conteudo: Node[] = [a, doc.createTextNode(numero.rotulo)];
    const lista: Node[] = [];
    if (comAlerta) {
      const balao = doc.createElement("span");
      balao.setAttribute("contenteditable", "false");
      balao.className = "tooltips";
      balao.setAttribute("style", "display:none");
      balao.setAttribute("data-text-tip", pl.alertas.join(","));
      lista.push(balao);
    }
    if (negrito) {
      const strong = doc.createElement("strong");
      strong.append(...conteudo);
      lista.push(strong);
    } else lista.push(...conteudo);
    return lista;
  };
  const precisaNegrito = (tipo === "sec" || tipo === "sub") && !temNegrito(p);

  let alvo: Element | null = null;
  if (tipo && numero && local) {
    if ("span" in local) {
      alvo = local.span;
      const desejados = filhos(precisaNegrito);
      if (assinatura(alvo.childNodes) !== assinatura(desejados)) {
        alvo.replaceChildren(...desejados);
        mudou = true;
      }
    } else {
      const span = doc.createElement("span");
      span.setAttribute("contenteditable", "false");
      span.className = `legis ${tipo}`;
      span.setAttribute("data-ref", gerarRef());
      span.append(...filhos(false));
      let fora: Element = span;
      if (precisaNegrito) {
        fora = doc.createElement("strong");
        fora.append(span);
      }
      substituirTrecho(local.no, local.de, local.ate, COM_ESPACO.has(tipo) ? [fora, doc.createTextNode(" ")] : [fora]);
      alvo = span;
      mudou = true;
    }
  }

  // todo span.legis do paragrafo fica nao editavel (menos a referencia interna com erro, que o usuario corrige)
  for (const s of Array.from(p.querySelectorAll("span.legis"))) {
    if (s.classList.contains("ref") && s.classList.contains("error")) continue;
    if (s.getAttribute("contenteditable") !== "false") {
      s.setAttribute("contenteditable", "false");
      mudou = true;
    }
  }

  // alerta: so no span do dispositivo; sem dispositivo, o primeiro span.legis perde alerta e balao (como o legado)
  const marcado = alvo ?? p.querySelector("span.legis");
  if (marcado) {
    if (marcado.classList.contains("alert") !== (comAlerta && marcado === alvo)) {
      marcado.classList.toggle("alert", comAlerta && marcado === alvo);
      mudou = true;
    }
    if (marcado !== alvo)
      for (const b of Array.from(marcado.querySelectorAll("span.tooltips"))) {
        b.remove();
        mudou = true;
      }
  }

  if (!mudou) return;
  for (const no of textosDe(p)) {
    const limpo = espacos(no.data);
    if (limpo !== no.data) no.data = limpo;
  }
  if (pl.nbsp && pl.criadoAgora) p.append(doc.createTextNode("\u00a0"));
}

function textosDe(raiz: Node): Text[] {
  const lista: Text[] = [];
  const andar = (pai: Node) => {
    for (const n of Array.from(pai.childNodes)) {
      if (ehTexto(n)) lista.push(n);
      else andar(n);
    }
  };
  andar(raiz);
  return lista;
}
