/** Leitura das linhas do Controle de Processos (Recebidos, Gerados e a visão detalhada), só pelo DOM da tela. */
import { chamadas, texto } from "@nucleo/sessao/literais";

export const TABELAS = "#tblProcessosRecebidos, #tblProcessosGerados, #tblProcessosDetalhado";
export const LINK_PROCESSO = 'a[href*="acao=procedimento_trabalhar"]';

export interface LinhaProcesso {
  tr: HTMLTableRowElement;
  link: HTMLAnchorElement;
  /** `id_procedimento` do link. */
  id: string;
}

export function idDoLink(href: string | null | undefined): string {
  return /[?&]id_procedimento=(\d+)/.exec(href ?? "")?.[1] ?? "";
}

export function temControle(doc: Document): boolean {
  return Boolean(doc.querySelector(TABELAS));
}

/** Uma linha por processo (o cabeçalho e as linhas de grupo não têm o link do processo). */
export function linhasDeProcesso(doc: Document): LinhaProcesso[] {
  const r: LinhaProcesso[] = [];
  for (const tr of Array.from(doc.querySelectorAll<HTMLTableRowElement>(`${TABELAS.split(", ").map((t) => `${t} tr`).join(", ")}`))) {
    const link = tr.querySelector<HTMLAnchorElement>(LINK_PROCESSO);
    if (link) r.push({ tr, link, id: idDoLink(link.getAttribute("href")) });
  }
  return r;
}

/** Os argumentos de `infraTooltipMostrar('texto','titulo')` do `onmouseover`, já decodificados; `[]` sem tooltip. */
export function tooltipDe(el: Element): string[] {
  const args = chamadas(el.getAttribute("onmouseover") ?? "", "infraTooltipMostrar")[0];
  return args ? args.map((a) => (typeof a === "string" ? texto(a) : "")) : [];
}

/** O prefixo que o legado punha no tooltip dos não visualizados; tirado por quem lê dados de tooltips antigos. */
export function semPrefixoNaoVisualizado(t: string): string {
  return t.replace(/^\(N.o Visualizado\)\s*/, "");
}
