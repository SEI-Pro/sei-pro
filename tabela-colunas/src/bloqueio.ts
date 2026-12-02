/**
 * Bloquear células da tabela contra edição (SEI 5 / CKEditor 5).
 *
 * Botão direito numa célula: "Bloquear célula" (ou as células selecionadas) e "Desbloquear célula".
 *
 * A marca: o atributo `contenteditable="false"` no `<td>`/`<th>`, gravado pelo GHS (`htmlTdAttributes`/
 * `htmlThAttributes` no model, em `attributes`). Fica no HTML do documento: no SEI 4 (CKEditor 4) e em
 * qualquer editor que respeite o atributo a célula já nasce travada. A classe `celulaBloqueadaPro` (a marca
 * da primeira versão) continua reconhecida e sai ao desbloquear.
 *
 * O bloqueio: no CKEditor 5 o atributo também trava a célula na tela (o GHS o leva ao DOM do editor), mas o
 * model não o respeita (colar, Enter, comandos e a barra ainda mexeriam), então o SEI Pro trava antes:
 * - `model.insertContent` e `model.deleteContent` (digitar, colar, soltar, recortar, apagar, substituir)
 *   são recusados quando o alvo toca uma célula bloqueada;
 * - os comandos (negrito, estilo, Enter, propriedades da célula, mesclar, dividir, excluir linha ou
 *   coluna...) são recusados quando a seleção toca uma célula bloqueada ou quando excluiriam uma.
 *   Ficam livres os que não mudam o conteúdo da célula: desfazer, salvar, assinar, localizar, largura,
 *   tema e posição da tabela, inserir linha ou coluna.
 *
 * O SEI 5 sem o SEI Pro não tem regra de HTML (htmlSupport) que aceite o atributo: ao abrir o documento,
 * o editor dele o descarta, e quem salvar sem a extensão apaga a marca. Desfazer (Ctrl+Z) também passa.
 */

import { caixasDasCelulas } from './bordas';

// biome-ignore lint/suspicious/noExplicitAny: API do CKEditor sem tipos
type Qualquer = any;
type Editor = Qualquer;
type ElementoModel = Qualquer;

/** Marca da primeira versão: ainda reconhecida, nunca mais gravada. */
export const CLASSE_BLOQUEIO = 'celulaBloqueadaPro';
export const ATRIBUTO_BLOQUEIO = 'contenteditable';
const CHAVES = ['htmlTdAttributes', 'htmlThAttributes'] as const;

export const AVISO_BLOQUEIO =
  'Célula bloqueada: o conteúdo não pode ser alterado. Para editar, clique nela com o botão direito e escolha "Desbloquear célula".';

// ---------------------------------------------------------------- marca

function classesDe(valor: Qualquer): string[] {
  const c = valor?.classes;
  if (!c) return [];
  if (Array.isArray(c)) return c.map(String);
  if (typeof c === 'string') return c.split(/\s+/).filter(Boolean);
  return Object.keys(c);
}

/** `contenteditable` do GHS: o nome do atributo vem como o HTML trouxe (pode ser `contentEditable`). */
function travadoPorAtributo(valor: Qualquer): boolean {
  const a = valor?.attributes;
  if (!a || typeof a !== 'object') return false;
  return Object.keys(a).some((k) => k.toLowerCase() === ATRIBUTO_BLOQUEIO && String(a[k]).trim().toLowerCase() === 'false');
}

const marcada = (valor: Qualquer): boolean => travadoPorAtributo(valor) || classesDe(valor).includes(CLASSE_BLOQUEIO);

const ehCelula = (no: Qualquer): boolean => !!no?.is?.('element', 'tableCell');

export function celulaBloqueada(no: Qualquer): boolean {
  return ehCelula(no) && CHAVES.some((k) => marcada(no.getAttribute(k)));
}

/** O nó (ou a posição, pelo `parent`) está dentro de uma célula bloqueada, em qualquer nível. */
export function dentroDeBloqueada(no: Qualquer): boolean {
  for (let el = no; el; el = el.parent) if (celulaBloqueada(el)) return true;
  return false;
}

