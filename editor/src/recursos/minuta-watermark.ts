import { reabilitarSalvar } from "../adaptador/ck4";
import { partesDoTitulo } from "../dados/titulo";
import type { Contexto, Recurso } from "./tipos";

/**
 * Marca d'agua de "MINUTA" / "MODELO" (porte de `minuta-watermark.js`). A marca persiste no HTML salvo como um paragrafo
 * com um `<span class="minutaAncora">` (legenda no inicio do texto) e um `<style data-style="seipro-watermark">` que pinta
 * a marca de fundo por pseudo-elemento (`body:after`, tanto na pagina publicada quanto durante a edicao no CK4/CK5,
 * evitando duplicacao nas varias secoes `.ck-editor__editable_inline` do CK5).
 *
 * - `getMinutaWatermark`: botao da barra. Sem marca insere MINUTA; MINUTA troca para MODELO; MODELO troca para MINUTA.
 * - `insertMinutaWatermark(_iframe, type, mode)`: insere o paragrafo no inicio do corpo (`type` manual|auto; `mode`
 *   minuta|modelo). Como no legado, nao ha trava de duplicidade: quem chama decide.
 * - `insertAutomaticMinutaWatermark`: chamada por `pagina/dados.ts` quando chegam os dados do processo (na primeira entrega). Se o nome do documento contem "minuta" e a opcao
 *   `marcaminutaautomatica` esta ligada, insere com type=auto se ainda nao houver marca. Nos demais documentos, remove so as marcas automaticas.
 */

type TipoMarca = "manual" | "auto";
type ModoMarca = "minuta" | "modelo";

interface DocumentoDoProcesso {
  id_protocolo: string;
  documento: string;
}

/** Globais da pagina que este recurso usa (todos opcionais): dados do processo e outros recursos. */
interface Monolito {
  dadosProcessoPro?: { listDocumentos?: DocumentoDoProcesso[] };
}

/** O paragrafo da marca (regras para pagina publicada, CK4/CK5 e modo escuro). */
export function htmlDaMarca(texto: "MINUTA" | "MODELO", tipo: TipoMarca): string {
  return (
    '<p class="Texto_Alinhado_Esquerda">\n' +
    `   <span contenteditable="false" class="minutaAncora" data-type="${tipo}">\n` +
    '      <a class="ancoraSei" contenteditable="false" style="text-indent:0;">\n' +
    '          <style type="text/css" data-style="seipro-watermark">\n' +
    `              body:after { content: "${texto}"; font-size: 9em; color: rgb(167 167 167 / 20%); z-index: 999; display: flex; align-items: center; justify-content: center; position: fixed; transform: rotate(-45deg); top: 0; right: 0; left: 0; bottom: 0; pointer-events: none; user-select: none; font-family: Arial; }\n` +
    "              html.dark-mode .minutaAncora, html.dark-mode .minutaAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; }\n" +
    "              .minutaAncora { text-indent: 0; font-size: .8em; padding: 2px 5px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color:#d45656; margin: 0 5px; }\n" +
    '              body.cke_editable .minutaAncora:after, .ck-editor__editable_inline .minutaAncora:after { content: " [delete isto para remover a marca d\'agua]"; color:#888; font-weight: normal; font-size: .85em; margin: 0 5px; }\n' +
    "              body.cke_editable:after { width: fit-content; margin: 0 33%; overflow: hidden; }\n" +
    "          </style>\n" +
    `          * ${texto} DE DOCUMENTO` +
    "      </a>" +
    "   </span>&nbsp;&nbsp;\n" +
    "</p>\n"
  );
}

const SELETOR_ESTILO = 'style[data-style="seipro-watermark"]';
export const ID_ESTILO_EDITOR = "seipro-watermark-editor";
const CSS_EDITOR_CK5 =
  'body:has(style[data-style="seipro-watermark"]) .ck-editor__editable_inline::after { content: none !important; display: none !important; }';

