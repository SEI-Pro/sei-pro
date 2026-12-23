/** Funcoes de cor puras (portadas de `rgbToHexString`, `hexToRgb` e `getBrightnessColor` do `sei-functions-pro.js`). */

const doisDigitos = (n: number) =>
  Math.max(0, Math.min(255, Number.isFinite(n) ? n : 0))
    .toString(16)
    .padStart(2, "0");

/** `rgb(r, g, b)` (ou `rgba(...)`) para `#rrggbb`; texto que nao e rgb vira vazio. */
export function rgbParaHex(cor: string | null | undefined): string {
  const m = /^\s*rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(cor ?? "");
  if (!m) return "";
  return `#${doisDigitos(Number(m[1]))}${doisDigitos(Number(m[2]))}${doisDigitos(Number(m[3]))}`;
}

/** `#rrggbb` (o `#` e opcional) para `{ r, g, b }`; null se nao for hexadecimal de 6 digitos. */
export function hexParaRgb(hex: string): { r: number; g: number; b: number } | null {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return m
    ? { r: Number.parseInt(m[1] as string, 16), g: Number.parseInt(m[2] as string, 16), b: Number.parseInt(m[3] as string, 16) }
    : null;
}

/** Brilho percebido (0 a 255) de uma cor `#rrggbb`; 0 se a cor for invalida. */
export function brilhoDaCor(hex: string): number {
  const rgb = hexParaRgb(hex);
  if (!rgb) return 0;
  return Math.round((rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000);
}

/** `#rrggbb` + canal alfa (0 a 1) em hexadecimal maiusculo (o `addAlpha`). */
export function comAlfa(cor: string, opacidade: number): string {
  return (
    cor +
    Math.round(Math.min(Math.max(opacidade || 1, 0), 1) * 255)
      .toString(16)
      .toUpperCase()
  );
}
