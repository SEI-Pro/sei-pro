// Agente de IA em janela propria (modo modulo). A gaveta nao tem aba "Agente": o pedido `abrirAgente` (icones do SEI
// e do editor) chega a central do topo, que abre html/agente.html numa janela de nome fixo (a segunda chamada reaproveita
// a mesma janela).
import type { Central } from "../ponte/tipos";

export const NOME_JANELA_AGENTE = "seiProAgente";
export const ID_AVISO = "seipro-modulo-aviso";
export const TEXTO_POPUP_BLOQUEADO = "Permita janelas pop-up do SEI para abrir o Agente de IA.";

const LARGURA = 420;
const ALTURA_PADRAO = 800;
const LARGURA_TELA_PADRAO = 1280;
const MS_AVISO = 8000;

// biome-ignore lint/suspicious/noExplicitAny: window ou um fake de teste
type Qualquer = any;

export interface JanelaLike {
  open(url: string, nome: string, recursos: string): unknown;
  screen?: { availWidth?: number; availHeight?: number };
}

/** Abre (ou foca) a janela do Agente na lateral direita da tela. Bloqueada (null) ou com erro: `aviso`. */
export function abrirJanelaDoAgente(janela: JanelaLike, url: string, aviso: (texto: string) => void): void {
  try {
    const altura = Number(janela.screen?.availHeight) || ALTURA_PADRAO;
    const larguraTela = Number(janela.screen?.availWidth) || LARGURA_TELA_PADRAO;
    const esquerda = Math.max(0, larguraTela - LARGURA);
    // Abre em branco: se a janela de nome fixo ja existe, o navegador devolve a mesma sem navega-la (a conversa do
    // Agente nao se perde). So uma janela nova (about:blank) e levada ao Agente.
    const aberta = janela.open("", NOME_JANELA_AGENTE, `popup,width=${LARGURA},height=${altura},left=${esquerda},top=0`) as {
      focus?: () => void;
      location?: { href?: string; replace?: (u: string) => void };
    } | null;
    if (!aberta) {
      aviso(TEXTO_POPUP_BLOQUEADO);
      return;
    }
    let nova = false;
    try {
      nova = aberta.location?.href === "about:blank";
    } catch {
      // janela de outra origem: nao e a nossa em branco; so traz para a frente
    }
    if (nova) aberta.location?.replace?.(url);
    aberta.focus?.();
  } catch {
    aviso(TEXTO_POPUP_BLOQUEADO);
  }
}

export interface DepsAgente {
  janela: JanelaLike;
  url: string;
  aviso: (texto: string) => void;
}

export function registrarAgente(central: Central, d: DepsAgente): void {
  central.tratar("abrirAgente", () => {
    abrirJanelaDoAgente(d.janela, d.url, d.aviso);
    return { ok: true };
  });
}

/** Aviso minimo, sem bloquear: uma faixa no topo do documento que some sozinha (e some ao clicar). */
export function mostrarAviso(doc: Qualquer, texto: string): void {
  try {
    if (!doc || typeof doc.createElement !== "function") return;
    doc.getElementById(ID_AVISO)?.remove();
    const el = doc.createElement("div");
    el.id = ID_AVISO;
    el.setAttribute("role", "alert");
    el.style.cssText =
      "position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:90%;padding:8px 16px;" +
      "background:#333;color:#fff;font:14px sans-serif;border-radius:0 0 6px 6px;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.4)";
    el.textContent = texto;
    el.addEventListener("click", () => el.remove());
    (doc.body ?? doc.documentElement)?.appendChild(el);
    const t: Qualquer = setTimeout(() => el.remove(), MS_AVISO);
    t?.unref?.();
  } catch {
    // documento sem DOM utilizavel: o pedido ja foi respondido
  }
}
