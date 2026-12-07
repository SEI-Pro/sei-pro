import { decodificarNome } from "./cp437";

export interface EntradaZip {
  nome: string;
  pasta: boolean;
  tamanho: number;
  comprimido: number;
  /** Data DOS da entrada. O formato nao tem fuso: o Date e em horario local, como o JSZip/legado mostrava. */
  data: Date;
  metodo: number;
  deslocamento: number;
  criptografado: boolean;
}

export type MotivoErroZip = "formato" | "zip64" | "corrompido" | "nao-suportado" | "grande-demais";

export class ErroZip extends Error {
  constructor(
    readonly motivo: MotivoErroZip,
    mensagem?: string,
  ) {
    super(mensagem ?? motivo);
    this.name = "ErroZip";
  }
}

const ASSINATURA_EOCD = 0x06054b50;
const ASSINATURA_CENTRAL = 0x02014b50;
const TAMANHO_EOCD = 22;
const TAMANHO_CENTRAL = 46;

function dataDos(dia: number, hora: number): Date {
  return new Date(1980 + (dia >> 9), ((dia >> 5) & 0xf) - 1, dia & 0x1f, hora >> 11, (hora >> 5) & 0x3f, (hora & 0x1f) * 2);
}

/** Le o diretorio central: acha o EOCD de tras para frente (ate 64 KiB de comentario) e percorre as entradas. */
export function lerDiretorio(dados: Uint8Array): EntradaZip[] {
  const v = new DataView(dados.buffer, dados.byteOffset, dados.byteLength);
  let eocd = -1;
  const limite = Math.max(0, dados.length - (0xffff + TAMANHO_EOCD));
  for (let i = dados.length - TAMANHO_EOCD; i >= limite; i--) {
    if (v.getUint32(i, true) === ASSINATURA_EOCD) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new ErroZip("formato", "Fim do diretorio central nao encontrado");

  const total = v.getUint16(eocd + 10, true);
  const tamanhoCentral = v.getUint32(eocd + 12, true);
  const inicio = v.getUint32(eocd + 16, true);
  if (total === 0xffff || tamanhoCentral === 0xffffffff || inicio === 0xffffffff) throw new ErroZip("zip64");

  // O diretorio central termina onde o EOCD comeca: se declara mais do que cabe, foi truncado.
  if (inicio + tamanhoCentral > eocd) throw new ErroZip("corrompido", "Diretorio central truncado");

  const entradas: EntradaZip[] = [];
  let p = inicio;
  for (let k = 0; k < total; k++) {
    if (p + TAMANHO_CENTRAL > dados.length || v.getUint32(p, true) !== ASSINATURA_CENTRAL) {
      throw new ErroZip("corrompido", "Diretorio central truncado ou invalido");
    }
    const flags = v.getUint16(p + 8, true);
    const comprimido = v.getUint32(p + 20, true);
    const tamanho = v.getUint32(p + 24, true);
    const nNome = v.getUint16(p + 28, true);
    const nExtra = v.getUint16(p + 30, true);
    const nComentario = v.getUint16(p + 32, true);
    const deslocamento = v.getUint32(p + 42, true);
    if (comprimido === 0xffffffff || tamanho === 0xffffffff || deslocamento === 0xffffffff) throw new ErroZip("zip64");
    const fim = p + TAMANHO_CENTRAL + nNome + nExtra + nComentario;
    if (fim > dados.length) throw new ErroZip("corrompido", "Entrada do diretorio central truncada");
    const nome = decodificarNome(dados.subarray(p + TAMANHO_CENTRAL, p + TAMANHO_CENTRAL + nNome), (flags & 0x800) !== 0);
    entradas.push({
      nome,
      pasta: nome.endsWith("/"),
      tamanho,
      comprimido,
      data: dataDos(v.getUint16(p + 14, true), v.getUint16(p + 12, true)),
      metodo: v.getUint16(p + 10, true),
      deslocamento,
      criptografado: (flags & 1) !== 0,
    });
    p = fim;
  }
  return entradas;
}
