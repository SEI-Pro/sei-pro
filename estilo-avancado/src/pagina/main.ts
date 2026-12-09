/**
 * Content script do Estilo Avançado (mundo isolado, todos os frames, document_start).
 * Aplica o tema na primeira pintura pelo espelho síncrono, confirma pelo chrome.storage.sync
 * e acompanha mudanças (opções, esquema do sistema) sem recarregar a página.
 */

import { aguardarDecisaoModulo } from "@comum/pagina/moduloSei";
import { definirFundoEscuro } from "@comum/tema/adaptar";
import { CHAVE_TEMA, type ConfigTema, esquemaResolvido, normalizarConfig } from "@comum/tema/config";
import { superficiesDoFundo } from "@comum/tema/tokens";
import baseCss from "../../estatico/base.css";
import cascaCss from "../../estatico/casca.css";
import controlesCss from "../../estatico/controles.css";
import { cssDosIcones } from "../icones/css";
import { gravarTema } from "../opcoes/gravar";
import { aplicarTema } from "./aplicar";
import { iniciarBarraFixa } from "./barraFixa";
import { gravarCache, lerCache } from "./cache";
import { iniciarDicas } from "./dicas";
import { iniciarRemapeamento } from "./documentos";
import { sincronizarEditorComEstilo } from "./editorSincronia";
import { iniciarInterruptor, type Interruptor } from "./interruptor";
import { iniciarBotaoLargura, iniciarLarguraDoPapel } from "./largura";
import { abrirModalAparencia } from "./modal";
import { iniciarNavbarCompacta } from "./navbar";
import { ativarNovoControleNaAba } from "./novoControle";
import { iniciarRespiro } from "./respiro";

const global = window as unknown as { __seiProEstilo2?: boolean };

