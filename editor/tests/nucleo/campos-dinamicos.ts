import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseHTML } from "linkedom";
import { criarAdaptador } from "../../src/adaptador";
import {
  camposDoProcesso,
  converterLinksProtocoloCk5,
  type DadosProcesso,
  htmlLinksProtocolo,
  listaDadosEditor,
  type OpcoesDocumentos,
  qrDoProcesso,
  somaDeTag,
  substituirCampos,
  substituirPrimeira,
  textoDosCampos,
} from "../../src/nucleo/campos-dinamicos";
import type { Contexto } from "../../src/recursos/tipos";
import { hashTags } from "../../src/util/texto";
import { criarCk4, criarCk5, type FalsoCk5 } from "../falsos";
import { comUnidade } from "../recursos/dados-processo";
import { checar, igual, secao } from "../util";

const aqui = dirname(fileURLToPath(import.meta.url));
const ler = (arquivo: string) => JSON.parse(readFileSync(join(aqui, arquivo), "utf8"));

interface Legado {
  url: string;
  texto: Array<{ html: string; saida: string }>;
  substituir: Array<{ html: string; regex: string; flags: string; saida: string }>;
  links: Array<{ html: string; saida: string }>;
  lista: string[][];
  campos: Array<{ tags: string[]; citacaodoc?: string; parcial?: boolean; saida: Record<string, string | null> }>;
  soma: Array<{ tag: string; saida: string }>;
}
const LEGADO = ler("../legado-campos.json") as Legado;
const dados = (): DadosProcesso => ler("../fixtures/dados-processo.json");
/** A data fixa do legado congelado (2026-12-06), ao meio-dia local. */
const HOJE = new Date(2026, 11, 6, 12);
const DOC_ATUAL = new URL(LEGADO.url).searchParams.get("id_documento");
const opcoesDocs = (citacaodoc?: string): OpcoesDocumentos => ({
  citacao: citacaodoc === "citacaodoc_4" ? "" : "SEI nº ",
  cita4: citacaodoc === "citacaodoc_4",
  idDocumentoAtual: DOC_ATUAL,
});

const ctxDe = (doc: Document, win: Window): Contexto => ({
  adaptador: criarAdaptador(win),
  doc,
  win,
  base: "",
  checkOpcao: () => true,
  verifyOpcao: () => false,
});

/** Poe na janela falsa o que o legado deixa em `window` (dados do processo) e a unidade no cabecalho, e o endereco do editor. */
function prepararJanela(win: Window, d: DadosProcesso = dados()): void {
  const w = win as unknown as Record<string, unknown>;
  w.dadosProcessoPro = d;
  comUnidade(win.document, "SEPRO");
  w.location = { href: LEGADO.url };
}

function paragrafos(html: string): Element[] {
  const { document } = parseHTML(`<!doctype html><html><body>${html}</body></html>`);
  return [...document.querySelectorAll("p")] as unknown as Element[];
}

