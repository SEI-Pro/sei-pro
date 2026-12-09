/**
 * Content script do envio de documentos (mundo isolado, document_idle, todos os quadros). A lógica fica em
 * `iniciar.ts` (testada sem `chrome` nem CSS); aqui entram o `chrome.storage` e as folhas de estilo.
 */
import base from "@comum/ui/base.css";
import estiloCss from "./estilo.css";
import { iniciar } from "./iniciar";

void iniciar(document, window, {
  lerDataValues: async () => ((await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown }).dataValues,
  estilo: `${base}\n${estiloCss}`,
}).catch((e) => console.warn("[SEI Pro] envio de documentos:", e));
