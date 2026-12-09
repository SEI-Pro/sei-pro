import assert from "node:assert/strict";
import { parseHTML } from "linkedom";
import { recursoExportar } from "../src/exportar/barra";
import { nomeDoArquivo } from "../src/exportar/html";
import { iniciar } from "../src/pagina/iniciar";
import { ambiente, definirConteudo, tique, type Ambiente, type Versao } from "./ambiente";

type Teste = (nome: string, fn: () => void | Promise<void>) => Promise<void>;
const url = (c: string) => `chrome-extension://abc/${c}`;
const ligar = (...nomes: string[]) => JSON.stringify([{ configGeral: nomes.map((name) => ({ name, value: true })) }]);

/** Soma à árvore real (a das fixtures vem sem os `Nos[n]`) o nó do documento interno mostrado, como o SEI o escreve. */
function comDocumentoInterno(a: Ambiente, versao: Versao, extras = ""): string {
  const id = /id_documento=(\d+)/.exec(a.quadro.url)![1]!;
  const src = `controlador.php?acao=documento_visualizar&amp;acao_origem=arvore_visualizar&amp;id_documento=${id}&amp;infra_hash=0`;
  const script = a.arvore.doc.createElement("script");
  script.textContent =
    `Nos[0] = new infraArvoreNo("PROCESSO","1","","controlador.php?acao=arvore_visualizar&id_procedimento=1","ifrVisualizacao","00000.000001/2026-00","Processo","svg/processo.svg","","","","","","","","");\n` +
    `Nos[1] = new infraArvoreNo("DOCUMENTO","${id}","PROCEDIMENTO","controlador.php?acao=arvore_visualizar&id_documento=${id}","ifrVisualizacao","Despacho 12 (0000${id})","Despacho","svg/documento_interno.svg","","","","","","","","0000${id}");\n` +
    `Nos[1].src = '${src}';\n${extras}`;
  a.arvore.doc.body.append(script);
  const { document: conteudo } = parseHTML("<html><head><title>Doc</title></head><body><p>Texto do documento</p></body></html>") as unknown as { document: Document };
  const quadroId = versao === "sei3" ? "ifrArvoreHtml" : "ifrVisualizacao";
  let ifr = a.quadro.doc.getElementById(quadroId);
  if (!ifr) {
    ifr = a.quadro.doc.createElement("iframe");
    ifr.id = quadroId;
    a.quadro.doc.body.append(ifr);
  }
  definirConteudo(ifr, conteudo);
  return id;
}

async function montar(a: Ambiente, dados: string | undefined, confirmar = async () => true) {
  const avisos: string[] = [];
  await iniciar(a.quadro.doc, a.win, { lerDataValues: async () => dados, url, produto: "SEI Pro", avisar: (t) => void avisos.push(t) }, [recursoExportar({ confirmar })]);
  await tique(5);
  return { avisos, botoes: [...a.quadro.doc.querySelectorAll<HTMLAnchorElement>("a.openNewTab")] };
}

export async function verificarExportar(teste: Teste): Promise<void> {
  await teste("nome do arquivo: titulo (citacao + numero SEI)", () => {
    assert.equal(nomeDoArquivo("SEI nº ", "Despacho 12", "0001234"), "Despacho 12 (SEI nº 0001234)");
    assert.equal(nomeDoArquivo("", "", ""), "documento");
  });

  for (const v of ["sei3", "sei41", "sei5"] as Versao[]) {
    await teste(`${v}: tres botoes no documento interno, nova aba com o link do conteudo, sem requisicao`, async () => {
      const a = ambiente(v);
      const id = comDocumentoInterno(a, v);
      const { botoes } = await montar(a, undefined);
      assert.equal(botoes.length, 3);
      assert.deepEqual(botoes.map((b) => b.getAttribute("data-spro-tip")).filter(Boolean), ["Baixar documento (HTML)", "Baixar documento (DOCX)"]);
      assert.match(botoes[0]!.getAttribute("href") ?? "", new RegExp(`documento_visualizar.*id_documento=${id}`));
      assert.equal(botoes[0]!.getAttribute("target"), "_blank");
      const de = a.quadro.doc.querySelectorAll("a.openNewTab").length;
      await montar(a, undefined);
      assert.equal(a.quadro.doc.querySelectorAll("a.openNewTab").length, de, "nao duplica");
    });
  }

  await teste("documento de pasta aberta depois: os Nos do #ifrPasta valem (nova aba e exportar), sem requisicao", async () => {
    const a = ambiente("sei5");
    const id = /id_documento=(\d+)/.exec(a.quadro.url)![1]!;
    const s = a.arvore.doc.createElement("script");
    s.textContent = `Nos[0] = new infraArvoreNo("PROCESSO","1","","controlador.php?acao=arvore_visualizar&id_procedimento=1","ifrVisualizacao","00000.000001/2026-00","Processo","svg/processo.svg","","","","","","","","");\n`;
    a.arvore.doc.body.append(s);
    const pasta = a.arvore.doc.createElement("iframe");
    pasta.id = "ifrPasta";
    a.arvore.doc.body.append(pasta);
    const { document: dp } = parseHTML("<html><body></body></html>") as unknown as { document: Document };
    // A resposta da pasta e JavaScript que o navegador mostra como texto; nos comentarios do documento do quadro.
    dp.body.append(
      dp.createComment(
        `Nos[3] = new infraArvoreNo("DOCUMENTO","${id}","PASTA1","controlador.php?acao=arvore_visualizar&id_documento=${id}","ifrVisualizacao","Despacho 12 (0000${id})","Despacho","svg/documento_interno.svg","","","","","","","","0000${id}");\nNos[3].src = 'controlador.php?acao=documento_visualizar&amp;id_documento=${id}';`,
      ),
    );
    definirConteudo(pasta, dp);
    const { document: conteudo } = parseHTML("<html><body><p>texto</p></body></html>") as unknown as { document: Document };
    definirConteudo(a.quadro.doc.getElementById("ifrVisualizacao"), conteudo);
    const { botoes } = await montar(a, undefined);
    assert.equal(botoes.length, 3);
    assert.match(botoes[0]!.getAttribute("href") ?? "", /documento_visualizar/);
  });

  await teste("Google Docs: so com a opcao ligada; documento sigiloso nao exporta", async () => {
    const a = ambiente("sei5");
    comDocumentoInterno(a, "sei5");
    const { botoes } = await montar(a, ligar("exportargoogledocs"));
    assert.equal(botoes.length, 4);
    const gd = botoes.find((b) => b.getAttribute("data-spro-tip") === "Exportar para Google Docs");
    assert.ok(gd);
  });

  await teste("sem o link documento_visualizar (anexo) nao ha botoes de exportacao", async () => {
    const a = ambiente("sei5");
    const { botoes } = await montar(a, undefined);
    assert.equal(botoes.length, 0);
  });
}
