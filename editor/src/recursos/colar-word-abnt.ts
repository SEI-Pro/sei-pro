import type { Contexto, Recurso } from "./tipos";

/**
 * Colar do Word com a numeracao da ABNT NBR 6024:2012 (numeracao progressiva das secoes de um documento). Opcao
 * `colarwordabnt` (`verifyOpcao`: desligada se ausente, porque muda a colagem de quem quer as listas do SEI).
 *
 * Problema (SEI 5, CKEditor 5): ao colar do Word, a numeracao AUTOMATICA (ex.: 3.3, 3.4, 5.1.1) vira lista do SEI, que so
 * numera 1), a), I.: o 3.3 vira "3)" e o 3.4 vira "c)". O filtro do Word (PasteFromOffice) monta a lista pelo `mso-list` e
 * descarta o numero pronto (`span[mso-list:Ignore]`). Paragrafos com recuo e deslocamento do Word chegam recuados, porque
 * o deslocamento negativo e descartado.
 *
 * O que faz, so em conteudo do Word:
 *  1) a numeracao automatica vira texto no inicio do paragrafo e o paragrafo deixa de virar lista;
 *  2) posicao (NBR 6024, 4.1 c): indicativo numerico de qualquer nivel alinhado a margem esquerda;
 *  3) alineas (a), b)...): recuo em relacao a margem esquerda;
 *  4) limite de niveis (NBR 6024, 4.1 b: ate a secao quinaria): numeracao alem do 5.o nivel vira alinea.
 * O sinal entre o numero e o texto (travessao, hifen, ponto) fica como no documento (a 4.1 d pede que nao haja sinal; a
 * escolha fica com quem redige). Listas de marcadores nao mudam.
 *
 * No SEI 5 o conteudo colado e montado direto do evento `paste` do navegador, antes do `clipboardInput` e do
 * `inputTransformation` (trocar o dataTransfer ali nao tem efeito). Por isso a colagem e interceptada na captura e
 * reenviada ao editor com o HTML ajustado.
 */

/** ~1,27 cm. O editor nao aceita recuo em cm; em pt ele converte para 40px. */
export const RECUO_ALINEA = "36pt";
export const NIVEIS_MAX = 5;

export function ehDoWord(html: string): boolean {
  return /urn:schemas-microsoft-com:office|class="?Mso|mso-/i.test(html || "");
}

/** Tira do style a marca de lista do Word e o que desloca o paragrafo. */
function limparEstilo(style: string, extra?: string): string {
  const fora = ["mso-list", "margin-left", "text-indent", "mso-add-space", "mso-text-indent-alt"];
  const partes = (style || "").split(";").filter((d) => {
    const p = (d.split(":")[0] ?? "").trim().toLowerCase();
    return p && !fora.includes(p);
  });
  if (extra) partes.push(extra);
  return partes.join(";");
}

/** 1 -> a, 26 -> z, 27 -> aa. */
export function letra(n: number): string {
  let s = "";
  let k = n;
  while (k > 0) {
    k--;
    s = String.fromCharCode(97 + (k % 26)) + s;
    k = Math.floor(k / 26);
  }
  return s;
}

/**
 * Indicativo digitado de duas ou mais secoes ("3.2", "5.1.1."). Cada parte tem ate dois algarismos e nao comeca por zero, e
 * depois dele vem espaco, sinal ou texto: "1.500 unidades" e "12.05.2026" sao valor e data, nao secao.
 */
const RE_INDICATIVO = /^\s*[1-9]\d?(?:\.[1-9]\d?)+(?![\d,/]|\.\d)/;
const RE_ALINEA = /^\s*[a-z]{1,2}\)\s/;

