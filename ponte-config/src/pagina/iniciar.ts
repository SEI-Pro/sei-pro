/** Script de pagina (`js/ponte-config-pagina.js`): os tres socorros que dependem das variaveis do SEI. */
import { recarregarModalLink } from "./modalLink";
import { type JanelaDoSei, socorrerSenhaSigiloso } from "./sigiloso";
import { silenciarUnloadDoJquery } from "./unload";

export function iniciarPagina(win: JanelaDoSei & { __sproPonteConfigPagina?: boolean }): void {
  if (win.__sproPonteConfigPagina) return;
  win.__sproPonteConfigPagina = true;
  for (const passo of [silenciarUnloadDoJquery, recarregarModalLink, socorrerSenhaSigiloso]) {
    try {
      passo(win);
    } catch (e) {
      console.warn("[SEI Pro]", e);
    }
  }
}
