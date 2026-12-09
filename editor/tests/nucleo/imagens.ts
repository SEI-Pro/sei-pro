import { parseHTML } from "linkedom";
import { criarAdaptador } from "../../src/adaptador";
import { INICIALIZADORES_LEGADOS, iniciarNucleo } from "../../src/nucleo/boot";
import { aoFocarCk4 } from "../../src/nucleo/ck4/instancias";
import { imagemColada, ligarColagemCk4, ligarColagemCk5 } from "../../src/nucleo/imagens/colar";
import { ligarRedimensionar } from "../../src/nucleo/imagens/redimensionar";
import { ligarSoltarCk4 } from "../../src/nucleo/imagens/soltar";
import { menuImagemCk4 } from "../../src/recursos/image-editor";
import type { Contexto } from "../../src/recursos/tipos";
import { comprimirImagem, qualidadeConfigurada } from "../../src/util/imagem";
import { criarCk4, criarCk5, type FalsoCk4 } from "../falsos";
import { checar, definirQualidadeImagens, igual, secao } from "../util";

type Janela = Record<string, unknown>;

/** Relogio falso na janela: `setTimeout` so enfileira; `passo()` roda o proximo (sem dormir). */
function relogio(win: Window): { passo(): boolean; intervalos: number[] } {
  const fila: Array<() => void> = [];
  const intervalos: number[] = [];
  (win as unknown as { setTimeout: unknown }).setTimeout = (fn: () => void, ms: number) => {
    fila.push(fn);
    intervalos.push(ms);
    return fila.length;
  };
  return {
    passo() {
      const fn = fila.shift();
      fn?.();
      return !!fn;
    },
    intervalos,
  };
}
function esvaziar(r: ReturnType<typeof relogio>, teto = 500): void {
  for (let i = 0; i < teto && r.passo(); i++);
}

function ctxDe(doc: Document, win: Window, opcoes: Record<string, boolean> = {}, extra: Partial<Contexto> = {}): Contexto {
  (globalThis as { document?: Document }).document = doc;
  return {
    adaptador: criarAdaptador(win),
    doc,
    win,
    base: "chrome-extension://abc/",
    checkOpcao: (n) => opcoes[n] ?? true,
    verifyOpcao: () => false,
    ...extra,
  };
}

/** Pagina CK4 de uma secao editavel e uma somente leitura, com o relogio falso e o `FileReader` falso. */
function paginaCk4(opcoes: { editavel?: boolean } = {}) {
  const f = criarCk4({
    secoes: [
      { nome: "txaEditor_1", titulo: "Corpo do Texto", html: "<p>texto</p>", somenteLeitura: opcoes.editavel === false },
      { nome: "txaEditor_2", titulo: "Cabecalho", html: "<p>cab</p>", somenteLeitura: true },
    ],
  });
  const w = f.win as unknown as Janela;
  const r = relogio(f.win);
  w.FileReader = class {
    result: string | null = null;
    onload: (() => void) | null = null;
    readAsDataURL(arquivo: { dados?: string }) {
      this.result = arquivo.dados ?? "data:image/png;base64,AAAA";
      this.onload?.();
    }
  };
  w.restrictConfigValue = () => false;
  return { f, w, r, ed: f.instancia("txaEditor_1"), cab: f.instancia("txaEditor_2") };
}

/** Evento `paste` do CK4 (`CKEDITOR.dom.event`) com o clipboard nativo. */
function eventoPaste(
  editor: unknown,
  clipboard: { types: string[]; getData(t: string): string; items: Array<{ kind: string; type: string; getAsFile(): unknown }> },
) {
  return { data: { $: { clipboardData: clipboard } }, listenerData: { editor }, cancel() {}, removeListener() {} };
}
const arquivoDe = (dados = "data:image/png;base64,AAAA") => ({ dados, type: "image/png" });
const itemArquivo = (dados?: string) => ({ kind: "file", type: "image/png", getAsFile: () => arquivoDe(dados) });

function verificarRegraDaColagem(): void {
  secao("nucleo/imagens: imagemColada (a regra da colagem)");
  const { window } = parseHTML("<html><body></body></html>");
  const P = window.DOMParser as unknown as typeof DOMParser;
  const dt = (types: string[], html = "") => ({ types, getData: (t: string) => (t === "text/html" ? html : "") });
  const html = (corpo: string) => `<html><body><!--StartFragment-->${corpo}<!--EndFragment--></body></html>`;
  igual("so Files (print): so o arquivo", imagemColada(dt(["Files"]), true, P), { substituir: false });
  igual("Files + application/x-moz-file (Firefox): so o arquivo", imagemColada(dt(["Files", "application/x-moz-file"]), true, P), {
    substituir: false,
  });
  igual(
    "HTML com uma <img> http sozinha: troca pelo src",
    imagemColada(dt(["text/html", "Files"], html('<img src="https://x/a.png">')), true, P),
    { substituir: "https://x/a.png" },
  );
  igual(
    "src blob: (WhatsApp Web, Teams): troca o blob",
    imagemColada(dt(["text/html", "Files"], html('<img src="blob:https://web.whatsapp.com/1-2">')), true, P),
    { substituir: "blob:https://web.whatsapp.com/1-2" },
  );
  igual("src // sem protocolo conta como externo", imagemColada(dt(["text/html"], html('<img src="//cdn.x/a.png">')), true, P), {
    substituir: "//cdn.x/a.png",
  });
  igual("<img> com texto: nada", imagemColada(dt(["text/html", "Files"], html('<img src="https://x/a.png"> legenda')), true, P), false);
  igual(
    "<table> com <img> (Excel): nada",
    imagemColada(dt(["text/html", "Files"], html('<table><tr><td><img src="https://x/a.png"></td></tr></table>')), true, P),
    false,
  );
  igual(
    "duas <img>: nada",
    imagemColada(dt(["text/html", "Files"], html('<img src="https://x/a.png"><img src="https://x/b.png">')), true, P),
    false,
  );
  igual(
    "src file: sem pastetools (CK 4.5): so o arquivo",
    imagemColada(dt(["text/html"], html('<img src="file:///C:/a.png">')), false, P),
    {
      substituir: false,
    },
  );
  igual(
    "src file: com pastetools: nada (o CK converte)",
    imagemColada(dt(["text/html"], html('<img src="file:///C:/a.png">')), true, P),
    false,
  );
  igual("sem HTML e sem Files: nada", imagemColada(dt(["text/plain"]), true, P), false);
  igual(
    "getData que lanca: nada",
    imagemColada(
      {
        types: ["text/html"],
        getData: () => {
          throw new Error("x");
        },
      },
      true,
      P,
    ),
    false,
  );
}

