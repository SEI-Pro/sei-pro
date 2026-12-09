/**
 * MD5 e SHA-256 em TypeScript puro, sem biblioteca (o legado usava o CryptoJS). O MD5 não existe no `crypto.subtle`; o
 * SHA-256 só vem do `crypto.subtle` em página segura (https ou localhost), e há SEIs em http: por isso os dois têm versão
 * própria, conferida contra o `node:crypto` nos testes. MD5 serve aqui só para conferir arquivos (código de integridade
 * publicado pelo SEI), nunca para segurança.
 */

const rotl = (x: number, n: number): number => ((x << n) | (x >>> (32 - n))) >>> 0;
const rotr = (x: number, n: number): number => ((x >>> n) | (x << (32 - n))) >>> 0;

/** Os blocos de 64 bytes do dado, mais o preenchimento do padrão (0x80, zeros e o tamanho em bits de 64 bits). */
function* blocos(dados: Uint8Array, littleEndian: boolean): Generator<DataView> {
  const n = dados.length;
  const cheios = Math.floor(n / 64);
  for (let i = 0; i < cheios; i++) yield new DataView(dados.buffer, dados.byteOffset + i * 64, 64);
  const resto = n - cheios * 64;
  const cauda = new Uint8Array(resto + 9 > 64 ? 128 : 64);
  cauda.set(dados.subarray(cheios * 64));
  cauda[resto] = 0x80;
  const dv = new DataView(cauda.buffer);
  const baixo = (n << 3) >>> 0;
  const alto = Math.floor(n / 0x20000000);
  if (littleEndian) {
    dv.setUint32(cauda.length - 8, baixo, true);
    dv.setUint32(cauda.length - 4, alto, true);
  } else {
    dv.setUint32(cauda.length - 8, alto, false);
    dv.setUint32(cauda.length - 4, baixo, false);
  }
  for (let o = 0; o < cauda.length; o += 64) yield new DataView(cauda.buffer, o, 64);
}

const hex = (palavras: number[], littleEndian: boolean): string => {
  const dv = new DataView(new ArrayBuffer(palavras.length * 4));
  palavras.forEach((p, i) => dv.setUint32(i * 4, p >>> 0, littleEndian));
  return [...new Uint8Array(dv.buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

const SOBE = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
const K_MD5 = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) >>> 0);

export function md5(dados: Uint8Array): string {
  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;
  const m = new Uint32Array(16);
  for (const bloco of blocos(dados, true)) {
    for (let j = 0; j < 16; j++) m[j] = bloco.getUint32(j * 4, true);
    let a = a0;
    let b = b0;
    let c = c0;
    let d = d0;
    for (let i = 0; i < 64; i++) {
      let f: number;
      let g: number;
      if (i < 16) {
        f = (b & c) | (~b & d);
        g = i;
      } else if (i < 32) {
        f = (d & b) | (~d & c);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * i) % 16;
      }
      f = (f + a + K_MD5[i]! + m[g]!) >>> 0;
      a = d;
      d = c;
      c = b;
      b = (b + rotl(f, SOBE[(i >> 4) * 4 + (i % 4)]!)) >>> 0;
    }
    a0 = (a0 + a) >>> 0;
    b0 = (b0 + b) >>> 0;
    c0 = (c0 + c) >>> 0;
    d0 = (d0 + d) >>> 0;
  }
  return hex([a0, b0, c0, d0], true);
}

const K_SHA = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
  0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
  0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
  0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

export function sha256Puro(dados: Uint8Array): string {
  const h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const w = new Uint32Array(64);
  for (const bloco of blocos(dados, false)) {
    for (let i = 0; i < 16; i++) w[i] = bloco.getUint32(i * 4, false);
    for (let i = 16; i < 64; i++) {
      const w15 = w[i - 15]!;
      const w2 = w[i - 2]!;
      const s0 = rotr(w15, 7) ^ rotr(w15, 18) ^ (w15 >>> 3);
      const s1 = rotr(w2, 17) ^ rotr(w2, 19) ^ (w2 >>> 10);
      w[i] = (w[i - 16]! + s0 + w[i - 7]! + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, hh] = h as [number, number, number, number, number, number, number, number];
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + K_SHA[i]! + w[i]!) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      hh = g;
      g = f;
      f = e;
      e = (d + t1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) >>> 0;
    }
    const novo = [a, b, c, d, e, f, g, hh];
    for (let i = 0; i < 8; i++) h[i] = (h[i]! + novo[i]!) >>> 0;
  }
  return hex(h, false);
}
