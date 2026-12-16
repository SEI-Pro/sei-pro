import { avisarEditor } from "../ui/avisar";
import { operacoesDeParagrafo } from "../util/paragrafos";
import type { Contexto, Recurso } from "./tipos";

// biome-ignore lint/suspicious/noExplicitAny: CKEditor 4/5 do SEI sem tipos; so os membros usados importam
type Qualquer = any;

/**
 * Aumentar/diminuir a fonte do texto selecionado em 2px (porte de `font-size.js`), seletor direto em pt
 * (`8pt` a `18pt` + "Padrao do estilo") e helpers de tamanho de paragrafo usados pelas variantes virtuais de
 * estilos (`t8`/`t10`) e pela mini barra flutuante.
 */

export const TAMANHOS_PT = [8, 9, 10, 11, 12, 14, 16, 18] as const;

const ID_CSS_PICKER = "spro-fontsize-picker-css";
const ID_PICKER = "spro-fontsize-picker";
const TEM_BLOCO_HTML = /<(?:p|div|li|tr|td|th|table|ul|ol|h[1-6]|blockquote)\b/i;

function tamanhoEmPx(el: Element | null): number {
  if (!el) return 16;
  const px = Number.parseFloat(el.ownerDocument.defaultView?.getComputedStyle?.(el)?.fontSize ?? "");
  return Number.isNaN(px) ? 16 : px;
}

export function lerTamanhoFonteAtual(c: Contexto, editor?: Qualquer): number | null {
  const ed = editor ?? c.adaptador.getInstance();
  if (!ed) return null;
  const el = c.adaptador.getSelectionElement(ed) ?? c.adaptador.getSelectionParagraph(ed);
  if (!el) return null;
  const px = tamanhoEmPx(el);
  if (!px || Number.isNaN(px)) return null;
  return Math.round(px * 0.75);
}

function coletarParagrafosSelecao(c: Contexto, ed: Qualquer): Element[] {
  try {
    const ps = operacoesDeParagrafo(c).selecionados(ed);
    if (ps.length) return ps;
  } catch {
    // fallback para selecao simples
  }
  const unico = c.adaptador.getSelectionParagraph(ed);
  return unico ? [unico] : [];
}

function aplicarFontSizeNoParagrafo(c: Contexto, ed: Qualquer, p: Element, valorCss: string): void {
  const ghs = (c.win as Qualquer).SeiProGhs;
  if (c.adaptador.versao === 5 && typeof ghs?.setEstilos === "function") {
    ghs.liberar?.(ed);
    if (ghs.setEstilos(p, { "font-size": valorCss || null }, ed)) return;
  }
  const htmlEl = p as HTMLElement;
  if (!htmlEl.style) return;
  if (valorCss) htmlEl.style.fontSize = valorCss;
  else {
    htmlEl.style.removeProperty("font-size");
    if (!htmlEl.getAttribute("style")?.trim()) htmlEl.removeAttribute("style");
  }
}

export function limparTamanhoParagrafo(c: Contexto, this_: Element | null = null, editor?: Qualquer): boolean {
  const ed = editor ?? c.adaptador.getInstance(this_);
  if (!ed) return false;
  const paragrafos = coletarParagrafosSelecao(c, ed);
  if (!paragrafos.length) return false;
  c.adaptador.withEdit(ed, () => {
    for (const p of paragrafos) aplicarFontSizeNoParagrafo(c, ed, p, "");
  });
  return true;
}

function desenrolarSpanFontSize(html: string): string {
  const s = String(html || "").trim();
  const m = /^<span\s+style=["']\s*font-size\s*:\s*[^;"']+;?\s*["']\s*>([\s\S]*)<\/span>$/i.exec(s);
  return m ? m[1] : html;
}

