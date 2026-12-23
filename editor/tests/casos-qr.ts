/** Casos do QR Code comparados com o plugin legado (`gerar-legado-qr.ts` congela; `recursos/qr-code.ts` confere). */

const TEXTO = "Ofício nº 1ª: ação, coração e €, https://sei.exemplo.gov.br/sei/?a=1&b=2";

export const BASE_QR = {
  render: "image",
  ecLevel: "L",
  minVersion: 6,
  fill: "#333333",
  background: "#ffffff" as string | null,
  text: TEXTO,
  size: 150,
  radius: 0.5,
  quiet: 1,
  mode: 0,
  mSize: 0.2,
  mPosX: 0.5,
  mPosY: 0.5,
  label: "SEI Pro Lab",
  fontname: "Arial",
  fontcolor: "#ff9818",
};

export interface CasoQr {
  nome: string;
  opcoes: Partial<typeof BASE_QR>;
  imagem?: boolean;
}

export const CASOS_QR: CasoQr[] = [
  ...[0, 1, 2, 3, 4].flatMap((mode) =>
    [0, 0.5].flatMap((radius) =>
      [0, 4].map((quiet) => ({ nome: `modo ${mode} raio ${radius} folga ${quiet}`, opcoes: { mode, radius, quiet }, imagem: mode > 2 })),
    ),
  ),
  { nome: "fundo transparente, nivel H, versao 1", opcoes: { background: null, ecLevel: "H", minVersion: 1, size: 300 } },
  { nome: "raio 0.2, posicao fora do centro", opcoes: { radius: 0.2, mode: 2, mPosX: 0, mPosY: 1, mSize: 0.4 } },
  { nome: "modo de imagem sem imagem", opcoes: { mode: 4 } },
  { nome: "texto grande demais", opcoes: { text: "x".repeat(3000) } },
];

/** A imagem da etiqueta, com as medidas naturais que o canvas falso nao tem como descobrir. */
export function comoImagem<T extends object>(img: T): T {
  Object.defineProperty(img, "naturalWidth", { configurable: true, value: 64 });
  Object.defineProperty(img, "naturalHeight", { configurable: true, value: 32 });
  return img;
}