function iniciar(): void {
  if (global.__seiProEstilo2) return;
  global.__seiProEstilo2 = true;

  // Marca que o Estilo Avancado existe neste pacote: o estilo antigo (localStorage.seiSlim) fica desativado e o
  // interruptor e a paleta da barra do SEI (interruptor.ts) controlam este.
  document.documentElement.setAttribute("data-spro-estilo2", "");
  try {
    localStorage.removeItem("seiSlim");
  } catch {}

  iniciarBarraFixa(document);

  const consulta = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null;
  let cfg: ConfigTema | null = null;

  // Telas que so mostram o corpo de um documento (leitura): so la o remapeamento de cores roda.
  // O editor e a edicao ficam de fora: o que ele grava nao pode carregar cor adaptada.
  const ehDocumentoDeLeitura = /[?&]acao=(documento_visualizar|documento_imprimir_web)\b/.test(location.search);
  let pararRemapeamento: (() => void) | null = null;
  let pararDicas: (() => void) | null = null;
  let pararRespiro: (() => void) | null = null;
  // A tela que embute o documento (e tem "Abrir documento em nova aba"): so ela ganha o botao de largura.
  const ehTelaDeVisualizacao = /[?&]acao=arvore_visualizar\b/.test(location.search);
  let pararNavbar: (() => void) | null = null;
  let pararLargura: (() => void) | null = null;
  let pararBotaoLargura: (() => void) | null = null;

  /** O interruptor da barra do SEI acompanha o estado. */
  let interruptor: Interruptor | null = null;
  const sincronizarInterruptor = () => interruptor?.sincronizar();

  const reaplicar = () => {
    if (!cfg) return;
    sincronizarEditorComEstilo(localStorage, cfg.ativo);
    sincronizarInterruptor();
    const sistemaEscuro = consulta?.matches ?? false;
    // O remapeamento dos documentos no escuro usa o tom de fundo escolhido; os ícones seguem o conjunto escolhido.
    const supEscuro = superficiesDoFundo("escuro", cfg.fundoEscuro);
    definirFundoEscuro(supEscuro["--spro-fundo"]!, supEscuro["--spro-texto"]!);
    aplicarTema(document, cfg, sistemaEscuro, `${baseCss}\n${cascaCss}\n${controlesCss}\n${cssDosIcones(cfg.icones)}`);
    // O documento de leitura ganha o visual de papel sobre uma tela cinza (o CSS fica em controles.css).
    if (ehDocumentoDeLeitura && cfg.ativo) document.documentElement.setAttribute("data-spro-papel", "");
    else document.documentElement.removeAttribute("data-spro-papel");
    const querRemapear = ehDocumentoDeLeitura && cfg.ativo && cfg.escurecerDocumentos && esquemaResolvido(cfg, sistemaEscuro) === "escuro";
    // Respiro dos formularios internos: so com o tema ativo (desligar devolve a altura original).
    if (cfg.ativo && !pararRespiro) pararRespiro = iniciarRespiro(document);
    else if (!cfg.ativo && pararRespiro) {
      pararRespiro();
      pararRespiro = null;
    }
    // Largura do documento (papel estreito ou total): o documento aplica; a tela de fora tem o botão.
    if (cfg.ativo && ehDocumentoDeLeitura && !pararLargura) pararLargura = iniciarLarguraDoPapel(document, localStorage);
    else if (!cfg.ativo && pararLargura) {
      pararLargura();
      pararLargura = null;
    }
    if (cfg.ativo && ehTelaDeVisualizacao && !pararBotaoLargura) {
      const ligar = () => {
        if (pararBotaoLargura === null) return;
        pararBotaoLargura = iniciarBotaoLargura(document, localStorage);
      };
      pararBotaoLargura = () => {};
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ligar, { once: true });
      else ligar();
    } else if (!cfg.ativo && pararBotaoLargura) {
      pararBotaoLargura();
      pararBotaoLargura = null;
    }
    // Barra superior mais alta no topo e normal ao rolar (so com o tema ativo).
    if (cfg.ativo && !pararNavbar) pararNavbar = iniciarNavbarCompacta(document);
    else if (!cfg.ativo && pararNavbar) {
      pararNavbar();
      pararNavbar = null;
    }
    // Tooltips da casca: só com o tema ativo (desligar devolve cada title).
    if (cfg.ativo && !pararDicas) {
      const ligarDicas = () => {
        if (pararDicas === null) return;
        pararDicas = iniciarDicas(document);
      };
      pararDicas = () => {};
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ligarDicas, { once: true });
      else ligarDicas();
    } else if (!cfg.ativo && pararDicas) {
      pararDicas();
      pararDicas = null;
    }
    if (querRemapear && !pararRemapeamento) {
      const ligar = () => {
        if (pararRemapeamento === null) return;
        pararRemapeamento = iniciarRemapeamento(document, { botao: true });
      };
      pararRemapeamento = () => {};
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ligar, { once: true });
      else ligar();
    } else if (!querRemapear && pararRemapeamento) {
      pararRemapeamento();
      pararRemapeamento = null;
    }
  };

  cfg = lerCache(localStorage);
  reaplicar();

  // Em alguns carregamentos de quadro (ex.: Enviar Processo dentro da tela do processo), a
  // marca do tema (data-spro-tema-ativo / data-spro-tema) sumia do <html> e o quadro ficava sem o Estilo Avançado,
  // com a folha ainda na página. Se a marca sumir com o tema ligado, ela volta na hora. Observa só esses dois atributos
  // do <html> (barato, sem laço: reaplicar devolve a marca e o disparo seguinte já a encontra); um <html> recriado por
  // document.open/write não é coberto.
  if (typeof MutationObserver === "function" && document.documentElement) {
    new MutationObserver(() => {
      const raiz = document.documentElement;
      if (cfg?.ativo && raiz && !raiz.hasAttribute("data-spro-tema-ativo")) reaplicar();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-spro-tema-ativo", "data-spro-tema"] });
  }

  consulta?.addEventListener("change", reaplicar);

  let primeiraLeitura = true;
  const receber = (valor: unknown) => {
    const anterior = cfg;
    cfg = normalizarConfig(valor);
    gravarCache(localStorage, cfg);
    reaplicar();
    // Virou de desligado para ligado (e não é só a leitura inicial): o Novo Controle de Processos entra junto.
    if (!primeiraLeitura && !anterior?.ativo && cfg.ativo && window === window.top) ativarNovoControleNaAba(document, localStorage);
    primeiraLeitura = false;
  };

  chrome.storage.sync
    .get(CHAVE_TEMA)
    .then((r) => receber(r[CHAVE_TEMA]))
    .catch((e) => console.warn("[SEI Pro] estilo avancado 2:", e));

  const deps = {
    ler: async () => (await chrome.storage.sync.get(CHAVE_TEMA))[CHAVE_TEMA],
    gravar: gravarTema,
    sistemaEscuro: () => consulta?.matches ?? false,
  };
  const alternar = () => {
    const atual = normalizarConfig(cfg);
    void deps.gravar({ ...atual, ativo: !atual.ativo });
    receber({ ...atual, ativo: !atual.ativo });
  };
  const paleta = () => void abrirModalAparencia(document, deps);
  // Interruptor e paleta na barra do SEI (so onde a barra existe) e, por compatibilidade, os eventos que o legado disparava.
  interruptor = iniciarInterruptor(document, { ativo: () => cfg?.ativo ?? document.documentElement.hasAttribute("data-spro-tema-ativo"), alternar, paleta });
  document.addEventListener("spro-estilo2-alternar", alternar);
  document.addEventListener("spro-estilo2-paleta", paleta);

  chrome.storage.onChanged.addListener((mudancas, area) => {
    if (area === "sync" && mudancas[CHAVE_TEMA]) receber(mudancas[CHAVE_TEMA].newValue);
  });
}

// Com o modulo SEI Pro na pagina, a extensao cede (a decisao sai no 1o filho do <head>, antes da primeira pintura).
void aguardarDecisaoModulo(document, window).then((ceder) => {
  if (!ceder) iniciar();
});
