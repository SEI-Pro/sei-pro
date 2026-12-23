import assert from "node:assert/strict";
import { parseHTML } from "linkedom";
import { conteudoDaCertidao, fetchCapturando, guardarParaEditor, lerEditor } from "../src/certidao/certidao";
import { enderecoDaMesmaOrigem, ID_BOTAO, recursoCertidao } from "../src/certidao/botao";
import { iniciar } from "../src/pagina/iniciar";
import { ambiente, definirConteudo, tique, type Ambiente } from "./ambiente";

type Teste = (nome: string, fn: () => void | Promise<void>) => Promise<void>;
const url = (c: string) => `chrome-extension://abc/${c}`;
const ligar = (...nomes: string[]) => JSON.stringify([{ configGeral: nomes.map((name) => ({ name, value: true })) }]);
const novo = (corpo: string): Document => (parseHTML(`<html><head></head><body>${corpo}</body></html>`) as unknown as { document: Document }).document;

const RESPOSTA = `<script>
atualizarArvore('controlador.php?acao=procedimento_visualizar&id_procedimento=1&infra_hash=abc');
infraAbrirJanela('controlador.php?acao=editor_montar&id_documento=77&infra_hash=z', 'janelaEditor_42_77', 1, 1);
</script>`;

function comDocumentoAssinado(a: Ambiente, assinado = true, interno = true): void {
  const id = /id_documento=(\d+)/.exec(a.quadro.url)![1]!;
  const s = a.arvore.doc.createElement("script");
  s.textContent =
    `Nos[0] = new infraArvoreNo("PROCESSO","1","","controlador.php?acao=arvore_visualizar&id_procedimento=1","ifrVisualizacao","00000.000001/2026-00","Processo","svg/processo.svg","","","","","","","","");\n` +
    `Nos[0].acoes = '<a href="controlador.php?acao=documento_escolher_tipo&amp;id_procedimento=1&amp;infra_hash=${"a".repeat(64)}"><img title="Incluir Documento"></a>';\n` +
    `Nos[1] = new infraArvoreNo("DOCUMENTO","${id}","PROCEDIMENTO","controlador.php?acao=arvore_visualizar&id_documento=${id}","ifrVisualizacao","Despacho 12 (0000${id})","Despacho","svg/${interno ? "documento_interno" : "documento_pdf"}.svg","","","","","","","","0000${id}");\n` +
    `Nos[1].src = 'controlador.php?acao=${interno ? "documento_visualizar" : "documento_download_anexo"}&amp;id_documento=${id}';\n` +
    (assinado ? `NosAcoes[0] = new infraArvoreAcao("ASSINATURA","${id}","${id}","","","Assinado\\nFulano","svg/assinatura.svg",true);\n` : "");
  a.arvore.doc.body.append(s);
}

