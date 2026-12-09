/**
 * Content script do quadro `arvore_visualizar` (mundo isolado, document_idle, all_frames). A lógica fica em `iniciar.ts`
 * (testada sem `chrome` nem CSS); aqui entram o `chrome.storage`, o `getURL` e as folhas de estilo.
 */
import base from "@comum/ui/base.css";
import estiloCss from "./estilo.css";
import { iniciar } from "./iniciar";

void iniciar(document, window, {
  lerDataValues: async () => ((await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown }).dataValues,
  url: (caminho) => chrome.runtime.getURL(caminho),
  produto: chrome.runtime.getManifest().short_name ?? "",
  estilo: estiloCss,
  estiloBase: base,
}).catch((e) => console.warn("[SEI Pro] barra do documento:", e));
