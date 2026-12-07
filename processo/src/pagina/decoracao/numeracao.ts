/**
 * Numeração dos documentos da árvore (opção "Numerar documentos na árvore", `numerar_documentos`). Antes do ícone de cada
 * documento vai um `span.spro-num-doc` vazio, com o número em `data-spro-num`; o CSS do pacote mostra o número
 * (`content: attr(data-spro-num)`). Mesma regra do legado (`initNumericDocsPro`): o documento `i` (contando de 0) da pasta
 * `PASTAn` é o `(n - 1) * tamanho + i + 1`, porque cada pasta é uma página do SEI; sem pastas, `i + 1`.
 *
 * O legado só achava os documentos por `a.clipboard`, a classe que o menu legado punha, e por isso não numerava no SEI 3 e
 * 4 desde que esse menu saiu. Aqui os documentos vêm de `ancorasDeDocumento`, que vale nas três versões.
 */
import { type PastaParaAprender, resolverTamanho } from "../../modelo/tamanhoPasta";
import { estadoDaPasta, todasAsPastas } from "../pastas/fila";
import { ancorasDeDocumento, type Decorador } from "./ligar";

const CLASSE = "spro-num-doc";
const ATR_NUMERO = "data-spro-num";
const DIV_PASTA = /^divPASTA(\d+)$/;
const NO_PROTOCOLO = /^anchor\d+(?:-\d+)?$/;

/** O número da pasta (`divPASTAn`) em que o nó está, ou null fora de pasta. */
function pastaDoNo(no: Element): number | null {
  const div = no.closest('div[id^="divPASTA"]');
  const m = div ? DIV_PASTA.exec(div.id) : null;
  return m ? Number(m[1]) : null;
}

/** Numera (ou renumera no lugar) os documentos da árvore. Idempotente: sem mudança, não toca no DOM. */
export function numerarDocumentos(doc: Document, tamanhoPasta: number): void {
  const proximo = new Map<number | null, number>();
  const mantidos = new Set<Element>();
  for (const nome of ancorasDeDocumento(doc)) {
    const icone = doc.getElementById(`anchorImg${nome.id.slice("anchor".length)}`);
    if (!icone) continue;
    const pasta = pastaDoNo(icone);
    const i = proximo.get(pasta) ?? 0;
    proximo.set(pasta, i + 1);
    const numero = String(pasta === null ? i + 1 : (pasta - 1) * tamanhoPasta + i + 1);
    let span = icone.previousElementSibling;
    if (!span?.classList.contains(CLASSE)) {
      span = doc.createElement("span");
      span.className = CLASSE;
      span.setAttribute(ATR_NUMERO, numero);
      icone.before(span);
    } else if (span.getAttribute(ATR_NUMERO) !== numero) span.setAttribute(ATR_NUMERO, numero);
    mantidos.add(span);
  }
  for (const s of doc.querySelectorAll(`span.${CLASSE}`)) if (!mantidos.has(s)) s.remove();
}

/**
 * As pastas de cima da árvore, para aprender o tamanho da página: carregada ou não e quantos protocolos mostra (a mesma
 * contagem da capa, `capa/pastas.ts`, que grava na mesma chave).
 */
function pastasDaTela(doc: Document): PastaParaAprender[] {
  const topo = todasAsPastas(doc).filter((id) => !doc.getElementById(`anchor${id}`)?.closest('div[id^="divPASTA"]'));
  const ultima = topo[topo.length - 1];
  return topo.map((id) => {
    const carregada = estadoDaPasta(doc, id) === "carregada";
    const div = doc.getElementById(`div${id}`);
    const nos =
      carregada && div
        ? [...div.querySelectorAll("a.infraArvoreNo")].filter((a) => NO_PROTOCOLO.test(a.id) && a.closest('div[id^="divPASTA"]') === div)
            .length
        : 0;
    return { carregada, nos, ultima: id === ultima };
  });
}

/** Quantos protocolos cabem numa pasta: o que a tela mede > o aprendido > o do legado (só leitura) > 20. */
export function tamanhoDaPastaNaTela(
  doc: Document,
  armazenamento: Pick<Storage, "getItem"> & Partial<Pick<Storage, "setItem">>,
  host: string,
): number {
  return resolverTamanho(pastasDaTela(doc), armazenamento, host).valor;
}

/** O decorador da numeração: o tamanho da pasta é resolvido a cada passada (uma pasta aberta agora pode ensiná-lo). */
export function decoradorDeNumeracao(armazenamento: Pick<Storage, "getItem"> & Partial<Pick<Storage, "setItem">>, host: string): Decorador {
  return (doc) => numerarDocumentos(doc, tamanhoDaPastaNaTela(doc, armazenamento, host));
}
