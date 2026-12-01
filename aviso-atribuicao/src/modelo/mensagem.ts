import type { ProcessoNaCaixa } from "@nucleo/dominio/caixa";

/** Texto da notificação. Sigiloso: só o protocolo. */
export function montarNotificacao(novos: ProcessoNaCaixa[]): { titulo: string; mensagem: string } {
  if (novos.length === 1) {
    const [p] = novos;
    return {
      titulo: "Processo atribuído a você",
      mensagem: p.sigiloso || !p.tipo ? p.protocolo : `${p.protocolo} – ${p.tipo}`,
    };
  }
  const protocolos = novos.map((p) => p.protocolo);
  const resto = protocolos.length - 3;
  return {
    titulo: `${protocolos.length} processos atribuídos a você`,
    mensagem: resto > 0 ? `${protocolos.slice(0, 3).join(", ")} e mais ${resto}` : protocolos.join(", "),
  };
}
