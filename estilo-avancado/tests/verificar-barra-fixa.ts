import { CSS_BARRA_FIXA, ESTILO_ID, iniciarBarraFixa } from "../src/pagina/barraFixa";
import { checar, instalarDom, secao } from "./util";

export function verificarBarraFixa(): void {
  secao("barra de comandos fixa");
  const doc = instalarDom("<html><head></head><body><div id='divComandos'></div></body></html>");
  const parar = iniciarBarraFixa(doc);
  const estilo = doc.getElementById(ESTILO_ID);
  checar("acrescenta o estilo", !!estilo && estilo.textContent === CSS_BARRA_FIXA);
  checar("cobre as duas barras e gruda no topo", /#divComandos/.test(CSS_BARRA_FIXA) && /#divBotoesControleProcessos/.test(CSS_BARRA_FIXA) && /position: sticky; top: 0/.test(CSS_BARRA_FIXA));
  iniciarBarraFixa(doc);
  checar("nao duplica o estilo", doc.querySelectorAll(`#${ESTILO_ID}`).length === 1);
  parar();
  checar("retira o estilo", !doc.getElementById(ESTILO_ID));
}
