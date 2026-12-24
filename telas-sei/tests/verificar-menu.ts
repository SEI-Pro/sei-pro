import { gravarOrdem, lerOrdem, mover, ordenarPor } from "../src/modelo/ordemMenu";
import { acharMenu, aplicarOrdem, inserirItens, itensDoMenu, recursoMenu, versaoNaLogo } from "../src/pagina/menu";
import type { Contexto } from "../src/pagina/iniciar";
import { documento } from "./fixtures";
import { checar, secao } from "./util";

function memoria(inicial: Record<string, string> = {}) {
  const m = new Map(Object.entries(inicial));
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m };
}

export function verificarMenu(): void {
  secao("ordem do menu (modelo)");
  checar("ordenarPor: gravados primeiro, o resto na ordem do SEI", ordenarPor(["A", "B", "C", "D"], ["C", "X", "A"]).join() === "C,A,B,D");
  checar("mover para antes", mover(["A", "B", "C"], "C", "A", false).join() === "C,A,B");
  checar("mover para depois", mover(["A", "B", "C"], "A", "B", true).join() === "B,A,C");
  checar("mover rotulo inexistente nao muda", mover(["A", "B"], "Z", "A", false).join() === "A,B");
  const a = memoria({ optionsPro: JSON.stringify({ orderPanelHome: [1], orderMenuSEI: [" B\n", "A", "A", 3] }) });
  checar("lerOrdem limpa texto, repetidos e nao-texto", lerOrdem(a).join() === "B,A");
  gravarOrdem(a, ["C", "A"]);
  const op = JSON.parse(a.m.get("optionsPro")!);
  checar("gravarOrdem preserva as outras chaves", op.orderMenuSEI.join() === "C,A" && Array.isArray(op.orderPanelHome));
  checar("lerOrdem com JSON quebrado devolve vazio", lerOrdem(memoria({ optionsPro: "{x" })).length === 0);

  secao("itens e ordem no menu do SEI 4.1 (fixture real)");
  const doc = documento("sei41/trabalhar.html");
  const menu = acharMenu(doc)!;
  checar("acha #infraMenu (layout novo)", !!menu && menu.novo);
  const antes = [...menu.lista.children].length;
  const itens = itensDoMenu({ menuHistorico: true, menuPdf: true, menuLote: true }, "chrome-extension://x/html/ferramentas-pdf.html");
  checar("4 itens com os mesmos ids do legado", itens.map((i) => i.id).join() === "pesquisaLinkPermanentePro,historicoProcessosPro,ferramentasPdfPro,processosLotePro");
  checar("insere uma vez", inserirItens(doc, menu, itens) && !inserirItens(doc, menu, itens));
  checar("quatro li novos no fim", menu.lista.children.length === antes + 4);
  const pdf = doc.getElementById("ferramentasPdfPro")!;
  checar("PDF abre a pagina da extensao em outra aba", pdf.getAttribute("href")?.endsWith("ferramentas-pdf.html") === true && pdf.getAttribute("target") === "_blank" && pdf.getAttribute("rel") === "noopener");
  checar("icone SVG no layout novo e rotulo em span", !!doc.querySelector("#processosLotePro > svg.iconMenuPro") && doc.querySelector("#historicoProcessosPro > span")?.textContent === "Histórico de Processos Visitados");
  {
    const eventos: string[] = [];
    for (const e of ["spro-link-permanente-abrir", "spro-historico-abrir", "spro-processos-lote-abrir"]) doc.addEventListener(e, () => eventos.push(e));
    const avisos: string[] = [];
    const d2 = documento("sei41/trabalhar.html");
    const m2 = acharMenu(d2)!;
    inserirItens(d2, m2, itens, (t) => avisos.push(t));
    (d2.getElementById("processosLotePro") as HTMLElement).click();
    checar("sem o pacote na tela, o clique avisa e nao dispara", avisos.length === 1 && avisos[0]!.includes("Processos em Lote"));
    doc.documentElement.setAttribute("data-seipro-processos-lote", "1");
    doc.documentElement.setAttribute("data-seipro-historico", "1");
    doc.documentElement.setAttribute("data-seipro-link-permanente", "1");
    for (const id of ["pesquisaLinkPermanentePro", "historicoProcessosPro", "processosLotePro"]) (doc.getElementById(id) as HTMLElement).click();
    checar("com os pacotes prontos, cada item dispara o evento do seu pacote", eventos.join() === "spro-link-permanente-abrir,spro-historico-abrir,spro-processos-lote-abrir", eventos);
  }
  checar("Link Permanente espera o atributo do proprio pacote", itens.find((i) => i.id === "pesquisaLinkPermanentePro")?.abre?.pronto === "data-seipro-link-permanente");
  checar("sem opcoes de PDF e lote: so os dois primeiros", itensDoMenu({ menuHistorico: true, menuPdf: false, menuLote: false }, null).length === 2);
  checar("PDF sem URL da extensao nao entra", !itensDoMenu({ menuHistorico: false, menuPdf: true, menuLote: false }, null).some((i) => i.id === "ferramentasPdfPro"));
  const primeiro = [...menu.lista.children][0]!.querySelector("a")!.textContent!.trim();
  aplicarOrdem(menu.lista, ["Processos em Lote", primeiro]);
  const rotulos = [...menu.lista.children].map((li) => li.querySelector("a")?.textContent?.replace(/\s+/g, " ").trim());
  checar("a ordem gravada vale: o gravado primeiro", rotulos[0] === "Processos em Lote" && rotulos[1] === primeiro);

  secao("menu do SEI 3 e versao na logo");
  const velho = documento("sei3/arvore_com_acompanhamento.html");
  checar("sem menu nenhum nao quebra", acharMenu(velho) === null);
  const d3 = documento("sei41/trabalhar.html");
  const logo = d3.createElement("img");
  logo.setAttribute("src", "imagens/sei_logo.png");
  logo.setAttribute("title", "SEI");
  const barra = d3.createElement("div");
  barra.id = "divInfraBarraSistemaE";
  barra.append(logo);
  d3.body.append(barra);
  checar("versao na logo uma vez", versaoNaLogo(d3, "SEI Pro", "3.9.7") && !versaoNaLogo(d3, "SEI Pro", "3.9.7") && logo.getAttribute("title") === "SEI (SEI Pro: Versão 3.9.7)");

  secao("aviso do menu no dialogo nosso (sem alertaBoxPro)");
  const d4 = documento("sei41/trabalhar.html");
  const g = globalThis as { document?: Document };
  const antigoDoc = g.document;
  g.document = d4;
  const proto = Object.getPrototypeOf(d4.createElement("dialog"));
  proto.showModal = function (this: Element) { this.setAttribute("open", ""); };
  let alertas = 0;
  let bases = 0;
  const win = { alert: () => alertas++ };
  Object.defineProperty(d4, "defaultView", { configurable: true, value: Object.assign(win, { CustomEvent: (d4 as unknown as { defaultView?: { CustomEvent?: unknown } }).defaultView?.CustomEvent }) });
  recursoMenu({
    doc: d4,
    win: win as unknown as Window,
    config: { menuHistorico: true, menuPdf: false, menuLote: true, ordenarMenu: false } as Contexto["config"],
    deps: { nomeDaExtensao: "SEI Pro Lab", versao: "3.9.9" } as Contexto["deps"],
    usarBase: () => bases++,
  });
  (d4.getElementById("processosLotePro") as HTMLElement).click();
  const dlg = d4.querySelector("dialog.spro-dialogo");
  checar("abre o dialogo nosso com o texto do aviso", !!dlg && dlg.textContent!.includes("Processos em Lote") && dlg.textContent!.includes("Recarregue"));
  checar("titulo com o nome da extensao, botao OK e CSS base", dlg?.querySelector("h2")?.textContent === "SEI Pro Lab" && [...dlg.querySelectorAll("button")].some((b) => b.textContent === "OK") && bases === 1);
  checar("sem window.alert", alertas === 0);
  g.document = antigoDoc;
}