/** Ajusta o HTML colado do Word. Devolve o mesmo texto quando nao ha nada a mudar. */
export function transformar(html: string, parser: DOMParser): string {
  const doc = parser.parseFromString(html, "text/html");
  const contAlinea: Record<string, number> = {};
  let mudou = false;
  for (const p of Array.from(doc.body.querySelectorAll("p, h1, h2, h3, h4, h5, h6"))) {
    let style = p.getAttribute("style") || "";
    const marca = p.querySelector('span[style*="mso-list:Ignore"], span[style*="mso-list: Ignore"]');
    let numero: string | null = null;

    // 1) numeracao automatica do Word -> texto
    if (/mso-list\s*:/i.test(style) && marca) {
      const rot = (marca.textContent ?? "").replace(/\u00a0/g, " ").trim();
      const ehNumero = /^\d+(\.\d+)*\.?$/.test(rot) || /^[a-z]{1,2}[).]$/i.test(rot) || /^[ivxlc]+[.)]$/i.test(rot);
      if (!ehNumero) continue; // marcador (bolinha etc.): continua lista
      // o ponto final so sai do indicativo numerico (3.3.); "I." e "a." ficam como no Word
      numero = /^\d/.test(rot) ? rot.replace(/\.$/, "") : rot;
      // 4) alem da secao quinaria -> alinea dentro da quinaria
      const partes = numero.split(".");
      if (/^\d/.test(numero) && partes.length > NIVEIS_MAX) {
        // cada lista do Word (mso-list:l1) conta as suas; o primeiro item (….1) recomeca em a)
        const pai = `${/mso-list\s*:\s*(l\d+)/i.exec(style)?.[1] ?? ""} ${partes.slice(0, NIVEIS_MAX).join(".")}`;
        const primeiro = partes.slice(NIVEIS_MAX).every((n) => n === "1");
        contAlinea[pai] = primeiro ? 1 : (contAlinea[pai] ?? 0) + 1;
        numero = `${letra(contAlinea[pai] as number)})`;
      }
      let alvo: Node | null = marca.parentNode;
      marca.remove();
      while (alvo && alvo !== p && !(alvo.textContent ?? "").trim() && alvo.parentNode) {
        const acima: Node | null = alvo.parentNode;
        (alvo as Element).remove();
        alvo = acima;
      }
      p.insertBefore(doc.createTextNode(`${numero} `), p.firstChild);
      if (/^MsoList/i.test(p.className)) p.className = "MsoNormal";
      style = limparEstilo(style);
      mudou = true;
    }

    const texto = (p.textContent ?? "").replace(/\u00a0/g, " ");
    // 3) alinea: recuo em relacao a margem esquerda
    if (RE_ALINEA.test(texto)) {
      p.setAttribute("style", limparEstilo(style, `margin-left:${RECUO_ALINEA}`));
      mudou = true;
      continue;
    }
    // 2) indicativo numerico na margem esquerda (nivel 1 so quando veio da numeracao automatica)
    if (numero !== null ? /^\d/.test(numero) : RE_INDICATIVO.test(texto)) {
      const novo = limparEstilo(style);
      if (novo !== (p.getAttribute("style") || "")) mudou = true;
      if (novo) p.setAttribute("style", novo);
      else p.removeAttribute("style");
    } else if (numero !== null) {
      if (style) p.setAttribute("style", style);
      else p.removeAttribute("style");
    }
  }
  if (!mudou) return html;
  // mantem o cabecalho original (namespaces do Word), para o filtro do Word continuar reconhecendo o conteudo
  const ini = html.search(/<body[^>]*>/i);
  const fim = html.search(/<\/body>/i);
  if (ini < 0 || fim < 0) return `<html><head></head><body>${doc.body.innerHTML}</body></html>`;
  const abre = (html.slice(ini).match(/<body[^>]*>/i) as RegExpMatchArray)[0];
  return html.slice(0, ini) + abre + doc.body.innerHTML + html.slice(fim);
}

const MARCA_REENVIO = "__seiProColarWord";

/** Intercepta a colagem no editor (fase de captura) e a reenvia com o HTML ajustado. */
export function registrarColagem(c: Contexto): void {
  const w = c.win as Window & typeof globalThis & { __seiProColarWordAbnt?: boolean };
  if (w.__seiProColarWordAbnt) return;
  w.__seiProColarWordAbnt = true;
  c.doc.addEventListener(
    "paste",
    (e: Event) => {
      const ev = e as ClipboardEvent & { [MARCA_REENVIO]?: boolean };
      try {
        if (ev[MARCA_REENVIO] || !c.verifyOpcao("colarwordabnt")) return;
        const t = ev.target as Node | null;
        const alvo = t && (t as Element).closest ? (t as Element) : (t?.parentElement ?? null);
        if (!alvo?.closest(".ck-editor__editable")) return;
        const cd = ev.clipboardData;
        const html = cd?.getData("text/html") ?? "";
        if (!cd || !html || !ehDoWord(html)) return;
        const novo = transformar(html, new w.DOMParser());
        if (novo === html) return;
        const dt = new w.DataTransfer();
        for (const tipo of Array.from(cd.types)) if (tipo !== "Files" && tipo !== "text/html") dt.setData(tipo, cd.getData(tipo));
        dt.setData("text/html", novo);
        for (const f of Array.from(cd.files ?? [])) dt.items.add(f);
        ev.preventDefault();
        ev.stopImmediatePropagation();
        const reenvio = new w.ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true }) as ClipboardEvent & {
          [MARCA_REENVIO]?: boolean;
        };
        reenvio[MARCA_REENVIO] = true;
        alvo.dispatchEvent(reenvio);
      } catch {
        /* qualquer erro: a colagem original segue normalmente */
      }
    },
    true,
  );
}

export const recurso: Recurso = {
  id: "colar-word-abnt",
  globais: () => ({}),
  iniciar(c: Contexto) {
    if (c.adaptador.versao !== 5) return;
    registrarColagem(c);
  },
};
