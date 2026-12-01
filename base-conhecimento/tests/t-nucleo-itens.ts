import { ErroSei } from "@nucleo/sessao/erros";
import { itensDaPagina, lerItensDaUnidade, MAX_PAGINAS_ITENS } from "../src/nucleo/itens";
import { checar, docDe, httpRoteado, lanca, paginaFixture, teste } from "./util";

await teste("itensDaPagina le os tres procedimentos da tela real", () => {
  const itens = itensDaPagina(paginaFixture("base_conhecimento_listar.html"));
  checar("tres itens", itens.length === 3);
  checar("agrupador do primeiro", itens[0]?.agrupador === "40");
  checar("id do primeiro", itens[0]?.id === "42");
  checar("titulo do primeiro", itens[0]?.titulo === "PROCEDIMENTO DE EXEMPLO A");
  checar("gerador do primeiro", itens[0]?.gerador === "usuario.teste");
  checar("liberado do primeiro", itens[0]?.liberado === true);
  checar("agrupador do segundo", itens[1]?.agrupador === "46");
  checar("terceiro sem liberacao", itens[2]?.liberado === false);
  checar("terceiro usa o id como agrupador quando nao ha link de versoes", itens[2]?.agrupador === "43");
  checar("link de visualizar preenchido", (itens[0]?.visualizar ?? "").includes("base_conhecimento_visualizar"));
});

await teste("itensDaPagina le as colunas tambem com o cabecalho fora do thead (tela antes do tablesorter)", () => {
  const p = paginaFixture("base_conhecimento_listar.html");
  const tabela = p.doc.querySelector("table.infraTable")!;
  const thead = tabela.querySelector("thead")!;
  const corpo = tabela.querySelector("tbody") ?? tabela;
  corpo.insertBefore(thead.querySelector("tr")!, corpo.firstChild);
  thead.remove();
  const itens = itensDaPagina(p);
  checar("gerador lido", itens[0]?.gerador === "usuario.teste");
  checar("liberacao lida", itens[0]?.liberado === true && itens[2]?.liberado === false);
});

await teste("entidades HTML do titulo sao decodificadas", () => {
  const itens = itensDaPagina(paginaFixture("base_conhecimento_listar_p0.html"));
  checar("decodifica &amp;", itens[1]?.titulo === "PROCEDIMENTO DE EXEMPLO P2 & TESTE");
});

await teste("lerItensDaUnidade le a tela aberta sem nenhuma requisicao quando nao ha paginacao", async () => {
  const http = httpRoteado({});
  const itens = await lerItensDaUnidade({ atual: paginaFixture("base_conhecimento_listar.html"), http });
  checar("tres itens", itens.length === 3);
  checar("nenhum GET nem POST", http.pedidos.length === 0 && http.envios.length === 0);
});

await teste("lerItensDaUnidade pede so as paginas seguintes quando a tela tem o +", async () => {
  const http = httpRoteado({ enviar: () => paginaFixture("base_conhecimento_listar_p1.html") });
  const itens = await lerItensDaUnidade({ atual: paginaFixture("base_conhecimento_listar_p0.html"), http });
  checar("cinco itens", itens.length === 5);
  checar("nenhum GET da tela que ja esta aberta", http.pedidos.length === 0);
  checar("um POST de paginacao", http.envios.length === 1);
  checar("pagina 2 pedida", http.envios[0]?.campos.some(([k, v]) => k === "hdnInfraPaginaAtual" && v === "1") === true);
});

await teste("lerItensDaUnidade aberta na segunda pagina pede so a primeira", async () => {
  const http = httpRoteado({ enviar: () => paginaFixture("base_conhecimento_listar_p0.html") });
  const itens = await lerItensDaUnidade({ atual: paginaFixture("base_conhecimento_listar_p1.html"), http });
  checar("cinco itens", itens.length === 5);
  checar("um POST so", http.pedidos.length === 0 && http.envios.length === 1);
  checar("pagina 1 pedida", http.envios[0]?.campos.some(([k, v]) => k === "hdnInfraPaginaAtual" && v === "0") === true);
});

await teste("lerItensDaUnidade propaga lista ausente na tela", async () => {
  const http = httpRoteado({});
  const atual = {
    ...paginaFixture("base_conhecimento_listar.html"),
    html: "<html><body></body></html>",
    doc: docDe("<html><body></body></html>"),
  };
  const erro = await lanca(() => lerItensDaUnidade({ atual, http }));
  checar("erro tipado", erro instanceof ErroSei && (erro as ErroSei).codigo === "SEI_RESPOSTA_INESPERADA");
  checar("nenhuma requisicao", http.pedidos.length === 0 && http.envios.length === 0);
});

checar("MAX_PAGINAS_ITENS e um teto positivo", MAX_PAGINAS_ITENS > 1);
