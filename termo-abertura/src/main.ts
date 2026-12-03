/**
 * Content script isolado (`js/init_termo_abertura.js`), só na janela de topo. Com a opção "Documento de
 * abertura do processo" ligada no painel:
 * - na chegada de um processo recém-criado, cria o documento escolhido (criação automática; ver `termo.ts`);
 * - na barra do processo, o botão que cria o documento num processo já existente e o põe em primeiro na
 *   árvore (ver `barra.ts` e `ordenar.ts`);
 * Desligada, não faz nada. Em qualquer tela do SEI, sempre, responde ao "Identificar tipo" do painel de
 * configurações (ver `identificar.ts`): é o que permite escolher o tipo antes de ligar.
 */

import { abrirArvore } from '../../sei-nucleo/src/dominio/arvore';
import { criarDocumento, tipoDoDocumento } from '../../sei-nucleo/src/dominio/documento';
import { Sei } from '../../sei-nucleo/src/sei';
import { paginaDe } from '../../sei-nucleo/src/sessao/pagina';
import { valorOpcaoLegada } from '../../sei-comum/src/opcoes/legadas';
import { h } from '../../sei-comum/src/ui/dom';
import { instalarBotao, vigiarBarra } from './barra';
import { lerPedido, responder } from './identificar';
import { porEmPrimeiro } from './ordenar';
import {
  CHAVE_FEITOS,
  type Config,
  type Criado,
  criarDocumentoSeNovo,
  criarPeloBotao,
  type Dependencias,
  type DependenciasBotao,
  idDoProcessoNovo,
  lerConfig,
  OPCAO,
  opcaoLigada,
} from './termo';

function linkDaArvore(doc: Document): string {
  const src = doc.querySelector('#ifrArvore')?.getAttribute('src') ?? '';
  if (!src) throw new Error('a tela do processo não trouxe a árvore.');
  return new URL(src.replace(/&amp;/g, '&'), doc.location.href).href;
}

function recarregarArvore(doc: Document): void {
  const ifr = doc.querySelector<HTMLIFrameElement>('#ifrArvore');
  if (!ifr) return;
  try {
    ifr.contentWindow?.location.reload();
  } catch {
    const src = ifr.getAttribute('src');
    if (src) ifr.setAttribute('src', src);
  }
}

function aviso(doc: Document, tipo: 'ok' | 'erro', texto: string): void {
  doc.querySelector('[data-spro-termo-aviso]')?.remove();
  const fechar = h('button', { type: 'button', 'aria-label': 'Fechar', title: 'Fechar', onclick: () => caixa.remove() }, '×');
  Object.assign(fechar.style, { border: '0', background: 'transparent', color: 'inherit', fontSize: '18px', lineHeight: '1', cursor: 'pointer', marginLeft: '12px' });
  const caixa = h('div', { role: tipo === 'erro' ? 'alert' : 'status', 'data-spro-termo-aviso': '' }, h('span', {}, texto), fechar);
  Object.assign(caixa.style, {
    position: 'fixed',
    right: '16px',
    bottom: '16px',
    zIndex: '100000',
    maxWidth: 'min(520px, calc(100vw - 32px))',
    display: 'flex',
    alignItems: 'flex-start',
    padding: '12px 14px',
    borderRadius: '6px',
    font: '14px/1.4 Arial, sans-serif',
    color: '#fff',
    background: tipo === 'erro' ? '#a4262c' : '#1f6e43',
    boxShadow: '0 4px 16px rgba(0,0,0,.3)',
  });
  doc.body.append(caixa);
  if (tipo === 'ok') setTimeout(() => caixa.remove(), 12_000);
}

