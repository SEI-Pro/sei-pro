import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { inflateRawSync } from 'node:zlib';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';
import { verificarPonte } from './verificar-ponte';
import {
  prepararDocumentoParaExportacao,
  normalizarCor,
  paraLetra,
  textoJaTemPrefixo,
  origemDoDocumento,
  urlDaMesmaOrigem,
} from '../src/sanitizar';
import {
  gerarBlobDocx,
  exportarParaGoogleDocs,
  copiarRichTextSincrono,
  OPCOES_DOCX_A4,
  URL_GOOGLE_DOCS_NOVO,
  type ConteudoCopia,
  type HtmlToDocxFn,
} from '../src/exportar';

let total = 0;
async function teste(nome: string, fn: () => void | Promise<void>) {
  await fn();
  console.log(`OK ${++total}: ${nome}`);
}

/** Leitor minimo de entradas ZIP (store/deflate) para inspecionar word/document.xml do .docx real. */
function lerEntradaZip(buf: Buffer, alvo: string): string | null {
  let offset = 0;
  while (offset + 30 <= buf.length) {
    const sig = buf.readUInt32LE(offset);
    if (sig !== 0x04034b50) break;
    const metodo = buf.readUInt16LE(offset + 8);
    const tamComp = buf.readUInt32LE(offset + 18);
    const tamNome = buf.readUInt16LE(offset + 26);
    const tamExtra = buf.readUInt16LE(offset + 28);
    const nome = buf.toString('utf8', offset + 30, offset + 30 + tamNome);
    const inicioDados = offset + 30 + tamNome + tamExtra;
    const dados = buf.subarray(inicioDados, inicioDados + tamComp);
    if (nome === alvo) {
      if (metodo === 0) return dados.toString('utf8');
      if (metodo === 8) return inflateRawSync(dados).toString('utf8');
      return null;
    }
    offset = inicioDados + tamComp;
  }
  return null;
}

function carregarHtmlToDocxReal(): HtmlToDocxFn {
  const codigo = readFileSync(new URL('../../dist/js/lib/html-to-docx.browser.js', import.meta.url), 'utf8');
  const ctx: Record<string, unknown> = {
    Buffer,
    console,
    setTimeout,
    clearTimeout,
    URL,
    Blob,
    Uint8Array,
    ArrayBuffer,
    DataView,
    TextEncoder,
    TextDecoder,
    atob,
    btoa,
    XMLHttpRequest: class XMLHttpRequest { open() {} },
    location: { host: 'sei.local', href: 'https://sei.local/', protocol: 'https:' },
    crypto: globalThis.crypto,
    performance: globalThis.performance,
  };
  ctx.global = ctx;
  ctx.window = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);
  vm.runInContext(codigo, ctx);
  const fn = ctx.HTMLToDOCX as HtmlToDocxFn | undefined;
  assert.equal(typeof fn, 'function', 'HTMLToDOCX deve estar disponivel no bundle browser');
  return fn!;
}

const htmlToDocxReal = carregarHtmlToDocxReal();

await teste('normalizarCor converte rgb, rgba, hex3 e nomes para #rrggbb', () => {
  assert.equal(normalizarCor('rgb(230, 230, 230)'), '#e6e6e6');
  assert.equal(normalizarCor('rgba(0, 0, 0, 0)'), null);
  assert.equal(normalizarCor('transparent'), null);
  assert.equal(normalizarCor('#abc'), '#aabbcc');
  assert.equal(normalizarCor('#0066CC'), '#0066cc');
  assert.equal(normalizarCor('yellow'), '#ffff00');
});

