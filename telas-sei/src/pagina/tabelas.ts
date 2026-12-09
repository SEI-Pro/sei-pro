/**
 * Ordenar e filtrar as tabelas do SEI (opção `ordernartabela`). Clique no cabeçalho ordena (asc, desc, nenhuma), a linha
 * de filtros por coluna aparece com "Pesquisar", e "Baixar" e "Copiar" levam o que está na tela. A ordem e os filtros
 * ficam lembrados por tela e tabela. Sem requisição e sem tocar no que o SEI faz com as linhas: só mudam de lugar.
 *
 * Fora daqui ficam as tabelas do Controle de Processos (`.tabelaControle`) e a de tipos de processo, como no legado,
 * e as tabelas que o desenho não cobre com segurança (células mescladas ou linhas com número de células diferente).
 */
import { baixar } from "@comum/ui/dialogo";
import {
  detectarTipo,
  gravarEstado,
  lerEstado,
  legendaFiltrada,
  normalizar,
  ordenarIndices,
  passaNosFiltros,
  proximoSentido,
  type Sentido,
  type TipoColuna,
} from "../modelo/tabela";
import type { Contexto } from "./iniciar";
import { comoCsv, copiarDados, extrairDados, nomeDoArquivo, textoDaCelula } from "./tabelaDados";

export const SELETOR_TABELAS = "#divInfraAreaTabela table.infraTable, #frmEstatisticas table.infraTable";
const EXCLUIDAS = ".tabelaControle, #tblTipoProcedimento";

interface Estrutura {
  cabecalho: HTMLTableRowElement;
  titulos: HTMLElement[];
  corpo: HTMLTableRowElement[];
  pai: HTMLElement;
}

/** Cabeçalho (linha só de `th`) e corpo, ou null se a tabela não é segura de reordenar. */
export function estruturar(tabela: HTMLTableElement): Estrutura | null {
  const todas = [...tabela.querySelectorAll<HTMLTableRowElement>("tr")].filter((tr) => tr.closest("table") === tabela);
  const cabecalho = todas.find((tr) => tr.children.length > 0 && [...tr.children].every((c) => c.tagName === "TH"));
  if (!cabecalho) return null;
  const corpo = todas.filter((tr) => tr !== cabecalho && !tr.classList.contains("spro-filtro") && [...tr.children].some((c) => c.tagName === "TD"));
  if (corpo.length < 2) return null;
  const colunas = cabecalho.children.length;
  const regular = corpo.every((tr) => tr.children.length === colunas && [...tr.children].every((c) => !c.hasAttribute("colspan") && !c.hasAttribute("rowspan")));
  if (!regular || [...cabecalho.children].some((c) => c.hasAttribute("colspan"))) return null;
  const pai = corpo[0]!.parentElement as HTMLElement;
  if (corpo.some((tr) => tr.parentElement !== pai)) return null;
  return { cabecalho, titulos: [...cabecalho.children] as HTMLElement[], corpo, pai };
}

function colunaDeSelecao(titulo: HTMLElement, corpo: HTMLTableRowElement[], i: number): boolean {
  return !!titulo.querySelector("#lnkInfraCheck, input[type=checkbox]") || corpo.every((tr) => !!tr.children[i]?.querySelector("input[type=checkbox]") && textoDaCelula(tr.children[i]!) === "");
}

function chaveDaTabela(doc: Document, win: Window, tabela: HTMLTableElement, indice: number): string {
  const acao = /[?&]acao=([^&]+)/.exec(win.location.search)?.[1] ?? win.location.pathname;
  return `${acao}#${tabela.id || `t${indice}`}`;
}

