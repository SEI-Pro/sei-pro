/**
 * O contêiner `#processosSEIPro` do Controle de Processos: o painel da própria lista, com o título (ícone e seta de
 * recolher) e os nós do SEI (`#divInfraBarraLocalizacao` e `#frmProcedimentoControlar`) dentro dele, antes dos painéis
 * dos outros módulos (Favoritos, Projetos). Substitui `insertDivPanel`/`insertDivPanelControleProc`/`initSortDivPanel`
 * do legado, com uma diferença: os nós são MOVIDOS, não clonados (o `moveTo` do legado descartava os ouvintes do SEI e
 * obrigava a reexecutar o `onload` da página). Sem requisição.
 */
import { h, icone } from '../../sei-comum/src/ui/dom';

export const ID_CONTEINER = 'processosSEIPro';
const ESTILO_SETA = 'background:none;border:0;cursor:pointer;color:inherit;line-height:0;padding:2px;margin-left:4px;';

function opcoesPro(a: Pick<Storage, 'getItem'>): Record<string, unknown> {
  try {
    const v: unknown = JSON.parse(a.getItem('optionsPro') ?? 'null');
    return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

function gravarOpcao(a: Pick<Storage, 'getItem' | 'setItem'>, nome: string, valor: string): void {
  try {
    a.setItem('optionsPro', JSON.stringify({ ...opcoesPro(a), [nome]: valor }));
  } catch {
    // sem localStorage: o estado só vale até recarregar
  }
}

/** Índice do painel na ordem que o arrastar antigo gravou (`optionsPro.orderPanelHome`), ou "". */
function ordemLegada(a: Pick<Storage, 'getItem'>): string {
  const lista = opcoesPro(a).orderPanelHome;
  const item = Array.isArray(lista) ? (lista as Array<{ name?: string; index?: number }>).find((i) => i?.name === ID_CONTEINER) : undefined;
  return typeof item?.index === 'number' ? String(item.index) : '';
}

export interface DepsContainer {
  doc: Document;
  armazenamento: Pick<Storage, 'getItem' | 'setItem'>;
}

/** Monta o contêiner uma vez. Devolve `null` quando já existe ou a tela não é a lista de processos (caixa por marcador). */
export function montarContainer(d: DepsContainer): HTMLElement | null {
  const { doc } = d;
  const form = doc.querySelector<HTMLElement>('#frmProcedimentoControlar');
  const barra = doc.querySelector<HTMLElement>('#divInfraBarraLocalizacao');
  if (!form || !barra || doc.querySelector('#tblMarcadores') || doc.getElementById(ID_CONTEINER)) return null;

  const novo = !!doc.querySelector('#divInfraSidebarMenu ul#infraMenu');
  const chave = novo ? 'collapseTabelaProcesso' : 'frmProcedimentoControlar';
  const seletor = novo ? '.collapseTabelaProcesso' : '#frmProcedimentoControlar';
  if (novo) for (const e of Array.from(doc.querySelectorAll('#divFiltro, #collapseControle, #newFiltro, #divTabelaProcesso'))) e.classList.add('collapseTabelaProcesso');
  const recolhido = opcoesPro(d.armazenamento)[chave] === 'hide';

  // Os outros módulos criam o #panelHomePro se faltar; criá-lo antes de mover o formulário evita que um deles o ponha dentro.
  let painel = doc.querySelector<HTMLElement>('#panelHomePro');
  if (!painel) {
    painel = h('div', { id: 'panelHomePro', style: 'display: inline-block; width: 100%;' });
    form.after(painel);
  }

  const alvos = (): HTMLElement[] => Array.from(doc.querySelectorAll<HTMLElement>(seletor));
  const mostrar = h('button', { type: 'button', class: 'controleProcPro spro-fav-recolher', id: `${chave}_showIcon`, style: ESTILO_SETA, title: 'Mostrar a lista de processos', 'aria-label': 'Mostrar a lista de processos' }, icone('expandir', 18));
  const esconder = h('button', { type: 'button', class: 'controleProcPro spro-fav-recolher', id: `${chave}_hideIcon`, style: ESTILO_SETA, title: 'Recolher a lista de processos', 'aria-label': 'Recolher a lista de processos' }, icone('recolher', 18));
  const aplicar = (recolher: boolean): void => {
    for (const e of alvos()) {
      e.classList.toggle('displayNone', recolher);
      if (!recolher) e.style.display = novo ? '' : 'inline-table';
    }
    esconder.style.display = recolher ? 'none' : '';
    mostrar.style.display = recolher ? '' : 'none';
    gravarOpcao(d.armazenamento, chave, recolher ? 'hide' : 'show');
  };
  mostrar.addEventListener('click', () => aplicar(false));
  esconder.addEventListener('click', () => aplicar(true));

  barra.style.width = '100%';
  barra.classList.add('titlePanelHome');
  barra.prepend(h('i', { class: 'controleProcPro cinzaColor', style: 'display:inline-flex;margin:0 8px 0 0;line-height:0;font-style:normal' }, icone('pasta', 22)));
  barra.append(mostrar, esconder);
  for (const e of alvos()) e.style.width = '100%';
  mostrar.style.display = recolhido ? '' : 'none';
  esconder.style.display = recolhido ? 'none' : '';
  if (recolhido) for (const e of alvos()) e.classList.add('displayNone');

  const conteiner = h('div', { class: 'controleProcPro panelHomePro', style: 'display: inline-block; width: 100%;', id: ID_CONTEINER, 'data-order': ordemLegada(d.armazenamento) });
  painel.prepend(conteiner);
  conteiner.prepend(form);
  conteiner.prepend(barra);
  return conteiner;
}
