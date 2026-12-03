/**
 * Content script isolado (`js/init_termo_abertura.js`), só na janela de topo. Com a opção "Documento de
 * abertura do processo" ligada no painel:
 * - na chegada de um processo recém-criado, um aviso discreto oferece criar o documento escolhido (1 clique;
 *   nada vai ao SEI antes do clique; ver `termo.ts`);
 * - na barra do processo, o botão que cria o documento num processo já existente e o põe em primeiro na
 *   árvore (ver `barra.ts` e `ordenar.ts`);
 * Desligada, não faz nada. Em qualquer tela do SEI, sempre, responde ao "Identificar tipo" do painel de
 * configurações (ver `identificar.ts`): é o que permite escolher o tipo antes de ligar.
 *
 * Requisições ao SEI, só depois do clique da pessoa:
 * - "Criar" da oferta: tela de tipos (2: a lista inicial e "todos"), escolha do tipo (1) e cadastro (1), mais o
 *   recarregamento da árvore da tela, o mesmo que o SEI faz depois de criar um documento;
 * - botão: o mesmo, mais a tela de ordenar (1), o Salvar dela (1) e o recarregamento da árvore para conferir.
 *   Com pastas fechadas na árvore, cada leitura completa da árvore custa 1 requisição a mais (`abrir_pastas`).
 */

import type { Arvore } from '../../sei-nucleo/src/dominio/arvore';
import { tipoDoDocumento } from '../../sei-nucleo/src/dominio/documento';
import { Sei } from '../../sei-nucleo/src/sei';
import type { Http } from '../../sei-nucleo/src/sessao/http';
import { paginaDe } from '../../sei-nucleo/src/sessao/pagina';
import { valorOpcaoLegada } from '../../sei-comum/src/opcoes/legadas';
import { h } from '../../sei-comum/src/ui/dom';
import { arvoreCompletaAtual, arvoreDaTela, esperarArvore, recarregarArvore } from './arvoreTela';
import { instalarBotao, vigiarBarra } from './barra';
import { criarNaTela } from './criacao';
import { lerPedido, remetenteDoPainel, responder } from './identificar';
import { porEmPrimeiro } from './ordenar';
import {
  type AcaoAviso,
  CHAVE_FEITOS,
  CHAVE_TIPOS,
  type Config,
  criarNoProcessoNovo,
  criarPeloBotao,
  criarTrava,
  type Dependencias,
  type DependenciasBotao,
  type DependenciasOferta,
  lerConfig,
  OCUPADA,
  OPCAO,
  oferecerNoProcessoNovo,
  opcaoLigada,
} from './termo';

type Tipo = 'ok' | 'erro' | 'info' | 'oferta';
const CORES: Record<Tipo, string> = { ok: '#1f6e43', erro: '#a4262c', info: '#33475b', oferta: '#1f4e79' };

/** Aviso discreto no canto da tela (não bloqueia como `confirm`/`alert`), com ações opcionais e o X. */
function aviso(doc: Document, tipo: Tipo, texto: string, acoes: AcaoAviso[] = [], aoFechar?: () => void): void {
  doc.querySelector('[data-spro-termo-aviso]')?.remove();
  const fechar = h('button', { type: 'button', 'aria-label': 'Fechar', title: 'Fechar', onclick: () => (caixa.remove(), aoFechar?.()) }, '×');
  Object.assign(fechar.style, { border: '0', background: 'transparent', color: 'inherit', fontSize: '18px', lineHeight: '1', cursor: 'pointer', marginLeft: '12px' });
  const botoes = acoes.map((a) => {
    const b = h('button', { type: 'button', onclick: () => (caixa.remove(), a.fazer()) }, a.rotulo);
    Object.assign(b.style, {
      marginLeft: '12px',
      padding: '4px 12px',
      border: '1px solid #fff',
      borderRadius: '4px',
      background: '#fff',
      color: CORES[tipo],
      font: 'bold 13px/1.4 Arial, sans-serif',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
    });
    return b;
  });
  const caixa = h(
    'div',
    { role: tipo === 'erro' ? 'alert' : 'status', 'data-spro-termo-aviso': '' },
    h('span', { style: 'flex:1' }, texto),
    ...botoes,
    fechar,
  );
  Object.assign(caixa.style, {
    position: 'fixed',
    right: '16px',
    bottom: '16px',
    zIndex: '100000',
    maxWidth: 'min(560px, calc(100vw - 32px))',
    display: 'flex',
    alignItems: 'center',
    padding: '12px 14px',
    borderRadius: '6px',
    font: '14px/1.4 Arial, sans-serif',
    color: '#fff',
    background: CORES[tipo],
    boxShadow: '0 4px 16px rgba(0,0,0,.3)',
  });
  doc.body.append(caixa);
  if (tipo === 'ok' || tipo === 'info') setTimeout(() => caixa.remove(), 12_000);
}

async function lerTiposConhecidos(host: string): Promise<string[]> {
  try {
    const mapa = (await chrome.storage.local.get(CHAVE_TIPOS))[CHAVE_TIPOS] as Record<string, unknown> | undefined;
    const lista = mapa?.[host];
    return Array.isArray(lista) ? lista.filter((n): n is string => typeof n === 'string') : [];
  } catch {
    return [];
  }
}

