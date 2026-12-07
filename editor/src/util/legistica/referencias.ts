import type { Norma } from "../legis-api";
import { urlHttpValida } from "../url";
import { assinatura, paragrafosDaSecao, textosLivres } from "./enumerar";

/**
 * Referencias da legistica (porte de `getRefsTags`, `updateRefsTags`, `getNameRef`, `updateRefsLegis` e
 * `getDeclaraLegis` de `sei-legis.js`), so com DOM:
 *  - interna: "#art8IIa" digitado vira `<a href="#art8iia"><span class="legis ref" data-anchor>art. 8º, inciso II,
 *    alinea "a"</span></a>` (ou `span.legis.ref.error` se o dispositivo nao existe); toda referencia ja feita e
 *    renomeada pelo dispositivo que ela segue (`data-anchor` = `data-ref` do span do dispositivo);
 *  - externa: "@Lei8666" (ja embrulhada em `span.legis.refext` pelo `enumerarNorma`) e resolvida pela API do SEI Pro
 *    e vira `<a target="_blank">` com o titulo como texto; so URL http(s) vira `href`.
 * A busca do "#" acontece nos nos de texto (o legado trocava a 1a ocorrencia no HTML do paragrafo, o que podia cair
 * no `href` de um link ja feito: `#art10` depois de `#art10§10`).
 */

/** O que `aplicarNormas` usa de uma norma (a `Norma` da API serve). */
export type NormaRef = Pick<Norma, "titulo" | "url"> & { apelido?: string };

const RE_HASH_INICIO = /(^|\s)#([a-zA-Z\u00a7\d]+)/;
const RE_HASH_MEIO = /(\s)#([a-zA-Z\u00a7\d]+)/;

const valor = (el: Element, nome: string): string => el.getAttribute(nome) ?? "";

/** Primeira ancora `a[name]` de cada nome na secao. */
function ancorasDaSecao(corpo: HTMLElement): Map<string, Element> {
  const mapa = new Map<string, Element>();
  for (const a of Array.from(corpo.querySelectorAll("a[name]"))) {
    const nome = valor(a, "name");
    if (!mapa.has(nome)) mapa.set(nome, a);
  }
  return mapa;
}

/** O `data-ref` do span de dispositivo que guarda a ancora (sem ele a referencia nao tem o que seguir). */
const refDoDispositivo = (ancora: Element | undefined): string => (ancora ? valor(ancora.closest("span.legis") ?? ancora, "data-ref") : "");

/**
 * O nome do dispositivo para a referencia ("art. 8º, inciso II, alinea "a""). `origem` e a referencia (ou null): no
 * proprio artigo o "art. N" sai do nome. O inciso do caput de artigo que tem incisos em paragrafo leva
 * "do <strong>caput</strong>" (no `<strong>` criado). Vazio se a ancora nao diz nada.
 */
export function nomeDaReferencia(ancora: Element, corpo: HTMLElement, origem: Element | null): DocumentFragment {
  const doc = corpo.ownerDocument;
  const art = valor(ancora, "data-art");
  const inc = valor(ancora, "data-inc");
  const par = valor(ancora, "data-par");
  let caput = false;
  if (ancora.hasAttribute("data-inc") && !ancora.hasAttribute("data-par") && ancora.hasAttribute("data-art")) {
    const prefixo = `art${art}§`;
    caput = Array.from(corpo.querySelectorAll("a[name]")).some((a) => valor(a, "name").includes(prefixo) && a.hasAttribute("data-inc"));
  }
  let proprio = false;
  if (origem && ancora.hasAttribute("data-art") && (ancora.hasAttribute("data-inc") || ancora.hasAttribute("data-par"))) {
    const daOrigem = origem.closest("p")?.querySelector("span.legis")?.querySelector("a");
    if (daOrigem && Number.parseInt(valor(daOrigem, "data-art"), 10) === Number.parseInt(art, 10)) proprio = true;
  }

  const partes: Array<{ texto: string; caput?: boolean }> = [];
  const nivel = (nome: string, rotulo: string) => {
    const v = valor(ancora, nome);
    if (v) partes.push({ texto: `${rotulo} ${v.toUpperCase()}` });
  };
  nivel("data-anexo", "Anexo");
  nivel("data-tit", "Título");
  nivel("data-cap", "Capítulo");
  nivel("data-sec", "Seção");
  nivel("data-sub", "Subseção");
  if (art && !proprio) partes.push({ texto: `art. ${Number.parseInt(art, 10) < 10 ? `${art}º` : art}` });
  if (valor(ancora, "data-parunico") === "true") partes.push({ texto: "parágrafo único" });
  else if (par) partes.push({ texto: `§ ${Number.parseInt(par, 10) < 10 ? `${par}º` : par}` });
  if (inc) partes.push({ texto: `inciso ${inc.toUpperCase()}`, caput });
  const alin = valor(ancora, "data-alin");
  if (alin) partes.push({ texto: `alínea "${alin}"` });
  const item = valor(ancora, "data-item");
  if (item) partes.push({ texto: `item "${item}"` });

  const frag = doc.createDocumentFragment();
  let texto = "";
  partes.forEach((parte, i) => {
    texto += (i ? ", " : "") + parte.texto;
    if (!parte.caput) return;
    frag.append(doc.createTextNode(`${texto} do `));
    const strong = doc.createElement("strong");
    strong.textContent = "caput";
    frag.append(strong);
    texto = "";
  });
  if (texto) frag.append(doc.createTextNode(texto));
  return frag;
}

