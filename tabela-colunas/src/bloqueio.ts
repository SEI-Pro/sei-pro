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
 *   são recusados quando o alvo toca uma célula bloqueada; colar uma tabela numa célula livre também,
 *   quando a área que a colagem sobrescreve (o TableClipboard do CK5) alcança uma bloqueada;
 * - arrastar (mover) um trecho que toca célula bloqueada é recusado no `clipboardInput` do drop: sem isso
 *   o CK5 inseria no destino e a remoção da origem era recusada, e o "mover" virava cópia;
 * - os comandos (negrito, estilo, Enter, propriedades da célula, mesclar, dividir, cabeçalho, excluir linha
 *   ou coluna...) são recusados quando a seleção (ou a `position` que o comando recebeu) toca uma célula
 *   bloqueada, ou quando excluiriam, fundiriam ou cortariam uma. Ficam livres os que não mexem nos dados
 *   (`affectsData === false`: localizar, selecionar...) e poucas exceções: desfazer, salvar, assinar,
 *   largura, tema e posição da tabela, inserir linha ou coluna.
 *
 * Não passam pelos comandos nem pelo `insertContent`/`deleteContent` (e por isso NÃO são travados): o
 * desfazer, e as ferramentas do SEI Pro que gravam direto no model (bordas, tema da Tabela com colunas,
 * "Adicionar Estilo" à tabela).
 *
 * O SEI 5 sem o SEI Pro não tem regra de HTML (htmlSupport) que aceite o atributo: ao abrir o documento,
 * o editor dele o descarta, e quem salvar sem a extensão apaga a marca. Com o SEI Pro, o ghs-unlock
 * reprocessa o conteúdo ao abrir para recuperá-la, mas não o faz em documento com comentários.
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

interface Caixa {
  r0: number;
  r1: number;
  c0: number;
  c1: number;
}
interface Slot {
  cel: ElementoModel;
  cx: Caixa;
}

/** Cada célula da tabela com a caixa que ocupa na grade (linhas e colunas, já com os spans). */
function gradeDe(tabela: ElementoModel): Slot[] {
  const grade = filhos(tabela, 'tableRow').map((r) => filhos(r, 'tableCell'));
  const caixas = caixasDasCelulas(
    grade.map((l) => l.map((c) => ({ rowspan: Number(c.getAttribute('rowspan') ?? 1) || 1, colspan: Number(c.getAttribute('colspan') ?? 1) || 1 }))),
  );
  return grade.flatMap((l, r) => l.map((cel, i) => ({ cel, cx: caixas[r][i] })));
}

const cruza = (a: Caixa, b: Caixa) => a.r0 <= b.r1 && b.r0 <= a.r1 && a.c0 <= b.c1 && b.c0 <= a.c1;

const tabelaDe = (cel: ElementoModel): ElementoModel => cel?.findAncestor?.('table') ?? cel?.parent?.parent;

/** Linhas que excluiria, colunas que excluiria, cabeçalho de linha ou de coluna. */
function porEixo(editor: Editor, nome: string, comando: Qualquer, opcoes: Qualquer): ElementoModel[] {
  const linhas = /^removeTableRow$/.test(nome);
  const colunas = /^removeTableColumn$/.test(nome);
  const cabecalho = /^setTable(Row|Column)Header$/.exec(nome);
  if (!linhas && !colunas && !cabecalho) return [];
  const selecionadas = celulasSelecionadas(editor);
  const tabela = tabelaDe(selecionadas[0]);
  if (!tabela) return [];
  const slots = gradeDe(tabela);
  const escolhidas = slots.filter((s) => selecionadas.includes(s.cel)).map((s) => s.cx);
  if (!escolhidas.length) return [];
  const naLinha = linhas || cabecalho?.[1] === 'Row';
  const ini = (c: Caixa) => (naLinha ? c.r0 : c.c0);
  const fim = (c: Caixa) => (naLinha ? c.r1 : c.c1);
  if (cabecalho) {
    // O CK5 põe o limite do cabeçalho antes da 1ª linha (coluna) da seleção ao tirar, depois da última ao pôr,
    // e divide as células que atravessam esse limite: a parte nova nasce sem a marca.
    if (opcoes?.forceValue !== undefined && opcoes.forceValue === comando?.value) return [];
    const limite = comando?.value ? Math.min(...escolhidas.map(ini)) : Math.max(...escolhidas.map(ini)) + 1;
    if (!limite) return [];
    return slots.filter((s) => ini(s.cx) < limite && fim(s.cx) >= limite).map((s) => s.cel);
  }
  const de = Math.min(...escolhidas.map(ini));
  const ate = Math.max(...escolhidas.map(fim));
  return slots.filter((s) => ini(s.cx) <= ate && fim(s.cx) >= de).map((s) => s.cel);
}