async function gravarTiposConhecidos(host: string, nomes: string[]): Promise<void> {
  try {
    const mapa = ((await chrome.storage.local.get(CHAVE_TIPOS))[CHAVE_TIPOS] as Record<string, unknown> | undefined) ?? {};
    await chrome.storage.local.set({ [CHAVE_TIPOS]: { ...mapa, [host]: nomes.slice(0, 1000) } });
  } catch {
    /* memória opcional: sem ela vale só a regra do número depois do nome */
  }
}

function dependencias(doc: Document): Dependencias<Arvore> & { http: Http } {
  const base = doc.location.href;
  const viva = () => paginaDe(doc, base);
  const http = new Sei(base, viva).http;
  const host = doc.location.host;
  return {
    http,
    arvoreNaTela: () => arvoreDaTela(doc),
    arvore: () => arvoreCompletaAtual(doc, http),
    tiposConhecidos: () => lerTiposConhecidos(host),
    criar: (cfg: Config, arv: Arvore) =>
      criarNaTela(cfg, arv, {
        base,
        viva,
        aoVerTipos: (tipos) => void gravarTiposConhecidos(host, tipos.map((t) => t.nome)),
      }),
    recarregarArvore: () => recarregarArvore(doc),
    avisar: (tipo, texto, acoes) => aviso(doc, tipo, texto, acoes),
  };
}

/** Uma criação por página de cada vez, venha da oferta ou do botão. */
const trava = criarTrava();

async function comTrava(doc: Document, fn: () => Promise<unknown>, repetir?: () => void): Promise<void> {
  const r = await trava.executar(fn);
  if (r !== OCUPADA) return;
  const texto = 'O SEI Pro já está criando o documento de abertura nesta página. Aguarde o aviso do resultado.';
  // A oferta sumiu com o clique: volta com o "Criar", para depois.
  if (repetir) aviso(doc, 'oferta', texto, [{ rotulo: 'Criar', fazer: repetir }]);
  else aviso(doc, 'info', texto);
}

function ligarBotao(doc: Document, cfg: Config): void {
  const titulo = `Incluir "${cfg.tipoNome}" e pôr em primeiro na árvore (SEI Pro)`;
  const aoClicar = () =>
    comTrava(doc, async () => {
      // Relida no clique: a escolha pode ter mudado no painel desde que a tela abriu.
      const atual = await lerConfigGravada();
      const base = dependencias(doc);
      const http = base.http;
      const d: DependenciasBotao<Arvore> = {
        ...base,
        porEmPrimeiro: (arv, numero) =>
          porEmPrimeiro(http, arv, numero, async () => {
            await recarregarArvore(doc);
            return arvoreCompletaAtual(doc, http);
          }),
        // A pergunta vem antes de qualquer requisição (ver `criarPeloBotao`).
        confirmar: (texto) => window.confirm(texto),
      };
      const desfecho = await criarPeloBotao(atual, d);
      console.info('[SEI Pro] documento de abertura (botão):', desfecho);
    });
  vigiarBarra(doc, (barra) => instalarBotao(barra, titulo, aoClicar));
}

function ligarOferta(doc: Document, cfg: Config): void {
  const host = doc.location.host;
  const d: DependenciasOferta<Arvore> = {
    ...dependencias(doc),
    host,
    feitos: {
      ler: async () => (await chrome.storage.local.get(CHAVE_FEITOS))[CHAVE_FEITOS],
      gravar: (lista) => chrome.storage.local.set({ [CHAVE_FEITOS]: lista }),
    },
    esperarArvore: () => esperarArvore(doc),
    oferecer: (texto, criar, dispensar) => aviso(doc, 'oferta', texto, [{ rotulo: 'Criar', fazer: criar }], dispensar),
  };
  const criar = (id: string): void =>
    void comTrava(
      doc,
      async () => {
        const atual = (await lerConfigGravada()) ?? cfg;
        aviso(doc, 'info', `Criando "${atual.tipoNome}" no processo...`);
        const desfecho = await criarNoProcessoNovo(id, atual, d, () => criar(id));
        console.info('[SEI Pro] documento de abertura (processo novo):', desfecho);
      },
      () => criar(id),
    );
  void oferecerNoProcessoNovo(doc.location.href, cfg, d, criar).then((desfecho) => {
    if (desfecho !== 'oferecido') console.info('[SEI Pro] documento de abertura (processo novo):', desfecho);
  });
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
  const cfg = await lerConfigGravada();
  if (!cfg) return;
  if (cfg.botao) ligarBotao(document, cfg);
  if (cfg.auto) ligarOferta(document, cfg);
}

/** "Identificar tipo" do painel: só do painel de opções da própria extensão (não de outra aba nem de site). */
function ouvirPainel(): void {
  const painel = chrome.runtime.getURL('html/options.html');
  chrome.runtime.onMessage.addListener((msg, remetente, responderAoPainel) => {
    const pedido = lerPedido(msg);
    if (!pedido || !remetenteDoPainel(remetente, chrome.runtime.id, painel)) return undefined;
    const sei = new Sei(document.location.href, () => paginaDe(document, document.location.href));
    void responder(pedido, {
      host: document.location.host,
      temBase: () => !!document.querySelector('#frmProtocoloPesquisaRapida'),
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
  const rodar = () => void iniciar().catch((e) => console.warn('[SEI Pro] documento de abertura:', e));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rodar, { once: true });
  else rodar();
}