await teste('fixture real despacho_visualizar.html: remove <head>, <style>, <script>, .imgBgAncora e CSS sem poluir o DOCX', async () => {
  const fixture = readFileSync(new URL('../../sei-nucleo/tests/fixtures/sei41/despacho_visualizar.html', import.meta.url), 'utf8');
  const { document } = parseHTML(fixture);

  const prep = await prepararDocumentoParaExportacao(document as unknown as Document, { destino: 'docx' });

  // Nao pode haver duplo <html>/<body> nem restos de CSS/JS/UI do SEI Pro
  assert.equal((prep.htmlCompleto.match(/<html\b/gi) ?? []).length, 1);
  assert.equal((prep.htmlCompleto.match(/<body\b/gi) ?? []).length, 1);
  assert.ok(!prep.htmlCorpo.includes('<style'), 'Nao deve conter <style>');
  assert.ok(!prep.htmlCorpo.includes('<script'), 'Nao deve conter <script>');
  assert.ok(!prep.htmlCorpo.includes('CONFIGURAÇÕES DE IMPRESSÃO'), 'Nao deve conter .imgBgAncora');
  assert.ok(!prep.htmlCorpo.includes('p.Citacao'), 'Nao deve vazar CSS do SEI');
  assert.ok(!prep.htmlCorpo.includes('onclick='), 'Nao deve manter handlers onclick');
  assert.ok(prep.htmlCorpo.includes('Governo do Estado de São Paulo') || prep.htmlCorpo.includes('Governo do Estado'));
  assert.ok(prep.htmlCorpo.includes('Processo nº 99906.713-630.000032/2025-82'));

  // Conversao real para .docx e inspecao do word/document.xml
  const blob = await gerarBlobDocx(document as unknown as Document, htmlToDocxReal, { titulo: 'Despacho' });
  const zipBuf = Buffer.from(await blob.arrayBuffer());
  const xml = lerEntradaZip(zipBuf, 'word/document.xml');
  assert.ok(xml, 'word/document.xml deve existir no .docx gerado');
  assert.ok(!xml.includes('p.Citacao'), 'word/document.xml nao pode conter regras CSS');
  assert.ok(!xml.includes('imgBgAncora'), 'word/document.xml nao pode conter CSS/UI do SEI Pro');
  assert.ok(!xml.includes('document.addEventListener'), 'word/document.xml nao pode conter JS do SEI');
  assert.ok(xml.includes('99906.713-630.000032/2025-82'), 'word/document.xml deve conter o texto do despacho');
  assert.ok(xml.includes('w:w="11906"') && xml.includes('w:h="16838"'), 'Pagina deve ser A4');
});

await teste('tabelas com bordas, colspan, rowspan, larguras e sombreamento geram XML de tabela formatado no DOCX', async () => {
  const html = `<!DOCTYPE html><html><head><style>.t{width:100%}</style></head><body>
    <table border="1" style="width:100%">
      <colgroup><col width="50%"><col width="50%"></colgroup>
      <thead>
        <tr>
          <th colspan="2" bgcolor="#e6e6e6" style="text-align:center;font-weight:bold">Resumo Orcamentario</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td rowspan="2" style="width:40%;vertical-align:middle">Item 1</td>
          <td style="width:60%;text-align:right">R$ 1.000,00</td>
        </tr>
        <tr>
          <td style="width:60%;text-align:right">R$ 2.000,00</td>
        </tr>
      </tbody>
    </table>
    <table border="0" style="width:100%">
      <tr><td>Tabela de layout sem borda</td></tr>
    </table>
  </body></html>`;
  const { document } = parseHTML(html);

  const prep = await prepararDocumentoParaExportacao(document as unknown as Document, { destino: 'docx' });
  assert.ok(!prep.htmlCorpo.includes('<colgroup'), 'colgroup redundante deve ser removido');
  assert.ok(prep.htmlCorpo.includes('border-collapse:collapse'), 'tabela deve ter border-collapse');
  assert.ok(prep.htmlCorpo.includes('border-top:1px solid #000000'), 'celula de tabela com border=1 deve receber bordas explicitas');
  assert.ok(prep.htmlCorpo.includes('background-color:#e6e6e6'), 'bgcolor deve virar background-color inline');

  const blob = await gerarBlobDocx(document as unknown as Document, htmlToDocxReal);
  const zipBuf = Buffer.from(await blob.arrayBuffer());
  const xml = lerEntradaZip(zipBuf, 'word/document.xml');
  assert.ok(xml, 'word/document.xml deve existir');
  assert.ok(xml.includes('<w:tcBorders>'), 'celulas com borda devem gerar w:tcBorders');
  assert.ok(xml.includes('<w:gridSpan w:val="2"/>'), 'colspan=2 deve gerar w:gridSpan');
  assert.ok(xml.includes('<w:vMerge w:val="restart"/>'), 'rowspan=2 deve gerar w:vMerge');
  assert.ok(xml.includes('w:fill="e6e6e6"') || xml.includes('w:fill="E6E6E6"'), 'sombreamento de cabecalho deve existir');
  assert.ok(xml.includes('Resumo Orcamentario'));
});

