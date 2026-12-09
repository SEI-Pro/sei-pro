/** Porte de `isJanelaAuxiliarPro`: popup aberto pelo SEI (nome nao numerico, ou numerico sem barra de endereco). */
export function janelaAuxiliar(janela: Window): boolean {
  try {
    const nome = String(janela.name || "");
    if (nome === "") return false;
    if (!/^\d+$/.test(nome)) return true;
    return !!janela.opener && !!janela.locationbar && janela.locationbar.visible === false;
  } catch {
    return false;
  }
}

/** O legado olhava a janela pai (`parent`): num quadro, a do processo; no topo, a propria. */
export function emJanelaAuxiliar(win: Window): boolean {
  try {
    return janelaAuxiliar(win.parent ?? win);
  } catch {
    return false;
  }
}
