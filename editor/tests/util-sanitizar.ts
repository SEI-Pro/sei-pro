/** `sanitizarImportado` contra HTML hostil, no parser do jsdom (o linkedom nao serve ao DOMPurify). */
import { JSDOM } from "jsdom";
import { urlExterna } from "../src/util/recurso";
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
  const noSei = new JSDOM("", { url: "https://sei.exemplo.gov.br/sei/controlador.php?acao=editor_montar" }).window as unknown as Window;
  const AVISO = '<span style="color:#FF0000;"><span style="background-color:#FFFF00;">[!Imagem não importada]</span></span>';
  for (const src of [
    "controlador.php?acao=x",
    "/sei/a.png",
    "//x.gov.br/a.png",
    "http://x.gov.br/a.png",
    "https:controlador.php?x",
    "https:/sei/x",
    "https://sei.exemplo.gov.br/sei/controlador.php?acao=sair",
    "HTTPS://SEI.exemplo.gov.br:8443/x",
    "https://sei.exemplo.gov.br./x",
    "https://usuario@sei.exemplo.gov.br/x",
    "data:text/html;base64,AAAA",
    "javascript:alert(1)",
  ])
    igual(`img recusada vira aviso: ${src}`, sanitizarImportado(`<p><img src="${src}" alt="a">fim</p>`, noSei), `<p>${AVISO}fim</p>`);
  // quem baixa usa o texto cru: com U+00A0 na frente o navegador o resolve contra a pagina do SEI
  igual("U+00A0 antes do https nao e endereco externo", urlExterna("\u00a0https://x/../../../controlador.php", "sei.exemplo.gov.br"), false);
  igual("espaco comum nas bordas continua valendo", urlExterna(" https://x.gov.br/a.png\n", "sei.exemplo.gov.br"), true);
  igual("img sem src tambem", sanitizarImportado("<p><img></p>", noSei), `<p>${AVISO}</p>`);
  igual(
    "https de fora e data:image ficam; srcset sai; video, audio e source nao entram",
    sanitizarImportado(
      '<img src="https://x.gov.br/a.png" srcset="a.png 1x, /b.png 2x"><img src="data:image/png;base64,AAAA"><video poster="/p.png"><source src="v.mp4"></video><audio src="a.mp3"></audio><table background="/sei/x"><tbody></tbody></table>',
      noSei,
    ),
    '<img src="https://x.gov.br/a.png"><img src="data:image/png;base64,AAAA"><table><tbody></tbody></table>',
  );
  igual(
    "style: sai o que busca recurso, o que tem escape e as propriedades com prefixo de navegador",
    s(
      [
        "<p style=\"color:red; background:url(/sei/x); background-image:URL('https://x'); width:1px\">a</p>",
        "<p style=\"background-image:image-set('a.png' 1x); b:-webkit-image-set('a' 1x); c:image('a'); d:u\\72l(x)\">b</p>",
        '<p style="-webkit-transform: rotate(0.00rad) translateZ(0px); -moz-x:1; margin-left:2px">c</p>',
        '<p style="background:url(&quot;a;b&quot;);color:blue">d</p>',
      ].join(""),
    ),
    '<p style="color:red;width:1px;">a</p><p>b</p><p style="margin-left:2px;">c</p><p style="color:blue;">d</p>',
  );
  igual("sem DOM utilizavel falha fechado", sanitizarImportado("<p>x</p>", {} as Window), "");
}
