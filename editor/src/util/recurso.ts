/**
 * O que o navegador pode buscar sozinho num HTML importado: imagem embutida, ou `https://` de FORA. Relativo, `https:x`
 * (que o navegador resolve contra a pagina) e o proprio host do SEI virariam requisicao autenticada.
 */
export function urlExterna(valor: string, hostDoSei = ""): boolean {
  const endereco = valor.trim();
  if (/^data:image\//i.test(endereco)) return true;
  if (!/^https:\/\//i.test(endereco)) return false;
  const host = (h: string) => h.toLowerCase().replace(/\.$/, "");
  try {
    return host(new URL(endereco).hostname) !== host(hostDoSei);
  } catch {
    return false;
  }
}
