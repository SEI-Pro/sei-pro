import type { Editor } from "../adaptador";
import type { Contexto } from "../recursos/tipos";
import { dataLonga } from "../util/data-por-extenso";
import { escaparHtml } from "../util/html";
import { gerarQr } from "../util/qr";

/**
 * Campos dinamicos e dados do processo (porte de `textoCamposDinamicosPro`, `substituirCampoDinamicoPro`,
 * `converterLinksProtocoloCK5Pro`, `htmlLinksProtocoloEditorPro`, `arrayDadosEditor` e `replaceDadosEditor` do monolito e
 * de `camposDinamicosProcesso`, `sumTagValue`, `getHtmlListDocumentos` e `getQRProcesso` do `sei-functions-pro.js`).
 *
 * Os dados vem de `window.dadosProcessoPro` (o iframe oculto do legado; nenhuma requisicao nova ao SEI). Todo texto do SEI
 * entra escapado (como o `textoParaHtmlPro`). Diferencas deliberadas em relacao ao legado:
 * - nivel de acesso Restrito/Sigiloso aparece (o legado so reconhecia Publico e dava `null` nos outros);
 * - `#documento+N`/`#documento-N` contam a partir do documento atual (o legado contava a partir do fim da lista quando o
 *   atual nao era o ultimo);
 * - no CK4 cada marca `span.hashField` antiga volta ao proprio texto (o legado punha o texto da primeira em todas);
 * - posicao inexistente de `#observacaoN`, hashtag que nao forma expressao regular e campo de outra unidade com valor que
 *   nao forma expressao regular nao derrubam a troca (o legado lancava);
 * - secao somente leitura do CK4 recusa a troca e avisa (o legado escrevia nela); no CK5 a troca e sempre no Corpo;
 * - `#interessados`/`#assuntos` com a lista vazia ficam sem valor (o legado escrevia " e " e contava como substituido).
 */

export interface PropProcesso {
  txtProtocoloExibir?: string;
  hdnProtocoloFormatado?: string;
  txtDtaGeracaoExibir?: string;
  hdnDtaGeracao?: string;
  hdnIdProcedimento?: string;
  hdnNomeTipoProcedimento?: string;
  txtDescricao?: string;
  rdoNivelAcesso?: string | number;
  selInteressadosProcedimento?: string[];
  selAssuntos_select?: string[];
  txaObservacoes?: Array<{ unidade: string; observacao: string }>;
  txaTagsObservacoes?: Array<{ unidade: string; tags: Array<{ name: string; value: string }> | null }> | null;
}

export interface DadosProcesso {
  propProcesso: PropProcesso;
  listDocumentos?: unknown[];
  listDocumentosAssinados?: unknown[];
  listAtribuicaoProcesso?: Array<{ name: string }>;
}

/** Documento da arvore como o legado o guarda em `listDocumentos`. */
interface DocumentoDoProcesso {
  id_protocolo?: string;
  nr_sei?: string;
  documento?: string;
}

/** Como as referencias a documentos saem: prefixo (`getCitacaoDoc`), opcao `citacaodoc_4` e o documento aberto no editor. */
export interface OpcoesDocumentos {
  citacao: string;
  cita4: boolean;
  idDocumentoAtual?: string | null;
}

const PADRAO_DOCUMENTOS: OpcoesDocumentos = { citacao: "SEI nº ", cita4: false, idDocumentoAtual: null };

/** O `textoParaHtmlPro`: texto (ou nada) -> HTML seguro, com o apostrofo tambem escapado. */
function esc(valor: unknown): string {
  return escaparHtml(valor === null || valor === undefined ? "" : String(valor)).replace(/'/g, "&#39;");
}

const campo = (html: string): string => `<span class="ancoraSei dynamicField">${html}</span>`;

/** O `joinAnd`: "a", "a e b", "a, b e c". */
function juntarComE(itens: string[]): string {
  return itens.length === 1 ? (itens[0] as string) : `${itens.slice(0, -1).join(", ")} e ${String(itens.slice(-1))}`;
}

/** Rotulo cortado depois do 100o caractere (na fronteira da palavra), como o legado fazia. */
const cortar = (t: string): string => (t.length > 100 ? `${t.replace(/^(.{100}[^\s]*).*/, "$1")}...` : t);

const temNumero = (t: string): boolean => /\d/.test(t);

function maisDias(d: Date, dias: number): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + dias, d.getHours(), d.getMinutes());
}

