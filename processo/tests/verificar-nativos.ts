/**
 * Elementos nativos do SEI abaixo da árvore (porte do `stylePanelArvore` do legado): o estilo do "Consultar Andamento" e dos
 * "Processos Relacionados", e o aviso "Bloqueada consultas adicionais" com a regra do `checkHostLimit`. A árvore é a fixture
 * real do SEI 4.1 com processos relacionados; o SEI 4.1 não põe tooltip nem `protocoloFechado` nos relacionados (o SEI 3
 * põe), então os testes acrescentam os dois nos links da fixture, como o SEI 3 os entrega.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { definirAnalisador } from "@nucleo/sessao/dom";
import { DOMParser } from "linkedom";
import { aplicarNativos, consultasBloqueadas, criarAtivarConsultas, estilizarNativos, mostrarAvisoConsultas } from "../src/pagina/nativos";
import { checar, disparar, instalarDom, secao, tique } from "./util";

const AQUI = dirname(fileURLToPath(import.meta.url));
const FIXTURE = join(AQUI, "../../sei-nucleo/tests/fixtures/sei41/arvore_relacionados.html");

definirAnalisador((html) => new DOMParser().parseFromString(html, "text/html") as unknown as Document);

/** A fixture real; os links dos relacionados ganham o que o SEI 3 põe (`protocoloFechado` e o tooltip). */
function arvoreComRelacionados(): { doc: Document; links: HTMLAnchorElement[] } {
  const doc = instalarDom(readFileSync(FIXTURE, "utf8"));
  const links = [...doc.querySelectorAll<HTMLAnchorElement>(".divRelacionadosParcial a")];
  const [fechado, comTag] = links;
  fechado?.classList.add("protocoloFechado");
  fechado?.setAttribute("onmouseover", "return infraTooltipMostrar('Especificação com acentuação','Processo administrativo disciplinar');");
  comTag?.setAttribute("onmouseover", "return infraTooltipMostrar('Compra &lt;b&gt;urgente&lt;/b&gt; e <b>negrito</b>','Tipo');");
  return { doc, links };
}

const icones = (el: Element | null | undefined) => (el ? [...el.querySelectorAll("svg")] : []);

/** `dataValues` como a página de opções grava: string JSON com a lista de perfis. */
const perfil = (config: Array<{ name: string; value: unknown }>) => JSON.stringify([{ configGeral: config }]);

/** localStorage da origem do SEI, em memória. */
const memoria = (inicial: Record<string, string> = {}) => {
  const m = new Map(Object.entries(inicial));
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
};

