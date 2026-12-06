import { readFileSync } from "node:fs";
import { parseHTML } from "linkedom";
import { criarAdaptador } from "../../src/adaptador";
import { iniciarNucleo } from "../../src/nucleo/boot";
import { aoFocarCk4 } from "../../src/nucleo/ck4/instancias";
import {
  combinacaoConfigurada,
  dicasNoPainel,
  estilosDoEditor,
  ligarAtalhosCk4,
  ligarDicasDoPainel,
  ligarTeclasEscritaCk4,
  modificadores,
  rotuloCombinacao,
  teclaDoAtalho,
} from "../../src/nucleo/teclas";
import type { Contexto } from "../../src/recursos/tipos";
import { criarCk4 } from "../falsos";
import { checar, disparar, igual, secao } from "../util";

type Janela = Record<string, unknown>;

const CK = { CTRL: 0x110000, ALT: 0x220000, SHIFT: 0x440000 };

function ctxDe(doc: Document, win: Window, opcoes: Record<string, boolean> = {}): Contexto {
  (globalThis as { document?: Document }).document = doc;
  return {
    adaptador: criarAdaptador(win),
    doc,
    win,
    base: "",
    checkOpcao: (n) => opcoes[n] ?? true,
    verifyOpcao: () => false,
  };
}

/** Pagina CK4 de uma secao editavel e uma somente leitura, com os modificadores do CK4 e o relogio que so enfileira. */
function pagina() {
  const f = criarCk4({
    secoes: [
      { nome: "txaEditor_1", titulo: "Corpo do Texto", html: "<p>um</p><h2>dois</h2>" },
      { nome: "txaEditor_2", titulo: "Cabecalho", html: "<p>cab</p>", somenteLeitura: true },
    ],
  });
  const w = f.win as unknown as Janela;
  Object.assign(w.CKEDITOR as object, CK);
  const fila: Array<() => void> = [];
  const intervalos: number[] = [];
  w.setTimeout = (fn: () => void, ms: number) => {
    fila.push(fn);
    intervalos.push(ms);
    return fila.length;
  };
  const esvaziar = () => {
    while (fila.length) fila.shift()?.();
  };
  return { f, w, fila, intervalos, esvaziar };
}

function definirCombinacao(win: unknown, valor: string | null): void {
  const perfil = valor === null ? "" : JSON.stringify([{ configGeral: [{ name: "combinacaoteclas", value: valor }] }]);
  (win as { localStorage: unknown }).localStorage = { getItem: (k: string) => (k === "configBasePro" && perfil ? perfil : null) };
}

function verificarPuras(): void {
  secao("nucleo/teclas: teclaDoAtalho, modificadores, rotulos");
  igual("teclaDoAtalho(0) = 48 ('0')", teclaDoAtalho(0), 48);
  igual("teclaDoAtalho(9) = 57 ('9')", teclaDoAtalho(9), 57);
  igual("teclaDoAtalho(10) = 65 ('A')", teclaDoAtalho(10), 65);
  igual("teclaDoAtalho(35) = 90 ('Z')", teclaDoAtalho(35), 90);
  igual("teclaDoAtalho(36) = null", teclaDoAtalho(36), null);
  igual("teclaDoAtalho(-1) = null", teclaDoAtalho(-1), null);
  igual("_1: CTRL+ALT+SHIFT", modificadores("combinacaoteclas_1", CK), CK.CTRL + CK.ALT + CK.SHIFT);
  igual("_2: CTRL+SHIFT", modificadores("combinacaoteclas_2", CK), CK.CTRL + CK.SHIFT);
  igual("_3: CTRL+ALT", modificadores("combinacaoteclas_3", CK), CK.CTRL + CK.ALT);
  igual("_4: ALT+SHIFT", modificadores("combinacaoteclas_4", CK), CK.ALT + CK.SHIFT);
  igual("vazio: CTRL+ALT+SHIFT", modificadores("", CK), CK.CTRL + CK.ALT + CK.SHIFT);
  igual("desconhecida: CTRL+ALT+SHIFT", modificadores("xyz", CK), CK.CTRL + CK.ALT + CK.SHIFT);
  igual("rotulo _2 no Mac", rotuloCombinacao("combinacaoteclas_2", true), "CMD + SHIFT");
  igual("rotulo _2 fora do Mac", rotuloCombinacao("combinacaoteclas_2", false), "CTRL + SHIFT");
  igual("rotulo _1 no Mac", rotuloCombinacao("combinacaoteclas_1", true), "CMD + OPTION + SHIFT");
  igual("rotulo vazio fora do Mac", rotuloCombinacao("", false), "CTRL + ALT + SHIFT");
  igual("rotulo _3 no Mac", rotuloCombinacao("combinacaoteclas_3", true), "CMD + OPTION");
  igual("rotulo _3 fora do Mac", rotuloCombinacao("combinacaoteclas_3", false), "CTRL + ALT");
  igual("rotulo _4 no Mac", rotuloCombinacao("combinacaoteclas_4", true), "OPTION + SHIFT");
  igual("rotulo _4 fora do Mac", rotuloCombinacao("combinacaoteclas_4", false), "ALT + SHIFT");
  const w = {} as Window;
  definirCombinacao(w, "combinacaoteclas_3");
  igual("combinacaoConfigurada le o perfil gravado", combinacaoConfigurada(w), "combinacaoteclas_3");
  definirCombinacao(w, null);
  igual("combinacaoConfigurada sem perfil: vazio", combinacaoConfigurada(w), "");
}

