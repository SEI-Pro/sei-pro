import type { MensagemAviso } from "../pagina/controle";

const PREFIXO = "aviso-atribuicao:";
const LIMITE_TEXTO = 200;
const OCIOSO_SEGUNDOS = 900;

/** Subconjunto usado de `chrome`/`browser`. `notifications` e `idle` so existem apos a permissao opcional. */
export interface ApiBg {
  runtime: {
    id: string;
    getURL(caminho: string): string;
    onMessage: {
      addListener(
        fn: (msg: unknown, sender: { id?: string; tab?: { id?: number } }, responder: (r: unknown) => void) => boolean | undefined,
      ): void;
    };
  };
  permissions: { onAdded: { addListener(fn: () => void): void } };
  notifications?: {
    create(id: string, opcoes: Record<string, unknown>): unknown;
    clear(id: string): unknown;
    onClicked: { addListener(fn: (id: string) => void): void };
  };
  idle?: { queryState(segundos: number): Promise<string> };
  tabs: { update(tabId: number, props: Record<string, unknown>): Promise<{ windowId?: number } | undefined> };
  windows: { update(windowId: number, props: Record<string, unknown>): Promise<unknown> };
}

export function ligarServicoAviso(api: ApiBg): void {
  let cliqueRegistrado = false;

  async function aoClicar(id: string): Promise<void> {
    if (typeof id !== "string" || !id.startsWith(PREFIXO)) return;
    const tabId = Number(id.slice(PREFIXO.length).split(":")[0]);
    try {
      if (Number.isInteger(tabId)) {
        const tab = await api.tabs.update(tabId, { active: true });
        if (tab && typeof tab.windowId === "number") await api.windows.update(tab.windowId, { focused: true });
      }
    } catch {
      // Aba ja fechada: so limpa a notificacao.
    }
    try {
      await api.notifications?.clear(id);
    } catch {
      // ignora
    }
  }

  function registrarClique(): void {
    if (cliqueRegistrado || !api.notifications) return;
    cliqueRegistrado = true;
    api.notifications.onClicked.addListener((id) => {
      void aoClicar(id);
    });
  }

  registrarClique();
  api.permissions.onAdded.addListener(registrarClique);

  async function responderRecarga(): Promise<{ ok: boolean }> {
    if (!api.idle) return { ok: false };
    try {
      return { ok: (await api.idle.queryState(OCIOSO_SEGUNDOS)) === "active" };
    } catch {
      return { ok: false };
    }
  }

  api.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (!sender || sender.id !== api.runtime.id || !sender.tab) return undefined;
    const m = msg as MensagemAviso | undefined;
    if (!m || typeof m !== "object") return undefined;
    if (m.tipo === "avisoAtribuicao:podeRecarregar") {
      void responderRecarga().then(sendResponse);
      return true;
    }
    if (m.tipo === "avisoAtribuicao:notificar") {
      if (api.notifications) {
        registrarClique();
        try {
          // Chrome com callback lanca na hora; API de promessa (Firefox, Chrome MV3) rejeita depois.
          Promise.resolve(
            api.notifications.create(`${PREFIXO}${sender.tab.id}:${Date.now()}`, {
              type: "basic",
              iconUrl: api.runtime.getURL("icons/icon-128.png"),
              title: String(m.titulo ?? "").slice(0, LIMITE_TEXTO),
              message: String(m.mensagem ?? "").slice(0, LIMITE_TEXTO),
            }),
          ).catch(() => {});
        } catch {
          // ignora
        }
      }
      sendResponse({ ok: true });
      return true;
    }
    return undefined;
  });
}
