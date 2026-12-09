/**
 * Barra de comandos fixa (o `initToolbarOnTop` do legado, agora do proprio pacote): a barra de botoes do Controle de
 * Processos (`#divBotoesControleProcessos`) e a de comandos das telas (`#divComandos`) acompanham a rolagem, no topo da
 * area que rola. Pura CSS (`position: sticky`): sem escutar rolagem, sem clonar a barra, sem requisicao. Vale com ou sem o
 * Estilo Avancado ativo, como o legado.
 */

export const ESTILO_ID = "spro-barra-fixa-estilo";

export const CSS_BARRA_FIXA = `
#divComandos, #divBotoesControleProcessos { position: sticky; top: 0; z-index: 40; background-color: var(--spro-fundo, Canvas); }
`;

/** Acrescenta o estilo uma vez so; devolve como retirar. */
export function iniciarBarraFixa(doc: Document): () => void {
  let estilo = doc.getElementById(ESTILO_ID);
  if (!estilo) {
    estilo = doc.createElement("style");
    estilo.id = ESTILO_ID;
    estilo.textContent = CSS_BARRA_FIXA;
    (doc.head ?? doc.documentElement).append(estilo);
  }
  const el = estilo;
  return () => el.remove();
}