/** Troca o trecho [de, ate) do no de texto pelo elemento; devolve o no de texto que sobra depois (ou null). */
function trocar(no: Text, de: number, ate: number, el: Element): Text | null {
  const doc = no.ownerDocument;
  const depois = no.data.slice(ate);
  no.data = no.data.slice(0, de);
  const resto = depois ? doc.createTextNode(depois) : null;
  no.after(el, ...(resto ? [resto] : []));
  if (!no.data) no.remove();
  return resto;
}

/** Referencias internas: "#..." digitado vira link (ou erro) e toda `span.legis.ref` segue o seu dispositivo. */
export function atualizarReferenciasInternas(corpo: HTMLElement): void {
  const doc = corpo.ownerDocument;
  const ancoras = ancorasDaSecao(corpo);
  const resolve = (tag: string) => {
    const ancora = ancoras.get(tag.toLowerCase());
    return ancora && refDoDispositivo(ancora) ? ancora : null;
  };

  for (const p of paragrafosDaSecao(corpo)) {
    // a referencia com erro cujo dispositivo passou a existir volta a ser texto e e refeita abaixo
    for (const erro of Array.from(p.querySelectorAll("span.legis.ref.error"))) {
      const m = /^#([a-zA-Z\u00a7\d]+)$/.exec(erro.textContent ?? "");
      if (m && resolve(m[1] as string)) erro.replaceWith(doc.createTextNode(erro.textContent ?? ""));
    }
    if (!(p.textContent ?? "").includes("#")) continue;
    for (const inicial of textosLivres(p, true)) {
      let no: Text | null = inicial;
      let re = RE_HASH_INICIO;
      while (no) {
        const m = re.exec(no.data);
        if (!m) break;
        const tag = m[2] as string;
        const de = m.index + (m[1] as string).length;
        const ancora = resolve(tag);
        let el: Element;
        if (ancora) {
          el = doc.createElement("a");
          el.setAttribute("href", `#${tag.toLowerCase()}`);
          const span = doc.createElement("span");
          span.setAttribute("contenteditable", "false");
          span.className = "legis ref";
          span.setAttribute("data-anchor", refDoDispositivo(ancora));
          el.append(span);
        } else {
          el = doc.createElement("span");
          el.setAttribute("contenteditable", "true");
          el.className = "legis ref error";
          el.textContent = `#${tag}`;
        }
        no = trocar(no, de, de + 1 + tag.length, el);
        re = RE_HASH_MEIO;
      }
    }
  }

  // toda referencia segue o dispositivo do seu `data-anchor`: nome, href e data-cke-saved-href
  const dispositivos = new Map<string, Element>();
  for (const s of Array.from(corpo.querySelectorAll(".legis[data-ref]"))) {
    const r = valor(s, "data-ref");
    const a = s.querySelector("a");
    if (a && !dispositivos.has(r)) dispositivos.set(r, a);
  }
  for (const ref of Array.from(corpo.querySelectorAll("span.legis.ref"))) {
    if (!ref.hasAttribute("data-anchor")) continue;
    const ancora = dispositivos.get(valor(ref, "data-anchor"));
    const nome = ancora ? nomeDaReferencia(ancora, corpo, ref) : null;
    if (!ancora || !nome?.childNodes.length) {
      if (!ref.classList.contains("error")) ref.classList.add("error");
      continue;
    }
    if (assinatura(ref.childNodes) !== assinatura(nome.childNodes)) ref.replaceChildren(nome);
    if (ref.classList.contains("error")) ref.classList.remove("error");
    const link = ref.closest("a");
    const href = `#${valor(ancora, "name")}`;
    if (link && link.getAttribute("href") !== href) link.setAttribute("href", href);
    if (link && link.getAttribute("data-cke-saved-href") !== href) link.setAttribute("data-cke-saved-href", href);
  }
}

