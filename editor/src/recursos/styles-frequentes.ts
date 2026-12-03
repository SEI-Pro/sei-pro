import { lerUso, ordenarEstilos, registrarUso } from "../util/estilos-frequentes";
import type { Contexto, Recurso } from "./tipos";

/**
 * Estilos mais usados no topo da lista de estilos do editor (contribuicao do PR #205, @willmedina87).
 * Opcao `estilosfrequentes` (`verifyOpcao`: desligada se ausente), lida ao iniciar.
 *
 * - Sem uso registrado a lista NAO muda (ordem do catalogo do orgao). Com uso, ate 8 estilos sobem e o resto
 *   segue na ordem original do catalogo. A contagem fica em `localStorage.spro_estilos_frequentes_v1`.
 * - CK5 (SEI 5, plugin `Estilo` do SEI): a lista do dropdown "estilo" e uma `Collection` (`EstiloUI.estilosPermitidos`)
 *   ligada aos itens do `ListView`; o SEI a refaz a cada mudanca de selecao. A ordem e trocada NA COLECAO, logo depois
 *   do SEI (prioridade `low`): o CK5 recria os itens na nova ordem e a navegacao por teclado (que segue a colecao)
 *   continua coerente. Nenhum `<li>` e movido no DOM. O uso e contado no `execute` do comando `estilo` (qualquer origem:
 *   o dropdown, a mini barra), uma vez por aplicacao.
 * - CK4 (SEI 4, `stylescombo`): reordena os `<li>` do painel ao abrir o combo (`onOpen`, antes do foco ir para a
 *   lista); o CK4 navega pelos `<a>` na ordem do DOM, entao o teclado acompanha. O uso e contado no `onClick` do combo.
 * - O separador "Mais usados" e so CSS (borda e `::before`), sem elemento novo na lista.
 */

// biome-ignore lint/suspicious/noExplicitAny: CKEditor 4/5 do SEI sem tipos; so os membros usados importam
type Qualquer = any;

const ID_CSS = "seipro-estilos-frequentes-css";
const CLASSE_FREQUENTE = "spro-estilo-frequente";
const CLASSE_ULTIMO = "spro-estilo-frequente-ultimo";
const ROTULO = "Mais usados";

type Armazem = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function plugin(ed: Qualquer, nome: string): Qualquer {
  try {
    return ed?.plugins?.has?.(nome) ? ed.plugins.get(nome) : null;
  } catch {
    return null;
  }
}

interface EstiloSei {
  nome: string;
}

/**
 * CK5: poe os frequentes no topo da colecao do dropdown "estilo" (o resto na ordem do catalogo, `getEstilosPermitidos`).
 * Devolve quantos frequentes ficaram no topo (0 = colecao na ordem do catalogo). Nao mexe se ja estiver na ordem.
 */
export function reordenarCk5(ed: Qualquer, armazem: Armazem | null): number {
  const col = plugin(ed, "EstiloUI")?.estilosPermitidos;
  if (!col || typeof col.remove !== "function" || typeof col.addMany !== "function") return 0;
  const atuais = Array.from(col as Iterable<EstiloSei>);
  let catalogo = atuais;
  try {
    const raiz = ed.model.document.selection.anchor?.root?.rootName;
    const permitidos: EstiloSei[] | undefined = plugin(ed, "EstiloEditing")?.getEstilosPermitidos?.(raiz);
    // so confia no catalogo se ele for exatamente o conjunto que esta na lista
    if (Array.isArray(permitidos) && permitidos.length === atuais.length && permitidos.every((e) => atuais.includes(e)))
      catalogo = permitidos;
  } catch {
    // fica com a ordem atual
  }
  const { frequentes } = ordenarEstilos(
    catalogo.map((e) => e.nome),
    lerUso(armazem),
  );
  const noTopo = new Set(frequentes);
  const porNome = new Map(catalogo.map((e) => [e.nome, e]));
  const nova = [
    ...frequentes.map((n) => porNome.get(n)).filter((e): e is EstiloSei => !!e),
    ...catalogo.filter((e) => !noTopo.has(e.nome)),
  ];
  if (nova.length !== atuais.length || nova.some((e, i) => e !== atuais[i])) {
    while (col.length) col.remove(0);
    col.addMany(nova);
  }
  return frequentes.length;
}

/** CSS do separador no dropdown do CK5 (os N primeiros itens sao os frequentes). N = 0 apaga as regras. */
export function cssCk5(n: number): string {
  if (n <= 0) return "";
  const lista = ".ck.ck-dropdown.estilo .ck-dropdown__panel .ck-list";
  return [
    `${lista} > li:nth-child(${n}) { border-bottom: 1px solid var(--ck-color-base-border, #c4c4c4); margin-bottom: 4px; padding-bottom: 4px; }`,
    `${lista} > li:first-child::before { content: "${ROTULO}"; display: block; padding: 4px 10px 2px; font: 600 10px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; letter-spacing: .04em; text-transform: uppercase; opacity: .65; }`,
  ].join("\n");
}

/** CSS do painel do CK4 (dentro do iframe do painel): borda depois do ultimo frequente e o rotulo no primeiro. */
export const CSS_CK4 = [
  `li.${CLASSE_ULTIMO} { border-bottom: 1px solid #c4c4c4; margin-bottom: 3px; padding-bottom: 3px; }`,
  `ul.cke_panel_list > li.${CLASSE_FREQUENTE}:first-child::before { content: "${ROTULO}"; display: block; padding: 4px 6px 2px; font: bold 10px/1.2 Arial, sans-serif; letter-spacing: .04em; text-transform: uppercase; color: #666; }`,
].join("\n");

