/**
 * A largura da árvore do processo, na janela que tem o `#ifrArvore` (o topo): aplica a largura salva, ajusta pela largura
 * total da árvore (opção `resizearvore`) e, no SEI 4.1+ (`#divIframeArvore`), deixa redimensionar pelas bordas e por duplo
 * clique. A largura salva é a `iframeSizeSlimPro` do legado, dentro do `optionsPro`.
 *
 * Os dois layouts: no 4.1+ a largura vai no `#divIframeArvore`; no SEI 3 e 4.0 o próprio SEI põe largura em px nos dois
 * iframes, e aqui se troca as duas mantendo a soma (um resize da janela devolve as larguras do SEI).
 */
import { aguardarArvore } from "./leituraArvore";
import { gravarOpcao, removerOpcao, valorDaOpcao } from "./opcoes";

const CHAVE_LARGURA = "iframeSizeSlimPro";
/** Compensa as margens internas e externas da árvore. */
const FOLGA = 60;
const MINIMA = 200;
/** O que o arrasto sempre deixa para o visualizador. */
const SOBRA_DO_ARRASTO = 600;
const VISUALIZACAO_MINIMA = 300;
const ATRIBUTO = "data-spro-largura";
const DICA = "return infraTooltipMostrar('Duplo clique para redimensionar pela largura total da árvore')";

export interface OpcoesLargura {
  /** Opção `resizearvore`. */
  auto: boolean;
  /** O `localStorage` da origem do SEI. */
  armazem: Storage;
}

function aplicarLargura(topo: Document, largura: number): void {
  const caixa = topo.getElementById("divIframeArvore");
  if (caixa) {
    caixa.style.width = `${largura}px`;
    return;
  }
  const arvore = topo.getElementById("ifrArvore");
  const vis = topo.getElementById("ifrVisualizacao");
  if (!arvore || !vis) return;
  const total = arvore.offsetWidth + vis.offsetWidth;
  const esquerda = Math.min(Math.round(largura), total - VISUALIZACAO_MINIMA);
  if (!total || esquerda <= 0) return;
  arvore.style.width = `${esquerda}px`;
  vis.style.width = `${total - esquerda}px`;
}

/** Ajusta o quadro à largura total da árvore. `salvar`: o duplo clique grava; o ajuste automático apaga o que estava salvo. */
function ajustarPelaArvore(topo: Document, arvore: Document | null, armazem: Storage, salvar: boolean): void {
  const conteudo = arvore?.getElementById("divArvore");
  const quadro = topo.getElementById("ifrArvore");
  if (!conteudo || !quadro) return;
  const definir = (largura: number) => {
    if (salvar) gravarOpcao(armazem, CHAVE_LARGURA, largura);
    aplicarLargura(topo, largura);
  };
  // `scrollWidth` nunca é menor que o quadro: para medir uma árvore mais estreita, encolhe até o mínimo UMA vez e remede.
  // A trava é o que impede o laço quando a árvore é menor que o mínimo (ou a largura medida não muda).
  const medir = (jaEncolheu: boolean) => {
    const largura = conteudo.scrollWidth;
    if (largura > quadro.clientWidth) {
      if (!salvar) removerOpcao(armazem, CHAVE_LARGURA);
      definir(largura + FOLGA);
    } else if (largura && !jaEncolheu) {
      definir(MINIMA);
      medir(true);
    }
  };
  medir(false);
}

function larguraDoDocumento(doc: Document): number {
  return Math.max(doc.documentElement.scrollWidth || 0, doc.documentElement.clientWidth || 0, doc.body?.scrollWidth || 0);
}

