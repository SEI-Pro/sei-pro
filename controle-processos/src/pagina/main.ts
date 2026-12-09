/**
 * Content script do Controle de Processos (mundo isolado, document_idle, só a janela de topo). A lógica fica em
 * `iniciar.ts` (testada sem `chrome` nem CSS); aqui entram o `chrome.storage`, o manifest e as folhas de estilo.
 */
import base from "@comum/ui/base.css";
import estiloCss from "./estilo.css";
import { iniciar } from "./iniciar";

void iniciar(document, window, {
  lerDataValues: async () => ((await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown }).dataValues,
  produto: chrome.runtime.getManifest().short_name ?? "",
  urlExtensao: (caminho) => chrome.runtime.getURL(caminho),
  estilo: `${base}\n${estiloCss}`,
}).catch((e) => console.warn("[SEI Pro] controle de processos:", e));
