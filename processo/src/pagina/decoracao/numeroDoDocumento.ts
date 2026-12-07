/**
 * O número SEI de um documento da árvore, sem requisição. Primeiro o modelo do núcleo (`DocumentoArvore.numero`, o
 * `args[15]` dos `Nos[n]`): os da própria página do quadro e os das pastas abertas depois (a resposta que o SEI deixa no
 * `#ifrPasta`). Se o modelo não o conhece, o número no fim do rótulo, com ou sem parênteses: o SEI mostra
 * "Despacho 0000002" e "Anexo (0000007)", e no SEI 3 os externos têm outros ícones (`documento.gif`, `zip.gif`), por isso
 * aqui não se olha o ícone.
 */
import { lerDocumentosDaPagina } from "@nucleo/dominio/arvore";
import { paginaDe } from "@nucleo/sessao/pagina";
import { DocumentosDaTela } from "../menuDoc/documentos";

interface Modelo {
  docs: DocumentosDaTela;
  /** O documento do `#ifrPasta` já lido (cada pasta aberta troca o documento do iframe). */
  pastaLida: Document | null;
}

/** Um modelo por documento do quadro: a árvore recarregada é outro `Document`. */
const modelos = new WeakMap<Document, Modelo>();

function modeloDe(doc: Document): Modelo {
  let m = modelos.get(doc);
  if (!m) {
    let inicial: ReturnType<typeof lerDocumentosDaPagina> = [];
    try {
      inicial = lerDocumentosDaPagina(paginaDe(doc));
    } catch {
      // página sem os `Nos[n]` (ou ilegível): fica o rótulo
    }
    m = { docs: new DocumentosDaTela(inicial), pastaLida: null };
    modelos.set(doc, m);
  }
  return m;
}

/** Lê a resposta de pasta que o `#ifrPasta` tem agora, se ainda não foi lida. */
function somarPastaNova(doc: Document, m: Modelo): void {
  try {
    const atual = (doc.getElementById("ifrPasta") as HTMLIFrameElement | null)?.contentDocument ?? null;
    if (!atual || atual === m.pastaLida) return;
    m.pastaLida = atual;
    m.docs.lerDoIframe(doc);
  } catch {
    // quadro inacessível: fica o rótulo
  }
}

/** O número no fim do rótulo: "(0123456)" ou "0123456" (5 dígitos ou mais, que não sejam o fim de "12/2024"). */
const NUMERO_NO_FIM = /(?:\((\d{5,})\)|(?:^|\s)(\d{5,}))\s*$/;

export function numeroDoRotulo(rotulo: string): string | null {
  const m = NUMERO_NO_FIM.exec(rotulo.replace(/\s+/g, " ").trim());
  return m ? ((m[1] ?? m[2]) as string) : null;
}

/** O número SEI do documento `id` da árvore do quadro `doc`, ou null se não há como saber. */
export function numeroDoDocumento(doc: Document, id: string): string | null {
  const m = modeloDe(doc);
  let d = m.docs.obter(id);
  if (!d?.numero) {
    somarPastaNova(doc, m);
    d = m.docs.obter(id);
  }
  if (d?.numero) return d.numero;
  const rotulo = doc.getElementById(`span${id}`)?.textContent ?? doc.getElementById(`anchor${id}`)?.textContent ?? "";
  return numeroDoRotulo(rotulo);
}
