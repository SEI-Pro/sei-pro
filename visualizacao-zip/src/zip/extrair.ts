import { type EntradaZip, ErroZip } from "./leitor";

const ASSINATURA_LOCAL = 0x04034b50;
const TAMANHO_LOCAL = 30;

async function inflar(dados: Uint8Array, esperado: number): Promise<Uint8Array> {
  const fluxo = new Blob([dados as BlobPart]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  const saida = new Uint8Array(await new Response(fluxo).arrayBuffer());
  if (saida.length !== esperado) throw new ErroZip("corrompido", "Tamanho descomprimido diferente do declarado");
  return saida;
}

/** Devolve o conteudo da entrada. Metodos 0 (stored) e 8 (deflate); criptografia e outros metodos nao sao suportados. */
export async function extrair(dados: Uint8Array, e: EntradaZip): Promise<Uint8Array> {
  if (e.criptografado) throw new ErroZip("nao-suportado", "Entrada criptografada");
  if (e.metodo !== 0 && e.metodo !== 8) throw new ErroZip("nao-suportado", `Metodo de compressao ${e.metodo}`);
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
  if (e.metodo === 0) return bruto.slice();
  try {
    return await inflar(bruto, e.tamanho);
  } catch (erro) {
    throw erro instanceof ErroZip ? erro : new ErroZip("corrompido", "Dados deflate invalidos");
  }
}