function verificarEstilos(): void {
  secao("nucleo/teclas: estilosDoEditor");
  const html = readFileSync(new URL("../fixtures/stylesheet-parser.html", import.meta.url), "utf8");
  const { document } = parseHTML(html);
  const lista = estilosDoEditor(document as unknown as Document);
  igual("trecho real do SEI SP: uniao das 4 secoes, sem repetidos, em ordem (igual ao que o legado gravava)", lista, [
    "Citacao",
    "Tabela_Texto_8",
    "Tabela_Texto_Alinhado_Direita",
    "Tabela_Texto_Alinhado_Esquerda",
    "Tabela_Texto_Centralizado",
    "Texto_Alinhado_Direita",
    "Texto_Alinhado_Esquerda",
    "Texto_Alinhado_Esquerda_Espacamento_Simples",
    "Texto_Alinhado_Esquerda_Espacamento_Simples_Maiusc",
    "Texto_Centralizado",
    "Texto_Centralizado_Maiusculas",
    "Texto_Centralizado_Maiusculas_Negrito",
    "Texto_Espaco_Duplo_Recuo_Primeira_Linha",
    "Texto_Justificado",
    "Texto_Justificado_Recuo_Primeira_Linha",
  ]);
  const comBefore = parseHTML(
    "<html><body><script>x = { stylesheetParser_validSelectors: /^(p)\\.(B|A:before|C|A)$/i }</script></body></html>",
  ).document;
  igual("com :before: sai da lista; repetido e ordenado", estilosDoEditor(comBefore as unknown as Document), ["A", "B", "C"]);
  const vazio = parseHTML("<html><body><script>var a = 1;</script><script src='x.js'></script></body></html>").document;
  igual("sem o <script> do parser: lista vazia", estilosDoEditor(vazio as unknown as Document), []);
  const semBarra = parseHTML("<html><body><script>var stylesheetParser_validSelectors = 1;</script></body></html>").document;
  igual("script sem '/': lista vazia", estilosDoEditor(semBarra as unknown as Document), []);
  const unico = parseHTML("<html><body><script>x = { stylesheetParser_validSelectors: /^(p)\\.(Unico)$/ }</script></body></html>").document;
  igual("um estilo so: o legado o duplica e o 'uniq' devolve um", estilosDoEditor(unico as unknown as Document), ["Unico"]);
  const srcComTexto = parseHTML(
    "<html><body><script src='a.js'>stylesheetParser_validSelectors /^(p)\\.(A|B)$/</script></body></html>",
  ).document;
  igual("script com src e o texto: ignorado", estilosDoEditor(srcComTexto as unknown as Document), []);
}

