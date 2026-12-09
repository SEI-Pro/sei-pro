import { celulasDaLinha, lerLinhas, nomeSeguro, pesquisouProcessos, titulosDasColunas } from "../src/modelo/pesquisa";
import { ATRASO_ENTRE_DOWNLOADS_MS, baixarDocumentos, dadosDaPesquisa, marcarVisualizacoes, pendentes, recursoPesquisa } from "../src/pagina/pesquisa";
import { documento } from "./fixtures";
import { checar, disparar, instalarDom, secao } from "./util";

const SEI3 = `<html><body><div id="conteudo"><form id="frmPesquisaProtocolo"></form>
<table class="resultado"><tr><td class="resTituloEsquerda"><a class="arvore" href="controlador.php?acao=procedimento_trabalhar&id_procedimento=1&infra_hash=aa">Processo de Compra N&ordm; 123.001/2026</a></td><td class="resTituloDireita"><a href="controlador.php?acao=documento_visualizar&id_documento=9&infra_hash=bb">0001234</a></td></tr>
<tr><td colspan="2">Um trecho do texto</td></tr>
<tr><td colspan="2"><table><tr><td><a>UNID</a></td><td><a>fulano</a></td><td>Data: 01/02/2026</td></tr></table></td></tr></table></div></body></html>`;

