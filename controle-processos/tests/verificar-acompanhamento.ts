import { readFileSync } from "node:fs";
import { DOMParser } from "linkedom";
import { definirAnalisador } from "../../sei-nucleo/src/sessao/dom";
import type { Sei } from "@nucleo/sei";
import type { Http, Pagina } from "@nucleo/sessao/http";
import { candidatosReabertura, daUnidade, grupoDoProcesso, lerConfig, lerItensDaPagina, unirPaginas } from "../src/modelo/acompanhamento";
import { aplicarIconesAcompanhamento } from "../src/pagina/acompanhamento";
import { lerListaDoSei } from "../src/pagina/lista";
import { checagemVencida, criarReabertor, ocultoAinda } from "../src/pagina/reabertura";
import { checar, instalarDom, secao } from "./util";

const analisar = (html: string): Document => new DOMParser().parseFromString(html, "text/html") as unknown as Document;

/** Uma página da lista como o `acompanhamento_listar` a monta (colunas: caixa, símbolos, processo, usuário, data, grupo, observações, ações). */
function paginaLista(itens: Array<{ id: string; num: string; grupo: string; obs: string }>, atual: number, proxima: boolean): string {
  const linhas = itens
    .map(
      (i) =>
        `<tr><td><input type="checkbox"></td><td></td><td><a href="controlador.php?acao=procedimento_trabalhar&amp;id_procedimento=${i.id}&amp;infra_unidade_atual=110000001&amp;infra_hash=00">${i.num}</a></td>` +
        `<td><a title="Fulano" class="ancoraSigla">fulano</a></td><td>26/07/2024 12:52</td><td>${i.grupo}</td><td>${i.obs}</td><td><a href="controlador.php?acao=acompanhamento_alterar&amp;id_procedimento=${i.id}">x</a></td></tr>`,
    )
    .join("");
  return `<html><body><form id="frmAcompanhamentoLista" action="controlador.php?acao=acompanhamento_listar&amp;infra_hash=00" method="post"><div id="divInfraAreaTabela"><table><tbody>${linhas}</tbody></table></div>${proxima ? '<a id="lnkInfraProximaPaginaSuperior"></a>' : ""}${atual > 0 ? '<a id="lnkInfraPaginaAnteriorSuperior"></a>' : ""}<input type="hidden" name="hdnInfraPaginaAtual" id="hdnInfraPaginaAtual" value="${atual}"></form></body></html>`;
}

function pagina(html: string): Pagina {
  let doc: Document | undefined;
  return { url: "https://sei.x/sei/controlador.php?acao=acompanhamento_listar", status: 200, html, get doc() { return (doc ??= analisar(html)); } };
}

