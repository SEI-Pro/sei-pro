/** `sanitizarImportado` contra HTML hostil, no parser do jsdom (o linkedom nao serve ao DOMPurify). */
import { JSDOM } from "jsdom";
import { sanitizarImportado } from "../src/util/sanitizar";
import { checar, igual, secao } from "./util";

export function verificarSanitizar(): void {
  secao("util/sanitizar");
  const win = new JSDOM("").window as unknown as Window;
  const s = (html: string) => sanitizarImportado(html, win);

  const sujo = s(
    [
      "<html><head><style>p{}</style><meta http-equiv='refresh' content='0'><link rel='import' href='x'><base href='//x/'></head><body>",
      "<script>alert(1)</script><p onclick='alert(1)' onmouseover=alert(2)>a</p>",
      "<img src=x onerror=alert(3)><iframe src='https://x' srcdoc='<script>1</script>'></iframe>",
      "<object data=x></object><embed src=x><form action=x><input name=a><button formaction=javascript:1>b</button>texto do form</form>",
      "<a href='javascript:alert(4)'>j</a><a href=' JaVaScRiPt:alert(5)'>k</a><a href='vbscript:x'>v</a>",
      "<svg><script>alert(6)</script></svg><math><mi xlink:href='javascript:1'>m</mi></math>",
      "<!--{cke_protected}%3Cscript%3Ealert(7)%3C%2Fscript%3E-->",
      "<div data-spro-click='x' data-seipro-dica='y' data-cke-pa-onclick='alert(8)' data-cke-realelement='%3Ciframe%3E'>d</div>",
      "<cke:script src=x>z</cke:script></body></html>",
    ].join(""),
  );
  checar(
    "nada executavel sobra",
    !/<script|<style|<meta|<link|<base|<iframe|<object|<embed|<form|<input|<button|<svg|<math|<!--|\son\w+=|javascript:|vbscript:|data-spro|data-seipro|data-cke|<cke|alert\(/i.test(
      sujo,
    ),
    sujo,
  );
  checar("o texto em volta fica", sujo.includes("<p>a</p>") && sujo.includes("texto do form") && sujo.includes(">d</div>"), sujo);

  const limpo = [
    '<p class="Texto_Centralizado" style="color:red;" data-id="7"><span style="background-color:#ff0">t</span></p>',
    '<table border="1" style="margin:auto;"><tbody><tr><td colspan="2">c</td></tr></tbody></table>',
    '<img class="img-base64" src="data:image/png;base64,AAAA" alt="x"><img src="https://exemplo.gov.br/a.png">',
    '<p><a href="https://exemplo.gov.br/x" target="_blank" rel="noreferrer">link</a><em><strong><u><s>f</s></u></strong></em><sub>1</sub><sup>2</sup></p>',
  ].join("");
  igual("classe, estilo inline, data-id, tabela, imagens e links ficam", s(limpo), limpo);
  igual(
    "link que abre aba nova sem rel ganha noreferrer",
    s('<a href="https://x.gov.br/" target="_blank">l</a>'),
    '<a href="https://x.gov.br/" target="_blank" rel="noreferrer">l</a>',
  );
  igual(
    "img: so data: e https: ficam; srcset, poster e src relativo saem",
    s(
      [
        '<img src="controlador.php?acao=x" alt="a"><img src="/sei/a.png"><img src="http://x.gov.br/a.png">',
        '<img src="//x.gov.br/a.png"><img src="https://x.gov.br/a.png" srcset="a.png 1x, /b.png 2x">',
        '<img src="data:image/png;base64,AAAA"><video poster="/p.png"><source src="v.mp4" srcset="v2.mp4"></video>',
      ].join(""),
    ),
    '<img alt="a"><img><img><img><img src="https://x.gov.br/a.png"><img src="data:image/png;base64,AAAA"><video><source></video>',
  );
  igual("sem DOM utilizavel falha fechado", sanitizarImportado("<p>x</p>", {} as Window), "");
}
