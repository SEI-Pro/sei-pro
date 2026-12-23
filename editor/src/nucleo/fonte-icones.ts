/**
 * O `insertFontIcon` do `sei-functions-pro.js`, por DOM: a fonte de icones no `head` do documento (pagina do editor ou
 * quadro de secao) e, com o Estilo Avancado (`seiSlim_editor`), as faces light/duotone, as classes no `<body>` da PAGINA
 * do editor e a cor de destaque da barra (so quando o documento e a propria pagina).
 */

import { carregarFonteIcones, FACES_BASICAS, type FaceDaFonte } from "@comum/icones/fonte";
import { opcaoPro } from "../opcoes";
import type { Contexto } from "../recursos/tipos";
import { brilhoDaCor, comAlfa } from "../util/cores";

const FACES_SLIM: readonly FaceDaFonte[] = [
  ...FACES_BASICAS,
  { familia: "Pro", peso: 300, nome: "fa-light-300" },
  { familia: "Duotone", peso: 900, nome: "fa-duotone-900" },
];
const COR_PADRAO = "#1f2a44";

function local(c: Contexto, chave: string): boolean {
  try {
    return !!c.win.localStorage?.getItem(chave);
  } catch {
    return false;
  }
}

/** Cor de destaque da barra do editor (Estilo Avancado): a paleta escolhida em "Cor personalizada". */
function aplicarDestaque(c: Contexto): void {
  const escolhida = String(opcaoPro(c, "colorSlimPro") || COR_PADRAO);
  const base = /^#[0-9a-f]{6}$/i.test(escolhida) ? escolhida : COR_PADRAO;
  const texto = brilhoDaCor(base) > 125 ? "#2a3042" : "#ffffff";
  const estilo = c.doc.createElement("style");
  estilo.setAttribute("type", "text/css");
  estilo.setAttribute("data-style", "seipro-accent-editor");
  estilo.textContent = `:root, html, body {
  --spro-accent: ${base};
  --spro-accent-text: ${texto};
  --spro-accent-soft: ${comAlfa(base, 0.14)};
  --spro-accent-shadow: ${comAlfa(base, 0.35)};
}`;
  c.doc.querySelector('style[data-style="seipro-accent-editor"]')?.remove();
  (c.doc.head ?? c.doc.documentElement).append(estilo);
}

/** Idempotente. */
export function inserirFonteIcones(c: Contexto, doc: Document): void {
  const slim = local(c, "seiSlim_editor");
  carregarFonteIcones(doc, (caminho) => `${c.base}${caminho}`, slim ? FACES_SLIM : FACES_BASICAS);
  if (!slim) return;
  c.doc.body.classList.add("seiSlim", "seiSlim_parent", "seiSlim_view");
  // o CSS escuro da barra e do documento depende de body.dark-mode, que o Estilo Avancado novo nao poe
  if (local(c, "darkModePro") || c.doc.documentElement.getAttribute("data-spro-tema") === "escuro") c.doc.body.classList.add("dark-mode");
  if (doc === c.doc) aplicarDestaque(c);
}
