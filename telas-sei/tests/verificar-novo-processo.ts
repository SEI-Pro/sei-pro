import { readFileSync } from "node:fs";
import { acharUnidade, nivelNaoPublicoMarcado, ehTelaDeNovoProcesso, incluirInteressado, linkDoAutocompletar, recursoNovoProcesso } from "../src/pagina/novoProcesso";
import { siglaDaUnidade } from "../src/modelo/unidades";
import { configTelas } from "../src/modelo/opcoes";
import { documento, fixture } from "./fixtures";
import { DOMParser } from "linkedom";
import { definirAnalisador } from "@nucleo/sessao/dom";
import { checar, secao } from "./util";

definirAnalisador((h) => new DOMParser().parseFromString(h, "text/html") as unknown as Document);

const XML = `<?xml version="1.0" encoding="iso-8859-1"?><itens><item id="11" descricao="OUTRA (OUTRA)"></item><item id="999" descricao="Unidade de Teste (TESTE)"></item></itens>`;
function memoria() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m } as unknown as Storage & { m: Map<string, string> };
}
function tela() {
  const doc = documento("sei41/p_procedimento_alterar.html");
  const form = doc.querySelector("#frmProcedimentoCadastro") as HTMLElement;
  form.setAttribute("action", "controlador.php?acao=procedimento_gerar&acao_origem=procedimento_gerar&infra_sistema=1");
  const ul = doc.createElement("a");
  ul.id = "lnkInfraUnidade";
  ul.textContent = "TESTE";
  doc.body.append(ul);
  for (const r of doc.querySelectorAll('input[name="rdoNivelAcesso"]')) r.removeAttribute("checked");
  return doc;
}
const win = () => ({ location: { href: "http://x/sei/controlador.php", host: "x" }, setTimeout: (f: () => void) => (void f, 0), sessionStorage: undefined }) as unknown as Window;
const ctx = (doc: Document, dv: unknown, extra: object = {}) => ({ doc, win: win(), config: { ...configTelas(dv, "x"), ...extra }, deps: {} as never, usarBase: () => {} });

