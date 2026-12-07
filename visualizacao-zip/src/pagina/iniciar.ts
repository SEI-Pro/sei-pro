/**
 * Lógica do content script do quadro `arvore_visualizar` (ver main.ts): pré-visualizador de ZIP
 * sob demanda (opção `visualizarzip`) e mover o ícone de excluir para o fim (opção `movericone`, só SEI 3).
 *
 * A marca `data-seipro-visualizacao-zip` vai no `<html>` de forma síncrona, antes de qualquer `await`, e impede
 * uma segunda execução no mesmo documento (o ZIP e o mover ícone do legado foram apagados em 07/12/2026). Com o
 * Módulo SEI Pro, esta cópia cede e não marca: a cópia do módulo (mundo da página) marca no lugar dela.
 */
import { opcaoLegadaLigada } from "@comum/opcoes/legadas";
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { montarPainelZip } from "./lista";
import { moverExcluirParaOFim } from "./mover-icone";
import { documentoDoAnexo, ehSei3, ehZip, linkDoAnexo } from "./quadro";

export const MARCA = "data-seipro-visualizacao-zip";
const ID_ESTILO = "seipro-visualizacao-zip-estilo";
/** O SEI 4.1+ ainda pode estar montando o quadro interno quando o content script roda. */
const ESPERA_ANEXO_MS = 9000;

export interface Dependencias {
  /** `dataValues` de `chrome.storage.sync` (lido uma vez). */
  lerDataValues(): Promise<unknown>;
  /** Baixa o pacote; só é chamado no clique do usuário e com o link da origem do quadro. */
  baixar(url: string): Promise<Uint8Array>;
  /** Folha de estilo do painel (o `estilo.css`, que o `main.ts` importa como texto). */
  estilo?: string;
}

interface Anexo {
  doc: Document;
  link: HTMLAnchorElement;
}

function acharAnexo(doc: Document): Anexo | null {
  const alvo = documentoDoAnexo(doc);
  const link = alvo ? linkDoAnexo(alvo) : null;
  return alvo && link ? { doc: alvo, link } : null;
}

/** Espera o link do anexo: mutações no quadro e o `load` do `#ifrVisualizacao` interno, por até 9 s. */
function esperarAnexo(doc: Document, win: Window): Promise<Anexo | null> {
  const ja = acharAnexo(doc);
  if (ja) return Promise.resolve(ja);
  return new Promise((resolve) => {
    const Observador = (win as Window & { MutationObserver?: typeof MutationObserver }).MutationObserver ?? MutationObserver;
    const interno = doc.getElementById("ifrVisualizacao");
    let feito = false;
    const concluir = (anexo: Anexo | null): void => {
      if (feito) return;
      feito = true;
      observador.disconnect();
      interno?.removeEventListener("load", verificar);
      win.clearTimeout(relogio);
      resolve(anexo);
    };
    const verificar = (): void => {
      const anexo = acharAnexo(doc);
      if (anexo) concluir(anexo);
    };
    const observador = new Observador(verificar);
    observador.observe(doc.body ?? doc.documentElement, { childList: true, subtree: true });
    interno?.addEventListener("load", verificar);
    const relogio = win.setTimeout(() => concluir(null), ESPERA_ANEXO_MS);
  });
}

/**
 * O pacote so e baixado se o link do anexo for da origem do quadro: o `fetch` do `main.ts` leva os cookies da sessao
 * do SEI. Link de outra origem e tratado como erro de download (mesma mensagem, botao de volta). O `href` relativo
 * (como o linkedom dos testes devolve) resolve contra o endereco do quadro.
 */
function baixarDaMesmaOrigem(win: Window, deps: Dependencias): (url: string) => Promise<Uint8Array> {
  return async (url) => {
    const origem = new URL(win.location.href).origin;
    if (new URL(url, win.location.href).origin !== origem) throw new Error("link do anexo de outra origem");
    return deps.baixar(url);
  };
}

function inserirPainel(anexo: Anexo, win: Window, deps: Dependencias): void {
  const { doc, link } = anexo;
  if (doc.getElementById("divZip")) return;
  const info = link.closest("#divArvoreInformacao, #divInformacao");
  if (!info) return;
  if (deps.estilo && !doc.getElementById(ID_ESTILO)) {
    const estilo = doc.createElement("style");
    estilo.id = ID_ESTILO;
    estilo.textContent = deps.estilo;
    (doc.head ?? doc.documentElement).append(estilo);
  }
  info.after(montarPainelZip(doc, link, baixarDaMesmaOrigem(win, deps)));
}

export async function iniciar(doc: Document, win: Window, deps: Dependencias): Promise<void> {
  if (extensaoDeveCeder(doc, win)) return;
  const raiz = doc.documentElement;
  if (!raiz || raiz.hasAttribute(MARCA)) return;
  raiz.setAttribute(MARCA, "1");

  let dataValues: unknown;
  try {
    dataValues = await deps.lerDataValues();
  } catch {
    dataValues = undefined; // Sem opções legíveis valem os padrões do legado (as duas ligadas).
  }

  if (opcaoLegadaLigada(dataValues, "movericone") && ehSei3(win)) moverExcluirParaOFim(doc, win);
  if (opcaoLegadaLigada(dataValues, "visualizarzip") && ehZip(doc, win)) {
    acompanharRecargas(doc, win, deps);
    const anexo = await esperarAnexo(doc, win);
    if (anexo) inserirPainel(anexo, win, deps);
  }
}

/**
 * SEI 4.1+: se o `#ifrVisualizacao` interno recarregar (`location.reload`, `src` reatribuído), o documento novo vem
 * sem o painel. O ouvinte fica no elemento do quadro, que não muda, e põe o painel de volta quando o anexo reaparece.
 */
function acompanharRecargas(doc: Document, win: Window, deps: Dependencias): void {
  doc.getElementById("ifrVisualizacao")?.addEventListener("load", () => {
    const anexo = acharAnexo(doc);
    if (anexo) inserirPainel(anexo, win, deps);
  });
}
