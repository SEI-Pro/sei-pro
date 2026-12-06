import type { Editor } from "../../adaptador";
import { alternarCaixaCk4 } from "../../recursos/checkbox";
import { menuImagemCk4 } from "../../recursos/image-editor";
import type { Contexto } from "../../recursos/tipos";
import { ativarBarraDa, atualizarEstados } from "../barra/montar";
import { chamarGlobal } from "../compat";
import { religarCssNoContentDom } from "../css-conteudo";
import { marcarInstanciaAtual } from "../estado";
import { ligarRedimensionar } from "../imagens/redimensionar";
import { ligarSoltarCk4 } from "../imagens/soltar";
import { estilosGuardados, ligarAtalhosCk4, ligarTeclasEscritaCk4 } from "../teclas";

/**
 * CK4 cru (uma instancia por secao, cada corpo no documento do proprio iframe): o preparo de cada instancia, o foco e os
 * eventos do corpo, que no monolito eram `setCKEDITOR_instances`, `setCKEDITOR_SEIPRO`, `setOnBodyActs` e
 * `repairSaveButtonBug`. Os recursos sao chamados pelo nome em `window` (`chamarGlobal`), com guarda.
 */

/** A superficie da instancia CK4 usada aqui. */
interface Ck4 {
  setKeystroke?(tecla: number, comando: unknown): void;
  document?: { $?: Document };
}

/** Documento do iframe da instancia; null sem documento ou em editor inline (o documento e o da propria pagina). */
function documentoDe(c: Contexto, editor: Editor): Document | null {
  const doc = (editor as Ck4).document?.$;
  return doc && doc !== c.doc ? doc : null;
}

/**
 * Fonte de icones no `head` do documento do iframe. O `insertFontIcon` (sei-functions-pro.js) recebe o documento
 * embrulhado pelo jQuery da pagina (usa `target.find`), como o legado passava `iframe.contents()`.
 */
function inserirIcones(c: Contexto, doc: Document): void {
  const w = c.win as unknown as Record<string, unknown>;
  const jq = w.jQuery ?? w.$;
  if (typeof w.insertFontIcon !== "function" || typeof jq !== "function") return;
  chamarGlobal(c, "insertFontIcon", "head", (jq as (x: unknown) => unknown)(doc));
}

/** Fonte de icones nos iframes das secoes editaveis (o `addButton` legado a punha ao montar a barra, sem esperar o foco). */
export function inserirIconesNasSecoes(c: Contexto): void {
  for (const editor of c.adaptador.getAllInstances()) {
    const doc = c.adaptador.somenteLeitura(editor) ? null : documentoDe(c, editor);
    if (doc) inserirIcones(c, doc);
  }
}

const caixasLigadas = new WeakSet<object>();

/** Um clique delegado por corpo: alterna a caixa de selecao (`.checkboxSEI`), inclusive as inseridas depois. */
function ligarCaixas(doc: Document, editor: Editor): void {
  const corpo = doc.body;
  if (!corpo || caixasLigadas.has(corpo)) return;
  caixasLigadas.add(corpo);
  corpo.addEventListener("click", (ev) => {
    const caixa = (ev.target as Element | null)?.closest?.(".checkboxSEI");
    if (caixa && corpo.contains(caixa)) alternarCaixaCk4(caixa, editor);
  });
}

const preparadas = new WeakSet<object>();

/**
 * Uma vez por instancia: Alt+0 livre (o popup de acessibilidade do CK4 impedia o `º` no Mac), limpeza automatica,
 * caixa de selecao, CSS de volta depois de `setData`/Codigo-Fonte, saida da tarja de sigilo e o foco. O `contentDom`
 * (documento do iframe recriado) religa a caixa e, se a secao e editavel, a fonte de icones e os eventos do corpo.
 */
export function prepararInstanciaCk4(c: Contexto, editor: Editor): void {
  if (preparadas.has(editor)) return;
  preparadas.add(editor);
  const alt = (c.win as unknown as { CKEDITOR?: { ALT?: unknown } }).CKEDITOR?.ALT;
  if (typeof alt === "number") (editor as Ck4).setKeystroke?.(alt + 48, false);
  chamarGlobal(c, "registrarLimpezaAutomaticaPro", editor);
  const doc = documentoDe(c, editor);
  if (doc) ligarCaixas(doc, editor);
  religarCssNoContentDom(c, editor);
  c.adaptador.on(editor, "contentDom", () => {
    const novo = documentoDe(c, editor);
    if (!novo) return;
    ligarCaixas(novo, editor);
    if (c.adaptador.somenteLeitura(editor)) return;
    inserirIcones(c, novo);
    ligarCorpoCk4(c, novo, editor);
    ligarSoltarCk4(c, novo, editor); // o documento recriado perde o arrasto de imagem do boot
  });
  chamarGlobal(c, "registrarSaidaSigiloCK4Pro", editor);
  c.adaptador.on(editor, "focus", () => aoFocarCk4(c, editor));
}

/**
 * Foco numa secao (o `setCKEDITOR_SEIPRO`): estado legado (`oEditor`), a barra dela ativa se editavel, fonte de icones,
 * ditado e os estados dos botoes. Roda tambem antes de a barra existir (ela chega em ate ~45 s): sem barra, nada muda nela.
 */
