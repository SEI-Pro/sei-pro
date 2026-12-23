import { criarAdaptador } from "../../src/adaptador";
import type { AmbienteBarra } from "../../src/nucleo/barra/catalogo";
import { montarBarra } from "../../src/nucleo/barra/montar";
import { INICIALIZADORES_LEGADOS, iniciarNucleo } from "../../src/nucleo/boot";
import { ligarCorpoCk4, prepararInstanciaCk4 } from "../../src/nucleo/ck4/instancias";
import { iniciarQuandoPronto } from "../../src/pagina/iniciar";
import type { Contexto } from "../../src/recursos/tipos";
import { criarCk4, criarCk5, type FalsoCk4 } from "../falsos";
import { checar, disparar, igual, secao } from "../util";

type Janela = Record<string, unknown>;
type Chamada = [string, unknown[]];

const AMBIENTE: AmbienteBarra = {
  versao: 4,
  temFrmEditor: true,
  ferramentasIA: false,
  revisao: true,
  ditado: true,
  seiNovo: false,
  estiloAvancadoEditor: false,
  seiSlim: false,
};

const URL_COM_PROCESSO = "https://sei.exemplo/sei/controlador.php?acao=editor_montar&id_procedimento=123&id_documento=9";
const URL_SEM_PROCESSO = "https://sei.exemplo/sei/controlador.php?acao=texto_padrao_interno_alterar&id_texto_padrao_interno=5";

/** Relogio falso na janela: `setTimeout` so enfileira; `passo()` roda o proximo (sem dormir). */
function relogio(win: Window): { passo(): boolean; pendentes(): number; intervalos: number[] } {
  const fila: Array<() => void> = [];
  const intervalos: number[] = [];
  (win as unknown as { setTimeout: unknown }).setTimeout = (fn: () => void, ms: number) => {
    fila.push(fn);
    intervalos.push(ms);
    return fila.length;
  };
  return {
    passo() {
      const fn = fila.shift();
      fn?.();
      return !!fn;
    },
    pendentes: () => fila.length,
    intervalos,
  };
}
/** Roda tudo o que estiver (ou entrar) na fila, com um teto. */
function esvaziar(r: ReturnType<typeof relogio>, teto = 500): void {
  for (let i = 0; i < teto && r.passo(); i++);
}

function ctxDe(doc: Document, win: Window, opcoes: Record<string, boolean> = {}): Contexto {
  (globalThis as { document?: Document }).document = doc; // o `h()` da barra cria no `document` global
  return {
    adaptador: criarAdaptador(win),
    doc,
    win,
    base: "",
    checkOpcao: (n) => opcoes[n] ?? true,
    verifyOpcao: () => false,
  };
}

/** Corpo (editavel) e Cabecalho (somente leitura) do SEI 4.1, com `frmEditor`. */
function ck4Secoes(terceira = false): FalsoCk4 {
  const f = criarCk4({
    secoes: [
      {
        nome: "txaEditor_1",
        titulo: "Corpo do Texto",
        html:
          '<p>texto <a href="http://sei.exemplo/doc">link</a> <span class="reviewSeiPro"><b>rev</b></span></p>' +
          '<p><span class="checkboxSEI">☐ item</span></p><img src="x.png" data-cke-saved-src="x.png">',
      },
      {
        nome: "txaEditor_2",
        titulo: "Cabeçalho",
        html: '<p>cab <a href="http://sei.exemplo/c">c</a> <span class="checkboxSEI">☐ c</span></p><img src="y.png" data-cke-saved-src="y.png">',
        somenteLeitura: true,
      },
      ...(terceira ? [{ nome: "txaEditor_3", titulo: "Assinatura", html: "<p>outra secao editavel</p>" }] : []),
    ],
  });
  const form = f.doc.createElement("form");
  form.id = "frmEditor";
  f.doc.body.prepend(form);
  return f;
}

