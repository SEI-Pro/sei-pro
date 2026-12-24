/** Um passo que falha (armazenamento bloqueado, quadro estranho) nao leva os outros junto. */
export function passo(fazer: () => void): void {
  try {
    fazer();
  } catch (e) {
    console.warn("[SEI Pro]", e);
  }
}
