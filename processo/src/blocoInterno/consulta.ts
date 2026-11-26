/**
 * A consulta do painel Bloco Interno, só por clique: lê o histórico até achar um bloco interno em que o processo está.
 * O histórico usa a mesma frase para bloco de reunião, então só conta como interno o número visto na lista de blocos
 * internos (consultada no máximo uma vez por clique, e só diante de número desconhecido). Leitura interrompida nunca
 * vira histórico completo guardado.
 */
import type { Andamento } from "@nucleo/dominio/historico";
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
  const lista = listaDoClique(ctx.nomesDeBlocos);
  const numerosDe = (andamentos: Andamento[]) => blocosDoHistorico(andamentos, sigla).map((b) => b.numero);

  if (g?.vale && !o.atualizar && !(await resultadoMaisNovo(ctx, g.historico.coletadoEm))) {
    await publicarDoHistorico(ctx, g.historico);
  } else if (o.todos) {
    await obterHistorico(ctx, { forcar: true, ...progresso });
  } else {
    const base = g?.historico;
    await lista.ler();
    const r = await ctx.coletarHistorico({
      ...progresso,
      cache: base ? { hash: base.hash, total: base.total, andamentos: base.andamentos } : null,
      pararQuando: async (lidos) => {
        const numeros = numerosDe(lidos);
        if (numeros.some(lista.conhece)) return true;
        if (!numeros.length) return false;
        await lista.consultar();
        return numeros.some(lista.conhece);
      },
    });
    const numeros = numerosDe(r.andamentos);
    // Interrompida, a leitura mostra até o primeiro bloco interno; sem nenhum, não há o que afirmar.
    const primeiro = numeros.findIndex(lista.conhece);
    const agora = ctx.agora().getTime();
    if (r.completo) await ctx.loja.guardarHistorico({ coletadoEm: agora, hash: r.hash, total: r.total, andamentos: r.andamentos });
    else if (primeiro < 0) throw new Error("O histórico veio incompleto.");
    publicarBlocos(ctx, r.completo ? numeros : numeros.slice(0, primeiro + 1), r.completo, agora, lista.nomes(), lista.conferida());
  }
  await conferirNaLista(ctx, lista);
}

/** Os números vistos na lista de blocos internos: o guardado e, no máximo uma vez por clique, a consulta à lista. */
function listaDoClique(cofre: NomesDeBlocos) {
  let nomes: Record<string, string> = {};
  let conferida = false;
  let pedido: Promise<void> | null = null;
  const ler = async () => {
    nomes = { ...(await cofre.ler()), ...nomes };
  };
  return {
    ler,
    nomes: () => nomes,
    conhece: (numero: string) => numero in nomes,
    conferida: () => conferida,
    consultar(): Promise<void> {
      pedido ??= cofre.consultar().then(
        (novos) => {
          nomes = { ...nomes, ...novos };
          conferida = true;
        },
        () => {}, // sem a lista, o bloco fica como não conferido
      );
      return pedido;
    },
  };
}

/** Consulta a lista se algum bloco mostrado ainda não foi confirmado. Falha não é erro do painel. */
async function conferirNaLista(ctx: ContextoBloco, lista: ReturnType<typeof listaDoClique>): Promise<void> {
  const d = ctx.loja.ler<DadoBlocoInterno>("blocoInterno").dado;
  if (!d?.blocos.some((b) => b.foraDaLista)) return;
  await lista.consultar();
  await lista.ler();
  // Enquanto a lista vinha, a fatia pode ter mudado (“Ver todos”, Gantt): a conferência vai sobre a atual.
  const atual = ctx.loja.ler<DadoBlocoInterno>("blocoInterno").dado ?? d;
  publicarBlocos(
    ctx,
    atual.blocos.map((b) => b.numero),
    atual.completo,
    atual.coletadoEm,
    lista.nomes(),
    lista.conferida() || atual.listaConferida,
  );
}
