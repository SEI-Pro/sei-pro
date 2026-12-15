import { gerarVariantesTamanho, lerUso, mapaVariantes, ordenarEstilos, registrarUso } from "../util/estilos-frequentes";
import { aplicarTamanhoFonte, lerTamanhoFonteAtual, limparTamanhoParagrafo, TAMANHOS_PT } from "./font-size";
import type { Contexto, Recurso } from "./tipos";

/**
 * Mini barra de formatacao ao selecionar texto (contribuicao do PR #205, @willmedina87). Opcao `minibarraeditor`
 * (`verifyOpcao`: desligada se ausente), lida ao iniciar.
 *
 *   Linha 1: Estilo (lista do catalogo; "Mais usados" no topo se `estilosfrequentes` estiver ligada), recuo -/+, listas.
 *   Linha 2: Negrito, Italico, Sublinhado, Alinhar (o `setAlignText` do recurso `align`), Cor de fundo, Cor do texto.
 *
 * - Nao aparece em secao somente leitura (CK5: `.ck-read-only`/`.infra-editor__readonly` ou raiz `somenteLeitura`;
 *   CK4: instancia `readOnly`).
 * - Cada botao confere se o comando existe e esta habilitado (CK5 `commands.get(c).isEnabled`; CK4 `getCommand(c).state`)
 *   e fica desabilitado quando nao. Os nomes do CK4 sao os dele (`numberedlist`, `bulletedlist`).
 * - Estilo: SEI 5 pelo comando `estilo` do SEI (recebe o NOME); CK5 generico pelo `style` (`{ styleName }`); CK4 pelo
 *   `applyStyle` da definicao do `stylesSet`. O rotulo so muda se o estilo de fato ficou aplicado. O uso e contado uma
 *   vez: no CK5 pelo proprio comando (recurso `styles-frequentes`), no CK4 aqui (o combo nativo nao participa).
 * - `z-index` logo abaixo dos baloes do CK5 (`--ck-z-panel`, barra de tabela, link...) e dos paineis do CK4.
 * - Preserva a selecao (`preventDefault` no `mousedown`), sem MutationObserver; Esc fecha; tokens `--spro-*` (claro/escuro).
 * - DOM seguro: so `createElement`/`textContent`; os icones sao formas constantes montadas por `createElementNS`.
 */

// biome-ignore lint/suspicious/noExplicitAny: CKEditor 4/5 do SEI sem tipos; so os membros usados importam
type Qualquer = any;

const ID_BARRA = "spro-mini-toolbar";
const ID_CSS = "seipro-mini-toolbar-css";
const MARGEM_VP = 8;
const FOLGA_SELECAO = 10;
const ATRASO = 160;

type Forma = [string, Record<string, string>];
interface Icone {
  formas: Forma[];
  traco?: string;
}

const ALINHAR = {
  left: [["path", { d: "M4 6h16M4 10h11M4 14h16M4 18h11" }]],
  center: [["path", { d: "M4 6h16M7 10h10M4 14h16M7 18h10" }]],
  right: [["path", { d: "M4 6h16M9 10h11M4 14h16M9 18h11" }]],
  justify: [["path", { d: "M4 6h16M4 10h16M4 14h16M4 18h16" }]],
} satisfies Record<string, Forma[]>;

export const ICONES = {
  seta: { formas: [["path", { d: "m6 9 6 6 6-6" }]], traco: "2" },
  outdent: {
    formas: [
      ["path", { d: "M4 6h16M10 10h10M10 14h10M4 18h16" }],
      ["path", { d: "m7 9.5-3 2.5 3 2.5" }],
    ],
  },
  indent: {
    formas: [
      ["path", { d: "M4 6h16M10 10h10M10 14h10M4 18h16" }],
      ["path", { d: "m4 9.5 3 2.5-3 2.5" }],
    ],
  },
  numberedList: {
    formas: [
      ["path", { d: "M10 6h10M10 12h10M10 18h10" }],
      ["path", { d: "M4 6h1.5v4M4 10h3M4 15.5c0-.8.7-1.5 1.5-1.5s1.5.6 1.5 1.4c0 1-3 2.6-3 2.6h3" }],
    ],
  },
  bulletedList: {
    formas: [
      ["path", { d: "M9 6h11M9 12h11M9 18h11" }],
      ["circle", { cx: "5", cy: "6", r: "1.1", fill: "currentColor", stroke: "none" }],
      ["circle", { cx: "5", cy: "12", r: "1.1", fill: "currentColor", stroke: "none" }],
      ["circle", { cx: "5", cy: "18", r: "1.1", fill: "currentColor", stroke: "none" }],
    ],
  },
  bold: {
    formas: [
      ["path", { d: "M7 5h6a3.5 3.5 0 0 1 0 7H7z" }],
      ["path", { d: "M7 12h7a3.5 3.5 0 0 1 0 7H7z" }],
    ],
    traco: "2.2",
  },
  italic: { formas: [["path", { d: "M10 5h8M6 19h8M14 5l-4 14" }]], traco: "1.9" },
  underline: {
    formas: [
      ["path", { d: "M7 5v6a5 5 0 0 0 10 0V5" }],
      ["path", { d: "M5 19h14" }],
    ],
  },
  left: { formas: ALINHAR.left },
  center: { formas: ALINHAR.center },
  right: { formas: ALINHAR.right },
  justify: { formas: ALINHAR.justify },
  corTexto: {
    formas: [
      ["path", { d: "M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2" }],
      ["rect", { x: "4", y: "17.6", width: "16", height: "3", rx: "0.8", fill: "#cc0000", stroke: "none" }],
    ],
    traco: "2",
  },
  corFundo: {
    formas: [
      ["path", { d: "m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z" }],
      ["path", { d: "m6.6 11.4-2.5 5 2.5 2.5 5-2.5" }],
      ["rect", { x: "4", y: "19", width: "16", height: "2.4", rx: "0.7", fill: "#f1c232", stroke: "none" }],
    ],
  },
} satisfies Record<string, Icone>;

