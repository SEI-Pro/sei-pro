/**
 * Canvas que so anota o que desenham nele (o linkedom e o jsdom nao desenham). Serve ao gerador do QR legado e ao teste do
 * QR novo, para comparar as duas sequencias de chamadas.
 */
import { createHash } from "node:crypto";

export interface CanvasAnotado {
  chamadas: unknown[][];
  medidas: unknown[][];
}

/** Liga `getContext`/`toDataURL` no elemento e devolve o registro. */
export function anotarCanvas(canvas: object, registro: CanvasAnotado): void {
  const anotar = (nome: string, ...args: unknown[]) => {
    registro.chamadas.push([nome, ...args.map((a) => (typeof a === "number" ? Math.round(a * 1e6) / 1e6 : a))]);
  };
  let fonte = "";
  const contexto = {
    set fillStyle(v: unknown) {
      anotar("fillStyle", v);
    },
    set font(v: string) {
      fonte = v;
      anotar("font", v);
    },
    measureText(t: string) {
      registro.medidas.push([fonte, t]);
      return { width: t.length * 9 };
    },
    fillRect: (...a: unknown[]) => anotar("fillRect", ...a),
    fillText: (...a: unknown[]) => anotar("fillText", ...a),
    drawImage: (img: { tagName?: string }, ...a: unknown[]) => anotar("drawImage", img.tagName, ...a),
    beginPath: () => anotar("beginPath"),
    moveTo: (...a: unknown[]) => anotar("moveTo", ...a),
    lineTo: (...a: unknown[]) => anotar("lineTo", ...a),
    arcTo: (...a: unknown[]) => anotar("arcTo", ...a),
    rect: (...a: unknown[]) => anotar("rect", ...a),
    fill: () => anotar("fill"),
  };
  Object.defineProperty(canvas, "getContext", { configurable: true, value: () => contexto });
  Object.defineProperty(canvas, "toDataURL", {
    configurable: true,
    value: (tipo: string) => {
      anotar("toDataURL", tipo, (canvas as { width?: number }).width, (canvas as { height?: number }).height);
      return "data:image/png;base64,QR";
    },
  });
}

/** O desenho do canvas de saida (o ultimo que gerou a imagem), em forma curta. */
export function resumo(registros: CanvasAnotado[]): { total: number; sha: string; inicio: unknown[][]; medidas: unknown[][] } {
  const saida = registros.filter((r) => r.chamadas.some((c) => c[0] === "toDataURL")).at(-1);
  const chamadas = saida?.chamadas ?? [];
  return {
    total: chamadas.length,
    sha: createHash("sha256").update(JSON.stringify(chamadas)).digest("hex").slice(0, 16),
    inicio: chamadas.slice(0, 8),
    medidas: registros.flatMap((r) => r.medidas),
  };
}
