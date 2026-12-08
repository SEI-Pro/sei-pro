/**
 * Ponte entre o quadro do Enviar Processo (SEI 3) e o quadro da árvore: a caixa "Reabrir processo em data certa" pede ao
 * quadro da árvore, onde moram o contexto e os modais, que abra o acompanhamento especial com a reabertura já ligada.
 * Mesmo desenho da ponte do menu (`menuDoc/servicos.ts`): atributo no `documentElement` e um evento simples no documento.
 */
import type { AcompanhamentoProcesso } from "@nucleo/dominio/painelProcesso";
import type { DadoAcompanhamento, DadoProcesso } from "../../modelo/dados";
import { avisarNoTopo } from "../comum";
import type { ContextoProcesso } from "../contexto";
import { abrirModalAcompanhamento } from "../modais/acompanhamento";

export const EVENTO_REABRIR = "seipro-processo-reabrir";
export const ATRIBUTO_REABRIR = "data-spro-reabrir";

/** Pede ao quadro da árvore que abra o modal. `false` se ninguém atendeu (o quadro ainda não ligou a escuta). */
export function pedirReabertura(quadroDaArvore: Document): boolean {
  quadroDaArvore.documentElement.setAttribute(ATRIBUTO_REABRIR, "1");
  const Ev = (quadroDaArvore.defaultView as (Window & { Event: typeof Event }) | null)?.Event ?? Event;
  quadroDaArvore.dispatchEvent(new Ev(EVENTO_REABRIR));
  if (quadroDaArvore.documentElement.hasAttribute(ATRIBUTO_REABRIR)) {
    quadroDaArvore.documentElement.removeAttribute(ATRIBUTO_REABRIR);
    return false;
  }
  return true;
}

/** No quadro da árvore: atende o pedido abrindo o modal do acompanhamento com a reabertura ligada. Zero requisição. */
export function ligarPonteDaReabertura(ctx: ContextoProcesso): void {
  const doc = ctx.doc;
  doc.addEventListener(EVENTO_REABRIR, () => {
    if (!doc.documentElement.hasAttribute(ATRIBUTO_REABRIR)) return;
    doc.documentElement.removeAttribute(ATRIBUTO_REABRIR);
    if (ctx.sigiloso) return avisarNoTopo(ctx, "O acompanhamento especial não está disponível neste processo.", 5000);
    const acomp = ctx.loja.ler<DadoAcompanhamento>("acompanhamento").dado;
    if (!acomp?.disponivel) {
      ctx.recarregar("acompanhamento");
      return avisarNoTopo(ctx, "Carregando o acompanhamento especial. Marque de novo em instantes.", 5000);
    }
    const atual: AcompanhamentoProcesso | null = acomp.valor;
    const dados = ctx.loja.ler<DadoProcesso>("dadosProcesso").dado;
    const textoPadrao = dados?.disponivel ? dados.valor.especificacao : "";
    abrirModalAcompanhamento(ctx, atual, textoPadrao, { ligarReabertura: true });
  });
}
