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
