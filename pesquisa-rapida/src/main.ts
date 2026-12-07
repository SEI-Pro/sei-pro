/** Entrada isolada, como anotacoes-controle: configuração compartilhada e atualização ao vivo. */
import { opcaoLegadaMarcada } from '../../sei-comum/src/opcoes/legadas';
import { extensaoDeveCeder } from '../../sei-comum/src/pagina/moduloSei';
import { abrirEnderecoAmigavel } from './amigavel';
import { contextoDaPagina } from './leitura';
import { iniciar } from './controle';
import css from './style.css';
const OPCAO = 'filtrarpaginapelapesquisarapida';
function montar() {
  if (extensaoDeveCeder(document, window)) return;
  // Endereço amigável (`/sei/#protocolo@numero`) recebido: a pesquisa rápida nativa leva ao processo. Só na janela de
  // topo, e com a opção `urlamigavel` ligada ou não (quem recebe o endereço pode não usá-la).
  if (window === window.top && abrirEnderecoAmigavel(document, location.hash)) return;
  const contexto = contextoDaPagina(document);
  if (!contexto) return;
  const estilo = document.createElement('style');
  estilo.textContent = css;
  document.head.append(estilo);
  const controle = iniciar(document, contexto);
  let mudou = false;
  const configuracao = (mudancas: Record<string, chrome.storage.StorageChange>, area: string) => {
    if (area !== 'sync' || !('dataValues' in mudancas)) return;
    mudou = true;
    controle.configurar(opcaoLegadaMarcada(mudancas.dataValues!.newValue, OPCAO));
  };
  chrome.storage.onChanged.addListener(configuracao);
  chrome.storage.sync
    .get('dataValues')
    .then((itens) => {
      if (!mudou) controle.configurar(opcaoLegadaMarcada(itens.dataValues, OPCAO));
    })
    .catch(() => {
      /* Sem acesso ao storage: mantém o SEI nativo. */
    });
  window.addEventListener('pagehide', (evento) => {
    if (evento.persisted) return;
    chrome.storage.onChanged.removeListener(configuracao);
    controle.fechar();
    estilo.remove();
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar, { once: true });
else montar();
