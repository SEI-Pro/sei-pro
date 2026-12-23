/**
 * Marca e tarja de sigilo sobre um corpo de documento INERTE (DOMParser): o que o recurso `sigilo` (tarja pelo editor) e o
 * nucleo (certidao, que tarja o HTML antes de ele entrar no editor) tem em comum.
 */

/** Bloco cheio que forma a tarja. */
export const TARJA = "█";
export const CLASSE_MARCA = "sigiloSEI";
export const CLASSE_TARJA = "sigiloSEI_tarja";

const sorteioPadrao = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1) + min);

export interface OpcoesTarja {
  /**
   * Guarda o HTML original em `data-text` (o "Remover marcas" do dialogo reverte com o editor aberto; o filtro de saida tira o
   * atributo do HTML gravado). Sem isso o texto original deixa de existir no documento.
   */
  guardarOriginal: boolean;
  sorteio?: (min: number, max: number) => number;
}

/** Troca cada `span.sigiloSEI` do corpo por uma tarja de 8 a 15 blocos. Devolve quantas marcas foram tarjadas. */
export function tarjarMarcas(corpo: Element, o: OpcoesTarja): number {
  const sorteio = o.sorteio ?? sorteioPadrao;
  let tarjadas = 0;
  for (const sp of corpo.querySelectorAll(`span.${CLASSE_MARCA}`)) {
    if (!corpo.contains(sp)) continue; // marca aninhada: sumiu junto com a de fora
    if (o.guardarOriginal) sp.setAttribute("data-text", sp.innerHTML);
    else sp.removeAttribute("data-text");
    sp.textContent = TARJA.repeat(sorteio(8, 15));
    sp.setAttribute("class", CLASSE_TARJA);
    tarjadas++;
  }
  return tarjadas;
}

/** O que ha de sigilo no corpo: marcas ainda em claro, tarjas, e tarjas que carregam o texto original (`data-text`). */
export function contarSigilo(corpo: Element): { marcas: number; tarjas: number; comOriginal: number } {
  return {
    marcas: corpo.querySelectorAll(`span.${CLASSE_MARCA}`).length,
    tarjas: corpo.querySelectorAll(`span.${CLASSE_TARJA}`).length,
    comOriginal: corpo.querySelectorAll(`span.${CLASSE_TARJA}[data-text]`).length,
  };
}

/** Corpo de um documento inerte (sem scripts nem carga de recursos) com o `html`; o embrulho `<html><body>` e o do `htmlParaNos`. */
export function corpoInerte(doc: Document, html: string): HTMLElement {
  const Parser = (doc.defaultView as (Window & typeof globalThis) | null)?.DOMParser ?? globalThis.DOMParser;
  return new Parser().parseFromString(`<!doctype html><html><body>${html}</body></html>`, "text/html").body as HTMLElement;
}