/** Globais falsos que registram cada chamada (nome e argumentos) num registro comum. */
function espioes(win: Window, nomes: readonly string[], registro: Chamada[] = []): Chamada[] {
  const w = win as unknown as Janela;
  for (const n of nomes)
    w[n] = (...a: unknown[]) => {
      registro.push([n, a]);
    };
  return registro;
}
const contar = (r: Chamada[], nome: string) => r.filter(([n]) => n === nome).length;
const nomes = (r: Chamada[]) => r.map(([n]) => n);
/** O `$()` da pagina: o `insertFontIcon` do legado espera o documento embrulhado. */
const jqueryFalso = (win: Window) => {
  (win as unknown as Janela).jQuery = (x: unknown) => ({ jq: x });
};
const embrulhou = (arg: unknown, doc: Document) => (arg as { jq?: unknown } | undefined)?.jq === doc;

/** Silencia `console.warn` durante `fn` e devolve o que foi avisado (argumentos unidos por espaco). */
function avisos(fn: () => void): string[] {
  const ditos: string[] = [];
  const original = console.warn;
  console.warn = (...a: unknown[]) => {
    ditos.push(a.map(String).join(" "));
  };
  try {
    fn();
  } finally {
    console.warn = original;
  }
  return ditos;
}

function verificarInstancias(): void {
  secao("nucleo/ck4: prepararInstanciaCk4");
  const f = ck4Secoes();
  const w = f.win as unknown as Janela;
  const c = ctxDe(f.doc, f.win);
  jqueryFalso(f.win);
  const reg = espioes(f.win, ["registrarLimpezaAutomaticaPro", "registrarSaidaSigiloCK4Pro", "instanceDitadoPro", "insertFontIcon"]);
  const corpo = f.instancia("txaEditor_1");
  const cab = f.instancia("txaEditor_2");
  montarBarra(c, AMBIENTE);
  prepararInstanciaCk4(c, corpo);
  const contentDom = corpo.numEscutas("contentDom");
  prepararInstanciaCk4(c, corpo);
  igual("duas vezes: um listener de focus", corpo.numEscutas("focus"), 1);
  igual("duas vezes: nenhum contentDom a mais", corpo.numEscutas("contentDom"), contentDom);
  checar("contentDom ligado (css, caixa de selecao, icones)", contentDom >= 1);
  igual("ALT+48 desligado (popup de acessibilidade; option+0 no Mac)", corpo.teclas, [[0x880000 + 48, false]]);
  const limpeza = reg.filter(([n]) => n === "registrarLimpezaAutomaticaPro");
  checar("limpeza automatica registrada uma vez, na instancia", limpeza.length === 1 && limpeza[0]?.[1][0] === corpo);
  const sigilo = reg.filter(([n]) => n === "registrarSaidaSigiloCK4Pro");
  checar("saida do sigilo registrada uma vez, na instancia", sigilo.length === 1 && sigilo[0]?.[1][0] === corpo);

  // foco: estado legado, barra dela ativa, icones, ditado, estados
  const icone = f.doc.querySelector("#cke_txaEditor_1 .cke_iconPro") as Element;
  icone.classList.add("cke_button_disabled");
  reg.length = 0;
  corpo.fire("focus");
  checar("foco: win.oEditor aponta para a instancia", w.oEditor === corpo);
  igual(
    "foco: idEditor e o #idEditor",
    [w.idEditor, (f.doc.getElementById("idEditor") as HTMLInputElement | null)?.value],
    ["txaEditor_1", "txaEditor_1"],
  );
  checar("foco: a barra da instancia fica ativa", !icone.classList.contains("cke_button_disabled"));
  const ditado = reg.find(([n]) => n === "instanceDitadoPro");
  checar("foco: instanceDitadoPro(editor)", ditado?.[1][0] === corpo);
  const fonte = reg.find(([n]) => n === "insertFontIcon");
  checar("foco: insertFontIcon('head', documento do iframe)", fonte?.[1][0] === "head" && embrulhou(fonte?.[1][1], corpo.document.$));

  prepararInstanciaCk4(c, cab);
  cab.fire("focus");
  checar("foco no Cabecalho (somente leitura): oEditor e ele", w.oEditor === cab);
  checar(
    "foco no Cabecalho: a barra dele continua desativada",
    (f.doc.querySelector("#cke_txaEditor_2 .cke_iconPro") as Element).classList.contains("cke_button_disabled"),
  );

  // foco antes de a barra existir (ela chega em ate ~45 s): nada quebra
  const g = ck4Secoes();
  const cg = ctxDe(g.doc, g.win);
  let erro = "";
  try {
    prepararInstanciaCk4(cg, g.instancia("txaEditor_1"));
    g.instancia("txaEditor_1").fire("focus");
  } catch (e) {
    erro = String(e);
  }
  igual("foco sem barra montada e sem os globais: sem erro", erro, "");
  checar("foco sem barra montada: oEditor atualizado", (g.win as unknown as Janela).oEditor === g.instancia("txaEditor_1"));

  secao("nucleo/ck4: caixa de selecao");
  const caixa = corpo.corpo.querySelector(".checkboxSEI") as Element;
  const antes = corpo.snapshots;
  disparar(caixa, "click");
  igual("um clique marca uma vez (preparado 2x, sem listener em dobro)", caixa.textContent, "☑ item");
  igual("o clique grava o passo de desfazer (2 snapshots)", corpo.snapshots - antes, 2);
  const caixaCab = cab.corpo.querySelector(".checkboxSEI") as Element;
  disparar(caixaCab, "click");
  igual("Cabecalho somente leitura: a caixa nao muda", caixaCab.textContent, "☐ c");

  secao("nucleo/ck4: contentDom (setData / Codigo-Fonte recriam o documento)");
  const novo = corpo.trocarDocumento('<p><a href="https://sei.exemplo/n">n</a> <span class="checkboxSEI">☐ novo</span></p>');
  reg.length = 0;
  corpo.fire("contentDom");
  corpo.fire("contentDom");
  const caixaNova = novo.querySelector(".checkboxSEI") as Element;
  disparar(caixaNova, "click");
  igual("documento novo: a caixa alterna uma vez", caixaNova.textContent, "☑ novo");
  checar("documento novo: o css do SEI Pro volta", !!novo.querySelector('head style[data-style="seipro"]'));
  const fonteNova = reg.filter(([n]) => n === "insertFontIcon");
  checar("documento novo: insertFontIcon('head', documento novo)", fonteNova.length >= 1 && embrulhou(fonteNova[0]?.[1][1], novo));
  const tips = espioes(f.win, ["showLinkTips", "hideLinkTips", "hideReviewTips", "hideQuickTable"]);
  disparar(novo.querySelector("a") as Element, "mousedown");
  igual("documento novo: os eventos do corpo voltam (uma vez)", contar(tips, "showLinkTips"), 1);
  const novoCab = cab.trocarDocumento("<p>cab novo</p>");
  reg.length = 0;
  cab.fire("contentDom");
  checar(
    "Cabecalho novo: sem insertFontIcon (corpo nao editavel)",
    !reg.some(([n, a]) => n === "insertFontIcon" && embrulhou(a[1], novoCab)),
  );
  checar("Cabecalho novo: o css volta", !!novoCab.querySelector('head style[data-style="seipro"]'));

  // sem registrarSaidaSigiloCK4Pro (recurso ausente): prepara assim mesmo
  const h = ck4Secoes();
  const ch = ctxDe(h.doc, h.win);
  let erroH = "";
  try {
    prepararInstanciaCk4(ch, h.instancia("txaEditor_1"));
  } catch (e) {
    erroH = String(e);
  }
  igual("sem os globais dos recursos: prepara sem erro", erroH, "");
  igual("sem os globais dos recursos: ALT+48 desligado assim mesmo", h.instancia("txaEditor_1").teclas.length, 1);
}

