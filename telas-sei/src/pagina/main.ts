/**
 * Content script das telas do SEI (mundo isolado, document_idle, todos os quadros). A lógica fica em `iniciar.ts`
 * (testada sem `chrome` nem CSS); aqui entram o `chrome.storage`, as folhas de estilo e a lista de recursos.
 */
import base from "@comum/ui/base.css";
import estiloCss from "./estilo.css";
import { iniciar } from "./iniciar";
import { recursoCaixas, recursoTrocaUnidade } from "./caixas";
import { recursoMarcadores } from "./marcadores";
import { recursoMenu } from "./menu";
import { recursoNovoDocumento } from "./novoDocumento";
import { recursoNovoProcesso } from "./novoProcesso";
import { recursoPaginacao } from "./paginacao";
import { recursoPesquisa } from "./pesquisa";
import { recursoRolagem } from "./rolagem";
import { recursoShift } from "./shift";
import { recursoTabelas } from "./tabelas";

const manifesto = chrome.runtime.getManifest();
void iniciar(
  document,
  window,
  {
    lerDataValues: async () => ((await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown }).dataValues,
    estilo: estiloCss,
    estiloBase: base,
    versao: manifesto.version,
    nomeDaExtensao: manifesto.short_name ?? manifesto.name,
  },
  [recursoMenu, recursoMarcadores, recursoTabelas, recursoShift, recursoPesquisa, recursoRolagem, recursoPaginacao, recursoCaixas, recursoTrocaUnidade, (c) => recursoNovoProcesso(c), (c) => recursoNovoDocumento(c)],
).catch((e) => console.warn("[SEI Pro] telas do SEI:", e));
