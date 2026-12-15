import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { criarAdaptador } from "../../src/adaptador";
import {
  aplicarEstilo,
  CSS,
  calcularPosicao,
  criarMiniBarra,
  estadoDoComando,
  estilosDaSelecao,
  recurso as mini,
} from "../../src/recursos/mini-toolbar";
import type { Contexto } from "../../src/recursos/tipos";
import { CHAVE_USO } from "../../src/util/estilos-frequentes";
import { type CasoEditor, criarCk4, criarCk5, type FalsoCk4, type FalsoCk5, nosDoisEditores, primeiroP } from "../falsos";
import { checar, igual, secao } from "../util";

// biome-ignore lint/suspicious/noExplicitAny: os falsos do CKEditor sao dinamicos
type Qualquer = any;

/** `localStorage` em memoria (o linkedom nao tem). */
export function armazemFalso(inicial: Record<string, string> = {}): Storage {
  const m = new Map(Object.entries(inicial));
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, String(v)),
    removeItem: (k: string) => void m.delete(k),
    clear: () => m.clear(),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  } as Storage;
}

function ctxDe(c: { win: Window; doc: Document }, opcoes: Record<string, boolean> = { minibarraeditor: true }): Contexto {
  (c.win as Qualquer).localStorage = (c.win as Qualquer).localStorage ?? armazemFalso();
  return {
    adaptador: criarAdaptador(c.win),
    doc: c.doc,
    win: c.win,
    base: "",
    checkOpcao: () => true,
    verifyOpcao: (n) => opcoes[n] ?? false,
  };
}

const CATALOGO = ["Texto_Justificado", "Texto_Centralizado", "Item_Nivel1", "Citacao"];

/** CK5 com comandos (`commands.get`), plugin de Estilo do SEI e `execute` que liga o valor do comando. */
function prepararCk5(f: FalsoCk5, cmds: Record<string, { isEnabled: boolean; value?: unknown }>, aplicaEstilo = true): Qualquer {
  const inst = f.instancia() as Qualquer;
  const mapa = new Map(Object.entries(cmds).map(([n, d]) => [n, { ...d, on() {} }]));
  inst.commands = { get: (n: string) => mapa.get(n) };
  inst.plugins = {
    has: (n: string) => n === "EstiloEditing",
    get: () => ({ getEstilosPermitidos: () => CATALOGO.map((nome) => ({ nome })) }),
  };
  inst.execute = (n: string, arg?: unknown) => {
    inst.executados.push([n, arg]);
    const cmd = mapa.get(n) as Qualquer;
    if (n === "estilo" && cmd?.isEnabled && aplicaEstilo) cmd.value = arg;
    if (n === "bold" && cmd) cmd.value = !cmd.value;
  };
  return inst;
}

/** CK4 com `getCommand` (estado 0 desabilitado, 1 ligado, 2 desligado), `stylesSet` e o botao nativo de cor. */
function prepararCk4(f: FalsoCk4, estados: Record<string, number>): Qualquer {
  const inst = f.instancia("txaEditor_1") as Qualquer;
  for (const [n, st] of Object.entries(estados)) inst.comandosMenu.set(n, { state: st, exec: () => true });
  inst.getStylesSet = (cb: (d: unknown) => void) => cb(CATALOGO.map((n) => ({ name: n, element: "p", attributes: { class: n } })));
  inst.ui = { items: { TextColor: {} }, get: () => null };
  // applyStyle de um estilo de bloco: troca a classe do paragrafo do cursor
  inst.applyStyle = (st: Qualquer) => {
    inst.estilos.push(st);
    const cls = st?.def?.attributes?.class;
    if (cls) inst.selecao.elemento?.closest("p")?.setAttribute("class", cls);
  };
  return inst;
}

const RECT = { left: 300, top: 300, bottom: 320, width: 100, height: 20 };
const botoes = (el: HTMLElement | null) => [...(el?.querySelectorAll("button") ?? [])] as HTMLButtonElement[];
const porComando = (el: HTMLElement | null, cmd: string) => el?.querySelector(`button[data-comando="${cmd}"]`) as HTMLButtonElement;
const clicar = (b: Element) =>
  b.dispatchEvent(new (b.ownerDocument.defaultView as Qualquer).Event("click", { bubbles: true, cancelable: true }));