await teste('materializa contadores CSS ::before do SEI (Item_Nivel1/2, Inciso Romano, Alinea)', async () => {
  const html = `<!DOCTYPE html><html><body>
    <p class="Item_Nivel1">DO OBJETO</p>
    <p class="Item_Nivel2">Especificacao tecnica</p>
    <p class="Item_Inciso_Romano">Primeiro inciso</p>
    <p class="Item_Inciso_Romano">Segundo inciso</p>
    <p class="Item_Alinea_Letra">Primeira alinea</p>
    <p class="Item_Alinea_Letra">Segunda alinea</p>
  </body></html>`;
  const { document } = parseHTML(html);

  const prep = await prepararDocumentoParaExportacao(document as unknown as Document, { destino: 'docx' });
  assert.ok(prep.textoPlano.includes('1. DO OBJETO'));
  assert.ok(prep.textoPlano.includes('1.1. Especificacao tecnica'));
  assert.ok(prep.textoPlano.includes('I - Primeiro inciso'));
  assert.ok(prep.textoPlano.includes('II - Segundo inciso'));
  assert.ok(prep.textoPlano.includes('a) Primeira alinea'));
  assert.ok(prep.textoPlano.includes('b) Segunda alinea'));
});

await teste('suspende modo escuro durante leitura de estilos e restaura DOM original', async () => {
  const html = `<!DOCTYPE html><html data-spro-tema="escuro" class="dark-mode"><body class="dark-mode">
    <p id="p1">Texto principal</p>
    <button data-spro-original="" type="button">Ver original</button>
  </body></html>`;
  const { document } = parseHTML(html);
  const doc = document as unknown as Document;

  // Simula getComputedStyle que responde cores escuras quando modo escuro esta ativo
  const winFake = {
    getComputedStyle(el: Element) {
      const escuro = doc.documentElement.classList.contains('dark-mode') || !doc.documentElement.hasAttribute('data-spro-original');
      return {
        display: 'block',
        textAlign: 'justify',
        fontWeight: '400',
        fontStyle: 'normal',
        textDecorationLine: 'none',
        textDecoration: 'none',
        fontSize: '16px',
        fontFamily: 'Calibri, sans-serif',
        color: escuro ? 'rgb(231, 233, 236)' : 'rgb(0, 0, 0)',
        backgroundColor: escuro ? 'rgb(26, 29, 33)' : 'rgb(255, 255, 255)',
        textIndent: '94.5px',
        marginLeft: '0px',
        marginTop: '8px',
        marginBottom: '8px',
        lineHeight: '24px',
        textTransform: 'none',
        borderTopStyle: 'none',
        borderRightStyle: 'none',
        borderBottomStyle: 'none',
        borderLeftStyle: 'none',
        borderTopWidth: '0px',
        borderRightWidth: '0px',
        borderBottomWidth: '0px',
        borderLeftWidth: '0px',
        borderTopColor: 'rgb(0, 0, 0)',
        borderRightColor: 'rgb(0, 0, 0)',
        borderBottomColor: 'rgb(0, 0, 0)',
        borderLeftColor: 'rgb(0, 0, 0)',
        verticalAlign: 'baseline',
        paddingTop: '0px',
        paddingLeft: '0px',
      };
    },
  };
  Object.defineProperty(doc, 'defaultView', { value: winFake, configurable: true });

  const prep = await prepararDocumentoParaExportacao(doc, { destino: 'docx' });

  // Cores de modo escuro NAO podem vazar para o documento exportado
  assert.ok(!prep.htmlCorpo.includes('#e7e9ec'), 'Cor de texto do modo escuro nao pode vazar');
  assert.ok(!prep.htmlCorpo.includes('#1a1d21'), 'Cor de fundo do modo escuro nao pode vazar');
  assert.ok(!prep.htmlCorpo.includes('Ver original'), 'Botao do SEI Pro deve ser removido');
  assert.ok(prep.htmlCorpo.includes('text-indent:70.9pt'), 'Recuo de primeira linha deve ser preservado em pt');

  // DOM original deve continuar no modo escuro sem alteracao
  assert.equal(doc.documentElement.classList.contains('dark-mode'), true);
  assert.equal(doc.body.classList.contains('dark-mode'), true);
  assert.equal(doc.documentElement.hasAttribute('data-spro-original'), false);
});

