import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { md5, sha256Puro } from "../src/hash/md5";
import { resumir, sha256 } from "../src/hash/resumo";

type Teste = (nome: string, fn: () => void | Promise<void>) => Promise<void>;
const txt = (s: string) => new TextEncoder().encode(s);

export async function verificarHash(teste: Teste): Promise<void> {
  await teste("md5: vetores da RFC 1321", () => {
    const vetores: Array<[string, string]> = [
      ["", "d41d8cd98f00b204e9800998ecf8427e"],
      ["a", "0cc175b9c0f1b6a831c399e269772661"],
      ["abc", "900150983cd24fb0d6963f7d28e17f72"],
      ["message digest", "f96b697d7cb7938d525a2f31aaf161d0"],
      ["abcdefghijklmnopqrstuvwxyz", "c3fcd3d76192e4007dfb496cca67e13b"],
      ["ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", "d174ab98d277d9f5a5611c2c9f419d9f"],
      ["12345678901234567890123456789012345678901234567890123456789012345678901234567890", "57edf4a22be3c955ac49da2e2107b67a"],
    ];
    for (const [entrada, esperado] of vetores) assert.equal(md5(txt(entrada)), esperado, `md5("${entrada.slice(0, 12)}")`);
  });

  await teste("sha256: vetores do NIST", () => {
    assert.equal(sha256Puro(txt("")), "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");
    assert.equal(sha256Puro(txt("abc")), "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
    assert.equal(
      sha256Puro(txt("abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq")),
      "248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1",
    );
  });

  await teste("md5 e sha256 proprios batem com o node:crypto em todos os tamanhos de 0 a 200 (bordas do preenchimento)", () => {
    for (let n = 0; n <= 200; n++) {
      const d = new Uint8Array(n).map((_, i) => (i * 31 + n) & 255);
      assert.equal(md5(d), createHash("md5").update(d).digest("hex"), `md5 ${n}`);
      assert.equal(sha256Puro(d), createHash("sha256").update(d).digest("hex"), `sha256 ${n}`);
    }
  });

  await teste("md5 e sha256 de 3 MiB aleatorios e de uma visao deslocada do buffer", () => {
    const d = new Uint8Array(3 * 1024 * 1024 + 17);
    for (let i = 0; i < d.length; i++) d[i] = (i * 2654435761) >>> 24;
    assert.equal(md5(d), createHash("md5").update(d).digest("hex"));
    assert.equal(sha256Puro(d), createHash("sha256").update(d).digest("hex"));
    const visao = d.subarray(5, 5 + 1000);
    assert.equal(md5(visao), createHash("md5").update(visao).digest("hex"));
  });

  await teste("resumir: usa crypto.subtle quando existe e a versao propria quando nao", async () => {
    const d = txt("conteudo do anexo");
    const esperado = { md5: createHash("md5").update(d).digest("hex"), sha256: createHash("sha256").update(d).digest("hex") };
    assert.deepEqual(await resumir(d), esperado);
    assert.deepEqual(await resumir(d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength)), esperado);
    const g = globalThis as { crypto?: unknown };
    const original = Object.getOwnPropertyDescriptor(globalThis, "crypto");
    Object.defineProperty(globalThis, "crypto", { configurable: true, value: {} });
    try {
      assert.equal(await sha256(d), esperado.sha256, "sem subtle (pagina http)");
    } finally {
      if (original) Object.defineProperty(globalThis, "crypto", original);
      else delete g.crypto;
    }
  });
}
