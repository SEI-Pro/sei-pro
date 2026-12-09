/**
 * Contador de processos não visualizados no ícone da aba (`contadoricone`). Desenha um selo vermelho com o número sobre o
 * ícone da página, num canvas, e troca o `href` de todos os `<link rel~=icon>` (o SEI 5 tem um .ico e um .svg).
 */
export function contarNaoVisualizados(doc: Document): number {
  return doc.querySelectorAll("a.processoNaoVisualizado").length;
}

export type Desenhar = (n: number, base: HTMLImageElement | null) => string | null;

const TAMANHO = 32;

export const desenharNoCanvas: Desenhar = (n, base) => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = TAMANHO;
  const g = canvas.getContext("2d");
  if (!g) return null;
  if (base) g.drawImage(base, 0, 0, TAMANHO, TAMANHO);
  const texto = n > 99 ? "99+" : String(n);
  const raio = texto.length > 2 ? 13 : texto.length > 1 ? 11 : 9;
  g.beginPath();
  g.arc(TAMANHO - raio, TAMANHO - raio, raio, 0, Math.PI * 2);
  g.fillStyle = "#d32f2f";
  g.fill();
  g.fillStyle = "#fff";
  g.font = `bold ${texto.length > 2 ? 12 : 16}px sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(texto, TAMANHO - raio, TAMANHO - raio + 1);
  try {
    return canvas.toDataURL("image/png");
  } catch {
    return null;
  }
};

function carregar(doc: Document, href: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = doc.createElement("img");
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    setTimeout(() => resolve(null), 1500);
    img.src = href;
  });
}

/** Põe o selo nos ícones da aba. Sem processo não visualizado, nada muda. Devolve quantos ícones foram trocados. */
export async function aplicarContador(doc: Document, desenhar: Desenhar = desenharNoCanvas): Promise<number> {
  const n = contarNaoVisualizados(doc);
  if (n === 0) return 0;
  const links = Array.from(doc.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]'));
  if (links.length === 0) return 0;
  const original = links.map((l) => l.getAttribute("data-spro-icone") ?? l.getAttribute("href") ?? "");
  const base = original[original.length - 1] ? await carregar(doc, original[original.length - 1]!) : null;
  const url = desenhar(n, base);
  if (!url) return 0;
  links.forEach((l, i) => {
    if (!l.hasAttribute("data-spro-icone")) l.setAttribute("data-spro-icone", original[i] ?? "");
    l.setAttribute("href", url);
    l.setAttribute("type", "image/png");
  });
  return links.length;
}