function verificarPuras(): void {
  secao("nucleo campos-dinamicos: funcoes puras iguais ao legado congelado");
  for (const [i, t] of LEGADO.texto.entries()) igual(`textoDosCampos ${i}`, textoDosCampos(paragrafos(t.html)), t.saida);
  const comEstilo = textoDosCampos(paragrafos(LEGADO.texto[1]?.html ?? ""));
  igual("textoDosCampos: nem o #e4e4e4 do <style> do <p> nem o rodape #_contem_2_marcas_sigilo viram campo", hashTags(comEstilo), [
    "campo",
  ]);

  const trocar = (html: string, regex: RegExp, texto: string): string => {
    const { document } = parseHTML(`<!doctype html><html><body>${html}</body></html>`);
    substituirPrimeira(document.body as unknown as Element, regex, () => [document.createTextNode(texto) as unknown as Node]);
    return document.body.innerHTML;
  };
  const analisado = (html: string): string => parseHTML(`<!doctype html><html><body>${html}</body></html>`).document.body.innerHTML;
  for (const [i, s] of LEGADO.substituir.entries())
    igual(`substituirPrimeira ${i}`, trocar(s.html, new RegExp(s.regex, s.flags), "[X]"), analisado(s.saida));
  igual(
    "substituirPrimeira: so a 1a ocorrencia fora de <style>",
    trocar("<style>p{color:#hoje}</style>#hoje #hoje", /#hoje/i, "H"),
    "<style>p{color:#hoje}</style>H #hoje",
  );
  igual(
    "substituirPrimeira: #campo dentro de atributo nao e tocado",
    trocar('<img alt="#hoje" title="#hoje"><a href="#hoje">#hoje</a>', /#hoje/i, "H"),
    '<img alt="#hoje" title="#hoje"><a href="#hoje">H</a>',
  );
  igual(
    "substituirPrimeira: campo partido em <span> segue como esta (igual ao legado)",
    trocar("#ho<span>je</span>", /#hoje/i, "H"),
    "#ho<span>je</span>",
  );
  {
    const { document } = parseHTML("<!doctype html><html><body></body></html>");
    for (const t of ["antes #ho", "je depois"]) document.body.appendChild(document.createTextNode(t));
    substituirPrimeira(document.body as unknown as Element, /#hoje/i, () => [document.createTextNode("H") as unknown as Node]);
    igual("substituirPrimeira: campo em dois nos de texto vizinhos (digitacao) e trocado", document.body.innerHTML, "antes H depois");
  }

  for (const [i, l] of LEGADO.links.entries()) {
    const { document } = parseHTML(`<!doctype html><html><body>${l.html}</body></html>`);
    converterLinksProtocoloCk5(document.body as unknown as ParentNode);
    igual(`converterLinksProtocoloCk5 ${i}`, document.body.innerHTML, l.saida);
  }
  const { window: janela } = parseHTML("<!doctype html><html><body></body></html>");
  const Parser = (janela as unknown as { DOMParser: typeof DOMParser }).DOMParser;
  const link = LEGADO.links[0] as { html: string; saida: string };
  igual("htmlLinksProtocolo CK5: o link do processo vira a.ancora_sei fora do span", htmlLinksProtocolo(link.html, 5, Parser), link.saida);
  igual("htmlLinksProtocolo CK4: devolve igual", htmlLinksProtocolo(link.html, 4, Parser), link.html);
  igual("htmlLinksProtocolo CK5 sem lnkSei: devolve igual", htmlLinksProtocolo("<b>x</b>", 5, Parser), "<b>x</b>");

  const lista = listaDadosEditor(dados(), HOJE);
  igual("listaDadosEditor: primeiro item vazio", lista[0], ["", ""]);
  igual("listaDadosEditor: mesma ordem, rotulos e valores do arrayDadosEditor", lista.slice(1), LEGADO.lista.slice(1));
  igual(
    "listaDadosEditor: o QR Code entra no item do QR",
    listaDadosEditor(dados(), HOJE, "<img>").find((i) => i[0] === "QRCode do Processo"),
    ["QRCode do Processo", "<img>"],
  );

  for (const [i, caso] of LEGADO.campos.entries()) {
    const d = dados();
    if (caso.parcial) {
      const p = d.propProcesso;
      delete p.txtProtocoloExibir;
      delete p.txtDtaGeracaoExibir;
      p.hdnNomeTipoProcedimento = "  ";
      p.txaObservacoes = [];
      delete d.listDocumentos;
    }
    igual(
      `camposDoProcesso ${i} (${caso.tags.join(",")})`,
      camposDoProcesso(caso.tags, d, "SEPRO", HOJE, { docs: opcoesDocs(caso.citacaodoc) }),
      caso.saida,
    );
  }

  for (const s of LEGADO.soma) igual(`somaDeTag ${s.tag}`, somaDeTag(s.tag, dados(), HOJE, opcoesDocs()), s.saida);
}

function verificarDesviosDeliberados(): void {
  secao("nucleo campos-dinamicos: correcoes em relacao ao legado");
  const acesso = (nivel: string) => {
    const d = dados();
    d.propProcesso.rdoNivelAcesso = nivel;
    return {
      item: listaDadosEditor(d, HOJE).find((i) => i[0].startsWith("Nível de Acesso")),
      campo: camposDoProcesso(["acesso"], d, "SEPRO", HOJE).acesso,
      texto: camposDoProcesso(["acesso_texto"], d, "SEPRO", HOJE).acesso,
    };
  };
  igual("acesso restrito (o legado dava null)", acesso("1"), {
    item: ["Nível de Acesso: Restrito", "Restrito"],
    campo: '<span class="ancoraSei dynamicField">&#128274;&nbsp; <span>Restrito</span></span>',
    texto: "Restrito",
  });
  igual("acesso sigiloso (o legado dava null)", acesso("2"), {
    item: ["Nível de Acesso: Sigiloso", "Sigiloso"],
    campo: '<span class="ancoraSei dynamicField">&#9940;&nbsp; <span>Sigiloso</span></span>',
    texto: "Sigiloso",
  });
  const semNivel = dados();
  delete semNivel.propProcesso.rdoNivelAcesso;
  checar(
    "sem nivel de acesso: sem o item 'Nivel de Acesso: null'",
    !listaDadosEditor(semNivel, HOJE).some((i) => i[0].startsWith("Nível de Acesso")),
  );

  // documento relativo ao atual quando o atual NAO e o ultimo (o legado contava a partir do fim da lista)
  const noMeio = { ...opcoesDocs(), idDocumentoAtual: "100000202" };
  const id = (html: string) => /lnkSei(\d+)/.exec(html)?.[1] ?? "";
  igual(
    "documento+1 / documento-1 relativos ao documento atual do meio da lista",
    [id(somaDeTag("documento+1", dados(), HOJE, noMeio)), id(somaDeTag("documento-1", dados(), HOJE, noMeio))],
    ["100000203", "100000201"],
  );
  igual("documento-atual no meio da lista", id(somaDeTag("documento-atual", dados(), HOJE, noMeio)), "100000202");
  const semObs = dados();
  semObs.propProcesso.txaObservacoes = [];
  igual(
    "observacao sem observacoes: vazio (o legado lancava)",
    somaDeTag("observacao1", semObs, HOJE),
    '<span class="ancoraSei dynamicField"></span>',
  );
  igual("tag sem campo correspondente volta escapada", somaDeTag("x<b>-1", dados(), HOJE), "x&lt;b&gt;-1");
  // processo sem interessados (sei5-local): o joinAnd([]) do legado escrevia " e " e contava como substituido
  const semInteressados = dados();
  semInteressados.propProcesso.selInteressadosProcedimento = [];
  semInteressados.propProcesso.selAssuntos_select = [];
  const vazios = (tags: string[]) => {
    const c = camposDoProcesso(tags, semInteressados, "SEPRO", HOJE);
    return [c.interessados, c.assuntos];
  };
  igual("lista vazia de interessados/assuntos: sem valor (o legado dava ' e ')", vazios([]), [null, null]);
  igual("lista vazia com _lista: sem valor", vazios(["interessados_lista", "assuntos_lista"]), [null, null]);
}

function verificarQr(): void {
  secao("nucleo campos-dinamicos: QR Code do processo");
  const { doc, win } = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Corpo do Texto", html: "<p>x</p>" }] });
  prepararJanela(win);
  igual("sem canvas na pagina: vazio", qrDoProcesso(dados(), win), "");
  const opcoes: Array<Record<string, unknown>> = [];
  const desenhar: NonNullable<Parameters<typeof qrDoProcesso>[2]> = (_doc, o) => {
    opcoes.push(o as unknown as Record<string, unknown>);
    const img = doc.createElement("img");
    img.setAttribute("src", "data:image/png;base64,QR");
    return img;
  };
  igual("a imagem do QR", qrDoProcesso(dados(), win, desenhar), '<img src="data:image/png;base64,QR">');
  igual(
    "o QR leva ao processo (procedimento_trabalhar com o id_procedimento do editor)",
    opcoes[0]?.text,
    "https://sei.exemplo.gov.br/sei/controlador.php?acao=procedimento_trabalhar&id_procedimento=100000123",
  );
  igual("opcoes do legado", [opcoes[0]?.size, opcoes[0]?.ecLevel, opcoes[0]?.label], [150, "L", "SEI Pro Lab"]);
}

const CORPO = "<p>Processo #processo em #hoje e #inexistente</p>";

async function verificarSubstituicao(): Promise<void> {
  secao("nucleo campos-dinamicos: substituir os campos no documento");
  // ---------- CK4 ----------
  {
    const f = criarCk4({
      secoes: [
        { nome: "txaEditor_1", titulo: "Cabeçalho", html: "<p>#processo</p>", somenteLeitura: true },
        { nome: "txaEditor_2", titulo: "Corpo do Texto", html: CORPO },
      ],
    });
    prepararJanela(f.win);
    const c = ctxDe(f.doc, f.win);
    let recusas = 0;
    c.adaptador.aoRecusarEscrita(() => {
      recusas += 1;
    });
    const corpo = f.instancia("txaEditor_2");
    const r = substituirCampos(c, corpo, HOJE);
    igual("[CK4] #processo, #hoje e #inexistente: 2 substituidos e 1 nao", r, { substituidos: 2, naoSubstituidos: 1 });
    const link = corpo.corpo.querySelector("span[data-cke-linksei] > a.ancoraSei");
    igual(
      "[CK4] numero do processo no formato do CK4 (span[data-cke-linksei] > a.ancoraSei)",
      [link?.id, link?.textContent],
      ["lnkSei100000123", "00000.000000/2026-00"],
    );
    checar("[CK4] a data por extenso entra no lugar de #hoje", corpo.corpo.textContent?.includes("6 de dezembro de 2026") === true);
    igual(
      "[CK4] #inexistente fica marcado (span.hashField)",
      corpo.corpo.querySelector("span.hashField")?.getAttribute("data-hash"),
      "inexistente",
    );
    igual("[CK4] um passo de desfazer (2 snapshots)", corpo.snapshots, 2);

    const antesDoAtributo = [...corpo.corpo.childNodes];
    corpo.corpo.replaceChildren(
      ...paragrafos('<p><img src="data:image/png;base64,A" alt="#ano" title="#ano"> Ano #ano</p>').map((p) =>
        corpo.corpo.ownerDocument.importNode(p, true),
      ),
    );
    const rAtributo = substituirCampos(c, corpo, HOJE);
    const imagem = corpo.corpo.querySelector("img");
    igual(
      "[CK4] #campo dentro de atributo fica literal e nao vira marcacao",
      [imagem?.getAttribute("alt"), imagem?.getAttribute("title"), corpo.corpo.querySelectorAll("img").length, rAtributo],
      ["#ano", "#ano", 1, { substituidos: 1, naoSubstituidos: 0 }],
    );
    corpo.corpo.replaceChildren(...antesDoAtributo);

    const r2 = substituirCampos(c, corpo, HOJE);
    igual(
      "[CK4] de novo: so o nao substituido, sem aninhar a marca",
      [r2, corpo.corpo.querySelectorAll(".hashField").length],
      [{ substituidos: 0, naoSubstituidos: 1 }, 1],
    );

    // o legado (CK4) trocava todas as marcas pelo conteudo da PRIMEIRA
    corpo.corpo.replaceChildren(...paragrafos("<p>#aaa e #bbb</p>").map((p) => corpo.corpo.ownerDocument.importNode(p, true)));
    substituirCampos(c, corpo, HOJE);
    substituirCampos(c, corpo, HOJE);
    igual(
      "[CK4] duas marcas diferentes continuam diferentes na 2a vez",
      [...corpo.corpo.querySelectorAll(".hashField")].map((s) => s.textContent),
      ["#aaa", "#bbb"],
    );

    // texto do SEI com tags aparece escapado; campo personalizado: o da unidade atual vence o de outra
    corpo.corpo.replaceChildren(
      ...paragrafos("<p>#especificacao #gestor #prazo</p>").map((p) => corpo.corpo.ownerDocument.importNode(p, true)),
    );
    const r3 = substituirCampos(c, corpo, HOJE);
    igual("[CK4] especificacao e personalizados: 3 substituidos", r3, { substituidos: 3, naoSubstituidos: 0 });
    checar("[CK4] o <b> da especificacao nao vira elemento", !corpo.corpo.querySelector("b"), corpo.corpo.innerHTML);
    checar(
      "[CK4] ... aparece como texto",
      corpo.corpo.textContent?.includes("Especificação com <b>negrito</b> & 'aspas'") === true,
      corpo.corpo.textContent,
    );
    checar(
      "[CK4] #gestor da unidade atual e #prazo de outra unidade",
      corpo.corpo.textContent?.includes("Ciclano <Gestor> & Cia") === true && corpo.corpo.textContent?.includes("30 dias") === true,
      corpo.corpo.textContent,
    );

    // secao somente leitura: recusa e avisa, nada muda
    const cab = f.instancia("txaEditor_1");
    const r4 = substituirCampos(c, cab, HOJE);
    igual(
      "[CK4] secao somente leitura: recusa",
      [r4.recusado, recusas, cab.corpo.innerHTML, cab.snapshots],
      [true, 1, "<p>#processo</p>", 0],
    );

    // sem os dados do processo: nada a fazer
    (f.win as unknown as Record<string, unknown>).dadosProcessoPro = undefined;
    igual("[CK4] sem dadosProcessoPro: nada", substituirCampos(c, corpo, HOJE), { substituidos: 0, naoSubstituidos: 0 });
  }

  // ---------- CK5 ----------
  {
    const f: FalsoCk5 = criarCk5({
      secoes: [
        { raiz: "cab", label: "Cabeçalho", html: "<p>#processo</p>", somenteLeitura: true },
        { raiz: "main", label: "Corpo do Texto", html: CORPO, principal: true },
      ],
    });
    const inst = f.montar();
    inst.dadosPorRaiz.main = CORPO;
    inst.dadosPorRaiz.cab = "<p>#processo</p>";
    prepararJanela(f.win);
    const c = ctxDe(f.doc, f.win);
    let recusas = 0;
    c.adaptador.aoRecusarEscrita(() => {
      recusas += 1;
    });
    let gravacoes = 0;
    const gravar = inst.data.set;
    inst.data.set = (v) => {
      gravacoes += 1;
      gravar(v);
    };
    f.selecionar({ raiz: "main", elemento: f.elemento("main").querySelector("p") });
    const r = substituirCampos(c, inst, HOJE);
    igual("[CK5] #processo, #hoje e #inexistente: 2 substituidos e 1 nao", r, { substituidos: 2, naoSubstituidos: 1 });
    const { document: gravado } = parseHTML(`<!doctype html><html><body>${inst.dadosPorRaiz.main}</body></html>`);
    const a = gravado.querySelector("a.ancora_sei");
    igual(
      "[CK5] numero do processo no formato do CK5 (a.ancora_sei fora do span)",
      [a?.id, a?.textContent, a?.parentElement?.tagName],
      ["lnkSei100000123", "00000.000000/2026-00", "P"],
    );
    checar(
      "[CK5] sem span[data-cke-linksei] nem a.ancoraSei de protocolo",
      !gravado.querySelector("span[data-cke-linksei], a.ancoraSei[id^=lnkSei]"),
    );
    checar("[CK5] a data por extenso entra no lugar de #hoje", gravado.body.textContent?.includes("6 de dezembro de 2026") === true);
    igual("[CK5] um passo de desfazer (uma gravacao do corpo)", gravacoes, 1);

    const gravacoesAntes = gravacoes;
    inst.dadosPorRaiz.main = '<p><img src="data:image/png;base64,A" alt="#ano"> Ano #ano</p>';
    f.elemento("main").replaceChildren(...paragrafos(inst.dadosPorRaiz.main).map((p) => f.doc.importNode(p, true)));
    substituirCampos(c, inst, HOJE);
    const { document: comImagem } = parseHTML(`<!doctype html><html><body>${inst.dadosPorRaiz.main}</body></html>`);
    igual(
      "[CK5] #campo dentro de atributo fica literal",
      [comImagem.querySelector("img")?.getAttribute("alt"), comImagem.body.textContent?.includes("#ano") === false],
      ["#ano", true],
    );
    gravacoes = gravacoesAntes;

    // texto do SEI com tags aparece escapado
    inst.dadosPorRaiz.main = "<p>#especificacao</p>";
    f.elemento("main").replaceChildren(...paragrafos("<p>#especificacao</p>").map((p) => f.doc.importNode(p, true)));
    substituirCampos(c, inst, HOJE);
    const { document: g2 } = parseHTML(`<!doctype html><html><body>${inst.dadosPorRaiz.main}</body></html>`);
    checar(
      "[CK5] o <b> da especificacao nao vira elemento",
      !g2.querySelector("b") && /&lt;b&gt;negrito/.test(inst.dadosPorRaiz.main ?? ""),
    );

    // cursor numa secao somente leitura (Cabecalho): a troca e sempre no Corpo, entao segue sem recusar (como o legado)
    inst.dadosPorRaiz.main = CORPO;
    f.elemento("main").replaceChildren(...paragrafos(CORPO).map((p) => f.doc.importNode(p, true)));
    f.selecionar({ raiz: "cab", elemento: f.elemento("cab").querySelector("p") });
    const r2 = substituirCampos(c, inst, HOJE);
    igual(
      "[CK5] cursor no Cabecalho somente leitura: troca no Corpo, sem recusa",
      [r2, recusas, gravacoes, inst.dadosPorRaiz.cab],
      [{ substituidos: 2, naoSubstituidos: 1 }, 0, 3, "<p>#processo</p>"],
    );
    checar("[CK5] ... o Corpo recebeu o link do processo", /class="ancora_sei"/.test(inst.dadosPorRaiz.main ?? ""));

    // falha dentro da troca: avisa no console em vez de virar "0 substituidos" calado
    const avisos: unknown[][] = [];
    const warnOriginal = console.warn;
    const parserOriginal = (f.win as unknown as Record<string, unknown>).DOMParser;
    (f.win as unknown as Record<string, unknown>).DOMParser = class {
      parseFromString(): never {
        throw new Error("parser quebrado");
      }
    };
    console.warn = (...a: unknown[]) => {
      avisos.push(a);
    };
    try {
      inst.dadosPorRaiz.main = CORPO;
      f.selecionar({ raiz: "main", elemento: f.elemento("main").querySelector("p") });
      const r3 = substituirCampos(c, inst, HOJE);
      igual("[CK5] falha na troca: nada substituido", r3, { substituidos: 0, naoSubstituidos: 0 });
    } finally {
      console.warn = warnOriginal;
      (f.win as unknown as Record<string, unknown>).DOMParser = parserOriginal;
    }
    checar(
      "[CK5] ... e avisa no console com o prefixo [SEIPro]",
      avisos.some((a) => String(a[0]).startsWith("[SEIPro]") && a.some((x) => x instanceof Error)),
      avisos,
    );
  }
}

export async function verificarNucleoCamposDinamicos(): Promise<void> {
  verificarPuras();
  verificarDesviosDeliberados();
  verificarQr();
  await verificarSubstituicao();
}
