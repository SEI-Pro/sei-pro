/**
 * Página da aba "Conhecimento" do painel lateral: preferência de numeração das
 * pastas. A árvore no SEI lê a mesma chave no storage local.
 */

import type { Area } from "@comum/armazenamento/area";
import { areaChrome } from "@comum/armazenamento/area";
import { CHAVE_NUMERAR, lerNumeracao } from "../preferencias";

export interface PaginaMontada {
  destruir(): void;
}

/** Monta a página; a entrada do bundle chama com o #app do HTML estático. */
export function montarPagina(raiz: HTMLElement, area: Area): PaginaMontada {
  const doc = raiz.ownerDocument;
  raiz.replaceChildren();

  const titulo = doc.createElement("h1");
  titulo.id = "titulo-conhecimento";
  titulo.textContent = "Base de Conhecimento";

  const opcao = doc.createElement("div");
  opcao.className = "opcao";
  const caixa = doc.createElement("input");
  caixa.type = "checkbox";
  caixa.id = "spro-bc-numerar";
  caixa.checked = false;
  const rotulo = doc.createElement("label");
  rotulo.className = "opcao-rotulo";
  rotulo.setAttribute("for", caixa.id);
  rotulo.textContent = "Numerar pastas";
  opcao.append(caixa, rotulo);

  const ajuda = doc.createElement("p");
  ajuda.className = "ajuda";
  ajuda.textContent = "Mostra a ordem antes dos nomes: 1. Pasta, 1.1 Sub-pasta, 1.1.1 Sub-sub-pasta.";

  const nota = doc.createElement("p");
  nota.className = "nota";
  nota.textContent =
    "Vale só neste navegador. Aparece na árvore, nos caminhos e na coluna Pasta; mover ou reordenar pastas renumera automaticamente.";

  let interagiu = false;
  const aoTrocar = (): void => {
    interagiu = true;
    void area.gravar({ [CHAVE_NUMERAR]: caixa.checked ? "sim" : "nao" });
  };
  caixa.addEventListener("change", aoTrocar);

  raiz.append(titulo, opcao, ajuda, nota);
  void lerNumeracao(area).then((ligada) => {
    if (!interagiu) caixa.checked = ligada;
  });

  return {
    destruir(): void {
      caixa.removeEventListener("change", aoTrocar);
      raiz.replaceChildren();
    },
  };
}

const alvo = typeof document === "undefined" ? null : document.getElementById("app");
if (alvo && typeof chrome !== "undefined") {
  montarPagina(alvo, areaChrome(chrome.storage.local, "local"));
}