function linkDoProcesso(id: unknown, numero: unknown): string {
  return `<span contenteditable="false" data-cke-linksei="1" style="text-indent:0px;"><a id="lnkSei${esc(id)}" class="ancoraSei" style="text-indent:0px;">${esc(numero)}</a></span>`;
}

const numeroDoProcesso = (p: PropProcesso) => (p.txtProtocoloExibir === undefined ? p.hdnProtocoloFormatado : p.txtProtocoloExibir);
const dataDeAutuacao = (p: PropProcesso) => (p.txtDtaGeracaoExibir === undefined ? p.hdnDtaGeracao : p.txtDtaGeracaoExibir);

const NIVEIS: Record<number, { nome: string; icone: string }> = {
  0: { nome: "Público", icone: "&#127760;" },
  1: { nome: "Restrito", icone: "&#128274;" },
  2: { nome: "Sigiloso", icone: "&#9940;" },
};

function nivelDeAcesso(p: PropProcesso): { nome: string; icone: string } | null {
  const v = p.rdoNivelAcesso;
  return v === undefined || v === null ? null : (NIVEIS[Number(v)] ?? null);
}

/** O `getHtmlListDocumentos`: referencia (ancora SEI) de um documento; "" se nao ha documento. */
function htmlDoDocumento(v: DocumentoDoProcesso | undefined | null, o: OpcoesDocumentos): string {
  if (!v) return "";
  const nrSei = v.nr_sei !== "" ? v.nr_sei : v.documento;
  const ancora = `<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${esc(v.id_protocolo)}" style="text-indent:0;">${esc(nrSei)}</a></span>`;
  return v.nr_sei !== "" || o.cita4 ? `${esc(String(v.documento ?? "").trim())}&nbsp;(${o.citacao}${ancora})` : ancora;
}

// por RegExp(string): com o literal o bundle sairia com o nbsp cru (byte nao-ASCII)
const NBSP = new RegExp("\\u00a0", "g");

/** O `textoCamposDinamicosPro`: o texto em que as #hashtags sao procuradas, sem `<style>`/`<script>` nem a tarja de sigilo. */
export function textoDosCampos(paragrafos: Element[]): string {
  return paragrafos
    .filter((p) => !p.classList.contains("sigiloSEI_sigilo_mark"))
    .map((p) => {
      const copia = p.cloneNode(true) as Element;
      for (const el of [...copia.querySelectorAll("style, script")]) el.remove();
      return (copia.textContent ?? "").replace(NBSP, " ");
    })
    .join(" ");
}

/** O `substituirCampoDinamicoPro`: troca a 1a ocorrencia de `regex` (nao global) no HTML, fora de `<style>`/`<script>`. */
export function substituirPrimeira(html: string, regex: RegExp, substituto: () => string): string {
  const blocos = /<(style|script)\b[\s\S]*?<\/\1\s*>/gi;
  let saida = "";
  let inicio = 0;
  let feito = false;
  const trecho = (t: string) =>
    feito
      ? t
      : t.replace(regex, () => {
          feito = true;
          return substituto();
        });
  for (let m = blocos.exec(html); m; m = blocos.exec(html)) {
    saida += trecho(html.slice(inicio, m.index)) + m[0];
    inicio = blocos.lastIndex;
  }
  return saida + trecho(html.slice(inicio));
}

/**
 * CK5: o link de protocolo do editor e `a.ancora_sei` (o plugin LinkProtocoloSei so reconhece essa classe). O formato do
 * CK4 (`span[data-cke-linksei] > a.ancoraSei`) perdia o link no model; aqui o `<a>` troca de classe e sai do `<span>`.
 */
export function converterLinksProtocoloCk5(raiz: ParentNode): void {
  for (const a of [...raiz.querySelectorAll('a.ancoraSei[id^="lnkSei"]')]) {
    a.setAttribute("class", "ancora_sei");
    const span = a.parentNode as Element | null;
    if (span && span.nodeName === "SPAN" && span.hasAttribute("data-cke-linksei") && span.childNodes.length === 1) {
      span.parentNode?.insertBefore(a, span);
      span.parentNode?.removeChild(span);
    }
  }
}

