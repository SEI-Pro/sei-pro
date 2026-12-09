import { h } from "@comum/ui/dom";
import type { Editor } from "../../adaptador";
import type { Contexto } from "../../recursos/tipos";
import { temaEscuroNoPainel } from "../css-conteudo";
import {
  type AmbienteBarra,
  ambienteBarra,
  BOTAO_TARJA,
  type BotaoPro,
  botoesDoGrupo,
  CATALOGO,
  type GrupoBarra,
  temFrmEditor,
} from "./catalogo";

/**
 * Barra de botoes do SEI Pro (o `addButton` + `htmlButtonPro` + `setClickButtons` do monolito), so por DOM API.
 * CK5: uma barra (`.ck.ck-toolbar__items`); os grupos entram depois das ancoras do CK5 ou, sem elas, no fim.
 * CK4: uma barra por secao (`div#cke_<nome> span.cke_toolbox`; no SEI 4.1 ela mora em `#divComandos`, num segundo
 * elemento com o mesmo id); a de secao somente leitura nasce desativada (`cke_button_disabled`). Os cliques sao uma
 * delegacao so, no documento da barra.
 */

const MARCA_CSS = "seipro-barra";

/** CK4: os dropdowns de alinhamento e da Tabela Rapida (o `estiloPro` do `addStyleIframes`, texto identico). */
const CSS_CK4 =
  " " +
  "  .divAlignText { display:none; background-image: -webkit-linear-gradient(top,#fff,#e4e4e4); position: absolute; display: initial; margin-top: 25px; box-shadow: 0 0 3px rgba(0,0,0,.15); border-radius: 3px; border: 1px solid #b6b6b6; }" +
  "  .divQuickTable { display:none; position: absolute; background: #f1f1f1; display: initial; margin-top: 25px; box-shadow: 0 0 3px rgba(0,0,0,.15); border-radius: 3px; border: 1px solid #b6b6b6; }" +
  "  .divQuickTable td { height: 15px; width: 15px; border: 1px solid #ccc; background: #fff; }" +
  "  .divQuickTable .quickTableInfo { text-align: center; padding: 5px; color: #777; }" +
  "  .divQuickTable .td_hover { background: #72bae2; }";

/** CK5: o grupo de tabela (inline-flex sem quebra; a grade da Tabela Rapida se posiciona em relacao a ele). */
const CSS_CK5 =
  ".ck.ck-toolbar .spro-grupo-tabela{display:inline-flex;flex-wrap:nowrap;align-items:center;position:relative;flex:none}" +
  ".ck.ck-toolbar .spro-grupo-tabela>.ck-button{flex:none}" +
  ".ck.ck-toolbar .spro-grupo-tabela>.divQuickTable{position:absolute;top:100%;left:0;margin-top:2px;z-index:1000;" +
  "background:#f1f1f1;box-shadow:0 0 3px rgba(0,0,0,.15);border-radius:3px;border:1px solid #b6b6b6}" +
  ".ck.ck-toolbar .spro-grupo-tabela>.divQuickTable td{height:15px;width:15px;border:1px solid #ccc;background:#fff}" +
  ".ck.ck-toolbar .spro-grupo-tabela>.divQuickTable .quickTableInfo{text-align:center;padding:5px;color:#777}" +
  ".ck.ck-toolbar .spro-grupo-tabela>.divQuickTable .td_hover{background:#72bae2}";

const DESATIVADO = "cke_button_disabled";
/** Intervalo entre tentativas de achar a barra (o `setTimeout(..., 500)` do legado). */
export const INTERVALO_MS = 500;
/** Tentativas da tarja: como `initAddButtonTarjaSigilo(9000)` do legado (-100 a cada 500 ms): 90 tentativas, ~45 s. */
const TENTATIVAS_DA_TARJA = 90;

/** O CSS da barra no documento dela, uma vez (cada editor recebe o que o legado lhe dava). */
function injetarCss(c: Contexto, versao: 4 | 5): void {
  const alvo = c.doc.head ?? c.doc.documentElement;
  if (alvo.querySelector(`style[data-style="${MARCA_CSS}"]`)) return;
  const estilo = c.doc.createElement("style");
  estilo.setAttribute("type", "text/css");
  estilo.setAttribute("data-style", MARCA_CSS);
  estilo.textContent = versao === 5 ? CSS_CK5 : CSS_CK4;
  alvo.append(estilo);
}

