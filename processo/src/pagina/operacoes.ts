/**
 * As escritas e as listas dos modais, sobre as funções do núcleo. Toda escrita vai pela fila do processo
 * (`loja.enfileirar`), com `aplicar: true` e a prova de sucesso que o núcleo exige: se o SEI não confirmar, a
 * função lança e o modal mostra a mensagem do SEI, mantendo o valor anterior.
 */

import { atribuirProcesso, definirAcompanhamento, definirAnotacao, definirMarcador } from "@nucleo/dominio/acoesProcesso";
import type { Arvore } from "@nucleo/dominio/arvore";
import type { OpcoesEscrita, ResultadoEscrita } from "@nucleo/dominio/escrita";
import {
  type AcompanhamentoProcesso,
  type FormularioDoProcesso,
  lerAcompanhamento,
  lerAnotacao,
  lerFormularioDoProcesso,
  lerOpcoesAcompanhamento,
  lerOpcoesAtribuicao,
  lerOpcoesMarcador,
  type OpcaoLista,
} from "@nucleo/dominio/painelProcesso";
import { type CriteriosInteressado, type PaginaDeProcessos, pesquisarProcessosDoInteressado } from "@nucleo/dominio/pesquisa";
import { type AlteracaoProcesso, alterarProcesso } from "@nucleo/dominio/processo";
import type { Sei } from "@nucleo/sei";
import type { LojaProcesso } from "../modelo/loja";
import { alternarItem } from "../modelo/texto";
import { gravarOpcao } from "./opcoes";

export interface Operacoes {
  atribuir(usuario: string | null): Promise<ResultadoEscrita>;
  anotar(a: { texto: string; prioridade: boolean }): Promise<ResultadoEscrita>;
  /**
   * Marca/desmarca o item `i` da checklist LENDO a anotação dentro da fila de gravações: dois cliques seguidos não
   * se atropelam (o segundo parte do que o primeiro gravou, não do que estava na tela).
   */
  alternarItemDaAnotacao(i: number): Promise<ResultadoEscrita>;
  alternarPrioridadeDaAnotacao(): Promise<ResultadoEscrita>;
  acompanhar(a: { grupo?: string; observacao?: string }): Promise<ResultadoEscrita>;
  /** `marcador` é o NOME do marcador (o núcleo compara por nome para saber se o processo já o tem). */
  marcar(m: { marcador: string; texto?: string }): Promise<ResultadoEscrita>;
  desmarcar(marcador: string): Promise<ResultadoEscrita>;
  alterarProcesso(a: AlteracaoProcesso): Promise<ResultadoEscrita>;
  opcoesAtribuicao(): Promise<{ opcoes: OpcaoLista[]; atual?: string }>;
  opcoesMarcador(): Promise<OpcaoLista[]>;
  opcoesAcompanhamento(): Promise<{ grupos: OpcaoLista[]; atual?: string }>;
  /** O acompanhamento especial atual do processo (1 leitura, por ação do usuário), ou `null` se não há. */
  lerAcompanhamento(): Promise<AcompanhamentoProcesso | null>;
  formularioDoProcesso(): Promise<FormularioDoProcesso>;
  /** Processos em que um contato é interessado (a pesquisa do SEI: só os que o usuário pode ver). Só leitura; fora da fila. */
  processosDoInteressado(c: CriteriosInteressado, sinal?: AbortSignal): Promise<PaginaDeProcessos>;
}

/** Para o editor: a lista de usuários atribuíveis vai para o `optionsPro` do localStorage (`arrayListUsersSEI`), como no legado. */
export interface ExtrasDeOperacoes {
  armazenamento?: Pick<Storage, "getItem" | "setItem">;
  /** Troca a leitura do núcleo (testes). */
  lerAtribuicao?: typeof lerOpcoesAtribuicao;
}

export function operacoesDe(sei: Sei, arv: Arvore, loja: LojaProcesso, extras: ExtrasDeOperacoes = {}): Operacoes {
  const ref = arv.protocolo;
  const gravar = <R>(fn: (op: OpcoesEscrita) => Promise<R>): Promise<R> => loja.enfileirar(() => fn({ aplicar: true }));
  return {
    atribuir: (usuario) => gravar((op) => atribuirProcesso(sei, ref, usuario, op)),
    anotar: (a) => gravar((op) => definirAnotacao(sei, ref, a, op)),
    alternarItemDaAnotacao: (i) =>
      gravar(async (op) => {
        const atual = await lerAnotacao(sei.http, arv);
        return definirAnotacao(sei, ref, { texto: alternarItem(atual?.texto ?? "", i), prioridade: atual?.prioridade ?? false }, op);
      }),
    alternarPrioridadeDaAnotacao: () =>
      gravar(async (op) => {
        const atual = await lerAnotacao(sei.http, arv);
        if (!atual) return { alvo: ref, mudancas: [], aplicado: false, resumo: "Não há anotação." };
        return definirAnotacao(sei, ref, { texto: atual.texto, prioridade: !atual.prioridade }, op);
      }),
    acompanhar: (a) => gravar((op) => definirAcompanhamento(sei, ref, a, op)),
    marcar: (m) => gravar((op) => definirMarcador(sei, ref, m, op)),
    desmarcar: (marcador) => gravar((op) => definirMarcador(sei, ref, { marcador, remover: true }, op)),
    alterarProcesso: (a) => gravar((op) => alterarProcesso(sei, ref, a, op)),
    opcoesAtribuicao: async () => {
      const r = await (extras.lerAtribuicao ?? lerOpcoesAtribuicao)(sei.http, arv);
      if (extras.armazenamento && r.opcoes.length) {
        try {
          gravarOpcao(
            extras.armazenamento,
            "arrayListUsersSEI",
            r.opcoes.map((o) => ({ name: o.texto, value: o.valor })),
          );
        } catch {
          // sem localStorage: a lista do editor só não é renovada
        }
      }
      return r;
    },
    opcoesMarcador: () => lerOpcoesMarcador(sei.http, arv),
    opcoesAcompanhamento: () => lerOpcoesAcompanhamento(sei.http, arv),
    lerAcompanhamento: () => lerAcompanhamento(sei.http, arv),
    formularioDoProcesso: () => lerFormularioDoProcesso(sei, arv),
    processosDoInteressado: (c, sinal) => pesquisarProcessosDoInteressado(sei, c, sinal),
  };
}
