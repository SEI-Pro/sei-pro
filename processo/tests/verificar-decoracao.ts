/**
 * Decoração da árvore: o orquestrador (`ligarDecoracao`: uma passada logo, outra a cada pasta aberta depois e a cada
 * mudança da árvore, sem reagir às próprias mudanças) e a numeração dos documentos. A árvore é a fixture real do SEI 4.1
 * (sem `a.clipboard`, a classe que o menu legado punha e de que a numeração antiga dependia), montada como a
 * `InfraArvore.js` do SEI monta; o SEI 5 é sintético (`data-serialtip` no ícone); a pasta aberta depois vem da árvore falsa.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { lerDocumentosDaPagina } from "@nucleo/dominio/arvore";
import { definirAnalisador } from "@nucleo/sessao/dom";
import { DOMParser } from "linkedom";
import { chaveTamanhoPasta } from "../src/modelo/constantes";
import { colorirMarcadores } from "../src/pagina/decoracao/coresMarcadores";
import { converterDicas, ligarDicaAssinatura } from "../src/pagina/decoracao/dicaAssinatura";
import { quebrarEmDuasLinhas } from "../src/pagina/decoracao/duasLinhas";
import { ancorasDeDocumento, type Decorador, ligarDecoracao } from "../src/pagina/decoracao/ligar";
import { decoradorDeNaoAssinados, destacarNaoAssinados } from "../src/pagina/decoracao/naoAssinados";
import { decoradorDeNumeracao, numerarDocumentos, tamanhoDaPastaNaTela } from "../src/pagina/decoracao/numeracao";
import { numeroDoDocumento, numeroDoRotulo } from "../src/pagina/decoracao/numeroDoDocumento";
import { marcarLayoutNovo } from "../src/pagina/marca";
import { montarArvoreFalsa } from "./arvore-sei-falsa";
import { checar, disparar, instalarDom, secao, tique } from "./util";

const AQUI = dirname(fileURLToPath(import.meta.url));
const FIXTURES = join(AQUI, "../../sei-nucleo/tests/fixtures");

definirAnalisador((html) => new DOMParser().parseFromString(html, "text/html") as unknown as Document);

interface No {
  tipo: string;
  id: string;
  pai: string | null;
}

/** Os nós da fixture, na ordem do SEI (`Nos[n] = new infraArvoreNo("TIPO","id","pai",...)`). */
function nosDaFixture(nome: string): No[] {
  const html = readFileSync(join(FIXTURES, `sei41/${nome}.html`), "utf8");
  return [...html.matchAll(/new infraArvoreNo\("([A-Z_]+)","([^"]+)",(null|"[^"]*")/g)].map((m) => ({
    tipo: m[1] as string,
    id: m[2] as string,
    pai: m[3] === "null" ? null : (m[3] as string).slice(1, -1),
  }));
}

interface Montagem {
  /** `sei5`: o ícone do documento tem `data-serialtip` (SEI 5). */
  sei5?: boolean;
  /** Pastas abertas e carregadas; as outras ficam com o "Aguarde...". Padrão: as que têm filhos na fixture. */
  abertas?: ReadonlySet<string>;
  /** Monta todos os nós soltos sob o processo, sem pastas. */
  semPastas?: boolean;
  /** Diretório das imagens de ligação da árvore (`join.gif`): o SEI 3 usa `/infra_js/arvore/`, o 4 e o 5 `/infra_js/arvore/24/`. */
  dirImagens?: string;
  /** Rótulo de cada documento (id -> texto do nó); sem ele, `No <id>`. */
  rotulos?: ReadonlyMap<string, string>;
}

/** O DOM do quadro da árvore como a `InfraArvore.js` monta: linhas planas terminadas por `<span><br></span>`, filhos num `<div>`. */
function montarDom(nos: No[], m: Montagem = {}): Document {
  const raiz = nos.find((n) => n.pai === null) as No;
  const extra = m.sei5 ? 'data-serialtip="popover-content"' : 'data-toggle="popover"';
  const linha = (n: No) =>
    `<img src="${m.dirImagens ?? "infra_js/arvore/"}join.gif"><a id="anchorImg${n.id}" ${extra} href="#"><img id="icon${n.id}" src="svg/documento_interno.svg"></a><a id="anchor${n.id}" class="infraArvoreNo" target="ifrConteudoVisualizacao" href="#"><span id="span${n.id}">${m.rotulos?.get(n.id) ?? `No ${n.id}`}</span></a><span><br></span>`;
  const filhos = (pai: string): string =>
    nos
      .filter((n) => n.pai === pai)
      .map((n) => (n.tipo === "PASTA" ? pasta(n) : linha(n)))
      .join("");
  const pasta = (p: No) => {
    const k = p.id.replace("PASTA", "");
    const aberta = m.abertas ? m.abertas.has(p.id) : nos.some((n) => n.pai === p.id);
    const corpo = aberta
      ? filhos(p.id)
      : `<a id="anchorImgAGUARDE${k}"><img></a><a id="anchorAGUARDE${k}" class="infraArvoreNo"><span id="spanAGUARDE${k}">Aguarde...</span></a><span><br></span>`;
    return `<a id="ancjoin${p.id}" href="javascript:void(0);"><img id="join${p.id}" src="minus.gif"></a><a id="anchorImg${p.id}"><img id="icon${p.id}" src="svg/pasta.svg"></a><a id="anchor${p.id}" href="javascript:abrirFecharPasta('${p.id}');" class="infraArvoreNo"><span id="span${p.id}">${k}</span></a><span><br></span><div id="div${p.id}" class="infraArvore" style="display: ${aberta ? "block" : "none"};">${corpo}</div>`;
  };
  const corpo = m.semPastas
    ? nos
        .filter((n) => n.pai !== null && n.tipo !== "PASTA")
        .map(linha)
        .join("")
    : filhos(raiz.id);
  return instalarDom(
    `<html><head></head><body><form id="frmArvore"><div id="divArvore" class="infraArvore"><a id="anchorImg${raiz.id}"><img id="icon${raiz.id}" src="svg/processo.svg"></a><a id="anchor${raiz.id}" class="infraArvoreNo"><span id="span${raiz.id}">Processo</span></a><span><br></span><div id="div${raiz.id}" class="infraArvore">${corpo}</div></div></form><iframe id="ifrPasta"></iframe></body></html>`,
  );
}

