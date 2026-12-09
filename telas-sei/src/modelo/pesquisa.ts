/**
 * Resultados da Pesquisa do SEI lidos da tela (`#frmPesquisaProtocolo` ou o módulo `#seiSearch`), sem requisição.
 *  - SEI 4 e 5: `table.pesquisaResultado`, três linhas por resultado (título, trecho, metadados);
 *  - SEI 3: uma `table.resultado` por resultado (título, trecho, tabela de metadados), como o legado lia.
 * Os links vêm do DOM (assinados pelo SEI): nenhum é montado à mão.
 */
import { limpar } from "./texto";

export interface LinhaPesquisa {
  /** Linha de título (onde a marca "baixado" e o ícone ficam). */
  tr: Element;
  protocolo: string;
  /** Texto do tipo do processo (ex.: "Processo de contratação"). */
  tipo: string;
  numeroSei: string;
  trecho: string;
  unidade: string;
  usuario: string;
  data: string;
  /** `href` absoluto do processo (com o `infra_hash` da própria tela), ou null. */
  linkProcesso: string | null;
  linkDocumento: string | null;
  linkAnexo: string | null;
  /** Os `<a>` dos dois últimos, para posicionar o ícone. */
  elDocumento: Element | null;
  elAnexo: Element | null;
}

const ORD = String.fromCharCode(186);
const RE_NUM_FIM = new RegExp(`\\s*N${ORD}\\s*$`);
const RE_NUM_TITULO = new RegExp(`^(.*?)\\s*N${ORD}\\s*(\\S+)`);

function absoluto(doc: Document, href: string | null | undefined): string | null {
  if (!href) return null;
  try {
    const base = new URL(doc.baseURI || doc.location?.href || "http://localhost/");
    const url = new URL(href, base);
    // So http(s) da mesma origem da pagina: um link do SEI nunca deveria sair dela.
    if ((url.protocol !== "http:" && url.protocol !== "https:") || url.origin !== base.origin) return null;
    return url.href;
  } catch {
    return null;
  }
}

function txt(el: Element | null | undefined): string {
  return limpar(el?.textContent ?? "");
}

function rotuloMeta(td: Element | undefined): string {
  return txt(td).replace(/^[^:]+:\s*/, "");
}

function linhasNovas(doc: Document): LinhaPesquisa[] {
  const saida: LinhaPesquisa[] = [];
  for (const tr of doc.querySelectorAll("#conteudo table.pesquisaResultado tr.pesquisaTituloRegistro")) {
    const esquerda = tr.querySelector("td.pesquisaTituloEsquerda");
    const links = [...(esquerda?.querySelectorAll("a") ?? [])];
    const proc = links.find((a) => /acao=procedimento_trabalhar/.test(a.getAttribute("href") ?? "") && a.classList.contains("protocoloNormal"));
    const elDoc = links.find((a) => /acao=documento_visualizar/.test(a.getAttribute("href") ?? "")) ?? null;
    const elAnexo = links.find((a) => /acao=documento_download_anexo/.test(a.getAttribute("href") ?? "")) ?? null;
    const snippet = tr.nextElementSibling;
    const meta = snippet?.nextElementSibling;
    const tds = [...(meta?.querySelectorAll("td.pesquisaMetatag") ?? [])];
    const achar = (r: string) => tds.find((td) => txt(td).startsWith(r));
    saida.push({
      tr,
      protocolo: txt(proc),
      tipo: txt(esquerda?.querySelector("span")).replace(RE_NUM_FIM, ""),
      numeroSei: txt(tr.querySelector("td.pesquisaTituloDireita a")) || txt(tr.querySelector("td.pesquisaTituloDireita")),
      trecho: txt(snippet?.querySelector("td.pesquisaSnippet")).replace(/\s*\.\.\.\s*$/, ""),
      unidade: txt(achar("Unidade")?.querySelector("a")),
      usuario: txt(achar("Usu")?.querySelector("a")),
      data: rotuloMeta(achar("Inclus") ?? achar("Data")),
      linkProcesso: absoluto(doc, proc?.getAttribute("href")),
      linkDocumento: absoluto(doc, elDoc?.getAttribute("href")),
      linkAnexo: absoluto(doc, elAnexo?.getAttribute("href")),
      elDocumento: elDoc,
      elAnexo,
    });
  }
  return saida;
}

