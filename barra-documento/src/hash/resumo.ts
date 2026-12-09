import { md5, sha256Puro } from "./md5";

export interface Resumo {
  md5: string;
  sha256: string;
}

/** SHA-256: o `crypto.subtle` quando a página é segura (mais rápido); senão, a versão própria. */
export async function sha256(dados: Uint8Array): Promise<string> {
  const subtle = (globalThis as { crypto?: { subtle?: SubtleCrypto } }).crypto?.subtle;
  if (subtle) {
    try {
      const copia = new Uint8Array(dados.byteLength);
      copia.set(dados);
      const r = await subtle.digest("SHA-256", copia.buffer);
      return [...new Uint8Array(r)].map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch {
      /* cai na versão própria */
    }
  }
  return sha256Puro(dados);
}

export async function resumir(dados: ArrayBuffer | Uint8Array): Promise<Resumo> {
  const bytes = dados instanceof Uint8Array ? dados : new Uint8Array(dados);
  return { md5: md5(bytes), sha256: await sha256(bytes) };
}
