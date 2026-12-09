/**
 * Lado isolado da ponte com o `exportar-documento/` (que roda no mundo da página; ver `exportar-documento/src/ponte.ts`).
 * Aqui entram o carregamento das bibliotecas por `<script src>` e o pedido por atributo + evento no DOM do quadro.
 */

export const EVENTO_PEDIDO = "spro-exportar";
export const EVENTO_FIM = "spro-exportar-fim";
export const ATRIBUTO_PEDIDO = "data-spro-exportar-pedido";
export const ATRIBUTO_RESPOSTA = "data-spro-exportar-resposta";

export const LIB_BUFFER = "js/lib/buffer.min.js";
export const LIB_DOCX = "js/lib/html-to-docx.browser.js";
export const LIB_EXPORTAR = "js/lib/sei-pro-exportar-doc.js";

/** Bibliotecas de cada ação, na ordem em que precisam rodar (o `html-to-docx` usa o `Buffer` no caminho das imagens). */
export const BIBLIOTECAS = { docx: [LIB_BUFFER, LIB_DOCX, LIB_EXPORTAR], gdocs: [LIB_EXPORTAR] } as const;

export interface RespostaPonte {
  id: string;
  ok: boolean;
  erro?: string;
  copiado?: boolean;
  aberto?: boolean;
}

export interface PedidoPonte {
  acao: "docx" | "gdocs" | "gdocs-copiar" | "gdocs-abrir";
  alvo?: string;
  nome?: string;
  /** Nível de acesso do documento (a página recusa o Google Docs em sigiloso). */
  nivel?: string;
}

const MARCA_LIB = "data-spro-lib";
const carregando = new WeakMap<Document, Map<string, Promise<void>>>();

/** Carrega um script da extensão no mundo da página, uma vez por documento. Rejeita se o arquivo não carregar. */
export function carregarBiblioteca(doc: Document, url: string): Promise<void> {
  let mapa = carregando.get(doc);
  if (!mapa) carregando.set(doc, (mapa = new Map()));
  const ja = mapa.get(url);
  if (ja) return ja;
  const p = new Promise<void>((resolve, reject) => {
    const script = doc.createElement("script");
    script.src = url;
    script.async = false;
    script.setAttribute(MARCA_LIB, url);
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => reject(new Error(`falha ao carregar ${url}`)), { once: true });
    (doc.head ?? doc.documentElement).append(script);
  });
  // Falha não fica guardada: o clique seguinte tenta de novo.
  p.catch(() => mapa.delete(url));
  mapa.set(url, p);
  return p;
}

export async function carregarBibliotecas(doc: Document, url: (c: string) => string, libs: readonly string[]): Promise<void> {
  for (const lib of libs) await carregarBiblioteca(doc, url(lib));
}

let sequencia = 0;

/** Faz o pedido e espera a resposta (até `ms`). O evento é disparado de forma síncrona: vale dentro do clique do usuário. */
export function pedir(doc: Document, win: Window, pedido: PedidoPonte, ms = 120_000): Promise<RespostaPonte> {
  const raiz = doc.documentElement;
  const id = `${Date.now()}-${++sequencia}`;
  const Evento = (win as Window & { CustomEvent?: typeof CustomEvent }).CustomEvent ?? CustomEvent;
  return new Promise((resolve) => {
    let relogio: ReturnType<typeof setTimeout> | undefined;
    const ao = (): void => {
      let r: RespostaPonte | null = null;
      try {
        r = JSON.parse(raiz.getAttribute(ATRIBUTO_RESPOSTA) ?? "null") as RespostaPonte | null;
      } catch {
        r = null;
      }
      if (!r || r.id !== id) return;
      doc.removeEventListener(EVENTO_FIM, ao);
      if (relogio) clearTimeout(relogio);
      resolve(r);
    };
    doc.addEventListener(EVENTO_FIM, ao);
    relogio = setTimeout(() => {
      doc.removeEventListener(EVENTO_FIM, ao);
      resolve({ id, ok: false, erro: "tempo" });
    }, ms);
    raiz.setAttribute(ATRIBUTO_PEDIDO, JSON.stringify({ id, ...pedido }));
    doc.dispatchEvent(new Evento(EVENTO_PEDIDO));
  });
}
