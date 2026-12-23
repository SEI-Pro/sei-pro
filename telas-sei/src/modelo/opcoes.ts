/**
 * Opções legadas das telas do SEI (página de opções antiga, `dataValues`). Mesmas regras do legado:
 * `checkConfigValue` (ausente conta como LIGADA) para as de padrão ligado e `verifyConfigValue` (ausente conta
 * como DESLIGADA) para as de padrão desligado, como declara `opcoes-pagina/src/schema-dados.ts`.
 */
import { opcaoLegadaLigada, opcaoLegadaMarcada, valorOpcaoLegada } from "@comum/opcoes/legadas";

/** Hosts com as consultas adicionais bloqueadas de fábrica no namespace "SEI Pro" (`CONFIG_HOSTS_PRO`, `sei-functions-pro.js`). */
export const HOSTS_CONSULTAS_BLOQUEADAS: readonly string[] = [".sp.gov.br", ".antt.gov.br"];

/**
 * Porte de `checkHostLimit` (`sei-functions-pro.js`): as consultas adicionais estão bloqueadas? `disablequery` marcada
 * bloqueia em qualquer host; senão, só num host da lista e a não ser que a opção esteja gravada como desligada.
 */
export function consultasBloqueadas(dataValues: unknown, host: string): boolean {
  if (opcaoLegadaMarcada(dataValues, "disablequery")) return true;
  if (!HOSTS_CONSULTAS_BLOQUEADAS.some((h) => host.includes(h))) return false;
  return opcaoLegadaLigada(dataValues, "disablequery");
}

export interface NovoProcessoPadrao {
  ligado: boolean;
  /** Opção `newdocnivel`: marca "Público". */
  publico: boolean;
  observacoes: string;
  especificacao: string;
  /** `newdocsigilo` = "hipotese|nivel". */
  sigilo: { hipotese: string; nivel: string } | null;
  /** Opção `newproc_selfunidade`: a unidade como interessada. */
  unidadeInteressada: boolean;
}

export interface NovoDocumentoPadrao {
  ligado: boolean;
  /** `newdocnivel` GRAVADA como verdadeira (ausente nao marca "Publico"). */
  publico: boolean;
  /** `newdocname`. */
  numero: string;
  observacoes: string;
  especificacao: string;
  /** `newdocformat`: "nato" ou "digitalizado_N". */
  formato: string;
  /** `newdoctoday`. */
  dataDeHoje: boolean;
  sigilo: NovoProcessoPadrao["sigilo"];
}

export interface ConfigTelas {
  ordenarTabelas: boolean;
  rolagemInfinita: boolean;
  removerPaginacao: boolean;
  caixasInteligentes: boolean;
  trocaUnidade: boolean;
  coresMarcadores: boolean;
  ordenarMenu: boolean;
  menuHistorico: boolean;
  menuPdf: boolean;
  menuLote: boolean;
  /** `disablequery` (com a regra dos hosts de fábrica): nenhuma consulta além do que o usuário faria. */
  consultasBloqueadas: boolean;
  novoProcesso: NovoProcessoPadrao;
  novoDocumento: NovoDocumentoPadrao;
}

function texto(dataValues: unknown, nome: string): string {
  const v = valorOpcaoLegada(dataValues, nome);
  return typeof v === "string" ? v.trim() : "";
}

export function configTelas(dataValues: unknown, host: string): ConfigTelas {
  const sigiloBruto = opcaoLegadaLigada(dataValues, "newdocsigilo") ? texto(dataValues, "newdocsigilo") : "";
  const [hipotese = "", nivel = ""] = sigiloBruto.includes("|") ? sigiloBruto.split("|") : [];
  const sigilo = hipotese && nivel ? { hipotese, nivel } : null;
  return {
    ordenarTabelas: opcaoLegadaLigada(dataValues, "ordernartabela"),
    rolagemInfinita: opcaoLegadaMarcada(dataValues, "rolageminfinita"),
    removerPaginacao: opcaoLegadaMarcada(dataValues, "removepaginacao"),
    caixasInteligentes: opcaoLegadaMarcada(dataValues, "substituiselecao"),
    trocaUnidade: opcaoLegadaMarcada(dataValues, "trocaunidade"),
    coresMarcadores: opcaoLegadaLigada(dataValues, "coresmarcadores"),
    ordenarMenu: opcaoLegadaLigada(dataValues, "ordenarmenu"),
    menuHistorico: opcaoLegadaLigada(dataValues, "historicoproc"),
    menuPdf: opcaoLegadaLigada(dataValues, "ferramentaspdf"),
    menuLote: opcaoLegadaLigada(dataValues, "proclote"),
    consultasBloqueadas: consultasBloqueadas(dataValues, host),
    novoProcesso: {
      ligado: opcaoLegadaLigada(dataValues, "newdocdefault"),
      publico: opcaoLegadaLigada(dataValues, "newdocnivel"),
      observacoes: texto(dataValues, "newdocobs"),
      especificacao: texto(dataValues, "newdocespec"),
      sigilo,
      unidadeInteressada: opcaoLegadaLigada(dataValues, "newproc_selfunidade"),
    },
    novoDocumento: {
      ligado: opcaoLegadaLigada(dataValues, "newdocdefault"),
      publico: opcaoLegadaMarcada(dataValues, "newdocnivel"),
      numero: texto(dataValues, "newdocname"),
      observacoes: texto(dataValues, "newdocobs"),
      especificacao: texto(dataValues, "newdocespec"),
      formato: texto(dataValues, "newdocformat"),
      dataDeHoje: opcaoLegadaLigada(dataValues, "newdoctoday"),
      sigilo,
    },
  };
}
