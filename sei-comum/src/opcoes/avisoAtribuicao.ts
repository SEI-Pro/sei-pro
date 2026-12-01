import { opcaoLegadaMarcada, valorOpcaoLegada } from "./legadas";

/** Nomes das opções do aviso de processo atribuído em `dataValues` (configGeral). */
export const OPCOES_AVISO = {
  ligado: "avisoatribuicao",
  intervalo: "avisoatribuicao_intervalo",
  inicio: "avisoatribuicao_inicio",
  fim: "avisoatribuicao_fim",
} as const;

export interface ConfigAviso {
  ligado: boolean;
  intervaloMin: 15 | 30 | 60;
  /** Hora cheia (0 a 23) em que a vigilância começa. */
  inicio: number;
  /** Hora cheia (1 a 24) em que a vigilância termina. */
  fim: number;
}

const INTERVALO_PADRAO = 30;
const INICIO_PADRAO = 8;
const FIM_PADRAO = 18;
const FAIXA_MAXIMA = 10;

/** Horas cheias, `0 <= inicio < fim <= 24` e no máximo 10 horas de faixa. */
export function faixaValida(inicio: number, fim: number): boolean {
  return Number.isInteger(inicio) && Number.isInteger(fim) && inicio >= 0 && inicio < fim && fim <= 24 && fim - inicio <= FAIXA_MAXIMA;
}

function inteiro(valor: unknown): number | null {
  if (typeof valor === "number") return Number.isInteger(valor) ? valor : null;
  if (typeof valor === "string" && /^\d{1,2}$/.test(valor.trim())) return Number(valor.trim());
  return null;
}

/** Lê a configuração do aviso; desligada por padrão e com valores inválidos trocados pelo padrão. */
export function lerConfigAviso(dataValues: unknown): ConfigAviso {
  const ligado = opcaoLegadaMarcada(dataValues, OPCOES_AVISO.ligado);
  const bruto = inteiro(valorOpcaoLegada(dataValues, OPCOES_AVISO.intervalo));
  const intervaloMin = bruto === 15 || bruto === 30 || bruto === 60 ? bruto : INTERVALO_PADRAO;

  let inicio = inteiro(valorOpcaoLegada(dataValues, OPCOES_AVISO.inicio)) ?? INICIO_PADRAO;
  let fim = inteiro(valorOpcaoLegada(dataValues, OPCOES_AVISO.fim)) ?? FIM_PADRAO;
  if (inicio < 0 || inicio > 23 || fim > 24 || fim <= inicio) {
    inicio = INICIO_PADRAO;
    fim = FIM_PADRAO;
  } else if (fim - inicio > FAIXA_MAXIMA) {
    fim = inicio + FAIXA_MAXIMA;
  }
  return { ligado, intervaloMin, inicio, fim };
}