/** Chave do GHS em que a classe entra: a que a célula já tem; senão a do elemento da vista (td/th). */
function chaveDaCelula(editor: Editor, cel: ElementoModel): string {
  for (const k of CHAVES) if (cel.hasAttribute?.(k)) return k;
  let nome = 'td';
  try {
    nome = editor.editing.mapper.toViewElement(cel)?.name ?? 'td';
  } catch {
    /* fica td */
  }
  try {
    const ghs = editor.plugins?.has?.('GeneralHtmlSupport') ? editor.plugins.get('GeneralHtmlSupport') : null;
    const k = ghs?.getGhsAttributeNameForElement?.(nome);
    if (typeof k === 'string' && k) return k;
  } catch {
    /* nome por convenção */
  }
  return nome === 'th' ? 'htmlThAttributes' : 'htmlTdAttributes';
}

/**
 * Grava (ou tira) `contenteditable="false"` no html*Attributes da célula, mantendo os demais estilos,
 * classes e atributos. Ao tirar, sai também a classe da primeira versão.
 */
function gravarMarca(writer: Qualquer, cel: ElementoModel, chave: string, com: boolean): void {
  const valor = cel.getAttribute(chave);
  const classeAntiga = classesDe(valor).includes(CLASSE_BLOQUEIO);
  if (com ? travadoPorAtributo(valor) && !classeAntiga : !marcada(valor)) return;
  const novo: Record<string, unknown> = { ...(valor ?? {}) };
  const atributos: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(valor?.attributes ?? {})) if (k.toLowerCase() !== ATRIBUTO_BLOQUEIO) atributos[k] = v;
  if (com) atributos[ATRIBUTO_BLOQUEIO] = 'false';
  if (Object.keys(atributos).length) novo.attributes = atributos;
  else delete novo.attributes;
  const classes = classesDe(valor).filter((c) => c !== CLASSE_BLOQUEIO);
  if (classes.length) novo.classes = classes;
  else delete novo.classes;
  if (Object.keys(novo).length) writer.setAttribute(chave, novo, cel);
  else writer.removeAttribute(chave, cel);
}

export type Resultado = 'ok' | 'somente-leitura' | 'sem-ghs' | 'nada';

/** Bloqueia ou desbloqueia as células, num só passo de desfazer. */
export function alternarBloqueio(editor: Editor, celulas: ElementoModel[], bloquear: boolean): Resultado {
  const lista = celulas.filter((c) => ehCelula(c) && c.root?.rootName !== '$graveyard');
  if (!lista.length) return 'nada';
  if (lista.some((c) => somenteLeitura(editor, c.root?.rootName))) return 'somente-leitura';
  const chaves = new Map<ElementoModel, string>();
  if (bloquear) {
    // O GHS do SEI descarta atributos que não conhece; o ghs-unlock do SEI Pro os libera.
    try {
      (globalThis as Qualquer).SeiProGhs?.liberar?.(editor);
    } catch {
      /* segue: o teste do schema decide */
    }
    for (const c of lista) {
      const k = chaveDaCelula(editor, c);
      if (!editor.model.schema.checkAttribute(c, k)) {
        console.warn('[SEIPro/tabela-colunas] bloqueio de célula: o schema não aceita', k, 'na célula');
        return 'sem-ghs';
      }
      chaves.set(c, k);
    }
  }
  editor.model.change((writer: Qualquer) => {
    for (const c of lista) {
      if (bloquear) gravarMarca(writer, c, chaves.get(c) as string, true);
      else for (const k of CHAVES) if (c.hasAttribute(k)) gravarMarca(writer, c, k, false);
    }
  });
  return 'ok';
}

