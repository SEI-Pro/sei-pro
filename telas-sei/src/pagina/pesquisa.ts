/**
 * Ferramentas da Pesquisa do SEI: "Baixar Lista" (CSV), "Copiar" a lista, "Baixar Documentos" e a visualização rápida
 * (o olho ao lado de cada documento). Tudo parte do que a tela já tem:
 *  - a lista sai das linhas do resultado, com os links assinados que o SEI pôs nelas;
 *  - a visualização rápida abre o link `documento_visualizar` (ou o anexo) da própria linha num diálogo: uma requisição,
 *    por clique, a mesma que o usuário faria ao clicar no documento (o legado fazia 4 por documento);
 *  - "Baixar Documentos" pede confirmação, e baixa um por vez, 2 s entre um e outro, o que o usuário faria clicando.
 */
import { baixar, criarAbrirModal, criarConfirmar } from "@comum/ui/dialogo";
import { h, icone } from "@comum/ui/dom";
import { criarHttp } from "@nucleo/sessao/http";
import { celulasDaLinha, type LinhaPesquisa, lerLinhas, nomeSeguro, pesquisouProcessos, titulosDasColunas } from "../modelo/pesquisa";
import type { Contexto } from "./iniciar";
import { comoCsv, copiarDados } from "./tabelaDados";

export const ATRASO_ENTRE_DOWNLOADS_MS = 2000;
const CLASSE_BAIXADO = "infraDocBaixado";

export function dadosDaPesquisa(doc: Document): { titulos: string[]; linhas: string[][] } {
  const soProcessos = pesquisouProcessos(doc);
  return { titulos: titulosDasColunas(soProcessos), linhas: lerLinhas(doc).map((l) => celulasDaLinha(l, soProcessos)) };
}

// --- visualização rápida ---------------------------------------------------------------------------------------------

export interface PedidoVisualizacao {
  titulo: string;
  href: string;
  /** Anexo (arquivo) em vez de documento do SEI. */
  anexo: boolean;
  nomeArquivo: string;
}

export function abrirVisualizacao(doc: Document, win: Window, p: PedidoVisualizacao, usarBase: () => void): void {
  usarBase();
  const abrirModal = criarAbrirModal();
  const quadro = h("iframe", { class: "spro-vis-quadro", src: p.href, title: p.titulo });
  let modal: { fechar(): void } | null = null;
  const botoes: HTMLElement[] = [];
  if (!p.anexo) {
    botoes.push(
      h("button", { type: "button", class: "spro-botao", onclick: () => quadro.contentWindow?.print() }, icone("imprimir", 14), " Imprimir"),
    );
  }
  botoes.push(
    h(
      "button",
      {
        type: "button",
        class: "spro-botao",
        onclick: () => {
          if (p.anexo) {
            const a = h("a", { href: p.href, download: p.nomeArquivo });
            doc.body.append(a);
            a.click();
            a.remove();
            return;
          }
          const html = quadro.contentDocument?.documentElement?.outerHTML;
          if (html) baixar(`${p.nomeArquivo}.html`, `﻿<!DOCTYPE html>${html}`, "text/html;charset=utf-8");
        },
      },
      icone("baixar", 14),
      " Baixar",
    ),
    h("button", { type: "button", class: "spro-botao", onclick: () => win.open(p.href, "_blank", "noopener") }, icone("novaAba", 14), " Abrir em nova aba"),
  );
  modal = abrirModal({
    titulo: p.titulo || "Visualização rápida",
    icone: "olho",
    largura: 960,
    conteudo: h("div", { class: "spro-vis" }, quadro, h("div", { class: "spro-dialogo-rodape" }, ...botoes)),
  });
  void modal;
}

