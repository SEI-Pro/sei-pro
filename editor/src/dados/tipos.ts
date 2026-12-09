import type { PropProcesso } from "@ed/nucleo/campos-dinamicos";
import type { MetadadosProcesso } from "@nucleo/dominio/processo";

/** Documento como o legado o guarda em `listDocumentos`. */
export interface DocumentoLegado {
  id_protocolo: string;
  nr_sei: string;
  documento: string;
}

/** Usuario como o legado o guarda em `listAtribuicaoProcesso`. */
export interface UsuarioLegado {
  value: string;
  username: string;
  name: string;
}

/** O que a arvore da janela de origem (`processo/`) entrega, lido do DOM. */
export interface LidoDaOrigem {
  idProcedimento: string;
  protocolo: string;
  tipo: string;
  nivel: "publico" | "restrito" | "sigiloso";
  documentos: DocumentoLegado[];
  listaParcial: boolean;
}

/** O cache do processo gravado pelo `processo/`. */
export interface CacheDoEditor {
  meta: MetadadosProcesso | null;
  protocolo?: string;
  unidade?: string;
  /** Carimbo (ms) da fatia `dadosProcesso` do cache: quando as Observacoes foram lidas do SEI. */
  em?: number;
}

/** O `dadosProcessoPro` do legado, so com o que o editor consome. */
export interface DadosProcessoLegado {
  propProcesso: PropProcesso & { hdnIdTipoProcedimento?: string; selAssuntos?: string[] };
  listDocumentos: DocumentoLegado[];
  listAtribuicaoProcesso: UsuarioLegado[];
  listAndamento: { processo: string; id_procedimento: string; andamento: [] };
  seiPro: { origem: boolean; listaParcial: boolean; emCache?: number };
}