export const CORES_TEXTO = [
  { nome: "Automático", valor: "" },
  { nome: "Preto", valor: "#000000" },
  { nome: "Cinza escuro", valor: "#434343" },
  { nome: "Cinza", valor: "#666666" },
  { nome: "Vermelho escuro", valor: "#990000" },
  { nome: "Vermelho", valor: "#cc0000" },
  { nome: "Laranja", valor: "#e69138" },
  { nome: "Verde", valor: "#38761d" },
  { nome: "Azul", valor: "#1155cc" },
  { nome: "Azul escuro", valor: "#0b5394" },
  { nome: "Roxo", valor: "#674ea7" },
];

export const CORES_FUNDO = [
  { nome: "Sem cor", valor: "" },
  { nome: "Amarelo", valor: "#ffff00" },
  { nome: "Amarelo suave", valor: "#fff2cc" },
  { nome: "Verde suave", valor: "#d9ead3" },
  { nome: "Ciano suave", valor: "#d0e0e3" },
  { nome: "Azul suave", valor: "#cfe2f3" },
  { nome: "Roxo suave", valor: "#d9d2e9" },
  { nome: "Rosa suave", valor: "#f4cccc" },
  { nome: "Cinza claro", valor: "#e6e6e6" },
];

/** Comandos simples: nome no CK5 e no CK4 (o CK4 usa minusculas nas listas). */
export const COMANDOS = {
  bold: { ck5: "bold", ck4: "bold", titulo: "Negrito" },
  italic: { ck5: "italic", ck4: "italic", titulo: "Itálico" },
  underline: { ck5: "underline", ck4: "underline", titulo: "Sublinhado" },
  numberedList: { ck5: "numberedList", ck4: "numberedlist", titulo: "Lista numerada" },
  bulletedList: { ck5: "bulletedList", ck4: "bulletedlist", titulo: "Lista com marcadores" },
  outdent: { ck5: "outdent", ck4: "outdent", titulo: "Diminuir recuo" },
  indent: { ck5: "indent", ck4: "indent", titulo: "Aumentar recuo" },
} as const;
export type ChaveComando = keyof typeof COMANDOS;

export interface Retangulo {
  left: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
}

/** Posicao (fixed) acima da selecao; sem espaco acima, abaixo. Sempre dentro da janela. */
export function calcularPosicao(sel: Retangulo, larg: number, alt: number, vpL: number, vpA: number): { left: number; top: number } {
  const w = larg || 260;
  const h = alt || 70;
  let left = sel.left + sel.width / 2 - w / 2;
  left = Math.max(MARGEM_VP, Math.min(left, Math.max(MARGEM_VP, vpL - w - MARGEM_VP)));
  const acima = sel.top - h - FOLGA_SELECAO;
  const top = acima >= MARGEM_VP ? acima : Math.min(sel.bottom + FOLGA_SELECAO, Math.max(MARGEM_VP, vpA - h - MARGEM_VP));
  return { left: Math.round(left), top: Math.round(top) };
}