function linhasAntigas(doc: Document): LinhaPesquisa[] {
  const saida: LinhaPesquisa[] = [];
  for (const tabela of doc.querySelectorAll("#conteudo table.resultado")) {
    const trs = [...tabela.querySelectorAll("tr")].filter((tr) => tr.closest("table") === tabela);
    const t0 = trs[0];
    if (!t0) continue;
    const links = [...t0.querySelectorAll("a")];
    const proc = links.find((a) => a.classList.contains("arvore")) ?? links[0];
    const elDoc = links.find((a) => /acao=documento_visualizar/.test(a.getAttribute("href") ?? "")) ?? null;
    const elAnexo = links.find((a) => /acao=documento_download_anexo/.test(a.getAttribute("href") ?? "")) ?? null;
    const celulas = [...t0.querySelectorAll("td")];
    const interna = trs[2]?.querySelector("table tr");
    const mtds = [...(interna?.querySelectorAll("td") ?? [])];
    const titulo = txt(celulas[0]);
    const m = RE_NUM_TITULO.exec(titulo);
    saida.push({
      tr: t0,
      protocolo: m?.[2] ?? "",
      tipo: m?.[1] ?? titulo,
      numeroSei: txt(t0.querySelector("td.resTituloDireita")) || txt(celulas[1]),
      trecho: txt(trs[1]?.querySelector("td")),
      unidade: txt(mtds[0]?.querySelector("a")),
      usuario: txt(mtds[1]?.querySelector("a")),
      data: txt(mtds[2]).replace(/^Data:\s*/, ""),
      linkProcesso: absoluto(doc, proc?.getAttribute("href")),
      linkDocumento: absoluto(doc, elDoc?.getAttribute("href")),
      linkAnexo: absoluto(doc, elAnexo?.getAttribute("href")),
      elDocumento: elDoc,
      elAnexo,
    });
  }
  return saida;
}

/** O SEI 4 e 5 trazem `div#divInfraSidebarMenu` (e `table.pesquisaResultado`); o 3, `table.resultado`. */
export function lerLinhas(doc: Document): LinhaPesquisa[] {
  return doc.querySelector("#conteudo table.pesquisaResultado") ? linhasNovas(doc) : linhasAntigas(doc);
}

/** A pesquisa foi só por processos (`rdoPesquisarEm=P`): não há número SEI nem trecho. */
export function pesquisouProcessos(doc: Document): boolean {
  return doc.querySelector<HTMLInputElement>('input[name="rdoPesquisarEm"]:checked')?.getAttribute("value") === "P";
}

export function titulosDasColunas(soProcessos: boolean): string[] {
  return soProcessos
    ? ["Processo", "Tipo", "Unidade Geradora", "Usuário", "Data", "Link do Processo"]
    : ["Processo", "Tipo", "Número SEI", "Descrição", "Unidade Geradora", "Usuário", "Data", "Link do Processo", "Link do Documento"];
}

export function celulasDaLinha(l: LinhaPesquisa, soProcessos: boolean): string[] {
  const trecho = l.trecho.replace(/;/g, ",");
  return soProcessos
    ? [l.protocolo, l.tipo, l.unidade, l.usuario, l.data, l.linkProcesso ?? ""]
    : [l.protocolo, l.tipo, l.numeroSei, trecho, l.unidade, l.usuario, l.data, l.linkProcesso ?? "", l.linkDocumento ?? l.linkAnexo ?? ""];
}

/** Nome seguro de arquivo a partir do título do documento. */
export function nomeSeguro(titulo: string, reserva: string): string {
  const base = limpar(titulo)
    .split("")
    .filter((c) => c.charCodeAt(0) >= 32 && !'<>:"/\\|?*'.includes(c))
    .join("")
    .trim()
    .slice(0, 120);
  return base || reserva;
}