/** `Image`/`canvas` falsos: o linkedom nao desenha. */
function fabricas(natural: [number, number], saida: string) {
  const canvases: Array<{ width: number; height: number; cores: string[]; tipo: string; qualidade: unknown }> = [];
  return {
    canvases,
    criarImagem: () => {
      const img = {
        naturalWidth: natural[0],
        naturalHeight: natural[1],
        onload: null as null | (() => void),
      } as unknown as HTMLImageElement;
      Object.defineProperty(img, "src", {
        set() {
          img.onload?.(new Event("load"));
        },
      });
      return img;
    },
    criarCanvas: () => {
      const registro = { width: 0, height: 0, cores: [] as string[], tipo: "", qualidade: undefined as unknown };
      canvases.push(registro);
      return {
        get width() {
          return registro.width;
        },
        set width(v: number) {
          registro.width = v;
        },
        get height() {
          return registro.height;
        },
        set height(v: number) {
          registro.height = v;
        },
        getContext: () => ({
          set fillStyle(v: string) {
            registro.cores.push(v);
          },
          fillRect() {},
          drawImage() {},
        }),
        toDataURL: (tipo: string, q: unknown) => {
          registro.tipo = tipo;
          registro.qualidade = q;
          return saida;
        },
      } as unknown as HTMLCanvasElement;
    },
  };
}

function verificarCompressao(): void {
  secao("nucleo/imagens: comprimirImagem e qualidadeConfigurada");
  const { document } = parseHTML("<html><body></body></html>");
  const ORIGINAL = `data:image/png;base64,${"A".repeat(200)}`;
  const novaImg = (largura: number | null, extra: Record<string, string> = {}) => {
    const img = document.createElement("img") as unknown as HTMLImageElement;
    img.setAttribute("src", ORIGINAL);
    if (largura) img.setAttribute("width", String(largura));
    for (const [k, v] of Object.entries(extra)) img.setAttribute(k, v);
    return img;
  };

  let fb = fabricas([2400, 1600], "data:image/jpeg;base64,BB");
  let img = novaImg(660);
  comprimirImagem(img, img, 0.5, "image/jpeg", fb);
  igual("exibida 660 e natural 2400: o canvas fica com o dobro (1320 x 880)", [fb.canvases[0]?.width, fb.canvases[0]?.height], [1320, 880]);
  igual(
    "uma codificacao so, em JPEG com a qualidade dada",
    [fb.canvases.length, fb.canvases[0]?.tipo, fb.canvases[0]?.qualidade],
    [1, "image/jpeg", 0.5],
  );
  igual("fundo branco fora do PNG", fb.canvases[0]?.cores, ["#fff"]);
  igual("a saida menor entra no destino", img.getAttribute("src"), "data:image/jpeg;base64,BB");

  fb = fabricas([1000, 500], "data:image/jpeg;base64,BB");
  img = novaImg(660);
  comprimirImagem(img, img, 0.5, "image/jpeg", fb);
  igual("natural menor que o dobro da exibida: fica a natural", [fb.canvases[0]?.width, fb.canvases[0]?.height], [1000, 500]);

  fb = fabricas([2400, 1600], "data:image/png;base64,BB");
  img = novaImg(660);
  comprimirImagem(img, img, 0.5, "image/png", fb);
  igual("PNG: sem fundo branco", fb.canvases[0]?.cores, []);

  fb = fabricas([100, 100], `data:image/jpeg;base64,${"C".repeat(300)}`);
  img = novaImg(null);
  comprimirImagem(img, img, 0.5, "image/jpeg", fb);
  igual("saida maior que a original: o src nao muda", img.getAttribute("src"), ORIGINAL);

  fb = fabricas([2400, 1600], "data:image/jpeg;base64,BB");
  img = novaImg(660, { "data-cke-saved-src": ORIGINAL });
  comprimirImagem(img, img, 0.5, "image/jpeg", fb);
  igual("data-cke-saved-src acompanha o src", img.getAttribute("data-cke-saved-src"), "data:image/jpeg;base64,BB");

  fb = fabricas([2400, 1600], "data:image/jpeg;base64,BB");
  img = novaImg(660);
  const destino = novaImg(660);
  comprimirImagem(img, destino, 0.5, "image/jpeg", fb);
  igual(
    "origem e destino diferentes: so o destino muda",
    [img.getAttribute("src"), destino.getAttribute("src")],
    [ORIGINAL, "data:image/jpeg;base64,BB"],
  );

  fb = fabricas([0, 0], "data:image/jpeg;base64,BB");
  img = novaImg(660);
  comprimirImagem(img, img, 0.5, "image/jpeg", fb);
  igual("imagem sem tamanho natural (nao carregou): nada acontece", [fb.canvases.length, img.getAttribute("src")], [0, ORIGINAL]);

  const w = {} as Janela;
  const q = (v: number | string | null) => {
    definirQualidadeImagens(w, v);
    return qualidadeConfigurada(w as unknown as Window);
  };
  igual("qualidadeConfigurada: opcao ausente (config vazia) nao comprime", q(null), 0);
  (w as { localStorage: unknown }).localStorage = {
    getItem: (k: string) => (k === "configBasePro" ? JSON.stringify([{ configGeral: [{ name: "outra", value: true }] }]) : null),
  };
  igual("qualidadeConfigurada: config preenchida sem a opcao nao comprime (legado)", qualidadeConfigurada(w as unknown as Window), 0);
  igual("qualidadeConfigurada: 150 vira 100", q(150), 100);
  igual("qualidadeConfigurada: -5 vira 0", q(-5), 0);
  igual('qualidadeConfigurada: 45, 80 e "70" valem como estao', [q(45), q(80), q("70")], [45, 80, 70]);
  igual("qualidadeConfigurada: 0 desliga a compressao (como diz a ajuda)", q(0), 0);
  igual('qualidadeConfigurada: "" e false desligam', [q(""), q("0")], [0, 0]);
  igual("qualidadeConfigurada: texto que nao e numero nao comprime", q("x"), 0);
  igual("qualidadeConfigurada: sem localStorage nao comprime", qualidadeConfigurada({} as Window), 0);
}

