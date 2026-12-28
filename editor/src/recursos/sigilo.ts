import { h, icone } from "@comum/ui/dom";
import { htmlParaNos } from "../adaptador/html";
import { abrirDialogo } from "../ui/abrir";
import { avisarEditor } from "../ui/avisar";
import { criarAbas, dica, formulario, grupo } from "../ui/formulario";
import {
  BLOCO,
  CLASSE_MARCA,
  CLASSE_TARJA,
  chaveDoLink,
  chavesDoOriginal,
  chavesExpostas,
  desembrulhar,
  type Pedaco,
  tarjarMarcas,
  textoVazio,
} from "../util/sigilo";
import type { Contexto, Recurso } from "./tipos";

/**
 * Sigilo (porte de `sigilo.js`): marcacao, tarja e gerenciamento das marcas de sigilo do documento.
 *
 * - `getMarkSigilo`: liga/desliga a marca (`span.sigiloSEI`) na selecao. No CK5 a marca e o atributo `htmlSpan` do GHS
 *   no model (a vista nao chega ao `data.get`); no CK4 e um `span` no corpo.
 * - `getTarjaSigilo`: marca a selecao e ja tarja todas as marcas.
 * - `getBoxSigilo`/`openDialogSigilo`: dialogo "Gerenciar marcas de sigilo do documento" (localizar, tarjar, remover, guia).
 * - `actionsMarkSigilo`: as acoes em massa (`replace`, `email_cpf`, `apply`, `remove`), tambem chamadas pelo nucleo (certidao e documento automatico)
 *   (certidao de sigilo e Documento Modelo) com `this_` nulo.
 * - A tarja guarda o texto original em `data-text` (para "Remover marcas" reverter com o editor aberto); o filtro de saida
 *   (`registrarSaidaSigiloCK4Pro`/`CK5Pro`) tira esse atributo do HTML gravado, e tambem o link em volta da tarja (o `href`,
 *   o `name`, o `id` e o `data-norma` repetem o dado; o texto do link fica).
 */

const URL_GUIA = "https://seipro.app/pages/SIGILODOC.html";

// ---------------------------------------------------------------------------
// Superficie do CKEditor 5 / 4 usada aqui (sem tipos oficiais no SEI)
// ---------------------------------------------------------------------------

interface NoModelo {
  is?(tipo: string, nome?: string): boolean;
  getAttribute(nome: string): unknown;
  previousSibling: NoModelo | null;
  nextSibling: NoModelo | null;
  parent?: { getChildren?(): Iterable<NoModelo> } | null;
}
interface PosicaoModelo {
  textNode: NoModelo | null;
  nodeAfter: NoModelo | null;
  nodeBefore: NoModelo | null;
}
interface EscritorModelo {
  setAttribute(nome: string, valor: unknown, alvo: unknown): void;
  removeAttribute(nome: string, alvo: unknown): void;
}
interface ModeloCk5 {
  change(fn: (w: EscritorModelo) => void): void;
  createRange(a: unknown, b: unknown): unknown;
  createPositionBefore(no: unknown): unknown;
  createPositionAfter(no: unknown): unknown;
  createRangeOn(item: unknown): unknown;
  schema?: { checkAttribute(item: unknown, nome: string): boolean; isInline(item: unknown): boolean };
  document: {
    selection: {
      isCollapsed: boolean;
      getFirstPosition(): PosicaoModelo | null;
      getRanges?(): Iterable<{ getItems(): Iterable<NoModelo> }>;
    };
  };
}
interface DespachanteCk5 {
  on(
    evento: string,
    fn: (evt: { name: string; stop?(): void }, dados: DadosAtributo, api?: ApiDowncast) => void,
    o?: { priority: string },
  ): void;
}
interface ApiDowncast {
  options?: { seiProInterno?: boolean };
  consumable?: { consume(item: unknown, evento: string): unknown };
}
interface DadosAtributo {
  item?: NoModelo & { textNode?: NoModelo };
  attributeKey?: string;
  attributeNewValue?: ValorGhs | null;
}
interface ValorGhs {
  classes?: unknown;
  attributes?: Record<string, string>;
  styles?: unknown;
  [chave: string]: unknown;
}
interface EditorSigilo {
  model?: ModeloCk5;
  data?: { downcastDispatcher?: DespachanteCk5 };
  dataProcessor?: {
    htmlFilter?: { addRules?(regras: unknown, opcoes?: unknown): void };
  };
  _saidaSigiloProRegistrada?: boolean;
  _saidaSigiloCK5ProRegistrada?: boolean;
}
const ed = (e: object): EditorSigilo => e as EditorSigilo;

// ---------------------------------------------------------------------------
// Utilitarios puros
// ---------------------------------------------------------------------------

const escaparRegExp = (s: string): string => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const CHAR_PALAVRA = /[\p{L}\p{N}_]/u;
/** Fronteira Unicode de palavra: `\b` do JS só reconhece ASCII e falha em nomes acentuados (José, Conceição) ou pontuação. */
const palavra = (texto: string, flags: string): RegExp => {
  const esc = escaparRegExp(texto);
  const chars = [...texto];
  const ini = chars.length > 0 && CHAR_PALAVRA.test(chars[0] ?? "") ? "(?<![\\p{L}\\p{N}_])" : "";
  const fim = chars.length > 0 && CHAR_PALAVRA.test(chars[chars.length - 1] ?? "") ? "(?![\\p{L}\\p{N}_])" : "";
  const f = flags.includes("u") ? flags : `${flags}u`;
  return new RegExp(`${ini}${esc}${fim}`, f);
};
const plural = (n: number, um: string, varios: string): string => (n === 1 ? um : varios);

function cpfValido(cpf: string): boolean {
  const d = cpf.replace(/\D/g, "");
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  for (let passo = 9; passo <= 10; passo++) {
    let soma = 0;
    for (let i = 0; i < passo; i++) soma += Number(d[i]) * (passo + 1 - i);
    const resto = (soma * 10) % 11;
    if ((resto === 10 ? 0 : resto) !== Number(d[passo])) return false;
  }
  return true;
}

/** Mascara CPF no padrão LGPD/CGU (`***.456.789-**`); devolve null se o texto não for um CPF válido. */
export function mascararCpfLgpd(texto: string): string | null {
  const limpo = texto.trim();
  if (!/^[0-9]{3}\.?[0-9]{3}\.?[0-9]{3}-?[0-9]{2}$/.test(limpo) || !cpfValido(limpo)) return null;
  const d = limpo.replace(/\D/g, "");
  return `***.${d.slice(3, 6)}.${d.slice(6, 9)}-**`;
}

const PESOS_PIS = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

function pisValido(d: string): boolean {
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const soma = PESOS_PIS.reduce((acc, peso, i) => acc + Number(d[i]) * peso, 0);
  const resto = soma % 11;
  return (resto < 2 ? 0 : 11 - resto) === Number(d[10]);
}

function cnhValida(d: string): boolean {
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  let soma1 = 0;
  let soma2 = 0;
  for (let i = 0; i < 9; i++) {
    soma1 += Number(d[i]) * (9 - i);
    soma2 += Number(d[i]) * (1 + i);
  }
  let dv1 = soma1 % 11;
  const ajuste = dv1 >= 10 ? 2 : 0;
  if (dv1 >= 10) dv1 = 0;
  if (dv1 !== Number(d[9])) return false;
  let dv2 = soma2 % 11;
  dv2 = dv2 >= 10 ? 0 : dv2 - ajuste;
  if (dv2 < 0) dv2 += 11;
  return dv2 === Number(d[10]);
}

