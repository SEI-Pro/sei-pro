/**
 * URL amigável (opção `urlamigavel`, desligada de fábrica): a barra de endereços da janela de topo do processo mostra
 * `<diretório da instalação>#<protocolo>`, e `@<número SEI>` quando um documento está aberto. Quem abre um endereço
 * desses é a pesquisa rápida (`pesquisa-rapida/src/amigavel.ts`), com a opção ligada ou não.
 *
 * Histórico: quem navega é o próprio navegador. Abrir um documento já cria uma entrada no histórico da aba (a navegação
 * do quadro do visualizador), então aqui o endereço só é TROCADO (`replaceState`), nunca empilhado: no clique e a cada
 * carga dos quadros do visualizador (`ifrVisualizacao` e, no SEI 4.1+, `ifrConteudoVisualizacao`, que o contém), lendo o
 * `id_documento` do endereço do quadro. Voltar/Avançar movem o quadro e o endereço acompanha a carga. Um hash editado à
 * mão (outro número) clica o documento na árvore, se ele está à vista.
 *
 * Porte de `setClickUrlAmigavel`/`updateUrlPage` (sei-functions-pro.js) e `setObserveUrlChange` (sei-pro.js). Diferenças
 * do legado, de propósito:
 *  - o diretório vem do caminho atual (o legado fixava `/sei/`, errado em instalações montadas noutro caminho);
 *  - vale para os documentos (no SEI 4.1+ eles abrem em `ifrConteudoVisualizacao`; o legado só ouvia `ifrVisualizacao`,
 *    que ali é só o processo) e para o processo;
 *  - sem `pushState` (o legado empilhava uma segunda entrada por clique e o Voltar precisava de dois toques);
 *  - o número vem de `numeroDoDocumento` (o modelo do núcleo e, se ele não souber, o número no fim do rótulo, com ou sem
 *    parênteses; vale no SEI 3, onde os externos têm outros ícones), o mesmo das duas linhas;
 *  - documento aberto sem número legível deixa o endereço só com o processo (nunca o `@` do documento anterior);
 *  - o protocolo vem da árvore (`lerArvore`), não do iframe oculto (`dadosProcessoPro`);
 *  - documento numa pasta fechada não é aberto: abrir pasta é requisição, e é com o usuário;
 *  - hash de outro uso no topo (`#&acao_pro=...`, como o `duplicar_documento` que o legado antigo usava; hoje ninguém o lê) não é apagado.
 * Não é link do SEI (sem `acao=` nem `infra_hash`): é só o que a barra mostra.
 */
import { ancorasDeDocumento } from "./decoracao/ligar";
import { numeroDoDocumento } from "./decoracao/numeroDoDocumento";
import { idDoNo } from "./menuDoc/documentos";

/** O endereço amigável: o diretório de `caminho` (tudo até a última `/`), `#`, o protocolo e, havendo documento, `@<número>`. */
export function enderecoAmigavel(caminho: string, protocolo: string, numeroDoc?: string): string {
  const i = caminho.lastIndexOf("/");
  const dir = i >= 0 ? caminho.slice(0, i + 1) : "/";
  return `${dir}#${protocolo}${numeroDoc ? `@${numeroDoc}` : ""}`;
}

/**
 * O que o hash (`#<protocolo>[@<número>]`) pede: o número SEI, ou "" quando aponta só para o processo. null se o hash
 * não é o endereço amigável deste processo (outro uso do hash na janela de topo).
 */