export function ordenarFiltrar(doc: Document, win: Window, tabela: HTMLTableElement, indice: number, armazenamento: Storage): () => void {
  const e = estruturar(tabela);
  if (!e) return () => {};
  tabela.setAttribute("data-spro-tabela", "1");
  const chave = chaveDaTabela(doc, win, tabela, indice);
  const textos = e.corpo.map((tr) => [...tr.children].map(textoDaCelula));
  const original = [...e.corpo];
  const ordenavel = e.titulos.map((t, i) => !colunaDeSelecao(t, e.corpo, i));
  let tipos: TipoColuna[] = e.titulos.map((t, i) => detectarTipo(textoDaCelula(t), textos.map((l) => l[i] ?? "")));
  const filtros: string[] = e.titulos.map(() => "");
  let coluna: number | null = null;
  let sentido: Sentido | null = null;
  const legenda = tabela.querySelector("caption");
  let legendaOriginal = legenda?.textContent ?? "";

  // Linha de filtros (escondida até "Pesquisar").
  const linhaFiltro = doc.createElement("tr");
  linhaFiltro.className = "spro-filtro";
  linhaFiltro.hidden = true;
  const entradas: HTMLInputElement[] = [];
  e.titulos.forEach((t, i) => {
    const td = doc.createElement("td");
    if (ordenavel[i]) {
      const inp = doc.createElement("input");
      inp.type = "text";
      inp.setAttribute("aria-label", `Filtrar ${textoDaCelula(t)}`);
      inp.addEventListener("input", () => {
        filtros[i] = inp.value;
        aplicar();
        salvar();
      });
      td.append(inp);
      entradas[i] = inp;
    }
    linhaFiltro.append(td);
  });
  e.cabecalho.after(linhaFiltro);

  const salvar = () => gravarEstado(armazenamento, chave, { coluna, sentido, filtros: [...filtros] });

  const aplicar = () => {
    let ordem = original.map((_, i) => i);
    if (coluna !== null && sentido) ordem = ordenarIndices(textos, coluna, tipos[coluna]!, sentido);
    let visiveis = 0;
    let zebra = 0;
    for (const i of ordem) {
      const tr = original[i]!;
      e.pai.append(tr);
      const passa = passaNosFiltros(textos[i]!, filtros);
      tr.hidden = !passa;
      for (const c of tr.querySelectorAll<HTMLInputElement>("input[type=checkbox]")) c.disabled = !passa || c.hasAttribute("data-spro-desligada");
      if (passa) {
        visiveis += 1;
        if (tr.classList.contains("infraTrClara") || tr.classList.contains("infraTrEscura")) {
          tr.classList.toggle("infraTrClara", zebra % 2 === 0);
          tr.classList.toggle("infraTrEscura", zebra % 2 === 1);
        }
        zebra += 1;
      }
    }
    // A linha de filtros fica logo abaixo do cabeçalho, mesmo com as linhas reanexadas.
    e.cabecalho.after(linhaFiltro);
    const filtrando = filtros.some((f) => normalizar(f) !== "");
    if (legenda) legenda.textContent = filtrando ? legendaFiltrada(legendaOriginal, visiveis) : legendaOriginal;
    e.titulos.forEach((t, i) => {
      t.classList.toggle("spro-ord-asc", coluna === i && sentido === "asc");
      t.classList.toggle("spro-ord-desc", coluna === i && sentido === "desc");
      if (coluna === i && sentido) t.setAttribute("aria-sort", sentido === "asc" ? "ascending" : "descending");
      else t.removeAttribute("aria-sort");
    });
  };

  const aoClicarCabecalho = (ev: Event) => {
    const alvo = ev.target as Element;
    const th = alvo.closest("th");
    if (!th || th.parentElement !== e.cabecalho) return;
    const i = e.titulos.indexOf(th as HTMLElement);
    if (i < 0 || !ordenavel[i] || alvo.closest("a, button, input, select")) return;
    const atual = coluna === i ? sentido : null;
    sentido = proximoSentido(atual);
    coluna = sentido ? i : null;
    aplicar();
    salvar();
  };
  e.cabecalho.addEventListener("click", aoClicarCabecalho);
  // "Carregar todas as p\u00E1ginas" (paginacao.ts) acrescenta linhas: entram na ordena\u00E7\u00E3o e no filtro.
  const aoAcrescentar = () => {
    // Linhas que sairam da tabela (a pagina aberta, trocada pela carga de todas) deixam de contar: nada de duplicar.
    for (let i = original.length - 1; i >= 0; i--) {
      if (!tabela.contains(original[i]!)) {
        original.splice(i, 1);
        textos.splice(i, 1);
      }
    }
    const conhecidas = new Set(original);
    const novas = [...tabela.querySelectorAll<HTMLTableRowElement>("tr")].filter(
      (tr) => tr.closest("table") === tabela && !conhecidas.has(tr) && tr !== e.cabecalho && !tr.classList.contains("spro-filtro") && [...tr.children].some((c) => c.tagName === "TD"),
    );
    for (const tr of novas) {
      original.push(tr);
      textos.push([...tr.children].map(textoDaCelula));
    }
    tipos = e.titulos.map((t, i) => detectarTipo(textoDaCelula(t), textos.map((l) => l[i] ?? "")));
    legendaOriginal = legenda?.textContent ?? "";
    aplicar();
  };
  tabela.addEventListener("spro-linhas-acrescentadas", aoAcrescentar);
  e.titulos.forEach((t, i) => {
    if (!ordenavel[i]) return;
    t.classList.add("spro-ordenavel");
    t.setAttribute("title", "Clique para ordenar");
  });

  // Barra de ações acima da tabela.
  const barra = doc.createElement("div");
  barra.className = "spro-tabela-barra";
  const botao = (rotulo: string, aoClicar: (b: HTMLButtonElement) => void | Promise<void>) => {
    const b = doc.createElement("button");
    b.type = "button";
    b.className = "spro-tabela-botao";
    b.textContent = rotulo;
    b.addEventListener("click", () => void aoClicar(b));
    return b;
  };
  const avisoNoBotao = (b: HTMLButtonElement, original: string, texto: string) => {
    b.textContent = texto;
    setTimeout(() => {
      b.textContent = original;
    }, 1500);
  };
  const pesquisar = botao("Pesquisar", (b) => {
    const abrir = linhaFiltro.hidden;
    linhaFiltro.hidden = !abrir;
    b.classList.toggle("spro-ativo", abrir);
    if (abrir) entradas.find(Boolean)?.focus();
    else {
      filtros.fill("");
      for (const inp of entradas) if (inp) inp.value = "";
      aplicar();
      salvar();
    }
  });
  barra.append(
    botao("Baixar", (b) => {
      baixar(nomeDoArquivo(doc, new Date()), comoCsv(extrairDados(tabela)), "text/csv;charset=utf-8");
      avisoNoBotao(b, "Baixar", "Baixado...");
    }),
    botao("Copiar", async (b) => {
      await copiarDados(doc, extrairDados(tabela), navigator.clipboard, typeof ClipboardItem === "undefined" ? undefined : ClipboardItem, textoDaCelula(legenda ?? doc.createElement("i")));
      avisoNoBotao(b, "Copiar", "Copiado...");
    }),
    pesquisar,
  );
  tabela.before(barra);

  // Estado lembrado.
  const salvo = lerEstado(armazenamento, chave);
  if (salvo) {
    if (salvo.coluna !== null && salvo.coluna < e.titulos.length && ordenavel[salvo.coluna]) {
      coluna = salvo.coluna;
      sentido = salvo.sentido;
    }
    salvo.filtros.forEach((f, i) => {
      if (i < filtros.length && entradas[i] && f) {
        filtros[i] = f;
        entradas[i]!.value = f;
      }
    });
    if (filtros.some(Boolean)) {
      linhaFiltro.hidden = false;
      pesquisar.classList.add("spro-ativo");
    }
  }
  aplicar();

  return () => {
    e.cabecalho.removeEventListener("click", aoClicarCabecalho);
    tabela.removeEventListener("spro-linhas-acrescentadas", aoAcrescentar);
    linhaFiltro.remove();
    barra.remove();
    for (const tr of original) {
      tr.hidden = false;
      e.pai.append(tr);
    }
  };
}

export function recursoTabelas({ doc, win, config }: Contexto): void | (() => void) {
  if (!config.ordenarTabelas) return;
  // A Pesquisa do SEI tem o próprio formulário e a lista de resultados: não é tabela de dados.
  if (doc.querySelector("#frmPesquisaProtocolo, #seiSearch")) return;
  const tabelas = [...doc.querySelectorAll<HTMLTableElement>(SELETOR_TABELAS)].filter((t) => !t.matches(EXCLUIDAS));
  const desfazer = tabelas.map((t, i) => ordenarFiltrar(doc, win, t, i, win.localStorage));
  return () => {
    for (const f of desfazer) f();
  };
}
