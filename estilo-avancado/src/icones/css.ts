import { type Forma, ICONES } from "@comum/ui/dom";
import { ICONES_EDITOR, ICONES_NATIVOS_EDITOR } from "./editor";
import { ICONES_EXTRAS } from "./extras";
import { type ContextoIcone, type EntradaIcone, MAPA_ICONES, MAPA_MENU_PRO } from "./mapa";
import { ICONES_PROPRIOS } from "./proprios";

const TODOS: Record<string, Forma[]> = { ...(ICONES as Record<string, Forma[]>), ...ICONES_EXTRAS };

/** Respiro do ícone dentro da imagem, por contexto: a barra de ações tem imagens de 40 px. */
const RESPIRO: Record<ContextoIcone, string> = { menu: "0", topo: "0", barra: "7px", tabela: "2px" };
/** A imagem original perde o tamanho natural quando o conteúdo vira um GIF de 1 px: o topo não traz width/height. */
const TAMANHO: Partial<Record<ContextoIcone, string>> = {
  topo: "width: 24px;\n  height: 24px;\n  ",
  tabela: "width: 24px;\n  height: 24px;\n  ",
};
/** O SEI Pro zera o fundo das imagens da barra de ações com !important: só !important devolve a máscara. */
const FUNDO: Record<ContextoIcone, string> = {
  menu: "currentColor",
  topo: "currentColor",
  barra: "currentColor !important",
  tabela: "currentColor",
};
/** Onde cada contexto vive: um ícone com o mesmo nome em outro lugar (a árvore, por exemplo) não é trocado. */
const ESCOPO: Record<ContextoIcone, string> = {
  menu: "#infraMenu",
  topo: "#divInfraBarraSistemaPadrao",
  barra: ":is(div.barraBotoesSEI, #divArvoreAcoes)",
  tabela: "table",
};
/** Cor própria do contexto (a das linhas de tabela é a esmaecida; o resto herda do elemento). */
const COR_BASE: Partial<Record<ContextoIcone, string>> = { tabela: "\n  color: var(--spro-suave);" };

export function nomesDeIcones(): string[] {
  return Object.keys(TODOS);
}

/**
 * O desenho como SVG (só silhueta: a cor vem do `background-color` da imagem, pela máscara). Com `preenchido`
 * (0 a 1), os corpos fechados (círculos, retângulos e caminhos que fecham com `z`) ganham preenchimento com
 * essa opacidade e o contorno continua cheio por cima: o resultado é um ícone preenchido na cor do tom,
 * com os detalhes (linhas, pontos) ainda legíveis. Sem `preenchido`, é só traço.
 */
