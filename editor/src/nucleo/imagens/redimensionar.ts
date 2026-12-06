import type { Editor } from "../../adaptador";
import type { Contexto } from "../../recursos/tipos";

/**
 * Redimensionar imagem arrastando as alcas, no CK4 (o `initResizeImg`, o `Resizer`, o `DragEvent` e o `loadCSSResize` do
 * `sei-functions-pro.js`, linhas 11140-11560). Com a imagem selecionada, 8 alcas aparecem em volta dela; arrastar uma mostra
 * a previa e, ao soltar, grava a largura e a altura na `<img>`. O canto mantem a proporcao (Shift solta); as alcas do meio
 * mudam um lado so. Esc cancela.
 */

const MARCA_CSS = "seipro-resizeimg";
const CSS =
  "img::selection{color:transparent}img.ckimgrsz{outline:1px dashed #000}#ckimgrsz{position:absolute;margin:-8px -8px;width:0;height:0;cursor:default;z-index:10001}#ckimgrsz span{display:none;position:absolute;top:0;left:0;width:0;height:0;background-size:100% 100%;opacity:.65;outline:1px dashed #000}#ckimgrsz i{position:absolute;display:block;width:5px;height:5px;background:#fff;border:1px solid #000}#ckimgrsz i.active,#ckimgrsz i:hover{background:#000}#ckimgrsz i.br,#ckimgrsz i.tl{cursor:nwse-resize}#ckimgrsz i.bm,#ckimgrsz i.tm{cursor:ns-resize}#ckimgrsz i.bl,#ckimgrsz i.tr{cursor:nesw-resize}#ckimgrsz i.lm,#ckimgrsz i.rm{cursor:ew-resize}body.dragging-br,body.dragging-br *,body.dragging-tl,body.dragging-tl *{cursor:nwse-resize!important}body.dragging-bm,body.dragging-bm *,body.dragging-tm,body.dragging-tm *{cursor:ns-resize!important}body.dragging-bl,body.dragging-bl *,body.dragging-tr,body.dragging-tr *{cursor:nesw-resize!important}body.dragging-lm,body.dragging-lm *,body.dragging-rm,body.dragging-rm *{cursor:ew-resize!important}";

/** `<style data-style="seipro-resizeimg">` no `head` do documento do iframe, uma vez so (o `loadCSSResize`). */
export function carregarCssRedimensionar(doc: Document): void {
  const alvo = doc.head ?? doc.documentElement;
  if (!alvo || alvo.querySelector(`style[data-style="${MARCA_CSS}"]`)) return;
  const estilo = doc.createElement("style");
  estilo.setAttribute("type", "text/css");
  estilo.setAttribute("data-style", MARCA_CSS);
  estilo.textContent = ` ${CSS}`;
  alvo.append(estilo);
}

/** O que o redimensionador usa do CK4 cru. */
interface Ck4Selecao {
  getType(): number;
  getStartElement(): { is(tag: string): boolean; $: HTMLElement } | null;
  lock(): void;
  unlock(): void;
}
interface Ck4Redim {
  document?: { $: Document } | null;
  window?: { $: Window } | null;
  on(evento: string, fn: (evt: { data: { dataValue?: string } }) => void): void;
  getSelection(): Ck4Selecao | null;
  fire(evento: string): void;
}

interface Caixa {
  left: number;
  top: number;
  width: number;
  height: number;
}
interface Config {
  snapToSize: number | null;
}

const posicionar = (el: HTMLElement, left: number, top: number): void => {
  el.style.left = `${left}px`;
  el.style.top = `${top}px`;
};
const dimensionar = (el: HTMLElement, largura: number, altura: number): void => {
  el.style.width = `${largura}px`;
  el.style.height = `${altura}px`;
};
const caixaDe = (win: Window, el: Element): Caixa => {
  const r = el.getBoundingClientRect();
  return { left: r.left + win.pageXOffset, top: r.top + win.pageYOffset, width: r.width, height: r.height };
};

