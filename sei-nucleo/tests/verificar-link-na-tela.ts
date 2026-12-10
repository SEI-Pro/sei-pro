/** Links das ações de um clique na tela do documento: `var linkX` (SEI 4/5) ou dentro da função (SEI 3). */

import { linkNaTela } from "../src/dominio/acoesDocumento";
import { checar, secao } from "./util";

export async function verificarLinkNaTela(): Promise<void> {
  secao("link da acao na tela do documento (SEI 3, 4 e 5)");
  const sei5 = `var linkExcluirDocumento = 'controlador.php?acao=documento_excluir&amp;id_documento=7';`;
  checar("SEI 5: var linkExcluirDocumento", linkNaTela(sei5, "linkExcluirDocumento") === "controlador.php?acao=documento_excluir&id_documento=7");
  const sei3 = `function reabrirProcesso(){
  location.href = 'controlador.php?acao=procedimento_reabrir';
}
function excluirDocumento(){
  if (confirm('Confirma exclusão do documento?')){
   location.href = 'controlador.php?acao=documento_excluir&amp;id_documento=8';
  }
}
function cienciaProcesso(){
  //if (confirm('Confirma ciência no processo?')){
   location.href = 'controlador.php?acao=procedimento_ciencia&id_procedimento=3';
  //}
}
function editarConteudo(assinado){ location.href = 'nao'; }`;
  checar("SEI 3: dentro de excluirDocumento()", linkNaTela(sei3, "linkExcluirDocumento") === "controlador.php?acao=documento_excluir&id_documento=8");
  checar("SEI 3: cienciaProcesso() com if comentado", linkNaTela(sei3, "linkCienciaProcesso") === "controlador.php?acao=procedimento_ciencia&id_procedimento=3");
  checar("funcao com parametro (editarConteudo) nao vale", linkNaTela(sei3, "linkEditarConteudo") === null);
  checar("sem a funcao: null, sem pegar a de outra", linkNaTela(`function reabrirProcesso(){ location.href = 'x'; }`, "linkExcluirDocumento") === null);
}

export async function verificarAssinadoPor(): Promise<void> {
  const { assinadoPor } = await import("../src/dominio/tramitacao");
  secao("assinatura reconhecida no tooltip (SEI 3 e 5)");
  checar("SEI 5: nome numa linha", assinadoPor(["Teste do Sistema", "Analista", "TESTE"], "Teste do Sistema"));
  checar("SEI 3: 'Nome / Cargo'", assinadoPor(["Teste do Sistema / Analista"], "Teste do Sistema"));
  checar("outro usuario nao conta", !assinadoPor(["Outra Pessoa / Teste do Sistema"], "Teste do Sistema"));
}
