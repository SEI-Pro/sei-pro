/**
 * O que o `init_arvore.js` e o `sei-pro-arvore.js` faziam no quadro da árvore e agora é daqui: a marca de processo
 * sigiloso, o destaque de "(URGENTE)", a fonte dos ícones e o pedido das Ações em lote.
 */
import { carregarFonteIcones } from "../src/pagina/decoracao/fonteIcones";
import { ligarDecoracao } from "../src/pagina/decoracao/ligar";
import { marcarSigiloso } from "../src/pagina/decoracao/sigiloso";
import { destacarUrgentes } from "../src/pagina/decoracao/urgente";
import { criarServicos } from "../src/pagina/menuDoc/servicos";
import { checar, instalarDom, secao, tique } from "./util";

const URL_QUADRO = "https://sei.invalido/sei/controlador.php?acao=procedimento_visualizar&id_procedimento=55&infra_hash=x";

function sessaoFalsa(): Storage & { dados: Map<string, string> } {
  const dados = new Map<string, string>();
  return {
    dados,
    getItem: (k: string) => dados.get(k) ?? null,
    setItem: (k: string, v: string) => void dados.set(k, v),
  } as unknown as Storage & { dados: Map<string, string> };
}

const nomeDe = (id: string, rotulo: string, alvo = "ifrVisualizacao") =>
  `<a id="anchor${id}" class="infraArvoreNo" target="${alvo}" href="#"><span>${rotulo}</span></a>`;

export async function verificarArvoreLegado(): Promise<void> {
  secao("arvore: marca de processo sigiloso");
  {
    const com = instalarDom('<html><body><a id="anchorNA55"><img src="svg/processo_sigiloso.svg"></a></body></html>');
    const s = sessaoFalsa();
    marcarSigiloso(com, URL_QUADRO, s);
    checar(
      "grava processo_sigiloso_<id> no formato do legado (JSON)",
      s.dados.get("processo_sigiloso_55") === "true" && s.dados.size === 1,
      [...s.dados],
    );
    const sem = instalarDom('<html><body><a id="anchorNA55"><img src="svg/processo_restrito.svg"></a></body></html>');
    const t = sessaoFalsa();
    marcarSigiloso(sem, URL_QUADRO, t);
    checar("sem o icone de sigiloso nao grava nada", t.dados.size === 0);
    const u = sessaoFalsa();
    marcarSigiloso(com, "https://sei.invalido/sei/controlador.php?acao=procedimento_visualizar", u);
    checar("endereco sem id_procedimento nao grava nada", u.dados.size === 0);
    const cheia = {
      setItem: () => {
        throw new Error("quota");
      },
    } as unknown as Storage;
    let quebrou = false;
    try {
      marcarSigiloso(com, URL_QUADRO, cheia);
    } catch {
      quebrou = true;
    }
    checar("armazenamento cheio nao derruba a arvore", !quebrou);
  }

  secao("arvore: destaque de (URGENTE)");
  {
    const doc = instalarDom(
      `<html><body><div id="topmenu">${nomeDe("1", "Processo (URGENTE)")}</div><div id="divArvore">` +
        nomeDe("2", "Despacho (URGENTE)", "ifrConteudoVisualizacao") +
        nomeDe("3", "Despacho comum") +
        nomeDe("4", "Outro (URGENTE)", "_blank") +
        '<a id="outro5" target="ifrVisualizacao">(URGENTE)</a></div></body></html>',
    );
    const marcados = () => [...doc.querySelectorAll("a.urgentePro")].map((a) => a.id).join();
    destacarUrgentes(doc);
    checar("marca os links dos dois alvos com (URGENTE), e so eles", marcados() === "anchor1,anchor2", marcados());
    const primeiro = doc.getElementById("anchor2")!.firstElementChild!;
    checar("o div.urgentePro e o primeiro filho", primeiro.tagName === "DIV" && primeiro.className === "urgentePro");
    destacarUrgentes(doc);
    destacarUrgentes(doc);
    checar(
      "idempotente: um div por link",
      doc.querySelectorAll("div.urgentePro").length === 2 && doc.getElementById("anchor2")!.querySelectorAll("div").length === 1,
    );
  }
  {
    const doc = instalarDom(`<html><head></head><body><div id="divArvore">${nomeDe("1", "Comum")}</div></body></html>`);
    let mudou: () => void = () => undefined;
    class Falso {
      constructor(cb: () => void) {
        mudou = cb;
      }
      observe(): void {}
      disconnect(): void {}
    }
    const parar = ligarDecoracao(doc, [destacarUrgentes], { Observador: Falso as unknown as typeof MutationObserver });
    const pasta = doc.createElement("div");
    pasta.id = "divPASTA1";
    const a = doc.createElement("a");
    a.id = "anchor9";
    a.setAttribute("target", "ifrConteudoVisualizacao");
    a.textContent = "Nota (URGENTE)";
    pasta.append(a);
    doc.getElementById("divArvore")!.append(pasta);
    mudou();
    await tique(200);
    checar(
      "documento de pasta aberta depois recebe o destaque",
      a.classList.contains("urgentePro") && a.querySelectorAll("div.urgentePro").length === 1,
    );
    parar();
  }

  secao("arvore: fonte dos icones");
  {
    const doc = instalarDom("<html><head></head><body></body></html>");
    const url = (c: string) => `chrome-extension://id/${c}`;
    carregarFonteIcones(doc, url);
    carregarFonteIcones(doc, url);
    const links = doc.querySelectorAll('head link[data-style="seipro-fonticon"]');
    const estilos = doc.querySelectorAll('head style[data-style="seipro-fonticon"]');
    checar("um link e um style, mesmo chamando duas vezes", links.length === 1 && estilos.length === 1);
    checar(
      "o link e a folha da Font Awesome Pro da extensao",
      links[0]?.getAttribute("href") === "chrome-extension://id/css/fontawesome.pro.min.css" &&
        links[0]?.getAttribute("rel") === "stylesheet",
    );
    const css = estilos[0]?.textContent ?? "";
    checar(
      "@font-face 900 e 400 da Font Awesome 5 Pro com as fontes da extensao",
      (css.match(/@font-face/g) ?? []).length === 2 &&
        css.includes('font-family: "Font Awesome 5 Pro"') &&
        css.includes('url("chrome-extension://id/webfonts/pro/fa-solid-900.woff2") format("woff2")') &&
        css.includes('url("chrome-extension://id/webfonts/pro/fa-regular-400.woff2") format("woff2")') &&
        css.includes("font-weight: 900") &&
        css.includes("font-weight: 400"),
      css,
    );
  }

  secao("arvore: acoes em lote");
  {
    const topo = instalarDom("<html><body></body></html>");
    const doc = instalarDom("<html><body></body></html>");
    let noTopo = 0;
    let noQuadro = 0;
    topo.addEventListener("spro-acoes-lote-abrir", () => noTopo++);
    doc.addEventListener("spro-acoes-lote-abrir", () => noQuadro++);
    const s = criarServicos({ ctx: { doc, topo } as never, http: {} as never, sei: {} as never, recarregarArvore: () => undefined });
    s.acoesEmLote();
    checar("dispara spro-acoes-lote-abrir no documento do topo, sem passar pelo legado", noTopo === 1 && noQuadro === 0);
  }
}
