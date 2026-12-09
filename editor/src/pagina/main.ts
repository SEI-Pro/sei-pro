/**
 * Bundle do MUNDO DA PAGINA do editor (`js/editor/pagina.js`). Injetado por `init_editor.js`; so aqui
 * existem `CKEDITOR.instances` (CK4) e `ckeditorInstance`/`INFRA_EDITOR_CONFIG` (CK5). Instala a fachada do
 * nucleo e os globais dos recursos de imediato (a barra e o `sei-functions-pro.js` os chamam pelo nome) e inicia os
 * recursos e o nucleo quando o editor estiver pronto.
 */
import { criarAdaptador } from "../adaptador";
import { ATRIBUTO_BASE } from "../contrato";
import { iniciarNucleo } from "../nucleo/boot";
import { instalarCompat } from "../nucleo/compat";
import { checkOpcao, verifyOpcao } from "../opcoes";
import { RECURSOS } from "../recursos/indice";
import { iniciarRecursos, instalarRecursos } from "../recursos/instalar";
import type { Contexto } from "../recursos/tipos";
import { avisarEditor } from "../ui"; // importar entrega o CSS base ao dialogo
import { abrirHtml, type DefLegado, ligar } from "../ui/legado";
import { receberDados } from "./dados";
import { iniciarQuandoPronto } from "./iniciar";

const marca = "__seiProEditorTs";
const janela = window as unknown as Record<string, unknown>;

if (!janela[marca]) {
  janela[marca] = true;
  // ponte para os modulos legados: `SeiProEditorAdapter.openDialog` delega aqui (moldura e kit novos)
  janela.SeiProUi = { abrirHtml: (def: DefLegado) => abrirHtml(window, document, def), ligar };
  const adaptador = criarAdaptador(window);
  adaptador.aoRecusarEscrita(() => avisarEditor(document, "Esta se\u00E7\u00E3o do documento \u00E9 somente leitura."));
  const c: Contexto = {
    adaptador,
    doc: document,
    win: window,
    base: document.currentScript?.getAttribute(ATRIBUTO_BASE) ?? "",
    checkOpcao: (n) => checkOpcao(n),
    verifyOpcao: (n) => verifyOpcao(n),
  };
  // a fachada precisa existir antes: o `registerFeature` dos recursos a procura
  instalarCompat(c);
  for (const f of instalarRecursos(window, RECURSOS, c).falhas) console.warn(`[SEIPro] recurso ${f.id} nao instalado:`, f.erro);
  receberDados(c); // pede os dados do processo ao lado isolado; sem iframe oculto
  void iniciarQuandoPronto(c, { recursos: () => iniciarRecursos(RECURSOS, c), nucleo: () => iniciarNucleo(c) });
}