export async function verificarPesquisa(): Promise<void> {
  secao("Pesquisa SEI 4.1 (fixture real)");
  const doc = documento("sei41/pesquisa_resultado.html");
  const linhas = lerLinhas(doc);
  checar("lê as linhas do resultado", linhas.length === 10, linhas.length);
  const l0 = linhas[0]!;
  checar("protocolo e link do processo absolutos", !!l0.protocolo && !!l0.linkProcesso && /^https?:/.test(l0.linkProcesso), l0);
  checar("links vêm do DOM (com infra_hash)", linhas.every((l) => !l.linkProcesso || /infra_hash=/.test(l.linkProcesso)));
  const dh = documento("sei41/pesquisa_resultado.html");
  const alvo = [...dh.querySelectorAll("a")].find((a) => /acao=documento_visualizar/.test(a.getAttribute("href") ?? ""));
  if (alvo) alvo.setAttribute("href", "javascript:alert(1)//acao=documento_visualizar");
  checar("href que nao e http(s) e recusado", !!alvo && lerLinhas(dh).every((l) => !l.linkDocumento || /^https?:/.test(l.linkDocumento)) && lerLinhas(dh).some((l) => l.elDocumento === alvo && l.linkDocumento === null));
  if (alvo) alvo.setAttribute("href", "http://outro.example/sei/controlador.php?acao=documento_visualizar&id=1");
  checar("href de outra origem e recusado", lerLinhas(dh).some((l) => l.elDocumento === alvo && l.linkDocumento === null));
  const d = dadosDaPesquisa(doc);
  checar("CSV: colunas e linhas batem", d.linhas.length === 10 && d.linhas.every((r) => r.length === d.titulos.length));
  checar("pesquisa por processos tem menos colunas", titulosDasColunas(true).length < titulosDasColunas(false).length && !pesquisouProcessos(doc) === true);
  checar("célula sem ponto e vírgula no trecho", celulasDaLinha({ ...l0, trecho: "a;b" }, false)[3] === "a,b");
  const comDoc = linhas.filter((l) => l.elDocumento || l.elAnexo);
  const n = marcarVisualizacoes(doc, { open: () => null } as unknown as Window, () => {});
  checar("um olho por link de documento/anexo", n === comDoc.length + linhas.filter((l) => l.elDocumento && l.elAnexo).length && n > 0, { n, comDoc: comDoc.length });
  checar("idempotente", marcarVisualizacoes(doc, {} as Window, () => {}) === 0);
  checar("nome seguro", nomeSeguro('a/b:c*"d', "x") === "abcd" && nomeSeguro("", "x") === "x");

  secao("Pesquisa SEI 3 (seletores do legado)");
  const d3 = instalarDom(SEI3);
  const l3 = lerLinhas(d3);
  checar("lê uma linha", l3.length === 1);
  checar("protocolo, numero SEI, unidade e data", l3[0]?.protocolo === "123.001/2026" && l3[0]?.numeroSei === "0001234" && l3[0]?.unidade === "UNID" && l3[0]?.data === "01/02/2026", l3[0]);
  checar("link do documento", !!l3[0]?.linkDocumento);
  const ctx3 = { usarBase: () => {}, doc: d3, win: { location: { href: "http://x/sei/c.php" }, name: "", scrollTo: () => {} } as unknown as Window, config: {}, deps: {} } as never;
  recursoPesquisa(ctx3);
  checar("sem a barra do SEI, a de ferramentas entra antes da tabela", d3.querySelector("#conteudo > .spro-pesquisa-ferramentas + table.resultado") !== null);

  secao("baixar documentos");
  const doc2 = documento("sei41/pesquisa_resultado.html");
  const ls = lerLinhas(doc2);
  const com = pendentes(ls);
  const log: string[] = [];
  const esperas: number[] = [];
  const r = await baixarDocumentos(ls, {
    obterHtml: async (href) => (log.push(href), "<html><head><title>Doc X</title></head></html>"),
    salvarHtml: (nome) => log.push(`html:${nome}`),
    salvarAnexo: (_h, nome) => log.push(`anexo:${nome}`),
    esperar: async (ms) => void esperas.push(ms),
    estado: () => {},
  });
  checar("baixa cada pendente", r.baixados === com.length && r.falhas === 0 && com.length > 0, { r, n: com.length });
  checar("espera 2 s entre os downloads, não antes do primeiro", esperas.length === com.length - 1 && esperas.every((e) => e === ATRASO_ENTRE_DOWNLOADS_MS));
  checar("marca baixado e não repete", pendentes(ls).length === 0);
  const ls3 = lerLinhas(documento("sei41/pesquisa_resultado.html"));
  const r2 = await baixarDocumentos(ls3, {
    obterHtml: async () => { throw { codigo: "SEI_SESSAO_EXPIRADA" }; },
    salvarHtml: () => {}, salvarAnexo: () => {}, esperar: async () => {}, estado: () => {},
    pararSe: (e) => (e as { codigo?: string }).codigo === "SEI_SESSAO_EXPIRADA",
  });
  checar("para quando a sessão expira", r2.parou && r2.falhas >= 1 && r2.baixados === 0 || pendentes(ls3).every((l) => !l.linkDocumento));

  secao("recurso");
  const doc3 = documento("sei41/pesquisa_resultado.html");
  const win = { location: { href: "http://localhost/sei/controlador.php" }, name: "", scrollTo: () => {}, open: () => null } as unknown as Window;
  const ctx = { usarBase: () => {}, doc: doc3, win, config: {}, deps: {} } as never;
  recursoPesquisa(ctx);
  const botoes = [...doc3.querySelectorAll(".spro-pesquisa-ferramentas button")].map((b) => b.textContent?.trim());
  checar("barra com 3 botões", botoes.join() === "Baixar Lista,Copiar,Baixar Documentos", botoes.join());
  recursoPesquisa(ctx);
  checar("não duplica a barra", doc3.querySelectorAll(".spro-pesquisa-ferramentas").length === 1);
  const olho = doc3.querySelector("a.quickview") as HTMLElement | null;
  checar("olho presente e clicável", !!olho);
  if (olho) {
    const Dlg = (doc3.createElement("dialog") as unknown as { constructor: { prototype: Record<string, unknown> } }).constructor.prototype;
    Dlg.showModal = function (this: Element) { this.setAttribute("open", ""); };
    Dlg.close = function (this: Element) { this.removeAttribute("open"); };
    disparar(olho, "click");
    checar("clique abre o diálogo com o iframe do link da linha", !!doc3.querySelector("dialog iframe.spro-vis-quadro"));
  }
}
