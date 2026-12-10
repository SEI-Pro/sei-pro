/**
 * URL amigável (opção `urlamigavel`): o endereço curto (`/sei/#<protocolo>@<número SEI>`) e a ligação da janela de topo
 * com a árvore. A árvore é a da fixture real do SEI 4.1 (os nós e os `target` do `infraArvoreNo`, montados como a
 * `InfraArvore.js` monta): no 4.1 o processo abre em `ifrVisualizacao` e os documentos em `ifrConteudoVisualizacao`.
 * A janela de topo é falsa: só o que a ligação usa (`location`, `history`, `popstate`).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DOMParser } from "linkedom";
import { marcarTituloEAviso, topoEhDoProcesso } from "../src/pagina/marca";
import { enderecoAmigavel, ligarUrlAmigavel } from "../src/pagina/urlAmigavel";
import { checar, disparar, secao } from "./util";

const AQUI = dirname(fileURLToPath(import.meta.url));
const FIXTURE = join(AQUI, "../../sei-nucleo/tests/fixtures/sei41/arvore.html");
const URL_ARVORE = "https://sei.exemplo.gov.br/sei/controlador.php?acao=procedimento_visualizar&id_procedimento=148265";

/** Os argumentos de cada `new infraArvoreNo(...)` da fixture (strings sem as aspas; `null` vira null). */
function nosDaFixture(): Array<Array<string | null>> {
  const html = readFileSync(FIXTURE, "utf8");
  const nos: Array<Array<string | null>> = [];
  for (const m of html.matchAll(/new infraArvoreNo\(/g)) {
    const args: Array<string | null> = [];
    let i = (m.index ?? 0) + m[0].length;
    while (i < html.length && html[i] !== ")") {
      if (html[i] === '"') {
        let s = "";
        for (i += 1; html[i] !== '"'; i += 1) s += html[i] === "\\" ? html[++i] : html[i];
        args.push(s);
        i += 1;
      } else {
        const fim = html.slice(i).search(/[,)]/);
        const v = html.slice(i, i + fim).trim();
        args.push(v === "null" ? null : v);
        i += fim;
      }
      if (html[i] === ",") i += 1;
    }
    nos.push(args);
  }
  return nos;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** O quadro da árvore: o processo (selecionado) e os documentos da pasta aberta; as pastas fechadas ficam com "Aguarde...". */
function montarArvore(): Document {
  const nos = nosDaFixture();
  const linha = (a: Array<string | null>) => {
    const [, id, , link, target, texto, , icone] = a;
    const selecionado = a[0] === "PROCESSO" ? ' class="infraArvoreNoSelecionado"' : "";
    return `<a id="anchorImg${id}" href="${esc(link ?? "")}" target="${target}"><img id="icon${id}" src="${icone}"></a><a id="anchor${id}" href="${esc(link ?? "")}" target="${target}" class="infraArvoreNo"><span id="span${id}"${selecionado}>${texto}</span></a><span><br></span>`;
  };
  const processo = nos.find((a) => a[0] === "PROCESSO") as Array<string | null>;
  const pastas = nos.filter((a) => a[0] === "PASTA");
  const corpo = pastas
    .map((p) => {
      const filhos = nos.filter((a) => a[2] === p[1] && a[0] === "DOCUMENTO");
      const aberta = filhos.length > 0;
      const dentro = aberta
        ? filhos.map(linha).join("")
        : `<a id="anchorAGUARDE${p[1]}" class="infraArvoreNo"><span>Aguarde...</span></a><span><br></span>`;
      return `<a id="anchor${p[1]}" href="javascript:abrirFecharPasta('${p[1]}');" class="infraArvoreNo"><span>${p[1]}</span></a><span><br></span><div id="div${p[1]}" class="infraArvore" style="display: ${aberta ? "block" : "none"};">${dentro}</div>`;
    })
    .join("");
  const doc = new DOMParser().parseFromString(
    `<html><body><form id="frmArvore"><div id="divArvore">${linha(processo)}<div id="div${processo[1]}">${corpo}</div></div></form></body></html>`,
    "text/html",
  ) as unknown as Document;
  (doc as unknown as { location: unknown }).location = { href: URL_ARVORE };
  return doc;
}

interface TopoFalso {
  janela: Window;
  chamadas: Array<[string, string]>;
  /** Hash editado à mão na barra (ou Voltar entre entradas do próprio topo): troca o hash e avisa com `popstate`. */
  voltarPara(hash: string): void;
  /**
   * Um quadro do visualizador carrega `url` (clique, Voltar/Avançar do quadro): `externo` é o `ifrConteudoVisualizacao`
   * do topo, `interno` o `ifrVisualizacao` dentro dele (SEI 4.1+).
   */
  carregar(quadro: "externo" | "interno", url: string): void;
  ouvintes(): number;
}

const novoDoc = (html: string) => new DOMParser().parseFromString(html, "text/html") as unknown as Document;

/** Um `<iframe>` do linkedom com o `contentWindow.location` e o `contentDocument` que a página real teria. */
function comConteudo(quadro: HTMLIFrameElement, doc: Document | null): { location: { href: string } } {
  const janela = { location: { href: "about:blank" } };
  Object.defineProperty(quadro, "contentWindow", { value: janela, configurable: true });
  Object.defineProperty(quadro, "contentDocument", { value: doc, configurable: true });
  return janela;
}

function topoFalso(
  caminho = "/sei/controlador.php",
  busca = "?acao=procedimento_trabalhar&id_procedimento=148265",
  hashInicial = "",
): TopoFalso {
  const location = { pathname: caminho, search: busca, hash: hashInicial };
  const chamadas: Array<[string, string]> = [];
  const ouvintes = new Set<(e: unknown) => void>();
  const ir = (url: string) => {
    const i = url.indexOf("#");
    location.pathname = i >= 0 ? url.slice(0, i) : url;
    location.search = "";
    location.hash = i >= 0 ? url.slice(i) : "";
  };
  const history = {
    pushState: (_s: unknown, _t: string, url: string) => {
      chamadas.push(["push", url]);
      ir(url);
    },
    replaceState: (_s: unknown, _t: string, url: string) => {
      chamadas.push(["replace", url]);
      ir(url);
    },
  };
  // SEI 4.1+: #ifrConteudoVisualizacao no topo, #ifrVisualizacao dentro dele.
  const docTopo = novoDoc('<html><body><iframe id="ifrArvore"></iframe><iframe id="ifrConteudoVisualizacao"></iframe></body></html>');
  const docExterno = novoDoc('<html><body><div id="divArvoreAcoes"></div><iframe id="ifrVisualizacao"></iframe></body></html>');
  const externo = docTopo.getElementById("ifrConteudoVisualizacao") as HTMLIFrameElement;
  const interno = docExterno.getElementById("ifrVisualizacao") as HTMLIFrameElement;
  const janelaExterna = comConteudo(externo, docExterno);
  const janelaInterna = comConteudo(interno, novoDoc("<html><body></body></html>"));
  const janela = {
    location,
    history,
    document: docTopo,
    addEventListener: (tipo: string, fn: (e: unknown) => void) => {
      if (tipo === "popstate") ouvintes.add(fn);
    },
    removeEventListener: (tipo: string, fn: (e: unknown) => void) => {
      if (tipo === "popstate") ouvintes.delete(fn);
    },
  } as unknown as Window;
  return {
    janela,
    chamadas,
    voltarPara(hash) {
      location.hash = hash;
      for (const fn of [...ouvintes]) fn({ type: "popstate" });
    },
    carregar(qual, url) {
      const [q, j] = qual === "externo" ? [externo, janelaExterna] : [interno, janelaInterna];
      j.location.href = url;
      disparar(q, "load");
    },
    ouvintes: () => ouvintes.size,
  };
}

/** Conta os cliques que chegam a cada âncora (o `click()` do linkedom dispara o evento). */
function contarCliques(doc: Document): Map<string, number> {
  const cliques = new Map<string, number>();
  doc.addEventListener("click", (e) => {
    const a = (e.target as Element).closest("a");
    if (a?.id) cliques.set(a.id, (cliques.get(a.id) ?? 0) + 1);
  });
  return cliques;
}

export async function verificarUrlAmigavel(): Promise<void> {
  secao("URL amigável: o endereço");
  checar(
    "processo e documento: o diretório do caminho, # e o protocolo, @ e o número",
    enderecoAmigavel("/sei/controlador.php", "99906.713630/2025-82", "0094793") === "/sei/#99906.713630/2025-82@0094793",
    enderecoAmigavel("/sei/controlador.php", "99906.713630/2025-82", "0094793"),
  );
  checar(
    "instalação fora de /sei/: o diretório é o do caminho atual",
    enderecoAmigavel("/sistemas/sei/controlador.php", "99906.713630/2025-82") === "/sistemas/sei/#99906.713630/2025-82",
    enderecoAmigavel("/sistemas/sei/controlador.php", "99906.713630/2025-82"),
  );
  checar("sem documento, sem @", enderecoAmigavel("/sei/controlador.php", "123/2025", "") === "/sei/#123/2025");
  checar("o endereço já amigável fica no mesmo diretório", enderecoAmigavel("/sei/", "123/2025", "0001") === "/sei/#123/2025@0001");

  secao("URL amigável: a árvore do SEI 4.1 (fixture)");
  {
    const arvore = montarArvore();
    const doc = arvore.getElementById("anchor160223");
    const raiz = arvore.getElementById("anchor148265");
    checar("no 4.1 o documento abre em ifrConteudoVisualizacao", doc?.getAttribute("target") === "ifrConteudoVisualizacao");
    checar("no 4.1 o processo abre em ifrVisualizacao", raiz?.getAttribute("target") === "ifrVisualizacao");
  }

  secao("URL amigável: ligar (o histórico é o dos quadros; o endereço só é trocado)");
  {
    const arvore = montarArvore();
    const topo = topoFalso();
    const protocolo = "99906.713-630.000032/2025-82";
    const URL_DOC = (id: string) =>
      `https://sei.exemplo.gov.br/sei/controlador.php?acao=arvore_visualizar&acao_origem=procedimento_visualizar&id_procedimento=148265&id_documento=${id}`;
    const desligar = ligarUrlAmigavel(topo.janela, arvore, protocolo);
    checar(
      "ao ligar, troca o endereço pelo do processo (replaceState)",
      JSON.stringify(topo.chamadas) === JSON.stringify([["replace", `/sei/#${protocolo}`]]),
      topo.chamadas,
    );

    disparar(arvore.getElementById("span160223") as Element, "click");
    disparar(arvore.getElementById("icon160224") as Element, "click");
    checar("clique em A, clique em B: nenhum pushState", !topo.chamadas.some(([t]) => t === "push"), topo.chamadas);
    checar(
      "o clique troca o endereço pelo do documento clicado",
      JSON.stringify(topo.chamadas.at(-1)) === JSON.stringify(["replace", `/sei/#${protocolo}@0103989`]),
      topo.chamadas,
    );
    const antes = topo.chamadas.length;
    disparar(arvore.getElementById("span160224") as Element, "click");
    checar("clicar de novo no mesmo documento não troca nada", topo.chamadas.length === antes, topo.chamadas);
    disparar(arvore.getElementById("anchorPASTA1") as Element, "click");
    checar("clique em pasta não mexe no endereço", topo.chamadas.length === antes, topo.chamadas);

    // O SEI abre B no quadro: a seleção vai para B e o quadro externo (SEI 4.1+) carrega o documento.
    arvore.querySelector(".infraArvoreNoSelecionado")?.classList.remove("infraArvoreNoSelecionado");
    arvore.getElementById("span160224")?.classList.add("infraArvoreNoSelecionado");
    topo.carregar("externo", URL_DOC("160224"));
    checar(
      "carga do quadro com B: o endereço fica em @B (sem empilhar)",
      topo.janela.location.hash === `#${protocolo}@0103989` && !topo.chamadas.some(([t]) => t === "push"),
      topo.chamadas,
    );

    // Voltar do navegador: o quadro volta sozinho para A (a seleção da árvore não muda) e o endereço acompanha a carga.
    topo.carregar("externo", URL_DOC("160223"));
    checar(
      "Voltar (o quadro carrega A de novo): replaceState @A",
      JSON.stringify(topo.chamadas.at(-1)) === JSON.stringify(["replace", `/sei/#${protocolo}@0103984`]),
      topo.chamadas,
    );
    // O processo abre no quadro interno (ifrVisualizacao), sem id_documento.
    topo.carregar("interno", "https://sei.exemplo.gov.br/sei/controlador.php?acao=arvore_visualizar&id_procedimento=148265");
    checar(
      "carga do processo no quadro interno: o endereço volta a ser o do processo",
      JSON.stringify(topo.chamadas.at(-1)) === JSON.stringify(["replace", `/sei/#${protocolo}`]),
      topo.chamadas,
    );
    const nAcao = topo.chamadas.length;
    topo.carregar("interno", "https://sei.exemplo.gov.br/sei/controlador.php?acao=procedimento_enviar&id_procedimento=148265");
    checar("formulário de ação no quadro (sem documento): o endereço fica como está", topo.chamadas.length === nAcao, topo.chamadas);

    // Hash editado à mão para outro número: clica a âncora daquele documento.
    const cliques = contarCliques(arvore);
    const total = topo.chamadas.length;
    topo.voltarPara(`#${protocolo}@0103984`);
    checar("hash editado à mão para A: clica a âncora de A", cliques.get("anchor160223") === 1, [...cliques]);
    checar("o clique vindo do hash não empilha endereço", !topo.chamadas.slice(total).some(([t]) => t === "push"), topo.chamadas);

    cliques.clear();
    topo.voltarPara(`#${protocolo}@0103984`);
    checar("hash igual ao que o endereço já mostra: nada é clicado", cliques.size === 0, [...cliques]);

    topo.voltarPara(`#${protocolo}@0103989`);
    checar("hash para o documento já selecionado na árvore: nada é clicado", cliques.size === 0, [...cliques]);

    topo.voltarPara(`#${protocolo}@0000001`);
    checar("número fora da tela (pasta fechada ou outro processo): nada é clicado", cliques.size === 0, [...cliques]);

    topo.voltarPara("#&acao_pro=outra_coisa");
    topo.voltarPara("#11111.111111/2025-11@0103984");
    checar("hash que não é o endereço amigável deste processo: nada é clicado", cliques.size === 0, [...cliques]);

    topo.voltarPara(`#${protocolo}`);
    checar("hash editado para o processo com um documento aberto: clica o processo", cliques.get("anchor148265") === 1, [...cliques]);

    desligar();
    checar("o desligador tira o ouvinte de popstate da janela de topo", topo.ouvintes() === 0);
    const depois = topo.chamadas.length;
    disparar(arvore.getElementById("span160225") as Element, "click");
    topo.carregar("externo", URL_DOC("160225"));
    checar("desligado, nem o clique nem a carga do quadro mexem no endereço", topo.chamadas.length === depois, topo.chamadas);
  }

  secao("URL amigável: árvore do SEI 3 (ícones .gif, número sem parênteses) e documento sem número");
  {
    // SEI 3: tudo abre em ifrVisualizacao; os externos têm outros ícones (documento.gif, zip.gif); o rótulo traz o número
    // com ou sem parênteses. Sem `Nos[n]` na página, o número vem do rótulo.
    const no = (id: string, rotulo: string, icone: string) =>
      `<img src="/infra_js/arvore/join.gif"><a id="anchorImg${id}" href="controlador.php?acao=arvore_visualizar&id_documento=${id}" target="ifrVisualizacao"><img id="icon${id}" src="imagens/${icone}"></a><a id="anchor${id}" href="controlador.php?acao=arvore_visualizar&id_documento=${id}" target="ifrVisualizacao" class="infraArvoreNo"><span id="span${id}">${rotulo}</span></a><span><br></span>`;
    const arvore = new DOMParser().parseFromString(
      `<html><body><form id="frmArvore"><div id="divArvore"><a id="anchorImg900" href="#" target="ifrVisualizacao"><img src="imagens/processo.gif"></a><a id="anchor900" href="#" target="ifrVisualizacao" class="infraArvoreNo"><span id="span900" class="infraArvoreNoSelecionado">26.0.000000002-6</span></a><span><br></span><div id="div900">${no("901", "Despacho TESTE 0000002", "documento.gif")}${no("902", "Anexo (0000007)", "zip.gif")}${no("903", "Ofício sem número", "documento.gif")}</div></div></form></body></html>`,
      "text/html",
    ) as unknown as Document;
    (arvore as unknown as { location: unknown }).location = {
      href: "https://sei3.exemplo.gov.br/sei/controlador.php?acao=procedimento_visualizar&id_procedimento=900",
    };
    const topo = topoFalso("/sei/controlador.php", "?acao=procedimento_trabalhar&id_procedimento=900");
    const p = "26.0.000000002-6";
    ligarUrlAmigavel(topo.janela, arvore, p);
    const ultimo = () => topo.janela.location.hash;
    disparar(arvore.getElementById("span901") as Element, "click");
    checar("SEI 3, 'Despacho TESTE 0000002' (documento.gif): @0000002", ultimo() === `#${p}@0000002`, topo.chamadas);
    disparar(arvore.getElementById("icon902") as Element, "click");
    checar("SEI 3, 'Anexo (0000007)' (zip.gif): @0000007", ultimo() === `#${p}@0000007`, topo.chamadas);
    disparar(arvore.getElementById("span903") as Element, "click");
    checar("documento sem número depois de um com número: endereço só do processo (sem o @ anterior)", ultimo() === `#${p}`, topo.chamadas);

    const URL3 = (id: string) =>
      `https://sei3.exemplo.gov.br/sei/controlador.php?acao=arvore_visualizar&id_procedimento=900&id_documento=${id}`;
    topo.carregar("externo", URL3("901"));
    checar("carga do quadro com o documento sem parênteses: @0000002", ultimo() === `#${p}@0000002`, topo.chamadas);
    topo.carregar("externo", URL3("903"));
    checar("Voltar para documento sem número: endereço só do processo", ultimo() === `#${p}`, topo.chamadas);
    topo.carregar("externo", URL3("999"));
    checar("documento que a árvore não mostra: endereço só do processo", ultimo() === `#${p}`, topo.chamadas);
    checar("nenhum pushState", !topo.chamadas.some(([t]) => t === "push"), topo.chamadas);

    const cliques = contarCliques(arvore);
    topo.voltarPara(`#${p}@0000007`);
    checar("hash editado para o anexo (número entre parênteses, zip.gif): clica a âncora dele", cliques.get("anchor902") === 1, [
      ...cliques,
    ]);
    topo.voltarPara(`#${p}@0000002`);
    checar("hash editado para o despacho (número sem parênteses): clica a âncora dele", cliques.get("anchor901") === 1, [...cliques]);
  }

  secao("URL amigável: documento sem número não herda o @ do anterior (árvore 4.1)");
  {
    const arvore = montarArvore();
    (arvore.getElementById("span160225") as Element).textContent = "Relatório sem número";
    const topo = topoFalso();
    const p = "123/2025";
    ligarUrlAmigavel(topo.janela, arvore, p);
    disparar(arvore.getElementById("span160224") as Element, "click");
    disparar(arvore.getElementById("span160225") as Element, "click");
    checar("clique: com número e depois sem número -> endereço só do processo", topo.janela.location.hash === `#${p}`, topo.chamadas);
    const URL_DOC = (id: string) =>
      `https://sei.exemplo.gov.br/sei/controlador.php?acao=arvore_visualizar&id_procedimento=148265&id_documento=${id}`;
    topo.carregar("externo", URL_DOC("160224"));
    topo.carregar("externo", URL_DOC("160225"));
    checar("carga: com número e depois sem número -> endereço só do processo", topo.janela.location.hash === `#${p}`, topo.chamadas);
  }

  secao("URL amigável: hash de outro uso no topo (#&acao_pro=duplicar_documento)");
  {
    const arvore = montarArvore();
    const topo = topoFalso(undefined, undefined, "#&acao_pro=duplicar_documento");
    ligarUrlAmigavel(topo.janela, arvore, "123/2025");
    checar(
      "ao ligar, o hash que o legado ainda vai ler fica",
      topo.chamadas.length === 0 && topo.janela.location.hash === "#&acao_pro=duplicar_documento",
      topo.chamadas,
    );
    disparar(arvore.getElementById("span160224") as Element, "click");
    checar("nem o clique o apaga", topo.janela.location.hash === "#&acao_pro=duplicar_documento", topo.chamadas);
    // O legado limpa o hash depois de duplicar (replaceState sem hash): dali em diante o endereço amigável volta.
    topo.janela.location.hash = "";
    disparar(arvore.getElementById("span160224") as Element, "click");
    checar(
      "com o hash limpo pelo legado, o próximo clique aplica o endereço amigável",
      JSON.stringify(topo.chamadas.at(-1)) === JSON.stringify(["replace", "/sei/#123/2025@0103989"]),
      topo.chamadas,
    );
  }

  secao("URL amigável: SEI 3 põe #ID-<item do menu> no endereço (não é hash de outro uso)");
  {
    const arvore = montarArvore();
    const topo = topoFalso(undefined, undefined, "#ID-217");
    ligarUrlAmigavel(topo.janela, arvore, "123/2025");
    disparar(arvore.getElementById("span160224") as Element, "click");
    checar(
      "o #ID- do menu do SEI 3 dá lugar ao endereço amigável",
      JSON.stringify(topo.chamadas.at(-1)) === JSON.stringify(["replace", "/sei/#123/2025@0103989"]),
      topo.chamadas,
    );
  }

  secao("URL amigável: hash com codificação do navegador");
  {
    const arvore = montarArvore();
    const topo = topoFalso(undefined, undefined, "#123%2F2025@0103989");
    arvore.querySelector(".infraArvoreNoSelecionado")?.classList.remove("infraArvoreNoSelecionado");
    arvore.getElementById("span160224")?.classList.add("infraArvoreNoSelecionado");
    ligarUrlAmigavel(topo.janela, arvore, "123/2025");
    checar("o mesmo endereço codificado (%2F) não é reescrito", topo.chamadas.length === 0, topo.chamadas);
  }

  secao("URL amigável: documento já selecionado ao ligar");
  {
    const arvore = montarArvore();
    arvore.querySelector(".infraArvoreNoSelecionado")?.classList.remove("infraArvoreNoSelecionado");
    arvore.getElementById("span160226")?.classList.add("infraArvoreNoSelecionado");
    const topo = topoFalso("/sistemas/sei/controlador.php");
    ligarUrlAmigavel(topo.janela, arvore, "123/2025");
    checar(
      "a árvore recarregada com um documento aberto mantém o @número (e o diretório da instalação)",
      JSON.stringify(topo.chamadas) === JSON.stringify([["replace", "/sistemas/sei/#123/2025@0103991"]]),
      topo.chamadas,
    );
  }

  secao("URL amigável: o título continua sabendo que o topo é o processo");
  {
    // Depois do replaceState o endereço do topo perde o `acao=`: o quadro da árvore (recarregado) ainda precisa saber
    // que o topo é a tela do processo, pela marca posta no document_start.
    const doc = new DOMParser().parseFromString("<html><head></head><body></body></html>", "text/html") as unknown as Document;
    const topo = { location: { search: "", pathname: "/sei/", hash: "#123/2025@0001" }, document: doc } as unknown as Window;
    (topo as { top: Window }).top = topo;
    checar("sem a marca e sem acao= no endereço, não é o topo do processo", !topoEhDoProcesso(topo));
    marcarTituloEAviso(doc);
    checar("com a marca do document_start, é o topo do processo mesmo com o endereço amigável", topoEhDoProcesso(topo));
    const original = { location: { search: "?acao=procedimento_trabalhar&id_procedimento=1" } } as unknown as Window;
    (original as { top: Window }).top = original;
    checar("o endereço original continua valendo", topoEhDoProcesso(original));
  }

  secao("URL amigável: documento numa pasta fechada depois de carregada");
  {
    const arvore = montarArvore();
    const div = arvore.getElementById("divPASTA3") as HTMLElement;
    div.setAttribute("style", "display: none;");
    const topo = topoFalso();
    ligarUrlAmigavel(topo.janela, arvore, "123/2025");
    const cliques = contarCliques(arvore);
    topo.voltarPara("#123/2025@0103984");
    checar("documento escondido numa pasta fechada: nada é clicado (abrir a pasta é com o usuário)", cliques.size === 0, [...cliques]);
  }
}
