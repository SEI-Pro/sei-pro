import { areaChrome } from "@comum/armazenamento/area";
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { IDS_RECURSOS } from "../recursos/ids";
import { ligarFonteDeDados } from "./dados";
import { executarInit } from "./executar";

// Com o modulo SEI Pro na pagina, a extensao cede (document_end: o <head> ja foi analisado).
if (!extensaoDeveCeder(document, window)) {
  executarInit(document, IDS_RECURSOS, chrome.runtime);
  // os dados do processo vem do cache e da arvore de origem, lidos aqui (o mundo da pagina nao tem chrome.storage)
  ligarFonteDeDados(window, areaChrome(chrome.storage.local, "local"));
}
