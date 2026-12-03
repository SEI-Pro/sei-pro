// permissions.contains/request no modo modulo: o que o site consegue dar no lugar das permissoes opcionais da extensao.
// Hoje so a pagina de opcoes pede (ao ligar o Aviso de atribuicao: "notifications" e "idle"); sem isto o shim dizia
// "nao" e a chave do aviso voltava sozinha para desligada, mesmo com os tratadores do aviso prontos no topo.
//   - idle: concedida; o carimbo de atividade (atividade.ts) substitui o chrome.idle.
//   - notifications: a Notification da Web. Ja concedida no site: sim. Ainda nao decidida: pergunta ao navegador
//     (o pedido vem do clique do usuario na chave). Recusada, ou sem Notification (SEI em HTTP sem TLS): nao.
//   - qualquer outra permissao e origens de host (CORS de servicos externos): nao.

export interface NotificacaoPermissao {
  permission: string;
  requestPermission?: () => Promise<string>;
}

interface Pedido {
  permissions?: unknown;
  origins?: unknown;
}

export interface Permissoes {
  contem(pedido: unknown): Promise<boolean>;
  pedir(pedido: unknown): Promise<boolean>;
}

const SUPORTADAS = new Set(["idle", "notifications"]);

/** Lista de permissoes do pedido, ou null se o pedido e vazio, invalido ou traz origens de host. */
function permissoesDo(pedido: unknown): string[] | null {
  if (!pedido || typeof pedido !== "object") return null;
  const p = pedido as Pedido;
  if (Array.isArray(p.origins) && p.origins.length > 0) return null;
  const lista = Array.isArray(p.permissions) ? p.permissions.map(String) : [];
  if (lista.length === 0 || !lista.every((x) => SUPORTADAS.has(x))) return null;
  return lista;
}

export function criarPermissoes(notificacao: NotificacaoPermissao | undefined): Permissoes {
  const concedida = () => {
    try {
      return notificacao?.permission === "granted";
    } catch {
      return false;
    }
  };
  return {
    async contem(pedido) {
      const lista = permissoesDo(pedido);
      if (!lista) return false;
      return !lista.includes("notifications") || concedida();
    },
    async pedir(pedido) {
      const lista = permissoesDo(pedido);
      if (!lista) return false;
      if (!lista.includes("notifications") || concedida()) return true;
      if (!notificacao || notificacao.permission === "denied" || typeof notificacao.requestPermission !== "function") return false;
      try {
        return (await notificacao.requestPermission()) === "granted";
      } catch {
        return false;
      }
    },
  };
}
