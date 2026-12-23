import { parseHTML } from "linkedom";
import { ligarDicas } from "../../src/ui/dica";
import { igual, secao } from "../util";

export function verificarNucleoDica(): void {
  secao("ui/dica (dicas sem o despachante do legado)");
  const { document: doc, window: win } = parseHTML(
    '<!doctype html><html><body><a data-seipro-dica="Recortar"><i>x</i></a><b>fora</b></body></html>',
  );
  const d = doc as unknown as Document;
  const chamadas: string[] = [];
  const w = win as unknown as { infraTooltipMostrar?: (t: string) => void; infraTooltipOcultar?: () => void };
  Object.defineProperty(d, "defaultView", { configurable: true, value: win });
  w.infraTooltipMostrar = (t) => chamadas.push(`mostrar:${t}`);
  w.infraTooltipOcultar = () => chamadas.push("ocultar");
  const passar = (seletor: string, tipo: string) =>
    d.querySelector(seletor)?.dispatchEvent(new (win as unknown as { Event: typeof Event }).Event(tipo, { bubbles: true }));

  ligarDicas(d);
  ligarDicas(d);
  passar("i", "mouseover");
  passar("i", "mouseout");
  igual("filho do alvo mostra a dica e a saida a esconde, uma vez cada", chamadas, ["mostrar:Recortar", "ocultar"]);
  chamadas.length = 0;
  passar("b", "mouseover");
  passar("b", "mouseout");
  igual("fora de [data-seipro-dica]: nada", chamadas, []);

  w.infraTooltipMostrar = () => {
    throw new Error("quebrou");
  };
  w.infraTooltipOcultar = undefined;
  let erro = "";
  try {
    passar("i", "mouseover");
    passar("i", "mouseout");
  } catch (e) {
    erro = String(e);
  }
  igual("tooltip do SEI quebrado ou ausente: sem erro", erro, "");
}