export async function verificarMiniToolbar(): Promise<void> {
  secao("recurso mini-toolbar (PR #205)");

  igual("contrato: sem globais; id do legado", [Object.keys(mini.globais({} as Contexto)), mini.id], [[], "mini-toolbar"]);

  // posicao
  igual("posicao: acima e centralizada na selecao", calcularPosicao(RECT, 260, 70, 1200, 800), { left: 220, top: 220 });
  igual("posicao: sem espaco acima, vai para baixo", calcularPosicao({ ...RECT, top: 20, bottom: 40 }, 260, 70, 1200, 800), {
    left: 220,
    top: 50,
  });
  igual(
    "posicao: nunca sai pela direita nem pela esquerda",
    [
      calcularPosicao({ ...RECT, left: 1150 }, 260, 70, 1200, 800).left,
      calcularPosicao({ ...RECT, left: 0, width: 10 }, 260, 70, 1200, 800).left,
    ],
    [932, 8],
  );

  checar(
    "z-index logo abaixo dos baloes do CK5 (--ck-z-panel), nao o topo absoluto do PR",
    CSS.includes("z-index: calc(var(--ck-z-panel, 1000) - 1)") && !/2147483/.test(CSS),
  );
  checar("tema: tokens --spro-* e regra do escuro", CSS.includes("var(--spro-fundo") && CSS.includes('[data-spro-tema="escuro"]'));
  const fonte = readFileSync(fileURLToPath(new URL("../../src/recursos/mini-toolbar.ts", import.meta.url)), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, ""); // so o codigo (os comentarios citam o que foi evitado)
  checar(
    "DOM seguro: sem innerHTML/outerHTML/insertAdjacentHTML, sem onclick inline e sem MutationObserver",
    !/innerHTML|outerHTML|insertAdjacentHTML|onclick=|MutationObserver/.test(fonte),
  );

  await nosDoisEditores("mini-toolbar: opcao desligada (padrao) nao liga nada", (c) => {
    const ctx = ctxDe(c, {});
    mini.iniciar?.(ctx);
    checar(
      "sem minibarraeditor: nenhuma barra registrada",
      (c.win as Qualquer).__sproMiniBarra === undefined && !c.doc.getElementById("spro-mini-toolbar"),
    );
  });

  // ---------------------------------------------------------------- CK5
  {
    const f = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>texto</p>", principal: true }] });
    const inst = prepararCk5(f, {
      bold: { isEnabled: true, value: false },
      italic: { isEnabled: false },
      underline: { isEnabled: true, value: true },
      numberedList: { isEnabled: true },
      bulletedList: { isEnabled: true },
      indent: { isEnabled: false },
      outdent: { isEnabled: true },
      fontColor: { isEnabled: true },
      estilo: { isEnabled: true, value: "Texto_Justificado" },
    });
    const ctx = ctxDe(f);
    const mb = criarMiniBarra(ctx);
    mb.mostrar(inst, RECT);
    const el = mb.elemento;
    checar("CK5: barra visivel no corpo da pagina", !!el && el.parentElement === f.doc.body && el.classList.contains("spro-mb-visivel"));
    igual(
      "CK5: botoes habilitados/ativos conforme commands.get(c).isEnabled/value; comando ausente (strike) nao entra",
      ["bold", "italic", "underline", "indent", "outdent"].map((k) => [
        k,
        !porComando(el, k).disabled,
        porComando(el, k).classList.contains("is-active"),
      ]),
      [
        ["bold", true, false],
        ["italic", false, false],
        ["underline", true, true],
        ["indent", false, false],
        ["outdent", true, false],
      ],
    );
    igual(
      "CK5: cor do texto habilitada, cor de fundo (sem comando) desabilitada; alinhar sem setAlignText desabilitado",
      ["Cor do texto", "Cor de fundo", "Alinhar texto"].map((t) => botoes(el).find((b) => b.title === t)?.disabled),
      [false, true, true],
    );
    const ev = new (f.doc.defaultView as Qualquer).Event("mousedown", { bubbles: true, cancelable: true });
    porComando(el, "bold").dispatchEvent(ev);
    checar("mousedown nos botoes nao tira a selecao (preventDefault)", ev.defaultPrevented);
    clicar(porComando(el, "bold"));
    clicar(porComando(el, "italic")); // desabilitado: nada
    clicar(porComando(el, "numberedList"));
    igual("CK5: executa pelo nome do CK5 e so o que esta habilitado", inst.executados, [
      ["bold", undefined],
      ["numberedList", undefined],
    ]);
    checar("CK5: estado reavaliado depois do clique (negrito ligado)", porComando(el, "bold").classList.contains("is-active"));

    // estilo
    igual("CK5: estilos do catalogo da raiz e o atual pelo comando estilo", estilosDaSelecao(ctx, inst), {
      nomes: CATALOGO,
      atual: "Texto_Justificado",
      habilitado: true,
    });
    checar("CK5: rotulo mostra o estilo atual", el?.querySelector(".spro-mb-estilo-txt")?.textContent === "Texto_Justificado");
    inst.executados.length = 0;
    const botaoEstilo = el?.querySelector(".spro-mb-estilo") as HTMLButtonElement;
    clicar(botaoEstilo);
    const itens = [...(el?.querySelectorAll(".spro-mb-item-estilo") ?? [])];
    igual(
      "CK5: lista do popover na ordem do catalogo + variantes t8/t10, sem titulos (estilosfrequentes desligada)",
      [itens.map((i) => i.textContent), el?.querySelectorAll(".spro-mb-grupo-titulo").length],
      [[...CATALOGO, "Texto_Justificado_t8", "Texto_Justificado_t10", "Texto_Centralizado_t8", "Texto_Centralizado_t10"], 0],
    );
    clicar(itens[2] as Element);
    igual("CK5: comando estilo recebe o NOME (nao { value })", inst.executados, [["estilo", "Item_Nivel1"]]);
    checar(
      "CK5: aplicou -> rotulo atualizado e popover fechado",
      el?.querySelector(".spro-mb-estilo-txt")?.textContent === "Item_Nivel1" && !el?.querySelector(".spro-mb-popover"),
    );
    igual("CK5: a mini barra nao conta uso (quem conta e o comando, no styles-frequentes)", ctx.win.localStorage.getItem(CHAVE_USO), null);
    const btnTam = el?.querySelector(".spro-mb-tam") as HTMLButtonElement | null;
    checar("CK5: mini barra possui seletor direto de tamanho (pt)", !!btnTam);
    if (btnTam) {
      clicar(btnTam);
      const pts = [...(el?.querySelectorAll(".spro-mb-tam-item") ?? [])].map((b) => b.textContent);
      igual("CK5: popover de tamanho oferece 8pt a 18pt", pts, ["8pt", "9pt", "10pt", "11pt", "12pt", "14pt", "16pt", "18pt"]);
      clicar(el?.querySelector(".spro-mb-tam-item") as Element);
    }

    // nao aplicou: rotulo nao muda
    const f2 = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>texto</p>", principal: true }] });
    const inst2 = prepararCk5(f2, { estilo: { isEnabled: true, value: "Citacao" } }, false);
    const ctx2 = ctxDe(f2);
    checar("CK5: estilo que nao ficou aplicado devolve false", aplicarEstilo(ctx2, inst2, "Item_Nivel1") === false);
    (inst2.commands.get("estilo") as Qualquer).isEnabled = false;
    inst2.executados.length = 0;
    checar(
      "CK5: comando estilo desabilitado: nem executa",
      aplicarEstilo(ctx2, inst2, "Item_Nivel1") === false && inst2.executados.length === 0,
    );
    const mb2 = criarMiniBarra(ctx2);
    mb2.mostrar(inst2, RECT);
    checar(
      "CK5: comando estilo desabilitado desabilita o seletor",
      (mb2.elemento?.querySelector(".spro-mb-estilo") as HTMLButtonElement | null)?.disabled === true,
    );

    // CK5 generico (plugin Style): { styleName }
    const f3 = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>texto</p>", principal: true }] });
    const inst3 = f3.instancia() as Qualquer;
    const generico = { isEnabled: true, value: [] as string[], on() {} };
    inst3.commands = { get: (n: string) => (n === "style" ? generico : undefined) };
    inst3.config = { get: (k: string) => (k === "style.definitions" ? [{ name: "Destaque" }] : undefined) };
    inst3.execute = (n: string, a: Qualquer) => {
      inst3.executados.push([n, a]);
      generico.value = [a.styleName];
    };
    checar(
      "CK5 generico: comando style recebe { styleName }",
      aplicarEstilo(ctxDe(f3), inst3, "Destaque") && JSON.stringify(inst3.executados) === '[["style",{"styleName":"Destaque"}]]',
    );

    // avaliacao da selecao: somente leitura e selecao vazia
    const p = primeiroP({ versao: 5, doc: f.doc, win: f.win, ed: f } as CasoEditor);
    const selecionar = (ancora: Node, texto = "texto") => {
      (f.win as Qualquer).getSelection = () => ({
        rangeCount: 1,
        isCollapsed: false,
        anchorNode: ancora,
        toString: () => texto,
        getRangeAt: () => ({ getBoundingClientRect: () => RECT }),
      });
    };
    mb.ocultar();
    selecionar(p);
    mb.avaliar(f.doc);
    checar("CK5: selecao com texto na secao editavel mostra a barra", mb.visivel);
    selecionar(p, "   ");
    mb.avaliar(f.doc);
    checar("CK5: selecao so com espacos oculta", !mb.visivel);
    f.elemento("main").classList.add("ck-read-only");
    selecionar(p);
    mb.avaliar(f.doc);
    checar("CK5: secao .ck-read-only nao mostra a barra", !mb.visivel);
    f.elemento("main").classList.replace("ck-read-only", "infra-editor__readonly");
    mb.avaliar(f.doc);
    checar("CK5: secao .infra-editor__readonly nao mostra a barra", !mb.visivel);
    f.elemento("main").classList.remove("infra-editor__readonly");
    const fora = f.doc.createElement("div");
    f.doc.body.append(fora);
    selecionar(fora);
    mb.avaliar(f.doc);
    checar("CK5: selecao fora do editor nao mostra a barra", !mb.visivel);

    // raiz somenteLeitura pelo INFRA_EDITOR_CONFIG
    const f4 = criarCk5({ secoes: [{ raiz: "cab", label: "Cabecalho", html: "<p>cab</p>", somenteLeitura: true }] });
    prepararCk5(f4, { bold: { isEnabled: true } });
    const mb4 = criarMiniBarra(ctxDe(f4));
    const p4 = f4.elemento("cab").querySelector("p") as Element;
    (f4.win as Qualquer).getSelection = () => ({
      rangeCount: 1,
      isCollapsed: false,
      anchorNode: p4,
      toString: () => "cab",
      getRangeAt: () => ({ getBoundingClientRect: () => RECT }),
    });
    mb4.avaliar(f4.doc);
    checar("CK5: raiz somenteLeitura (INFRA_EDITOR_CONFIG) nao mostra a barra", !mb4.visivel);

    // Esc e clique fora, pelos eventos ligados no iniciar
    const f5 = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>texto</p>", principal: true }] });
    const inst5 = prepararCk5(f5, { bold: { isEnabled: true } });
    mini.iniciar?.(ctxDe(f5));
    const mb5 = (f5.win as Qualquer).__sproMiniBarra;
    mb5.mostrar(inst5, RECT);
    const Ev = (f5.doc.defaultView as Qualquer).Event;
    const esc = new Ev("keyup", { bubbles: true });
    Object.defineProperty(esc, "key", { value: "Escape" });
    f5.doc.body.dispatchEvent(esc);
    checar("Esc fecha a barra", !mb5.visivel);
    mb5.mostrar(inst5, RECT);
    porComando(mb5.elemento, "bold").dispatchEvent(new Ev("mousedown", { bubbles: true, cancelable: true }));
    checar("mousedown na propria barra nao a fecha", mb5.visivel);
    f5.elemento("main").dispatchEvent(new Ev("mousedown", { bubbles: true, cancelable: true }));
    checar("mousedown fora da barra fecha", !mb5.visivel);
  }

  // ---------------------------------------------------------------- CK4
  {
    const f = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Corpo do Texto", html: '<p class="Texto_Justificado">texto</p>' }] });
    const inst = prepararCk4(f, { bold: 2, italic: 0, underline: 1, numberedlist: 2, bulletedlist: 2, indent: 2, outdent: 0 });
    const ctx = ctxDe(f, { minibarraeditor: true, estilosfrequentes: true });
    const p = inst.corpo.querySelector("p") as Element;
    f.selecionar("txaEditor_1", { elemento: p, texto: "texto" });
    f.focar("txaEditor_1");
    const mb = criarMiniBarra(ctx);
    mb.mostrar(inst, RECT);
    const el = mb.elemento;
    igual(
      "CK4: estado pelo getCommand(minusculas).state (0 desabilitado, 1 ligado)",
      ["bold", "italic", "underline", "numberedList", "outdent"].map((k) => [
        k,
        !porComando(el, k).disabled,
        porComando(el, k).classList.contains("is-active"),
      ]),
      [
        ["bold", true, false],
        ["italic", false, false],
        ["underline", true, true],
        ["numberedList", true, false],
        ["outdent", false, false],
      ],
    );
    clicar(porComando(el, "numberedList"));
    clicar(porComando(el, "bulletedList"));
    clicar(porComando(el, "italic"));
    igual("CK4: listas viram numberedlist/bulletedlist; desabilitado nao executa", inst.comandos, [
      ["numberedlist", undefined],
      ["bulletedlist", undefined],
    ]);
    igual(
      "CK4: cor do texto (botao TextColor existe) sim, cor de fundo (sem BGColor) nao",
      ["Cor do texto", "Cor de fundo"].map((t) => botoes(el).find((b) => b.title === t)?.disabled),
      [false, true],
    );

    igual("CK4: estilos do stylesSet; atual pela classe do paragrafo", estilosDaSelecao(ctx, inst), {
      nomes: CATALOGO,
      atual: "Texto_Justificado",
      habilitado: true,
    });
    checar(
      "CK4: aplicar estilo pelo applyStyle da definicao",
      aplicarEstilo(ctx, inst, "Citacao") && p.getAttribute("class") === "Citacao",
    );
    igual(
      "CK4: conta UM uso (o combo nativo nao participa)",
      JSON.parse(ctx.win.localStorage.getItem(CHAVE_USO) ?? "{}").Citacao?.count,
      1,
    );
    clicar(el?.querySelector(".spro-mb-estilo") as Element);
    igual(
      "CK4: com estilosfrequentes e uso, 'Mais usados' no topo e o resto na ordem do catalogo + variantes t8/t10",
      [...(el?.querySelectorAll(".spro-mb-grupo-titulo, .spro-mb-item-estilo") ?? [])].map((i) => i.textContent),
      [
        "Mais usados",
        "Citacao",
        "Demais estilos",
        "Texto_Justificado",
        "Texto_Centralizado",
        "Item_Nivel1",
        "Texto_Justificado_t8",
        "Texto_Justificado_t10",
        "Texto_Centralizado_t8",
        "Texto_Centralizado_t10",
      ],
    );

    // somente leitura
    const fRo = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Cabecalho", html: "<p>cab</p>", somenteLeitura: true }] });
    prepararCk4(fRo, { bold: 2 });
    const instRo = fRo.instancia("txaEditor_1") as Qualquer;
    const pRo = instRo.corpo.querySelector("p") as Element;
    const docRo = instRo.corpo.ownerDocument as Qualquer;
    docRo.getSelection = () => ({
      rangeCount: 1,
      isCollapsed: false,
      anchorNode: pRo,
      toString: () => "cab",
      getRangeAt: () => ({ getBoundingClientRect: () => RECT }),
    });
    const mbRo = criarMiniBarra(ctxDe(fRo));
    mbRo.avaliar(docRo);
    checar("CK4: secao readOnly nao mostra a barra", !mbRo.visivel);
    checar(
      "CK4: readOnly desabilita os comandos",
      !estadoDoComando(4, instRo, "bold").habilitado && aplicarEstilo(ctxDe(fRo), instRo, "Citacao") === false,
    );

    const docIf = inst.corpo.ownerDocument as Qualquer;
    docIf.getSelection = () => ({
      rangeCount: 1,
      isCollapsed: false,
      anchorNode: p,
      toString: () => "texto",
      getRangeAt: () => ({ getBoundingClientRect: () => RECT }),
    });
    mb.ocultar();
    mb.avaliar(docIf);
    checar("CK4: selecao no iframe da secao editavel mostra a barra na pagina", mb.visivel && mb.elemento?.ownerDocument === f.doc);
  }

  // ------------------------------------------- rotulo acompanha mudancas sem evento de mouse/teclado (desfazer)
  secao("mini barra: rotulo e botoes acompanham o editor (desfazer com a barra aberta)");
  const tique = () => new Promise((r) => setTimeout(r, 5));
  {
    const f = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Corpo do Texto", html: '<p class="Texto_Justificado">texto</p>' }] });
    const inst = prepararCk4(f, { bold: 2, italic: 2, underline: 2, numberedlist: 2, bulletedlist: 2, indent: 2, outdent: 0 });
    const p = inst.corpo.querySelector("p") as Element;
    f.selecionar("txaEditor_1", { elemento: p, texto: "texto" });
    f.focar("txaEditor_1");
    const mb = criarMiniBarra(ctxDe(f));
    mb.mostrar(inst, RECT);
    const rotulo = () => mb.elemento?.querySelector(".spro-mb-estilo-txt")?.textContent;
    checar("CK4: rotulo inicial", rotulo() === "Texto_Justificado");
    // o desfazer devolve a classe anterior e o CK4 dispara `change`, sem mouseup/keyup
    p.setAttribute("class", "Citacao");
    inst.comandosMenu.set("bold", { state: 1, exec: () => true });
    inst.fire("change");
    await tique();
    checar("CK4: depois do desfazer o rotulo mostra o estilo que voltou", rotulo() === "Citacao");
    checar("CK4: e os botoes tambem (negrito ligado)", porComando(mb.elemento, "bold").classList.contains("is-active"));
    checar("CK4: a barra continua aberta no mesmo lugar", mb.visivel);
    mb.ocultar();
    p.setAttribute("class", "Item_Nivel1");
    inst.fire("change");
    await tique();
    checar("CK4: barra fechada nao e atualizada (sem custo a cada tecla)", rotulo() === "Citacao");
    mb.mostrar(inst, RECT);
    inst.fire("change");
    await tique();
    igual("CK4: reabrir nao liga o ouvinte de novo (um so por instancia)", (inst.escutas.get("change") ?? []).length, 1);
  }
  {
    const f = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>texto</p>", principal: true }] });
    const inst = prepararCk5(f, { estilo: { isEnabled: true, value: "Texto_Justificado" }, bold: { isEnabled: true, value: false } });
    const ouvintes: Array<() => void> = [];
    inst.model.document.on = (n: string, fn: () => void) => {
      if (n === "change:data") ouvintes.push(fn);
    };
    const mb = criarMiniBarra(ctxDe(f));
    mb.mostrar(inst, RECT);
    const rotulo = () => mb.elemento?.querySelector(".spro-mb-estilo-txt")?.textContent;
    checar("CK5: rotulo inicial", rotulo() === "Texto_Justificado");
    (inst.commands.get("estilo") as Qualquer).value = "Citacao";
    for (const fn of ouvintes) fn();
    await tique();
    checar("CK5: depois do desfazer (change:data) o rotulo mostra o estilo que voltou", rotulo() === "Citacao");
    igual("CK5: um so ouvinte por instancia", ouvintes.length, 1);
    // editor sem o evento (falso sem model.document.on): mostrar nao quebra
    const f2 = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>texto</p>", principal: true }] });
    const inst2 = prepararCk5(f2, { estilo: { isEnabled: true, value: "Citacao" } });
    const mb2 = criarMiniBarra(ctxDe(f2));
    mb2.mostrar(inst2, RECT);
    checar("CK5: editor sem o evento de mudanca: a barra abre do mesmo jeito", mb2.visivel);
  }
}
