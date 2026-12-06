import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { criarAdaptador } from "../../src/adaptador";
import { iniciarNucleo } from "../../src/nucleo/boot";
import {
  aplicarCssCk4,
  aplicarCssCk5,
  corDeTextoPara,
  cssConteudo,
  religarCssNoContentDom,
  temaEscuroNoPainel,
} from "../../src/nucleo/css-conteudo";
import type { Contexto } from "../../src/recursos/tipos";
import { brilhoDaCor, hexParaRgb, rgbParaHex } from "../../src/util/cores";
import { criarCk4, criarCk5 } from "../falsos";
import { checar, igual, secao } from "../util";

const legado = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../legado-css-conteudo.json"), "utf8")) as Record<
  string,
  string
>;

const BASE = "chrome-extension://abc/";
const ctxDe = (doc: Document, win: Window): Contexto => ({
  adaptador: criarAdaptador(win),
  doc,
  win,
  base: BASE,
  checkOpcao: () => true,
  verifyOpcao: () => false,
});
const estilos = (doc: Document) => doc.querySelectorAll('head style[data-style="seipro"]');
const textoDoEstilo = (doc: Document) => estilos(doc)[0]?.textContent ?? "";

export function verificarNucleoCssConteudo(): void {
  secao("nucleo: cores (puras)");
  igual("rgbParaHex", rgbParaHex("rgb(255, 128, 0)"), "#ff8000");
  igual("rgbParaHex vazio", rgbParaHex(""), "");
  igual("hexParaRgb", hexParaRgb("#ff8000"), { r: 255, g: 128, b: 0 });
  igual("hexParaRgb invalido", hexParaRgb("zzz"), null);
  igual("brilho do branco", brilhoDaCor("#ffffff"), 255);
  igual("brilho do preto", brilhoDaCor("#000000"), 0);

  secao("nucleo: css do conteudo igual ao legado");
  for (const escuro of [false, true]) {
    for (const fonteIcones of ["Free", "Pro"] as const) {
      const chave = `${escuro ? "escuro" : "claro"}_${fonteIcones}`;
      checar(`cssConteudo ${chave} identico ao monolito`, cssConteudo({ escuro, fonteIcones }) === legado[chave]);
    }
  }

  secao("nucleo: corDeTextoPara");
  igual("fundo branco => texto preto", corDeTextoPara("rgb(255, 255, 255)"), "black");
  igual("fundo preto => texto branco", corDeTextoPara("rgb(0, 0, 0)"), "white");
  igual("transparente => null", corDeTextoPara("rgba(0, 0, 0, 0)"), null);
  igual("vazio => null", corDeTextoPara(""), null);
  igual("hex claro", corDeTextoPara("#ffeeaa"), "black");
  igual("rgba com alfa", corDeTextoPara("rgba(10, 10, 10, 0.5)"), "white");
  igual("cor invalida => null", corDeTextoPara("inherit"), null);

  secao("nucleo: css no CK5");
  const ck5 = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>x</p>", principal: true }] });
  aplicarCssCk5(ck5.doc);
  aplicarCssCk5(ck5.doc);
  igual("um unico <style data-style=seipro> no head", estilos(ck5.doc).length, 1);
  checar("o css e o claro (sem cor de texto do escuro)", !textoDoEstilo(ck5.doc).includes("* { color: #fbfbfe; }"));

  secao("nucleo: css e tema escuro no CK4");
  const corpo = '<table><tr><td style="background-color: rgb(255,255,255)">x</td></tr></table><p class="Texto_Justificado">p</p>';
  const montar = (escuro: boolean, sujo: boolean) => {
    const ck4 = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Corpo", html: corpo }] });
    if (escuro)
      (ck4.win as unknown as Record<string, unknown>).localStorage = { getItem: (k: string) => (k === "darkModePro" ? "1" : null) };
    const ed = ck4.instancia("txaEditor_1");
    ed.sujo = sujo;
    return { ed, doc: ed.corpo.ownerDocument as Document, c: ctxDe(ck4.doc, ck4.win) };
  };

  {
    const { ed, doc, c } = montar(true, false);
    aplicarCssCk4(c, doc, ed);
    aplicarCssCk4(c, doc, ed);
    igual("um unico <style> mesmo chamando duas vezes", estilos(doc).length, 1);
    checar("html do iframe ganha dark-mode", doc.documentElement.classList.contains("dark-mode"));
    checar("o css leva a cor de texto do escuro", textoDoEstilo(doc).includes("* { color: #fbfbfe; }"));
    checar("celula branca => dark-mode-color-black", !!doc.querySelector("td.dark-mode-color-black"));
    igual("instancia limpa continua limpa", ed.checkDirty(), false);
    igual("resetDirty foi chamado", ed.resetsDirty, 1);
  }
  {
    const { ed, doc, c } = montar(true, true);
    aplicarCssCk4(c, doc, ed);
    igual("instancia ja suja continua suja", ed.checkDirty(), true);
    igual("e nao ganha resetDirty", ed.resetsDirty, 0);
  }
  {
    const { ed, doc, c } = montar(true, false);
    aplicarCssCk4(c, doc, null);
    checar("sem instancia o tema escuro ainda marca a celula", !!doc.querySelector("td.dark-mode-color-black"));
    igual("sem instancia nada e resetado", ed.resetsDirty, 0);
  }
  {
    const { ed, doc, c } = montar(false, false);
    aplicarCssCk4(c, doc, ed);
    checar("sem darkModePro: sem dark-mode", !doc.documentElement.classList.contains("dark-mode"));
    checar("sem darkModePro: celula sem classe de cor", !doc.querySelector("td[class*=dark-mode-color]"));
    checar("sem darkModePro: css claro", !textoDoEstilo(doc).includes("* { color: #fbfbfe; }"));
  }
  {
    // fonte dos icones: Pro quando localStorage.seiSlim existe
    const { ed, doc, c } = montar(false, false);
    (c.win as unknown as Record<string, unknown>).localStorage = { getItem: (k: string) => (k === "seiSlim" ? "1" : null) };
    aplicarCssCk4(c, doc, ed);
    checar("seiSlim => fonte Font Awesome 5 Pro", textoDoEstilo(doc).includes('"Font Awesome 5 Pro"; color: #d79d23'));
  }
  {
    // reparo do Chrome 116: reatribui class de cada <p> quando window.chrome existe
    const { ed, doc, c } = montar(false, false);
    (c.win as unknown as Record<string, unknown>).chrome = {};
    const p = doc.querySelector("p") as HTMLElement;
    const classes: string[] = [];
    const original = p.setAttribute.bind(p);
    p.setAttribute = (n: string, v: string) => {
      if (n === "class") classes.push(v);
      original(n, v);
    };
    aplicarCssCk4(c, doc, ed);
    igual("class reatribuida: com prefixo e depois a original", classes, ["_Texto_Justificado", "Texto_Justificado"]);
    igual("class final intacta", p.getAttribute("class"), "Texto_Justificado");
  }

  secao("nucleo: religarCssNoContentDom");
  {
    const { ed, c } = montar(true, false);
    const antes = ed.numEscutas("contentDom");
    religarCssNoContentDom(c, ed);
    religarCssNoContentDom(c, ed);
    igual("duas chamadas ligam um listener so", ed.numEscutas("contentDom") - antes, 1);
    const novo = ed.trocarDocumento('<p>novo</p><table><tr><td style="background-color: rgb(0,0,0)">y</td></tr></table>');
    ed.fire("contentDom");
    igual("o documento novo recebe o css", estilos(novo).length, 1);
    checar(
      "e o tema escuro nele",
      novo.documentElement.classList.contains("dark-mode") && !!novo.querySelector("td.dark-mode-color-white"),
    );
    ed.fire("contentDom");
    igual("disparar de novo nao duplica", estilos(novo).length, 1);
  }

  secao("nucleo: tema escuro do painel");
  {
    const ck4 = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Corpo", html: "<p>x</p>" }] });
    temaEscuroNoPainel(ck4.doc);
    temaEscuroNoPainel(ck4.doc);
    igual("um unico <style> no painel", estilos(ck4.doc).length, 1);
    checar("css do painel (fundo #202123)", textoDoEstilo(ck4.doc).includes("body { background-color: #202123 !important; }"));
    checar(
      "css do painel (hover #017fff)",
      textoDoEstilo(ck4.doc).includes(".cke_panel_block a:hover, .cke_panel_block a:hover p { background-color: #017fff !important; }"),
    );
  }

  secao("nucleo: boot injeta o css");
  {
    const { ed, doc, c } = montar(false, false);
    // o boot monta a barra, e o `h()` dela cria no `document` global (na pagina e o do editor)
    (globalThis as { document?: Document }).document = c.doc;
    // o sei-functions-pro.js ja carregado (sem ele o boot espera pela barra por ~45 s)
    (c.win as unknown as Record<string, unknown>).restrictConfigValue = () => true;
    iniciarNucleo(c);
    const contentDom = ed.numEscutas("contentDom");
    iniciarNucleo(c);
    igual("CK4: o boot injeta o css uma vez no iframe", estilos(doc).length, 1);
    igual("CK4: o boot repetido nao liga contentDom a mais", ed.numEscutas("contentDom"), contentDom);
    const ck5b = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>x</p>", principal: true }] });
    (globalThis as { document?: Document }).document = ck5b.doc;
    ck5b.win.restrictConfigValue = () => true;
    iniciarNucleo(ctxDe(ck5b.doc, ck5b.win));
    iniciarNucleo(ctxDe(ck5b.doc, ck5b.win));
    igual("CK5: o boot injeta o css uma vez na pagina", estilos(ck5b.doc).length, 1);
  }
}
