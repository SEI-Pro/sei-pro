/**
 * Cor dos marcadores fora da árvore (opção `coresmarcadores`). Mesma regra de `replaceColorsIcons` do legado e do
 * `processo/src/pagina/decoracao/coresMarcadores.ts` (que cuida da árvore): a cor sai do nome do arquivo do ícone
 * (`marcador_vermelho.svg`; o nome CONTÉM a cor e a última da lista que casa vence, então `azul_marinho` é azul) e um
 * `#rrggbb` (ou `#rgb`) escrito no texto do marcador vence a do ícone. Branco e amarelo ganham sombra.
 */

/** Na ordem do legado. */
const CORES: ReadonlyArray<readonly [string, string]> = [
  ["preto", "#000000"],
  ["branco", "#fbfbfe"],
  ["cinza", "#c0c0c0"],
  ["vermelho", "#ed1c24"],
  ["amarelo", "#fff201"],
  ["verde", "#0aff00"],
  ["azul", "#4285f4"],
  ["rosa", "#ff1cae"],
  ["roxo", "#68329b"],
  ["ciano", "#09ffff"],
];
const COM_SOMBRA = ["branco", "amarelo"];
/** O padrão de `extractHexColor` do legado, com fronteira depois: `#12345` e `#abcdefg` não são cor. */
const HEX = /#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z])/i;

/** O nome do arquivo do ícone, sem caminho nem parâmetros (`svg/marcador_azul.svg?18` -> `marcador_azul.svg`). */
export function arquivoDoIcone(src: string): string {
  const semQuery = src.split(/[?#]/)[0] ?? "";
  return semQuery.slice(semQuery.lastIndexOf("/") + 1).toLowerCase();
}

export function hexNoTexto(texto: string): string | null {
  return HEX.exec(texto)?.[0] ?? null;
}

/** Sem o `#hex` no nome do marcador (o que o SEI mostra no texto fica limpo). */
export function semHex(texto: string): string {
  return texto.replace(new RegExp(HEX.source, "gi"), "").replace(/\s+/g, " ").trim();
}

export interface CorDoMarcador {
  cor: string;
  sombra: boolean;
}

/** `src` = o ícone; `texto` = onde o usuário pode ter escrito a cor. Nulo se o ícone não é de marcador colorível. */
export function corDoMarcador(src: string, texto: string): CorDoMarcador | null {
  const arquivo = arquivoDoIcone(src);
  if (!arquivo) return null;
  let cor: string | null = null;
  for (const [nome, hex] of CORES) if (arquivo.includes(nome)) cor = hex;
  cor = hexNoTexto(texto) ?? cor;
  if (!cor) return null;
  return { cor, sombra: COM_SOMBRA.some((n) => arquivo.includes(n)) };
}
