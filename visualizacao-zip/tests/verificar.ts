import assert from "node:assert/strict";
import { extrair } from "../src/zip/extrair";
import { ErroZip, lerDiretorio } from "../src/zip/leitor";
import { verificarPagina } from "./verificar-pagina";
import { montarZip } from "./zip-de-teste";

let n = 0;
async function teste(nome: string, fn: () => void | Promise<void>) {
  await fn();
  console.log(`OK ${++n}: ${nome}`);
}

const bytes = (texto: string) => new TextEncoder().encode(texto);
const motivoDe = (fn: () => unknown) => {
  try {
    fn();
  } catch (e) {
    assert.ok(e instanceof ErroZip, `esperava ErroZip, veio ${String(e)}`);
    return e.motivo;
  }
  assert.fail("nao lancou");
};

await teste("lista nomes, pastas, tamanhos e datas", () => {
  const zip = montarZip([
    { nome: "docs/", metodo: 0 },
    { nome: "docs/a.txt", conteudo: bytes("ola mundo ola mundo"), metodo: 8, utf8: true },
    { nome: "b.bin", conteudo: bytes("xyz"), metodo: 0, utf8: true },
  ]);
  const e = lerDiretorio(zip);
  assert.deepEqual(
    e.map((x) => [x.nome, x.pasta, x.tamanho]),
    [
      ["docs/", true, 0],
      ["docs/a.txt", false, 19],
      ["b.bin", false, 3],
    ],
  );
  assert.ok(e[1].comprimido > 0 && e[1].metodo === 8);
  // A data DOS nao tem fuso: o Date sai em horario local, como o JSZip/legado mostrava.
  const d = e[1].data;
  assert.deepEqual([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds()], [2026, 11, 7, 10, 20, 30]);
});

await teste("extrai stored e deflate", async () => {
  const a = bytes("texto repetido ".repeat(50));
  const b = Uint8Array.from([0, 1, 2, 255, 128, 7]);
  const zip = montarZip([
    { nome: "a.txt", conteudo: a, metodo: 8, utf8: true },
    { nome: "b.bin", conteudo: b, metodo: 0, utf8: true },
  ]);
  const e = lerDiretorio(zip);
  assert.deepEqual(await extrair(zip, e[0]), a);
  assert.deepEqual(await extrair(zip, e[1]), b);
});

await teste("nome UTF-8 com flag", () => {
  const e = lerDiretorio(montarZip([{ nome: "relatório.pdf", conteudo: bytes("x"), utf8: true }]));
  assert.equal(e[0].nome, "relatório.pdf");
});

await teste("nome CP437 sem flag", () => {
  const e = lerDiretorio(montarZip([{ nome: Uint8Array.from([0x61, 0x82, 0x2e, 0x74, 0x78, 0x74]), conteudo: bytes("x") }]));
  assert.equal(e[0].nome, "aé.txt");
});

await teste("criptografado lança nao-suportado", async () => {
  const zip = montarZip([{ nome: "x.txt", conteudo: bytes("segredo"), criptografado: true, utf8: true }]);
  const e = lerDiretorio(zip);
  assert.equal(e[0].criptografado, true);
  await assert.rejects(
    () => extrair(zip, e[0]),
    (err) => err instanceof ErroZip && err.motivo === "nao-suportado",
  );
});

await teste("ZIP64 lança zip64", () => {
  const zip = montarZip([{ nome: "x.txt", conteudo: bytes("x") }], { totalNoEocd: 0xffff });
  assert.equal(
    motivoDe(() => lerDiretorio(zip)),
    "zip64",
  );
});

await teste("bytes aleatórios lançam formato", () => {
  const lixo = Uint8Array.from({ length: 300 }, (_, i) => (i * 37 + 11) & 0x7f);
  assert.equal(
    motivoDe(() => lerDiretorio(lixo)),
    "formato",
  );
});

await teste("diretório truncado lança corrompido", () => {
  const zip = montarZip([{ nome: "x.txt", conteudo: bytes("x"), utf8: true }], { truncarDiretorio: 10 });
  assert.equal(
    motivoDe(() => lerDiretorio(zip)),
    "corrompido",
  );
});

const rejeitaCom = (zip: Uint8Array, motivo: string) => {
  const e = lerDiretorio(zip);
  return assert.rejects(
    () => extrair(zip, e[0]),
    (err) => err instanceof ErroZip && err.motivo === motivo,
  );
};

await teste("deflate que expande além do tamanho declarado lança corrompido", async () => {
  const zeros = new Uint8Array(1024 * 1024);
  await rejeitaCom(montarZip([{ nome: "bomba.bin", conteudo: zeros, metodo: 8, utf8: true, tamanhoDeclarado: 1000 }]), "corrompido");
});

await teste("tamanho declarado acima do teto lança grande-demais", async () => {
  const declarado = 201 * 1024 * 1024;
  await rejeitaCom(
    montarZip([{ nome: "x.bin", conteudo: bytes("x"), metodo: 8, utf8: true, tamanhoDeclarado: declarado }]),
    "grande-demais",
  );
});

await teste("stored com comprimido diferente de tamanho lança corrompido", async () => {
  await rejeitaCom(montarZip([{ nome: "x.txt", conteudo: bytes("abcdef"), metodo: 0, utf8: true, tamanhoDeclarado: 3 }]), "corrompido");
});

await verificarPagina(teste);
