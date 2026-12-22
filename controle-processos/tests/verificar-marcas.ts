import { readFileSync } from "node:fs";
import { DOMParser } from "linkedom";
import { configControle } from "../src/modelo/opcoes";
import { aplicarContador, contarNaoVisualizados } from "../src/pagina/contador";
import { iniciar } from "../src/pagina/iniciar";
import { aplicarEspecificacao, aplicarNomes, aplicarUrgenteTrancado, nomeCurto } from "../src/pagina/marcas";
import { checar, instalarDom, secao } from "./util";

const FIXTURE = new URL("../../sei-nucleo/tests/fixtures/sei41/caixa.html", import.meta.url);

function caixa(): Document {
  const html = readFileSync(FIXTURE, "utf8");
  const doc = new DOMParser().parseFromString(html, "text/html") as unknown as Document;
  (globalThis as { document?: Document }).document = doc;
  return doc;
}

export async function verificarMarcas(): Promise<void> {
  secao("opcoes");
  const c = configControle(undefined);
  checar("sem configuracao: padroes do legado", c.contador && c.prazos && c.naoLido && !c.especificacao && !c.nomesUsuarios && !c.reabertura);
  const dv = JSON.stringify([{ configGeral: [{ name: "especificaprocesso", value: true }, { name: "contadoricone", value: false }, { name: "reaberturaprogramada_periodo", value: "24" }, { name: "ferramentasia", value: true }] }]);
  const c2 = configControle(dv, "ANTAQ Pro");
  checar("marcadas e desligadas", c2.especificacao && !c2.contador && c2.periodoReaberturaHoras === 24);
  checar("ANTAQ Pro sem agente nem estudio", !c2.agenteIa && !c2.estudioFluxo && configControle(dv, "SEI Pro").agenteIa);

  secao("marcas");
  checar("nome curto", nomeCurto("Atribuído para Maria da Silva Souza") === "Maria Souza" && nomeCurto("Atribuído para Pedro Soares") === "Pedro Soares");
  const doc = caixa();
  aplicarEspecificacao(doc);
  aplicarEspecificacao(doc);
  const espec = [...doc.querySelectorAll(".especifProc")];
  checar("especificacao sem duplicar", espec.length > 0 && espec.length === new Set(espec.map((e) => e.nextElementSibling)).size, espec.length);
  checar("texto da especificacao", espec.some((e) => (e.textContent ?? "").includes("Dila")), espec.map((e) => e.textContent));
  aplicarNomes(doc);
  aplicarNomes(doc);
  checar("nome completo do atribuido", [...doc.querySelectorAll('a[href*="procedimento_atribuicao_listar"]')].some((a) => a.textContent === "Pedro Soares" && a.getAttribute("data-spro-login") === "pedro.soares"));
  const t = doc.querySelector('a[href*="acao=procedimento_trabalhar"]') as HTMLAnchorElement;
  t.setAttribute("onmouseover", "return infraTooltipMostrar('(URGENTE) x','y');");
  aplicarUrgenteTrancado(doc, false);
  aplicarUrgenteTrancado(doc, false);
  checar("urgente uma vez", t.querySelectorAll("div.urgentePro").length === 1 && t.closest("tr")!.classList.contains("urgentePro"));
  t.setAttribute("onmouseover", "return infraTooltipMostrar('(TRANCADO) x','y');");
  aplicarUrgenteTrancado(doc, false);
  checar("trancado so no Lab", !t.classList.contains("trancadoPro"));
  aplicarUrgenteTrancado(doc, true);
  checar("trancado no Lab", t.classList.contains("trancadoPro") && t.querySelectorAll("div.trancadoPro").length === 1);

  secao("contador");
  const d2 = instalarDom('<html><head><link rel="shortcut icon" href="a.ico"><link rel="icon" href="a.svg"></head><body><a class="processoNaoVisualizado">1</a><a class="processoNaoVisualizado">2</a></body></html>');
  checar("conta nao visualizados", contarNaoVisualizados(d2) === 2);
  const n = await aplicarContador(d2, (qtd) => `data:image/png;base64,${qtd}`);
  const hrefs = [...d2.querySelectorAll("link")].map((l) => l.getAttribute("href"));
  checar("troca todos os icones", n === 2 && hrefs.every((x) => x === "data:image/png;base64,2") && d2.querySelector("link")!.getAttribute("data-spro-icone") === "a.ico", hrefs);
  const d3 = instalarDom('<html><head><link rel="icon" href="a.svg"></head><body></body></html>');
  checar("sem nao visualizado nada muda", (await aplicarContador(d3, () => "x")) === 0 && d3.querySelector("link")!.getAttribute("href") === "a.svg");

  secao("iniciar");
  const d4 = caixa();
  const win = Object.assign(d4.defaultView ?? ({} as Window), {});
  (win as { top?: unknown }).top = win;
  const ctl = await iniciar(d4, win as Window, { lerDataValues: async () => dv, produto: "SEI Pro", estilo: "" });
  checar("inicia e marca o documento", !!ctl && d4.documentElement.hasAttribute("data-seipro-controle-processos") && d4.querySelectorAll(".especifProc").length > 0);
  checar("segunda chamada nao refaz", (await iniciar(d4, win as Window, { lerDataValues: async () => dv, produto: "", estilo: "" })) === null);
  const d6 = caixa();
  const guardado: Record<string, string> = {};
  const w6 = Object.assign(d6.defaultView ?? ({} as Window), { localStorage: { getItem: (k: string) => guardado[k] ?? null, setItem: (k: string, v: string) => { guardado[k] = v; } } });
  (w6 as { top?: unknown }).top = w6;
  await iniciar(d6, w6 as Window, { lerDataValues: async () => dv, produto: "SEI Pro", estilo: "" });
  checar("grava usuarioSistema em optionsPro", JSON.parse(guardado.optionsPro ?? "{}").usuarioSistema === d6.querySelector("#lnkUsuarioSistema")!.getAttribute("title"), guardado);
  const d5 = instalarDom("<html><body><p>nada</p></body></html>");
  const w5 = Object.assign(d5.defaultView ?? ({} as Window), {});
  (w5 as { top?: unknown }).top = w5;
  checar("sem tabelas nao age", (await iniciar(d5, w5 as Window, { lerDataValues: async () => undefined, produto: "", estilo: "" })) === null);
}

