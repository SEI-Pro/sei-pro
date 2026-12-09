/**
 * Transporte HTTP do núcleo: o único lugar que fala com o servidor do SEI.
 *
 * Roda em qualquer contexto da mesma origem do SEI (mundo isolado do content
 * script, mundo da página, iframe) porque usa `fetch` com os cookies da sessão.
 *
 * TODA resposta passa por `verificarPagina`, que transforma as três formas de
 * falha do SEI em erro tipado (ver `infra_php/InfraPagina.php` e
 * `InfraSessao.php` do SEI 5):
 *
 * - redirecionamento para `login.php` → sessão encerrada. Inclui "Link sem
 *   assinatura" e "Hash inválido": o SEI DESLOGA o usuário nesses casos, e é por
 *   isso que o núcleo nunca monta nem concatena link assinado;
 * - `#divInfraExcecao` → página de exceção;
 * - `#txaInfraValidacao` → mensagem de validação (o `alert` que o usuário veria).
 *
 * Substitui no legado: os `$.ajax` espalhados, `xhr: () => xhr` para ler o
 * `responseURL`, e os `replace` do cabeçalho `<?xml ... iso-8859-1?>`.
 */

import { codificarLatin1, codificarUtf8, decodificarLatin1, TIPO_FORMULARIO, TIPO_FORMULARIO_AJAX, type ModoLatin1 } from "./codificacao";
import { analisarHtml, textoDe } from "./dom";
import { comoErroSei, ErroSei } from "./erros";

export interface Pagina {
  /** URL final, depois dos redirecionamentos. É a prova de sucesso de muitas ações. */
  url: string;
  status: number;
  html: string;
  /** Analisado sob demanda. */
  readonly doc: Document;
}

export interface OpcoesHttp {
  sinal?: AbortSignal;
  /** Campos com conteúdo HTML (entidades em vez de perda de caractere). */
  modos?: Readonly<Record<string, ModoLatin1>>;
  /**
   * Não lançar erro em `#txaInfraValidacao`. Para telas que reexibem a
   * mensagem da operação anterior e para quem quer ler a mensagem sozinho.
   */
  aceitarValidacao?: boolean;
  /**
   * Corpo do POST em UTF-8 (como o `infraAjaxPost`), para o `controlador_ajax.php`, que decodifica o POST de
   * UTF-8. Sem ele, o corpo vai em ISO-8859-1, como os formulários do `controlador.php` esperam.
   */
  utf8?: boolean;
}

export interface Http {
  /** Raiz do SEI, terminando em `/` (ex.: `https://sei.orgao.gov.br/sei/`). */
  readonly base: URL;
  obter(url: string, op?: OpcoesHttp): Promise<Pagina>;
  enviar(url: string, campos: ReadonlyArray<readonly [string, string]>, op?: OpcoesHttp): Promise<Pagina>;
  /** Resolve `controlador.php?...` contra a raiz do SEI. */
  absoluta(url: string): string;
  /** Bytes crus (anexos, PDFs). Não passa por `verificarPagina`, salvo se a resposta for HTML. */
  baixar(url: string, op?: OpcoesHttp): Promise<Arquivo>;
  /**
   * Sobe um arquivo (multipart, campo `filArquivo`) para o endereço de upload que o SEI publica na tela de documento
   * externo. Devolve o texto da resposta (a linha `id#nome#...` do SEI). Por XHR, porque o `fetch` não informa o
   * progresso do envio. Opcional na interface para os transportes falsos dos testes; `criarHttp` sempre o traz.
   */
  enviarArquivo?(url: string, arquivo: Blob, nome: string, op?: OpcoesUpload): Promise<string>;
}

export interface OpcoesUpload {
  sinal?: AbortSignal;
  aoProgredir?: (feito: number, total: number) => void;
}

export interface Arquivo {
  bytes: Uint8Array;
  /** Content-Type sem parâmetros. */
  tipo: string;
  /** Do Content-Disposition, quando houver. */
  nome: string;
}

export interface DependenciasHttp {
  fetch?: typeof fetch;
  /** Troca o XHR do upload (testes). Recebe a URL já absoluta. */
  enviarArquivo?: (url: string, arquivo: Blob, nome: string, op: OpcoesUpload) => Promise<string>;
  /** Máximo de requisições simultâneas. O PHP serializa a sessão; mais que isso só enfileira no servidor. */
  concorrencia?: number;
}

function criarPagina(url: string, status: number, html: string): Pagina {
  let doc: Document | null = null;
  return {
    url,
    status,
    html,
    get doc() {
      return (doc ??= analisarHtml(html));
    },
  };
}

/** Lança o erro tipado correspondente, se a página for de falha. */
export function verificarPagina(p: Pagina, op: OpcoesHttp = {}): Pagina {
  if (/\/login\.php/i.test(p.url) || /[?&]acao=(?:infra_)?sair\b/.test(p.url)) {
    throw new ErroSei(
      "SEI_SESSAO_EXPIRADA",
      "A sess\u00E3o do SEI foi encerrada. Fa\u00E7a login de novo no SEI e repita o pedido.",
    );
  }
  if (p.status >= 500) {
    throw new ErroSei("SEI_EXCECAO", `O SEI respondeu com erro ${p.status}.`);
  }
  // Busca barata no texto antes de analisar o DOM: a maioria das páginas não tem nada disso.
  // O nome também aparece em JavaScript/CSS de telas normais: só vale o elemento.
  if (p.html.includes('id="divInfraExcecao"')) {
    const el = p.doc.querySelector("#divInfraExcecao");
    if (el) {
      const msg = textoDe(el);
      throw new ErroSei("SEI_EXCECAO", msg || "O SEI exibiu uma p\u00E1gina de erro.", msg);
    }
  }
  if (!op.aceitarValidacao && p.html.includes("txaInfraValidacao")) {
    const msg = p.doc.querySelector<HTMLTextAreaElement>("#txaInfraValidacao")?.textContent?.trim() ?? "";
    if (msg) throw new ErroSei("SEI_VALIDACAO", msg, msg);
  }
  return p;
}

