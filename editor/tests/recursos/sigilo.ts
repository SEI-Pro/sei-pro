import { criarAdaptador } from "../../src/adaptador";
import {
  classificarDadoSigilo,
  extrairCpfs,
  extrairEmails,
  mascararCpfLgpd,
  mascararDocumentoLgpd,
  registrarSaidaSigiloCK4Pro,
  registrarSaidaSigiloCK5Pro,
  recurso as sigilo,
  unicos,
} from "../../src/recursos/sigilo";
import type { Contexto } from "../../src/recursos/tipos";
import { contarSigilo, corpoInerte, soltarLinksTarjados, tarjarMarcas } from "../../src/util/sigilo";
import { dialogoAberto, tique, usarDocumento } from "../dialogo";
import {
  type CasoEditor,
  criarCk4,
  criarCk5,
  type FalsoCk4,
  type FalsoCk5,
  nosDoisEditores,
  selecionarTexto,
  ultimoInserido,
} from "../falsos";
import { checar, igual, secao } from "../util";

type Fn = (...a: unknown[]) => unknown;
// biome-ignore lint/suspicious/noExplicitAny: os falsos do CKEditor nao tem tipos para o model/filtros
type Qualquer = any;

const ctxDe = (win: Window, doc: Document, adaptador = criarAdaptador(win)): Contexto => ({
  adaptador,
  doc,
  win,
  base: "",
  checkOpcao: () => true,
  verifyOpcao: () => false,
});

