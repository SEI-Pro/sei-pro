import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { criarAdaptador } from "../../src/adaptador";
import { type AmbienteBarra, ambienteBarra, BOTAO_TARJA, botoesDoGrupo, CATALOGO, type GrupoBarra } from "../../src/nucleo/barra/catalogo";
import {
  adicionarBotaoTarja,
  ativarBarraDa,
  atualizarEstados,
  montarBarra,
  montarBarraQuandoPronta,
  quandoPronto,
} from "../../src/nucleo/barra/montar";
import { iniciarNucleo } from "../../src/nucleo/boot";
import type { Contexto } from "../../src/recursos/tipos";
import { criarCk4, criarCk5, type FalsoCk4 } from "../falsos";
import { checar, definirArmazem, igual, secao } from "../util";

interface BotaoLegado {
  variavel: string;
  condicao: string | null;
  classe: string;
  cke: string;
  titulo: string;
  icone: { ck5: string; ck4: string } | { unico: string };
  estiloExtraCk4?: string;
  sexto?: string;
}
interface Legado {
  botoes: BotaoLegado[];
  ordemNovoBloco: string[];
  cliques: Array<{ classe: string; funcao: string; argumento?: string }>;
  tarja: { titulo: string; icone: string; clique: { classe: string; funcao: string } };
  css: { ck4: string; ck5: string };
}
const legado = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../legado-barra.json"), "utf8")) as Legado;

/** Codigo morto (D7): o salvamento automatico nao e portado. */
const EXCECOES = ["getAutoSaveButtom"];

/** A variavel do `htmlButton` legado => o grupo do catalogo. */
const GRUPO_DA_VARIAVEL: Record<string, GrupoBarra> = {
  htmlButtonTable: "tabelas",
  htmlButtonAfterImage: "depoisDaImagem",
  htmlButtonBeforeCut: "antesDoRecortar",
  htmlButtonBeforeList: "antesDaLista",
  htmlButtonAfterLetters: "depoisDasLetras",
  htmlButtonLinkSeiLote: "linkSeiLote",
  htmlButton: "padrao",
  htmlButtonReview: "novoBloco",
  htmlButtonDitado: "novoBloco",
  htmlButtonFolha: "novoBloco",
  htmlButtonNewStyle: "novoBloco",
  htmlButtonSigilo: "novoBloco",
  htmlButtonLegis: "novoBloco",
};

/** A condicao legada => o campo do ambiente que a representa. */
const CONDICAO: Record<string, (a: AmbienteBarra, v: boolean) => AmbienteBarra> = {
  "restrictConfigValue('ferramentasia')": (a, v) => ({ ...a, ferramentasIA: v }),
  "frmEditor.length": (a, v) => ({ ...a, temFrmEditor: v }),
  "!(frmEditor.length == 0)": (a, v) => ({ ...a, temFrmEditor: v }),
  "checkConfigValue('revisaotexto')": (a, v) => ({ ...a, revisao: v }),
  "checkConfigValue('ditado')": (a, v) => ({ ...a, ditado: v }),
  isNewSEI: (a, v) => ({ ...a, seiNovo: v }),
  isNewEditor: (a, v) => ({ ...a, versao: v ? 5 : 4 }),
};

const TUDO: AmbienteBarra = {
  versao: 4,
  temFrmEditor: true,
  ferramentasIA: true,
  revisao: true,
  ditado: true,
  seiNovo: true,
  estiloAvancadoEditor: false,
  seiSlim: false,
};
const NADA: AmbienteBarra = { ...TUDO, temFrmEditor: false, ferramentasIA: false, revisao: false, ditado: false, seiNovo: false };

const BASE = "chrome-extension://abc/";
const ORIGEM = "https://sei.exemplo";

/** O `h()` cria no `document` global (na pagina e o mesmo do editor). */
function usar(doc: Document): void {
  (globalThis as { document?: Document }).document = doc;
}

function ctxDe(doc: Document, win: Window, opcoes: Record<string, boolean> = {}): Contexto {
  usar(doc);
  return {
    adaptador: criarAdaptador(win),
    doc,
    win,
    base: BASE,
    checkOpcao: (n) => opcoes[n] ?? true,
    verifyOpcao: () => false,
  };
}

function htmlEm(doc: Document, alvo: Element, html: string, onde: "append" | "prepend" = "append"): void {
  const caixa = doc.createElement("div");
  caixa.innerHTML = html;
  alvo[onde](...Array.from(caixa.childNodes));
}

const BARRA_CK4 =
  '<span class="cke_toolgroup"><a class="cke_button cke_button__cut" title="Recortar"></a>' +
  '<a class="cke_button cke_button__minuscula" title="minúscula"></a>' +
  '<a class="cke_button cke_button__numberedlist" title="Lista numerada"></a>' +
  '<a class="cke_button cke_button__table" title="Tabela"></a>' +
  '<a class="cke_button cke_button__base64image" title="Imagem"></a></span>' +
  '<span class="cke_combo"><a class="cke_combo_button" title="Estilos"><span class="cke_combo_text">Estilos</span></a></span>';

/** CK4 com Corpo (`txaEditor_1`, editavel) e Cabecalho (`txaEditor_2`, somente leitura), cada barra com os nativos. */
function ck4ComBarras(o: { frmEditor?: boolean; nomes?: [string, string] } = {}): FalsoCk4 {
  const [n1, n2] = o.nomes ?? ["txaEditor_1", "txaEditor_2"];
  const f = criarCk4({
    secoes: [
      { nome: n1, titulo: "Corpo do Texto", html: "<p>texto</p><table><tr><td><p>celula</p></td></tr></table>" },
      { nome: n2, titulo: "Cabeçalho", html: "<p>cab</p>", somenteLeitura: true },
    ],
  });
  for (const caixa of Array.from(f.doc.querySelectorAll("span.cke_toolbox"))) htmlEm(f.doc, caixa, BARRA_CK4);
  if (o.frmEditor !== false) htmlEm(f.doc, f.doc.body, '<form id="frmEditor"></form>', "prepend");
  (f.win as unknown as { location: unknown }).location = { origin: ORIGEM };
  return f;
}

