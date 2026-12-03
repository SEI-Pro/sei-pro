import { cssIconesEditorCk5 } from "@comum/icones/editor-pro";
import type { Contexto, Recurso } from "./tipos";

/**
 * Icones dos botoes do SEI Pro na barra do editor do SEI 5 (desenhos do PR #205, @willmedina87): padrao no CK5,
 * com ou sem o Estilo Avancado. Pintados na cor dos botoes do proprio CK5, para combinar com os nativos; com o
 * Estilo Avancado ligado, o tema sobrepoe cor e traco (seletor mais especifico, `:root[data-spro-tema-ativo]`).
 * No SEI 4 (CK4) nada muda: ficam os icones antigos.
 */
export const ID_ESTILO_ICONES = "seipro-icones-editor";

export function cssIconesPadrao(): string {
  return cssIconesEditorCk5({
    cor: "var(--ck-color-text, #333)",
    corLigado: "var(--ck-color-button-on-color, var(--ck-color-text, #333))",
  });
}

export const recurso: Recurso = {
  id: "icones-pro",
  globais() {
    return {};
  },
  iniciar(c: Contexto) {
    if (c.adaptador.versao !== 5) return;
    const doc = c.doc;
    if (!doc.head || doc.querySelector(`style[data-style="${ID_ESTILO_ICONES}"]`)) return;
    const el = doc.createElement("style");
    el.setAttribute("data-style", ID_ESTILO_ICONES);
    el.textContent = cssIconesPadrao();
    doc.head.append(el);
  },
};
