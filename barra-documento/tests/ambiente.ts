/**
 * Ambiente dos testes: a tela do processo montada como no navegador (topo com `#ifrArvore`, o quadro `arvore_visualizar` e,
 * no SEI 4.1+, o quadro interno), a partir das fixtures reais (copiadas de `visualizacao-zip/tests/fixtures`: HTML salvo do
 * Chrome de teste em 07/12/2026, sem `<script>`, com `infra_hash` zerado; a 1ª linha guarda a URL do quadro). Mais as fixtures
 * `*_interno_doc` (documento interno), capturadas nos SEIs locais.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseHTML } from "linkedom";

export type Versao = "sei3" | "sei41" | "sei5";

export interface Pagina {
  doc: Document;
  url: string;
}

export function carregar(nome: string): Pagina {
  const bruto = readFileSync(new URL(`./fixtures/${nome}.html`, import.meta.url), "utf8");
  const url = /^<!-- quadro: (\S+) -->/.exec(bruto)?.[1];
  assert.ok(url, `fixture ${nome} sem a URL do quadro`);
  const { document } = parseHTML(bruto) as unknown as { document: Document };
  return { doc: document, url };
}

export function definirConteudo(ifr: Element | null, doc: Document | null): void {
  assert.ok(ifr, "iframe ausente");
  Object.defineProperty(ifr, "contentDocument", { configurable: true, get: () => doc });
}

/** Relógio falso: as esperas só vencem quando o teste manda. */
export function relogio() {
  let id = 0;
  const pendentes = new Map<number, () => void>();
  return {
    setTimeout: (fn: () => void) => {
      pendentes.set(++id, fn);
      return id;
    },
    clearTimeout: (n: number) => void pendentes.delete(n),
    vencer() {
      const fns = [...pendentes.values()];
      pendentes.clear();
      for (const fn of fns) fn();
    },
    get pendentes() {
      return pendentes.size;
    },
  };
}

export interface Ambiente {
  quadro: Pagina;
  interno: Pagina | null;
  arvore: Pagina;
  topo: Pagina;
  win: Window;
  relogio: ReturnType<typeof relogio>;
}

export function ambiente(versao: Versao, tipo: "zip" | "pdf" = "zip"): Ambiente {
  const topo = carregar(`${versao}_topo`);
  const arvore = carregar(`${versao}_arvore`);
  const quadro = carregar(`${versao}_${tipo}`);
  const interno = versao === "sei3" ? null : carregar(`${versao}_${tipo}_interno`);
  definirConteudo(topo.doc.getElementById("ifrArvore"), arvore.doc);
  if (interno) definirConteudo(quadro.doc.getElementById("ifrVisualizacao"), interno.doc);
  const r = relogio();
  const topoWin = { document: topo.doc, location: { href: topo.url, origin: new URL(topo.url).origin }, postMessage: () => {} } as unknown as Window & {
    parent: Window;
    top: Window;
  };
  (topoWin as unknown as { CustomEvent: unknown }).CustomEvent = (topo.doc.defaultView as unknown as { CustomEvent: unknown }).CustomEvent;
  topoWin.parent = topoWin;
  topoWin.top = topoWin;
  const MO = (quadro.doc.defaultView as unknown as { MutationObserver: typeof MutationObserver }).MutationObserver;
  const win = {
    document: quadro.doc,
    location: { href: quadro.url, host: new URL(quadro.url).host },
    parent: topoWin,
    top: topoWin,
    MutationObserver: MO,
    setTimeout: r.setTimeout,
    clearTimeout: r.clearTimeout,
  } as unknown as Window;
  return { quadro, interno, arvore, topo, win, relogio: r };
}

export const tique = (ms = 1) => new Promise((r) => setTimeout(r, ms));
