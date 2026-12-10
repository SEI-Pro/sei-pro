/**
 * Menu do SEI: os itens do SEI Pro (link permanente, histórico, ferramentas de PDF, processos em lote), a ordem dos itens
 * arrastável e a versão da extensão na logo. Os itens têm os mesmos ids e classes do legado: os pacotes TS (link-permanente,
 * historico, processos-lote) interceptam o clique pelo id, e o Estilo Avançado pinta o ícone pela classe.
 *
 * Zero requisição: tudo é DOM e `localStorage` da origem do SEI.
 */
import { gravarOrdem, lerOrdem, normalizarRotulo, ordenarPor } from "../modelo/ordemMenu";
import type { Contexto } from "./iniciar";

const NS = "http://www.w3.org/2000/svg";
/** Desenhos do Material Design Icons (24x24), como no legado. A cor vem do link (`currentColor`). */
const ICONES: Record<string, { caminho: string; viewBox: string }> = {
  link: {
    caminho:
      "M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z",
    viewBox: "0 0 24 24",
  },
  historico: {
    caminho:
      "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3",
    viewBox: "0 0 24 24",
  },
  pdf: {
    caminho:
      "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z",
    viewBox: "0 0 24 24",
  },
  // O desenho das pastas ocupa os 24 px inteiros; a folga no viewBox o deixa do tamanho dos outros.
  lote: {
    caminho: "M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z",
    viewBox: "-1 -1 26 26",
  },
};

export interface ItemDoMenu {
  id: string;
  rotulo: string;
  icone: keyof typeof ICONES;
  /** Só o item de PDF abre uma página da extensão. */
  href?: string;
  /** Os demais abrem um pacote da página: o evento que ele escuta e o atributo que ele põe quando está pronto. */
  abre?: { evento: string; pronto: string; rotulo: string };
}

const ABRE_LINK = { evento: "spro-link-permanente-abrir", pronto: "data-seipro-link-permanente", rotulo: "a Pesquisa de Link Permanente" };
const ABRE_HISTORICO = { evento: "spro-historico-abrir", pronto: "data-seipro-historico", rotulo: "o Histórico de Processos Visitados" };
const ABRE_LOTE = { evento: "spro-processos-lote-abrir", pronto: "data-seipro-processos-lote", rotulo: "os Processos em Lote" };

/** Os itens que a configuração pede, na ordem do legado. */
export function itensDoMenu(c: { menuHistorico: boolean; menuPdf: boolean; menuLote: boolean }, urlPdf: string | null): ItemDoMenu[] {
  const itens: ItemDoMenu[] = [{ id: "pesquisaLinkPermanentePro", rotulo: "Pesquisar Link Permanente", icone: "link", abre: ABRE_LINK }];
  if (c.menuHistorico) itens.push({ id: "historicoProcessosPro", rotulo: "Histórico de Processos Visitados", icone: "historico", abre: ABRE_HISTORICO });
  if (c.menuPdf && urlPdf) itens.push({ id: "ferramentasPdfPro", rotulo: "Ferramentas de PDF", icone: "pdf", href: urlPdf });
  if (c.menuLote) itens.push({ id: "processosLotePro", rotulo: "Processos em Lote", icone: "lote", abre: ABRE_LOTE });
  return itens;
}

/** O menu: `#infraMenu` no SEI 4/5 e `#main-menu` no SEI 3. */
export function acharMenu(doc: Document): { lista: HTMLElement; novo: boolean } | null {
  const novo = doc.querySelector<HTMLElement>("#divInfraSidebarMenu ul#infraMenu");
  if (novo) return { lista: novo, novo: true };
  const antigo = doc.querySelector<HTMLElement>("#divInfraAreaTelaE #main-menu");
  return antigo ? { lista: antigo, novo: false } : null;
}

function icone(doc: Document, nome: keyof typeof ICONES): SVGSVGElement {
  const { caminho, viewBox } = ICONES[nome]!;
  const svg = doc.createElementNS(NS, "svg");
  svg.setAttribute("class", "iconMenuPro");
  svg.setAttribute("width", "24");
  svg.setAttribute("height", "24");
  svg.setAttribute("viewBox", viewBox);
  svg.setAttribute("aria-hidden", "true");
  const p = doc.createElementNS(NS, "path");
  p.setAttribute("fill", "currentColor");
  p.setAttribute("d", caminho);
  svg.append(p);
  return svg;
}

/** Põe os itens no fim do menu, uma vez só (a trava é o primeiro item, não a classe: o agente usa a mesma classe). */
export function inserirItens(
  doc: Document,
  menu: { lista: HTMLElement; novo: boolean },
  itens: readonly ItemDoMenu[],
  avisar: (texto: string) => void = () => {},
): boolean {
  if (menu.lista.querySelector("#pesquisaLinkPermanentePro")) return false;
  for (const item of itens) {
    const a = doc.createElement("a");
    a.id = item.id;
    a.className = "newLinksMenuPro";
    if (item.href) {
      a.setAttribute("href", item.href);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    }
    const abre = item.abre;
    if (abre) {
      a.setAttribute("href", "#");
      a.addEventListener("click", (ev) => {
        ev.preventDefault();
        abrirPacoteDoMenu(doc, abre, avisar);
      });
    }
    if (menu.novo) a.append(icone(doc, item.icone));
    const span = doc.createElement("span");
    span.textContent = item.rotulo;
    a.append(span);
    const li = doc.createElement("li");
    li.append(a);
    menu.lista.append(li);
  }
  return true;
}