const BARRA_CK5 =
  '<button data-cke-tooltip-text="Negrito"></button>' +
  '<button data-cke-tooltip-text="Lista numerada"></button>' +
  '<div class="ck ck-dropdown" id="menuTabela"><button data-cke-tooltip-text="Inserir tabela"></button><div class="ck-dropdown__panel"></div></div>' +
  '<span class="ck-file-dialog-button" id="arquivo"><button data-cke-tooltip-text="Inserir imagem"></button></span>' +
  '<div class="ck ck-splitbutton" id="transformar"><div class="ck ck-dropdown"><button data-cke-tooltip-text="Transformar o texto em MAIÚSCULO ou minúsculo"></button></div></div>' +
  '<button data-cke-tooltip-text="Inserir link ou converter número SEI"></button>' +
  '<button data-cke-tooltip-text="Desfazer" id="ultimo"></button>';

function ck5ComBarra(ancoras = true) {
  const f = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>x</p>", principal: true }] });
  const itens = f.doc.querySelector(".ck.ck-toolbar__items") as Element;
  if (ancoras) htmlEm(f.doc, itens, BARRA_CK5);
  return { f, itens };
}

const classes = (els: Iterable<Element>) =>
  Array.from(els).map((e) => Array.from(e.classList).find((k) => POR_CLASSE.has(k)) ?? e.className);
const POR_CLASSE = new Set([...CATALOGO, BOTAO_TARJA].map((b) => b.classe));
const irmaosDepois = (el: Element | null, n: number): Element[] => {
  const saida: Element[] = [];
  for (let x = el?.nextElementSibling ?? null; x && saida.length < n; x = x.nextElementSibling) saida.push(x);
  return saida;
};
const irmaosAntes = (el: Element | null, n: number): Element[] => {
  const saida: Element[] = [];
  for (let x = el?.previousElementSibling ?? null; x && saida.length < n; x = x.previousElementSibling) saida.unshift(x);
  return saida;
};
const clicar = (f: { win: Window }, el: Element | null): Event => {
  const ev = new (f.win as unknown as { Event: typeof Event }).Event("click", { bubbles: true, cancelable: true });
  el?.dispatchEvent(ev);
  return ev;
};
const ordemDoGrupo = (g: GrupoBarra) => CATALOGO.filter((b) => b.grupo === g).map((b) => b.classe);

function verificarParidade(): void {
  secao("nucleo/barra: paridade com o monolito");
  const porClasse = new Map(CATALOGO.map((b) => [b.classe, b]));
  const cliques = new Map(legado.cliques.map((c) => [c.classe, c]));
  for (const l of legado.botoes) {
    if (EXCECOES.includes(l.classe)) {
      checar(`${l.classe} fora do catalogo (codigo morto, D7)`, !porClasse.has(l.classe));
      continue;
    }
    const b = porClasse.get(l.classe);
    if (!b) {
      checar(`${l.classe} no catalogo`, false);
      continue;
    }
    const ico = "unico" in l.icone ? { ck5: l.icone.unico, ck4: "" } : l.icone;
    const clique = cliques.get(l.classe);
    const acao =
      clique?.funcao === "window.top.postMessage"
        ? { abrir: "agente" }
        : clique?.funcao === "window.open"
          ? { abrir: "ajudaLegis" }
          : clique?.funcao;
    igual(
      `${l.classe}: textos, icones e grupo`,
      [b.cke, b.titulo, b.iconeCk5, b.iconeCk4, b.grupo],
      [l.cke, l.titulo, ico.ck5, ico.ck4, GRUPO_DA_VARIAVEL[l.variavel]],
    );
    // `window.top.postMessage(...)`/`window.open(...)`: o argumento e o proprio pedido (acao do nucleo, sem argumento)
    const argumento = typeof acao === "string" ? clique?.argumento : undefined;
    igual(`${l.classe}: acao e argumento do clique`, [b.acao, b.argumento], [acao, argumento]);
    igual(
      `${l.classe}: estilo extra, !important e estado inicial`,
      [b.estiloExtra || undefined, !!b.important, !!b.inicial],
      [l.estiloExtraCk4 || undefined, !!l.sexto?.includes("!important"), !!l.sexto?.includes("cke_button_on")],
    );
    if (l.condicao) {
      const mudar = CONDICAO[l.condicao];
      checar(`${l.classe}: condicao conhecida (${l.condicao})`, !!mudar);
      if (mudar) {
        const comFlag = botoesDoGrupo(b.grupo, mudar(TUDO, true)).some((x) => x.classe === b.classe);
        const semFlag = botoesDoGrupo(b.grupo, mudar(TUDO, false)).some((x) => x.classe === b.classe);
        checar(`${l.classe}: so com ${l.condicao}`, comFlag && !semFlag);
      }
    } else {
      checar(
        `${l.classe}: sem condicao, entra ate no ambiente vazio`,
        botoesDoGrupo(b.grupo, NADA).some((x) => x.classe === b.classe),
      );
    }
  }
  const doLegado = new Set(legado.botoes.map((b) => b.classe));
  igual(
    "catalogo sem botao a mais",
    CATALOGO.filter((b) => !doLegado.has(b.classe)).map((b) => b.classe),
    [],
  );
  igual("catalogo = legado menos as excecoes", CATALOGO.length, legado.botoes.length - EXCECOES.length);
  igual(
    "cada clique do legado tem botao (fora o combo do CK4)",
    legado.cliques.filter((c) => !c.classe.startsWith("cke_") && !porClasse.has(c.classe)).length,
    0,
  );
  // ordem: a do codigo em cada grupo; o bloco novo na ordem em que o CK5 o compoe (sigilo, revisao, legis, ditado, folha, estilo)
  for (const g of Object.values(GRUPO_DA_VARIAVEL).filter((x, i, t) => t.indexOf(x) === i)) {
    let esperado = legado.botoes.filter((b) => GRUPO_DA_VARIAVEL[b.variavel] === g && !EXCECOES.includes(b.classe));
    if (g === "novoBloco")
      esperado = [...esperado].sort((a, b) => legado.ordemNovoBloco.indexOf(a.variavel) - legado.ordemNovoBloco.indexOf(b.variavel));
    igual(
      `ordem do grupo ${g}`,
      ordemDoGrupo(g),
      esperado.map((b) => b.classe),
    );
  }
  igual(
    "tarja: titulo, icone e acao",
    [BOTAO_TARJA.classe, BOTAO_TARJA.titulo, BOTAO_TARJA.iconeCk4, BOTAO_TARJA.acao],
    [legado.tarja.clique.classe, legado.tarja.titulo, legado.tarja.icone, legado.tarja.clique.funcao],
  );
  igual(
    "estado inicial do estilo avancado vem do ambiente (ligado)",
    botoesDoGrupo("novoBloco", { ...TUDO, estiloAvancadoEditor: true }).at(-1)?.inicial,
    "cke_button_on",
  );
  igual(
    "estado inicial do estilo avancado vem do ambiente (desligado)",
    botoesDoGrupo("novoBloco", TUDO).at(-1)?.inicial,
    "cke_button_off",
  );
}

