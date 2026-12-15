/**
 * Chancelar / carimbar PDF: insere códigos em texto (como número SAIC) e/ou
 * imagens (carimbos, selos, logotipos) sobre páginas de um PDF.
 *
 * Módulo 100% puro (sem DOM): roda no worker de PDF e é exercitado em Node
 * pelo script de verificação `tests/verificar-chancelar.ts`.
 *
 * Posicionamento: cada elemento guarda sua âncora em frações `0..1` do
 * viewport exibido (`xFrac`, `yFrac`, origem no canto superior esquerdo, igual
 * à prévia na tela). Na hora de gravar no PDF, `converterPontoParaPdf` usa a
 * inversa da matriz de viewport (`geometria.ts`), garantindo alinhamento exato
 * inclusive em páginas com CropBox deslocado ou `/Rotate` (90°, 180°, 270°).
 */

import { PDFFont, PDFImage, PDFPage, StandardFonts, degrees, rgb } from "@cantoo/pdf-lib";

import type {
  ArquivoEntrada,
  ProgressoCallback,
  ResultadoOperacao,
} from "@/types/ferramentas";
import { abrirPdf, diagnosticar } from "./analisarPdf";
import { interpretarIntervalos } from "./dividir";
import { ErroFerramenta, comoErroFerramenta } from "./erros";
import { conferirCancelamento, OperacaoCancelada } from "./juntar";
import { higienizarNome, semExtensaoPdf } from "./nomearArquivos";
import {
  aplicar,
  inverter,
  matrizDeViewport,
  tamanhoDoViewport,
  type ViewBox,
} from "./tarjar/geometria";
import { higienizarTexto } from "./textoWinAnsi";

/** Em quais páginas o elemento será aplicado. */
export type EscopoPaginas =
  | { tipo: "primeira" }
  | { tipo: "todas" }
  | { tipo: "ultima" }
  | { tipo: "especificas"; texto: string };

/** Cor RGB normalizada (0..1), no formato esperado pelo pdf-lib. */
export interface CorRgb {
  r: number;
  g: number;
  b: number;
}

export interface ElementoBase {
  id: string;
  escopo: EscopoPaginas;
  /** Fração 0..1 a partir da borda esquerda da página exibida. */
  xFrac: number;
  /** Fração 0..1 a partir do topo da página exibida. */
  yFrac: number;
  /** Opacidade entre 0.1 e 1.0. */
  opacidade: number;
  /** Rotação horária em graus (-180..180), mesma convenção do CSS. */
  rotacao: number;
}

export interface ElementoTexto extends ElementoBase {
  tipo: "texto";
  /** Aceita múltiplas linhas separadas por `\n`. */
  texto: string;
  /** Tamanho em pontos PDF (6..72). */
  tamanhoFonte: number;
  negrito: boolean;
  cor: CorRgb;
  /** Desenha uma caixa branca atrás do texto para leitura sobre linhas/fundos. */
  fundoBranco?: boolean;
}

export interface ElementoImagem extends ElementoBase {
  tipo: "imagem";
  nomeImagem: string;
  /** Bytes crus de PNG ou JPG (validados por assinatura mágica). */
  bytesImagem: Uint8Array;
  /** Largura em pontos PDF. */
  larguraPt: number;
  /** Altura em pontos PDF. */
  alturaPt: number;
}

export type ElementoChancela = ElementoTexto | ElementoImagem;

export interface OpcoesChancelar {
  elementos: ElementoChancela[];
  /** Exigido quando o documento traz assinatura digital. */
  confirmarPerdaDeAssinatura?: boolean;
  aoProgredir?: ProgressoCallback;
  cancelado?: () => boolean;
}

/** Atalhos de posição na página. */
export type AtalhoPosicao =
  | "superiorEsquerdo"
  | "superiorCentro"
  | "superiorDireito"
  | "inferiorEsquerdo"
  | "inferiorCentro"
  | "inferiorDireito";

const MARGEM_ATALHO_PT = 24;
const ALTURA_LINHA_RELATIVA = 1.25;
const ASCENDENTE_RELATIVO = 0.85;
const RECUO_FUNDO_PT = 3;

function limitar(valor: number, min: number, max: number): number {
  if (!Number.isFinite(valor)) return min;
  return Math.min(max, Math.max(min, valor));
}

