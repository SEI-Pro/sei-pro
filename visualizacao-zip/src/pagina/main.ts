/**
 * Content script do quadro `arvore_visualizar` (mundo isolado, document_idle, all_frames). A lógica fica em
 * `iniciar.ts` (testada sem `chrome` nem CSS); aqui entram o `chrome.storage`, o `fetch` e a folha de estilo.
 */
import estiloCss from "./estilo.css";
import { iniciar } from "./iniciar";

async function baixarPacote(url: string): Promise<Uint8Array> {
  // O link do anexo é da mesma origem do quadro (o `iniciar` confere antes de chamar): a sessão do SEI vai pelos cookies.
  const resposta = await fetch(url, { credentials: "include" });
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
  return new Uint8Array(await resposta.arrayBuffer());
}

void iniciar(document, window, {
  lerDataValues: async () => ((await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown }).dataValues,
  baixar: baixarPacote,
  estilo: estiloCss,
}).catch((e) => console.warn("[SEI Pro] visualizacao do ZIP:", e));
