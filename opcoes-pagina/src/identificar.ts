/**
 * "Identificar tipo" pelo numero: a pagina de opcoes roda isolada do SEI e sem permissao de acessa-lo, entao pede a
 * uma aba aberta do SEI (o init_termo_abertura.js, na janela de topo, com a sessao da pessoa) que consulte. Sem
 * permissao nova: a extensao manda mensagem as proprias abas; quem nao e SEI nao responde.
 *
 * Mensagem: `{ sproIdentificarTipo: { alvo, numero } }`. Resposta (so de quem a reconhece):
 * `{ sproIdentificarTipo: true, host, ok: true, nome, id? }` ou `{ sproIdentificarTipo: true, host, ok: false, erro, semBase? }`.
 * `semBase`: a aba do SEI esta numa tela sem a pesquisa rapida (popup, editor): tenta-se a proxima aba. O `host`
 * diz de qual SEI veio o tipo (quem usa mais de um SEI ve onde foi consultado).
 */
import type { Identificador } from "./config";

export const MENSAGEM = "sproIdentificarTipo";

export const SEM_ABA_DO_SEI = "Abra o SEI numa aba do navegador, entre com o seu usuário e clique em Identificar tipo de novo.";
export const SEM_TELA_DO_SEI =
  "Nenhuma aba do SEI está numa tela com a pesquisa rápida no cabeçalho. Abra, por exemplo, o Controle de Processos e clique em Identificar tipo de novo.";

export interface ApiAbas {
  tabs: {
    query(filtro: Record<string, unknown>): Promise<Array<{ id?: number }>>;
    sendMessage(aba: number, mensagem: unknown, opcoes?: { frameId?: number }): Promise<unknown>;
  };
}

interface Resposta {
  ok?: unknown;
  nome?: unknown;
  id?: unknown;
  erro?: unknown;
  semBase?: unknown;
  host?: unknown;
}

export function identificarNoSei(api: ApiAbas): Identificador {
  return async (alvo, numero) => {
    const abas = await api.tabs.query({});
    let semBase = false;
    for (const aba of abas) {
      if (typeof aba.id !== "number") continue;
      let r: unknown;
      try {
        // Só a janela de topo: e onde a consulta e feita (os frames do SEI tem outros scripts do SEI Pro).
        r = await api.tabs.sendMessage(aba.id, { [MENSAGEM]: { alvo, numero } }, { frameId: 0 });
      } catch {
        continue; // aba sem o SEI (ou sem o SEI Pro carregado)
      }
      if (!r || typeof r !== "object" || (r as Record<string, unknown>)[MENSAGEM] !== true) continue;
      const resp = r as Resposta;
      const host = typeof resp.host === "string" && resp.host ? resp.host : undefined;
      if (resp.ok === true && typeof resp.nome === "string" && resp.nome.trim()) {
        return { nome: resp.nome, id: typeof resp.id === "string" ? resp.id : undefined, host };
      }
      // Aba do SEI numa tela sem a pesquisa rapida: a proxima aba pode servir.
      if (resp.semBase === true) {
        semBase = true;
        continue;
      }
      const erro = typeof resp.erro === "string" && resp.erro ? resp.erro : "O SEI não respondeu à consulta.";
      throw new Error(host ? `${erro} (SEI ${host})` : erro);
    }
    throw new Error(semBase ? SEM_TELA_DO_SEI : SEM_ABA_DO_SEI);
  };
}
