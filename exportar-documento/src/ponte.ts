/**
 * Ponte entre o content script da barra da visualização (mundo isolado, `barra-documento/`) e esta biblioteca, que roda no
 * mundo da PÁGINA (carregada por `<script src>`, junto do `html-to-docx`, que só roda ali). O script isolado não enxerga as
 * variáveis da página e a página não enxerga as dele; o que os dois compartilham é o DOM. Por isso o pedido vai num atributo
 * do `<html>` (JSON) e é avisado por um evento; a resposta volta do mesmo jeito. Nada de eval nem de código remoto: só esta
 * biblioteca e o `html-to-docx` empacotados na extensão.
 *
 * O evento é disparado de dentro do clique do usuário e tratado na mesma volta (síncrono), que é o que a cópia para a área de
 * transferência do Google Docs exige.
 */
import { abrirGoogleDocs, copiarRichTextSincrono, exportarParaGoogleDocs, gerarBlobDocx, type HtmlToDocxFn, type ResultadoGoogleDocs } from './exportar';

export const EVENTO_PEDIDO = 'spro-exportar';
export const EVENTO_FIM = 'spro-exportar-fim';
export const ATRIBUTO_PEDIDO = 'data-spro-exportar-pedido';
export const ATRIBUTO_RESPOSTA = 'data-spro-exportar-resposta';
export const ATRIBUTO_PRONTO = 'data-spro-exportar-pronto';

export type AcaoExportar = 'docx' | 'gdocs' | 'gdocs-copiar' | 'gdocs-abrir';

export interface PedidoExportar {
  id: string;
  acao: AcaoExportar;
  /** Id do `<iframe>` (neste documento) que mostra o documento a exportar. */
  alvo?: string;
  /** Nome do arquivo sem extensão (DOCX). */
  nome?: string;
  /** Nível de acesso do documento, informado pelo script isolado: em sigiloso o Google Docs é recusado. */
  nivel?: string;
}

export interface RespostaExportar {
  id: string;
  ok: boolean;
  /** `sem-documento`, `sem-biblioteca`, `sem-pedido` ou `falha`. */
  erro?: string;
  copiado?: boolean;
  aberto?: boolean;
}

export interface JanelaDaPonte {
  HTMLToDOCX?: HtmlToDocxFn;
  open?: typeof window.open;
}

/** Lê e valida o pedido que o script isolado deixou no atributo. */
export function lerPedido(doc: Document): PedidoExportar | null {
  const bruto = doc.documentElement.getAttribute(ATRIBUTO_PEDIDO);
  if (!bruto) return null;
  try {
    const p = JSON.parse(bruto) as Partial<PedidoExportar>;
    if (typeof p.id !== 'string' || !['docx', 'gdocs', 'gdocs-copiar', 'gdocs-abrir'].includes(String(p.acao))) return null;
    return {
      id: p.id,
      acao: p.acao as AcaoExportar,
      alvo: typeof p.alvo === 'string' ? p.alvo : undefined,
      nome: typeof p.nome === 'string' ? p.nome : undefined,
      ...(typeof p.nivel === 'string' ? { nivel: p.nivel } : {}),
    };
  } catch {
    return null;
  }
}

function baixar(doc: Document, blob: Blob, nomeArquivo: string): void {
  const url = URL.createObjectURL(blob);
  const link = doc.createElement('a');
  link.href = url;
  link.download = nomeArquivo;
  doc.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function documentoAlvo(doc: Document, alvo: string | undefined): Document | null {
  try {
    const quadro = alvo ? (doc.getElementById(alvo) as HTMLIFrameElement | null) : null;
    const d = quadro?.contentDocument ?? null;
    // No SEI 4.1+ o quadro mostrado e o `documento_visualizar`; o texto do documento fica no `#ifrArvoreHtml` dentro dele.
    const interno = (d?.getElementById('ifrArvoreHtml') as HTMLIFrameElement | null)?.contentDocument ?? null;
    if (interno?.body) return interno;
    return d?.body ? d : null;
  } catch {
    return null;
  }
}

export interface EstadoDaPonte {
  /** O último resultado do Google Docs (para o botão "Copiar e abrir", que vem de um clique novo). */
  ultimo: ResultadoGoogleDocs | null;
}

/** Trata um pedido. Devolve a resposta (a ponte a escreve no atributo e avisa). */
export async function tratarPedido(doc: Document, janela: JanelaDaPonte, estado: EstadoDaPonte, pedido: PedidoExportar): Promise<RespostaExportar> {
  const base = { id: pedido.id };
  try {
    if (pedido.acao === 'gdocs-abrir') return { ...base, ok: abrirGoogleDocs() };
    if (pedido.acao === 'gdocs-copiar') {
      if (!estado.ultimo) return { ...base, ok: false, erro: 'sem-pedido' };
      const copiado = copiarRichTextSincrono(estado.ultimo.htmlCompleto, estado.ultimo.textoPlano);
      return { ...base, ok: copiado, copiado, aberto: copiado ? abrirGoogleDocs() : false };
    }
    if (pedido.acao === 'gdocs' && pedido.nivel === 'sigiloso') return { ...base, ok: false, erro: 'sigiloso' };
    const origDoc = documentoAlvo(doc, pedido.alvo);
    if (!origDoc) return { ...base, ok: false, erro: 'sem-documento' };
    if (pedido.acao === 'docx') {
      if (typeof janela.HTMLToDOCX !== 'function') return { ...base, ok: false, erro: 'sem-biblioteca' };
      const blob = await gerarBlobDocx(origDoc, janela.HTMLToDOCX, { titulo: pedido.nome });
      baixar(doc, blob, `${pedido.nome || 'documento'}.docx`);
      return { ...base, ok: true };
    }
    const res = await exportarParaGoogleDocs(origDoc);
    estado.ultimo = res;
    return { ...base, ok: true, copiado: res.copiado, aberto: res.aberto };
  } catch {
    return { ...base, ok: false, erro: 'falha' };
  }
}

/** Liga a ponte neste documento (uma vez). */
export function instalarPonte(doc: Document, janela: JanelaDaPonte): void {
  const raiz = doc.documentElement;
  if (!raiz || raiz.hasAttribute(ATRIBUTO_PRONTO)) return;
  const estado: EstadoDaPonte = { ultimo: null };
  const Evento = (doc.defaultView as (Window & typeof globalThis) | null)?.CustomEvent ?? CustomEvent;
  doc.addEventListener(EVENTO_PEDIDO, () => {
    const pedido = lerPedido(doc);
    // A resposta é escrita só depois do trabalho; o pedido sai do atributo para um evento repetido não refazer.
    raiz.removeAttribute(ATRIBUTO_PEDIDO);
    if (!pedido) return;
    void tratarPedido(doc, janela, estado, pedido).then((r) => {
      raiz.setAttribute(ATRIBUTO_RESPOSTA, JSON.stringify(r));
      doc.dispatchEvent(new Evento(EVENTO_FIM));
    });
  });
  raiz.setAttribute(ATRIBUTO_PRONTO, '1');
}
