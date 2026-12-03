/**
 * Testes com HTML: a ordenação sobre a tela real "Ordenar Árvore do Processo" (captura do SEI 4.1 em
 * sei-nucleo/tests/fixtures) e o botão montado numa barra com a marcação do SEI.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOMParser, parseHTML } from 'linkedom';
import { lerLupa, LUPA_ITEM } from '../../sei-nucleo/src/formulario/formulario';
import type { Sei } from '../../sei-nucleo/src/sei';
import { definirAnalisador } from '../../sei-nucleo/src/sessao/dom';
import type { Pagina } from '../../sei-nucleo/src/sessao/http';
import { instalarBotao, MARCA_BOTAO } from '../src/barra';
import { porEmPrimeiro } from '../src/ordenar';

const parser = new DOMParser();
definirAnalisador((html) => parser.parseFromString(html, 'text/html') as unknown as Document);

function pagina(html: string, url: string): Pagina {
  let doc: Document | null = null;
  return {
    url,
    status: 200,
    html,
    get doc() {
      return (doc ??= parser.parseFromString(html, 'text/html') as unknown as Document);
    },
  };
}

const AQUI = dirname(fileURLToPath(import.meta.url));
const bruto = readFileSync(join(AQUI, '../../sei-nucleo/tests/fixtures/sei41/p_arvore_ordenar.html'), 'utf8');
const URL_ORDENAR = /^<!-- url: (.*?) -->/.exec(bruto)?.[1] ?? '';
const TELA = bruto.replace(/^<!-- url: .*? -->\r?\n/, '');

export async function verificarReal(teste: (nome: string, fn: () => void | Promise<void>) => Promise<void>): Promise<void> {
  const ids = [...TELA.matchAll(/<option value="(\d+)"/g)].map((m) => m[1]);
  const alvo = ids[3];

  function seiFalso(primeiroDepois: string) {
    const enviados: Array<{ url: string; campos: ReadonlyArray<readonly [string, string]> }> = [];
    let leituras = 0;
    const arvore = () => ({
      idProcedimento: '148265',
      documentos: [{ id: leituras++ === 0 ? ids[0] : primeiroDepois, numero: '' }],
      acoesProcesso: [URL_ORDENAR],
      links: [],
    });
    const sei = {
      arvore: async () => arvore(),
      invalidar: () => {},
      http: {
        obter: async (url: string) => pagina(TELA, new URL(url, 'https://treinamento.sei.sp.gov.br/sei/').href),
        enviar: async (url: string, campos: ReadonlyArray<readonly [string, string]>) => {
          enviados.push({ url, campos });
          return pagina('<html><body></body></html>', url);
        },
      },
    } as unknown as Sei;
    return { sei, enviados };
  }

  await teste('tela real de ordenar: o documento vai para o topo e o Salvar é enviado', async () => {
    assert.ok(ids.length >= 5 && URL_ORDENAR.includes('acao=arvore_ordenar'), 'captura com a lista e o endereço');
    const { sei, enviados } = seiFalso(alvo);
    await porEmPrimeiro(sei, 'P1', { id: alvo });
    assert.equal(enviados.length, 1);
    const campos = new Map(enviados[0].campos);
    assert.match(enviados[0].url, /acao=arvore_ordenar/);
    const ordem = lerLupa(campos.get('hdnRelProtocoloProtocolo') ?? '').map((i) => i.id);
    assert.deepEqual(ordem, [alvo, ...ids.filter((i) => i !== alvo)], 'mesma lista, alvo primeiro');
    assert.ok((campos.get('hdnRelProtocoloProtocolo') ?? '').split(LUPA_ITEM).length === ids.length);
    assert.ok(campos.has('sbmSalvar'), 'botão Salvar no POST');
    assert.ok(!campos.has('selRelProtocoloProtocolo'), 'o select da lupa não vai como campo');
  });
  await teste('tela real de ordenar: o SEI não confirmou (outro primeiro na releitura)', async () => {
    const { sei } = seiFalso(ids[0]);
    await assert.rejects(porEmPrimeiro(sei, 'P1', { id: alvo }), /não confirmou a nova ordem/);
  });
  await teste('já é o primeiro: nada é enviado', async () => {
    const { sei, enviados } = seiFalso(ids[0]);
    await porEmPrimeiro(sei, 'P1', { id: ids[0] });
    assert.equal(enviados.length, 0);
  });
  await teste('documento fora da lista: erro claro, nada enviado', async () => {
    const { sei, enviados } = seiFalso(ids[0]);
    await assert.rejects(porEmPrimeiro(sei, 'P1', { id: '1', numero: '9999999' }), /não apareceu na tela/);
    assert.equal(enviados.length, 0);
  });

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
