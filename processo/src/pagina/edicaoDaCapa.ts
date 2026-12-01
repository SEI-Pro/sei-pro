/**
 * O lápis da capa (quadro do visualizador) pede, por evento, o modal de edição de um campo do processo. Os modais são os
 * mesmos dos painéis abaixo da árvore e abrem na janela de topo; este quadro é o dono do contexto (`ctx.op`) e da recarga
 * da fatia, então é ele quem os abre. Valem as mesmas condições dos painéis: aberto na unidade e não sigiloso.
 */
import { ATRIBUTO_ALVO_EDICAO, CAMPOS_EDITAVEIS_DA_CAPA, type CampoEditavelDaCapa, EVENTO_CAPA_EDITAR_PREFIXO } from "../modelo/constantes";
import type { DadoMarcador, DadoProcesso } from "../modelo/dados";
import type { ContextoProcesso } from "./contexto";
import { abrirModalMarcador } from "./modais/marcador";
import {
  abrirModalAssuntos,
  abrirModalEspecificacao,
  abrirModalInteressados,
  abrirModalNivel,
  abrirModalObservacoes,
  abrirModalTipo,
} from "./modais/processo";
import { fatia } from "./paineis/comum";

/** Abre o modal do campo; devolve false quando não pode editar (sem dados, outra unidade ou sigiloso). */
export function abrirEdicaoDoCampo(ctx: ContextoProcesso, campo: CampoEditavelDaCapa, alvo?: string | null): boolean {
  if (ctx.sigiloso) return false;
  if (campo === "marcador") {
    // Sem alvo: adicionar um marcador; com alvo (o nome): editar esse marcador, como o lápis do painel.
    const m = fatia<DadoMarcador>(ctx, "marcador").dado;
    if (!m?.editavel) return false;
    if (!alvo) {
      abrirModalMarcador(ctx);
      return true;
    }
    const item = m.itens.find((i) => i.nome === alvo);
    if (!item?.id) return false;
    abrirModalMarcador(ctx, item);
    return true;
  }
  const lido = fatia<DadoProcesso>(ctx, "dadosProcesso").dado;
  const d = lido?.disponivel ? lido.valor : null;
  if (!d?.editavel) return false;
  const atual = { especificacao: d.especificacao, observacoes: d.observacoes, nivel: d.nivel };
  switch (campo) {
    case "especificacao":
      abrirModalEspecificacao(ctx, atual);
      return true;
    case "tipo":
      abrirModalTipo(ctx, d.tipo || ctx.arv.tipo);
      return true;
    case "nivel":
      if (d.nivel === "sigiloso") return false;
      abrirModalNivel(ctx);
      return true;
    case "assuntos":
      abrirModalAssuntos(ctx);
      return true;
    case "interessados":
      abrirModalInteressados(ctx);
      return true;
    case "observacoes":
      abrirModalObservacoes(ctx, atual);
      return true;
  }
}

export function ligarEdicaoDaCapa(doc: Document, obterCtx: () => Promise<ContextoProcesso | null>): () => void {
  const ouvintes = CAMPOS_EDITAVEIS_DA_CAPA.map((campo) => {
    const ouvir = () => {
      void obterCtx()
        .then((ctx) => {
          const alvo = doc.documentElement?.getAttribute(ATRIBUTO_ALVO_EDICAO);
          doc.documentElement?.removeAttribute(ATRIBUTO_ALVO_EDICAO);
          if (ctx) abrirEdicaoDoCampo(ctx, campo, alvo);
        })
        .catch((e) => console.warn("[SEI Pro] edição pela capa:", e));
    };
    doc.addEventListener(`${EVENTO_CAPA_EDITAR_PREFIXO}${campo}`, ouvir);
    return () => doc.removeEventListener(`${EVENTO_CAPA_EDITAR_PREFIXO}${campo}`, ouvir);
  });
  return () => {
    for (const parar of ouvintes) parar();
  };
}
