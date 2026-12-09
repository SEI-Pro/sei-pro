import {
  chaveDeData,
  chaveDeNumero,
  comparar,
  detectarTipo,
  gravarEstado,
  legendaFiltrada,
  lerEstado,
  normalizar,
  ordenarIndices,
  passaNosFiltros,
  proximoSentido,
} from "../src/modelo/tabela";
import { comoCsv, comoHtml, copiarDados, extrairDados, nomeDoArquivo } from "../src/pagina/tabelaDados";
import { ordenarFiltrar, SELETOR_TABELAS } from "../src/pagina/tabelas";
import { documento } from "./fixtures";
import { checar, disparar, instalarDom, secao } from "./util";

function memoria() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m } as unknown as Storage & { m: Map<string, string> };
}
const winFalsa = (acao = "texto_padrao_interno_listar") => ({ location: { search: `?acao=${acao}`, pathname: "/sei/controlador.php" } }) as unknown as Window;

export async function verificarTabelas(): Promise<void> {
  secao("ordenacao e filtro (modelo)");
  checar("data com hora e sem hora", chaveDeData("21/09/2026") === 20260921000000 && chaveDeData("21/09/2026 13:05:09") === 20260921130509);
  checar("texto sem data da NaN", Number.isNaN(chaveDeData("abc")));
  checar("numero pt-BR", chaveDeNumero("1.234,5") === 1234.5 && chaveDeNumero("-3") === -3 && chaveDeNumero("45%") === 45 && Number.isNaN(chaveDeNumero("12ab")));
  checar("tipo: titulo Data com datas", detectarTipo("Data de Inclusão", ["01/02/2026", ""]) === "data");
  checar("tipo: so numeros", detectarTipo("ID", ["10", "9", "100"]) === "numero");
  checar("tipo: misto e texto", detectarTipo("Nome", ["10", "a"]) === "texto");
  checar("numero ordena como numero (9 antes de 10)", ordenarIndices([["10"], ["9"], ["100"]], 0, "numero", "asc").join() === "1,0,2");
  checar("texto natural e sem acento (Zé antes de Zulu)", ordenarIndices([["Zulu"], ["Zé"], ["abc2"], ["abc10"]], 0, "texto", "asc").join() === "2,3,1,0");
  checar("descendente inverte, vazio vai para o fim nos dois sentidos", comparar("", "a", "texto", "desc") > 0 && comparar("", "a", "texto", "asc") > 0);
  checar("data ordena pela data, invalida no fim", ordenarIndices([["02/01/2026"], ["x"], ["01/01/2026"]], 0, "data", "asc").join() === "2,0,1");
  checar("ordenacao estavel", ordenarIndices([["a"], ["a"], ["a"]], 0, "texto", "asc").join() === "0,1,2");
  checar("clique: nenhuma -> asc -> desc -> nenhuma", proximoSentido(null) === "asc" && proximoSentido("asc") === "desc" && proximoSentido("desc") === null);
  checar("filtro contem, sem acento nem caixa, em todas as colunas", passaNosFiltros(["José Silva", "x"], ["jose", ""]) && !passaNosFiltros(["Maria", "x"], ["jose", ""]) && passaNosFiltros(["a", "b"], ["", "B"]));
  checar("legenda mostra o total filtrado", legendaFiltrada("Lista de Contatos (14 registros):", 3) === "Lista de Contatos (3 registros):");
  const arm = memoria();
  gravarEstado(arm, "t#1", { coluna: 2, sentido: "desc", filtros: ["a", ""] });
  checar("estado lembrado ida e volta", JSON.stringify(lerEstado(arm, "t#1")) === JSON.stringify({ coluna: 2, sentido: "desc", filtros: ["a", ""] }));
  gravarEstado(arm, "t#1", { coluna: null, sentido: null, filtros: ["", ""] });
  checar("estado vazio apaga a chave", lerEstado(arm, "t#1") === null);
  arm.setItem("spro-tabelas-estado", "{x");
  checar("estado quebrado vira nulo", lerEstado(arm, "t#1") === null);
  checar("normalizar", normalizar("  Ação  Z ") === "acao z");

  secao("tabela real do SEI 4.1 (textos padrao da unidade)");
  const doc = documento("sei41/texto_padrao_listar.html");
  const tabela = doc.querySelector(SELETOR_TABELAS) as HTMLTableElement;
  checar("seletor acha a tabela de dados", !!tabela);
  const nomes = () => [...tabela.querySelectorAll("tr")].filter((tr) => tr.querySelector("td") && !tr.classList.contains("spro-filtro") && !tr.hidden).map((tr) => tr.children[2]?.textContent?.trim() ?? "");
  const antes = nomes();
  const arm2 = memoria();
  const desfazer = ordenarFiltrar(doc, winFalsa(), tabela, 0, arm2);
  checar("monta barra Baixar, Copiar e Pesquisar", [...doc.querySelectorAll(".spro-tabela-barra button")].map((b) => b.textContent).join() === "Baixar,Copiar,Pesquisar");
  const ths = [...tabela.querySelectorAll("th")];
  const thId = ths[1]!;
  const thDesc = ths[3]!;
  checar("coluna de selecao nao ordena; ID e Descricao sim", !ths[0]!.classList.contains("spro-ordenavel") && thId.classList.contains("spro-ordenavel") && thDesc.classList.contains("spro-ordenavel"));
  disparar(thDesc, "click");
  const asc = nomes();
  checar("clique na Descricao ordena sem perder linha", asc.length === antes.length && [...asc].sort().join() === [...antes].sort().join());
  const descricoes = [...tabela.querySelectorAll("tr")].filter((tr) => tr.querySelector("td")).map((tr) => (tr.children[3]?.textContent ?? "").trim());
  checar("ficou em ordem crescente de Descricao", descricoes.every((d, i) => i === 0 || (descricoes[i - 1] ?? "").localeCompare(d, "pt-BR", { sensitivity: "base" }) <= 0 || d === "" ));
  checar("indicador no cabecalho", thDesc.classList.contains("spro-ord-asc") && thDesc.getAttribute("aria-sort") === "ascending");
  disparar(thDesc, "click");
  checar("2o clique: descendente", thDesc.classList.contains("spro-ord-desc"));
  disparar(thDesc, "click");
  checar("3o clique: volta a ordem original", nomes().join("|") === antes.join("|") && !thDesc.hasAttribute("aria-sort"));
  const seta = tabela.querySelector(".infraDivSetaOrdenacao a") as HTMLElement;
  const antesSeta = nomes().join("|");
  disparar(seta, "click");
  checar("clique na seta nativa do SEI nao ordena por conta propria", nomes().join("|") === antesSeta);
  // filtro
  const pesquisar = [...doc.querySelectorAll(".spro-tabela-barra button")].find((b) => b.textContent === "Pesquisar") as HTMLElement;
  const linhaFiltro = tabela.querySelector("tr.spro-filtro") as HTMLElement;
  checar("filtros escondidos de inicio", linhaFiltro.hidden === true);
  disparar(pesquisar, "click");
  checar("Pesquisar mostra a linha de filtros", linhaFiltro.hidden === false);
  const primeiroNome = antes[0]!;
  const entradaNome = linhaFiltro.children[2]!.querySelector("input") as HTMLInputElement;
  entradaNome.value = primeiroNome.slice(0, 5).toUpperCase();
  disparar(entradaNome, "input");
  const filtradas = nomes();
  checar("filtra por trecho sem diferenciar caixa", filtradas.length >= 1 && filtradas.every((n) => normalizar(n).includes(normalizar(primeiroNome.slice(0, 5)))));
  checar("legenda acompanha o filtro", tabela.querySelector("caption")!.textContent!.includes(`(${filtradas.length} registros)`));
  const ocultas = [...tabela.querySelectorAll("tr[hidden]")].filter((tr) => tr.querySelector("input[type=checkbox]"));
  checar("caixas das linhas ocultas ficam desligadas (nao entram em acao em lote)", ocultas.length === antes.length - filtradas.length && ocultas.every((tr) => (tr.querySelector("input[type=checkbox]") as HTMLInputElement).disabled));
  const dados = extrairDados(tabela);
  checar("baixar/copiar so levam o que esta na tela, sem a coluna de caixa e a de acoes", dados.linhas.length === filtradas.length && !dados.titulos.includes("Ações") && dados.titulos[0] === "ID");
  checar("CSV com BOM, ponto e virgula e titulo", comoCsv(dados).startsWith("﻿ID;Nome"));
  checar("estado gravado por tela e tabela", lerEstado(arm2, "texto_padrao_interno_listar#t0")?.filtros[2] === entradaNome.value);
  disparar(pesquisar, "click");
  checar("fechar a pesquisa limpa os filtros e devolve as linhas", nomes().length === antes.length && tabela.querySelector("caption")!.textContent!.includes("(10 registros)"));
  desfazer();
  checar("desfazer tira barra e filtro", !doc.querySelector(".spro-tabela-barra") && !doc.querySelector("tr.spro-filtro"));

  secao("tabelas que ficam de fora");
  const ctrl = documento("sei41/caixa.html");
  checar("Controle (.tabelaControle) fica de fora", ![...ctrl.querySelectorAll<HTMLTableElement>(SELETOR_TABELAS)].some((t) => !t.matches(".tabelaControle, #tblTipoProcedimento")));
  const mescla = instalarDom(`<table class="infraTable"><tr><th>A</th><th>B</th></tr><tr><td colspan="2">x</td></tr><tr><td>1</td><td>2</td></tr></table>`);
  checar("celula mesclada: nao mexe", ordenarFiltrar(mescla, winFalsa(), mescla.querySelector("table")!, 0, memoria()) !== undefined && !mescla.querySelector(".spro-tabela-barra"));

  secao("copiar e nome do arquivo");
  const d2 = instalarDom(`<html><body><div class="infraBarraLocalizacao">Lista de Contatos</div></body></html>`);
  checar("nome do arquivo", nomeDoArquivo(d2, new Date(2026, 11, 9, 8, 5, 3)) === "lista_de_contatos_SEIPro_20261209_080503.csv");
  const html = comoHtml(d2, { titulos: ["A"], linhas: [["<b>x</b>"]] });
  checar("HTML copiado escapa o texto (nada de marcacao do SEI)", html.includes("&lt;b&gt;x&lt;/b&gt;") && !html.includes("<b>"));
  const escritos: string[] = [];
  const r = await copiarDados(d2, { titulos: ["A"], linhas: [["1"]] }, { writeText: async (t) => void escritos.push(t) }, undefined);
  checar("sem permissao para a cobertura rica, copia texto", r === "texto" && escritos[0] === "A\r\n1");
}
