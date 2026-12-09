/** Acesso ao `localStorage` do SEI nas chaves do legado (`optionsPro` e a lista de acompanhamentos). */
import { CHAVE_LISTA, type ItemAcompanhamento } from "./acompanhamento";

export type Armazenamento = Pick<Storage, "getItem" | "setItem">;

function objeto(a: Armazenamento, chave: string): Record<string, unknown> {
  try {
    const v: unknown = JSON.parse(a.getItem(chave) ?? "null");
    return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export function lerOpcaoPro(a: Armazenamento, nome: string): unknown {
  return objeto(a, "optionsPro")[nome];
}

export function gravarOpcaoPro(a: Armazenamento, nome: string, valor: unknown): void {
  try {
    a.setItem("optionsPro", JSON.stringify({ ...objeto(a, "optionsPro"), [nome]: valor }));
  } catch {
    // sem localStorage: a opção só não é lembrada
  }
}

export function lerLista(a: Armazenamento): ItemAcompanhamento[] | null {
  try {
    const v: unknown = JSON.parse(a.getItem(CHAVE_LISTA) ?? "null");
    return Array.isArray(v) ? (v as ItemAcompanhamento[]) : null;
  } catch {
    return null;
  }
}

export function gravarLista(a: Armazenamento, itens: ItemAcompanhamento[]): void {
  try {
    a.setItem(CHAVE_LISTA, JSON.stringify(itens));
  } catch {
    // cota cheia ou sem localStorage: a lista só não é lembrada
  }
}
