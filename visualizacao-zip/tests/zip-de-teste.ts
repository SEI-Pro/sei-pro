import { deflateRawSync } from "node:zlib";

export interface ItemDeTeste {
  /** Nome em bytes (ja codificado) ou texto (codificado em UTF-8). */
  nome: string | Uint8Array;
  conteudo?: Uint8Array;
  /** 0 = stored, 8 = deflate. */
  metodo?: 0 | 8;
  utf8?: boolean;
  criptografado?: boolean;
  /** Tamanho descomprimido gravado no diretorio central (para simular um ZIP que mente no tamanho). */
  tamanhoDeclarado?: number;
}

/** Data DOS fixa dos testes: 2026-12-07 10:20:30 (segundos em passos de 2). */
export const DATA_DOS = { dia: 0x0000 | (((2026 - 1980) << 9) | (12 << 5) | 7), hora: (10 << 11) | (20 << 5) | (30 / 2) };

function u16(v: number): number[] {
  return [v & 0xff, (v >> 8) & 0xff];
}
function u32(v: number): number[] {
  return [v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff];
}

function crc32(dados: Uint8Array): number {
  let c = ~0;
  for (const b of dados) {
    c ^= b;
    for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
  }
  return ~c >>> 0;
}

export interface OpcoesZip {
  /** Valor gravado no campo "total de entradas" do EOCD (ZIP64 usa 0xFFFF). */
  totalNoEocd?: number;
  /** Corta esse numero de bytes do diretorio central, mantendo o EOCD. */
  truncarDiretorio?: number;
}

export function montarZip(itens: ItemDeTeste[], opcoes: OpcoesZip = {}): Uint8Array {
  const partes: number[] = [];
  const central: number[] = [];
  for (const item of itens) {
    const nome = typeof item.nome === "string" ? new TextEncoder().encode(item.nome) : item.nome;
    const original = item.conteudo ?? new Uint8Array(0);
    const metodo = item.metodo ?? 0;
    const dados = metodo === 8 ? new Uint8Array(deflateRawSync(original)) : original;
    const flags = (item.utf8 ? 0x800 : 0) | (item.criptografado ? 1 : 0);
    const deslocamento = partes.length;
    const comum = [...u16(20), ...u16(flags), ...u16(metodo), ...u16(DATA_DOS.hora), ...u16(DATA_DOS.dia), ...u32(crc32(original))];
    partes.push(
      ...u32(0x04034b50),
      ...comum,
      ...u32(dados.length),
      ...u32(original.length),
      ...u16(nome.length),
      ...u16(0),
      ...nome,
      ...dados,
    );
    central.push(
      ...u32(0x02014b50),
      ...u16(20),
      ...comum,
      ...u32(dados.length),
      ...u32(item.tamanhoDeclarado ?? original.length),
      ...u16(nome.length),
      ...u16(0),
      ...u16(0),
      ...u16(0),
      ...u16(0),
      ...u32(0),
      ...u32(deslocamento),
      ...nome,
    );
  }
  const inicioCentral = partes.length;
  const centralUsado = opcoes.truncarDiretorio ? central.slice(0, central.length - opcoes.truncarDiretorio) : central;
  const total = opcoes.totalNoEocd ?? itens.length;
  const eocd = [
    ...u32(0x06054b50),
    ...u16(0),
    ...u16(0),
    ...u16(total),
    ...u16(total),
    ...u32(central.length),
    ...u32(inicioCentral),
    ...u16(0),
  ];
  return Uint8Array.from([...partes, ...centralUsado, ...eocd]);
}