function verificarCk5(): void {
  secao("nucleo/barra: CK5");
  const { f, itens } = ck5ComBarra();
  const c = ctxDe(f.doc, f.win);
  const a: AmbienteBarra = { ...TUDO, versao: 5 };
  montarBarra(c, a);
  const q = (s: string) => f.doc.querySelector(s);
  igual(
    "depois de 'Lista numerada': dropdown de alinhamento e o botao Alinhar",
    classes(irmaosDepois(q('button[data-cke-tooltip-text="Lista numerada"]'), 2)),
    ["divAlignText", "getAlignButtom"],
  );
  igual("dropdown de alinhamento com os quatro botoes", classes(q(".divAlignText")?.children ?? []), [
    "getAlignLeftButtom",
    "getAlignCenterButtom",
    "getAlignRightButtom",
    "getAlignJustifyButtom",
  ]);
  const grupo = q("#menuTabela")?.nextElementSibling ?? null;
  checar("grupo de tabela logo depois do dropdown 'Inserir tabela'", !!grupo?.matches("span.spro-grupo-tabela[role=group]"));
  igual("grupo de tabela: aria-label", grupo?.getAttribute("aria-label"), "Tabela (SEI Pro)");
  igual("grupo de tabela: grade e botoes", classes(grupo?.children ?? []), [
    "divQuickTable",
    "getQuickTableButtom",
    "getTablestylesButtom",
    "getTabelaColunasButtom",
  ]);
  checar("nada dentro do dropdown 'Inserir tabela'", !q("#menuTabela .cke_buttonPro"));
  igual("depois do botao de arquivo", classes(irmaosDepois(q("#arquivo"), 2)), ["getBatchImgQualityButtom", "getInsertCheckboxButtom"]);
  igual("letras depois do ITEM que contem o dropdown 'Transformar o texto'", classes(irmaosDepois(q("#transformar"), 3)), [
    "getCapLetterButtom",
    "getFontSizeUpButtom",
    "getFontSizeDownButtom",
  ]);
  checar("nada dentro do item 'Transformar o texto'", !q("#transformar .cke_buttonPro"));
  igual("link SEI em lote depois de 'Inserir link'", classes(irmaosDepois(q('button[data-cke-tooltip-text^="Inserir link"]'), 1)), [
    "getLinkSeiLoteButtom",
  ]);
  const fim = [...botoesDoGrupo("padrao", a), ...botoesDoGrupo("novoBloco", a)].map((b) => b.classe);
  igual("padrao e bloco novo no fim, depois do ultimo item do CK5", classes(irmaosDepois(q("#ultimo"), 99)), fim);
  checar("sem 'Copiar formatacao' no CK5 (o legado nunca o pos)", !q(".getCopyStyleButtom"));
  checar(
    "sem os botoes da legistica no CK5 (Enumerar norma e Ajuda: la a legistica nunca funcionou)",
    !q(".getLegisButtom") && !q(".helpLegisButtom"),
  );
  const sumario = q(".getSumarioButtom");
  checar(
    "botao CK5: button.ck.ck-button.cke_iconPro.cke_buttonPro.<classe>",
    !!sumario?.matches("button.ck.ck-button.cke_iconPro.cke_buttonPro.getSumarioButtom"),
  );
  igual("botao CK5: <i> com o icone", sumario?.querySelector("i")?.getAttribute("class"), "fab fa-list-alt roxoColor");
  igual("botao CK5: rotulo", sumario?.querySelector("span.ck-button__label")?.textContent, "Inserir sumário");
  igual("botao CK5: dica do CK5", sumario?.getAttribute("data-cke-tooltip-text"), "Inserir sumário");
  const total = f.doc.querySelectorAll(".cke_buttonPro").length;
  montarBarra(c, a);
  igual("duas chamadas: nenhum botao duplicado", f.doc.querySelectorAll(".cke_buttonPro").length, total);
  igual(
    "CSS do grupo de tabela igual ao legado, uma vez",
    Array.from(f.doc.querySelectorAll('style[data-style="seipro-barra"]')).map((s) => s.textContent),
    [legado.css.ck5],
  );
  checar(
    "nenhum atributo on* nos botoes",
    !Array.from(itens.querySelectorAll("*")).some((e) => e.getAttributeNames().some((n) => n.startsWith("on"))),
  );

  // sem as ancoras: tudo no fim, na ordem do legado
  const s = ck5ComBarra(false);
  montarBarra(ctxDe(s.f.doc, s.f.win), a);
  const nomes = classes(s.itens.children);
  const ordem = [
    "getSumarioButtom",
    "spro-grupo-tabela",
    "divAlignText",
    "getBatchImgQualityButtom",
    "getCapLetterButtom",
    "getLinkSeiLoteButtom",
    "getMarkSigiloButton",
  ];
  igual(
    "sem ancoras: os grupos vao para o fim, na ordem",
    ordem.map((k) => nomes.indexOf(k) >= 0),
    ordem.map(() => true),
  );
  checar(
    "sem ancoras: ordem padrao < tabela < alinhamento < imagem < letras < link < bloco novo",
    ordem.every((k, i) => i === 0 || nomes.indexOf(k) > nomes.indexOf(ordem[i - 1] as string)),
  );
}

