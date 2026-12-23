import { readFileSync } from "node:fs";
import { parseHTML } from "linkedom";
import { converterGoogle } from "../../src/recursos/google/converter";
import { checar, igual, secao } from "../util";

const fixture = (nome: string): Document =>
  parseHTML(readFileSync(new URL(`../fixtures/${nome}`, import.meta.url), "utf8")).document as unknown as Document;

export function verificarGoogleConverter(): void {
  secao("google/converter: documento");
  const doc = fixture("google-doc.html");
  converterGoogle(doc);
  const corpo = doc.body;
  const html = corpo.innerHTML;
  const p = corpo.querySelectorAll("p");
  igual(
    "centralizado vira Texto_Centralizado; os outros, alinhado a esquerda; a classe de tabela fica",
    [p[0]?.getAttribute("class"), p[1]?.getAttribute("class"), corpo.querySelector("p:last-child")?.getAttribute("class")],
    ["Texto_Centralizado", "Texto_Alinhado_Esquerda", "Tabela_Texto_Alinhado_Esquerda"],
  );
  checar(
    "negrito e italico viram strong/em; o span com cor fica",
    /<strong><em>Titulo<\/em><\/strong>|<em><strong>Titulo<\/strong><\/em>/.test(html),
    html,
  );
  checar(
    "sublinhado, riscado, sub e sup",
    /<u>vermelho<\/u>/.test(html) && /<s>riscado<\/s>/.test(html) && /<sub>sub<\/sub>/.test(html) && /<sup>sup<\/sup>/.test(html),
    html,
  );
  checar(
    "span guarda so cor e fundo; sem eles e desembrulhado",
    /<span style="color:#ff0000;"><u>vermelho<\/u><\/span>/.test(html) &&
      html.includes("<s>riscado</s><sub>sub</sub><sup>sup</sup>sem cor<span") &&
      /<span style="background-color:#ffff00;">marcado<\/span>/.test(html),
    html,
  );
  checar(
    "lista: margem e padding ficam (line-height nao), item ganha paragrafo de tabela",
    corpo.querySelector("ul")?.getAttribute("style") === "margin-left:36pt;padding-left:0pt;" &&
      corpo.querySelector("li")?.getAttribute("style") === "margin-left:36pt;padding-left:0pt;" &&
      corpo.querySelector("li > p.Tabela_Texto_Alinhado_Esquerda")?.getAttribute("style") === "display:contents;" &&
      corpo.querySelector("li > p")?.textContent === "item",
    html,
  );
  igual("tabela centralizada", corpo.querySelector("table")?.getAttribute("style"), "margin:auto;");
  checar(
    "os demais elementos recebem o estilo em linha",
    /width:100pt;border-width:1pt/.test(corpo.querySelector("td")?.getAttribute("style") ?? "") &&
      /text-align:center/.test(corpo.querySelector("h1")?.getAttribute("style") ?? ""),
    html,
  );
  checar("nenhuma classe cN sobra", !/class="[^"]*\bc\d+\b/.test(html), html);

  {
    const alinhado = parseHTML(
      `<html><head><style>.c1{text-align:justify}.c2{text-align:right}.c3{text-align:center}</style></head><body>` +
        `<p class="c1">a</p><p class="c2">b</p><table><tbody><tr><td><p class="c1">c</p><p class="c2">d</p><p class="c3">e</p><p>f</p></td></tr></tbody></table></body></html>`,
    ).document as unknown as Document;
    converterGoogle(alinhado);
    igual(
      "justificado, direita e centro; na celula, a variante de tabela",
      [...alinhado.querySelectorAll("p")].map((e) => e.getAttribute("class")),
      [
        "Texto_Justificado",
        "Texto_Alinhado_Direita",
        "Tabela_Texto_Justificado",
        "Tabela_Texto_Alinhado_Direita",
        "Tabela_Texto_Centralizado",
        "Tabela_Texto_Alinhado_Esquerda",
      ],
    );
  }

  secao("google/converter: planilha");
  const planilha = fixture("google-planilha.html");
  converterGoogle(planilha);
  const b = planilha.body;
  const t = b.innerHTML;
  igual(
    "todas as abas, cada uma com o nome em negrito",
    [...b.querySelectorAll("p strong")].map((e) => e.textContent),
    ["Plan A", "Plan B"],
  );
  checar(
    "sem barra de abas, rodape, cabecalho de linha nem display:none",
    !b.querySelector("#top-bar") &&
      !b.querySelector("#footer") &&
      !b.querySelector("th.row-headers-background") &&
      !/display:\s*none/.test(t),
    t,
  );
  checar(
    "as colunas continuam alinhadas e as duas celulas aparecem",
    b.querySelectorAll("thead th").length === 1 && t.includes(">um</td>") && t.includes("dois"),
    t,
  );
  checar(
    "o estilo da celula (.ritz .waffle .s0) fica em linha",
    /background-color:#ffffff/.test(b.querySelector("td")?.getAttribute("style") ?? ""),
    t,
  );
  igual("o contentor das abas nao quebra o layout", b.querySelector("#sheets-viewport")?.getAttribute("style"), "display:contents;");
}
