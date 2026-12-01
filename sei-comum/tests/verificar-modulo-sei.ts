import { parseHTML } from "linkedom";
import { aguardarDecisaoModulo, extensaoDeveCeder } from "../src/pagina/moduloSei";
import { checar, secao, tique } from "./util";

const META = '<meta name="seipro-modulo" content="3.0.0">';

type Janela = Window & { SEIPRO_MODULO?: unknown };

function pagina(head: string): { doc: Document; win: Janela } {
  const { document, window } = parseHTML(`<!doctype html><html><head>${head}</head><body></body></html>`);
  // O window do linkedom e compartilhado entre chamadas: um derivado isola o SEIPRO_MODULO de cada caso.
  return { doc: document as unknown as Document, win: { MutationObserver: window.MutationObserver, Event: window.Event } as unknown as Janela };
}

export async function verificarModuloSei(): Promise<void> {
  secao("moduloSei: extensaoDeveCeder");
  {
    const { doc, win } = pagina("<title>x</title>");
    checar("sem meta: nao cede", extensaoDeveCeder(doc, win) === false);
  }
  {
    const { doc, win } = pagina(META);
    checar("meta e sem SEIPRO_MODULO (mundo isolado): cede", extensaoDeveCeder(doc, win) === true);
    win.SEIPRO_MODULO = { versao: "3.0.0" };
    checar("meta e com SEIPRO_MODULO (copia do modulo): nao cede", extensaoDeveCeder(doc, win) === false);
  }

  secao("moduloSei: aguardarDecisaoModulo");
  {
    const { doc, win } = pagina(META);
    checar("head ja com meta: resolve true", (await aguardarDecisaoModulo(doc, win)) === true);
  }
  {
    const { doc, win } = pagina("<title>x</title>");
    checar("head ja com outro elemento: resolve false", (await aguardarDecisaoModulo(doc, win)) === false);
  }
  {
    const { doc, win } = pagina("");
    const p = aguardarDecisaoModulo(doc, win);
    let resolvido = false;
    p.then(() => {
      resolvido = true;
    });
    await tique();
    checar("head vazio: ainda aguarda", resolvido === false);
    const m = doc.createElement("meta");
    m.setAttribute("name", "seipro-modulo");
    m.setAttribute("content", "3.0.0");
    doc.head.appendChild(m);
    checar("meta chega como 1o filho: resolve true", (await p) === true);
  }
  {
    const { doc, win } = pagina("");
    const p = aguardarDecisaoModulo(doc, win);
    doc.head.appendChild(doc.createElement("title"));
    checar("1o filho e outro elemento: resolve false", (await p) === false);
  }
  {
    const { doc, win } = pagina("");
    const p = aguardarDecisaoModulo(doc, win);
    await tique();
    const Ev = (win as unknown as { Event: typeof Event }).Event;
    doc.dispatchEvent(new Ev("DOMContentLoaded"));
    checar("head nunca ganha filho: resolve false no DOMContentLoaded", (await p) === false);
  }
}

if (process.argv[1]?.endsWith("verificar-modulo-sei.ts")) {
  const { resumo } = await import("./util");
  await verificarModuloSei();
  resumo();
}