/**
 * Células que o comando apagaria, fundiria ou cortaria além das da seleção: as das linhas (ou colunas)
 * excluídas, a vizinha de "mesclar com a de cima/baixo/esquerda/direita", as que o cabeçalho de linha ou
 * coluna divide e, para excluir ou ordenar a tabela, todas.
 */
export function celulasAtingidas(editor: Editor, nome: string, comando: Qualquer, opcoes?: Qualquer): ElementoModel[] {
  if (/^mergeTableCell(Up|Down|Left|Right)$/.test(nome)) return [...celulasSelecionadas(editor), comando?.value].filter(Boolean);
  if (/^(removeTable|ordenarTabela.*)$/.test(nome)) {
    const tabela = tabelaDe(celulasSelecionadas(editor)[0]);
    return tabela ? gradeDe(tabela).map((s) => s.cel) : [];
  }
  return porEixo(editor, nome, comando, opcoes);
}

/** A tabela, quando o conteúdo colado é só uma tabela (o caso em que o TableClipboard do CK5 assume). */
function tabelaColada(editor: Editor, conteudo: Qualquer): ElementoModel {
  try {
    if (editor.plugins?.has?.('TableClipboard')) {
      const t = editor.plugins.get('TableClipboard').getTableIfOnlyTableInContent?.(conteudo, editor.model);
      if (t !== undefined) return t;
    }
  } catch {
    /* segue pela conferência própria */
  }
  if (conteudo?.is?.('element', 'table')) return conteudo;
  const filhosC = Array.from((conteudo?.getChildren?.() ?? []) as Iterable<ElementoModel>);
  return filhosC.length === 1 && filhosC[0]?.is?.('element', 'table') ? filhosC[0] : null;
}

/**
 * Colar uma tabela com o cursor (ou a seleção de células) numa tabela: o TableClipboard do CK5 troca as
 * células da área de destino pelas coladas, gravando direto pelo writer. Com uma célula só, a área começa
 * nela e tem o tamanho da tabela colada; com várias, é a seleção, ampliada para cobrir os spans. Alguma
 * célula bloqueada nessa área (ou cortada pela borda dela)?
 */
export function colagemDeTabelaToca(editor: Editor, conteudo: Qualquer, alvo?: Qualquer): boolean {
  try {
    if (alvo && !alvo.is?.('documentSelection')) return false;
    const colada = tabelaColada(editor, conteudo);
    if (!colada) return false;
    const selecionadas = celulasSelecionadas(editor);
    const tabela = tabelaDe(selecionadas[0]);
    if (!tabela) return false;
    const slots = gradeDe(tabela);
    const escolhidas = slots.filter((s) => selecionadas.includes(s.cel)).map((s) => s.cx);
    if (!escolhidas.length) return false;
    const area: Caixa = {
      r0: Math.min(...escolhidas.map((c) => c.r0)),
      c0: Math.min(...escolhidas.map((c) => c.c0)),
      r1: Math.max(...escolhidas.map((c) => c.r1)),
      c1: Math.max(...escolhidas.map((c) => c.c1)),
    };
    if (escolhidas.length === 1) {
      const dim = gradeDe(colada).map((s) => s.cx);
      area.r1 = area.r0 + Math.max(1, ...dim.map((c) => c.r1 + 1)) - 1;
      area.c1 = area.c0 + Math.max(1, ...dim.map((c) => c.c1 + 1)) - 1;
      return slots.some((s) => cruza(s.cx, area) && celulaBloqueada(s.cel));
    }
    // Várias células: a área cresce até não cortar nenhuma célula (o CK5 amplia pela mesclagem).
    for (let mudou = true; mudou; ) {
      mudou = false;
      for (const { cx } of slots) {
        if (!cruza(cx, area)) continue;
        const r0 = Math.min(area.r0, cx.r0);
        const c0 = Math.min(area.c0, cx.c0);
        const r1 = Math.max(area.r1, cx.r1);
        const c1 = Math.max(area.c1, cx.c1);
        if (r0 !== area.r0 || c0 !== area.c0 || r1 !== area.r1 || c1 !== area.c1) {
          Object.assign(area, { r0, c0, r1, c1 });
          mudou = true;
        }
      }
    }
    return slots.some((s) => cruza(s.cx, area) && celulaBloqueada(s.cel));
  } catch {
    return false;
  }
}

