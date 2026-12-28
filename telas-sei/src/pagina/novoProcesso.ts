/**
 * Valores padrao ao iniciar um processo (opcao `newdocdefault` e as `newdoc*` / `newproc_selfunidade`): nivel publico,
 * observacoes, especificacao, hipotese legal e a propria unidade como interessada. Roda so na tela "Iniciar Processo"
 * (`procedimento_gerar`) e so preenche o formulario; quem grava e o usuario, com o botao Salvar de sempre.
 *
 * O interessado = unidade precisa do id do contato da unidade: uma consulta ao autocompletar da propria tela (o link vem
 * do script dela). Ela NAO e automatica (decisao 9.2): o botao "Incluir minha unidade", ao lado do campo, faz a consulta
 * por clique, uma vez por sessao (o id fica em `sessionStorage`), como o autocompletar que o usuario acionaria digitando.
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
// 24 x 250 ms = os 6 s do legado: cobre as duas chamadas encadeadas do SEI (nivel e lista).
const TENTATIVAS_HIPOTESE = 24;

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

export function clicar(el: Element | null): void {
  (el as HTMLElement | null)?.click();
}

function definirTexto(el: Element | null, valor: string): void {
  if (el && valor) (el as HTMLInputElement | HTMLTextAreaElement).value = valor;
}

export function selecionar(sel: HTMLSelectElement, valor: string): void {
  for (const o of sel.options) o.selected = o.value === valor;
  for (const o of sel.options) {
    if (o.value === valor) o.setAttribute("selected", "");
    else o.removeAttribute("selected");
  }
  const Ev = (sel.ownerDocument.defaultView as unknown as { Event: typeof Event }).Event;
  sel.dispatchEvent(new Ev("change", { bubbles: true }));
}

/** Nenhuma opcao escolhida alem da vazia do SEI (`null`). */
export function semEscolha(sel: HTMLSelectElement): boolean {
  const o = [...sel.options].find((x) => x.selected || x.hasAttribute("selected"));
  return !o || o.value === "" || o.value === "null";
}

export interface EsperaDaHipotese {
  /** Ainda pode trocar o que esta na caixa? */
  pode?: (sel: HTMLSelectElement) => boolean;
  /** Seguir conferindo ate o fim da espera: o SEI pode recarregar a lista por cima. */
  insistir?: boolean;
}

/** A lista de hipoteses chega por AJAX do SEI depois do clique no nivel. */
export function esperarHipotese(c: Contexto, valor: string, op: EsperaDaHipotese = {}, tentativa = 0): void {
  const sel = c.doc.querySelector<HTMLSelectElement>("#selHipoteseLegal");
  if (sel && [...sel.options].some((o) => o.value === valor)) {
    const atual = [...sel.options].find((o) => o.selected || o.hasAttribute("selected"));
    if (atual?.value !== valor && (op.pode?.(sel) ?? true)) selecionar(sel, valor);
    if (!op.insistir) return;
  }
  if (tentativa < TENTATIVAS_HIPOTESE) c.win.setTimeout(() => esperarHipotese(c, valor, op, tentativa + 1), ESPERA_HIPOTESE_MS);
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
  // So rebaixa para publico quando o SEI nao trouxe Restrito ou Sigiloso marcado (o tipo de processo pode sugerir o nivel).
  if (padrao.publico && !nivelNaoPublicoMarcado(doc)) clicar(doc.querySelector("#optPublico"));
  definirTexto(doc.querySelector("#txaObservacoes"), padrao.observacoes);
  definirTexto(doc.querySelector("#txtDescricao"), padrao.especificacao);
  if (padrao.sigilo) {
    clicar(doc.querySelector(`input[name="rdoNivelAcesso"][value="${padrao.sigilo.nivel.replace(/"/g, "")}"]`));
    esperarHipotese(c, padrao.sigilo.hipotese);
  }
  if (padrao.unidadeInteressada) botaoMinhaUnidade(c, consultar, cache);
}

/** Nivel de acesso ja marcado pelo SEI que nao seja o publico (Restrito ou Sigiloso). */
export function nivelNaoPublicoMarcado(doc: Document): boolean {
  for (const r of doc.querySelectorAll<HTMLInputElement>('input[name="rdoNivelAcesso"]')) {
    if ((r.checked || r.hasAttribute("checked")) && r.id !== "optPublico") return true;
  }
  return false;
}

export const ROTULO_MINHA_UNIDADE = "Incluir minha unidade";

function botaoMinhaUnidade(c: Contexto, consultar: ConsultarUnidade, cache: Storage | null): void {
  const { doc } = c;
  if (doc.querySelector(".spro-incluir-unidade")) return;
  const campo = doc.querySelector("#txtInteressadoProcedimento") ?? doc.querySelector("#selInteressadosProcedimento");
  if (!campo) return;
  const botao = doc.createElement("button");
  botao.type = "button";
  botao.className = "infraButton spro-incluir-unidade";
  botao.textContent = ROTULO_MINHA_UNIDADE;
  botao.title = "Inclui a sua unidade entre os interessados (uma consulta ao autocompletar do SEI, como se voc\u00EA a digitasse)";
  botao.addEventListener("click", () => {
    botao.disabled = true;
    preencherInteressado(c, consultar, cache)
      .then((ok) => {
        botao.textContent = ok ? "Unidade inclu\u00EDda" : "Unidade n\u00E3o encontrada";
        if (!ok) botao.disabled = false;
      })
      .catch((e) => {
        console.warn("[SEI Pro] interessado padr\u00E3o:", e);
        botao.textContent = ROTULO_MINHA_UNIDADE;
        botao.disabled = false;
      });
  });
  campo.after(botao);
}

function armazenamento(win: Window): Storage | null {
  try {
    return win.sessionStorage;
  } catch {
    return null;
  }
}
