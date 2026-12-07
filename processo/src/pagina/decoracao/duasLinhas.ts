/**
 * "Dividir em duas linhas" (opção `duaslinhas`): depois do nome de cada documento vai um `span.breackline_doc` com um
 * `<br>`, o recuo da árvore (as mesmas imagens de ligação do SEI) e o número SEI do documento, que assim fica numa
 * segunda linha. O nome da classe é o do legado (`breakDocTwoLines`): os ícones fixos (`menuDoc/icones.ts`) contam com
 * ele para se pôr depois da quebra.
 *
 * Diferenças do legado, de propósito:
 *  - as imagens vêm do diretório das imagens que a própria árvore usa, não de um caminho fixo por versão (o SEI 3 usa
 *    `/infra_js/arvore/`, o 4 e o 5 `/infra_js/arvore/24/`; o caminho errado dava imagem quebrada);
 *  - o número vem de `numeroDoDocumento` (o `DocumentoArvore.numero` do modelo e, sem ele, o número no fim do rótulo, com
 *    ou sem parênteses), não do último pedaço do texto, que no rótulo "Tipo Nome (0123456)" vinha com os parênteses.
 * Idempotente: a quebra que já está certa fica como está (sem mudança, não toca no DOM); a que mudou é refeita no lugar;
 * a que ficou sem documento sai.
 */
import { todasAsPastas } from "../pastas/fila";
import { ancorasDeDocumento } from "./ligar";
import { numeroDoDocumento } from "./numeroDoDocumento";

export const CLASSE_QUEBRA = "breackline_doc";

/** A linha vertical que continua o ramo até o próximo documento (a mesma imagem do legado, 36x18). */
const LINHA_VERTICAL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAASCAYAAAAzI3woAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyVpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ4IDc5LjE2NDAzNiwgMjAxOS8wOC8xMy0wMTowNjo1NyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjAgKE1hY2ludG9zaCkiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6MkIxNDk0NTBFQzFCMTFFQkFERjBGQzQ1Qjk0MkFCNUEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6MkIxNDk0NTFFQzFCMTFFQkFERjBGQzQ1Qjk0MkFCNUEiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDoxRkIyMEY3NUVDMUExMUVCQURGMEZDNDVCOTQyQUI1QSIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDoxRkIyMEY3NkVDMUExMUVCQURGMEZDNDVCOTQyQUI1QSIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PpIKuNMAAABISURBVHjaYvj//z8DLtzQ0PAfnzwxmFQzGEHEYAJM+CQbGxspdi2pZoyG0GgIjYbQaAiNhtBAhRCx9MgLIVLBaAgNuRACCDAA4Zq1PU3G1rcAAAAASUVORK5CYII=";

/** O diretório das imagens de ligação da árvore da tela (`.../infra_js/arvore/` ou `.../infra_js/arvore/24/`), ou null. */
export function diretorioDasImagens(doc: Document): string | null {
  const src = doc.querySelector('#divArvore img[src*="infra_js/arvore"]')?.getAttribute("src") ?? "";
  const semQuery = src.split(/[?#]/)[0] ?? "";
  const i = semQuery.lastIndexOf("/");
  return i >= 0 ? semQuery.slice(0, i + 1) : null;
}

/**
 * A quebra que já está na linha do documento. Pode não estar colada no nome (outro módulo pode ter posto algo entre os
 * dois): procura adiante até o fim da linha (o `<span><br></span>` do SEI), o próximo nó ou o `<div>` de filhos.
 */
function quebraDaLinha(nome: Element): Element | null {
  for (let n = nome.nextElementSibling; n && n.tagName !== "DIV"; n = n.nextElementSibling) {
    if (n.classList.contains(CLASSE_QUEBRA)) return n;
    const fimDeLinha = n.tagName === "SPAN" && !n.className && n.childElementCount === 1 && n.firstElementChild?.tagName === "BR";
    if (fimDeLinha || n.id.startsWith("anchorImg") || n.classList.contains("infraArvoreNo")) return null;
  }
  return null;
}

function pastaDoNo(no: Element): string | null {
  return no.closest('div[id^="divPASTA"]')?.id.slice(3) ?? null;
}

interface Posicao {
  /** A árvore tem pastas. */
  comPastas: boolean;
  /** O documento está na última pasta. */
  naUltimaPasta: boolean;
  /** É o último documento da árvore ou o último do seu grupo (pasta ou processo). */
  fimDeRamo: boolean;
  /** É o último documento da árvore. */
  ultimo: boolean;
}

function montarQuebra(doc: Document, dir: string | null, p: Posicao, numero: string): HTMLElement {
  const img = (src: string, classe?: string) => {
    const i = doc.createElement("img");
    i.setAttribute("src", src);
    i.setAttribute("align", "absbottom");
    if (classe) i.className = classe;
    return i;
  };
  const quebra = doc.createElement("span");
  quebra.className = CLASSE_QUEBRA;
  quebra.append(doc.createElement("br"));
  if (p.comPastas && p.naUltimaPasta) {
    const recuo = doc.createElement("span");
    recuo.className = "spro-dl-recuo";
    quebra.append(recuo);
  }
  if (dir && p.comPastas && !p.ultimo && !p.naUltimaPasta) quebra.append(img(`${dir}line.gif`));
  if (p.fimDeRamo) {
    if (dir) quebra.append(img(`${dir}joinbottom.gif`, "spro-dl-fim"));
  } else quebra.append(img(LINHA_VERTICAL));
  if (numero) {
    const n = doc.createElement("span");
    n.className = "spro-dl-num";
    n.textContent = numero;
    quebra.append(n);
  }
  return quebra;
}

/** Põe (ou acerta) a segunda linha de cada documento da árvore. */
export function quebrarEmDuasLinhas(doc: Document): void {
  const nomes = ancorasDeDocumento(doc);
  const dir = diretorioDasImagens(doc);
  const pastas = todasAsPastas(doc);
  const ultimaPasta = pastas[pastas.length - 1] ?? null;
  const ultimoDoGrupo = new Map<Element | null, HTMLAnchorElement>();
  for (const nome of nomes) ultimoDoGrupo.set(nome.parentElement, nome);
  const mantidas = new Set<Element>();
  nomes.forEach((nome, i) => {
    const id = nome.id.slice("anchor".length);
    const ultimo = i === nomes.length - 1;
    const posicao: Posicao = {
      comPastas: pastas.length > 0,
      naUltimaPasta: ultimaPasta !== null && pastaDoNo(nome) === ultimaPasta,
      fimDeRamo: ultimo || ultimoDoGrupo.get(nome.parentElement) === nome,
      ultimo,
    };
    const nova = montarQuebra(doc, dir, posicao, numeroDoDocumento(doc, id) ?? "");
    const atual = quebraDaLinha(nome);
    if (atual?.isEqualNode(nova)) mantidas.add(atual);
    else {
      if (atual) atual.replaceWith(nova);
      else nome.after(nova);
      mantidas.add(nova);
    }
  });
  for (const q of doc.querySelectorAll(`span.${CLASSE_QUEBRA}`)) if (!mantidas.has(q)) q.remove();
}