export function svgDoIcone(nome: string, preenchido = 0): string {
  const formas = TODOS[nome];
  if (!formas) throw new Error(`Ícone desconhecido: ${nome}`);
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
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${corpo}</svg>`;
}

/** Opacidade do preenchimento por contexto: as barras de ações são preenchidas, o resto é só traço. */
const PREENCHIMENTO: Partial<Record<ContextoIcone, number>> = { barra: 0.62 };

const uri = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, "%27").replace(/"/g, "%22")}")`;
/** GIF transparente de 1 px: `content` na <img> troca o desenho original por ele, e a máscara pinta o novo. */
const GIF_TRANSPARENTE = `url("data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7")`;

const seletor = (e: EntradaIcone) =>
  e.seletor
    ? `:root[data-spro-tema-ativo] ${ESCOPO[e.contexto]} ${e.seletor}`
    : `:root[data-spro-tema-ativo] ${ESCOPO[e.contexto]} img${e.daExtensao ? '[src^="chrome-extension"]' : ""}[src*="${e.src}"]`;

/** CSS gerado: uma regra base por contexto (mesma mecânica para todos) e uma regra por ícone (só a máscara). */
export function gerarCssIcones(mapa: EntradaIcone[] = MAPA_ICONES): string {
  const partes: string[] = [];
  const proprios = mapa.filter((e) => e.proprio);
  if (proprios.length > 0) {
    partes.push(`${proprios.map(seletor).join(",\n")} {\n  box-sizing: border-box;\n  padding: 0;\n  background: none !important;\n}`);
    for (const e of proprios) {
      const desenho = ICONES_PROPRIOS[e.icone];
      if (!desenho) throw new Error(`Ícone próprio desconhecido: ${e.icone}`);
      partes.push(`${seletor(e)} {\n  content: ${uri(desenho)};\n}`);
    }
  }
  for (const ctx of ["menu", "topo", "barra", "tabela"] as ContextoIcone[]) {
    const doCtx = mapa.filter((e) => e.contexto === ctx && !e.proprio);
    if (doCtx.length === 0) continue;
    partes.push(
      `${doCtx.map(seletor).join(",\n")} {\n  content: ${GIF_TRANSPARENTE};\n  box-sizing: border-box;\n  ${TAMANHO[ctx] ?? ""}padding: ${RESPIRO[ctx]};\n  background-color: ${FUNDO[ctx]};\n  background-clip: content-box;${COR_BASE[ctx] ?? ""}\n  -webkit-mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  -webkit-mask-size: contain;\n  -webkit-mask-origin: content-box;\n  -webkit-mask-clip: content-box;\n}`,
    );
  }
  for (const e of mapa.filter((x) => !x.proprio)) {
    partes.push(
      `${seletor(e)} {\n  -webkit-mask-image: ${uri(svgDoIcone(e.icone, PREENCHIMENTO[e.contexto] ?? 0))};${e.tom ? `\n  color: var(--${e.tom === "perigo" ? "spro-perigo" : `spro-tom-${e.tom}`});` : ""}\n}`,
    );
  }
  return partes.join("\n");
}

/** Itens do SEI Pro no menu: esconde o glifo inline e pinta o desenho novo por máscara no próprio <svg>. */
export function gerarCssMenuPro(mapa = MAPA_MENU_PRO): string {
  const base = `:root[data-spro-tema-ativo] #infraMenu a.newLinksMenuPro > svg.iconMenuPro`;
  const partes = [
    `${base} {\n  box-sizing: border-box;\n  flex: none;\n  margin: 0 5px 0 6px !important;\n  background-color: currentColor;\n  -webkit-mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  -webkit-mask-size: contain;\n}`,
    `${base} > * {\n  display: none;\n}`,
  ];
  for (const e of mapa) {
    partes.push(
      `:root[data-spro-tema-ativo] #infraMenu a#${e.id} > svg.iconMenuPro {\n  -webkit-mask-image: ${uri(svgDoIcone(e.icone))};\n}`,
    );
  }
  return partes.join("\n");
}

/**
 * Icones vetoriais editoriais dos botoes do SEI Pro na barra do editor (CK5 e CK4).
 * No CK5 esconde o glifo FontAwesome (`font-size: 0`) e pinta a mascara SVG com
 * `background-color: var(--spro-texto)` (ou `--spro-destaque` quando ativo), sem
 * precisar disputar `color !important` das classes de cor legadas.
 */
export function gerarCssIconesEditor(icones: Record<string, string> = ICONES_EDITOR): string {
  const baseCk5 = `:root[data-spro-tema-ativo] .ck.ck-toolbar button.cke_buttonPro > i`;
  const baseCk4 = `:root[data-spro-tema-ativo] a.cke_buttonPro > .cke_button_icon`;
  const partes = [
    `${baseCk5} {\n  display: inline-block;\n  width: 17px;\n  height: 17px;\n  font-size: 0 !important;\n  line-height: 0;\n  background-color: var(--spro-texto);\n  -webkit-mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  -webkit-mask-size: contain;\n  mask-repeat: no-repeat;\n  mask-position: center;\n  mask-size: contain;\n}`,
    `${baseCk5}::before {\n  content: "" !important;\n}`,
    `:root[data-spro-tema-ativo] .ck.ck-toolbar button.cke_buttonPro:is(.ck-on, .cke_button_on, [aria-pressed="true"]) > i {\n  background-color: var(--spro-destaque);\n}`,
    `${baseCk4} {\n  background-image: none !important;\n  background-color: var(--spro-texto) !important;\n  -webkit-mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  -webkit-mask-size: 16px 16px;\n  mask-repeat: no-repeat;\n  mask-position: center;\n  mask-size: 16px 16px;\n}`,
    `:root[data-spro-tema-ativo] a.cke_buttonPro.cke_button_on > .cke_button_icon {\n  background-color: var(--spro-destaque) !important;\n}`,
  ];
  for (const [classe, svg] of Object.entries(icones)) {
    const mascara = uri(svg);
    partes.push(
      `:root[data-spro-tema-ativo] .ck.ck-toolbar button.cke_buttonPro.${classe} > i,\n:root[data-spro-tema-ativo] a.${classe}.cke_buttonPro > .cke_button_icon {\n  -webkit-mask-image: ${mascara};\n  mask-image: ${mascara};\n}`,
    );
  }
  for (const nativo of ICONES_NATIVOS_EDITOR) {
    const mascara = uri(nativo.svg);
    const alvos = nativo.seletor
      .split(",")
      .map((s) => `:root[data-spro-tema-ativo] .ck.ck-toolbar ${s.trim()} > svg.ck-icon:not(.ck-dropdown__arrow)`)
      .join(",\n");
    const filhos = nativo.seletor
      .split(",")
      .map((s) => `:root[data-spro-tema-ativo] .ck.ck-toolbar ${s.trim()} > svg.ck-icon:not(.ck-dropdown__arrow) > *`)
      .join(",\n");
    partes.push(
      `${alvos} {\n  width: 18px;\n  height: 18px;\n  background-color: currentColor;\n  -webkit-mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  -webkit-mask-size: contain;\n  mask-repeat: no-repeat;\n  mask-position: center;\n  mask-size: contain;\n  -webkit-mask-image: ${mascara};\n  mask-image: ${mascara};\n}`,
    );
    partes.push(`${filhos} {\n  display: none;\n}`);
  }
  return partes.join("\n");
}