function verificarAtalhos(): void {
  secao("nucleo/teclas: ligarAtalhosCk4");
  const p = pagina();
  const c = ctxDe(p.f.doc, p.f.win);
  const ed = p.f.instancia("txaEditor_1");
  definirCombinacao(p.w, "combinacaoteclas_2");
  ligarAtalhosCk4(c, ed, ["Item_Nivel1", "Texto_Centralizado"]);
  igual("2 estilos: 2 comandos", [...ed.comandosMenu.keys()], ["Item_Nivel1", "Texto_Centralizado"]);
  igual("2 estilos: 2 setKeystroke com CTRL+SHIFT + '0' e '1'", ed.teclas, [
    [CK.CTRL + CK.SHIFT + 48, "Item_Nivel1"],
    [CK.CTRL + CK.SHIFT + 49, "Texto_Centralizado"],
  ]);
  ligarAtalhosCk4(c, ed, ["Item_Nivel1", "Texto_Centralizado"]);
  igual("duas chamadas: nada em dobro (comandos)", ed.comandosMenu.size, 2);
  igual("duas chamadas: nada em dobro (teclas)", ed.teclas.length, 2);

  const paragrafo = ed.corpo.querySelector("p") as Element;
  p.f.selecionar("txaEditor_1", { elemento: paragrafo });
  (ed.getCommand("Texto_Centralizado") as { exec(e: unknown): unknown }).exec(ed);
  igual("o comando poe a classe no <p> do inicio da selecao", paragrafo.getAttribute("class"), "Texto_Centralizado");
  const titulo = ed.corpo.querySelector("h2") as Element;
  p.f.selecionar("txaEditor_1", { elemento: titulo });
  (ed.getCommand("Item_Nivel1") as { exec(e: unknown): unknown }).exec(ed);
  igual("fora de <p>: nada muda (legado)", titulo.hasAttribute("class"), false);
  p.f.selecionar("txaEditor_1", {});
  let erro = "";
  try {
    (ed.getCommand("Item_Nivel1") as { exec(e: unknown): unknown }).exec(ed);
  } catch (e) {
    erro = String(e);
  }
  igual("sem selecao: sem erro", erro, "");

  const q = pagina();
  const ed2 = q.f.instancia("txaEditor_1");
  ligarAtalhosCk4(
    ctxDe(q.f.doc, q.f.win),
    ed2,
    Array.from({ length: 40 }, (_, i) => `E${i}`),
  );
  igual("40 estilos: 40 comandos, so 36 teclas", [ed2.comandosMenu.size, ed2.teclas.length], [40, 36]);
  igual("sem combinacao gravada: CTRL+ALT+SHIFT; a 36a (35) e 'Z'", ed2.teclas[35], [CK.CTRL + CK.ALT + CK.SHIFT + 90, "E35"]);

  const r = pagina();
  const ed3 = r.f.instancia("txaEditor_1");
  ligarAtalhosCk4(ctxDe(r.f.doc, r.f.win, { teclasatalho: false }), ed3, ["A", "B"]);
  igual("teclasatalho desligado: nenhum comando e nenhum atalho", [ed3.comandosMenu.size, ed3.teclas.length], [0, 0]);
  const s = pagina();
  const ed4 = s.f.instancia("txaEditor_1");
  ligarAtalhosCk4(ctxDe(s.f.doc, s.f.win), ed4, []);
  igual("sem estilos: nada registrado", [ed4.comandosMenu.size, ed4.teclas.length], [0, 0]);
}

/** Documento do painel de estilos do CK4 (o iframe `cke_panel_frame`): lista com os links por titulo. */
function painel(): Document {
  const { document } = parseHTML(
    '<html><head></head><body><ul><li class="cke_panel_listItem"><a title="Item_Nivel1"><p>Item</p></a></li>' +
      '<li class="cke_panel_listItem"><a title="Texto_Centralizado"><p>Cent</p></a></li>' +
      '<li class="cke_panel_listItem"><a title="E36"><p>fora</p></a></li></ul></body></html>',
  );
  return document as unknown as Document;
}