export async function verificarCertidao(teste: Teste): Promise<void> {
  await teste("certidao: conteudo sem o QRCode da assinatura nem os links de alerta; editor lido da resposta", () => {
    const d = novo('<p>texto</p><table><tr><td><img alt="QRCode Assinatura"></td></tr></table><a onclick="alert(1)">x</a>');
    const html = conteudoDaCertidao(d)!;
    assert.ok(html.includes("texto"));
    assert.ok(!html.includes("QRCode") && !html.includes("alert"));
    assert.deepEqual(lerEditor(RESPOSTA), {
      url: "controlador.php?acao=editor_montar&id_documento=77&infra_hash=z",
      usuario: "42",
      recarregar: "controlador.php?acao=procedimento_visualizar&id_procedimento=1&infra_hash=abc",
    });
    assert.equal(lerEditor("nada"), null);
    // SEI 5: `iniciarEditor('<link>')`; SEI 6: `iniciarEditor('<id>','<link>')` (o primeiro texto entre aspas e o id, nao o link)
    assert.equal(
      lerEditor("  iniciarEditor('controlador.php?acao=editor_montar&amp;id_procedimento=1&amp;id_documento=81&amp;infra_hash=z');")?.url,
      "controlador.php?acao=editor_montar&id_procedimento=1&id_documento=81&infra_hash=z",
    );
    assert.equal(
      lerEditor("  iniciarEditor('39','controlador.php?acao=editor_montar&amp;id_procedimento=2&amp;id_documento=39&amp;infra_hash=z');")?.url,
      "controlador.php?acao=editor_montar&id_procedimento=2&id_documento=39&infra_hash=z",
    );
    assert.equal(lerEditor("// acao=editor_montar sem link entre aspas"), null);
    const guardado: Record<string, string> = {};
    guardarParaEditor({ setItem: (k, v) => void (guardado[k] = v) }, "<p>a</p>", "Despacho (1)");
    assert.equal(JSON.parse(guardado.dadosDocCertidao!), "<p>a</p>");
    assert.equal(JSON.parse(guardado.nomeDocCertidao!), "Despacho (1)");
  });

  await teste("certidao: o fetch embrulhado guarda so a resposta de POST que traz o editor", async () => {
    const vistos: string[] = [];
    const base = (async (_u: unknown, init?: RequestInit) => new Response(init?.method === "POST" ? RESPOSTA : RESPOSTA)) as typeof fetch;
    const f = fetchCapturando(base, (h) => vistos.push(h));
    await f("x");
    assert.equal(vistos.length, 0);
    const r = await f("x", { method: "POST" });
    assert.equal(vistos.length, 1);
    assert.equal(await r.text(), RESPOSTA, "a resposta original segue intacta");
  });

  await teste("certidao: botao so com a opcao ligada, documento interno assinado e link de Incluir Documento", async () => {
    const rodar = async (dados: string | undefined, preparar: (a: Ambiente) => void) => {
      const a = ambiente("sei5");
      preparar(a);
      await iniciar(a.quadro.doc, a.win, { lerDataValues: async () => dados, url, produto: "SEI Pro", avisar: () => {} }, [recursoCertidao()]);
      await tique(5);
      return a.quadro.doc.getElementById(ID_BOTAO);
    };
    assert.ok(await rodar(undefined, (a) => comDocumentoAssinado(a)), "ligada de fabrica (checkConfigValue)");
    assert.equal(await rodar(undefined, (a) => comDocumentoAssinado(a, false)), null, "sem assinatura");
    assert.equal(await rodar(undefined, (a) => comDocumentoAssinado(a, true, false)), null, "anexo");
    assert.equal(await rodar(JSON.stringify([{ configGeral: [{ name: "certidaosigilo", value: false }] }]), (a) => comDocumentoAssinado(a)), null, "opcao desligada");
    void ligar;
  });

  await teste("certidao: clique cria com o tipo da opcao, grava a sessao e abre o editor com acao_pro", async () => {
    const a = ambiente("sei5");
    comDocumentoAssinado(a);
    const { document: conteudo } = parseHTML("<html><body><p>Texto sigiloso</p></body></html>") as unknown as { document: Document };
    definirConteudo(a.quadro.doc.getElementById("ifrVisualizacao"), conteudo);
    const abertas: Array<{ url: string; nome: string }> = [];
    const pedidos: string[] = [];
    const sessao: Record<string, string> = {};
    (a.win as unknown as { sessionStorage: unknown }).sessionStorage = { setItem: (k: string, v: string) => void (sessao[k] = v) };
    const avisos: string[] = [];
    await iniciar(
      a.quadro.doc,
      a.win,
      { lerDataValues: async () => JSON.stringify([{ configGeral: [{ name: "certidaosigilo_nomedoc", value: "Certidão X" }] }]), url, produto: "SEI Pro", avisar: (t) => void avisos.push(t) },
      [
        recursoCertidao({
          criar: async (p) => {
            pedidos.push(p.tipo);
            return { ok: true, editor: lerEditor(RESPOSTA) };
          },
          abrir: (u, nome) => void abertas.push({ url: u, nome }),
        }),
      ],
    );
    await tique(5);
    (a.quadro.doc.getElementById(ID_BOTAO) as HTMLElement).click();
    await tique(10);
    assert.deepEqual(pedidos, ["Certidão X"]);
    assert.equal(abertas.length, 1);
    assert.match(abertas[0]!.url, /acao=editor_montar&id_documento=77.*#&acao_pro=set_certidao$/);
    assert.equal(abertas[0]!.nome, "janelaEditor_42_77");
    assert.ok(JSON.parse(sessao.dadosDocCertidao!).includes("Texto sigiloso"));
    assert.match(JSON.parse(sessao.nomeDocCertidao!), /^Despacho 12 \(/);
  });

  await teste("certidao: link do editor ou da arvore que nao e http(s) da mesma origem nao e aberto nem atribuido", () => {
    const win = { location: { href: "http://localhost:8800/sei/controlador.php?acao=arvore_visualizar" } } as unknown as Window;
    assert.equal(enderecoDaMesmaOrigem("controlador.php?acao=editor_montar&id=1", win), "http://localhost:8800/sei/controlador.php?acao=editor_montar&id=1");
    assert.equal(enderecoDaMesmaOrigem("javascript:alert(1)", win), null);
    assert.equal(enderecoDaMesmaOrigem("http://outro.exemplo/x", win), null);
    assert.equal(enderecoDaMesmaOrigem("data:text/html,x", win), null);
  });
}
