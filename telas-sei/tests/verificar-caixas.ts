import { readFileSync } from "node:fs";
import { DOMParser } from "linkedom";
import { gravarCache, lerCache, lerUnidades, siglaAtual, urlDaTroca } from "../src/modelo/unidades";
import { elegivel, montarTroca, recursoCaixas, recursoTrocaUnidade, substituirCaixa } from "../src/pagina/caixas";
import { checar, disparar, instalarDom, secao } from "./util";

const parse = (h: string) => new DOMParser().parseFromString(h, "text/html") as unknown as Document;
const TELA = readFileSync(new URL("./fixtures/sei5_trocar_unidade.html", import.meta.url), "utf8");
const BARRA = `<html><body><div id="divInfraBarraSistemaPadraoD"><div class="input-group align-self-center"><a id="lnkInfraUnidade" href="#" onclick="window.location.href='controlador.php?acao=infra_trocar_unidade&amp;infra_sistema=1&amp;infra_unidade_atual=110000834&amp;infra_hash=00';">TESTE</a></div></div></body></html>`;
const win = (extra: object = {}) => ({ name: "", location: { href: "http://x/sei/controlador.php", host: "x" }, getComputedStyle: () => ({ display: "block", visibility: "visible" }), setTimeout: (f: () => void) => (void f, 0), clearTimeout() {}, sessionStorage: undefined, ...extra }) as unknown as Window;
function memoria() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m } as unknown as Storage & { m: Map<string, string> };
}

export async function verificarCaixas(): Promise<void> {
  secao("unidades (modelo, tela real do SEI 5)");
  const tela = parse(TELA);
  const us = lerUnidades(tela);
  checar("le a unidade da tela de troca", us.length === 1 && us[0]?.id === "110000834" && us[0]?.sigla === "TESTE" && us[0]?.orgao === "ANTAQ" && us[0]?.descricao === "Unidade de Teste", us);
  const barra = parse(BARRA);
  checar("endereco da troca e sigla atual", urlDaTroca(barra)?.startsWith("controlador.php?acao=infra_trocar_unidade&infra_sistema=1") === true && siglaAtual(barra) === "TESTE");
  const arm = memoria();
  checar("cache vazio", lerCache(arm) === null);
  gravarCache(arm, us);
  checar("cache ida e volta, no formato do legado", lerCache(arm)?.[0]?.id === "110000834" && arm.m.has("unidadesPermissaoSEIPro"));
  arm.setItem("unidadesPermissaoSEIPro", "{x");
  checar("cache quebrado vira nulo", lerCache(arm) === null);

  secao("caixas com busca");
  const doc = instalarDom(`<html><body><form><select id="selA" name="selA" onchange="void 0"><option value="1">Alfa</option><option value="2" selected>Beta</option></select>
<select id="selStaIcone"><option>a</option><option>b</option></select><select multiple><option>a</option><option>b</option></select><select id="um"><option>so</option></select>
<select id="selOculta" style="display:none"><option>a</option><option>b</option></select></form></body></html>`);
  const w = win();
  const sels = [...doc.querySelectorAll("select")] as HTMLSelectElement[];
  checar("elegiveis: so a caixa simples, visivel e fora das excecoes", sels.map((s) => elegivel(w, s)).join() === "true,false,false,false,false");
  const alvo = sels[0]!;
  let mudou = 0;
  alvo.addEventListener("change", () => (mudou += 1));
  const desfazer = substituirCaixa(doc, alvo);
  const combo = doc.querySelector(".spro-caixa-busca") as HTMLElement;
  checar("cria o seletor e esconde a caixa original", !!combo && alvo.style.display === "none" && combo.textContent?.includes("Beta") === true, combo?.textContent);
  disparar(combo, "click");
  const opcao = [...doc.querySelectorAll('[role="option"]')].find((o) => o.textContent?.includes("Alfa")) as HTMLElement | undefined;
  checar("abre a lista com as opcoes", !!opcao);
  if (opcao) {
    disparar(opcao, "mousedown");
    disparar(opcao, "click");
  }
  checar("escolher marca a opcao da caixa original e dispara o change nativo", mudou >= 1 && alvo.options[0]!.hasAttribute("selected") && !alvo.options[1]!.hasAttribute("selected"), { mudou, html: alvo.outerHTML });
  desfazer();
  checar("desfazer devolve a caixa original", alvo.style.display === "" && !doc.querySelector(".spro-caixa-busca"));
  const sem = recursoCaixas({ doc: instalarDom("<html><body><select><option>a</option><option>b</option></select></body></html>"), win: w, config: { caixasInteligentes: false } as never, deps: {} as never, usarBase: () => {} });
  checar("opcao desligada nao mexe", sem === undefined);

  secao("troca de unidade");
  const dbar = parse(BARRA);
  (globalThis as { document?: Document }).document = dbar;
  const chamadas: string[] = [];
  const deps = {
    obterTela: async (u: string) => (chamadas.push(`GET ${u.split("&")[0]}`), parse(TELA)),
    trocar: async (_t: Document, id: string) => (chamadas.push(`POST ${id}`), "http://x/sei/controlador.php?acao=procedimento_controlar"),
  };
  const cache = memoria();
  const ctx = { doc: dbar, win: w, config: { trocaUnidade: true, consultasBloqueadas: false } as never, deps: {} as never, usarBase: () => {} };
  const f = montarTroca(ctx, deps, cache);
  const c = dbar.querySelector("#changeUnidadeSEIPro") as HTMLElement;
  checar("caixa de unidade na barra, com a unidade atual", typeof f === "function" && !!c && c.textContent?.includes("TESTE") === true);
  checar("nenhuma requisicao ate o usuario abrir", chamadas.length === 0);
  disparar(c, "click");
  await new Promise((r) => setTimeout(r, 20));
  checar("ao abrir, uma leitura da lista e cache de sessao", chamadas.join() === "GET controlador.php?acao=infra_trocar_unidade" && lerCache(cache)?.length === 1, chamadas.join());
  disparar(c, "click");
  await new Promise((r) => setTimeout(r, 20));
  checar("abrir de novo nao repete", chamadas.length === 1);
  checar("bloqueada por disablequery nao monta", recursoTrocaUnidade({ ...ctx, doc: parse(BARRA), config: { trocaUnidade: true, consultasBloqueadas: true } as never }) === undefined);
  checar("opcao desligada nao monta", recursoTrocaUnidade({ ...ctx, doc: parse(BARRA), config: { trocaUnidade: false, consultasBloqueadas: false } as never }) === undefined);
  checar("dentro do quadro do processo nao monta", recursoTrocaUnidade({ ...ctx, doc: parse(BARRA.replace("<div id=\"divInfraBarraSistemaPadraoD\"", "<iframe id=\"ifrArvore\"></iframe><div id=\"divInfraBarraSistemaPadraoD\"")), config: { trocaUnidade: true, consultasBloqueadas: false } as never }) === undefined);
}
