/**
 * Contrato do schema das opcoes. Os dados ficam em schema-dados.ts.
 *
 * `nome` e o data-name gravado em dataValues; o id do controle e
 * "itemConfigGeral_" + nome (contrato com o storage e com favoritos/opcoes).
 */
import { OPCOES_COMPLEMENTOS, SECOES_GERAL } from "./schema-dados";

/**
 * "identificar": a pessoa digita o numero de um processo (ou o nº SEI de um documento) e clica em "Identificar
 * tipo"; o tipo vem do SEI (ver config.ts e identificar.ts).
 */
export type TipoControle = "chave" | "texto" | "numero" | "selecao" | "identificar";

export interface Dependencia {
  /** `nome` da chave de que a linha depende. */
  de: string;
  /** Valor da chave pai com que a linha aparece. */
  quando: boolean;
  /** Ao esconder por esta regra, a linha volta ao vazio/desmarcado (o legado fazia isso em 2 casos). */
  limparAoEsconder?: boolean;
}

export interface Escolha {
  valor: string;
  rotulo: string;
}

export interface Opcao {
  nome: string;
  rotulo: string;
  /** Dica curta, mostrada como title do rotulo. */
  ajuda?: string;
  tipo: TipoControle;
  /** Classes do Font Awesome, sem cor (a cor vem do estado ligado/desligado). */
  icone: string;
  /** Slug de /pages/ (ex.: "FAVORITOS") ou URL absoluta. */
  manual?: string;
  padrao?: boolean | string | number;
  dependencias?: Dependencia[];
  /** Escondida sempre, mas ainda coletada e gravada. */
  oculta?: boolean;
  /** "com-idle": so com "idle" nas optional_permissions do manifesto (os whitelabel nao tem). */
  visivelEm?: "lab" | "fora-antaq" | "com-idle";
  min?: number;
  max?: number;
  maxLength?: number;
  escolhas?: Escolha[];
  /** So no tipo "identificar": o que o numero identifica e se a lista aceita varios tipos. */
  identificar?: { alvo: "documento" | "processo"; multiplo?: boolean };
}

export interface Secao {
  id: string;
  titulo: string;
  opcoes: Opcao[];
}

export { OPCOES_COMPLEMENTOS, SECOES_GERAL };

/** Geral (na ordem das secoes) e depois Complementos. */
export function todasAsOpcoes(): Opcao[] {
  return [...SECOES_GERAL.flatMap((s) => s.opcoes), ...OPCOES_COMPLEMENTOS];
}
