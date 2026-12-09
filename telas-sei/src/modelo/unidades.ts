/** Troca de unidade do SEI 4/5: a lista de unidades com permissao (tela `infra_trocar_unidade`) e o cache de sessao. */
import { limpar } from "./texto";

export interface UnidadePermitida {
  id: string;
  sigla: string;
  descricao: string;
  orgao: string;
}

/** A chave que o legado ja usava no `sessionStorage` (mesmo formato: uma lista JSON). */
export const CHAVE_CACHE = "unidadesPermissaoSEIPro";

/** Endereco do `onclick="window.location.href='...'"` do link da unidade (a tela de troca, assinada pelo SEI). */
export function urlDaTroca(doc: Document): string | null {
  const links = [...doc.querySelectorAll("a#lnkInfraUnidade")];
  for (const a of links) {
    const u = /'([^']*infra_trocar_unidade[^']*)'/.exec(a.getAttribute("onclick") ?? "")?.[1];
    if (u) return u.replace(/&amp;/g, "&");
  }
  return null;
}

export function siglaAtual(doc: Document): string {
  const a = [...doc.querySelectorAll("a#lnkInfraUnidade")].pop();
  return limpar(a?.textContent ?? "");
}

/** Sigla da unidade atual em qualquer SEI: o link da barra (4 e 5) ou a caixa de unidades (3). */
export function siglaDaUnidade(doc: Document): string {
  const doLink = siglaAtual(doc);
  if (doLink) return doLink;
  const sel = doc.querySelector("#selInfraUnidades");
  const op = sel ? ([...sel.querySelectorAll("option")].find((o) => o.hasAttribute("selected")) ?? sel.querySelector("option")) : null;
  return limpar(op?.textContent ?? "");
}

export function idAtual(doc: Document): string {
  const u = urlDaTroca(doc) ?? "";
  return /infra_unidade_atual=(\d+)/.exec(u)?.[1] ?? "";
}

/** As unidades da tela de troca (`#frmInfraSelecaoUnidade`): `a[name=ID-n]` e as colunas sigla, descricao e orgao. */
export function lerUnidades(doc: Document): UnidadePermitida[] {
  const saida: UnidadePermitida[] = [];
  for (const tr of doc.querySelectorAll("form#frmInfraSelecaoUnidade #divInfraAreaTabela table tr")) {
    const id = /^ID-(\d+)$/.exec(tr.querySelector("td a[name]")?.getAttribute("name") ?? "")?.[1];
    if (!id) continue;
    const tds = [...tr.querySelectorAll("td")];
    saida.push({ id, sigla: limpar(tds[1]?.textContent ?? ""), descricao: limpar(tds[2]?.textContent ?? ""), orgao: limpar(tds[3]?.textContent ?? "") });
  }
  return saida;
}

export function lerCache(armazenamento: Pick<Storage, "getItem">): UnidadePermitida[] | null {
  try {
    const v = JSON.parse(armazenamento.getItem(CHAVE_CACHE) ?? "null") as unknown;
    if (!Array.isArray(v) || !v.length) return null;
    return v.map((u) => {
      const o = u as Record<string, unknown>;
      return { id: String(o.id ?? ""), sigla: String(o.sigla ?? ""), descricao: String(o.descricao ?? ""), orgao: String(o.orgao ?? "") };
    });
  } catch {
    return null;
  }
}

export function gravarCache(armazenamento: Pick<Storage, "setItem">, lista: UnidadePermitida[]): void {
  try {
    armazenamento.setItem(CHAVE_CACHE, JSON.stringify(lista));
  } catch {
    /* Sem espaco: a lista e lida de novo no proximo uso. */
  }
}
