/**
 * Envia a fila de arquivos para UM processo, um arquivo de cada vez, pelo núcleo (`receberDocumentoExterno`). Falha de
 * um arquivo não para os outros; sessão caída ou envio cancelado param a fila e marcam o restante como cancelado.
 * Não conhece a tela: o andamento volta pelos callbacks.
 */
import type { Arvore } from "@nucleo/dominio/arvore";
import {
  type OpcoesDocumentoExterno,
  type PedidoDocumentoExterno,
  type ResultadoExterno,
  receberDocumentoExterno,
  type SerieExterna,
} from "@nucleo/dominio/documentoExterno";
import type { Sei } from "@nucleo/sei";
import { ErroSei } from "@nucleo/sessao/erros";
import type { Fila, ItemFila } from "../modelo/fila";
import type { ResultadoProcesso } from "../modelo/resumo";

export type Receptor = (sei: Sei, arv: Arvore, pedido: PedidoDocumentoExterno, op: { aplicar: boolean }) => Promise<ResultadoExterno>;

export interface CallbacksEnvio {
  /** O estado ou o progresso do item mudou (a janela redesenha a linha). */
  aoMudar(item: ItemFila): void;
  /** O nome do arquivo não define o tipo: o usuário escolhe (ou `null` desiste deste arquivo). */
  perguntarTipo(item: ItemFila, series: SerieExterna[]): Promise<string | null>;
}

export interface PedidoDeEnvio {
  sei: Sei;
  arvore: Arvore;
  fila: Fila;
  opcoes: OpcoesDocumentoExterno;
  callbacks: CallbacksEnvio;
  sinal?: AbortSignal;
  /** Para os testes. */
  receber?: Receptor;
}

/** Erro que torna inútil tentar os próximos arquivos. */
export function paraTudo(e: unknown): boolean {
  return e instanceof ErroSei && (e.codigo === "SEI_SESSAO_EXPIRADA" || e.codigo === "CANCELADO");
}

function mensagemDe(e: unknown): string {
  return e instanceof Error && e.message ? e.message : "Falha desconhecida no envio.";
}

export async function enviarParaProcesso(p: PedidoDeEnvio): Promise<ResultadoProcesso> {
  const receber = p.receber ?? receberDocumentoExterno;
  let parar = false;
  for (const item of [...p.fila.itens]) {
    if (item.estado !== "espera") continue;
    if (parar || p.sinal?.aborted) {
      item.estado = "cancelado";
      item.mensagem = "Envio interrompido.";
      p.callbacks.aoMudar(item);
      continue;
    }
    item.estado = "enviando";
    item.progresso = 0;
    item.mensagem = undefined;
    p.callbacks.aoMudar(item);
    try {
      const r = await receber(
        p.sei,
        p.arvore,
        {
          arquivo: item.arquivo,
          nome: item.arquivo.name,
          dataDoArquivo: item.arquivo.lastModified ? new Date(item.arquivo.lastModified) : undefined,
          tipoId: item.tipoId,
          opcoes: p.opcoes,
          escolherTipo: async (series) => {
            const id = await p.callbacks.perguntarTipo(item, series);
            if (id) item.tipoId = id;
            return id;
          },
          aoProgredir: (feito, total) => {
            item.progresso = total > 0 ? feito / total : 0;
            p.callbacks.aoMudar(item);
          },
        },
        { aplicar: true },
      );
      item.estado = r.cancelado ? "cancelado" : "ok";
      item.progresso = r.cancelado ? 0 : 1;
      item.mensagem = r.resumo;
    } catch (e) {
      item.estado = e instanceof ErroSei && e.codigo === "SEI_RESULTADO_INCERTO" ? "incerto" : "erro";
      item.mensagem = mensagemDe(e);
      if (paraTudo(e) || p.sinal?.aborted) parar = true;
    }
    p.callbacks.aoMudar(item);
  }
  return {
    processo: p.arvore.protocolo,
    arquivos: p.fila.itens.map((i) => ({ nome: i.arquivo.name, estado: i.estado, mensagem: i.mensagem })),
  };
}
