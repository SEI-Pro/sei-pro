/**
 * Geracao de Blob DOCX (A4, margens SEI, tabelas limpas) e exportacao
 * formatada para Google Docs (Rich Text na area de transferencia + docs.new).
 */

import { prepararDocumentoParaExportacao, type OpcoesPreparacao } from './sanitizar';

export type HtmlToDocxFn = (
  html: string,
  headerHtml: string | null,
  options: Record<string, unknown>,
) => Promise<Blob | ArrayBuffer | Uint8Array>;

export interface OpcoesDocx {
  titulo?: string;
  resolverImagem?: OpcoesPreparacao['resolverImagem'];
}

export interface ConteudoCopia {
  htmlCompleto: string;
  textoPlano: string;
}

export interface OpcoesGoogleDocs {
  /** Abre a aba do Google Docs; devolve false se o navegador bloqueou o pop-up. */
  abrirAba?: (url: string) => boolean;
  /**
   * Copia o conteudo. Recebe a PROMESSA do conteudo, para poder chamar a area de transferencia
   * ainda dentro do clique (a preparacao, com as imagens, termina depois).
   */
  copiar?: (conteudo: Promise<ConteudoCopia>) => Promise<boolean>;
  resolverImagem?: OpcoesPreparacao['resolverImagem'];
}

export interface ResultadoGoogleDocs {
  copiado: boolean;
  /** A aba do Google Docs foi aberta (false: nao copiou, ou o pop-up foi bloqueado). */
  aberto: boolean;
  htmlCompleto: string;
  textoPlano: string;
}

export const URL_GOOGLE_DOCS_NOVO = 'https://docs.new';

export const OPCOES_DOCX_A4: Record<string, unknown> = {
  orientation: 'portrait',
  font: 'Calibri',
  fontSize: 24,
  pageSize: {
    width: 11906,
    height: 16838,
  },
  margins: {
    top: 1134,
    right: 1134,
    bottom: 1134,
    left: 1417,
  },
  table: {
    // Padrao do Word (linhas podem quebrar entre paginas): com cantSplit, uma linha mais alta que
    // a pagina era cortada.
    row: { cantSplit: false },
    addSpacingAfter: true,
  },
  imageProcessing: {
    svgHandling: 'native',
    suppressSharpWarning: true,
  },
  decodeUnicode: true,
};

