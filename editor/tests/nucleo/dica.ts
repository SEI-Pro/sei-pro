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

  // o tooltip do SEI interpreta HTML: a dica e sempre texto
  const b = d.querySelector("b") as Element;
  b.setAttribute("data-seipro-dica", '<img src=x onerror="alert(1)">');
  passar("b", "mouseover");
  igual("valor com marcacao vai escapado", chamadas, ["mostrar:&lt;img src=x onerror=&quot;alert(1)&quot;&gt;"]);
  chamadas.length = 0;

  // conteudo do documento (CK5 divide o `document` com a pagina): atributo plantado nao vira dica
  for (const [nome, abre] of [
    ["contenteditable", '<div contenteditable="true">'],
    ["contenteditable vazio", '<div contenteditable="">'],
    ["editavel do CK5 somente leitura", '<div class="ck-editor__editable" contenteditable="false">'],
    ["contenteditable=false dentro do editavel", '<div contenteditable="true"><div contenteditable="false">'],
  ] as const) {
    const caixa = d.createElement("div");
    caixa.innerHTML = `${abre}<em data-seipro-dica="plantada">x</em>`;
    d.body.append(caixa);
    passar("em", "mouseover");
    igual(`dentro de ${nome}: ignorado`, chamadas, []);
    chamadas.length = 0;
    caixa.remove();
  }
  // o cartao de revisao da extensao usa `contenteditable=false` fora do editavel
  const cartao = d.createElement("div");
  cartao.innerHTML = '<span contenteditable="false"><u data-seipro-dica="Clique">x</u></span>';
  d.body.append(cartao);
  passar("u", "mouseover");
  igual("contenteditable=false fora do editavel (cartao de revisao): mostra", chamadas, ["mostrar:Clique"]);
  chamadas.length = 0;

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
