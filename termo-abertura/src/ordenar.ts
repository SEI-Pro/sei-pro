/**
 * Põe um documento em primeiro na árvore pela tela do próprio SEI "Ordenar Árvore do Processo"
 * (`acao=arvore_ordenar`, formulário `#frmArvoreOrdenar`): a lista `selRelProtocoloProtocolo` (uma
 * `infraLupaSelect`, serializada em `hdnRelProtocoloProtocolo`) leva os protocolos na ordem nova, e o botão
 * `sbmSalvar` grava. Depois a árvore é relida para conferir: o SEI não diz, na resposta, se gravou.
 *
 * O documento é achado na lista pelo nº SEI: o `value` das opções dessa tela é o `id_rel_protocolo_protocolo`
 * (a ligação do documento com o processo), não o `id_documento` da árvore.
 *
 * Requisições: a tela de ordenar (1) e o Salvar (1). A árvore de partida é a que quem chama já tem (a da tela),
 * e a releitura é a de quem chama (o recarregamento da árvore da tela).
 */

import { acaoNaArvore, type Arvore } from '../../sei-nucleo/src/dominio/arvore';
import { Formulario } from '../../sei-nucleo/src/formulario/formulario';
import type { Http } from '../../sei-nucleo/src/sessao/http';
import { comPrimeiro } from './termo';

const LISTA = 'selRelProtocoloProtocolo';

export async function porEmPrimeiro(
  http: Http,
  arv: Arvore,
  numero: string,
  reler: () => Promise<{ documentos: ReadonlyArray<{ numero?: string }> }>,
): Promise<void> {
  if (!numero) throw new Error('o documento não tem nº SEI na árvore.');
  if (arv.documentos[0]?.numero === numero) return;
  const link = acaoNaArvore(arv, 'arvore_ordenar');
  if (!link) throw new Error('o SEI não oferece "Ordenar Árvore do Processo" para você neste processo.');
  const form = await Formulario.abrir(http, link, '#frmArvoreOrdenar', { aceitarValidacao: true });
  const novos = comPrimeiro(form.itensLupa(LISTA), numero);
  if (!novos) throw new Error('o documento não apareceu na tela "Ordenar Árvore do Processo".');
  form.definirLupa(LISTA, novos);
  await form.enviar({ botao: 'sbmSalvar', operacao: 'a nova ordem da árvore' });
  const depois = await reler();
  if (depois.documentos[0]?.numero !== numero) throw new Error('o SEI não confirmou a nova ordem da árvore.');
}
