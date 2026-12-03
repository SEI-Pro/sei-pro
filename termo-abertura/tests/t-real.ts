/**
 * Testes com HTML real do SEI 4.1 (capturas em sei-nucleo/tests/fixtures/sei41):
 * - a árvore lida do DOM (completa e com pastas fechadas) e quantas requisições cada caso custa;
 * - a ordenação sobre a tela real "Ordenar Árvore do Processo", com os ids REAIS da árvore (`arvore_completa.html`):
 *   o `value` das opções dessa tela é o `id_rel_protocolo_protocolo`, não o `id_documento`;
 * - a criação pelo núcleo com a árvore da tela: 4 requisições, tipo conferido na própria tela de tipos;
 * - o botão montado numa barra com a marcação do SEI.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOMParser, parseHTML } from 'linkedom';
import type { Arvore } from '../../sei-nucleo/src/dominio/arvore';
import { lerLupa, LUPA_ITEM } from '../../sei-nucleo/src/formulario/formulario';
import { definirAnalisador } from '../../sei-nucleo/src/sessao/dom';
import type { Http, Pagina } from '../../sei-nucleo/src/sessao/http';
import { arvoreCompleta, arvoreCompletaAtual, arvoreDaTela, lerArvoreDoHtml } from '../src/arvoreTela';
import { instalarBotao, MARCA_BOTAO } from '../src/barra';
import { criarNaTela } from '../src/criacao';
import { porEmPrimeiro } from '../src/ordenar';
import { type Config, ErroTermo } from '../src/termo';

const parser = new DOMParser();
definirAnalisador((html) => parser.parseFromString(html, 'text/html') as unknown as Document);

const AQUI = dirname(fileURLToPath(import.meta.url));
const bruto = (n: string) => readFileSync(join(AQUI, '../../sei-nucleo/tests/fixtures/sei41', n), 'utf8');
const urlDe = (n: string) => /^<!-- url: (.*?) -->/.exec(bruto(n))?.[1] ?? '';
const htmlDe = (n: string) => bruto(n).replace(/^<!-- url: .*? -->\r?\n/, '');

const RAIZ = 'https://treinamento.sei.sp.gov.br/sei/';
const TELA_ORDENAR = htmlDe('p_arvore_ordenar.html');
const COMPLETA = htmlDe('arvore_completa.html');
const FECHADA = htmlDe('arvore.html');

function pagina(html: string, url: string): Pagina {
  let doc: Document | null = null;
  return {
    url: new URL(url, RAIZ).href,
    status: 200,
    html,
    get doc() {
      return (doc ??= parser.parseFromString(html, 'text/html') as unknown as Document);
    },
  };
}

/** Uma tela de processo com o `#ifrArvore` já carregado com `html` (o linkedom não carrega iframes). */
function telaDoProcesso(html: string): Document {
  const dentro = parser.parseFromString(html, 'text/html') as unknown as Document;
  const ifr = { contentDocument: dentro, getAttribute: (n: string) => (n === 'src' ? urlDe('arvore.html') : null) };
  return {
    querySelector: (sel: string) => (sel === '#ifrArvore' ? ifr : null),
    location: { href: `${RAIZ}controlador.php?acao=procedimento_trabalhar&id_procedimento=148265` },
  } as unknown as Document;
}

function httpFalso(respostas: (url: string) => string) {
  const pedidos: string[] = [];
  const http = {
    obter: async (url: string) => {
      pedidos.push(`GET ${url}`);
      return pagina(respostas(url), url);
    },
  } as unknown as Http;
  return { http, pedidos };
}

