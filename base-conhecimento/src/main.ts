/**
 * Content script da Base de Conhecimento em pastas (mundo isolado, todos os
 * frames, document_start): só o CARREGADOR, porque roda em TODO frame do SEI.
 * Marca o documento e, com o DOM pronto, decide pela URL
 * (pagina/carregador.ts): fora das telas da Base de Conhecimento para ali, sem
 * ler a opção; nelas, com a opção "Base de Conhecimento em pastas" ligada
 * (desligada por padrão), importa o pacote da página
 * (`js/base-conhecimento/pagina.js`, pagina/principal.ts).
 */

import { aguardarDecisaoModulo } from "@comum/pagina/moduloSei";
import { carregarBaseConhecimento, type PacotePagina } from "./pagina/carregador";
import { lerOpcaoBase, opcaoNaMudanca } from "./pagina/opcao";
import { quandoDomPronto } from "./pagina/tela";

const MARCA = "data-seipro-base-conhecimento";

const global = window as unknown as { __seiProBaseConhecimento?: boolean };
if (!global.__seiProBaseConhecimento) {
  // O mesmo arquivo injetado duas vezes (matches que se sobrepõem) não monta duas árvores.
  global.__seiProBaseConhecimento = true;
  document.documentElement.setAttribute(MARCA, "");
  void aguardarDecisaoModulo(document, window).then((ceder) => {
    if (ceder) return;
    quandoDomPronto(document, () => {
      void carregarBaseConhecimento({
        url: location.href,
        opcaoLigada: () => lerOpcaoBase(chrome.storage.sync),
        aoMudarOpcao: (cb) =>
          chrome.storage.onChanged.addListener((m, area) => {
            const ligada = opcaoNaMudanca(m, area);
            if (ligada !== null) cb(ligada);
          }),
        // O módulo importado pelo content script roda no mesmo mundo isolado (com o chrome.*); está no WAR do Lab.
        importar: (caminho) => import(chrome.runtime.getURL(caminho)) as Promise<PacotePagina>,
      }).catch((e) => console.warn("[SEI Pro] base-conhecimento:", e));
    });
  });
}