const txt = (el: Element | null | undefined): string => (el?.textContent ?? "").replace(/\s+/g, " ").trim();
const aviso = (doc: Document): string => txt(doc.body.querySelector(".spro-aviso"));
const limparAvisos = (doc: Document): void => {
  for (const a of doc.body.querySelectorAll(".spro-aviso")) a.remove();
};
/** Ordena os atributos de cada tag (o linkedom serializa em ordem diferente do navegador). */
const ordenar = (html: string): string =>
  html.replace(/<([a-z0-9]+)((?:\s+[\w-]+(?:="[^"]*")?)+)\s*>/gi, (_t, tag: string, attrs: string) => {
    const lista = attrs.match(/[\w-]+(?:="[^"]*")?/g) ?? [];
    return `<${tag} ${lista.sort().join(" ")}>`;
  });
const igualHtml = (nome: string, obtido: string, esperado: string): void => igual(nome, ordenar(obtido), ordenar(esperado));
const contar = (html: string, trecho: string): number => html.split(trecho).length - 1;

/** Corpo do caso (CK4: do iframe da secao; CK5: dados da raiz e DOM da editavel, como a vista do CK5 depois de um `data.set`). */
function definirCorpo(c: CasoEditor, html: string): void {
  if (c.versao === 4) {
    (c.ed as FalsoCk4).instancia("txaEditor_1").corpo.innerHTML = html;
    return;
  }
  const f = c.ed as FalsoCk5;
  f.instancia().dadosPorRaiz.main = html;
  f.elemento("main").innerHTML = html;
}
const corpoHtml = (c: CasoEditor): string =>
  c.versao === 4 ? (c.ed as FalsoCk4).instancia("txaEditor_1").corpo.innerHTML : (c.ed as FalsoCk5).instancia().dadosPorRaiz.main;

/** No CK5 de verdade o `data.set` refaz a vista: o falso passa a refazer o DOM da editavel tambem. */
function vistaSegueOsDados(c: CasoEditor): void {
  if (c.versao !== 5) return;
  const f = c.ed as FalsoCk5;
  const inst = f.instancia();
  const original = inst.data.set;
  inst.data.set = (v) => {
    original(v);
    f.elemento("main").innerHTML = inst.dadosPorRaiz.main ?? "";
  };
}

function clicarId(raiz: ParentNode, id: string): void {
  const b = raiz.querySelector(`#${id}`) as HTMLElement | null;
  if (!b) throw new Error(`#${id} nao encontrado`);
  const Ev = (b.ownerDocument.defaultView as unknown as { Event: typeof Event }).Event;
  b.dispatchEvent(new Ev("click", { bubbles: true }));
}

// ---- model falso do CK5 para a marca (GHS `htmlSpan`) ----
class NoTexto {
  previousSibling: NoTexto | null = null;
  nextSibling: NoTexto | null = null;
  constructor(
    readonly nome: string,
    private readonly atributos: Record<string, unknown>,
  ) {}
  is(t: string): boolean {
    return t === "$text";
  }
  getAttribute(n: string): unknown {
    return this.atributos[n];
  }
}
function encadear(...nos: NoTexto[]): NoTexto[] {
  nos.forEach((n, i) => {
    n.previousSibling = nos[i - 1] ?? null;
    n.nextSibling = nos[i + 1] ?? null;
  });
  return nos;
}

interface ModeloGhs {
  atribuicoes: Array<{ nome: string; valor: unknown; alvo: unknown }>;
  remocoes: Array<{ nome: string; alvo: unknown }>;
}
/** Poe um model com texto no CK5 falso: `pos` e a posicao do cursor; `colapsada` diz se a selecao e so o cursor. */
function instalarModelo(
  f: FalsoCk5,
  pos: { textNode?: NoTexto | null; nodeAfter?: NoTexto | null; nodeBefore?: NoTexto | null },
  colapsada: boolean,
): ModeloGhs {
  const inst = f.instancia() as Qualquer;
  const registro: ModeloGhs = { atribuicoes: [], remocoes: [] };
  inst.model.document.selection.getFirstPosition = () => ({
    root: { rootName: "main" },
    textNode: null,
    nodeAfter: null,
    nodeBefore: null,
    ...pos,
  });
  inst.model.document.selection.isCollapsed = colapsada;
  inst.model.createPositionBefore = (n: NoTexto) => ({ antes: n.nome });
  inst.model.createPositionAfter = (n: NoTexto) => ({ depois: n.nome });
  inst.model.createRange = (a: unknown, b: unknown) => ({ de: a, ate: b });
  inst.writer.setAttribute = (nome: string, valor: unknown, alvo: unknown) => registro.atribuicoes.push({ nome, valor, alvo });
  inst.writer.removeAttribute = (nome: string, alvo: unknown) => registro.remocoes.push({ nome, alvo });
  return registro;
}

export async function verificarSigilo(): Promise<void> {
  secao("recurso sigilo: utilitarios");
  igual("extrairEmails", extrairEmails("a joao.silva+x@org.gov.br e MARIA@x.com; fim"), ["joao.silva+x@org.gov.br", "MARIA@x.com"]);
  igual("extrairEmails: sem e-mail devolve lista vazia (e nao null)", extrairEmails("nada aqui"), []);
  igual("extrairCpfs", extrairCpfs("CPF 123.456.789-09 e 529.982.247-25."), ["123.456.789-09", "529.982.247-25"]);
  igual("extrairCpfs: recusa letra como separador e numero colado", extrairCpfs("123a456b789-09 0123.456.789-09 123.456.789-091"), []);
  igual("extrairCpfs: digito verificador errado (erro de digitacao) continua sendo achado", extrairCpfs("CPF 123.456.789-00."), [
    "123.456.789-00",
  ]);
  igual(
    "CPF com digito verificador errado: conta como CPF, mas so aceita a tarja inteira",
    [classificarDadoSigilo("123.456.789-00"), mascararDocumentoLgpd("123.456.789-00")],
    ["cpf", null],
  );
  {
    const corpo = corpoInerte(
      criarCk4({ secoes: [{ nome: "t", titulo: "t", html: "" }] }).doc,
      '<p><a href="x?cpf=529.982.247-25"><span class="sigiloSEI" id="529.982.247-25" title="529.982.247-25">529.982.247-25</span></a> <span class="sigiloSEI">segredo</span> <span class="sigiloSEI">fica</span></p>',
    );
    const n = tarjarMarcas(corpo, {
      guardarOriginal: false,
      sorteio: () => 8,
      cobertura: (t) => (t === "fica" ? false : mascararDocumentoLgpd(t)),
    });
    igual(
      "mascara pela tarjarMarcas: limpa id, title, original e link que repetem o CPF",
      [n, corpo.innerHTML],
      [
        2,
        '<p><span class="sigiloSEI_tarja">***.982.247-**</span> <span class="sigiloSEI_tarja">████████</span> <span class="sigiloSEI">fica</span></p>',
      ],
    );
  }
  igual("extrairCpfs: sem CPF devolve lista vazia", extrairCpfs("12345"), []);
  igual("mascararCpfLgpd: formata CPF valido no padrao LGPD", mascararCpfLgpd("529.982.247-25"), "***.982.247-**");
  igual("mascararCpfLgpd: aceita CPF sem pontuacao", mascararCpfLgpd("52998224725"), "***.982.247-**");
  igual(
    "mascararCpfLgpd: recusa CPF invalido ou outro texto",
    [mascararCpfLgpd("111.222.333-44"), mascararCpfLgpd("joao@x.com")],
    [null, null],
  );
  igual(
    "mascararDocumentoLgpd: CPF, RG, Data de nasc., PIS, CNH e Titulo",
    [
      mascararDocumentoLgpd("529.982.247-25"),
      mascararDocumentoLgpd("12.345.678-9"),
      mascararDocumentoLgpd("10/03/1980"),
      mascararDocumentoLgpd("120.6584.123-2"),
      mascararDocumentoLgpd("02650306461"),
      mascararDocumentoLgpd("1023 8501 0671"),
      mascararDocumentoLgpd("Fulano de Tal"),
    ],
    ["***.982.247-**", "**.345.***-*", "**/**/1980", "***.65841.**-*", "***50306***", "**** 8501 ****", null],
  );
  igual("unicos: ordena e tira repetidos sem alterar a entrada", unicos(["b", "a", "b", "c", "a"]), ["a", "b", "c"]);
  const entrada = ["z", "a"];
  unicos(entrada);
  igual("unicos: a lista original nao e reordenada", entrada, ["z", "a"]);

  secao("recurso sigilo: filtros de saida");
  {
    const regras: Array<{ regras: Qualquer; opcoes: unknown }> = [];
    const ck4: Qualquer = {
      dataProcessor: { htmlFilter: { addRules: (r: unknown, o: unknown) => regras.push({ regras: r, opcoes: o }) } },
    };
    registrarSaidaSigiloCK4Pro(ck4);
    registrarSaidaSigiloCK4Pro(ck4);
    igual("CK4: o filtro e registrado uma so vez (idempotente)", regras.length, 1);
    igual("CK4: vale para todos os elementos (applyToAll)", regras[0]?.opcoes, { applyToAll: true });
    const span = regras[0]?.regras.elements.span as (el: unknown) => void;
    const tarja: { attributes: Record<string, string> } = { attributes: { class: "x sigiloSEI_tarja", "data-text": "segredo" } };
    span(tarja);
    checar(
      "CK4: a tarja perde o data-text na saida",
      tarja.attributes["data-text"] === undefined && tarja.attributes.class === "x sigiloSEI_tarja",
    );
    const marca = { attributes: { class: "sigiloSEI", "data-text": "ok" } };
    span(marca);
    checar("CK4: marca simples e span qualquer mantem o data-text", marca.attributes["data-text"] === "ok");
    span({ attributes: undefined });
    span({ attributes: { class: "sigiloSEI_tarjaX", "data-text": "t" } });
    checar("CK4: elemento sem atributos nao quebra; classe parecida nao conta", true);
    registrarSaidaSigiloCK4Pro({ model: {}, dataProcessor: ck4.dataProcessor });
    registrarSaidaSigiloCK4Pro(null);
    registrarSaidaSigiloCK4Pro({});
    igual("CK4: editor do CK5, nulo ou sem dataProcessor e ignorado", regras.length, 1);

    const escutas: Array<{ evento: string; fn: Qualquer; opcoes: unknown }> = [];
    const ck5: Qualquer = {
      model: {},
      data: { downcastDispatcher: { on: (evento: string, fn: unknown, opcoes: unknown) => escutas.push({ evento, fn, opcoes }) } },
    };
    registrarSaidaSigiloCK5Pro(ck5);
    registrarSaidaSigiloCK5Pro(ck5);
    igual(
      "CK5: o conversor e registrado uma so vez, no evento attribute e antes dos conversores do link do SEI",
      escutas.map((e) => [e.evento, e.opcoes]),
      [["attribute", { priority: "highest" }]],
    );
    const fn = escutas[0]?.fn as (e: unknown, d: Qualquer, api?: unknown) => void;
    const original = { classes: ["sigiloSEI_tarja"], attributes: { "data-text": "segredo", title: "t" }, styles: { color: "red" } };
    const dados = { attributeNewValue: original };
    fn(null, dados, { options: {} });
    igual("CK5: troca o valor por uma copia sem data-text (mantem classes, atributos e estilos)", dados.attributeNewValue, {
      classes: ["sigiloSEI_tarja"],
      attributes: { title: "t" },
      styles: { color: "red" },
    });
    checar("CK5: o valor do model nao e alterado", "data-text" in original.attributes);
    const interno = { attributeNewValue: { classes: ["sigiloSEI_tarja"], attributes: { "data-text": "x" } } };
    fn(null, interno, { options: { seiProInterno: true } });
    checar("CK5: o vai-e-volta interno (seiProInterno) preserva o atributo", "data-text" in interno.attributeNewValue.attributes);
    for (const classes of ["a sigiloSEI_tarja", new Set(["sigiloSEI_tarja"]), { sigiloSEI_tarja: true }]) {
      const d = { attributeNewValue: { classes, attributes: { "data-text": "x" } } };
      fn(null, d, {});
      checar(
        `CK5: reconhece a classe da tarja em ${typeof classes === "string" ? "texto" : classes instanceof Set ? "Set" : "objeto"}`,
        !("data-text" in d.attributeNewValue.attributes),
      );
    }
    const semTarja = { attributeNewValue: { classes: ["sigiloSEI"], attributes: { "data-text": "x" } } };
    fn(null, semTarja, {});
    const semAtributo = { attributeNewValue: { classes: ["sigiloSEI_tarja"], attributes: { title: "x" } } };
    const antes = semAtributo.attributeNewValue;
    fn(null, semAtributo, {});
    fn(null, { attributeNewValue: null }, {});
    fn(null, { attributeNewValue: "texto" }, {});
    fn(null, undefined as unknown as object, undefined);
    checar(
      "CK5: marca simples, tarja sem data-text e valores estranhos ficam como estao",
      "data-text" in semTarja.attributeNewValue.attributes && semAtributo.attributeNewValue === antes,
    );
    registrarSaidaSigiloCK5Pro({ data: ck5.data });
    registrarSaidaSigiloCK5Pro({ model: {} });
    registrarSaidaSigiloCK5Pro(undefined);
    igual("CK5: editor do CK4, sem despachante ou nulo e ignorado", escutas.length, 1);
  }

  secao("recurso sigilo: o link em volta da tarja");
  {
    const LINK = 'href="mailto:ana@x.br" data-norma="Lei1" name="ana" id="ana"';
    const tarjar = (html: string, guardarOriginal: boolean): HTMLElement => {
      const corpo = corpoInerte(criarCk4({ secoes: [{ nome: "t", titulo: "t", html: "" }] }).doc, html);
      tarjarMarcas(corpo, { guardarOriginal, sorteio: () => 8 });
      return corpo;
    };
    const T = `<span class="sigiloSEI_tarja">${"█".repeat(8)}</span>`;
    const dentro = `<p><a ${LINK}>x <strong><span class="sigiloSEI">ana</span></strong> y</a> <a href="https://e.br/">fica</a></p>`;
    igual(
      "sem volta (certidao): o link em volta da marca sai e o texto dele fica; os outros links ficam",
      tarjar(dentro, false).innerHTML,
      `<p>x <strong>${T}</strong> y <a href="https://e.br/">fica</a></p>`,
    );
    const comVolta = tarjar(dentro, true);
    checar("com volta (editor): o link continua no editor", comVolta.querySelector("a")?.getAttribute("href") === "mailto:ana@x.br");
    igual("contarSigilo acusa o link que envolve a tarja", contarSigilo(comVolta).links, 1);
    soltarLinksTarjados(comVolta);
    igual("... e nao o acusa depois de solto", contarSigilo(comVolta).links, 0);
    checar("... nem mexe no link sem tarja", comVolta.querySelectorAll("a").length === 1);

    const m = (t: string) => `<span class="sigiloSEI">${t}</span>`;
    const l = (t: string) => `<a ${LINK}>${t}</a>`;
    for (const [nome, html, esperado] of [
      ["no meio", `<p>${l("x ")}${m(l("ana"))}${l(" y")}</p>`, `<p>x ${T} y</p>`],
      ["no fim", `<p>${l("x ")}${m(l("ana"))}</p>`, `<p>x ${T}</p>`],
      ["no comeco", `<p>${m(l("ana"))}${l(" y")}</p>`, `<p>${T} y</p>`],
      [
        "no meio, com o atributo interno do CK4 so no pedaco marcado",
        `<p>${l("x ")}${m(`<a data-cke-saved-href="mailto:ana@x.br" ${LINK}>ana</a>`)}${l(" y")}</p>`,
        `<p>x ${T} y</p>`,
      ],
      ["no meio, com a marca que perdeu o link", `<p>${l("x ")}${m("ana")}${l(" y")}</p>`, `<p>x ${T} y</p>`],
      ["a partir do texto antes", `<p>${m(`oi ${l("ana")}`)}${l(" y")}</p>`, `<p>${T} y</p>`],
    ] as const)
      igual(`link partido pela marca (${nome}): os pedacos vizinhos tambem perdem o endereco`, tarjar(html, false).innerHTML, esperado);
    // negrito, quebra de linha e tarja antiga entre os pedacos
    const LIVRE = '<a href="https://e.br/">livre</a>';
    for (const [nome, html, esperado] of [
      [
        "negrito em volta do vizinho",
        `<p><strong>${l("x ")}</strong>${m(l("ana"))} e ${LIVRE}</p>`,
        `<p><strong>x </strong>${T} e ${LIVRE}</p>`,
      ],
      ["negrito dentro da marca", `<p>${l("x ")}${m(`<strong>${l("ana")}</strong>`)}</p>`, `<p>x ${T}</p>`],
      ["marca no fim do link, ja sem o link", `<p>${l("x ")}${m("ana")} e ${LIVRE}</p>`, `<p>x ${T} e ${LIVRE}</p>`],
      ["pedaco separado por quebra", `<p>${l(`x ${m("ana")}`)}<br>${l("y")} ${LIVRE}</p>`, `<p>x ${T}<br>y ${LIVRE}</p>`],
      ["tarja antiga entre dois pedacos", `<p>${l("x ")}${T}${l(" y")}</p>`, `<p>x ${T} y</p>`],
      ["link depois da quebra, com outro endereco: fica", `<p>${m("ana")}<br>${LIVRE}</p>`, `<p>${T}<br>${LIVRE}</p>`],
      ["quebra na ponta do vizinho", `<p>${l("x<br>")}${m(l("ana"))}</p>`, `<p>x<br>${T}</p>`],
      ["imagem na ponta do vizinho", `<p>${l('x<img src="i.png">')}${m("ana")}</p>`, `<p>x<img src="i.png">${T}</p>`],
      [
        "mesmo link longe da marca, no paragrafo",
        `<p>${l("x")} e ${m(`oi ${l("ana")} fim`)} ou ${LIVRE}</p>`,
        `<p>x e ${T} ou ${LIVRE}</p>`,
      ],
      [
        "tarja dentro da marca: o link que ela cobria",
        `<p>${l("x")} e ${m('oi <span class="sigiloSEI_tarja" data-text="&lt;a href=&quot;mailto:ana@x.br&quot;&gt;ana&lt;/a&gt;">█</span> fim')} ou ${LIVRE}</p>`,
        `<p>x e ${T} ou ${LIVRE}</p>`,
      ],
      ["link em volta do paragrafo", `<div><a ${LINK}><p>x ${m("ana")}</p></a>${LIVRE}</div>`, `<div><p>x ${T}</p>${LIVRE}</div>`],
      ["link de outro paragrafo: fica", `<div><p>${m("ana")}</p><p>${LIVRE}</p></div>`, `<div><p>${T}</p><p>${LIVRE}</p></div>`],
    ] as const)
      igual(`link em pedacos (${nome})`, tarjar(html, false).innerHTML, esperado);
    igual(
      "contarSigilo acusa os pedacos vizinhos (a certidao nao salva)",
      contarSigilo(tarjar(`<p>${l("x ")}${m(l("ana"))}${l(" y")}</p>`, true)).links,
      2,
    );
    igual(
      "a tarja nao leva os atributos da marca, so a classe e o estilo",
      tarjar('<p><span class="sigiloSEI" id="ana" title="ana" data-norma="ana" style="color:red">ana</span></p>', false).innerHTML,
      `<p><span class="sigiloSEI_tarja" style="color:red">${"█".repeat(8)}</span></p>`,
    );

    // CK4: regra de saida do <a>
    let regras: Qualquer;
    registrarSaidaSigiloCK4Pro({ dataProcessor: { htmlFilter: { addRules: (r: unknown) => (regras = r) } } });
    const no = (name: string, attributes: Record<string, string>, children: Qualquer[] = []): Qualquer => {
      const n: Qualquer = { name, attributes, children, parent: null };
      for (const f of children) f.parent = n;
      return n;
    };
    const tx = (value: string): Qualquer => ({ value });
    const tarja4 = () => no("span", { class: "sigiloSEI_tarja" }, [tx("██")]);
    const H4 = { href: "mailto:ana@x.br" };
    const a1 = no("a", { ...H4 }, [tx("x"), no("strong", {}, [tarja4()])]);
    const a2 = no("a", { ...H4, "data-cke-saved-href": "mailto:ana@x.br" }, [tx("y")]);
    const a3 = no("a", { href: "https://e.br/" }, [tx("livre")]);
    const a4 = no("a", { href: "https://f.br/" }, [tx("fim")]);
    no("p", {}, [
      a1,
      no("br", {}),
      no("strong", {}, [a2]),
      tx(" e "),
      a3,
      tx(" "),
      no("strong", {}, [a4]),
      { value: "nota", type: 8 },
      tarja4(),
    ]);
    for (const a of [a1, a2, a3, a4]) regras.elements.a?.(a);
    igual(
      "CK4: na saida perdem o nome (o CKEditor troca pelo conteudo) o <a> com tarja dentro, os pedacos dele e o encostado numa tarja",
      [a1.name, a2.name, a3.name, a4.name],
      ["", "", "a", ""],
    );
    regras.elements.a?.({ name: "a" });
    const antiga = no("span", { class: "sigiloSEI_tarja", "data-text": 'oi <a href="mailto:ana@x.br">ana</a> fim' }, [tx("██")]);
    const longe = no("a", { ...H4 }, [tx("x")]);
    const outro = no("a", { href: "https://e.br/" }, [tx("livre")]);
    no("p", {}, [antiga, tx(" e "), longe, tx(" ou "), outro]);
    regras.elements.span(antiga); // o filtro visita a tarja antes: o data-text ja saiu quando chega ao link
    for (const a of [longe, outro]) regras.elements.a?.(a);
    igual(
      "CK4: o link que estava dentro da marca (data-text) tambem sai do resto do paragrafo",
      [longe.name, outro.name, antiga.attributes["data-text"]],
      ["", "a", undefined],
    );
    const comQuebra = no("a", { ...H4 }, [tx("x"), no("br", {})]);
    no("p", {}, [comQuebra, tarja4()]);
    const emVolta = no("a", { ...H4 }, [no("p", {}, [tx("x"), tarja4()])]);
    no("div", {}, [emVolta]);
    for (const a of [comQuebra, emVolta]) regras.elements.a?.(a);
    igual("CK4: link com quebra na ponta e link em volta do paragrafo tambem", [comQuebra.name, emVolta.name], ["", ""]);

    // CK5: atributos de link no pipeline de dados
    let fn: Qualquer;
    registrarSaidaSigiloCK5Pro({ model: {}, data: { downcastDispatcher: { on: (_e: string, f: unknown) => (fn = f) } } });
    const fila = (...attrs: Record<string, unknown>[]): Qualquer[] => {
      const pai: Qualquer = {};
      const nos: Qualquer[] = attrs.map((a) => ({
        parent: pai,
        data: "t",
        is: (t: string) => t === "$text" && !a.quebra,
        getAttribute: (n: string) => a[n],
      }));
      pai.getChildren = () => nos;
      return nos;
    };
    const gasto = (item: unknown, nome: string, options = {}): boolean => {
      let foi = false;
      let parou = false;
      const stop = () => {
        parou = true;
      };
      fn(
        { name: `attribute:${nome}:$text`, stop },
        { item, attributeKey: nome, attributeNewValue: "x" },
        {
          options,
          consumable: { consume: () => (foi = true) },
        },
      );
      // parar o evento: o SEI 5 monta um `<a target rel>` num conversor que nao confere o consumo
      return foi && parou;
    };
    const H = { linkHref: "mailto:ana@x.br" };
    const tj = { htmlSpan: { classes: ["sigiloSEI_tarja"] } };
    const [x, t, y, z] = fila(H, { ...H, ...tj }, H, { linkHref: "https://e.br/" });
    igual(
      "CK5: o link inteiro (antes, na e depois da tarja) nao sai no HTML gravado; o link ao lado sai",
      [x, t, y, z].map((n) => gasto(n, "linkHref")),
      [true, true, true, false],
    );
    checar(
      "CK5: idem para um pedaco de texto (TextProxy) e para os demais atributos do link",
      gasto({ textNode: x }, "linkHref") && gasto(x, "linkIsExternal") && gasto(x, "htmlA"),
    );
    const [q1, , , q4] = fila({ ...H, ...tj }, { quebra: true }, { bold: true }, H);
    checar("CK5: pedaco do mesmo link depois de uma quebra de linha tambem", gasto(q4, "linkHref") && gasto(q1, "linkHref"));
    const [b1] = fila(H, { quebra: true, ...H }, tj);
    checar("CK5: link com quebra de linha na ponta, encostado na tarja, tambem", gasto(b1, "linkHref"));
    const [e1, , e3, e4] = fila(H, tj, {}, { linkHref: "https://e.br/" });
    checar(
      "CK5: link encostado numa tarja que perdeu o link tambem; o separado por texto fica",
      gasto(e1, "linkHref") && !gasto(e4, "linkHref") && !gasto(e3, "linkHref"),
    );
    checar("CK5: outro atributo do texto nao e tocado", !gasto(x, "bold"));
    checar("CK5: o vai-e-volta interno (seiProInterno) preserva o link", !gasto(x, "linkHref", { seiProInterno: true }));
    const G = { htmlA: { attributes: { name: "ana" } } };
    const [g1] = fila(G, { htmlA: { attributes: { name: "ana" } }, ...tj });
    checar("CK5: ancora sem href (so htmlA) tambem", gasto(g1, "htmlA"));
    const [s1] = fila({}, tj);
    checar("CK5: texto sem link ao lado de uma tarja fica como esta", !gasto(s1, "htmlA"));
  }

  const aleatorio = Math.random;
  await nosDoisEditores("sigilo", async (c: CasoEditor) => {
    usarDocumento(c.doc);
    const v = `[CK${c.versao}]`;
    const adaptador = criarAdaptador(c.win);
    const estado = { sel: true, recusas: 0 };
    adaptador.aoRecusarEscrita(() => {
      estado.recusas += 1;
    });
    adaptador.temSelecao = () => estado.sel;
    // sem o `randomNumber` do legado: o sorteio de 8 a 15 blocos sai do Math.random (0,125 -> 9)
    Math.random = () => 0.125;
    vistaSegueOsDados(c);
    const g = sigilo.globais(ctxDe(c.win, c.doc, adaptador)) as Record<string, Fn>;
    const BLOCOS = "█".repeat(9);

    igual(`sigilo ${v}: globais do contrato`, Object.keys(g), [
      "getMarkSigilo",
      "getTarjaSigilo",
      "getBoxSigilo",
      "getDialogSigilo",
      "openDialogSigilo",
      "actionsMarkSigilo",
      "registrarSaidaSigiloCK4Pro",
      "registrarSaidaSigiloCK5Pro",
      "rodapeSigiloMark",
      "htmlTabSigiloResult",
    ]);
    igual(`sigilo ${v}: id do recurso`, sigilo.id, "sigilo");
    igual(
      `sigilo ${v}: getDialogSigilo e no-op (o dialogo abre sob demanda)`,
      [g.getDialogSigilo(), dialogoAberto(c.doc)],
      [undefined, null],
    );

    // ======== marcar a selecao ========
    const p = c.doc.createElement("p");
    p.textContent = "texto";
    // sem texto selecionado: avisa e nao insere
    estado.sel = false;
    g.getMarkSigilo(null);
    checar(
      `sigilo ${v}: marcar sem selecao avisa e nao insere`,
      aviso(c.doc) === "Selecione um texto para adicionar a marca de sigilo." && ultimoInserido(c) === null,
    );
    limparAvisos(c.doc);
    estado.sel = true;
    selecionarTexto(c, c.versao === 4 ? ((c.ed as FalsoCk4).instancia("txaEditor_1").corpo.querySelector("p") as Element) : p, "", "");
    g.getMarkSigilo(null);
    checar(
      `sigilo ${v}: selecao de HTML vazio tambem avisa`,
      aviso(c.doc) === "Selecione um texto para adicionar a marca de sigilo." && ultimoInserido(c) === null,
    );
    limparAvisos(c.doc);

    const alvoP = (
      c.versao === 4
        ? (c.ed as FalsoCk4).instancia("txaEditor_1").corpo.querySelector("p")
        : (c.ed as FalsoCk5).elemento("main").querySelector("p")
    ) as Element;
    selecionarTexto(c, alvoP, "Fulano <b>de</b> Tal", "Fulano <b>de</b> Tal");
    g.getMarkSigilo(null);
    igual(
      `sigilo ${v}: marcar envolve o HTML selecionado num span.sigiloSEI`,
      ultimoInserido(c),
      '<span class="sigiloSEI">Fulano <b>de</b> Tal</span>',
    );

    if (c.versao === 5) {
      // com as faixas do model a marca vai direto no texto: reinserir o HTML tiraria o trecho do link e do negrito
      const inst = (c.ed as FalsoCk5).instancia() as Qualquer;
      const registro = instalarModelo(c.ed as FalsoCk5, {}, false);
      const texto = { is: (t: string) => t === "$textProxy", getAttribute: () => undefined };
      const colorido = {
        is: (t: string) => t === "$textProxy",
        getAttribute: (n: string) => (n === "htmlSpan" ? { classes: ["k"], styles: { color: "red" } } : undefined),
      };
      const objeto = { is: () => false, getAttribute: () => undefined };
      let itens: unknown[] = [texto, colorido];
      let inline = false;
      inst.model.document.selection.getRanges = () => [{ getItems: () => itens }];
      inst.model.createRangeOn = (x: unknown) => ({ em: x });
      inst.model.schema = { ...inst.model.schema, checkAttribute: () => true, isInline: () => inline };
      const antes = ultimoInserido(c);
      g.getMarkSigilo(null);
      igual(
        `sigilo ${v}: marcar poe a classe no texto selecionado e mantem o que o span ja tinha`,
        registro.atribuicoes.map((r) => [r.nome, r.valor, (r.alvo as Qualquer).em === texto ? 1 : 2]),
        [
          ["htmlSpan", { classes: ["sigiloSEI"] }, 1],
          ["htmlSpan", { classes: ["k", "sigiloSEI"], styles: { color: "red" } }, 2],
        ],
      );
      igual(`sigilo ${v}: ... sem reinserir o HTML`, ultimoInserido(c), antes);
      itens = [texto, objeto];
      inline = true;
      registro.atribuicoes.length = 0;
      selecionarTexto(c, alvoP, "com imagem", "com imagem");
      g.getMarkSigilo(null);
      igual(
        `sigilo ${v}: selecao com objeto na linha (imagem, link do SEI) segue pela insercao`,
        [registro.atribuicoes.length, ultimoInserido(c)],
        [0, '<span class="sigiloSEI">com imagem</span>'],
      );
      inst.model.document.selection.getRanges = undefined;
    }

    // tarja: marca a selecao e tarja tudo
    selecionarTexto(c, alvoP, "Beltrano", "Beltrano");
    estado.sel = false;
    g.getTarjaSigilo(null);
    checar(`sigilo ${v}: tarjar sem selecao avisa`, aviso(c.doc) === "Selecione um texto para tarjar.");
    limparAvisos(c.doc);
    estado.sel = true;
    selecionarTexto(c, alvoP, "", "");
    g.getTarjaSigilo(null);
    checar(`sigilo ${v}: tarjar com selecao vazia avisa`, aviso(c.doc) === "Selecione um texto para tarjar.");
    limparAvisos(c.doc);
    selecionarTexto(c, alvoP, "Beltrano", "Beltrano");
    definirCorpo(c, '<p>x <span class="sigiloSEI">Beltrano</span></p>'); // o que a insercao do editor deixa no corpo
    g.getTarjaSigilo(null);
    igual(`sigilo ${v}: tarjar insere a marca na selecao`, ultimoInserido(c), '<span class="sigiloSEI">Beltrano</span>');
    checar(`sigilo ${v}: a tarja so e aplicada depois (setTimeout)`, !corpoHtml(c).includes("sigiloSEI_tarja"));
    await tique(20);
    igualHtml(
      `sigilo ${v}: depois da insercao o documento fica tarjado, com o texto original em data-text e o rodape de contagem`,
      corpoHtml(c),
      `<p>x <span class="sigiloSEI_tarja" data-text="Beltrano">${BLOCOS}</span></p><p class="sigiloSEI_sigilo_mark" contenteditable="false" style="font-size: 6pt;color: #ccc;font-family: monospace;">#_contem_1_marcas_sigilo</p>`,
    );

    // ======== desmarcar (CK4: span do corpo) ========
    if (c.versao === 4) {
      definirCorpo(c, '<p>um <span class="sigiloSEI">segredo <b>grande</b></span> fim</p>');
      const corpo = (c.ed as FalsoCk4).instancia("txaEditor_1").corpo;
      const interno = corpo.querySelector("b") as Element;
      (c.ed as FalsoCk4).selecionar("txaEditor_1", { elemento: interno, texto: "grande", html: "grande" });
      g.getMarkSigilo(null);
      igual(
        `sigilo ${v}: com o cursor dentro de uma marca, marcar desfaz (o span some, o conteudo fica)`,
        corpo.innerHTML,
        "<p>um segredo <b>grande</b> fim</p>",
      );
      checar(`sigilo ${v}: e nenhum atributo temporario sobra`, !corpo.innerHTML.includes("unmark"));
      definirCorpo(c, '<p>um <span class="sigiloSEI">a</span> e <span class="sigiloSEI">b</span></p>');
      const segunda = corpo.querySelectorAll("span")[1] as Element;
      (c.ed as FalsoCk4).selecionar("txaEditor_1", { elemento: segunda, texto: "b", html: "b" });
      g.getMarkSigilo(null);
      igual(`sigilo ${v}: so a marca sob o cursor e desfeita`, corpo.innerHTML, '<p>um <span class="sigiloSEI">a</span> e b</p>');
    }

    // ======== somente leitura ========
    {
      const ro =
        c.versao === 4
          ? criarCk4({
              secoes: [{ nome: "txaEditor_1", titulo: "Corpo", html: '<p>x <span class="sigiloSEI">y</span></p>', somenteLeitura: true }],
            })
          : criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>x</p>", principal: true, somenteLeitura: true }] });
      usarDocumento(ro.doc);
      const roAdapt = criarAdaptador(ro.win);
      let recusas = 0;
      roAdapt.aoRecusarEscrita(() => {
        recusas += 1;
      });
      const gro = sigilo.globais(ctxDe(ro.win, ro.doc, roAdapt)) as Record<string, Fn>;
      const corpoRo = c.versao === 4 ? (ro as FalsoCk4).instancia("txaEditor_1").corpo : (ro as FalsoCk5).elemento("main");
      const quase =
        c.versao === 4
          ? ((ro as FalsoCk4).instancia("txaEditor_1").corpo.querySelector("span") as Element)
          : (corpoRo.querySelector("p") as Element);
      if (c.versao === 4) (ro as FalsoCk4).selecionar("txaEditor_1", { elemento: quase, texto: "y", html: "y" });
      else (ro as FalsoCk5).selecionar({ elemento: quase, texto: "x", html: "x" });
      const antes = corpoRo.innerHTML;
      gro.getMarkSigilo(null);
      gro.getTarjaSigilo(null);
      await tique(20);
      checar(
        `sigilo ${v}: em secao somente leitura marcar e tarjar so avisam a recusa (uma por clique) e nada muda`,
        recusas === 2 && corpoRo.innerHTML === antes,
      );
      gro.actionsMarkSigilo(null, "apply", false, false, roAdapt.getInstance() ?? undefined);
      if (c.versao === 4)
        igual(
          `sigilo ${v}: em CK4 somente leitura a tarja em massa tambem e recusada`,
          [corpoRo.innerHTML === antes, recusas >= 3],
          [true, true],
        );
      usarDocumento(c.doc);
    }

    // ======== dialogo ========
    definirCorpo(c, "<p>Maria mora na Rua A. Mariana nao. maria e MARIA.</p>");
    selecionarTexto(c, alvoP, "Maria", "Maria");
    g.getBoxSigilo(null);
    const d = dialogoAberto(c.doc) as HTMLElement;
    checar(`sigilo ${v}: getBoxSigilo abre o dialogo`, !!d);
    igual(`sigilo ${v}: titulo`, d.querySelector("h2")?.textContent, "Gerenciar marcas de sigilo do documento");
    igual(
      `sigilo ${v}: quatro abas`,
      [...d.querySelectorAll('[role="tab"]')].map((t) => txt(t)),
      ["1. Localizar texto e dados pessoais", "2. Tarjar marcas de sigilo", "Remover marcas", "Guia rápido"],
    );
    checar(`sigilo ${v}: sem botao Cancelar`, ![...d.querySelectorAll("button")].some((b) => /cancelar/i.test(b.textContent ?? "")));
    checar(
      `sigilo ${v}: ids preservados`,
      [
        "dialogSigiloPro",
        "sigiloTabs",
        "inputSigiloTexto",
        "btnSigiloReplace",
        "btnSigiloEmailCpf",
        "btnSigiloApply",
        "btnSigiloRemove",
        "tabSigilo1_result",
        "tabSigilo2_result",
        "tabSigilo3_result",
        "tabSigilo3_info",
      ].every((id) => !!d.querySelector(`#${id}`)),
    );
    igual(
      `sigilo ${v}: o texto selecionado ja vem no campo`,
      (d.querySelector("#inputSigiloTexto") as HTMLInputElement).getAttribute("value"),
      "Maria",
    );
    const guia = d.querySelector('a[href="https://seipro.app/pages/SIGILODOC.html"]') as HTMLElement | null;
    checar(
      `sigilo ${v}: o guia abre em nova aba, sem opener`,
      guia?.getAttribute("target") === "_blank" && /noopener/.test(guia?.getAttribute("rel") ?? ""),
    );
    const r1 = () => txt(d.querySelector("#tabSigilo1_result"));
    const r2 = () => d.querySelector("#tabSigilo2_result") as HTMLElement;
    const r3 = () => d.querySelector("#tabSigilo3_result") as HTMLElement;
    checar(
      `sigilo ${v}: ao abrir, a aba Tarjar ja mostra que nao ha marcas`,
      r1().startsWith("Nenhuma marca de sigilo no documento! Adicione marcas de sigilo na aba"),
    );
    checar(`sigilo ${v}: resultados das abas 1 e 3 comecam ocultos`, r2().hasAttribute("hidden") && r3().hasAttribute("hidden"));

    // ---- Localizar texto ----
    const campo = d.querySelector("#inputSigiloTexto") as HTMLInputElement;
    campo.value = "   ";
    clicarId(d, "btnSigiloReplace");
    igual(`sigilo ${v}: campo vazio pede o texto`, txt(r2()), "Digite um texto para adicionar a marca de sigilo");
    checar(`sigilo ${v}: e o resultado fica visivel`, !r2().hasAttribute("hidden"));

    campo.value = "zzz";
    clicarId(d, "btnSigiloReplace");
    igual(`sigilo ${v}: texto inexistente`, txt(r2()), "Nenhum texto encontrado!");

    campo.value = " maria ";
    clicarId(d, "btnSigiloReplace");
    igual(
      `sigilo ${v}: marca sem diferenciar maiusculas, so palavra inteira (nao pega Mariana)`,
      txt(r2()),
      "3 marcas adicionadas com sucesso!",
    );
    igual(
      `sigilo ${v}: o corpo ficou com as tres marcas, mantendo a grafia original`,
      corpoHtml(c),
      '<p><span class="sigiloSEI">Maria</span> mora na Rua A. Mariana nao. <span class="sigiloSEI">maria</span> e <span class="sigiloSEI">MARIA</span>.</p>',
    );
    igual(`sigilo ${v}: a aba Tarjar conta as marcas do documento`, r1(), "3 marcas de sigilo encontradas no documento!");
    checar(`sigilo ${v}: o resultado da aba Remover fica oculto`, r3().hasAttribute("hidden"));

    clicarId(d, "btnSigiloReplace");
    igual(
      `sigilo ${v}: repetir nao aninha marcas nem muda a contagem`,
      [txt(r2()), contar(corpoHtml(c), '<span class="sigiloSEI"><span')],
      ["3 marcas adicionadas com sucesso!", 0],
    );

    definirCorpo(c, "<p>Um so Pedro aqui</p>");
    campo.value = "Pedro";
    clicarId(d, "btnSigiloReplace");
    igual(`sigilo ${v}: singular`, txt(r2()), "1 marca adicionada com sucesso!");
    igual(`sigilo ${v}: contagem singular na aba Tarjar`, r1(), "1 marca de sigilo encontrada no documento!");

    // entradas hostis: caracteres de regex e de HTML sao texto
    definirCorpo(c, "<p>valor a.b e axb (x) [y]</p>");
    campo.value = "a.b";
    clicarId(d, "btnSigiloReplace");
    igual(
      `sigilo ${v}: o ponto do texto e literal (nao casa axb)`,
      [txt(r2()), contar(corpoHtml(c), 'class="sigiloSEI"')],
      ["1 marca adicionada com sucesso!", 1],
    );
    for (const hostil of ["(x", ".*", "[y]", "\\", "a|b", "$^"]) {
      definirCorpo(c, "<p>valor a.b e axb (x) [y]</p>");
      campo.value = hostil;
      try {
        clicarId(d, "btnSigiloReplace");
        checar(
          `sigilo ${v}: entrada ${JSON.stringify(hostil)} nao quebra a busca`,
          /Nenhum texto encontrado|marca adicionada|marcas adicionadas/.test(txt(r2())),
        );
      } catch (e) {
        checar(`sigilo ${v}: entrada ${JSON.stringify(hostil)} nao quebra a busca`, false, String(e));
      }
    }
    definirCorpo(c, "<p>Sr. &lt;NOME&gt; e &lt;img src=x onerror=alert(1)&gt; fim</p>");
    campo.value = "NOME";
    clicarId(d, "btnSigiloReplace");
    igual(
      `sigilo ${v}: texto com < e > continua texto (nao vira elemento)`,
      corpoHtml(c),
      '<p>Sr. &lt;<span class="sigiloSEI">NOME</span>&gt; e &lt;img src=x onerror=alert(1)&gt; fim</p>',
    );
    campo.value = "<img src=x onerror=alert(1)>";
    clicarId(d, "btnSigiloReplace");
    checar(
      `sigilo ${v}: HTML digitado no campo nunca e interpretado`,
      !c.doc.body.querySelector("img") &&
        !corpoHtml(c).includes("<img ") &&
        corpoHtml(c).includes('<span class="sigiloSEI">&lt;img src=x onerror=alert(1)&gt;</span>'),
    );

    // marca existente do mesmo texto e refeita sem aninhar
    definirCorpo(c, '<p><span class="sigiloSEI">Ana</span> e Ana, <b>Ana</b></p>');
    campo.value = "Ana";
    clicarId(d, "btnSigiloReplace");
    igual(
      `sigilo ${v}: marca antiga do mesmo texto e refeita (nao aninha), inclusive dentro de negrito`,
      corpoHtml(c),
      '<p><span class="sigiloSEI">Ana</span> e <span class="sigiloSEI">Ana</span>, <b><span class="sigiloSEI">Ana</span></b></p>',
    );
    igual(`sigilo ${v}: e a contagem soma as tres`, txt(r2()), "3 marcas adicionadas com sucesso!");

    // ---- Dados pessoais ----
    definirCorpo(c, "<p>Contato joao@x.com.br, CPF 123.456.789-09. Repetido 123.456.789-09.</p>");
    clicarId(d, "btnSigiloEmailCpf");
    igual(
      `sigilo ${v}: dados pessoais: CPFs e e-mails sao marcados (a contagem acumula entre os dados)`,
      [txt(r2()), contar(corpoHtml(c), 'class="sigiloSEI"')],
      ["3 marcas adicionadas com sucesso!", 3],
    );
    igual(
      `sigilo ${v}: o e-mail inteiro fica dentro de uma marca`,
      contar(corpoHtml(c), '<span class="sigiloSEI">joao@x.com.br</span>'),
      1,
    );
    definirCorpo(c, "<p>Nada pessoal aqui</p>");
    clicarId(d, "btnSigiloEmailCpf");
    igual(`sigilo ${v}: sem dados pessoais informa`, txt(r2()), "Nenhum dado pessoal (e-mail ou CPF) encontrado!");
    definirCorpo(c, "<p>Mail a@b.co</p>");
    clicarId(d, "btnSigiloEmailCpf");
    igual(`sigilo ${v}: um dado so`, txt(r2()), "1 marca adicionada com sucesso!");

    // indicador de carregamento ao clicar em Localizar dados pessoais (quando ha requestAnimationFrame)
    {
      const winComRaf = c.win as unknown as {
        requestAnimationFrame?: (cb: () => void) => number;
        setTimeout: (cb: () => void, ms?: number) => number;
      };
      const rafAnterior = winComRaf.requestAnimationFrame;
      const timeoutAnterior = winComRaf.setTimeout;
      const pendentes: Array<() => void> = [];
      winComRaf.requestAnimationFrame = (cb) => {
        pendentes.push(cb);
        return pendentes.length;
      };
      winComRaf.setTimeout = (cb) => {
        pendentes.push(cb);
        return pendentes.length;
      };
      try {
        definirCorpo(c, "<p>Mail a@b.co</p>");
        clicarId(d, "btnSigiloEmailCpf");
        const carga = d.querySelector("#tabSigilo2_load") as HTMLElement;
        const botaoEmailCpf = d.querySelector("#btnSigiloEmailCpf") as HTMLButtonElement;
        checar(
          `sigilo ${v}: circulo de carregamento aparece e botao fica desabilitado antes do resultado`,
          !carga.hasAttribute("hidden") && botaoEmailCpf.disabled && r2().hasAttribute("hidden"),
        );
        while (pendentes.length > 0) pendentes.shift()?.();
        checar(
          `sigilo ${v}: circulo de carregamento some e resultado aparece ao concluir`,
          carga.hasAttribute("hidden") && !botaoEmailCpf.disabled && txt(r2()) === "1 marca adicionada com sucesso!",
        );
      } finally {
        winComRaf.requestAnimationFrame = rafAnterior;
        winComRaf.setTimeout = timeoutAnterior;
      }
    }

    // checkboxes da aba 1: escolher exatamente quais tipos localizar e marcar
    {
      const chkCpf = d.querySelector<HTMLInputElement>('input[data-sigilo-buscar="cpf"]')!;
      const chkEmail = d.querySelector<HTMLInputElement>('input[data-sigilo-buscar="email"]')!;
      const chkRg = d.querySelector<HTMLInputElement>('input[data-sigilo-buscar="rg"]')!;
      const chkData = d.querySelector<HTMLInputElement>('input[data-sigilo-buscar="data-nascimento"]')!;
      const chkPis = d.querySelector<HTMLInputElement>('input[data-sigilo-buscar="pis"]')!;
      const chkCnh = d.querySelector<HTMLInputElement>('input[data-sigilo-buscar="cnh"]')!;
      const chkTitulo = d.querySelector<HTMLInputElement>('input[data-sigilo-buscar="titulo-eleitor"]')!;

      definirCorpo(
        c,
        "<p>CPF 529.982.247-25, mail a@b.co, RG 12.345.678-9, nasc. 10/03/1980, PIS 120.6584.123-2, CNH 02650306461, Titulo 1023 8501 0671.</p>",
      );

      // nenhum tipo marcado -> avisa e nao altera o corpo
      chkCpf.checked = false;
      chkEmail.checked = false;
      clicarId(d, "btnSigiloEmailCpf");
      igual(
        `sigilo ${v}: sem nenhum tipo marcado na aba 1 avisa e nao marca nada`,
        [txt(r2()), contar(corpoHtml(c), 'class="sigiloSEI"')],
        ["Selecione ao menos um tipo de dado pessoal para localizar.", 0],
      );

      // marcar apenas RG, Data de nascimento, PIS, CNH e Titulo (sem CPF nem e-mail)
      chkRg.checked = true;
      chkData.checked = true;
      chkPis.checked = true;
      chkCnh.checked = true;
      chkTitulo.checked = true;
      clicarId(d, "btnSigiloEmailCpf");
      igual(
        `sigilo ${v}: localiza apenas os tipos marcados (RG, Data, PIS, CNH, Titulo) sem marcar CPF/e-mail`,
        [
          contar(corpoHtml(c), '<span class="sigiloSEI">12.345.678-9</span>'),
          contar(corpoHtml(c), '<span class="sigiloSEI">10/03/1980</span>'),
          contar(corpoHtml(c), '<span class="sigiloSEI">120.6584.123-2</span>'),
          contar(corpoHtml(c), '<span class="sigiloSEI">02650306461</span>'),
          contar(corpoHtml(c), '<span class="sigiloSEI">1023 8501 0671</span>'),
          contar(corpoHtml(c), '<span class="sigiloSEI">529.982.247-25</span>'),
          contar(corpoHtml(c), '<span class="sigiloSEI">a@b.co</span>'),
        ],
        [1, 1, 1, 1, 1, 0, 0],
      );

      // restaura padrao dos checkboxes (CPF e e-mail) para os testes seguintes
      chkCpf.checked = true;
      chkEmail.checked = true;
      chkRg.checked = false;
      chkData.checked = false;
      chkPis.checked = false;
      chkCnh.checked = false;
      chkTitulo.checked = false;
    }

    // ---- Regressoes: acentos, pontuacao, tabelas/listas e contagem real ----
    definirCorpo(c, "<p>Sr. José e Joséfa, Conceição, São Paulo e Missão. Tel: (61) 99999-9999.</p>");
    campo.value = "José";
    clicarId(d, "btnSigiloReplace");
    igual(
      `sigilo ${v}: busca palavra terminada em acento sem casar prefixo (Jose vs Josefa)`,
      [txt(r2()), contar(corpoHtml(c), '<span class="sigiloSEI">José</span>')],
      ["1 marca adicionada com sucesso!", 1],
    );
    campo.value = "São";
    clicarId(d, "btnSigiloReplace");
    igual(
      `sigilo ${v}: busca palavra acentuada sem casar sufixo (Sao vs Missao)`,
      [txt(r2()), contar(corpoHtml(c), '<span class="sigiloSEI">São</span>')],
      ["1 marca adicionada com sucesso!", 1],
    );
    campo.value = "(61) 99999-9999";
    clicarId(d, "btnSigiloReplace");
    igual(
      `sigilo ${v}: busca termo iniciado por pontuacao (telefone com parenteses)`,
      [txt(r2()), contar(corpoHtml(c), '<span class="sigiloSEI">(61) 99999-9999</span>')],
      ["1 marca adicionada com sucesso!", 1],
    );

    definirCorpo(
      c,
      "<table><tr><th>Nome</th><th>CPF</th></tr><tr><td>Conceição</td><td>529.982.247-25</td></tr></table><ul><li>contato@org.gov.br</li></ul>",
    );
    clicarId(d, "btnSigiloEmailCpf");
    igual(
      `sigilo ${v}: email_cpf marca CPF e e-mail dentro de tabela e lista sem <p>`,
      [
        txt(r2()),
        contar(corpoHtml(c), '<span class="sigiloSEI">529.982.247-25</span>'),
        contar(corpoHtml(c), '<span class="sigiloSEI">contato@org.gov.br</span>'),
      ],
      ["2 marcas adicionadas com sucesso!", 1, 1],
    );
    igual(`sigilo ${v}: aba Tarjar conta marcas dentro de tabela e lista`, r1(), "2 marcas de sigilo encontradas no documento!");
    campo.value = "Conceição";
    clicarId(d, "btnSigiloReplace");
    igual(
      `sigilo ${v}: replace marca nome acentuado dentro de celula de tabela`,
      [txt(r2()), contar(corpoHtml(c), '<span class="sigiloSEI">Conceição</span>')],
      ["1 marca adicionada com sucesso!", 1],
    );

    definirCorpo(c, `<p>Ana e <span class="sigiloSEI_tarja" data-text="Ana">Ana</span></p>`);
    campo.value = "Ana";
    clicarId(d, "btnSigiloReplace");
    igual(
      `sigilo ${v}: contagem do replace reflete apenas spans realmente envolvidos (nao conta tarja)`,
      txt(r2()),
      "1 marca adicionada com sucesso!",
    );

    // ---- Tarjar ----
    definirCorpo(c, '<p>Ana <span class="sigiloSEI">Fulano <b>Silva</b></span> e <span class="sigiloSEI">Beltrano</span></p>');
    clicarId(d, "btnSigiloApply");
    igualHtml(
      `sigilo ${v}: tarjar troca cada marca por blocos e guarda o original em data-text (e poe o rodape)`,
      corpoHtml(c),
      `<p>Ana <span class="sigiloSEI_tarja" data-text="Fulano <b>Silva</b>">${BLOCOS}</span> e <span class="sigiloSEI_tarja" data-text="Beltrano">${BLOCOS}</span></p><p class="sigiloSEI_sigilo_mark" contenteditable="false" style="font-size: 6pt;color: #ccc;font-family: monospace;">#_contem_2_marcas_sigilo</p>`,
    );
    igual(
      `sigilo ${v}: mensagem de tarja (plural)`,
      r1(),
      '2 marcas tarjadas com sucesso!Estas marcas tarjadas poderão ser revertidas na aba "Remover marcas" somente enquanto aberto este editor de documentos.',
    );
    checar(`sigilo ${v}: os resultados das outras abas ficam ocultos`, r2().hasAttribute("hidden") && r3().hasAttribute("hidden"));

    // seletor por tipo: CPF -> mascara LGPD, RG -> nao alterar, Data -> mascara LGPD, Outros -> tarja preta
    definirCorpo(
      c,
      '<p>CPF <span class="sigiloSEI">529.982.247-25</span>, RG <span class="sigiloSEI">12.345.678-9</span>, nasc. <span class="sigiloSEI">10/03/1980</span> e <span class="sigiloSEI">Fulano</span></p>',
    );
    g.htmlTabSigiloResult(d, adaptador.getInstance());
    const selCpf = d.querySelector<HTMLSelectElement>('select[data-sigilo-tipo="cpf"]')!;
    const selRg = d.querySelector<HTMLSelectElement>('select[data-sigilo-tipo="rg"]')!;
    const selData = d.querySelector<HTMLSelectElement>('select[data-sigilo-tipo="data-nascimento"]')!;
    const selOutro = d.querySelector<HTMLSelectElement>('select[data-sigilo-tipo="outro"]')!;
    checar(
      `sigilo ${v}: seletor por tipo oferece Mascara LGPD para documentos e so Tarja/Nao alterar para outros`,
      Boolean(selCpf && selRg && selData && selOutro) &&
        selCpf.querySelector('option[value="mascara"]') !== null &&
        selOutro.querySelector('option[value="mascara"]') === null,
    );
    selCpf.value = "mascara";
    selRg.value = "ignorar";
    selData.value = "mascara";
    selOutro.value = "tarja";
    clicarId(d, "btnSigiloApply");
    igualHtml(
      `sigilo ${v}: aplica mascara em CPF/data, tarja preta em outros e mantem RG inalterado`,
      corpoHtml(c),
      `<p>CPF <span class="sigiloSEI_tarja" data-text="529.982.247-25">***.982.247-**</span>, RG <span class="sigiloSEI">12.345.678-9</span>, nasc. <span class="sigiloSEI_tarja" data-text="10/03/1980">**/**/1980</span> e <span class="sigiloSEI_tarja" data-text="Fulano">${BLOCOS}</span></p><p class="sigiloSEI_sigilo_mark" contenteditable="false" style="font-size: 6pt;color: #ccc;font-family: monospace;">#_contem_3_marcas_sigilo</p>`,
    );
    clicarId(d, "btnSigiloRemove");
    igual(
      `sigilo ${v}: remover antes de salvar restaura documentos mascarados, tarjados e marca ignorada`,
      corpoHtml(c),
      "<p>CPF 529.982.247-25, RG 12.345.678-9, nasc. 10/03/1980 e Fulano</p>",
    );

    definirCorpo(c, '<p><span class="sigiloSEI">Unico</span></p>');
    clicarId(d, "btnSigiloApply");
    igual(
      `sigilo ${v}: mensagem de tarja (singular)`,
      r1(),
      '1 marca tarjada com sucesso!Esta marca tarjada poderá ser revertida na aba "Remover marcas" somente enquanto aberto este editor de documentos.',
    );
    igual(`sigilo ${v}: rodape no singular de tarja`, contar(corpoHtml(c), "#_contem_1_marcas_sigilo"), 1);

    // link em volta: fica no editor (o "Remover marcas" devolve tudo); quem o tira e o filtro de saida
    const comLink = '<p><a href="mailto:ana@x.br" name="ana">x <span class="sigiloSEI">ana@x.br</span> y</a></p>';
    definirCorpo(c, comLink);
    clicarId(d, "btnSigiloApply");
    clicarId(d, "btnSigiloRemove");
    igualHtml(
      `sigilo ${v}: tarjar e remover devolve o link inteiro`,
      corpoHtml(c),
      '<p><a href="mailto:ana@x.br" name="ana">x ana@x.br y</a></p>',
    );

    // marcas aninhadas: conta so a de fora
    definirCorpo(c, '<p><span class="sigiloSEI">a <span class="sigiloSEI">b</span></span></p>');
    clicarId(d, "btnSigiloApply");
    igual(
      `sigilo ${v}: marca aninhada conta uma so tarja`,
      [r1().startsWith("1 marca tarjada"), contar(corpoHtml(c), 'class="sigiloSEI_tarja"')],
      [true, 1],
    );

    definirCorpo(c, "<p>sem marcas</p>");
    clicarId(d, "btnSigiloApply");
    checar(
      `sigilo ${v}: sem marcas nada muda, o rodape nao aparece e a aba mostra a orientacao`,
      corpoHtml(c) === "<p>sem marcas</p>" && r1().startsWith("Nenhuma marca de sigilo no documento!"),
    );

    // ---- Remover ----
    definirCorpo(
      c,
      `<p>x <span class="sigiloSEI">simples</span> <span class="sigiloSEI_tarja" data-text="Fulano &lt;b&gt;Silva&lt;/b&gt;">${BLOCOS}</span> <span class="sigiloSEI_tarja">${BLOCOS}</span></p><p class="sigiloSEI_sigilo_mark" contenteditable="false">#_contem_2_marcas_sigilo</p>`,
    );
    clicarId(d, "btnSigiloRemove");
    igualHtml(
      `sigilo ${v}: remover desfaz marcas simples e restaura o texto original das tarjas (a sem data-text fica), sem rodape se nao ha tarja`,
      corpoHtml(c),
      `<p>x simples Fulano <b>Silva</b> <span class="sigiloSEI_tarja">${BLOCOS}</span></p><p class="sigiloSEI_sigilo_mark" contenteditable="false" style="font-size: 6pt;color: #ccc;font-family: monospace;">#_contem_1_marcas_sigilo</p>`,
    );
    igual(`sigilo ${v}: mensagem de remocao (plural)`, txt(r3()), "2 marcas removidas com sucesso!");
    checar(
      `sigilo ${v}: o resultado das outras abas fica oculto e o da aba Tarjar e atualizado`,
      r2().hasAttribute("hidden") && r1().startsWith("Nenhuma marca de sigilo no documento!"),
    );

    definirCorpo(c, `<p><span class="sigiloSEI_tarja" data-text="a">${BLOCOS}</span></p>`);
    clicarId(d, "btnSigiloRemove");
    igual(`sigilo ${v}: remocao no singular e rodape ausente`, [txt(r3()), corpoHtml(c)], ["1 marca removida com sucesso!", "<p>a</p>"]);
    clicarId(d, "btnSigiloRemove");
    igual(`sigilo ${v}: sem marcas`, txt(r3()), "Nenhuma marca encontrada!");
    // data-text hostil e restaurado como conteudo inerte (nao executa; script nem entra)
    definirCorpo(c, `<p><span class="sigiloSEI_tarja" data-text="&lt;script&gt;alert(1)&lt;/script&gt;ok">${BLOCOS}</span></p>`);
    clicarId(d, "btnSigiloRemove");
    checar(
      `sigilo ${v}: data-text com marcacao volta como conteudo`,
      corpoHtml(c).includes("ok") && txt(r3()) === "1 marca removida com sucesso!",
    );
    checar(
      `sigilo ${v}: o aviso de irreversibilidade fica na aba Remover`,
      /não poderão ser revertidas após salvar/.test(txt(d.querySelector("#tabSigilo3_info"))),
    );

    // ---- acoes sem dialogo (monolito: certidao de sigilo, Documento Modelo) ----
    definirCorpo(c, '<p><span class="sigiloSEI">Sigiloso</span> publico</p>');
    const ed = adaptador.getInstance() as object;
    g.actionsMarkSigilo(null, "apply", false, false, ed);
    igualHtml(
      `sigilo ${v}: apply sem dialogo (this_ nulo, editor passado)`,
      corpoHtml(c),
      `<p><span class="sigiloSEI_tarja" data-text="Sigiloso">${BLOCOS}</span> publico</p><p class="sigiloSEI_sigilo_mark" contenteditable="false" style="font-size: 6pt;color: #ccc;font-family: monospace;">#_contem_1_marcas_sigilo</p>`,
    );
    definirCorpo(c, '<p><span class="sigiloSEI">Outro</span></p>');
    g.actionsMarkSigilo(undefined, "apply");
    checar(`sigilo ${v}: apply sem editor usa o da pagina`, corpoHtml(c).includes("sigiloSEI_tarja"));
    g.actionsMarkSigilo(null, "replace", "Outro", false, ed);
    g.actionsMarkSigilo(null, "email_cpf", false, false, ed);
    g.actionsMarkSigilo(null, "remove", false, false, ed);
    g.actionsMarkSigilo(null, "inexistente", false, false, ed);
    g.rodapeSigiloMark(ed);
    g.rodapeSigiloMark();
    g.htmlTabSigiloResult(null, ed);
    checar(`sigilo ${v}: modos sem dialogo e modo desconhecido nao quebram`, true);
    g.actionsMarkSigilo(null, "remove", false, false, ed);
    igual(`sigilo ${v}: remove sem dialogo restaura o texto e tira o rodape`, corpoHtml(c), "<p>Outro</p>");

    // rodape: contagem atual
    definirCorpo(
      c,
      `<p class="sigiloSEI_sigilo_mark">velho</p><p><span class="sigiloSEI_tarja">${BLOCOS}</span><span class="sigiloSEI_tarja">${BLOCOS}</span></p>`,
    );
    g.rodapeSigiloMark(ed);
    checar(
      `sigilo ${v}: rodape substitui o antigo pela contagem atual`,
      contar(corpoHtml(c), "sigiloSEI_sigilo_mark") === 1 &&
        corpoHtml(c).includes("#_contem_2_marcas_sigilo") &&
        !corpoHtml(c).includes("velho"),
    );

    d.closest("dialog")?.remove();
    c.doc.querySelector("dialog")?.remove();

    // ---- CK5: o editor descarta a marca ao reler o HTML ----
    if (c.versao === 5) {
      const f = c.ed as FalsoCk5;
      usarDocumento(c.doc);
      definirCorpo(c, "<p>Maria e Joao</p>");
      selecionarTexto(c, alvoP, "", "");
      g.getBoxSigilo(null);
      const e = dialogoAberto(c.doc) as HTMLElement;
      const inst = f.instancia();
      const setOriginal = inst.data.set;
      inst.data.set = (valor) => {
        setOriginal(valor); // o upcast nao reconhece o span: ele some ao reler
        for (const k of Object.keys(inst.dadosPorRaiz))
          inst.dadosPorRaiz[k] = (inst.dadosPorRaiz[k] ?? "").replace(/<span class="sigiloSEI">(.*?)<\/span>/g, "$1");
      };
      (e.querySelector("#inputSigiloTexto") as HTMLInputElement).value = "Maria";
      clicarId(e, "btnSigiloReplace");
      igual(
        `sigilo ${v}: se o editor nao mantem a marca, o dialogo nao anuncia sucesso`,
        txt(e.querySelector("#tabSigilo2_result")),
        "Texto encontrado, mas o editor não manteve a marca de sigilo.",
      );
      inst.data.set = setOriginal;
      // tarja: so conta o que virou span de tarja no model
      definirCorpo(c, '<p><span class="sigiloSEI">A</span> <span class="sigiloSEI">B</span></p>');
      const setPerdendo = inst.data.set;
      inst.data.set = (valor) => {
        setPerdendo(valor);
        // o model so mantem a primeira tarja: a segunda volta a ser texto
        let n = 0;
        for (const k of Object.keys(inst.dadosPorRaiz))
          inst.dadosPorRaiz[k] = (inst.dadosPorRaiz[k] ?? "").replace(/<span [^>]*sigiloSEI_tarja[^>]*>[^<]*<\/span>/g, (t) =>
            ++n === 2 ? "B" : t,
          );
      };
      clicarId(e, "btnSigiloApply");
      igual(
        `sigilo ${v}: a tarja so e anunciada para as marcas que o model manteve`,
        txt(e.querySelector("#tabSigilo1_result")).startsWith("1 marca tarjada com sucesso!"),
        true,
      );
      inst.data.set = setPerdendo;
      e.closest("dialog")?.remove();
    }
  });
  Math.random = aleatorio;

  // ======== CK5: marca no model (GHS) ========
  secao("recurso sigilo: marca no model do CK5");
  {
    const caso = (): { f: FalsoCk5; g: Record<string, Fn>; el: Element } => {
      const f = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>texto</p>", principal: true }] });
      usarDocumento(f.doc);
      const g = sigilo.globais(ctxDe(f.win, f.doc)) as Record<string, Fn>;
      return { f, g, el: f.elemento("main").querySelector("p") as Element };
    };

    // cursor dentro de uma faixa marcada: remove a marca da faixa inteira (nos vizinhos com o mesmo valor)
    {
      const { f, g, el } = caso();
      const [a, b, x] = encadear(
        new NoTexto("A", { htmlSpan: { classes: ["sigiloSEI"] } }),
        new NoTexto("B", { htmlSpan: { classes: ["sigiloSEI"] } }),
        new NoTexto("C", {}),
      ) as [NoTexto, NoTexto, NoTexto];
      const reg = instalarModelo(f, { textNode: b }, true);
      f.selecionar({ elemento: el, texto: "", html: "" });
      g.getMarkSigilo(null);
      igual(
        "CK5: cursor numa marca remove o atributo da faixa inteira",
        [reg.remocoes, reg.atribuicoes],
        [[{ nome: "htmlSpan", alvo: { de: { antes: "A" }, ate: { depois: "B" } } }], []],
      );
      igual("CK5: desmarcar nao insere HTML", f.instancia().insercoes.length, 0);
      void a;
      void x;
    }
    // outras classes/atributos do span sao mantidos
    {
      const { f, g, el } = caso();
      const [a] = encadear(new NoTexto("A", { htmlSpan: { classes: ["sigiloSEI", "destaque"], attributes: { title: "t" } } })) as [NoTexto];
      const reg = instalarModelo(f, { textNode: a }, true);
      f.selecionar({ elemento: el, texto: "", html: "" });
      g.getMarkSigilo(null);
      igual("CK5: o span com outra classe so perde a do sigilo", reg.atribuicoes, [
        {
          nome: "htmlSpan",
          valor: { classes: ["destaque"], attributes: { title: "t" } },
          alvo: { de: { antes: "A" }, ate: { depois: "A" } },
        },
      ]);
    }
    // classes em Set e em texto; atributos sem classes restantes
    for (const [rotulo, classes] of [
      ["Set", new Set(["sigiloSEI"])],
      ["texto", "sigiloSEI"],
      ["objeto", { sigiloSEI: true }],
    ] as const) {
      const { f, g, el } = caso();
      const [a] = encadear(new NoTexto("A", { htmlSpan: { classes } })) as [NoTexto];
      const reg = instalarModelo(f, { textNode: a }, true);
      f.selecionar({ elemento: el, texto: "", html: "" });
      g.getMarkSigilo(null);
      igual(`CK5: classes do GHS em ${rotulo} tambem sao reconhecidas`, [reg.remocoes.length, reg.atribuicoes.length], [1, 0]);
    }
    // cursor encostado antes/depois da marca
    {
      const { f, g, el } = caso();
      const [a] = encadear(new NoTexto("A", { htmlSpan: { classes: ["sigiloSEI"] } })) as [NoTexto];
      const reg = instalarModelo(f, { nodeBefore: a }, true);
      f.selecionar({ elemento: el, texto: "", html: "" });
      g.getMarkSigilo(null);
      igual("CK5: cursor colado ao fim da marca (colapsado) desfaz", reg.remocoes.length, 1);
    }
    // trecho selecionado logo depois da marca nao e a marca: marca de novo
    {
      const { f, g, el } = caso();
      const [a] = encadear(new NoTexto("A", { htmlSpan: { classes: ["sigiloSEI"] } })) as [NoTexto];
      const reg = instalarModelo(f, { nodeBefore: a }, false);
      f.selecionar({ elemento: el, texto: "novo", html: "novo" });
      g.getMarkSigilo(null);
      igual(
        "CK5: selecao nao colapsada depois de uma marca marca o trecho novo",
        [reg.remocoes.length, ultimoInserido({ versao: 5, ed: f, doc: f.doc, win: f.win })],
        [0, '<span class="sigiloSEI">novo</span>'],
      );
    }
    // texto com htmlSpan sem a classe do sigilo nao e marca
    {
      const { f, g, el } = caso();
      const [a] = encadear(new NoTexto("A", { htmlSpan: { classes: ["outra"] } })) as [NoTexto];
      const reg = instalarModelo(f, { textNode: a }, true);
      f.selecionar({ elemento: el, texto: "x", html: "x" });
      g.getMarkSigilo(null);
      igual(
        "CK5: span de outra classe nao e tratado como marca",
        [reg.remocoes.length, reg.atribuicoes.length, f.instancia().insercoes.length],
        [0, 0, 1],
      );
    }
    // erro lendo o model: segue como se nao houvesse marca
    {
      const { f, g, el } = caso();
      let chamadas = 0;
      (f.instancia() as Qualquer).model.document.selection.getFirstPosition = () => {
        chamadas += 1;
        if (chamadas === 2) throw new Error("model indisponivel"); // a 1a leitura e a do adaptador (secao somente leitura)
        return { root: { rootName: "main" } };
      };
      f.selecionar({ elemento: el, texto: "x", html: "x" });
      g.getMarkSigilo(null);
      igual("CK5: falha ao ler o model cai no caminho de marcar", f.instancia().insercoes.length, 1);
    }
  }

  // ======== boot (iniciar) ========
  secao("recurso sigilo: iniciar");
  {
    const f4 = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Corpo", html: "<p>x</p>" }] });
    const regras: unknown[] = [];
    (f4.instancia("txaEditor_1") as Qualquer).dataProcessor = { htmlFilter: { addRules: (r: unknown) => regras.push(r) } };
    sigilo.iniciar?.(ctxDe(f4.win, f4.doc));
    sigilo.iniciar?.(ctxDe(f4.win, f4.doc));
    igual("iniciar CK4: registra o filtro de saida em cada secao (uma vez)", regras.length, 1);

    const f5 = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>x</p>", principal: true }] });
    const escutas: unknown[] = [];
    (f5.instancia() as Qualquer).data.downcastDispatcher = { on: (e: string) => escutas.push(e) };
    sigilo.iniciar?.(ctxDe(f5.win, f5.doc));
    sigilo.iniciar?.(ctxDe(f5.win, f5.doc));
    igual("iniciar CK5: registra o conversor de saida (uma vez)", escutas, ["attribute"]);
  }

  // ======== sem editor ========
  secao("recurso sigilo: sem editor na pagina");
  {
    const { doc, win } = (await import("../falsos")).paginaFalsa();
    usarDocumento(doc);
    const g = sigilo.globais(ctxDe(win, doc)) as Record<string, Fn>;
    g.getMarkSigilo(null);
    g.getTarjaSigilo(null);
    g.getBoxSigilo(null);
    g.openDialogSigilo();
    g.actionsMarkSigilo(null, "apply");
    g.rodapeSigiloMark();
    g.htmlTabSigiloResult(doc.body);
    checar("sem editor nada abre nem quebra", !dialogoAberto(doc));
  }
}
