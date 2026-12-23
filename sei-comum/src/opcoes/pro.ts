/** `localStorage.optionsPro` do SEI (preferencias gravadas pelo proprio SEI Pro na pagina), so leitura. */
export function lerOpcaoPro(armazem: Pick<Storage, "getItem">, nome: string): unknown {
  try {
    const v: unknown = JSON.parse(armazem.getItem("optionsPro") ?? "null");
    return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>)[nome] : undefined;
  } catch {
    return undefined;
  }
}