function verificarCorpo(): void {
  secao("nucleo/ck4: ligarCorpoCk4");
  const NOMES = [
    "showLinkTips",
    "hideLinkTips",
    "showReviewTips",
    "hideReviewTips",
    "hideQuickTable",
    "applyCopyStyle",
    "removeCopyStyle",
    "closeAlignText",
  ] as const;
  const f = ck4Secoes();
  const c = ctxDe(f.doc, f.win, { editarlinks: true, revisaotexto: true });
  const reg = espioes(f.win, NOMES);
  const ed = f.instancia("txaEditor_1");
  const doc = ed.document.$;
  ligarCorpoCk4(c, doc, ed);
  ligarCorpoCk4(c, doc, ed);
  const link = doc.querySelector("a") as Element;
  disparar(link, "mousedown");
  igual("link http com editarlinks: showLinkTips uma vez", contar(reg, "showLinkTips"), 1);
  const show = reg.find(([n]) => n === "showLinkTips");
  checar("showLinkTips(alvo, documento)", show?.[1][0] === link && show?.[1][1] === doc);
  checar("link: sem esconder as dicas", contar(reg, "hideLinkTips") === 0);
  igual("mousedown: hideQuickTable uma vez", contar(reg, "hideQuickTable"), 1);
  checar("mousedown: tira data-cke-saved-src das imagens do corpo editavel", !doc.querySelector("img[data-cke-saved-src]"));
  checar("...e nao das da secao somente leitura", !!f.instancia("txaEditor_2").document.$.querySelector("img[data-cke-saved-src]"));

  reg.length = 0;
  disparar(doc.querySelector("p") as Element, "mousedown");
  igual("texto comum: esconde as dicas (link e revisao)", nomes(reg), ["hideLinkTips", "hideReviewTips", "hideQuickTable"]);

  reg.length = 0;
  const marcaRevisao = doc.querySelector(".reviewSeiPro b") as Element;
  disparar(marcaRevisao, "mousedown");
  const rev = reg.find(([n]) => n === "showReviewTips");
  checar(
    "dentro de span.reviewSeiPro com revisaotexto: showReviewTips(alvo, documento)",
    rev?.[1][0] === marcaRevisao && rev?.[1][1] === doc,
  );

  reg.length = 0;
  disparar(doc.querySelector("p") as Element, "mouseup");
  igual("mouseup: applyCopyStyle e closeAlignText", nomes(reg), ["applyCopyStyle", "closeAlignText"]);

  reg.length = 0;
  disparar(doc.body, "blur");
  igual("blur: esconde dicas, tabela rapida, copiar formatacao e alinhamento", nomes(reg), [
    "hideLinkTips",
    "hideReviewTips",
    "hideQuickTable",
    "removeCopyStyle",
    "closeAlignText",
  ]);

  // opcoes desligadas
  const g = ck4Secoes();
  const cg = ctxDe(g.doc, g.win, { editarlinks: false, revisaotexto: false });
  const rg = espioes(g.win, NOMES);
  const eg = g.instancia("txaEditor_1");
  ligarCorpoCk4(cg, eg.document.$, eg);
  disparar(eg.document.$.querySelector("a") as Element, "mousedown");
  disparar(eg.document.$.querySelector(".reviewSeiPro b") as Element, "mousedown");
  igual(
    "editarlinks e revisaotexto desligados: so esconde",
    [contar(rg, "showLinkTips"), contar(rg, "showReviewTips"), contar(rg, "hideLinkTips")],
    [0, 0, 2],
  );

  // recursos ausentes: os eventos nao lancam
  const s = ck4Secoes();
  const cs = ctxDe(s.doc, s.win);
  const es = s.instancia("txaEditor_1");
  ligarCorpoCk4(cs, es.document.$, es);
  let erro = "";
  try {
    disparar(es.document.$.querySelector("a") as Element, "mousedown");
    disparar(es.document.$.body, "mouseup");
    disparar(es.document.$.body, "blur");
  } catch (e) {
    erro = String(e);
  }
  igual("sem os globais dos recursos: sem erro", erro, "");
}

