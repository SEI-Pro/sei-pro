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

/** As tags de uma unidade como este editor as gravou, com a hora (ms) da gravacao. */
interface Gravada {
  tags: Array<{ name: string; value: string }>;
  em: number;
}

interface Estado {
  dados: DadosProcessoLegado | null;
  esperando: Array<(d: DadosProcessoLegado) => void>;
  /** Sobreposicao das Observacoes gravadas por este editor, por unidade: o cache do `processo/` pode estar velho. */
  gravadas: Map<string, Gravada>;
}

const estados = new WeakMap<object, Estado>();
function estadoDe(win: Window): Estado {
  let e = estados.get(win);
  if (!e) {
    e = { dados: null, esperando: [], gravadas: new Map() };
    estados.set(win, e);
  }
  return e;
}

/** Poe as tags gravadas da unidade em `propProcesso` (cria a entrada da unidade e a lista, se faltarem). */
function poerTags(prop: DadosProcessoLegado["propProcesso"], unidade: string, g: Gravada): void {
  const lista = prop.txaTagsObservacoes ?? [];
  const entrada = lista.find((t) => t.unidade === unidade);
  const tags = g.tags.map((t) => ({ ...t }));
  if (entrada) entrada.tags = tags;
  else lista.push({ unidade, tags });
  prop.txaTagsObservacoes = lista;
}

/** Poe nos dados as tags gravadas por este editor, a menos que o cache entregue seja mais novo que a gravacao. */
function sobrepor(dados: DadosProcessoLegado, gravadas: Map<string, Gravada>): void {
  const emCache = dados.seiPro?.emCache;
  for (const [unidade, g] of gravadas) {
    if (emCache !== undefined && emCache > g.em) continue; // a entrega leu o SEI depois da gravacao
    poerTags(dados.propProcesso, unidade, g);
  }
}

/**
 * Registra as tags da unidade como ficaram no SEI depois de uma gravacao ok: atualiza `window.dadosProcessoPro` na hora
 * e guarda a sobreposicao para as proximas entregas (que podem vir do cache velho do `processo/`).
 * O carimbo `em` do cache chega pela entrega (`seiPro.emCache`); sem ele a sobreposicao vale pela vida da janela.
 */
export function registrarGravacao(win: Window, unidade: string, tags: Array<{ name: string; value: string }>, em = Date.now()): void {
  const estado = estadoDe(win);
  const g: Gravada = { tags: tags.map((t) => ({ ...t })), em };
  estado.gravadas.set(unidade, g);
  const w = win as unknown as { dadosProcessoPro?: DadosProcessoLegado };
  if (w.dadosProcessoPro?.propProcesso) poerTags(w.dadosProcessoPro.propProcesso, unidade, g);
  if (estado.dados?.propProcesso && estado.dados !== w.dadosProcessoPro) poerTags(estado.dados.propProcesso, unidade, g);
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
    sobrepor(msg.dados, estado.gravadas);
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