export const CSS = [
  `#${ID_BARRA} { --mb-fundo: var(--spro-fundo, #ffffff); --mb-hover: var(--spro-fundo-3, #edf2fa); --mb-ativo-fundo: var(--spro-destaque-medio, #d3e3fd); --mb-ativo-cor: var(--spro-destaque, #0b57d0); --mb-texto: var(--spro-texto, #202124); --mb-suave: var(--spro-suave, #5f6368); --mb-borda: var(--spro-borda, #dadce0);` +
    // logo abaixo dos baloes do CK5 (barra de tabela, link: --ck-z-panel) e dos paineis do CK4 (10000+)
    " position: fixed; z-index: calc(var(--ck-z-panel, 1000) - 1); display: none; flex-direction: column; gap: 3px; padding: 5px 6px;" +
    " background: var(--mb-fundo); color: var(--mb-texto); border: 1px solid var(--mb-borda); border-radius: 12px; box-shadow: 0 6px 22px rgba(0,0,0,.16);" +
    ' font: 500 12px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; user-select: none; }',
  `html.dark-mode #${ID_BARRA}, .dark-mode #${ID_BARRA}, [data-spro-tema="escuro"] #${ID_BARRA} { --mb-fundo: var(--spro-fundo, #1f242b); --mb-hover: var(--spro-fundo-3, #2d343e); --mb-ativo-fundo: var(--spro-destaque-medio, rgba(121,172,255,.22)); --mb-ativo-cor: var(--spro-destaque, #79acff); --mb-texto: var(--spro-texto, #e6edf3); --mb-suave: var(--spro-suave, #9aa4b2); --mb-borda: var(--spro-borda, #363e49); box-shadow: 0 8px 24px rgba(0,0,0,.45); }`,
  `#${ID_BARRA}.spro-mb-visivel { display: flex; }`,
  `#${ID_BARRA} .spro-mb-linha { display: flex; align-items: center; gap: 2px; }`,
  `#${ID_BARRA} .spro-mb-sep { width: 1px; height: 18px; background: var(--mb-borda); margin: 0 3px; flex: none; }`,
  `#${ID_BARRA} .spro-mb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 3px; height: 28px; min-width: 28px; padding: 0 5px; border: 1px solid transparent; border-radius: 7px; background: transparent; color: var(--mb-texto); cursor: pointer; font: inherit; }`,
  `#${ID_BARRA} .spro-mb-btn:hover:not(:disabled) { background: var(--mb-hover); }`,
  `#${ID_BARRA} .spro-mb-btn:disabled { opacity: .4; cursor: default; }`,
  `#${ID_BARRA} .spro-mb-btn.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }`,
  `#${ID_BARRA} .spro-mb-btn svg { width: 16px; height: 16px; flex: none; }`,
  `#${ID_BARRA} .spro-mb-btn svg.spro-mb-caret { width: 11px; height: 11px; opacity: .75; }`,
  `#${ID_BARRA} .spro-mb-estilo { min-width: 110px; max-width: 146px; justify-content: space-between; padding: 0 7px; border-color: var(--mb-borda); border-radius: 8px; }`,
  `#${ID_BARRA} .spro-mb-estilo-txt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; flex: 1; }`,
  `#${ID_BARRA} .spro-mb-tam { min-width: 50px; justify-content: space-between; padding: 0 6px; border-color: var(--mb-borda); border-radius: 8px; font-weight: 500; }`,
  `#${ID_BARRA} .spro-mb-grade-tam { display: grid; grid-template-columns: repeat(4, 38px); gap: 4px; }`,
  `#${ID_BARRA} .spro-mb-tam-item { height: 26px; border-radius: 6px; border: 1px solid transparent; background: transparent; color: var(--mb-texto); font-size: 11.5px; cursor: pointer; padding: 0; }`,
  `#${ID_BARRA} .spro-mb-tam-item:hover { background: var(--mb-fundo-hover); }`,
  `#${ID_BARRA} .spro-mb-tam-item.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); font-weight: 700; }`,
  `#${ID_BARRA} .spro-mb-popover { position: absolute; top: calc(100% + 5px); left: 0; background: var(--mb-fundo); color: var(--mb-texto); border: 1px solid var(--mb-borda); border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.2); padding: 6px; }`,
  `#${ID_BARRA}.spro-mb-embaixo .spro-mb-popover { top: auto; bottom: calc(100% + 5px); }`,
  `#${ID_BARRA} .spro-mb-lista-estilos { width: 240px; max-height: 240px; overflow-y: auto; overscroll-behavior: contain; }`,
  `#${ID_BARRA} .spro-mb-grupo-titulo { display: block; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; color: var(--mb-suave); padding: 6px 8px 3px; }`,
  `#${ID_BARRA} .spro-mb-item-estilo { display: block; box-sizing: border-box; width: 100%; min-height: 28px; margin: 1px 0; text-align: left; border: 0; border-radius: 6px; background: transparent; color: var(--mb-texto); padding: 5px 8px; font: 400 12.5px/1.35 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`,
  `#${ID_BARRA} .spro-mb-item-estilo:hover, #${ID_BARRA} .spro-mb-item-estilo:focus-visible { background: var(--mb-hover); }`,
  `#${ID_BARRA} .spro-mb-item-estilo.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }`,
  `#${ID_BARRA} .spro-mb-grade-cores { display: grid; grid-template-columns: repeat(5, 22px); gap: 5px; }`,
  `#${ID_BARRA} .spro-mb-cor { width: 22px; height: 22px; border-radius: 6px; border: 1px solid var(--mb-borda); cursor: pointer; padding: 0; }`,
  `#${ID_BARRA} .spro-mb-cor-limpar { grid-column: 1 / -1; height: 24px; border-radius: 6px; border: 1px solid var(--mb-borda); background: transparent; color: var(--mb-texto); font-size: 11px; cursor: pointer; }`,
  `#${ID_BARRA} .spro-mb-alinhar { display: flex; gap: 3px; }`,
].join("\n");

function plugin(ed: Qualquer, nome: string): Qualquer {
  try {
    return ed?.plugins?.has?.(nome) ? ed.plugins.get(nome) : null;
  } catch {
    return null;
  }
}

interface EstadoBotao {
  habilitado: boolean;
  ativo: boolean;
}

