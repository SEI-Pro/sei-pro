/**
 * Dados de uma tabela do SEI como texto (para baixar e copiar): só o que está visível na ordem em que está, sem as
 * colunas sem nenhum texto (caixa de seleção e ações), sem a linha de filtros e sem as marcas do SEI Pro.
 * Tudo por DOM e `textContent`; nada de `innerHTML`.
 */
import { gerarCsv } from "@comum/csv";
import { limpar, semMarcas } from "../modelo/texto";

export interface DadosDaTabela {
  titulos: string[];
  linhas: string[][];
}

export function textoDaCelula(el: Element): string {
  return limpar(el.textContent ?? "");
}

export function linhaVisivel(tr: Element): boolean {
  if (tr.classList.contains("spro-filtro") || tr.classList.contains("notCopy")) return false;
  if (tr.hasAttribute("hidden")) return false;
  return (tr as HTMLElement).style?.display !== "none";
}

export function extrairDados(tabela: HTMLTableElement): DadosDaTabela {
  const linhasTr = [...tabela.querySelectorAll("tr")].filter(linhaVisivel);
  const cabecalho = linhasTr.find((tr) => tr.children.length > 0 && [...tr.children].every((c) => c.tagName === "TH"));
  const titulos = cabecalho ? [...cabecalho.children].map(textoDaCelula) : [];
  let linhas = linhasTr
    .filter((tr) => tr !== cabecalho && [...tr.children].some((c) => c.tagName === "TD"))
    .map((tr) => [...tr.children].map(textoDaCelula));
  const colunas = Math.max(titulos.length, ...linhas.map((l) => l.length), 0);
  const manter: number[] = [];
  for (let i = 0; i < colunas; i++) if (linhas.some((l) => (l[i] ?? "") !== "")) manter.push(i);
  linhas = linhas.map((l) => manter.map((i) => l[i] ?? ""));
  return { titulos: manter.map((i) => titulos[i] ?? ""), linhas };
}

export function comoCsv(d: DadosDaTabela): string {
  return gerarCsv([d.titulos, ...d.linhas]);
}

export function comoTextoSimples(d: DadosDaTabela): string {
  return [d.titulos, ...d.linhas].map((l) => l.join("\t")).join("\r\n");
}

const CELULA = "border: 1px solid #b0b0b0; padding: 4px 8px; vertical-align: top; text-align: left;";

/** HTML para colar em e-mail, Word e planilha, com borda mínima e sem fundo (o fundo vira realce na colagem). */
export function comoHtml(doc: Document, d: DadosDaTabela, legenda = ""): string {
  const t = doc.createElement("table");
  t.setAttribute("style", "border-collapse: collapse; font-family: Arial, Helvetica, sans-serif; font-size: 10pt;");
  if (legenda) {
    const c = doc.createElement("caption");
    c.setAttribute("style", "text-align: left; font-weight: bold; padding: 0 0 4px 0;");
    c.textContent = legenda;
    t.append(c);
  }
  const linha = (valores: string[], tag: "th" | "td") => {
    const tr = doc.createElement("tr");
    for (const v of valores) {
      const cel = doc.createElement(tag);
      cel.setAttribute("style", `${CELULA} font-weight: ${tag === "th" ? "bold" : "normal"};`);
      cel.textContent = v;
      tr.append(cel);
    }
    return tr;
  };
  if (d.titulos.some(Boolean)) t.append(linha(d.titulos, "th"));
  for (const l of d.linhas) t.append(linha(l, "td"));
  return t.outerHTML;
}

export interface AreaDeTransferencia {
  write?: (itens: ClipboardItem[]) => Promise<void>;
  writeText(texto: string): Promise<void>;
}

/** Cópia rica (HTML e texto); sem permissão para a rica, só o texto. */
export async function copiarDados(
  doc: Document,
  d: DadosDaTabela,
  clip: AreaDeTransferencia,
  Item: typeof ClipboardItem | undefined,
  legenda = "",
): Promise<"rico" | "texto"> {
  const texto = comoTextoSimples(d);
  if (clip.write && Item) {
    try {
      await clip.write([
        new Item({
          "text/html": new Blob([comoHtml(doc, d, legenda)], { type: "text/html" }),
          "text/plain": new Blob([texto], { type: "text/plain" }),
        }),
      ]);
      return "rico";
    } catch {
      // segue para só texto
    }
  }
  await clip.writeText(texto);
  return "texto";
}

export function nomeDoArquivo(doc: Document, agora: Date, base = "tabela"): string {
  const tela = semMarcas(doc.querySelector(".infraBarraLocalizacao")?.textContent ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
  const p = (n: number) => String(n).padStart(2, "0");
  const carimbo = `${agora.getFullYear()}${p(agora.getMonth() + 1)}${p(agora.getDate())}_${p(agora.getHours())}${p(agora.getMinutes())}${p(agora.getSeconds())}`;
  return `${tela || base}_SEIPro_${carimbo}.csv`;
}