function verificarColagemCk4(): void {
  secao("nucleo/imagens: ligarColagemCk4");
  const { f, w, r, ed } = paginaCk4();
  definirQualidadeImagens(w, 60);
  const comprimidas: unknown[][] = [];
  const c = ctxDe(f.doc, f.win, {}, { comprimirImagem: (...a: unknown[]) => void comprimidas.push(a) } as Partial<Contexto>);
  ligarColagemCk4(c, ed as never);
  ligarColagemCk4(c, ed as never);
  igual("duas vezes: um listener de paste no editavel", ed.ouvintesEditavel.filter((o) => o.evento === "paste").length, 1);
  igual("duas vezes: um contentDom so", ed.numEscutas("contentDom"), 1);
  igual("o conteudo permitido libera a <img> com src", ed.addFeatures.length, 1);
  igual(
    "o paste do CK so e cancelado com prioridade 0 (antes do nativo, 1)",
    ed.prioridades.filter(([e]) => e === "paste"),
    [["paste", 0]],
  );
  ed.fire("contentDom");
  igual("contentDom religa no editavel novo", ed.ouvintesEditavel.filter((o) => o.evento === "paste").length, 2);

  // cancela a insercao nativa do arquivo de imagem
  const paste = (dados: Record<string, unknown>) => {
    let cancelado = 0;
    const evt = {
      data: { method: "paste", ...dados },
      cancel: () => {
        cancelado += 1;
      },
    };
    // o listener nativo e o ultimo `on("paste")` registrado pelo ligar; ele nao e exposto: dispara pelo fake
    ed.fire("paste", evt);
    return cancelado;
  };
  const dtNativo = (arquivos: Array<{ type: string }>) => ({
    isFileTransfer: () => true,
    getFilesCount: () => arquivos.length,
    getFile: (i: number) => arquivos[i],
  });
  igual("arquivo de imagem colado: a insercao nativa e cancelada", paste({ dataTransfer: dtNativo([{ type: "image/png" }]) }), 1);
  igual("arquivo que nao e imagem: nao cancela", paste({ dataTransfer: dtNativo([{ type: "application/pdf" }]) }), 0);
  igual(
    "com texto colado junto (dataValue): nao cancela",
    paste({ dataValue: "<p>x</p>", dataTransfer: dtNativo([{ type: "image/png" }]) }),
    0,
  );
  igual("outro metodo (drop): nao cancela", paste({ method: "drop", dataTransfer: dtNativo([{ type: "image/png" }]) }), 0);
  igual("CK 4.5 (sem isFileTransfer): nao cancela", paste({ dataTransfer: {} }), 0);

  // colar o print: so Files
  const inseridos: unknown[] = [];
  (ed as unknown as { insertElement(el: unknown): void }).insertElement = (el) => {
    inseridos.push(el);
    ed.corpo.querySelector("p")?.append((el as { $: Node }).$);
  };
  const ouvintePaste = () => ed.ouvintesEditavel.filter((o) => o.evento === "paste").at(-1)?.fn as (e: unknown) => void;
  ouvintePaste()(eventoPaste(ed, { types: ["Files"], getData: () => "", items: [itemArquivo()] }));
  esvaziar(r);
  igual(
    "print (so Files): uma <img class=img-base64> inserida",
    [inseridos.length, ed.corpo.querySelectorAll("img.img-base64").length],
    [1, 1],
  );
  igual("a imagem inserida e a lida (data:)", ed.corpo.querySelector("img.img-base64")?.getAttribute("src"), "data:image/png;base64,AAAA");
  igual("comprimida (qualidade 60 configurada)", comprimidas.length, 1);
  checar("a insercao espera 10 ms (setTimeout)", r.intervalos.includes(10));

  // sem item de arquivo ou sem editor: nada
  ouvintePaste()(
    eventoPaste(ed, { types: ["text/plain"], getData: () => "", items: [{ kind: "string", type: "text/plain", getAsFile: () => null }] }),
  );
  ouvintePaste()({ ...eventoPaste(ed, { types: ["Files"], getData: () => "", items: [itemArquivo()] }), listenerData: {} });
  esvaziar(r);
  igual("sem arquivo de imagem ou sem editor: nada a mais", inseridos.length, 1);

  // qualidade 0: nao comprime
  definirQualidadeImagens(w, 0);
  ouvintePaste()(eventoPaste(ed, { types: ["Files"], getData: () => "", items: [itemArquivo()] }));
  esvaziar(r);
  igual("qualidade 0: insere sem comprimir", [inseridos.length, comprimidas.length], [2, 1]);
  definirQualidadeImagens(w, 60);
  definirQualidadeImagens(w, null);
  const semConfig = inseridos.length;
  ouvintePaste()(eventoPaste(ed, { types: ["Files"], getData: () => "", items: [itemArquivo()] }));
  esvaziar(r);
  igual("opcao ausente: insere sem comprimir", [inseridos.length - semConfig, comprimidas.length], [1, 1]);
  definirQualidadeImagens(w, 60);

  // "Copiar imagem" de um site: a <img> http que o CK colou sai
  ed.corpo.innerHTML = '<p>a <img id="ext" src="https://x/a.png"> <img id="velha" src="https://x/outra.png"></p>';
  const html = '<html><body><img src="https://x/a.png"></body></html>';
  ouvintePaste()(
    eventoPaste(ed, { types: ["text/html", "Files"], getData: (t) => (t === "text/html" ? html : ""), items: [itemArquivo()] }),
  );
  esvaziar(r);
  igual(
    "Copiar imagem: a externa com o mesmo src sai, a outra fica, e entra a base64",
    [
      ed.corpo.querySelector("#ext") === null,
      ed.corpo.querySelector("#velha") !== null,
      ed.corpo.querySelectorAll("img.img-base64").length,
    ],
    [true, true, 1],
  );

  // a <img> do CK ainda nao entrou (pastefromword do SEI 4.1): sai no afterPaste
  ed.corpo.innerHTML = "<p>a</p>";
  ouvintePaste()(
    eventoPaste(ed, { types: ["text/html", "Files"], getData: (t) => (t === "text/html" ? html : ""), items: [itemArquivo()] }),
  );
  esvaziar(r);
  igual("sem a externa ainda: espera o afterPaste", ed.numEscutas("afterPaste"), 1);
  ed.corpo.querySelector("p")?.insertAdjacentHTML("beforeend", '<img id="tardia" src="https://x/a.png">');
  let removido = 0;
  ed.fire("afterPaste", {
    removeListener: () => {
      removido += 1;
    },
  });
  igual("afterPaste: o listener sai e a externa tambem", [removido, ed.corpo.querySelector("#tardia") === null], [1, true]);

  // Excel/Word: HTML com texto ou tabela: a imagem e do CK, o SEI Pro nao insere
  const antes = inseridos.length;
  const htmlExcel = '<html><body><table><tr><td><img src="https://x/a.png"></td></tr></table></body></html>';
  ouvintePaste()(
    eventoPaste(ed, { types: ["text/html", "Files"], getData: (t) => (t === "text/html" ? htmlExcel : ""), items: [itemArquivo()] }),
  );
  esvaziar(r);
  igual("Excel com imagem: nada inserido (sem copia da imagem)", inseridos.length, antes);
}

