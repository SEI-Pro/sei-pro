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
  /** O usuário vai para outro ponto do histórico (Voltar/Avançar): troca o hash e avisa com `popstate`. */
  voltarPara(hash: string): void;
  ouvintes(): number;
}

function topoFalso(caminho = "/sei/controlador.php", busca = "?acao=procedimento_trabalhar&id_procedimento=148265"): TopoFalso {
  const location = { pathname: caminho, search: busca, hash: "" };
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
  const janela = {
    location,
    history,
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

  secao("URL amigável: ligar");
  {
    const arvore = montarArvore();
    const topo = topoFalso();
    const protocolo = "99906.713-630.000032/2025-82";
    const desligar = ligarUrlAmigavel(topo.janela, arvore, protocolo);
    checar(
      "ao ligar, troca o endereço pelo do processo (replaceState)",
      JSON.stringify(topo.chamadas) === JSON.stringify([["replace", `/sei/#${protocolo}`]]),
      topo.chamadas,
    );

    disparar(arvore.getElementById("span160224") as Element, "click");
    checar(
      "clique em documento: pushState com o número SEI dele",
      JSON.stringify(topo.chamadas.at(-1)) === JSON.stringify(["push", `/sei/#${protocolo}@0103989`]),
      topo.chamadas,
    );
    disparar(arvore.getElementById("icon160225") as Element, "click");
    checar(
      "clique no ícone do documento também conta",
      JSON.stringify(topo.chamadas.at(-1)) === JSON.stringify(["push", `/sei/#${protocolo}@0103990`]),
      topo.chamadas,
    );
    const antes = topo.chamadas.length;
    disparar(arvore.getElementById("span160225") as Element, "click");
    checar("clicar de novo no mesmo documento não empilha outro endereço igual", topo.chamadas.length === antes, topo.chamadas);
    disparar(arvore.getElementById("anchorPASTA1") as Element, "click");
    checar("clique em pasta não mexe no endereço", topo.chamadas.length === antes, topo.chamadas);
    disparar(arvore.getElementById("span148265") as Element, "click");
    checar(
      "clique no processo: pushState com o endereço do processo",
      JSON.stringify(topo.chamadas.at(-1)) === JSON.stringify(["push", `/sei/#${protocolo}`]),
      topo.chamadas,
    );

    // Voltar/Avançar: o documento selecionado é o processo; o endereço aponta para outro documento.
    const cliques = contarCliques(arvore);
    const total = topo.chamadas.length;
    topo.voltarPara(`#${protocolo}@0103989`);
    checar("popstate para outro número clica a âncora daquele documento", cliques.get("anchor160224") === 1, [...cliques]);
    checar("o clique vindo do histórico não empilha endereço", topo.chamadas.length === total, topo.chamadas);

    // Agora o documento selecionado é o 0103989 (o SEI troca a seleção no clique).
    arvore.querySelector(".infraArvoreNoSelecionado")?.classList.remove("infraArvoreNoSelecionado");
    arvore.getElementById("span160224")?.classList.add("infraArvoreNoSelecionado");
    cliques.clear();
    topo.voltarPara(`#${protocolo}@0103989`);
    checar("popstate para o documento já selecionado não clica nada", cliques.size === 0, [...cliques]);

    topo.voltarPara(`#${protocolo}@0000001`);
    checar("número fora da tela (pasta fechada ou outro processo): nada é clicado", cliques.size === 0, [...cliques]);

    topo.voltarPara("#&acao_pro=outra_coisa");
    topo.voltarPara("#11111.111111/2025-11@0103984");
    checar("hash que não é o endereço amigável deste processo: nada é clicado", cliques.size === 0, [...cliques]);

    topo.voltarPara(`#${protocolo}`);
    checar("popstate para o endereço do processo com um documento aberto clica o processo", cliques.get("anchor148265") === 1, [
      ...cliques,
    ]);

    desligar();
    checar("o desligador tira o ouvinte de popstate da janela de topo", topo.ouvintes() === 0);
    const depois = topo.chamadas.length;
    disparar(arvore.getElementById("span160223") as Element, "click");
    checar("desligado, o clique não mexe no endereço", topo.chamadas.length === depois);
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
