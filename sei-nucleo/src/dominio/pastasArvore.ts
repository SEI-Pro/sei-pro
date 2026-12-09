/**
 * Estado das pastas da árvore do processo, lido do DOM (sem requisição). Vem do `processo/` (fila de pastas) para
 * que o editor leia a mesma árvore pela mesma regra.
 */

export type EstadoPasta = "ausente" | "pendente" | "carregada" | "falhou";

export const ID_PASTA = /^anchor(PASTA\d+)$/;

/** Sem acento, sem caixa, espaços únicos (cópia de `normalizarTexto` do sei-comum: o núcleo não depende dele). */
function normalizar(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** O nó "Aguarde..." de uma pasta (`AGUARDEn`), com o texto que o SEI deixou nele. */
export function textoDoAguarde(doc: Document, idPasta: string): string | null {
  const n = idPasta.replace("PASTA", "");
  const el = doc.getElementById(`spanAGUARDE${n}`);
  return el ? (el.textContent ?? "") : null;
}

/** A pasta já tem documentos (ou o SEI disse que está vazia)? Falhou? Ainda pendente? Sumiu da árvore? */
export function estadoDaPasta(doc: Document, idPasta: string): EstadoPasta {
  if (!doc.getElementById(`anchor${idPasta}`)) return "ausente";
  const div = doc.getElementById(`div${idPasta}`);
  if (!div) return "pendente";
  if (div.querySelector('a[id^="anchor"]:not([id*="AGUARDE"])')) return "carregada";
  const t = textoDoAguarde(doc, idPasta);
  if (t === null) return div.children.length > 0 ? "carregada" : "pendente";
  const n = normalizar(t);
  if (n.startsWith("nenhum protocolo")) return "carregada";
  if (n.startsWith("erro") || n.startsWith("nao foi possivel")) return "falhou";
  return "pendente";
}

/** Todas as pastas da árvore, na ordem em que aparecem. */
export function todasAsPastas(doc: Document): string[] {
  const ids: string[] = [];
  for (const a of doc.querySelectorAll('a[id^="anchorPASTA"]')) {
    const m = ID_PASTA.exec(a.id);
    if (m) ids.push(m[1] as string);
  }
  return ids;
}