function verificarColagemCk5(): void {
  secao("nucleo/imagens: ligarColagemCk5");
  const f = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>x</p>", principal: true }] });
  const c = ctxDe(f.doc, f.win);
  const inst = f.instancia();
  ligarColagemCk5(c, inst as never);
  ligarColagemCk5(c, inst as never);
  igual("duas vezes: um listener de clipboardInput", inst.escutasVisao.filter((e) => e.evento === "clipboardInput").length, 1);
  igual("prioridade high", inst.escutasVisao[0]?.prioridade, "high");
  const arquivo = { type: "image/png", name: "a.png" };
  // o linkedom so le o corpo se o HTML vier embrulhado (o navegador manda o embrulho na area de transferencia)
  const entrada = (html: string, extra: Record<string, unknown> = {}) => ({
    method: "paste",
    dataTransfer: {
      _native: { types: ["text/html", "Files"], getData: (t: string) => (t === "text/html" ? `<html><body>${html}</body></html>` : "") },
      files: [arquivo],
      ...extra,
    },
  });
  const parou = inst.dispararVisao("clipboardInput", entrada('<img src="https://x/a.png">'));
  igual(
    "<img> http + arquivo: upload do proprio editor, com um arquivo, e evt.stop()",
    [parou, inst.executados],
    [true, [["uploadImage", { file: [arquivo] }]]],
  );
  inst.executados.length = 0;
  igual(
    "HTML de tabela (Excel): nada",
    [inst.dispararVisao("clipboardInput", entrada("<table><tr><td><img src='https://x/a.png'></td></tr></table>")), inst.executados.length],
    [false, 0],
  );
  igual(
    "so Files (print): segue o upload nativo, nada daqui",
    [
      inst.dispararVisao("clipboardInput", {
        method: "paste",
        dataTransfer: { _native: { types: ["Files"], getData: () => "" }, files: [arquivo] },
      }),
      inst.executados.length,
    ],
    [false, 0],
  );
  igual(
    "sem arquivo de imagem: nada",
    [inst.dispararVisao("clipboardInput", entrada('<img src="https://x/a.png">', { files: [] })), inst.executados.length],
    [false, 0],
  );
  igual(
    "arrasto (method drop): nada",
    [inst.dispararVisao("clipboardInput", { ...entrada('<img src="https://x/a.png">'), method: "drop" }), inst.executados.length],
    [false, 0],
  );
  inst.isReadOnly = true;
  igual(
    "editor somente leitura: nada",
    [inst.dispararVisao("clipboardInput", entrada('<img src="https://x/a.png">')), inst.executados.length],
    [false, 0],
  );
  inst.isReadOnly = false;
  inst.comandosExistentes.delete("uploadImage");
  igual(
    "sem o comando uploadImage: nada",
    [inst.dispararVisao("clipboardInput", entrada('<img src="https://x/a.png">')), inst.executados.length],
    [false, 0],
  );
  igual("sem instancia: nao quebra", ligarColagemCk5(c, null as never), undefined);
}

