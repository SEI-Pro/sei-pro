/**
 * Documentos de pastas que o SEI abre sob demanda. Ao abrir uma pasta, o SEI submete um formulário para o `#ifrPasta` da
 * árvore; a resposta (JavaScript com os `Nos[n]` dos documentos da pasta) fica nos comentários do documento desse quadro e
 * não nos `<script>` da árvore. Lê-se de lá, sem requisição (mesma leitura de `processo/src/pagina/menuDoc/documentos.ts`).
 */
import { type DocumentoArvore, lerDocumentosDaPagina } from "@nucleo/dominio/arvore";

/** O texto de todos os comentários de um documento (a resposta de uma pasta vem inteira dentro deles). */
export function textoDosComentarios(d: Document): string {
  const partes: string[] = [];
  const visitar = (no: Node): void => {
    for (const filho of Array.from(no.childNodes)) {
      if (filho.nodeType === 8) partes.push((filho as Comment).data);
      else if (filho.nodeType === 1) visitar(filho);
    }
  };
  visitar(d);
  return partes.join("\n");
}

/** Os documentos que o `#ifrPasta` da árvore tem agora. */
export function documentosDaPasta(arvore: Document): DocumentoArvore[] {
  try {
    const d = (arvore.getElementById("ifrPasta") as HTMLIFrameElement | null)?.contentDocument;
    const html = d ? textoDosComentarios(d) : "";
    return html.includes("infraArvoreNo") ? lerDocumentosDaPagina({ html }) : [];
  } catch {
    return [];
  }
}
