/**
 * Opções legadas do envio de documentos (página de opções antiga, `dataValues`). Mesmas regras do legado:
 * `uploaddocsexternos` liga por padrão (`checkConfigValue`); `sortbeforeupload` desliga por padrão (`verifyConfigValue`);
 * `newdoc*` valem o que o usuário gravou e viram os valores padronizados do documento externo no núcleo.
 */
import { opcaoLegadaLigada, opcaoLegadaMarcada, valorOpcaoLegada } from "@comum/opcoes/legadas";
import type { OpcoesDocumentoExterno } from "@nucleo/dominio/documentoExterno";

export interface ConfigEnvio {
  /** Opção `uploaddocsexternos`: sem ela nada do envio aparece. */
  ligado: boolean;
  /** Opção `sortbeforeupload`: o envio espera o botão (para o usuário ordenar a fila antes). */
  ordenarAntes: boolean;
  opcoes: OpcoesDocumentoExterno;
}

function texto(dataValues: unknown, nome: string): string {
  const v = valorOpcaoLegada(dataValues, nome);
  return typeof v === "string" ? v.trim() : "";
}

export function configEnvio(dataValues: unknown): ConfigEnvio {
  const opcoes: OpcoesDocumentoExterno = {};
  const tipo = texto(dataValues, "newdocname");
  if (tipo) opcoes.tipoPadrao = tipo;
  const formato = opcaoLegadaLigada(dataValues, "newdocformat") ? texto(dataValues, "newdocformat") : "";
  if (formato.includes("digitalizado")) {
    opcoes.digitalizado = true;
    if (formato.includes("_")) opcoes.tipoConferencia = formato.split("_")[1] ?? "";
  }
  opcoes.nivelPublico = opcaoLegadaLigada(dataValues, "newdocnivel");
  const sigilo = texto(dataValues, "newdocsigilo");
  if (sigilo.includes("|")) {
    const [hipotese = "", nivel = ""] = sigilo.split("|");
    opcoes.hipoteseLegal = hipotese;
    opcoes.nivelAcesso = nivel;
  }
  return {
    ligado: opcaoLegadaLigada(dataValues, "uploaddocsexternos"),
    ordenarAntes: opcaoLegadaMarcada(dataValues, "sortbeforeupload"),
    opcoes,
  };
}