/** Documento do iframe com um evento `drop` falso. */
function soltarEm(doc: Document, itens: unknown[] | undefined, id?: string) {
  const Evento = (doc.defaultView as unknown as { Event: new (t: string, o?: object) => Event }).Event;
  const ev = new Evento("drop", { cancelable: true, bubbles: true }) as Event & { dataTransfer?: unknown; evitado?: boolean };
  ev.dataTransfer = { items: itens, id };
  ev.preventDefault = () => {
    ev.evitado = true;
  };
  doc.body.dispatchEvent(ev);
  return ev;
}

function verificarSoltarCk4(): void {
  secao("nucleo/imagens: ligarSoltarCk4");
  const { f, w, r, ed } = paginaCk4();
  const doc = ed.corpo.ownerDocument as Document;
  const inseridos: unknown[] = [];
  (ed as unknown as { insertElement(el: unknown): void }).insertElement = (el) => void inseridos.push(el);
  let selecionou = 0;
  let clipboard: Record<string, unknown> = {};
  const cke = w.CKEDITOR as Record<string, unknown> & { dom: Record<string, unknown> };
  cke.dom.event = class {
    constructor(readonly nativo: unknown) {}
  };
  const montarClipboard = (dragId?: string) => {
    clipboard = {
      dragData: dragId ? { sourceEditor: {}, id: dragId } : null,
      dataTransfer: class {
        id: unknown;
        constructor(nativo: { id?: unknown }) {
          this.id = nativo?.id;
        }
      },
      getRangeAtDropPosition: () => ({
        select: () => {
          selecionou += 1;
        },
      }),
    };
    cke.plugins = { clipboard };
  };
  montarClipboard();
  const imagem = () => ({ type: "image/png", getAsFile: () => arquivoDe() });
  const c = ctxDe(f.doc, f.win);
  ligarSoltarCk4(c, doc, ed as never);
  ligarSoltarCk4(c, doc, ed as never);

  let ev = soltarEm(doc, [imagem(), imagem()], "externo");
  esvaziar(r);
  igual(
    "arquivo de imagem de fora: preventDefault, solta no ponto e uma insercao por imagem (sem duplicar o listener)",
    [ev.evitado, selecionou, inseridos.length],
    [true, 1, 2],
  );

  inseridos.length = 0;
  montarClipboard("meu-id");
  ev = soltarEm(doc, [imagem()], "meu-id");
  esvaziar(r);
  igual("arrasto interno do CK (mesmo id): nada, o CK trata", [ev.evitado ?? false, inseridos.length], [false, 0]);
  ev = soltarEm(doc, [imagem()], "outro-id");
  esvaziar(r);
  igual("dragData de outro arrasto (id diferente): insere", [ev.evitado, inseridos.length], [true, 1]);

  inseridos.length = 0;
  ev = soltarEm(doc, [{ type: "text/plain", getAsFile: () => null }]);
  esvaziar(r);
  igual("solta texto: nada", [ev.evitado ?? false, inseridos.length], [false, 0]);
  ev = soltarEm(doc, undefined);
  igual("sem items (navegador antigo): nada", ev.evitado ?? false, false);

  // sem o plugin de area de transferencia (CK 4.5 sem dragData): segue inserindo
  delete cke.plugins;
  ev = soltarEm(doc, [imagem()]);
  esvaziar(r);
  igual("sem clipboard.dragData: insere", [ev.evitado, inseridos.length], [true, 1]);

  // opcao desligada: nenhum listener
  const desligada = paginaCk4();
  const doc2 = desligada.ed.corpo.ownerDocument as Document;
  const ins2: unknown[] = [];
  (desligada.ed as unknown as { insertElement(el: unknown): void }).insertElement = (el) => void ins2.push(el);
  ligarSoltarCk4(ctxDe(desligada.f.doc, desligada.f.win, { editarimagens: false }), doc2, desligada.ed as never);
  ev = soltarEm(doc2, [imagem()]);
  esvaziar(desligada.r);
  igual("editarimagens desligado: nenhum listener", [ev.evitado ?? false, ins2.length], [false, 0]);

  // corpo recriado (setData): documento novo e ligado de novo
  const novo = ed.trocarDocumento("<p>novo</p>");
  ligarSoltarCk4(c, novo, ed as never);
  inseridos.length = 0;
  ev = soltarEm(novo, [imagem()]);
  esvaziar(r);
  igual("documento recriado: o arrasto vale no novo", [ev.evitado, inseridos.length], [true, 1]);
}

