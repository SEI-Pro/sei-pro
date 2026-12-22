/**
 * Realces leves da lista nativa do Controle (frente D): especificação do processo, nome completo do usuário atribuído e a
 * marca de urgente e trancado. Só leem a linha já na tela; cada função refaz o seu efeito sem duplicar.
 */
import { h } from "@comum/ui/dom";
import { linhasDeProcesso, semPrefixoNaoVisualizado, TABELAS, tooltipDe } from "../modelo/linhas";

/** `<div class="especifProc">` antes do número, com o texto do tooltip (a especificação). */
export function aplicarEspecificacao(doc: Document): void {
  for (const velho of Array.from(doc.querySelectorAll(`${TABELAS.split(", ").map((t) => `${t} .especifProc`).join(", ")}`))) velho.remove();
  for (const { link } of linhasDeProcesso(doc)) {
    const t = semPrefixoNaoVisualizado(tooltipDe(link)[0] ?? "").trim();
    if (t) link.before(h("div", { class: "especifProc" }, t));
  }
}

/** "Atribuído para Maria da Silva Souza" vira "Maria Souza" (primeiro e último nome), como o legado. */
export function nomeCurto(titulo: string): string {
  return titulo.replace("Atribuído para", "").trim().split(/(\s).+\s/).join("");
}

export function aplicarNomes(doc: Document): void {
  for (const a of Array.from(doc.querySelectorAll<HTMLAnchorElement>(TABELAS.split(", ").map((t) => `${t} a[href*="acao=procedimento_atribuicao_listar"]`).join(", ")))) {
    const nome = nomeCurto(a.getAttribute("title") ?? "");
    if (nome) {
      if (!a.getAttribute("data-spro-login")) {
        const loginOriginal = (a.textContent ?? "").trim();
        if (loginOriginal) a.setAttribute("data-spro-login", loginOriginal);
      }
      a.textContent = nome;
    }
  }
}

/** Urgente: classe `urgentePro` no link e na linha, mais o marcador. Trancado (só no Lab): classe no link. */
export function aplicarUrgenteTrancado(doc: Document, trancado: boolean): void {
  for (const velho of Array.from(doc.querySelectorAll(TABELAS.split(", ").map((t) => `${t} a div.urgentePro, ${t} a div.trancadoPro`).join(", ")))) velho.remove();
  for (const { link, tr } of linhasDeProcesso(doc)) {
    const t = link.getAttribute("onmouseover") ?? "";
    if (t.includes("(URGENTE)")) {
      link.prepend(h("div", { class: "urgentePro" }));
      link.classList.add("urgentePro");
      tr.classList.add("urgentePro");
    }
    if (trancado && t.includes("(TRANCADO)")) {
      link.prepend(h("div", { class: "trancadoPro" }));
      link.classList.add("trancadoPro");
    }
  }
}
