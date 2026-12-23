/**
 * QR Code num `<canvas>`, devolvido como `<img>` com data URI. A matriz vem do `qrcode-generator`; o desenho reproduz o do
 * plugin `jquery-qrcode` 0.18 (MIT, lrsjng), que o editor usava: cantos arredondados, etiqueta ou imagem no meio.
 */
import qrcode from "qrcode-generator";

// o padrao da biblioteca trunca cada caractere a um byte; o texto do SEI tem acento
qrcode.stringToBytes = (s: string) => [...new TextEncoder().encode(s)];

export interface OpcoesQr {
  ecLevel: string;
  minVersion: number;
  fill: string;
  /** `null` = fundo transparente. */
  background: string | null;
  text: string;
  size: number;
  /** Raio do canto, em fracao do modulo (0 a 0.5). */
  radius: number;
  /** Margem de folga, em modulos. */
  quiet: number;
  /** 0 normal; 1 etiqueta em faixa; 2 etiqueta em caixa; 3 imagem em faixa; 4 imagem em caixa. */
  mode: number;
  mSize: number;
  mPosX: number;
  mPosY: number;
  label: string;
  fontname: string;
  fontcolor: string;
  image: HTMLImageElement | null;
}

type Escuro = (linha: number, coluna: number) => boolean;

interface Matriz {
  /** Modulos por lado, com a folga. */
  total: number;
  escuro: Escuro;
}

/** A menor versao (de `minVersion` a 40) em que o texto cabe, ou null. */
function matriz(o: OpcoesQr): Matriz | null {
  for (let versao = Math.max(1, o.minVersion || 1); versao <= 40; versao += 1) {
    try {
      const qr = qrcode(versao as Parameters<typeof qrcode>[0], o.ecLevel as Parameters<typeof qrcode>[1]);
      qr.addData(o.text);
      qr.make();
      const n = qr.getModuleCount();
      const folga = o.quiet || 0;
      return {
        total: n + 2 * folga,
        escuro: (linha, coluna) => {
          const l = linha - folga;
          const c = coluna - folga;
          return l >= 0 && l < n && c >= 0 && c < n && qr.isDark(l, c);
        },
      };
    } catch {
      // nao coube nesta versao
    }
  }
  return null;
}

/** Apaga os modulos que encostam no retangulo (fracoes de 0 a 1), para a etiqueta ou a imagem. */
function recortar(m: Matriz, esquerda: number, topo: number, direita: number, base: number): void {
  const antes = m.escuro;
  const passo = 1 / m.total;
  m.escuro = (linha, coluna) => {
    const x = coluna * passo;
    const y = linha * passo;
    return antes(linha, coluna) && (x + passo < esquerda || direita < x || y + passo < topo || base < y);
  };
}

function desenharEtiqueta(doc: Document, ctx: CanvasRenderingContext2D, m: Matriz, o: OpcoesQr): void {
  const lado = o.size;
  const fonte = `bold ${o.mSize * lado}px ${o.fontname}`;
  const medidor = doc.createElement("canvas").getContext("2d");
  if (!medidor) return;
  medidor.font = fonte;
  const largura = medidor.measureText(o.label).width / lado;
  const altura = o.mSize;
  const x = (1 - largura) * o.mPosX;
  const y = (1 - altura) * o.mPosY;
  if (o.mode === 1) recortar(m, 0, y - 0.01, lado, y + altura + 0.01);
  else recortar(m, x - 0.01, y - 0.01, 0.01 + (x + largura), y + altura + 0.01);
  ctx.fillStyle = o.fontcolor;
  ctx.font = fonte;
  ctx.fillText(o.label, x * lado, y * lado + 0.75 * o.mSize * lado);
}

function desenharImagem(ctx: CanvasRenderingContext2D, m: Matriz, o: OpcoesQr, img: HTMLImageElement): void {
  const lado = o.size;
  const altura = o.mSize;
  const largura = (altura * (img.naturalWidth || 1)) / (img.naturalHeight || 1);
  const x = (1 - largura) * o.mPosX;
  const y = (1 - altura) * o.mPosY;
  if (o.mode === 3) recortar(m, 0, y - 0.01, lado, y + altura + 0.01);
  else recortar(m, x - 0.01, y - 0.01, 0.01 + (x + largura), y + altura + 0.01);
  ctx.drawImage(img, x * lado, y * lado, largura * lado, altura * lado);
}

