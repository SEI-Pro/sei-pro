import type { Editor } from "../adaptador";
import type { Contexto } from "../recursos/tipos";
import { escaparHtml } from "../util/html";
import { urlHttpValida } from "../util/url";
import { chamarGlobal } from "./compat";
import { marcarInstanciaAtual } from "./estado";
import { ligarSoltarCk4 } from "./imagens/soltar";

/**
 * Dialogos nativos de link do CK4 (o `updateDialogDefinitionPro` do `sei-functions-pro.js` e o `insertProtocoloOnBox`
 * e o `insertTextTotLink` do monolito):
 *  - "Inserir link para processo ou documento" (`linkseiDialog`): o texto selecionado vai para o campo Protocolo e o
 *    OK e clicado; no rodape, o atalho "Converter todos os numeros do texto";
 *  - link simples (`simpleLinkDialog`): selecao que e URL vira link; senao preenche o "Texto visivel"; o OK cria o `<a>`.
 * So no CK4 (o CK5 nao tem esses dialogos).
 */

/** So o que o codigo usa do `CKEDITOR.dialog`. */
export interface DialogoCk4 {
  getContentElement(aba: string, id: string): { setValue(v: string): void } | null;
  getButton(id: string): { domId: string } | null;
  hide(): void;
  getParentEditor(): Editor;
  /** Raiz do dialogo (`CKEDITOR.dom.element`); onde entra o atalho do rodape. */
  getElement?(): { $?: Element } | null;
  commitContent?(dados: Record<string, unknown>): void;
}

/** Atraso do legado antes de preencher/clicar (o campo so existe depois que o dialogo termina de abrir). */
const ATRASO_CAMPO_MS = 100;
/** Atraso do legado para montar o atalho no rodape (`montarAtalhoLoteNoDialogoPro`). */
const ATRASO_ATALHO_MS = 120;
/** O legado religava o arrasto de imagem 1 s depois de inserir o link. */
const ATRASO_SOLTAR_MS = 1000;

const CLASSE_ATALHO = "linkSeiLoteAtalhoPro";
const ESTILO_ATALHO = "float:left; margin:10px 0 0 12px; font-size:9pt; text-decoration:underline; cursor:pointer;";

/** O `insertProtocoloOnBox`: texto selecionado vai para `general/protocolo` e clica OK, 100 ms depois. Selecao vazia: nada. */
export function protocoloDaSelecao(c: Contexto, editor: Editor, dialogo: DialogoCk4): void {
  const texto = c.adaptador.getSelectedText(editor);
  if (!texto) return;
  c.win.setTimeout(() => {
    const campo = dialogo.getContentElement("general", "protocolo");
    if (!campo) return;
    campo.setValue(texto);
    const ok = dialogo.getButton("ok");
    (ok ? c.doc.getElementById(ok.domId) : null)?.click();
  }, ATRASO_CAMPO_MS);
}

/**
 * O `insertTextTotLink`: selecao que e URL http(s) valida fecha o dialogo e insere `<a href target=_blank>` (href
 * normalizado pelo `URL` e texto escapado: o legado concatenava a selecao crua); senao, 100 ms depois preenche o
 * campo `general/contents`.
 */
export function textoParaLink(c: Contexto, editor: Editor, dialogo: DialogoCk4): void {
  const texto = c.adaptador.getSelectedText(editor);
  if (urlHttpValida(texto)) {
    const href = new URL(texto).href;
    dialogo.hide();
    c.adaptador.insertHtml(editor, `<a href="${escaparHtml(href)}" target="_blank">${escaparHtml(texto)}</a>`);
    return;
  }
  if (!texto) return;
  c.win.setTimeout(() => dialogo.getContentElement("general", "contents")?.setValue(texto), ATRASO_CAMPO_MS);
}

