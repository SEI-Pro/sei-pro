// Carimbo de atividade do usuario no SEI: quem pergunta "posso recarregar?" so quer saber se ele esta ativo
// em alguma aba do SEI (nao se a aba esta visivel). Fica no localStorage, compartilhado entre as abas.

export const CHAVE_ATIVIDADE = "seipro-modulo/atividade";
const INTERVALO_GRAVACAO_MS = 30000;
const JANELA_ATIVIDADE_MS = 900000;
const EVENTOS = ["keydown", "pointerdown", "wheel"];

export interface WindowLike {
  addEventListener(tipo: string, fn: () => void, opcoes?: { capture?: boolean; passive?: boolean }): void;
}

/**
 * Grava `agora()` no carimbo a cada gesto do usuario, no maximo uma vez a cada 30 s. Storage que lanca: ignora.
 * Relogio que voltou (ultima gravacao no futuro): grava de novo, senao o carimbo ficaria parado ate o relogio alcancar.
 */
export function ligarCarimbo(janela: WindowLike, local: Storage, agora: () => number): void {
  let ultima = Number.NEGATIVE_INFINITY;
  const aoGesto = () => {
    const t = agora();
    if (t >= ultima && t - ultima < INTERVALO_GRAVACAO_MS) return;
    ultima = t;
    try {
      local.setItem(CHAVE_ATIVIDADE, String(t));
    } catch {
      // armazenamento bloqueado ou cheio: sem carimbo, nunca recarrega (lado seguro)
    }
  };
  for (const tipo of EVENTOS) janela.addEventListener(tipo, aoGesto, { capture: true, passive: true });
}

/** O carimbo e de ate `janelaMs` atras? Sem carimbo, ilegivel, no futuro ou storage que lanca: false. */
export function ativoNosUltimos(local: Storage, agora: number, janelaMs = JANELA_ATIVIDADE_MS): boolean {
  try {
    const bruto = local.getItem(CHAVE_ATIVIDADE);
    if (bruto === null) return false;
    const t = Number(bruto);
    return Number.isFinite(t) && t <= agora && agora - t <= janelaMs;
  } catch {
    return false;
  }
}
