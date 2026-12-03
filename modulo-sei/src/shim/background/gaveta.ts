// Gaveta: o painel lateral (side panel) da extensao, como uma gaveta no quadro de topo da pagina do SEI.
// Mostra html/painel.html num iframe e empurra o conteudo com margin-right no <html>.

import type { Central } from "../ponte/tipos";

export const CHAVE_GAVETA = "seipro-modulo/gaveta";
export const ID_GAVETA = "seipro-gaveta";

const ABAS = ["favoritos", "historico", "projetos", "demandas"];
/**
 * Classe no <html> enquanto a gaveta esta aberta. O SEI 5 desenha tudo dentro de #divInfraAreaGlobal com a classe
 * vw-100 do Bootstrap (width: 100vw !important), que ignora a margem do <html>: sem ceder essa largura, a gaveta
 * cobria a direita da barra do SEI (unidade, usuario, sair) e do conteudo.
 */
const CLASSE_ABERTA = "seipro-gaveta-aberta";
/**
 * Acima do conteudo do SEI 5 (barra #divInfraBarraSistemaPadrao 1000, div.infraBotaoMenu 1001, alertas 1020) e abaixo
 * do que abre por cima da pagina: modais do Bootstrap (1040+), dialogos jQuery UI do SEI Pro (.ui-dialog.ui-front
 * 99999, centralizados na janela inteira, que a gaveta cobria em parte) e o modalLink do SEI (~1e9).
 * O fundo .ui-widget-overlay (100) fica por baixo da gaveta, como o painel lateral fica fora da pagina na extensao.
 */
const Z_GAVETA = 1030;
const LARGURA_PADRAO = 400;
const LARGURA_MINIMA = 320;
const FRACAO_MAXIMA = 0.6;

export interface DepsGaveta {
  doc: Document;
  sessao: Storage;
  urlPainel: (aba: string) => string;
  gravarAbaDoPainel: (aba: string) => Promise<void>;
}

export interface Gaveta {
  abrir(aba: string): void;
  fechar(): void;
  restaurar(): void;
}

interface Estado {
  aberta: boolean;
  aba: string;
  largura: number;
}

/** Aba conhecida; qualquer outra vira favoritos (como o background da extensao). */
export function abaConhecida(aba: unknown): string {
  return typeof aba === "string" && ABAS.includes(aba) ? aba : "favoritos";
}

const CSS = `
#${ID_GAVETA}{position:fixed;top:0;right:0;bottom:0;z-index:${Z_GAVETA};display:flex;flex-direction:column;box-sizing:border-box;background:#fff;color:#1f2d3d;border-left:1px solid #c9d3df;box-shadow:-2px 0 8px rgba(0,0,0,.12);font:14px/1.4 -apple-system,"Segoe UI",Roboto,Arial,sans-serif}
#${ID_GAVETA} .seipro-gaveta-alca{position:absolute;left:-4px;top:0;bottom:0;width:8px;cursor:col-resize;z-index:1}
#${ID_GAVETA} .seipro-gaveta-alca:hover{background:rgba(0,95,163,.25)}
#${ID_GAVETA} .seipro-gaveta-cabecalho{display:flex;align-items:center;justify-content:space-between;flex:none;padding:6px 10px;background:#005fa3;color:#fff}
#${ID_GAVETA} .seipro-gaveta-titulo{font-weight:600}
#${ID_GAVETA} .seipro-gaveta-fechar{border:0;background:transparent;color:#fff;font-size:20px;line-height:1;cursor:pointer;padding:2px 8px;border-radius:4px}
#${ID_GAVETA} .seipro-gaveta-fechar:hover,#${ID_GAVETA} .seipro-gaveta-fechar:focus-visible{background:rgba(255,255,255,.2)}
#${ID_GAVETA} iframe{flex:1;width:100%;border:0;background:#fff}
#${ID_GAVETA}.seipro-arrastando iframe{pointer-events:none}
html.${CLASSE_ABERTA} #divInfraAreaGlobal,html.${CLASSE_ABERTA} body>.vw-100{width:auto!important}
`;