/** HTML a inserir com links de protocolo no formato do editor: no CK5 convertidos; no CK4 (ou sem `lnkSei`) igual. */
export function htmlLinksProtocolo(html: string, versao: 4 | 5, Parser: typeof DOMParser | undefined = globalThis.DOMParser): string {
  if (versao !== 5 || typeof html !== "string" || !html.includes("lnkSei") || !Parser) return html;
  const doc = new Parser().parseFromString(`<!doctype html><html><body>${html}</body></html>`, "text/html");
  converterLinksProtocoloCk5(doc.body);
  return doc.body.innerHTML;
}

/**
 * O `arrayDadosEditor`: os dados oferecidos no dialogo e na escrita interativa, `[rotulo, valor]` (ambos HTML), na ordem
 * do legado. O primeiro item e vazio. `qr` e o `<img>` do QR Code do processo (`qrDoProcesso`).
 */
export function listaDadosEditor(d: DadosProcesso, hoje: Date, qr = ""): Array<[string, string]> {
  const p = d.propProcesso;
  const lista: Array<[string, string]> = [["", ""]];
  const processo = numeroDoProcesso(p);
  const autuacao = dataDeAutuacao(p);
  lista.push([`Processo: ${esc(processo)}`, linkDoProcesso(p.hdnIdProcedimento, processo)]);
  lista.push([`Data de Autuação: ${esc(autuacao)}`, esc(autuacao)]);
  lista.push([`Tipo: ${esc(p.hdnNomeTipoProcedimento)}`, esc(p.hdnNomeTipoProcedimento)]);
  lista.push([`Especificação: ${esc(p.txtDescricao)}`, esc(p.txtDescricao)]);
  const nivel = nivelDeAcesso(p);
  if (nivel) lista.push([`Nível de Acesso: ${nivel.nome}`, nivel.nome]);
  for (const v of p.selInteressadosProcedimento ?? []) lista.push([`Interessado: ${esc(v)}`, esc(v)]);
  for (const v of p.selAssuntos_select ?? []) lista.push([`Assunto: ${esc(cortar(String(v)))}`, esc(v)]);
  for (const o of p.txaObservacoes ?? [])
    lista.push([`Observação (${esc(o.unidade)}): ${esc(cortar(String(o.observacao ?? "")))}`, esc(o.observacao)]);
  const hojeExtenso = dataLonga(hoje);
  lista.push([`Hoje: ${hojeExtenso}`, hojeExtenso]);
  lista.push([`Ano: ${hoje.getFullYear()}`, String(hoje.getFullYear())]);
  lista.push(["QRCode do Processo", qr]);
  for (const grupo of p.txaTagsObservacoes ?? [])
    for (const t of grupo.tags ?? [])
      lista.push([`Personalizado (${esc(grupo.unidade)}) #${esc(t.name)}: ${esc(cortar(String(t.value ?? "")))}`, esc(t.value)]);
  if (d.listAtribuicaoProcesso !== undefined)
    for (const r of d.listAtribuicaoProcesso ?? []) lista.push([`Responsável: ${esc(r.name)}`, esc(r.name)]);
  return lista;
}

/**
 * O `camposDinamicosProcesso`: o valor (HTML) de cada campo do sistema; `null` = sem valor. As variantes `_lista`,
 * `_texto` e `totaldocumentos` dependem de a hashtag estar em `tags`. `extra.qr` e o `<img>` do QR (so quando pedido).
 */
