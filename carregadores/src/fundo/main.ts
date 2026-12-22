/******************************************************************************
 SPro: Extensão para o Firefox e Chrome que adiciona ao Sistema Eletrônico de Informações (SEI) funções avançadas.
 Autor: Pedro Henrique Soares (pedrohsoares.adv@gmail.com)
*******************************************************************************/
import { api, semBrowser } from "./api";
import { aoInstalar } from "./instalacao";
import { aoReceberMensagem } from "./painel";
import { ligarRotinas } from "./rotinas";

declare function importScripts(url: string): void;

try {
  importScripts("js/aviso-atribuicao-bg.js");
} catch (e) {
  console.log(e);
}

api.runtime.onInstalled.addListener(aoInstalar);

// O Chrome recente tambem expoe um `browser` global no service worker (medido no Chrome 152), entao a ausencia dele
// deixou de separar os dois navegadores. getBrowserInfo so existe no Firefox: chamado no Chrome, o erro no
// carregamento derruba o registro do service worker e o onInstalled nunca dispara.
if (!semBrowser && typeof api.runtime.getBrowserInfo === "function") {
  api.runtime.getBrowserInfo().then((info) => {
    api.storage.local.set({ version: info.version }).then(null, null);
  });
}

api.runtime.onMessage.addListener(aoReceberMensagem);

ligarRotinas();
