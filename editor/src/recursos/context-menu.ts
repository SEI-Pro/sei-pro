import type { Editor, ItemMenu } from "../adaptador/tipos";
import { menuImagemCK5Pro, menuImagemCk4 } from "./image-editor";
import type { Contexto, Recurso } from "./tipos";

/**
 * Menu de contexto (botao direito) do editor (porte de `context-menu.js`). Monta os itens do SEI Pro:
 *   - Bloquear Edicao        (`menuBlockEdition`) -> alvo em <p> com selecao (so no SEI 4)
 *   - Adicionar Estilo / Duplicar Tabela / Classificar A -> Z / Z -> A (`tableSorterPro`) -> alvo dentro de <tr>
 *   - Copiar formatacao      (`menuCopyStyle`, de copy-style.ts)
 *   - Inteligencia artificial (`menuPlataformAI`, so CK4, so com selecao)
 *   - Formatar/Editar Imagem (`menuImagemCk4` e `menuImagemCK5Pro`, de image-editor.ts; o `editImgPro` do legado)
 *
 * Os itens passam por `adaptador.addContextMenu(editor, construtor)`: no CK4 entram no menu nativo; no CK5 (e no
 * CK4 sem menu nativo) vao para o menu proprio do adaptador. O alvo e o elemento clicado (valido no iframe do CK4
 * e na editavel do CK5). As acoes usam DOM nativo dentro de `withEdit` (um passo de desfazer).
 *
 * Diferencas sobre o legado: (1) as acoes que escrevem recusam e avisam em secao somente leitura (o legado alterava
 * o DOM sem checar); (2) ordenar e duplicar passam por `reordenarLinhas`/`duplicarTabela` do adaptador, que no CK5
 * escrevem no model (o legado mexia no DOM da editavel: nao gravava e a copia ia parar dentro de uma celula); (3) o
 * item "Ditado" nao e daqui (e do recurso `ditado`).
 */

/** Globais da pagina (`sei-functions-pro.js` e outros recursos) que este recurso usa em tempo de clique/boot (todos opcionais). */
interface Monolito {
  alertaBoxPro?(titulo: string, icone: string, texto: string): void;
  openDialogSyleTable?(editor: Editor): void;
  getSyleSelectedTable?(this_?: Element | null): void;
  menuCopyStyle?(editor: Editor): void;
  restrictConfigValue?(nome: string): boolean;
}

/** O que o `menuPlataformAI` usa do editor CK4 (menu de contexto nativo). */
interface Ck4MenuIA {
  contextMenu?: { addListener(fn: (el: unknown) => Record<string, number> | null): void };
  getMenuItem?(nome: string): unknown;
  addMenuGroup?(nome: string, prioridade: number): void;
  addMenuItem?(nome: string, def: Record<string, unknown>): void;
  addCommand?(nome: string, def: { exec(): unknown }): void;
}

type EditorMarcado = Editor & { __seiProCtxIniciado?: boolean; readOnly?: boolean };

const CLASSE_NOVA_LINHA = "Texto_Justificado_Recuo_Primeira_Linha";
/** Trava contra laco no encadeamento de paragrafos do "Bloquear Edicao". */
const LIMITE_PARAGRAFOS = 5000;

/** Ferramentas de IA liberadas: a regra `restrictConfigValue("ferramentasia")` do legado; sem o helper, desligadas. */
export function ferramentasIALigadas(win: Window): boolean {
  const w = win as unknown as Monolito;
  return typeof w.restrictConfigValue === "function" ? !!w.restrictConfigValue("ferramentasia") : false;
}

/** `closest` tolerante: o alvo do contextmenu pode ser um no de texto ou nulo. */
export function maisProximo(alvo: Node | null | undefined, seletor: string): Element | null {
  if (!alvo) return null;
  const el = alvo.nodeType === 1 ? (alvo as Element) : alvo.parentElement;
  return el?.closest ? el.closest(seletor) : null;
}

/** Indice (em `childNodes`) da celula da coluna `coluna` (conta so elementos); sem ela, o primeiro no (como o legado). */
function indiceDaCelula(linha: Element, coluna: number): number {
  let vistos = -1;
  const nos = linha.childNodes;
  for (let i = 0; i < nos.length; i++) {
    if (nos[i]?.nodeType === 1) {
      vistos++;
      if (vistos === coluna) return i;
    }
  }
  return 0;
}