/** Um arrasto de alca: do mousedown ao mouseup (ou Esc). */
class Arrasto {
  alvo!: HTMLElement;
  atributo = "";
  inicio = { x: 0, y: 0 };
  delta = { x: 0, y: 0 };
  teclas = { shift: false, ctrl: false, alt: false };
  aoIniciar?: () => void;
  aoArrastar?: () => void;
  aoLiberar?: () => void;
  aoConcluir?: () => void;
  private readonly eventos = {
    mousemove: (e: MouseEvent) => this.mover(e),
    keydown: (e: KeyboardEvent) => {
      if (e.keyCode === 27) this.liberar(); // Esc cancela
    },
    mouseup: (e: MouseEvent) => {
      this.atualizar(e);
      this.liberar();
      this.aoConcluir?.();
    },
  };
  constructor(private readonly doc: Document) {}
  iniciar(e: MouseEvent): void {
    e.preventDefault();
    e.stopPropagation();
    this.alvo = e.target as HTMLElement;
    this.atributo = this.alvo.className;
    this.inicio = { x: e.clientX, y: e.clientY };
    this.atualizar(e);
    this.doc.addEventListener("mousemove", this.eventos.mousemove, false);
    this.doc.addEventListener("keydown", this.eventos.keydown, false);
    this.doc.addEventListener("mouseup", this.eventos.mouseup, false);
    this.doc.body.classList.add(`dragging-${this.atributo}`);
    this.aoIniciar?.();
  }
  atualizar(e: MouseEvent): void {
    this.delta = { x: e.clientX - this.inicio.x, y: e.clientY - this.inicio.y };
    this.teclas = { shift: e.shiftKey, ctrl: e.ctrlKey, alt: e.altKey };
  }
  mover(e: MouseEvent): void {
    this.atualizar(e);
    this.aoArrastar?.();
    if (e.which === 0) {
      // botao solto fora da janela: o mouseup nao veio (Chrome)
      this.eventos.mouseup(e);
    }
  }
  liberar(): void {
    this.doc.body.classList.remove(`dragging-${this.atributo}`);
    this.doc.removeEventListener("mousemove", this.eventos.mousemove, false);
    this.doc.removeEventListener("keydown", this.eventos.keydown, false);
    this.doc.removeEventListener("mouseup", this.eventos.mouseup, false);
    this.aoLiberar?.();
  }
}

const NOMES_ALCAS = ["tl", "tm", "tr", "lm", "rm", "bl", "bm", "br"] as const;

/** As alcas, a previa e o calculo do novo tamanho de uma imagem. */
class Alcas {
  private readonly janela: Window;
  private readonly doc: Document;
  private readonly recipiente: HTMLElement;
  private readonly previa: HTMLElement;
  private readonly alcas: Record<string, HTMLElement> = {};
  private imagem: HTMLElement | null = null;
  private caixa: Caixa = { left: 0, top: 0, width: 0, height: 0 };
  private caixaPrevia: Caixa = { left: 0, top: 0, width: 0, height: 0 };
  private resultado = { width: 0, height: 0 };
  private outras: HTMLElement[] = [];
  arrastando = false;

  constructor(
    private readonly editor: Ck4Redim,
    private readonly cfg: Config,
  ) {
    this.janela = (editor.window as { $: Window }).$;
    this.doc = (editor.document as { $: Document }).$;
    this.recipiente = this.doc.createElement("div");
    this.recipiente.id = "ckimgrsz";
    this.previa = this.doc.createElement("span");
    this.recipiente.appendChild(this.previa);
    for (const nome of NOMES_ALCAS) {
      const alca = this.doc.createElement("i");
      alca.classList.add(nome);
      this.alcas[nome] = alca;
      this.recipiente.appendChild(alca);
    }
  }

  ehAlca(el: EventTarget | null): boolean {
    return Object.values(this.alcas).includes(el as HTMLElement);
  }

  mostrar(el: HTMLElement): void {
    this.imagem = el;
    if (this.cfg.snapToSize) this.outras = Array.from(this.doc.getElementsByTagName("img")).filter((i) => i !== el);
    this.caixa = caixaDe(this.janela, el);
    posicionar(this.recipiente, this.caixa.left, this.caixa.top);
    this.doc.body.appendChild(this.recipiente);
    el.classList.add("ckimgrsz");
    this.mostrarAlcas();
  }

