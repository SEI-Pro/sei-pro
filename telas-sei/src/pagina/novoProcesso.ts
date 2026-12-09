/**
 * Valores padrao ao iniciar um processo (opcao `newdocdefault` e as `newdoc*` / `newproc_selfunidade`): nivel publico,
 * observacoes, especificacao, hipotese legal e a propria unidade como interessada. Roda so na tela "Iniciar Processo"
 * (`procedimento_gerar`) e so preenche o formulario; quem grava e o usuario, com o botao Salvar de sempre.
 *
 * O interessado = unidade precisa do id do contato da unidade: uma consulta ao autocompletar da propria tela (o link vem
 * do script dela), feita uma vez por sessao e guardada em `sessionStorage`. Com `disablequery`, nao se consulta.
 */
import { criarHttp } from "@nucleo/sessao/http";
import { analisarHtml, decodificarEntidades } from "@nucleo/sessao/dom";
import { siglaDaUnidade } from "../modelo/unidades";
import type { Contexto } from "./iniciar";

const ACAO_GERAR = /acao=procedimento_gerar(?:&amp;|&)acao_origem=procedimento_gerar/;
const SEPARADOR = String.fromCharCode(177);
const SEPARADOR_ITENS = String.fromCharCode(165);
const CHAVE_INTERESSADO = "spro-novoproc-unidade";
const ESPERA_HIPOTESE_MS = 250;
const TENTATIVAS_HIPOTESE = 16;

export interface Interessado {
  id: string;
  descricao: string;
}

export function ehTelaDeNovoProcesso(doc: Document): boolean {
  const form = doc.querySelector("form#frmProcedimentoCadastro");
  return !!form && ACAO_GERAR.test(form.getAttribute("action") ?? "");
}

/** Link do autocompletar de contatos que a tela declara no script (colhido, nunca montado). */
export function linkDoAutocompletar(doc: Document): string | null {
  for (const s of doc.querySelectorAll("script:not([src])")) {
    const m = /['"](controlador_ajax\.php\?acao_ajax=contato_auto_completar[^'"]*)['"]/.exec(s.textContent ?? "");
    if (m?.[1]) return decodificarEntidades(m[1]);
  }
  return null;
}

/** A unidade entre os itens do autocompletar: o que traz "(SIGLA)" na descricao. */
export function acharUnidade(html: string, sigla: string): Interessado | null {
  for (const m of html.matchAll(/<item\s+([^>]*)>/g)) {
    const el = analisarHtml(`<i ${m[1]}></i>`).querySelector("i");
    const descricao = decodificarEntidades(el?.getAttribute("descricao") ?? "");
    const id = el?.getAttribute("id") ?? "";
    if (id && id !== "null" && descricao.includes(`(${sigla})`)) return { id, descricao };
  }
  return null;
}

export type ConsultarUnidade = (link: string, sigla: string) => Promise<string>;

export function consultaPeloHttp(win: Window): ConsultarUnidade {
  const http = criarHttp(win.location.href);
  return async (link, sigla) => (await http.enviar(link, [["palavras_pesquisa", sigla]], { aceitarValidacao: true, utf8: true })).html;
}

function lerCacheInteressado(arm: Pick<Storage, "getItem"> | null, sigla: string): Interessado | null {
  try {
    const v = JSON.parse(arm?.getItem(`${CHAVE_INTERESSADO}:${sigla}`) ?? "null") as Interessado | null;
    return v?.id && v.descricao ? v : null;
  } catch {
    return null;
  }
}

function clicar(el: Element | null): void {
  (el as HTMLElement | null)?.click();
}

function definirTexto(el: Element | null, valor: string): void {
  if (el && valor) (el as HTMLInputElement | HTMLTextAreaElement).value = valor;
}

function esperarHipotese(c: Contexto, valor: string, tentativa = 0): void {
  const sel = c.doc.querySelector<HTMLSelectElement>("#selHipoteseLegal");
  const existe = sel && [...sel.options].some((o) => o.value === valor);
  if (existe && sel) {
    for (const o of sel.options) o.selected = o.value === valor;
    for (const o of sel.options) {
      if (o.value === valor) o.setAttribute("selected", "");
      else o.removeAttribute("selected");
    }
    const Ev = (c.doc.defaultView as unknown as { Event: typeof Event }).Event;
    sel.dispatchEvent(new Ev("change", { bubbles: true }));
    return;
  }
  if (tentativa < TENTATIVAS_HIPOTESE) c.win.setTimeout(() => esperarHipotese(c, valor, tentativa + 1), ESPERA_HIPOTESE_MS);
}

export function incluirInteressado(doc: Document, i: Interessado): void {
  const oculto = doc.querySelector<HTMLInputElement>("#hdnInteressadosProcedimento");
  const lista = doc.querySelector<HTMLSelectElement>("#selInteressadosProcedimento");
  if (!oculto || !lista || [...lista.options].some((o) => o.value === i.id)) return;
  const op = doc.createElement("option");
  op.value = i.id;
  op.textContent = i.descricao;
  lista.append(op);
  const atual = oculto.value;
  // O infraLupaSelect guarda "id\u00B1descricao" e separa os itens por "\u00A5".
  oculto.value = `${atual ? `${atual}${SEPARADOR_ITENS}` : ""}${i.id}${SEPARADOR}${i.descricao}`;
}

export async function preencherInteressado(c: Contexto, consultar: ConsultarUnidade, cache: Storage | null): Promise<boolean> {
  const sigla = siglaDaUnidade(c.doc);
  if (!sigla) return false;
  let achado = lerCacheInteressado(cache, sigla);
  if (!achado) {
    if (c.config.consultasBloqueadas) return false;
    const link = linkDoAutocompletar(c.doc);
    if (!link) return false;
    achado = acharUnidade(await consultar(link, sigla), sigla);
    if (!achado) return false;
    try {
      cache?.setItem(`${CHAVE_INTERESSADO}:${sigla}`, JSON.stringify(achado));
    } catch {
      /* Sem espaco: consulta de novo na proxima. */
    }
  }
  incluirInteressado(c.doc, achado);
  return true;
}

export function recursoNovoProcesso(c: Contexto, consultar: ConsultarUnidade = consultaPeloHttp(c.win), cache: Storage | null = armazenamento(c.win)): void {
  const { doc } = c;
  const padrao = c.config.novoProcesso;
  if (!padrao.ligado || !ehTelaDeNovoProcesso(doc)) return;
  if (padrao.publico) clicar(doc.querySelector("#optPublico"));
  definirTexto(doc.querySelector("#txaObservacoes"), padrao.observacoes);
  definirTexto(doc.querySelector("#txtDescricao"), padrao.especificacao);
  if (padrao.sigilo) {
    clicar(doc.querySelector(`input[name="rdoNivelAcesso"][value="${padrao.sigilo.nivel.replace(/"/g, "")}"]`));
    esperarHipotese(c, padrao.sigilo.hipotese);
  }
  if (padrao.unidadeInteressada) {
    void preencherInteressado(c, consultar, cache).catch((e) => console.warn("[SEI Pro] interessado padrão:", e));
  }
}

function armazenamento(win: Window): Storage | null {
  try {
    return win.sessionStorage;
  } catch {
    return null;
  }
}