/** Estado de um comando simples no editor dado (CK5: `isEnabled`/`value`; CK4: `state` 0 desabilitado, 1 ligado). */
export function estadoDoComando(versao: number, ed: Qualquer, chave: ChaveComando): EstadoBotao {
  try {
    if (versao === 5) {
      const cmd = ed?.commands?.get?.(COMANDOS[chave].ck5);
      return { habilitado: !!cmd?.isEnabled, ativo: !!cmd?.value };
    }
    const cmd = ed?.getCommand?.(COMANDOS[chave].ck4);
    if (!cmd || ed.readOnly) return { habilitado: false, ativo: false };
    return { habilitado: cmd.state !== 0, ativo: cmd.state === 1 };
  } catch {
    return { habilitado: false, ativo: false };
  }
}

interface DefEstiloCk4 {
  name?: string;
  element?: string;
  attributes?: Record<string, string>;
}

/** Definicoes do `stylesSet` do CK4 (ja carregadas pelo `stylescombo`, entao o retorno e sincrono). */
function definicoesCk4(ed: Qualquer): DefEstiloCk4[] {
  let defs: DefEstiloCk4[] = [];
  try {
    ed?.getStylesSet?.((d: unknown) => {
      if (Array.isArray(d)) defs = d as DefEstiloCk4[];
    });
  } catch {
    // sem estilos
  }
  return defs.filter((d) => typeof d?.name === "string" && d.name.trim());
}

export interface EstilosDaSelecao {
  nomes: string[];
  atual: string;
  habilitado: boolean;
}

/** Os estilos que valem onde esta a selecao, o atual e se da para aplicar. */
export function estilosDaSelecao(c: Contexto, ed: Qualquer): EstilosDaSelecao {
  const nada = { nomes: [], atual: "", habilitado: false };
  try {
    if (c.adaptador.versao === 5) {
      const cmd = ed?.commands?.get?.("estilo");
      const ee = plugin(ed, "EstiloEditing");
      if (cmd && ee?.getEstilosPermitidos) {
        const raiz = ed.model.document.selection.anchor?.root?.rootName;
        const nomes = (ee.getEstilosPermitidos(raiz) as Array<{ nome: string }>).map((e) => e.nome);
        return { nomes, atual: typeof cmd.value === "string" ? cmd.value : "", habilitado: !!cmd.isEnabled && nomes.length > 0 };
      }
      const generico = ed?.commands?.get?.("style");
      const defs = ed?.config?.get?.("style.definitions");
      if (generico && Array.isArray(defs)) {
        const nomes = defs.map((d: { name?: string }) => d?.name).filter((n: unknown): n is string => typeof n === "string" && !!n);
        const atual = Array.isArray(generico.value) && typeof generico.value[0] === "string" ? generico.value[0] : "";
        return { nomes, atual, habilitado: !!generico.isEnabled && nomes.length > 0 };
      }
      return nada;
    }
    const defs = definicoesCk4(ed);
    const p = c.adaptador.getSelectionParagraph(ed);
    const classe = (p?.getAttribute("class") ?? "").trim().split(/\s+/)[0] ?? "";
    const atual = classe ? (defs.find((d) => d.attributes?.class === classe)?.name ?? classe) : "";
    return { nomes: defs.map((d) => d.name as string), atual, habilitado: !ed?.readOnly && defs.length > 0 };
  } catch {
    return nada;
  }
}

/**
 * Aplica o estilo `nome` a selecao. Devolve true se ele de fato ficou aplicado (o rotulo so muda nesse caso).
 * CK5 nao conta uso aqui: o recurso `styles-frequentes` conta no `execute` do comando. CK4 conta aqui (se ligado).
 */
export function aplicarEstilo(c: Contexto, ed: Qualquer, nome: string): boolean {
  try {
    if (c.adaptador.versao === 5) {
      const cmd = ed?.commands?.get?.("estilo");
      if (cmd) {
        if (!cmd.isEnabled) return false;
        ed.execute("estilo", nome);
        ed.editing?.view?.focus?.();
        return cmd.value === nome;
      }
      const generico = ed?.commands?.get?.("style");
      if (!generico?.isEnabled) return false;
      ed.execute("style", { styleName: nome });
      ed.editing?.view?.focus?.();
      return Array.isArray(generico.value) && generico.value.includes(nome);
    }
    if (ed?.readOnly) return false;
    const def = definicoesCk4(ed).find((d) => d.name === nome);
    if (!def) return false;
    c.adaptador.withEdit(ed, () => c.adaptador.applyStyle(ed, def as Parameters<Contexto["adaptador"]["applyStyle"]>[1]));
    const classe = def.attributes?.class;
    const aplicou = !classe || (c.adaptador.getSelectionParagraph(ed)?.classList.contains(classe) ?? false);
    if (aplicou && c.verifyOpcao("estilosfrequentes")) registrarUso(nome, c.win.localStorage);
    return aplicou;
  } catch {
    return false;
  }
}