export function criarHttp(base: string | URL, deps: DependenciasHttp = {}): Http {
  const raiz = new URL(".", base);
  const fazer = deps.fetch ?? ((...a: Parameters<typeof fetch>) => fetch(...a));
  const limite = Math.max(1, deps.concorrencia ?? 3);
  let ativos = 0;
  const fila: Array<() => void> = [];

  async function vez<T>(fn: () => Promise<T>): Promise<T> {
    if (ativos >= limite) await new Promise<void>((r) => fila.push(r));
    ativos += 1;
    try {
      return await fn();
    } finally {
      ativos -= 1;
      fila.shift()?.();
    }
  }

  const absoluta = (url: string) => new URL(url.replace(/&amp;/g, "&"), raiz).href;

  async function requisitar(url: string, init: RequestInit, op: OpcoesHttp): Promise<Pagina> {
    return vez(async () => {
      try {
        const r = await fazer(absoluta(url), { credentials: "same-origin", redirect: "follow", ...init, signal: op.sinal });
        const html = decodificarLatin1(await r.arrayBuffer());
        return verificarPagina(criarPagina(r.url || absoluta(url), r.status, html), op);
      } catch (e) {
        throw comoErroSei(e);
      }
    });
  }

  async function baixar(url: string, op: OpcoesHttp = {}): Promise<Arquivo> {
    return vez(async () => {
      try {
        const r = await fazer(absoluta(url), { credentials: "same-origin", redirect: "follow", signal: op.sinal });
        const bytes = new Uint8Array(await r.arrayBuffer());
        const tipo = (r.headers?.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
        if (tipo === "text/html") verificarPagina(criarPagina(r.url || absoluta(url), r.status, decodificarLatin1(bytes)), op);
        const cd = r.headers?.get("content-disposition") ?? "";
        const nome = decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(cd)?.[1] ?? /filename="?([^";]+)"?/i.exec(cd)?.[1] ?? "");
        return { bytes, tipo, nome };
      } catch (e) {
        throw comoErroSei(e);
      }
    });
  }

  /** O mesmo teto do upload nativo: documento digitalizado grande, em rede de órgão, leva minutos. */
  const TEMPO_UPLOAD_MS = 900_000;

  function enviarArquivoPorXhr(url: string, arquivo: Blob, nome: string, op: OpcoesUpload): Promise<string> {
    return new Promise((resolver, rejeitar) => {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", url, true);
      xhr.withCredentials = true;
      xhr.timeout = TEMPO_UPLOAD_MS;
      const cancelar = () => xhr.abort();
      op.sinal?.addEventListener("abort", cancelar, { once: true });
      const fim = () => op.sinal?.removeEventListener("abort", cancelar);
      xhr.upload.addEventListener("progress", (ev) => {
        if (ev.lengthComputable) op.aoProgredir?.(ev.loaded, ev.total);
      });
      xhr.addEventListener("load", () => {
        fim();
        if (/login\.php/.test(xhr.responseURL ?? "")) rejeitar(new ErroSei("SEI_SESSAO_EXPIRADA", "A sess\u00E3o do SEI acabou durante o envio do arquivo."));
        else if (xhr.status >= 200 && xhr.status < 300) resolver(xhr.responseText);
        else rejeitar(new ErroSei("SEI_REDE", `O SEI respondeu ao upload com o c\u00F3digo ${xhr.status}.`));
      });
      xhr.addEventListener("error", () => {
        fim();
        rejeitar(new ErroSei("SEI_REDE", "N\u00E3o foi poss\u00EDvel enviar o arquivo ao SEI."));
      });
      xhr.addEventListener("timeout", () => {
        fim();
        rejeitar(new ErroSei("SEI_REDE", "O envio do arquivo demorou demais e foi interrompido."));
      });
      xhr.addEventListener("abort", () => {
        fim();
        rejeitar(new ErroSei("CANCELADO", "Envio cancelado."));
      });
      const dados = new FormData();
      dados.append("filArquivo", arquivo, nome);
      xhr.send(dados);
    });
  }

  async function enviarArquivo(url: string, arquivo: Blob, nome: string, op: OpcoesUpload = {}): Promise<string> {
    if (op.sinal?.aborted) throw new ErroSei("CANCELADO", "Envio cancelado.");
    try {
      return await (deps.enviarArquivo ?? enviarArquivoPorXhr)(absoluta(url), arquivo, nome, op);
    } catch (e) {
      throw comoErroSei(e);
    }
  }

  return {
    base: raiz,
    absoluta,
    baixar,
    enviarArquivo,
    obter: (url, op = {}) => requisitar(url, { method: "GET" }, op),
    enviar: (url, campos, op = {}) =>
      requisitar(
        url,
        op.utf8
          ? { method: "POST", headers: { "Content-Type": TIPO_FORMULARIO_AJAX }, body: codificarUtf8(campos) }
          : { method: "POST", headers: { "Content-Type": TIPO_FORMULARIO }, body: codificarLatin1(campos, op.modos) },
        op,
      ),
  };
}
