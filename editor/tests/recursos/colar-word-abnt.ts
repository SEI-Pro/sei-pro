import { DOMParser } from "linkedom";
import { ehDoWord, letra, RECUO_ALINEA, recurso, transformar } from "../../src/recursos/colar-word-abnt";
import { checar, igual, secao } from "../util";

// biome-ignore lint/suspicious/noExplicitAny: falsos minimos
type Qualquer = any;

/** Paragrafo como o Word poe na area de transferencia, com numeracao automatica. */
const itemWord = (numero: string, nivel: number, texto: string, recuo = "0cm") =>
  `<p class=MsoListParagraphCxSpMiddle style='margin-left:${recuo};text-indent:-${recuo};text-align:justify;mso-list:l1 level${nivel} lfo2'>` +
  `<![if !supportLists]><span style='mso-list:Ignore'>${numero}<span style='font:7.0pt "Times New Roman"'>&nbsp;&nbsp; </span></span>` +
  `<![endif]>${texto}</p>`;

const word = (corpo: string) =>
  `<html xmlns:o="urn:schemas-microsoft-com:office:office"><head><meta name=Generator content="Microsoft Word 15"></head>` +
  `<body lang=PT-BR><!--StartFragment-->${corpo}<!--EndFragment--></body></html>`;

/** Paragrafos do HTML transformado: texto (sem nbsp) e style. */
function paragrafos(html: string): Array<{ texto: string; style: string; classe: string }> {
  const doc = new DOMParser().parseFromString(html, "text/html") as unknown as Document;
  return Array.from(doc.querySelectorAll("p")).map((p) => ({
    texto: (p.textContent ?? "").replace(/ /g, " ").replace(/\s+/g, " ").trim(),
    style: p.getAttribute("style") ?? "",
    classe: p.getAttribute("class") ?? "",
  }));
}