/** Cor do texto (`tipo` texto) ou de fundo; `hex` vazio tira a cor. */
export function aplicarCor(c: Contexto, ed: Qualquer, tipo: "texto" | "fundo", hex: string): void {
  if (c.adaptador.versao === 5) {
    const cmd = ed?.commands?.get?.(tipo === "fundo" ? "fontBackgroundColor" : "fontColor");
    if (!cmd?.isEnabled) return;
    ed.execute(tipo === "fundo" ? "fontBackgroundColor" : "fontColor", hex ? { value: hex } : {});
    return;
  }
  const Estilo = (c.win as Qualquer).CKEDITOR?.style;
  if (!Estilo || ed?.readOnly) return;
  const prop = tipo === "fundo" ? "background-color" : "color";
  c.adaptador.withEdit(ed, () => {
    // como o colorbutton do CK4: tirar a cor e remover o estilo com `inherit`
    if (hex) ed.applyStyle(new Estilo({ element: "span", styles: { [prop]: hex } }));
    else ed.removeStyle(new Estilo({ element: "span", styles: { [prop]: "#(color)" } }, { color: "inherit" }));
  });
}

/** Cor disponivel? CK5: o comando habilitado; CK4: o botao nativo de cor existe nesta barra. */
export function corDisponivel(c: Contexto, ed: Qualquer, tipo: "texto" | "fundo"): boolean {
  try {
    if (c.adaptador.versao === 5) return !!ed?.commands?.get?.(tipo === "fundo" ? "fontBackgroundColor" : "fontColor")?.isEnabled;
    const nome = tipo === "fundo" ? "BGColor" : "TextColor";
    return !ed?.readOnly && !!(c.win as Qualquer).CKEDITOR?.style && !!(ed?.ui?.items?.[nome] ?? ed?.ui?.get?.(nome));
  } catch {
    return false;
  }
}

export interface MiniBarra {
  /** A barra (criada na primeira vez que aparece). */
  readonly elemento: HTMLElement | null;
  readonly visivel: boolean;
  /** Mostra a barra para a selecao `rect` (coordenadas da janela principal) do editor `ed`. */
  mostrar(ed: Qualquer, rect: Retangulo): void;
  ocultar(): void;
  /** Le a selecao de `doc` (pagina no CK5; iframe da secao no CK4) e mostra ou oculta. */
  avaliar(doc: Document): void;
}

const NS_SVG = "http://www.w3.org/2000/svg";

