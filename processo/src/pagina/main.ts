/**
 * Content script do quadro da árvore do processo (mundo isolado, todos os quadros, document_start).
 * Marca o documento de forma síncrona (o legado não desenha mais os painéis) e, com o DOM pronto, monta os
 * painéis abaixo da árvore. Os dados vêm da loja do processo: cada painel carrega e falha sozinho.
 */
import { areaChrome } from "@comum/armazenamento/area";
import { definirOpcaoLegada, opcaoLegadaLigada, opcaoLegadaMarcada } from "@comum/opcoes/legadas";
import { aguardarDecisaoModulo } from "@comum/pagina/moduloSei";
import base from "@comum/ui/base.css";
import { criarHttp } from "@nucleo/sessao/http";
import { documentoTopo, paginaDe } from "@nucleo/sessao/pagina";
import proprio from "../../estatico/processo.css";
import { capturarNomesDaLista, chaveNomesDeBlocos } from "../blocoInterno/nomes";
import { ligarGantt } from "../gantt/ligar";
import { OPCAO_FILTRO_ARVORE } from "../modelo/constantes";
import { LojaProcesso } from "../modelo/loja";
import { paineisHabilitados } from "../modelo/paineis";
import { aguardarArvore } from "./arvore";
import { ehEnviarProcesso, ligarAviso } from "./aviso/ligar";
import { type ContextoProcesso, criarContexto, escopoDoUsuario, lerUsuarioEUnidade, SeiDaPagina } from "./contexto";
import { colorirMarcadores } from "./decoracao/coresMarcadores";
import { ligarDicaAssinatura } from "./decoracao/dicaAssinatura";
import { quebrarEmDuasLinhas } from "./decoracao/duasLinhas";
import { carregarFonteIcones } from "./decoracao/fonteIcones";
import { type Decorador, ligarDecoracao } from "./decoracao/ligar";
import { decoradorDeNaoAssinados, destacarNaoAssinados } from "./decoracao/naoAssinados";
import { decoradorDeNumeracao } from "./decoracao/numeracao";
import { marcarSigiloso } from "./decoracao/sigiloso";
import { destacarUrgentes } from "./decoracao/urgente";
import { ligarEdicaoDaCapa } from "./edicaoDaCapa";
import { ligarExtrasDoEnviar } from "./enviar/extras";
import { aplicarUnidadesArroba, idProcedimentoDoEnviar, ligarCapturaArroba } from "./enviar/unidadesArroba";
import { aoMudarTema, definirCss } from "./estilo";
import { ligarFiltro } from "./filtro/barra";
import { ligarMarcasDoDocumento, ligarMarcasDoProcesso } from "./formularios/marcas";
import { mostrarProtocoloEAutuacao } from "./formularios/protocolo";
import { ganchoDeHipoteses } from "./hipoteses";
import { acompanharLargura } from "./largura";
import { criarLeituras } from "./leituras";
import {
  ehQuadroDaArvore,
  ehTopoDoProcesso,
  marcarAtivo,
  marcarGantt,
  marcarLayoutNovo,
  marcarMenu,
  marcarTituloEAviso,
  topoEhDoProcesso,
} from "./marca";
import { ligarMenuDaArvore } from "./menuDoc/ligar";
import { aplicarNativos, criarAtivarConsultas } from "./nativos";
import { lerSelecao, painelLigado } from "./opcoes";
import { ligarPaineisVivos } from "./paineisVivos";
import { criarAbertura, ligarPersonalizar } from "./personalizar/ligar";
import { ligarPonteDaCapa } from "./ponteCapa";
import { ligarPonteDaReabertura } from "./quadro/ponteReabrir";
import { gravarRecebimento, registroDeRecebimento } from "./recebimento";
import { ligarTitulo } from "./titulo";
import { ligarUrlAmigavel } from "./urlAmigavel";

let contextoDaPagina: Promise<ContextoProcesso | null> | null = null;

/** A tela "Personalizar menu rápido": o item do menu da árvore e o pedido do legado abrem a mesma tela, na janela de topo. */
const abrirPersonalizarMenu = criarAbertura({
  doc: document,
  topo: documentoTopo,
  armazenamento: localStorage,
  dataValues: async () => ((await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown }).dataValues,
});

