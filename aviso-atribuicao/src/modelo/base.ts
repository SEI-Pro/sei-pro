/** Tempo máximo que um processo some da leitura (tela paginada) antes de sair da base: 14 dias. */
export const RETENCAO_MS = 14 * 86_400_000;

/** id_procedimento -> última vez em que foi visto atribuído ao usuário (ms). */
export interface BaseAtribuicao {
  ids: Record<string, number>;
}

export function chaveBase(host: string, unidadeId: string, login: string): string {
  return `avisoAtribuicao:base:${host}:${unidadeId}:${login.toLowerCase()}`;
}

export function chaveUltimaCarga(host: string): string {
  return `avisoAtribuicao:ultimaCarga:${host}`;
}

/**
 * Compara a leitura atual com a base. Sem base, apenas a cria (nada é novo).
 * Caixa inteira: quem sumiu sai da base. Paginada: quem sumiu fica até vencer a retenção.
 */
export function compararBase(
  base: BaseAtribuicao | undefined,
  meus: string[],
  inteira: boolean,
  agora: number,
): { novos: string[]; base: BaseAtribuicao } {
  const atuais = new Set(meus);
  const ids: Record<string, number> = {};
  if (base && !inteira) {
    for (const [id, visto] of Object.entries(base.ids)) {
      if (!atuais.has(id) && agora - visto <= RETENCAO_MS) ids[id] = visto;
    }
  }
  const novos = base ? meus.filter((id) => !(id in base.ids)) : [];
  for (const id of atuais) ids[id] = agora;
  return { novos, base: { ids } };
}