export async function verificarNativos(): Promise<void> {
  secao("Nativos: Consultar Andamento e Processos Relacionados (SEI 4.1 real)");
  {
    const { doc, links } = arvoreComRelacionados();
    checar("a fixture tem os dois links de relacionados", links.length === 2, links.length);
    estilizarNativos(doc);

    const andamento = doc.getElementById("divConsultarAndamento");
    const linkAndamento = andamento?.querySelector("a");
    checar("Consultar Andamento: marcado", andamento?.getAttribute("data-spro-nativo") === "1");
    checar("Consultar Andamento: o <img> nativo saiu", !linkAndamento?.querySelector("img"));
    checar(
      "Consultar Andamento: a lupa do processo/ abre o link",
      linkAndamento?.firstElementChild?.tagName.toLowerCase() === "svg" &&
        linkAndamento.firstElementChild.classList.contains("spro-nat-icone"),
    );
    checar("Consultar Andamento: o texto continua", (linkAndamento?.textContent ?? "").includes("Consultar Andamento"));

    const rel = doc.getElementById("divRelacionados");
    const rotulo = rel?.querySelector("label");
    checar("Relacionados: marcado e com o filete do painel", rel?.getAttribute("data-spro-nativo") === "1");
    checar(
      "Relacionados: o ícone de relacionados abre o rótulo",
      rotulo?.firstElementChild?.tagName.toLowerCase() === "svg" && rotulo.firstElementChild.classList.contains("spro-nat-icone"),
    );
    checar("Relacionados: visível (tem texto)", rel?.style.display !== "none");
    checar("Relacionados parciais: marcado", doc.getElementById("divRelacionadosParciais")?.getAttribute("data-spro-nativo") === "1");

    const [fechado, comTag] = links as [HTMLAnchorElement, HTMLAnchorElement];
    const pasta = (a: HTMLAnchorElement) => a.firstElementChild?.getAttribute("data-spro-pasta");
    checar("protocoloFechado: pasta fechada", pasta(fechado) === "fechada", pasta(fechado));
    checar("sem protocoloFechado: pasta aberta", pasta(comTag) === "aberta", pasta(comTag));
    checar(
      "tooltip anexado entre parênteses, com acento (o legado tirava)",
      (fechado.textContent ?? "").endsWith(" (Especificação com acentuação)"),
      fechado.textContent,
    );
    checar("só o primeiro argumento do tooltip (sem o título)", !(fechado.textContent ?? "").includes("disciplinar"));
    checar(
      "tooltip com <b> escapado aparece literal",
      (comTag.textContent ?? "").endsWith(" (Compra <b>urgente</b> e negrito)"),
      comTag.textContent,
    );
    checar("tooltip com <b> não vira elemento", !comTag.querySelector("b"));

    estilizarNativos(doc);
    checar("segunda passada: uma lupa só", icones(linkAndamento).length === 1);
    checar("segunda passada: um ícone de relacionados só", icones(rotulo).length === 1);
    checar(
      "segunda passada: um ícone de pasta por link",
      links.every((a) => icones(a).length === 1),
    );
    checar("segunda passada: o tooltip não duplica", (fechado.textContent ?? "").split("(Especificação").length === 2, fechado.textContent);
  }

  secao("Nativos: Processos Relacionados vazio fica escondido");
  {
    const doc = instalarDom(
      '<html><body><form id="frmArvore"><div id="divArvore"></div><div id="divRelacionados">  <br>  </div></form></body></html>',
    );
    estilizarNativos(doc);
    checar("sem texto: escondido", doc.getElementById("divRelacionados")?.style.display === "none");
    checar("sem os outros elementos nativos: não estoura", !doc.getElementById("divConsultarAndamento"));
  }

  secao("Nativos: consultasBloqueadas (tabela verdade do checkHostLimit)");
  {
    const marcada = perfil([{ name: "disablequery", value: true }]);
    const naoGravada = perfil([{ name: "infoarvore", value: true }]);
    const gravadaFalse = perfil([{ name: "disablequery", value: false }]);
    const casos: Array<[string, unknown, string, string, boolean]> = [
      // verifyConfigValue('disablequery') verdadeiro: bloqueia em qualquer host e namespace.
      ["marcada, host qualquer", marcada, "sei.antaq.gov.br", "SEI Pro", true],
      ["marcada, outro namespace", marcada, "sei.sp.gov.br", "SEI Pro ANTAQ", true],
      // Namespace "SEI Pro" num host da lista: checkConfigValue || verifyConfigValue (ausente conta como ligada).
      ["não gravada, x.sp.gov.br, SEI Pro", naoGravada, "x.sp.gov.br", "SEI Pro", true],
      ["sem perfil gravado, x.sp.gov.br, SEI Pro", undefined, "x.sp.gov.br", "SEI Pro", true],
      ["não gravada, x.antt.gov.br, SEI Pro", naoGravada, "sei.antt.gov.br", "SEI Pro", true],
      ["não gravada, host com porta, SEI Pro", naoGravada, "sei.sp.gov.br:8443", "SEI Pro", true],
      ["gravada false, x.sp.gov.br, SEI Pro", gravadaFalse, "x.sp.gov.br", "SEI Pro", false],
      // Host fora da lista ou outro namespace: false.
      ["não gravada, x.antaq.gov.br, SEI Pro", naoGravada, "x.antaq.gov.br", "SEI Pro", false],
      ["não gravada, x.sp.gov.br, SEI Pro ANTAQ", naoGravada, "x.sp.gov.br", "SEI Pro ANTAQ", false],
      ["não gravada, x.sp.gov.br, SEI Pro Lab", naoGravada, "x.sp.gov.br", "SEI Pro Lab", false],
    ];
    for (const [nome, dv, host, ns, esperado] of casos) {
      const r = consultasBloqueadas(dv, host, ns);
      checar(`${nome} -> ${esperado}`, r === esperado, r);
    }
  }

  secao("Nativos: aviso de consultas bloqueadas");
  {
    const { doc } = arvoreComRelacionados();
    let ativou = 0;
    const aoAtivar = async () => {
      ativou += 1;
    };
    mostrarAvisoConsultas(doc, aoAtivar);
    mostrarAvisoConsultas(doc, aoAtivar);
    const avisos = doc.querySelectorAll("#divConsultaExtras");
    checar("posto uma vez só", avisos.length === 1, avisos.length);
    const aviso = avisos[0] as HTMLElement | undefined;
    checar("dentro do #frmArvore", aviso?.parentElement?.id === "frmArvore");
    const link = aviso?.querySelector("a");
    checar("texto do aviso", (link?.textContent ?? "").includes("Bloqueada consultas adicionais"), link?.textContent);
    checar("dica diz ativar (o legado dizia desativar)", link?.getAttribute("title") === "Clique para ativar as consultas adicionais");
    checar("cadeado", icones(link).length === 1 && icones(link)[0]?.classList.contains("spro-nat-icone") === true);
    checar(
      "sem iframe nem acao_pro",
      !doc.querySelector("iframe#frmCheckerProcessoPro") && !(link?.getAttribute("href") ?? "").includes("acao_pro"),
    );
    if (link) disparar(link, "click");
    await tique();
    checar("o clique chama aoAtivar", ativou === 1, ativou);

    // Sem perfil de opções gravado (definir devolve false): não recarrega, o aviso fica e a dica manda abrir as opções.
    const { doc: doc2 } = arvoreComRelacionados();
    const chamadas: Array<[string, boolean]> = [];
    let recarregou = 0;
    let gravado = false;
    const ativar = criarAtivarConsultas(
      async (n, v) => {
        chamadas.push([n, v]);
        return gravado;
      },
      () => {
        recarregou += 1;
      },
    );
    mostrarAvisoConsultas(doc2, ativar);
    const link2 = doc2.querySelector("#divConsultaExtras a") as Element;
    disparar(link2, "click");
    await tique();
    checar(
      "sem perfil: tenta gravar e nao recarrega",
      recarregou === 0 && chamadas[0]?.[0] === "disablequery" && chamadas[0]?.[1] === false,
      [recarregou, chamadas],
    );
    checar("sem perfil: o aviso fica", !!doc2.getElementById("divConsultaExtras"));
    checar("sem perfil: a dica manda abrir as opcoes", /Abra as op/.test(link2.getAttribute("title") ?? ""), link2.getAttribute("title"));
    checar("sem perfil: sem aria-busy (pode tentar de novo)", !link2.hasAttribute("aria-busy"));
    gravado = true;
    disparar(link2, "click");
    await tique();
    checar("com perfil: grava e recarrega uma vez", recarregou === 1 && chamadas.length === 2, [recarregou, chamadas.length]);

    const semForm = instalarDom("<html><body><div id='divArvore'></div></body></html>");
    mostrarAvisoConsultas(semForm, aoAtivar);
    checar("sem #frmArvore: nada", !semForm.getElementById("divConsultaExtras"));
  }

  secao("Nativos: condições do legado (infoarvore e o painel da personalização)");
  {
    const naSp = { host: "sei.sp.gov.br", namespace: "SEI Pro", aoAtivar: async () => {} };
    const aplicado = (doc: Document) => ({
      estilo: doc.getElementById("divConsultarAndamento")?.hasAttribute("data-spro-nativo") === true,
      aviso: !!doc.getElementById("divConsultaExtras"),
    });
    const casos: Array<[string, unknown, Record<string, string>, boolean]> = [
      ["padrão (nada gravado): estilo e aviso", perfil([{ name: "infoarvore", value: true }]), {}, true],
      ["sem perfil gravado: estilo e aviso", undefined, {}, true],
      ["panelinfo enabled: estilo e aviso", undefined, { optionsPro: JSON.stringify({ optionsFlashMenu_panelinfo: "enabled" }) }, true],
      ["infoarvore desligada: nem estilo nem aviso", perfil([{ name: "infoarvore", value: false }]), {}, false],
      [
        "panelinfo disabled: nem estilo nem aviso",
        undefined,
        { optionsPro: JSON.stringify({ optionsFlashMenu_panelinfo: "disabled" }) },
        false,
      ],
      ["panelinfo disabled solto (versão antiga): nada", undefined, { optionsFlashMenu_panelinfo: "disabled" }, false],
    ];
    for (const [nome, dataValues, local, esperado] of casos) {
      const { doc } = arvoreComRelacionados();
      const r = aplicarNativos(doc, { ...naSp, dataValues, armazenamento: memoria(local) });
      const visto = aplicado(doc);
      checar(nome, r.estilo === esperado && r.aviso === esperado && visto.estilo === esperado && visto.aviso === esperado, { r, visto });
    }
    const { doc } = arvoreComRelacionados();
    const fora = aplicarNativos(doc, { ...naSp, host: "sei.antaq.gov.br", dataValues: undefined, armazenamento: memoria() });
    checar("ligado, consultas livres: só o estilo", fora.estilo && !fora.aviso && !doc.getElementById("divConsultaExtras"), fora);
  }
}