/** Converte `#RRGGBB` ou `#RGB` para `CorRgb` (0..1). Cai em preto se inválido. */
export function hexParaRgb(hex: string): CorRgb {
  const limpo = hex.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(limpo)) {
    return {
      r: parseInt(limpo[0] + limpo[0], 16) / 255,
      g: parseInt(limpo[1] + limpo[1], 16) / 255,
      b: parseInt(limpo[2] + limpo[2], 16) / 255,
    };
  }
  if (/^[0-9a-f]{6}$/i.test(limpo)) {
    return {
      r: parseInt(limpo.slice(0, 2), 16) / 255,
      g: parseInt(limpo.slice(2, 4), 16) / 255,
      b: parseInt(limpo.slice(4, 6), 16) / 255,
    };
  }
  return { r: 0, g: 0, b: 0 };
}

/** Converte `CorRgb` (0..1) em `#rrggbb`. */
export function rgbParaHex(cor: CorRgb): string {
  const canal = (v: number) =>
    Math.round(limitar(v, 0, 1) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${canal(cor.r)}${canal(cor.g)}${canal(cor.b)}`;
}

/** Detecta PNG ou JPG pelos bytes iniciais, nunca pela extensão do nome. */
export function detectarFormatoImagem(bytes: Uint8Array): "jpg" | "png" | null {
  if (bytes.length < 4) return null;
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return "png";
  }
  return null;
}

/**
 * Resolve quais páginas (1-based, ordenadas, sem repetição) recebem o elemento.
 *
 * Para `especificas`, usa `interpretarIntervalos` (ex.: "1, 3-5"), que recusa
 * página fora do documento.
 */
export function paginasDoEscopo(escopo: EscopoPaginas, totalPaginas: number): number[] {
  if (totalPaginas <= 0) return [];
  switch (escopo.tipo) {
    case "primeira":
      return [1];
    case "ultima":
      return [totalPaginas];
    case "todas":
      return Array.from({ length: totalPaginas }, (_, i) => i + 1);
    case "especificas": {
      const intervalos = interpretarIntervalos(escopo.texto, totalPaginas);
      const conjunto = new Set<number>();
      for (const { inicio, fim } of intervalos) {
        for (let p = inicio; p <= fim; p += 1) conjunto.add(p);
      }
      return [...conjunto].sort((a, b) => a - b);
    }
  }
}

/** Calcula `xFrac` e `yFrac` para um atalho de canto, dado o tamanho do elemento. */
export function posicaoDoAtalho(
  atalho: AtalhoPosicao,
  larguraPagina: number,
  alturaPagina: number,
  larguraElemento: number,
  alturaElemento: number,
  margem = MARGEM_ATALHO_PT,
): { xFrac: number; yFrac: number } {
  const l = Math.max(1, larguraPagina);
  const a = Math.max(1, alturaPagina);
  const emCima = atalho.startsWith("superior");
  const yPt = emCima ? margem : Math.max(margem, a - margem - alturaElemento);

  let xPt: number;
  if (atalho.endsWith("Esquerdo")) {
    xPt = margem;
  } else if (atalho.endsWith("Centro")) {
    xPt = Math.max(0, (l - larguraElemento) / 2);
  } else {
    xPt = Math.max(margem, l - margem - larguraElemento);
  }

  return {
    xFrac: limitar(xPt / l, 0, 0.98),
    yFrac: limitar(yPt / a, 0, 0.98),
  };
}

/** ViewBox efetivo da página (CropBox ∩ MediaBox), em pontos do usuário. */
export function viewBoxDaPagina(pagina: PDFPage): ViewBox {
  const media = pagina.getMediaBox();
  const crop = pagina.getCropBox();
  const x0 = Math.max(media.x, crop.x);
  const y0 = Math.max(media.y, crop.y);
  const x1 = Math.min(media.x + media.width, crop.x + crop.width);
  const y1 = Math.min(media.y + media.height, crop.y + crop.height);
  if (x1 > x0 && y1 > y0) return [x0, y0, x1, y1];
  return [media.x, media.y, media.x + media.width, media.y + media.height];
}

export interface TransformacaoPdf {
  x: number;
  y: number;
  anguloPdf: number;
}

/**
 * Converte um ponto local `(lx, ly)` de um elemento ancorado em `(xFrac, yFrac)`
 * do viewport exibido (com rotação horária `rotacaoDeg` em torno da própria
 * âncora superior esquerda) para coordenadas do espaço do usuário do PDF e o
 * ângulo anti-horário correspondente esperado por `pdf-lib`.
 */
export function converterParaEspacoPdf(
  view: ViewBox,
  giroPagina: number,
  xFrac: number,
  yFrac: number,
  lx: number,
  ly: number,
  rotacaoDeg: number,
): TransformacaoPdf {
  const { largura, altura } = tamanhoDoViewport(view, giroPagina);
  const dx = limitar(xFrac, 0, 1) * largura;
  const dy = limitar(yFrac, 0, 1) * altura;

  const rad = (rotacaoDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  // Ponto no espaço exibido (X direita, Y baixo) após rotação horária em torno de (dx, dy).
  const px = dx + lx * cos - ly * sin;
  const py = dy + lx * sin + ly * cos;

  const m = matrizDeViewport(view, giroPagina);
  const inv = inverter(m);
  if (!inv) return { x: view[0] + px, y: view[3] - py, anguloPdf: -rotacaoDeg };

  const [x, y] = aplicar(inv, px, py);

  // Direção do eixo +X local do elemento no espaço do usuário do PDF.
  const vx = inv[0] * cos + inv[2] * sin;
  const vy = inv[1] * cos + inv[3] * sin;
  const anguloPdf = (Math.atan2(vy, vx) * 180) / Math.PI;

  return { x, y, anguloPdf };
}

/** Separa o texto em linhas higienizadas para WinAnsi, preservando linhas vazias intermediárias. */
function linhasHigienizadas(texto: string): string[] {
  const brutas = texto.replace(/\r\n?/g, "\n").split("\n");
  const limpas = brutas.map((linha) => higienizarTexto(linha));
  while (limpas.length > 0 && limpas[limpas.length - 1] === "") limpas.pop();
  return limpas;
}

/** Estima a largura e altura de um texto em pontos usando uma fonte do pdf-lib. */
function medirBlocoTexto(
  linhas: string[],
  fonte: PDFFont,
  tamanho: number,
): { largura: number; altura: number; alturaLinha: number } {
  const alturaLinha = tamanho * ALTURA_LINHA_RELATIVA;
  let largura = 0;
  for (const l of linhas) {
    if (!l) continue;
    const w = fonte.widthOfTextAtSize(l, tamanho);
    if (w > largura) largura = w;
  }
  const altura =
    linhas.length <= 1 ? tamanho : tamanho + (linhas.length - 1) * alturaLinha;
  return { largura, altura, alturaLinha };
}

export async function chancelarPdf(
  entrada: ArquivoEntrada,
  opcoes: OpcoesChancelar,
): Promise<ResultadoOperacao> {
  const {
    elementos = [],
    confirmarPerdaDeAssinatura = false,
    aoProgredir,
    cancelado,
  } = opcoes;

  if (!entrada) throw new ErroFerramenta("NENHUM_ARQUIVO");
  if (elementos.length === 0) throw new ErroFerramenta("FALHA_INESPERADA", { nome: entrada.nome });

  try {
    const doc = await abrirPdf(entrada.bytes, {
      nome: entrada.nome,
      senha: entrada.senha,
    });

    if (diagnosticar(doc).temAssinatura && !confirmarPerdaDeAssinatura) {
      throw new ErroFerramenta("PDF_ASSINADO", { nome: entrada.nome });
    }

    const paginas = doc.getPages();
    const totalPaginas = paginas.length;

    // Pré-valida todos os escopos e imagens antes de alterar qualquer página.
    const planoPorPagina = new Map<number, ElementoChancela[]>();
    const precisaNormal = elementos.some((e) => e.tipo === "texto" && !e.negrito);
    const precisaNegrito = elementos.some((e) => e.tipo === "texto" && e.negrito);

    for (const el of elementos) {
      const destinos = paginasDoEscopo(el.escopo, totalPaginas);
      for (const numPagina of destinos) {
        const lista = planoPorPagina.get(numPagina) ?? [];
        lista.push(el);
        planoPorPagina.set(numPagina, lista);
      }
    }

    const fonteNormal = precisaNormal
      ? await doc.embedFont(StandardFonts.Helvetica)
      : null;
    const fonteNegrito = precisaNegrito
      ? await doc.embedFont(StandardFonts.HelveticaBold)
      : null;

    // Embute cada imagem uma única vez e reutiliza em todas as páginas do escopo.
    const imagensEmbutidas = new Map<string, PDFImage>();
    for (const el of elementos) {
      if (el.tipo !== "imagem") continue;
      if (imagensEmbutidas.has(el.id)) continue;
      const bytes =
        el.bytesImagem instanceof Uint8Array
          ? el.bytesImagem
          : new Uint8Array(el.bytesImagem);
      const formato = detectarFormatoImagem(bytes);
      if (!formato) {
        throw new ErroFerramenta("TIPO_NAO_SUPORTADO", { nome: el.nomeImagem });
      }
      try {
        const img =
          formato === "jpg" ? await doc.embedJpg(bytes) : await doc.embedPng(bytes);
        imagensEmbutidas.set(el.id, img);
      } catch {
        throw new ErroFerramenta("ARQUIVO_CORROMPIDO", { nome: el.nomeImagem });
      }
    }

    const paginasAfetadas = [...planoPorPagina.keys()].sort((a, b) => a - b);
    const totalPassos = Math.max(1, paginasAfetadas.length);
    aoProgredir?.(0, totalPassos);

    for (let idx = 0; idx < paginasAfetadas.length; idx += 1) {
      conferirCancelamento(cancelado);
      const numPagina = paginasAfetadas[idx];
      const pagina = paginas[numPagina - 1];
      const lista = planoPorPagina.get(numPagina) ?? [];

      const view = viewBoxDaPagina(pagina);
      const giro = pagina.getRotation().angle;

      for (const el of lista) {
        const opacidade = limitar(el.opacidade, 0.1, 1);
        const rotacao = limitar(el.rotacao, -180, 180);

        if (el.tipo === "texto") {
          const linhas = linhasHigienizadas(el.texto);
          if (linhas.length === 0) continue;

          const tamanho = limitar(el.tamanhoFonte, 6, 72);
          const fonte = (el.negrito ? fonteNegrito : fonteNormal)!;
          const cor = rgb(
            limitar(el.cor.r, 0, 1),
            limitar(el.cor.g, 0, 1),
            limitar(el.cor.b, 0, 1),
          );

          const { largura, altura, alturaLinha } = medirBlocoTexto(linhas, fonte, tamanho);

          if (el.fundoBranco && largura > 0) {
            const boxW = largura + RECUO_FUNDO_PT * 2;
            const boxH = altura + RECUO_FUNDO_PT * 2;
            const posFundo = converterParaEspacoPdf(
              view,
              giro,
              el.xFrac,
              el.yFrac,
              -RECUO_FUNDO_PT,
              altura + RECUO_FUNDO_PT,
              rotacao,
            );
            pagina.drawRectangle({
              x: posFundo.x,
              y: posFundo.y,
              width: boxW,
              height: boxH,
              color: rgb(1, 1, 1),
              opacity: opacidade,
              rotate: degrees(posFundo.anguloPdf),
            });
          }

          const ascendente = tamanho * ASCENDENTE_RELATIVO;
          for (let li = 0; li < linhas.length; li += 1) {
            const linha = linhas[li];
            if (!linha) continue;
            const posLinha = converterParaEspacoPdf(
              view,
              giro,
              el.xFrac,
              el.yFrac,
              0,
              ascendente + li * alturaLinha,
              rotacao,
            );
            pagina.drawText(linha, {
              x: posLinha.x,
              y: posLinha.y,
              size: tamanho,
              font: fonte,
              color: cor,
              opacity: opacidade,
              rotate: degrees(posLinha.anguloPdf),
            });
          }
        } else {
          const img = imagensEmbutidas.get(el.id);
          if (!img) continue;
          const w = Math.max(8, el.larguraPt);
          const h = Math.max(8, el.alturaPt);
          const posImg = converterParaEspacoPdf(
            view,
            giro,
            el.xFrac,
            el.yFrac,
            0,
            h,
            rotacao,
          );
          pagina.drawImage(img, {
            x: posImg.x,
            y: posImg.y,
            width: w,
            height: h,
            opacity: opacidade,
            rotate: degrees(posImg.anguloPdf),
          });
        }
      }

      aoProgredir?.(idx + 1, totalPassos);
    }

    const bytes = await doc.save({ useObjectStreams: true });
    const raiz = higienizarNome(semExtensaoPdf(entrada.nome), "documento");

    return { bytes, nomeArquivo: `${raiz}-chancelado.pdf` };
  } catch (e) {
    if (e instanceof OperacaoCancelada) throw e;
    throw comoErroFerramenta(e, "FALHA_INESPERADA", { nome: entrada.nome });
  }
}