/** A alça de uma borda: arrastar muda a largura; soltar grava. */
function criarAlca(topo: Document, caixa: HTMLElement, lado: "esquerda" | "direita", armazem: Storage): HTMLElement {
  const alca = topo.createElement("div");
  alca.setAttribute("data-spro-alca", lado);
  alca.setAttribute(
    "style",
    `position:absolute;top:0;height:100%;width:7px;${lado === "direita" ? "right" : "left"}:-5px;cursor:ew-resize;z-index:90;touch-action:none;`,
  );
  const sinal = lado === "direita" ? 1 : -1;
  alca.addEventListener("pointerdown", (ev) => {
    const inicio = ev as PointerEvent;
    if (inicio.button !== 0) return;
    inicio.preventDefault();
    try {
      alca.setPointerCapture?.(inicio.pointerId);
    } catch {
      // ponteiro já solto
    }
    const larguraInicial = caixa.offsetWidth;
    const maxima = larguraDoDocumento(topo) - SOBRA_DO_ARRASTO;
    let camada: HTMLElement | null = null;

    const mover = (e: Event) => {
      const p = e as PointerEvent;
      if (p.buttons === 0) return soltar();
      const delta = p.clientX - inicio.clientX;
      if (!camada) {
        if (!delta) return;
        // Sem a camada o iframe engole os eventos do ponteiro no meio do arrasto.
        camada = topo.createElement("div");
        camada.setAttribute("data-spro-camada-largura", "");
        camada.setAttribute("style", "position:fixed;top:0;left:0;width:100%;height:100%;cursor:ew-resize;z-index:2147483647;");
        topo.body.append(camada);
      }
      aplicarLargura(topo, Math.max(MINIMA, Math.min(larguraInicial + sinal * delta, maxima)));
    };
    function soltar(): void {
      topo.removeEventListener("pointermove", mover);
      topo.removeEventListener("pointerup", soltar);
      topo.removeEventListener("pointercancel", soltar);
      if (!camada) return;
      camada.remove();
      camada = null;
      const largura = topo.getElementById("ifrArvore")?.clientWidth || caixa.offsetWidth;
      gravarOpcao(armazem, CHAVE_LARGURA, largura);
      aplicarLargura(topo, largura);
    }
    topo.addEventListener("pointermove", mover);
    topo.addEventListener("pointerup", soltar);
    topo.addEventListener("pointercancel", soltar);
  });
  return alca;
}

/** Alças, duplo clique e dica no `#divIframeArvore`, uma vez por elemento. */
function ligarManual(topo: Document, obterArvore: () => Document | null, armazem: Storage): void {
  const caixa = topo.getElementById("divIframeArvore");
  if (!caixa || caixa.hasAttribute(ATRIBUTO)) return;
  caixa.setAttribute(ATRIBUTO, "1");
  const posicao = topo.defaultView?.getComputedStyle?.(caixa)?.position;
  if (!posicao || posicao === "static") caixa.style.position = "relative";
  caixa.append(criarAlca(topo, caixa, "esquerda", armazem), criarAlca(topo, caixa, "direita", armazem));
  caixa.addEventListener("dblclick", () => ajustarPelaArvore(topo, obterArvore(), armazem, true));
  caixa.setAttribute("onmouseover", DICA);
  caixa.setAttribute("onmouseout", "return infraTooltipOcultar();");
}

/**
 * Chame a cada carga da árvore e a cada pasta aberta: reaplica a largura; as alças entram uma vez só.
 * `obterArvore` devolve o documento atual do quadro da árvore (ou null).
 */
export function ligarLargura(topo: Document, obterArvore: () => Document | null, opcoes: OpcoesLargura): void {
  ligarManual(topo, obterArvore, opcoes.armazem);
  const salva = Number(valorDaOpcao(opcoes.armazem, CHAVE_LARGURA));
  if (salva > 0) aplicarLargura(topo, salva);
  if (opcoes.auto) ajustarPelaArvore(topo, obterArvore(), opcoes.armazem, false);
}

/** O `onload` do SEI (processarPasta) insere os nós no mesmo evento da carga: a medida espera um pouco. */
const ESPERA_PASTA_MS = 80;

/**
 * Liga a largura ao quadro da árvore: aplica a cada carga dele (o SEI recarrega a árvore depois de várias ações) e a cada
 * pasta aberta depois. `esperar` é a espera pela árvore montada (trocada nos testes).
 */
export function acompanharLargura(
  topo: Document,
  quadro: HTMLIFrameElement,
  opcoes: OpcoesLargura,
  esperar: (doc: Document) => Promise<unknown> = aguardarArvore,
): void {
  const obter = (): Document | null => {
    try {
      return quadro.contentDocument;
    } catch {
      return null; // quadro de outra origem
    }
  };
  const aplicar = () => ligarLargura(topo, obter, opcoes);
  let pararPastas: () => void = () => undefined;
  const aoCarregar = async () => {
    pararPastas();
    pararPastas = () => undefined;
    const doc = obter();
    if (!doc || !(await esperar(doc)) || obter() !== doc) return;
    aplicar();
    // Cada pasta aberta depois chega pelo `#ifrPasta` (SEI 4.1+), que o SEI carrega sem recarregar a árvore.
    const pasta = doc.getElementById("ifrPasta");
    if (!pasta) return;
    let espera: ReturnType<typeof setTimeout> | undefined;
    const aoAbrirPasta = () => {
      clearTimeout(espera);
      espera = setTimeout(aplicar, ESPERA_PASTA_MS);
    };
    pasta.addEventListener("load", aoAbrirPasta);
    pararPastas = () => {
      clearTimeout(espera);
      pasta.removeEventListener("load", aoAbrirPasta);
    };
  };
  quadro.addEventListener("load", () => void aoCarregar());
  void aoCarregar();
}