/** Pagina CK4 pronta para o boot: sei-functions-pro carregado, relogio falso e os inicializadores espionados. */
function paraBoot(o: { url?: string; legado?: boolean; salvarOff?: boolean; terceira?: boolean } = {}) {
  const f = ck4Secoes(o.terceira);
  const w = f.win as unknown as Janela;
  if (o.legado !== false) w.restrictConfigValue = () => false;
  w.location = { href: o.url ?? URL_COM_PROCESSO, origin: "https://sei.exemplo" };
  const r = relogio(f.win);
  jqueryFalso(f.win);
  const ordem: string[] = [];
  /** Documentos que receberam a fonte de icones (`insertFontIcon("head", $(doc))`). */
  const fontes: unknown[] = [];
  for (const n of INICIALIZADORES_LEGADOS)
    w[n] = () => {
      ordem.push(n);
      if (n === "getDialogPageImageBackground") throw new Error("quebrou");
    };
  w.insertFontIcon = (...a: unknown[]) => {
    if (a.length === 1) ordem.push(`insertFontIcon:${String(a[0])}`);
    else fontes.push((a[1] as { jq?: unknown } | undefined)?.jq);
  };
  w.getDadosIframeProcessoPro = (...a: unknown[]) => ordem.push(`getDadosIframeProcessoPro:${a.join(",")}`);
  w.habilitaSalvar = () => {};
  w.readOnlyColor = "#eeeeee";
  w.redimensionar = () => ordem.push("redimensionar");
  if (o.salvarOff !== false) {
    const salvar = f.doc.createElement("a");
    salvar.className = "cke_button cke_button__save cke_button_off";
    f.doc.querySelector("#cke_txaEditor_1 span.cke_toolbox")?.append(salvar);
  }
  return { f, w, r, ordem, fontes, c: ctxDe(f.doc, f.win) };
}

