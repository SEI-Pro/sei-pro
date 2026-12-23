/** Regras de opcao que mais de um pacote usa (barra da visualizacao e editor). */
import { opcaoLegadaLigada, opcaoLegadaMarcada } from "./legadas";

/** Hosts com as consultas adicionais bloqueadas de fabrica no produto "SEI Pro" (`CONFIG_HOSTS_PRO`). */
export const HOSTS_CONSULTAS_BLOQUEADAS: readonly string[] = [".sp.gov.br", ".antt.gov.br"];

/** Porte de `checkHostLimit`: `disablequery` marcada bloqueia em qualquer host; nos hosts de fábrica, a não ser que esteja desligada. */
export function consultasBloqueadas(dataValues: unknown, host: string, produto = "SEI Pro"): boolean {
  if (opcaoLegadaMarcada(dataValues, "disablequery")) return true;
  if (produto !== "SEI Pro" || !HOSTS_CONSULTAS_BLOQUEADAS.some((h) => host.includes(h))) return false;
  return opcaoLegadaLigada(dataValues, "disablequery");
}

/** Porte de `getCitacaoDoc`: o prefixo da referencia a documento pela opcao `citacaodoc`. */
export function prefixoCitacao(citacao: string): string {
  if (citacao === "citacaodoc_2") return "SEI ";
  if (citacao === "citacaodoc_5") return "Doc. SEI nº ";
  if (citacao === "citacaodoc_3" || citacao === "citacaodoc_4") return "";
  return "SEI nº ";
}
