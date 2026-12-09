/**
 * Content script do quadro do documento (`documento_visualizar` e `arvore_processar_html`, mundo isolado, document_idle,
 * all_frames): a linha numerada (opção `linhanumerada`, desligada de fábrica) marca os parágrafos do documento interno.
 */
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { opcaoLegadaMarcada } from "@comum/opcoes/legadas";
import { numerarLinhas } from "../linha/numerar";

if (!extensaoDeveCeder(document, window) && window.parent !== window) {
  void (async () => {
    const dados = ((await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown }).dataValues;
    if (!opcaoLegadaMarcada(dados, "linhanumerada")) return;
    numerarLinhas(document, window);
  })().catch((e) => console.warn("[SEI Pro] linha numerada:", e));
}