/**
 * Exceções: comandos que mexem nos dados (`affectsData`) mas não no conteúdo da célula, ou cujo efeito na
 * célula o `insertContent` já confere (substituir). Os que não mexem nos dados são livres sem estar aqui.
 */
const LIVRES =
  /^(undo|redo|replace|replaceAll|resizeColumnWidths|resizeTableWidth|temaTabela|insertTableRow(Above|Below)|insertTableColumn(Left|Right)|table(BorderStyle|BorderColor|BorderWidth|BackgroundColor|Width|Height|Alignment))$/;
/** Comandos do SEI que salvam, assinam, mudam a visualização ou comentam: nunca travar. */
const LIVRES_SEI = /salvar|save|assina|imprim|print|visualiz|ampliac|zoom|acessib|atalho|leitor|coment|fullscreen/i;

export function comandoLivre(nome: string, comando?: Qualquer): boolean {
  return comando?.affectsData === false || LIVRES.test(nome) || LIVRES_SEI.test(nome);
}

// ---------------------------------------------------------------- trava

const registrados = new WeakSet<object>();

/**
 * Classe que o SEI Pro põe só na tela (`td`/`th` do editor) da célula marcada: é ela que desenha o contorno
 * e o cadeado. O `contenteditable="false"` não serve de seletor: o próprio CK5 o põe nas células das seções
 * somente leitura (Cabeçalho, Título, Rodapé), que ninguém bloqueou.
 */
export const CLASSE_VISTA = 'seiProCelulaBloqueada';

const marcadaNoModel = (cel: ElementoModel): boolean => CHAVES.some((k) => marcada(cel?.getAttribute?.(k)));

/**
 * Na tela do editor a tabela fica num widget com `contenteditable="false"` e cada célula é reaberta com
 * `contenteditable="true"`. O GHS põe o `false` da marca por cima; ao tirar a marca (desbloquear ou
 * Ctrl+Z) ele só REMOVE o atributo, e a célula herda o `false` do widget: continuava travada até reabrir.
 * Depois do GHS (prioridade baixa), a célula marcada ganha a classe da tela; a sem marca a perde e volta a
 * `true` (ou `false` se a seção é só leitura). Só na tela: o HTML gravado não muda.
 */
export function registrarVistaEditavel(editor: Editor): void {
  const disp = editor?.editing?.downcastDispatcher;
  if (typeof disp?.on !== 'function') return;
  for (const chave of CHAVES) {
    disp.on(
      `attribute:${chave}:tableCell`,
      (_evt: Qualquer, data: Qualquer, api: Qualquer) => {
        try {
          const vista = api.mapper.toViewElement(data.item);
          if (!vista) return;
          if (marcadaNoModel(data.item)) {
            api.writer.addClass(CLASSE_VISTA, vista);
            return;
          }
          api.writer.removeClass(CLASSE_VISTA, vista);
          api.writer.setAttribute('contenteditable', vista.isReadOnly ? 'false' : 'true', vista);
        } catch (e) {
          console.warn('[SEIPro/tabela-colunas] bloqueio de célula: vista', e);
        }
      },
      { priority: 'low' },
    );
  }
  marcarVistaAtual(editor);
}