definirCss(`${base}\n${proprio}`);
if (ehTopoDoProcesso(window)) {
  marcarTituloEAviso(document);
}
if (ehQuadroDaArvore(window)) {
  marcarAtivo(document);
  marcarMenu(document);
  marcarGantt(document);
}

/** Os ouvintes e as montagens deste quadro; só rodam se a extensão não cedeu ao módulo SEI Pro. */
function iniciarQuadro(): void {
  const global = window as unknown as { __seiProProcessoPaineis?: boolean };
  if (!global.__seiProProcessoPaineis && ehQuadroDaArvore(window)) {
    global.__seiProProcessoPaineis = true;
    // O Gantt abre por pedido (o link da capa legada), com ou sem os painéis e o menu ligados: o ouvinte vale sempre que
    // o atributo `data-seipro-processo-gantt` foi posto, senão o link ficaria morto.
    ligarGantt(document, obterContexto);
    // O legado (`configFlashMenuPro`) pede a tela nova por evento; vale com ou sem o menu e os painéis ligados (a tela só edita a personalização).
    ligarPersonalizar(document, abrirPersonalizarMenu);
    // A capa (quadro do visualizador) pede as fatias e a coleta do histórico por evento: o dono da escrita é este quadro.
    ligarPonteDaCapa(document, obterContexto);
    // O lápis dos campos da capa pede o modal de edição (o mesmo dos painéis) por evento.
    ligarEdicaoDaCapa(document, obterContexto);
    const iniciar = () => {
      // A classe do layout novo vale sempre (o CSS do pacote e o legado dependem dela), com ou sem opção ligada.
      marcarLayoutNovo(document, documentoTopo());
      // Os ícones do SEI Pro na árvore são da Font Awesome Pro: a folha e as fontes entram no quadro.
      carregarFonteIcones(document, (c) => chrome.runtime.getURL(c));
      void principal().catch((e) => console.warn("[SEI Pro] painéis do processo:", e));
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar, { once: true });
    else iniciar();
  }

  // A URL amigável mora na janela de topo do processo e se prende ao quadro da árvore. Começa com a página carregada (o
  // `load` espera os quadros e os scripts do legado, que guardam o endereço do topo ao carregar: trocá-lo antes os
  // deixaria com o endereço amigável).
  const topoGlobal = window as unknown as { __seiProProcessoUrlAmigavel?: boolean };
  if (!topoGlobal.__seiProProcessoUrlAmigavel && ehTopoDoProcesso(window)) {
    topoGlobal.__seiProProcessoUrlAmigavel = true;
    const iniciarUrl = () => void ligarUrlAmigavelNoTopo().catch((e) => console.warn("[SEI Pro] URL amigável:", e));
    if (document.readyState === "complete") iniciarUrl();
    else window.addEventListener("load", iniciarUrl, { once: true });
  }

  // A largura da árvore (salva, `resizearvore`, alças e duplo clique) mora na janela que tem o `#ifrArvore`: as alças
  // ficam nela e sobrevivem às recargas da árvore. Começa com o DOM pronto, para não perder a primeira carga do quadro.
  const larguraGlobal = window as unknown as { __seiProProcessoLargura?: boolean };
  if (!larguraGlobal.__seiProProcessoLargura) {
    larguraGlobal.__seiProProcessoLargura = true;
    const iniciarLargura = () => void ligarLarguraDaArvore().catch((e) => console.warn("[SEI Pro] largura da árvore:", e));
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciarLargura, { once: true });
    else iniciarLargura();
  }

  // A lista de blocos internos que o usuário abre ensina os nomes ao painel, sem requisição.
  if (new URLSearchParams(window.location.search).get("acao") === "bloco_interno_listar") {
    const capturar = () => void capturarNomes().catch((e) => console.warn("[SEI Pro] nomes dos blocos internos:", e));
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", capturar, { once: true });
    else capturar();
  }

  // O aviso de documentos não assinados mora no quadro do Enviar Processo (outro quadro, sem painéis nem loja de escrita).
  if (ehEnviarProcesso(window)) {
    const iniciarAviso = () => void ligarAviso().catch((e) => console.warn("[SEI Pro] aviso de não assinados:", e));
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciarAviso, { once: true });
    else iniciarAviso();
    // As unidades do `@` do documento aberto pré-preenchem o destino (sem requisição; o registro vem do quadro do documento).
    const aplicarArroba = () => {
      try {
        aplicarUnidadesArroba(document, idProcedimentoDoEnviar(window));
      } catch (e) {
        console.warn("[SEI Pro] unidades do @:", e);
      }
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", aplicarArroba, { once: true });
    else aplicarArroba();
    // Remover marcadores/atribuição (escritos antes do envio nativo) e, no SEI 3, reabrir em data certa.
    const ligarExtras = () =>
      void chrome.storage.sync
        .get("dataValues")
        .then((r) =>
          ligarExtrasDoEnviar(document, {
            reaberturaProgramada: opcaoLegadaMarcada((r as { dataValues?: unknown }).dataValues, "reaberturaprogramada"),
          }),
        )
        .catch((e) => console.warn("[SEI Pro] extras do Enviar:", e));
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ligarExtras, { once: true });
    else ligarExtras();
  }

  // Os formulários do visualizador (documento e Alterar Processo): marcas de urgência/trancado e o bloco Protocolo. Detecção
  // pelo DOM, como o legado (cada função confere o seu formulário); o quadro não é o topo nem o verificador oculto.
  if (window !== window.top) {
    const ligarFormularios = () => {
      try {
        ligarMarcasDoDocumento(document);
        ligarMarcasDoProcesso(document, { usaTrancado: chrome.runtime.getManifest().short_name === "SEI Pro Lab" });
        mostrarProtocoloEAutuacao(document);
      } catch (e) {
        console.warn("[SEI Pro] formulários do SEI:", e);
      }
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ligarFormularios, { once: true });
    else ligarFormularios();
  }

  // O quadro do documento (visualizador) guarda as unidades do `@` no clique do ícone Enviar. O clique é ouvido na captura,
  // no documento: a barra pode ser montada depois da carga. A detecção é pelo DOM (o quadro do documento é achado no clique).
  const capturaGlobal = window as unknown as { __seiProEnviarArroba?: boolean };
  if (!capturaGlobal.__seiProEnviarArroba && window !== window.top && !ehEnviarProcesso(window)) {
    capturaGlobal.__seiProEnviarArroba = true;
    // Sem condição de DOM: o filtro do link do Enviar roda no clique e o quadro do documento é achado nesse momento.
    ligarCapturaArroba(document);
  }
}

