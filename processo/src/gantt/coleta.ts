/**
 * A coleta do histórico completo do processo, por clique (spec 8.2): quem pede (o Gantt, o gancho do Bloco Interno)
 * chama `obterHistorico`. Dentro de 30 minutos da última coleta o resultado vem do cache, sem rede; fora disso (ou com
 * `forcar`) a coleta roda aproveitando o cache como base (atualização incremental do núcleo: só a primeira página
 * quando nada mudou). Processo sigiloso nunca coleta nem guarda.
 */

import type { Andamento, HistoricoColetado, OpcoesColeta } from "@nucleo/dominio/historico";
import { blocosDoHistorico } from "@nucleo/dominio/painelProcesso";
import type { NomesDeBlocos } from "../blocoInterno/nomes";
import { type DadoBlocoInterno, type HistoricoGuardado, historicoVale } from "../modelo/dados";
import type { LojaProcesso } from "../modelo/loja";

export type ColetorHistorico = (o: OpcoesColeta) => Promise<HistoricoColetado>;

/** O que a coleta precisa do contexto do processo (o `ContextoProcesso` serve; os testes montam um mínimo). */
export interface ContextoColeta {
  loja: LojaProcesso;
  sigiloso: boolean;
  unidade: { sigla: string };
  agora(): Date;
  coletarHistorico: ColetorHistorico;
  nomesDeBlocos?: Pick<NomesDeBlocos, "ler">;
}

export interface PedidoHistorico {
  sinal?: AbortSignal;
  /** Páginas já lidas e total (“página 7 de 34”). */
  aoProgresso?: (feito: number, total: number) => void;
  /** Coleta mesmo que o cache ainda valha (botão “Atualizar”). */
  forcar?: boolean;
}

export interface HistoricoPronto {
  andamentos: Andamento[];
  /** Quando foi coletado ou conferido (ms). */
  coletadoEm: number;
  /** De onde veio agora: do cache (sem rede) ou de uma coleta. */
  origem: "cache" | "rede";
  /** A coleta só conferiu a primeira página e aproveitou o resto. */
  aproveitouCache?: boolean;
}

export class ProcessoSigilosoErro extends Error {
  readonly codigo = "PROCESSO_SIGILOSO";
  constructor() {
    super("Processo sigiloso: o histórico completo não é coletado.");
  }
}

/** A fatia do painel Bloco Interno, que redesenha sozinho. */
/** `nomes` traz os números já vistos na lista de blocos internos (descrição possivelmente vazia). */
export function publicarBlocos(
  ctx: Pick<ContextoColeta, "loja" | "unidade" | "agora">,
  numeros: string[],
  completo: boolean,
  coletadoEm: number,
  nomes: Record<string, string>,
  listaConferida = false,
): void {
  const blocos = numeros.map((numero) => {
    if (!(numero in nomes)) return { numero, foraDaLista: true };
    return nomes[numero] ? { numero, nome: nomes[numero] } : { numero };
  });
  ctx.loja.definir<DadoBlocoInterno>("blocoInterno", {
    estado: "pronto",
    dado: { unidade: ctx.unidade.sigla, blocos, completo, coletadoEm, ...(listaConferida ? { listaConferida } : {}) },
    em: ctx.agora().getTime(),
  });
}

/** Os blocos de um histórico inteiro, com os nomes já guardados (nunca consulta a lista). */
export async function publicarDoHistorico(
  ctx: Pick<ContextoColeta, "loja" | "unidade" | "agora" | "nomesDeBlocos">,
  h: HistoricoGuardado,
): Promise<void> {
  const numeros = blocosDoHistorico(h.andamentos, ctx.unidade.sigla).map((b) => b.numero);
  // A conferência feita para esta mesma coleta continua valendo (reabrir o processo não a desfaz).
  const antes = await ctx.loja.lerGuardada<DadoBlocoInterno>("blocoInterno");
  const conferida = antes?.listaConferida && antes.coletadoEm === h.coletadoEm && antes.unidade === ctx.unidade.sigla;
  publicarBlocos(ctx, numeros, true, h.coletadoEm, (await ctx.nomesDeBlocos?.ler()) ?? {}, conferida);
}

/** Uma consulta do bloco, ainda válida e feita DEPOIS do histórico guardado (a parcial não o substitui no cache). */
export async function resultadoMaisNovo(
  ctx: Pick<ContextoColeta, "loja" | "unidade" | "agora">,
  que: number,
): Promise<DadoBlocoInterno | null> {
  const d = await ctx.loja.lerGuardada<DadoBlocoInterno>("blocoInterno");
  return d?.blocos && d.unidade === ctx.unidade.sigla && d.coletadoEm > que && historicoVale(d.coletadoEm, ctx.agora().getTime())
    ? d
    : null;
}

/** Publica o histórico, a menos que haja uma consulta do bloco mais nova que ele: então fica ela. */
async function publicarOMaisNovo(ctx: ContextoColeta, h: HistoricoGuardado): Promise<void> {
  const d = await resultadoMaisNovo(ctx, h.coletadoEm);
  if (d) ctx.loja.definir<DadoBlocoInterno>("blocoInterno", { estado: "pronto", dado: d, em: ctx.agora().getTime() });
  else await publicarDoHistorico(ctx, h);
}

/** O histórico guardado, e se ainda vale (30 min). Sem rede. */
export async function historicoGuardado(
  ctx: Pick<ContextoColeta, "loja" | "agora" | "sigiloso">,
): Promise<{ historico: HistoricoGuardado; vale: boolean } | null> {
  if (ctx.sigiloso) return null;
  const h = await ctx.loja.lerHistorico();
  return h ? { historico: h, vale: historicoVale(h.coletadoEm, ctx.agora().getTime()) } : null;
}

/** Ao abrir o processo: se o histórico completo ainda vale no cache, o Bloco Interno aparece sem pedir nada ao SEI. */
export async function restaurarBlocoInterno(ctx: ContextoColeta): Promise<boolean> {
  const g = await historicoGuardado(ctx);
  if (!g?.vale) return false;
  await publicarOMaisNovo(ctx, g.historico);
  return true;
}

export async function obterHistorico(ctx: ContextoColeta, pedido: PedidoHistorico = {}): Promise<HistoricoPronto> {
  if (ctx.sigiloso) throw new ProcessoSigilosoErro();
  const g = await historicoGuardado(ctx);
  if (g?.vale && !pedido.forcar) {
    await publicarOMaisNovo(ctx, g.historico);
    return { andamentos: g.historico.andamentos, coletadoEm: g.historico.coletadoEm, origem: "cache" };
  }
  const base = g?.historico;
  const r = await ctx.coletarHistorico({
    ...(pedido.sinal ? { sinal: pedido.sinal } : {}),
    ...(pedido.aoProgresso ? { aoProgresso: pedido.aoProgresso } : {}),
    cache: base ? { hash: base.hash, total: base.total, andamentos: base.andamentos } : null,
  });
  if (!r.completo) throw new Error("O histórico veio incompleto.");
  const novo: HistoricoGuardado = { coletadoEm: ctx.agora().getTime(), hash: r.hash, total: r.total, andamentos: r.andamentos };
  await ctx.loja.guardarHistorico(novo);
  await publicarDoHistorico(ctx, novo);
  return { andamentos: r.andamentos, coletadoEm: novo.coletadoEm, origem: "rede", aproveitouCache: r.aproveitouCache };
}
