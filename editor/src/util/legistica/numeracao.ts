/**
 * Numeracao dos dispositivos da legistica (porte de `romanizeNum` e `letteringNumAlin` de `sei-legis.js`, legado apagado em 07/12/2026).
 */

const CENTENAS = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"];
const DEZENAS = ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"];
const UNIDADES = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

/** 4 -> "IV", 49 -> "XLIX". Milhares viram "M" repetido, como no legado. */
export function romano(n: number): string {
  const inteiro = Math.max(0, Math.floor(n));
  const milhares = Math.floor(inteiro / 1000);
  const resto = inteiro % 1000;
  return (
    "M".repeat(milhares) +
    (CENTENAS[Math.floor(resto / 100)] ?? "") +
    (DEZENAS[Math.floor((resto % 100) / 10)] ?? "") +
    (UNIDADES[resto % 10] ?? "")
  );
}

const ALFABETO = "abcdefghijklmnopqrstuvwxyz";

/** Letra da alinea: 1 -> "a", 26 -> "z", 27 -> "aa", 52 -> "az" (base 26 sem zero, como `letteringNumAlin`). */
export function letraDeAlinea(n: number): string {
  let letras = "";
  let resto = Math.max(1, Math.floor(n));
  while (resto >= 1) {
    let indice = resto % ALFABETO.length;
    let quociente = Math.floor(resto / ALFABETO.length);
    if (indice === 0) {
      indice = ALFABETO.length;
      quociente -= 1;
    }
    letras = ALFABETO.charAt(indice - 1) + letras;
    resto = quociente;
  }
  return letras;
}

/** Ordinal do artigo e do paragrafo: ate 9 com "º" ("9º"), dali em diante cardinal com ponto ("10."). */
export function ordinal(n: number): string {
  return n < 10 ? `${n}º` : `${n}.`;
}