export function verificarColarWordAbnt(): void {
  const parser = new DOMParser() as unknown as globalThis.DOMParser;

  secao("colar-word-abnt: deteccao e utilitarios");
  checar("reconhece HTML do Word", ehDoWord(word("<p class=MsoNormal>x</p>")));
  checar("HTML comum nao e do Word", !ehDoWord("<p>texto</p>"));
  igual("letras das alineas", [1, 2, 26, 27].map(letra), ["a", "b", "z", "aa"]);
  const comum = "<html><body><p>1.1 texto comum</p></body></html>";
  igual(
    "sem nada do Word para mudar: devolve o mesmo HTML",
    transformar(word("<p class=MsoNormal>Texto.</p>"), parser),
    word("<p class=MsoNormal>Texto.</p>"),
  );
  checar("transformar nao quebra HTML comum", transformar(comum, parser).includes("1.1 texto comum"));

  secao("colar-word-abnt: numeracao automatica vira texto, na margem esquerda (NBR 6024 4.1 c)");
  const html = word(
    `<p class=MsoNormal style='text-align:justify'>3.2. O Contratado fica obrigado.</p>` +
      itemWord("3.3", 2, "– A CONTRATADA dever\u00e1 aceitar.") +
      itemWord("5.1.5", 3, "– Prestar as informa\u00e7\u00f5es.", "24.75pt") +
      itemWord("5.1.5.1.1.1", 6, "n\u00edvel além da quin\u00e1ria;") +
      itemWord("5.1.5.1.1.2", 6, "segundo n\u00edvel além da quin\u00e1ria.") +
      `<p class=MsoListParagraph style='margin-left:36.0pt;text-indent:-18.0pt;mso-list:l3 level1 lfo4'><![if !supportLists]>` +
      `<span style='mso-list:Ignore'>a)<span>&nbsp; </span></span><![endif]>al\u00ednea autom\u00e1tica;</p>` +
      `<p class=MsoNormal>b) al\u00ednea digitada.</p>` +
      `<p class=MsoListParagraph style='margin-left:36.0pt;text-indent:-18.0pt;mso-list:l2 level1 lfo3'><![if !supportLists]>` +
      `<span style='font-family:Symbol'><span style='mso-list:Ignore'>·<span>&nbsp; </span></span></span><![endif]>marcador</p>`,
  );
  const saida = transformar(html, parser);
  checar(
    "mantem o cabecalho do Word (o filtro de colagem do Word continua reconhecendo)",
    saida.includes("urn:schemas-microsoft-com:office"),
  );
  const ps = paragrafos(saida);
  igual(
    "textos: numeros do Word como texto; alem da quinaria vira alinea; sinal depois do numero mantido",
    ps.map((p) => p.texto),
    [
      "3.2. O Contratado fica obrigado.",
      "3.3 – A CONTRATADA dever\u00e1 aceitar.",
      "5.1.5 – Prestar as informa\u00e7\u00f5es.",
      "a) n\u00edvel além da quin\u00e1ria;",
      "b) segundo n\u00edvel além da quin\u00e1ria.",
      "a) al\u00ednea autom\u00e1tica;",
      "b) al\u00ednea digitada.",
      "· marcador",
    ],
  );
  checar(
    "itens numerados sem mso-list, sem recuo e sem deslocamento",
    [1, 2].every((i) => !/mso-list|margin-left|text-indent/.test(ps[i]?.style ?? "")),
  );
  checar("classe de lista do Word vira MsoNormal (nao vira lista do SEI)", ps[1]?.classe === "MsoNormal" && ps[2]?.classe === "MsoNormal");
  checar(
    "alineas com recuo (automatica e digitada)",
    [3, 4, 5, 6].every((i) => (ps[i]?.style ?? "").includes(`margin-left:${RECUO_ALINEA}`)),
  );
  checar("lista de marcadores continua lista do Word", (ps[7]?.style ?? "").includes("mso-list"));

  secao("colar-word-abnt: o que nao e indicativo fica como veio");
  const recuado = (texto: string) => `<p class=MsoNormal style='text-indent:35.4pt'>${texto}</p>`;
  const valores = ["1.500 unidades foram entregues.", "12.05.2026 foi a data.", "10.000,00 reais.", "12.10.2026 foi feriado."];
  const comValores = word(valores.map(recuado).join(""));
  igual("valor e data no inicio do paragrafo mantem o recuo", transformar(comValores, parser), comValores);
  checar("indicativo digitado perde o recuo", paragrafos(transformar(word(recuado("5.1.1 Objeto")), parser))[0]?.style === "");
  igual(
    "romano e letra com ponto mantem o ponto; numero perde o ponto final",
    paragrafos(transformar(word(itemWord("I.", 1, "Inciso") + itemWord("a.", 2, "Letra") + itemWord("2.", 1, "Item")), parser)).map(
      (p) => p.texto,
    ),
    ["I. Inciso", "a. Letra", "2 Item"],
  );
  igual(
    "alem da quinaria: outra lista com o mesmo numero recomeca em a)",
    paragrafos(transformar(word(["1.1.1.1.1.1", "1.1.1.1.1.2", "1.1.1.1.1.1"].map((n) => itemWord(n, 6, "x")).join("")), parser)).map(
      (p) => p.texto,
    ),
    ["a) x", "b) x", "a) x"],
  );

  secao("colar-word-abnt: opcao e versao");
  let registros = 0;
  const janela = {};
  const ctx = (versao: number, ligada: boolean): Qualquer => ({
    adaptador: { versao },
    doc: { addEventListener: () => registros++ },
    win: janela,
    checkOpcao: () => ligada,
  });
  recurso.iniciar?.(ctx(4, true));
  igual("CK4: nao registra", registros, 0);
  recurso.iniciar?.(ctx(5, true));
  igual("CK5: registra a escuta de colagem", registros, 1);
  recurso.iniciar?.(ctx(5, true));
  igual("CK5: so uma vez por janela", registros, 1);
}
