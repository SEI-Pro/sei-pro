/**
 * Content script do quadro `arvore_visualizar` (mundo isolado, document_idle, all_frames). A lógica fica em `iniciar.ts`
 * (testada sem `chrome` nem CSS); aqui entram o `chrome.storage`, o `getURL` e as folhas de estilo.
 */
import base from "@comum/ui/base.css";
import estiloCss from "./estilo.css";
import { recursoExportar } from "../exportar/barra";
import { recursoCertidao } from "../certidao/botao";
import { recursoLinhas } from "../linha/numerar";
import { quadrosFilhos, recursoMidia } from "../midia/midia";
import { recursoIntegridade } from "../hash/botao";
import { iniciar } from "./iniciar";

async function baixar(url: string): Promise<Uint8Array> {
  // O endereço é conferido (mesma origem do quadro) antes de chegar aqui; a sessão do SEI vai pelos cookies.
  const resposta = await fetch(url, { credentials: "include" });
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
  return new Uint8Array(await resposta.arrayBuffer());
}

void iniciar(
  document,
  window,
  {
    lerDataValues: async () => ((await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown }).dataValues,
    url: (caminho) => chrome.runtime.getURL(caminho),
    produto: chrome.runtime.getManifest().short_name ?? "",
    estilo: estiloCss,
    estiloBase: base,
  },
  [recursoIntegridade({ baixar }), recursoExportar(), recursoMidia(), recursoLinhas(quadrosFilhos), recursoCertidao()],
).catch((e) => console.warn("[SEI Pro] barra do documento:", e));
