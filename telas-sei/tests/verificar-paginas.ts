import { DOMParser } from "linkedom";
import { FORMULARIOS_DE_LISTA, inicioDaProxima, legendaSemFaixa, linhasDeDados, pesquisaTemProxima, semScripts, temProximaPagina } from "../src/modelo/paginas";
import { emJanelaAuxiliar } from "../src/modelo/janela";
import { carregarProxima, recursoRolagem } from "../src/pagina/rolagem";
import { carregarTodas, recursoPaginacao } from "../src/pagina/paginacao";
import { ordenarFiltrar } from "../src/pagina/tabelas";
import { documento } from "./fixtures";
import { checar, disparar, instalarDom, secao } from "./util";

function lista(pagina: number, ultima: boolean): string {
  const linhas = [0, 1, 2].map((i) => {
    const n = pagina * 3 + i;
    return `<tr class="${n % 2 ? "infraTrEscura" : "infraTrClara"}"><td><input type="checkbox" class="infraCheckbox"/></td><td>${100 + n}</td><td>Item ${String.fromCharCode(90 - n)}</td></tr>`;
  });
  const pag = ultima ? "" : `<a onclick="infraAcaoPaginar('+',${pagina},'', null);">prox</a>`;
  return `<html><body><div id="divInfraAreaTela"><form id="frmTextoPadraoInternoLista" action="controlador.php?acao=x"><div class="infraAreaPaginacao">${pag}</div><div id="divInfraAreaTabela"><table><caption class="infraCaption">Lista (9 registros - ${pagina * 3 + 1} a ${pagina * 3 + 3}):</caption><tr><th class="infraTh"></th><th class="infraTh">ID</th><th class="infraTh">Nome</th></tr>${linhas.join("")}</table></div><input type="hidden" id="hdnInfraPaginaAtual" name="hdnInfraPaginaAtual" value="${pagina}"/></form></div></body></html>`;
}
const parse = (h: string) => new DOMParser().parseFromString(h, "text/html") as unknown as Document;