/** Põe o olho depois de cada link de documento e de anexo da lista (idempotente: roda de novo ao chegar mais páginas). */
export function marcarVisualizacoes(doc: Document, win: Window, usarBase: () => void): number {
  let novos = 0;
  for (const l of lerLinhas(doc)) {
    const alvos: Array<[Element | null, string | null, boolean]> = [
      [l.elDocumento, l.linkDocumento, false],
      [l.elAnexo, l.linkAnexo, true],
    ];
    for (const [el, href, anexo] of alvos) {
      if (!el || !href || el.nextElementSibling?.classList.contains("quickview")) continue;
      const titulo = [l.numeroSei, l.protocolo].filter(Boolean).join(" - ");
      const olho = h(
        "a",
        {
          class: "quickview",
          role: "button",
          tabindex: "0",
          title: "Visualização rápida",
          "aria-label": "Visualização rápida",
          onclick: (ev: Event) => {
            ev.preventDefault();
            marcarAcessado(l.tr);
            abrirVisualizacao(doc, win, { titulo, href, anexo, nomeArquivo: nomeSeguro(titulo, "documento") }, usarBase);
          },
          onkeydown: (ev: Event) => {
            if ((ev as KeyboardEvent).key === "Enter" || (ev as KeyboardEvent).key === " ") {
              ev.preventDefault();
              (ev.currentTarget as HTMLElement).click();
            }
          },
        },
        icone("olho", 14),
      );
      el.after(olho);
      novos += 1;
    }
  }
  return novos;
}

function marcarAcessado(tr: Element): void {
  for (const r of tr.closest("table")?.querySelectorAll("tr.infraTrAcessada") ?? []) r.classList.remove("infraTrAcessada");
  tr.classList.add("infraTrAcessada");
}

// --- baixar documentos -----------------------------------------------------------------------------------------------

export interface DependenciasDownload {
  obterHtml(href: string): Promise<string>;
  salvarHtml(nome: string, html: string): void;
  salvarAnexo(href: string, nome: string): void;
  esperar(ms: number): Promise<void>;
  /** Estado de uma linha na tela. */
  estado(l: LinhaPesquisa, e: "baixando" | "baixado" | "erro"): void;
  /** `true` para parar (sessão expirada). */
  pararSe?(erro: unknown): boolean;
}

export interface ResultadoDownload {
  baixados: number;
  falhas: number;
  parou: boolean;
}

export function pendentes(linhas: readonly LinhaPesquisa[]): LinhaPesquisa[] {
  return linhas.filter((l) => !l.tr.classList.contains(CLASSE_BAIXADO) && (l.linkDocumento || l.linkAnexo));
}

function tituloDoHtml(html: string): string {
  return /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? "";
}

export async function baixarDocumentos(linhas: readonly LinhaPesquisa[], d: DependenciasDownload): Promise<ResultadoDownload> {
  const r: ResultadoDownload = { baixados: 0, falhas: 0, parou: false };
  let primeiro = true;
  for (const l of pendentes(linhas)) {
    if (!primeiro) await d.esperar(ATRASO_ENTRE_DOWNLOADS_MS);
    primeiro = false;
    d.estado(l, "baixando");
    try {
      if (l.linkDocumento) {
        const html = await d.obterHtml(l.linkDocumento);
        d.salvarHtml(nomeSeguro(tituloDoHtml(html) || l.numeroSei, `documento_${l.numeroSei || r.baixados + 1}`), html);
      } else if (l.linkAnexo) {
        d.salvarAnexo(l.linkAnexo, nomeSeguro(l.elAnexo?.textContent ?? "", `anexo_${l.numeroSei || r.baixados + 1}`));
      }
      l.tr.classList.add(CLASSE_BAIXADO, "infraTrAcessada");
      d.estado(l, "baixado");
      r.baixados += 1;
    } catch (e) {
      d.estado(l, "erro");
      r.falhas += 1;
      if (d.pararSe?.(e)) {
        r.parou = true;
        break;
      }
    }
  }
  return r;
}

function textoBotao(b: HTMLElement, rotulo: string, ms = 1500): void {
  const span = b.querySelector(".text");
  const original = span?.textContent ?? "";
  if (span) span.textContent = rotulo;
  setTimeout(() => {
    if (span) span.textContent = original;
  }, ms);
}

