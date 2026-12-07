import { type EntradaZip, ErroZip } from "./leitor";

const ASSINATURA_LOCAL = 0x04034b50;
const TAMANHO_LOCAL = 30;
/** Teto do tamanho descomprimido de uma entrada (200 MiB). */
export const LIMITE_DESCOMPRIMIDO = 200 * 1024 * 1024;

async function inflar(dados: Uint8Array, esperado: number): Promise<Uint8Array> {
  const leitor = new Blob([dados as BlobPart]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
  const pedacos: Uint8Array[] = [];
  let total = 0;
  // Entrada nao confiavel (zip bomb): aborta assim que passa do tamanho declarado, sem expandir tudo.
  for (;;) {
    const { done, value } = await leitor.read();
    if (done) break;
    total += value.length;
    if (total > esperado) {
      await leitor.cancel();
      throw new ErroZip("corrompido", "Dados descomprimidos maiores que o declarado");
    }
    pedacos.push(value);
  }
  if (total !== esperado) throw new ErroZip("corrompido", "Tamanho descomprimido diferente do declarado");
  const saida = new Uint8Array(total);
  let p = 0;
  for (const pedaco of pedacos) {
    saida.set(pedaco, p);
    p += pedaco.length;
  }
  return saida;
}

/** Devolve o conteudo da entrada. Metodos 0 (stored) e 8 (deflate); criptografia e outros metodos nao sao suportados. */
export async function extrair(dados: Uint8Array, e: EntradaZip): Promise<Uint8Array> {
  if (e.criptografado) throw new ErroZip("nao-suportado", "Entrada criptografada");
  if (e.metodo !== 0 && e.metodo !== 8) throw new ErroZip("nao-suportado", `Metodo de compressao ${e.metodo}`);
  if (e.tamanho > LIMITE_DESCOMPRIMIDO) throw new ErroZip("grande-demais", "Entrada acima do limite de 200 MiB");
  const v = new DataView(dados.buffer, dados.byteOffset, dados.byteLength);
  const p = e.deslocamento;
  if (p + TAMANHO_LOCAL > dados.length || v.getUint32(p, true) !== ASSINATURA_LOCAL) {
    throw new ErroZip("corrompido", "Cabecalho local invalido");
  }
  // Nome e extra do cabecalho local podem diferir dos do diretorio central: usar os tamanhos locais.
  const inicio = p + TAMANHO_LOCAL + v.getUint16(p + 26, true) + v.getUint16(p + 28, true);
  const fim = inicio + e.comprimido;
  if (fim > dados.length) throw new ErroZip("corrompido", "Dados da entrada truncados");
  const bruto = dados.subarray(inicio, fim);
  if (e.metodo === 0) {
    if (e.comprimido !== e.tamanho) throw new ErroZip("corrompido", "Entrada sem compressao com tamanhos diferentes");
    return bruto.slice();
  }
  try {
    return await inflar(bruto, e.tamanho);
  } catch (erro) {
    throw erro instanceof ErroZip ? erro : new ErroZip("corrompido", "Dados deflate invalidos");
  }
}
