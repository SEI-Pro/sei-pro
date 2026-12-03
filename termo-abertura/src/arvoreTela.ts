/**
 * A árvore do processo lida do DOM que já está na tela (`#ifrArvore`), sem requisição: a mesma leitura do núcleo
 * (`lerArvore`, sobre o HTML do iframe, como `arvoreNaTela` do agente em `agente-ia/src/ponte/operacoes.ts`).
 *
 * A árvore da tela abre com as pastas fechadas: os documentos de uma pasta fechada não estão no HTML (o SEI os
 * carrega sob demanda). Ela só é "completa" quando toda pasta tem documento; senão, quem precisa de todos pede
 * o link `abrir_pastas=1` da própria árvore (1 requisição).
 */

import { abrirArvore, type Arvore, lerArvore } from '../../sei-nucleo/src/dominio/arvore';
import { linksAssinados } from '../../sei-nucleo/src/links/links';
import type { Http } from '../../sei-nucleo/src/sessao/http';
import { analisarHtml } from '../../sei-nucleo/src/sessao/dom';
import type { NaTela } from './termo';

/** Toda pasta da árvore tem ao menos um documento no HTML (nenhuma está fechada). */
export function arvoreCompleta(html: string): boolean {
  const pastas = [...html.matchAll(/new\s+infraArvoreNo\(\s*["']PASTA["']\s*,\s*["']([^"']+)["']/g)].map((m) => m[1]);
  if (!pastas.length) return true;
  const pais = new Set([...html.matchAll(/new\s+infraArvoreNo\(\s*["']DOCUMENTO["']\s*,\s*["'][^"']*["']\s*,\s*["']([^"']*)["']/g)].map((m) => m[1]));
  return pastas.every((p) => pais.has(p));
}

/** A árvore no HTML de uma página da árvore; `null` se não é a árvore (ainda carregando, outra tela). */
export function lerArvoreDoHtml(html: string, url: string, doc?: Document): NaTela<Arvore> | null {
  try {
    let dom = doc ?? null;
    const arv = lerArvore({
      url,
      status: 200,
      html,
      get doc() {
        return (dom ??= analisarHtml(html));
      },
    });
    return Object.assign(arv, { completa: arvoreCompleta(html) });
  } catch {
    return null;
  }
}

function iframeDaArvore(doc: Document): HTMLIFrameElement | null {
  return doc.querySelector<HTMLIFrameElement>('#ifrArvore');
}

/** A árvore que está na tela agora, sem requisição. */
export function arvoreDaTela(doc: Document): NaTela<Arvore> | null {
  let d: Document | null = null;
  try {
    d = iframeDaArvore(doc)?.contentDocument ?? null;
  } catch {
    d = null;
  }
  if (!d?.documentElement || d.readyState === 'loading') return null;
  return lerArvoreDoHtml(d.documentElement.outerHTML, d.URL, d);
}

/** Link assinado da árvore do processo (o `src` do `#ifrArvore`). */
export function linkDaArvore(doc: Document): string {
  const src = iframeDaArvore(doc)?.getAttribute('src') ?? '';
  if (!src) throw new Error('a tela do processo não trouxe a árvore.');
  return new URL(src.replace(/&amp;/g, '&'), doc.location.href).href;
}

/**
 * A árvore completa: a da tela, se completa (0 requisição); com pastas fechadas, o `abrir_pastas=1` da própria
 * árvore (1); sem árvore na tela, o caminho do núcleo pelo `src` do iframe (1 ou 2).
 */
export async function arvoreCompletaAtual(doc: Document, http: Http): Promise<Arvore> {
  const tela = arvoreDaTela(doc);
  if (tela?.completa) return tela;
  if (tela) {
    const todas = linksAssinados(tela.pagina.html).find((l) => /abrir_pastas=1/.test(l));
    if (todas) {
      const p = await http.obter(todas);
      return lerArvore(p);
    }
  }
  return abrirArvore(http, linkDaArvore(doc));
}

function esperarCarga(ifr: HTMLIFrameElement, ms: number): Promise<void> {
  return new Promise((ok) => {
    const fim = setTimeout(ok, ms);
    ifr.addEventListener(
      'load',
      () => {
        clearTimeout(fim);
        ok();
      },
      { once: true },
    );
  });
}

/** Espera a árvore aparecer na tela (DOM; sem requisição). */
export async function esperarArvore(doc: Document, ms = 20_000): Promise<NaTela<Arvore> | null> {
  const fim = Date.now() + ms;
  for (;;) {
    const arv = arvoreDaTela(doc);
    if (arv) return arv;
    const ifr = iframeDaArvore(doc);
    const falta = fim - Date.now();
    if (!ifr || falta <= 0) return null;
    await esperarCarga(ifr, Math.min(falta, 500));
  }
}

/**
 * Recarrega a árvore da tela (a mesma atualização que o SEI faz depois de criar um documento) e devolve a nova,
 * lida do DOM; `null` se não recarregou a tempo.
 */
export async function recarregarArvore(doc: Document, ms = 20_000): Promise<NaTela<Arvore> | null> {
  const ifr = iframeDaArvore(doc);
  if (!ifr) return null;
  const carregou = esperarCarga(ifr, ms);
  try {
    ifr.contentWindow?.location.reload();
  } catch {
    const src = ifr.getAttribute('src');
    if (src) ifr.setAttribute('src', src);
  }
  await carregou;
  return arvoreDaTela(doc);
}
