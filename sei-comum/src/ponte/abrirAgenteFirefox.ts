/**
 * Firefox (manifest MV2): o pedido `{ tipo: "abrirAgente" }` que o item "Agente de IA" do menu e o botão da barra
 * da visualização mandam. No Chrome quem atende é o `background.js` (sidePanel.open); no Firefox não havia ninguém,
 * e o `sendMessage` resolvia sem abrir nada. O `sidebarAction.open` do Firefox só vale num gesto do usuário (uma
 * mensagem do content script não conta), então a página do painel abre numa aba, ao lado da aba do SEI.
 */
export interface ApiAbrirAgente {
  ouvirMensagens: (cb: (msg: unknown, remetente: { tab?: { id?: number; index?: number; windowId?: number } }) => void) => void;
  abrirAba: (opcoes: { url: string; openerTabId?: number; index?: number; windowId?: number }) => unknown;
  urlPainel: string;
}

export function ligarAbrirAgente(api: ApiAbrirAgente): void {
  api.ouvirMensagens((msg, remetente) => {
    if (!msg || typeof msg !== "object" || (msg as { tipo?: unknown }).tipo !== "abrirAgente") return;
    const aba = remetente?.tab;
    if (!aba || typeof aba.id !== "number") return;
    api.abrirAba({
      url: api.urlPainel,
      openerTabId: aba.id,
      ...(typeof aba.index === "number" ? { index: aba.index + 1 } : {}),
      ...(typeof aba.windowId === "number" ? { windowId: aba.windowId } : {}),
    });
  });
}
