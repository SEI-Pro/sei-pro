/**
 * URL amigável (opção `urlamigavel`, desligada de fábrica): a barra de endereços da janela de topo do processo mostra
 * `<diretório da instalação>#<protocolo>`, e `@<número SEI>` quando um documento está aberto. Clicar num documento da
 * árvore empilha o endereço dele; Voltar/Avançar do navegador clicam o documento do endereço, se ele está na tela.
 * Quem abre um endereço desses é a pesquisa rápida (`pesquisa-rapida/src/amigavel.ts`), com a opção ligada ou não.
 *
 * Porte de `setClickUrlAmigavel`/`updateUrlPage` (sei-functions-pro.js) e `setObserveUrlChange` (sei-pro.js). Diferenças
 * do legado, de propósito:
 *  - o diretório vem do caminho atual (o legado fixava `/sei/`, errado em instalações montadas noutro caminho);
 *  - o clique vale para os documentos (no SEI 4.1+ eles abrem em `ifrConteudoVisualizacao`; o legado só ouvia
 *    `ifrVisualizacao`, que ali é só o processo) e para o processo;
 *  - o número é o `DocumentoArvore.numero` (o que está entre parênteses no rótulo), lido como na decoração;
 *  - o protocolo vem da árvore (`lerArvore`), não do iframe oculto (`dadosProcessoPro`);
 *  - documento numa pasta fechada não é aberto: abrir pasta é requisição, e é com o usuário.
 * Não é link do SEI (sem `acao=` nem `infra_hash`): é só o que a barra mostra.
 */
import { ancorasDeDocumento } from "./decoracao/ligar";
import { lerDocumentoDoDom } from "./filtro/dom";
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

/** O número SEI do documento selecionado na árvore, ou "" (processo, ou nada selecionado). */
function numeroSelecionado(arvore: Document): string {
  const a = arvore.querySelector(".infraArvoreNoSelecionado")?.closest("a");
  const id = a ? idDaAncora(a) : null;
  return id ? (lerDocumentoDoDom(arvore, id)?.numero ?? "") : "";
}

/** A âncora de nome do documento de número `numero`, se ele está à vista na árvore (pasta aberta). */
function ancoraDoNumero(arvore: Document, numero: string): HTMLAnchorElement | null {
  for (const a of ancorasDeDocumento(arvore)) {
    const id = idDoNo(a.id, "anchor");
    if (id && lerDocumentoDoDom(arvore, id)?.numero === numero) return emPastaFechada(a) ? null : a;
  }
  return null;
}

/**
 * Liga a URL amigável entre a janela de topo e o quadro da árvore (mesma origem). Ao ligar, troca o endereço pelo do
 * processo (com o documento já selecionado, se houver: a árvore recarregada depois de uma ação continua no documento).
 * Devolve o desligador. Quem chama só liga com `opcaoLegadaMarcada(dataValues, "urlamigavel")`.
 */
export function ligarUrlAmigavel(top: Window, arvore: Document, protocolo: string): () => void {
  const idProcesso = idDoProcesso(arvore);
  const endereco = (numero: string) => enderecoAmigavel(top.location.pathname, protocolo, numero);
  const atual = () => `${top.location.pathname}${top.location.hash}`;

  top.history.replaceState({ seiPro: "urlamigavel" }, "", endereco(numeroSelecionado(arvore)));

  const aoClicar = (e: Event) => {
    const m = e as MouseEvent;
    if (m.button > 0 || m.ctrlKey || m.metaKey || m.shiftKey || m.altKey) return;
    const a = (e.target as Element | null)?.closest?.("a");
    const id = a ? idDaAncora(a) : null;
    if (!id) return;
    let numero: string;
    if (id === idProcesso) numero = "";
    else {
      const lido = lerDocumentoDoDom(arvore, id)?.numero;
      if (!lido) return;
      numero = lido;
    }
    const novo = endereco(numero);
    // O mesmo documento de novo (ou o clique que o próprio Voltar/Avançar disparou) não empilha endereço repetido.
    if (novo !== atual()) top.history.pushState({ seiPro: "urlamigavel" }, "", novo);
  };

  const aoVoltar = () => {
    const pedido = pedidoDoHash(top.location.hash, protocolo);
    if (pedido === null || pedido === numeroSelecionado(arvore)) return;
    const alvo = pedido ? ancoraDoNumero(arvore, pedido) : idProcesso ? arvore.getElementById(`anchor${idProcesso}`) : null;
    alvo?.click();
  };

  arvore.addEventListener("click", aoClicar);
  top.addEventListener("popstate", aoVoltar);
  return () => {
    arvore.removeEventListener("click", aoClicar);
    top.removeEventListener("popstate", aoVoltar);
  };
}