function dependencias(doc: Document, sei: Sei): Dependencias {
  return {
    arvore: () => abrirArvore(sei.http, linkDaArvore(doc)),
    async nomeDoTipo(protocolo, tipoId) {
      // Simulação: escolhe o tipo pelo id exato e devolve o nome, sem gravar.
      const r = await criarDocumento(sei, protocolo, { tipo: tipoId, tipoId, nivel: 'publico' }, { aplicar: false });
      return r.mudancas.find((m) => m.campo === 'Documento')?.depois ?? '';
    },
    async criar(protocolo, tipoId): Promise<Criado> {
      let enviado = false;
      let id = '';
      try {
        const r = await criarDocumento(
          sei,
          protocolo,
          {
            tipo: tipoId,
            tipoId,
            nivel: 'publico',
            acompanharCadastro: (f) => {
              if (f.fase !== 'enviado') return;
              enviado = true;
              id = f.idDocumento;
            },
          },
          { aplicar: true },
        );
        const dados = r.dados as { idDocumento?: string; numero?: string } | undefined;
        return { id: String(dados?.idDocumento ?? id), numero: String(dados?.numero ?? '') };
      } catch (e) {
        // O SEI confirmou a criação e só a releitura falhou: o documento existe.
        if (enviado) return { id, numero: '' };
        throw e;
      }
    },
    feitos: {
      ler: async () => (await chrome.storage.local.get(CHAVE_FEITOS))[CHAVE_FEITOS],
      gravar: (lista) => chrome.storage.local.set({ [CHAVE_FEITOS]: lista }),
    },
    recarregarArvore: () => recarregarArvore(doc),
    avisar: (tipo, texto) => aviso(doc, tipo, texto),
  };
}

function dependenciasBotao(doc: Document, sei: Sei): DependenciasBotao {
  const { feitos: _feitos, ...base } = dependencias(doc, sei);
  return {
    ...base,
    porEmPrimeiro: (protocolo, alvo) => porEmPrimeiro(sei, protocolo, alvo),
    confirmar: (texto) => window.confirm(texto),
  };
}

function ligarBotao(doc: Document, sei: Sei, cfg: Config): void {
  const titulo = `Incluir "${cfg.tipoNome}" e pôr em primeiro na árvore (SEI Pro)`;
  const aoClicar = async () => {
    // Relida no clique: a escolha pode ter mudado no painel desde que a tela abriu.
    const atual = await lerConfigGravada();
    const desfecho = await criarPeloBotao(atual, dependenciasBotao(doc, sei));
    console.info('[SEI Pro] documento de abertura (botão):', desfecho);
  };
  vigiarBarra(doc, (barra) => instalarBotao(barra, titulo, aoClicar));
}

async function lerConfigGravada(): Promise<Config | null> {
  const { dataValues } = await chrome.storage.sync.get('dataValues');
  return lerConfig((nome) => valorOpcaoLegada(dataValues, nome));
}

function processoNaTela(doc: Document): boolean {
  try {
    return new URL(doc.location.href).searchParams.get('acao') === 'procedimento_trabalhar' && !!doc.querySelector('#ifrArvore');
  } catch {
    return false;
  }
}

async function iniciar(): Promise<void> {
  if (window !== window.top || !processoNaTela(document)) return;
  if (!opcaoLigada(valorOpcaoLegada((await chrome.storage.sync.get('dataValues')).dataValues, OPCAO))) return;
  const sei = new Sei(document.location.href, () => paginaDe(document, document.location.href));
  const cfg = await lerConfigGravada();
  if (cfg?.botao) ligarBotao(document, sei, cfg);
  if (idDoProcessoNovo(location.href)) {
    const desfecho = await criarDocumentoSeNovo(location.href, cfg, dependencias(document, sei));
    if (desfecho !== 'criado') console.info('[SEI Pro] documento no processo novo:', desfecho);
  }
}

/** "Identificar tipo" do painel: só de páginas da própria extensão (não de outra aba nem de site). */
function ouvirPainel(): void {
  chrome.runtime.onMessage.addListener((msg, remetente, responderAoPainel) => {
    const pedido = lerPedido(msg);
    if (!pedido || remetente.id !== chrome.runtime.id || remetente.tab) return undefined;
    const sei = new Sei(document.location.href, () => paginaDe(document, document.location.href));
    void responder(pedido, {
      tipoDoDocumento: (numero) => tipoDoDocumento(sei, numero),
      processo: async (numero) => {
        const arv = await sei.arvore(numero);
        return { protocolo: arv.protocolo, tipo: arv.tipo };
      },
    }).then(responderAoPainel);
    return true;
  });
}

const global = window as unknown as { __seiProTermoAbertura?: boolean };
if (!global.__seiProTermoAbertura) {
  global.__seiProTermoAbertura = true;
  if (window === window.top) ouvirPainel();
  const rodar = () => void iniciar().catch((e) => console.warn('[SEI Pro] documento no processo novo:', e));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rodar, { once: true });
  else rodar();
}