/** Atalho "Converter todos os numeros do texto" no rodape do dialogo de link SEI (o `montarAtalhoLoteNoDialogoPro`). */
function atalhoLoteNoDialogo(c: Contexto, dialogo: DialogoCk4): void {
  c.win.setTimeout(() => {
    try {
      const raiz = dialogo.getElement?.()?.$;
      if (!raiz) return;
      const rodape = raiz.querySelector(".cke_dialog_footer_buttons")?.closest(".cke_dialog_footer") ?? null;
      const onde = rodape ?? raiz.querySelector(".cke_dialog_contents_body");
      if (!onde || onde.querySelector(`.${CLASSE_ATALHO}`)) return;
      const atalho = c.doc.createElement("a");
      atalho.className = CLASSE_ATALHO;
      atalho.href = "#";
      atalho.setAttribute("style", ESTILO_ATALHO);
      const icone = c.doc.createElement("i");
      icone.className = "fas fa-link";
      icone.setAttribute("style", "margin-right:4px;");
      atalho.append(icone, "Converter todos os números do texto");
      atalho.addEventListener("click", (ev) => {
        ev.preventDefault();
        dialogo.hide();
        chamarGlobal(c, "converterNumerosSeiEmLotePro", null);
      });
      onde.prepend(atalho);
    } catch {
      // sem o atalho o dialogo funciona igual
    }
  }, ATRASO_ATALHO_MS);
}

/** Religa o arrasto de imagem nas secoes editaveis (o `initDropImages` do legado; idempotente por corpo). */
function religarSoltar(c: Contexto): void {
  for (const editor of c.adaptador.getAllInstances()) {
    if (c.adaptador.somenteLeitura(editor)) continue;
    const doc = c.adaptador.getBodyContainer(editor)?.ownerDocument;
    if (doc && doc !== c.doc) ligarSoltarCk4(c, doc, editor);
  }
}

interface CriadorCk4 {
  setAttribute(nome: string, valor: string): void;
  setStyle(nome: string, valor: string): void;
  setText?(texto: string): void;
  setHtml(html: string): void;
}
interface EditorCk4Link {
  document: { createElement(nome: string): CriadorCk4 };
  insertElement(el: CriadorCk4): void;
}

/** O `onOk` do dialogo de link simples: cria o `<a>` com `target` e estilo (negrito, sublinhado, italico) e o insere. */
function aoConfirmarLinkSimples(c: Contexto, dialogo: DialogoCk4): void {
  const ed = dialogo.getParentEditor() as unknown as EditorCk4Link;
  const dados: { url?: string; newPage?: boolean; style?: string; contents?: string } = {};
  dialogo.commitContent?.(dados);
  const a = ed.document.createElement("a");
  a.setAttribute("href", String(dados.url ?? ""));
  if (dados.newPage) a.setAttribute("target", "_blank");
  if (dados.style === "b") a.setStyle("font-weight", "bold");
  else if (dados.style === "u") a.setStyle("text-decoration", "underline");
  else if (dados.style === "i") a.setStyle("font-style", "italic");
  // o texto visivel e texto: o legado o passava a `setHtml` e `<` digitado virava marcacao
  if (a.setText) a.setText(String(dados.contents ?? ""));
  else a.setHtml(escaparHtml(String(dados.contents ?? "")));
  ed.insertElement(a);
  c.win.setTimeout(() => religarSoltar(c), ATRASO_SOLTAR_MS);
}

interface DefinicaoDialogo {
  onShow?: (this: DialogoCk4) => void;
  onOk?: (this: DialogoCk4) => void;
}
interface CkeLigavel {
  on?(evento: string, fn: (ev: { data: { name: string; definition: DefinicaoDialogo } }) => void): void;
}

const ligados = new WeakSet<object>();

/** Liga uma vez `CKEDITOR.on("dialogDefinition")`: o `updateDialogDefinitionPro` do legado. Idempotente. */
export function ligarDialogosNativosCk4(c: Contexto): void {
  const cke = (c.win as unknown as { CKEDITOR?: CkeLigavel }).CKEDITOR;
  if (!cke || typeof cke.on !== "function" || ligados.has(cke)) return;
  ligados.add(cke);
  cke.on("dialogDefinition", (ev) => {
    const { name, definition } = ev.data;
    if (name === "linkseiDialog") {
      definition.onShow = function () {
        // a instancia do dialogo (nao a global `oEditor`): vale com varias secoes
        const editor = this.getParentEditor();
        marcarInstanciaAtual(c, editor);
        protocoloDaSelecao(c, editor, this);
        atalhoLoteNoDialogo(c, this);
      };
    }
    if (name === "simpleLinkDialog") {
      definition.onShow = function () {
        const editor = this.getParentEditor();
        marcarInstanciaAtual(c, editor);
        textoParaLink(c, editor, this);
      };
      definition.onOk = function () {
        aoConfirmarLinkSimples(c, this);
      };
    }
  });
}
