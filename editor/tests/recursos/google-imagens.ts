import { parseHTML } from "linkedom";
import { imagensParaDataUri } from "../../src/recursos/google/imagens";
import { checar, igual, secao } from "../util";

const ERRO = "[!Erro ao converter a imagem!]";
const docDe = (html: string): Document => parseHTML(`<!doctype html><html><body>${html}</body></html>`).document as unknown as Document;
const ENVELOPE =
  '<p><span style="overflow: hidden; display: inline-block"><img src="https://lh3.google.com/a.png" style="width: 10px; margin-left: -1px; margin-top: 0px; transform: rotate(0); overflow: hidden; display: inline"></span></p>';

export async function verificarGoogleImagens(): Promise<void> {
  secao("google/imagens: imagens em base64");
  {
    const doc = docDe(ENVELOPE);
    const pedidos: string[] = [];
    await imagensParaDataUri(doc, async (src) => {
      pedidos.push(src);
      return "data:image/png;base64,AAA";
    });
    const img = doc.querySelector("img");
    igual(
      "converte e marca img-base64",
      [pedidos, img?.getAttribute("src"), img?.getAttribute("class")],
      [["https://lh3.google.com/a.png"], "data:image/png;base64,AAA", "img-base64"],
    );
    checar("desembrulha o span", img?.parentElement?.tagName === "P" && !doc.querySelector("span"), doc.body.innerHTML);
    igual("tira o recorte do Google e mantem o tamanho", img?.getAttribute("style")?.replace(/[\s;]/g, ""), "width:10px");
  }
  {
    const doc = docDe(`${ENVELOPE}<p><img src="https://x/b.png"></p>`);
    let pedidos = 0;
    await imagensParaDataUri(doc, async () => {
      pedidos += 1;
      throw new Error("CORS");
    });
    igual("falha: uma tentativa por imagem e o aviso no lugar", [pedidos, doc.querySelectorAll("img").length], [2, 0]);
    igual("o aviso aparece uma vez por imagem", doc.body.textContent?.split(ERRO).length, 3);
    checar("vermelho sobre amarelo", /color:\s*#FF0000/i.test(doc.body.innerHTML) && /#FFFF00/i.test(doc.body.innerHTML));
  }
  {
    const doc = docDe(ENVELOPE);
    await imagensParaDataUri(doc, async () => "data:image/png;base64,AAA", ["jpeg", "gif"]);
    checar("tipo fora de arrImgPermitida vira aviso", !doc.querySelector("img") && !!doc.body.textContent?.includes(ERRO));
    const ok = docDe(ENVELOPE);
    await imagensParaDataUri(ok, async () => "data:image/png;base64,AAA", ["jpeg", "png"]);
    checar("tipo permitido fica", !!ok.querySelector("img.img-base64"), ok.body.innerHTML);
    const nada = docDe(ENVELOPE);
    let pedidos = 0;
    await imagensParaDataUri(nada, async () => {
      pedidos += 1;
      return "data:image/png;base64,AAA";
    }, []);
    igual("lista vazia: nenhuma imagem e nenhum pedido", [pedidos, nada.querySelectorAll("img").length], [0, 0]);
  }
  {
    const doc = docDe('<p><img src="controlador.php?acao=x"><img src="/sei/a.png"><img></p>');
    let pedidos = 0;
    await imagensParaDataUri(doc, async () => {
      pedidos += 1;
      return "data:image/png;base64,AAA";
    });
    igual("endereco relativo nunca vira pedido ao SEI", [pedidos, doc.querySelectorAll("img").length], [0, 0]);
  }
  {
    const doc = docDe(ENVELOPE);
    await imagensParaDataUri(doc, () => new Promise<string>(() => {}), undefined, 5);
    checar("imagem que nunca responde nao prende a importacao", !!doc.body.textContent?.includes(ERRO));
  }
}
