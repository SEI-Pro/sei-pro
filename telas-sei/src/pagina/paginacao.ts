/**
 * "Carregar todas as páginas" nas listas do SEI (no lugar de remover a paginação sozinho, como fazia o legado): um botão
 * ao lado da paginação, e só por clique. Cada página que falta é o POST que o próprio SEI faz ao clicar em "próxima", com os
 * campos do formulário da tela; as linhas novas vão para o fim da tabela. As caixas de seleção delas ficam desligadas
 * (o SEI só conhece a seleção da página em que está).
 */
import { paginaDe } from "@nucleo/sessao/pagina";
import { criarHttp } from "@nucleo/sessao/http";
import { Formulario } from "@nucleo/formulario/formulario";
import { emJanelaAuxiliar } from "../modelo/janela";
import { FORMULARIO_DE_HISTORICO, FORMULARIOS_DE_LISTA, legendaSemFaixa, linhasDeDados, semScripts, temProximaPagina } from "../modelo/paginas";
import type { Contexto } from "./iniciar";

export const MAX_PAGINAS = 500;
const SELETOR_TABELA = "#divInfraAreaTabela table";
const DICA = "Desmarque a opção de carregar todas as páginas (recarregue a tela) para usar esta seleção";

/** Envia o formulário da tela com os valores trocados e devolve a página que o SEI respondeu. */
export type Enviar = (valores: Record<string, string>) => Promise<Document>;

export function criarEnvio(doc: Document, win: Window, seletor: string): Enviar {
  const http = criarHttp(win.location.href);
  return async (valores) => {
    const resposta = await Formulario.de(paginaDe(doc, win.location.href), seletor, http).definir(valores).enviar({ aceitarValidacao: true });
    return resposta.doc;
  };
}

export interface Andamento {
  /** Paginas carregadas ate agora (a de numero 0 conta). */
  paginas: number;
  linhas: number;
}

export interface ResultadoCarga extends Andamento {
  parou: boolean;
}

function rezebrar(linhas: HTMLTableRowElement[]): void {
  const primeira = linhas[0];
  if (!primeira) return;
  const comecaClara = primeira.classList.contains("infraTrClara");
  if (!comecaClara && !primeira.classList.contains("infraTrEscura")) return;
  linhas.forEach((tr, i) => {
    const clara = (i % 2 === 0) === comecaClara;
    tr.classList.toggle("infraTrClara", clara);
    tr.classList.toggle("infraTrEscura", !clara);
  });
}

/**
 * Traz as paginas que faltam da lista aberta. Recomeca da pagina 0 quando a tela abriu numa do meio (o SEI guarda a
 * ultima), para não repetir nem trocar a ordem, e devolve o SEI à pagina em que estava (outro POST, como o do usuário).
 */
