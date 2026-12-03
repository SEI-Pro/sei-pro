/**
 * Bloquear célula (src/bloqueio.ts) com um model falso: nós com pai, posições, faixas, seleção, comandos
 * com `on('execute')` e o `on` do model (insertContent/deleteContent), como no CKEditor 5.
 */

import { parseHTML } from 'linkedom';
import {
  alternarBloqueio,
  CLASSE_BLOQUEIO,
  CLASSE_VISTA,
  celulaBloqueada,
  colagemDeTabelaToca,
  comandoLivre,
  criarAviso,
  CSS_BLOQUEIO,
  itensDoMenu,
  guardarSelecaoDoMenu,
  marcarVistaAtual,
  celulasDoAlvo,
  registrarBloqueio,
  registrarVistaEditavel,
  tocaBloqueada,
} from '../src/bloqueio';
import { sujeiraDaTabela } from '../src/editor';

type Ok = (cond: unknown, nome: string, extra?: unknown) => void;

interface No {
  name: string;
  attrs: Map<string, unknown>;
  children: No[];
  parent?: No;
  root: { rootName: string };
  is(tipo: string, nome?: string): boolean;
  getAttribute(k: string): unknown;
  hasAttribute(k: string): boolean;
  getAttributeKeys(): IterableIterator<string>;
  getChildren(): No[];
  findAncestor(nome: string): No | null;
}

function no(name: string, attrs: Record<string, unknown> = {}, children: No[] = [], raiz = 'main'): No {
  const n: No = {
    name,
    attrs: new Map(Object.entries(attrs)),
    children,
    root: { rootName: raiz },
    is: (tipo, nome) => (tipo === 'element' || tipo === 'node') && (!nome || nome === name),
    getAttribute: (k) => n.attrs.get(k),
    hasAttribute: (k) => n.attrs.has(k),
    getAttributeKeys: () => n.attrs.keys(),
    getChildren: () => n.children,
    findAncestor: (nome) => {
      for (let p = n.parent; p; p = p.parent) if (p.name === nome) return p;
      return null;
    },
  };
  for (const c of children) c.parent = n;
  return n;
}

function* andar(n: No): Generator<{ item: No }> {
  yield { item: n };
  for (const c of n.children) yield* andar(c);
}

const posicao = (parent: No) => ({ parent, is: (t: string) => t === 'position' });
const faixaEm = (p: No) => ({ start: posicao(p), end: posicao(p), isCollapsed: true, is: (t: string) => t === 'range', getWalker: () => [][Symbol.iterator]() });
const faixaSobre = (n: No) => ({
  start: posicao(n.parent as No),
  end: posicao(n.parent as No),
  isCollapsed: false,
  is: (t: string) => t === 'range',
  getWalker: () => andar(n),
});

/** Tabela 2x3: cada célula com um parágrafo; [linha][coluna]. */
function tabela(attrsCelula: (r: number, c: number) => Record<string, unknown> = () => ({}), raiz = 'main') {
  const celulas: No[][] = [];
  const linhas = [0, 1].map((r) => {
    celulas[r] = [0, 1, 2].map((c) => no('tableCell', attrsCelula(r, c), [no('paragraph', { alignment: 'center' }, [], raiz)], raiz));
    return no('tableRow', {}, celulas[r], raiz);
  });
  const t = no('table', {}, linhas, raiz);
  no('$root', {}, [t], raiz);
  return { t, celulas };
}

/** Tabela de linhas livres (com rowspan/colspan nos atributos): [linha][índice na linha]. */
function tabelaLivre(linhas: Array<Array<Record<string, unknown>>>, nome = 'table') {
  const celulas = linhas.map((l) => l.map((a) => no('tableCell', a, [no('paragraph')])));
  const t = no(nome, {}, celulas.map((l) => no('tableRow', {}, l)));
  no('$root', {}, [t]);
  return { t, celulas };
}

const TRAVA = { htmlTdAttributes: { attributes: { contenteditable: 'false' } } };