function verificarCk4(): void {
  secao("nucleo/barra: CK4");
  const f = ck4ComBarras();
  const c = ctxDe(f.doc, f.win);
  montarBarra(c, TUDO);
  const corpo = f.doc.querySelector("#cke_txaEditor_1") as Element;
  const cab = f.doc.querySelector("#cke_txaEditor_2") as Element;
  igual(
    "editavel: dois grupos do SEI Pro, ativos",
    Array.from(corpo.querySelectorAll("span.cke_iconPro.cke_toolgroup")).map((g) => g.classList.contains("cke_button_disabled")),
    [false, false],
  );
  checar("editavel: botoes a.cke_button.cke_buttonPro", !!corpo.querySelector("a.cke_button.cke_buttonPro.getSumarioButtom"));
  checar("editavel: nenhum botao do SEI Pro desativado", !corpo.querySelector(".cke_buttonPro.cke_button_disabled"));
  igual(
    "somente leitura: grupos desativados",
    Array.from(cab.querySelectorAll("span.cke_iconPro.cke_toolgroup")).map((g) => g.classList.contains("cke_button_disabled")),
    [true, true],
  );
  checar(
    "somente leitura: os botoes soltos na barra nativa tambem nascem desativados",
    Array.from(cab.querySelectorAll("span.cke_toolgroup > .cke_buttonPro")).every((b) => b.classList.contains("cke_button_disabled")),
  );
  const nativo = (k: string) => corpo.querySelector(`.cke_button__${k}`);
  igual("tabelas antes de 'Tabela' (sem colunas em %: so CK5)", classes(irmaosAntes(nativo("table"), 3)), [
    "divQuickTable",
    "getQuickTableButtom",
    "getTablestylesButtom",
  ]);
  checar(
    "CK4 sem 'Tabela com colunas em %' e sem 'link SEI em lote'",
    !f.doc.querySelector(".getTabelaColunasButtom, .getLinkSeiLoteButtom"),
  );
  igual("letras depois de 'minuscula'", classes(irmaosDepois(nativo("minuscula"), 3)), [
    "getCapLetterButtom",
    "getFontSizeUpButtom",
    "getFontSizeDownButtom",
  ]);
  igual("copiar formatacao antes de 'Recortar'", classes(irmaosAntes(nativo("cut"), 1)), ["getCopyStyleButtom"]);
  igual("alinhamento antes da lista", classes(irmaosAntes(nativo("numberedlist"), 2)), ["divAlignText", "getAlignButtom"]);
  igual("imagem: depois da base64", classes(irmaosDepois(nativo("base64image"), 2)), [
    "getBatchImgQualityButtom",
    "getInsertCheckboxButtom",
  ]);
  // SEI 3 com imagens desligadas (tabela imagem_formato vazia): o SEI tira o plugin base64image da barra e os
  // botoes que iam depois dele ficam num grupo proprio, em vez de sumirem
  const semImg = ck4ComBarras();
  for (const b of Array.from(semImg.doc.querySelectorAll(".cke_button__base64image"))) b.remove();
  montarBarra(ctxDe(semImg.doc, semImg.win), TUDO);
  const corpoSemImg = semImg.doc.querySelector("#cke_txaEditor_1") as Element;
  checar(
    "sem o botao de imagem do SEI: caixa de selecao e qualidade das imagens continuam na barra",
    !!corpoSemImg.querySelector(".getInsertCheckboxButtom") && !!corpoSemImg.querySelector(".getBatchImgQualityButtom"),
  );
  const icone = (k: string) => corpo.querySelector(`.${k} span.cke_button_icon`)?.getAttribute("style") ?? "";
  igual("icone CK4 pela base da extensao", icone("getSumarioButtom"), `background: url('${BASE}icons/menu/sumario.png')`);
  igual(
    "icone CK4 da classe cke_button__<cke>_icon",
    corpo.querySelector(".getSumarioButtom span.cke_button_icon")?.className,
    "cke_button_icon cke_button__sumario_icon",
  );
  igual(
    "ajuda da legistica: sprite do SEI pela origem",
    icone("helpLegisButtom"),
    `background: url('${ORIGEM}/sei/editor/ck/skins/moonocolor/icons.png') ;background-position: 0 -168px;`,
  );
  igual(
    "quebra de pagina: !important sem o estilo antigo",
    icone("getPageBreakButtom"),
    `background: url('${BASE}icons/menu/pagebreak.png') !important`,
  );
  igual("estilo avancado: nasce desligado", corpo.querySelector(".getNewStyleButton")?.classList.contains("cke_button_off"), true);
  const pros = Array.from(f.doc.querySelectorAll(".cke_buttonPro"));
  checar(
    "dicas CK4: data-spro-tip com o titulo sem aspas",
    pros.every((b) => b.getAttribute("data-spro-tip") === (b.querySelector(".cke_button_label")?.textContent ?? "").replace(/["']/g, "")),
  );
  igual(
    "dica sem aspas (Marca D'agua)",
    corpo.querySelector(".getMinutaWatermarkButton")?.getAttribute("data-spro-tip"),
    "Adicionar Marca Dágua de MINUTA/MODELO",
  );
  checar(
    "dicas CK4: nenhum title nem on*",
    pros.every((b) => !b.hasAttribute("title") && !b.getAttributeNames().some((n) => n.startsWith("on"))),
  );
  igual(
    "dicas dos nativos: title vira data-spro-tip",
    [nativo("cut")?.getAttribute("data-spro-tip"), nativo("cut")?.hasAttribute("title")],
    ["Recortar", false],
  );
  igual(
    "CSS dos dropdowns igual ao legado, uma vez",
    Array.from(f.doc.querySelectorAll('style[data-style="seipro-barra"]')).map((s) => s.textContent),
    [legado.css.ck4],
  );
  const total = pros.length;
  montarBarra(c, TUDO);
  igual("duas chamadas: nenhum botao duplicado", f.doc.querySelectorAll(".cke_buttonPro").length, total);

  // Estilo Avancado do editor: um grupo so por barra
  const g = ck4ComBarras();
  montarBarra(ctxDe(g.doc, g.win), { ...TUDO, estiloAvancadoEditor: true, seiSlim: true });
  const unico = g.doc.querySelectorAll("#cke_txaEditor_1 span.cke_toolgroupPro");
  igual("estilo avancado: um unico span.cke_toolgroupPro", unico.length, 1);
  igual(
    "estilo avancado: padrao e bloco novo juntos, na ordem",
    classes(unico[0]?.children ?? []),
    [...botoesDoGrupo("padrao", TUDO), ...botoesDoGrupo("novoBloco", TUDO)].map((b) => b.classe),
  );
  igual(
    "estilo avancado: o botao nasce ligado",
    g.doc.querySelector("#cke_txaEditor_1 .getNewStyleButton")?.classList.contains("cke_button_on"),
    true,
  );
  igual(
    "estilo antigo (seiSlim): quebra de pagina sem !important",
    g.doc.querySelector(".getPageBreakButtom span")?.getAttribute("style"),
    `background: url('${BASE}icons/menu/pagebreak.png')`,
  );

  // SEI 4.1: a barra da secao fica em #divComandos, num segundo #cke_<nome>; o container nao tem barra
  secao("nucleo/barra: CK4 com barra compartilhada (#divComandos)");
  const s = ck4ComBarras();
  for (const nome of ["txaEditor_1", "txaEditor_2"]) s.doc.querySelector(`#cke_${nome} span.cke_toolbox`)?.remove();
  htmlEm(
    s.doc,
    s.doc.body,
    `<div id="divComandos"><div id="cke_txaEditor_1" class="cke"><span class="cke_toolbox">${BARRA_CK4}</span></div>` +
      `<div id="cke_txaEditor_2" class="cke"><span class="cke_toolbox">${BARRA_CK4}</span></div></div>`,
    "prepend",
  );
  const cs = ctxDe(s.doc, s.win);
  montarBarra(cs, TUDO);
  montarBarra(cs, TUDO);
  const barra1 = s.doc.querySelector("#divComandos #cke_txaEditor_1") as Element;
  igual("barra compartilhada: um conjunto de botoes, sem duplicata", s.doc.querySelectorAll(".getSumarioButtom").length, 2);
  igual("barra compartilhada do Corpo: um 'Inserir sumario'", barra1.querySelectorAll(".getSumarioButtom").length, 1);
  checar("barra compartilhada do Corpo: ativa", !barra1.querySelector(".cke_button_disabled"));
  checar(
    "barra compartilhada do Cabecalho: desativada",
    !!s.doc.querySelector("#divComandos #cke_txaEditor_2 span.cke_iconPro.cke_button_disabled"),
  );

  secao("nucleo/barra: ativarBarraDa");
  barra1.querySelector(".cke_iconPro")?.classList.add("cke_button_disabled");
  ativarBarraDa(cs, s.instancia("txaEditor_1"));
  checar("foco na secao editavel: a barra dela (em #divComandos) fica ativa", !barra1.querySelector(".cke_button_disabled"));
  ativarBarraDa(cs, s.instancia("txaEditor_2"));
  checar(
    "foco na somente leitura com frmEditor: continua desativada",
    !!s.doc.querySelector("#divComandos #cke_txaEditor_2 .cke_button_disabled"),
  );
  const semFrm = ck4ComBarras({ frmEditor: false });
  const cf = ctxDe(semFrm.doc, semFrm.win);
  montarBarra(cf, NADA);
  ativarBarraDa(cf, semFrm.instancia("txaEditor_2"));
  checar(
    "sem frmEditor: a barra da somente leitura fica ativa no foco",
    !semFrm.doc.querySelector("#cke_txaEditor_2 .cke_button_disabled"),
  );
}

function verificarCondicoes(): void {
  secao("nucleo/barra: condicoes");
  // texto padrao / secao de modelo: CK4 sem #frmEditor, instancia txaConteudo
  const f = ck4ComBarras({ frmEditor: false, nomes: ["txaConteudo", "txaOutro"] });
  definirArmazem(f.win);
  const c = ctxDe(f.doc, f.win, { revisaotexto: false, ditado: false, ferramentasia: false });
  const a = ambienteBarra(c);
  igual("ambiente lido da pagina", a, NADA);
  montarBarra(c, a);
  checar("sem frmEditor (#cke_txaConteudo): a barra entra", !!f.doc.querySelector("#cke_txaConteudo .getSumarioButtom"));
  for (const k of [
    "getCitacaoDocumentoButtom",
    "getDadosProcessoButtom",
    "getPlataformAIButtom",
    "getReviewButton",
    "getCtrReviewButton",
    "getDitadoButton",
    "getCtrDitadoButton",
    "getNewStyleButton",
    "getTabelaColunasButtom",
    "getLinkSeiLoteButtom",
  ])
    checar(`desligado: sem ${k}`, !f.doc.querySelector(`.${k}`));

  const g = ck4ComBarras();
  // SEI 4+: o menu lateral no DOM (o gravado em optionsPro.isNewSEI e conferido abaixo)
  htmlEm(g.doc, g.doc.body, '<div id="divInfraSidebarMenu"><ul id="infraMenu"></ul></div>');
  g.win.localStorage = { getItem: (k: string) => (k === "seiSlim_editor" ? "1" : null) } as unknown as Storage;
  const cg = ctxDe(g.doc, g.win);
  igual("ambiente ligado (CK4 com frmEditor)", ambienteBarra(cg), { ...TUDO, estiloAvancadoEditor: true });
  const { f: f5 } = ck5ComBarra();
  htmlEm(f5.doc, f5.doc.body, '<div class="infra-editor__editor-completo"></div>');
  const a5 = ambienteBarra(ctxDe(f5.doc, f5.win));
  igual("ambiente CK5: versao 5 e frmEditor pelo .infra-editor__editor-completo", [a5.versao, a5.temFrmEditor], [5, true]);
  // legistica (decisao 3): Enumerar norma e a Ajuda so no CK4, em qualquer ambiente; no CK5 nunca
  for (const k of ["getLegisButtom", "helpLegisButtom"]) {
    const tem = (a: AmbienteBarra) => botoesDoGrupo("novoBloco", a).some((b) => b.classe === k);
    checar(`${k}: so com versao 4`, tem(TUDO) && tem(NADA) && !tem({ ...TUDO, versao: 5 }) && !tem({ ...NADA, versao: 5 }));
  }
}

async function verificarCliques(): Promise<void> {
  secao("nucleo/barra: cliques");
  const f = ck4ComBarras();
  const c = ctxDe(f.doc, f.win);
  montarBarra(c, TUDO);
  const chamadas: unknown[][] = [];
  f.win.getSumarioDocumento = (...a: unknown[]) => chamadas.push(["sumario", ...a]);
  f.win.changeFontSize = (...a: unknown[]) => chamadas.push(["fonte", ...a]);
  const sumario = f.doc.querySelector("#cke_txaEditor_1 .getSumarioButtom") as Element;
  const ev = clicar(f, sumario.querySelector("span.cke_button_label"));
  igual("clique chama window[acao](botao)", chamadas, [["sumario", sumario]]);
  checar("o <a href='#'> nao navega", ev.defaultPrevented);
  chamadas.length = 0;
  const maior = f.doc.querySelector("#cke_txaEditor_1 .getFontSizeUpButtom") as Element;
  clicar(f, maior);
  igual("clique com argumento: changeFontSize(botao, 'up')", chamadas, [["fonte", maior, "up"]]);
  chamadas.length = 0;
  maior.classList.add("cke_button_disabled");
  clicar(f, maior);
  igual("botao desativado: nao chama", chamadas.length, 0);
  clicar(f, f.doc.querySelector("#cke_txaEditor_2 .getSumarioButtom"));
  igual("botao no grupo desativado (somente leitura): nao chama", chamadas.length, 0);
  let lancou = false;
  try {
    clicar(f, f.doc.querySelector("#cke_txaEditor_1 .getQrCodeButtom"));
  } catch {
    lancou = true;
  }
  checar("global ausente: nao lanca", !lancou);

  const postados: unknown[][] = [];
  f.win.top = { postMessage: (...a: unknown[]) => postados.push(a) } as unknown as Window;
  clicar(f, f.doc.querySelector("#cke_txaEditor_1 .getPlataformAIButtom"));
  igual("agente: postMessage({__seiProAgente:'abrir'}) no topo", postados, [[{ __seiProAgente: "abrir" }, "*"]]);
  const abertos: unknown[][] = [];
  f.win.open = ((...a: unknown[]) => abertos.push(a)) as unknown as Window["open"];
  const evAjuda = clicar(f, f.doc.querySelector("#cke_txaEditor_1 .helpLegisButtom"));
  c.paginas = "https://paginas.exemplo";
  clicar(f, f.doc.querySelector("#cke_txaEditor_1 .helpLegisButtom"));
  igual("ajuda da legistica: nova aba (seipro.app ou a pagina do manifest)", abertos, [
    ["https://seipro.app/pages/LEGISTICA.html", "_blank"],
    ["https://paginas.exemplo/pages/LEGISTICA.html", "_blank"],
  ]);
  checar("ajuda da legistica: cancela a navegacao", evAjuda.defaultPrevented);
  // como no legado, a Ajuda abre sempre, mesmo na barra da secao somente leitura (so le, nao escreve no documento)
  abertos.length = 0;
  const ajudaLeitura = f.doc.querySelector("#cke_txaEditor_2 .helpLegisButtom") as Element;
  const evAjudaLeitura = clicar(f, ajudaLeitura);
  igual("ajuda da legistica na secao somente leitura: abre mesmo assim", abertos, [
    ["https://paginas.exemplo/pages/LEGISTICA.html", "_blank"],
  ]);
  checar("...e cancela a navegacao", evAjudaLeitura.defaultPrevented);
  abertos.length = 0;
  ajudaLeitura.classList.add("cke_button_disabled");
  clicar(f, ajudaLeitura);
  igual("ajuda da legistica com cke_button_disabled no proprio botao: abre", abertos.length, 1);

  // uma delegacao so: montar de novo e a tarja nao dobram o clique
  montarBarra(c, TUDO);
  adicionarBotaoTarja(c);
  chamadas.length = 0;
  clicar(f, sumario);
  igual("uma delegacao so (um clique, uma chamada)", chamadas.length, 1);

  // combo do CK4 (Estilos): tema escuro no painel so com o modo escuro
  const painel = f.doc.createElement("iframe");
  painel.className = "cke_panel_frame";
  const { doc: docPainel } = criarCk4({ secoes: [] });
  Object.defineProperty(painel, "contentDocument", { value: docPainel });
  f.doc.body.append(painel);
  const temEstilo = () => !!docPainel.querySelector('style[data-style="seipro"]');
  const esperar = () => new Promise((r) => setTimeout(r, 5));
  f.win.localStorage = { getItem: () => null } as unknown as Storage;
  clicar(f, f.doc.querySelector("#cke_txaEditor_1 .cke_combo_text"));
  await esperar();
  checar("combo sem modo escuro: painel intocado", !temEstilo());
  f.win.localStorage = { getItem: (k: string) => (k === "darkModePro" ? "1" : null) } as unknown as Storage;
  clicar(f, f.doc.querySelector("#cke_txaEditor_1 .cke_combo_text"));
  await esperar();
  checar("combo com modo escuro: tema escuro no painel", temEstilo());

  // CK5: mesma delegacao
  const { f: f5 } = ck5ComBarra();
  const c5 = ctxDe(f5.doc, f5.win);
  montarBarra(c5, { ...TUDO, versao: 5 });
  const chamadas5: unknown[] = [];
  f5.win.setAlignText = (...a: unknown[]) => chamadas5.push(a);
  const esquerda = f5.doc.querySelector(".getAlignLeftButtom") as Element;
  clicar(f5, esquerda.querySelector("i"));
  igual("CK5: clique no icone chama setAlignText(botao, 'left')", chamadas5, [[esquerda, "left"]]);
}

function verificarEstados(): void {
  secao("nucleo/barra: estados");
  const f = ck4ComBarras();
  const c = ctxDe(f.doc, f.win);
  montarBarra(c, TUDO);
  const ed = f.instancia("txaEditor_1");
  const des = (k: string) => f.doc.querySelector(`#cke_txaEditor_1 .${k}`)?.classList.contains("cke_button_disabled");
  f.selecionar("txaEditor_1", { elemento: ed.corpo.querySelector("td p") });
  atualizarEstados(c, ed);
  igual("cursor na tabela: estilo de tabela ativo", des("getTablestylesButtom"), false);
  f.selecionar("txaEditor_1", { elemento: ed.corpo.querySelector("p") });
  atualizarEstados(c, ed);
  igual("cursor fora da tabela: estilo de tabela desativado", des("getTablestylesButtom"), true);
  igual(
    "sem selecao: fonte e primeira letra desativados",
    [des("getFontSizeUpButtom"), des("getFontSizeDownButtom"), des("getCapLetterButtom")],
    [true, true, true],
  );
  f.selecionar("txaEditor_1", { elemento: ed.corpo.querySelector("p"), texto: "tex" });
  atualizarEstados(c, ed);
  igual(
    "com selecao: fonte e primeira letra ativos",
    [des("getFontSizeUpButtom"), des("getFontSizeDownButtom"), des("getCapLetterButtom")],
    [false, false, false],
  );
  igual("sem limite de host: citacao e dados ativos", [des("getCitacaoDocumentoButtom"), des("getDadosProcessoButtom")], [false, false]);
  // o `checkHostLimit` proprio: "SEI Pro" num host de fabrica
  c.nome = "SEI Pro";
  (f.win as unknown as { location: unknown }).location = { host: "sei.sp.gov.br" };
  definirArmazem(f.win);
  atualizarEstados(c, ed);
  igual("limite do host: citacao e dados desativados", [des("getCitacaoDocumentoButtom"), des("getDadosProcessoButtom")], [true, true]);

  const { f: f5 } = ck5ComBarra();
  const c5 = ctxDe(f5.doc, f5.win);
  montarBarra(c5, { ...TUDO, versao: 5 });
  atualizarEstados(c5, f5.instancia());
  checar("CK5: estados intocados (o legado nao os mudava)", !f5.doc.querySelector(".cke_button_disabled"));
}

function verificarTarja(): void {
  secao("nucleo/barra: tarja de sigilo (CK4)");
  const f = ck4ComBarras();
  const c = ctxDe(f.doc, f.win);
  montarBarra(c, TUDO);
  adicionarBotaoTarja(c);
  adicionarBotaoTarja(c);
  igual(
    "tarja logo depois da marca de sigilo, uma vez",
    classes(irmaosDepois(f.doc.querySelector("#cke_txaEditor_1 .getMarkSigiloButton"), 1)),
    ["getTarjaSigiloButton"],
  );
  igual("tarja so na secao editavel", f.doc.querySelectorAll(".getTarjaSigiloButton").length, 1);
  const tarja = f.doc.querySelector(".getTarjaSigiloButton");
  igual(
    "tarja: icone e dica",
    [tarja?.querySelector("span")?.getAttribute("style"), tarja?.getAttribute("data-spro-tip")],
    [`background: url('${BASE}icons/menu/tarjasigilo.png')`, "Adicionar tarja de sigilo no texto"],
  );
  const chamadas: unknown[] = [];
  f.win.getTarjaSigilo = (b: unknown) => chamadas.push(b);
  clicar(f, tarja);
  igual("tarja: clique chama getTarjaSigilo(botao)", chamadas, [tarja]);
  const { f: f5 } = ck5ComBarra();
  const c5 = ctxDe(f5.doc, f5.win);
  montarBarra(c5, { ...TUDO, versao: 5 });
  adicionarBotaoTarja(c5);
  checar("CK5: sem tarja", !f5.doc.querySelector(".getTarjaSigiloButton"));
}

/** Relogio falso na janela: `setTimeout` so enfileira; `passo()` roda a proxima tentativa (sem dormir). */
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

function verificarBoot(): void {
  secao("nucleo/barra: boot");
  const { f } = ck5ComBarra();
  f.win.restrictConfigValue = () => true;
  const c5 = ctxDe(f.doc, f.win);
  iniciarNucleo(c5);
  checar("CK5: barra e sei-functions-pro presentes: a barra entra no boot", !!f.doc.querySelector(".ck-toolbar__items .getSumarioButtom"));

  // CK4: a barra so chega depois; o boot tenta de novo a cada 500 ms
  const g = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Corpo do Texto", html: "<p>x</p>" }] });
  g.win.restrictConfigValue = () => true;
  const caixa = g.doc.querySelector("span.cke_toolbox") as Element;
  caixa.remove();
  const rg = relogio(g.win);
  iniciarNucleo(ctxDe(g.doc, g.win));
  rg.passo();
  checar("CK4: sem barra, nada ainda", !g.doc.querySelector(".cke_buttonPro"));
  g.doc.querySelector("#cke_txaEditor_1")?.append(caixa);
  // na fila tambem entram a 2a passada do reparo do Salvar (3 s, dos inicializadores do boot) e o arrasto de imagem (1 s)
  while (rg.passo());
  checar("CK4: a barra entra quando aparece", !!g.doc.querySelector("#cke_txaEditor_1 .getSumarioButtom"));
  igual(
    "CK4: novas tentativas a cada 500 ms",
    rg.intervalos.filter((ms) => ms !== 3000 && ms !== 1000),
    [500, 500],
  );

  // o sei-functions-pro.js chega depois da barra: a IA e o Estilo Avancado (que dependem dele) entram
  secao("nucleo/barra: boot espera o sei-functions-pro.js");
  const { f: e } = ck5ComBarra();
  const re = relogio(e.win);
  const ce = ctxDe(e.doc, e.win);
  montarBarraQuandoPronta(ce, 5, 1);
  re.passo();
  re.passo();
  checar("barra presente, legado ausente: ainda nada", !e.doc.querySelector(".cke_buttonPro"));
  e.win.restrictConfigValue = (n: string) => n === "ferramentasia";
  definirArmazem(e.win, {}, { isNewSEI: true });
  re.passo();
  checar("legado chegou na 3a tentativa: botao do agente de IA presente", !!e.doc.querySelector(".getPlataformAIButtom"));
  checar("legado chegou: botao do Estilo Avancado presente", !!e.doc.querySelector(".getNewStyleButton"));
  igual("legado chegou: nenhuma tentativa a mais", re.pendentes(), 0);

  const { f: d } = ck5ComBarra();
  const rd = relogio(d.win);
  montarBarraQuandoPronta(ctxDe(d.doc, d.win), 2, 1);
  while (rd.passo());
  checar("tentativas esgotadas sem o legado, com a barra: monta assim mesmo", !!d.doc.querySelector(".getSumarioButtom"));
  checar("...com o ambiente das opcoes proprias (agente de IA ligado por padrao)", !!d.doc.querySelector(".getPlataformAIButtom"));

  const semBarra = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Corpo do Texto", html: "<p>x</p>" }] });
  semBarra.doc.querySelector("span.cke_toolbox")?.remove();
  const rs = relogio(semBarra.win);
  montarBarraQuandoPronta(ctxDe(semBarra.doc, semBarra.win), 2, 1);
  while (rs.passo());
  checar("tentativas esgotadas sem a barra: nada", !semBarra.doc.querySelector(".cke_buttonPro"));

  // quandoPronto: desiste depois das tentativas; chama uma vez quando fica pronto
  const h = criarCk4({ secoes: [] });
  const rh = relogio(h.win);
  const ch = ctxDe(h.doc, h.win);
  let chamou = 0;
  let desistiu = 0;
  quandoPronto(
    ch,
    () => false,
    () => chamou++,
    2,
    1,
    () => desistiu++,
  );
  while (rh.passo());
  igual("quandoPronto nunca pronto: sem chamar, desiste uma vez", [chamou, desistiu], [0, 1]);
  let pronto = false;
  quandoPronto(
    ch,
    () => pronto,
    () => chamou++,
    3,
    1,
  );
  rh.passo();
  pronto = true;
  rh.passo();
  igual("quandoPronto: pronto antes de acabarem as tentativas, chama uma vez", [chamou, rh.pendentes()], [1, 0]);
}

export async function verificarNucleoBarra(): Promise<void> {
  verificarParidade();
  verificarCk5();
  verificarCk4();
  verificarCondicoes();
  await verificarCliques();
  verificarEstados();
  verificarTarja();
  verificarBoot();
}