function verificarBoot(): void {
  secao("nucleo/boot: inicializadores legados");
  igual("INICIALIZADORES_LEGADOS (o initFunctions do monolito, sem o que e de outras tarefas)", INICIALIZADORES_LEGADOS, [
    "initContextMenuPro",
    "initFolhaEditorPro",
    "getDialogPageImageBackground",
    "initDialogUploadImgBase64",
    "getDialogSigilo",
    "getDialogReview",
    "getDialogDitado",
    "getDialogBatchImgQuality",
    "initDialogImageEditorPro",
  ]);
  const b = paraBoot();
  const ditos = avisos(() => iniciarNucleo(b.c));
  igual("ordem: inicializadores, insertFontIcon('head'), reparo do Salvar (sem a cadeia do iframe oculto)", b.ordem, [
    ...INICIALIZADORES_LEGADOS,
    "insertFontIcon:head",
    "redimensionar",
  ]);
  igual("um inicializador que lanca avisa como o tryRun e nao para os seguintes", ditos, [
    "[SEIPro] getDialogPageImageBackground falhou: quebrou",
  ]);
  const corpo = b.f.instancia("txaEditor_1");
  const cab = b.f.instancia("txaEditor_2");
  igual("CK4: cada instancia preparada (focus)", [corpo.numEscutas("focus"), cab.numEscutas("focus")], [1, 1]);
  igual("CK4: ALT+48 desligado em cada instancia", [corpo.teclas.length, cab.teclas.length], [1, 1]);
  const tips = espioes(b.f.win, ["showLinkTips", "hideLinkTips", "hideReviewTips", "hideQuickTable"]);
  disparar(corpo.document.$.querySelector("a") as Element, "mousedown");
  disparar(cab.document.$.querySelector("a") as Element, "mousedown");
  igual("CK4: eventos do corpo so no iframe editavel", [contar(tips, "showLinkTips"), contar(tips, "hideQuickTable")], [1, 1]);
  checar("CK4: a barra montada no boot", !!b.f.doc.querySelector("#cke_txaEditor_1 .cke_buttonPro"));
  // o `addButton` do legado punha a fonte de icones nos iframes editaveis ao montar (sem esperar o foco)
  checar(
    "CK4: fonte de icones no iframe editavel no boot, nao no somente leitura",
    b.fontes.includes(corpo.document.$) && !b.fontes.includes(cab.document.$),
  );

  secao("nucleo/boot: reparo do botao Salvar (repairSaveButtonBug)");
  const eventosSalvar = ["saveSnapshot", "key", "afterCommandExec", "tableResize"];
  igual(
    "secao editavel: habilitaSalvar em saveSnapshot, key, afterCommandExec e tableResize",
    eventosSalvar.map((e) => corpo.numEscutas(e)),
    [1, 1, 1, 1],
  );
  igual("secao somente leitura: fundo readOnlyColor", cab.corpo.style.background, "#eeeeee");
  igual("repete uma vez em 3 s", b.r.intervalos.includes(3000), true);
  esvaziar(b.r);
  igual("depois de 3 s: redimensionar de novo, sem repetir mais", b.ordem.filter((o) => o === "redimensionar").length, 2);
  igual(
    "depois de 3 s: nenhum listener em dobro",
    eventosSalvar.map((e) => corpo.numEscutas(e)),
    [1, 1, 1, 1],
  );
  const ok = paraBoot({ salvarOff: false });
  avisos(() => iniciarNucleo(ok.c));
  esvaziar(ok.r);
  igual(
    "Salvar sem cke_button_off: nada a reparar",
    [ok.ordem.includes("redimensionar"), ok.f.instancia("txaEditor_1").numEscutas("key")],
    [false, 0],
  );

  secao("nucleo/boot: sem getDadosIframeProcessoPro");
  for (const [rotulo, o] of [
    ["URL com id_procedimento", {}],
    ["URL sem id_procedimento", { url: URL_SEM_PROCESSO }],
  ] as const) {
    const p = paraBoot(o);
    avisos(() => iniciarNucleo(p.c));
    igual(
      `${rotulo}: o boot nao chama mais a global do iframe oculto`,
      p.ordem.some((x) => x.startsWith("getDados")),
      false,
    );
  }

  secao("nucleo/boot: boot repetido");
  const rep = paraBoot();
  avisos(() => {
    iniciarNucleo(rep.c);
    iniciarNucleo(rep.c);
  });
  igual("inicializadores uma vez so", rep.ordem.filter((o) => o === "initContextMenuPro").length, 1);
  igual("um listener de focus por instancia", rep.f.instancia("txaEditor_1").numEscutas("focus"), 1);

  secao("nucleo/boot: espera o sei-functions-pro.js (como o initFunctions do legado)");
  const tarde = paraBoot({ legado: false });
  avisos(() => iniciarNucleo(tarde.c));
  igual("sei-functions-pro ausente: inicializadores ainda nao", tarde.ordem, []);
  igual("...mas a instancia ja esta preparada", tarde.f.instancia("txaEditor_1").numEscutas("focus"), 1);
  tarde.w.restrictConfigValue = () => false;
  avisos(() => esvaziar(tarde.r));
  igual("sei-functions-pro chegou: inicializadores na ordem", tarde.ordem.slice(0, INICIALIZADORES_LEGADOS.length), [
    ...INICIALIZADORES_LEGADOS,
  ]);
  const nunca = paraBoot({ legado: false });
  avisos(() => {
    iniciarNucleo(nunca.c);
    esvaziar(nunca.r);
  });
  igual("sei-functions-pro nunca chega: os inicializadores rodam ao fim da espera", nunca.ordem.slice(0, 2), [
    "initContextMenuPro",
    "initFolhaEditorPro",
  ]);
  igual("...uma vez so", nunca.ordem.filter((o) => o === "initContextMenuPro").length, 1);

  secao("nucleo/boot: modalLink do SEI recarregado (o `reloadModalLink`)");
  const ml = paraBoot();
  const original = ml.f.doc.createElement("script");
  original.setAttribute("src", "/infra_js/modalLink-1.0.11.js?11");
  ml.f.doc.head.append(original);
  avisos(() => iniciarNucleo(ml.c));
  igual(
    "o script do modalLink da head e pedido de novo (mesmo src)",
    Array.from(ml.f.doc.querySelectorAll('head script[src*="modalLink"]')).map((s) => s.getAttribute("src")),
    ["/infra_js/modalLink-1.0.11.js?11", "/infra_js/modalLink-1.0.11.js?11"],
  );
  const semLink = paraBoot();
  avisos(() => iniciarNucleo(semLink.c));
  igual("sem modalLink na head nada e inserido", semLink.f.doc.querySelectorAll('head script[src*="modalLink"]').length, 0);

  secao("nucleo/boot: CK5");
  const f5 = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>x</p>", principal: true }] });
  const w5 = f5.win as unknown as Janela;
  w5.restrictConfigValue = () => false;
  w5.location = { href: URL_COM_PROCESSO, origin: "https://sei.exemplo" };
  const r5 = relogio(f5.win);
  let teclas5 = 0;
  (f5.instancia() as unknown as { setKeystroke(): void }).setKeystroke = () => {
    teclas5 += 1;
  };
  const reg5 = espioes(f5.win, INICIALIZADORES_LEGADOS);
  avisos(() => iniciarNucleo(ctxDe(f5.doc, f5.win)));
  esvaziar(r5);
  igual("CK5: nada de CK4 (nenhum setKeystroke)", teclas5, 0);
  igual("CK5: inicializadores na ordem", nomes(reg5), [...INICIALIZADORES_LEGADOS]);
}