/** Paragrafo sem nada visivel (so espacos/&nbsp;) e sem imagem, tabela ou linha: pode sair junto com o `<style>`. */
function paragrafoVazio(p: Element): boolean {
  return !(p.textContent ?? "").replace(/[\s\u00a0]/g, "") && !p.querySelector("img, table, hr, .minutaAncora");
}

/**
 * `<style>` da marca sem nenhuma `.minutaAncora` no corpo: remove (e o paragrafo que o continha, se ficou vazio).
 * Com alguma ancora no corpo nada sai (o estilo e dela). Devolve quantos sairam.
 */
export function removerEstilosOrfaos(corpo: ParentNode): number {
  if (corpo.querySelector(".minutaAncora")) return 0;
  const orfaos = Array.from(corpo.querySelectorAll(SELETOR_ESTILO));
  for (const st of orfaos) {
    const p = st.closest("p");
    st.remove();
    if (p && paragrafoVazio(p)) p.remove();
  }
  return orfaos.length;
}

export const recurso: Recurso = {
  id: "minuta-watermark",

  /**
   * No CK5, injeta folha no `<head>` para suprimir `::after` das secoes `.ck-editor__editable_inline` em documentos
   * ja salvos com o estilo legado (deixando apenas o `body:after` mais claro). Alem disso, quem apaga a ancora a mao
   * ("delete isto para remover a marca d'agua") pode deixar o `<style>` para tras (o CK5 o guarda separado do span):
   * depois de cada mudanca do corpo (adiada), se ha `<style>` da marca e nenhuma ancora, ele sai.
   */
  iniciar(c: Contexto) {
    const A = c.adaptador;
    if (A.versao === 5 && c.doc.head && !c.doc.querySelector(`style[data-style="${ID_ESTILO_EDITOR}"]`)) {
      const el = c.doc.createElement("style");
      el.setAttribute("data-style", ID_ESTILO_EDITOR);
      el.textContent = CSS_EDITOR_CK5;
      c.doc.head.append(el);
    }
    let timer: ReturnType<typeof setTimeout> | null = null;
    const conferir = (ed: object) => {
      if (
        (A.versao === 4 && A.somenteLeitura(ed)) ||
        A.findInBody(ed, SELETOR_ESTILO).length === 0 ||
        A.findInBody(ed, ".minutaAncora").length > 0
      )
        return;
      if (A.versao === 4) {
        // no CK4 o DOM do iframe e o documento: tira direto, num passo de desfazer
        const corpo = A.getBodyContainer(ed);
        if (corpo) A.withEdit(ed, () => removerEstilosOrfaos(corpo));
      } else {
        A.transformBodyHtml(ed, (html) => {
          const Parser = (c.win as unknown as { DOMParser?: typeof DOMParser }).DOMParser ?? globalThis.DOMParser;
          const inerte = new Parser().parseFromString(`<!doctype html><html><body>${html}</body></html>`, "text/html");
          removerEstilosOrfaos(inerte.body);
          return inerte.body.innerHTML;
        });
      }
      reabilitarSalvar(c);
    };
    for (const ed of A.getAllInstances()) {
      A.on(ed, "change", () => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          timer = null;
          try {
            conferir(ed);
          } catch {
            // a marca fica como esta
          }
        }, 300);
      });
    }
  },

  globais(c: Contexto) {
    const A = c.adaptador;
    const w = c.win as unknown as Monolito;

    /** Roda `fn` sobre o corpo de um documento inerte (DOMParser) e devolve o HTML resultante. */
    function comCorpo(html: string, fn: (corpo: HTMLElement) => void): string {
      const Parser = (c.win as unknown as { DOMParser?: typeof DOMParser }).DOMParser ?? globalThis.DOMParser;
      const inerte = new Parser().parseFromString(`<!doctype html><html><body>${html}</body></html>`, "text/html");
      fn(inerte.body as HTMLElement);
      return inerte.body.innerHTML;
    }

    /**
     * Tira do corpo o paragrafo (ou, sem paragrafo, o proprio span) de cada ancora que casa com `seletor`. Se nenhuma
     * ancora sobrar, tira tambem o `<style>` da marca que tenha ficado solto (PR #205): sozinho ele continuaria pintando
     * "MINUTA"/"MODELO" no fundo de um documento que ja nao tem a marca.
     */
    function removerMarcas(editor: object, seletor: string): void {
      A.transformBodyHtml(editor, (html) =>
        comCorpo(html, (corpo) => {
          for (const sp of Array.from(corpo.querySelectorAll(seletor))) {
            const p = sp.closest("p");
            if (p?.parentNode) p.parentNode.removeChild(p);
            else sp.parentNode?.removeChild(sp);
          }
          removerEstilosOrfaos(corpo);
        }),
      );
    }

    /** Nome do documento atual: o da lista do processo (`id_documento` da URL) ou, sem ele, o do titulo da aba; null se faltar dado. */
    function nomeDoDocumento(): string | null {
      try {
        const lista = w.dadosProcessoPro?.listDocumentos;
        const idDoc = new URL(c.win.location.href).searchParams.get("id_documento");
        const achado = Array.isArray(lista) ? lista.find((d) => d.id_protocolo === idDoc)?.documento : undefined;
        if (typeof achado === "string") return achado;
      } catch {
        /* sem URL: tenta o titulo */
      }
      return partesDoTitulo(c.doc.title ?? "")?.nome_documento ?? null;
    }

    function insertMinutaWatermark(_iframe: unknown, tipo: TipoMarca, modo: ModoMarca = "minuta"): void {
      const editor = A.getInstance();
      if (!editor) return;
      const nome = nomeDoDocumento();
      const texto = (nome?.toLowerCase().includes("modelo") ?? false) || modo === "modelo" ? "MODELO" : "MINUTA";
      const marca = htmlDaMarca(texto, tipo);
      A.transformBodyHtml(editor, (html) => marca + (html || ""));
      reabilitarSalvar(c);
    }

    /** Pisca a nova ancora e a rola ate a vista (adiado para o CK5 reconciliar a view). */
    function destacar(editor: object): void {
      setTimeout(() => {
        const nova = A.findInBody(editor, ".minutaAncora")[0];
        if (!nova) return;
        const passos = [0, 1, 0, 1];
        passos.forEach((op, i) => {
          setTimeout(
            () => {
              nova.style.opacity = String(op);
            },
            100 * (i + 1),
          );
        });
        setTimeout(() => nova.style.removeProperty("opacity"), 100 * (passos.length + 1));
        nova.scrollIntoView?.();
      }, 0);
    }

    function getMinutaWatermark(this_: Element | null): void {
      const editor = A.getInstance(this_);
      if (!editor) return;
      const ancoras = A.findInBody(editor, ".minutaAncora");
      if (ancoras.length === 0) {
        insertMinutaWatermark(null, "manual");
        return;
      }
      const textoAtual = ancoras.map((a) => a.textContent ?? "").join("");
      const proximo: ModoMarca = textoAtual.includes("MINUTA") ? "modelo" : "minuta";
      removerMarcas(editor, ".minutaAncora");
      insertMinutaWatermark(null, "manual", proximo);
      destacar(editor);
    }

    function insertAutomaticMinutaWatermark(): void {
      const editor = A.getInstance();
      if (!editor) return;
      const nome = nomeDoDocumento();
      if (nome?.toLowerCase().includes("minuta")) {
        if (!c.checkOpcao("marcaminutaautomatica")) return;
        if (A.findInBody(editor, ".minutaAncora").length === 0) insertMinutaWatermark(null, "auto");
      } else if (A.findInBody(editor, '.minutaAncora[data-type="auto"]').length > 0) {
        removerMarcas(editor, '.minutaAncora[data-type="auto"]');
      }
    }

    return { getMinutaWatermark, insertMinutaWatermark, insertAutomaticMinutaWatermark };
  },
};