await teste('exportarParaGoogleDocs pede a copia ANTES de a preparacao terminar e so depois abre docs.new', async () => {
  const html = `<!DOCTYPE html><html><head><style>body{color:red}</style></head><body>
    <p style="font-weight:bold;text-align:center">OFICIO 01/2026</p>
    <img src="/sei/imagens/logo.png">
    <table border="1"><tr><td>Coluna A</td><td>Coluna B</td></tr></table>
  </body></html>`;
  const { document } = parseHTML(html);
  Object.defineProperty(document, 'URL', { value: 'https://sei.exemplo.gov.br/sei/controlador.php?acao=documento_visualizar', configurable: true });

  let imagemResolvida = false;
  let copiaPedidaAntesDaImagem = false;
  let htmlCopiado = '';
  let textoCopiado = '';
  let urlAberta = '';
  const ordem: string[] = [];

  const promessa = exportarParaGoogleDocs(document as unknown as Document, {
    resolverImagem: async () => {
      await new Promise((r) => setTimeout(r, 20));
      imagemResolvida = true;
      return 'data:image/png;base64,AAAA';
    },
    copiar: async (conteudo: Promise<ConteudoCopia>) => {
      copiaPedidaAntesDaImagem = !imagemResolvida;
      ordem.push('copiar');
      const c = await conteudo;
      htmlCopiado = c.htmlCompleto;
      textoCopiado = c.textoPlano;
      return true;
    },
    abrirAba: (u) => {
      ordem.push('abrir');
      urlAberta = u;
      return true;
    },
  });
  // A copia foi pedida na mesma volta do "clique" (sem await antes)
  assert.deepEqual(ordem, ['copiar']);
  const res = await promessa;

  assert.equal(copiaPedidaAntesDaImagem, true, 'a copia deve ser pedida antes de as imagens serem buscadas');
  assert.deepEqual(ordem, ['copiar', 'abrir'], 'a aba so abre depois da copia');
  assert.equal(res.copiado, true);
  assert.equal(res.aberto, true);
  assert.equal(urlAberta, URL_GOOGLE_DOCS_NOVO);
  assert.ok(htmlCopiado.includes('OFICIO 01/2026'));
  assert.ok(htmlCopiado.includes('data:image/png;base64,AAAA'), 'imagem ja embutida no HTML copiado');
  assert.ok(htmlCopiado.includes('border-collapse:collapse'));
  assert.ok(!htmlCopiado.includes('<style'));
  assert.ok(textoCopiado.includes('Coluna A'));
});

await teste('exportarParaGoogleDocs: copia falhou -> nao abre a aba e devolve o HTML pronto para um segundo clique', async () => {
  const { document } = parseHTML('<!DOCTYPE html><html><body><p>Texto</p></body></html>');
  let abriu = false;
  const res = await exportarParaGoogleDocs(document as unknown as Document, {
    copiar: async () => false,
    abrirAba: () => {
      abriu = true;
      return true;
    },
  });
  assert.equal(res.copiado, false);
  assert.equal(res.aberto, false);
  assert.equal(abriu, false);
  assert.ok(res.htmlCompleto.includes('Texto'));

  const res2 = await exportarParaGoogleDocs(document as unknown as Document, {
    copiar: async () => {
      throw new Error('NotAllowedError');
    },
    abrirAba: () => true,
  });
  assert.equal(res2.copiado, false, 'erro da area de transferencia vira "nao copiou"');

  const res3 = await exportarParaGoogleDocs(document as unknown as Document, {
    copiar: async () => true,
    abrirAba: () => false,
  });
  assert.equal(res3.copiado, true);
  assert.equal(res3.aberto, false, 'pop-up bloqueado e informado');
});

