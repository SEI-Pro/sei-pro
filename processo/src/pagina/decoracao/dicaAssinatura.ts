/**
 * Dica dos ícones de assinatura, ciência e nível de acesso da árvore (opção `menurapido`, a mesma do legado
 * `getTooltipOnSign`). O `title` desses ícones tem várias linhas ("Assinado por:\nFulano\nCargo"), que o balão nativo do
 * navegador mostra mal; ele vai para `data-spro-dica-assinatura` e um balão próprio (`div.spro-dica`, fixo,
 * `white-space: pre-line`) aparece ao passar o mouse.
 *
 * Diferenças do legado, de propósito: o texto vai por `textContent` (nada do `title` é interpretado como HTML) e não há
 * atributo `on*` nem `infraTooltipMostrar`; os ouvintes ficam no documento (captura), então o ícone de uma pasta aberta
 * depois também ganha a dica, convertido na primeira passagem do mouse. O atributo próprio e a marca
 * `data-spro-dicas-arvore` no `<html>` evitam colisão com o balão do Estilo Avançado (`data-spro-dica`).
 */
import { garantirEstilo } from "../estilo";

const SELETOR = 'img[id*="iconA"], img[id*="iconCD"], img[id*="iconNA"]';
export const ATR_DICA_ASSINATURA = "data-spro-dica-assinatura";
export const MARCA_DICAS_ARVORE = "data-spro-dicas-arvore";
const CLASSE_BALAO = "spro-dica";
/** Distância entre o ícone e o balão, e a margem mínima até a borda da janela. */
const FOLGA = 6;

/** Passa o `title` do ícone para `data-spro-dica-assinatura`. Devolve o texto da dica (ou null, se o ícone não tem). */
function converter(img: Element): string | null {
  const titulo = img.getAttribute("title");
  if (titulo) {
    img.setAttribute(ATR_DICA_ASSINATURA, titulo);
    img.removeAttribute("title");
  }
  return img.getAttribute(ATR_DICA_ASSINATURA);
}

/** Converte todos os ícones de assinatura da árvore. Idempotente: o ícone já convertido não tem mais `title`. */
export function converterDicas(doc: Document): void {
  for (const img of doc.querySelectorAll(SELETOR)) if (img.getAttribute("title")) converter(img);
}

function posicionar(balao: HTMLElement, alvo: Element): void {
  const janela = alvo.ownerDocument.defaultView;
  const r = typeof alvo.getBoundingClientRect === "function" ? alvo.getBoundingClientRect() : null;
  if (!r) return;
  let left = r.left;
  let top = r.bottom + FOLGA;
  const largura = balao.offsetWidth || 0;
  const altura = balao.offsetHeight || 0;
  if (janela && janela.innerWidth > 0 && left + largura > janela.innerWidth - FOLGA)
    left = Math.max(FOLGA, janela.innerWidth - largura - FOLGA);
  if (janela && janela.innerHeight > 0 && top + altura > janela.innerHeight - FOLGA) top = Math.max(FOLGA, r.top - altura - FOLGA);
  balao.style.left = `${Math.round(left)}px`;
  balao.style.top = `${Math.round(top)}px`;
}

/** O ícone de assinatura sob o evento (o alvo pode ser o documento ou um nó de texto, sem `matches`). */
function iconeDo(e: Event): Element | null {
  const alvo = e.target as Element | null;
  return typeof alvo?.matches === "function" && alvo.matches(SELETOR) ? alvo : null;
}

/** Liga a dica no quadro da árvore. Devolve o desligador (tira os ouvintes, a marca e o balão aberto). */
export function ligarDicaAssinatura(doc: Document): () => void {
  garantirEstilo(doc);
  doc.documentElement?.setAttribute(MARCA_DICAS_ARVORE, "1");
  converterDicas(doc);
  let balao: HTMLElement | null = null;
  let origem: Element | null = null;
  const fechar = () => {
    balao?.remove();
    balao = null;
    origem = null;
  };
  /** Fecha o balão se o ícone dele saiu do DOM (a pasta recolheu ou a árvore foi refeita), sem observador. */
  const fecharSeOrfao = () => {
    if (origem && !origem.isConnected) fechar();
  };
  const entrar = (e: Event) => {
    const alvo = iconeDo(e);
    if (!alvo) return;
    const texto = converter(alvo);
    fechar();
    if (!texto) return;
    const div = doc.createElement("div");
    div.className = CLASSE_BALAO;
    div.setAttribute("role", "tooltip");
    div.style.position = "fixed";
    div.textContent = texto;
    (doc.body ?? doc.documentElement).append(div);
    posicionar(div, alvo);
    balao = div;
    origem = alvo;
  };
  const sair = (e: Event) => {
    if (iconeDo(e)) fechar();
    else fecharSeOrfao();
  };
  const janela = doc.defaultView;
  // mouseenter/mouseleave não sobem: no documento, só a fase de captura os vê (e vê os de todo ícone, mesmo o que chegou depois).
  doc.addEventListener("mouseenter", entrar, true);
  doc.addEventListener("mouseleave", sair, true);
  // O balão é fixo: rolar a árvore o deixaria solto, e sair da página não dispara mouseleave.
  doc.addEventListener("scroll", fechar, true);
  janela?.addEventListener("pagehide", fechar);
  // Ícone removido com o balão aberto não manda mouseleave: qualquer movimento do mouse o fecha.
  doc.addEventListener("mousemove", fecharSeOrfao, true);
  return () => {
    doc.documentElement?.removeAttribute(MARCA_DICAS_ARVORE);
    doc.removeEventListener("mouseenter", entrar, true);
    doc.removeEventListener("mouseleave", sair, true);
    doc.removeEventListener("scroll", fechar, true);
    janela?.removeEventListener("pagehide", fechar);
    doc.removeEventListener("mousemove", fecharSeOrfao, true);
    fechar();
  };
}
