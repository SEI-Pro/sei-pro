/**
 * Leitura dos itens (procedimentos) da Base de Conhecimento da unidade.
 *
 * A árvore só monta na própria tela `base_conhecimento_listar`: os itens vêm do
 * `document` que o usuário já está vendo, sem requisição. As colunas são lidas
 * pelo CABEÇALHO, nunca pela posição.
 *
 * Requisições ao SEI: ZERO quando a lista cabe numa página (o caso comum). Só
 * quando a tela está paginada de fato (o "+" de próxima página, ou a tela aberta
 * numa página que não é a primeira) as OUTRAS páginas são pedidas, uma vez ao
 * abrir a tela: um POST do formulário `#frmBaseConhecimentoLista` por página que
 * falta (`hdnInfraPaginaAtual` é 0-based, como no `textoPadrao.ts` do núcleo),
 * até `MAX_PAGINAS_ITENS`. Sem elas, os itens das outras páginas apareceriam
 * como órfãos na árvore.
 */

import { Formulario } from "@nucleo/formulario/formulario";
import { ErroSei } from "@nucleo/sessao/erros";
import type { Http, OpcoesHttp, Pagina } from "@nucleo/sessao/http";
import { linhaDoCabecalho } from "./tabela";
import type { ItemBase } from "./tipos";

export type { ItemBase } from "./tipos";

/** Teto de páginas: nenhuma unidade tem tantos itens, e um laço sem fim travaria a aba. */
export const MAX_PAGINAS_ITENS = 40;

const FORM_LISTA = "#frmBaseConhecimentoLista";

/** O que a leitura usa: a tela aberta (já no DOM) e o HTTP da sessão, só para as outras páginas. */
export interface FonteDosItens {
  atual: Pagina;
  http: Http;
}

const desfazerAmp = (s: string | null | undefined) => (s ?? "").replace(/&amp;/g, "&");
const texto = (el: Element | null | undefined) => (el?.textContent ?? "").replace(/\s+/g, " ").trim();

/** Índice da coluna pelo rótulo, na linha do cabeçalho (com ou sem `<thead>`: ver `linhaDoCabecalho`). */
function indiceDaColuna(doc: Document, rotulo: string): number {
  const tabela = doc.querySelector("table.infraTable");
  const cabecalho = tabela ? linhaDoCabecalho(tabela) : null;
  const ths = cabecalho ? [...cabecalho.querySelectorAll("th")] : [];
  return ths.findIndex((th) => texto(th) === rotulo);
}

/** O agrupador (estável entre versões) do vínculo de uma linha; sem link de versões, o id da versão. */
export function agrupadorDoTr(tr: Element): string | null {
  const versoes = tr.querySelector('a[href*="base_conhecimento_versoes"]')?.getAttribute("href") ?? "";
  const doAgrupador = /[?&]id_base_conhecimento_agrupador=(\d+)/.exec(versoes)?.[1];
  if (doAgrupador) return doAgrupador;
  const visualizar = desfazerAmp(tr.querySelector('a[href*="base_conhecimento_visualizar"]')?.getAttribute("href"));
  return /[?&]id_base_conhecimento=(\d+)/.exec(visualizar)?.[1] ?? null;
}

/** Todos os itens de UMA página da lista. */
export function itensDaPagina(p: Pagina): ItemBase[] {
  const doc = p.doc;
  const tabela = doc.querySelector("table.infraTable");
  if (!tabela) throw new ErroSei("SEI_RESPOSTA_INESPERADA", "A lista da Base de Conhecimento nao foi encontrada na resposta.");
  const iGerador = indiceDaColuna(doc, "Usu\u00E1rio Gerador");
  const iDataGeracao = indiceDaColuna(doc, "Data Gera\u00E7\u00E3o");
  const iLibUsuario = indiceDaColuna(doc, "Usu\u00E1rio Libera\u00E7\u00E3o");
  const iLibData = indiceDaColuna(doc, "Data Libera\u00E7\u00E3o");

  const itens: ItemBase[] = [];
  for (const tr of tabela.querySelectorAll("tr")) {
    const link = tr.querySelector('a[href*="base_conhecimento_visualizar"]');
    if (!link) continue;
    const href = desfazerAmp(link.getAttribute("href"));
    const id = /[?&]id_base_conhecimento=(\d+)/.exec(href)?.[1];
    if (!id) continue;
    const tds = [...tr.querySelectorAll("td")];
    const cel = (i: number) => (i >= 0 ? texto(tds[i]) : "");
    const liberado = cel(iLibUsuario) !== "" || cel(iLibData) !== "";
    itens.push({
      agrupador: agrupadorDoTr(tr) ?? id,
      id,
      titulo: texto(link),
      gerador: cel(iGerador),
      dataGeracao: cel(iDataGeracao),
      liberado,
      visualizar: href,
    });
  }
  return itens;
}

const temPaginaSeguinte = (p: Pagina): boolean => /infraAcaoPaginar\(\s*['"]\+['"]/.test(p.html);

/** A página da tela (0-based); 0 sem o campo de paginação. */
function paginaAtualDe(p: Pagina): number {
  const form = p.doc.querySelector(FORM_LISTA);
  const campo = form?.querySelector<HTMLInputElement>('input[name="hdnInfraPaginaAtual"]');
  const n = Number.parseInt(campo?.value ?? campo?.getAttribute("value") ?? "0", 10);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/**
 * Lê todos os itens da unidade a partir da tela aberta (sem duplicatas por
 * agrupador). Sem paginação: nenhuma requisição. Com paginação: um POST por
 * página que não é a da tela (ver o cabeçalho do módulo).
 */
export async function lerItensDaUnidade(fonte: FonteDosItens, op?: OpcoesHttp): Promise<ItemBase[]> {
  const { atual, http } = fonte;
  const porAgrupador = new Map<string, ItemBase>();
  const somar = (p: Pagina) => {
    for (const item of itensDaPagina(p)) if (!porAgrupador.has(item.agrupador)) porAgrupador.set(item.agrupador, item);
  };
  somar(atual);

  const naTela = paginaAtualDe(atual);
  if (naTela === 0 && !temPaginaSeguinte(atual)) return [...porAgrupador.values()];

  const pedir = (base: Pagina, n: number): Promise<Pagina> =>
    Formulario.de(base, FORM_LISTA, http)
      .definir({ hdnInfraPaginaAtual: String(n) })
      .enviar(op);
  // As anteriores à da tela (a tela foi aberta numa página que não é a primeira).
  for (let n = 0; n < naTela && n < MAX_PAGINAS_ITENS; n++) somar(await pedir(atual, n));
  // As seguintes, enquanto houver "+".
  let ultima = atual;
  for (let n = naTela + 1; n < MAX_PAGINAS_ITENS && temPaginaSeguinte(ultima); n++) {
    ultima = await pedir(ultima, n);
    somar(ultima);
  }
  return [...porAgrupador.values()];
}