const spans = (doc: Document) => [...doc.querySelectorAll<HTMLElement>("span.spro-num-doc")];
const numeros = (doc: Document) => spans(doc).map((s) => s.getAttribute("data-spro-num"));
const numeroDe = (doc: Document, id: string) => {
  const ant = doc.getElementById(`anchorImg${id}`)?.previousElementSibling;
  return ant?.classList.contains("spro-num-doc") ? ant.getAttribute("data-spro-num") : null;
};
/** Cada número fica logo antes do ícone do seu documento, como o legado. */
const todosAntesDoIcone = (doc: Document) => spans(doc).every((s) => /^anchorImg\d/.test(s.nextElementSibling?.id ?? ""));
const memoria = (inicial: Record<string, string> = {}) => {
  const m = new Map(Object.entries(inicial));
  return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
};

export async function verificarDecoracao(): Promise<void> {
  const simples = nosDaFixture("arvore");
  const completa = nosDaFixture("arvore_completa");
  const docsDe = (nos: No[], pasta?: string) =>
    nos.filter((n) => n.pai !== null && n.tipo !== "PASTA" && (pasta === undefined || n.pai === pasta)).map((n) => n.id);

  secao("Decoracao: documentos da arvore (SEI 4.1 real, sem a.clipboard)");
  {
    const doc = montarDom(simples);
    checar("a fixture montada nao tem a.clipboard", doc.querySelectorAll("a.clipboard").length === 0);
    const ids = ancorasDeDocumento(doc).map((a) => a.id.replace("anchor", ""));
    checar("ancoras: os 4 documentos da pasta aberta, em ordem", ids.join() === docsDe(simples, "PASTA3").join(), ids);
    checar("ancoras: sem o processo, sem as pastas, sem o Aguarde", !ids.includes("148265") && ids.every((i) => /^\d+$/.test(i)));
    checar(
      "ancoras: sao os nomes (nao os icones)",
      ancorasDeDocumento(doc).every((a) => !a.id.startsWith("anchorImg")),
    );
  }

  secao("Decoracao: numeracao (SEI 4.1 real)");
  {
    const soltos = montarDom(simples, { semPastas: true });
    numerarDocumentos(soltos, 20);
    checar("sem pastas: um numero por documento, 1..N em ordem", numeros(soltos).join() === "1,2,3,4", numeros(soltos));
    checar("o numero fica antes do icone do documento", todosAntesDoIcone(soltos));

    const doc = montarDom(simples);
    numerarDocumentos(doc, 20);
    checar("pasta 3 de 20: os 4 documentos sao 41..44", numeros(doc).join() === "41,42,43,44", numeros(doc));

    const tudo = montarDom(completa);
    numerarDocumentos(tudo, 20);
    const p1 = docsDe(completa, "PASTA1");
    const p2 = docsDe(completa, "PASTA2");
    const p3 = docsDe(completa, "PASTA3");
    checar("completa: 44 protocolos numerados (43 documentos e o processo anexado)", spans(tudo).length === 44, spans(tudo).length);
    checar(
      "completa: pasta 1 vai de 1 a 20",
      numeroDe(tudo, p1[0] as string) === "1" && numeroDe(tudo, p1[p1.length - 1] as string) === "20",
    );
    checar("completa: o 1o documento da PASTA2 recebe tamanho + 1", numeroDe(tudo, p2[0] as string) === "21");
    checar("completa: o 1o documento da PASTA3 recebe 2 * tamanho + 1", numeroDe(tudo, p3[0] as string) === "41");
    const antes = tudo.getElementById("divArvore")?.outerHTML;
    numerarDocumentos(tudo, 20);
    checar("segunda chamada nao duplica", spans(tudo).length === 44);
    checar("segunda chamada deixa o DOM igual", tudo.getElementById("divArvore")?.outerHTML === antes);
    numerarDocumentos(tudo, 7);
    checar("outro tamanho: refaz os numeros no lugar", spans(tudo).length === 44 && numeroDe(tudo, p2[0] as string) === "8");
    numerarDocumentos(tudo, 20);
    const solto = tudo.createElement("span");
    solto.className = "spro-num-doc";
    tudo.getElementById("divArvore")?.append(solto);
    numerarDocumentos(tudo, 20);
    checar("numero que ficou sem documento sai", spans(tudo).length === 44 && !solto.isConnected);

    const so2 = montarDom(completa, { abertas: new Set(["PASTA2"]) });
    numerarDocumentos(so2, 20);
    checar(
      "so a PASTA2 aberta: a numeracao segue a pasta (21..40)",
      numeros(so2).join() === Array.from({ length: 20 }, (_, i) => String(21 + i)).join(),
      numeros(so2),
    );
  }

  secao("Decoracao: numeracao (SEI 5 sintetico, data-serialtip)");
  {
    const doc = montarDom(simples, { sei5: true, semPastas: true });
    numerarDocumentos(doc, 20);
    checar("SEI 5 sem pastas: 1..N", numeros(doc).join() === "1,2,3,4", numeros(doc));
    const tudo = montarDom(completa, { sei5: true });
    numerarDocumentos(tudo, 20);
    checar(
      "SEI 5 com pastas: igual ao 4.1",
      spans(tudo).length === 44 && numeroDe(tudo, docsDe(completa, "PASTA2")[0] as string) === "21" && todosAntesDoIcone(tudo),
    );
  }

  secao("Decoracao: tamanho da pasta (medido > aprendido > legado > 20)");
  {
    const HOST = "treinamento.sei.sp.gov.br";
    const tudo = montarDom(completa);
    const a = memoria();
    checar("medido nas pastas carregadas: 20", tamanhoDaPastaNaTela(tudo, a, HOST) === 20);
    checar("o medido fica aprendido (chave do pacote)", a.m.get(chaveTamanhoPasta(HOST)) === "20");
    const doc = montarDom(simples);
    checar("so a ultima carregada, nada guardado: 20", tamanhoDaPastaNaTela(doc, memoria(), HOST) === 20);
    checar("aprendido antes: vale", tamanhoDaPastaNaTela(doc, memoria({ [chaveTamanhoPasta(HOST)]: "25" }), HOST) === 25);
    const leg = memoria({ optionsPro: JSON.stringify({ sumDocsPasta: 30 }) });
    checar("so o do legado: vale", tamanhoDaPastaNaTela(doc, leg, HOST) === 30);
    checar("nao grava optionsPro", leg.m.get("optionsPro") === JSON.stringify({ sumDocsPasta: 30 }) && leg.m.size === 1);
    const dec = decoradorDeNumeracao(memoria({ [chaveTamanhoPasta(HOST)]: "25" }), HOST);
    dec(doc);
    checar("o decorador numera com o tamanho resolvido (pasta 3 de 25: 51..54)", numeros(doc).join() === "51,52,53,54", numeros(doc));
  }

  secao("Decoracao: ligarDecoracao (pasta aberta depois, #ifrPasta)");
  {
    const resposta = readFileSync(join(FIXTURES, "sei41/pasta_paginar.html"), "utf8").replace(/<!--|-->/g, "");
    const docDaResposta = new DOMParser().parseFromString(
      `<html><body>OK <!--//--><!--${resposta}--></body></html>`,
      "text/html",
    ) as unknown as Document;
    const criar = () => {
      const a = montarArvoreFalsa({
        1: {
          docs: [
            ["11", "Despacho 1"],
            ["12", "Oficio 2"],
            ["13", "Nota 3"],
          ],
        },
        2: {
          docs: [
            ["21", "Anexo 4"],
            ["22", "Parecer 5"],
          ],
          carregada: true,
        },
      });
      const ifr = a.doc.getElementById("ifrPasta") as HTMLElement;
      Object.defineProperty(ifr, "contentDocument", { value: docDaResposta, configurable: true });
      let passadas = 0;
      const numerar: Decorador = (d) => {
        passadas += 1;
        numerarDocumentos(d, 3);
      };
      return { a, ifr, numerar, passadas: () => passadas };
    };

    {
      // Sem observador: so a carga do #ifrPasta pode numerar a pasta que chega.
      const { a, ifr, numerar, passadas } = criar();
      const desligar = ligarDecoracao(a.doc, [numerar], { Observador: null });
      checar("uma passada logo: a pasta ja aberta (2 de 3) vem numerada 4 e 5", numeros(a.doc).join() === "4,5", numeros(a.doc));
      checar("a primeira passada e sincrona", passadas() === 1);
      a.clicar("PASTA1");
      await tique(30);
      checar("a pasta chegou, sem carga do #ifrPasta ainda nao numerada", numeroDe(a.doc, "11") === null);
      disparar(ifr, "load");
      await tique(120);
      checar(
        "depois da carga do #ifrPasta: os novos numerados 1..3, os antigos sem duplicar",
        numeros(a.doc).join() === "1,2,3,4,5",
        numeros(a.doc),
      );
      desligar();
      disparar(ifr, "load");
      await tique(120);
      checar("desligado: a carga nao roda mais nada", passadas() === 2, passadas());
    }

    {
      // Com o observador da arvore: a mudanca basta, e as proprias mudancas nao o redisparam.
      const { a, numerar, passadas } = criar();
      const desligar = ligarDecoracao(a.doc, [numerar]);
      a.clicar("PASTA1");
      await tique(250);
      checar("observador: a pasta que chegou foi numerada", numeros(a.doc).join() === "1,2,3,4,5", numeros(a.doc));
      const depois = passadas();
      await tique(350);
      checar("as mudancas da propria decoracao nao redisparam o observador", passadas() === depois, { depois, agora: passadas() });
      desligar();
      a.doc.getElementById("divPASTA1")?.append(a.doc.createElement("span"));
      await tique(250);
      checar("desligado: o observador para", passadas() === depois);
    }

    {
      // Um decorador que falha nao impede os outros.
      const { a } = criar();
      const quebrado: Decorador = () => {
        throw new Error("falha de teste");
      };
      const avisos: unknown[] = [];
      const aviso = console.warn;
      console.warn = (...x: unknown[]) => void avisos.push(x);
      try {
        const desligar = ligarDecoracao(a.doc, [quebrado, (d) => numerarDocumentos(d, 3)], { Observador: null });
        desligar();
      } finally {
        console.warn = aviso;
      }
      checar("decorador que lanca: os outros rodam e o erro vira aviso", numeros(a.doc).join() === "4,5" && avisos.length === 1);
    }
  }
  secao("Decoracao: duas linhas (SEI 4.1 real)");
  {
    const html = readFileSync(join(FIXTURES, "sei41/arvore.html"), "utf8");
    const docsDoNucleo = lerDocumentosDaPagina({ html });
    const numeroDoNucleo = new Map(docsDoNucleo.map((d) => [d.id, d.numero]));
    const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    // O rótulo como o SEI mostra: "Tipo Nome (0103984)". O legado pegava o último pedaço, com os parênteses.
    const rotulos = new Map(docsDoNucleo.map((d) => [d.id, esc(`${d.titulo} (${d.numero})`)]));
    const DIR = "/infra_js/arvore/24/";
    const doc = montarDom(simples, { rotulos, dirImagens: DIR });
    quebrarEmDuasLinhas(doc);
    const quebras = () => [...doc.querySelectorAll<HTMLElement>("span.breackline_doc")];
    const nomes = ancorasDeDocumento(doc);
    checar("um span.breackline_doc por documento", quebras().length === nomes.length && nomes.length === 4, quebras().length);
    checar(
      "cada quebra fica logo depois do nome do documento e comeca por <br>",
      nomes.every((a) => {
        const q = a.nextElementSibling;
        return !!q?.classList.contains("breackline_doc") && q.firstElementChild?.tagName === "BR";
      }),
    );
    const numeroNaQuebra = (a: Element) => a.nextElementSibling?.querySelector(".spro-dl-num")?.textContent ?? null;
    checar(
      "o numero e o DocumentoArvore.numero do nucleo (sem parenteses)",
      nomes.every((a) => {
        const n = numeroNaQuebra(a);
        return !!n && n === numeroDoNucleo.get(a.id.slice("anchor".length));
      }),
      nomes.map(numeroNaQuebra),
    );
    const imgs = quebras().flatMap((q) => [...q.querySelectorAll("img")]);
    const doSei = imgs.filter((i) => !(i.getAttribute("src") ?? "").startsWith("data:"));
    checar(
      "as imagens de ligacao comecam pelo diretorio da arvore da tela",
      doSei.length > 0 && doSei.every((i) => (i.getAttribute("src") ?? "").startsWith(DIR)),
      doSei.map((i) => i.getAttribute("src")),
    );
    const ultimo = nomes[nomes.length - 1] as HTMLElement;
    checar(
      "o ultimo documento fecha o ramo (joinbottom.gif)",
      ultimo.nextElementSibling?.querySelector("img")?.getAttribute("src") === `${DIR}joinbottom.gif`,
    );
    const antes = doc.getElementById("divArvore")?.outerHTML;
    quebrarEmDuasLinhas(doc);
    checar("segunda chamada: um span por documento", quebras().length === 4);
    checar("segunda chamada deixa o DOM igual", doc.getElementById("divArvore")?.outerHTML === antes);
    const solto = doc.createElement("span");
    solto.className = "breackline_doc";
    doc.getElementById("divArvore")?.append(solto);
    quebrarEmDuasLinhas(doc);
    checar("quebra que ficou sem documento sai", quebras().length === 4 && !solto.isConnected);
    // Rótulo mudou (outro número): a quebra é refeita no lugar.
    const span0 = doc.getElementById(`span${nomes[0]?.id.slice("anchor".length)}`) as HTMLElement;
    span0.textContent = "Despacho (0999999)";
    quebrarEmDuasLinhas(doc);
    checar("rotulo novo: a quebra traz o numero novo", numeroNaQuebra(nomes[0] as Element) === "0999999" && quebras().length === 4);

    const sei3 = montarDom(simples, { rotulos, semPastas: true });
    quebrarEmDuasLinhas(sei3);
    const srcs3 = [...sei3.querySelectorAll("span.breackline_doc img")]
      .map((i) => i.getAttribute("src") ?? "")
      .filter((x) => !x.startsWith("data:"));
    checar(
      "outro diretorio (o da fixture, como no SEI 3): as imagens seguem a arvore",
      srcs3.length > 0 && srcs3.every((x) => x.startsWith("infra_js/arvore/")),
      srcs3,
    );

    // Com pastas: o recuo segue as pastas como no legado.
    const tudo = montarDom(completa, { dirImagens: DIR });
    quebrarEmDuasLinhas(tudo);
    const p1 = docsDe(completa, "PASTA1");
    const p3 = docsDe(completa, "PASTA3");
    const imgsDe = (id: string) =>
      [...(tudo.getElementById(`anchor${id}`)?.nextElementSibling?.querySelectorAll("img") ?? [])].map((i) =>
        (i.getAttribute("src") ?? "").replace(/^data:.*/, "data"),
      );
    checar("completa: um span por documento", tudo.querySelectorAll("span.breackline_doc").length === ancorasDeDocumento(tudo).length);
    checar("pasta do meio, documento do meio: linha da pasta e linha vertical", imgsDe(p1[0] as string).join() === `${DIR}line.gif,data`);
    checar(
      "pasta do meio, ultimo documento: linha da pasta e fim de ramo",
      imgsDe(p1[p1.length - 1] as string).join() === `${DIR}line.gif,${DIR}joinbottom.gif`,
    );
    checar(
      "ultima pasta: recuo em vez da linha da pasta",
      imgsDe(p3[0] as string).join() === "data" &&
        !!tudo.getElementById(`anchor${p3[0]}`)?.nextElementSibling?.querySelector(".spro-dl-recuo"),
    );
    checar("ultimo documento da arvore: so o fim de ramo", imgsDe(p3[p3.length - 1] as string).join() === `${DIR}joinbottom.gif`);
  }

  secao("Decoracao: numero do documento (modelo do nucleo, depois o rotulo com ou sem parenteses)");
  {
    checar("rotulo sem parenteses", numeroDoRotulo("Despacho TESTE 0000002") === "0000002");
    checar("rotulo com parenteses", numeroDoRotulo("Anexo (0000007)") === "0000007");
    checar("rotulo do SP sem parenteses", numeroDoRotulo("Despacho normativo 0106148") === "0106148");
    checar("numero do proprio documento nao e o SEI", numeroDoRotulo("Oficio 12/2024") === null && numeroDoRotulo("Nota") === null);
    checar("numero colado no texto nao conta", numeroDoRotulo("Despacho X0000002") === null);

    // SP/SEI 5/SEI 3: os internos mostram o número sem parênteses.
    const html = readFileSync(join(FIXTURES, "sei41/arvore.html"), "utf8");
    const docsDoNucleo = lerDocumentosDaPagina({ html });
    const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const semParenteses = new Map(docsDoNucleo.map((d) => [d.id, esc(`${d.titulo} ${d.numero}`)]));
    const doc = montarDom(simples, { rotulos: semParenteses, dirImagens: "/infra_js/arvore/24/" });
    quebrarEmDuasLinhas(doc);
    const numerosNasQuebras = (d: Document) =>
      ancorasDeDocumento(d).map((a) => a.nextElementSibling?.querySelector(".spro-dl-num")?.textContent ?? "");
    checar(
      "duas linhas com rotulos sem parenteses: o numero aparece",
      numerosNasQuebras(doc).join() === docsDoNucleo.map((d) => d.numero).join(),
      numerosNasQuebras(doc),
    );

    // O modelo primeiro: rótulos sem número nenhum, os Nos[n] da página trazem o número (args[15]).
    const semNumero = new Map(docsDoNucleo.map((d) => [d.id, "Documento sem numero no rotulo"]));
    const comModelo = montarDom(simples, { rotulos: semNumero });
    const script = comModelo.createElement("script");
    script.textContent = [...html.matchAll(/Nos\[\d+\] = new infraArvoreNo\([^\n]*/g)].map((m) => m[0]).join("\n");
    comModelo.head.append(script);
    checar(
      "o numero vem do modelo (Nos[n] da pagina) mesmo sem numero no rotulo",
      docsDoNucleo.every((d) => numeroDoDocumento(comModelo, d.id) === d.numero),
      docsDoNucleo.map((d) => numeroDoDocumento(comModelo, d.id)),
    );
    quebrarEmDuasLinhas(comModelo);
    checar("duas linhas com o numero do modelo", numerosNasQuebras(comModelo).join() === docsDoNucleo.map((d) => d.numero).join());

    // SEI 3: externos com ícones próprios (documento.gif, zip.gif) e rótulos com e sem parênteses.
    const linha3 = (id: string, icone: string, rotulo: string, ultimo = false) =>
      `<img src="/infra_js/arvore/${ultimo ? "joinbottom" : "join"}.gif"><a id="anchorImg${id}" href="#"><img id="icon${id}" src="${icone}"></a><a id="anchor${id}" class="infraArvoreNo" target="ifrVisualizacao" href="#"><span id="span${id}">${rotulo}</span></a><span><br></span>`;
    const sei3 = instalarDom(
      `<html><head></head><body><form id="frmArvore"><div id="divArvore" class="infraArvore"><a id="anchorImg900"><img id="icon900" src="imagens/procedimento.gif"></a><a id="anchor900" class="infraArvoreNo"><span id="span900">26.0.000000002-6</span></a><span><br></span><div id="div900" class="infraArvore">${
        linha3("2", "imagens/documento_interno.gif", "Despacho TESTE 0000002") +
        linha3("6", "imagens/documento.gif", "Externo TESTE 0000006") +
        linha3("7", "/infra_css/imagens/zip.gif", "Anexo (0000007)", true)
      }</div></div></form></body></html>`,
    );
    quebrarEmDuasLinhas(sei3);
    checar(
      "SEI 3: o numero aparece em todos (interno, documento.gif e zip.gif)",
      numerosNasQuebras(sei3).join() === "0000002,0000006,0000007",
      numerosNasQuebras(sei3),
    );
  }

  secao("Decoracao: numero nas pastas abertas depois (modelo da resposta do #ifrPasta)");
  {
    const resposta = readFileSync(join(FIXTURES, "sei41/pasta_paginar.html"), "utf8");
    const daPasta = lerDocumentosDaPagina({ html: resposta }).slice(0, 2);
    const a = montarArvoreFalsa({
      1: { docs: daPasta.map((d): [string, string] => [d.id, "Documento sem numero no rotulo"]) },
      2: { docs: [["21", "Anexo 4 (0000021)"]], carregada: true },
    });
    const ifr = a.doc.getElementById("ifrPasta") as HTMLElement;
    const docDaResposta = new DOMParser().parseFromString(
      `<html><body>OK <!--${resposta.replace(/<!--|-->/g, "")}--></body></html>`,
      "text/html",
    );
    const desligar = ligarDecoracao(a.doc, [quebrarEmDuasLinhas], { Observador: null });
    a.clicar("PASTA1");
    await tique(30);
    Object.defineProperty(ifr, "contentDocument", { value: docDaResposta, configurable: true });
    disparar(ifr, "load");
    await tique(120);
    const nums = daPasta.map((d) => a.doc.getElementById(`anchor${d.id}`)?.nextElementSibling?.querySelector(".spro-dl-num")?.textContent);
    checar(
      "a pasta que chegou: o numero vem do modelo da resposta da pasta",
      nums.join() === daPasta.map((d) => d.numero).join() && daPasta.every((d) => !!d.numero),
      nums,
    );
    desligar();
  }

  secao("Decoracao: duas linhas nas pastas abertas depois (#ifrPasta)");
  {
    const a = montarArvoreFalsa({
      1: {
        docs: [
          ["11", "Despacho 1 (0000011)"],
          ["12", "Oficio 2 (0000012)"],
        ],
      },
      2: { docs: [["21", "Anexo 4 (0000021)"]], carregada: true },
    });
    const ifr = a.doc.getElementById("ifrPasta") as HTMLElement;
    // A passada da carga só vem quando o #ifrPasta traz uma resposta de pasta (os Nos[n] nos comentários), como no SEI.
    const resposta = readFileSync(join(FIXTURES, "sei41/pasta_paginar.html"), "utf8").replace(/<!--|-->/g, "");
    const docDaResposta = new DOMParser().parseFromString(`<html><body>OK <!--${resposta}--></body></html>`, "text/html");
    Object.defineProperty(ifr, "contentDocument", { value: docDaResposta, configurable: true });
    const desligar = ligarDecoracao(a.doc, [quebrarEmDuasLinhas, (d) => numerarDocumentos(d, 2)], { Observador: null });
    const qtd = () => a.doc.querySelectorAll("span.breackline_doc").length;
    checar("a pasta ja aberta ganha a quebra", qtd() === 1);
    a.clicar("PASTA1");
    await tique(30);
    disparar(ifr, "load");
    await tique(120);
    checar("a pasta que chegou ganha as quebras, sem duplicar a que ja estava", qtd() === 3, qtd());
    checar(
      "numero na quebra dos documentos que chegaram",
      a.doc.getElementById("anchor11")?.nextElementSibling?.querySelector(".spro-dl-num")?.textContent === "0000011",
    );
    desligar();
  }

  secao("Decoracao: destaque dos nao assinados da unidade");
  {
    /** Uma linha de documento do SEI 4/5: ícone, nome, unidade geradora (`anchorUG`) e, se assinado, `anchorA`. */
    const linha = (id: string, o: { icone?: string; ug?: string; assinado?: boolean; titulo?: string }) =>
      `<a id="anchorImg${id}" href="#"><img id="icon${id}" src="svg/${o.icone ?? "documento_interno"}.svg?18"></a>` +
      `<a id="anchor${id}" class="infraArvoreNo" target="ifrConteudoVisualizacao" href="#"${o.titulo === undefined ? "" : ` title="${o.titulo}"`}><span id="span${id}">Doc ${id} (0000${id})</span></a>` +
      (o.ug ? `<a id="anchorUG${id}" href="#"><span>${o.ug}</span></a>` : "") +
      (o.assinado ? `<a id="anchorA${id}" href="#"><img src="svg/assinatura.svg"></a>` : "") +
      "<span><br></span>";
    const montar = (corpo: string) =>
      instalarDom(
        `<html><head></head><body><form id="frmArvore"><div id="divArvore" class="infraArvore"><a id="anchorImg900"><img id="icon900" src="svg/processo.svg"></a><a id="anchor900" class="infraArvoreNo"><span id="span900">Processo</span></a><span><br></span><div id="div900" class="infraArvore">${corpo}</div></div></form></body></html>`,
      );
    const doc = montar(
      linha("101", { ug: "TESTE", titulo: "Despacho" }) +
        linha("102", { ug: "TESTE", assinado: true, titulo: "Assinado" }) +
        linha("103", { ug: "OUTRA", titulo: "De outra unidade" }) +
        linha("104", { ug: "TESTE", icone: "documento_circular", titulo: "Circular" }) +
        linha("105", { ug: "TESTE", icone: "documento_pdf", titulo: "Externo" }) +
        linha("106", { ug: "TESTE" }),
    );
    const nome = (id: string) => doc.getElementById(`anchor${id}`) as HTMLElement;
    const marcado = (id: string) => nome(id).classList.contains("naoAssinadoPro");
    destacarNaoAssinados(doc, "TESTE");
    checar("interno sem assinatura, da unidade: marcado", marcado("101"));
    checar(
      "o titulo ganha o aviso e o original fica guardado",
      nome("101").getAttribute("title") === "Despacho — Pendente de assinatura na unidade TESTE" &&
        nome("101").getAttribute("data-spro-title-original") === "Despacho",
      nome("101").getAttribute("title"),
    );
    checar("assinado (anchorA): nao marcado, titulo intacto", !marcado("102") && nome("102").getAttribute("title") === "Assinado");
    checar("de outra unidade: nao marcado", !marcado("103") && nome("103").getAttribute("title") === "De outra unidade");
    checar("circular da unidade: marcado", marcado("104"));
    checar("externo: nao marcado", !marcado("105"));
    checar("sem titulo: so o aviso", marcado("106") && nome("106").getAttribute("title") === "Pendente de assinatura na unidade TESTE");
    const antes = doc.getElementById("divArvore")?.outerHTML;
    destacarNaoAssinados(doc, "TESTE");
    checar("segunda passada deixa o DOM igual", doc.getElementById("divArvore")?.outerHTML === antes);
    checar(
      "a sigla vale sem diferenca de caixa e espacos",
      (() => {
        destacarNaoAssinados(doc, " teste ");
        return marcado("101") && marcado("104") && !marcado("103");
      })(),
    );
    destacarNaoAssinados(doc, "TESTE");
    const assinatura = doc.createElement("a");
    assinatura.id = "anchorA101";
    nome("101").after(assinatura);
    destacarNaoAssinados(doc, "TESTE");
    checar(
      "assinou depois: a marca sai e o titulo volta ao original",
      !marcado("101") && nome("101").getAttribute("title") === "Despacho" && !nome("101").hasAttribute("data-spro-title-original"),
      nome("101").getAttribute("title"),
    );
    destacarNaoAssinados(doc, "OUTRA");
    checar(
      "outra unidade: so o documento dela (interno, sem assinatura)",
      marcado("103") && !marcado("104") && !marcado("106") && nome("106").getAttribute("title") === null,
    );
    destacarNaoAssinados(doc, "");
    checar("sem sigla: nada marcado", doc.querySelectorAll("a.naoAssinadoPro").length === 0);

    // Tema escuro: o do pacote (Estilo Avançado ou o dark-mode do legado), não o seletor body.dark-mode do CSS legado.
    doc.body.classList.add("dark-mode");
    destacarNaoAssinados(doc, "TESTE");
    checar("tema escuro: a marca leva data-tema=escuro", nome("104").getAttribute("data-tema") === "escuro");
    doc.body.classList.remove("dark-mode");
    doc.documentElement.setAttribute("data-spro-tema", "claro");
    destacarNaoAssinados(doc, "TESTE");
    checar("tema claro: sem data-tema", !nome("104").hasAttribute("data-tema"));
    doc.documentElement.removeAttribute("data-spro-tema");

    // SEI 3: não há anchorUG, nada é marcado (como no legado).
    const sei3 = montar(linha("201", { titulo: "Despacho" }));
    destacarNaoAssinados(sei3, "TESTE");
    checar("SEI 3 (sem anchorUG): nada marcado", sei3.querySelectorAll("a.naoAssinadoPro").length === 0);

    // O decorador lê a sigla a cada passada (o cabeçalho do topo pode chegar depois do quadro).
    let sigla = "";
    const dec = decoradorDeNaoAssinados(() => sigla);
    const d2 = montar(linha("301", { ug: "TESTE", titulo: "X" }));
    dec(d2);
    checar("decorador sem sigla ainda: nada", d2.querySelectorAll("a.naoAssinadoPro").length === 0);
    sigla = "TESTE";
    dec(d2);
    checar("decorador com a sigla: marca", d2.querySelectorAll("a.naoAssinadoPro").length === 1);

    const css = readFileSync(join(AQUI, "../estatico/processo.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    checar(
      "CSS: ambar com filete inset 2px, fundo fora do selecionado e variante escura por data-tema",
      /a\.naoAssinadoPro\s*>\s*span\[id\^="span"\]\s*\{[^}]*box-shadow:\s*inset 2px 0 0 rgba\(214, 150, 20, 0?\.75\)/.test(css) &&
        /a\.naoAssinadoPro\s*>\s*span\[id\^="span"\]:not\(\.infraArvoreNoSelecionado\)\s*\{[^}]*rgba\(234, 170, 40, 0?\.5\)/.test(css) &&
        /a\.naoAssinadoPro\[data-tema="escuro"\]\s*>\s*span\[id\^="span"\]\s*\{[^}]*rgba\(240, 190, 80, 0?\.8\)/.test(css) &&
        !/body\.dark-mode[^{]*naoAssinadoPro/.test(css),
    );
  }

  secao("Decoracao: cores dos marcadores da arvore");
  {
    const GERENCIAR = "controlador.php?acao=andamento_marcador_gerenciar&acao_origem=arvore_visualizar&id_procedimento=900";
    /** O marcador como a `InfraArvore.js` monta a ação MARCADOR: `a.infraArvoreNoAcao` com o ícone e o texto no `title` da imagem. */
    const marcador = (id: string, icone: string, titulo: string) =>
      `<a id="anchorMC${id}" class="infraArvoreNoAcao" href="${GERENCIAR}" target="ifrVisualizacao"><img id="iconMC${id}" src="svg/${icone}.svg?18" title="${titulo}"></a>`;
    const doc = instalarDom(
      `<html><head></head><body><div id="topmenu"><a href="${GERENCIAR}"><img src="svg/marcador_gerenciar.svg?18" title="Gerenciar Marcador"></a></div>` +
        `<form id="frmArvore"><div id="divArvore" class="infraArvore"><a id="anchorImg900"><img id="icon900" src="svg/processo.svg"></a><a id="anchor900" class="infraArvoreNo"><span id="span900">Processo</span></a>` +
        marcador("1", "marcador_vermelho", "Marcador Urgente") +
        marcador("2", "marcador_azul", "Marcador Cor #00ff00 e #123456") +
        marcador("3", "marcador_branco", "Marcador Branco") +
        marcador("4", "marcador_amarelo", "Marcador Amarelo") +
        marcador("5", "marcador_azul_marinho", "Marcador Marinho") +
        `<a id="anchorMC6" class="infraArvoreNoAcao" href="${GERENCIAR}" onmouseover="return infraTooltipMostrar('ver item #123 e #abcdef','Marcador Cor #00ff00')"><img src="svg/marcador_vermelho.svg?18"></a>` +
        `<a id="anchorMC7" class="infraArvoreNoAcao" href="${GERENCIAR}" onmouseover="return infraTooltipMostrar('ver item #123','Marcador sem cor')"><img src="svg/marcador_vermelho.svg?18"></a>` +
        `<a id="anchorMC8" class="infraArvoreNoAcao" href="${GERENCIAR}"><img src="svg/marcador_azul.svg?18" title="ver item #12345 e #123"></a>` +
        `<span><br></span></div></form></body></html>`,
    );
    const a = (id: string) => doc.getElementById(`anchorMC${id}`) as HTMLElement;
    const cor = (el: Element) => /color:\s*([^;]+)/.exec(el.getAttribute("style") ?? "")?.[1]?.trim() ?? null;
    colorirMarcadores(doc);
    checar("vermelho: a cor do mapa do legado", cor(a("1")) === "#ed1c24" && a("1").getAttribute("data-color") === "true", cor(a("1")));
    checar("vermelho: sem sombra", !a("1").hasAttribute("data-shadow"));
    checar("#rrggbb no title vence a cor do icone (o primeiro achado)", cor(a("2")) === "#00ff00", cor(a("2")));
    checar("branco: ganha data-shadow", a("3").getAttribute("data-shadow") === "true" && cor(a("3")) === "#fbfbfe");
    checar("amarelo: ganha data-shadow", a("4").getAttribute("data-shadow") === "true" && cor(a("4")) === "#fff201");
    checar("azul_marinho: o azul do mapa (o nome contem 'azul', como no legado)", cor(a("5")) === "#4285f4", cor(a("5")));
    checar("tooltip: so o 2o argumento conta (#abcdef/#123 no 1o ficam de fora)", cor(a("6")) === "#00ff00", cor(a("6")));
    checar("tooltip: #123 so no 1o argumento nao pinta (fica o vermelho do icone)", cor(a("7")) === "#ed1c24", cor(a("7")));
    checar("title: #12345 nao e cor (fronteira), mas #123 depois dele e (legado)", cor(a("8")) === "#123", cor(a("8")));
    const gerenciar = doc.querySelector("#topmenu a") as Element;
    checar("icone sem cor (marcador_gerenciar): intacto", !gerenciar.hasAttribute("data-color") && !gerenciar.hasAttribute("style"));
    const antes = doc.body.outerHTML;
    colorirMarcadores(doc);
    checar("duas passadas dao o mesmo DOM", doc.body.outerHTML === antes);
    (a("3").querySelector("img") as Element).setAttribute("src", "svg/marcador_vermelho.svg?18");
    colorirMarcadores(doc);
    checar("o icone mudou para vermelho: a cor muda e a sombra sai", cor(a("3")) === "#ed1c24" && !a("3").hasAttribute("data-shadow"));
    const css = readFileSync(join(AQUI, "../estatico/processo.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    checar(
      "CSS: a etiqueta pinta pela cor do no, a imagem some e o branco/amarelo tem sombra",
      /a\[href\*="andamento_marcador_gerenciar"\]\[data-color\]::?before\s*\{[^}]*content:\s*"\\f02b"[^}]*color:\s*currentColor/.test(
        css,
      ) &&
        /a\[href\*="andamento_marcador_gerenciar"\]\[data-color\] img[^{]*\{[^}]*opacity:\s*0 !important/.test(css) &&
        /a\[href\*="andamento_marcador_gerenciar"\]\[data-shadow="true"\]::?before\s*\{[^}]*text-shadow/.test(css),
    );
  }

  secao("Decoracao: dica dos icones de assinatura");
  {
    const doc = instalarDom(
      `<html><head></head><body><form id="frmArvore"><div id="divArvore" class="infraArvore">` +
        `<a id="anchorA101" class="infraArvoreNoAcao" href="#"><img id="iconA101" src="svg/assinatura.svg"></a>` +
        `<a id="anchorNA101" class="infraArvoreNoAcao" href="#"><img id="iconNA101" src="svg/acesso_restrito.svg"></a>` +
        `<a id="anchorX101" class="infraArvoreNoAcao" href="#"><img id="iconX101" src="svg/outro.svg" title="Outro"></a>` +
        `<span><br></span></div></form></body></html>`,
    );
    const titulo = "Assinado por:\nFulano <b>de Tal</b>\nAssessor(a)";
    const icone = doc.getElementById("iconA101") as HTMLElement;
    icone.setAttribute("title", titulo);
    (doc.getElementById("iconNA101") as HTMLElement).setAttribute("title", "Acesso Restrito\nSigilo");
    const desligar = ligarDicaAssinatura(doc);
    checar(
      "marca o documento para que o Estilo Avancado nao duplique a dica",
      doc.documentElement.getAttribute("data-spro-dicas-arvore") === "1",
    );
    checar(
      "o title sai e vai para data-spro-dica-assinatura",
      !icone.hasAttribute("title") && !icone.hasAttribute("data-spro-dica") && icone.getAttribute("data-spro-dica-assinatura") === titulo,
      icone.getAttribute("data-spro-dica-assinatura"),
    );
    checar(
      "o nivel de acesso (iconNA) tambem",
      doc.getElementById("iconNA101")?.getAttribute("data-spro-dica-assinatura") === "Acesso Restrito\nSigilo",
    );
    checar("outro icone: intacto", doc.getElementById("iconX101")?.getAttribute("title") === "Outro");
    checar(
      "nenhum atributo on* no icone",
      [...icone.attributes].every((at) => !at.name.startsWith("on")),
      [...icone.attributes].map((at) => at.name),
    );
    const antes = doc.body.outerHTML;
    converterDicas(doc);
    checar("converter de novo deixa o DOM igual", doc.body.outerHTML === antes);
    disparar(icone, "mouseenter");
    const balao = () => doc.querySelectorAll<HTMLElement>("div.spro-dica");
    checar(
      "mouseenter: um balao com o texto, quebras preservadas",
      balao().length === 1 && balao()[0]?.textContent === titulo,
      balao()[0]?.textContent,
    );
    checar(
      "o HTML do title aparece literal (nada interpretado)",
      !balao()[0]?.querySelector("b") && (balao()[0]?.textContent ?? "").includes("<b>"),
    );
    checar("o balao e fixo", /position:\s*fixed/.test(balao()[0]?.getAttribute("style") ?? ""), balao()[0]?.getAttribute("style"));
    disparar(icone, "mouseleave");
    checar("mouseleave: o balao sai", balao().length === 0);
    disparar(doc.getElementById("iconX101") as Element, "mouseenter");
    checar("outro icone: sem balao", balao().length === 0);

    // Pasta aberta depois: o icone que chega ainda tem o title e ganha a dica na hora.
    const novo = doc.createElement("img");
    novo.id = "iconCD102";
    novo.setAttribute("title", "Ciencia\nde Fulano");
    doc.getElementById("divArvore")?.append(novo);
    disparar(novo, "mouseenter");
    checar(
      "icone que chegou depois: dica com o texto e sem title",
      balao()[0]?.textContent === "Ciencia\nde Fulano" &&
        !novo.hasAttribute("title") &&
        novo.getAttribute("data-spro-dica-assinatura") === "Ciencia\nde Fulano",
    );
    disparar(icone, "mouseenter");
    checar("trocar de icone: so um balao, o do novo", balao().length === 1 && balao()[0]?.textContent === titulo);
    disparar(icone, "mouseleave");
    // Rolagem, pagehide e ícone removido fecham o balão aberto.
    disparar(icone, "mouseenter");
    disparar(doc.body, "scroll");
    checar("scroll (captura): o balao sai", balao().length === 0);
    disparar(icone, "mouseenter");
    const janela = doc.defaultView as unknown as EventTarget & { Event: typeof Event };
    janela.dispatchEvent(new janela.Event("pagehide"));
    checar("pagehide: o balao sai", balao().length === 0);
    const efemero = doc.createElement("img");
    efemero.id = "iconA103";
    efemero.setAttribute("title", "Assinado por:\nBeltrano");
    doc.getElementById("divArvore")?.append(efemero);
    disparar(efemero, "mouseenter");
    efemero.remove();
    disparar(doc.body, "mousemove");
    checar("icone removido do DOM: o balao sai no proximo movimento", balao().length === 0);
    disparar(icone, "mouseenter");
    desligar();
    checar("desligar: o balao aberto e a marca saem", balao().length === 0 && !doc.documentElement.hasAttribute("data-spro-dicas-arvore"));
    disparar(icone, "mouseenter");
    disparar(doc.body, "scroll");
    checar("desligado: sem balao", balao().length === 0);

    const css = readFileSync(join(AQUI, "../estatico/processo.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    checar("CSS: o balao e fixo e quebra linha no \\n", /\.spro-dica\s*\{[^}]*position:\s*fixed[^}]*white-space:\s*pre-line/.test(css));
  }

  secao("Decoracao: classe newSEI no quadro da arvore");
  {
    const quadro = () => instalarDom(`<html><head></head><body><form id="frmArvore"><div id="divArvore"></div></form></body></html>`);
    const comMenu = instalarDom(`<html><body><div id="divInfraSidebarMenu"><ul id="infraMenu"><li>Menu</li></ul></div></body></html>`);
    const semMenu = instalarDom(`<html><body><div id="divInfraAreaTelaE"><div id="main-menu"></div></div></body></html>`);
    const d1 = quadro();
    marcarLayoutNovo(d1, comMenu);
    checar("topo com ul#infraMenu: o corpo da arvore ganha newSEI", d1.body.classList.contains("newSEI"));
    const d2 = quadro();
    marcarLayoutNovo(d2, semMenu);
    checar("topo sem ul#infraMenu: sem newSEI", !d2.body.classList.contains("newSEI"));
  }
}