export function camposDoProcesso(
  tags: string[],
  d: DadosProcesso,
  unidade: string,
  hoje: Date,
  extra: { qr?: string; docs?: OpcoesDocumentos } = {},
): Record<string, string | null> {
  const p = d.propProcesso;
  const docs = d.listDocumentos as Array<DocumentoDoProcesso | null> | undefined;
  const o = extra.docs ?? PADRAO_DOCUMENTOS;
  const pede = (t: string) => tags.includes(t);

  const numero = numeroDoProcesso(p);
  let processo = numero !== undefined ? linkDoProcesso(p.hdnIdProcedimento, numero) : null;
  if (processo !== null && pede("processo_texto")) processo = campo(esc(p.hdnProtocoloFormatado || p.txtProtocoloExibir));
  const data = dataDeAutuacao(p);
  // tipo vazio (dados gravados na sessao antes do preenchimento) nao e substituido
  const tipo =
    p.hdnNomeTipoProcedimento !== undefined && String(p.hdnNomeTipoProcedimento).trim() !== ""
      ? campo(esc(p.hdnNomeTipoProcedimento))
      : null;
  const listaOuE = (itens: string[] | undefined, comoLista: boolean): string | null => {
    // lista vazia: sem valor (o joinAnd([]) do legado escrevia " e " e contava como substituido)
    if (!itens?.length) return null;
    return comoLista ? itens.map((s) => `${campo(esc(s))}<br>`).join("") : campo(juntarComE(itens.map(esc)));
  };
  const obs = p.txaObservacoes;
  const daUnidade = (obs ?? []).find((x) => x.unidade === unidade);
  const observacao =
    obs !== undefined && obs.length > 0 && daUnidade && daUnidade.observacao !== ""
      ? campo(`${esc(daUnidade.unidade)}: ${esc(daUnidade.observacao)}`)
      : null;
  const linhaObs = (x: { unidade: string; observacao: string }) => `${esc(x.unidade)}: ${esc(x.observacao)}`;
  const observacoes =
    obs !== undefined && obs.length > 0
      ? campo(pede("observacoes_lista") ? obs.map((x) => `${linhaObs(x)}<br>`).join("") : juntarComE(obs.map(linhaObs)))
      : null;
  const nivel = nivelDeAcesso(p);
  const acesso = nivel ? (pede("acesso_texto") ? nivel.nome : campo(`${nivel.icone}&nbsp; <span>${nivel.nome}</span>`)) : null;
  const documentos =
    docs !== undefined
      ? campo(
          pede("documentos_lista")
            ? (docs ?? []).map((v) => `${htmlDoDocumento(v, o)}<br>`).join("")
            : juntarComE((docs ?? []).map((v) => htmlDoDocumento(v, o))),
        )
      : null;
  const totaldocumentos = docs !== undefined && docs !== null && pede("totaldocumentos") ? campo(String(docs.length)) : null;

  return {
    processo,
    autuacao: data !== undefined ? campo(esc(data)) : null,
    tipo,
    especificacao: p.txtDescricao !== undefined ? campo(esc(p.txtDescricao)) : null,
    hoje: campo(dataLonga(hoje)),
    ano: campo(String(hoje.getFullYear())),
    interessados: listaOuE(p.selInteressadosProcedimento, pede("interessados_lista")),
    assuntos: listaOuE(p.selAssuntos_select, pede("assuntos_lista")),
    acesso,
    documentos,
    totaldocumentos,
    observacoes,
    observacao,
    qrcode: campo(extra.qr ?? ""),
  };
}

/**
 * O `sumTagValue`: campos por posicao (`#assunto2`, `#interessado1`, `#documento3`) ou relativos (`#hoje+7`,
 * `#documento-1`, `#documento-ultimo`, `#documento-atual`). Sem campo correspondente devolve a propria hashtag (sem `#`).
 */