/** As células já na tela quando o conversor foi registrado (o documento abriu antes): só a classe da tela. */
export function marcarVistaAtual(editor: Editor): void {
  if (typeof editor?.model?.document?.getRoots !== 'function' || typeof editor?.editing?.view?.change !== 'function') return;
  try {
    const marcadas: ElementoModel[] = [];
    for (const raiz of Array.from(editor.model.document.getRoots() as Iterable<ElementoModel>)) {
      for (const item of editor.model.createRangeIn(raiz).getItems()) if (celulaBloqueada(item)) marcadas.push(item);
    }
    if (!marcadas.length) return;
    editor.editing.view.change((w: Qualquer) => {
      for (const c of marcadas) {
        const vista = editor.editing.mapper.toViewElement(c);
        if (vista) w.addClass(CLASSE_VISTA, vista);
      }
    });
  } catch (e) {
    console.warn('[SEIPro/tabela-colunas] bloqueio de célula: marcar a tela', e);
  }
}

/** `options.position` do comando (inserir parágrafo antes/depois da tabela): vale ela, não a seleção. */
function posicaoDoComando(opcoes: Qualquer): Qualquer {
  const p = opcoes?.position;
  return p?.is?.('position') ? p : undefined;
}

/**
 * Arrastar (mover) um trecho que toca célula bloqueada: recusa no `clipboardInput` do drop, antes do
 * DragDrop do CK5. Sem isso ele inseria no destino e a remoção da origem (deleteContent) era recusada: o
 * mover virava cópia. Soltar DENTRO de uma bloqueada já é recusado pelo insertContent.
 */
function registrarArrasto(editor: Editor, recusar: (evt: Qualquer) => void): void {
  const doc = editor?.editing?.view?.document;
  if (typeof doc?.on !== 'function') return;
  doc.on(
    'clipboardInput',
    (evt: Qualquer, data: Qualquer) => {
      try {
        if (data?.method !== 'drop' || !editor.plugins?.has?.('DragDrop')) return;
        const dd = editor.plugins.get('DragDrop');
        const arrastada = dd?._draggedRange;
        if (!arrastada) return;
        // Arrasto vindo de outro lugar (outra aba, outro editor): o DragDrop também o ignora.
        const uid = data.dataTransfer?.getData?.('application/ckeditor5-dragging-uid');
        if (dd._draggingUid && uid !== dd._draggingUid) return;
        const faixa = typeof arrastada.toRange === 'function' ? arrastada.toRange() : arrastada;
        if (!tocaBloqueada(editor, faixa)) return;
        recusar(evt);
        try {
          dd._finalizeDragging?.(false);
        } catch {
          /* o dragend limpa */
        }
      } catch {
        /* na dúvida, deixa o CK5 seguir (a origem continua protegida pelo deleteContent) */
      }
    },
    { priority: 'highest' },
  );
}

/** Liga a trava no editor: comandos, inserção/remoção no model e arrastar. Uma vez por editor. */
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
      const comando = editor.commands.get(nome);
      if (comandoLivre(nome, comando)) continue;
      comando?.on?.(
        'execute',
        (evt: Qualquer, args: Qualquer[]) => {
          try {
            const opcoes = args?.[0];
            if (celulasAtingidas(editor, nome, comando, opcoes).some(celulaBloqueada) || tocaBloqueada(editor, posicaoDoComando(opcoes))) recusar(evt);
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
      if (!tocaBloqueada(editor, alvo ?? undefined) && !colagemDeTabelaToca(editor, args?.[0], alvo ?? undefined)) return;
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
  registrarArrasto(editor, recusar);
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
  // Seção somente leitura (Cabeçalho, Título, Rodapé) ou documento só leitura: não há o que oferecer.
  if (celulas.some((c) => somenteLeitura(editor, c.root?.rootName))) return [];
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

// Só a classe da tela (ver CLASSE_VISTA): nem o contenteditable do CK5, nem a classe antiga gravada no HTML.
const SELETORES = [`td.${CLASSE_VISTA}`, `th.${CLASSE_VISTA}`].map((s) => `.ck-editor__editable ${s}`);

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
