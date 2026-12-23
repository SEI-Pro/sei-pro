/**
 * O que a ponte le do SEI Pro sem depender do legado: as opcoes gravadas na pagina (`localStorage.configBasePro`), a
 * versao do SEI (`sessionStorage.versaoSei`) e a codificacao ISO-8859-1 dos formularios.
 */

import { opcaoLegadaLigada, valorOpcaoLegada } from "@comum/opcoes/legadas";
import type { AmbienteDeEnvio } from "@/ponte/enviarDocumento";

type Guardado = Pick<Storage, "getItem">;

/** Lidas a cada consulta: o usuario pode mudar a opcao com a aba aberta. */
export function configuracaoDoSeiPro(armazenamento: Guardado): NonNullable<AmbienteDeEnvio["config"]> {
  const ler = () => armazenamento.getItem("configBasePro");
  return {
    getConfigValue: (chave) => valorOpcaoLegada(ler(), chave),
    checkConfigValue: (chave) => opcaoLegadaLigada(ler(), chave),
  };
}

export function versaoDoSei(armazenamento: Guardado): string | undefined {
  return armazenamento.getItem("versaoSei") || undefined;
}

/** `encodeURIComponent` para ISO-8859-1. */
export function escaparComponente(s: string): string {
  return escape(s).replace(/\+/g, "%2B");
}
