/**
 * Ordem dos itens do menu do SEI (`optionsPro.orderMenuSEI`, a chave do legado): a lista de textos do primeiro link de
 * cada item, na ordem escolhida. Itens que o usuário nunca moveu (ou que sumiram) ficam onde o SEI os pôs.
 */
export const CHAVE_OPCOES = "optionsPro";
export const CHAVE_ORDEM = "orderMenuSEI";

export function normalizarRotulo(texto: string | null | undefined): string {
  return (texto ?? "").replace(/\s+/g, " ").trim();
}

/** A ordem gravada, limpa (texto aparado, sem vazios nem repetidos); lista vazia se não houver. */
export function lerOrdem(armazenamento: Pick<Storage, "getItem">): string[] {
  try {
    const op = JSON.parse(armazenamento.getItem(CHAVE_OPCOES) ?? "{}") as Record<string, unknown> | null;
    const lista = op?.[CHAVE_ORDEM];
    if (!Array.isArray(lista)) return [];
    const vistos = new Set<string>();
    for (const v of lista) {
      const t = typeof v === "string" ? normalizarRotulo(v) : "";
      if (t) vistos.add(t);
    }
    return [...vistos];
  } catch {
    return [];
  }
}

/** Grava a ordem sem tocar nas outras chaves do `optionsPro`. */
export function gravarOrdem(armazenamento: Pick<Storage, "getItem" | "setItem">, ordem: readonly string[]): void {
  let op: Record<string, unknown> = {};
  try {
    const lido = JSON.parse(armazenamento.getItem(CHAVE_OPCOES) ?? "{}");
    if (lido && typeof lido === "object" && !Array.isArray(lido)) op = lido as Record<string, unknown>;
  } catch {
    op = {};
  }
  op[CHAVE_ORDEM] = [...ordem];
  armazenamento.setItem(CHAVE_OPCOES, JSON.stringify(op));
}

/**
 * Reordena `atuais` (rótulos na ordem do SEI) pela ordem gravada: os gravados primeiro, na ordem gravada, e depois
 * os demais na ordem em que estavam (o legado os empurrava para o fim da mesma forma).
 */
export function ordenarPor(atuais: readonly string[], gravada: readonly string[]): string[] {
  const existentes = new Set(atuais);
  const primeiros = gravada.filter((r) => existentes.has(r));
  const marcados = new Set(primeiros);
  return [...primeiros, ...atuais.filter((r) => !marcados.has(r))];
}

/** Move o item `de` para antes (ou depois) de `para`. Devolve a lista nova; igual se algum rótulo não existe. */
export function mover(lista: readonly string[], de: string, para: string, depois: boolean): string[] {
  if (de === para || !lista.includes(de) || !lista.includes(para)) return [...lista];
  const sem = lista.filter((r) => r !== de);
  const i = sem.indexOf(para) + (depois ? 1 : 0);
  return [...sem.slice(0, i), de, ...sem.slice(i)];
}