export async function verificarAvisoPaginacao(): Promise<void> {
  secao("aviso da lista paginada");
  const { avisoDePaginacao } = await import("../src/pagina/paginacao");
  const d = caixa();
  const paginada = d.querySelector('select[id$="PaginacaoSuperior"] option:nth-child(2)') !== null;
  checar("fixture e paginada", paginada);
  checar("opcao desligada nao avisa", avisoDePaginacao(d, false) === false && d.querySelector(".spro-aviso-paginacao") === null);
  checar("ligada, paginada e sem grade avisa uma vez", avisoDePaginacao(d, true) === true && avisoDePaginacao(d, true) === true && d.querySelectorAll(".spro-aviso-paginacao").length === 1);
  d.documentElement.setAttribute("data-spro-grade", "");
  checar("com a grade ligada o aviso some", avisoDePaginacao(d, true) === false && d.querySelector(".spro-aviso-paginacao") === null);
}

export async function verificarLocalizar(): Promise<void> {
  secao("localizar pelo link da linha");
  const { prelocalizar, linkSeguro } = await import("../src/pagina/localizar");
  const vistos: string[] = [];
  await prelocalizar({ localizarPorLink: async (n: string, l: string) => { vistos.push(`${n}|${l}`); } } as never, "1", "controlador.php?x");
  checar("usa o href da linha", vistos[0] === "1|controlador.php?x", vistos);
  await prelocalizar({ localizarPorLink: async () => { throw new Error("x"); } } as never, "1", "controlador.php?x");
  await prelocalizar({} as never, "1", undefined);
  checar("falha ou sem href nao quebra (o nucleo cai na pesquisa)", true);
  checar("link de reabertura so http(s) ou controlador", linkSeguro("javascript:alert(1)") === "#" && linkSeguro("controlador.php?acao=x").startsWith("controlador") && linkSeguro("https://sei/x") === "https://sei/x");
}