/** Dispara o evento do pacote; sem o pacote na tela, avisa (o legado fazia o mesmo pelo `sei-pro-all.js`, apagado no plano 7). */
export function abrirPacoteDoMenu(doc: Document, abre: { evento: string; pronto: string; rotulo: string }, avisar: (texto: string) => void): boolean {
  if (!doc.documentElement.hasAttribute(abre.pronto)) {
    avisar(`Não foi possível abrir ${abre.rotulo} nesta tela. Recarregue a página (F5) e tente de novo.`);
    return false;
  }
  const Evento = (doc.defaultView as (Window & { CustomEvent?: typeof CustomEvent }) | null)?.CustomEvent ?? CustomEvent;
  doc.dispatchEvent(new Evento(abre.evento));
  return true;
}

function rotuloDoItem(li: Element): string {
  return normalizarRotulo(li.querySelector("a")?.textContent);
}

/** Aplica a ordem gravada aos itens de primeiro nível. */
export function aplicarOrdem(lista: HTMLElement, gravada: readonly string[]): void {
  const itens = [...lista.children].filter((e) => e.tagName === "LI");
  const porRotulo = new Map<string, Element>();
  for (const li of itens) {
    const r = rotuloDoItem(li);
    if (r && !porRotulo.has(r)) porRotulo.set(r, li);
  }
  const nova = ordenarPor([...porRotulo.keys()], gravada);
  for (const r of nova) lista.append(porRotulo.get(r)!);
  // O que não tem rótulo (separadores) fica depois, como já estava no fim.
  for (const li of itens) if (!rotuloDoItem(li)) lista.append(li);
}

/** Arrastar para reordenar (HTML5): grava a ordem ao soltar. Devolve o que desfaz. */
export function ligarArrastar(doc: Document, lista: HTMLElement, armazenamento: Pick<Storage, "getItem" | "setItem">): () => void {
  let arrastado: Element | null = null;
  const itens = () => [...lista.children].filter((e) => e.tagName === "LI");
  const alvoDe = (ev: Event): Element | null => {
    let el = ev.target as Element | null;
    while (el && el.parentElement !== lista) el = el.parentElement;
    return el && el.tagName === "LI" ? el : null;
  };
  const aoIniciar = (ev: Event) => {
    const li = alvoDe(ev);
    if (!li) return;
    arrastado = li;
    li.classList.add("spro-menu-arrastando");
    (ev as DragEvent).dataTransfer?.setData("text/plain", rotuloDoItem(li));
    if ((ev as DragEvent).dataTransfer) (ev as DragEvent).dataTransfer!.effectAllowed = "move";
  };
  const aoPassar = (ev: Event) => {
    if (!arrastado) return;
    const li = alvoDe(ev);
    if (!li || li === arrastado) return;
    ev.preventDefault();
    const caixa = li.getBoundingClientRect();
    const depois = (ev as DragEvent).clientY > caixa.top + caixa.height / 2;
    if (depois) li.after(arrastado);
    else li.before(arrastado);
  };
  const aoSoltar = (ev: Event) => {
    if (!arrastado) return;
    ev.preventDefault();
    arrastado.classList.remove("spro-menu-arrastando");
    arrastado = null;
    gravarOrdem(armazenamento, itens().map(rotuloDoItem).filter(Boolean));
  };
  const aoFim = () => {
    arrastado?.classList.remove("spro-menu-arrastando");
    arrastado = null;
  };
  for (const li of itens()) li.setAttribute("draggable", "true");
  lista.addEventListener("dragstart", aoIniciar);
  lista.addEventListener("dragover", aoPassar);
  lista.addEventListener("drop", aoSoltar);
  lista.addEventListener("dragend", aoFim);
  return () => {
    lista.removeEventListener("dragstart", aoIniciar);
    lista.removeEventListener("dragover", aoPassar);
    lista.removeEventListener("drop", aoSoltar);
    lista.removeEventListener("dragend", aoFim);
    for (const li of itens()) li.removeAttribute("draggable");
  };
}

/** A versão da extensão no título da logo ("Nome: Versão x"), uma vez só. */
export function versaoNaLogo(doc: Document, nome: string, versao: string): boolean {
  const logo = doc.querySelector<HTMLElement>('#divInfraBarraSistemaE img[src*="sei_logo"], #divInfraBarraSistemaPadraoE img[src*="sei_logo"]');
  if (!logo || logo.classList.contains("versionSEIPro") || !nome || !versao) return false;
  const titulo = logo.getAttribute("title") ?? "";
  logo.setAttribute("title", `${titulo} (${nome}: Versão ${versao})`.trim());
  logo.classList.add("versionSEIPro");
  return true;
}

function urlPdf(): string | null {
  try {
    return chrome.runtime.getURL("html/ferramentas-pdf.html");
  } catch {
    return null;
  }
}

export function recursoMenu({ doc, config, deps }: Contexto): void {
  versaoNaLogo(doc, deps.nomeDaExtensao, deps.versao);
  const menu = acharMenu(doc);
  if (!menu) return;
  inserirItens(doc, menu, itensDoMenu(config, urlPdf()), (texto) => {
    const w = doc.defaultView as (Window & { alertaBoxPro?: (tipo: string, icone: string, texto: string) => void }) | null;
    if (w?.alertaBoxPro) w.alertaBoxPro("Error", "exclamation-triangle", texto);
    else console.warn(`[SEI Pro] ${texto}`);
  });
  if (config.ordenarMenu) {
    aplicarOrdem(menu.lista, lerOrdem(localStorage));
    ligarArrastar(doc, menu.lista, localStorage);
  }
}