export function criarMiniBarra(c: Contexto): MiniBarra {
  const doc = c.doc;
  const A = c.adaptador;
  let barra: HTMLElement | null = null;
  let popover: (HTMLElement & { __ancora?: Element }) | null = null;
  let rotuloEstilo: HTMLElement | null = null;
  let rotuloTamanho: HTMLElement | null = null;
  let botaoEstilo: HTMLButtonElement | null = null;
  let edAtual: Qualquer = null;
  let visivel = false;
  const estados: Array<() => void> = [];
  /**
   * Instancias cujo `change` ja e ouvido. Uma mudanca que chega sem mouseup/keyup (desfazer pela API, outro recurso
   * alterando o documento) deixava o rotulo do estilo e os botoes com o estado antigo enquanto a barra seguia aberta.
   * Um ouvinte por instancia; com a barra fechada ele nao faz nada. Atualiza so rotulo e botoes (posicao e popover
   * ficam), na volta do ciclo de eventos, quando o editor ja terminou de aplicar a mudanca.
   */
  const vigiadas = new WeakSet<object>();
  let atualizacaoPendente = false;
  function aoMudarEditor(): void {
    if (!visivel || atualizacaoPendente) return;
    atualizacaoPendente = true;
    setTimeout(() => {
      atualizacaoPendente = false;
      if (!visivel) return;
      try {
        atualizarEstados();
      } catch {
        // estado ilegivel no meio de uma troca de documento: a proxima selecao reavalia
      }
    }, 0);
  }
  function vigiar(ed: Qualquer): void {
    if (!ed || typeof ed !== "object" || vigiadas.has(ed)) return;
    try {
      A.on(ed, "change", aoMudarEditor);
      vigiadas.add(ed);
    } catch {
      // editor sem o evento de mudanca: fica como antes (a barra reavalia no proximo mouseup/keyup)
    }
  }

  function svg(ic: Icone, classe?: string): SVGSVGElement {
    const s = doc.createElementNS(NS_SVG, "svg") as SVGSVGElement;
    const base: Record<string, string> = {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": ic.traco ?? "1.8",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      focusable: "false",
    };
    if (classe) base.class = classe;
    for (const [k, v] of Object.entries(base)) s.setAttribute(k, v);
    for (const [tag, attrs] of ic.formas) {
      const el = doc.createElementNS(NS_SVG, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      s.appendChild(el);
    }
    return s;
  }

  /** Nenhum clique da barra tira o foco (e a selecao) do editor. */
  function semRoubarFoco(el: HTMLElement): void {
    el.addEventListener("mousedown", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
    });
  }

  function botao(
    titulo: string,
    icone: Icone | null,
    aoClicar: (b: HTMLButtonElement) => void,
    extra = "",
    comSeta = false,
  ): HTMLButtonElement {
    const b = doc.createElement("button");
    b.type = "button";
    b.className = `spro-mb-btn${extra ? ` ${extra}` : ""}`;
    b.title = titulo;
    b.setAttribute("aria-label", titulo);
    semRoubarFoco(b);
    b.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if (!b.disabled) aoClicar(b);
    });
    if (icone) b.appendChild(svg(icone));
    if (comSeta) b.appendChild(svg(ICONES.seta, "spro-mb-caret"));
    return b;
  }

  function fecharPopover(): void {
    popover?.remove();
    popover = null;
  }

  function abrirPopover(ancora: HTMLElement, montar: (pop: HTMLElement) => void): void {
    const jaAberto = popover?.__ancora === ancora;
    fecharPopover();
    if (jaAberto || !barra) return;
    const pop = doc.createElement("div") as HTMLElement & { __ancora?: Element };
    pop.className = "spro-mb-popover";
    pop.__ancora = ancora;
    semRoubarFoco(pop);
    montar(pop);
    barra.appendChild(pop);
    popover = pop;
    const max = Math.max(0, (barra.offsetWidth || 0) - (pop.offsetWidth || 0));
    pop.style.left = `${Math.min(ancora.offsetLeft || 0, max)}px`;
  }

  function atualizarRotulo(): void {
    if (!rotuloEstilo || !botaoEstilo) return;
    const e = estilosDaSelecao(c, edAtual);
    rotuloEstilo.textContent = e.atual || "Estilo";
    botaoEstilo.disabled = !e.habilitado;
    if (rotuloTamanho) {
      const ptAtual = lerTamanhoFonteAtual(c, edAtual);
      rotuloTamanho.textContent = ptAtual ? `${ptAtual}pt` : "Tam.";
    }
  }

  function atualizarEstados(): void {
    for (const f of estados) f();
    atualizarRotulo();
  }

  function executar(chave: ChaveComando): void {
    fecharPopover();
    const { habilitado } = estadoDoComando(A.versao, edAtual, chave);
    if (!habilitado) return;
    try {
      if (A.versao === 5) edAtual.execute(COMANDOS[chave].ck5);
      else edAtual.execCommand(COMANDOS[chave].ck4);
    } catch (e) {
      console.warn("[SEIPro] mini barra:", e);
    }
    atualizarEstados();
  }

  function botaoComando(chave: ChaveComando): HTMLButtonElement {
    const b = botao(COMANDOS[chave].titulo, ICONES[chave], () => executar(chave));
    b.dataset.comando = chave;
    estados.push(() => {
      const st = estadoDoComando(A.versao, edAtual, chave);
      b.disabled = !st.habilitado;
      b.classList.toggle("is-active", st.ativo);
      b.setAttribute("aria-pressed", String(st.ativo));
    });
    return b;
  }

  function popoverEstilos(ancora: HTMLButtonElement): void {
    abrirPopover(ancora, (pop) => {
      const lista = doc.createElement("div");
      lista.className = "spro-mb-lista-estilos";
      lista.setAttribute("role", "listbox");
      const { nomes, atual } = estilosDaSelecao(c, edAtual);
      const vars = gerarVariantesTamanho(nomes);
      const porVariante = mapaVariantes(nomes);
      const todosNomes = [...nomes, ...vars.map((v) => v.nome)];
      const grupos = c.verifyOpcao("estilosfrequentes")
        ? ordenarEstilos(todosNomes, lerUso(c.win.localStorage))
        : { frequentes: [], outros: todosNomes };
      const grupo = (titulo: string, itens: string[]) => {
        if (!itens.length) return;
        if (titulo) {
          const t = doc.createElement("div");
          t.className = "spro-mb-grupo-titulo";
          t.textContent = titulo;
          lista.appendChild(t);
        }
        for (const nome of itens) {
          const it = doc.createElement("button");
          it.type = "button";
          it.className = `spro-mb-item-estilo${nome === atual ? " is-active" : ""}`;
          it.setAttribute("role", "option");
          it.textContent = nome;
          it.title = nome;
          semRoubarFoco(it);
          it.addEventListener("click", (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            fecharPopover();
            const v = porVariante.get(nome);
            if (v) {
              if (aplicarEstilo(c, edAtual, v.base)) {
                aplicarTamanhoFonte(c, v.tamanhoPt, null, "paragrafo", edAtual);
                if (c.verifyOpcao("estilosfrequentes")) registrarUso(nome, c.win.localStorage);
                atualizarEstados();
                if (rotuloEstilo) rotuloEstilo.textContent = nome;
                if (rotuloTamanho) rotuloTamanho.textContent = `${v.tamanhoPt}pt`;
              }
              return;
            }
            if (aplicarEstilo(c, edAtual, nome)) {
              limparTamanhoParagrafo(c, null, edAtual);
              atualizarEstados();
            }
          });
          lista.appendChild(it);
        }
      };
      if (grupos.frequentes.length) {
        grupo("Mais usados", grupos.frequentes);
        grupo("Demais estilos", grupos.outros);
      } else grupo("", grupos.outros);
      pop.appendChild(lista);
    });
  }

  function popoverTamanho(ancora: HTMLButtonElement): void {
    abrirPopover(ancora, (pop) => {
      const grade = doc.createElement("div");
      grade.className = "spro-mb-grade-tam";
      const atualPt = lerTamanhoFonteAtual(c, edAtual);
      for (const pt of TAMANHOS_PT) {
        const b = doc.createElement("button");
        b.type = "button";
        b.className = `spro-mb-tam-item${atualPt === pt ? " is-active" : ""}`;
        b.textContent = `${pt}pt`;
        b.title = `Tamanho ${pt}pt`;
        semRoubarFoco(b);
        b.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          fecharPopover();
          aplicarTamanhoFonte(c, pt, null, "auto", edAtual);
          if (rotuloTamanho) rotuloTamanho.textContent = `${pt}pt`;
        });
        grade.appendChild(b);
      }
      const limpar = doc.createElement("button");
      limpar.type = "button";
      limpar.className = "spro-mb-cor-limpar";
      limpar.textContent = "Padrão do estilo";
      semRoubarFoco(limpar);
      limpar.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        fecharPopover();
        aplicarTamanhoFonte(c, null, null, "paragrafo", edAtual);
        atualizarEstados();
      });
      grade.appendChild(limpar);
      pop.appendChild(grade);
    });
  }

  function popoverCores(ancora: HTMLButtonElement, tipo: "texto" | "fundo"): void {
    abrirPopover(ancora, (pop) => {
      const grade = doc.createElement("div");
      grade.className = "spro-mb-grade-cores";
      for (const cor of tipo === "fundo" ? CORES_FUNDO : CORES_TEXTO) {
        const b = doc.createElement("button");
        b.type = "button";
        if (cor.valor) {
          b.className = "spro-mb-cor";
          b.style.backgroundColor = cor.valor;
          b.title = cor.nome;
          b.setAttribute("aria-label", cor.nome);
        } else {
          b.className = "spro-mb-cor-limpar";
          b.textContent = cor.nome;
        }
        semRoubarFoco(b);
        b.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          fecharPopover();
          aplicarCor(c, edAtual, tipo, cor.valor);
        });
        grade.appendChild(b);
      }
      pop.appendChild(grade);
    });
  }

  function popoverAlinhar(ancora: HTMLButtonElement): void {
    const modos = [
      ["left", "Alinhar à esquerda"],
      ["center", "Centralizar"],
      ["right", "Alinhar à direita"],
      ["justify", "Justificar"],
    ] as const;
    abrirPopover(ancora, (pop) => {
      const linha = doc.createElement("div");
      linha.className = "spro-mb-alinhar";
      for (const [modo, titulo] of modos) {
        linha.appendChild(
          botao(titulo, ICONES[modo], () => {
            fecharPopover();
            (c.win as Qualquer).setAlignText?.(null, modo);
          }),
        );
      }
      pop.appendChild(linha);
    });
  }

  function garantirBarra(): HTMLElement {
    if (barra?.isConnected) return barra;
    if (!doc.getElementById(ID_CSS)) {
      const st = doc.createElement("style");
      st.id = ID_CSS;
      st.textContent = CSS;
      (doc.head || doc.documentElement).appendChild(st);
    }
    estados.length = 0;
    const el = doc.createElement("div");
    el.id = ID_BARRA;
    el.setAttribute("data-spro-ui", "");
    el.setAttribute("role", "toolbar");
    el.setAttribute("aria-label", "Formatação rápida");
    semRoubarFoco(el);
    const sep = () => {
      const s = doc.createElement("span");
      s.className = "spro-mb-sep";
      return s;
    };

    const l1 = doc.createElement("div");
    l1.className = "spro-mb-linha";
    botaoEstilo = botao("Estilo do parágrafo", null, (b) => popoverEstilos(b), "spro-mb-estilo", true);
    rotuloEstilo = doc.createElement("span");
    rotuloEstilo.className = "spro-mb-estilo-txt";
    rotuloEstilo.textContent = "Estilo";
    botaoEstilo.insertBefore(rotuloEstilo, botaoEstilo.firstChild);

    const botaoTam = botao("Tamanho da fonte", null, (b) => popoverTamanho(b), "spro-mb-tam", true);
    rotuloTamanho = doc.createElement("span");
    rotuloTamanho.textContent = "12pt";
    botaoTam.insertBefore(rotuloTamanho, botaoTam.firstChild);

    l1.append(
      botaoEstilo,
      botaoTam,
      sep(),
      botaoComando("outdent"),
      botaoComando("indent"),
      sep(),
      botaoComando("numberedList"),
      botaoComando("bulletedList"),
    );

    const l2 = doc.createElement("div");
    l2.className = "spro-mb-linha";
    const alinhar = botao("Alinhar texto", ICONES.justify, (b) => popoverAlinhar(b), "", true);
    estados.push(() => {
      alinhar.disabled = typeof (c.win as Qualquer).setAlignText !== "function";
    });
    const fundo = botao("Cor de fundo", ICONES.corFundo, (b) => popoverCores(b, "fundo"), "", true);
    const texto = botao("Cor do texto", ICONES.corTexto, (b) => popoverCores(b, "texto"), "", true);
    estados.push(() => {
      fundo.disabled = !corDisponivel(c, edAtual, "fundo");
      texto.disabled = !corDisponivel(c, edAtual, "texto");
    });
    l2.append(botaoComando("bold"), botaoComando("italic"), botaoComando("underline"), sep(), alinhar, sep(), fundo, texto);

    el.append(l1, l2);
    doc.body.appendChild(el);
    barra = el;
    return el;
  }

  function ocultar(): void {
    fecharPopover();
    barra?.classList.remove("spro-mb-visivel");
    visivel = false;
  }

  function mostrar(ed: Qualquer, rect: Retangulo): void {
    edAtual = ed;
    vigiar(ed);
    const b = garantirBarra();
    fecharPopover();
    atualizarEstados();
    b.classList.add("spro-mb-visivel");
    const vw = c.win.innerWidth || 1200;
    const vh = c.win.innerHeight || 800;
    const pos = calcularPosicao(rect, b.offsetWidth || 268, b.offsetHeight || 72, vw, vh);
    b.style.left = `${pos.left}px`;
    b.style.top = `${pos.top}px`;
    // na metade de baixo da janela o popover abre para cima
    b.classList.toggle("spro-mb-embaixo", pos.top > vh / 2);
    visivel = true;
  }

  /** Editor e retangulo da selecao de `d`, ou null se a barra nao deve aparecer. */
  function selecaoValida(d: Document): { ed: Qualquer; rect: Retangulo } | null {
    const sel = d === doc ? c.win.getSelection?.() : d.getSelection?.();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed || !String(sel).trim()) return null;
    const ancora = sel.anchorNode;
    const el = ancora?.nodeType === 1 ? (ancora as Element) : (ancora?.parentElement ?? null);
    if (!el) return null;
    let ed: Qualquer = null;
    let frame: Element | null = null;
    if (A.versao === 5) {
      if (!el.closest(".ck-editor__editable_inline") || el.closest(".ck-read-only, .infra-editor__readonly")) return null;
      ed = A.getInstance();
      if (!ed || A.somenteLeitura(ed)) return null;
    } else {
      ed = A.getAllInstances().find((i) => A.getBodyContainer(i)?.ownerDocument === d) ?? null;
      if (!ed || A.somenteLeitura(ed)) return null;
      frame = (d.defaultView?.frameElement as Element | null) ?? null;
    }
    const r = sel.getRangeAt(0).getBoundingClientRect?.();
    if (!r || (r.width === 0 && r.height === 0)) return null;
    const f = frame?.getBoundingClientRect?.();
    const dx = f?.left ?? 0;
    const dy = f?.top ?? 0;
    return { ed, rect: { left: r.left + dx, top: r.top + dy, bottom: r.bottom + dy, width: r.width, height: r.height } };
  }

  return {
    get elemento() {
      return barra;
    },
    get visivel() {
      return visivel;
    },
    mostrar,
    ocultar,
    avaliar(d) {
      const v = selecaoValida(d);
      if (v) mostrar(v.ed, v.rect);
      else ocultar();
    },
  };
}

