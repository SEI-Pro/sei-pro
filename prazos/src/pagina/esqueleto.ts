/**
 * O esqueleto da coluna "Prazos" do Controle de Processos (o `th` do cabeçalho e um `td.prazoBoxDisplay` por linha de
 * processo), que era do `setControlePrazo` do legado. O preenchimento das células fica em `celulas.ts`. É incremental:
 * linhas que chegam depois (por exemplo "Carregar todas as páginas") recebem a célula sem refazer as demais.
 */
import { TABELAS } from './linha';

export const CLASSE_COLUNA = 'prazoBoxDisplay';

export function montarEsqueleto(doc: Document): number {
  const novo = !!doc.querySelector('#divInfraSidebarMenu ul#infraMenu');
  let criados = 0;
  for (const tabela of Array.from(doc.querySelectorAll(TABELAS))) {
    for (const tr of Array.from(tabela.querySelectorAll('tr'))) {
      if (tr.classList.contains('tableHeader')) continue;
      if (tr.querySelector(`.${CLASSE_COLUNA}`)) continue;
      const cabecalho = !!tr.querySelector(':scope > th');
      if (cabecalho) {
        const th = doc.createElement('th');
        th.className = `tituloControle ${CLASSE_COLUNA}${novo ? ' infraTh' : ''}`;
        th.setAttribute('style', 'width: 140px;min-width: 140px;');
        th.textContent = ' Prazos';
        tr.append(th);
        criados += 1;
      } else if (/^P\d+$/.test(tr.id)) {
        const td = doc.createElement('td');
        td.className = CLASSE_COLUNA;
        td.setAttribute('style', 'text-align: center;');
        tr.append(td);
        criados += 1;
      }
    }
  }
  return criados;
}

export function removerEsqueleto(doc: Document): void {
  for (const e of Array.from(doc.querySelectorAll(`${TABELAS.split(', ').map((t) => `${t} .${CLASSE_COLUNA}`).join(', ')}`))) e.remove();
  for (const tr of Array.from(doc.querySelectorAll(`${TABELAS.split(', ').map((t) => `${t} tr.infraTrAtrasada, ${t} tr.infraTrAlerta`).join(', ')}`))) tr.classList.remove('infraTrAtrasada', 'infraTrAlerta');
}