  esconder(): void {
    for (const el of Array.from(this.doc.getElementsByClassName("ckimgrsz"))) el.classList.remove("ckimgrsz");
    this.esconderAlcas();
    this.recipiente.parentNode?.removeChild(this.recipiente);
  }

  iniciarArrasto(e: MouseEvent): void {
    if (e.button !== 0) return; // clique direito ou do meio
    const arrasto = new Arrasto(this.doc);
    arrasto.aoIniciar = () => {
      this.mostrarPrevia();
      this.arrastando = true;
      this.editor.getSelection()?.lock();
    };
    arrasto.aoArrastar = () => {
      this.calcular(arrasto);
      this.atualizarPrevia();
      const caixa = this.caixaPrevia;
      this.atualizarAlcas(caixa, caixa.left, caixa.top);
    };
    arrasto.aoLiberar = () => {
      this.arrastando = false;
      this.esconderPrevia();
      this.esconder();
      this.editor.getSelection()?.unlock();
      // guarda um ponto de desfazer antes de a imagem mudar de vez
      this.editor.fire("saveSnapshot");
    };
    arrasto.aoConcluir = () => {
      if (this.imagem) dimensionar(this.imagem, this.resultado.width, this.resultado.height);
      this.editor.fire("saveSnapshot");
    };
    arrasto.iniciar(e);
  }

  private atualizarAlcas(caixa: Caixa, left = 0, top = 0): void {
    const a = this.alcas as Record<(typeof NOMES_ALCAS)[number], HTMLElement>;
    const meioX = Math.round(caixa.width / 2) - 3 + left;
    const meioY = Math.round(caixa.height / 2) - 3 + top;
    posicionar(a.tl, -3 + left, -3 + top);
    posicionar(a.tm, meioX, -3 + top);
    posicionar(a.tr, caixa.width - 4 + left, -3 + top);
    posicionar(a.lm, -3 + left, meioY);
    posicionar(a.rm, caixa.width - 4 + left, meioY);
    posicionar(a.bl, -3 + left, caixa.height - 4 + top);
    posicionar(a.bm, meioX, caixa.height - 4 + top);
    posicionar(a.br, caixa.width - 4 + left, caixa.height - 4 + top);
  }
  private mostrarAlcas(): void {
    this.atualizarAlcas(this.caixa);
    for (const alca of Object.values(this.alcas)) alca.style.display = "block";
  }
  private esconderAlcas(): void {
    for (const alca of Object.values(this.alcas)) alca.style.display = "none";
  }
  private mostrarPrevia(): void {
    this.previa.style.backgroundImage = `url("${(this.imagem as HTMLImageElement).src}")`;
    this.calcular();
    this.atualizarPrevia();
    this.previa.style.display = "block";
  }
  private atualizarPrevia(): void {
    const caixa = this.caixaPrevia;
    posicionar(this.previa, caixa.left, caixa.top);
    dimensionar(this.previa, caixa.width, caixa.height);
  }
  private esconderPrevia(): void {
    const caixa = caixaDe(this.janela, this.previa);
    this.resultado = { width: caixa.width, height: caixa.height };
    this.previa.style.display = "none";
  }

  /** Novo tamanho da previa: o canto mantem a proporcao (sem Shift); as alcas do meio mudam um lado; o encaixe iguala outra imagem. */
  private calcular(arrasto?: Arrasto): void {
    const caixa = { top: 0, left: 0, width: this.caixa.width, height: this.caixa.height };
    this.caixaPrevia = caixa;
    if (!arrasto) return;
    const attr = arrasto.atributo;
    if (attr.includes("r")) caixa.width = Math.max(32, this.caixa.width + arrasto.delta.x);
    if (attr.includes("b")) caixa.height = Math.max(32, this.caixa.height + arrasto.delta.y);
    if (attr.includes("l")) caixa.width = Math.max(32, this.caixa.width - arrasto.delta.x);
    if (attr.includes("t")) caixa.height = Math.max(32, this.caixa.height - arrasto.delta.y);
    if (!attr.includes("m") && !arrasto.teclas.shift) {
      const proporcao = this.caixa.width / this.caixa.height;
      if (caixa.width / caixa.height > proporcao) caixa.height = Math.round(caixa.width / proporcao);
      else caixa.width = Math.round(caixa.height * proporcao);
    }
    const encaixe = this.cfg.snapToSize;
    if (encaixe) {
      for (const outra of this.outras) {
        const o = caixaDe(this.janela, outra);
        if (Math.abs(caixa.width - o.width) <= encaixe && Math.abs(caixa.height - o.height) <= encaixe) {
          caixa.width = o.width;
          caixa.height = o.height;
          break;
        }
      }
    }
    if (attr.includes("l")) caixa.left = this.caixa.width - caixa.width;
    if (attr.includes("t")) caixa.top = this.caixa.height - caixa.height;
  }
}