export function somaDeTag(tag: string, d: DadosProcesso, hoje: Date, o: OpcoesDocumentos = PADRAO_DOCUMENTOS): string {
  const p = d.propProcesso;
  const docs = (d.listDocumentos === undefined ? d.listDocumentosAssinados : d.listDocumentos) as
    | Array<DocumentoDoProcesso | null>
    | undefined;
  let i = Number.parseInt(tag.replace(/[^0-9.]+/g, ""), 10);
  if (tag.includes("-")) i = -i;
  i -= 1;
  const naPosicao = <T>(lista: T[]): T | undefined => lista[i + 1 > lista.length ? lista.length - 1 : i];

  if (tag.includes("hoje")) return campo(dataLonga(maisDias(hoje, Number.isNaN(i) ? 0 : i + 1)));
  if (tag.includes("ano")) return campo(String(hoje.getFullYear()));
  if (tag.includes("assunto")) return campo(esc(naPosicao(p.selAssuntos_select ?? [])));
  if (tag.includes("interessado")) return campo(esc(naPosicao(p.selInteressadosProcedimento ?? [])));
  if (tag.includes("observacao")) {
    const x = naPosicao(p.txaObservacoes ?? []);
    return campo(x ? `${esc(x.unidade)}: ${esc(x.observacao)}` : "");
  }
  if (tag.includes("documento")) {
    const lista = docs ?? [];
    let html = "";
    if (tag.includes("+") || tag.includes("-")) {
      const atual = lista.findIndex((v) => !!v && o.idDocumentoAtual != null && String(v.id_protocolo) === String(o.idDocumentoAtual));
      // sem o documento atual na lista, a base e o fim da lista (como no legado)
      const base = atual === -1 ? lista.length : atual;
      let n = base + (i + 1);
      if (lista.length <= n) n = lista.length - 1;
      const depois = tag.split("-")[1];
      if (tag.includes("-") && depois === "ultimo") n = lista.length - 1;
      if (tag.includes("-") && depois === "atual") n = atual;
      html = htmlDoDocumento(lista[n], o);
    } else if (temNumero(tag)) {
      html = htmlDoDocumento(lista[i], o);
    }
    return campo(html);
  }
  return esc(tag);
}

const OPCOES_QR = {
  render: "image",
  ecLevel: "L",
  minVersion: 6,
  fill: "#333333",
  background: "#ffffff",
  size: 150,
  radius: 0.5,
  quiet: 1,
  mode: 0,
  mSize: 0.2,
  mPosX: 0.5,
  mPosY: 0.5,
  label: "SEI Pro Lab",
  fontname: "Arial",
  fontcolor: "#ff9818",
  image: null,
} as const;

/** Parametro do endereco do editor (`id_procedimento`, `id_documento`); null se nao ha. */
function paramDoEditor(win: Window, nome: string): string | null {
  try {
    return new URL(String(win.location?.href ?? "")).searchParams.get(nome);
  } catch {
    return null;
  }
}

/** O `getQRProcesso`: `<img>` do QR Code do link do processo (SEI interno); "" sem o plugin do QR na pagina. */
export function qrDoProcesso(d: DadosProcesso, win: Window): string {
  const href = String(win.location?.href ?? "");
  const id = paramDoEditor(win, "id_procedimento") ?? d.propProcesso?.hdnIdProcedimento ?? "";
  const alvo = win.document.createElement("div");
  const el = gerarQr(win, alvo, { ...OPCOES_QR, text: `${href.split("?")[0]}?acao=procedimento_trabalhar&id_procedimento=${id}` });
  const src = el?.tagName === "IMG" ? el.getAttribute("src") : null;
  return src ? `<img src="${esc(src)}">` : "";
}

// ---------------------------------------------------------------------------------------------- substituicao no editor

/** O que o legado deixa em `window` e a substituicao le. */
interface Pagina {
  dadosProcessoPro?: DadosProcesso;
  siglaUnidadeAtual?: string;
  getHashTagsPro?(texto: string): string[];
  getCitacaoDoc?(): string;
  getConfigValue?(chave: string): string | undefined;
  DOMParser?: typeof DOMParser;
}

/** Prefixo das referencias, opcao `citacaodoc_4` e documento aberto (para `#documento+N`). */
export function opcoesDocumentos(c: Contexto): OpcoesDocumentos {
  const w = c.win as unknown as Pagina;
  let citacao = PADRAO_DOCUMENTOS.citacao;
  try {
    if (typeof w.getCitacaoDoc === "function") citacao = String(w.getCitacaoDoc());
  } catch {
    // sem o ajudante: o prefixo padrao
  }
  let cita4 = false;
  try {
    cita4 = w.getConfigValue?.("citacaodoc") === "citacaodoc_4";
  } catch {
    // idem
  }
  return { citacao, cita4, idDocumentoAtual: paramDoEditor(c.win, "id_documento") };
}

/** `[...]` ordenado e sem repetidos (o `uniqPro`). */
const unicos = (lista: string[]): string[] => [...lista].sort().filter((t, i, a) => i === 0 || t !== a[i - 1]);

