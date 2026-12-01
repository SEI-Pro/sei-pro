import type { ProcessoNaCaixa } from "@nucleo/dominio/caixa";
import { lerCaixaDaPagina } from "@nucleo/dominio/caixa";
import { paginaDe } from "@nucleo/sessao/pagina";

/** Processos da tela atribuidos ao login (sem diferenciar maiusculas), lidos do DOM, sem requisicao. */
export function meusNaTela(doc: Document, url: string, login: string): ProcessoNaCaixa[] {
  const alvo = login.trim().toLowerCase();
  if (!alvo) return [];
  return lerCaixaDaPagina(paginaDe(doc, url)).filter((p) => p.atribuido.trim().toLowerCase() === alvo);
}
