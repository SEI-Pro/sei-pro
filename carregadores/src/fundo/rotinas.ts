import { api } from "./api";
import { gravarAbaDoPainel } from "./painel";

/******************************************************************************
 * Rotinas do Agente de IA: o alarme AVISA, o painel EXECUTA.
 *
 * A sessao do SEI e da aba do usuario, e a ponte liga o content script direto
 * ao painel: nao ha como consultar o SEI daqui. Entao, na hora marcada, se o
 * painel esta aberto (porta "agente-vivo"), pedimos que ele rode; se nao esta,
 * mostramos uma notificacao que ao ser clicada abre o agente.
 *
 * No Firefox nada disto roda: o manifest v2 do SEI Pro nao declara background.
 ******************************************************************************/
declare global {
  // Global, como no legado: agente-ia/tests/verificar-background.ts confere por ele que o arquivo carregou.
  var portasDoAgente: chrome.runtime.Port[];
}

function avisarRotinaPendente(id: string, nome: string): void {
  if (!api.notifications?.create) return;
  api.notifications.create(
    `rotina-pendente:${id}`,
    {
      type: "basic",
      iconUrl: api.runtime.getURL("icons/menu/botpro_icon.svg"),
      title: `Rotina pendente: ${nome}`,
      // "Abra o agente" e literal: a rotina so roda com o painel aberto.
      message: "Abra o Agente de IA para rodar esta rotina.",
    },
    () => {
      /* sem permissao de notificacao: nada a fazer */
    },
  );
}

export function ligarRotinas(): void {
  globalThis.portasDoAgente = [];

  api.runtime.onConnect.addListener((porta) => {
    if (porta?.name !== "agente-vivo") return;
    globalThis.portasDoAgente.push(porta);
    porta.onDisconnect.addListener(() => {
      void api.runtime.lastError;
      globalThis.portasDoAgente = globalThis.portasDoAgente.filter((p) => p !== porta);
    });
  });

  if (api.alarms?.onAlarm) {
    api.alarms.onAlarm.addListener((alarme) => {
      if (alarme?.name.indexOf("rotina:") !== 0) return;
      const id = alarme.name.slice("rotina:".length);
      if (globalThis.portasDoAgente.length) {
        for (const p of globalThis.portasDoAgente) p.postMessage({ tipo: "rodarRotinas", rotina: id });
        return;
      }
      api.storage.local.get("agenteIA_rotinas").then((v) => {
        const lista = (v?.agenteIA_rotinas || []) as Array<{ id: string; nome: string; ativa?: boolean }>;
        const achada = lista.find((x) => x.id === id);
        if (achada?.ativa) avisarRotinaPendente(id, achada.nome);
      });
    });
  }

  if (api.notifications?.onClicked) {
    api.notifications.onClicked.addListener((id) => {
      if (id.indexOf("rotina") !== 0) return;
      api.notifications.clear(id);
      gravarAbaDoPainel("agente");
      const emAba = () => {
        api.tabs.create({ url: api.runtime.getURL("html/agente.html") });
      };
      // O clique na notificacao e gesto do usuario: serve para abrir o painel.
      if (typeof chrome !== "undefined" && chrome.sidePanel?.open) {
        api.tabs.query({ active: true, currentWindow: true }).then((abas) => {
          if (abas?.length) chrome.sidePanel.open({ tabId: abas[0].id! }).catch(emAba);
          else emAba();
        });
      } else if (api.sidebarAction?.open) {
        api.sidebarAction.open();
      } else {
        emAba();
      }
    });
  }
}
