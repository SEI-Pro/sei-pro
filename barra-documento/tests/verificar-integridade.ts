import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { recursoIntegridade } from "../src/hash/botao";
import { abrirJanelaHash, comparar, TITULO_JANELA } from "../src/hash/janela";
import { iniciar } from "../src/pagina/iniciar";
import { ambiente, tique, type Versao } from "./ambiente";

type Teste = (nome: string, fn: () => void | Promise<void>) => Promise<void>;
const url = (c: string) => `chrome-extension://abc/${c}`;
const resumoDe = (d: Uint8Array) => ({ md5: createHash("md5").update(d).digest("hex"), sha256: createHash("sha256").update(d).digest("hex") });

export async function verificarIntegridade(teste: Teste): Promise<void> {
  for (const v of ["sei3", "sei41", "sei5"] as Versao[]) {
    await teste(`${v}: o botao de integridade aparece no anexo e o download so acontece no clique`, async () => {
      const a = ambiente(v);
      const pedidos: string[] = [];
      const janelas: Array<{ nome: string }> = [];
      await iniciar(
        a.quadro.doc,
        a.win,
        { lerDataValues: async () => JSON.stringify([{ configGeral: [{ name: "disablequery", value: false }] }]), url, produto: "SEI Pro", avisar: () => {} },
        [
          recursoIntegridade({
            baixar: async (u) => {
              pedidos.push(u);
              return new TextEncoder().encode("anexo");
            },
            abrir: async (d) => {
              janelas.push({ nome: d.nome });
            },
          }),
        ],
      );
      await tique(5);
      const botao = a.quadro.doc.getElementById("iconIntegrityPro") as HTMLElement | null;
      assert.ok(botao, "botao presente");
      assert.equal(botao.getAttribute("data-spro-tip"), "Visualizar Código de Integridade (Hashcode)");
      assert.equal(botao.querySelector("img")?.getAttribute("src"), url("icons/menu/hashcode.svg"));
      assert.equal(a.quadro.doc.getElementById("divArvoreAcoes")?.lastElementChild, botao, "no fim da barra");
      assert.deepEqual(pedidos, [], "nenhuma requisicao antes do clique");
      botao.click();
      assert.equal(janelas.length, 1);
      assert.ok(janelas[0]!.nome.length > 0, "nome do documento selecionado na arvore");
    });
  }

  await teste("sem link de download (documento interno), nao ha botao e a espera termina", async () => {
    const a = ambiente("sei5");
    a.interno!.doc.querySelector("a.ancoraVisualizacaoArvore")!.setAttribute("href", "controlador.php?acao=outra");
    await iniciar(
      a.quadro.doc,
      a.win,
      { lerDataValues: async () => undefined, url, produto: "SEI Pro", avisar: () => {} },
      [recursoIntegridade({ baixar: async () => new Uint8Array() })],
    );
    await tique(5);
    assert.equal(a.quadro.doc.getElementById("iconIntegrityPro"), null);
    assert.equal(a.quadro.doc.documentElement.hasAttribute("data-spro-hash-espera"), false);
  });

  await teste("janela: mostra MD5 e SHA256 do anexo; erro de download vira aviso na janela", async () => {
    const a = ambiente("sei5");
    (globalThis as { document?: Document }).document = a.quadro.doc;
    const dados = new TextEncoder().encode("conteudo do anexo");
    const abertas: Array<{ titulo: string; conteudo: HTMLElement; largura?: number }> = [];
    const abrirModal = (o: { titulo: string; conteudo: HTMLElement; largura?: number }) => {
      abertas.push(o);
      return { fechar() {} };
    };
    const p = abrirJanelaHash({ abrirModal, baixar: async () => dados, nome: "Ofício 12 (0000018)" });
    assert.equal(abertas[0]?.titulo, TITULO_JANELA);
    assert.match(abertas[0]!.conteudo.textContent ?? "", /Carregando dados/);
    await p;
    const corpo = abertas[0]!.conteudo;
    const esperado = resumoDe(dados);
    assert.equal(corpo.querySelector(".spro-hash-valor.md5")?.textContent, esperado.md5);
    assert.equal(corpo.querySelector(".spro-hash-valor.sha256")?.textContent, esperado.sha256);
    assert.equal(corpo.querySelector("h3")?.textContent, "Ofício 12 (0000018)");
    assert.equal(corpo.querySelector(".spro-hash-comparar")?.hasAttribute("hidden"), true);
    (corpo.querySelector(".spro-hash-alternar") as HTMLElement).click();
    assert.equal(corpo.querySelector(".spro-hash-comparar")?.hasAttribute("hidden"), false);

    const falha: Array<{ conteudo: HTMLElement }> = [];
    await abrirJanelaHash({
      abrirModal: (o) => (falha.push(o), { fechar() {} }),
      baixar: async () => {
        throw new Error("HTTP 500");
      },
      nome: "x",
    });
    assert.match(falha[0]!.conteudo.textContent ?? "", /Não foi possível baixar o documento/);
  });

  await teste("comparar: arquivo igual e arquivo diferente", async () => {
    const a = ambiente("sei5");
    (globalThis as { document?: Document }).document = a.quadro.doc;
    const dados = new TextEncoder().encode("conteudo do anexo");
    let corpo!: HTMLElement;
    await abrirJanelaHash({ abrirModal: (o) => ((corpo = o.conteudo), { fechar() {} }), baixar: async () => dados, nome: "n" });
    const entrada = corpo.querySelector("input[type=file]") as HTMLInputElement;
    const escolher = async (texto: string) => {
      const bytes = new TextEncoder().encode(texto);
      Object.defineProperty(entrada, "files", { configurable: true, value: [{ arrayBuffer: async () => bytes.buffer }] });
      const Ev = (a.quadro.doc.defaultView as unknown as { Event: typeof Event }).Event;
      entrada.dispatchEvent(new Ev("change"));
      await tique(10);
      const s = corpo.querySelector(".spro-hash-saida")!;
      return { estado: s.getAttribute("data-resultado"), texto: s.textContent ?? "" };
    };
    const igual = await escolher("conteudo do anexo");
    assert.equal(igual.estado, "igual");
    assert.match(igual.texto, /idênticos/);
    const dif = await escolher("outro conteudo");
    assert.equal(dif.estado, "diferente");
    assert.match(dif.texto, /NÃO são idênticos/);
    assert.equal(comparar({ md5: "a", sha256: "b" }, { md5: "a", sha256: "c" }).iguais, false);
  });
}