await teste('copiarRichTextSincrono monta o conteudo com DOMParser/importNode (sem innerHTML) e usa execCommand', () => {
  const { document, window, DOMParser } = parseHTML('<!DOCTYPE html><html><body><p>pagina</p></body></html>');
  const g = globalThis as Record<string, unknown>;
  const antes = { document: g.document, window: g.window, DOMParser: g.DOMParser };
  let conteudoNoMomentoDaCopia = '';
  let comando = '';
  (document as unknown as { execCommand: (c: string) => boolean }).execCommand = (c: string) => {
    comando = c;
    const ultimo = document.body.lastChild as unknown as Element;
    conteudoNoMomentoDaCopia = ultimo.innerHTML;
    return true;
  };
  const sel = { rangeCount: 0, removeAllRanges() {}, addRange() {}, getRangeAt() { return null; } };
  (window as unknown as { getSelection: () => unknown }).getSelection = () => sel;
  (document as unknown as { createRange: () => unknown }).createRange = () => ({ selectNodeContents() {} });
  g.document = document;
  g.window = window;
  g.DOMParser = DOMParser;
  try {
    const ok = copiarRichTextSincrono('<!DOCTYPE html><html><body><table><tr><td>Coluna A</td></tr></table></body></html>', 'Coluna A');
    assert.equal(ok, true);
    assert.equal(comando, 'copy');
    assert.ok(conteudoNoMomentoDaCopia.includes('<td>Coluna A</td>'), conteudoNoMomentoDaCopia);
    assert.equal(document.body.children.length, 1, 'o container temporario e removido');
  } finally {
    g.document = antes.document;
    g.window = antes.window;
    g.DOMParser = antes.DOMParser;
  }
  const fonte = readFileSync(new URL('../src/exportar.ts', import.meta.url), 'utf8');
  assert.ok(!/\.innerHTML\s*=[^=]/.test(fonte), 'exportar.ts nao pode atribuir innerHTML (linter da AMO)');
});

await teste('alineas passam de z para aa, ab... (como o CSS lower-latin)', async () => {
  assert.equal(paraLetra(1), 'a');
  assert.equal(paraLetra(26), 'z');
  assert.equal(paraLetra(27), 'aa');
  assert.equal(paraLetra(28), 'ab');
  assert.equal(paraLetra(52), 'az');
  assert.equal(paraLetra(53), 'ba');
  assert.equal(paraLetra(702), 'zz');
  assert.equal(paraLetra(703), 'aaa');

  const alineas = Array.from({ length: 28 }, (_, i) => `<p class="Item_Alinea_Letra">Alinea ${i + 1}</p>`).join('');
  const { document } = parseHTML(`<!DOCTYPE html><html><body>${alineas}</body></html>`);
  const prep = await prepararDocumentoParaExportacao(document as unknown as Document, { destino: 'docx' });
  assert.ok(prep.textoPlano.includes('z) Alinea 26'));
  assert.ok(prep.textoPlano.includes('aa) Alinea 27'));
  assert.ok(prep.textoPlano.includes('ab) Alinea 28'));
});

await teste('numeracao: "1.000 toneladas" num paragrafo numerado nao e confundido com o prefixo "1."', async () => {
  assert.equal(textoJaTemPrefixo('1. Texto', '1. '), true);
  assert.equal(textoJaTemPrefixo('  1. Texto', '1. '), true);
  assert.equal(textoJaTemPrefixo('1.000 toneladas', '1. '), false);
  assert.equal(textoJaTemPrefixo('1.1. Item', '1. '), false);
  assert.equal(textoJaTemPrefixo('I - Inciso', 'I - '), true);
  assert.equal(textoJaTemPrefixo('II - Inciso', 'I - '), false);
  assert.equal(textoJaTemPrefixo('a) alinea', 'a) '), true);
  assert.equal(textoJaTemPrefixo('a)b', 'a) '), false);

  const { document } = parseHTML(`<!DOCTYPE html><html><body>
    <p class="Paragrafo_Numerado_Nivel1">1.000 toneladas foram movimentadas.</p>
    <p class="Paragrafo_Numerado_Nivel1">2. Paragrafo ja numerado a mao.</p>
  </body></html>`);
  const prep = await prepararDocumentoParaExportacao(document as unknown as Document, { destino: 'docx' });
  assert.ok(prep.textoPlano.includes('1. 1.000 toneladas'), prep.textoPlano);
  assert.ok(prep.textoPlano.includes('2. Paragrafo ja numerado'));
  assert.ok(!prep.textoPlano.includes('2. 2.'), 'numeracao manual identica nao e duplicada');
});