function verificarDialogosNoBoot(): void {
  secao("nucleo/boot: dialogos nativos de link do CK4 (o antigo updateDialogDefinitionPro)");
  const b = paraBoot();
  const registros: string[] = [];
  (b.w.CKEDITOR as Record<string, unknown>).on = (evento: string) => registros.push(evento);
  avisos(() => iniciarNucleo(b.c));
  avisos(() => iniciarNucleo(b.c));
  igual("CK4: um listener de dialogDefinition, mesmo com o boot repetido", registros, ["dialogDefinition"]);
}

/** Uma secao que lanca no preparo ou na ligacao do corpo nao derruba as demais nem os passos seguintes do boot. */
function verificarBootIsolado(): void {
  secao("nucleo/boot: falha numa secao fica nela");
  {
    const b = paraBoot({ terceira: true });
    b.w.registrarLimpezaAutomaticaPro = (ed: { name?: string }) => {
      if (ed.name === "txaEditor_1") throw new Error("preparo quebrou");
    };
    let lancou = false;
    const ditos = avisos(() => {
      try {
        iniciarNucleo(b.c);
        esvaziar(b.r);
      } catch {
        lancou = true;
      }
    });
    igual("preparo que lanca: o boot nao lanca", lancou, false);
    igual(
      "...as outras secoes sao preparadas (focus)",
      [b.f.instancia("txaEditor_2").numEscutas("focus"), b.f.instancia("txaEditor_3").numEscutas("focus")],
      [1, 1],
    );
    igual("...e os inicializadores legados rodam", b.ordem.includes("initContextMenuPro"), true);
    checar(
      "...a falha e avisada com o nome do passo",
      ditos.some((d) => d.includes("prepararInstanciaCk4") && d.includes("preparo quebrou")),
      ditos,
    );
  }
  {
    const b = paraBoot({ terceira: true });
    const corpo1 = b.f.instancia("txaEditor_1").corpo;
    const original = corpo1.addEventListener.bind(corpo1);
    corpo1.addEventListener = ((tipo: string, ...resto: [EventListenerOrEventListenerObject]) => {
      if (tipo === "mousedown") throw new Error("corpo quebrou");
      return original(tipo, ...resto);
    }) as typeof corpo1.addEventListener;
    let lancou = false;
    const ditos = avisos(() => {
      try {
        iniciarNucleo(b.c);
        esvaziar(b.r);
      } catch {
        lancou = true;
      }
    });
    igual("eventos do corpo que lancam: o boot nao lanca", lancou, false);
    const tips = espioes(b.f.win, ["hideLinkTips", "hideReviewTips", "hideQuickTable"]);
    disparar(b.f.instancia("txaEditor_3").corpo.querySelector("p") as Element, "mousedown");
    igual("...a outra secao editavel tem os eventos do corpo", contar(tips, "hideQuickTable"), 1);
    igual("...e os inicializadores legados rodam", b.ordem.includes("initContextMenuPro"), true);
    checar(
      "...a falha e avisada com o nome do passo",
      ditos.some((d) => d.includes("ligarCorpoCk4") && d.includes("corpo quebrou")),
      ditos,
    );
  }
}