/** Liga os eventos de selecao num documento (pagina no CK5; iframe de cada secao no CK4). */
function ligarDocumento(d: Document, mb: MiniBarra, agendar: (d: Document) => void): void {
  // o alvo pode ser de outro documento (iframe do CK4): `contains` responde false, sem `instanceof` entre janelas
  const naBarra = (alvo: EventTarget | null) => !!mb.elemento && !!alvo && mb.elemento.contains(alvo as Node);
  d.addEventListener(
    "mouseup",
    (ev) => {
      if (!naBarra(ev.target)) agendar(d);
    },
    true,
  );
  d.addEventListener(
    "keyup",
    (ev) => {
      const k = ev as KeyboardEvent;
      if (k.key === "Escape") return mb.ocultar();
      if (k.shiftKey || ((k.ctrlKey || k.metaKey) && (k.key === "a" || k.key === "A"))) agendar(d);
      else if (mb.visivel) mb.ocultar();
    },
    true,
  );
  d.addEventListener(
    "mousedown",
    (ev) => {
      if (mb.visivel && !naBarra(ev.target)) mb.ocultar();
    },
    true,
  );
  d.defaultView?.addEventListener(
    "scroll",
    (ev) => {
      if (mb.visivel && !naBarra(ev.target)) mb.ocultar();
    },
    true,
  );
}