export async function carregarTodas(
  doc: Document,
  seletorForm: string,
  enviar: Enviar,
  op: { aoProgredir?: (a: Andamento) => void; parar?: () => boolean } = {},
): Promise<ResultadoCarga> {
  const form = doc.querySelector(seletorForm);
  const tabela = doc.querySelector(SELETOR_TABELA);
  if (!form || !tabela) return { paginas: 0, linhas: 0, parou: false };
  const exibida = Number.parseInt(form.querySelector<HTMLInputElement>("#hdnInfraPaginaAtual")?.value ?? "0", 10) || 0;
  let linhas = linhasDeDados(tabela);
  let proxima = exibida + 1;
  let temMais = temProximaPagina(doc.documentElement.outerHTML) || exibida > 0;
  // As linhas da pagina aberta so saem depois da primeira resposta: se o POST falhar, a lista nao fica vazia.
  let antigas: HTMLTableRowElement[] = [];
  if (exibida > 0) {
    antigas = linhas;
    linhas = [];
    proxima = 0;
  }
  let paginas = exibida > 0 ? 0 : 1;
  let ultimaPedida = exibida;
  let parou = false;
  while (temMais && paginas < MAX_PAGINAS) {
    if (op.parar?.()) {
      parou = true;
      break;
    }
    const resposta = await enviar({ hdnInfraPaginaAtual: String(proxima) });
    ultimaPedida = proxima;
    const novas = linhasDeDados(resposta.querySelector(SELETOR_TABELA) ?? resposta.createElement("table"));
    if (!novas.length) break;
    for (const tr of antigas) tr.remove();
    antigas = [];
    const destino = (linhas[linhas.length - 1]?.parentElement ?? tabela.querySelector("tbody") ?? tabela) as HTMLElement;
    for (const tr of novas) {
      for (const c of tr.querySelectorAll<HTMLInputElement>("input.infraCheckbox")) {
        c.disabled = true;
        c.setAttribute("data-spro-desligada", "1");
        c.closest("td")?.setAttribute("title", DICA);
      }
      // A linha vem do documento inerte da resposta: é movida (adotada), não reparseada.
      destino.append(semScripts(tr));
    }
    linhas = linhasDeDados(tabela);
    paginas += 1;
    proxima += 1;
    temMais = temProximaPagina(resposta.documentElement.outerHTML);
    op.aoProgredir?.({ paginas, linhas: linhas.length });
  }
  if (ultimaPedida !== exibida) {
    try {
      await enviar({ hdnInfraPaginaAtual: String(exibida) });
    } catch {
      /* Nao conseguir devolver a pagina so deixa a lista abrindo noutra pagina; o resultado ja esta na tela. */
    }
  }
  rezebrar(linhas);
  const legenda = tabela.querySelector("caption.infraCaption");
  if (legenda) legenda.textContent = legendaSemFaixa(legenda.textContent ?? "");
  for (const area of doc.querySelectorAll<HTMLElement>(".infraAreaPaginacao")) area.style.visibility = "hidden";
  tabela.dispatchEvent(new (doc.defaultView as unknown as { CustomEvent: typeof CustomEvent }).CustomEvent("spro-linhas-acrescentadas", { bubbles: true }));
  return { paginas, linhas: linhas.length, parou };
}

function botaoCarregar(c: Contexto, seletor: string): void {
  const { doc, win } = c;
  const areas = [...doc.querySelectorAll<HTMLElement>(".infraAreaPaginacao")].filter((a) => a.querySelector("a, select"));
  if (!areas.length || doc.querySelector(".spro-carregar-todas")) return;
  let parar = false;
  const botao = doc.createElement("button");
  botao.type = "button";
  botao.className = "spro-tabela-botao spro-carregar-todas";
  botao.textContent = "Carregar todas as páginas";
  botao.addEventListener("click", async () => {
    if (botao.dataset.carregando === "1") {
      parar = true;
      botao.textContent = "Parando...";
      return;
    }
    botao.dataset.carregando = "1";
    parar = false;
    botao.textContent = "Carregando... (clique para parar)";
    try {
      const r = await carregarTodas(doc, seletor, criarEnvio(doc, win, seletor), {
        parar: () => parar,
        aoProgredir: (a) => {
          botao.textContent = `Carregando... ${a.linhas} linhas (clique para parar)`;
        },
      });
      botao.textContent = r.parou ? `Carregadas ${r.linhas} linhas (parou)` : `Todas carregadas: ${r.linhas} linhas`;
    } catch (e) {
      console.warn("[SEI Pro] carregar todas as páginas:", e);
      botao.textContent = "Não foi possível carregar todas";
    } finally {
      botao.dataset.carregando = "0";
      botao.disabled = true;
    }
  });
  areas[0]!.prepend(botao);
}

export function recursoPaginacao(c: Contexto): void {
  // O botao so aparece com a opcao `removepaginacao` ligada (decisao 9.2: o que era automatico virou clique).
  if (!c.config.removerPaginacao) return;
  const seletor = FORMULARIOS_DE_LISTA.find((s) => c.doc.querySelector(s));
  if (!seletor) return;
  // O historico abre no quadro interno da visualizacao (SEI 4.1+), cujo pai tem nome e passaria por popup.
  if (seletor !== FORMULARIO_DE_HISTORICO && emJanelaAuxiliar(c.win)) return;
  botaoCarregar(c, seletor);
}
