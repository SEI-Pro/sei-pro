/**
 * Abre o processo pelo link assinado que a linha do Controle já traz (sem a pesquisa rápida), para as ações em lote do
 * núcleo (`alterarProcesso`, `registrarAndamento`, `reabrirProcesso`...) acharem o processo no cache. Se o link não
 * servir, o núcleo cai na pesquisa rápida, como antes.
 */
import type { Sei } from "@nucleo/sei";

export async function prelocalizar(sei: Sei, numero: string, href: string | undefined): Promise<void> {
  if (!href || typeof sei.localizarPorLink !== "function") return;
  try {
    await sei.localizarPorLink(numero, href);
  } catch {
    // sem o atalho, o núcleo usa a pesquisa rápida
  }
}

/** Só endereços do próprio SEI (relativos, `controlador.php?`) ou `http(s)`: o `localStorage` também é escrito pela página. */
export function linkSeguro(href: string): string {
  const t = href.trim();
  return /^(https?:\/\/|controlador\.php\?|\/sei\/controlador\.php\?)/i.test(t) ? t : "#";
}
