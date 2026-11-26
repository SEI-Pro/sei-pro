/** O que cada fatia da loja guarda. Tipos só; os valores vêm das leituras do núcleo (`pagina/leituras.ts`). */
import type { AcompanhamentoProcesso, AnotacaoProcesso, AtribuicaoDaPagina, MarcadorDoPainel } from "@nucleo/dominio/painelProcesso";
import type { Andamento } from "@nucleo/dominio/historico";
import type { MetadadosProcesso } from "@nucleo/dominio/processo";

/** O painel não tem como ler: a barra do processo não oferece a ação (processo fechado na unidade) ou as consultas extras estão desligadas. */
export type Leitura<T> = { disponivel: true; valor: T } | { disponivel: false; motivo: "acao" | "consultas" };

export type DadoProcesso = Leitura<MetadadosProcesso>;
export type DadoAnotacao = Leitura<AnotacaoProcesso | null>;
export type DadoAcompanhamento = Leitura<AcompanhamentoProcesso | null>;

export interface DadoMarcador {
  itens: MarcadorDoPainel[];
  /** Há como adicionar, alterar e remover (a barra oferece "Gerenciar Marcador"). */
  editavel: boolean;
}

export type DadoAtribuicao = AtribuicaoDaPagina & { editavel: boolean };

export interface BlocoDoProcesso {
  numero: string;
  /** Descrição do bloco, quando conhecida. */
  nome?: string;
  /** O número não foi visto na lista de blocos internos: o histórico não distingue bloco de reunião de bloco interno. */
  foraDaLista?: boolean;
}

export interface DadoBlocoInterno {
  /** Sigla da unidade consultada: o cache é por usuário e processo, e o bloco de uma unidade não vale em outra. */
  unidade: string;
  /** Blocos em que o processo está, o mais recente primeiro. */
  blocos: BlocoDoProcesso[];
  /** O histórico inteiro foi lido: só então a lista é toda, e vazia quer dizer "nenhum". */
  completo: boolean;
  /** A lista de blocos internos foi consultada: só então se pode dizer que um número não está nela. */
  listaConferida?: boolean;
  /** Quando foi consultado (ms); 0 = nunca. Vale por 30 minutos. */
  coletadoEm: number;
}

export const textoDoBloco = (b: BlocoDoProcesso): string => (b.nome ? `${b.numero} · ${b.nome}` : `Bloco ${b.numero}`);

/** O histórico completo vale por 30 minutos depois da coleta (spec 8.2). */
export const VALIDADE_HISTORICO_MS = 30 * 60 * 1000;

export const historicoVale = (coletadoEm: number, agora: number): boolean => coletadoEm > 0 && agora - coletadoEm < VALIDADE_HISTORICO_MS;

/**
 * O histórico completo guardado de um processo: o que o Gantt, os cards e o Bloco Interno leem. Vale `VALIDADE_HISTORICO_MS`
 * depois de `coletadoEm`; vencido, ainda serve de base para a coleta incremental (hash + total), nunca de resposta.
 */
export interface HistoricoGuardado {
  /** Quando foi coletado ou conferido pela última vez (ms). */
  coletadoEm: number;
  hash: string;
  total: number;
  /** Do mais recente para o mais antigo (a ordem do SEI). */
  andamentos: Andamento[];
}
