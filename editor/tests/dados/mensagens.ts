/** Barramento de `postMessage` sincrono para as janelas falsas: a entrega chega no mesmo instante, com `source` e `origin` da propria janela. */
type Ouvinte = (ev: { data: unknown; source: unknown; origin: string }) => void;

export function comMensagens(
  win: object,
  origin = "https://sei.exemplo",
): { enviar(msg: unknown, opcoes?: { source?: unknown; origin?: string }): void } {
  const ouvintes: Ouvinte[] = [];
  const w = win as Record<string, unknown>;
  const enviar = (msg: unknown, opcoes: { source?: unknown; origin?: string } = {}): void => {
    for (const o of [...ouvintes]) o({ data: msg, source: "source" in opcoes ? opcoes.source : win, origin: opcoes.origin ?? origin });
  };
  w.addEventListener = (tipo: string, fn: Ouvinte) => {
    if (tipo === "message") ouvintes.push(fn);
  };
  w.removeEventListener = (tipo: string, fn: Ouvinte) => {
    const i = ouvintes.indexOf(fn);
    if (tipo === "message" && i >= 0) ouvintes.splice(i, 1);
  };
  w.postMessage = (msg: unknown) => enviar(msg);
  return { enviar };
}
