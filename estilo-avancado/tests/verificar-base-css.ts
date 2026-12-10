import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { checar, secao } from "./util";

export function verificarBaseCss(): void {
  secao("folha base");
  const css = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "estatico", "base.css"), "utf8");
  const semComentario = css.replace(/\/\*[\s\S]*?\*\//g, "");
  checar(
    "nenhuma cor literal (#hex, rgb(), hsl())",
    !/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(semComentario.replace(/\[[a-z-]+[*^$|~]?="[^"]*"(?:\s+[is])?\]/gi, "")),
  );
  checar("sem recurso externo", !/@import|url\((?!\s*["']?data:)/i.test(semComentario));
  const seletores = semComentario
    .split("{")
    .slice(0, -1)
    .map((b) => b.split("}").pop() ?? "")
    // as vírgulas de dentro de :is()/:has()/:not() não separam seletores
    // :where(:root[...]) (especificidade zero, ainda sob o tema) conta como o proprio :root[...]
    .map((b) => b.replace(/^(\s*):where\((:root\[data-spro-tema[^\]]*\])\)/, "$1$2"))
    .map((b) => b.replace(/\((?:[^()]|\([^()]*\))*\)/g, "()"))
    .join(",")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const fora = seletores.filter((s) => !s.startsWith(":root[data-spro-tema-ativo]") && !s.startsWith(':root[data-spro-tema="escuro"]'));
  checar(
    "todo seletor fica sob o tema ativo (:root[data-spro-tema-ativo] ou o atributo de esquema, que so existe com ele ligado)",
    fora.length === 0,
    fora.slice(0, 3),
  );
  // !important so nas regras que vencem os esquemas de cor do SEI (que o usam).
  const comImportante = semComentario
    .split("}")
    .filter((bloco) => /!important/.test(bloco))
    .map((bloco) => bloco.split("{")[0]?.trim() ?? "");
  const proibidas = comImportante.filter(
    (sel) =>
      !/\.infraCor|sparkling-modal-title|pesquisaPaginaSelecionada|infraAcaoBarraConjugada|body\.cke_editable|openNewTab|checkNaoAssinados|infraTrAtrasada|infraTdAtrasada|infraTrVermelha|infraTrAlerta|f5f6f7|infraMenu|data-ref|tool-item|tool-container|tool-items|infraTrSelecionada|infraTdSelecionada|table\.tablesorter|table\.infraTable|infraTrMarcada|infraTdMarcada|ed1c24|d8f5b9|tabelaOpcoes|tdOpcaoSigiloso|input-label-first|input-label-second|divComandos|divBotoesControleProcessos|divConsultarAndamento|panelDadosArvore|stickDadosArvore|divRelacionados/.test(
        sel,
      ),
  );
  checar("!important so nas classes de tema do SEI (.infraCor*, modal, paginacao)", proibidas.length === 0, proibidas.slice(0, 3));
}

export function verificarCascaCss(): void {
  for (const arquivo of ["casca", "controles"]) verificarFolhaSemExcecoes(arquivo);
  const casca = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "estatico", "casca.css"), "utf8");
  checar(
    "casca: menu recolhido (.infraAreaTelaEEscondeGrande) zera border-right para offsetWidth ser 0 no infraClicarMenuBootstrap",
    /#divInfraAreaTelaE\.infraAreaTelaEEscondeGrande\s*\{\s*border-right:\s*0/.test(casca),
  );
  verificarPapelSoNaTela();
}

/** Regras de topo (fora de qualquer @media) e as de cada @media, com o seletor e o corpo. */
function regrasPorMidia(css: string): { midia: string; seletor: string; corpo: string }[] {
  const regras: { midia: string; seletor: string; corpo: string }[] = [];
  let i = 0;
  const ler = (midia: string, fim: number) => {
    while (i < fim) {
      const abre = css.indexOf("{", i);
      if (abre < 0 || abre >= fim) return;
      const cabeca = css.slice(i, abre).trim();
      if (cabeca.startsWith("@media")) {
        // acha o "}" que fecha o bloco de @media (contando profundidade)
        let prof = 1;
        let j = abre + 1;
        while (j < css.length && prof > 0) {
          if (css[j] === "{") prof++;
          else if (css[j] === "}") prof--;
          j++;
        }
        i = abre + 1;
        ler(cabeca.replace(/^@media\s*/, ""), j - 1);
        i = j;
        continue;
      }
      const fecha = css.indexOf("}", abre);
      regras.push({ midia, seletor: cabeca, corpo: css.slice(abre + 1, fecha) });
      i = fecha + 1;
    }
  };
  ler("", css.length);
  return regras;
}

function verificarPapelSoNaTela(): void {
  const css = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "estatico", "controles.css"), "utf8").replace(
    /\/\*[\s\S]*?\*\//g,
    "",
  );
  const papel = regrasPorMidia(css).filter((r) => r.seletor.includes("[data-spro-papel]"));
  const vazadas = papel.filter((r) => r.midia !== "screen" && r.midia !== "print");
  checar("controles: o papel (borda, sombra, margem) so vale em @media screen", vazadas.length === 0, vazadas.map((r) => r.seletor));
  const naImpressao = papel.filter((r) => r.midia === "print");
  checar(
    "controles: impressao do documento sem o papel (nada de borda, sombra, padding ou margem)",
    naImpressao.length > 0 && naImpressao.every((r) => !/box-shadow|border|padding|margin|max-width/.test(r.corpo)),
  );
  checar(
    "controles: impressao do documento clara mesmo no tema escuro (color-scheme claro vence o inline da raiz, texto initial)",
    naImpressao.some((r) => /\[data-spro-papel\]$/.test(r.seletor) && /color-scheme:\s*light\s*!important/.test(r.corpo)) &&
      naImpressao.some((r) => /\bbody$/.test(r.seletor) && /color:\s*initial/.test(r.corpo)),
  );
  const importantes = regrasPorMidia(css).filter((r) => /!important/.test(r.corpo));
  checar(
    "controles: o unico !important e o color-scheme da impressao",
    importantes.every((r) => r.midia === "print" && r.corpo.replace(/color-scheme:\s*light\s*!important/, "").indexOf("!important") < 0),
    importantes.map((r) => r.seletor),
  );
}

function verificarFolhaSemExcecoes(arquivo: string): void {
  secao(`folha ${arquivo}`);
  const css = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "estatico", `${arquivo}.css`), "utf8");
  const semComentario = css.replace(/\/\*[\s\S]*?\*\//g, "");
  checar(`${arquivo}: nenhuma cor literal`, !/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(semComentario));
  checar(`${arquivo}: sem recurso externo`, !/@import|url\((?!\s*["']?data:)/i.test(semComentario));
  // Única exceção: na impressão do documento, o color-scheme claro precisa vencer o inline que o tema põe na raiz.
  const excecaoImpressao = arquivo === "controles" ? /color-scheme:\s*light\s*!important/g : /$^/g;
  checar(`${arquivo}: sem !important`, !/!important/.test(semComentario.replace(excecaoImpressao, "")));
  const seletores = semComentario
    .split("{")
    .slice(0, -1)
    .map((b) => b.split("}").pop() ?? "")
    // as vírgulas de dentro de :is()/:has()/:not() não separam seletores
    // :where(:root[...]) (especificidade zero, ainda sob o tema) conta como o proprio :root[...]
    .map((b) => b.replace(/^(\s*):where\((:root\[data-spro-tema[^\]]*\])\)/, "$1$2"))
    .map((b) => b.replace(/\((?:[^()]|\([^()]*\))*\)/g, "()"))
    .join(",")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const fora = seletores.filter((s) => !s.startsWith(":root[data-spro-tema-ativo]") && !/^(@keyframes|@media|from|to|\d+%)/.test(s));
  checar(`${arquivo}: todo seletor fica sob o tema ativo`, fora.length === 0, fora.slice(0, 3));
}