export const recurso: Recurso = {
  id: "mini-toolbar",
  globais: () => ({}),

  iniciar(c: Contexto) {
    if (!c.verifyOpcao("minibarraeditor")) return;
    const w = c.win as Qualquer;
    if (w.__sproMiniBarra) return;
    const mb = criarMiniBarra(c);
    w.__sproMiniBarra = mb;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const agendar = (d: Document) => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        try {
          mb.avaliar(d);
        } catch {
          mb.ocultar();
        }
      }, ATRASO);
    };
    const ligados = new WeakSet<Document>();
    const ligar = (d: Document | null | undefined) => {
      if (!d || ligados.has(d)) return;
      ligados.add(d);
      ligarDocumento(d, mb, agendar);
    };
    ligar(c.doc); // CK5: as secoes estao na pagina; CK4: clique fora (na pagina) fecha, Esc tambem
    if (c.adaptador.versao === 5) return;
    // CK4: cada secao e um iframe, e reescrever o iframe (setData, codigo-fonte) troca o documento: religa sozinho
    const vigiadas = new WeakSet<object>();
    const ligarSecoes = () => {
      for (const ed of c.adaptador.getAllInstances()) {
        ligar(c.adaptador.getBodyContainer(ed)?.ownerDocument);
        if (vigiadas.has(ed)) continue;
        vigiadas.add(ed);
        c.adaptador.on(ed, "contentDom", ligarSecoes);
      }
    };
    ligarSecoes();
  },
};