function editorFalso(opcoes: { schema?: boolean; somenteLeitura?: boolean; plugins?: Record<string, unknown> } = {}) {
  let faixas: unknown[] = [];
  let selecionadas: No[] = [];
  let mudancas = 0;
  const ouvintes: Record<string, Array<(evt: unknown, args: unknown[]) => void>> = {};
  const writer = {
    setAttribute: (k: string, v: unknown, n: No) => n.attrs.set(k, v),
    removeAttribute: (k: string, n: No) => n.attrs.delete(k),
  };
  type Ouvinte = (evt: unknown, args: unknown[]) => void;
  const comandos: Record<string, { value?: unknown; affectsData?: boolean; ouvintes: Ouvinte[]; on(n: string, f: Ouvinte): void }> = {};
  const nomes = ['bold', 'enter', 'removeTableRow', 'removeTableColumn', 'mergeTableCellRight', 'salvar', 'undo', 'insertTableRowBelow', 'tableCellBackgroundColor'];
  nomes.push('insertParagraph', 'setTableRowHeader', 'setTableColumnHeader', 'selectTableRow', 'find', 'removeTable');
  for (const nome of nomes) {
    const c = {
      affectsData: nome === 'selectTableRow' || nome === 'find' ? false : true,
      ouvintes: [] as Ouvinte[],
      on(_n: string, f: Ouvinte) {
        c.ouvintes.push(f);
      },
    };
    comandos[nome] = c;
  }
  const ouvintesVista: Record<string, Array<(evt: unknown, data: unknown) => void>> = {};
  const disparar = (lista: Array<(evt: unknown, args: unknown[]) => void> | undefined, args: unknown[] = []) => {
    const evt = { parado: false, return: undefined as unknown, stop() {
      evt.parado = true;
    } };
    for (const f of lista ?? []) {
      if (evt.parado) break;
      f(evt, args);
    }
    return evt;
  };
  const editor = {
    isReadOnly: false,
    get mudancas() {
      return mudancas;
    },
    selecionar(f: unknown[], celulas: No[] = []) {
      faixas = f;
      selecionadas = celulas;
    },
    executar: (nome: string, opcoes?: unknown) => disparar(comandos[nome].ouvintes, opcoes === undefined ? [] : [opcoes]),
    inserir: (alvo?: unknown, conteudo: unknown = 'texto') => disparar(ouvintes.insertContent, [conteudo, alvo]),
    soltar: (data: unknown) => disparar(ouvintesVista.clipboardInput as never, data as never),
    apagar: (alvo?: unknown) => disparar(ouvintes.deleteContent, [alvo]),
    comandos,
    commands: { names: () => Object.keys(comandos)[Symbol.iterator](), get: (n: string) => comandos[n] },
    plugins: {
      has: (n: string) => n === 'TableUtils' || !!opcoes.plugins?.[n],
      get: (n: string) => opcoes.plugins?.[n] ?? { getSelectionAffectedTableCells: () => selecionadas },
    },
    editing: {
      view: {
        document: {
          getRoot: () => ({ isReadOnly: !!opcoes.somenteLeitura }),
          on: (nome: string, f: (evt: unknown, data: unknown) => void) => {
            ouvintesVista[nome] ??= [];
            ouvintesVista[nome].push(f);
          },
        },
        domConverter: { mapDomToView: (el: { __modelo?: No }) => (el.__modelo ? { modelo: el.__modelo } : null) },
      },
      mapper: { toViewElement: () => ({ name: 'td' }), toModelElement: (v: { modelo: No }) => v.modelo },
    },
    conversion: {},
    model: {
      schema: { checkAttribute: () => opcoes.schema !== false },
      document: {
        selection: { is: (t: string) => t === 'documentSelection', getRanges: () => faixas[Symbol.iterator]() },
      },
      createRange: (p: { parent: No }) => faixaEm(p.parent),
      createRangeOn: (n: No) => faixaSobre(n),
      on: (nome: string, f: (evt: unknown, args: unknown[]) => void) => {
        ouvintes[nome] ??= [];
        ouvintes[nome].push(f);
      },
      change: (fn: (w: typeof writer) => void) => {
        mudancas++;
        fn(writer);
      },
    },
  };
  return editor;
}