function verificarDicas(): void {
  secao("nucleo/teclas: dicasNoPainel");
  const d = painel();
  dicasNoPainel(d, ["Item_Nivel1", "Texto_Centralizado"], "combinacaoteclas_2", true);
  const sups = Array.from(d.querySelectorAll("sup"));
  igual(
    "uma <sup> por estilo, antes do conteudo do link",
    sups.map((s) => s.parentElement?.getAttribute("title")),
    ["Item_Nivel1", "Texto_Centralizado"],
  );
  igual(
    "texto: combinacao + tecla em <strong>",
    sups.map((s) => s.textContent),
    ["CMD + SHIFT + 0", "CMD + SHIFT + 1"],
  );
  checar("a <sup> e o primeiro filho do link", (d.querySelector("a") as Element).firstElementChild?.tagName === "SUP");
  igual("<strong> com a tecla", (sups[0] as Element).querySelector("strong")?.textContent, "0");
  igual("CSS do painel uma vez", d.querySelectorAll('style[data-style="seipro-styleeditor"]').length, 1);
  dicasNoPainel(d, ["Item_Nivel1", "Texto_Centralizado"], "combinacaoteclas_2", true);
  igual("segunda chamada: sem <sup> em dobro", d.querySelectorAll("sup").length, 2);
  igual("segunda chamada: CSS ainda uma vez", d.querySelectorAll('style[data-style="seipro-styleeditor"]').length, 1);
  const longa = Array.from({ length: 37 }, (_, i) => (i === 0 ? "Item_Nivel1" : i === 36 ? "E36" : `X${i}`));
  const e = painel();
  dicasNoPainel(e, longa, "", false);
  igual("estilo alem do 36o: sem dica", e.querySelector('a[title="E36"] sup'), null);
  igual("sem combinacao: CTRL + ALT + SHIFT", e.querySelector('a[title="Item_Nivel1"] sup')?.textContent, "CTRL + ALT + SHIFT + 0");
  const hostil = painel();
  (hostil.querySelector("a") as Element).setAttribute("title", 'a"b');
  dicasNoPainel(hostil, ['a"b'], "", false);
  igual("titulo com aspas: acha pelo atributo (sem seletor montado)", hostil.querySelectorAll("sup").length, 1);

  secao("nucleo/teclas: ligarDicasDoPainel (clique no combo)");
  const p = pagina();
  const c = ctxDe(p.f.doc, p.f.win);
  const combo = p.f.doc.createElement("a");
  combo.className = "cke_combo_button";
  combo.setAttribute("href", "javascript:void('Estilos de Formatação')");
  p.f.doc.body.append(combo);
  const outro = p.f.doc.createElement("a");
  outro.className = "cke_combo_button";
  outro.setAttribute("href", "javascript:void('Fonte')");
  p.f.doc.body.append(outro);
  const quadro = p.f.doc.createElement("iframe");
  quadro.className = "cke_panel_frame";
  const doc = painel();
  (quadro as unknown as { contentDocument: Document }).contentDocument = doc;
  p.f.doc.body.append(quadro);
  ligarDicasDoPainel(c, ["Item_Nivel1", "Texto_Centralizado"]);
  ligarDicasDoPainel(c, ["Item_Nivel1", "Texto_Centralizado"]);
  disparar(outro, "click");
  igual("outro combo: sem dicas", doc.querySelectorAll("sup").length, 0);
  disparar(combo, "click");
  igual("clique no combo de estilos: dicas postas", doc.querySelectorAll("sup").length, 2);
  p.esvaziar();
  igual("repeticao adiada (painel que monta depois): sem <sup> em dobro", doc.querySelectorAll("sup").length, 2);
  disparar(combo, "click");
  p.esvaziar();
  igual("segundo clique: ainda 2 (uma delegacao so)", doc.querySelectorAll("sup").length, 2);
}

