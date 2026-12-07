/**
 * Destaque dos documentos não assinados da unidade (opção `destacarnaoassinados`). O SEI já pinta o documento não
 * assinado de OUTRA unidade (nó desabilitado); o da própria unidade fica igual aos assinados. Aqui ele ganha a classe
 * `naoAssinadoPro` (fundo âmbar e filete, no `processo.css`) e o aviso no `title`.
 *
 * Mesma regra do legado (`initDestacarNaoAssinadosPro`): a unidade geradora vem da ação UNIDADE_GERADORA
 * (`#anchorUG<id>`, SEI 4.0+; no SEI 3 não existe e nada é marcado) e a assinatura, da ação ASSINATURA (`#anchorA<id>`).
 * Só entram os documentos do editor (interno e circular): externo e formulário não se assinam por aqui, e o cancelado
 * troca de ícone. O `title` original fica em `data-spro-title-original` e volta quando o documento deixa de casar.
 * Idempotente: sem mudança, não toca no DOM.
 */
import { temaEscuro } from "../estilo";
import type { Decorador } from "./ligar";

export const CLASSE_NAO_ASSINADO = "naoAssinadoPro";
const ATR_TITULO = "data-spro-title-original";
const EDITOR = /documento_(interno|circular)/;

function iconeDo(doc: Document, id: string): string {
  return (
    doc.getElementById(`icon${id}`)?.getAttribute("src") ??
    doc.getElementById(`anchorImg${id}`)?.querySelector("img")?.getAttribute("src") ??
    ""
  );
}

function definir(el: Element, nome: string, valor: string | null): void {
  if (valor === null) {
    if (el.hasAttribute(nome)) el.removeAttribute(nome);
  } else if (el.getAttribute(nome) !== valor) el.setAttribute(nome, valor);
}

function marcar(nome: Element, sigla: string, escuro: boolean): void {
  if (!nome.hasAttribute(ATR_TITULO)) nome.setAttribute(ATR_TITULO, nome.getAttribute("title") ?? "");
  const original = nome.getAttribute(ATR_TITULO) ?? "";
  const aviso = `Pendente de assinatura na unidade ${sigla}`;
  definir(nome, "title", original ? `${original} — ${aviso}` : aviso);
  if (!nome.classList.contains(CLASSE_NAO_ASSINADO)) nome.classList.add(CLASSE_NAO_ASSINADO);
  definir(nome, "data-tema", escuro ? "escuro" : null);
}

function desmarcar(nome: Element): void {
  nome.classList.remove(CLASSE_NAO_ASSINADO);
  if (nome.hasAttribute(ATR_TITULO)) {
    definir(nome, "title", nome.getAttribute(ATR_TITULO) || null);
    nome.removeAttribute(ATR_TITULO);
  }
  definir(nome, "data-tema", null);
}

/** Marca (ou desmarca) os documentos internos da unidade `siglaUnidade` ainda sem assinatura. */
export function destacarNaoAssinados(doc: Document, siglaUnidade: string): void {
  const sigla = siglaUnidade.trim();
  const alvos = new Set<Element>();
  if (sigla) {
    for (const ug of doc.querySelectorAll('#divArvore a[id^="anchorUG"]')) {
      if ((ug.textContent ?? "").trim().toUpperCase() !== sigla.toUpperCase()) continue;
      const id = ug.id.slice("anchorUG".length);
      if (doc.getElementById(`anchorA${id}`) || !EDITOR.test(iconeDo(doc, id))) continue;
      const nome = doc.getElementById(`anchor${id}`);
      if (nome) alvos.add(nome);
    }
  }
  for (const nome of doc.querySelectorAll(`a.${CLASSE_NAO_ASSINADO}`)) if (!alvos.has(nome)) desmarcar(nome);
  const escuro = temaEscuro(doc);
  for (const nome of alvos) marcar(nome, sigla, escuro);
}

/** O decorador: a sigla é lida a cada passada (o cabeçalho da janela de topo pode ainda não estar pronto na primeira). */
export function decoradorDeNaoAssinados(sigla: () => string): Decorador {
  return (doc) => destacarNaoAssinados(doc, sigla());
}
