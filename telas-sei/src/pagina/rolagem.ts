/**
 * Rolagem infinita da Pesquisa (opção `rolageminfinita`, desligada de fábrica): ao chegar perto do fim da lista, traz a próxima
 * página com o mesmo POST do link "Próxima" (campos do formulário da tela e `hdnInicio`). É uma consulta que o usuário
 * não pediu com um clique, por isso fica parada com `disablequery` (consultas adicionais desativadas).
 */
import { emJanelaAuxiliar } from "../modelo/janela";
import { inicioDaProxima, pesquisaTemProxima, semScripts } from "../modelo/paginas";
import type { Contexto } from "./iniciar";
import { criarEnvio, type Enviar } from "./paginacao";
import { marcarVisualizacoes } from "./pesquisa";

const TABELA_NOVA = "table.pesquisaResultado";
const TABELA_ANTIGA = "table.resultado";
const MARGEM_PX = 120;

function semScriptsOuNulo(el: Element | null): Element | null {
  return el ? semScripts(el) : null;
}

export function seletorPaginas(doc: Document): string {
  return doc.querySelector(TABELA_NOVA) ? "div.pesquisaPaginas" : "div.paginas";
}

/** Traz a próxima página de resultados para o fim da lista. Devolve se acrescentou algo. */
export async function carregarProxima(doc: Document, enviar: Enviar, usarBase: () => void, win: Window): Promise<boolean> {
  if (!pesquisaTemProxima(doc)) return false;
  const inicio = inicioDaProxima(doc);
  if (inicio === null) return false;
  const tabelaSel = doc.querySelector(TABELA_NOVA) ? TABELA_NOVA : TABELA_ANTIGA;
  const paginasSel = seletorPaginas(doc);
  const paginasAtual = doc.querySelector(paginasSel);
  const carregando = doc.createElement("label");
  carregando.className = "loadRemovePag";
  carregando.textContent = "Carregando...";
  paginasAtual?.append(carregando);
  try {
    const resposta = await enviar({ hdnInicio: String(inicio) });
    const novas = [...resposta.querySelectorAll(tabelaSel)].map(semScripts);
    if (!novas.length) return false;
    let ultima = [...doc.querySelectorAll(tabelaSel)].pop();
    for (const t of novas) {
      ultima?.after(t);
      ultima = t;
    }
    const novaPaginacao = semScriptsOuNulo(resposta.querySelector(paginasSel));
    if (novaPaginacao && paginasAtual) paginasAtual.replaceWith(novaPaginacao);
    marcarVisualizacoes(doc, win, usarBase);
    return true;
  } finally {
    carregando.remove();
  }
}

export function recursoRolagem(c: Contexto): void | (() => void) {
  const { doc, win, config } = c;
  if (!config.rolagemInfinita || config.consultasBloqueadas) return;
  if (!doc.querySelector("#frmPesquisaProtocolo, #seiSearch")) return;
  if (emJanelaAuxiliar(win)) return;
  const seletorForm = doc.querySelector("#seiSearch") ? "#seiSearch" : "#frmPesquisaProtocolo";
  const enviar = criarEnvio(doc, win, seletorForm);
  const jaPedidas = new Set<number>();
  let emCurso = false;
  const aoRolar = async (ev: Event) => {
    const alvo = ev.target as Element | Document;
    const el = alvo === doc ? doc.documentElement : (alvo as HTMLElement);
    const rolou = alvo === doc ? win.scrollY + win.innerHeight >= doc.documentElement.scrollHeight - MARGEM_PX : el.scrollTop + el.clientHeight >= el.scrollHeight - MARGEM_PX;
    if (!rolou || emCurso) return;
    const inicio = inicioDaProxima(doc);
    if (inicio === null || jaPedidas.has(inicio)) return;
    jaPedidas.add(inicio);
    emCurso = true;
    try {
      await carregarProxima(doc, enviar, c.usarBase, win);
    } catch (e) {
      jaPedidas.delete(inicio);
      console.warn("[SEI Pro] rolagem infinita:", e);
    } finally {
      emCurso = false;
    }
  };
  // No SEI 4/5 quem rola é o #divInfraAreaTelaD (a janela fica parada); no SEI 3, a janela. `scroll` não borbulha: captura.
  doc.addEventListener("scroll", aoRolar, true);
  return () => doc.removeEventListener("scroll", aoRolar, true);
}
