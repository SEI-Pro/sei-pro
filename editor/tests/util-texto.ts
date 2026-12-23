import { escaparHtml } from "../src/util/html";
import { hashTags, semAcentos } from "../src/util/texto";
import { igual, secao } from "./util";

export function verificarUtilTexto(): void {
  secao("util/html e util/texto");
  igual(
    "escaparHtml: & < > aspas e apostrofo",
    escaparHtml(`<a href='x'>"&"</a>`),
    "&lt;a href=&#39;x&#39;&gt;&quot;&amp;&quot;&lt;/a&gt;",
  );
  igual("semAcentos", semAcentos("Ação Técnica ÀÊ"), "Acao Tecnica AE");
  // a mesma regex do `getHashTagsPro`: o intervalo `+-\u00a7` inclui numeros, sinais e `_`; `. , : /` saem do nome
  igual(
    "hashTags: comeco de texto ou depois de espaco, pontuacao fora",
    hashTags("#processo de #hoje, #documento+2 e #prazo_1: x#nao\n#fim."),
    ["processo", "hoje", "documento+2", "prazo_1", "fim"],
  );
  igual("hashTags: sem campo", hashTags("nada aqui"), []);
}
