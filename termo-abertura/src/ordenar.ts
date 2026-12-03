/**
 * Põe um documento em primeiro na árvore pela tela do próprio SEI "Ordenar Árvore do Processo"
 * (`acao=arvore_ordenar`, formulário `#frmArvoreOrdenar`): a lista `selRelProtocoloProtocolo` (uma
 * `infraLupaSelect`, serializada em `hdnRelProtocoloProtocolo`) leva os protocolos na ordem nova, e o botão
 * `sbmSalvar` grava. Depois a árvore é relida para conferir: o SEI não diz, na resposta, se gravou.
 */

import { acaoNaArvore } from '../../sei-nucleo/src/dominio/arvore';
import { Formulario } from '../../sei-nucleo/src/formulario/formulario';
import type { Sei } from '../../sei-nucleo/src/sei';
import { comPrimeiro } from './termo';

const LISTA = 'selRelProtocoloProtocolo';

export async function porEmPrimeiro(sei: Sei, protocolo: string, alvo: { id: string; numero?: string }): Promise<void> {
  const arv = await sei.arvore(protocolo, { forcar: true });
  const primeiro = arv.documentos[0];
  if (primeiro && ((alvo.id && primeiro.id === alvo.id) || (alvo.numero && primeiro.numero === alvo.numero))) return;
  const link = acaoNaArvore(arv, 'arvore_ordenar');
  if (!link) throw new Error('o SEI não oferece "Ordenar Árvore do Processo" para você neste processo.');
  const form = await Formulario.abrir(sei.http, link, '#frmArvoreOrdenar', { aceitarValidacao: true });
  const novos = comPrimeiro(form.itensLupa(LISTA), alvo);
  if (!novos) throw new Error('o documento não apareceu na tela "Ordenar Árvore do Processo".');
  form.definirLupa(LISTA, novos);
  await form.enviar({ botao: 'sbmSalvar', operacao: 'a nova ordem da árvore' });
  sei.invalidar(arv.idProcedimento);
  const depois = await sei.arvore(protocolo, { forcar: true });
  const agora = depois.documentos[0];
  const ok = !!agora && ((!!alvo.id && agora.id === alvo.id) || (!!alvo.numero && agora.numero === alvo.numero));
  if (!ok) throw new Error('o SEI não confirmou a nova ordem da árvore.');
}
