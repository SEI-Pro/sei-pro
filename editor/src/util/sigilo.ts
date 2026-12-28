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
  /**
   * O que cobre a marca com este texto: uma mascara (`***.456.789-**`), `null` para os blocos da tarja ou `false` para deixar a
   * marca como esta. Sem ela, tudo vira tarja. A mascara tambem leva a classe da tarja: o original e os links saem do mesmo jeito.
   */
  cobertura?: (texto: string) => string | false | null;
}

/** Troca o elemento pelo seu conteudo. */
export function desembrulhar(el: Element): void {
  const pai = el.parentNode;
  if (!pai) return;
  while (el.firstChild) pai.insertBefore(el.firstChild, el);
  pai.removeChild(el);
}

/** Um pedaco do paragrafo, na ordem: texto (tarja ou nao), quebra ou imagem, com a chave do link em que esta. */
export interface Pedaco {
  tarja: boolean;
  link: string | null;
  /** Na tarja: chaves dos links que havia dentro da marca (do `data-text`). */
  dentro?: string[];
}

/**
 * Chaves dos links de um paragrafo que expoem uma tarja: o `href`, o `name`, o `id` e o `data-norma` costumam repetir o dado
 * coberto. Contam o link da propria tarja, os que havia dentro dela e, se ela nao tem link, os encostados nela: marcar parte de um link o parte
 * (`<a>x </a><span sigilo>dado</span><a> y</a>`), as vezes com negrito no meio. Todo link do paragrafo com uma dessas chaves sai.
 */
export function chavesExpostas(pedacos: Pedaco[]): Set<string> {
  const chaves = new Set<string>();
  pedacos.forEach((p, i) => {
    if (!p.tarja) return;
    for (const link of p.dentro ?? []) chaves.add(link);
    for (const link of p.link !== null ? [p.link] : [pedacos[i - 1]?.link, pedacos[i + 1]?.link]) if (link) chaves.add(link);
  });
  return chaves;
}

/** Chave de um `<a>`: o endereco ou, na ancora sem `href`, os atributos (sem os internos do CKEditor); null se nao ha o que expor. */
export function chaveDoLink(atributos: Record<string, string | null>): string | null {
  if (atributos.href) return atributos.href;
  const nomes = Object.keys(atributos).filter((n) => !n.startsWith("data-cke-"));
  return nomes.length ? JSON.stringify(nomes.sort().map((n) => [n, atributos[n]])) : null;
}

/** Elementos que abrem um paragrafo proprio: pedacos de blocos diferentes nao se encostam. */
export const BLOCO = /^(p|div|li|td|th|caption|h[1-6]|blockquote|pre|section|dd|dt|body)$/i;
/** Texto sem nada visivel (preenchimento do editor) nao separa os pedacos. */
export const textoVazio = (t: string): boolean => t.replace(/[\u200b\ufeff]/g, "") === "";

const chaveDoElemento = (a: Element): string | null =>
  chaveDoLink(Object.fromEntries(a.getAttributeNames().map((n) => [n, a.getAttribute(n)])));

/** Chaves dos links que havia no texto coberto (o HTML original guardado em `data-text`). */
export function chavesDoOriginal(doc: Document, original: string | null | undefined): string[] {
  if (!original || !/<a\s|data-text/i.test(original)) return [];
  const corpo = corpoInerte(doc, original);
  const chaves = [...corpo.querySelectorAll("a")].map(chaveDoElemento).filter((x) => x !== null);
  // tarja dentro do trecho coberto: o original dela tambem conta
  for (const t of corpo.querySelectorAll("[data-text]")) chaves.push(...chavesDoOriginal(doc, t.getAttribute("data-text")));
  return chaves;
}

/** Links do corpo que expoem uma tarja (ver `chavesExpostas`): os do paragrafo dela e o que a contem, mesmo em volta do paragrafo. */
function linksTarjados(corpo: Element): Element[] {
  const blocoDe = (no: Node): Element => {
    let el = no.parentNode as Element | null;
    while (el && el !== corpo && !BLOCO.test(el.tagName)) el = el.parentNode as Element | null;
    return el ?? corpo;
  };
  const porBloco = new Map<Element, Pedaco[]>();
  const juntar = (no: Node, pedaco: Pedaco): void => {
    const bloco = blocoDe(no);
    const lista = porBloco.get(bloco);
    if (lista) lista.push(pedaco);
    else porBloco.set(bloco, [pedaco]);
  };
  const andar = (el: Element, tarja: boolean, link: string | null, dentro?: string[]): void => {
    for (const no of el.childNodes) {
      if (no.nodeType === 3) {
        if (!textoVazio(no.nodeValue ?? "")) juntar(no, { tarja, link, dentro });
      } else if (no.nodeType === 1) {
        const f = no as Element;
        if (/^(br|img)$/i.test(f.tagName)) juntar(f, { tarja: false, link });
        else {
          const nova = f.matches(`span.${CLASSE_TARJA}`);
          const original = nova ? chavesDoOriginal(corpo.ownerDocument as Document, f.getAttribute("data-text")) : dentro;
          andar(f, tarja || nova, f.tagName === "A" ? chaveDoElemento(f) : link, original);
        }
      }
    }
  };
  andar(corpo, false, null);
  const expostas = new Map([...porBloco].map(([bloco, pedacos]) => [bloco, chavesExpostas(pedacos)]));
  return [...corpo.querySelectorAll("a")].filter((a) => {
    const chave = chaveDoElemento(a);
    return chave !== null && (!!a.querySelector(`span.${CLASSE_TARJA}`) || !!expostas.get(blocoDe(a))?.has(chave));
  });
}

/** Tira os links que expoem uma tarja; o texto deles fica. */
export function soltarLinksTarjados(corpo: Element): void {
  for (const a of linksTarjados(corpo)) desembrulhar(a);
}

/**
 * Troca cada `span.sigiloSEI` do corpo por uma tarja de 8 a 15 blocos (ou pela mascara de `cobertura`). Devolve quantas marcas foram tarjadas. O link em volta
 * sai junto; com `guardarOriginal` ele fica no editor (para reverter) e quem o tira do HTML gravado e o filtro de saida.
 */
export function tarjarMarcas(corpo: Element, o: OpcoesTarja): number {
  const sorteio = o.sorteio ?? sorteioPadrao;
  let tarjadas = 0;
  for (const sp of corpo.querySelectorAll(`span.${CLASSE_MARCA}`)) {
    if (!corpo.contains(sp)) continue; // marca aninhada: sumiu junto com a de fora
    const cobertura = o.cobertura?.(sp.textContent ?? "") ?? null;
    if (cobertura === false) continue;
    const original = sp.innerHTML;
    // id, title etc. da marca tambem podem repetir o dado
    for (const nome of sp.getAttributeNames()) if (nome !== "style") sp.removeAttribute(nome);
    sp.setAttribute("data-text", original);
    sp.textContent = cobertura ?? TARJA.repeat(sorteio(8, 15));
    sp.setAttribute("class", CLASSE_TARJA);
    tarjadas++;
  }
  if (!o.guardarOriginal) {
    soltarLinksTarjados(corpo); // usa o `data-text` (os links que havia dentro da marca); so depois ele sai
    for (const sp of corpo.querySelectorAll(`span.${CLASSE_TARJA}[data-text]`)) sp.removeAttribute("data-text");
  }
  return tarjadas;
}

/** O que ha de sigilo no corpo: marcas ainda em claro, tarjas, tarjas que carregam o texto original (`data-text`) e links que expoem uma tarja. */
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
