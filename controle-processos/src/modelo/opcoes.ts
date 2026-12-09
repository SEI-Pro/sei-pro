/**
 * Opções legadas do Controle de Processos (página de opções antiga, `dataValues`), com as mesmas regras do legado:
 * `checkConfigValue` liga por padrão (`opcaoLegadaLigada`), `verifyConfigValue` desliga por padrão (`opcaoLegadaMarcada`).
 * `restrictConfigValue` (Agente de IA e Estúdio de Fluxo) fica sempre desligada no ANTAQ Pro e no ANTT Pro.
 */
import { opcaoLegadaLigada, opcaoLegadaMarcada, valorOpcaoLegada } from "@comum/opcoes/legadas";

export interface ConfigControle {
  /** `especificaprocesso`: especificação acima do número do processo. */
  especificacao: boolean;
  /** `nomesusuarios`: nome do usuário atribuído no lugar do login. */
  nomesUsuarios: boolean;
  /** `contadoricone`: número de processos não visualizados no ícone da aba. */
  contador: boolean;
  /** `reaberturaprogramada`: botão e checagem periódica. */
  reabertura: boolean;
  /** `reaberturaprogramada_periodo`: horas entre as checagens (0 = só por clique). */
  periodoReaberturaHoras: number;
  prazos: boolean;
  naoLido: boolean;
  ferramentasPdf: boolean;
  agenteIa: boolean;
  estudioFluxo: boolean;
  historico: boolean;
  /** `removepaginacao`: com ela ligada, o aviso da lista paginada sem o Novo Controle. */
  removerPaginacao: boolean;
  /** Produto "SEI Pro Lab": só nele existe a marca de trancado. */
  lab: boolean;
}

const SEM_RESTRITOS = ["ANTAQ Pro", "ANTT Pro"];

export function periodoDeReabertura(dataValues: unknown): number {
  const bruto = valorOpcaoLegada(dataValues, "reaberturaprogramada_periodo");
  const n = Number.parseInt(String(bruto ?? ""), 10);
  return Number.isFinite(n) ? Math.abs(n) : 0;
}

export function configControle(dataValues: unknown, produto = ""): ConfigControle {
  const restrito = (nome: string): boolean => !SEM_RESTRITOS.includes(produto) && opcaoLegadaLigada(dataValues, nome);
  return {
    especificacao: opcaoLegadaMarcada(dataValues, "especificaprocesso"),
    nomesUsuarios: opcaoLegadaMarcada(dataValues, "nomesusuarios"),
    contador: opcaoLegadaLigada(dataValues, "contadoricone"),
    reabertura: opcaoLegadaMarcada(dataValues, "reaberturaprogramada"),
    periodoReaberturaHoras: periodoDeReabertura(dataValues),
    prazos: opcaoLegadaLigada(dataValues, "gerenciarprazos"),
    naoLido: opcaoLegadaLigada(dataValues, "marcar_naolido"),
    ferramentasPdf: opcaoLegadaLigada(dataValues, "ferramentaspdf"),
    agenteIa: restrito("ferramentasia"),
    estudioFluxo: restrito("estudiofluxo"),
    historico: opcaoLegadaLigada(dataValues, "historicoproc"),
    removerPaginacao: opcaoLegadaMarcada(dataValues, "removepaginacao"),
    lab: produto === "SEI Pro Lab",
  };
}
