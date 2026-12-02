import { parseHTML } from "linkedom";
import { aguardarDecisaoModulo, emModoModulo, extensaoDeveCeder, inserirAntesDoHead } from "../src/pagina/moduloSei";
import { checar, secao, tique } from "./util";

const META = '<meta name="seipro-modulo" content="3.0.0">';

type Janela = Window & { SEIPRO_MODULO?: unknown };

/** `carregando` imita o document_start (readyState "loading"); o linkedom nao o controla sozinho. */
function pagina(head: string, corpo = "", carregando = true): { doc: Document; win: Janela } {
  const { document, window } = parseHTML(`<!doctype html><html><head>${head}</head><body>${corpo}</body></html>`);
  Object.defineProperty(document, "readyState", { value: carregando ? "loading" : "complete", configurable: true });
  // O window do linkedom e compartilhado entre chamadas: um objeto proprio isola o SEIPRO_MODULO de cada caso.
  return { doc: document as unknown as Document, win: { MutationObserver: window.MutationObserver, Event: window.Event } as unknown as Janela };
}

export async function verificarModuloSei(): Promise<void> {
  secao("moduloSei: emModoModulo");
  {
    const { win } = pagina(META);
    checar("sem SEIPRO_MODULO (extensao, mundo isolado): false", emModoModulo(win) === false);
    checar("sem janela: false", emModoModulo(null) === false);
    win.SEIPRO_MODULO = { versao: "3.0.0" };
    checar("com SEIPRO_MODULO (copia do modulo): true", emModoModulo(win) === true);
  }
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
  {
    const { doc, win } = pagina("<title>x</title>", META);
    checar("meta no corpo (documento de usuario): nao cede", extensaoDeveCeder(doc, win) === false);
  }
  {
    const { doc, win } = pagina(`<meta charset="utf-8"><title>x</title>${META}`);
    checar("meta no head depois de outra meta (documento de usuario): nao cede", extensaoDeveCeder(doc, win) === false);
  }
  {
    // A copia do modulo no mundo da pagina poe <style>/<link> no inicio do <head> (ex.: sei-pro-arvore.js,
    // insertStyle 'prepend'); as entradas em document_idle decidem DEPOIS disso e precisam continuar cedendo.
    const { doc, win } = pagina(`${META}<meta charset="utf-8">`);
    const estilo = doc.createElement("style");
    doc.head.insertBefore(estilo, doc.head.firstChild);
    checar("style inserido antes da meta do modulo: continua cedendo", extensaoDeveCeder(doc, win) === true);
  }

  secao("moduloSei: aguardarDecisaoModulo");
  {
    const { doc, win } = pagina(META);
    checar("head ja com meta: resolve true", (await aguardarDecisaoModulo(doc, win)) === true);
  }
  {
    const { doc, win } = pagina(META);
    win.SEIPRO_MODULO = { versao: "3.0.0" };
    checar("meta como 1o filho e SEIPRO_MODULO definido (copia do modulo): resolve false", (await aguardarDecisaoModulo(doc, win)) === false);
  }
  {
    const { doc, win } = pagina("<title>x</title>");
    checar("head ja com outro elemento: resolve false", (await aguardarDecisaoModulo(doc, win)) === false);
  }
  {
    const { doc, win } = pagina("", "", false);
    checar("documento fora de loading e head vazio: resolve na hora (false)", (await aguardarDecisaoModulo(doc, win)) === false);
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

  secao("moduloSei: inserirAntesDoHead");
  {
    const { document } = parseHTML('<html><head><link rel="stylesheet" href="sei.css"><title>x</title></head><body></body></html>');
    const doc = document as unknown as Document;
    const estilo = doc.createElement("style");
    inserirAntesDoHead(doc, estilo);
    checar("com head: o style fica em <html>, antes de <head> (antes das folhas do SEI)", estilo.parentNode === doc.documentElement && estilo.nextElementSibling?.localName === "head");
    checar("e antes de um <link> ja presente no head", !!(estilo.compareDocumentPosition(doc.querySelector("link") as Node) & 4));
  }
  {
    const { document } = parseHTML("<html></html>");
    const doc = document as unknown as Document;
    const estilo = doc.createElement("style");
    inserirAntesDoHead(doc, estilo);
    checar("sem head: o style vai para o fim de <html>", estilo.parentNode === doc.documentElement);
  }
}

if (process.argv[1]?.endsWith("verificar-modulo-sei.ts")) {
  const { resumo } = await import("./util");
  await verificarModuloSei();
  resumo();
}
