/**
 * Qual tela da Base de Conhecimento é esta, só pela URL (sem DOM, sem
 * requisição). Fica num módulo à parte porque o carregador (`main.ts`), que
 * roda em todo frame do SEI, usa isto e nada mais do pacote.
 */

export type Tela = "listar" | "pesquisar" | "cadastrar";

export function telaAtual(url = globalThis.location?.href ?? ""): Tela | null {
  let acao: string | null = null;
  try {
    acao = new URL(url).searchParams.get("acao");
  } catch {
    return null;
  }
  if (acao === "base_conhecimento_listar") return "listar";
  if (acao === "base_conhecimento_pesquisar") return "pesquisar";
  if (acao === "base_conhecimento_cadastrar") return "cadastrar";
  return null;
}

/** Roda `fn` quando o DOM estiver pronto (o content script nasce em document_start). */
export function quandoDomPronto(doc: Pick<Document, "readyState" | "addEventListener">, fn: () => void): void {
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", fn, { once: true });
  else fn();
}