await teste('texto pre-formatado mantem white-space pre/pre-wrap; nowrap e descartado', async () => {
  const { document } = parseHTML(`<!DOCTYPE html><html><body>
    <p style="white-space:pre-wrap">linha 1
    linha    2</p>
    <pre style="white-space: pre">a   b</pre>
    <p style="white-space:nowrap">sem quebra</p>
  </body></html>`);
  const prep = await prepararDocumentoParaExportacao(document as unknown as Document, { destino: 'gdocs' });
  assert.ok(prep.htmlCorpo.includes('white-space:pre-wrap'), prep.htmlCorpo);
  assert.ok(prep.htmlCorpo.includes('white-space:pre;') || prep.htmlCorpo.includes('white-space:pre"'));
  assert.ok(prep.htmlCorpo.includes('linha    2'), 'espacos internos preservados');
  assert.ok(!prep.htmlCorpo.includes('nowrap'));
});

await teste('imagens: busca so as da mesma origem do documento, com credentials same-origin', async () => {
  assert.equal(origemDoDocumento({ URL: 'https://sei.exemplo.gov.br/sei/controlador.php?acao=x' } as unknown as Document), 'https://sei.exemplo.gov.br');
  assert.equal(origemDoDocumento({ URL: 'about:blank' } as unknown as Document), null);
  assert.equal(urlDaMesmaOrigem('https://outro.host/a.png', 'https://sei.exemplo.gov.br'), null);
  assert.equal(
    urlDaMesmaOrigem('imagens/a.png', 'https://sei.exemplo.gov.br', 'https://sei.exemplo.gov.br/sei/controlador.php'),
    'https://sei.exemplo.gov.br/sei/imagens/a.png',
  );
  assert.equal(urlDaMesmaOrigem('/a.png', null), null, 'sem origem conhecida nada e buscado');

  const { document } = parseHTML(`<!DOCTYPE html><html><body>
    <img src="/sei/imagens/logo.png">
    <img src="https://sei.exemplo.gov.br/sei/imagens/brasao.png">
    <img src="https://rastreador.exemplo.com/pixel.png">
    <img src="data:image/gif;base64,R0lGOD">
  </body></html>`);
  const chamadas: Array<{ url: string; credentials?: string }> = [];
  const fetchAntes = globalThis.fetch;
  globalThis.fetch = (async (url: string, init?: RequestInit) => {
    chamadas.push({ url: String(url), credentials: init?.credentials });
    return new Response(new Uint8Array([137, 80, 78, 71]), { status: 200, headers: { 'content-type': 'image/png' } });
  }) as typeof fetch;
  try {
    const prep = await prepararDocumentoParaExportacao(document as unknown as Document, {
      destino: 'gdocs',
      origem: 'https://sei.exemplo.gov.br',
    });
    assert.deepEqual(
      chamadas.map((c) => c.url),
      ['https://sei.exemplo.gov.br/sei/imagens/logo.png', 'https://sei.exemplo.gov.br/sei/imagens/brasao.png'],
    );
    assert.ok(chamadas.every((c) => c.credentials === 'same-origin'));
    assert.equal((prep.htmlCorpo.match(/data:image\/png;base64,iVBORw==/g) ?? []).length, 2, prep.htmlCorpo);
    assert.ok(prep.htmlCorpo.includes('https://rastreador.exemplo.com/pixel.png'), 'imagem de outro host nao e buscada (fica como estava)');
    assert.ok(prep.htmlCorpo.includes('data:image/gif;base64,R0lGOD'));
  } finally {
    globalThis.fetch = fetchAntes;
  }
});

await teste('DOCX: linhas de tabela podem quebrar entre paginas (cantSplit no padrao do Word)', async () => {
  assert.equal((OPCOES_DOCX_A4.table as { row: { cantSplit: boolean } }).row.cantSplit, false);
  const { document } = parseHTML('<!DOCTYPE html><html><body><table border="1"><tr><td>Linha alta</td></tr></table></body></html>');
  const blob = await gerarBlobDocx(document as unknown as Document, htmlToDocxReal);
  const xml = lerEntradaZip(Buffer.from(await blob.arrayBuffer()), 'word/document.xml');
  assert.ok(xml && xml.includes('Linha alta'));
  assert.ok(!xml.includes('<w:cantSplit'), 'nao pode emitir w:cantSplit');
});

await verificarPonte(teste);

console.log(`Todos os ${total} testes de exportar-documento passaram!`);
