/**
 * Cor de marcador do usuário (opção `coresmarcadores`) nas telas de marcadores e no Controle de Processos. Só atributos:
 * `data-color` e `style.color`, que o CSS do SEI Pro (`sei-slim.css`, regras `[data-color]`) já sabe pintar (o ícone do
 * marcador some e entra a etiqueta pintada). A árvore do processo é do pacote `processo/`.
 *
 * No cadastro de marcador entra um seletor de cor que escreve o `#rrggbb` no fim do nome, como o legado.
 * Zero requisição.
 */
import { chamadas } from "@nucleo/sessao/literais";
import { corDoMarcador, hexNoTexto, semHex } from "../modelo/cor";
import type { Contexto } from "./iniciar";

const ATR_COR = "data-spro-cor";

function pintar(el: HTMLElement, cor: string, sombra: boolean): void {
  if (el.getAttribute(ATR_COR) !== cor || el.getAttribute("data-color") !== "true") {
    el.style.color = cor;
    el.setAttribute("data-color", "true");
    el.setAttribute(ATR_COR, cor);
  }
  if (sombra) el.setAttribute("data-shadow", "true");
  else if (el.hasAttribute("data-shadow")) el.removeAttribute("data-shadow");
}

/** O texto de onde a cor pode vir: o 2º argumento do tooltip do link, ou o `title` da imagem. */
function textoDoIcone(el: Element, img: Element): string {
  const tooltip = el.getAttribute("onmouseover");
  if (tooltip) {
    const segundo = chamadas(tooltip, "infraTooltipMostrar")[0]?.[1];
    return typeof segundo === "string" ? segundo : "";
  }
  return img.getAttribute("title") ?? el.getAttribute("title") ?? "";
}

function pintarPeloIcone(el: HTMLElement, textoExtra?: string): boolean {
  const img = el.querySelector("img");
  if (!img) return false;
  const achada = corDoMarcador(img.getAttribute("src") ?? "", textoExtra ?? textoDoIcone(el, img));
  if (!achada) return false;
  pintar(el, achada.cor, achada.sombra);
  return true;
}

/** Lista de marcadores (`#frmMarcadorLista`): o nome, com a cor escrita, fica na coluna ao lado do ícone. */
function listaDeMarcadores(doc: Document): void {
  for (const a of doc.querySelectorAll<HTMLElement>('#frmMarcadorLista td:nth-child(2) a[href="#"]')) {
    const nome = a.closest("td")?.nextElementSibling?.textContent ?? "";
    pintarPeloIcone(a, nome);
  }
}

/** Opções e item selecionado do seletor de ícones (ddslick): o nome mostrado traz a cor. */
function seletorDeIcones(doc: Document, seletor: string): void {
  for (const a of doc.querySelectorAll<HTMLElement>(`${seletor} a.dd-option, ${seletor} a.dd-selected`)) {
    const nome = a.querySelector(".dd-option-text, .dd-selected-text")?.textContent ?? "";
    pintarPeloIcone(a, nome);
  }
}

/** Legenda dos marcadores do Controle: o ícone não é link, então ganha um `span` (`tagUserColorPro`) para a regra do CSS. */
function legendaDoControle(doc: Document): void {
  for (const img of doc.querySelectorAll<HTMLImageElement>('#frmProcedimentoControlar #tblMarcadores img[src*="marcador_"]')) {
    const celula = img.closest("td");
    const titulo = celula?.nextElementSibling?.textContent?.trim() ?? "";
    const achada = corDoMarcador(img.getAttribute("src") ?? "", titulo);
    if (!achada) continue;
    let capa = img.parentElement?.classList.contains("tagUserColorPro") ? img.parentElement : null;
    if (!capa) {
      capa = doc.createElement("span");
      capa.className = "tagUserColorPro";
      img.before(capa);
      capa.append(img);
      if (titulo && !img.getAttribute("title")) img.setAttribute("title", titulo);
      const dica = celula?.nextElementSibling;
      if (dica && hexNoTexto(titulo)) dica.textContent = semHex(titulo);
    }
    pintar(capa, achada.cor, achada.sombra);
  }
}

/** Todas as telas: os ícones de marcador (links do Controle, gerenciar marcador do processo). */
export function colorirTudo(doc: Document): void {
  const naArvore = !!doc.querySelector("#divArvore");
  if (!naArvore) {
    for (const a of doc.querySelectorAll<HTMLElement>('a[href*="andamento_marcador_gerenciar"]')) pintarPeloIcone(a);
  }
  listaDeMarcadores(doc);
  seletorDeIcones(doc, "#selStaIcone");
  seletorDeIcones(doc, "#selMarcador");
  legendaDoControle(doc);
  for (const b of doc.querySelectorAll<HTMLElement>("#btnLiberarMarcador")) pintarPeloIcone(b);
}

/** Troca a cor escrita no nome (`#rrggbb` no fim) pela escolhida; sem cor ainda, acrescenta. */
export function nomeComCor(nome: string, novaCor: string): string {
  const atual = hexNoTexto(nome);
  return atual ? nome.replace(atual, novaCor) : `${nome} ${novaCor}`.trim();
}

/** Seletor de cor no cadastro de marcador, ao lado do nome. */
export function seletorDeCor(doc: Document): HTMLInputElement | null {
  const nome = doc.querySelector<HTMLInputElement>("#frmMarcadorCadastro #txtNome");
  if (!nome || doc.getElementById("sproCorMarcador")) return null;
  const atual = hexNoTexto(nome.value);
  const rotulo = doc.createElement("label");
  rotulo.id = "lblUserColor";
  rotulo.className = "infraLabelOpcional";
  rotulo.setAttribute("for", "sproCorMarcador");
  rotulo.style.display = "block";
  rotulo.textContent = "Cor Personalizada:";
  const entrada = doc.createElement("input");
  entrada.type = "color";
  entrada.id = "sproCorMarcador";
  if (atual && atual.length === 7) entrada.value = atual.toLowerCase();
  entrada.addEventListener("input", () => {
    nome.value = nomeComCor(nome.value, entrada.value);
  });
  const caixa = doc.createElement("div");
  caixa.style.cssText = "position:absolute;top:0;left:63%";
  caixa.append(rotulo, entrada);
  nome.after(caixa);
  return entrada;
}

export function recursoMarcadores({ doc, config }: Contexto): () => void {
  if (!config.coresMarcadores) return () => {};
  seletorDeCor(doc);
  colorirTudo(doc);
  // O seletor de ícones (ddslick) é montado pelo script da página depois da carga: repinta quando mudar.
  let agendado = false;
  const observador = new MutationObserver(() => {
    if (agendado) return;
    agendado = true;
    setTimeout(() => {
      agendado = false;
      colorirTudo(doc);
    }, 150);
  });
  if (doc.querySelector("#frmMarcadorCadastro, #frmGerenciarMarcador")) {
    observador.observe(doc.body, { childList: true, subtree: true });
  }
  return () => observador.disconnect();
}
