import type { ProcessoNaCaixa } from "@nucleo/dominio/caixa";
import { lerCaixaDaPagina } from "@nucleo/dominio/caixa";
import { paginaDe } from "@nucleo/sessao/pagina";

/** Processos da tela atribuidos ao login (sem diferenciar maiusculas), lidos do DOM, sem requisicao. */
export function meusNaTela(doc: Document, url: string, login: string): ProcessoNaCaixa[] {
  const alvo = login.trim().toLowerCase();
  if (!alvo) return [];
  return lerCaixaDaPagina(paginaDe(doc, url)).filter((p) => p.atribuido.trim().toLowerCase() === alvo);
}

/**
 * Endereco para recarregar o Controle por GET. A tela pode ser resultado de um POST
 * (filtro, marcador, paginacao) e `location.reload()` reenviaria o formulario, abrindo o
 * dialogo de reenvio na aba oculta. Vale o primeiro link do menu para o Controle, da mesma
 * origem; sem ele, o endereco atual.
 */
export function urlDeRecarga(doc: Document, atual: string): string {
  const base = new URL(atual);
  for (const a of doc.querySelectorAll("a[href*='acao=procedimento_controlar']")) {
    try {
      const u = new URL(a.getAttribute("href") ?? "", base);
      if (u.origin === base.origin && u.searchParams.get("acao") === "procedimento_controlar") return u.href;
    } catch {
      // href invalido: ignora
    }
  }
  return atual;
}
