/**
 * Liga o pedido de abertura do Gantt ao modal: quem pede (o link “Histórico de tramitação do processo” da capa) dispara
 * `spro-processo-gantt-abrir` no documento do quadro da árvore, e aqui chama-se `abrirGantt(ctx)`.
 */

import { EVENTO_ABRIR_GANTT } from "../modelo/constantes";
import { avisarNoTopo } from "../pagina/comum";
import type { ContextoProcesso } from "../pagina/contexto";
import { abrirGantt } from "./modal";

export function ligarGantt(doc: Document, obterCtx: () => Promise<ContextoProcesso | null>): () => void {
  const aoPedir = () => {
    void obterCtx()
      .then((ctx) => {
        if (!ctx) {
          avisarNoTopo({ topo: doc }, "Não foi possível abrir o histórico: a árvore do processo não chegou.", 5000);
          return;
        }
        abrirGantt(ctx);
      })
      .catch((e) => console.warn("[SEI Pro] Gantt do processo:", e));
  };
  doc.addEventListener(EVENTO_ABRIR_GANTT, aoPedir);
  return () => doc.removeEventListener(EVENTO_ABRIR_GANTT, aoPedir);
}