export function aoFocarCk4(c: Contexto, editor: Editor): void {
  marcarInstanciaAtual(c, editor);
  ativarBarraDa(c, editor);
  if (c.checkOpcao("editarimagens") && !c.adaptador.somenteLeitura(editor)) menuImagemCk4(c, editor);
  ligarRedimensionarNasSecoes(c);
  if (!c.adaptador.somenteLeitura(editor)) {
    ligarAtalhosCk4(c, editor, estilosGuardados(c));
    ligarTeclasEscritaCk4(c, editor);
  }
  const doc = documentoDe(c, editor);
  if (doc) inserirIcones(c, doc);
  chamarGlobal(c, "instanceDitadoPro", editor);
  atualizarEstados(c, editor);
}

/** O `loadResizeImg` do legado: o redimensionador em toda secao editavel (idempotente por instancia; roda no boot e a cada foco). */
export function ligarRedimensionarNasSecoes(c: Contexto): void {
  for (const editor of c.adaptador.getAllInstances()) {
    if (c.adaptador.somenteLeitura(editor)) continue;
    const doc = documentoDe(c, editor);
    if (doc) ligarRedimensionar(c, editor, doc);
  }
}

/** `data-cke-saved-src` fora das imagens de todos os corpos editaveis (o `removeDataCkeSavedImg`). */
function limparSrcSalvo(c: Contexto): void {
  for (const editor of c.adaptador.getAllInstances()) {
    if (c.adaptador.somenteLeitura(editor)) continue;
    const doc = documentoDe(c, editor);
    for (const img of Array.from(doc?.querySelectorAll("img[data-cke-saved-src]") ?? [])) img.removeAttribute("data-cke-saved-src");
  }
}

const corposLigados = new WeakSet<object>();

/**
 * Eventos do corpo editavel (o `setOnBodyActs`), uma vez por corpo: dicas de link e de revisao, tabela rapida, copiar
 * formatacao, alinhamento e os estados dos botoes.
 */
export function ligarCorpoCk4(c: Contexto, docIframe: Document, editor: Editor): void {
  const corpo = docIframe.body;
  if (!corpo || corposLigados.has(corpo)) return;
  corposLigados.add(corpo);
  const esconderDicas = () => {
    chamarGlobal(c, "hideLinkTips", docIframe);
    chamarGlobal(c, "hideReviewTips", docIframe);
  };
  corpo.addEventListener("mousedown", (ev) => {
    const alvo = ev.target as Element | null;
    const href = (alvo as { href?: unknown } | null)?.href;
    if (typeof href === "string" && href.includes("http") && c.checkOpcao("editarlinks")) chamarGlobal(c, "showLinkTips", alvo, docIframe);
    else if (alvo?.closest?.("span")?.classList.contains("reviewSeiPro") && c.checkOpcao("revisaotexto"))
      chamarGlobal(c, "showReviewTips", alvo, docIframe);
    else esconderDicas();
    limparSrcSalvo(c);
    chamarGlobal(c, "hideQuickTable");
  });
  corpo.addEventListener("mouseup", () => {
    chamarGlobal(c, "applyCopyStyle");
    atualizarEstados(c, editor);
    chamarGlobal(c, "closeAlignText");
  });
  corpo.addEventListener("blur", () => {
    esconderDicas();
    chamarGlobal(c, "hideQuickTable");
    chamarGlobal(c, "removeCopyStyle");
    chamarGlobal(c, "closeAlignText");
  });
}

/** Eventos que habilitam o Salvar nas secoes editaveis (o `repairSaveButtonBug`). */
const EVENTOS_SALVAR = ["saveSnapshot", "key", "afterCommandExec", "tableResize"] as const;
const salvarReparado = new WeakSet<object>();

/**
 * O `repairSaveButtonBug`: com o Salvar desligado (`cke_button_off`), o `habilitaSalvar` do SEI passa a ouvir as
 * edicoes das secoes editaveis (uma vez por instancia) e as somente leitura ganham o fundo `readOnlyColor`; depois
 * `redimensionar()`. Repete uma vez em 3 s.
 */
export function repararBotaoSalvar(c: Contexto, repetir = true): void {
  const desligado = Array.from(c.doc.querySelectorAll(".cke_button.cke_button__save")).some((b) => b.classList.contains("cke_button_off"));
  if (desligado) {
    const w = c.win as unknown as Record<string, unknown>;
    const habilitar = w.habilitaSalvar;
    for (const editor of c.adaptador.getAllInstances()) {
      if (!c.adaptador.somenteLeitura(editor)) {
        if (typeof habilitar !== "function" || salvarReparado.has(editor)) continue;
        salvarReparado.add(editor);
        for (const evento of EVENTOS_SALVAR) c.adaptador.on(editor, evento, habilitar as (...a: unknown[]) => void);
      } else {
        const corpo = documentoDe(c, editor)?.body;
        if (corpo && typeof w.readOnlyColor === "string") corpo.style.background = w.readOnlyColor;
      }
    }
    chamarGlobal(c, "redimensionar");
  }
  if (repetir) c.win.setTimeout(() => repararBotaoSalvar(c, false), 3000);
}
