/**
 * Congela em `legado-qr.json` as chamadas de canvas do plugin `jquery-qrcode` 0.18 (rodado em jsdom com o jQuery do
 * pacote) para os casos de `casos-qr.ts`. O plugin foi apagado: a fonte vem do commit `REF_PLUGIN` pelo `git show`.
 * Uso: `npx tsx tests/gerar-legado-qr.ts`. O teste (`tests/recursos/qr-code.ts`) le so o JSON.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { anotarCanvas, type CanvasAnotado, resumo } from "./canvas-falso";
import { BASE_QR, CASOS_QR, comoImagem } from "./casos-qr";

// a referencia padrao dos outros geradores e anterior ao plugin atual
process.env.SPRO_LEGADO_REF ??= "8774fb1f";
const { fonteLegada: ler } = await import("./fonte-legado");

const aqui = dirname(fileURLToPath(import.meta.url));
const saida: Record<string, unknown> = {};

for (const caso of CASOS_QR) {
  const dom = new JSDOM("<body></body>", { runScripts: "outside-only" });
  const w = dom.window;
  const registros: CanvasAnotado[] = [];
  const criar = w.document.createElement.bind(w.document);
  const marcar = (el: Element) => {
    const r: CanvasAnotado = { chamadas: [], medidas: [] };
    registros.push(r);
    anotarCanvas(el, r);
  };
  w.document.createElement = ((nome: string) => {
    const el = criar(nome);
    if (nome.toLowerCase() === "canvas") marcar(el);
    return el;
  }) as typeof w.document.createElement;
  // o jQuery cria o canvas por parseHTML/createElement: cobre os dois pelo prototipo
  w.HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement) {
    marcar(this);
    return this.getContext("2d");
  } as never;
  w.eval(ler("lib/jquery-3.7.1.min.js"));
  w.eval(ler("lib/jquery-qrcode-0.18.0.min.js"));
  const alvo = criar("div");
  const img = comoImagem(criar("img"));
  const jq = (w as unknown as { jQuery: (e: Element) => { qrcode(o: object): void } }).jQuery;
  let ok = true;
  try {
    jq(alvo).qrcode({ ...BASE_QR, ...caso.opcoes, image: caso.imagem ? img : null });
  } catch {
    ok = false;
  }
  saida[caso.nome] = ok && alvo.querySelector("img") ? resumo(registros) : null;
}

writeFileSync(join(aqui, "legado-qr.json"), `${JSON.stringify(saida, null, 1)}\n`);
