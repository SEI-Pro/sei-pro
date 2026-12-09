import { arquivoDoIcone, corDoMarcador, semHex } from "../src/modelo/cor";
import { colorirTudo, nomeComCor, seletorDeCor } from "../src/pagina/marcadores";
import { checar, instalarDom, secao } from "./util";

export function verificarMarcadores(): void {
  secao("cor do marcador (modelo)");
  checar("nome do arquivo sem caminho nem parametro", arquivoDoIcone("svg/marcador_azul.svg?18") === "marcador_azul.svg");
  checar("vermelho do icone", corDoMarcador("svg/marcador_vermelho.svg?18", "")?.cor === "#ed1c24");
  checar("azul_marinho e azul (a ultima que casa vence)", corDoMarcador("svg/marcador_azul_marinho.svg", "")?.cor === "#4285f4");
  checar("hex no texto vence a do icone", corDoMarcador("svg/marcador_verde.svg", "Para assinatura #ff8800")?.cor === "#ff8800");
  checar("hex de 3 digitos", corDoMarcador("svg/marcador_verde.svg", "x #f80")?.cor === "#f80");
  checar("#12345 nao e cor", corDoMarcador("svg/marcador_verde.svg", "x #12345")?.cor === "#0aff00");
  checar("branco e amarelo ganham sombra", corDoMarcador("svg/marcador_branco.svg", "")?.sombra === true && corDoMarcador("svg/marcador_azul.svg", "")?.sombra === false);
  checar("icone sem cor conhecida e sem hex: nulo", corDoMarcador("svg/marcador_laranja.svg", "") === null);
  checar("semHex limpa o texto", semHex("Nome #ff8800  tal") === "Nome tal");
  checar("nomeComCor troca a cor existente", nomeComCor("Meu #111111", "#222222") === "Meu #222222");
  checar("nomeComCor acrescenta no fim", nomeComCor("Meu", "#222222") === "Meu #222222");

  secao("marcadores nas telas");
  const doc = instalarDom(`<html><body>
    <a id="c1" href="controlador.php?acao=andamento_marcador_gerenciar&id_procedimento=1" onmouseover="return infraTooltipMostrar('Meu texto','Marcador #123456');"><img src="svg/marcador_verde.svg?18"></a>
    <a id="c2" href="controlador.php?acao=andamento_marcador_gerenciar&id_procedimento=2"><img src="svg/marcador_branco.svg" title="Pagamento"></a>
    <form id="frmMarcadorLista"><table><tr><td><input></td><td><a id="l1" href="#"><img src="svg/marcador_azul.svg"></a></td><td>Urgente #aa00bb</td></tr></table></form>
    <div id="selMarcador"><a class="dd-option"><img src="svg/marcador_roxo.svg"><span class="dd-option-text">Roxo X</span></a><a class="dd-selected"><span class="dd-selected-text">Sem icone</span></a></div>
    <form id="frmProcedimentoControlar"><table id="tblMarcadores"><tr><td><img src="svg/marcador_vermelho.svg"></td><td>Prazo #00ff00</td></tr></table></form>
  </body></html>`);
  colorirTudo(doc);
  const c1 = doc.getElementById("c1")!;
  checar("link do Controle: cor do tooltip (2o argumento) vence a do icone", c1.getAttribute("data-color") === "true" && c1.style.color !== "" && c1.getAttribute("data-spro-cor") === "#123456");
  checar("link branco ganha sombra", doc.getElementById("c2")!.getAttribute("data-shadow") === "true");
  checar("lista de marcadores: cor do nome ao lado", doc.getElementById("l1")!.getAttribute("data-spro-cor") === "#aa00bb");
  checar("seletor ddslick: opcao pintada, selecionado sem icone nao", doc.querySelector("#selMarcador .dd-option")!.getAttribute("data-spro-cor") === "#68329b" && !doc.querySelector("#selMarcador .dd-selected")!.hasAttribute("data-color"));
  const capa = doc.querySelector("#tblMarcadores span.tagUserColorPro")!;
  checar("legenda do Controle: img ganha capa pintada e o nome perde o hex", !!capa && capa.getAttribute("data-spro-cor") === "#00ff00" && doc.querySelector("#tblMarcadores td:nth-child(2)")!.textContent === "Prazo");
  colorirTudo(doc);
  checar("idempotente: uma capa so", doc.querySelectorAll("#tblMarcadores span.tagUserColorPro").length === 1);
  const arvore = instalarDom(`<html><body><div id="divArvore"><a id="a1" href="controlador.php?acao=andamento_marcador_gerenciar&x=1"><img src="svg/marcador_verde.svg"></a></div></body></html>`);
  colorirTudo(arvore);
  checar("na arvore nao mexe (e do pacote processo)", !arvore.getElementById("a1")!.hasAttribute("data-color"));

  secao("seletor de cor no cadastro de marcador");
  const cad = instalarDom(`<html><body><form id="frmMarcadorCadastro"><input id="txtNome" value="Meu #112233"></form></body></html>`);
  const entrada = seletorDeCor(cad)!;
  checar("cria uma vez, com a cor atual", !!entrada && entrada.value === "#112233" && seletorDeCor(cad) === null);
  entrada.value = "#445566";
  entrada.dispatchEvent(new ((cad.defaultView as unknown as { Event: typeof Event }).Event)("input", { bubbles: true }));
  checar("escolher a cor reescreve o nome", (cad.getElementById("txtNome") as HTMLInputElement).value === "Meu #445566");
}
