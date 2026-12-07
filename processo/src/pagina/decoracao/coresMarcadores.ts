/**
 * Cores dos marcadores da árvore (opção `coresmarcadores`): o ícone do marcador vira a etiqueta do Font Awesome pintada
 * com a cor do marcador (as regras `[data-color]` do `processo.css`, copiadas do `sei-slim.css`).
 *
 * É só a parte da árvore de `replaceColorsIcons` (`sei-functions-pro.js`), que continua servindo às outras telas
 * (cadastro de marcador, controle de processos). A cor vem do nome do arquivo do ícone (`marcador_vermelho.svg`), com o
 * mesmo mapa e a mesma regra do legado (o nome CONTÉM a cor e a última da lista que casa vence: `azul_marinho` é azul),
 * e um `#rrggbb` (ou `#rgb`) escrito no texto do marcador vence a do ícone. Branco e amarelo ganham sombra para não
 * sumirem no fundo claro.
 * Idempotente: a cor aplicada fica em `data-spro-cor`; sem mudança, não toca no DOM.
 */

import { chamadas } from "@nucleo/sessao/literais";

/** Na ordem do legado: a última que casa com o nome do arquivo vence. */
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
/** O padrão de `extractHexColor` do legado (6 ou 3 dígitos), com fronteira depois: `#12345` e `#abcdefg` não são cor. */
const HEX = /#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z])/i;
const ATR_COR = "data-spro-cor";

/** O nome do arquivo do ícone, sem caminho nem parâmetros (`svg/marcador_azul.svg?18` -> `marcador_azul.svg`). */
function arquivoDo(src: string): string {
  const semQuery = src.split(/[?#]/)[0] ?? "";
  return semQuery.slice(semQuery.lastIndexOf("/") + 1).toLowerCase();
}

/**
 * O texto de onde a cor pode vir, como no legado (`replaceColorsIcons`): com tooltip no link, só o 2º argumento da
 * chamada `infraTooltipMostrar('texto','título')` (o 1º e o resto do atributo não contam); sem ele, o `title` da imagem
 * (como a `InfraArvore.js` monta a ação) ou do link.
 */
function textoDo(a: Element, img: Element): string {
  const tooltip = a.getAttribute("onmouseover");
  if (tooltip) {
    const segundo = chamadas(tooltip, "infraTooltipMostrar")[0]?.[1];
    return typeof segundo === "string" ? segundo : "";
  }
  return img.getAttribute("title") ?? a.getAttribute("title") ?? "";
}

function corDo(a: Element): { cor: string; sombra: boolean } | null {
  const img = a.querySelector("img");
  const arquivo = arquivoDo(img?.getAttribute("src") ?? "");
  if (!img || !arquivo) return null;
  let cor: string | null = null;
  for (const [nome, hex] of CORES) if (arquivo.includes(nome)) cor = hex;
  cor = HEX.exec(textoDo(a, img))?.[0] ?? cor;
  if (!cor) return null;
  return { cor, sombra: COM_SOMBRA.some((n) => arquivo.includes(n)) };
}

/** Pinta os marcadores da árvore (`a[href*="andamento_marcador_gerenciar"]`) pela cor do ícone ou do texto. */
export function colorirMarcadores(doc: Document): void {
  for (const a of doc.querySelectorAll<HTMLElement>('a[href*="andamento_marcador_gerenciar"]')) {
    const achada = corDo(a);
    if (!achada) continue;
    if (a.getAttribute(ATR_COR) !== achada.cor || a.getAttribute("data-color") !== "true") {
      a.style.color = achada.cor;
      a.setAttribute("data-color", "true");
      a.setAttribute(ATR_COR, achada.cor);
    }
    if (achada.sombra) {
      if (a.getAttribute("data-shadow") !== "true") a.setAttribute("data-shadow", "true");
    } else if (a.hasAttribute("data-shadow")) a.removeAttribute("data-shadow");
  }
}