const ligados = new WeakSet<object>();

/**
 * Uma vez por instancia (o legado a chamava a cada foco, e cada chamada empilhava um redimensionador e os listeners de
 * `selectionChange`/`getData`/`blur`). O que depende do documento do iframe (mousedown nas alcas, CSS, resize da janela) e
 * religado no `contentDom`, porque `setData` e o modo Codigo-Fonte recriam o documento. O CSS entra tambem em `docIframe`,
 * uma vez por documento.
 */
export function ligarRedimensionar(c: Contexto, editor: Editor, docIframe: Document): void {
  const ed = editor as unknown as Ck4Redim | null;
  if (!ed) return;
  carregarCssRedimensionar(docIframe);
  if (ligados.has(ed)) return;
  ligados.add(ed);
  const w = c.win as unknown as { IMAGE_SNAP_TO_SIZE?: unknown };
  const encaixe = typeof w.IMAGE_SNAP_TO_SIZE === "number" ? w.IMAGE_SNAP_TO_SIZE : null;
  let alcas: Alcas | null = null;
  let adiar: unknown;

  const aoMousedown = (e: MouseEvent) => {
    if (alcas?.ehAlca(e.target)) alcas.iniciarArrasto(e);
  };
  const aoRedimensionarJanela = () => {
    // depois de 50 ms sem novo resize (debounce)
    (c.win as Window & typeof globalThis).clearTimeout?.(adiar as number);
    adiar = c.win.setTimeout(selecaoMudou, 50);
  };
  const ligarDocumento = () => {
    if (!ed.document?.$ || !ed.window?.$) return;
    alcas = new Alcas(ed, { snapToSize: encaixe });
    ed.document.$.addEventListener("mousedown", aoMousedown, false);
    ed.window.$.addEventListener("resize", aoRedimensionarJanela, false);
    carregarCssRedimensionar(ed.document.$);
  };
  const selecaoMudou = () => {
    // na troca para o Codigo-Fonte o desfazer fotografa (afterUndoImage) com o editor.window ja removido
    if (!alcas || !ed.window) return;
    const selecao = ed.getSelection();
    if (!selecao) return;
    const evento = (ed.window.$ as unknown as { event?: { button?: number } }).event;
    const inicio = selecao.getType() !== 1 ? selecao.getStartElement() : null; // 1 = CKEDITOR.SELECTION_NONE
    if (inicio?.is("img")) {
      // sem clique direito nem do meio sobre a imagem
      if (!evento?.button) alcas.mostrar(inicio.$);
    } else {
      alcas.esconder();
    }
  };

  ed.on("contentDom", ligarDocumento);
  ligarDocumento();
  ed.on("selectionChange", selecaoMudou);
  ed.on("getData", (e) => {
    // as alcas e a marca nunca vao para o documento salvo
    let html = e.data.dataValue || "";
    html = html.replace(/<div id="ckimgrsz"([\s\S]*?)<\/div>/i, "");
    html = html.replace(/\b(ckimgrsz)\b/g, "");
    e.data.dataValue = html;
  });
  ed.on("beforeUndoImage", () => alcas?.esconder()); // sem as alcas na foto do desfazer
  ed.on("afterUndoImage", selecaoMudou); // e de volta depois dela
  ed.on("blur", () => alcas?.esconder());
  ed.on("beforeModeUnload", () => alcas?.esconder());
}
