import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { IDS_RECURSOS } from "../recursos/ids";
import { executarInit } from "./executar";

// Com o modulo SEI Pro na pagina, a extensao cede (document_end: o <head> ja foi analisado).
if (!extensaoDeveCeder(document, window)) executarInit(document, IDS_RECURSOS, chrome.runtime);
