/**
 * A consulta do painel Bloco Interno, só por clique: lê o histórico até achar um bloco em que o processo está e, se não
 * conhecer o nome, faz uma consulta à lista de blocos. Leitura interrompida nunca vira histórico completo guardado.
 */
import { blocosDoHistorico } from "@nucleo/dominio/painelProcesso";
import {
  type ContextoColeta,
  historicoGuardado,
  obterHistorico,
  ProcessoSigilosoErro,
  publicarBlocos,
  publicarDoHistorico,
  resultadoMaisNovo,
} from "../gantt/coleta";
import type { DadoBlocoInterno } from "../modelo/dados";
import type { NomesDeBlocos } from "./nomes";

export type ContextoBloco = ContextoColeta & { nomesDeBlocos: NomesDeBlocos };

export interface PedidoBloco {
  /** "Ver todos": o histórico inteiro. */
  todos?: boolean;
  /** "Atualizar": consulta mesmo com resultado ainda válido. */
  atualizar?: boolean;
  aoProgresso?: (feito: number, total: number) => void;
}

/** Publica a fatia `blocoInterno`; lança quando não dá para afirmar nada. */
export async function consultarBlocoInterno(ctx: ContextoBloco, o: PedidoBloco = {}): Promise<void> {
  if (ctx.sigiloso) throw new ProcessoSigilosoErro();
  const progresso = o.aoProgresso ? { aoProgresso: o.aoProgresso } : {};
  const g = await historicoGuardado(ctx);
  const sigla = ctx.unidade.sigla;

  if (g?.vale && !o.atualizar && !(await resultadoMaisNovo(ctx, g.historico.coletadoEm))) {
    await publicarDoHistorico(ctx, g.historico);
  } else if (o.todos) {
    await obterHistorico(ctx, { forcar: true, ...progresso });
  } else {
    const base = g?.historico;
    const r = await ctx.coletarHistorico({
      ...progresso,
      cache: base ? { hash: base.hash, total: base.total, andamentos: base.andamentos } : null,
      pararQuando: (lidos) => blocosDoHistorico(lidos, sigla).length > 0,
    });
    const blocos = blocosDoHistorico(r.andamentos, sigla).map((b) => b.numero);
    const agora = ctx.agora().getTime();
    if (r.completo) await ctx.loja.guardarHistorico({ coletadoEm: agora, hash: r.hash, total: r.total, andamentos: r.andamentos });
    else if (!blocos.length) throw new Error("O histórico veio incompleto.");
    publicarBlocos(ctx, r.completo ? blocos : blocos.slice(0, 1), r.completo, agora, await ctx.nomesDeBlocos.ler());
  }
  await completarNomes(ctx);
}

/** Uma consulta à lista, só se algum bloco mostrado não tem nome. Falha não é erro do painel. */
async function completarNomes(ctx: ContextoBloco): Promise<void> {
  const d = ctx.loja.ler<DadoBlocoInterno>("blocoInterno").dado;
  if (!d?.blocos.some((b) => !b.nome)) return;
  try {
    const nomes = await ctx.nomesDeBlocos.consultar();
    // Enquanto a lista vinha, a fatia pode ter mudado (“Ver todos”, Gantt): os nomes vão sobre a atual.
    const atual = ctx.loja.ler<DadoBlocoInterno>("blocoInterno").dado ?? d;
    publicarBlocos(
      ctx,
      atual.blocos.map((b) => b.numero),
      atual.completo,
      atual.coletadoEm,
      nomes,
    );
  } catch {
    // fica o número
  }
}
