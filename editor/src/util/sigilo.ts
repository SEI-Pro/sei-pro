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

const ehLink = (no: Node | null): no is Element => no?.nodeType === 1 && (no as Element).tagName === "A";
/** Os atributos do link, sem os internos do CKEditor (o CK4 poe `data-cke-saved-href` so em parte dos pedacos). */
const atributosDoLink = (a: Element): string =>
  JSON.stringify(
    a
      .getAttributeNames()
      .filter((n) => !n.startsWith("data-cke-"))
      .sort()
      .map((n) => [n, a.getAttribute(n)]),
  );
/** Pedacos do mesmo link (`<a>` sem atributo nao expoe nada). */
const mesmoLink = (a: Element, b: Element): boolean => atributosDoLink(a) !== "[]" && atributosDoLink(a) === atributosDoLink(b);

/**
 * Marcar parte de um link no CK4 o parte: `<a>x </a><span sigilo><a>dado</a></span><a> y</a>`. A tarja apagaria so o pedaco de
 * dentro, e os vizinhos seguiriam com o endereco. Junta tudo num link so, com a marca dentro: `<a>x <span sigilo>dado</span> y</a>`.
 * O CK5 de versoes anteriores da extensao gravava a marca do meio sem o `<a>` de dentro: vale o mesmo se os dois lados sao iguais.
 */
function juntarLinkPartido(marca: Element): void {
  const antes = marca.previousSibling;
  const seguinte = marca.nextSibling;
  if (ehLink(antes) && ehLink(seguinte) && mesmoLink(antes, seguinte) && !marca.querySelector("a")) {
    antes.append(marca, ...seguinte.childNodes);
    seguinte.remove();
    return;
  }
  const primeiro = marca.firstChild;
  if (ehLink(antes) && ehLink(primeiro) && mesmoLink(antes, primeiro)) {
    const pedaco = marca.cloneNode(false);
    pedaco.appendChild(primeiro);
    desembrulhar(primeiro);
    antes.appendChild(pedaco);
    const depois = marca.nextSibling;
    if (marca.firstChild) {
      juntarLinkPartido(marca); // o outro lado
      return;
    }
    marca.remove();
    if (!ehLink(depois) || !mesmoLink(antes, depois)) return;
    while (depois.firstChild) antes.appendChild(depois.firstChild);
    depois.remove();
    return;
  }
  const depois = marca.nextSibling;
  const ultimo = marca.lastChild;
  if (ehLink(depois) && ehLink(ultimo) && mesmoLink(depois, ultimo)) {
    const pedaco = marca.cloneNode(false);
    pedaco.appendChild(ultimo);
    desembrulhar(ultimo);
    depois.insertBefore(pedaco, depois.firstChild);
    if (!marca.firstChild) marca.remove();
  }
}

/** Troca o elemento pelo seu conteudo. */
export function desembrulhar(el: Element): void {
  const pai = el.parentNode;
  if (!pai) return;
  while (el.firstChild) pai.insertBefore(el.firstChild, el);
  pai.removeChild(el);
}

/** Links com uma tarja dentro: o `href`, o `name`, o `id` e o `data-norma` deles costumam repetir o dado tarjado. */
const linksTarjados = (corpo: Element): Element[] =>
  [...corpo.querySelectorAll("a")].filter((a) => a.attributes.length > 0 && a.querySelector(`span.${CLASSE_TARJA}`));

/** Tira o link em volta de cada tarja; o texto dele fica. */
export function soltarLinksTarjados(corpo: Element): void {
  for (const a of linksTarjados(corpo)) desembrulhar(a);
}

/**
 * Troca cada `span.sigiloSEI` do corpo por uma tarja de 8 a 15 blocos. Devolve quantas marcas foram tarjadas. O link em volta
 * sai junto; com `guardarOriginal` ele fica no editor (para reverter) e quem o tira do HTML gravado e o filtro de saida.
 */
export function tarjarMarcas(corpo: Element, o: OpcoesTarja): number {
  const sorteio = o.sorteio ?? sorteioPadrao;
  let tarjadas = 0;
  for (const sp of corpo.querySelectorAll(`span.${CLASSE_MARCA}`)) if (corpo.contains(sp)) juntarLinkPartido(sp);
  for (const sp of corpo.querySelectorAll(`span.${CLASSE_MARCA}`)) {
    if (!corpo.contains(sp)) continue; // marca aninhada: sumiu junto com a de fora
    const original = sp.innerHTML;
    // id, title etc. da marca tambem podem repetir o dado
    for (const nome of sp.getAttributeNames()) if (nome !== "style") sp.removeAttribute(nome);
    if (o.guardarOriginal) sp.setAttribute("data-text", original);
    sp.textContent = TARJA.repeat(sorteio(8, 15));
    sp.setAttribute("class", CLASSE_TARJA);
    tarjadas++;
  }
  if (!o.guardarOriginal) soltarLinksTarjados(corpo);
  return tarjadas;
}

/** O que ha de sigilo no corpo: marcas ainda em claro, tarjas, tarjas que carregam o texto original (`data-text`) e links em volta de tarja. */
export function contarSigilo(corpo: Element): { marcas: number; tarjas: number; comOriginal: number; links: number } {
  return {
    marcas: corpo.querySelectorAll(`span.${CLASSE_MARCA}`).length,
    tarjas: corpo.querySelectorAll(`span.${CLASSE_TARJA}`).length,
    comOriginal: corpo.querySelectorAll(`span.${CLASSE_TARJA}[data-text]`).length,
    links: linksTarjados(corpo).length,
  };
}

/** Corpo de um documento inerte (sem scripts nem carga de recursos) com o `html`; o embrulho `<html><body>` e o do `htmlParaNos`. */
export function corpoInerte(doc: Document, html: string): HTMLElement {
  const Parser = (doc.defaultView as (Window & typeof globalThis) | null)?.DOMParser ?? globalThis.DOMParser;
  return new Parser().parseFromString(`<!doctype html><html><body>${html}</body></html>`, "text/html").body as HTMLElement;
}