function somenteLeitura(editor: Editor, raiz: string | undefined): boolean {
  if (!raiz || editor.isReadOnly) return true;
  try {
    return !!editor.editing.view.document.getRoot(raiz)?.isReadOnly;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------- o que a ação toca

/** Faixas de um "selecionável" do CK5 (seleção, faixa, posição ou elemento); sem ele, a seleção do documento. */
function faixas(editor: Editor, s: Qualquer): Qualquer[] {
  const alvo = s ?? editor.model.document.selection;
  try {
    if (alvo.is?.('documentSelection') || alvo.is?.('selection')) return Array.from(alvo.getRanges());
    if (alvo.is?.('range')) return [alvo];
    if (alvo.is?.('position')) return [editor.model.createRange(alvo)];
    if (alvo.is?.('node') || alvo.is?.('element')) return [editor.model.createRangeOn(alvo)];
  } catch {
    /* tipo desconhecido */
  }
  return [];
}

function faixaToca(faixa: Qualquer): boolean {
  if (dentroDeBloqueada(faixa.start?.parent) || dentroDeBloqueada(faixa.end?.parent)) return true;
  if (faixa.isCollapsed) return false;
  for (const { item } of faixa.getWalker({ ignoreElementEnd: true })) if (celulaBloqueada(item)) return true;
  return false;
}

/** A ação neste alvo (ou na seleção) mexeria numa célula bloqueada? */
export function tocaBloqueada(editor: Editor, selecionavel?: Qualquer): boolean {
  try {
    return faixas(editor, selecionavel).some(faixaToca);
  } catch {
    return false;
  }
}

function filhos(el: ElementoModel, nome: string): ElementoModel[] {
  return (Array.from(el?.getChildren?.() ?? el?.children ?? []) as ElementoModel[]).filter((n) => n?.name === nome);
}

function celulasSelecionadas(editor: Editor): ElementoModel[] {
  try {
    const tu = editor.plugins.get('TableUtils');
    const sel = editor.model.document.selection;
    const lista = tu.getSelectionAffectedTableCells?.(sel) ?? tu.getSelectedTableCells?.(sel) ?? [];
    return Array.from(lista as Iterable<ElementoModel>);
  } catch {
    return [];
  }
}

/**
 * Células que o comando estrutural apagaria ou fundiria além das da seleção: as das linhas (ou colunas)
 * excluídas e a vizinha de "mesclar com a de cima/baixo/esquerda/direita".
 */
export function celulasAtingidas(editor: Editor, nome: string, comando: Qualquer): ElementoModel[] {
  const linhas = /^removeTableRow$/.test(nome);
  const colunas = /^removeTableColumn$/.test(nome);
  const selecionadas = celulasSelecionadas(editor);
  if (/^mergeTableCell(Up|Down|Left|Right)$/.test(nome)) return [...selecionadas, comando?.value].filter(Boolean);
  if (!linhas && !colunas) return [];
  const tabela = selecionadas[0]?.findAncestor?.('table') ?? selecionadas[0]?.parent?.parent;
  if (!tabela) return [];
  const grade = filhos(tabela, 'tableRow').map((r) => filhos(r, 'tableCell'));
  const caixas = caixasDasCelulas(
    grade.map((l) => l.map((c) => ({ rowspan: Number(c.getAttribute('rowspan') ?? 1) || 1, colspan: Number(c.getAttribute('colspan') ?? 1) || 1 }))),
  );
  const escolhidas = grade.flatMap((l, r) => l.map((c, i) => (selecionadas.includes(c) ? caixas[r][i] : null))).filter(Boolean) as Array<{
    r0: number;
    r1: number;
    c0: number;
    c1: number;
  }>;
  if (!escolhidas.length) return [];
  const de = Math.min(...escolhidas.map((c) => (linhas ? c.r0 : c.c0)));
  const ate = Math.max(...escolhidas.map((c) => (linhas ? c.r1 : c.c1)));
  return grade.flatMap((l, r) =>
    l.filter((_, i) => {
      const cx = caixas[r][i];
      const [a, b] = linhas ? [cx.r0, cx.r1] : [cx.c0, cx.c1];
      return a <= ate && b >= de;
    }),
  );
}

/** Comandos que não mudam o conteúdo da célula (ou que não dependem da seleção). */
const LIVRES =
  /^(undo|redo|selectAll|find|findNext|findPrevious|replace|replaceAll|resizeColumnWidths|temaTabela|insertTableRow(Above|Below)|insertTableColumn(Left|Right)|setTableColumnHeader|setTableRowHeader|selectTableRow|selectTableColumn|table(BorderStyle|BorderColor|BorderWidth|BackgroundColor|Width|Height|Alignment)|sourceEditing|showBlocks|accessibilityHelp)$/;
/** Comandos do SEI que salvam, assinam, mudam a visualização ou comentam: nunca travar. */
const LIVRES_SEI = /salvar|save|assina|imprim|print|visualiz|ampliac|zoom|acessib|atalho|leitor|coment|fullscreen/i;

export function comandoLivre(nome: string): boolean {
  return LIVRES.test(nome) || LIVRES_SEI.test(nome);
}

// ---------------------------------------------------------------- trava

const registrados = new WeakSet<object>();

/**
 * Na tela do editor a tabela fica num widget com `contenteditable="false"` e cada célula é reaberta com
 * `contenteditable="true"`. O GHS põe o `false` da marca por cima; ao tirar a marca (desbloquear ou
 * Ctrl+Z) ele só REMOVE o atributo, e a célula herda o `false` do widget: continuava travada até reabrir.
 * Depois do GHS (prioridade baixa), a célula sem marca volta a `true` (ou `false` se a seção é só leitura).
 * Só na tela: o HTML gravado não muda.
 */
export function registrarVistaEditavel(editor: Editor): void {
  const disp = editor?.editing?.downcastDispatcher;
  if (typeof disp?.on !== 'function') return;
  for (const chave of CHAVES) {
    disp.on(
      `attribute:${chave}:tableCell`,
      (_evt: Qualquer, data: Qualquer, api: Qualquer) => {
        try {
          if (CHAVES.some((k) => marcada(data.item?.getAttribute?.(k)))) return;
          const vista = api.mapper.toViewElement(data.item);
          if (!vista) return;
          api.writer.setAttribute('contenteditable', vista.isReadOnly ? 'false' : 'true', vista);
        } catch (e) {
          console.warn('[SEIPro/tabela-colunas] bloqueio de célula: vista', e);
        }
      },
      { priority: 'low' },
    );
  }
}

/** Liga a trava no editor: comandos e inserção/remoção no model. Uma vez por editor. */
export function registrarBloqueio(editor: Editor, avisar: (texto: string) => void): void {
  if (!editor?.model || registrados.has(editor)) return;
  registrados.add(editor);
  registrarVistaEditavel(editor);
  const recusar = (evt: Qualquer) => {
    evt.stop();
    avisar(AVISO_BLOQUEIO);
  };

  try {
    const nomes: string[] = Array.from(editor.commands?.names?.() ?? []);
    for (const nome of nomes) {
      if (comandoLivre(nome)) continue;
      const comando = editor.commands.get(nome);
      comando?.on?.(
        'execute',
        (evt: Qualquer) => {
          try {
            if (celulasAtingidas(editor, nome, comando).some(celulaBloqueada) || tocaBloqueada(editor)) recusar(evt);
          } catch {
            /* na dúvida, deixa o comando seguir */
          }
        },
        { priority: 'highest' },
      );
    }
  } catch (e) {
    console.warn('[SEIPro/tabela-colunas] bloqueio de célula: comandos', e);
  }

  editor.model.on(
    'insertContent',
    (evt: Qualquer, args: Qualquer[]) => {
      const alvo = args?.[1];
      if (!tocaBloqueada(editor, alvo ?? undefined)) return;
      const inicio = faixas(editor, alvo ?? undefined)[0]?.start;
      if (inicio) evt.return = editor.model.createRange(inicio);
      recusar(evt);
    },
    { priority: 'highest' },
  );
  editor.model.on(
    'deleteContent',
    (evt: Qualquer, args: Qualquer[]) => {
      if (tocaBloqueada(editor, args?.[0] ?? undefined)) recusar(evt);
    },
    { priority: 'highest' },
  );
}

// ---------------------------------------------------------------- botão direito

/** A célula do model sob o elemento do DOM (ou nada). */
function celulaDoDom(editor: Editor, alvo: Element | Node | null): ElementoModel {
  const el = alvo && (alvo.nodeType === 1 ? (alvo as Element) : (alvo as Node).parentElement);
  const td = el?.closest?.('td, th');
  if (!td) return null;
  try {
    const vista = editor.editing.view.domConverter.mapDomToView(td);
    const cel = vista ? editor.editing.mapper.toModelElement(vista) : null;
    return ehCelula(cel) ? cel : null;
  } catch {
    return null;
  }
}

/** Seleção de várias células guardada no botão direito (o clique a trocaria pela célula clicada). */
const guardadas = new WeakMap<object, { celulas: ElementoModel[]; quando: number }>();
const VALIDADE_GUARDADA = 3000;

/**
 * No `mousedown` do botão direito (fase de captura, antes do CKEditor): se a célula clicada faz parte de
 * uma seleção de várias, guarda a seleção e devolve true, para quem chamou dar `preventDefault` (sem isso
 * o navegador move o cursor e o editor reduz a seleção à célula clicada antes do menu abrir).
 */
export function guardarSelecaoDoMenu(editor: Editor, ev: { button?: number; target?: EventTarget | null }, agora: number = Date.now()): boolean {
  if (ev?.button !== 2) return false;
  const cel = celulaDoDom(editor, (ev.target as Node) ?? null);
  if (!cel) return false;
  const sel = celulasSelecionadas(editor);
  if (sel.length < 2 || !sel.includes(cel)) return false;
  guardadas.set(editor, { celulas: sel, quando: agora });
  return true;
}

/** A célula clicada; se ela faz parte de uma seleção de várias células, todas as selecionadas. */
export function celulasDoAlvo(editor: Editor, alvo: Element | null, agora: number = Date.now()): ElementoModel[] {
  const cel = celulaDoDom(editor, alvo);
  if (!cel) return [];
  const sel = celulasSelecionadas(editor);
  if (sel.length > 1 && sel.includes(cel)) return sel;
  const g = guardadas.get(editor);
  if (g && agora - g.quando < VALIDADE_GUARDADA && g.celulas.includes(cel)) {
    const vivas = g.celulas.filter((c) => c.root?.rootName !== '$graveyard');
    if (vivas.length > 1) return vivas;
  }
  return [cel];
}

export interface ItemMenu {
  label: string;
  action: () => void;
}

const rotulo = (verbo: string, n: number) => (n === 1 ? `${verbo} célula` : `${verbo} ${n} células`);

export function itensDoMenu(editor: Editor, alvo: Element | null, avisar: (texto: string) => void): ItemMenu[] {
  const celulas = celulasDoAlvo(editor, alvo);
  if (!celulas.length) return [];
  const travadas = celulas.filter(celulaBloqueada);
  const livres = celulas.filter((c) => !celulaBloqueada(c));
  const agir = (lista: ElementoModel[], bloquear: boolean) => () => {
    const r = alternarBloqueio(editor, lista, bloquear);
    if (r === 'somente-leitura') avisar('Esta parte do documento não pode ser editada.');
    else if (r === 'sem-ghs') avisar('Não foi possível bloquear: o editor deste SEI não aceita a marca na célula.');
  };
  const itens: ItemMenu[] = [];
  if (livres.length) itens.push({ label: rotulo('Bloquear', livres.length), action: agir(livres, true) });
  if (travadas.length) itens.push({ label: rotulo('Desbloquear', travadas.length), action: agir(travadas, false) });
  return itens;
}

// ---------------------------------------------------------------- aparência e aviso (só no editor)

const CADEADO =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512'%3E%3Cpath fill='%23747474' d='M400 224h-24v-72C376 68.2 307.8 0 224 0S72 68.2 72 152v72H48c-26.5 0-48 21.5-48 48v192c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V272c0-26.5-21.5-48-48-48zm-104 0H152v-72c0-39.7 32.3-72 72-72s72 32.3 72 72v72z'/%3E%3C/svg%3E";

const SELETORES = ['td[contenteditable="false"]', 'th[contenteditable="false"]', `td.${CLASSE_BLOQUEIO}`, `th.${CLASSE_BLOQUEIO}`].map(
  (s) => `.ck-editor__editable ${s}`,
);

export const CSS_BLOQUEIO = [
  `${SELETORES.join(', ')} {`,
  '  position: relative; outline: 1px dashed rgba(116,116,116,.7); outline-offset: -3px; cursor: not-allowed; }',
  `${SELETORES.map((s) => `${s}::after`).join(', ')} {`,
  `  content: ""; position: absolute; top: 3px; right: 4px; width: 9px; height: 10px; opacity: .7;`,
  `  background: url("${CADEADO}") no-repeat center / contain; pointer-events: none; }`,
].join('\n');

export function garantirCss(doc: Document): void {
  if (doc.getElementById('seiProCelulaBloqueadaCss')) return;
  const st = doc.createElement('style');
  st.id = 'seiProCelulaBloqueadaCss';
  st.textContent = CSS_BLOQUEIO;
  (doc.head ?? doc.documentElement).append(st);
}

/** Aviso discreto no rodapé da tela, no máximo um a cada 3 s (cada tecla numa célula bloqueada é recusada). */
export function criarAviso(doc: Document, agora: () => number = Date.now): (texto: string) => void {
  let ultimo = -Infinity;
  return (texto: string) => {
    const t = agora();
    if (t - ultimo < 3000) return;
    ultimo = t;
    doc.getElementById('seiProAvisoBloqueio')?.remove();
    const div = doc.createElement('div');
    div.id = 'seiProAvisoBloqueio';
    div.setAttribute('role', 'status');
    div.textContent = texto;
    div.style.cssText =
      'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;max-width:520px;padding:10px 16px;border-radius:6px;background:#333;color:#fff;font:13px sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.3);';
    doc.body?.append(div);
    setTimeout(() => div.remove(), 4500);
  };
}
