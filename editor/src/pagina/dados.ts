/**
 * Lado do MUNDO DA PAGINA da entrega dos dados do processo ao editor. Pede ao lado isolado (`ponte/dados.ts`), grava
 * `window.dadosProcessoPro` a cada entrega, acerta o titulo da aba e roda a minuta automatica na primeira.
 */
import { CAMPO_MENSAGEM, type Pedido } from "../dados/mensagens";
import type { DadosProcessoLegado } from "../dados/tipos";
import { tituloDoEditor } from "../dados/titulo";
import type { Contexto } from "../recursos/tipos";

/** Aviso quando nenhuma entrega chega no prazo (o legado saia calado). */
export const SEM_DADOS = "Os dados do processo não estão disponíveis nesta janela.";

/** Aviso quando o editor foi aberto fora do processo (Controle, Pesquisa, bloco etc.): nao ha arvore para listar documentos. */
export const SEM_ORIGEM = "Abra o editor a partir do processo para listar os documentos.";

interface Estado {
  dados: DadosProcessoLegado | null;
  esperando: Array<(d: DadosProcessoLegado) => void>;
}

const estados = new WeakMap<object, Estado>();
function estadoDe(win: Window): Estado {
  let e = estados.get(win);
  if (!e) {
    e = { dados: null, esperando: [] };
    estados.set(win, e);
  }
  return e;
}

/** Pede ao lado isolado que entregue os dados de novo (depois de gravar ou de carregar pastas). */
export function pedirDados(win: Window): void {
  const msg: Pedido = { [CAMPO_MENSAGEM]: "pedir" };
  win.postMessage(msg, win.location.origin);
}

/** Os dados do processo: de imediato se ja houve entrega; senao na primeira que chegar. `null` se nenhuma vier no prazo. */
export function dadosDoProcesso(win: Window, prazoMs = 9000): Promise<DadosProcessoLegado | null> {
  const e = estadoDe(win);
  if (e.dados) return Promise.resolve(e.dados);
  return new Promise((resolver) => {
    const espera = (d: DadosProcessoLegado): void => {
      clearTimeout(timer);
      resolver(d);
    };
    const timer = setTimeout(() => {
      const i = e.esperando.indexOf(espera);
      if (i >= 0) e.esperando.splice(i, 1);
      resolver(null);
    }, prazoMs);
    e.esperando.push(espera);
  });
}

/** A proxima entrega de dados (a primeira que chegar depois desta chamada), ou `null` se nenhuma vier no prazo. */
export function proximaEntrega(win: Window, prazoMs = 9000): Promise<DadosProcessoLegado | null> {
  const e = estadoDe(win);
  return new Promise((resolver) => {
    const espera = (d: DadosProcessoLegado): void => {
      clearTimeout(timer);
      resolver(d);
    };
    const timer = setTimeout(() => {
      const i = e.esperando.indexOf(espera);
      if (i >= 0) e.esperando.splice(i, 1);
      resolver(null);
    }, prazoMs);
    e.esperando.push(espera);
  });
}

/** Liga o receptor das entregas e faz o primeiro pedido. Devolve a funcao que desliga o receptor. */
export function receberDados(c: Contexto): () => void {
  const win = c.win;
  const estado = estadoDe(win);
  const w = win as unknown as { dadosProcessoPro?: DadosProcessoLegado; insertAutomaticMinutaWatermark?: () => void };
  const tituloOriginal = c.doc.title; // as entregas seguintes partem dele, senao o prefixo se repetiria

  const aplicarTitulo = (): void => {
    const p = estado.dados?.propProcesso;
    if (!p) return;
    const novo = tituloDoEditor(tituloOriginal, p.txtDescricao, p.txtProtocoloExibir ?? p.hdnProtocoloFormatado ?? "");
    if (novo !== null) c.doc.title = novo;
  };

  const aoReceber = (ev: MessageEvent): void => {
    if (ev.source !== win || ev.origin !== win.location.origin) return;
    const msg = ev.data as { [CAMPO_MENSAGEM]?: unknown; dados?: DadosProcessoLegado } | null;
    if (msg?.[CAMPO_MENSAGEM] !== "dados" || !msg.dados) return;
    const primeira = estado.dados === null;
    estado.dados = msg.dados;
    w.dadosProcessoPro = msg.dados;
    for (const f of estado.esperando.splice(0)) f(msg.dados);
    if (primeira) {
      // a minuta le o titulo original do documento: o titulo novo so entra depois dela. O editor pode ainda nao estar
      // pronto, entao espera por ele.
      c.adaptador
        .waitReady(20000)
        .then(
          () => {
            try {
              w.insertAutomaticMinutaWatermark?.();
            } catch (e) {
              console.warn("[SEIPro] minuta automatica falhou:", e);
            }
          },
          () => {},
        )
        .then(aplicarTitulo);
    } else aplicarTitulo();
  };
  win.addEventListener("message", aoReceber);
  pedirDados(win);
  return () => win.removeEventListener("message", aoReceber);
}
