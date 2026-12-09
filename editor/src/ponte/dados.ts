/**
 * Lado ISOLADO da entrega dos dados do processo ao editor: le o cache (`chrome.storage`) e a arvore de origem
 * (DOM da janela que abriu o editor) e entrega ao mundo da pagina por `postMessage`. Nenhuma requisicao ao SEI.
 */
import type { Area } from "@comum/armazenamento/area";
import { lerCache } from "../dados/cache";
import { paraLegado } from "../dados/converter";
import { CAMPO_MENSAGEM, type Entrega } from "../dados/mensagens";
import { chaveDoProcesso, lerOrigem, siglaDaJanela, usuarioDaJanela } from "../dados/origem";
import type { CacheDoEditor, DadosProcessoLegado } from "../dados/tipos";

/** `id_procedimento` da URL do editor; `null` nas telas de texto padrao e de modelo. */
function idDoProcedimento(win: Window): string | null {
  try {
    return new URL(String(win.location?.href ?? "")).searchParams.get("id_procedimento") || null;
  } catch {
    return null;
  }
}

/** Usuarios `{name,value}` do `optionsPro.arrayListUsersSEI` do localStorage; JSON invalido ou fora do formato = lista vazia. */
function usuariosDaLista(win: Window): Array<{ name: string; value: string }> {
  try {
    const lista = (JSON.parse(win.localStorage.getItem("optionsPro") ?? "") as { arrayListUsersSEI?: unknown } | null)?.arrayListUsersSEI;
    if (!Array.isArray(lista)) return [];
    return lista.filter((u): u is { name: string; value: string } => typeof u?.name === "string" && typeof u?.value === "string");
  } catch {
    return [];
  }
}

/**
 * Responde a cada pedido da pagina e reentrega a cada mudanca da chave do processo no storage.
 * Sem login nao ha chave: nao le o storage e entrega so o que a origem traz. Devolve a funcao que desliga tudo.
 */
export function ligarFonteDeDados(win: Window, area: Area): () => void {
  let sequencia = 0;
  const chaveAtual = (): string | null => {
    const id = idDoProcedimento(win);
    const u = usuarioDaJanela(win);
    return id && u?.login ? chaveDoProcesso(win.location.host, u.login, id) : null;
  };

  async function entregar(): Promise<void> {
    const minha = ++sequencia;
    const id = idDoProcedimento(win);
    if (!id) return;
    const origem = lerOrigem(win, id);
    const chave = chaveAtual();
    const cache: CacheDoEditor | null = chave ? await lerCache(area, chave) : null;
    if (minha !== sequencia) return; // uma entrega mais nova ja saiu
    const dados: DadosProcessoLegado | null = paraLegado({
      idProcedimento: id,
      cache,
      origem,
      usuarios: usuariosDaLista(win),
      siglaDaJanela: siglaDaJanela(win.document),
      unidadeAtual: usuarioDaJanela(win)?.unidade ?? "",
    });
    if (!dados) return;
    const msg: Entrega<DadosProcessoLegado> = { [CAMPO_MENSAGEM]: "dados", dados };
    win.postMessage(msg, win.location.origin);
  }
  const entregarSemFalhar = (): void => {
    entregar().catch((e) => console.warn("[SEIPro] dados do processo para o editor:", e));
  };

  const ouvinte = (ev: MessageEvent): void => {
    if (ev.source !== win || ev.origin !== win.location.origin) return;
    if ((ev.data as { [CAMPO_MENSAGEM]?: unknown } | null)?.[CAMPO_MENSAGEM] !== "pedir") return;
    entregarSemFalhar();
  };
  win.addEventListener("message", ouvinte);
  const parar = area.aoMudar((m) => {
    const chave = chaveAtual();
    if (chave && chave in m) entregarSemFalhar();
  });
  return () => {
    win.removeEventListener("message", ouvinte);
    parar();
  };
}