/** Volta cada marca `span.hashField` (campo que ficou sem valor) ao proprio texto. */
function desmarcar(corpo: Element): void {
  for (const s of [...corpo.querySelectorAll("span.hashField")]) {
    while (s.firstChild) s.parentNode?.insertBefore(s.firstChild, s);
    s.remove();
  }
}

interface Troca {
  tags: string[];
  valores: Map<string, string | null>;
  personalizados: Set<string>;
  d: DadosProcesso;
  hoje: Date;
  docs: OpcoesDocumentos;
  /** HTML -> nos no documento de `ref` (o parser inerte da pagina). */
  nos(ref: Element, html: string): Node[];
}

/** O laco do `replaceDadosEditor`: troca, em cada paragrafo, a 1a ocorrencia de cada #campo. Devolve a contagem. */
function trocarNoCorpo(corpo: Element, t: Troca): { substituidos: number; naoSubstituidos: number } {
  let substituidos = 0;
  for (const original of t.tags) {
    const personalizado = t.personalizados.has(original);
    const sublinhado = original.includes("_") && !personalizado ? `_${original.split("_")[1]}` : "";
    const nome = personalizado ? original : original.includes("_") ? (original.split("_")[0] as string) : original;
    const hashTag = nome.includes("+") ? `#${nome.replace("+", "\\+")}` : `#${nome}`;
    const marca = `<span class="ancoraSei hashField" data-hash="${esc(nome)}">#${esc(nome)}</span>`;
    let valor = t.valores.get(nome) ?? marca;
    if (nome.includes("+") || nome.includes("-") || (temNumero(nome) && !personalizado)) valor = somaDeTag(nome, t.d, t.hoje, t.docs);
    const trocou = valor !== marca;
    const final = `${valor}&nbsp;`;
    let regex: RegExp;
    try {
      regex = new RegExp(hashTag + sublinhado, "i");
    } catch {
      continue; // hashtag com caractere de expressao regular solto: fica como esta
    }
    for (const p of [...corpo.querySelectorAll("p")]) {
      if (p.classList.contains("sigiloSEI_sigilo_mark")) continue;
      const atual = p.innerHTML;
      const novo = substituirPrimeira(atual, regex, () => {
        if (trocou) substituidos += 1;
        return final;
      });
      if (novo !== atual) p.replaceChildren(...t.nos(p, novo));
    }
  }
  return { substituidos, naoSubstituidos: corpo.querySelectorAll(".hashField").length };
}

// ---- selecao do CK5 (o `data.set` leva a selecao ao inicio do corpo) ----
interface PosicaoCk5 {
  root?: { rootName?: string };
  path?: number[];
}
interface ElementoCk5 {
  childCount: number;
  maxOffset: number;
  getChild(i: number): (ElementoCk5 & { is(t: string): boolean }) | null;
}
interface Ck5Selecao {
  model: {
    document: { selection: { getFirstPosition(): PosicaoCk5 | null }; getRoot(nome: string): ElementoCk5 | null | undefined };
    change(fn: (w: { setSelection(p: unknown): void; createPositionAt(el: unknown, offset: number): unknown }) => void): void;
  };
}

function caminhoDaSelecao(ed: Editor): { raiz: string; caminho: number[] } | null {
  try {
    const pos = (ed as Ck5Selecao).model.document.selection.getFirstPosition();
    return pos?.root?.rootName && Array.isArray(pos.path) ? { raiz: pos.root.rootName, caminho: [...pos.path] } : null;
  } catch {
    return null;
  }
}

/** Volta a selecao ao caminho guardado, limitado ao que existe depois da troca (o `restaurarCaminhoSelecaoCK5Pro`). */
function restaurarCaminho(ed: Editor, guardado: { raiz: string; caminho: number[] } | null): void {
  if (!guardado?.caminho.length) return;
  try {
    const m = (ed as Ck5Selecao).model;
    const raiz = m.document.getRoot(guardado.raiz);
    if (!raiz) return;
    let el: ElementoCk5 = raiz;
    let i = 0;
    for (; i < guardado.caminho.length - 1; i++) {
      const indice = guardado.caminho[i] as number;
      const filho = el.childCount > indice ? el.getChild(indice) : null;
      if (!filho?.is("element")) break;
      el = filho;
    }
    const offset = i === guardado.caminho.length - 1 ? Math.min(guardado.caminho[i] as number, el.maxOffset) : el.maxOffset;
    m.change((w) => w.setSelection(w.createPositionAt(el, offset)));
  } catch {
    // selecao fica onde o editor a deixou
  }
}