const igual = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export function verificarBloqueio(ok: Ok): void {
  // ---------------------------------------------------------------- marcar e desmarcar
  {
    const { celulas } = tabela((r, c) => (r === 0 && c === 0 ? { htmlTdAttributes: { styles: { color: 'red' }, classes: ['outra'] } } : {}));
    const ed = editorFalso();
    const [a, b] = celulas[0];
    ok(alternarBloqueio(ed, [a, b], true) === 'ok', 'bloquear: ok');
    ok(ed.mudancas === 1, 'bloquear: um so passo de desfazer');
    ok(igual(a.getAttribute('htmlTdAttributes'), { styles: { color: 'red' }, classes: ['outra'], attributes: { contenteditable: 'false' } }), 'bloquear: mantem estilos e classes da celula', a.getAttribute('htmlTdAttributes'));
    ok(igual(b.getAttribute('htmlTdAttributes'), { attributes: { contenteditable: 'false' } }), 'bloquear: celula sem atributos ganha so contenteditable=false');
    ok(celulaBloqueada(a) && celulaBloqueada(b) && !celulaBloqueada(celulas[0][2]), 'celulaBloqueada');
    ok(!celulaBloqueada(a.children[0]), 'paragrafo nao e celula');
    alternarBloqueio(ed, [a, b], false);
    ok(igual(a.getAttribute('htmlTdAttributes'), { styles: { color: 'red' }, classes: ['outra'] }), 'desbloquear: devolve o que havia', a.getAttribute('htmlTdAttributes'));
    ok(!b.hasAttribute('htmlTdAttributes'), 'desbloquear: atributo vazio sai');
  }
  {
    // Cabeçalho (th) que já tem htmlThAttributes: a marca vai nele; desbloquear tira de qualquer uma das chaves.
    const { celulas } = tabela((r) => (r === 0 ? { htmlThAttributes: { styles: { color: 'blue' } } } : {}));
    const ed = editorFalso();
    alternarBloqueio(ed, [celulas[0][1]], true);
    ok(igual(celulas[0][1].getAttribute('htmlThAttributes'), { styles: { color: 'blue' }, attributes: { contenteditable: 'false' } }), 'th: marca no htmlThAttributes');
    ok(!celulas[0][1].hasAttribute('htmlTdAttributes'), 'th: nao cria htmlTdAttributes');
    alternarBloqueio(ed, [celulas[0][1]], false);
    ok(!celulaBloqueada(celulas[0][1]), 'th: desbloqueia');
  }
  {
    // Marca vinda do documento (SEI 4, outro editor) e a classe da primeira versão.
    const { celulas } = tabela((r, c) =>
      r === 0 && c === 0
        ? { htmlTdAttributes: { attributes: { contentEditable: 'FALSE', title: 'x' } } }
        : r === 0 && c === 1
          ? { htmlTdAttributes: { classes: ['outra', CLASSE_BLOQUEIO] } }
          : r === 0 && c === 2
            ? { htmlTdAttributes: { attributes: { contenteditable: 'true' } } }
            : {},
    );
    const ed = editorFalso();
    const [a, b, c] = celulas[0];
    ok(celulaBloqueada(a) && celulaBloqueada(b) && !celulaBloqueada(c), 'reconhece contentEditable=FALSE e a classe antiga; true nao trava');
    alternarBloqueio(ed, [b], true);
    ok(igual(b.getAttribute('htmlTdAttributes'), { classes: ['outra'], attributes: { contenteditable: 'false' } }), 'bloquear a da classe antiga: troca pela marca nova', b.getAttribute('htmlTdAttributes'));
    alternarBloqueio(ed, [c], true);
    ok(igual(c.getAttribute('htmlTdAttributes'), { attributes: { contenteditable: 'false' } }), 'contenteditable=true vira false');
    alternarBloqueio(ed, [a, b], false);
    ok(igual(a.getAttribute('htmlTdAttributes'), { attributes: { title: 'x' } }), 'desbloquear: tira so o contenteditable', a.getAttribute('htmlTdAttributes'));
    ok(igual(b.getAttribute('htmlTdAttributes'), { classes: ['outra'] }), 'desbloquear: sobra a outra classe');
    ok(!celulaBloqueada(a) && !celulaBloqueada(b), 'desbloqueadas');
  }
  {
    const { celulas } = tabela();
    const ro = editorFalso({ somenteLeitura: true });
    ok(alternarBloqueio(ro, [celulas[0][0]], true) === 'somente-leitura' && ro.mudancas === 0, 'secao somente leitura: recusa sem mudar');
    let liberou = 0;
    (globalThis as { SeiProGhs?: unknown }).SeiProGhs = { liberar: () => liberou++ };
    const semGhs = editorFalso({ schema: false });
    ok(alternarBloqueio(semGhs, [celulas[0][0]], true) === 'sem-ghs' && semGhs.mudancas === 0, 'schema recusa a chave: sem-ghs, nada muda');
    ok(liberou === 1, 'pede ao ghs-unlock para liberar antes');
    delete (globalThis as { SeiProGhs?: unknown }).SeiProGhs;
    ok(alternarBloqueio(ro, [], true) === 'nada', 'sem celulas: nada');
  }

  {
    // Tela do editor: ao tirar a marca, a célula volta a contenteditable=true (o widget da tabela é false).
    const ouv: Record<string, (evt: unknown, data: unknown, api: unknown) => void> = {};
    const prioridades: unknown[] = [];
    const ed = {
      editing: {
        downcastDispatcher: {
          on: (n: string, f: (evt: unknown, data: unknown, api: unknown) => void, o: { priority?: unknown }) => {
            ouv[n] = f;
            prioridades.push(o?.priority);
          },
        },
      },
    };
    registrarVistaEditavel(ed);
    ok(!!ouv['attribute:htmlTdAttributes:tableCell'] && !!ouv['attribute:htmlThAttributes:tableCell'], 'vista: ouve td e th');
    ok(prioridades.every((p) => p === 'low'), 'vista: depois do GHS');
    const { celulas } = tabela((r, c) => (r === 0 && c === 0 ? { htmlTdAttributes: { attributes: { contenteditable: 'false' } } } : {}));
    const gravados: Array<[string, string, unknown]> = [];
    const classes: Array<[string, string, unknown]> = [];
    const api = (vista: unknown) => ({
      mapper: { toViewElement: () => vista },
      writer: {
        setAttribute: (k: string, v: string, el: unknown) => gravados.push([k, v, el]),
        addClass: (c: string, el: unknown) => classes.push(['+', c, el]),
        removeClass: (c: string, el: unknown) => classes.push(['-', c, el]),
      },
    });
    const vista = { isReadOnly: false };
    ouv['attribute:htmlTdAttributes:tableCell']({}, { item: celulas[0][0] }, api(vista));
    ok(gravados.length === 0, 'vista: celula ainda marcada fica como o GHS deixou');
    ok(igual(classes[0]?.slice(0, 2), ['+', CLASSE_VISTA]) && classes[0]?.[2] === vista, 'vista: celula marcada ganha a classe da tela', classes);
    ouv['attribute:htmlTdAttributes:tableCell']({}, { item: celulas[0][1] }, api(vista));
    ok(igual(gravados[0]?.slice(0, 2), ['contenteditable', 'true']) && gravados[0]?.[2] === vista, 'vista: desbloqueada volta a editavel');
    ok(igual(classes[1]?.slice(0, 2), ['-', CLASSE_VISTA]), 'vista: desbloqueada perde a classe da tela');
    ouv['attribute:htmlTdAttributes:tableCell']({}, { item: celulas[0][1] }, api({ isReadOnly: true }));
    ok(gravados[1]?.[1] === 'false', 'vista: secao so leitura continua false');
    ok(classes.filter((c) => c[0] === '+').length === 1, 'vista: secao so leitura sem marca nao ganha a classe (nem o cadeado)');
    registrarVistaEditavel({});
    ok(true, 'vista: editor sem dispatcher nao quebra');
  }

  // ---------------------------------------------------------------- o que toca a célula bloqueada
  {
    const { t, celulas } = tabela((r, c) => (r === 0 && c === 0 ? { htmlTdAttributes: { attributes: { contenteditable: 'false' } } } : {}));
    const ed = editorFalso();
    const pTravado = celulas[0][0].children[0];
    const pLivre = celulas[0][1].children[0];
    ed.selecionar([faixaEm(pTravado)]);
    ok(tocaBloqueada(ed), 'cursor dentro da celula bloqueada');
    ed.selecionar([faixaEm(pLivre)]);
    ok(!tocaBloqueada(ed), 'cursor em celula livre');
    ok(tocaBloqueada(ed, faixaSobre(t)), 'faixa sobre a tabela inteira toca');
    ok(!tocaBloqueada(ed, faixaSobre(celulas[1][2])), 'faixa sobre outra celula nao toca');
    ok(tocaBloqueada(ed, posicao(pTravado)), 'posicao dentro da bloqueada');
    ok(tocaBloqueada(ed, celulas[0][0]), 'elemento: a propria celula');
    // Tabela dentro de uma célula bloqueada: tudo dentro fica travado.
    const interna = no('tableCell', {}, [no('paragraph')]);
    const tabInterna = no('table', {}, [no('tableRow', {}, [interna])]);
    celulas[0][0].children.push(tabInterna);
    tabInterna.parent = celulas[0][0];
    ok(tocaBloqueada(ed, posicao(interna.children[0])), 'tabela dentro da celula bloqueada tambem trava');
  }

  // ---------------------------------------------------------------- trava: model e comandos
  {
    const { celulas } = tabela((r, c) => (r === 0 && c === 0 ? { htmlTdAttributes: { attributes: { contenteditable: 'false' } } } : {}));
    const ed = editorFalso();
    const avisos: string[] = [];
    registrarBloqueio(ed, (t) => avisos.push(t));
    registrarBloqueio(ed, (t) => avisos.push(t));
    const pTravado = celulas[0][0].children[0];
    const pLivre = celulas[1][1].children[0];

    ed.selecionar([faixaEm(pTravado)], [celulas[0][0]]);
    const ins = ed.inserir();
    ok(ins.parado, 'digitar/colar na bloqueada: insertContent parado');
    ok(ins.return && (ins.return as { start: { parent: No } }).start.parent === pTravado, 'insertContent devolve faixa vazia no lugar');
    ok(ed.apagar().parado, 'apagar na bloqueada: deleteContent parado');
    ok(ed.executar('bold').parado, 'negrito na bloqueada: parado');
    ok(ed.executar('enter').parado, 'Enter na bloqueada: parado');
    ok(ed.executar('tableCellBackgroundColor').parado, 'propriedade da celula bloqueada: parado');
    ok(ed.comandos.salvar.ouvintes.length === 0 && ed.comandos.undo.ouvintes.length === 0, 'Salvar e Desfazer nunca sao vigiados');
    ok(!ed.executar('insertTableRowBelow').parado, 'inserir linha: livre');
    ok(avisos.length === 5, 'um aviso por recusa (o limite de tempo fica no criarAviso); registro nao duplica', avisos.length);

    ed.selecionar([faixaEm(pLivre)], [celulas[1][1]]);
    ok(!ed.inserir().parado && !ed.apagar().parado && !ed.executar('bold').parado, 'celula livre: tudo passa');
    ok(ed.inserir(posicao(pTravado)).parado, 'insertContent com alvo explicito na bloqueada (soltar, substituir)');

    // Estrutura: o cursor está numa célula livre, mas a linha/coluna excluída tem a bloqueada.
    ed.selecionar([faixaEm(celulas[0][2].children[0])], [celulas[0][2]]);
    ok(ed.executar('removeTableRow').parado, 'excluir a linha que tem a bloqueada: parado');
    ok(!ed.executar('removeTableColumn').parado, 'excluir outra coluna: livre');
    ed.selecionar([faixaEm(celulas[1][0].children[0])], [celulas[1][0]]);
    ok(ed.executar('removeTableColumn').parado, 'excluir a coluna que tem a bloqueada: parado');
    ok(!ed.executar('removeTableRow').parado, 'excluir outra linha: livre');
    ed.comandos.mergeTableCellRight.value = celulas[0][0];
    ed.selecionar([faixaEm(pLivre)], [celulas[1][1]]);
    ok(ed.executar('mergeTableCellRight').parado, 'mesclar com a bloqueada: parado');
  }
  {
    ok(comandoLivre('salvar') && comandoLivre('assinarDocumento') && comandoLivre('comentario') && comandoLivre('resizeColumnWidths'), 'comandos livres');
    ok(!comandoLivre('bold') && !comandoLivre('estilo') && !comandoLivre('mergeTableCells') && !comandoLivre('insertTable'), 'comandos vigiados');
    ok(comandoLivre('qualquerUm', { affectsData: false }) && comandoLivre('find', { affectsData: false }), 'affectsData false: livre sem estar na lista');
    ok(!comandoLivre('selectAll') && !comandoLivre('bold', { affectsData: true }), 'fora da lista e mexendo nos dados: vigiado');
    ok(!comandoLivre('setTableRowHeader') && !comandoLivre('setTableColumnHeader'), 'cabecalho de linha/coluna: vigiado (divide celula mesclada)');
    const ed = editorFalso();
    registrarBloqueio(ed, () => {});
    ok(ed.comandos.selectTableRow.ouvintes.length === 0 && ed.comandos.find.ouvintes.length === 0, 'comandos com affectsData false nao ganham ouvinte');
    ok(ed.comandos.setTableRowHeader.ouvintes.length === 1 && ed.comandos.insertParagraph.ouvintes.length === 1, 'cabecalho e inserir paragrafo ganham ouvinte');
  }

  // ---------------------------------------------------------------- colar tabela numa tabela (TableClipboard)
  {
    // [0][2] bloqueada; o cursor em célula livre não basta: o CK5 sobrescreve a área do tamanho da colada.
    const { celulas } = tabela((r, c) => (r === 0 && c === 2 ? TRAVA : {}));
    const ed = editorFalso();
    const avisos: string[] = [];
    registrarBloqueio(ed, (t) => avisos.push(t));
    const colar = (linhas: number, colunas: number) => tabelaLivre(Array.from({ length: linhas }, () => Array.from({ length: colunas }, () => ({})))).t;
    const sel = ed.model.document.selection;
    ed.selecionar([faixaEm(celulas[0][0].children[0])], [celulas[0][0]]);
    ok(!colagemDeTabelaToca(ed, colar(2, 2), undefined), 'colar 2x2 a partir de [0][0]: nao alcanca a bloqueada');
    ok(colagemDeTabelaToca(ed, colar(1, 3), undefined), 'colar 1x3 a partir de [0][0]: alcanca [0][2]');
    ok(colagemDeTabelaToca(ed, colar(1, 3), sel), 'com a selecao do documento como alvo tambem');
    ok(!colagemDeTabelaToca(ed, colar(1, 3), faixaEm(celulas[0][0].children[0])), 'alvo explicito (nao e a selecao): o CK5 nao faz a troca de celulas');
    ok(!colagemDeTabelaToca(ed, 'texto', undefined), 'conteudo que nao e tabela: nada');
    const frag = no('$documentFragment', {}, [colar(1, 3)]);
    ok(colagemDeTabelaToca(ed, frag, undefined), 'fragmento so com a tabela: alcanca');
    const misto = no('$documentFragment', {}, [no('paragraph'), colar(1, 3)]);
    ok(!colagemDeTabelaToca(ed, misto, undefined), 'fragmento com texto e tabela: o CK5 insere normal (o insertContent comum confere)');
    ok(ed.inserir(undefined, colar(1, 3)).parado && avisos.length === 1, 'insertContent recusa a colagem que sobrescreveria a bloqueada');
    ok(!ed.inserir(undefined, colar(2, 2)).parado, 'insertContent deixa a colagem que nao alcanca');
    ed.selecionar([faixaEm(celulas[1][1].children[0])], [celulas[1][1]]);
    ok(!colagemDeTabelaToca(ed, colar(3, 2), undefined), 'colar alem do fim da tabela (o CK5 cria linhas/colunas): so livres');
    // Várias células selecionadas: a área é a seleção (ampliada pela mesclagem).
    ed.selecionar([], [celulas[1][1], celulas[1][2]]);
    ok(!colagemDeTabelaToca(ed, colar(1, 1), undefined), 'selecao de varias livres: nao toca');
    ed.selecionar([], [celulas[0][1], celulas[1][1]]);
    ok(!colagemDeTabelaToca(ed, colar(5, 5), undefined), 'selecao de varias: a area e a selecao, nao o tamanho colado');
    ed.selecionar([], [celulas[0][1], celulas[0][2]]);
    ok(colagemDeTabelaToca(ed, colar(1, 1), undefined), 'selecao com a bloqueada: toca');
  }
  {
    // Célula bloqueada com rowspan atravessando a área: o CK5 a cortaria.
    const { celulas } = tabelaLivre([[{}, { ...TRAVA, rowspan: 2 }, {}], [{}, {}]]);
    const ed = editorFalso();
    ed.selecionar([faixaEm(celulas[1][0].children[0])], [celulas[1][0]]);
    ok(colagemDeTabelaToca(ed, tabelaLivre([[{}, {}]]).t, undefined), 'colar 1x2 em [1][0]: corta a bloqueada com rowspan');
    ok(!colagemDeTabelaToca(ed, tabelaLivre([[{}]]).t, undefined), 'colar 1x1 em [1][0]: nao corta');
    ed.selecionar([], [celulas[1][0], celulas[1][1]]);
    ok(colagemDeTabelaToca(ed, tabelaLivre([[{}]]).t, undefined), 'selecao de varias ampliada pela mesclagem: alcanca a bloqueada');
  }

  // ---------------------------------------------------------------- inserir parágrafo junto à tabela
  {
    const { t, celulas } = tabela((r, c) => (r === 0 && c === 0 ? TRAVA : {}));
    const ed = editorFalso();
    registrarBloqueio(ed, () => {});
    ed.selecionar([faixaSobre(t)]); // a tabela inteira (widget) selecionada
    ok(!ed.executar('insertParagraph', { position: posicao(t.parent as No) }).parado, 'inserir paragrafo antes/depois da tabela: livre (vale a position, nao a selecao)');
    ok(ed.executar('insertParagraph', { position: posicao(celulas[0][0].children[0]) }).parado, 'inserir paragrafo dentro da bloqueada: parado');
    ok(ed.executar('insertParagraph').parado, 'sem position: vale a selecao (que toca a bloqueada)');
    ok(ed.executar('removeTable').parado, 'excluir a tabela pela selecao: parado');
    ed.selecionar([faixaEm(celulas[1][2].children[0])], [celulas[1][2]]);
    ok(ed.executar('removeTable').parado, 'excluir a tabela com o cursor em celula livre: parado (a tabela tem a bloqueada)');
  }

  // ---------------------------------------------------------------- cabeçalho de linha/coluna corta mesclada
  {
    // Linha: B (bloqueada) ocupa as linhas 0 e 1; pôr a linha 0 como cabeçalho a dividiria.
    const { celulas } = tabelaLivre([[{}, { ...TRAVA, rowspan: 2 }, {}], [{}, {}]]);
    const ed = editorFalso();
    registrarBloqueio(ed, () => {});
    ed.selecionar([faixaEm(celulas[0][0].children[0])], [celulas[0][0]]);
    ok(ed.executar('setTableRowHeader').parado, 'cabecalho na linha 0: divide a bloqueada com rowspan, parado');
    ed.comandos.setTableRowHeader.value = true; // a linha 0 já é cabeçalho: tirar põe o limite em 0
    ok(!ed.executar('setTableRowHeader').parado, 'tirar o cabecalho da linha 0: nao divide nada');
    ed.comandos.setTableRowHeader.value = false;
    ok(!ed.executar('setTableRowHeader', { forceValue: false }).parado, 'forceValue igual ao valor: nada a fazer');
    ed.selecionar([faixaEm(celulas[1][0].children[0])], [celulas[1][0]]);
    ok(!ed.executar('setTableRowHeader').parado, 'cabecalho ate a linha 1: o limite fica depois da mesclada, livre');
    ed.selecionar([faixaEm(celulas[0][1].children[0])], [celulas[0][1]]);
    ok(ed.executar('setTableRowHeader').parado, 'cursor na bloqueada: parado como qualquer comando');
  }
  {
    // Coluna: A (bloqueada) ocupa as colunas 0 e 1.
    const { celulas } = tabelaLivre([[{ ...TRAVA, colspan: 2 }, {}], [{}, {}, {}]]);
    const ed = editorFalso();
    registrarBloqueio(ed, () => {});
    ed.selecionar([faixaEm(celulas[1][0].children[0])], [celulas[1][0]]);
    ok(ed.executar('setTableColumnHeader').parado, 'cabecalho na coluna 0: divide a bloqueada com colspan, parado');
    ed.selecionar([faixaEm(celulas[1][2].children[0])], [celulas[1][2]]);
    ok(!ed.executar('setTableColumnHeader').parado, 'cabecalho ate a coluna 2: livre');
    ed.comandos.setTableColumnHeader.value = true;
    ed.selecionar([faixaEm(celulas[1][1].children[0])], [celulas[1][1]]);
    ok(ed.executar('setTableColumnHeader').parado, 'tirar o cabecalho a partir da coluna 1: divide a bloqueada, parado');
  }

  // ---------------------------------------------------------------- arrastar (mover) tabela com bloqueada
  {
    const { t, celulas } = tabela((r, c) => (r === 0 && c === 0 ? TRAVA : {}));
    const finais: unknown[] = [];
    const dd: { _draggedRange: unknown; _draggingUid: string; _finalizeDragging: (x: unknown) => void } = {
      _draggedRange: { toRange: () => faixaSobre(t) },
      _draggingUid: 'u1',
      _finalizeDragging: (x) => finais.push(x),
    };
    const ed = editorFalso({ plugins: { DragDrop: dd } });
    const avisos: string[] = [];
    registrarBloqueio(ed, (x) => avisos.push(x));
    const soltar = (method: string, uid = 'u1') => ed.soltar({ method, dataTransfer: { getData: () => uid } });
    ok(!soltar('paste').parado, 'colar nao e arrastar: segue');
    ok(!soltar('drop', 'outro').parado, 'arrasto de fora (outro uid): segue');
    ok(soltar('drop').parado && igual(finais, [false]) && avisos.length === 1, 'mover a tabela com a bloqueada: recusado e o arrasto encerrado sem apagar a origem');
    dd._draggedRange = { toRange: () => faixaSobre(celulas[1][2]) };
    ok(!soltar('drop').parado, 'mover trecho de celula livre: segue');
    dd._draggedRange = null;
    ok(!soltar('drop').parado, 'sem trecho arrastado: segue');
  }

  // ---------------------------------------------------------------- células já na tela ao ligar
  {
    const { t, celulas } = tabela((r, c) => (r === 1 && c === 1 ? TRAVA : {}));
    const raiz = t.parent as No;
    const classes: Array<[string, unknown]> = [];
    const ed = {
      model: { document: { getRoots: () => [raiz] }, createRangeIn: (n: No) => ({ getItems: () => Array.from(andar(n), (x) => x.item).slice(1) }) },
      editing: {
        mapper: { toViewElement: (c: No) => ({ de: c }) },
        view: { change: (fn: (w: unknown) => void) => fn({ addClass: (c: string, el: { de: No }) => classes.push([c, el.de]) }) },
      },
    };
    marcarVistaAtual(ed);
    ok(classes.length === 1 && classes[0][0] === CLASSE_VISTA && classes[0][1] === celulas[1][1], 'ao ligar: a celula ja marcada ganha a classe da tela');
    marcarVistaAtual({});
    ok(true, 'ao ligar: editor sem model nao quebra');
  }

  // ---------------------------------------------------------------- botão direito
  {
    const { celulas } = tabela((r, c) => (r === 0 && c === 0 ? { htmlTdAttributes: { attributes: { contenteditable: 'false' } } } : {}));
    const ed = editorFalso();
    const { document } = parseHTML('<!doctype html><html><body><table><tr><td id="a"><p><span>x</span></p></td><td id="b"><p>y</p></td></tr></table><p id="fora">z</p></body></html>');
    const tdA = document.getElementById('a') as unknown as { __modelo?: No };
    const tdB = document.getElementById('b') as unknown as { __modelo?: No };
    tdA.__modelo = celulas[0][0];
    tdB.__modelo = celulas[0][1];
    const rotulos = (alvo: unknown) => itensDoMenu(ed, alvo as Element, () => {}).map((i) => i.label);
    ok(igual(rotulos(document.querySelector('#a span')), ['Desbloquear célula']), 'clique na bloqueada: Desbloquear', rotulos(document.querySelector('#a span')));
    ok(igual(rotulos(document.getElementById('b')), ['Bloquear célula']), 'clique na livre: Bloquear');
    ok(igual(rotulos(document.getElementById('fora')), []), 'fora de tabela: nada');
    ed.selecionar([], [celulas[0][0], celulas[0][1], celulas[0][2]]);
    ok(igual(rotulos(document.getElementById('b')), ['Bloquear 2 células', 'Desbloquear célula']), 'selecao de varias com mistura', rotulos(document.getElementById('b')));
    itensDoMenu(ed, document.getElementById('b') as unknown as Element, () => {})[0].action();
    ok(celulas[0].every(celulaBloqueada), 'Bloquear 2 celulas: todas bloqueadas');
    ed.selecionar([], [celulas[1][0]]);
    ok(igual(rotulos(document.getElementById('b')), ['Desbloquear célula']), 'clique fora da selecao: so a clicada');

    // Botão direito sobre uma seleção de várias: o mousedown a guarda (o editor a reduziria à clicada).
    const b = document.getElementById('b') as unknown as Element;
    ed.selecionar([], [celulas[0][0], celulas[0][1]]);
    ok(!guardarSelecaoDoMenu(ed, { button: 0, target: b }), 'botao esquerdo: nao guarda');
    ok(!guardarSelecaoDoMenu(ed, { button: 2, target: document.getElementById('fora') as unknown as Element }), 'botao direito fora de celula: nao guarda');
    ok(guardarSelecaoDoMenu(ed, { button: 2, target: b }), 'botao direito sobre a selecao: guarda e pede preventDefault');
    ed.selecionar([], [celulas[0][1]]); // o que o editor faria com o clique
    ok(igual(rotulos(b), ['Desbloquear 2 células']), 'menu usa a selecao guardada', rotulos(b));
    ok(celulasDoAlvo(ed, b, Date.now() + 5000).length === 1, 'selecao guardada vence em 3 s');
    ok(celulasDoAlvo(ed, document.getElementById('a') as unknown as Element).length === 2, 'clique na outra celula guardada tambem usa as duas');
    ed.selecionar([], [celulas[0][0], celulas[0][2]]);
    ok(!guardarSelecaoDoMenu(ed, { button: 2, target: b }), 'botao direito em celula fora da selecao: nao guarda');
    ed.selecionar([], [celulas[0][1]]);
    ok(!guardarSelecaoDoMenu(ed, { button: 2, target: b }), 'selecao de uma celula so: nao guarda');

    // Seção somente leitura (Cabeçalho, Título, Rodapé): o menu não oferece bloquear nem desbloquear.
    const ro = editorFalso({ somenteLeitura: true });
    ok(igual(itensDoMenu(ro, b, () => {}), []) && igual(itensDoMenu(ro, document.getElementById('a') as unknown as Element, () => {}), []), 'secao so leitura: menu vazio');
  }

  // ---------------------------------------------------------------- aviso e aparência
  {
    const { document } = parseHTML('<!doctype html><html><head></head><body></body></html>');
    let agora = 0;
    const avisar = criarAviso(document as unknown as Document, () => agora);
    avisar('um');
    avisar('dois');
    ok(document.getElementById('seiProAvisoBloqueio')?.textContent === 'um', 'aviso: o segundo em seguida nao aparece');
    agora = 3500;
    avisar('tres');
    ok(document.getElementById('seiProAvisoBloqueio')?.textContent === 'tres' && document.querySelectorAll('#seiProAvisoBloqueio').length === 1, 'aviso: depois de 3 s troca o anterior');
    ok(CSS_BLOQUEIO.includes(`td.${CLASSE_VISTA}`) && CSS_BLOQUEIO.includes(`th.${CLASSE_VISTA}`) && CSS_BLOQUEIO.includes('.ck-editor__editable'), 'aparencia so no editor, pela classe da tela');
    ok(!CSS_BLOQUEIO.includes('contenteditable') && !CSS_BLOQUEIO.includes(CLASSE_BLOQUEIO), 'aparencia: nao usa o contenteditable (o CK5 o poe nas secoes so leitura) nem a classe gravada');
  }

  // ---------------------------------------------------------------- Tabela com colunas em %: a limpeza não toca na bloqueada
  {
    const { t, celulas } = tabela((r, c) =>
      r === 0 && c === 0 ? { htmlTdAttributes: { attributes: { contenteditable: 'false' }, styles: { color: 'red' } } } : { htmlTdAttributes: { styles: { color: 'red' } } },
    );
    const ed = editorFalso();
    const alvos = sujeiraDaTabela(ed, t as never).map((s) => s.alvo);
    ok(!alvos.includes(celulas[0][0]) && !alvos.includes(celulas[0][0].children[0]), 'limpeza: pula a celula bloqueada e o que esta dentro');
    ok(alvos.includes(celulas[0][1]) && alvos.includes(celulas[0][1].children[0]), 'limpeza: as outras continuam');
  }
}