/** "@Lei8666/art5" -> "lei8666" (a chave da norma: sem "@", sem "#..." e "/...", so letras e numeros, minusculo). */
function siglaDe(texto: string): string {
  let v = texto.replace("@", "");
  if (v.includes("#")) v = v.split("#")[0] ?? "";
  if (v.includes("/")) v = v.split("/")[0] ?? "";
  return v.replace(/[\W_]+/g, "").toLowerCase();
}

/** As siglas das referencias externas ainda nao resolvidas (as novas e as que deram erro), sem repetir. */
export function siglasExternas(corpo: HTMLElement): string[] {
  const siglas: string[] = [];
  for (const s of Array.from(corpo.querySelectorAll(".legis.refext"))) {
    if (s.classList.contains("refok")) continue;
    const sigla = siglaDe(s.textContent ?? "");
    if (sigla && !siglas.includes(sigla)) siglas.push(sigla);
  }
  return siglas;
}

/**
 * Poe as normas achadas nas referencias externas ainda nao resolvidas: `<a target="_blank">` com o titulo (e o
 * apelido) como texto e `href` so se a URL for http(s); sem norma, a referencia fica com `error`. Depois, a citacao
 * repetida de uma norma sai com o titulo curto ("Lei nº 8.666, de 1993"); titulo sem virgula fica inteiro.
 */
export function aplicarNormas(corpo: HTMLElement, normas: Record<string, NormaRef>): void {
  const doc = corpo.ownerDocument;
  for (const span of Array.from(corpo.querySelectorAll(".legis.refext"))) {
    if (span.classList.contains("refok")) continue;
    const sigla = siglaDe(span.textContent ?? "");
    const norma = Object.hasOwn(normas, sigla) ? normas[sigla] : undefined;
    if (norma) {
      const a = doc.createElement("a");
      if (urlHttpValida(norma.url)) a.setAttribute("href", norma.url);
      a.setAttribute("target", "_blank");
      a.textContent = norma.titulo + (norma.apelido ? ` (${norma.apelido})` : "");
      span.replaceChildren(a);
      span.setAttribute("data-refext", sigla);
      span.classList.remove("error");
      span.classList.add("refok");
    } else {
      if (!span.classList.contains("error")) span.classList.add("error");
      if (span.hasAttribute("data-refext")) span.removeAttribute("data-refext");
    }
  }

  // citacao repetida: titulo curto (o `getDeclaraLegis`)
  const total = new Map<string, number>();
  for (const s of Array.from(corpo.querySelectorAll(".legis[data-refext]"))) {
    const r = valor(s, "data-refext");
    total.set(r, (total.get(r) ?? 0) + 1);
  }
  const vistas = new Set<string>();
  for (const span of Array.from(corpo.querySelectorAll(".legis.refext.refok"))) {
    const r = valor(span, "data-refext");
    if (!r || (total.get(r) ?? 0) < 2) continue;
    if (vistas.has(r)) {
      const partes = (span.textContent ?? "").split(",");
      const ano = partes.length > 1 ? (partes[1] ?? "").trim().split(" ")[5] : undefined;
      if (ano !== undefined) {
        const curto = `${(partes[0] ?? "").trim()}, de ${ano}`;
        for (const a of Array.from(span.querySelectorAll("a"))) if (a.textContent !== curto) a.textContent = curto;
      }
    }
    vistas.add(r);
  }
}