/** O `then` do `waitReady` na pagina: uma falha do nucleo e registrada como tal, nao como "editor nao detectado". */
async function verificarIniciarNaPagina(): Promise<void> {
  secao("pagina: inicio quando o editor fica pronto");
  const ctxCom = (pronto: boolean): Contexto =>
    ({
      adaptador: { waitReady: () => (pronto ? Promise.resolve({}) : Promise.reject(new Error("tempo esgotado"))) },
    }) as unknown as Contexto;
  const capturar = async (fn: () => Promise<void>): Promise<string[]> => {
    const ditos: string[] = [];
    const original = console.warn;
    console.warn = (...a: unknown[]) => {
      ditos.push(a.map((x) => (x instanceof Error ? x.message : String(x))).join(" "));
    };
    try {
      await fn();
    } finally {
      console.warn = original;
    }
    return ditos;
  };
  const ordem: string[] = [];
  let ditos = await capturar(() =>
    iniciarQuandoPronto(ctxCom(true), {
      recursos: () => {
        ordem.push("recursos");
        return [{ id: "x", erro: "falhou" }];
      },
      nucleo: () => {
        ordem.push("nucleo");
        throw new Error("nucleo quebrou");
      },
    }),
  );
  igual("editor pronto: recursos e depois o nucleo", ordem, ["recursos", "nucleo"]);
  checar(
    "falha do nucleo registrada como falha do nucleo",
    ditos.some((d) => /nucleo/.test(d) && d.includes("nucleo quebrou")),
    ditos,
  );
  checar("...e nunca como 'editor nao detectado'", !ditos.some((d) => d.includes("editor nao detectado")), ditos);
  checar(
    "falha de recurso continua avisada",
    ditos.some((d) => d.includes("recurso x falhou ao iniciar")),
    ditos,
  );
  ordem.length = 0;
  ditos = await capturar(() =>
    iniciarQuandoPronto(ctxCom(false), {
      recursos: () => {
        ordem.push("recursos");
        return [];
      },
      nucleo: () => void ordem.push("nucleo"),
    }),
  );
  igual("editor nao pronto: nada roda", ordem, []);
  checar(
    "...e avisa 'editor nao detectado'",
    ditos.some((d) => d.includes("editor nao detectado") && d.includes("tempo esgotado")),
    ditos,
  );
}

export async function verificarNucleoBoot(): Promise<void> {
  await verificarIniciarNaPagina();
  verificarBootIsolado();
  verificarDialogosNoBoot();
  verificarInstancias();
  verificarCorpo();
  verificarBoot();
}
