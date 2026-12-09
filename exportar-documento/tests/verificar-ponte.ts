import assert from 'node:assert/strict';
import { parseHTML } from 'linkedom';
import {
  ATRIBUTO_PEDIDO,
  ATRIBUTO_PRONTO,
  ATRIBUTO_RESPOSTA,
  EVENTO_FIM,
  EVENTO_PEDIDO,
  instalarPonte,
  lerPedido,
  tratarPedido,
  type JanelaDaPonte,
  type RespostaExportar,
} from '../src/ponte';

type Teste = (nome: string, fn: () => void | Promise<void>) => Promise<void>;

function tela(): { doc: Document; ev: new (t: string) => Event } {
  const { document, window } = parseHTML('<!DOCTYPE html><html><body><iframe id="ifrVisualizacao"></iframe></body></html>');
  const doc = document as unknown as Document;
  const conteudo = parseHTML('<!DOCTYPE html><html><body><p>Texto do documento</p></body></html>').document as unknown as Document;
  Object.defineProperty(doc.getElementById('ifrVisualizacao'), 'contentDocument', { configurable: true, get: () => conteudo });
  return { doc, ev: (window as unknown as { CustomEvent: new (t: string) => Event }).CustomEvent };
}

export async function verificarPonte(teste: Teste): Promise<void> {
  await teste('ponte: le so pedidos validos do atributo', () => {
    const { doc } = tela();
    assert.equal(lerPedido(doc), null);
    doc.documentElement.setAttribute(ATRIBUTO_PEDIDO, '{nao e json');
    assert.equal(lerPedido(doc), null);
    doc.documentElement.setAttribute(ATRIBUTO_PEDIDO, JSON.stringify({ id: '1', acao: 'apagar-tudo' }));
    assert.equal(lerPedido(doc), null);
    doc.documentElement.setAttribute(ATRIBUTO_PEDIDO, JSON.stringify({ id: '2', acao: 'docx', alvo: 'ifrVisualizacao', nome: 'Oficio (SEI nº 1)', extra: 'x' }));
    assert.deepEqual(lerPedido(doc), { id: '2', acao: 'docx', alvo: 'ifrVisualizacao', nome: 'Oficio (SEI nº 1)' });
  });

  await teste('ponte: DOCX baixa o arquivo gerado pelo html-to-docx da pagina; sem a biblioteca, responde sem-biblioteca', async () => {
    const { doc } = tela();
    const baixados: string[] = [];
    const proto = Object.getPrototypeOf(doc.createElement('a')) as { click: () => void };
    const original = proto.click;
    proto.click = function (this: HTMLAnchorElement) {
      baixados.push(this.getAttribute('download') ?? '');
    };
    const globais = globalThis as { URL: typeof URL };
    const urlAntes = { c: globais.URL.createObjectURL, r: globais.URL.revokeObjectURL };
    globais.URL.createObjectURL = () => 'blob:falso';
    globais.URL.revokeObjectURL = () => {};
    try {
      const chamadas: string[] = [];
      const janela: JanelaDaPonte = {
        HTMLToDOCX: async (html) => {
          chamadas.push(html);
          return new Uint8Array([80, 75]);
        },
      };
      const r = await tratarPedido(doc, janela, { ultimo: null }, { id: 'a', acao: 'docx', alvo: 'ifrVisualizacao', nome: 'Oficio 1 (SEI nº 7)' });
      assert.deepEqual(r, { id: 'a', ok: true });
      assert.deepEqual(baixados, ['Oficio 1 (SEI nº 7).docx']);
      assert.match(chamadas[0] ?? '', /Texto do documento/);
      const sem = await tratarPedido(doc, {}, { ultimo: null }, { id: 'b', acao: 'docx', alvo: 'ifrVisualizacao' });
      assert.deepEqual(sem, { id: 'b', ok: false, erro: 'sem-biblioteca' });
      const semDoc = await tratarPedido(doc, janela, { ultimo: null }, { id: 'c', acao: 'docx', alvo: 'nao-existe' });
      assert.deepEqual(semDoc, { id: 'c', ok: false, erro: 'sem-documento' });
    } finally {
      proto.click = original;
      globais.URL.createObjectURL = urlAntes.c;
      globais.URL.revokeObjectURL = urlAntes.r;
    }
  });

  await teste('ponte: pedido por atributo + evento recebe resposta por atributo + evento (uma instalacao so)', async () => {
    const { doc, ev } = tela();
    const janela: JanelaDaPonte = {};
    instalarPonte(doc, janela);
    instalarPonte(doc, janela);
    assert.equal(doc.documentElement.getAttribute(ATRIBUTO_PRONTO), '1');
    const fins: RespostaExportar[] = [];
    doc.addEventListener(EVENTO_FIM, () => fins.push(JSON.parse(doc.documentElement.getAttribute(ATRIBUTO_RESPOSTA) ?? 'null')));
    doc.documentElement.setAttribute(ATRIBUTO_PEDIDO, JSON.stringify({ id: 'z', acao: 'docx', alvo: 'ifrVisualizacao' }));
    doc.dispatchEvent(new ev(EVENTO_PEDIDO));
    assert.equal(doc.documentElement.hasAttribute(ATRIBUTO_PEDIDO), false, 'o pedido sai do atributo');
    await new Promise((r) => setTimeout(r, 5));
    assert.deepEqual(fins, [{ id: 'z', ok: false, erro: 'sem-biblioteca' }], 'um unico tratamento, sem duplicar');
    doc.dispatchEvent(new ev(EVENTO_PEDIDO));
    await new Promise((r) => setTimeout(r, 5));
    assert.equal(fins.length, 1, 'evento sem pedido nao responde');
  });

  await teste('ponte: Google Docs sem resultado anterior nao copia', async () => {
    const { doc } = tela();
    const sig = await tratarPedido(doc, {}, { ultimo: null }, { id: 's', acao: 'gdocs', alvo: 'x', nivel: 'sigiloso' });
    assert.equal(sig.erro, 'sigiloso');
    const r = await tratarPedido(doc, {}, { ultimo: null }, { id: 'g', acao: 'gdocs-copiar' });
    assert.deepEqual(r, { id: 'g', ok: false, erro: 'sem-pedido' });
  });
}
