/**
 * Como um botão da barra chama o pacote dono da função. Os pacotes novos escutam um evento no `document` da janela de
 * topo e avisam que estão prontos com um atributo no `<html>` dela (o mesmo contrato que o legado usava); o Agente de IA
 * escuta uma mensagem da janela. Nada vai ao SEI.
 */

export interface PacoteDeBarra {
  /** Evento que o pacote escuta no `document` do topo. */
  evento: string;
  /** Atributo que ele põe no `<html>` do topo quando está pronto. */
  pronto: string;
  /** Texto do aviso quando o pacote não está na tela ("abrir as Ações em Lote"). */
  rotulo: string;
}

export const ACOES_LOTE: PacoteDeBarra = { evento: "spro-acoes-lote-abrir", pronto: "data-seipro-acoes-lote", rotulo: "as Ações em Lote" };
export const DOCUMENTOS_LOTE: PacoteDeBarra = {
  evento: "spro-documentos-lote-abrir",
  pronto: "data-seipro-documentos-lote",
  rotulo: "os Documentos em Lote",
};
export const COMPARADOR: PacoteDeBarra = { evento: "spro-comparador-abrir", pronto: "data-seipro-comparador", rotulo: "o Comparador de Documentos" };
export const HISTORICO: PacoteDeBarra = { evento: "spro-historico-abrir", pronto: "data-seipro-historico", rotulo: "o Histórico de Processos Visitados" };

/** A janela de topo, ou a própria janela quando o topo é de outra origem. */
export function janelaDoTopo(win: Window): Window {
  try {
    const topo = win.top ?? win;
    void topo.document;
    return topo;
  } catch {
    return win;
  }
}

export function mensagemSemPacote(p: PacoteDeBarra): string {
  return `Não foi possível abrir ${p.rotulo} nesta tela. Recarregue a página (F5) e tente de novo.`;
}

/** Dispara o evento do pacote no topo. Sem o pacote na tela, avisa e devolve false. */
export function abrirPacote(win: Window, p: PacoteDeBarra, avisar: (texto: string) => void): boolean {
  const topo = janelaDoTopo(win);
  if (!topo.document.documentElement.hasAttribute(p.pronto)) {
    avisar(mensagemSemPacote(p));
    return false;
  }
  const Evento = (topo as Window & { CustomEvent: typeof CustomEvent }).CustomEvent ?? CustomEvent;
  topo.document.dispatchEvent(new Evento(p.evento));
  return true;
}

/** Agente de IA: o content script do agente escuta na janela de topo (no SEI 4.1+ o botão está num quadro aninhado). */
export function abrirAgente(win: Window): void {
  const topo = janelaDoTopo(win);
  topo.postMessage({ __seiProAgente: "abrir" }, topo.location.origin === "null" ? "*" : topo.location.origin);
}
