/**
 * Modelos favoritos de chancela guardados localmente no navegador.
 *
 * Só guarda modelos que o próprio usuário pediu para salvar (ex.: prefixo
 * "Embrapa/SAIC:" ou imagem de carimbo reutilizável). Nenhum PDF, nome de
 * arquivo ou número de processo é salvo aqui.
 */

import type { EscopoPaginas } from "./chancelar";

export const CHAVE_MODELOS = "seipro-fpdf-chancelas-v1";

/** Teto de bytes por imagem salva em modelo no localStorage (512 KB). */
export const LIMITE_IMAGEM_MODELO_BYTES = 512 * 1024;

export interface ArmazenamentoLocal {
  getItem(chave: string): string | null;
  setItem(chave: string, valor: string): void;
  removeItem(chave: string): void;
}

export interface ModeloTexto {
  id: string;
  nome: string;
  tipo: "texto";
  texto: string;
  tamanhoFonte: number;
  negrito: boolean;
  corHex: string;
  fundoBranco?: boolean;
  opacidade: number;
  rotacao: number;
  xFrac: number;
  yFrac: number;
  escopo: EscopoPaginas;
}

export interface ModeloImagem {
  id: string;
  nome: string;
  tipo: "imagem";
  nomeImagem: string;
  /** Data URL `data:image/png;base64,...` ou `data:image/jpeg;base64,...`. */
  dataUrl: string;
  larguraPt: number;
  alturaPt: number;
  opacidade: number;
  rotacao: number;
  xFrac: number;
  yFrac: number;
  escopo: EscopoPaginas;
}

export type ModeloChancela = ModeloTexto | ModeloImagem;

function armazenamentoPadrao(): ArmazenamentoLocal | null {
  try {
    return typeof localStorage !== "undefined" ? localStorage : null;
  } catch {
    return null;
  }
}

function ehEscopoValido(v: unknown): v is EscopoPaginas {
  if (!v || typeof v !== "object") return false;
  const tipo = (v as { tipo?: unknown }).tipo;
  if (tipo === "primeira" || tipo === "todas" || tipo === "ultima") return true;
  if (tipo === "especificas" && typeof (v as { texto?: unknown }).texto === "string") return true;
  return false;
}

function ehModeloValido(v: unknown): v is ModeloChancela {
  if (!v || typeof v !== "object") return false;
  const o = v as Record<string, unknown>;
  if (
    typeof o.id !== "string" ||
    !o.id ||
    typeof o.nome !== "string" ||
    !o.nome.trim() ||
    typeof o.xFrac !== "number" ||
    typeof o.yFrac !== "number" ||
    typeof o.opacidade !== "number" ||
    typeof o.rotacao !== "number" ||
    !ehEscopoValido(o.escopo)
  ) {
    return false;
  }
  if (o.tipo === "texto") {
    return (
      typeof o.texto === "string" &&
      typeof o.tamanhoFonte === "number" &&
      typeof o.negrito === "boolean" &&
      typeof o.corHex === "string"
    );
  }
  if (o.tipo === "imagem") {
    return (
      typeof o.nomeImagem === "string" &&
      typeof o.dataUrl === "string" &&
      /^data:image\/(png|jpeg);base64,/i.test(o.dataUrl) &&
      typeof o.larguraPt === "number" &&
      typeof o.alturaPt === "number"
    );
  }
  return false;
}

/** Lê a lista de modelos salvos. JSON corrompido ou storage indisponível devolve lista vazia. */
export function listarModelos(arm: ArmazenamentoLocal | null = armazenamentoPadrao()): ModeloChancela[] {
  if (!arm) return [];
  try {
    const bruto = arm.getItem(CHAVE_MODELOS);
    if (!bruto) return [];
    const lido: unknown = JSON.parse(bruto);
    if (!Array.isArray(lido)) return [];
    return lido.filter(ehModeloValido);
  } catch {
    return [];
  }
}

export type ResultadoSalvarModelo =
  | { ok: true; modelos: ModeloChancela[] }
  | { ok: false; motivo: "imagem_grande" | "sem_espaco" | "indisponivel" };

/** Salva (ou atualiza pelo id) um modelo favorito no armazenamento local. */
export function salvarModelo(
  modelo: ModeloChancela,
  arm: ArmazenamentoLocal | null = armazenamentoPadrao(),
): ResultadoSalvarModelo {
  if (!arm) return { ok: false, motivo: "indisponivel" };
  if (modelo.tipo === "imagem") {
    const bytes = dataUrlParaBytes(modelo.dataUrl);
    if (!bytes || bytes.byteLength > LIMITE_IMAGEM_MODELO_BYTES) {
      return { ok: false, motivo: "imagem_grande" };
    }
  }
  const atuais = listarModelos(arm).filter((m) => m.id !== modelo.id);
  const proximos = [modelo, ...atuais];
  try {
    arm.setItem(CHAVE_MODELOS, JSON.stringify(proximos));
    return { ok: true, modelos: proximos };
  } catch {
    return { ok: false, motivo: "sem_espaco" };
  }
}

/** Remove um modelo pelo id e devolve a lista restante. */
export function removerModelo(
  id: string,
  arm: ArmazenamentoLocal | null = armazenamentoPadrao(),
): ModeloChancela[] {
  if (!arm) return [];
  const restantes = listarModelos(arm).filter((m) => m.id !== id);
  try {
    if (restantes.length === 0) arm.removeItem(CHAVE_MODELOS);
    else arm.setItem(CHAVE_MODELOS, JSON.stringify(restantes));
  } catch {
    /* ignora */
  }
  return restantes;
}

/** Remove todos os modelos salvos neste navegador. */
export function limparModelos(arm: ArmazenamentoLocal | null = armazenamentoPadrao()): void {
  try {
    arm?.removeItem(CHAVE_MODELOS);
  } catch {
    /* ignora */
  }
}

/** Codifica bytes de imagem em Data URL base64 para persistência local. */
export function bytesParaDataUrl(bytes: Uint8Array, formato: "png" | "jpg"): string {
  const mime = formato === "jpg" ? "image/jpeg" : "image/png";
  let binario = "";
  const bloco = 0x8000;
  for (let i = 0; i < bytes.length; i += bloco) {
    binario += String.fromCharCode(...bytes.subarray(i, i + bloco));
  }
  return `data:${mime};base64,${btoa(binario)}`;
}

/** Decodifica uma Data URL base64 de PNG/JPEG de volta para Uint8Array. */
export function dataUrlParaBytes(dataUrl: string): Uint8Array | null {
  const m = /^data:image\/(?:png|jpeg);base64,([A-Za-z0-9+/=]+)$/i.exec(dataUrl.trim());
  if (!m) return null;
  try {
    const binario = atob(m[1]);
    const saida = new Uint8Array(binario.length);
    for (let i = 0; i < binario.length; i += 1) saida[i] = binario.charCodeAt(i);
    return saida;
  } catch {
    return null;
  }
}