function verificarMenuCk4(): void {
  secao("nucleo/imagens: menuImagemCk4");
  const { f, w, ed } = paginaCk4();
  const c = ctxDe(f.doc, f.win);
  let formatar = 0;
  w.openDialogUploadImgBase64 = () => {
    formatar += 1;
  };
  menuImagemCk4(c, ed as never);
  menuImagemCk4(c, ed as never);
  igual("duas vezes: os dois itens registrados uma vez", ed.chamadasAddMenuItem, 2);
  igual("o item nativo de imagem sai", ed.menusRemovidos, ["image"]);
  igual("grupo proprio", ed.grupos, ["base64imageGroup"]);
  const a = ed.itensMenu.get("base64imageItem") as unknown as Record<string, string>;
  const b = ed.itensMenu.get("ImageEditorPro") as unknown as Record<string, string>;
  igual(
    "Formatar Imagem e Editar Imagem, com os icones da extensao",
    [a?.label, a?.icon, a?.command, b?.label, b?.icon, b?.command],
    [
      "Formatar Imagem",
      "chrome-extension://abc/icons/editor/formatarimagem.png",
      "base64imageDialog",
      "Editar Imagem",
      "chrome-extension://abc/icons/editor/editarimagem.png",
      "ImageEditorPro",
    ],
  );
  const img = { getName: () => "img", isReadOnly: () => false };
  const resposta = ed.ouvintesMenu.map((fn) => fn(img as never));
  igual("sobre uma imagem os dois itens aparecem (TRISTATE_ON)", resposta, [{ base64imageItem: 1 }, { ImageEditorPro: 1 }]);
  igual("e a imagem fica selecionada", ed.selecionados.length, 2);
  igual(
    "fora de imagem: nada",
    ed.ouvintesMenu.map((fn) => fn({ getName: () => "p" } as never)),
    [null, null],
  );
  (ed.getCommand("base64imageDialog") as { exec(): boolean }).exec();
  igual("o comando Formatar abre o dialogo de imagem", formatar, 1);
  const antesDuplo = formatar;
  const dados2 = { element: img, dialog: "base64imageDialog" };
  ed.fire("doubleclick", { data: dados2 });
  igual("duplo clique numa imagem abre o Formatar Imagem do SEI Pro (o comando)", formatar, antesDuplo + 1);
  igual("e nao pede o dialogo nativo do plugin do SEI pelo nome", dados2.dialog, "");
  const dados = { element: { getName: () => "img", isReadOnly: () => true }, dialog: "" };
  ed.fire("doubleclick", { data: dados });
  igual("duplo clique em imagem somente leitura: nada", dados.dialog, "");

  // um editor sem menu de contexto (CK4 inline sem o plugin) nao quebra
  menuImagemCk4(c, { name: "x" } as never);
  checar("editor sem contextMenu: nao quebra", true);
}

/** Editor CK4 com documento e janela reais (linkedom) para o redimensionador. */
function editorComImagem() {
  const f = criarCk4({
    secoes: [{ nome: "txaEditor_1", titulo: "Corpo do Texto", html: '<p><img id="i" src="data:image/png;base64,AAAA"></p><p>fim</p>' }],
  });
  const ed = f.instancia("txaEditor_1");
  const doc = ed.corpo.ownerDocument as Document;
  const win = doc.defaultView as unknown as Window & Record<string, unknown>;
  // linkedom nao calcula caixas: o <img> mede 100 x 50 e a previa mede o que tem no style
  const caixa = (l: number, t: number, w: number, h: number) => ({ left: l, top: t, width: w, height: h });
  const Elemento = (win as unknown as { Element: { prototype: Record<string, unknown> } }).Element;
  Elemento.prototype.getBoundingClientRect = function (this: HTMLElement) {
    if (this.tagName === "IMG") return caixa(10, 20, 100, 50);
    return caixa(0, 0, Number.parseFloat(this.style?.width || "0"), Number.parseFloat(this.style?.height || "0"));
  };
  (win as unknown as { pageXOffset: number }).pageXOffset = 0;
  (win as unknown as { pageYOffset: number }).pageYOffset = 0;
  const img = doc.getElementById("i") as HTMLImageElement;
  const cru = ed as unknown as Record<string, unknown>;
  let tipo = 2;
  let travadas = 0;
  let liberadas = 0;
  cru.window = { $: win };
  ed.getSelection = (() => ({
    getType: () => tipo,
    getStartElement: () => ({ is: (t: string) => t === "img", $: img }),
    lock: () => {
      travadas += 1;
    },
    unlock: () => {
      liberadas += 1;
    },
  })) as never;
  return {
    f,
    ed,
    doc,
    win,
    img,
    selecionarImagem: () => {
      tipo = 2;
      ed.fire("selectionChange");
    },
    semSelecao: () => {
      tipo = 1;
      ed.fire("selectionChange");
    },
    travas: () => [travadas, liberadas],
  };
}