void aguardarDecisaoModulo(document, window).then((ceder) => {
  if (!ceder) iniciarQuadro();
});

/** Nos quadros que têm o `#ifrArvore` (a janela do processo). */
async function ligarLarguraDaArvore(): Promise<void> {
  const quadro = document.getElementById("ifrArvore") as HTMLIFrameElement | null;
  if (!quadro) return;
  const { dataValues } = (await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown };
  acompanharLargura(document, quadro, { auto: opcaoLegadaMarcada(dataValues, "resizearvore"), armazem: localStorage });
}

/**
 * Na janela de topo, com `urlamigavel` ligada: liga a URL amigável ao quadro da árvore e religa a cada recarga dele (o SEI
 * troca o conteúdo do `#ifrArvore` depois de várias ações). O protocolo vem da árvore.
 */
async function ligarUrlAmigavelNoTopo(): Promise<void> {
  const { dataValues } = (await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown };
  if (!opcaoLegadaMarcada(dataValues, "urlamigavel")) return;
  const quadro = document.getElementById("ifrArvore") as HTMLIFrameElement | null;
  if (!quadro) return;
  let desligar: () => void = () => undefined;
  let vez = 0;
  const ligar = async () => {
    const minha = ++vez;
    desligar();
    desligar = () => undefined;
    let doc: Document | null = null;
    try {
      doc = quadro.contentDocument;
    } catch {
      // quadro de outra origem: não há árvore para ler
    }
    if (!doc) return;
    const arv = await aguardarArvore(doc);
    if (!arv?.protocolo || minha !== vez || quadro.contentDocument !== doc) return;
    desligar = ligarUrlAmigavel(window, doc, arv.protocolo);
  };
  quadro.addEventListener("load", () => void ligar());
  void ligar();
}