export async function verificarReal(teste: (nome: string, fn: () => void | Promise<void>) => Promise<void>): Promise<void> {
  const arv = lerArvoreDoHtml(COMPLETA, urlDe('arvore_completa.html'));
  assert.ok(arv, 'árvore real lida');

  await teste('árvore da tela: completa sem pasta fechada; com pastas fechadas, incompleta', () => {
    assert.equal(arvoreCompleta(COMPLETA), true, 'abrir_pastas=1: toda pasta tem documento');
    assert.equal(arvoreCompleta(FECHADA), false, 'tela inicial: pastas fechadas');
    assert.equal(arvoreCompleta('<script>Nos[0] = new infraArvoreNo("PROCESSO","1",null,"","","P","T");</script>'), true, 'sem pastas');
    assert.equal(arv.completa, true);
    assert.equal(arv.documentos.length, 43);
    assert.equal(lerArvoreDoHtml('<html><body>carregando</body></html>', RAIZ), null, 'não é a árvore');
  });
  await teste('árvore da tela: completa custa 0 requisição; pastas fechadas, 1 (abrir_pastas)', async () => {
    const um = httpFalso(() => COMPLETA);
    const lida = await arvoreCompletaAtual(telaDoProcesso(COMPLETA), um.http);
    assert.equal(lida.documentos.length, 43);
    assert.equal(um.pedidos.length, 0, 'a árvore da tela basta');
    assert.equal(arvoreDaTela(telaDoProcesso(FECHADA))?.completa, false);
    const dois = httpFalso(() => COMPLETA);
    const toda = await arvoreCompletaAtual(telaDoProcesso(FECHADA), dois.http);
    assert.equal(toda.documentos.length, 43);
    assert.equal(dois.pedidos.length, 1);
    assert.match(dois.pedidos[0], /abrir_pastas=1/);
  });

  // ------------------------------------------------------------ ordenar

  const opcoes = [...TELA_ORDENAR.matchAll(/<option value="(\d+)"[^>]*>([^<]*)/g)].map((m) => ({ value: m[1], texto: m[2] }));
  /** Documento da árvore real que NÃO é o primeiro: "Despacho teste" (0094793), id 148268 na árvore. */
  const alvo = arv.documentos.find((d) => d.numero === '0094793');
  assert.ok(alvo);
  const valorNaTela = opcoes.find((o) => o.texto.includes('(0094793)'))?.value;

  function ordenar(primeiroDepois: string) {
    const enviados: Array<{ url: string; campos: ReadonlyArray<readonly [string, string]> }> = [];
    const pedidos: string[] = [];
    const http = {
      obter: async (url: string) => {
        pedidos.push(url);
        return pagina(TELA_ORDENAR, url);
      },
      enviar: async (url: string, campos: ReadonlyArray<readonly [string, string]>) => {
        enviados.push({ url, campos });
        return pagina('<html><body></body></html>', url);
      },
    } as unknown as Http;
    let relidas = 0;
    const reler = async () => {
      relidas++;
      return { documentos: [{ numero: primeiroDepois }] };
    };
    return { http, enviados, pedidos, reler, relidas: () => relidas };
  }

  await teste('ordenar (ids reais): o value da tela não é o id da árvore; casa pelo nº SEI', async () => {
    assert.equal(valorNaTela, '92343');
    assert.equal(alvo.id, '148268');
    assert.ok(!opcoes.some((o) => o.value === alvo.id), 'o id da árvore não existe na tela de ordenar');
    const t = ordenar(alvo.numero);
    await porEmPrimeiro(t.http, arv, alvo.numero, t.reler);
    assert.equal(t.pedidos.length, 1, 'tela de ordenar: 1 GET');
    assert.match(t.pedidos[0], /acao=arvore_ordenar/);
    assert.equal(t.enviados.length, 1, 'Salvar: 1 POST');
    assert.equal(t.relidas(), 1, 'conferência pela releitura de quem chama');
    const campos = new Map(t.enviados[0].campos);
    const ordem = lerLupa(campos.get('hdnRelProtocoloProtocolo') ?? '').map((i) => i.id);
    assert.deepEqual(ordem, [valorNaTela, ...opcoes.map((o) => o.value).filter((v) => v !== valorNaTela)], 'mesma lista, alvo primeiro');
    assert.equal((campos.get('hdnRelProtocoloProtocolo') ?? '').split(LUPA_ITEM).length, opcoes.length);
    assert.ok(campos.has('sbmSalvar'), 'botão Salvar no POST');
    assert.ok(!campos.has('selRelProtocoloProtocolo'), 'o select da lupa não vai como campo');
  });
  await teste('ordenar: nº SEI sem parênteses na tela ("Despacho 0103947")', async () => {
    const t = ordenar('0103947');
    await porEmPrimeiro(t.http, arv, '0103947', t.reler);
    const ordem = lerLupa(new Map(t.enviados[0].campos).get('hdnRelProtocoloProtocolo') ?? '').map((i) => i.id);
    assert.equal(ordem[0], '100608');
  });
  await teste('ordenar: o SEI não confirmou (outro primeiro na releitura)', async () => {
    const t = ordenar(arv.documentos[0].numero);
    await assert.rejects(porEmPrimeiro(t.http, arv, alvo.numero, t.reler), /não confirmou a nova ordem/);
  });
  await teste('ordenar: já é o primeiro: nenhuma requisição', async () => {
    const t = ordenar(arv.documentos[0].numero);
    await porEmPrimeiro(t.http, arv, arv.documentos[0].numero, t.reler);
    assert.equal(t.pedidos.length + t.enviados.length + t.relidas(), 0);
  });
  await teste('ordenar: documento fora da lista: erro claro, nada enviado', async () => {
    const t = ordenar('');
    await assert.rejects(porEmPrimeiro(t.http, arv, '9999999', t.reler), /não apareceu na tela/);
    assert.equal(t.enviados.length, 0);
  });

  // ------------------------------------------------------------ criação pelo núcleo, com a árvore da tela

  const CFG: Config = { tipoId: '5', tipoNome: 'Despacho', processos: [], auto: true, botao: true };
  /** Tela de cadastro: o `#frmDocumentoCadastro` da tela de alteração, apontando para `documento_cadastrar`. */
  const CADASTRO = htmlDe('despacho_alterar.html')
    .replace(/acao=documento_alterar&acao_origem=documento_alterar/g, 'acao=documento_cadastrar&acao_origem=documento_cadastrar')
    .replace(/(id="txtDescricao"[^>]*value=")[^"]*"/, '$1"');

  function servidor(o: { cadastroFalha?: 'rede' | 'validacao' } = {}) {
    const pedidos: string[] = [];
    const resp = (url: string, html: string) => {
      const bytes = new Uint8Array([...html].map((c) => c.charCodeAt(0) & 0xff));
      return { url: new URL(url, RAIZ).href, status: 200, arrayBuffer: async () => bytes.buffer } as unknown as Response;
    };
    const fetch = (async (u: string, init?: RequestInit) => {
      const post = init?.method === 'POST';
      const corpo = String(init?.body ?? '');
      pedidos.push(`${post ? 'POST' : 'GET'} ${/acao=([a-z_]+)/.exec(u)?.[1] ?? u}${/escolher_tipo/.test(u) && /hdnIdSerie=\d/.test(corpo) ? ' (tipo)' : ''}`);
      if (/acao=documento_escolher_tipo&/.test(u)) {
        if (post && /hdnIdSerie=\d/.test(corpo)) return resp('controlador.php?acao=documento_cadastrar&acao_origem=documento_escolher_tipo&id_serie=5', CADASTRO);
        return resp(u, htmlDe('p_documento_escolher_tipo.html'));
      }
      if (/acao=documento_cadastrar&/.test(u)) {
        if (o.cadastroFalha === 'rede') throw new TypeError('Failed to fetch');
        if (o.cadastroFalha === 'validacao') return resp(u, '<html><body><textarea id="txaInfraValidacao" name="txaInfraValidacao">Assunto obrigatório.</textarea></body></html>');
        return resp('controlador.php?acao=arvore_visualizar&acao_origem=documento_gerar&id_procedimento=148265&id_documento=999001', '<html><body>ok</body></html>');
      }
      return resp(u, '<html><body>?</body></html>');
    }) as unknown as typeof globalThis.fetch;
    return { pedidos, deps: { fetch } };
  }
  const opcoesCriacao = (deps: { fetch: typeof globalThis.fetch }, vistos?: string[][]) => ({
    base: urlDe('arvore_completa.html'),
    viva: null,
    deps,
    aoVerTipos: (t: Array<{ nome: string }>) => vistos?.push(t.map((x) => x.nome)),
  });

  await teste('criação com a árvore da tela: 4 requisições, tela de tipos uma vez só', async () => {
    const s = servidor();
    const vistos: string[][] = [];
    const r = await criarNaTela(CFG, arv as Arvore, opcoesCriacao(s.deps, vistos));
    assert.deepEqual(r, { id: '999001', nome: 'Despacho' });
    assert.deepEqual(s.pedidos, ['GET documento_escolher_tipo', 'POST documento_escolher_tipo', 'POST documento_escolher_tipo (tipo)', 'POST documento_cadastrar']);
    assert.ok(!s.pedidos.some((p) => /procedimento_visualizar|procedimento_trabalhar|pesquisa/.test(p)), 'nem pesquisa rápida nem árvore');
    assert.equal(vistos.length, 1);
    assert.ok(vistos[0].includes('Despacho'));
  });
  await teste('criação: id com outro nome neste SEI: para na tela de tipos, nada gravado', async () => {
    const s = servidor();
    await assert.rejects(criarNaTela({ ...CFG, tipoNome: 'Termo de Abertura' }, arv as Arvore, opcoesCriacao(s.deps)), (e) => e instanceof ErroTermo && e.motivo === 'tipo-diferente');
    assert.ok(!s.pedidos.some((p) => /\(tipo\)|documento_cadastrar/.test(p)));
  });
  await teste('criação: id fora da lista da unidade: sem-tipo, nada gravado', async () => {
    const s = servidor();
    await assert.rejects(criarNaTela({ ...CFG, tipoId: '424242' }, arv as Arvore, opcoesCriacao(s.deps)), (e) => e instanceof ErroTermo && e.motivo === 'sem-tipo');
    assert.ok(!s.pedidos.some((p) => /\(tipo\)|documento_cadastrar/.test(p)));
  });
  await teste('criação: o cadastro saiu e a resposta falhou: talvez-criado', async () => {
    const s = servidor({ cadastroFalha: 'rede' });
    await assert.rejects(criarNaTela(CFG, arv as Arvore, opcoesCriacao(s.deps)), (e) => e instanceof ErroTermo && e.motivo === 'talvez-criado');
  });
  await teste('criação: o SEI recusou o cadastro (validação): não criado, sem "talvez"', async () => {
    const s = servidor({ cadastroFalha: 'validacao' });
    await assert.rejects(criarNaTela(CFG, arv as Arvore, opcoesCriacao(s.deps)), (e) => !(e instanceof ErroTermo) && /Assunto obrigatório/.test((e as Error).message));
  });

  // ------------------------------------------------------------ botão

  await teste('botão na barra do processo: depois do Incluir Documento, uma vez só', async () => {
    const { document } = parseHTML(
      '<html><body><div id="divArvoreAcoes"><a href="controlador.php?acao=documento_escolher_tipo&id_procedimento=1" tabindex="451"><img id="x" src="svg/documento_incluir.svg" title="Incluir Documento" class="infraCorBarraSistema"/></a><a href="controlador.php?acao=procedimento_alterar"><img src="svg/b.svg"/></a></div></body></html>',
    );
    const barra = document.getElementById('divArvoreAcoes') as unknown as Element;
    let cliques = 0;
    assert.equal(instalarBotao(barra, 'Incluir "Termo" e pôr em primeiro', async () => void cliques++), true);
    assert.equal(instalarBotao(barra, 'outro', async () => {}), true);
    const botoes = barra.querySelectorAll(`[${MARCA_BOTAO}]`);
    assert.equal(botoes.length, 1, 'não duplica');
    const b = botoes[0] as HTMLAnchorElement;
    assert.match(b.previousElementSibling?.getAttribute('href') ?? '', /documento_escolher_tipo/, 'logo depois do Incluir Documento');
    assert.equal(b.getAttribute('title'), 'Incluir "Termo" e pôr em primeiro');
    assert.equal(b.getAttribute('tabindex'), '451');
    const img = b.querySelector('img');
    assert.equal(img?.getAttribute('src'), 'svg/documento_incluir.svg', 'ícone do SEI');
    assert.ok(!img?.hasAttribute('id') && !img?.hasAttribute('title'), 'sem id nem title repetidos');
    b.dispatchEvent(new (document.defaultView as unknown as typeof globalThis).Event('click'));
    b.dispatchEvent(new (document.defaultView as unknown as typeof globalThis).Event('click'));
    await new Promise((r) => setTimeout(r, 0));
    assert.equal(cliques, 1, 'clique duplo durante a criação não cria dois');
  });
  await teste('barra de documento (sem Incluir Documento): sem botão', () => {
    const { document } = parseHTML('<html><body><div id="divArvoreAcoes"><a href="controlador.php?acao=documento_alterar"><img src="a.svg"/></a></div></body></html>');
    const barra = document.getElementById('divArvoreAcoes') as unknown as Element;
    assert.equal(instalarBotao(barra, 't', async () => {}), false);
    assert.equal(barra.querySelectorAll(`[${MARCA_BOTAO}]`).length, 0);
  });
}