export async function verificarAcompanhamento(): Promise<void> {
  definirAnalisador(analisar);
  secao("config das observacoes");
  const c1 = lerConfig('Texto [ "Reabertura": "10/12/2026 08:00" ]');
  checar("observacao e config", c1.observacoes === "Texto" && !!c1.config && c1.config.Reabertura === "10/12/2026 08:00", c1);
  checar("sem colchetes", lerConfig("so texto").config === false && lerConfig("so texto").observacoes === "so texto");
  checar("JSON invalido vira sem config", lerConfig("a [b] c").config === false);

  secao("itens da pagina");
  const html1 = paginaLista([{ id: "150098", num: "012.00000178/2025-23", grupo: "compras", obs: 'ver [ "Reabertura": "01/01/2020 08:00" ]' }, { id: "157584", num: "034.00000265/2026-31", grupo: "", obs: "" }], 0, true);
  const itens = lerItensDaPagina(analisar(html1));
  checar("duas linhas", itens.length === 2 && itens[0]!.id_protocolo === "150098" && itens[0]!.grupo === "compras", itens);
  checar("usuario, data e acoes", itens[0]!.usuario.user === "fulano" && itens[0]!.data_hora === "26/07/2024 12:52" && itens[0]!.acoes.length === 1);
  checar("config da reabertura", !!itens[0]!.config && itens[0]!.config.Reabertura === "01/01/2020 08:00" && itens[0]!.observacoes === "ver");
  checar("une sem repetir", unirPaginas([itens, [itens[0]!]]).length === 2);
  checar("grupo por processo e unidade", grupoDoProcesso(itens, "150098") === "compras" && grupoDoProcesso(itens, "157584") === "" && daUnidade(itens, "999").length === 0 && daUnidade(itens, "110000001").length === 2);

  secao("reabertura vencida");
  const agora = new Date(2026, 11, 9, 12, 0);
  const abertos = new Set<string>();
  checar("vencida e fora do Controle", candidatosReabertura(itens, abertos, agora).length === 1);
  checar("aberta no Controle nao entra", candidatosReabertura(itens, new Set(["012.00000178/2025-23"]), agora).length === 0);
  checar("data futura nao entra", candidatosReabertura(itens, abertos, new Date(2019, 0, 1)).length === 0);
  checar("periodo", checagemVencida(undefined, 24, agora) && !checagemVencida("2026-12-09 08:00:00", 24, agora) && checagemVencida("2026-12-07 08:00:00", 24, agora) && !checagemVencida(undefined, 0, agora));
  checar("ocultar hoje", ocultoAinda("2026-12-09 08:00:00", agora) && !ocultoAinda("2026-12-07 08:00:00", agora) && !ocultoAinda("", agora));

  secao("icones");
  const doc = instalarDom(readFileSync(new URL("../../sei-nucleo/tests/fixtures/sei41/caixa.html", import.meta.url), "utf8"));
  const lista = [{ ...itens[0]!, id_protocolo: "150098" }];
  checar("um icone com o grupo", aplicarIconesAcompanhamento(doc, lista) === 1);
  aplicarIconesAcompanhamento(doc, lista);
  const ic = [...doc.querySelectorAll(".acompanhamentoesp_icon")];
  checar("sem duplicar, grupo no atributo e no titulo", ic.length === 1 && ic[0]!.getAttribute("data-spro-grupo") === "compras" && (ic[0]!.getAttribute("title") ?? "").includes("compras"));
  checar("na celula dos simbolos", ic[0]!.closest("td") === ic[0]!.closest("tr")!.querySelectorAll("td")[1]);
  checar("sem lista nenhum icone", aplicarIconesAcompanhamento(doc, []) === 0 && doc.querySelectorAll(".acompanhamentoesp_icon").length === 0);

  secao("leitura paginada");
  const envios: string[] = [];
  const paginas: Record<string, string> = { "0": paginaLista([{ id: "1", num: "a", grupo: "g", obs: "" }], 0, true), "1": paginaLista([{ id: "2", num: "b", grupo: "g", obs: "" }], 1, false) };
  const http = {
    base: new URL("https://sei.x/sei/"),
    obter: async () => pagina(paginas["0"]!),
    enviar: async (_u: string, campos: ReadonlyArray<readonly [string, string]>) => {
      const n = campos.find(([k]) => k === "hdnInfraPaginaAtual")![1];
      envios.push(n);
      return pagina(paginas[n]!);
    },
    absoluta: (u: string) => u,
    baixar: async () => { throw new Error("nao"); },
  } as unknown as Http;
  const sei = { http } as unknown as Sei;
  const todos = await lerListaDoSei(sei, "controlador.php?acao=acompanhamento_listar");
  checar("duas paginas e volta para a primeira", todos.map((i) => i.id_protocolo).join() === "1,2" && envios.join() === "1,0", envios);

  secao("reabertor");
  const guardado: Record<string, string> = {};
  const arm = { getItem: (k: string) => guardado[k] ?? null, setItem: (k: string, v: string) => { guardado[k] = v; } };
  let aberto = 0;
  const seiFalso = { linkMenu: () => "x", contexto: () => ({ unidade: { id: "110000001" } }) } as unknown as Sei;
  const reab = criarReabertor({
    doc: instalarDom(readFileSync(new URL("../../sei-nucleo/tests/fixtures/sei41/caixa.html", import.meta.url), "utf8")),
    armazenamento: arm,
    periodoHoras: 24,
    agora: () => agora,
    criarSei: () => seiFalso,
    ler: async () => itens.map((i, n) => (n === 0 ? { ...i, processo: "999.00000001/2020-00" } : i)),
    abrirModal: () => { aberto += 1; return { fechar() {} }; },
  });
  await reab.checagemPeriodica();
  checar("leu, gravou e abriu o dialogo", aberto === 1 && JSON.parse(guardado.dadosAcompanhamentoEspProcessoPro!).length === 2 && JSON.parse(guardado.optionsPro!).lastcheck_AcompEsp === "2026-12-09 12:00:00", guardado);
  await reab.checagemPeriodica();
  checar("dentro do periodo nao le de novo", aberto === 1);
  await reab.verificar(true);
  checar("por clique le de novo", aberto === 2);
  const antes = aberto;
  const quando = await reab.atualizar();
  checar("atualizar le sem abrir dialogo e guarda a data", aberto === antes && quando === JSON.parse(guardado.optionsPro!).lastread_AcompEspLista && reab.ultimaLeitura() === quando, quando);
}