export function criarGaveta(d: DepsGaveta): Gaveta {
  const doc = d.doc;
  let no: HTMLElement | null = null;
  let quadro: HTMLIFrameElement | null = null;
  let estado: Estado = { aberta: false, aba: "favoritos", largura: LARGURA_PADRAO };
  let soltarArraste: (() => void) | null = null;

  const larguraJanela = () => Number(doc.defaultView?.innerWidth) || 1280;
  const limitar = (n: number): number => {
    const maximo = Math.max(LARGURA_MINIMA, Math.floor(larguraJanela() * FRACAO_MAXIMA));
    const v = Number.isFinite(n) ? n : LARGURA_PADRAO;
    return Math.round(Math.min(maximo, Math.max(LARGURA_MINIMA, v)));
  };

  const gravar = () => {
    try {
      d.sessao.setItem(CHAVE_GAVETA, JSON.stringify(estado));
    } catch {
      // armazenamento do site bloqueado: a gaveta vale so para este documento
    }
  };
  const apagar = () => {
    try {
      d.sessao.removeItem(CHAVE_GAVETA);
    } catch {
      // idem
    }
  };
  const ler = (): Estado | null => {
    try {
      const bruto = d.sessao.getItem(CHAVE_GAVETA);
      if (!bruto) return null;
      const e = JSON.parse(bruto) as Partial<Estado> | null;
      if (e?.aberta !== true) return null;
      return { aberta: true, aba: abaConhecida(e.aba), largura: limitar(Number(e.largura)) };
    } catch {
      return null;
    }
  };

  const aplicarLargura = () => {
    if (no) no.style.width = `${estado.largura}px`;
    doc.documentElement.style.marginRight = `${estado.largura}px`;
    doc.documentElement.classList.add(CLASSE_ABERTA);
  };

  const aoTeclar = (e: { key?: string; defaultPrevented?: boolean; target?: unknown }) => {
    // defaultPrevented: um dialogo ou campo ja tratou o Esc
    if (e.key !== "Escape" || e.defaultPrevented) return;
    // Esc dentro de um dialogo do app (<dialog>, role=dialog) fecha so o dialogo
    const alvo = e.target as { closest?: (s: string) => unknown } | null;
    if (typeof alvo?.closest === "function" && alvo.closest("dialog,[role=dialog],[aria-modal=true]")) return;
    fechar();
  };

  // Janela redimensionada: a largura continua dentro de [minimo, 60%].
  const aoRedimensionar = () => {
    if (!no) return;
    estado = { ...estado, largura: limitar(estado.largura) };
    aplicarLargura();
    gravar();
  };

  /**
   * Documentos onde o Esc fecha a gaveta: o do painel (html/painel.html) e os dos apps que ele mostra, cada aba num
   * iframe proprio (o foco do usuario fica quase sempre ali, e o keydown de um iframe nao chega ao documento pai).
   * O painel cria o iframe de uma aba so quando ela e aberta: o load capturado no documento liga os que vierem depois.
   */
  let docsComTecla: Document[] = [];
  const aoCarregarFilho = (e: { target?: unknown }) => {
    const f = e.target as { tagName?: string } | null;
    if (String(f?.tagName ?? "").toUpperCase() === "IFRAME") ligarTeclaEm(f as HTMLIFrameElement);
  };
  const ligarDoc = (dq: Document) => {
    if (docsComTecla.includes(dq)) return;
    dq.addEventListener("keydown", aoTeclar as EventListener);
    dq.addEventListener("load", aoCarregarFilho as EventListener, true);
    docsComTecla.push(dq);
    for (const f of Array.from(dq.querySelectorAll("iframe"))) ligarTeclaEm(f);
  };
  function ligarTeclaEm(f: HTMLIFrameElement): void {
    try {
      const dq = f.contentDocument;
      if (dq) ligarDoc(dq);
    } catch {
      // quadro de outra origem: so o Esc do topo vale
    }
  }
  const desligarTeclaNoQuadro = () => {
    for (const dq of docsComTecla) {
      try {
        dq.removeEventListener("keydown", aoTeclar as EventListener);
        dq.removeEventListener("load", aoCarregarFilho as EventListener, true);
      } catch {
        // documento do quadro ja descartado
      }
    }
    docsComTecla = [];
  };
  const ligarTeclaNoQuadro = () => {
    desligarTeclaNoQuadro();
    if (quadro) ligarTeclaEm(quadro);
  };

  /** Sem animacao: a gaveta aparece pronta, entao remontar a cada carga nao pisca. */
  const montar = () => {
    if (!doc.getElementById("seipro-gaveta-estilo")) {
      const st = doc.createElement("style");
      st.id = "seipro-gaveta-estilo";
      st.textContent = CSS;
      (doc.head ?? doc.documentElement).appendChild(st);
    }
    no = doc.createElement("div");
    no.id = ID_GAVETA;
    no.setAttribute("role", "complementary");
    no.setAttribute("aria-label", "SEI Pro");

    const alca = doc.createElement("div");
    alca.className = "seipro-gaveta-alca";
    alca.addEventListener("pointerdown", iniciarArraste as EventListener);

    const cab = doc.createElement("div");
    cab.className = "seipro-gaveta-cabecalho";
    const titulo = doc.createElement("span");
    titulo.className = "seipro-gaveta-titulo";
    titulo.textContent = "SEI Pro";
    const x = doc.createElement("button");
    x.className = "seipro-gaveta-fechar";
    x.setAttribute("type", "button");
    x.setAttribute("aria-label", "Fechar");
    x.textContent = "×";
    x.addEventListener("click", fechar);
    cab.append(titulo, x);

    quadro = doc.createElement("iframe");
    quadro.setAttribute("title", "SEI Pro");
    quadro.setAttribute("src", d.urlPainel(estado.aba));
    quadro.addEventListener("load", ligarTeclaNoQuadro);

    no.append(alca, cab, quadro);
    (doc.body ?? doc.documentElement).appendChild(no);
    doc.addEventListener("keydown", aoTeclar);
    doc.defaultView?.addEventListener("resize", aoRedimensionar);
    aplicarLargura();
  };

  /**
   * Arraste com captura de ponteiro na alca: depois do setPointerCapture, move/up chegam a alca mesmo com o
   * cursor sobre os iframes do SEI (que de outro modo engoliriam os eventos e perderiam o pointerup).
   */
  function iniciarArraste(ev: { preventDefault?: () => void; pointerId?: number }) {
    if (!no) return;
    ev.preventDefault?.();
    soltarArraste?.();
    const alvo = no;
    const alca = alvo.querySelector(".seipro-gaveta-alca") as HTMLElement | null;
    if (!alca) return;
    const id = ev.pointerId;
    try {
      if (id !== undefined) alca.setPointerCapture?.(id);
    } catch {
      // ponteiro ja solto
    }
    alvo.classList.add("seipro-arrastando");
    const mover = (e: { clientX?: number }) => {
      const total = larguraJanela();
      estado = { ...estado, largura: limitar(total - Number(e.clientX ?? total)) };
      aplicarLargura();
    };
    const soltar = () => {
      alca.removeEventListener("pointermove", mover as EventListener);
      alca.removeEventListener("pointerup", soltar);
      alca.removeEventListener("pointercancel", soltar);
      alca.removeEventListener("lostpointercapture", soltar);
      try {
        if (id !== undefined) alca.releasePointerCapture?.(id);
      } catch {
        // captura ja liberada
      }
      alvo.classList.remove("seipro-arrastando");
      soltarArraste = null;
      if (no === alvo) gravar();
    };
    alca.addEventListener("pointermove", mover as EventListener);
    alca.addEventListener("pointerup", soltar);
    alca.addEventListener("pointercancel", soltar);
    alca.addEventListener("lostpointercapture", soltar);
    soltarArraste = soltar;
  }

  function fechar(): void {
    soltarArraste?.();
    desligarTeclaNoQuadro();
    doc.removeEventListener("keydown", aoTeclar);
    doc.defaultView?.removeEventListener("resize", aoRedimensionar);
    no?.remove();
    no = null;
    quadro = null;
    doc.documentElement.style.marginRight = "";
    doc.documentElement.classList.remove(CLASSE_ABERTA);
    estado = { ...estado, aberta: false };
    apagar();
  }

  function abrir(aba: string): void {
    const a = abaConhecida(aba);
    const jaAberta = !!no;
    estado = { aberta: true, aba: a, largura: limitar(estado.largura) };
    if (!jaAberta) montar();
    gravar();
    // O painel (html/painel.html) troca de aba pelo painelAba; o iframe nao recarrega.
    d.gravarAbaDoPainel(a).catch(() => {
      // sem sessao: o painel fica na aba com que abriu
    });
  }

  function restaurar(): void {
    const e = ler();
    if (!e || no) return;
    const pronto = () => {
      if (no) return;
      estado = e;
      montar();
    };
    if (doc.body) {
      pronto();
      return;
    }
    // O shim roda no inicio do <head>: monta assim que o <body> existir, antes da 1a pintura.
    let obs: MutationObserver | undefined;
    const tentar = () => {
      if (!doc.body) return;
      doc.removeEventListener("DOMContentLoaded", tentar);
      obs?.disconnect();
      pronto();
    };
    const MO = doc.defaultView?.MutationObserver;
    if (typeof MO === "function") {
      obs = new MO(tentar);
      obs.observe(doc.documentElement, { childList: true });
    }
    doc.addEventListener("DOMContentLoaded", tentar);
  }

  return { abrir, fechar, restaurar };
}

/** abrirPainel (de qualquer quadro) abre a gaveta no topo, onde a central vive. */
export function registrarGaveta(central: Central, gaveta: Gaveta): void {
  central.tratar("abrirPainel", (msg) => {
    const m = (msg ?? {}) as { aba?: unknown };
    gaveta.abrir(abaConhecida(m.aba));
    return { ok: true };
  });
}