function tituloEleitorValido(d: string): boolean {
  if (d.length !== 12 || /^(\d)\1{11}$/.test(d)) return false;
  const uf = Number(d.slice(8, 10));
  if (uf < 1 || uf > 28) return false;
  const excecaoSpMg = uf === 1 || uf === 2;
  let soma = 0;
  for (let i = 0; i < 8; i++) soma += Number(d[i]) * (i + 2);
  let dv1 = soma % 11;
  if (dv1 === 10) dv1 = 0;
  else if (dv1 === 0 && excecaoSpMg) dv1 = 1;
  if (dv1 !== Number(d[10])) return false;
  let dv2 = (Number(d[8]) * 7 + Number(d[9]) * 8 + dv1 * 9) % 11;
  if (dv2 === 10) dv2 = 0;
  else if (dv2 === 0 && excecaoSpMg) dv2 = 1;
  return dv2 === Number(d[11]);
}

function dataNascimentoValida(texto: string): { sep: string; ano: string } | null {
  const m = /^(\d{2})([/.-])(\d{2})\2(\d{4})$/.exec(texto);
  if (!m) return null;
  const dia = Number(m[1]);
  const mes = Number(m[3]);
  const ano = Number(m[4]);
  if (ano < 1900 || ano > new Date().getFullYear() || mes < 1 || mes > 12 || dia < 1) return null;
  if (dia > new Date(ano, mes, 0).getDate()) return null;
  return { sep: m[2], ano: m[4] };
}

function mascararRgLgpd(texto: string): string | null {
  if (!/^(?:[A-Z]{2}[-.\s]?)?\d{1,3}(?:\.\d{3}){1,2}-[0-9xX]$|^\d{5,9}-[0-9xX]$/.test(texto)) return null;
  const alnum = texto.replace(/[^0-9a-zA-Z]/g, "");
  if (alnum.length < 5) return null;
  const inicioVisivel = 2;
  const fimVisivel = Math.min(alnum.length - 2, inicioVisivel + 3);
  let idx = 0;
  let saida = "";
  for (const ch of texto) {
    if (/[0-9a-zA-Z]/.test(ch)) {
      saida += idx >= inicioVisivel && idx < fimVisivel ? ch : "*";
      idx++;
    } else {
      saida += ch;
    }
  }
  return saida;
}

export type TipoSigilo = "cpf" | "rg" | "data-nascimento" | "pis" | "cnh" | "titulo-eleitor" | "email" | "outro";
export type ModoSigilo = "tarja" | "mascara" | "ignorar";

const TIPOS_SIGILO_ORDEM: readonly TipoSigilo[] = ["cpf", "rg", "data-nascimento", "pis", "cnh", "titulo-eleitor", "email", "outro"];
const TIPOS_SIGILO_MASCARA: ReadonlySet<TipoSigilo> = new Set(["cpf", "rg", "data-nascimento", "pis", "cnh", "titulo-eleitor"]);
const ROTULO_TIPO_SIGILO: Record<TipoSigilo, string> = {
  cpf: "CPF",
  rg: "RG",
  "data-nascimento": "Data de nascimento",
  pis: "PIS / PASEP",
  cnh: "CNH",
  "titulo-eleitor": "Título de eleitor",
  email: "E-mail",
  outro: "Outros textos",
};

