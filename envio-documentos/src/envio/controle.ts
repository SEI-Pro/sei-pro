/**
 * Envia a mesma fila de arquivos para vários processos marcados no Controle de Processos, um por vez. Cada processo
 * abre pelo link da própria linha (`abrirArvoreDoLink`, como o clique do usuário). A falha de um processo não para os
 * outros; sessão caída ou envio cancelado param a fila e deixam os restantes sem tentar.
 */
import type { Arvore } from "@nucleo/dominio/arvore";
import type { OpcoesDocumentoExterno } from "@nucleo/dominio/documentoExterno";
import { abrirArvoreDoLink } from "@nucleo/dominio/documentoExterno";
import type { Sei } from "@nucleo/sei";
import type { Fila } from "../modelo/fila";
import type { ResultadoProcesso } from "../modelo/resumo";
import { type CallbacksEnvio, enviarParaProcesso, paraTudo, type Receptor } from "./executor";

export interface ProcessoDoControle {
  /** Número do processo, como a linha mostra. */
  numero: string;
  /** `href` assinado do link da linha (`procedimento_trabalhar`). */
  link: string;
  /** Motivo de não enviar neste processo (sigiloso): o link não é aberto. */
  recusa?: string;
  /** Aviso mostrado na confirmação (ex.: o envio anterior ficou incerto). */
  aviso?: string;
}

export interface CallbacksControle extends CallbacksEnvio {
  aoIniciarProcesso(p: ProcessoDoControle, posicao: number, total: number): void;
  aoTerminarProcesso(p: ProcessoDoControle, r: ResultadoProcesso): void;
}

export interface PedidoParaProcessos {
  sei: Sei;
  processos: readonly ProcessoDoControle[];
  fila: Fila;
  opcoes: OpcoesDocumentoExterno;
  callbacks: CallbacksControle;
  sinal?: AbortSignal;
  /** Para os testes. */
  abrir?: (sei: Sei, link: string, sinal?: AbortSignal) => Promise<Arvore>;
  receber?: Receptor;
}

export async function enviarParaProcessos(p: PedidoParaProcessos): Promise<ResultadoProcesso[]> {
  const abrir = p.abrir ?? abrirArvoreDoLink;
  const saida: ResultadoProcesso[] = [];
  let motivoParada: string | null = null;
  for (const [i, proc] of p.processos.entries()) {
    p.callbacks.aoIniciarProcesso(proc, i, p.processos.length);
    let r: ResultadoProcesso;
    if (proc.recusa) {
      r = { processo: proc.numero, arquivos: [], erro: proc.recusa };
    } else if (motivoParada || p.sinal?.aborted) {
      r = { processo: proc.numero, arquivos: [], erro: motivoParada ?? "envio interrompido." };
    } else {
      p.fila.reiniciarTodos();
      try {
        const arvore = await abrir(p.sei, proc.link, p.sinal);
        r = await enviarParaProcesso({
          sei: p.sei,
          arvore,
          fila: p.fila,
          opcoes: p.opcoes,
          callbacks: p.callbacks,
          sinal: p.sinal,
          receber: p.receber,
        });
        r = { ...r, processo: proc.numero };
        // Sessão caída no meio da fila de arquivos: os próximos processos também falhariam.
        if (r.arquivos.some((a) => a.estado === "erro" && /sess[a\u00E3]o/i.test(a.mensagem ?? "")))
          motivoParada = "a sessão do SEI acabou.";
      } catch (e) {
        r = { processo: proc.numero, arquivos: [], erro: e instanceof Error ? e.message : "falha ao abrir o processo." };
        if (paraTudo(e)) motivoParada = r.erro ?? null;
      }
    }
    saida.push(r);
    p.callbacks.aoTerminarProcesso(proc, r);
  }
  return saida;
}