function escreverCss(doc: Document | null | undefined, css: string): void {
  if (!doc) return;
  let st = doc.getElementById(ID_CSS);
  if (!st) {
    if (!css) return;
    st = doc.createElement("style");
    st.id = ID_CSS;
    (doc.head || doc.documentElement).appendChild(st);
  }
  if (st.textContent !== css) st.textContent = css;
}

/**
 * CK4: reordena os `<li>` do painel do `stylescombo` (cada `<ul>` de grupo por si). A ordem do catalogo e a de
 * cadastro em `listBlock._.items` (valor -> id do `<li>`). Devolve quantos frequentes estao no topo.
 */
export function reordenarCk4(combo: Qualquer, armazem: Armazem | null): number {
  const lista = combo?._?.list;
  const ids: Record<string, string> | undefined = lista?._?.items;
  const raiz: HTMLElement | undefined = lista?.element?.$;
  if (!ids || !raiz) return 0;
  const doc = raiz.ownerDocument;
  const valores = Object.keys(ids);
  const { frequentes } = ordenarEstilos(valores, lerUso(armazem));
  const noTopo = new Set(frequentes);
  const desejada = [...frequentes, ...valores.filter((v) => !noTopo.has(v))];
  const focado = doc.activeElement;
  const porLista = new Map<Element, HTMLElement[]>();
  for (const v of desejada) {
    const li = doc.getElementById(ids[v] ?? "");
    if (!li?.parentElement) continue;
    li.classList.toggle(CLASSE_FREQUENTE, noTopo.has(v));
    li.classList.remove(CLASSE_ULTIMO);
    porLista.set(li.parentElement, [...(porLista.get(li.parentElement) ?? []), li]);
  }
  for (const [ul, lis] of porLista) {
    const freqs = lis.filter((li) => li.classList.contains(CLASSE_FREQUENTE));
    freqs.at(-1)?.classList.add(CLASSE_ULTIMO);
    const atual = Array.from(ul.children).filter((el) => lis.includes(el as HTMLElement));
    if (atual.length === lis.length && atual.every((el, i) => el === lis[i])) continue;
    for (const li of lis) ul.appendChild(li); // reanexar na ordem desejada
  }
  // mover o <li> com foco tira o foco dele: devolve
  if (focado && focado !== doc.activeElement && raiz.contains(focado)) (focado as HTMLElement).focus?.();
  if (frequentes.length) escreverCss(doc, CSS_CK4);
  return frequentes.length;
}

export const recurso: Recurso = {
  id: "styles-frequentes",
  globais: () => ({}),

  iniciar(c: Contexto) {
    if (!c.verifyOpcao("estilosfrequentes")) return;
    const armazem = (() => {
      try {
        return c.win.localStorage ?? null;
      } catch {
        return null;
      }
    })();

    if (c.adaptador.versao === 5) {
      const ed: Qualquer = c.adaptador.getInstance();
      if (!ed || ed.__sproEstilosFrequentes) return;
      ed.__sproEstilosFrequentes = true;
      const aplicar = () => {
        try {
          escreverCss(c.doc, cssCk5(reordenarCk5(ed, armazem)));
        } catch {
          // a lista nativa fica como esta
        }
      };
      const estilos = () => plugin(ed, "EstiloEditing")?.estilos ?? {};
      // depois da troca, para contar so o que o comando aceitou (o CK5 para o evento quando o comando esta desabilitado)
      ed.commands?.get?.("estilo")?.on?.(
        "execute",
        (_ev: unknown, args: unknown[]) => {
          const nome = args?.[0];
          if (typeof nome === "string" && Object.hasOwn(estilos(), nome)) {
            registrarUso(nome, armazem);
            setTimeout(aplicar, 0);
          }
        },
        { priority: "low" },
      );
      // CK5 com o plugin Style generico (fora do SEI): so conta (a lista em grade dele nao e reordenada)
      ed.commands?.get?.("style")?.on?.(
        "execute",
        (_ev: unknown, args: unknown[]) => {
          const nome = (args?.[0] as { styleName?: unknown } | undefined)?.styleName;
          if (typeof nome === "string") registrarUso(nome, armazem);
        },
        { priority: "low" },
      );
      ed.model?.document?.selection?.on?.("change", aplicar, { priority: "low" });
      aplicar();
      return;
    }

    for (const ed of c.adaptador.getAllInstances() as Qualquer[]) {
      const combo = ed?.ui?.get?.("Styles");
      if (!combo || combo.__sproEstilosFrequentes) continue;
      combo.__sproEstilosFrequentes = true;
      const abrir = combo.onOpen;
      combo.onOpen = function (this: Qualquer, ...a: unknown[]) {
        const r = typeof abrir === "function" ? abrir.apply(this, a) : undefined;
        try {
          reordenarCk4(this, armazem);
        } catch {
          // a lista nativa fica como esta
        }
        return r;
      };
      const clicar = combo.onClick;
      combo.onClick = function (this: Qualquer, valor: unknown, ...a: unknown[]) {
        const r = typeof clicar === "function" ? clicar.call(this, valor, ...a) : undefined;
        if (typeof valor === "string") registrarUso(valor, armazem);
        return r;
      };
    }
  },
};
