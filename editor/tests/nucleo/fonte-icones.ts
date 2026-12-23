import { parseHTML } from "linkedom";
import { inserirFonteIcones } from "../../src/nucleo/fonte-icones";
import type { Contexto } from "../../src/recursos/tipos";
import { checar, definirArmazem, igual, secao } from "../util";

const BASE = "chrome-extension://abc/";
const SEL = '[data-style="seipro-fonticon"]';

/** Pagina do editor + quadro de secao, com as chaves soltas do localStorage (`seiSlim_editor`, `darkModePro`). */
function cena(chaves: Record<string, string> = {}, optionsPro: Record<string, unknown> = {}, tema?: string) {
  const { document: doc, window: win } = parseHTML("<!doctype html><html><head></head><body></body></html>");
  const quadro = parseHTML("<!doctype html><html><head></head><body></body></html>").document;
  if (tema) doc.documentElement.setAttribute("data-spro-tema", tema);
  definirArmazem(win, {}, optionsPro);
  const w = win as unknown as { localStorage: { getItem(k: string): string | null } };
  const legado = w.localStorage.getItem;
  w.localStorage = { getItem: (k: string) => chaves[k] ?? legado(k) };
  const c = { doc, win, base: BASE } as unknown as Contexto;
  return { c, doc: doc as unknown as Document, quadro: quadro as unknown as Document };
}

const pesos = (d: Document): string[] =>
  [
    ...(d.querySelector(`style${SEL}`)?.textContent ?? "").matchAll(
      /font-family: "Font Awesome 5 (\w+)";\s*font-style: normal;\s*font-weight: (\d+)/g,
    ),
  ].map((m) => `${m[1]}-${m[2]}`);
const destaque = (d: Document): string | null => d.querySelector('head style[data-style="seipro-accent-editor"]')?.textContent ?? null;
const vars = (base: string, texto: string, suave: string, sombra: string) =>
  `:root, html, body {\n  --spro-accent: ${base};\n  --spro-accent-text: ${texto};\n  --spro-accent-soft: ${suave};\n  --spro-accent-shadow: ${sombra};\n}`;

export function verificarNucleoFonteIcones(): void {
  secao("nucleo/fonte-icones (o `insertFontIcon`)");
  const claro = cena();
  inserirFonteIcones(claro.c, claro.doc);
  inserirFonteIcones(claro.c, claro.doc);
  const link = claro.doc.querySelector(`head link${SEL}`);
  igual(
    "sem Estilo Avancado: um <link> e um <style> (repetir nao duplica), na base da extensao",
    [claro.doc.querySelectorAll(SEL).length, link?.getAttribute("rel"), link?.getAttribute("href")],
    [2, "stylesheet", `${BASE}css/fontawesome.pro.min.css`],
  );
  igual("...faces Pro 900 e 400", pesos(claro.doc), ["Pro-900", "Pro-400"]);
  checar(
    "...com o endereco absoluto das fontes",
    claro.doc.querySelector(`style${SEL}`)?.textContent?.includes(`url("${BASE}webfonts/pro/fa-solid-900.woff2")`) === true,
  );
  igual("...sem classes nem cor de destaque", [claro.doc.body.className, destaque(claro.doc)], ["", null]);

  const slim = cena({ seiSlim_editor: "true" });
  inserirFonteIcones(slim.c, slim.doc);
  igual("Estilo Avancado: tambem light e duotone", pesos(slim.doc), ["Pro-900", "Pro-400", "Pro-300", "Duotone-900"]);
  igual("...classes no corpo da pagina, sem modo escuro", slim.doc.body.className, "seiSlim seiSlim_parent seiSlim_view");
  igual("...cor de destaque padrao", destaque(slim.doc), vars("#1f2a44", "#ffffff", "#1f2a4424", "#1f2a4459"));
  inserirFonteIcones(slim.c, slim.quadro);
  igual(
    "quadro de secao: fonte sim; classes so na pagina e sem cor de destaque no quadro",
    [slim.quadro.querySelectorAll(SEL).length, slim.quadro.body.className, destaque(slim.quadro)],
    [2, "", null],
  );

  const cor = cena({ seiSlim_editor: "true", darkModePro: "1" }, { colorSlimPro: "#ffcc00" });
  inserirFonteIcones(cor.c, cor.doc);
  igual("cor clara personalizada: texto escuro", destaque(cor.doc), vars("#ffcc00", "#2a3042", "#ffcc0024", "#ffcc0059"));
  checar("darkModePro: dark-mode no corpo", cor.doc.body.classList.contains("dark-mode"));
  definirArmazem(cor.c.win, {}, { colorSlimPro: "vermelho" });
  const w = cor.c.win as unknown as { localStorage: { getItem(k: string): string | null } };
  const antigo = w.localStorage.getItem;
  w.localStorage = { getItem: (k: string) => (k === "seiSlim_editor" ? "true" : antigo(k)) };
  inserirFonteIcones(cor.c, cor.doc);
  igual(
    "cor invalida volta a padrao e o bloco e substituido, nao duplicado",
    [destaque(cor.doc), cor.doc.querySelectorAll('style[data-style="seipro-accent-editor"]').length],
    [vars("#1f2a44", "#ffffff", "#1f2a4424", "#1f2a4459"), 1],
  );

  const tema = cena({ seiSlim_editor: "true" }, {}, "escuro");
  inserirFonteIcones(tema.c, tema.doc);
  checar("data-spro-tema=escuro: dark-mode no corpo", tema.doc.body.classList.contains("dark-mode"));
}