function verificarRedimensionar(): void {
  secao("nucleo/imagens: ligarRedimensionar");
  const e = editorComImagem();
  const c = ctxDe(e.f.doc, e.f.win);
  ligarRedimensionar(c, e.ed as never, e.doc);
  ligarRedimensionar(c, e.ed as never, e.doc);
  igual(
    "duas vezes: um listener de selectionChange e de blur",
    [e.ed.numEscutas("selectionChange"), e.ed.numEscutas("blur"), e.ed.numEscutas("contentDom")],
    [1, 1, 1],
  );
  igual("o CSS entra uma vez no documento", e.doc.querySelectorAll('style[data-style="seipro-resizeimg"]').length, 1);
  checar(
    "o CSS tem o estilo das alcas",
    /#ckimgrsz i\.br/.test(e.doc.querySelector('style[data-style="seipro-resizeimg"]')?.textContent ?? ""),
  );

  e.selecionarImagem();
  const alcas = () => Array.from(e.doc.querySelectorAll("#ckimgrsz i")) as HTMLElement[];
  igual("imagem selecionada: 8 alcas aparecem e a imagem ganha a marca", [alcas().length, e.img.classList.contains("ckimgrsz")], [8, true]);
  const br = e.doc.querySelector("#ckimgrsz i.br") as HTMLElement;
  igual("alca br no canto inferior direito da imagem (100 x 50)", [br.style.left, br.style.top], ["96px", "46px"]);
  e.semSelecao();
  igual("sem imagem selecionada: as alcas saem", [e.doc.querySelector("#ckimgrsz"), e.img.classList.contains("ckimgrsz")], [null, false]);
  e.selecionarImagem();
  e.ed.fire("blur");
  igual("blur: as alcas saem", e.doc.querySelector("#ckimgrsz"), null);
  e.selecionarImagem();
  e.ed.fire("beforeUndoImage");
  igual("antes de fotografar o desfazer: as alcas saem", e.doc.querySelector("#ckimgrsz"), null);
  e.ed.fire("afterUndoImage");
  igual("depois do desfazer: voltam", e.doc.querySelectorAll("#ckimgrsz i").length, 8);

  const dados = { dataValue: '<p><img class="ckimgrsz" src="a"></p><div id="ckimgrsz"><i class="br"></i></div>' };
  const gd = { dataValue: dados.dataValue };
  // o listener de getData escreve em e.data.dataValue
  (e.ed as unknown as { fire(n: string, d: unknown): void }).fire("getData", { data: gd });
  igual("getData: sem as alcas nem a marca no documento salvo", gd.dataValue, '<p><img class="" src="a"></p>');

  // arrastar a alca br: 30 px para a direita e 5 para baixo, com a proporcao 2:1 mantida
  const Evento = (e.win as unknown as { Event: new (t: string, o?: object) => Event }).Event;
  const mouse = (tipo: string, alvo: EventTarget, x: number, y: number, extra: Record<string, unknown> = {}) => {
    const ev = new Evento(tipo, { bubbles: true, cancelable: true }) as Event & Record<string, unknown>;
    Object.assign(ev, { clientX: x, clientY: y, button: 0, which: 1, shiftKey: false, ...extra });
    alvo.dispatchEvent(ev);
    return ev;
  };
  mouse("mousedown", br, 100, 100);
  igual("mousedown na alca: arrasto comeca (selecao travada)", [e.travas()[0], e.doc.body.classList.contains("dragging-br")], [1, true]);
  mouse("mousemove", e.doc, 130, 105);
  const previa = e.doc.querySelector("#ckimgrsz span") as HTMLElement;
  igual("previa com a proporcao mantida", [previa.style.width, previa.style.height], ["130px", "65px"]);
  mouse("mouseup", e.doc, 130, 105);
  igual(
    "soltar: a imagem ganha o novo tamanho e a selecao destrava",
    [e.img.style.width, e.img.style.height, e.travas()[1]],
    ["130px", "65px", 1],
  );
  igual("dois pontos de desfazer (antes e depois)", e.ed.eventosDisparados.filter((x) => x === "saveSnapshot").length, 2);
  igual("a classe de arrasto sai do corpo", e.doc.body.classList.contains("dragging-br"), false);

  // Esc cancela
  e.img.style.width = "";
  e.img.style.height = "";
  e.selecionarImagem();
  const br2 = e.doc.querySelector("#ckimgrsz i.br") as HTMLElement;
  mouse("mousedown", br2, 100, 100);
  mouse("mousemove", e.doc, 160, 120);
  mouse("keydown", e.doc, 0, 0, { keyCode: 27 });
  mouse("mouseup", e.doc, 160, 120); // ja nao ha ouvinte
  igual("Esc: a imagem fica como estava", [e.img.style.width, e.img.style.height], ["", ""]);

  // botao direito na alca nao arrasta
  e.selecionarImagem();
  const br3 = e.doc.querySelector("#ckimgrsz i.br") as HTMLElement;
  const antes = e.travas()[0];
  mouse("mousedown", br3, 100, 100, { button: 2 });
  igual("botao direito na alca: nada", e.travas()[0], antes);
  // alca do meio muda um lado so
  e.selecionarImagem();
  const rm = e.doc.querySelector("#ckimgrsz i.rm") as HTMLElement;
  mouse("mousedown", rm, 100, 100);
  mouse("mousemove", e.doc, 120, 160);
  mouse("mouseup", e.doc, 120, 160);
  igual("alca do meio (rm): so a largura muda", [e.img.style.width, e.img.style.height], ["120px", "50px"]);
  // Shift solta a proporcao no canto
  e.selecionarImagem();
  const br4 = e.doc.querySelector("#ckimgrsz i.br") as HTMLElement;
  mouse("mousedown", br4, 100, 100);
  mouse("mousemove", e.doc, 130, 105, { shiftKey: true });
  mouse("mouseup", e.doc, 130, 105, { shiftKey: true });
  igual("Shift no canto: largura e altura livres", [e.img.style.width, e.img.style.height], ["130px", "55px"]);

  // documento recriado (setData): CSS e alcas no documento novo
  const novo = e.ed.trocarDocumento('<p><img id="n" src="data:image/png;base64,BBBB"></p>');
  (e.ed as unknown as Record<string, unknown>).window = { $: novo.defaultView };
  e.ed.fire("contentDom");
  igual("contentDom: o CSS entra no documento novo", novo.querySelectorAll('style[data-style="seipro-resizeimg"]').length, 1);
}