export async function gerarBlobDocx(
  origDoc: Document,
  htmlToDocx: HtmlToDocxFn,
  opcoes: OpcoesDocx = {},
): Promise<Blob> {
  const { htmlCompleto } = await prepararDocumentoParaExportacao(origDoc, {
    destino: 'docx',
    resolverImagem: opcoes.resolverImagem,
  });

  const config: Record<string, unknown> = {
    ...OPCOES_DOCX_A4,
    ...(opcoes.titulo ? { title: opcoes.titulo } : {}),
  };

  const resultado = await htmlToDocx(htmlCompleto, null, config);
  if (resultado instanceof Blob) return resultado;
  return new Blob([resultado as BlobPart], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
}

/**
 * Copia sincronamente (execCommand) o HTML ja pronto. E o caminho que funciona no Firefox sem a
 * API assincrona, mas so dentro do proprio clique do usuario. O HTML e lido com DOMParser e
 * importado (sem innerHTML).
 */
export function copiarRichTextSincrono(html: string, textoPlano: string): boolean {
  if (typeof document === 'undefined' || !document.body || typeof DOMParser === 'undefined') return false;
  const container = document.createElement('div');
  container.setAttribute('contenteditable', 'true');
  container.setAttribute('data-spro-ui', '');
  container.style.cssText = 'position:fixed;left:-99999px;top:0;opacity:0;pointer-events:none;white-space:normal;';
  const analisado = new DOMParser().parseFromString(html, 'text/html');
  for (const no of Array.from(analisado.body.childNodes)) {
    container.appendChild(document.importNode(no, true));
  }
  if (!container.childNodes.length && textoPlano) container.textContent = textoPlano;
  document.body.appendChild(container);

  const sel = typeof window !== 'undefined' ? window.getSelection() : null;
  const intervalosAntes: Range[] = [];
  if (sel) for (let i = 0; i < sel.rangeCount; i++) intervalosAntes.push(sel.getRangeAt(i));
  try {
    if (!sel) return false;
    const range = document.createRange();
    range.selectNodeContents(container);
    sel.removeAllRanges();
    sel.addRange(range);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    if (sel) {
      sel.removeAllRanges();
      for (const r of intervalosAntes) sel.addRange(r);
    }
    container.remove();
  }
}

function blobDe(conteudo: Promise<ConteudoCopia>, campo: keyof ConteudoCopia, tipo: string): Promise<Blob> {
  const blob = conteudo.then((c) => new Blob([c[campo]], { type: tipo }));
  // Se o ClipboardItem recusar a promessa, a falha nao vira "Uncaught (in promise)": quem chama
  // trata o erro da preparacao pelo proprio conteudo.
  blob.catch(() => undefined);
  return blob;
}

/**
 * Copia o Rich Text para a area de transferencia o mais perto possivel do clique:
 * 1. navigator.clipboard.write e chamado JA, com um ClipboardItem cujos dados sao promessas
 *    (Chrome; Firefox 127+), entao a ativacao do usuario ainda vale quando a preparacao termina;
 * 2. se a API nao existe ou recusa, espera o conteudo e tenta execCommand('copy'), que so funciona
 *    se o clique ainda estiver valendo. Devolve false se nada deu certo: quem chama oferece um
 *    botao para copiar com um clique novo (copiarRichTextSincrono).
 */
export async function copiarRichTextNavegador(conteudo: Promise<ConteudoCopia>): Promise<boolean> {
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.write === 'function' &&
    typeof ClipboardItem !== 'undefined'
  ) {
    try {
      const item = new ClipboardItem({
        'text/html': blobDe(conteudo, 'htmlCompleto', 'text/html'),
        'text/plain': blobDe(conteudo, 'textoPlano', 'text/plain'),
      });
      await navigator.clipboard.write([item]);
      return true;
    } catch {
      /* segue para execCommand */
    }
  }
  const c = await conteudo;
  return copiarRichTextSincrono(c.htmlCompleto, c.textoPlano);
}

/**
 * Abre um documento novo do Google Docs. Abre about:blank primeiro para saber se o pop-up foi
 * bloqueado (com 'noopener' o window.open devolve sempre null) e corta o opener antes de navegar.
 */
export function abrirGoogleDocs(url: string = URL_GOOGLE_DOCS_NOVO): boolean {
  if (typeof window === 'undefined' || typeof window.open !== 'function') return false;
  try {
    const aba = window.open('about:blank', '_blank');
    if (!aba) return false;
    try {
      aba.opener = null;
    } catch {
      /* sem acesso ao opener: segue */
    }
    aba.location.replace(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Exporta para o Google Docs. Precisa ser chamada DE DENTRO do clique e sem await antes: a
 * preparacao comeca e a copia e pedida na mesma volta do clique; a aba so abre depois que a copia
 * deu certo (abrir antes tira o foco da pagina e a copia falha).
 */
export async function exportarParaGoogleDocs(
  origDoc: Document,
  opcoes: OpcoesGoogleDocs = {},
): Promise<ResultadoGoogleDocs> {
  const preparo: Promise<ConteudoCopia> = prepararDocumentoParaExportacao(origDoc, {
    destino: 'gdocs',
    resolverImagem: opcoes.resolverImagem,
  }).then(({ htmlCompleto, textoPlano }) => ({ htmlCompleto, textoPlano }));

  const copiar = opcoes.copiar ?? copiarRichTextNavegador;
  // Erro na preparacao propaga (await preparo); erro so na copia vira "nao copiou".
  const copiado = await copiar(preparo).catch(() => preparo.then(() => false));
  const { htmlCompleto, textoPlano } = await preparo;

  const abrirAba = opcoes.abrirAba ?? abrirGoogleDocs;
  const aberto = copiado ? abrirAba(URL_GOOGLE_DOCS_NOVO) !== false : false;

  return { copiado, aberto, htmlCompleto, textoPlano };
}
