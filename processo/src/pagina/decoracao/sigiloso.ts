/**
 * Marca de processo sigiloso: quando a árvore traz o ícone de sigiloso no nível de acesso, guarda em
 * `sessionStorage.processo_sigiloso_<id_procedimento>` (no formato do legado: JSON), que o editor e as outras
 * peças consultam. Só lê o que já está na tela.
 */
export function marcarSigiloso(doc: Document, url: string, sessao: Storage): void {
  if (!doc.querySelector('a[id*="anchorNA"] img[src*="_sigiloso"]')) return;
  const id = new URL(url, "https://sei.invalido/").searchParams.get("id_procedimento");
  if (!id) return;
  try {
    sessao.setItem(`processo_sigiloso_${id}`, JSON.stringify(true));
  } catch (e) {
    console.warn("[SEI Pro] marca de sigiloso:", e);
  }
}