/**
 * O `replaceDadosEditor` (sem a mensagem, que o dialogo monta): troca as #hashtags do documento pelos valores do processo.
 * Campos personalizados de outras unidades entram primeiro e os da unidade atual por cima. Campo sem valor vira
 * `span.hashField` e conta em `naoSubstituidos`. CK5: no HTML do corpo (`transformBodyHtml`), com os links de protocolo
 * no formato do CK5; CK4: por paragrafo no corpo da secao, num passo de desfazer. Secao somente leitura recusa e avisa.
 */
export function substituirCampos(
  c: Contexto,
  editor: Editor,
  hoje: Date = new Date(),
): { substituidos: number; naoSubstituidos: number; recusado?: boolean } {
  const A = c.adaptador;
  const w = c.win as unknown as Pagina;
  const d = w.dadosProcessoPro;
  if (!d?.propProcesso) return { substituidos: 0, naoSubstituidos: 0 };
  // CK4: a instancia e a propria secao. CK5: a troca e sempre na raiz do Corpo (transformBodyHtml), que nunca e somente
  // leitura; o `somenteLeitura` do CK5 olha a raiz do CURSOR e recusaria a toa com o cursor no Cabecalho ou no Titulo.
  if (A.versao !== 5 && A.somenteLeitura(editor)) {
    A.recusarEscrita();
    return { substituidos: 0, naoSubstituidos: 0, recusado: true };
  }
  const texto = textoDosCampos(A.findInBody(editor, "p"));
  const tags = unicos(typeof w.getHashTagsPro === "function" ? w.getHashTagsPro(texto) : []);
  const unidade = String(w.siglaUnidadeAtual ?? "");
  const docs = opcoesDocumentos(c);
  const qr = tags.includes("qrcode") ? qrDoProcesso(d, c.win) : "";
  const valores = new Map(Object.entries(camposDoProcesso(tags, d, unidade, hoje, { qr, docs })));
  const personalizados = new Set<string>();
  const grupos = d.propProcesso.txaTagsObservacoes ?? [];
  for (const daAtual of [false, true])
    for (const g of grupos)
      if ((g.unidade === unidade) === daAtual)
        for (const t of g.tags ?? []) {
          valores.set(t.name, campo(esc(t.value)));
          personalizados.add(t.name);
        }

  const Parser = w.DOMParser ?? globalThis.DOMParser;
  const analisar = (html: string): Document =>
    new Parser().parseFromString(`<!doctype html><html><body>${html}</body></html>`, "text/html");
  const troca: Troca = {
    tags,
    valores,
    personalizados,
    d,
    hoje,
    docs,
    nos: (ref, html) => Array.from(analisar(html).body.childNodes).map((n) => (ref.ownerDocument as Document).importNode(n, true)),
  };
  let resultado = { substituidos: 0, naoSubstituidos: 0 };

  if (A.versao === 5) {
    A.focus(editor);
    const guardado = caminhoDaSelecao(editor);
    let trocado = false;
    try {
      A.transformBodyHtml(editor, (html) => {
        const doc = analisar(html);
        desmarcar(doc.body);
        resultado = trocarNoCorpo(doc.body, troca);
        converterLinksProtocoloCk5(doc.body);
        const novo = doc.body.innerHTML;
        trocado = true;
        return novo;
      });
    } catch (e) {
      if (!trocado) {
        // a propria troca falhou: nada foi gravado; avisa em vez de anunciar "0 substituidos" calado
        console.warn("[SEIPro] campos dinamicos: falha ao substituir no corpo", e);
        resultado = { substituidos: 0, naoSubstituidos: 0 };
      } else {
        // a volta da selecao do adaptador falhou (caminho que nao existe mais): volta para perto, como o legado
        restaurarCaminho(editor, guardado);
      }
    }
    return resultado;
  }
  A.withEdit(editor, () => {
    const corpo = A.getBodyContainer(editor);
    if (!corpo) return;
    desmarcar(corpo);
    resultado = trocarNoCorpo(corpo, troca);
  });
  return resultado;
}