const textoDaCelula = (no: Node | undefined): string => ((no as HTMLElement | undefined)?.textContent ?? "").trim();

/** Compara duas linhas pela coluna: vazias vao para o fim; numeros em sequencia natural (`numeric`). */
export function compararLinhas(a: Element, b: Element, coluna: number, ordem: "asc" | "desc"): number {
  const ta = textoDaCelula(a.childNodes[indiceDaCelula(a, coluna)]);
  const tb = textoDaCelula(b.childNodes[indiceDaCelula(b, coluna)]);
  if (!ta) return tb ? 1 : 0;
  if (!tb) return -1;
  return ordem === "desc" ? tb.localeCompare(ta, undefined, { numeric: true }) : ta.localeCompare(tb, undefined, { numeric: true });
}

export const recurso: Recurso = {
  id: "context-menu",
  globais(c: Contexto) {
    const A = c.adaptador;
    const w = c.win as unknown as Monolito;

    /** Ha selecao nao colapsada (o `hasSelection` do legado). */
    const temSelecao = (editor: Editor): boolean => {
      try {
        return A.temSelecao(editor);
      } catch {
        return A.getSelectedText(editor).length > 0;
      }
    };

    /** Escrita em secao somente leitura: avisa (pelo adaptador) e nao escreve. */
    const recusar = (editor: Editor): boolean => {
      if (!A.somenteLeitura(editor)) return false;
      A.recusarEscrita();
      return true;
    };

    function abrirDialogoEstiloTabela(editor: Editor): void {
      if (typeof w.openDialogSyleTable === "function") w.openDialogSyleTable(editor);
      else if (typeof w.getSyleSelectedTable === "function") w.getSyleSelectedTable(null); // pelo fluxo do botao da barra
    }

    /** A tabela do alvo; na falta, a da selecao. */
    const tabelaDe = (editor: Editor, alvo: Element | null): HTMLTableElement | null => {
      const t = maisProximo(alvo, "table") ?? maisProximo(A.getSelectionElement(editor), "table");
      return t as HTMLTableElement | null;
    };

    /** Insere uma copia da tabela logo apos ela, separada por um paragrafo vazio. */
    function duplicarTabela(editor: Editor, alvo: Element | null): void {
      const tabela = tabelaDe(editor, alvo);
      if (!tabela || recusar(editor)) return;
      A.duplicarTabela(editor, tabela, `<p class="${CLASSE_NOVA_LINHA}"><br></p>`);
    }

    /** Ordena as linhas do `<tbody>` pela coluna da celula clicada (`ordem`: asc | desc). */
    function ordenarTabela(editor: Editor, alvo: Element | null, ordem: "asc" | "desc"): void {
      const celula = maisProximo(alvo, "td,th") ?? maisProximo(A.getSelectionElement(editor), "td,th");
      const tabela = maisProximo(alvo, "table") ?? maisProximo(A.getSelectionElement(editor), "table");
      if (!celula || !tabela || recusar(editor)) return;
      let coluna = 0;
      for (let irmao = celula.previousElementSibling; irmao; irmao = irmao.previousElementSibling) coluna++;
      const corpo = tabela.querySelector("tbody") ?? tabela;
      const linhas = Array.from(corpo.childNodes).filter((n): n is Element => (n as Element).localName === "tr");
      linhas.sort((a, b) => compararLinhas(a, b, coluna, ordem));
      A.reordenarLinhas(editor, linhas);
    }

    /** Alterna `contenteditable=false` do `<p>` da selecao ate (inclusive) o `<p>` onde ela termina. */
    function bloquearEdicao(editor: Editor, alvo: Element | null): void {
      if (A.versao === 5) {
        if (typeof w.alertaBoxPro === "function") {
          w.alertaBoxPro("Info", "info-circle", "Bloquear Edição ainda não está disponível no editor do SEI 5.");
        }
        return;
      }
      const inicio = maisProximo(alvo, "p") ?? A.getSelectionParagraph(editor);
      if (!inicio || recusar(editor)) return;
      let fim: Element = inicio;
      try {
        const corpo = A.getBodyContainer(editor);
        const doc = corpo?.ownerDocument;
        const sel = doc?.getSelection?.() ?? doc?.defaultView?.getSelection?.() ?? null;
        const p = maisProximo(sel?.focusNode, "p");
        if (p) fim = p;
      } catch {
        // usa o paragrafo de inicio
      }
      A.withEdit(editor, () => {
        let p: Element | null = inicio;
        for (let guarda = 0; p && guarda < LIMITE_PARAGRAFOS; guarda++) {
          const travado = p.getAttribute("contenteditable") === "false";
          p.setAttribute("contenteditable", travado ? "true" : "false");
          if (p === fim) break;
          p = p.nextElementSibling;
        }
      });
    }

    /** "Bloquear Edicao": alvo dentro de um <p> e ha selecao. No SEI 5 nao ha item (a acao so avisaria). */
    function menuBlockEdition(editor: Editor): void {
      if (!editor) return;
      A.addContextMenu(editor, (alvo): ItemMenu[] => {
        if (A.versao === 5) return [];
        if (maisProximo(alvo, "p") && temSelecao(editor)) {
          return [{ label: "Bloquear Edição", action: () => bloquearEdicao(editor, alvo) }];
        }
        return [];
      });
    }

    /** Menu da tabela: alvo dentro de um <tr>. */
    function tableSorterPro(editor: Editor): void {
      if (!editor) return;
      A.addContextMenu(editor, (alvo): ItemMenu[] => {
        if (!maisProximo(alvo, "tr")) return [];
        return [
          { label: "Adicionar Estilo", action: () => abrirDialogoEstiloTabela(editor) },
          { label: "Duplicar Tabela", action: () => duplicarTabela(editor, alvo) },
          { label: "Classificar A → Z", action: () => ordenarTabela(editor, alvo, "asc") },
          { label: "Classificar Z → A", action: () => ordenarTabela(editor, alvo, "desc") },
        ];
      });
    }

    /**
     * Item "Inteligencia artificial" do menu nativo do CK4 (so com selecao): abre o painel do agente. Uma vez por
     * instancia; no CK5 nao ha menu nativo (`contextMenu`), entao nada.
     */
    function menuPlataformAI(editor: Editor): void {
      const ed = editor as unknown as Ck4MenuIA | null;
      if (!ed?.contextMenu || typeof ed.getMenuItem !== "function" || typeof ed.getMenuItem("plataform_ai") !== "undefined") return;
      const desligado = (c.win as unknown as { CKEDITOR?: { TRISTATE_OFF?: number } }).CKEDITOR?.TRISTATE_OFF ?? 2;
      ed.addMenuGroup?.("openaiGroup", -30);
      ed.addMenuItem?.("plataform_ai", {
        label: "Inteligência artificial",
        icon: `${c.base}icons/editor/ferramentasia.png`,
        command: "plataform_ai",
        group: "openaiGroup",
      });
      ed.contextMenu.addListener(() => (temSelecao(editor) ? { plataform_ai: desligado } : null));
      ed.addCommand?.("plataform_ai", {
        exec: () => {
          c.win.top?.postMessage({ __seiProAgente: "abrir" }, "*");
          return true;
        },
      });
    }

    function iniciarEditor(editor: Editor | null): void {
      const ed = editor as EditorMarcado | null;
      if (!ed || ed.__seiProCtxIniciado) return;
      ed.__seiProCtxIniciado = true;
      tableSorterPro(ed);
      if (typeof w.menuCopyStyle === "function") w.menuCopyStyle(ed);
      menuBlockEdition(ed);
      if (ferramentasIALigadas(c.win)) menuPlataformAI(ed);
      if (c.checkOpcao("editarimagens")) {
        // Como o `editImgPro` do legado: sem `contextMenu` e com `model` e o CK5; o resto e o menu nativo do CK4.
        const cru = ed as unknown as { contextMenu?: unknown; model?: unknown };
        if (!cru.contextMenu && cru.model) menuImagemCK5Pro(c, ed);
        else menuImagemCk4(c, ed);
      }
    }

    /** Boot: registra os menus em toda secao editavel (CK4 com secoes tem uma instancia por secao). */
    function initContextMenuPro(): void {
      let editores = (A.getAllInstances() || []).filter((ed) => ed && !(ed as EditorMarcado).readOnly);
      if (!editores.length) {
        const unico = A.getInstance();
        if (unico) editores = [unico];
      }
      for (const ed of editores) iniciarEditor(ed);
    }

    return { menuBlockEdition, tableSorterPro, initContextMenuPro };
  },
};
