/**
 * Ordenar e filtrar tabelas (opção `ordernartabela`), sem o `tablesorter` do jQuery. Tudo aqui é função pura sobre texto;
 * o DOM fica em `pagina/tabelas.ts`.
 *
 * Tipos de coluna: data (`dd/mm/aaaa [hh:mm[:ss]]`, como o legado, que também tratava como data qualquer coluna cujo
 * título tenha "data"), número (pt-BR) e texto (`localeCompare` com número natural, sem diferenciar acento nem caixa).
 */

import { limpar, semMarcas, semNbsp } from "./texto";

export type TipoColuna = "texto" | "numero" | "data";
export type Sentido = "asc" | "desc";

export function normalizar(texto: string): string {
  return limpar(semMarcas(texto)).toLowerCase();
}

const DATA = /(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/;

/** Chave numérica da data (aaaammddhhmmss) ou NaN se o texto não tem data. */
export function chaveDeData(texto: string): number {
  const m = DATA.exec(texto);
  if (!m) return Number.NaN;
  const [, d, mes, a, h = "00", mi = "00", s = "00"] = m;
  return Number(`${a}${mes}${d}${h}${mi}${s}`);
}

/** Número pt-BR (`1.234,56`, `-3`, `45%`); NaN se o texto não é só um número. */
export function chaveDeNumero(texto: string): number {
  const t = semNbsp(texto).trim().replace(/%$/, "").trim();
  if (!/^-?\d{1,3}(\.\d{3})*(,\d+)?$|^-?\d+(,\d+)?$/.test(t)) return Number.NaN;
  return Number(t.replace(/\./g, "").replace(",", "."));
}

/** O tipo da coluna: pelo título ("data") ou pelos valores (todos os preenchidos são data, ou todos são número). */
export function detectarTipo(titulo: string, valores: readonly string[]): TipoColuna {
  const preenchidos = valores.map((v) => v.trim()).filter(Boolean);
  if (/\bdata\b/i.test(normalizar(titulo)) && preenchidos.some((v) => !Number.isNaN(chaveDeData(v)))) return "data";
  if (preenchidos.length === 0) return "texto";
  if (preenchidos.every((v) => !Number.isNaN(chaveDeData(v)))) return "data";
  if (preenchidos.every((v) => !Number.isNaN(chaveDeNumero(v)))) return "numero";
  return "texto";
}

const colador = new Intl.Collator("pt-BR", { numeric: true, sensitivity: "base" });

/** Compara dois valores do mesmo tipo; vazio e valor inválido vão para o fim, nos dois sentidos. */
export function comparar(a: string, b: string, tipo: TipoColuna, sentido: Sentido): number {
  const fator = sentido === "asc" ? 1 : -1;
  if (tipo === "texto") {
    const va = a.trim();
    const vb = b.trim();
    if (!va || !vb) return va === vb ? 0 : va ? -1 : 1;
    return fator * colador.compare(va, vb);
  }
  const ka = tipo === "data" ? chaveDeData(a) : chaveDeNumero(a);
  const kb = tipo === "data" ? chaveDeData(b) : chaveDeNumero(b);
  const na = Number.isNaN(ka);
  const nb = Number.isNaN(kb);
  if (na || nb) return na === nb ? 0 : na ? 1 : -1;
  return fator * (ka - kb);
}

/**
 * A ordem das linhas (índices) para a coluna e o sentido; estável (empate mantém a ordem de origem).
 * `linhas[i][coluna]` é o texto da célula.
 */
export function ordenarIndices(linhas: readonly (readonly string[])[], coluna: number, tipo: TipoColuna, sentido: Sentido): number[] {
  return linhas
    .map((_, i) => i)
    .sort((x, y) => comparar(linhas[x]?.[coluna] ?? "", linhas[y]?.[coluna] ?? "", tipo, sentido) || x - y);
}

/** Próximo estado do clique no cabeçalho: nenhuma -> asc -> desc -> nenhuma (o `sortReset` do legado). */
export function proximoSentido(atual: Sentido | null): Sentido | null {
  return atual === null ? "asc" : atual === "asc" ? "desc" : null;
}

/** A linha passa em todos os filtros? Filtro vazio não filtra; o texto casa por "contém", sem acento nem caixa. */
export function passaNosFiltros(celulas: readonly string[], filtros: readonly string[]): boolean {
  return filtros.every((f, i) => {
    const q = normalizar(f);
    return q === "" || normalizar(celulas[i] ?? "").includes(q);
  });
}

/** Troca o primeiro número do caption (`Lista de X (14 registros):`) pelo total filtrado. */
export function legendaFiltrada(caption: string, total: number): string {
  return caption.replace(/\d+/, String(total));
}

export interface EstadoSalvo {
  coluna: number | null;
  sentido: Sentido | null;
  filtros: string[];
}

/** Estado lembrado por tela e tabela (`localStorage`), com uma chave nossa. Sem dado válido: vazio. */
export const CHAVE_ESTADO = "spro-tabelas-estado";

export function lerEstado(armazenamento: Pick<Storage, "getItem">, chave: string): EstadoSalvo | null {
  try {
    const todos = JSON.parse(armazenamento.getItem(CHAVE_ESTADO) ?? "{}") as Record<string, unknown>;
    const e = todos[chave] as Partial<EstadoSalvo> | undefined;
    if (!e || typeof e !== "object") return null;
    const sentido = e.sentido === "asc" || e.sentido === "desc" ? e.sentido : null;
    const coluna = typeof e.coluna === "number" && Number.isInteger(e.coluna) && e.coluna >= 0 && sentido ? e.coluna : null;
    const filtros = Array.isArray(e.filtros) ? e.filtros.map((f) => (typeof f === "string" ? f : "")) : [];
    return { coluna, sentido: coluna === null ? null : sentido, filtros };
  } catch {
    return null;
  }
}

export function gravarEstado(armazenamento: Pick<Storage, "getItem" | "setItem">, chave: string, estado: EstadoSalvo): void {
  let todos: Record<string, unknown> = {};
  try {
    const lido = JSON.parse(armazenamento.getItem(CHAVE_ESTADO) ?? "{}");
    if (lido && typeof lido === "object" && !Array.isArray(lido)) todos = lido as Record<string, unknown>;
  } catch {
    todos = {};
  }
  const vazio = estado.coluna === null && estado.filtros.every((f) => !f);
  if (vazio) delete todos[chave];
  else todos[chave] = estado;
  armazenamento.setItem(CHAVE_ESTADO, JSON.stringify(todos));
}

/** Ids dos checkboxes a marcar entre dois cliques com Shift: o intervalo [a, b] no sentido que for. */
export function intervalo(a: number, b: number): [number, number] {
  return a <= b ? [a, b] : [b, a];
}
