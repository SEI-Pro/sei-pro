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

export interface VarianteTamanhoEstilo {
  nome: string;
  base: string;
  tamanhoPt: number;
}

const TAMANHOS_VARIANTE = [8, 10, 12];
const RE_ALINHAMENTO = /(justific|centraliz|esquerd|direit|alinh)/i;
const RE_SUFIXO_TAMANHO = /^(.+?)([\s_-]+)(t)(\d+)$/i;
const RE_BASE_SEM_TAMANHO = /^(Texto|Tabela_Texto)_(Justificado|Centralizado|Alinhado_Esquerda|Alinhado_Direita)$/i;

/**
 * Gera variantes virtuais de tamanho (`t8`, `t10` e `t12` quando faltante) para estilos de alinhamento
 * do orgao (ex.: `Justificar_t12` -> `Justificar_t8`, `Justificar_t10`; `Texto_Justificado` -> `_t8`, `_t10`).
 * Nunca duplica estilos que o orgao ja possui.
 */
export function gerarVariantesTamanho(nomesExistentes: readonly string[]): VarianteTamanhoEstilo[] {
  const existentesLower = new Set<string>();
  for (const raw of nomesExistentes) {
    const k = String(raw ?? "").trim();
    if (k) existentesLower.add(k.toLowerCase());
  }

  const gruposComTam = new Map<string, { prefixo: string; sep: string; letra: string; base: string; baseTam: number }>();
  for (const raw of nomesExistentes) {
    const nome = String(raw ?? "").trim();
    if (!nome || !RE_ALINHAMENTO.test(nome)) continue;
    const m = RE_SUFIXO_TAMANHO.exec(nome);
    if (!m) continue;
    const [, prefixo, sep, letra, tamStr] = m;
    const tam = Number.parseInt(tamStr, 10);
    if (!tam || tam < 6 || tam > 36) continue;
    const chave = (prefixo + sep).toLowerCase();
    const existente = gruposComTam.get(chave);
    if (!existente) {
      gruposComTam.set(chave, { prefixo, sep, letra, base: nome, baseTam: tam });
    } else if (tam === 12 || (existente.baseTam !== 12 && tam > existente.baseTam)) {
      existente.base = nome;
      existente.baseTam = tam;
      existente.letra = letra;
    }
  }

  const variantes: VarianteTamanhoEstilo[] = [];
  const adicionados = new Set<string>();
  const adicionar = (nome: string, base: string, tamanhoPt: number) => {
    const low = nome.toLowerCase();
    if (existentesLower.has(low) || adicionados.has(low)) return;
    adicionados.add(low);
    variantes.push({ nome, base, tamanhoPt });
  };

  for (const gr of gruposComTam.values()) {
    for (const pt of TAMANHOS_VARIANTE) adicionar(`${gr.prefixo}${gr.sep}${gr.letra}${pt}`, gr.base, pt);
  }

  for (const raw of nomesExistentes) {
    const nomeSem = String(raw ?? "").trim();
    if (!nomeSem || !RE_BASE_SEM_TAMANHO.test(nomeSem)) continue;
    if (gruposComTam.has(`${nomeSem}_`.toLowerCase())) continue;
    adicionar(`${nomeSem}_t8`, nomeSem, 8);
    adicionar(`${nomeSem}_t10`, nomeSem, 10);
  }

  return variantes;
}

export function mapaVariantes(nomesExistentes: readonly string[]): Map<string, VarianteTamanhoEstilo> {
  return new Map(gerarVariantesTamanho(nomesExistentes).map((v) => [v.nome, v]));
}