function removerFontSizeInline(html: string): string {
  return desenrolarSpanFontSize(html)
    .replace(/\bstyle=(["'])([^"']*)\1/gi, (_todo, aspa: string, corpo: string) => {
      const limpo = corpo
        .replace(/(?:^|;)\s*font-size\s*:[^;]*(?=;|$)/gi, "")
        .replace(/^\s*;\s*|\s*;\s*$/g, "")
        .trim();
      return limpo ? `style=${aspa}${limpo}${aspa}` : "";
    })
    .replace(/<span\s*>([\s\S]*?)<\/span>/gi, "$1");
}

function comandoFontSizeSuporta(ed: Qualquer, pt: number, valorCss: string): boolean {
  const cmd = ed?.commands?.get?.("fontSize");
  if (!cmd?.isEnabled) return false;
  try {
    if (ed.config?.get?.("fontSize.supportAllValues") === true) return true;
    const opts = ed.config?.get?.("fontSize.options");
    if (Array.isArray(opts)) {
      return opts.some((o: Qualquer) => o === pt || o === valorCss || o?.model === valorCss || o?.model === pt);
    }
  } catch {
    return false;
  }
  return false;
}

function aplicarFontSizeSelecaoCk5Ghs(c: Contexto, ed: Qualquer, valorCss: string): boolean {
  if (c.adaptador.versao !== 5) return false;
  const ghs = (c.win as Qualquer).SeiProGhs;
  try {
    ghs?.liberar?.(ed);
    const model = ed?.model;
    const schema = model?.schema;
    const sel = model?.document?.selection;
    if (!model?.change || !schema?.checkAttribute?.("$text", "htmlSpan") || !sel || sel.isCollapsed) return false;
    let aplicou = false;
    model.change((writer: Qualquer) => {
      const ranges = schema.getValidRanges(sel.getRanges(), "htmlSpan");
      for (const range of ranges) {
        for (const item of range.getItems()) {
          if (!item?.is?.("$textProxy")) continue;
          const atual = item.getAttribute?.("htmlSpan");
          const estilos: Record<string, string> = {
            ...(atual?.styles && typeof atual.styles === "object" ? atual.styles : {}),
          };
          if (valorCss) estilos["font-size"] = valorCss;
          else delete estilos["font-size"];
          const temEstilos = Object.keys(estilos).length > 0;
          const temAttrs = !!(atual?.attributes && Object.keys(atual.attributes).length > 0);
          const temClasses = Array.isArray(atual?.classes)
            ? atual.classes.length > 0
            : !!(atual?.classes && Object.keys(atual.classes).length > 0);
          if (temEstilos || temAttrs || temClasses) {
            const novo: Record<string, unknown> = { ...(atual && typeof atual === "object" ? atual : {}) };
            if (temEstilos) novo.styles = estilos;
            else delete novo.styles;
            writer.setAttribute("htmlSpan", novo, item);
          } else {
            writer.removeAttribute("htmlSpan", item);
          }
          aplicou = true;
        }
      }
    });
    return aplicou;
  } catch {
    return false;
  }
}

export function aplicarTamanhoFonte(
  c: Contexto,
  tamanhoPt: number | null | "" | "padrao",
  this_: Element | null = null,
  escopo: "auto" | "paragrafo" | "selecao" = "auto",
  editor?: Qualquer,
): boolean {
  const ed = editor ?? c.adaptador.getInstance(this_);
  if (!ed) return false;

  if (tamanhoPt === null || tamanhoPt === "" || tamanhoPt === "padrao") {
    try {
      if (ed.commands?.get?.("fontSize")?.isEnabled) ed.execute("fontSize", { value: "" });
    } catch {
      // fallback no model/paragrafo
    }
    aplicarFontSizeSelecaoCk5Ghs(c, ed, "");
    if (c.adaptador.versao === 4) {
      const Estilo = (c.win as Qualquer).CKEDITOR?.style;
      if (Estilo && !ed.readOnly) {
        try {
          c.adaptador.withEdit(ed, () => {
            ed.removeStyle(new Estilo({ element: "span", styles: { "font-size": "#(size)" } }, { size: "inherit" }));
          });
        } catch {
          // segue para limpar paragrafo
        }
      }
    }
    limparTamanhoParagrafo(c, this_, ed);
    return true;
  }

  const pt = Number(tamanhoPt);
  if (!Number.isFinite(pt) || pt < 6 || pt > 72) return false;
  const valorCss = `${pt}pt`;

  let htmlSel = "";
  if (escopo !== "paragrafo") {
    try {
      htmlSel = c.adaptador.getSelectedHtml(ed) || "";
    } catch {
      htmlSel = "";
    }
  }

  if (escopo === "paragrafo" || !htmlSel) {
    const paragrafos = coletarParagrafosSelecao(c, ed);
    if (!paragrafos.length) return false;
    c.adaptador.withEdit(ed, () => {
      for (const p of paragrafos) aplicarFontSizeNoParagrafo(c, ed, p, valorCss);
    });
    return true;
  }

  try {
    if (comandoFontSizeSuporta(ed, pt, valorCss)) {
      ed.execute("fontSize", { value: valorCss });
      return true;
    }
  } catch {
    // tenta fallback
  }

  if (aplicarFontSizeSelecaoCk5Ghs(c, ed, valorCss)) return true;

  if (c.adaptador.versao === 4) {
    const Estilo = (c.win as Qualquer).CKEDITOR?.style;
    c.adaptador.withEdit(ed, () => {
      if (Estilo) ed.applyStyle(new Estilo({ element: "span", styles: { "font-size": valorCss } }));
      else c.adaptador.applyStyle(ed, { element: "span", attributes: { style: `font-size: ${valorCss}` } });
    });
    return true;
  }

  if (TEM_BLOCO_HTML.test(htmlSel)) {
    const paragrafos = coletarParagrafosSelecao(c, ed);
    if (paragrafos.length) {
      c.adaptador.withEdit(ed, () => {
        for (const p of paragrafos) aplicarFontSizeNoParagrafo(c, ed, p, valorCss);
      });
      return true;
    }
  }

  const limpo = removerFontSizeInline(htmlSel);
  c.adaptador.withEdit(ed, () => {
    c.adaptador.insertHtml(ed, `<span style="font-size: ${valorCss}">${limpo}</span>`);
  });
  return true;
}

const CSS_PICKER =
  `#${ID_PICKER}{position:fixed;z-index:99998;min-width:152px;background:var(--spro-fundo,#ffffff);` +
  `color:var(--spro-texto,#1f2937);border:1px solid var(--spro-borda,#d8dde6);border-radius:12px;` +
  `box-shadow:0 8px 24px rgba(15,23,42,.16);padding:6px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}` +
  `.dark-mode #${ID_PICKER},[data-spro-tema="escuro"] #${ID_PICKER}{background:var(--spro-fundo,#1f2329);` +
  `color:var(--spro-texto,#e6eaf0);border-color:var(--spro-borda,#363c46)}` +
  `#${ID_PICKER} .spro-fs-titulo{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;` +
  `color:var(--spro-suave,#6b7280);padding:4px 8px 5px}` +
  `#${ID_PICKER} .spro-fs-grade{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:6px}` +
  `#${ID_PICKER} .spro-fs-item{border:1px solid transparent;border-radius:7px;height:28px;background:transparent;` +
  `color:inherit;cursor:pointer;font-size:12px;font-weight:500;padding:0 4px}` +
  `#${ID_PICKER} .spro-fs-item:hover{background:var(--spro-fundo-3,#eef2f7)}` +
  `#${ID_PICKER} .spro-fs-item.is-active{background:var(--spro-destaque-medio,#dbeafe);` +
  `color:var(--spro-destaque,#1d4ed8);font-weight:700}` +
  `#${ID_PICKER} .spro-fs-reset{display:block;width:100%;border:1px solid var(--spro-borda,#d8dde6);` +
  `border-radius:7px;height:26px;background:transparent;color:inherit;font-size:11.5px;cursor:pointer}` +
  `#${ID_PICKER} .spro-fs-reset:hover{background:var(--spro-fundo-3,#eef2f7)}`;

export const recurso: Recurso = {
  id: "font-size",
  globais: (c: Contexto) => {
    let popoverAtual: (HTMLElement & { __ancora?: Element | null }) | null = null;
    const fechar = () => {
      popoverAtual?.remove();
      popoverAtual = null;
    };
    const aoClicarFora = (ev: Event) => {
      if (!popoverAtual) return;
      const alvo = ev.target as Element | null;
      if (alvo && (popoverAtual.contains(alvo) || alvo.closest?.(".getFontSizePickerButtom"))) return;
      fechar();
    };
    const aoTecla = (ev: KeyboardEvent) => {
      if (ev.key === "Escape" && popoverAtual) fechar();
    };

    const openFontSizePicker = (this_: Element | null) => {
      const doc = this_?.ownerDocument ?? c.doc;
      if (popoverAtual && popoverAtual.__ancora === this_) {
        fechar();
        return;
      }
      fechar();
      if (doc.head && !doc.getElementById(ID_CSS_PICKER)) {
        const st = doc.createElement("style");
        st.id = ID_CSS_PICKER;
        st.textContent = CSS_PICKER;
        doc.head.append(st);
      }

      const atualPt = lerTamanhoFonteAtual(c);
      const pop = doc.createElement("div") as HTMLElement & { __ancora?: Element | null };
      pop.id = ID_PICKER;
      pop.setAttribute("role", "dialog");
      pop.setAttribute("aria-label", "Tamanho da fonte");
      pop.__ancora = this_;
      pop.addEventListener("mousedown", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
      });

      const titulo = doc.createElement("div");
      titulo.className = "spro-fs-titulo";
      titulo.textContent = "Tamanho da fonte (pt)";
      pop.append(titulo);

      const grade = doc.createElement("div");
      grade.className = "spro-fs-grade";
      for (const pt of TAMANHOS_PT) {
        const b = doc.createElement("button");
        b.type = "button";
        b.className = `spro-fs-item${atualPt === pt ? " is-active" : ""}`;
        b.textContent = `${pt}pt`;
        b.title = `Aplicar tamanho ${pt}pt`;
        b.addEventListener("mousedown", (ev) => ev.preventDefault());
        b.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          aplicarTamanhoFonte(c, pt, this_, "auto");
          fechar();
        });
        grade.append(b);
      }
      pop.append(grade);

      const reset = doc.createElement("button");
      reset.type = "button";
      reset.className = "spro-fs-reset";
      reset.textContent = "Padrão do estilo";
      reset.addEventListener("mousedown", (ev) => ev.preventDefault());
      reset.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        aplicarTamanhoFonte(c, null, this_, "paragrafo");
        fechar();
      });
      pop.append(reset);

      doc.body.append(pop);
      popoverAtual = pop;

      try {
        const r = this_?.getBoundingClientRect?.() ?? { left: 100, bottom: 60 };
        const vw = doc.defaultView?.innerWidth ?? 1200;
        const w = pop.offsetWidth || 160;
        pop.style.left = `${Math.round(Math.max(8, Math.min(r.left, vw - w - 8)))}px`;
        pop.style.top = `${Math.round(r.bottom + 6)}px`;
      } catch {
        // ignora posicionamento fora de DOM visual
      }

      doc.removeEventListener("mousedown", aoClicarFora, true);
      doc.removeEventListener("keydown", aoTecla, true);
      doc.addEventListener("mousedown", aoClicarFora, true);
      doc.addEventListener("keydown", aoTecla, true);
    };

    return {
      changeFontSize(this_: Element | null, modo: "up" | "down") {
        const ed = c.adaptador.getInstance(this_);
        if (!ed) return;
        const html = c.adaptador.getSelectedHtml(ed);
        if (!html || html.trim() === "") {
          avisarEditor(c.doc, "Selecione um texto para alterar o tamanho da fonte");
          return;
        }
        const atual = tamanhoEmPx(c.adaptador.getSelectionElement(ed));
        const novo = modo === "up" ? atual + 2 : atual - 2;
        if (!(novo > 7 && novo < 70)) return;
        const limpo = desenrolarSpanFontSize(html);
        c.adaptador.withEdit(ed, () => {
          if (c.adaptador.versao === 4) c.adaptador.applyStyle(ed, { element: "span", attributes: { style: `font-size: ${novo}px` } });
          else c.adaptador.insertHtml(ed, `<span style="font-size: ${novo}px">${limpo}</span>`);
        });
      },
      openFontSizePicker,
      SeiProFontSize: {
        TAMANHOS_PT,
        lerTamanhoFonteAtual: (ed?: Qualquer) => lerTamanhoFonteAtual(c, ed),
        aplicarTamanhoFonte: (pt: number | null | "" | "padrao", el?: Element | null, escopo?: "auto" | "paragrafo" | "selecao", ed?: Qualquer) =>
          aplicarTamanhoFonte(c, pt, el ?? null, escopo ?? "auto", ed),
        limparTamanhoParagrafo: (el?: Element | null, ed?: Qualquer) => limparTamanhoParagrafo(c, el ?? null, ed),
        openFontSizePicker,
        closeFontSizePicker: fechar,
      },
    };
  },
};