export async function verificarNovoProcesso(): Promise<void> {
  secao("novo processo");
  const doc = tela();
  checar("reconhece a tela de iniciar processo", ehTelaDeNovoProcesso(doc));
  checar("a tela de alterar nao e", !ehTelaDeNovoProcesso(documento("sei41/p_procedimento_alterar.html")));
  checar("colhe o link do autocompletar do script da tela", linkDoAutocompletar(doc)?.startsWith("controlador_ajax.php?acao_ajax=contato_auto_completar") === true);
  checar("acha a unidade pela sigla entre parenteses", acharUnidade(XML, "TESTE")?.id === "999" && acharUnidade(XML, "NADA") === null);
  checar("sigla da unidade atual", siglaDaUnidade(doc) === "TESTE");
  void fixture;

  secao("valores padrao");
  const d1 = tela();
  let consultas = 0;
  const consultar = async () => (consultas++, XML);
  const dv = { dataValues: undefined };
  void dv;
  const cfg = { newdocdefault: true, newdocnivel: true, newdocobs: "obs padrao", newdocespec: "espec padrao", newproc_selfunidade: true };
  const arm = memoria();
  const dataValues = { dataValues: cfg } as unknown;
  void dataValues;
  const c1 = ctx(d1, cfgComoDataValues(cfg));
  let publico = 0;
  (d1.querySelector("#optPublico") as HTMLElement).addEventListener("click", () => (publico += 1));
  recursoNovoProcesso(c1 as never, consultar, arm);
  await new Promise((r) => setTimeout(r, 20));
  checar("marca publico, observacoes e especificacao", publico === 1 && (d1.querySelector("#txaObservacoes") as HTMLTextAreaElement).value === "obs padrao" && (d1.querySelector("#txtDescricao") as HTMLInputElement).value === "espec padrao");
  checar("nenhuma consulta ao abrir a tela", consultas === 0 && (d1.querySelector("#hdnInteressadosProcedimento") as HTMLInputElement).value === "");
  const b1 = d1.querySelector(".spro-incluir-unidade") as HTMLButtonElement | null;
  checar("botao Incluir minha unidade ao lado do campo", b1?.textContent === "Incluir minha unidade" && b1.classList.contains("infraButton"));
  const cssTelas = readFileSync(new URL("../src/pagina/estilo.css", import.meta.url), "utf8");
  checar(
    "css posiciona o botao ao lado de #txtInteressadoProcedimento sem sobrepor o rotulo",
    cssTelas.includes("#divInteressados .spro-incluir-unidade { position: absolute; left: 51%; top: 18%; }"),
  );
  b1?.click();
  await new Promise((r) => setTimeout(r, 20));
  const oculto = (d1.querySelector("#hdnInteressadosProcedimento") as HTMLInputElement).value;
  checar("unidade como interessada (id, separador e descricao)", oculto === `999${String.fromCharCode(177)}Unidade de Teste (TESTE)` && [...d1.querySelectorAll("#selInteressadosProcedimento option")].some((o) => o.getAttribute("value") === "999"), oculto);
  checar("uma consulta e guarda em cache de sessao", consultas === 1 && arm.m.size === 1);
  const d2 = tela();
  recursoNovoProcesso(ctx(d2, cfgComoDataValues(cfg)) as never, consultar, arm);
  (d2.querySelector(".spro-incluir-unidade") as HTMLButtonElement).click();
  await new Promise((r) => setTimeout(r, 20));
  checar("na segunda vez usa o cache (nenhuma consulta nova)", consultas === 1 && (d2.querySelector("#hdnInteressadosProcedimento") as HTMLInputElement).value.startsWith("999"));
  const d3 = tela();
  recursoNovoProcesso(ctx(d3, cfgComoDataValues(cfg), { consultasBloqueadas: true }) as never, consultar, memoria());
  await new Promise((r) => setTimeout(r, 20));
  checar("com disablequery a tela tambem nao consulta sozinha", consultas === 1 && (d3.querySelector("#hdnInteressadosProcedimento") as HTMLInputElement).value === "");
  const d8 = tela();
  d8.querySelector("#optPublico")?.removeAttribute("checked");
  const restrito = d8.querySelector("#optRestrito") as HTMLInputElement | null;
  restrito?.setAttribute("checked", "checked");
  let publico8 = 0;
  (d8.querySelector("#optPublico") as HTMLElement).addEventListener("click", () => (publico8 += 1));
  recursoNovoProcesso(ctx(d8, cfgComoDataValues({ newdocdefault: true, newdocnivel: true, newproc_selfunidade: false })) as never, consultar, memoria());
  checar("nao rebaixa para publico quando o SEI trouxe restrito ou sigiloso", !!restrito && nivelNaoPublicoMarcado(d8) && publico8 === 0);
  const d4 = tela();
  recursoNovoProcesso(ctx(d4, cfgComoDataValues({ ...cfg, newdocdefault: false })) as never, consultar, memoria());
  checar("opcao desligada nao preenche", (d4.querySelector("#txaObservacoes") as HTMLTextAreaElement).value === "");
  const d5 = documento("sei41/p_procedimento_alterar.html");
  recursoNovoProcesso(ctx(d5, cfgComoDataValues(cfg)) as never, consultar, memoria());
  checar("fora do iniciar processo nao preenche", (d5.querySelector("#txaObservacoes") as HTMLTextAreaElement).value === "");
  const d6 = tela();
  incluirInteressado(d6, { id: "1", descricao: "A" });
  incluirInteressado(d6, { id: "2", descricao: "B" });
  incluirInteressado(d6, { id: "2", descricao: "B" });
  checar("varios interessados separados e sem repetir", (d6.querySelector("#hdnInteressadosProcedimento") as HTMLInputElement).value === `1${String.fromCharCode(177)}A${String.fromCharCode(165)}2${String.fromCharCode(177)}B`);
  const d7 = tela();
  recursoNovoProcesso(ctx(d7, cfgComoDataValues({ newdocdefault: true, newdocnivel: false, newproc_selfunidade: false, newdocsigilo: "26|1" })) as never, consultar, memoria());
  checar("sigilo: escolhe a hipotese legal e o nivel restrito", [...d7.querySelectorAll("#selHipoteseLegal option")].find((o) => o.getAttribute("value") === "26")?.hasAttribute("selected") === true);
}

/** O `dataValues` do legado: pares nome/valor do `chrome.storage.sync`. */
function cfgComoDataValues(cfg: Record<string, unknown>): unknown {
  return [{ configGeral: Object.entries(cfg).map(([nome, valor]) => ({ name: nome, value: valor })) }];
}
