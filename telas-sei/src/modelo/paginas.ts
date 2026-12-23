/** Paginacao das listas do SEI: quais telas, se ha proxima pagina e a legenda sem a faixa "1 a 100". */

export const FORMULARIO_DE_HISTORICO = '#frmProcedimentoHistorico[action*="acao=procedimento_consultar_historico"]';

/** Os formularios de lista onde o legado removia a paginacao (`initRemovePaginacaoAll`). */
export const FORMULARIOS_DE_LISTA: readonly string[] = [
  "#frmAcompanhamentoLista",
  "#frmProcedimentoSobrestar",
  "#frmBlocoLista",
  "#frmProtocoloModeloLista",
  "#frmTextoPadraoInternoLista",
  "#frmContatoLista",
  "#frmMarcadorLista",
  "#frmContatoRelatorioTemporarios",
  "#frmProcedimentoRelatorioSigilosos",
  "#frmUnidadeLista",
  "#frmAssinanteLista",
  "#frmGrupoContatoLista",
  "#frmGrupoUnidadeLista",
  "#frmHipoteseLegalLista",
  "#frmUsuarioLista",
  // O historico do processo (`initTablePaginacaoHistorico`).
  FORMULARIO_DE_HISTORICO,
];

/** O infra so desenha o link "proxima" (`infraAcaoPaginar('+', ...)`) quando ha mais paginas. */
export function temProximaPagina(html: string): boolean {
  return /infraAcaoPaginar\(\s*['"]\+['"]/.test(html);
}

/** "Lista (300 registros - 1 a 100):" vira "Lista (300 registros):". */
export function legendaSemFaixa(legenda: string): string {
  return legenda.replace(/\s+-\s+\d+\s+a\s+\d+(?=\s*\))/, "");
}

/** Pagina escolhida na paginacao da Pesquisa (SEI 4/5 e SEI 3), ou null. O `hdnInicio` da proxima e esse numero vezes 10. */
export function paginaSelecionadaDaPesquisa(doc: Document): number | null {
  const el = doc.querySelector("div.pesquisaPaginas .pesquisaPaginaSelecionada") ?? doc.querySelector("div.paginas b");
  const n = Number.parseInt((el?.textContent ?? "").trim(), 10);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function pesquisaTemProxima(doc: Document): boolean {
  const links = [...doc.querySelectorAll("div.pesquisaPaginas a, div.paginas span.pequeno")];
  const ultimo = links[links.length - 1];
  return !!ultimo && /^Pr.xima$/.test((ultimo.textContent ?? "").trim());
}

/** O `hdnInicio` da proxima pagina: o do proprio link "Proxima" (`navegar('10')`), ou pagina x 10. */
export function inicioDaProxima(doc: Document): number | null {
  const links = [...doc.querySelectorAll("div.pesquisaPaginas a, div.paginas span.pequeno a, div.paginas a")];
  const href = links[links.length - 1]?.getAttribute("href") ?? "";
  const n = /navegar\(\s*['"]?(\d+)/.exec(href)?.[1];
  if (n !== undefined) return Number.parseInt(n, 10);
  const pagina = paginaSelecionadaDaPesquisa(doc);
  return pagina === null ? null : pagina * 10;
}

/** Linhas de dados de uma lista do infra (sem cabecalho nem linha de ordenacao). */
export function linhasDeDados(tabela: Element): HTMLTableRowElement[] {
  return [...tabela.querySelectorAll<HTMLTableRowElement>("tr")].filter(
    (tr) =>
      tr.closest("table") === tabela &&
      !tr.classList.contains("infraTrOrdenacao") &&
      !tr.classList.contains("spro-filtro") &&
      tr.querySelector("th") === null &&
      tr.querySelector("td") !== null &&
      tr.querySelector("td.infraTdSetaOrdenacao") === null,
  );
}

/** Tira os `<script>` de um no vindo de uma resposta antes de adota-lo na pagina viva (politica do DOM seguro). */
export function semScripts<T extends Element>(no: T): T {
  for (const s of [...no.querySelectorAll("script")]) s.remove();
  if (no.tagName === "SCRIPT") no.textContent = "";
  return no;
}
