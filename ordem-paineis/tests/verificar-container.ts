import { montarContainer } from '../src/container';
import { criar as criarDoc } from './util';

/** `h()` usa o `document` global: nos testes ele é o do linkedom da vez. */
const criar = (html: string) => {
  const d = criarDoc(html);
  (globalThis as { document?: Document }).document = d;
  return d;
};

const guardado = (): Pick<Storage, 'getItem' | 'setItem'> & { v: Record<string, string> } => {
  const v: Record<string, string> = {};
  return { v, getItem: k => v[k] ?? null, setItem: (k, val) => { v[k] = val; } };
};
const PAGINA = '<div id="divInfraSidebarMenu"><ul id="infraMenu"></ul></div><div id="divInfraBarraLocalizacao">Controle de Processos</div><div id="divFiltro"></div><div id="collapseControle"></div><form id="frmProcedimentoControlar"><table id="tblProcessosRecebidos"></table></form><div id="divTabelaProcesso"></div>';

export async function verificarContainer(teste: (nome: string, fn: () => void | Promise<void>) => Promise<void>) {
  await teste('contêiner: monta #processosSEIPro com a barra e o formulário movidos, sem clonar', () => {
    const doc = criar(PAGINA);
    const form = doc.querySelector('#frmProcedimentoControlar')!;
    const c = montarContainer({ doc, armazenamento: guardado() })!;
    if (!c || c.id !== 'processosSEIPro') throw new Error('sem contêiner');
    if (doc.querySelector('#panelHomePro')?.firstElementChild !== c) throw new Error('fora do #panelHomePro');
    if ([...c.children].map(e => e.id).join() !== 'divInfraBarraLocalizacao,frmProcedimentoControlar') throw new Error(`ordem: ${[...c.children].map(e => e.id)}`);
    if (c.querySelector('#frmProcedimentoControlar') !== form) throw new Error('formulário clonado');
    if (!doc.querySelector('#divInfraBarraLocalizacao')!.classList.contains('titlePanelHome')) throw new Error('sem classe do título');
    if (montarContainer({ doc, armazenamento: guardado() }) !== null) throw new Error('montou duas vezes');
  });
  await teste('contêiner: respeita o #panelHomePro que outro módulo criou e não se mete em #tblMarcadores', () => {
    const doc = criar(`${PAGINA}<div id="panelHomePro"><div class="panelHomePro" id="favoritesPro"></div></div>`);
    const c = montarContainer({ doc, armazenamento: guardado() })!;
    if ([...doc.querySelector('#panelHomePro')!.children].map(e => e.id).join() !== 'processosSEIPro,favoritesPro') throw new Error('ordem no painel');
    const m = criar(`${PAGINA}<table id="tblMarcadores"></table>`);
    if (montarContainer({ doc: m, armazenamento: guardado() }) !== null || !c) throw new Error('marcadores');
  });
  await teste('contêiner: cria o #panelHomePro depois do formulário quando falta', () => {
    const doc = criar(PAGINA);
    montarContainer({ doc, armazenamento: guardado() });
    const painel = doc.querySelector('#panelHomePro');
    if (!painel || doc.querySelector('#processosSEIPro')!.parentElement !== painel) throw new Error('sem painel');
  });
  await teste('contêiner: recolher e mostrar gravam o estado como o legado', () => {
    const doc = criar(PAGINA);
    const arm = guardado();
    montarContainer({ doc, armazenamento: arm });
    const esconder = doc.querySelector<HTMLButtonElement>('#collapseTabelaProcesso_hideIcon')!;
    const mostrar = doc.querySelector<HTMLButtonElement>('#collapseTabelaProcesso_showIcon')!;
    esconder.click();
    if (!doc.querySelector('#divFiltro')!.classList.contains('displayNone') || JSON.parse(arm.v.optionsPro!).collapseTabelaProcesso !== 'hide') throw new Error('não recolheu');
    mostrar.click();
    if (doc.querySelector('#divFiltro')!.classList.contains('displayNone') || JSON.parse(arm.v.optionsPro!).collapseTabelaProcesso !== 'show') throw new Error('não mostrou');
  });
  await teste('contêiner: começa recolhido quando o estado guardado é hide', () => {
    const doc = criar(PAGINA);
    const arm = guardado();
    arm.v.optionsPro = JSON.stringify({ collapseTabelaProcesso: 'hide', orderPanelHome: [{ name: 'processosSEIPro', index: 2 }] });
    const c = montarContainer({ doc, armazenamento: arm })!;
    if (!doc.querySelector('#collapseControle')!.classList.contains('displayNone')) throw new Error('não começou recolhido');
    if (c.getAttribute('data-order') !== '2') throw new Error('ordem legada');
  });
}