function pedidoDoHash(hash: string, protocolo: string): string | null {
  let h = hash.replace(/^#/, "");
  try {
    h = decodeURIComponent(h);
  } catch {
    // hash com `%` solto: fica como veio
  }
  const i = h.indexOf("@");
  if ((i >= 0 ? h.slice(0, i) : h) !== protocolo) return null;
  return i >= 0 ? h.slice(i + 1).trim() : "";
}

/** O id do processo do quadro da árvore (`id_procedimento` do endereço dele). */
function idDoProcesso(arvore: Document): string | null {
  try {
    return new URL(arvore.location?.href ?? "").searchParams.get("id_procedimento");
  } catch {
    return null;
  }
}

/** O nó (id) de uma âncora da árvore: o nome (`anchor<id>`) ou o ícone (`anchorImg<id>`). */
function idDaAncora(a: Element): string | null {
  return idDoNo(a.id, "anchorImg") ?? idDoNo(a.id, "anchor");
}

/** Está dentro de uma pasta fechada (o `<div>` dos filhos escondido)? */
function emPastaFechada(el: Element): boolean {
  for (let p = el.parentElement; p; p = p.parentElement) {
    if (p.tagName !== "DIV") continue;
    const estilo = p.getAttribute("style") ?? "";
    if ((p as HTMLElement).style?.display === "none" || /display\s*:\s*none/i.test(estilo)) return true;
  }
  return false;
}

/**
 * O número que o endereço deve mostrar para o nó `id`: "" para o processo e para documento sem número legível (o
 * endereço fica só com o processo, nunca com o `@` de outro documento), null para o que não é processo nem documento
 * (pasta, marcador...). Documento é o mesmo critério dos ícones fixos e da numeração: tem `anchorImg<id>` e não tem
 * filhos (`div<id>`).
 */
function numeroDoNo(arvore: Document, id: string, idProcesso: string | null): string | null {
  if (id === idProcesso) return "";
  if (!arvore.getElementById(`anchorImg${id}`) || arvore.getElementById(`div${id}`)) return null;
  return numeroDoDocumento(arvore, id) ?? "";
}

/** O número SEI do documento selecionado na árvore, ou "" (processo, nada selecionado ou sem número legível). */
function numeroSelecionado(arvore: Document, idProcesso: string | null): string {
  const a = arvore.querySelector(".infraArvoreNoSelecionado")?.closest("a");
  const id = a ? idDaAncora(a) : null;
  return id ? (numeroDoNo(arvore, id, idProcesso) ?? "") : "";
}

/** A âncora de nome do documento de número `numero`, se ele está à vista na árvore (pasta aberta). */
function ancoraDoNumero(arvore: Document, numero: string): HTMLAnchorElement | null {
  for (const a of ancorasDeDocumento(arvore)) {
    const id = idDoNo(a.id, "anchor");
    if (id && numeroDoDocumento(arvore, id) === numero) return emPastaFechada(a) ? null : a;
  }
  return null;
}

/** Os quadros do visualizador, de fora para dentro (`ifrConteudoVisualizacao` > `ifrVisualizacao` no SEI 4.1+). */
const QUADROS_DO_VISUALIZADOR = ["ifrConteudoVisualizacao", "ifrVisualizacao"];

/**
 * Liga a URL amigável entre a janela de topo e o quadro da árvore (mesma origem). Ao ligar, troca o endereço pelo do
 * processo (com o documento já selecionado, se houver: a árvore recarregada depois de uma ação continua no documento),
 * salvo se o topo tem um hash de outro uso. Devolve o desligador. Quem chama só liga com
 * `opcaoLegadaMarcada(dataValues, "urlamigavel")`.
 */
export function ligarUrlAmigavel(top: Window, arvore: Document, protocolo: string): () => void {
  const idProcesso = idDoProcesso(arvore);
  /** O número que o endereço mostra agora (o último que este código escreveu). */
  let mostrado: string | null = pedidoDoHash(top.location.hash, protocolo);

  /** Troca o endereço (nunca empilha). Não mexe num hash de outro uso (`#&acao_pro=...`): quem o grava é quem o lê. */
  const escrever = (numero: string): void => {
    const hash = top.location.hash;
    const atual = pedidoDoHash(hash, protocolo);
    // `#ID-<n>` é o item do menu lateral que o SEI 3 põe no endereço: não é de ninguém do SEI Pro.
    if (hash && hash !== "#" && !/^#ID-\d+$/.test(hash) && atual === null) return;
    mostrado = numero;
    if (atual === numero) return;
    top.history.replaceState({ seiPro: "urlamigavel" }, "", enderecoAmigavel(top.location.pathname, protocolo, numero));
  };

  escrever(numeroSelecionado(arvore, idProcesso));

  const aoClicar = (e: Event) => {
    const m = e as MouseEvent;
    if (m.button > 0 || m.ctrlKey || m.metaKey || m.shiftKey || m.altKey) return;
    const a = (e.target as Element | null)?.closest?.("a");
    const id = a ? idDaAncora(a) : null;
    const numero = id ? numeroDoNo(arvore, id, idProcesso) : null;
    if (numero !== null) escrever(numero);
  };

  /** Um quadro do visualizador carregou (clique, Voltar/Avançar ou ação): o endereço segue o que ele mostra. */
  const aoCarregar = (quadro: HTMLIFrameElement): void => {
    let href = "";
    try {
      href = quadro.contentWindow?.location.href ?? "";
    } catch {
      return;
    }
    let p: URLSearchParams;
    try {
      p = new URL(href).searchParams;
    } catch {
      return;
    }
    const idDoc = p.get("id_documento");
    // Com `id_documento` é documento, mesmo fora da tela: sem número legível, o endereço fica só com o processo.
    const numero = idDoc
      ? (numeroDoDocumento(arvore, idDoc) ?? "")
      : p.get("acao") === "arvore_visualizar" && p.get("id_procedimento") === idProcesso
        ? ""
        : null;
    if (numero !== null) escrever(numero);
    vigiar(quadro.contentDocument);
  };

  const ouvintes: Array<[HTMLIFrameElement, () => void]> = [];
  /** Ouve a carga dos quadros do visualizador de `doc` (e dos que eles contêm), uma vez por elemento. */
  const vigiar = (doc: Document | null | undefined): void => {
    if (!doc) return;
    for (const id of QUADROS_DO_VISUALIZADOR) {
      let quadro: HTMLIFrameElement | null = null;
      try {
        quadro = doc.getElementById(id) as HTMLIFrameElement | null;
      } catch {
        continue;
      }
      if (!quadro || ouvintes.some(([q]) => q === quadro)) continue;
      const fn = () => aoCarregar(quadro);
      quadro.addEventListener("load", fn);
      ouvintes.push([quadro, fn]);
      try {
        vigiar(quadro.contentDocument);
      } catch {
        // quadro de outra origem
      }
    }
  };
  vigiar(top.document);

  /** Só o hash editado à mão (`replaceState` não dispara `popstate`): outro número abre aquele documento, se à vista. */
  const aoVoltar = () => {
    const pedido = pedidoDoHash(top.location.hash, protocolo);
    if (pedido === null || pedido === mostrado || pedido === numeroSelecionado(arvore, idProcesso)) return;
    mostrado = pedido;
    const alvo = pedido ? ancoraDoNumero(arvore, pedido) : idProcesso ? arvore.getElementById(`anchor${idProcesso}`) : null;
    alvo?.click();
  };

  arvore.addEventListener("click", aoClicar);
  top.addEventListener("popstate", aoVoltar);
  return () => {
    arvore.removeEventListener("click", aoClicar);
    top.removeEventListener("popstate", aoVoltar);
    for (const [q, fn] of ouvintes) q.removeEventListener("load", fn);
    ouvintes.length = 0;
  };
}
