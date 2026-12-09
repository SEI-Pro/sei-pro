/**
 * Utilitários de texto. As classes de caractere vêm de `String.fromCharCode` e não de escapes `\u` em literal de regex:
 * o esbuild reescreve o escape como o caractere cru ao minificar, e o bundle precisa sair só em ASCII.
 */
const NBSP = new RegExp(String.fromCharCode(160), "g");
const MARCAS = new RegExp(`[${String.fromCharCode(0x300)}-${String.fromCharCode(0x36f)}]`, "g");

/** Espaço sem quebra vira espaço comum. */
export function semNbsp(texto: string): string {
  return texto.replace(NBSP, " ");
}

/** Sem acento (decomposição NFD sem as marcas combinantes). */
export function semMarcas(texto: string): string {
  return texto.normalize("NFD").replace(MARCAS, "");
}

/** Texto de célula: sem NBSP, espaços colapsados, aparado. */
export function limpar(texto: string): string {
  return semNbsp(texto).replace(/\s+/g, " ").trim();
}
