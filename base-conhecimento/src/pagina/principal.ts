/**
 * Pacote da página da Base de Conhecimento em pastas
 * (`js/base-conhecimento/pagina.js`). O carregador (`main.ts`) só o importa nas
 * telas da Base de Conhecimento e com a opção ligada; aqui ficam a árvore, a
 * sincronia, os diálogos e o CSS.
 *
 * Por tela: `base_conhecimento_listar` monta a árvore; `_pesquisar` ganha o
 * atalho "Ver pastas"; `_cadastrar` mostra a faixa da pasta de destino. Em
 * qualquer falha, a tela nativa fica como está. Só leitura nos itens do SEI; a
 * única escrita é o Texto Padrão da árvore, pela sincronia.
 */

import { type Area, areaChrome, areaMemoria } from "@comum/armazenamento/area";
import { idDispositivo } from "@comum/armazenamento/dispositivo";
import { travarComLocks, travarEsperando } from "@comum/sincronia/trava";
import { linkDoMenu } from "@nucleo/links/links";
import { lerContexto } from "@nucleo/sei";
import { criarHttp } from "@nucleo/sessao/http";
import { paginaDe } from "@nucleo/sessao/pagina";
import { lerItensDaUnidade } from "../nucleo/itens";
import { CHAVE_NUMERAR, lerNumeracao } from "../preferencias";
import { criarAvisos } from "../ui/aviso";
import cssAvisos from "../ui/aviso.css";
import { criarDialogos } from "../ui/dialogos";
import cssDialogos from "../ui/dialogos.css";
import cssPainel from "../ui/painel.css";
import { armazemDoTexto } from "./armazem";
import { montar } from "./montar";
import { areaDaAba, lerIntencao, limparIntencao, montarFaixaDestino } from "./novaEmContexto";
import type { Tela } from "./tela";

const ID_ATALHO = "sproBcAtalho";

/** O que está montado agora (null: nada). */
let desfazer: (() => void) | null = null;
/** A opção está ligada para esta tela (o carregador liga e desliga). */
let querLigada = false;
let montando = false;
let ouvindoNumeracao = false;

const pagina = () => paginaDe(document, location.href);
const avisar = (e: unknown) => console.warn("[SEI Pro] base-conhecimento:", e);

/** Na tela de pesquisa, um atalho para a lista (onde a árvore vive). */
function injetarAtalho(): (() => void) | null {
  try {
    if (document.querySelector(`#${ID_ATALHO}`)) return null;
    const href = linkDoMenu(pagina(), "base_conhecimento_listar");
    const alvo = document.querySelector("#frmBaseConhecimento") ?? document.querySelector("#divInfraAreaTelaD form");
    if (!alvo) return null;
    const a = document.createElement("a");
    a.id = ID_ATALHO;
    a.href = href;
    a.textContent = "Ver pastas";
    a.className = "infraButton";
    a.style.marginLeft = "8px";
    alvo.appendChild(a);
    return () => a.remove();
  } catch {
    // Sem o item no menu desta tela: nada a injetar.
    return null;
  }
}

/** A intenção é da aba: sessionStorage (duas abas do SEI não compartilham a intenção). */
function areaDaIntencao(): Area {
  try {
    return areaDaAba(window.sessionStorage);
  } catch {
    return areaMemoria();
  }
}

/** Na tela de cadastro, mostra o destino da intenção antes de criar (só UI). */
async function mostrarFaixa(): Promise<(() => void) | null> {
  const ctx = lerContexto(pagina());
  const area = areaDaIntencao();
  const intencao = await lerIntencao(area, { host: ctx.host, unidade: ctx.unidade.id });
  if (!intencao) return null;
  const form =
    document.querySelector<HTMLFormElement>("#frmBaseConhecimentoCadastro") ??
    document.querySelector<HTMLFormElement>("#divInfraAreaTelaD form");
  if (!form) return null;
  const faixa = montarFaixaDestino(document, intencao, () => {
    void limparIntencao(area);
  });
  form.insertBefore(faixa.raiz, form.firstChild);
  return () => faixa.raiz.remove();
}

/** Monta a árvore na lista. */
async function montarLista(): Promise<(() => void) | null> {
  const ctx = lerContexto(pagina());
  const area = areaChrome(chrome.storage.local, "local");
  const sync = areaChrome(chrome.storage.sync, "sync");
  const numerar = await lerNumeracao(area);
  const dialogos = criarDialogos({ css: cssDialogos });
  const avisos = criarAvisos({ css: cssAvisos });
  // Os itens vêm da tela aberta; o HTTP só serve às outras páginas, se a lista estiver paginada.
  const fonteItens = { atual: pagina(), http: criarHttp(location.href) };
  try {
    const desmontar = await montar({
      doc: document,
      url: location.href,
      area,
      sync,
      ident: { host: ctx.host, unidade: ctx.unidade.id },
      contexto: {
        login: ctx.usuario.login,
        nome: ctx.usuario.nome,
        unidade: { id: ctx.unidade.id, sigla: ctx.unidade.sigla },
      },
      lerItens: () => lerItensDaUnidade(fonteItens),
      armazem: () => armazemDoTexto(document, location.href),
      perguntar: (texto, ok, nao) => dialogos.perguntar(texto, ok, nao),
      pedirTexto: (rotulo, inicial) => dialogos.pedirTexto(rotulo, inicial),
      confirmar: (texto) => dialogos.confirmar(texto),
      escolherPasta: (pastas, atual, numerar) => dialogos.escolherPasta(pastas, atual, numerar),
      avisar: (texto, acao) => avisos.avisar(texto, acao),
      idDispositivo: await idDispositivo(area),
      cssPainel,
      numerar,
      intencao: areaDaIntencao(),
      janela: window,
      docEventos: document,
      travar: travarComLocks,
      travarEsperando,
    });
    return () => {
      desmontar();
      dialogos.destruir();
      avisos.destruir();
    };
  } catch (e) {
    dialogos.destruir();
    avisos.destruir();
    throw e;
  }
}

/** Monta o que a tela pede; se a opção foi desligada no meio, desfaz na hora. */
async function montarTela(tela: Tela): Promise<void> {
  if (montando || desfazer) return;
  montando = true;
  try {
    const feito = tela === "pesquisar" ? injetarAtalho() : tela === "cadastrar" ? await mostrarFaixa() : await montarLista();
    if (!feito) return;
    if (querLigada) desfazer = feito;
    else feito();
  } finally {
    montando = false;
  }
}

/** Liga a função nesta tela (o carregador chama com a opção ligada). */
export async function ligar(tela: Tela): Promise<void> {
  querLigada = true;
  if (tela === "listar" && !ouvindoNumeracao) {
    ouvindoNumeracao = true;
    // Numeração: só apresentação, por navegador (chrome.storage.local). Trocar a
    // preferência remonta a tela; a árvore volta ao estado padrão.
    chrome.storage.onChanged.addListener((m, area) => {
      if (area !== "local" || !(CHAVE_NUMERAR in m) || !desfazer) return;
      desfazer();
      desfazer = null;
      void montarTela(tela).catch(avisar);
    });
  }
  await montarTela(tela).catch(avisar);
}

/** Desliga: devolve a tela nativa. */
export function desligar(): void {
  querLigada = false;
  desfazer?.();
  desfazer = null;
}