/** Modulo arredondado: o escuro perde o canto sem vizinho; o claro ganha o canto concavo entre tres escuros. */
function moduloRedondo(ctx: CanvasRenderingContext2D, m: Matriz, x: number, y: number, lado: number, raio: number, l: number, c: number) {
  const d = m.escuro;
  const x2 = x + lado;
  const y2 = y + lado;
  const cima = d(l - 1, c);
  const direita = d(l, c + 1);
  const baixo = d(l + 1, c);
  const esquerda = d(l, c - 1);

  if (d(l, c)) {
    const supEsq = !cima && !esquerda;
    const supDir = !cima && !direita;
    const infDir = !baixo && !direita;
    const infEsq = !baixo && !esquerda;
    ctx.moveTo(supEsq ? x + raio : x, y);
    if (supDir) {
      ctx.lineTo(x2 - raio, y);
      ctx.arcTo(x2, y, x2, y2, raio);
    } else ctx.lineTo(x2, y);
    if (infDir) {
      ctx.lineTo(x2, y2 - raio);
      ctx.arcTo(x2, y2, x, y2, raio);
    } else ctx.lineTo(x2, y2);
    if (infEsq) {
      ctx.lineTo(x + raio, y2);
      ctx.arcTo(x, y2, x, y, raio);
    } else ctx.lineTo(x, y2);
    if (supEsq) {
      ctx.lineTo(x, y + raio);
      ctx.arcTo(x, y, x2, y, raio);
    } else ctx.lineTo(x, y);
    return;
  }
  // canto concavo: (ax, ay) e o canto do modulo; sx/sy apontam para dentro dele
  const concavo = (ax: number, ay: number, sx: number, sy: number) => {
    ctx.moveTo(ax + sx * raio, ay);
    ctx.lineTo(ax, ay);
    ctx.lineTo(ax, ay + sy * raio);
    ctx.arcTo(ax, ay, ax + sx * raio, ay, raio);
  };
  if (cima && esquerda && d(l - 1, c - 1)) concavo(x, y, 1, 1);
  if (cima && direita && d(l - 1, c + 1)) concavo(x2, y, -1, 1);
  if (baixo && direita && d(l + 1, c + 1)) concavo(x2, y2, -1, -1);
  if (baixo && esquerda && d(l + 1, c - 1)) concavo(x, y2, 1, -1);
}

function desenharModulos(ctx: CanvasRenderingContext2D, m: Matriz, o: OpcoesQr): void {
  const lado = o.size / m.total;
  const redondo = o.radius > 0 && o.radius <= 0.5;
  ctx.beginPath();
  for (let l = 0; l < m.total; l += 1) {
    for (let c = 0; c < m.total; c += 1) {
      const x = c * lado;
      const y = l * lado;
      if (redondo) moduloRedondo(ctx, m, x, y, lado, o.radius * lado, l, c);
      else if (m.escuro(l, c)) ctx.rect(x, y, lado, lado);
    }
  }
  ctx.fillStyle = o.fill;
  ctx.fill();
}

/**
 * Desenha o QR e devolve um `<img>` (ainda fora do documento) com o PNG em data URI, ou `null` se o texto nao cabe, se nao
 * ha canvas ou se a imagem da etiqueta nao pode ser lida (canvas contaminado ou imagem quebrada).
 */
export function gerarQr(doc: Document, opcoes: OpcoesQr): HTMLImageElement | null {
  try {
    const m = matriz(opcoes);
    const canvas = doc.createElement("canvas");
    canvas.width = opcoes.size;
    canvas.height = opcoes.size;
    const ctx = m && canvas.getContext?.("2d");
    if (!m || !ctx) return null;
    if (opcoes.background) {
      ctx.fillStyle = opcoes.background;
      ctx.fillRect(0, 0, opcoes.size, opcoes.size);
    }
    if (opcoes.mode === 1 || opcoes.mode === 2) desenharEtiqueta(doc, ctx, m, opcoes);
    else if ((opcoes.mode === 3 || opcoes.mode === 4) && opcoes.image) desenharImagem(ctx, m, opcoes, opcoes.image);
    desenharModulos(ctx, m, opcoes);
    const img = doc.createElement("img");
    img.setAttribute("src", canvas.toDataURL("image/png"));
    return img;
  } catch {
    return null;
  }
}