function botaoCk5(b: BotaoPro): HTMLButtonElement {
  const rotulo = `ck-editor__aria-label_${b.classe}`;
  return h(
    "button",
    {
      class: `ck ck-button ck-off cke_iconPro cke_buttonPro ${b.classe}${b.inicial ? ` ${b.inicial}` : ""}`,
      type: "button",
      "aria-labelledby": rotulo,
      tabindex: "-1",
      "aria-pressed": "false",
      "data-cke-tooltip-text": b.titulo,
      "data-cke-tooltip-position": "s",
    },
    h("i", { class: b.iconeCk5 }),
    h("span", { class: "ck ck-button__label", id: rotulo }, b.titulo),
  );
}

/** URL do icone CK4: `icons/...` pela base da extensao, `/sei/...` pela origem do SEI, o resto como esta (`data:`). */
function urlIconeCk4(c: Contexto, icone: string): string {
  if (icone.startsWith("icons/")) return `${c.base}${icone}`;
  if (icone.startsWith("/")) return `${c.win.location?.origin ?? ""}${icone}`;
  return icone;
}

/** A dica vai em `data-spro-tip` (o despachante do `sei-functions-pro.js` a mostra); sem aspas, como o legado. */
const textoDaDica = (titulo: string) => titulo.replace(/["']/g, "");

function botaoCk4(c: Contexto, b: BotaoPro, a: { desativado: boolean; seiSlim: boolean }): HTMLAnchorElement {
  let fundo = `background: url('${urlIconeCk4(c, b.iconeCk4)}')`;
  if (b.estiloExtra) fundo += ` ${b.estiloExtra}`;
  if (b.important && !a.seiSlim) fundo += " !important";
  return h(
    "a",
    {
      class: `${b.classe} cke_iconPro cke_button cke_buttonPro ${b.inicial ?? "cke_button_off"}${a.desativado ? ` ${DESATIVADO}` : ""}`,
      href: "#",
      hidefocus: "true",
      "data-spro-tip": textoDaDica(b.titulo),
    },
    h("span", { class: b.cke ? `cke_button_icon cke_button__${b.cke}_icon` : "cke_button_icon", style: fundo }, " "),
    h("span", { class: "cke_button_label", "aria-hidden": "false" }, b.titulo),
  );
}

/** Os nos de um grupo: os botoes, mais o dropdown escondido da Tabela Rapida (tabelas) ou do alinhamento (lista). */
function nosDoGrupo(g: GrupoBarra, a: AmbienteBarra, criar: (b: BotaoPro) => HTMLElement): HTMLElement[] {
  const botoes = botoesDoGrupo(g, a);
  if (g === "tabelas") return [h("div", { class: "divQuickTable", style: "display:none;" }), ...botoes.map(criar)];
  if (g === "antesDaLista") {
    const doDropdown = botoes.filter((b) => b.acao === "setAlignText");
    const resto = botoes.filter((b) => b.acao !== "setAlignText");
    return [h("div", { class: "divAlignText", style: "display:none;" }, ...doDropdown.map(criar)), ...resto.map(criar)];
  }
  return botoes.map(criar);
}

function montarCk5(c: Contexto, a: AmbienteBarra): void {
  const itens = c.doc.querySelector(".ck.ck-toolbar__items");
  if (!itens) return;
  const nos = (g: GrupoBarra) => nosDoGrupo(g, a, botaoCk5);
  /** Depois da ancora; se ela e botao de um dropdown, depois do ITEM inteiro da barra (dentro, ficaria por cima dos vizinhos). */
  const depoisDe = (seletor: string, novos: HTMLElement[]) => {
    if (!novos.length) return;
    let ref = c.doc.querySelector(seletor);
    const lista = ref?.closest(".ck-toolbar__items");
    if (ref && lista) while (ref.parentElement && ref.parentElement !== lista) ref = ref.parentElement;
    if (ref) ref.after(...novos);
    else itens.append(...novos);
  };

  itens.append(...nos("padrao"));
  // grupo proprio de tabela, depois do menu "Inserir tabela" inteiro (dentro do dropdown a barra nao o via como item)
  const grupo = h("span", { class: "spro-grupo-tabela", role: "group", "aria-label": "Tabela (SEI Pro)" }, ...nos("tabelas"));
  const botaoMenu = c.doc.querySelector('button[data-cke-tooltip-text="Inserir tabela"]');
  const menu = botaoMenu?.closest(".ck-dropdown");
  if (menu) menu.after(grupo);
  else if (botaoMenu) botaoMenu.after(grupo);
  else itens.append(grupo);
  depoisDe('button[data-cke-tooltip-text="Lista numerada"]', nos("antesDaLista"));
  depoisDe("span.ck-file-dialog-button", nos("depoisDaImagem"));
  depoisDe('button[data-cke-tooltip-text^="Transformar o texto"]', nos("depoisDasLetras"));
  depoisDe('button[data-cke-tooltip-text^="Inserir link ou converter"]', nos("linkSeiLote"));
  itens.append(...nos("novoBloco"));
}

const nomeDe = (editor: Editor): string => (editor as { name?: string }).name ?? "";

/** Os elementos `#cke_<nome>` da instancia: o container e, no SEI 4.1, a barra em `#divComandos` (mesmo id). */
function raizesDa(c: Contexto, editor: Editor): Element[] {
  const nome = nomeDe(editor);
  return nome ? Array.from(c.doc.querySelectorAll(`div[id="cke_${nome}"]`)) : [];
}

function grupoCk4(botoes: HTMLElement[], desativado: boolean, agrupado = false): HTMLElement {
  const classe = `cke_iconPro cke_toolgroup${agrupado ? " cke_toolgroupPro" : ""}${desativado ? ` ${DESATIVADO}` : ""}`;
  return h("span", { class: classe, role: "presentation" }, ...botoes);
}

function montarCk4(c: Contexto, a: AmbienteBarra): void {
  for (const editor of c.adaptador.getAllInstances()) {
    const desativado = c.adaptador.somenteLeitura(editor);
    const criar = (b: BotaoPro) => botaoCk4(c, b, { desativado, seiSlim: a.seiSlim });
    const nos = (g: GrupoBarra) => nosDoGrupo(g, a, criar);
    for (const raiz of raizesDa(c, editor)) {
      const caixa = raiz.querySelector("span.cke_toolbox");
      if (!caixa || caixa.querySelector(".cke_buttonPro")) continue;
      const nativo = (classe: string) => raiz.querySelector(`span.cke_toolgroup .cke_button__${classe}`);
      // Estilo Avancado: os dois blocos num grupo so (o CSS os desenha como uma capsula, igual as do CKEditor)
      if (a.estiloAvancadoEditor) caixa.append(grupoCk4([...nos("padrao"), ...nos("novoBloco")], desativado, true));
      else caixa.append(grupoCk4(nos("padrao"), desativado));
      nativo("table")?.before(...nos("tabelas"));
      nativo("minuscula")?.after(...nos("depoisDasLetras"));
      nativo("cut")?.before(...nos("antesDoRecortar"));
      nativo("numberedlist")?.before(...nos("antesDaLista"));
      // Sem formatos de imagem cadastrados (tabela imagem_formato vazia), o SEI tira o base64image da barra: os botoes
      // que iam depois dele (caixa de selecao, qualidade das imagens) ficam num grupo proprio, em vez de sumirem.
      const imagem = nativo("base64image");
      if (imagem) imagem.after(...nos("depoisDaImagem"));
      else caixa.append(grupoCk4(nos("depoisDaImagem"), desativado));
      if (!a.estiloAvancadoEditor) caixa.append(grupoCk4(nos("novoBloco"), desativado));
      // dicas dos botoes nativos: `title` vira `data-spro-tip` (o legado punha `onmouseover` inline)
      for (const nativoComDica of Array.from(raiz.querySelectorAll("a.cke_button[title]"))) {
        const dica = textoDaDica(nativoComDica.getAttribute("title") ?? "");
        if (dica) nativoComDica.setAttribute("data-spro-tip", dica);
        nativoComDica.removeAttribute("title");
      }
    }
  }
}

const POR_CLASSE = new Map([...CATALOGO, BOTAO_TARJA].map((b) => [b.classe, b]));
const documentosLigados = new WeakSet<Document>();

/** Desativado no proprio botao ou no grupo `.cke_iconPro` que o contem (barra de secao somente leitura). */
function desativado(botao: Element): boolean {
  return botao.classList.contains(DESATIVADO) || !!botao.parentElement?.closest(`.cke_iconPro.${DESATIVADO}`);
}

/** A Ajuda da legistica so abre a pagina de ajuda (nao escreve no documento): abre sempre, como no legado. */
const abreSempre = (b: BotaoPro): boolean => typeof b.acao === "object" && b.acao.abrir === "ajudaLegis";

function lerLocal(c: Contexto, chave: string): string | null {
  try {
    return c.win.localStorage?.getItem(chave) ?? null;
  } catch {
    return null;
  }
}

/** Tema escuro nos paineis flutuantes do CK4 (listas de estilo e cor); so com o modo escuro ligado. */
function painelEscuro(c: Contexto): void {
  if (!lerLocal(c, "darkModePro")) return;
  for (const iframe of Array.from(c.doc.querySelectorAll<HTMLIFrameElement>("iframe.cke_panel_frame"))) {
    const doc = iframe.contentDocument;
    if (doc) temaEscuroNoPainel(doc);
  }
}

function executar(c: Contexto, b: BotaoPro, botao: Element): void {
  const w = c.win as unknown as Record<string, unknown>;
  if (typeof b.acao === "object") {
    if (b.acao.abrir === "agente") c.win.top?.postMessage({ __seiProAgente: "abrir" }, "*");
    else c.win.open(`${(w.URLPAGES_SPRO as string | undefined) || "https://seipro.app"}/pages/LEGISTICA.html`, "_blank");
    return;
  }
  const fn = w[b.acao];
  if (typeof fn !== "function") return;
  if (b.argumento === undefined) fn.call(c.win, botao);
  else fn.call(c.win, botao, b.argumento);
}

/**
 * Uma delegacao de clique so, no documento da barra, na captura: roda antes dos ouvintes de documento dos recursos
 * (fechar dropdown etc.), como o handler direto do legado. O `<a href="#">` do CK4 nao navega.
 */
function ligarCliques(c: Contexto): void {
  if (documentosLigados.has(c.doc)) return;
  documentosLigados.add(c.doc);
  c.doc.addEventListener(
    "click",
    (ev) => {
      const alvo = ev.target as Element | null;
      if (!alvo || typeof alvo.closest !== "function") return;
      // o painel do combo so existe depois do clique do proprio CK4 (que roda depois desta captura)
      if (alvo.closest(".cke_combo_button")) {
        c.win.setTimeout(() => painelEscuro(c), 0);
        return;
      }
      const botao = alvo.closest(".cke_buttonPro");
      if (!botao) return;
      const def = Array.from(botao.classList)
        .map((k) => POR_CLASSE.get(k))
        .find(Boolean);
      if (!def) return;
      if (botao.tagName === "A") ev.preventDefault();
      if (desativado(botao) && !abreSempre(def)) return;
      executar(c, def, botao);
    },
    true,
  );
}

/** Monta a barra uma vez (nada se ja ha `.cke_buttonPro`), poe o CSS dela e liga os cliques. */
export function montarBarra(c: Contexto, a: AmbienteBarra): void {
  if (c.doc.querySelector(".cke_buttonPro")) return;
  injetarCss(c, a.versao);
  ligarCliques(c);
  if (a.versao === 5) montarCk5(c, a);
  else montarCk4(c, a);
}

/**
 * Roda `fn` quando `pronto()`: agora ou, se ainda nao, em ate `tentativas` novas tentativas a cada `intervalo` ms.
 * Esgotadas as tentativas, roda `aoDesistir` (se houver); sem ele desiste em silencio, como o legado.
 */
export function quandoPronto(
  c: Contexto,
  pronto: () => boolean,
  fn: () => void,
  tentativas: number,
  intervalo = INTERVALO_MS,
  aoDesistir?: () => void,
): void {
  if (pronto()) {
    fn();
    return;
  }
  if (tentativas <= 0) {
    aoDesistir?.();
    return;
  }
  c.win.setTimeout(() => quandoPronto(c, pronto, fn, tentativas - 1, intervalo, aoDesistir), intervalo);
}

/**
 * `sei-functions-pro.js` ja rodou: dele vem `restrictConfigValue` (a regra da IA, `ferramentasIALigadas`) e `isNewSEI`
 * (o botao do Estilo Avancado), que o `ambienteBarra` le uma vez so. O legado esperava pelo `htmlPro`, do mesmo arquivo;
 * aqui se espera pelo que o ambiente usa. O script e sincrono: com a funcao definida, o `isNewSEI` tambem ja esta.
 */
export const legadoCarregado = (c: Contexto): boolean =>
  typeof (c.win as unknown as { restrictConfigValue?: unknown }).restrictConfigValue === "function";

/**
 * Monta a barra quando a barra do editor existe E o `sei-functions-pro.js` ja carregou (o `addButton` legado). Se as
 * tentativas acabam com a barra presente e o legado ausente, monta assim mesmo, com o ambiente como esta (sem IA e
 * sem Estilo Avancado), em vez de deixar o editor sem barra nenhuma.
 */
export function montarBarraQuandoPronta(c: Contexto, tentativas: number, intervalo = INTERVALO_MS): void {
  const seletor = c.adaptador.versao === 5 ? ".ck.ck-toolbar__items" : "span.cke_toolbox";
  const temBarra = () => !!c.doc.querySelector(seletor);
  const montar = () => montarBarra(c, ambienteBarra(c));
  quandoPronto(
    c,
    () => temBarra() && legadoCarregado(c),
    montar,
    tentativas,
    intervalo,
    () => {
      if (temBarra()) montar();
    },
  );
}

function marcar(raizes: Element[], seletor: string, desligar: boolean): void {
  for (const raiz of raizes) for (const el of Array.from(raiz.querySelectorAll(seletor))) el.classList.toggle(DESATIVADO, desligar);
}

/**
 * CK4 (o `activeIconsSelectedText` + `checkHostLimitIcons`): estilo de tabela so com o cursor numa tabela; fonte e
 * primeira letra so com selecao; com `checkHostLimit()`, citacao e dados do processo desativados. No CK5 o legado
 * procurava `#cke_undefined` e nao mudava nada: continua assim.
 */
export function atualizarEstados(c: Contexto, editor: Editor): void {
  if (c.adaptador.versao !== 4) return;
  const raizes = raizesDa(c, editor);
  if (!raizes.length) return;
  const naTabela = !!c.adaptador.getSelectionElement(editor)?.closest("table");
  marcar(raizes, ".getTablestylesButtom", !naTabela);
  const comSelecao = c.adaptador.temSelecao(editor);
  marcar(raizes, ".getFontSizeUpButtom, .getFontSizeDownButtom, .getCapLetterButtom", !comSelecao);
  const limite = (c.win as unknown as { checkHostLimit?: () => unknown }).checkHostLimit;
  if (typeof limite === "function" && limite()) marcar(raizes, ".getCitacaoDocumentoButtom, .getDadosProcessoButtom", true);
}

/** CK4, no foco da instancia: a barra dela fica ativa se a secao e editavel (ou se nao ha `frmEditor`). */
export function ativarBarraDa(c: Contexto, editor: Editor): void {
  if (c.adaptador.versao !== 4) return;
  if (c.adaptador.somenteLeitura(editor) && temFrmEditor(c)) return;
  for (const raiz of raizesDa(c, editor))
    for (const el of Array.from(raiz.querySelectorAll(".cke_iconPro"))) el.classList.remove(DESATIVADO);
}

/**
 * So CK4: o botao de tarja de sigilo depois da marca de sigilo, nas secoes editaveis (o `initAddButtonTarjaSigilo`:
 * espera a barra ter a marca, ~45 s como o legado). Uma vez por barra.
 */
export function adicionarBotaoTarja(c: Contexto): void {
  if (c.adaptador.versao !== 4) return;
  quandoPronto(
    c,
    () => !!c.doc.querySelector(".getMarkSigiloButton"),
    () => {
      ligarCliques(c);
      for (const editor of c.adaptador.getAllInstances()) {
        if (c.adaptador.somenteLeitura(editor)) continue;
        for (const raiz of raizesDa(c, editor)) {
          const marca = raiz.querySelector("span.cke_toolgroup .getMarkSigiloButton");
          if (!marca || marca.parentElement?.querySelector(`.${BOTAO_TARJA.classe}`)) continue;
          marca.after(botaoCk4(c, BOTAO_TARJA, { desativado: false, seiSlim: true }));
        }
      }
    },
    TENTATIVAS_DA_TARJA,
  );
}
