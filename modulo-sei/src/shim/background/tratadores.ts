// Tratadores do que, na extensao, o service worker faz (aviso de atribuicao). Registrados na central do topo.
import type { Central } from "../ponte/tipos";
import { ativoNosUltimos } from "./atividade";

const LIMITE_TEXTO = 200;

export interface NotificationLike {
  permission: string;
  new (titulo: string, opcoes?: { body?: string; icon?: string }): { onclick: (() => void) | null };
}

export interface DepsTratadores {
  local: Storage;
  agora: () => number;
  notificacao: NotificationLike | undefined;
  urlIcone: string;
  focar: () => void;
}

function texto(v: unknown): string {
  return String(v ?? "").slice(0, LIMITE_TEXTO);
}

export function registrarTratadores(central: Central, d: DepsTratadores): void {
  central.tratar("avisoAtribuicao:notificar", (msg) => {
    const m = (msg ?? {}) as { titulo?: unknown; mensagem?: unknown };
    try {
      if (d.notificacao && d.notificacao.permission === "granted") {
        const n = new d.notificacao(texto(m.titulo), { body: texto(m.mensagem), icon: d.urlIcone });
        n.onclick = () => d.focar();
      }
    } catch {
      // notificacao recusada pelo navegador: o aviso e so cortesia
    }
    return { ok: true };
  });
  central.tratar("avisoAtribuicao:podeRecarregar", () => ({ ok: ativoNosUltimos(d.local, d.agora()) }));
}
