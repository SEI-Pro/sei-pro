/**
 * Desenho vetorial (lista de formas, grade 24x24) para SVG e para `url(...)` de mascara CSS. Usado pelo Estilo
 * Avancado (todos os conjuntos de icones) e pelo editor (icones dos botoes do SEI Pro no CK5).
 */
import type { Forma } from "../ui/dom";

/**
 * O SVG de um desenho (so silhueta: a cor vem do `background-color` do elemento, pela mascara). Com `preenchido`
 * (0 a 1), os corpos fechados (circulos, retangulos e caminhos que fecham com `z`) ganham preenchimento com essa
 * opacidade e o contorno continua cheio por cima. Sem `preenchido`, e so traco.
 */
export function svgDeFormas(formas: Forma[], preenchido = 0, traco = 1.8): string {
  const corpo = formas
    .map(([tag, attrs]) => {
      const fecha = tag === "circle" || tag === "rect" || (tag === "path" && /z/i.test(String(attrs.d ?? "")));
      const extra = preenchido > 0 && fecha && !attrs.fill ? ` fill="#000" fill-opacity="${preenchido}"` : "";
      const a = Object.entries(attrs)
        .map(([k, v]) =>
          k === "fill" && v === "currentColor" ? `fill="#000"` : k === "stroke" && v === "none" ? `stroke="none"` : `${k}="${v}"`,
        )
        .join(" ");
      return `<${tag} ${a}${extra}/>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="${traco}" stroke-linecap="round" stroke-linejoin="round">${corpo}</svg>`;
}

/** O SVG como `url("data:...")` para `mask-image`/`background-image` (so ASCII). */
export const uriSvg = (svg: string): string =>
  `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, "%27").replace(/"/g, "%22")}")`;
