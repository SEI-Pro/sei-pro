import type { Area } from "@comum/armazenamento/area";
import type { MetadadosProcesso } from "@nucleo/dominio/processo";
import type { CacheDoEditor } from "./tipos";

/**
 * Lê a entrada do cache do processo gravada pelo `processo/`. Sem a chave, ou se o armazenamento falhar, `null`.
 * A fatia `dadosProcesso` só vira `meta` quando está disponível; senão `meta` é `null` (o protocolo e a unidade ainda valem).
 */
export async function lerCache(area: Area, chave: string): Promise<CacheDoEditor | null> {
  try {
    const entrada = (await area.obter(chave))[chave] as
      | {
          protocolo?: string;
          unidade?: string;
          fatias?: { dadosProcesso?: { em?: number; dado?: { disponivel?: boolean; valor?: MetadadosProcesso } } };
        }
      | undefined;
    if (!entrada || typeof entrada !== "object") return null;
    const dado = entrada.fatias?.dadosProcesso?.dado;
    const saida: CacheDoEditor = { meta: dado?.disponivel === true && dado.valor ? dado.valor : null };
    if (entrada.protocolo !== undefined) saida.protocolo = entrada.protocolo;
    if (entrada.unidade !== undefined) saida.unidade = entrada.unidade;
    const em = entrada.fatias?.dadosProcesso?.em;
    if (saida.meta && typeof em === "number") saida.em = em;
    return saida;
  } catch {
    return null;
  }
}