/** A barra de ferramentas na tela da Pesquisa. */
export function montarFerramentas(c: Contexto): void {
  const { doc, win } = c;
  const barra = doc.querySelector("#conteudo .pesquisaBarra");
  const tabela = doc.querySelector("#conteudo table.pesquisaResultado, #conteudo table.resultado");
  if ((!barra && !tabela) || doc.querySelector(".spro-pesquisa-ferramentas")) return;
  const botao = (rotulo: string, nome: "baixar" | "copiar", aoClicar: (b: HTMLElement) => void | Promise<void>) =>
    h(
      "button",
      { type: "button", class: "spro-tabela-botao", onclick: (ev: Event) => void aoClicar(ev.currentTarget as HTMLElement) },
      icone(nome, 12),
      h("span", { class: "text" }, rotulo),
    );
  const caixa = h(
    "div",
    { class: "spro-pesquisa-ferramentas" },
    botao("Baixar Lista", "baixar", (b) => {
      baixar(`Pesquisa_SEIPro_${carimbo(new Date())}.csv`, comoCsv(dadosDaPesquisa(doc)), "text/csv;charset=utf-8");
      textoBotao(b, "Lista baixada...");
    }),
    botao("Copiar", "copiar", async (b) => {
      await copiarDados(doc, dadosDaPesquisa(doc), navigator.clipboard, typeof ClipboardItem === "undefined" ? undefined : ClipboardItem);
      textoBotao(b, "Copiado...");
    }),
    botao("Baixar Documentos", "baixar", async (b) => {
      const linhas = lerLinhas(doc);
      const fila = pendentes(linhas);
      if (!fila.length) return;
      c.usarBase();
      const confirmar = criarConfirmar(criarAbrirModal());
      const ok = await confirmar(
        `Baixar ${fila.length} documento(s) desta página de resultados? O SEI Pro abre um por vez, com 2 segundos entre eles, como se você os abrisse um a um.`,
        "Baixar",
      );
      if (!ok) return;
      const http = criarHttp(win.location.href);
      const r = await baixarDocumentos(linhas, {
        obterHtml: async (href) => (await http.obter(href)).html,
        salvarHtml: (nome, html) => baixar(`${nome}.html`, `﻿${html}`, "text/html;charset=utf-8"),
        salvarAnexo: (href, nome) => {
          const a = h("a", { href, download: nome });
          doc.body.append(a);
          a.click();
          a.remove();
        },
        esperar: (ms) => new Promise((res) => setTimeout(res, ms)),
        estado: (l, e) => icone_estado(doc, l, e),
        pararSe: (e) => (e as { codigo?: string })?.codigo === "SEI_SESSAO_EXPIRADA",
      });
      textoBotao(b, r.falhas ? `Baixados ${r.baixados}, ${r.falhas} com erro` : `Baixados ${r.baixados}`, 4000);
    }),
  );
  if (barra) barra.append(caixa);
  else tabela?.before(caixa);
}

function icone_estado(doc: Document, l: LinhaPesquisa, e: "baixando" | "baixado" | "erro"): void {
  const ref = l.elDocumento ?? l.elAnexo;
  if (!ref) return;
  let marca = ref.parentElement?.querySelector<HTMLElement>(".downloadview");
  if (!marca) {
    marca = doc.createElement("a");
    marca.className = "downloadview";
    ref.parentElement?.append(marca);
  }
  marca.setAttribute("data-estado", e);
  marca.title = e === "baixando" ? "Baixando documento..." : e === "baixado" ? "Documento baixado" : "Erro ao baixar documento";
  marca.textContent = e === "baixando" ? " ⏳" : e === "baixado" ? " ✓" : " ⚠";
}

function carimbo(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

/** SEI 3: ao chegar o resultado, rola até ele (como o legado), a não ser em janela auxiliar. */
function rolarAoResultado(doc: Document, win: Window): void {
  const alvo = doc.querySelector("#conteudo table.resultado");
  if (!alvo || doc.querySelector("#conteudo table.pesquisaResultado") || win.name !== "") return;
  win.scrollTo({ top: alvo.getBoundingClientRect().top + win.scrollY - 50 });
}

export function recursoPesquisa(c: Contexto): void {
  const { doc, win } = c;
  if (!doc.querySelector("#frmPesquisaProtocolo, #seiSearch")) return;
  if (!doc.querySelector("#conteudo table.pesquisaResultado, #conteudo table.resultado")) return;
  montarFerramentas(c);
  marcarVisualizacoes(doc, win, c.usarBase);
  rolarAoResultado(doc, win);
}
