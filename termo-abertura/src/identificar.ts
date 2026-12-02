/**
 * Resposta ao "Identificar tipo" do painel de configurações (ver `opcoes-pagina/src/identificar.ts`): a aba do SEI,
 * com a sessão da pessoa, descobre o tipo pelo número.
 * - documento: `tipoDoDocumento` do núcleo (tela "Alterar Documento", só leitura): id e nome do tipo;
 * - processo: a árvore do processo traz o nome do tipo.
 */

export const MENSAGEM = 'sproIdentificarTipo';

export type Alvo = 'documento' | 'processo';

export interface Pedido {
  alvo: Alvo;
  numero: string;
}

export type Resposta = { [MENSAGEM]: true } & ({ ok: true; nome: string; id?: string } | { ok: false; erro: string });

export interface DependenciasIdentificar {
  tipoDoDocumento(numero: string): Promise<{ id: string; nome: string }>;
  /** Protocolo e tipo do processo em que o número cai. */
  processo(numero: string): Promise<{ protocolo: string; tipo: string }>;
}

/** O pedido do painel, ou `null` se a mensagem é outra. */
export function lerPedido(msg: unknown): Pedido | null {
  const p = (msg as Record<string, unknown> | null)?.[MENSAGEM] as Record<string, unknown> | undefined;
  if (!p || typeof p !== 'object') return null;
  const alvo = p.alvo === 'processo' ? 'processo' : p.alvo === 'documento' ? 'documento' : null;
  const numero = typeof p.numero === 'string' ? p.numero.trim().slice(0, 60) : '';
  return alvo && numero ? { alvo, numero } : null;
}

const digitos = (s: string) => s.replace(/\D/g, '');
const motivo = (e: unknown) => (e instanceof Error ? e.message : String(e));

export async function responder(p: Pedido, d: DependenciasIdentificar): Promise<Resposta> {
  try {
    if (p.alvo === 'documento') {
      const t = await d.tipoDoDocumento(p.numero);
      return { [MENSAGEM]: true, ok: true, nome: t.nome, id: t.id };
    }
    const proc = await d.processo(p.numero);
    // Nº SEI de documento cai no processo dele: aqui a pessoa queria o número do próprio processo.
    if (digitos(proc.protocolo) !== digitos(p.numero)) {
      return {
        [MENSAGEM]: true,
        ok: false,
        erro: `${p.numero} é um documento (do processo ${proc.protocolo}). Informe o número de um processo.`,
      };
    }
    if (!proc.tipo) return { [MENSAGEM]: true, ok: false, erro: `O SEI não mostrou o tipo do processo ${proc.protocolo}.` };
    return { [MENSAGEM]: true, ok: true, nome: proc.tipo };
  } catch (e) {
    return { [MENSAGEM]: true, ok: false, erro: motivo(e) };
  }
}
