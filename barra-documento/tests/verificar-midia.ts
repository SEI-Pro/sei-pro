import assert from "node:assert/strict";
import { parseHTML } from "linkedom";
import { marcarParagrafos, numerarLinhas } from "../src/linha/numerar";
import { alternarZoom, ID_VIDEO, inserirVideo, instalarZoom, quadrosFilhos } from "../src/midia/midia";
import { ambiente, definirConteudo } from "./ambiente";

type Teste = (nome: string, fn: () => void | Promise<void>) => Promise<void>;
const novo = (corpo: string): Document => (parseHTML(`<html><head></head><body>${corpo}</body></html>`) as unknown as { document: Document }).document;

export async function verificarMidia(teste: Teste): Promise<void> {
  await teste("video: o <video> entra depois da area de informacao, mudo, com o link do anexo", () => {
    const d = novo('<div id="divArvoreInformacao"><a class="ancoraVisualizacaoArvore" href="x">v.mp4</a></div>');
    inserirVideo(d, d.getElementById("divArvoreInformacao")!, "http://h/controlador.php?acao=documento_download_anexo&id_anexo=1");
    const v = d.querySelector(`#${ID_VIDEO} video`)!;
    assert.ok(v);
    assert.equal(v.querySelector("source")!.getAttribute("src"), "http://h/controlador.php?acao=documento_download_anexo&id_anexo=1");
    assert.equal(d.getElementById("divArvoreInformacao")!.nextElementSibling!.id, ID_VIDEO);
    const antes = d.getElementById(ID_VIDEO);
    inserirVideo(d, d.getElementById("divArvoreInformacao")!, "http://h/controlador.php?acao=documento_download_anexo&id_anexo=1");
    assert.equal(d.getElementById(ID_VIDEO), antes, "mesma midia, no mesmo lugar: nao recria (o video nao reinicia)");
    inserirVideo(d, d.getElementById("divArvoreInformacao")!, "http://h/y");
    assert.equal(d.querySelectorAll(`#${ID_VIDEO}`).length, 1, "nao duplica");
    assert.equal(d.querySelector(`#${ID_VIDEO} source`)!.getAttribute("src"), "http://h/y", "outra midia troca");
  });

  await teste("imagem: zoom ajustado a largura e alternado pelo clique, sem onclick inline", () => {
    const d = novo('<img id="i" src="a.png">');
    const img = d.getElementById("i") as HTMLElement;
    instalarZoom(img);
    instalarZoom(img);
    assert.equal(img.style.width, "100%");
    assert.equal(img.style.cursor, "zoom-in");
    assert.equal(img.getAttribute("onclick"), null);
    alternarZoom(img);
    assert.equal(img.style.width, "");
    assert.equal(img.style.cursor, "zoom-out");
    assert.ok(!img.classList.contains("zoomInPro"));
  });

  await teste("quadros filhos: percorre o quadro da barra ate o documento", () => {
    const a = ambiente("sei41");
    const interno = novo("<img src=a.png>");
    definirConteudo(a.quadro.doc.getElementById("ifrVisualizacao"), interno);
    assert.ok(quadrosFilhos(a.quadro.doc).includes(interno));
  });

  await teste("linha numerada: so paragrafos com texto, uma vez, com o estilo no proprio documento", () => {
    const d = novo("<p>um</p><p> </p><p>dois</p><table><tr><td><p>tres</p></td></tr></table>");
    assert.equal(marcarParagrafos(d), 3);
    assert.equal(marcarParagrafos(d), 0);
    assert.equal(d.querySelectorAll("p.linhaNumerada").length, 3);
    assert.equal(d.querySelectorAll("style#seipro-linha-numerada").length, 1);
  });

  await teste("linha numerada: marca o documento do #ifrArvoreHtml, na carga e quando ele recarrega", () => {
    const pai = novo('<iframe id="ifrArvoreHtml"></iframe>');
    const conteudo = novo("<p>texto</p>");
    definirConteudo(pai.getElementById("ifrArvoreHtml"), conteudo);
    assert.equal(numerarLinhas(pai, {} as Window), true);
    assert.equal(conteudo.querySelectorAll("p.linhaNumerada").length, 1);
    assert.equal(numerarLinhas(pai, {} as Window), true);
    assert.equal(pai.getElementById("ifrArvoreHtml")!.hasAttribute("data-spro-linha"), true, "um unico ouvinte de load");
    assert.equal(numerarLinhas(novo("<p>x</p>"), {} as Window), false);
    // SEI 5: o proprio documento_visualizar e o texto, sem o filho #ifrArvoreHtml.
    const proprio = novo("<p>texto</p><p>outro</p>");
    Object.defineProperty(proprio, "location", { value: { href: "http://h/controlador.php?acao=documento_visualizar&id_documento=1" } });
    assert.equal(numerarLinhas(proprio, {} as Window), true);
    assert.equal(proprio.querySelectorAll("p.linhaNumerada").length, 2);
    const anexo = novo("<p>x</p>");
    Object.defineProperty(anexo, "location", { value: { href: "http://h/controlador.php?acao=arvore_processar_html" } });
    assert.equal(numerarLinhas(anexo, {} as Window), false, "o quadro do anexo nao e numerado");
  });
}