/** Classifica o texto de uma marca de sigilo para permitir escolher o modo por tipo. */
export function classificarDadoSigilo(texto: string): TipoSigilo {
  const limpo = texto.trim();
  if (!limpo) return "outro";
  if (mascararCpfLgpd(limpo)) return "cpf";
  if (/^\d{3}\D\d{3}\D\d{3}-\d{2}$/.test(limpo)) return "cpf"; // digito verificador errado (antes do PIS, que pode conferir por acaso): so aceita tarja
  if (dataNascimentoValida(limpo)) return "data-nascimento";
  if (/^[\d.\-\s]+$/.test(limpo)) {
    const d = limpo.replace(/\D/g, "");
    if (d.length === 12 && tituloEleitorValido(d)) return "titulo-eleitor";
    if (d.length === 11) {
      const pontuado = /[.-]/.test(limpo);
      if (pontuado && pisValido(d)) return "pis";
      if (cnhValida(d)) return "cnh";
      if (pisValido(d)) return "pis";
    }
  }
  if (mascararRgLgpd(limpo)) return "rg";
  if (/^[a-zA-Z0-9._+-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+$/.test(limpo)) return "email";
  return "outro";
}

/** Mascara CPF, Data de nascimento, Título de eleitor, PIS, CNH ou RG no padrão LGPD; devolve null para outros textos. */
export function mascararDocumentoLgpd(texto: string): string | null {
  const limpo = texto.trim();
  if (!limpo) return null;
  const tipo = classificarDadoSigilo(limpo);
  switch (tipo) {
    case "cpf":
      return mascararCpfLgpd(limpo);
    case "data-nascimento": {
      const data = dataNascimentoValida(limpo);
      return data ? `**${data.sep}**${data.sep}${data.ano}` : null;
    }
    case "titulo-eleitor": {
      const d = limpo.replace(/\D/g, "");
      return `**** ${d.slice(4, 8)} ****`;
    }
    case "pis": {
      const d = limpo.replace(/\D/g, "");
      return `***.${d.slice(3, 8)}.**-*`;
    }
    case "cnh": {
      const d = limpo.replace(/\D/g, "");
      return `***${d.slice(3, 8)}***`;
    }
    case "rg":
      return mascararRgLgpd(limpo);
    default:
      return null;
  }
}

const ROTULO_RG = /\b(?:r\.?\s*g\.?|registro\s+geral|identidade|c\.?\s*i\.?)\b/i;
const ROTULO_NASCIMENTO = /\b(?:nasc(?:imento|ido|ida|\.)?|d\.?\s*n\.?)\b/i;
const ROTULO_CNH = /\b(?:c\.?\s*n\.?\s*h\.?|habilita(?:\u00e7|c)(?:\u00e3|a)o|carteira\s+nacional)\b/i;

function temRotuloAntes(texto: string, indice: number, rx: RegExp): boolean {
  const trecho = texto.slice(Math.max(0, indice - 40), indice);
  return rx.test(trecho);
}

export const extrairEmails = (texto: string): string[] => texto.match(/([a-zA-Z0-9._+-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi) ?? [];
/** CPF no formato 000.000.000-00, mesmo com digito verificador errado: um CPF digitado com erro tambem identifica alguem. */
export const extrairCpfs = (texto: string): string[] => texto.match(/(?<!\d)[0-9]{3}[^\w\n][0-9]{3}[^\w\n][0-9]{3}-[0-9]{2}(?!\d)/g) ?? [];

export function extrairRgs(texto: string): string[] {
  const achados: string[] = [];
  const rx = /(?<![0-9A-Za-z])\d{1,3}(?:\.\d{3}){1,2}-[0-9xX](?![0-9A-Za-z])|(?<!\d)\d{5,9}-[0-9xX](?![0-9A-Za-z])/g;
  for (const m of texto.matchAll(rx)) {
    if (m.index === undefined) continue;
    if (!temRotuloAntes(texto, m.index, ROTULO_RG)) continue;
    achados.push(m[0]);
  }
  return achados;
}

export function extrairDatasNascimento(texto: string): string[] {
  const achados: string[] = [];
  const rx = /(?<!\d)\d{2}[/.-]\d{2}[/.-]\d{4}(?!\d)/g;
  for (const m of texto.matchAll(rx)) {
    if (m.index === undefined) continue;
    if (!dataNascimentoValida(m[0])) continue;
    if (!temRotuloAntes(texto, m.index, ROTULO_NASCIMENTO)) continue;
    achados.push(m[0]);
  }
  return achados;
}

export function extrairPis(texto: string): string[] {
  const achados: string[] = [];
  const rx = /(?<!\d)(?:\d{3}\.\d{4,5}\.\d{2,3}-\d|\d{11})(?!\d)/g;
  for (const m of texto.matchAll(rx)) {
    const d = m[0].replace(/\D/g, "");
    if (d.length !== 11 || cpfValido(d) || !pisValido(d)) continue;
    achados.push(m[0]);
  }
  return achados;
}

export function extrairCnhs(texto: string): string[] {
  const achados: string[] = [];
  const rx = /(?<!\d)\d{11}(?!\d)/g;
  for (const m of texto.matchAll(rx)) {
    if (m.index === undefined) continue;
    const d = m[0];
    if (cpfValido(d) || !cnhValida(d)) continue;
    if (!temRotuloAntes(texto, m.index, ROTULO_CNH)) continue;
    achados.push(d);
  }
  return achados;
}

export function extrairTitulosEleitor(texto: string): string[] {
  const achados: string[] = [];
  const rx = /(?<!\d)\d{4}[\s.]?\d{4}[\s.]?\d{4}(?!\d)/g;
  for (const m of texto.matchAll(rx)) {
    const d = m[0].replace(/\D/g, "");
    if (d.length === 12 && tituloEleitorValido(d)) achados.push(m[0]);
  }
  return achados;
}

/** Ordena e tira os repetidos (o `uniqPro` do monolito). */
export const unicos = (lista: string[]): string[] => [...lista].sort().filter((x, i, a) => !i || x !== a[i - 1]);

const TAGS_IGNORADAS = new Set(["STYLE", "SCRIPT", "NOSCRIPT"]);
const TAGS_BLOCO = new Set([
  "ADDRESS",
  "ARTICLE",
  "ASIDE",
  "BLOCKQUOTE",
  "BR",
  "DD",
  "DIV",
  "DL",
  "DT",
  "FIGCAPTION",
  "FIGURE",
  "FOOTER",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "HEADER",
  "HR",
  "LI",
  "MAIN",
  "NAV",
  "OL",
  "P",
  "PRE",
  "SECTION",
  "TABLE",
  "TBODY",
  "TD",
  "TFOOT",
  "TH",
  "THEAD",
  "TR",
  "UL",
]);

/** Extrai texto separando blocos e celulas com quebra de linha, para nao colar e-mail/CPF de celulas vizinhas. */
function textoSeparado(el: Element): string {
  const partes: string[] = [];
  const percorrer = (no: Node): void => {
    if (no.nodeType === 3) {
      partes.push(no.nodeValue ?? "");
      return;
    }
    if (no.nodeType !== 1) return;
    const e = no as Element;
    const tag = e.tagName?.toUpperCase() ?? "";
    if (TAGS_IGNORADAS.has(tag) || e.classList?.contains("sigiloSEI_sigilo_mark")) return;
    if (tag === "BR") {
      partes.push("\n");
      return;
    }
    const bloco = TAGS_BLOCO.has(tag);
    if (bloco) partes.push("\n");
    for (const filho of e.childNodes) percorrer(filho);
    if (bloco) partes.push("\n");
  };
  percorrer(el);
  return partes.join("");
}

/** Envolve cada ocorrencia da palavra nos nos de texto de `el` num `span.sigiloSEI`; nao reentra em marcas, tarjas nem rodape. */
function envolverPalavras(el: Element, alvo: string): number {
  const rx = palavra(alvo, "igm");
  let inseridas = 0;
  for (const no of [...el.childNodes]) {
    if (no.nodeType === 3) {
      const txt = no.nodeValue ?? "";
      rx.lastIndex = 0;
      if (!rx.test(txt)) continue;
      rx.lastIndex = 0;
      // nos montados sem innerHTML: o texto ja esta decodificado e um "<NOME>" literal nao pode virar elemento
      const doc = no.ownerDocument as Document;
      const frag = doc.createDocumentFragment();
      let ultimo = 0;
      let m: RegExpExecArray | null = rx.exec(txt);
      while (m !== null) {
        if (m[0] === "") {
          rx.lastIndex++;
        } else {
          if (m.index > ultimo) frag.appendChild(doc.createTextNode(txt.slice(ultimo, m.index)));
          const span = doc.createElement("span");
          span.className = CLASSE_MARCA;
          span.textContent = m[0];
          frag.appendChild(span);
          inseridas++;
          ultimo = m.index + m[0].length;
        }
        m = rx.exec(txt);
      }
      if (ultimo < txt.length) frag.appendChild(doc.createTextNode(txt.slice(ultimo)));
      no.parentNode?.insertBefore(frag, no);
      no.parentNode?.removeChild(no);
    } else if (no.nodeType === 1) {
      const e = no as Element;
      if (
        TAGS_IGNORADAS.has(e.tagName?.toUpperCase() ?? "") ||
        e.classList?.contains(CLASSE_MARCA) ||
        e.classList?.contains(CLASSE_TARJA) ||
        e.classList?.contains("sigiloSEI_sigilo_mark")
      ) {
        continue;
      }
      inseridas += envolverPalavras(e, alvo);
    }
  }
  return inseridas;
}

// ---------------------------------------------------------------------------
// CK5: a marca e o atributo htmlSpan (GHS) do texto no model
// ---------------------------------------------------------------------------

function classesDoValorGhs(valor: unknown): string[] {
  const classes = (valor as ValorGhs | null | undefined)?.classes as unknown;
  if (!classes) return [];
  if (typeof classes === "string") return classes.split(/\s+/);
  if (Array.isArray(classes)) return classes.slice();
  const comForEach = classes as { forEach?: (fn: (c: string) => void) => void };
  if (typeof comForEach.forEach === "function") {
    const lista: string[] = [];
    comForEach.forEach((c) => {
      lista.push(c);
    });
    return lista;
  }
  return Object.keys(classes as object);
}

function temClasseSigilo(no: NoModelo | null | undefined): boolean {
  if (!no || typeof no.is !== "function" || !no.is("$text")) return false;
  return classesDoValorGhs(no.getAttribute("htmlSpan")).includes(CLASSE_MARCA);
}

/** O valor do GHS sem a classe do sigilo, ou null se nada mais restar (o atributo sai do texto). */
function valorSemClasseSigilo(valor: ValorGhs): ValorGhs | null {
  const copia: ValorGhs = { ...valor };
  const classes = classesDoValorGhs(valor).filter((c) => c && c !== CLASSE_MARCA);
  if (classes.length) copia.classes = classes;
  else delete copia.classes;
  const vazio = (o: unknown): boolean => !o || (typeof o === "object" && Object.keys(o as object).length === 0);
  return vazio(copia.classes) && vazio(copia.attributes) && vazio(copia.styles) ? null : copia;
}

/** Faixa marcada em volta do cursor (nos de texto vizinhos com o mesmo valor), ou null. */
function faixaMarcaSigiloCk5(modelo: ModeloCk5): { range: unknown; valor: ValorGhs } | null {
  try {
    const selecao = modelo.document.selection;
    const pos = selecao.getFirstPosition();
    if (!pos) return null;
    let no: NoModelo | null = pos.textNode;
    // trecho selecionado que comeca logo depois de uma marca nao e essa marca: so o cursor encostado conta
    if (!temClasseSigilo(no)) {
      no = temClasseSigilo(pos.nodeAfter) ? pos.nodeAfter : selecao.isCollapsed && temClasseSigilo(pos.nodeBefore) ? pos.nodeBefore : null;
    }
    if (!no) return null;
    const valor = no.getAttribute("htmlSpan") as ValorGhs;
    const chave = JSON.stringify(valor);
    const mesmoValor = (x: NoModelo | null): x is NoModelo =>
      temClasseSigilo(x) && JSON.stringify((x as NoModelo).getAttribute("htmlSpan")) === chave;
    let ini: NoModelo = no;
    let fim: NoModelo = no;
    while (mesmoValor(ini.previousSibling)) ini = ini.previousSibling as NoModelo;
    while (mesmoValor(fim.nextSibling)) fim = fim.nextSibling as NoModelo;
    return { range: modelo.createRange(modelo.createPositionBefore(ini), modelo.createPositionAfter(fim)), valor };
  } catch {
    return null;
  }
}

/**
 * Poe a marca no texto selecionado, direto no model: reinserir o HTML da selecao tirava o trecho do link e da formatacao em volta.
 * Devolve false (nada muda) se a selecao tem objeto na linha (imagem, link de protocolo do SEI) ou texto que nao aceita a marca.
 */
function marcarSelecaoCk5(modelo: ModeloCk5): boolean {
  const { schema, document } = modelo;
  if (!schema || typeof document.selection.getRanges !== "function") return false;
  const textos: NoModelo[] = [];
  for (const faixa of document.selection.getRanges())
    for (const item of faixa.getItems()) {
      if (item.is?.("$textProxy") || item.is?.("$text")) {
        if (!schema.checkAttribute(item, "htmlSpan")) return false;
        textos.push(item);
      } else if (schema.isInline(item) && !item.is?.("element", "softBreak")) return false;
    }
  if (!textos.length) return false;
  modelo.change((escritor) => {
    for (const texto of textos) {
      const valor = (texto.getAttribute("htmlSpan") ?? {}) as ValorGhs;
      const classes = classesDoValorGhs(valor).filter((x) => x && x !== CLASSE_MARCA);
      escritor.setAttribute("htmlSpan", { ...valor, classes: [...classes, CLASSE_MARCA] }, modelo.createRangeOn(texto));
    }
  });
  return true;
}

// ---------------------------------------------------------------------------
// Filtros de saida: o texto original (data-text) da tarja e o link em volta dela nao vao para o HTML gravado
// ---------------------------------------------------------------------------

interface NoCk4 {
  name?: string;
  attributes?: Record<string, string>;
  children?: NoCk4[];
  parent?: NoCk4 | null;
  value?: string;
  type?: number;
}
const ehTarjaCk4 = (el: NoCk4): boolean => el.name === "span" && classesTemTarja(el.attributes?.class);
const temTarjaCk4 = (el: NoCk4): boolean => (el.children ?? []).some((f) => ehTarjaCk4(f) || temTarjaCk4(f));

/** Os pedacos do bloco do CK4 (ver `Pedaco`), sem entrar em blocos internos. */
function pedacosCk4(el: NoCk4, pai: Pedaco = { tarja: false, link: null }): Pedaco[] {
  return (el.children ?? []).flatMap((f): Pedaco[] => {
    if (f.type === 8) return []; // comentario
    if (typeof f.name !== "string") return typeof f.value === "string" && !textoVazio(f.value) ? [pai] : [];
    if (BLOCO.test(f.name)) return [];
    if (/^(br|img)$/.test(f.name)) return [{ tarja: false, link: pai.link }];
    if (ehTarjaCk4(f))
      return pedacosCk4(f, { ...pai, tarja: true, dentro: chavesDoOriginal(globalThis.document, f.attributes?.["data-text"]) });
    return pedacosCk4(f, f.name === "a" ? { ...pai, link: chaveDoLink(f.attributes ?? {}) } : pai);
  });
}

/**
 * CK4: o filtro de saida do `dataProcessor` (usado pelo `getData` que o SEI grava) tira o `data-text` da tarja e os links que
 * a expoem (elemento sem nome: o CKEditor o troca pelo conteudo). Idempotente.
 */
export function registrarSaidaSigiloCK4Pro(editor: object | null | undefined): void {
  if (!editor) return;
  const e = ed(editor);
  if (e.model || e._saidaSigiloProRegistrada) return;
  const filtro = e.dataProcessor?.htmlFilter;
  if (!filtro || typeof filtro.addRules !== "function") return;
  e._saidaSigiloProRegistrada = true;
  // por bloco e uma vez so: o filtro ja troca o 1o link pelo conteudo antes de chegar ao 2o
  const porBloco = new WeakMap<NoCk4, Set<string>>();
  const expostas = (el: NoCk4): Set<string> => {
    let bloco = el;
    while (bloco.parent && (bloco === el || !BLOCO.test(bloco.name ?? ""))) bloco = bloco.parent;
    let chaves = porBloco.get(bloco);
    if (!chaves) {
      chaves = chavesExpostas(pedacosCk4(bloco));
      porBloco.set(bloco, chaves);
    }
    return chaves;
  };
  filtro.addRules(
    {
      elements: {
        span(el: NoCk4) {
          if (!el.attributes || !classesTemTarja(el.attributes.class)) return;
          expostas(el); // antes de o data-text sair: ele diz que links havia dentro da marca
          delete el.attributes["data-text"];
        },
        a(el: NoCk4) {
          const chave = chaveDoLink(el.attributes ?? {});
          if (chave === null) return;
          // `expostas` primeiro: le o bloco enquanto os links dele estao inteiros
          if (expostas(el).has(chave) || temTarjaCk4(el)) el.name = "";
        },
      },
    },
    { applyToAll: true },
  );
}

function classesTemTarja(classes: unknown): boolean {
  if (!classes) return false;
  if (typeof classes === "string") return /(^|\s)sigiloSEI_tarja(\s|$)/.test(classes);
  const c = classes as { indexOf?: (x: string) => number; has?: (x: string) => boolean };
  if (typeof c.indexOf === "function") return c.indexOf(CLASSE_TARJA) !== -1;
  if (typeof c.has === "function") return c.has(CLASSE_TARJA);
  return Object.hasOwn(classes as object, CLASSE_TARJA);
}

/** Atributos do texto que viram o `<a>` no CK5: os do plugin de link (href, target, rel) e o do GHS (classe, `name`, `id`...). */
const ATRIBUTO_DE_LINK = /^(link|htmlA$)/;

/** Chave do link de um no do model (texto, imagem): o endereco ou, na ancora sem `href`, o valor do GHS. */
function chaveNoModelo(no: NoModelo): string | null {
  const href = no.getAttribute("linkHref");
  if (typeof href === "string" && href) return href;
  const ancora = no.getAttribute("htmlA");
  return ancora ? JSON.stringify(ancora) : null;
}

/** O link deste no do model expoe uma tarja do mesmo paragrafo? */
function emLinkTarjado(no: NoModelo): boolean {
  const chave = chaveNoModelo(no);
  if (chave === null || !no.parent?.getChildren) return false;
  const pedacos = [...no.parent.getChildren()].map((x): Pedaco => {
    if (!x.is?.("$text")) return { tarja: false, link: chaveNoModelo(x) };
    return { tarja: classesTemTarja((x.getAttribute("htmlSpan") as ValorGhs | undefined)?.classes), link: chaveNoModelo(x) };
  });
  return chavesExpostas(pedacos).has(chave);
}

/**
 * CK5: um conversor de downcast do pipeline de DADOS (o que o SEI grava e a area de transferencia usa; a vista de edicao, o
 * model e o Desfazer mantem o atributo) troca o valor do GHS por uma copia sem `data-text` antes do conversor do GHS montar
 * o elemento, e da por convertidos os atributos do link em volta da tarja (o `<a>` nao e montado). O `transformBodyHtml` do
 * adaptador usa a opcao `seiProInterno` e preserva os dois. Idempotente.
 */
export function registrarSaidaSigiloCK5Pro(editor: object | null | undefined): void {
  if (!editor) return;
  const e = ed(editor);
  if (!e.model || e._saidaSigiloCK5ProRegistrada) return;
  const despachante = e.data?.downcastDispatcher;
  if (!despachante || typeof despachante.on !== "function") return;
  e._saidaSigiloCK5ProRegistrada = true;
  despachante.on(
    "attribute",
    (evt, dados, api) => {
      if (api?.options?.seiProInterno) return;
      if (dados?.item && ATRIBUTO_DE_LINK.test(dados.attributeKey ?? "")) {
        if (!emLinkTarjado(dados.item.textNode ?? dados.item)) return;
        api?.consumable?.consume(dados.item, evt.name);
        evt.stop?.(); // o SEI 5 monta o `<a target rel>` dos links externos sem conferir o consumo
        return;
      }
      const valor = dados?.attributeNewValue;
      if (!valor || typeof valor !== "object" || !valor.attributes) return;
      if (!Object.hasOwn(valor.attributes, "data-text") || !classesTemTarja(valor.classes)) return;
      const attrs: Record<string, string> = {};
      for (const k of Object.keys(valor.attributes)) if (k !== "data-text") attrs[k] = valor.attributes[k] as string;
      dados.attributeNewValue = { ...valor, attributes: attrs };
    },
    { priority: "highest" },
  );
}

function registrarSaidaSigiloPro(editor: object): void {
  registrarSaidaSigiloCK4Pro(editor);
  registrarSaidaSigiloCK5Pro(editor);
}

// ---------------------------------------------------------------------------
// Mensagens do dialogo
// ---------------------------------------------------------------------------

type Tom = "ok" | "info" | "aviso";
type Parte = Node | string;

/** Linha de resultado: icone colorido + partes (texto, `br`, contagem). Tudo entra como texto. */
function mensagem(tom: Tom, ...partes: Parte[]): HTMLElement {
  const nome = tom === "ok" ? "check" : tom === "aviso" ? "alerta" : "nota";
  const cor = tom === "ok" ? "var(--spro-ok)" : tom === "aviso" ? "var(--spro-aviso)" : "var(--spro-destaque)";
  const ic = icone(nome, 15);
  ic.setAttribute("style", `color:${cor};vertical-align:-2px;margin-right:6px;`);
  return h("label", {}, ic, ...partes);
}
const quebra = (): Node => h("br");

// ---------------------------------------------------------------------------
// O recurso
// ---------------------------------------------------------------------------

export const recurso: Recurso = {
  id: "sigilo",
  globais(c: Contexto) {
    const A = c.adaptador;
    const avisar = (t: string) => avisarEditor(c.doc, t);

    /** Roda `fn` sobre o corpo de um documento inerte (DOMParser) e devolve o HTML resultante. */
    function comCorpo(html: string, fn: (corpo: HTMLElement) => void): string {
      const Parser = c.doc.defaultView?.DOMParser ?? globalThis.DOMParser;
      const inerte = new Parser().parseFromString(`<!doctype html><html><body>${html}</body></html>`, "text/html");
      fn(inerte.body as HTMLElement);
      return inerte.body.innerHTML;
    }

    /** HTML do corpo como esta no editor (sem alterar nada). */
    function htmlCorpoAtual(editor: object): string | null {
      let atual: string | null = null;
      A.transformBodyHtml(editor, (html) => {
        atual = html;
        return html;
      });
      return atual;
    }

    const sorteio = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1) + min);

    // ---------- marcar / tarjar a selecao ----------

    /** Ha texto selecionado para marcar? Devolve o HTML da selecao ou avisa e devolve null. */
    function selecaoParaMarcar(editor: object, mensagemAviso: string): string | null {
      if (!A.temSelecao(editor)) {
        avisar(mensagemAviso);
        return null;
      }
      const sel = A.getSelectedHtml(editor);
      if (!sel) {
        avisar(mensagemAviso);
        return null;
      }
      return sel;
    }

    function marcarSelecao(editor: object, sel: string): void {
      const modelo = ed(editor).model;
      if (modelo && marcarSelecaoCk5(modelo)) return;
      A.withEdit(editor, () => A.insertHtml(editor, `<span class="${CLASSE_MARCA}">${sel}</span>`));
    }

    /** Liga/desliga a marca de sigilo na selecao. */
    function getMarkSigilo(this_: Element | null): void {
      const editor = A.getInstance(this_);
      if (!editor) return;
      if (A.somenteLeitura(editor)) {
        A.recusarEscrita();
        return;
      }
      const modelo = ed(editor).model;

      // CK5: a marca e o atributo htmlSpan do texto no model; marcar o span da VISTA nao chegaria ao model nem ao data.get
      if (modelo) {
        const faixa = faixaMarcaSigiloCk5(modelo);
        if (faixa) {
          modelo.change((escritor) => {
            const novo = valorSemClasseSigilo(faixa.valor);
            if (novo) escritor.setAttribute("htmlSpan", novo, faixa.range);
            else escritor.removeAttribute("htmlSpan", faixa.range);
          });
          return;
        }
      }

      // CK4: a selecao ja esta dentro de um span.sigiloSEI? Desfaz, trocando o span pelo conteudo.
      const alvoSel = modelo ? null : A.getSelectionElement(editor);
      const embrulho = alvoSel?.closest ? alvoSel.closest(`span.${CLASSE_MARCA}`) : null;
      if (embrulho) {
        // o span e achado no HTML serializado por um atributo unico (o transformBodyHtml e a forma segura no CK5)
        const ficha = `seiProUnmark_${Date.now()}`;
        try {
          embrulho.setAttribute("data-seipro-unmark", ficha);
        } catch {
          // elemento sem escrita: a busca abaixo nao acha e nada muda
        }
        A.transformBodyHtml(editor, (html) =>
          comCorpo(html, (corpo) => {
            const alvo = corpo.querySelector(`span.${CLASSE_MARCA}[data-seipro-unmark="${ficha}"]`);
            if (alvo) desembrulhar(alvo);
          }),
        );
        return;
      }

      const sel = selecaoParaMarcar(editor, "Selecione um texto para adicionar a marca de sigilo.");
      if (sel === null) return;
      marcarSelecao(editor, sel);
    }

    /** Marca a selecao e ja tarja todas as marcas do documento. */
    function getTarjaSigilo(this_: Element | null): void {
      const editor = A.getInstance(this_);
      if (!editor) return;
      if (A.somenteLeitura(editor)) {
        A.recusarEscrita();
        return;
      }
      const sel = selecaoParaMarcar(editor, "Selecione um texto para tarjar.");
      if (sel === null) return;
      marcarSelecao(editor, sel);
      // a tarja entra depois de o CK5 reconciliar a vista (o transformBodyHtml nao roda dentro de model.change)
      setTimeout(() => actionsMarkSigilo(null, "apply", false, false, editor), 0);
    }

    // ---------- resultados do dialogo ----------

    const achar = (raiz: Element | null, id: string): HTMLElement | null => raiz?.querySelector<HTMLElement>(`#${id}`) ?? null;
    const mostrar = (el: HTMLElement | null, ...linhas: HTMLElement[]): void => {
      if (!el) return;
      el.replaceChildren(...linhas);
      el.removeAttribute("hidden");
    };
    const ocultar = (el: HTMLElement | null): void => {
      if (!el) return;
      el.replaceChildren();
      el.setAttribute("hidden", "");
    };
    const caixaDe = (this_: unknown): Element | null =>
      this_ && typeof (this_ as Element).querySelector === "function" ? (this_ as Element) : null;

    /** Monta ou atualiza os seletores por tipo de dado na aba "Tarjar", preservando escolhas já feitas. */
    function renderizarSeletoresModo(raiz: Element, marcas: Element[]): void {
      const caixaModos = achar(raiz, "tabSigilo1_modos");
      if (!caixaModos) return;
      if (marcas.length === 0) {
        ocultar(caixaModos);
        return;
      }
      const anteriores = new Map<TipoSigilo, ModoSigilo>();
      for (const sel of caixaModos.querySelectorAll<HTMLSelectElement>("select[data-sigilo-tipo]")) {
        const t = sel.getAttribute("data-sigilo-tipo") as TipoSigilo | null;
        if (t) anteriores.set(t, sel.value as ModoSigilo);
      }
      const contagem = new Map<TipoSigilo, number>();
      for (const sp of marcas) {
        const t = classificarDadoSigilo(sp.textContent ?? "");
        contagem.set(t, (contagem.get(t) ?? 0) + 1);
      }
      const linhas: HTMLElement[] = [];
      for (const t of TIPOS_SIGILO_ORDEM) {
        const qtd = contagem.get(t) ?? 0;
        if (qtd === 0) continue;
        const atual = anteriores.get(t) ?? "tarja";
        const id = `sigiloModo_${t}`;
        const opcoes: HTMLElement[] = [h("option", { value: "tarja", ...(atual === "tarja" ? { selected: "" } : {}) }, "Tarja preta")];
        if (TIPOS_SIGILO_MASCARA.has(t)) {
          opcoes.push(h("option", { value: "mascara", ...(atual === "mascara" ? { selected: "" } : {}) }, "Máscara LGPD"));
        }
        opcoes.push(h("option", { value: "ignorar", ...(atual === "ignorar" ? { selected: "" } : {}) }, "Não alterar"));
        linhas.push(
          h(
            "div",
            { class: "spro-linha", style: "justify-content: space-between; align-items: center; margin-bottom: 6px;" },
            h("label", { for: id }, `${ROTULO_TIPO_SIGILO[t]} (${qtd})`),
            h("select", { id, "data-sigilo-tipo": t }, ...opcoes),
          ),
        );
      }
      mostrar(caixaModos, ...linhas);
    }

    /** Aba "Tarjar": quantas marcas de sigilo ha agora no documento. */
    function htmlTabSigiloResult(this_: Element | null, editor?: object): void {
      const raiz = caixaDe(this_);
      if (!raiz) return;
      const e = editor ?? A.getInstance();
      if (!e) return;
      const corpo = A.getBodyContainer(e);
      const marcas = corpo ? [...corpo.querySelectorAll(`span.${CLASSE_MARCA}`)].filter((sp) => !sp.closest(".sigiloSEI_sigilo_mark")) : [];
      const n = marcas.length;
      renderizarSeletoresModo(raiz, marcas);
      mostrar(
        achar(raiz, "tabSigilo1_result"),
        n === 0
          ? mensagem(
              "info",
              'Nenhuma marca de sigilo no documento! Adicione marcas de sigilo na aba "Localizar texto" ou adicione manualmente com o botão de marca de sigilo da barra de ferramentas.',
            )
          : mensagem("info", `${n} ${plural(n, "marca", "marcas")} de sigilo ${plural(n, "encontrada", "encontradas")} no documento!`),
      );
    }

    /** Poe (ou tira) o rodape "#_contem_N_marcas_sigilo" conforme as tarjas do documento. */
    function rodapeSigiloMark(editor?: object): void {
      const e = editor ?? A.getInstance();
      if (!e) return;
      A.transformBodyHtml(e, (html) =>
        comCorpo(html, (corpo) => {
          const total = corpo.querySelectorAll(`.${CLASSE_TARJA}`).length;
          for (const marca of corpo.querySelectorAll(".sigiloSEI_sigilo_mark")) marca.parentNode?.removeChild(marca);
          if (total > 0) {
            const p = (corpo.ownerDocument as Document).createElement("p");
            p.setAttribute("class", "sigiloSEI_sigilo_mark");
            p.setAttribute("contenteditable", "false");
            p.setAttribute("style", "font-size: 6pt;color: #ccc;font-family: monospace;");
            p.textContent = `#_contem_${total}_marcas_sigilo`;
            corpo.appendChild(p);
          }
        }),
      );
    }

    // ---------- acoes em massa ----------

    /**
     * `this_`: raiz do dialogo (ou nulo nas chamadas internas); `mode`: `replace` | `remove` | `apply` | `apply_mask` | `email_cpf`;
     * `text`: texto a localizar (o `email_cpf` chama o `replace` por dado); `increment`: acumula a contagem do `replace`.
     */
    function actionsMarkSigilo(
      this_?: Element | null,
      mode?: string,
      text: string | false = false,
      increment: boolean | undefined = false,
      editor?: object,
    ): void {
      const e = editor ?? A.getInstance();
      if (!e) return;
      const raiz = caixaDe(this_);
      const r1 = achar(raiz, "tabSigilo1_result");
      const r2 = achar(raiz, "tabSigilo2_result");
      const r3 = achar(raiz, "tabSigilo3_result");
      const modelo = ed(e).model;

      if (mode === "replace") {
        const campo = achar(raiz, "inputSigiloTexto") as HTMLInputElement | null;
        const procurado = text ? text : raiz ? (campo?.value ?? "").trim() : "";
        let resultado: HTMLElement;
        if (procurado !== "") {
          let anterior = 0;
          if (increment && raiz) anterior = Number.parseInt(r2?.querySelector(".count")?.textContent ?? "0", 10) || 0;
          let total = 0;
          let encontradas = 0;
          A.transformBodyHtml(e, (html) =>
            comCorpo(html, (corpo) => {
              // desfaz as marcas ja existentes do mesmo texto antes de remarcar (evita aninhar)
              const rxExistente = palavra(procurado, "igm");
              for (const sp of corpo.querySelectorAll(`span.${CLASSE_MARCA}`)) {
                if (sp.closest(".sigiloSEI_sigilo_mark")) continue;
                rxExistente.lastIndex = 0;
                if (rxExistente.test(sp.textContent ?? "")) desembrulhar(sp);
              }
              if (typeof corpo.normalize === "function") corpo.normalize();
              total = envolverPalavras(corpo, procurado);
            }),
          );
          if (modelo && total > 0) {
            // CK5: conta as marcas que ficaram no model (o upcast pode descartar o span), nao o HTML montado antes do data.set
            const rx = palavra(procurado, "i");
            const depois = htmlCorpoAtual(e);
            encontradas = total;
            total = 0;
            if (typeof depois === "string") {
              comCorpo(depois, (corpo) => {
                for (const sp of corpo.querySelectorAll(`span.${CLASSE_MARCA}`)) {
                  if (!sp.closest(".sigiloSEI_sigilo_mark") && rx.test(sp.textContent ?? "")) total++;
                }
              });
            }
          }
          if (total === 0 && encontradas > 0) {
            resultado = mensagem("aviso", "Texto encontrado, mas o editor não manteve a marca de sigilo.");
          } else if (total > 0) {
            const n = total + anterior;
            resultado = mensagem(
              "ok",
              h("span", { class: "count" }, String(n)),
              ` ${plural(n, "marca", "marcas")} ${plural(n, "adicionada", "adicionadas")} com sucesso!`,
            );
          } else {
            resultado = mensagem("info", "Nenhum texto encontrado!");
          }
        } else {
          resultado = mensagem("info", "Digite um texto para adicionar a marca de sigilo");
        }
        if (raiz) {
          mostrar(r2, resultado);
          ocultar(r3);
          htmlTabSigiloResult(raiz, e);
        }
      } else if (mode === "remove") {
        let removidas = 0;
        A.transformBodyHtml(e, (html) =>
          comCorpo(html, (corpo) => {
            for (const sp of corpo.querySelectorAll(`span.${CLASSE_MARCA}`)) {
              desembrulhar(sp);
              removidas++;
            }
            // tarja: o texto original volta do data-text
            for (const sp of corpo.querySelectorAll(`span.${CLASSE_TARJA}`)) {
              const original = sp.getAttribute("data-text");
              if (typeof original !== "string" || original === "") continue;
              const caixa = htmlParaNos(corpo.ownerDocument as Document, `<div>${original}</div>`)[0] as Element | undefined;
              while (caixa?.firstChild) sp.parentNode?.insertBefore(caixa.firstChild, sp);
              sp.parentNode?.removeChild(sp);
              removidas++;
            }
          }),
        );
        const resultado =
          removidas === 0
            ? mensagem("info", "Nenhuma marca encontrada!")
            : mensagem(
                "ok",
                `${removidas} ${plural(removidas, "marca", "marcas")} ${plural(removidas, "removida", "removidas")} com sucesso!`,
              );
        if (raiz) {
          mostrar(r3, resultado);
          ocultar(r2);
          htmlTabSigiloResult(raiz, e);
        }
        rodapeSigiloMark(e);
      } else if (mode === "apply" || mode === "apply_mask") {
        registrarSaidaSigiloPro(e); // o texto original (data-text) nao vai para o HTML gravado
        const modos = new Map<TipoSigilo, ModoSigilo>();
        if (mode === "apply_mask") {
          for (const t of TIPOS_SIGILO_MASCARA) modos.set(t, "mascara");
        } else if (raiz) {
          for (const sel of raiz.querySelectorAll<HTMLSelectElement>("select[data-sigilo-tipo]")) {
            const t = sel.getAttribute("data-sigilo-tipo") as TipoSigilo | null;
            if (t) modos.set(t, sel.value as ModoSigilo);
          }
        }
        let tarjadas = 0;
        let tarjasAntes = 0;
        A.transformBodyHtml(e, (html) =>
          comCorpo(html, (corpo) => {
            tarjasAntes = corpo.querySelectorAll(`span.${CLASSE_TARJA}`).length;
            tarjadas = tarjarMarcas(corpo, {
              guardarOriginal: true,
              sorteio,
              cobertura: (texto) => {
                const acao = modos.get(classificarDadoSigilo(texto)) ?? "tarja";
                if (acao === "ignorar") return false;
                return acao === "mascara" ? mascararDocumentoLgpd(texto) : null;
              },
            });
          }),
        );
        if (modelo && tarjadas > 0) {
          // CK5: so conta como tarjada a marca que virou span.sigiloSEI_tarja no model (ver o replace)
          const depois = htmlCorpoAtual(e);
          if (typeof depois === "string") {
            comCorpo(depois, (corpo) => {
              tarjadas = Math.min(tarjadas, Math.max(0, corpo.querySelectorAll(`span.${CLASSE_TARJA}`).length - tarjasAntes));
            });
          }
        }
        if (tarjadas > 0) {
          if (raiz) {
            const corpoAtual = A.getBodyContainer(e);
            const restantes = corpoAtual
              ? [...corpoAtual.querySelectorAll(`span.${CLASSE_MARCA}`)].filter((sp) => !sp.closest(".sigiloSEI_sigilo_mark"))
              : [];
            renderizarSeletoresModo(raiz, restantes);
          }
          mostrar(
            r1,
            mensagem(
              "ok",
              `${tarjadas} ${plural(tarjadas, "marca", "marcas")} ${plural(tarjadas, "tarjada", "tarjadas")} com sucesso!`,
              quebra(),
              `${plural(tarjadas, "Esta marca tarjada poderá ser revertida", "Estas marcas tarjadas poderão ser revertidas")} na aba "Remover marcas" somente enquanto aberto este editor de documentos.`,
            ),
          );
        } else if (raiz) {
          htmlTabSigiloResult(raiz, e);
        }
        if (raiz) {
          ocultar(r2);
          ocultar(r3);
        }
        rodapeSigiloMark(e);
      } else if (mode === "email_cpf") {
        if (raiz) ocultar(r2);
        const tiposBusca = new Set<TipoSigilo>();
        const checkboxes = raiz ? [...raiz.querySelectorAll<HTMLInputElement>("input[data-sigilo-buscar]")] : [];
        if (checkboxes.length > 0) {
          for (const chk of checkboxes) {
            const t = chk.getAttribute("data-sigilo-buscar") as TipoSigilo | null;
            if (chk.checked && t) tiposBusca.add(t);
          }
          if (tiposBusca.size === 0) {
            if (raiz) mostrar(r2, mensagem("info", "Selecione ao menos um tipo de dado pessoal para localizar."));
            return;
          }
        } else {
          tiposBusca.add("cpf");
          tiposBusca.add("email");
        }
        const corpo = A.getBodyContainer(e);
        const texto = corpo ? textoSeparado(corpo) : "";
        const encontrados: string[] = [];
        if (tiposBusca.has("cpf")) encontrados.push(...extrairCpfs(texto));
        if (tiposBusca.has("rg")) encontrados.push(...extrairRgs(texto));
        if (tiposBusca.has("data-nascimento")) encontrados.push(...extrairDatasNascimento(texto));
        if (tiposBusca.has("pis")) encontrados.push(...extrairPis(texto));
        if (tiposBusca.has("cnh")) encontrados.push(...extrairCnhs(texto));
        if (tiposBusca.has("titulo-eleitor")) encontrados.push(...extrairTitulosEleitor(texto));
        if (tiposBusca.has("email")) encontrados.push(...extrairEmails(texto));
        const dados = unicos(encontrados);
        if (dados.length === 0) {
          const padraoEmailCpf = tiposBusca.size === 2 && tiposBusca.has("cpf") && tiposBusca.has("email");
          if (raiz) {
            mostrar(
              r2,
              mensagem(
                "info",
                padraoEmailCpf
                  ? "Nenhum dado pessoal (e-mail ou CPF) encontrado!"
                  : "Nenhum dado pessoal encontrado para os tipos selecionados!",
              ),
            );
          }
          return;
        }
        for (const dado of dados) actionsMarkSigilo(raiz, "replace", dado, true, e);
      }
    }

    // ---------- dialogo ----------

    function openDialogSigilo(editor?: object): void {
      const e = editor ?? A.getInstance();
      if (!e) return;
      const selecionado = A.getSelectedText(e) || "";

      const campo = h("input", {
        type: "text",
        id: "inputSigiloTexto",
        value: selecionado,
        placeholder: "Texto a marcar",
        autocomplete: "off",
        spellcheck: "false",
      });
      const botao = (id: string, rotulo: string, aoClicar: () => void, primario = true): HTMLElement =>
        h("button", { type: "button", id, class: primario ? "spro-botao primario" : "spro-botao", onclick: aoClicar }, rotulo);
      const resultado = (id: string): HTMLElement => h("div", { id, class: "spro-nota", hidden: "" });

      const raiz = h("div", { id: "dialogSigiloPro", class: "spro-form" });
      const agir = (modo: string) => () => actionsMarkSigilo(raiz, modo, false, false, e);

      const tiposLocalizaveis: Array<[TipoSigilo, boolean]> = [
        ["cpf", true],
        ["email", true],
        ["rg", false],
        ["data-nascimento", false],
        ["pis", false],
        ["cnh", false],
        ["titulo-eleitor", false],
      ];
      const seletoresBusca = h(
        "div",
        { id: "tabSigilo2_tipos", class: "spro-linha", style: "flex-wrap: wrap; gap: 8px 14px; margin-bottom: 8px;" },
        ...tiposLocalizaveis.map(([t, marcado]) => {
          const id = `chkSigiloBuscar_${t}`;
          const chk = h("input", { type: "checkbox", id, "data-sigilo-buscar": t }) as HTMLInputElement;
          chk.checked = marcado;
          return h("label", { for: id, class: "spro-check" }, chk, ` ${ROTULO_TIPO_SIGILO[t]}`);
        }),
      );

      const indicadorCarga = h("span", {
        id: "tabSigilo2_load",
        class: "spro-carregando-circulo",
        role: "status",
        "aria-label": "Localizando dados pessoais...",
        hidden: "",
      });
      const btnEmailCpf = botao(
        "btnSigiloEmailCpf",
        "Localizar dados pessoais",
        () => {
          if (btnEmailCpf.disabled) return;
          btnEmailCpf.disabled = true;
          indicadorCarga.removeAttribute("hidden");
          ocultar(achar(raiz, "tabSigilo2_result"));
          const executar = (): void => {
            try {
              actionsMarkSigilo(raiz, "email_cpf", false, false, e);
            } finally {
              indicadorCarga.setAttribute("hidden", "");
              btnEmailCpf.disabled = false;
            }
          };
          if (typeof c.win.requestAnimationFrame === "function") {
            c.win.requestAnimationFrame(() => c.win.setTimeout(executar, 0));
          } else {
            executar();
          }
        },
        false,
      ) as HTMLButtonElement;

      const abaLocalizar = formulario(
        dica("Marque de uma vez, em todo o documento, um texto ou os dados pessoais encontrados nele."),
        grupo(
          "Localizar texto e adicionar marca de sigilo",
          { para: "inputSigiloTexto", dica: "Cada ocorrência do texto, no documento inteiro, recebe a marca de sigilo." },
          h("div", { class: "spro-linha" }, campo, botao("btnSigiloReplace", "Adicionar", agir("replace"))),
        ),
        grupo(
          "Localizar dados pessoais",
          { dica: "Escolha os tipos de dados pessoais a localizar e clique no botão para adicionar a marca de sigilo." },
          seletoresBusca,
          h("div", { class: "spro-linha", style: "align-items: center;" }, btnEmailCpf, indicadorCarga),
        ),
        resultado("tabSigilo2_result"),
      );
      const abaTarjar = formulario(
        dica("Escolha, para cada tipo de dado marcado, se deseja aplicar tarja preta, máscara LGPD ou deixar sem alterar."),
        grupo(
          "Aplicar tarja ou máscara no documento",
          {
            dica: "Nada é aplicado automaticamente: ajuste as opções abaixo e clique em Aplicar.",
          },
          h("div", { id: "tabSigilo1_modos", hidden: "" }),
          h("div", {}, botao("btnSigiloApply", "Aplicar tarja", agir("apply"))),
        ),
        resultado("tabSigilo1_result"),
      );
      const abaRemover = formulario(
        dica("Tira as marcas de sigilo e devolve o texto original das tarjas."),
        grupo(
          "Remover todas as marcas de sigilo do documento",
          {},
          h("div", {}, botao("btnSigiloRemove", "Remover marcas", agir("remove"))),
        ),
        resultado("tabSigilo3_result"),
        h(
          "div",
          { id: "tabSigilo3_info", class: "spro-nota" },
          mensagem("aviso", "Marcas de sigilo já tarjadas não poderão ser revertidas após salvar e abandonar este editor de documentos."),
        ),
      );
      const abaGuia = formulario(
        dica(
          "Acesse o guia rápido sobre como ",
          h(
            "a",
            { href: URL_GUIA, target: "_blank", rel: "noopener noreferrer", class: "linkDialog" },
            "adicionar marca de sigilo e tarjas pretas de confidencialidade",
          ),
          ".",
        ),
      );

      const abas = criarAbas(
        "sigilo",
        [
          ["localizar", "1. Localizar texto e dados pessoais"],
          ["tarjar", "2. Tarjar marcas de sigilo"],
          ["remover", "Remover marcas"],
          ["guia", "Guia rápido"],
        ],
        { localizar: abaLocalizar, tarjar: abaTarjar, remover: abaRemover, guia: abaGuia },
      );
      raiz.append(h("div", { id: "sigiloTabs" }, abas.barra, h("div", {}, ...abas.paineis)));

      abrirDialogo(c.doc, { titulo: "Gerenciar marcas de sigilo do documento", largura: 720, conteudo: raiz });
      abas.selecionar("localizar");
      htmlTabSigiloResult(raiz, e);
    }

    function getBoxSigilo(this_: Element | null): void {
      const editor = A.getInstance(this_);
      if (!editor) return;
      openDialogSigilo(editor);
    }

    /** Mantido por compatibilidade com os inicializadores do nucleo (o antigo `initFunctions()`): o dialogo abre sob demanda. */
    function getDialogSigilo(): void {}

    return {
      getMarkSigilo,
      getTarjaSigilo,
      getBoxSigilo,
      getDialogSigilo,
      openDialogSigilo,
      actionsMarkSigilo,
      registrarSaidaSigiloCK4Pro,
      registrarSaidaSigiloCK5Pro,
      rodapeSigiloMark,
      htmlTabSigiloResult,
    };
  },

  /** Registra o filtro de saida da tarja: no CK5 na instancia unica; no CK4 em todas as secoes (o nucleo tambem o faz; e idempotente). */
  iniciar(c: Contexto) {
    if (c.adaptador.versao === 5) registrarSaidaSigiloCK5Pro(c.adaptador.getInstance());
    else for (const e of c.adaptador.getAllInstances()) registrarSaidaSigiloCK4Pro(e);
  },
};