/** Só para quem ligou o painel Bloco Interno: a descrição dos blocos pode ter dado sensível. */
async function capturarNomes(): Promise<void> {
  if (!painelLigado(localStorage) || !paineisHabilitados(lerSelecao(localStorage)).has("bloco_interno")) return;
  const { dataValues } = (await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown };
  if (!opcaoLegadaLigada(dataValues, "infoarvore")) return;
  const u = lerUsuarioEUnidade(documentoTopo());
  await capturarNomesDaLista(paginaDe(document), areaChrome(chrome.storage.local, "local"), chaveNomesDeBlocos(u.host, u.unidade.id));
}

/** O contexto do processo, montado uma vez e só quando alguém precisa (painéis, menu ou o pedido do Gantt). */
function obterContexto(): Promise<ContextoProcesso | null> {
  contextoDaPagina ??= montarContexto().catch((e) => {
    contextoDaPagina = null;
    throw e;
  });
  return contextoDaPagina;
}

async function montarContexto(): Promise<ContextoProcesso | null> {
  const { dataValues } = (await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown };
  const arv = await aguardarArvore(document);
  if (!arv) {
    console.warn("[SEI Pro] painéis do processo: a árvore não chegou no prazo.");
    return null;
  }
  const topo = documentoTopo();
  const u = lerUsuarioEUnidade(topo);
  const sigiloso = arv.nivel === "sigiloso";
  // Sem login conhecido o escopo fica sem usuário e o cache não grava (loja.escopoValido).
  const loja = new LojaProcesso(areaChrome(chrome.storage.local, "local"), escopoDoUsuario(u.host, u.login), arv.idProcedimento, {
    sigiloso,
    protocolo: arv.protocolo,
    unidade: u.unidade.sigla,
    // A data de recebimento do legado (`configDataRecebimentoPro`) sai do histórico que o painel já coletou.
    aoGuardarHistorico: (h) => {
      const r = registroDeRecebimento(h.andamentos, {
        idProcedimento: arv.idProcedimento,
        protocolo: arv.protocolo,
        sigla: u.unidade.sigla,
        agora: new Date(),
      });
      if (r) gravarRecebimento(localStorage, r);
    },
  });
  const http = criarHttp(location.href);
  const consultasDesativadas = opcaoLegadaMarcada(dataValues, "disablequery");
  // As hipóteses legais da página de opções saem do formulário que a leitura do processo já baixa (2 POST a cada 12 h).
  const aoLerFormulario = ganchoDeHipoteses({
    sei: new SeiDaPagina(
      location.href,
      () => arv,
      () => paginaDe(topo),
    ),
    host: location.host,
    dataValues,
    namespace: chrome.runtime.getManifest().short_name ?? "",
  });
  const leituras = criarLeituras({ http, arv, loja, unidadeSigla: u.unidade.sigla, consultasDesativadas, aoLerFormulario });
  return criarContexto({
    doc: document,
    topo,
    arv,
    loja,
    ...u,
    habilitados: paineisHabilitados(lerSelecao(localStorage)),
    areaBlocos: areaChrome(chrome.storage.local, "local"),
    armazenamento: localStorage,
    consultasDesativadas,
    reaberturaProgramada: opcaoLegadaMarcada(dataValues, "reaberturaprogramada"),
    usaTrancado: chrome.runtime.getManifest().short_name === "SEI Pro Lab",
    recarregar: (n) => {
      const buscar = leituras[n];
      if (buscar) void loja.carregar(n, buscar);
    },
  });
}

/** O clique no aviso "Bloqueada consultas adicionais": grava a opção desligada e recarrega a árvore (o legado também recarregava). */
const ativarConsultas = criarAtivarConsultas(definirOpcaoLegada, () => location.reload());

let siglaLida = "";
/** A sigla da unidade atual, do cabeçalho da janela de topo (o quadro da árvore não a tem). Lida até aparecer. */
function siglaDaUnidade(): string {
  if (siglaLida) return siglaLida;
  try {
    siglaLida = lerUsuarioEUnidade(documentoTopo()).unidade.sigla.trim();
  } catch {
    // topo inacessível ou ainda sem cabeçalho: tenta de novo na próxima passada
  }
  return siglaLida;
}