function verificarBoot(): void {
  secao("nucleo/imagens: ligacoes do boot e do foco");
  // CK4: colar e redimensionar no boot; soltar 1 s depois, so nas secoes editaveis
  {
    const { f, w, r, ed, cab } = paginaCk4();
    for (const n of INICIALIZADORES_LEGADOS) w[n] = () => {};
    w.insertFontIcon = () => {};
    const c = ctxDe(f.doc, f.win);
    iniciarNucleo(c);
    igual(
      "boot CK4: paste ligado na secao editavel (e nao na somente leitura)",
      [ed.ouvintesEditavel.filter((o) => o.evento === "paste").length, cab.ouvintesEditavel.length],
      [1, 0],
    );
    igual("boot CK4: redimensionador so na secao editavel", [ed.numEscutas("selectionChange"), cab.numEscutas("selectionChange")], [1, 0]);
    checar("boot CK4: o arrasto espera 1 s", r.intervalos.includes(1000));
    const doc = ed.corpo.ownerDocument as Document;
    const inseridos: unknown[] = [];
    (ed as unknown as { insertElement(el: unknown): void }).insertElement = (el) => void inseridos.push(el);
    const antes = soltarEm(doc, [{ type: "image/png", getAsFile: () => arquivoDe() }]);
    igual("antes de 1 s: o arrasto ainda nao esta ligado", antes.evitado ?? false, false);
    esvaziar(r);
    const depois = soltarEm(doc, [{ type: "image/png", getAsFile: () => arquivoDe() }]);
    esvaziar(r);
    igual("depois de 1 s: o arrasto esta ligado (uma insercao)", [depois.evitado, inseridos.length], [true, 1]);
    iniciarNucleo(c);
    igual(
      "boot repetido: um paste, um selectionChange",
      [ed.ouvintesEditavel.filter((o) => o.evento === "paste").length, ed.numEscutas("selectionChange")],
      [1, 1],
    );

    // foco: menu de imagem e redimensionador
    aoFocarCk4(c, ed as never);
    aoFocarCk4(c, ed as never);
    igual("foco: Formatar/Editar Imagem registrados uma vez", ed.chamadasAddMenuItem, 2);
    aoFocarCk4(c, cab as never);
    igual("foco na secao somente leitura: sem menu de imagem", cab.chamadasAddMenuItem, 0);
  }
  // editarimagens desligado: sem menu e sem arrasto
  {
    const { f, w, r, ed } = paginaCk4();
    for (const n of INICIALIZADORES_LEGADOS) w[n] = () => {};
    const c = ctxDe(f.doc, f.win, { editarimagens: false });
    iniciarNucleo(c);
    aoFocarCk4(c, ed as never);
    igual("editarimagens desligado: sem menu de imagem", ed.chamadasAddMenuItem, 0);
    checar("editarimagens desligado: nenhum arrasto agendado", !r.intervalos.includes(1000));
  }
  // CK5: colar na instancia
  {
    const f = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>x</p>", principal: true }] });
    const w = f.win as unknown as Janela;
    w.restrictConfigValue = () => false;
    relogio(f.win);
    for (const n of INICIALIZADORES_LEGADOS) w[n] = () => {};
    iniciarNucleo(ctxDe(f.doc, f.win));
    iniciarNucleo(ctxDe(f.doc, f.win));
    igual("boot CK5: um listener de clipboardInput", f.instancia().escutasVisao.filter((e) => e.evento === "clipboardInput").length, 1);
  }
}

export function verificarNucleoImagens(): void {
  verificarRegraDaColagem();
  verificarCompressao();
  verificarColagemCk4();
  verificarColagemCk5();
  verificarSoltarCk4();
  verificarMenuCk4();
  verificarRedimensionar();
  verificarBoot();
}

export type { FalsoCk4 };
