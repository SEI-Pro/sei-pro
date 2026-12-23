import { checar } from "../../sei-comum/tests/util";

export * from "../../sei-comum/tests/util";

/** Compara por valor (JSON) e mostra o obtido na falha. */
export function igual(nome: string, obtido: unknown, esperado: unknown): void {
  checar(nome, JSON.stringify(obtido) === JSON.stringify(esperado), { obtido, esperado });
}

/** Grava `qualidadeimagens` (ou nenhuma opcao, com `null`) no perfil `configBasePro` da janela falsa: o que `qualidadeConfigurada` le. */
export function definirQualidadeImagens(win: unknown, valor: number | string | null): void {
  const perfil = valor === null ? "" : JSON.stringify([{ configGeral: [{ name: "qualidadeimagens", value: valor }] }]);
  (win as { localStorage: unknown }).localStorage = { getItem: (k: string) => (k === "configBasePro" && perfil ? perfil : null) };
}

/** `localStorage` da janela falsa com o perfil `configBasePro` (opcoes) e o `optionsPro` do legado. */
export function definirArmazem(win: unknown, opcoes: Record<string, unknown> = {}, optionsPro: Record<string, unknown> = {}): void {
  const geral = Object.entries(opcoes).map(([name, value]) => ({ name, value }));
  const itens: Record<string, string> = {
    ...(geral.length ? { configBasePro: JSON.stringify([{ configGeral: geral }]) } : {}),
    ...(Object.keys(optionsPro).length ? { optionsPro: JSON.stringify(optionsPro) } : {}),
  };
  (win as { localStorage: unknown }).localStorage = { getItem: (k: string) => itens[k] ?? null };
}
