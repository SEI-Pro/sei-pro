import { iniciarInterruptor } from "../src/pagina/interruptor";
import { checar, disparar, instalarDom, secao } from "./util";

export function verificarInterruptor(): void {
  secao("interruptor e paleta na barra do SEI");
  const doc = instalarDom('<html><head></head><body><div id="divInfraBarraSistemaPadraoD"><a id="x">u</a></div></body></html>');
  let ativo = false;
  let alternou = 0;
  let abriu = 0;
  const i = iniciarInterruptor(doc, { ativo: () => ativo, alternar: () => ((ativo = !ativo), (alternou += 1)), paleta: () => (abriu += 1) });
  const caixa = doc.getElementById("changeSlimPro") as HTMLInputElement;
  checar("monta a chave e a paleta na barra", !!caixa && !!doc.querySelector('#divInfraBarraSistemaPadraoD div[data-ref="infraAcaoBarraSistema"] i.fa-palette'));
  checar("comeca desligada, com a dica de ativar", !caixa.checked && doc.querySelector(".spro-chave")?.getAttribute("title") === "Ativar estilo avançado");
  caixa.checked = true;
  disparar(caixa, "change");
  checar("clicar na chave alterna o estilo e sincroniza a dica", alternou === 1 && ativo && caixa.checked && doc.querySelector(".spro-chave")?.getAttribute("title") === "Desativar estilo avançado");
  disparar(doc.querySelector("i.spro-paleta") as HTMLElement, "click");
  checar("clicar na paleta abre a janela de aparencia", abriu === 1);
  ativo = Boolean(0);
  i.sincronizar();
  checar("sincronizar acompanha o estado de fora (ex.: outra aba)", !caixa.checked);
  checar("um so controle, mesmo montando de novo", (() => { iniciarInterruptor(doc, { ativo: () => false, alternar() {}, paleta() {} }); return doc.querySelectorAll('div[data-ref="infraAcaoBarraSistema"]').length === 1; })());
  i.parar();
  const semBarra = instalarDom("<html><head></head><body><div>nada</div></body></html>");
  iniciarInterruptor(semBarra, { ativo: () => true, alternar() {}, paleta() {} });
  checar("sem barra do SEI (quadros) nao monta nada", !semBarra.getElementById("changeSlimPro"));
  const sei3 = instalarDom('<html><head></head><body><div id="divInfraBarraSistemaD"></div></body></html>');
  iniciarInterruptor(sei3, { ativo: () => true, alternar() {}, paleta() {} });
  checar("SEI 3: na barra D, ja ligada", (sei3.getElementById("changeSlimPro") as HTMLInputElement | null)?.checked === true);
}
