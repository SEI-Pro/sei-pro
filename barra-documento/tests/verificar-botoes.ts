import assert from "node:assert/strict";
import { configBarra, consultasBloqueadas, prefixoCitacao } from "../src/modelo/opcoes";
import { iniciar, MARCA } from "../src/pagina/iniciar";
import { ambiente, type Versao } from "./ambiente";

type Teste = (nome: string, fn: () => void | Promise<void>) => Promise<void>;

const IDS = ["iconBatchActions", "iconBatchDocs", "iconCompareDocs", "iconFerramentasPdf", "iconAIActions", "iconEstudioFluxo", "iconHistoricoProcessos"];
const url = (c: string) => `chrome-extension://abc/${c}`;
const desligar = (...nomes: string[]) => JSON.stringify([{ configGeral: nomes.map((name) => ({ name, value: false })) }]);
const ligar = (...nomes: string[]) => JSON.stringify([{ configGeral: nomes.map((name) => ({ name, value: true })) }]);

function deps(dataValues: unknown = undefined, produto = "SEI Pro") {
  const avisos: string[] = [];
  return { avisos, lerDataValues: async () => dataValues, url, produto, avisar: (t: string) => void avisos.push(t) };
}

export async function verificarBotoes(teste: Teste): Promise<void> {
  await teste("opcoes: padroes do legado (checkConfigValue liga, verifyConfigValue desliga)", () => {
    const c = configBarra(undefined, "sei.exemplo.gov.br");
    assert.equal(c.acoesLote, true);
    assert.equal(c.agenteIa, true);
    assert.equal(c.googleDocs, false);
    assert.equal(c.linhaNumerada, false);
    assert.equal(c.nomeCertidao, "Certidão");
    assert.equal(configBarra(desligar("ferramentasia"), "x.gov.br").agenteIa, false);
    assert.equal(configBarra(undefined, "x.gov.br", "ANTAQ Pro").agenteIa, false);
    assert.equal(configBarra(undefined, "x.gov.br", "ANTAQ Pro").estudioFluxo, false);
    assert.equal(configBarra(ligar("exportargoogledocs"), "x").googleDocs, true);
  });

  await teste("opcoes: consultas bloqueadas (checkHostLimit)", () => {
    assert.equal(consultasBloqueadas(undefined, "sei.sp.gov.br"), true);
    assert.equal(consultasBloqueadas(desligar("disablequery"), "sei.sp.gov.br"), false);
    assert.equal(consultasBloqueadas(ligar("disablequery"), "sei.exemplo.gov.br"), true);
    assert.equal(consultasBloqueadas(undefined, "sei.exemplo.gov.br"), false);
    assert.equal(configBarra(undefined, "sei.sp.gov.br").acoesLote, false, "ações em lote saem com as consultas bloqueadas");
    assert.equal(configBarra(undefined, "sei.sp.gov.br").comparar, true);
  });

  await teste("opcoes: citacao do nome do arquivo", () => {
    assert.equal(prefixoCitacao(""), "SEI nº ");
    assert.equal(prefixoCitacao("citacaodoc_2"), "SEI ");
    assert.equal(prefixoCitacao("citacaodoc_3"), "");
    assert.equal(prefixoCitacao("citacaodoc_5"), "Doc. SEI nº ");
  });

  for (const v of ["sei3", "sei41", "sei5"] as Versao[]) {
    await teste(`${v}: sete botoes na ordem do legado, com id, classe, imagem e titulo`, async () => {
      const a = ambiente(v);
      // a fixture do 4.1 e do SEI SP de treinamento (.sp.gov.br): ali as consultas vem bloqueadas de fabrica
      await iniciar(a.quadro.doc, a.win, deps(desligar("disablequery")));
      const barra = a.quadro.doc.getElementById("divArvoreAcoes");
      assert.ok(barra);
      const nossos = [...barra.querySelectorAll("a[data-spro-barra]")];
      assert.deepEqual(
        nossos.map((n) => n.id),
        IDS,
      );
      assert.equal(barra.lastElementChild?.id, "iconHistoricoProcessos", "no fim da barra");
      for (const n of nossos) {
        assert.ok(n.classList.contains("botaoSEI"));
        const img = n.querySelector("img.infraCorBarraSistema");
        assert.ok(img?.getAttribute("title") && img.getAttribute("alt") === img.getAttribute("title"));
      }
      assert.equal(a.quadro.doc.querySelector("#iconBatchActions img")?.getAttribute("src"), url("icons/menu/acao_lote.svg"));
      assert.match(a.quadro.doc.querySelector("#iconHistoricoProcessos img")?.getAttribute("src") ?? "", /^data:image\/svg\+xml,/);
      const pdf = a.quadro.doc.getElementById("iconFerramentasPdf") as HTMLAnchorElement;
      assert.equal(pdf.getAttribute("href"), url("html/ferramentas-pdf.html"));
      assert.equal(pdf.getAttribute("target"), "_blank");
      assert.equal(pdf.getAttribute("rel"), "noopener");
      assert.equal(a.quadro.doc.getElementById("iconEstudioFluxo")?.getAttribute("href"), url("html/fluxos.html"));
      // O SEI reescreve o target dos links da barra para o quadro da visualizacao: o clique abre a aba mesmo assim.
      pdf.setAttribute("target", "ifrVisualizacao");
      const abertas: unknown[][] = [];
      (a.win as unknown as { open: unknown }).open = (...args: unknown[]) => void abertas.push(args);
      pdf.click();
      assert.deepEqual(abertas, [[url("html/ferramentas-pdf.html"), "_blank", "noopener"]]);
    });
  }

  await teste("SEI SP (.sp.gov.br): sem Acoes e Documentos em Lote de fabrica", async () => {
    const a = ambiente("sei41");
    await iniciar(a.quadro.doc, a.win, deps());
    assert.deepEqual(
      [...a.quadro.doc.querySelectorAll("a[data-spro-barra]")].map((n) => n.id),
      ["iconCompareDocs", "iconFerramentasPdf", "iconAIActions", "iconEstudioFluxo", "iconHistoricoProcessos"],
    );
  });

  await teste("opcoes desligadas tiram o botao; ligar de novo nao duplica", async () => {
    const a = ambiente("sei5");
    await iniciar(a.quadro.doc, a.win, deps(desligar("comparardocumentos", "ferramentasia", "historicoproc")));
    const ids = [...a.quadro.doc.querySelectorAll("a[data-spro-barra]")].map((n) => n.id);
    assert.deepEqual(ids, ["iconBatchActions", "iconBatchDocs", "iconFerramentasPdf", "iconEstudioFluxo"]);
  });

  await teste("executa uma vez por documento (marca no <html>) e nao duplica se o SEI redesenhar a barra", async () => {
    const a = ambiente("sei5");
    const d = deps();
    await iniciar(a.quadro.doc, a.win, d);
    assert.equal(a.quadro.doc.documentElement.getAttribute(MARCA), "1");
    await iniciar(a.quadro.doc, a.win, d);
    assert.equal(a.quadro.doc.querySelectorAll("a[data-spro-barra]").length, 7);
    // o SEI redesenha a barra: os botoes dele chegam de novo e os nossos voltam, sem repeticao
    const barra = a.quadro.doc.getElementById("divArvoreAcoes")!;
    for (const n of barra.querySelectorAll("a[data-spro-barra]")) n.remove();
    barra.append(a.quadro.doc.createElement("span"));
    await new Promise((r) => setTimeout(r, 5));
    assert.equal(a.quadro.doc.querySelectorAll("a[data-spro-barra]").length, 7);
  });

  await teste("cede ao Modulo SEI Pro (meta no inicio do head e SEIPRO_MODULO invisivel)", async () => {
    const a = ambiente("sei5");
    const meta = a.quadro.doc.createElement("meta");
    meta.setAttribute("name", "seipro-modulo");
    a.quadro.doc.head.prepend(meta);
    await iniciar(a.quadro.doc, a.win, deps());
    assert.equal(a.quadro.doc.querySelectorAll("a[data-spro-barra]").length, 0);
    assert.equal(a.quadro.doc.documentElement.hasAttribute(MARCA), false);
  });

  await teste("sem barra com botoes do SEI, espera ate 9 s e desiste sem erro", async () => {
    const a = ambiente("sei5");
    a.quadro.doc.getElementById("divArvoreAcoes")!.replaceChildren();
    const p = iniciar(a.quadro.doc, a.win, deps());
    await new Promise((r) => setTimeout(r, 5));
    a.relogio.vencer();
    await p;
    assert.equal(a.quadro.doc.querySelectorAll("a[data-spro-barra]").length, 0);
  });

  await teste("clique despacha o evento no topo; sem o pacote pronto, avisa e nao dispara", async () => {
    const a = ambiente("sei5");
    const d = deps();
    await iniciar(a.quadro.doc, a.win, d);
    const eventos: string[] = [];
    for (const e of ["spro-acoes-lote-abrir", "spro-documentos-lote-abrir", "spro-comparador-abrir", "spro-historico-abrir"])
      a.topo.doc.addEventListener(e, () => void eventos.push(e));
    const clicar = (id: string) => (a.quadro.doc.getElementById(id) as HTMLElement).click();
    clicar("iconBatchActions");
    assert.deepEqual(eventos, [], "sem o atributo de pronto, nada dispara");
    assert.match(d.avisos.at(-1) ?? "", /Ações em Lote.*Recarregue a página/);
    for (const at of ["data-seipro-acoes-lote", "data-seipro-documentos-lote", "data-seipro-comparador", "data-seipro-historico"])
      a.topo.doc.documentElement.setAttribute(at, "1");
    clicar("iconBatchActions");
    clicar("iconBatchDocs");
    clicar("iconCompareDocs");
    clicar("iconHistoricoProcessos");
    assert.deepEqual(eventos, ["spro-acoes-lote-abrir", "spro-documentos-lote-abrir", "spro-comparador-abrir", "spro-historico-abrir"]);
  });

  await teste("agente: postMessage na janela de topo", async () => {
    const a = ambiente("sei41");
    const msgs: unknown[] = [];
    (a.win.top as unknown as { postMessage: (m: unknown, o: string) => void }).postMessage = (m) => void msgs.push(m);
    await iniciar(a.quadro.doc, a.win, deps());
    (a.quadro.doc.getElementById("iconAIActions") as HTMLElement).click();
    assert.deepEqual(msgs, [{ __seiProAgente: "abrir" }]);
  });
}