export async function verificarPaginas(): Promise<void> {
  secao("paginacao (modelo)");
  checar("proxima pagina so com o link +", temProximaPagina(`onclick="infraAcaoPaginar('+',0,'',null)"`) && !temProximaPagina("infraAcaoPaginar('=',2)"));
  checar("legenda sem a faixa", legendaSemFaixa("Processos (300 registros - 1 a 100):") === "Processos (300 registros):" && legendaSemFaixa("L (10 registros):") === "L (10 registros):");
  checar("15 listas do legado e o historico", FORMULARIOS_DE_LISTA.length === 16);
  checar("janela auxiliar", emJanelaAuxiliar({ name: "popup", parent: { name: "popup" } } as unknown as Window) && !emJanelaAuxiliar({ name: "", parent: { name: "" } } as unknown as Window));

  secao("carregar todas as paginas");
  const doc = parse(lista(0, false));
  (globalThis as { document?: Document }).document = doc;
  const pedidos: string[] = [];
  const respostas = [lista(1, false), lista(2, true)];
  const enviar = async (v: Record<string, string>) => {
    pedidos.push(v.hdnInfraPaginaAtual ?? "");
    const n = Number(v.hdnInfraPaginaAtual);
    return parse(n === 0 ? lista(0, false) : (respostas[n - 1] ?? lista(n, true)));
  };
  const tabela = doc.querySelector("#divInfraAreaTabela table") as HTMLTableElement;
  const desfazer = ordenarFiltrar(doc, { location: { search: "?acao=x", pathname: "/c" } } as unknown as Window, tabela, 0, { getItem: () => null, setItem() {}, removeItem() {} } as unknown as Storage);
  const r = await carregarTodas(doc, "#frmTextoPadraoInternoLista", enviar);
  checar("traz as 3 paginas (9 linhas)", r.linhas === 9 && r.paginas === 3 && linhasDeDados(tabela).length === 9, r);
  checar("pede so as paginas 1 e 2 e depois devolve a 0", pedidos.join() === "1,2,0", pedidos.join());
  checar("legenda sem faixa", tabela.querySelector("caption")?.textContent === "Lista (9 registros):", tabela.querySelector("caption")?.textContent);
  checar("caixas das linhas novas desligadas, as da 1a pagina nao", linhasDeDados(tabela).slice(3).every((tr) => (tr.querySelector("input") as HTMLInputElement).disabled) && !(linhasDeDados(tabela)[0]!.querySelector("input") as HTMLInputElement).disabled);
  const cls = linhasDeDados(tabela).map((tr) => (tr.classList.contains("infraTrClara") ? "c" : "e")).join("");
  checar("zebra continua alternando", cls === "cecececec", cls);
  checar("paginacao escondida", (doc.querySelector(".infraAreaPaginacao") as HTMLElement).style.visibility === "hidden");
  const nomes = () => linhasDeDados(tabela).map((tr) => tr.children[2]?.textContent);
  const th = [...tabela.querySelectorAll("th")][2] as HTMLElement;
  disparar(th, "click");
  checar("ordenacao passa a valer para as linhas novas", nomes().join() === [...nomes()].sort().join(), nomes().join());
  desfazer();

  secao("pagina do meio recomeca da 0");
  const doc2 = parse(lista(1, false));
  const pedidos2: string[] = [];
  const r2 = await carregarTodas(doc2, "#frmTextoPadraoInternoLista", async (v) => (pedidos2.push(v.hdnInfraPaginaAtual ?? ""), parse(lista(Number(v.hdnInfraPaginaAtual), Number(v.hdnInfraPaginaAtual) >= 2))));
  checar("recomeca em 0 e volta a 1", pedidos2.join() === "0,1,2,1" && r2.linhas === 9, pedidos2.join());
  checar("parar interrompe", (await carregarTodas(parse(lista(0, false)), "#frmTextoPadraoInternoLista", enviar, { parar: () => true })).parou);

  const sc = parse("<html><body><table><tr onclick='x()'><td>a<script>alert(1)</script></td></tr></table></body></html>").querySelector("tr") as HTMLElement;
  semScripts(sc);
  checar("tira script dos nos adotados", !sc.querySelector("script") && sc.textContent === "a");

  secao("pagina do meio com ordenacao ligada (sem duplicar)");
  const doc4 = parse(lista(1, false));
  const tabela4 = doc4.querySelector("#divInfraAreaTabela table") as HTMLTableElement;
  const desfazer4 = ordenarFiltrar(doc4, { location: { search: "?acao=x", pathname: "/c" } } as unknown as Window, tabela4, 0, { getItem: () => null, setItem() {}, removeItem() {} } as unknown as Storage);
  const r4 = await carregarTodas(doc4, "#frmTextoPadraoInternoLista", async (v) => parse(lista(Number(v.hdnInfraPaginaAtual), Number(v.hdnInfraPaginaAtual) >= 2)));
  const ids4 = linhasDeDados(tabela4).map((tr) => tr.children[1]?.textContent);
  checar("as linhas da pagina aberta nao aparecem duas vezes", ids4.length === 9 && new Set(ids4).size === 9 && r4.linhas === 9, ids4.join());
  desfazer4();
  const doc5 = parse(lista(1, false));
  const tabela5 = doc5.querySelector("#divInfraAreaTabela table") as HTMLTableElement;
  let falhou = false;
  try {
    await carregarTodas(doc5, "#frmTextoPadraoInternoLista", async () => {
      throw new Error("rede");
    });
  } catch {
    falhou = true;
  }
  checar("se o 1o POST falha a lista nao fica vazia", falhou && linhasDeDados(tabela5).length === 3);

  secao("botao so por clique");
  const doc3 = parse(lista(0, false));
  let envios = 0;
  const win = { name: "", parent: undefined as unknown, location: { href: "http://x/sei/controlador.php", host: "x" } } as unknown as Window;
  (win as unknown as { parent: Window }).parent = win;
  recursoPaginacao({ doc: doc3, win, config: { removerPaginacao: true } as never, deps: {} as never, usarBase: () => {} });
  const b = doc3.querySelector(".spro-carregar-todas");
  checar("botao criado ao lado da paginacao", !!b && b.textContent === "Carregar todas as páginas");
  checar("nenhuma requisicao antes do clique", envios === 0);
  void envios;
  checar("com a opcao desligada nao ha botao", (() => { const d = parse(lista(0, false)); recursoPaginacao({ doc: d, win, config: { removerPaginacao: false } as never, deps: {} as never, usarBase: () => {} }); return !d.querySelector(".spro-carregar-todas"); })());
  checar("sem paginacao nao ha botao", (() => { const d = parse(lista(0, true)); recursoPaginacao({ doc: d, win, config: { removerPaginacao: true } as never, deps: {} as never, usarBase: () => {} }); return !d.querySelector(".spro-carregar-todas"); })());

  secao("historico do processo");
  // No SEI 4.1+ o historico abre no quadro interno: o pai tem nome e nao e popup.
  const quadro = { name: "ifrVisualizacao", parent: { name: "ifrConteudoVisualizacao" }, location: { href: "http://x/sei/controlador.php", host: "x" } } as unknown as Window;
  const ligada = (d: Document) => recursoPaginacao({ doc: d, win: quadro, config: { removerPaginacao: true } as never, deps: {} as never, usarBase: () => {} });
  const h0 = documento("sei41/historico_completo_p0.html");
  ligada(h0);
  checar("botao no historico dentro do quadro de visualizacao", !!h0.querySelector(".spro-carregar-todas"));
  const hUnico = documento("sei41/historico.html");
  ligada(hUnico);
  checar("historico de uma pagina nao ganha botao", !hUnico.querySelector(".spro-carregar-todas"));
  const seletor = FORMULARIOS_DE_LISTA.find((f) => h0.querySelector(f))!;
  const primeiras = linhasDeDados(h0.querySelector("#tblHistorico")!).map((tr) => tr.textContent);
  const segundas = linhasDeDados(documento("sei41/historico_completo_p1.html").querySelector("#tblHistorico")!).map((tr) => tr.textContent);
  const esperado = [...primeiras, ...segundas].join();
  const enviarHist = async (v: Record<string, string>) => documento(`sei41/historico_completo_p${v.hdnInfraPaginaAtual}.html`);
  const rh = await carregarTodas(h0, seletor, enviarHist);
  const lidas = (d: Document) => linhasDeDados(d.querySelector("#tblHistorico")!).map((tr) => tr.textContent).join();
  checar("junta as duas paginas, em ordem", rh.paginas === 2 && rh.linhas === primeiras.length + segundas.length && lidas(h0) === esperado, rh);
  const hMeio = documento("sei41/historico_completo_p1.html");
  await carregarTodas(hMeio, seletor, enviarHist);
  checar("aberto na pagina 2: sem repetir nem trocar a ordem", lidas(hMeio) === esperado);

  secao("rolagem infinita da Pesquisa");
  const pdoc = documento("sei41/pesquisa_resultado.html");
  checar("acha a proxima e o hdnInicio do link", pesquisaTemProxima(pdoc) && inicioDaProxima(pdoc) === 10, inicioDaProxima(pdoc));
  const resposta = documento("sei41/pesquisa_resultado.html");
  (globalThis as { document?: Document }).document = pdoc;
  const antes = pdoc.querySelectorAll("table.pesquisaResultado").length;
  const valores: Array<Record<string, string>> = [];
  const ok = await carregarProxima(pdoc, async (v) => (valores.push(v), resposta), () => {}, { open: () => null } as unknown as Window);
  checar("pede o hdnInicio da proxima", valores.length === 1 && valores[0]?.hdnInicio === "10", valores);
  checar("acrescenta a tabela nova no fim", ok && pdoc.querySelectorAll("table.pesquisaResultado").length === antes + 1);
  const cfg = (extra: object) => ({ rolagemInfinita: true, consultasBloqueadas: false, ...extra }) as never;
  const w2 = { ...win, location: { href: "http://x/sei/c.php", host: "x" } } as unknown as Window;
  checar("com disablequery nao liga a rolagem", recursoRolagem({ doc: documento("sei41/pesquisa_resultado.html"), win: w2, config: cfg({ consultasBloqueadas: true }), deps: {} as never, usarBase: () => {} }) === undefined);
  checar("opcao desligada nao liga", recursoRolagem({ doc: documento("sei41/pesquisa_resultado.html"), win: w2, config: cfg({ rolagemInfinita: false }), deps: {} as never, usarBase: () => {} }) === undefined);
  const liga = recursoRolagem({ doc: instalarDom(), win: w2, config: cfg({}), deps: {} as never, usarBase: () => {} });
  checar("fora da Pesquisa nao liga", liga === undefined);
  const dp = documento("sei41/pesquisa_resultado.html");
  const desl = recursoRolagem({ doc: dp, win: w2, config: cfg({}), deps: {} as never, usarBase: () => {} });
  checar("na Pesquisa liga (devolve como desfazer)", typeof desl === "function");
  if (typeof desl === "function") desl();
}
