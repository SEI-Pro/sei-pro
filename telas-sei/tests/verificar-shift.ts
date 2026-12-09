import { ligarShift } from "../src/pagina/shift";
import { checar, instalarDom, secao } from "./util";

export function verificarShift(): void {
  secao("Shift seleciona intervalo de caixas");
  const doc = instalarDom(`<html><body><form>${[0, 1, 2, 3, 4].map((i) => `<input type="checkbox" id="c${i}">`).join("")}<input type="checkbox" id="oculta" disabled></form></body></html>`);
  const caixas = [0, 1, 2, 3, 4].map((i) => doc.getElementById(`c${i}`) as HTMLInputElement);
  // No linkedom o click() nao inverte a caixa: faz o que o navegador faz.
  for (const c of caixas) c.click = () => {
    c.checked = !c.checked;
    c.dispatchEvent(new ((doc.defaultView as unknown as { Event: typeof Event }).Event)("click", { bubbles: true }));
  };
  const Ev = (doc.defaultView as unknown as { Event: typeof Event }).Event;
  const clicar = (c: HTMLInputElement, shift: boolean) => {
    c.checked = !c.checked;
    const ev = new Ev("click", { bubbles: true });
    Object.defineProperty(ev, "shiftKey", { value: shift });
    c.dispatchEvent(ev);
  };
  const desligar = ligarShift(doc);
  clicar(caixas[1]!, false);
  clicar(caixas[3]!, true);
  checar("1 e 3 marcadas e a do meio tambem", caixas.map((c) => Boolean(c.checked)).join() === "false,true,true,true,false");
  clicar(caixas[0]!, true);
  checar("outro Shift a partir da ultima clicada (3) ate a 0", caixas.slice(0, 4).every((c) => Boolean(c.checked)));
  desligar();
  clicar(caixas[4]!, true);
  checar("desligado, nao faz mais nada", caixas[4]!.checked === true && caixas.filter((c) => Boolean(c.checked)).length === 5);
}
