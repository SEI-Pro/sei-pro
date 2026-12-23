// por RegExp(string): o esbuild expande o intervalo literal e o bundle sairia com byte nao-ASCII
const MARCAS_DE_ACENTO = /[\u0300-\u036f]/g;

/** Sem diacriticos (o `removeAcentos`). */
export function semAcentos(s: string): string {
  return s.normalize("NFD").replace(MARCAS_DE_ACENTO, "");
}

/** Os nomes das `#hashtags` do texto (a regex do `getHashTagsPro`, com o intervalo `+-\u00a7` dele), sem `. , : /`. */
export function hashTags(texto: string): string[] {
  const regex = /(?:^|\s)(?:#)([a-zA-Z+-\u00a7\d]+)/gm;
  return [...texto.matchAll(regex)].map((m) => (m[1] ?? "").trim().replace(/\.|,|:|\//g, ""));
}