function verificarTeclasEscrita(): void {
  secao("nucleo/teclas: ligarTeclasEscritaCk4");
  const p = pagina();
  const c = ctxDe(p.f.doc, p.f.win);
  const ed = p.f.instancia("txaEditor_1");
  const chamadas: string[] = [];
  let consome = false;
  const api = {
    ck4Tecla: (e: unknown, k: number) => {
      chamadas.push(`tecla:${k}:${e === ed}`);
      return consome;
    },
    ck4AoDigitar: (e: unknown) => {
      chamadas.push(`digitar:${e === ed}`);
    },
  };
  ligarTeclasEscritaCk4(c, ed, api);
  ligarTeclasEscritaCk4(c, ed, api);
  igual("duas vezes: um listener de key", ed.numEscutas("key"), 1);
  let cancelou = 0;
  let parou = 0;
  const evento = (k: number) => ({ data: { keyCode: k }, cancel: () => cancelou++, stop: () => parou++ });
  ed.fire("key", evento(51));
  igual("tecla livre: ck4Tecla chamada, sem cancelar", [chamadas, cancelou, parou], [["tecla:51:true"], 0, 0]);
  igual("tecla livre: ck4AoDigitar 10 ms depois (nao antes)", [p.fila.length, p.intervalos], [1, [10]]);
  p.esvaziar();
  igual("tecla livre: ck4AoDigitar rodou", chamadas, ["tecla:51:true", "digitar:true"]);
  chamadas.length = 0;
  consome = true;
  ed.fire("key", evento(40));
  p.esvaziar();
  igual("tecla consumida: cancel e stop", [cancelou, parou], [1, 1]);
  igual("tecla consumida: ck4AoDigitar nao chamada", chamadas, ["tecla:40:true"]);
  igual("tecla consumida: nada agendado", p.fila.length, 0);

  const q = pagina();
  const ed2 = q.f.instancia("txaEditor_1");
  ligarTeclasEscritaCk4(ctxDe(q.f.doc, q.f.win), ed2, api);
  const ed3 = q.f.instancia("txaEditor_2");
  igual("o listener e por instancia (a outra secao nao ganha)", ed3.numEscutas("key"), 0);
}

function verificarFoco(): void {
  secao("nucleo/teclas: aoFocarCk4 e boot");
  const p = pagina();
  definirCombinacao(p.w, "combinacaoteclas_4");
  const c = ctxDe(p.f.doc, p.f.win);
  const ed = p.f.instancia("txaEditor_1");
  const cab = p.f.instancia("txaEditor_2");
  aoFocarCk4(c, ed);
  igual("foco sem estilos guardados: sem atalhos", ed.teclas.length, 0);
  igual("foco numa secao editavel: escuta de key uma vez", ed.numEscutas("key"), 1);
  aoFocarCk4(c, ed);
  igual("foco repetido: ainda uma escuta", ed.numEscutas("key"), 1);
  aoFocarCk4(c, cab);
  igual("foco na secao somente leitura: sem escuta de key", cab.numEscutas("key"), 0);

  const html = readFileSync(new URL("../fixtures/stylesheet-parser.html", import.meta.url), "utf8");
  const pagina2 = parseHTML(html).document as unknown as Document;
  const q = pagina();
  const w = q.w;
  w.restrictConfigValue = () => false;
  w.location = { href: "https://sei.exemplo/sei/controlador.php?acao=editor_montar&id_procedimento=1", origin: "https://sei.exemplo" };
  definirCombinacao(w, "combinacaoteclas_3");
  const gravadas: string[] = [];
  w.setOptionsPro = (k: string) => gravadas.push(k);
  w.getStylesOnEditor = () => gravadas.push("legado");
  // o documento da pagina traz o <script> do parser (como o do SEI): copia-se para o documento falso
  const script = q.f.doc.createElement("script");
  script.textContent = (pagina2.querySelector("script:not([src])") as Element).textContent;
  q.f.doc.head.append(script);
  const cb = ctxDe(q.f.doc, q.f.win);
  iniciarNucleo(cb);
  const eb = q.f.instancia("txaEditor_1");
  aoFocarCk4(cb, eb);
  igual(
    "boot + foco: 15 atalhos de estilo do trecho real (CTRL+ALT, combinacao 3): 0-9 e A-E",
    eb.teclas.slice(1).map(([t]) => t),
    [48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 65, 66, 67, 68, 69].map((k) => CK.CTRL + CK.ALT + k),
  );
  igual("o nucleo nao grava stylesEditor nem chama o getStylesOnEditor legado", gravadas, []);
}

export function verificarNucleoTeclas(): void {
  verificarPuras();
  verificarEstilos();
  verificarAtalhos();
  verificarDicas();
  verificarTeclasEscrita();
  verificarFoco();
}
