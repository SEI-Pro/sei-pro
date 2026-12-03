import { ICONES_EDITOR } from "@comum/icones/editor-pro";
import { criarAdaptador } from "../../src/adaptador";
import { cssIconesPadrao, ID_ESTILO_ICONES, recurso } from "../../src/recursos/icones-pro";
import type { Contexto } from "../../src/recursos/tipos";
import { criarCk4, criarCk5 } from "../falsos";
import { checar, secao } from "../util";

const ctxDe = (c: { win: Window; doc: Document }): Contexto => ({
  adaptador: criarAdaptador(c.win),
  doc: c.doc,
  win: c.win,
  base: "",
  checkOpcao: () => true,
  verifyOpcao: () => false,
});

const estilos = (doc: Document) => doc.querySelectorAll(`style[data-style="${ID_ESTILO_ICONES}"]`);

export function verificarIconesPro(): void {
  secao("icones-pro: icones novos dos botoes do SEI Pro, padrao no SEI 5");

  const ck5 = criarCk5({ secoes: [{ raiz: "main", label: "Corpo", html: "<p>a</p>" }] });
  const c5 = ctxDe(ck5);
  recurso.iniciar?.(c5);
  checar("SEI 5 (CK5): injeta a folha de icones, sem depender do Estilo Avancado", estilos(ck5.doc).length === 1);
  recurso.iniciar?.(c5);
  checar("SEI 5: iniciar de novo nao duplica a folha", estilos(ck5.doc).length === 1);

  const ck4 = criarCk4({ secoes: [{ nome: "corpo", titulo: "Corpo", html: "<p>a</p>" }] });
  recurso.iniciar?.(ctxDe(ck4));
  checar("SEI 4 (CK4): nada muda, ficam os icones antigos", estilos(ck4.doc).length === 0);

  const css = cssIconesPadrao();
  checar(
    "uma mascara para cada botao do SEI Pro (inclui 'Ver o texto como folha de papel')",
    Object.keys(ICONES_EDITOR).every((cl) => css.includes(`button.cke_buttonPro.${cl} > i`)) && "getPaperViewButtom" in ICONES_EDITOR,
  );
  checar("sem prefixo de tema: vale com o Estilo Avancado desligado", !css.includes("data-spro-tema-ativo"));
  checar("na cor dos botoes do CK5", css.includes("background-color: var(--ck-color-text, #333)"));
  checar("nao mexe nos icones nativos do CK5 (so o Estilo Avancado troca)", !css.includes("svg.ck-icon"));
  checar(
    "mesmo tamanho dos nativos: grade a 1 px por unidade, caixa de 24 px com margem -2 px (ocupa 20 px)",
    /width: 24px !important;[^}]*height: 24px !important;[^}]*margin: -2px !important;[^}]*mask-size: 24px 24px;/.test(css),
  );
  checar("so ASCII", !/[\u0080-￿]/.test(css));
}
