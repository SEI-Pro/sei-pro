/**
 * Contagem de uso dos estilos do editor (recurso `styles-frequentes`, contribuicao do PR #205). Fica no
 * `localStorage` da pagina, isto e, por endereco do SEI: cada orgao tem o proprio catalogo de estilos.
 *
 * Regra de ordem: SEM uso registrado a lista fica exatamente como o orgao a cadastrou. COM uso, ate
 * `LIMITE_FREQUENTES` estilos usados sobem (mais usados primeiro; empate: o mais recente; depois a ordem do
 * catalogo) e TODO o resto segue na ordem original do catalogo (nunca alfabetica).
 */

export const CHAVE_USO = "spro_estilos_frequentes_v1";
export const LIMITE_FREQUENTES = 8;

export interface RegistroUso {
  count: number;
  last: number;
}
export type MapaUso = Record<string, RegistroUso>;

type Armazem = Pick<Storage, "getItem" | "setItem" | "removeItem">;

/** Le o mapa de uso; dado ilegivel ou de formato estranho conta como vazio (aceita o formato antigo `{nome: n}`). */
export function lerUso(armazem: Armazem | null | undefined): MapaUso {
  if (!armazem) return {};
  try {
    const bruto = armazem.getItem(CHAVE_USO);
    if (!bruto) return {};
    const dados: unknown = JSON.parse(bruto);
    if (!dados || typeof dados !== "object" || Array.isArray(dados)) return {};
    const limpo: MapaUso = {};
    for (const [nome, v] of Object.entries(dados as Record<string, unknown>)) {
      if (typeof v === "number" && v > 0) limpo[nome] = { count: Math.floor(v), last: 0 };
      else if (v && typeof v === "object") {
        const r = v as { count?: unknown; last?: unknown };
        if (typeof r.count === "number" && r.count > 0)
          limpo[nome] = { count: Math.floor(r.count), last: typeof r.last === "number" ? r.last : 0 };
      }
    }
    return limpo;
  } catch {
    return {};
  }
}

/** Soma um uso ao estilo `nome`. Storage cheio ou bloqueado: segue sem contar. */
export function registrarUso(nome: string, armazem: Armazem | null | undefined, agora = Date.now()): void {
  const limpo = String(nome ?? "").trim();
  if (!limpo || !armazem) return;
  const mapa = lerUso(armazem);
  mapa[limpo] = { count: (mapa[limpo]?.count ?? 0) + 1, last: agora };
  try {
    armazem.setItem(CHAVE_USO, JSON.stringify(mapa));
  } catch {
    // sem espaco ou sem acesso: a contagem e so conveniencia
  }
}

export function limparUso(armazem: Armazem | null | undefined): void {
  try {
    armazem?.removeItem(CHAVE_USO);
  } catch {
    // idem
  }
}

/**
 * Separa `nomes` (na ordem do catalogo) em `frequentes` e `outros`. `outros` preserva a ordem recebida.
 * Sem uso: `frequentes` vazio e `outros` igual a entrada (sem repeticoes).
 */
export function ordenarEstilos(
  nomes: readonly string[],
  uso: MapaUso,
  limite = LIMITE_FREQUENTES,
): { frequentes: string[]; outros: string[] } {
  const unicos: string[] = [];
  const vistos = new Set<string>();
  for (const n of nomes) {
    const t = String(n ?? "").trim();
    if (!t || vistos.has(t)) continue;
    vistos.add(t);
    unicos.push(t);
  }
  const posicao = new Map(unicos.map((n, i) => [n, i]));
  const usados = limite > 0 ? unicos.filter((n) => (uso[n]?.count ?? 0) > 0) : [];
  usados.sort((a, b) => {
    const ra = uso[a] as RegistroUso;
    const rb = uso[b] as RegistroUso;
    return rb.count - ra.count || rb.last - ra.last || (posicao.get(a) ?? 0) - (posicao.get(b) ?? 0);
  });
  const frequentes = usados.slice(0, limite);
  const noTopo = new Set(frequentes);
  return { frequentes, outros: unicos.filter((n) => !noTopo.has(n)) };
}
