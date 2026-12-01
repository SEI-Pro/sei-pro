import type { ConfigAviso } from "@comum/opcoes/avisoAtribuicao";

/** Recarga permitida: ligado, dia útil, dentro da faixa (hora local) e intervalo cumprido. */
export function podeRecarregarAgora(cfg: ConfigAviso, agora: Date, ultimaCarga: number | undefined): boolean {
  if (!cfg.ligado) return false;
  const dia = agora.getDay();
  if (dia < 1 || dia > 5) return false;
  const hora = agora.getHours();
  if (hora < cfg.inicio || hora >= cfg.fim) return false;
  return ultimaCarga === undefined || agora.getTime() - ultimaCarga >= cfg.intervaloMin * 60_000;
}
