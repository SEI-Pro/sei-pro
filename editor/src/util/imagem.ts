import { valorOpcaoLegada } from "@comum/opcoes/legadas";
import { lerConfigBase } from "../opcoes";

/**
 * Baixa a imagem e a devolve como data URI PNG (via canvas), para embuti-la no documento: o SEI nao deve
 * depender de imagem hospedada fora. Exige que o servidor da imagem permita CORS (`crossOrigin = anonymous`);
 * sem isso o canvas fica "contaminado" e a conversao falha.
 */
export function imagemParaDataUri(win: Window & typeof globalThis, src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new win.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = win.document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        canvas.getContext("2d")?.drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      } catch (e) {
        reject(e);
      }
    };
    img.onerror = () => reject(new Error("imagem nao carregou"));
    img.src = src;
  });
}

/** Qualidade (%) usada so quando nao ha janela para ler a opcao (sem compressao automatica fica em `qualidadeConfigurada`). */
const QUALIDADE_PADRAO = 60;

/**
 * Qualidade (0 a 100) da compressao automatica das imagens inseridas: `qualidadeimagens` do perfil gravado em
 * `localStorage.configBasePro` (o `qualidadeImagens` do monolito). 0 significa "nao comprimir". Casos:
 *  - opcao ausente ou `configBasePro` vazio: 0. E o legado: `checkConfigValue` da ausente e verdadeiro, `getConfigValue`
 *    devolve `false` e nada era comprimido (o `: 60` do ternario so valia para 0/vazio gravados);
 *  - valor gravado 0, vazio ou `false`: 0, como diz `pages/QUALIDADEIMAGENS.md` ("0 ou campo vazio desliga"). Diferenca
 *    sobre o legado, que nesse caso caia em 60 e fazia o 0 documentado nunca valer;
 *  - outro valor: o numero, limitado a 0-100 (texto numerico vale; nao numerico conta como ausente).
 */
export function qualidadeConfigurada(win: Window): number {
  let armazem: Pick<Storage, "getItem"> | null = null;
  try {
    armazem = win.localStorage ?? null;
  } catch {
    armazem = null;
  }
  const valor = valorOpcaoLegada(armazem ? lerConfigBase(armazem) : null, "qualidadeimagens");
  if (valor === undefined || valor === null) return 0;
  if (valor === false || valor === "") return 0;
  const n = typeof valor === "number" ? valor : Number.parseFloat(String(valor));
  if (Number.isNaN(n)) return 0;
  return Math.min(100, Math.max(0, n));
}

/** Fabricas injetaveis (nos testes o linkedom nao desenha). */
export interface FabricasImagem {
  criarImagem?: () => HTMLImageElement;
  criarCanvas?: () => HTMLCanvasElement;
}

/**
 * Recomprime `origem` e grava o resultado em `destino.src` (o `qualityImages` do monolito). Uma codificacao so (#95): guarda
 * ate o dobro da largura exibida (nitidez ao ampliar e ao imprimir), sem passar da largura natural. JPEG nao tem
 * transparencia: fora do PNG o fundo e branco. Se a saida nao for menor que a original, `destino` fica como esta. Imagem
 * vinda do documento salvo: o CK4 grava `data-cke-saved-src`, que acompanha o `src`. Assincrono: espera a imagem carregar.
 */
export function comprimirImagem(
  origem: HTMLImageElement,
  destino: HTMLImageElement,
  qualidade?: number,
  tipo = "image/jpeg",
  fabricas: FabricasImagem = {},
): void {
  const doc = origem.ownerDocument;
  const win = doc?.defaultView as (Window & typeof globalThis) | null;
  const original = origem.src || origem.getAttribute("src") || "";
  const q = qualidade || (win ? qualidadeConfigurada(win) : QUALIDADE_PADRAO) * 0.01;
  const tmp = fabricas.criarImagem ? fabricas.criarImagem() : new (win?.Image ?? Image)();
  tmp.onload = () => {
    const nW = tmp.naturalWidth;
    const nH = tmp.naturalHeight;
    if (!nW || !nH) return;
    const exibida = origem.width || Number.parseFloat(origem.getAttribute("width") ?? "") || nW;
    const escala = Math.min(1, (exibida * 2) / nW);
    const cW = Math.max(1, Math.round(nW * escala));
    const cH = Math.max(1, Math.round(nH * escala));
    const canvas = fabricas.criarCanvas ? fabricas.criarCanvas() : (doc.createElement("canvas") as HTMLCanvasElement);
    canvas.width = cW;
    canvas.height = cH;
    const contexto = canvas.getContext("2d");
    if (!contexto) return;
    if (tipo !== "image/png") {
      contexto.fillStyle = "#fff";
      contexto.fillRect(0, 0, cW, cH);
    }
    contexto.drawImage(tmp, 0, 0, cW, cH);
    const saida = canvas.toDataURL(tipo, q);
    if (saida.length >= original.length) return;
    destino.src = saida;
    if (destino.getAttribute?.("data-cke-saved-src")) destino.setAttribute("data-cke-saved-src", saida);
  };
  tmp.src = original;
}