async function principal(): Promise<void> {
  if (!document.querySelector("#topmenu") && !document.querySelector("#divArvore") && !document.getElementById("frmArvore")) return;
  const { dataValues } = (await chrome.storage.sync.get("dataValues")) as { dataValues?: unknown };
  // As decorações da árvore valem por si (sem painéis, menu nem filtro), cada uma com a sua opção: as do `verifyConfigValue`
  // do legado vêm desligadas de fábrica, as cores dos marcadores e a dica de assinatura (`checkConfigValue`), ligadas.
  // A marca de sigiloso e o destaque de "(URGENTE)" não têm opção.
  const decoradores: Decorador[] = [(doc) => marcarSigiloso(doc, location.href, sessionStorage), destacarUrgentes];
  if (opcaoLegadaLigada(dataValues, "coresmarcadores")) decoradores.push(colorirMarcadores);
  if (opcaoLegadaMarcada(dataValues, "numerar_documentos")) decoradores.push(decoradorDeNumeracao(localStorage, location.host));
  if (opcaoLegadaMarcada(dataValues, "duaslinhas")) decoradores.push(quebrarEmDuasLinhas);
  const comNaoAssinados = opcaoLegadaMarcada(dataValues, "destacarnaoassinados");
  if (comNaoAssinados) decoradores.push(decoradorDeNaoAssinados(siglaDaUnidade));
  void aguardarArvore(document).then((arv) => {
    if (!arv) return;
    ligarDecoracao(document, decoradores);
    // O tema não muda a árvore (o observador da decoração não o vê): o destaque refaz o `data-tema` por conta própria.
    if (comNaoAssinados) aoMudarTema(document, () => destacarNaoAssinados(document, siglaDaUnidade()));
  });
  const comInfoArvore = opcaoLegadaLigada(dataValues, "infoarvore");
  // Os elementos nativos abaixo da árvore (Consultar Andamento, Relacionados) e o aviso de consultas bloqueadas não dependem
  // de pastas nem do contexto: uma vez, com a árvore pronta, nas condições do legado (infoarvore e a chave "Painel" da
  // personalização). O CSS vem no do pacote, mesmo sem decoração nem painel ligados.
  if (comInfoArvore) {
    void aguardarArvore(document).then((arv) => {
      if (!arv) return;
      aplicarNativos(document, {
        dataValues,
        armazenamento: localStorage,
        host: location.host,
        namespace: chrome.runtime.getManifest().short_name ?? "",
        aoAtivar: ativarConsultas,
      });
    });
  }
  const comMenu = opcaoLegadaLigada(dataValues, "menurapido");
  // A dica dos ícones de assinatura é do menu rápido no legado (`getTooltipOnSign`): mesma opção, sem precisar do contexto.
  if (comMenu) void aguardarArvore(document).then((arv) => arv && ligarDicaAssinatura(document));
  // O filtro vale por si (não depende dos painéis nem do menu) e vem ligado: só esconde nós quando o usuário pede.
  const comFiltro = opcaoLegadaLigada(dataValues, OPCAO_FILTRO_ARVORE);
  // O título da aba vem da especificação (um GET do formulário do processo, ou o cache): vale sem painéis e sem menu.
  // Só na janela de topo do processo (não em janela auxiliar) e sem `disablequery`, como o legado.
  // `topoEhDoProcesso`, e não o endereço do topo: com a URL amigável ele já não tem o `acao=` quando a árvore recarrega.
  const comTitulo = !opcaoLegadaMarcada(dataValues, "disablequery") && topoEhDoProcesso(window.top as Window);
  // Os painéis dependem da opção geral E da chave da aba Painel da personalização, que muda ao vivo: com a opção ligada o
  // contexto existe mesmo com a chave desligada (ligá-la na tela nova monta os painéis sem recarregar).
  if (!comInfoArvore && !comMenu && !comFiltro && !comTitulo) return;
  const ctx = await obterContexto();
  if (!ctx) return;
  if (comTitulo && !ctx.sigiloso) {
    ligarTitulo(ctx);
    if (!(comInfoArvore && painelLigado(localStorage))) ctx.recarregar("dadosProcesso");
  }
  ligarPonteDaReabertura(ctx);
  if (comInfoArvore) ligarPaineisVivos(ctx, { comTitulo, janela: window });
  if (comMenu) ligarMenuDaArvore({ ctx, dataValues, http: criarHttp(location.href), personalizar: (aba) => abrirPersonalizarMenu(aba) });
  if (comFiltro) ligarFiltro(ctx);
}
