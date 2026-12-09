/**
 * Opções legadas da barra da visualização (página de opções antiga, `dataValues`), com as mesmas regras do legado:
 * `checkConfigValue` liga por padrão (`opcaoLegadaLigada`), `verifyConfigValue` desliga por padrão (`opcaoLegadaMarcada`).
 * `restrictConfigValue` (Agente de IA e Estúdio de Fluxo) fica sempre desligada no ANTAQ Pro e no ANTT Pro.
 */
import { opcaoLegadaLigada, opcaoLegadaMarcada, valorOpcaoLegada } from "@comum/opcoes/legadas";

/** Hosts com as consultas adicionais bloqueadas de fábrica no produto "SEI Pro" (`CONFIG_HOSTS_PRO`). */
export const HOSTS_CONSULTAS_BLOQUEADAS: readonly string[] = [".sp.gov.br", ".antt.gov.br"];
const SEM_RESTRITOS: readonly string[] = ["ANTAQ Pro", "ANTT Pro"];
export const NOME_CERTIDAO_PADRAO = "Certidão";

/** Porte de `checkHostLimit`: `disablequery` marcada bloqueia em qualquer host; nos hosts de fábrica, a não ser que esteja desligada. */
export function consultasBloqueadas(dataValues: unknown, host: string, produto = "SEI Pro"): boolean {
  if (opcaoLegadaMarcada(dataValues, "disablequery")) return true;
  if (produto !== "SEI Pro" || !HOSTS_CONSULTAS_BLOQUEADAS.some((h) => host.includes(h))) return false;
  return opcaoLegadaLigada(dataValues, "disablequery");
}

export interface ConfigBarra {
  acoesLote: boolean;
  documentosLote: boolean;
  comparar: boolean;
  ferramentasPdf: boolean;
  agenteIa: boolean;
  estudioFluxo: boolean;
  historico: boolean;
  certidao: boolean;
  /** Nome do tipo de documento da certidão (`certidaosigilo_nomedoc`). */
  nomeCertidao: string;
  /** `exportargoogledocs`: o conteúdo sai do SEI, por isso desligada de fábrica. */
  googleDocs: boolean;
  /** `linhanumerada` (desligada de fábrica). */
  linhaNumerada: boolean;
  /** `citacaodoc`: como o número SEI entra no nome do arquivo baixado. */
  citacao: string;
}

export function configBarra(dataValues: unknown, host: string, produto = "SEI Pro"): ConfigBarra {
  const restrito = (nome: string): boolean => !SEM_RESTRITOS.includes(produto) && opcaoLegadaLigada(dataValues, nome);
  const livre = !consultasBloqueadas(dataValues, host, produto);
  const nome = valorOpcaoLegada(dataValues, "certidaosigilo_nomedoc");
  return {
    acoesLote: livre && opcaoLegadaLigada(dataValues, "acoesemlote"),
    documentosLote: livre && opcaoLegadaLigada(dataValues, "documentosemlote"),
    comparar: opcaoLegadaLigada(dataValues, "comparardocumentos"),
    ferramentasPdf: opcaoLegadaLigada(dataValues, "ferramentaspdf"),
    agenteIa: restrito("ferramentasia"),
    estudioFluxo: restrito("estudiofluxo"),
    historico: opcaoLegadaLigada(dataValues, "historicoproc"),
    certidao: opcaoLegadaLigada(dataValues, "certidaosigilo"),
    nomeCertidao: typeof nome === "string" && nome.trim() ? nome.trim() : NOME_CERTIDAO_PADRAO,
    googleDocs: opcaoLegadaMarcada(dataValues, "exportargoogledocs"),
    linhaNumerada: opcaoLegadaMarcada(dataValues, "linhanumerada"),
    citacao: String(valorOpcaoLegada(dataValues, "citacaodoc") ?? ""),
  };
}

/** Porte de `getCitacaoDoc`. */
export function prefixoCitacao(citacao: string): string {
  if (citacao === "citacaodoc_2") return "SEI ";
  if (citacao === "citacaodoc_5") return "Doc. SEI nº ";
  if (citacao === "citacaodoc_3" || citacao === "citacaodoc_4") return "";
  return "SEI nº ";
}
