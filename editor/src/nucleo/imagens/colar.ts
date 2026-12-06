import type { Editor } from "../../adaptador";
import type { Contexto } from "../../recursos/tipos";
import { comprimirImagem, qualidadeConfigurada } from "../../util/imagem";

/**
 * Colar imagem no editor (o `initPasteImgToBase64`, o `getImagemColadaPro` e o `initPasteImgToBase64CK5` do monolito).
 * CK4: o arquivo de imagem colado entra como `<img class="img-base64">` (base64, comprimida conforme `qualidadeimagens`) no
 * lugar da insercao nativa do CK. CK5: "Copiar imagem" de um site entra pelo upload do proprio editor.
 */

/** `substituir`: o `src` da `<img>` externa que o CK cola junto e que a base64 troca; `false`: so a base64. `false` sozinho: nao e imagem para o SEI Pro. */
export type Colada = { substituir: string | false } | false;

/** O que a regra da colagem le do clipboard (`DataTransfer`). */
export interface DadosColados {
  types: readonly string[];
  getData(tipo: string): string;
}

/** Espacos e caracteres invisiveis (em texto: o esbuild poe o caractere cru num literal de regex, e o bundle so pode ter ASCII). */
// biome-ignore lint/complexity/useRegexLiterals: o literal sairia com os caracteres crus no bundle (so ASCII)
const INVISIVEIS = new RegExp("[\\s\\u00A0\\u200B\\uFEFF]", "g");

/** Elementos que fazem do trecho colado um conteudo (e nao so uma imagem). */
const ESTRUTURAS = "table, ul, ol, hr, iframe, object, embed, video, audio, svg, canvas";

/**
 * Decide se a colagem e de imagem para o SEI Pro inserir. Regra do CKEditor 4.17 (`dataTransfer.isFileTransfer`): so "Files"
 * no clipboard (print, arquivo de imagem). Com HTML junto (celulas do Excel/Calc, trecho do Word) a imagem e so uma copia
 * visual do trecho: quem cola e o CK, e inserir a imagem duplicaria o conteudo. Excecao: "Copiar imagem" de um site traz o
 * HTML de uma unica `<img>` hospedada fora, que e trocada pela base64 (`substituir` = o `src` dela). Vale tambem para `src`
 * `blob:` (WhatsApp Web, Teams web): esse endereco nao abre na origem do SEI e deixa de existir. Imagem do Word (`src`
 * `file:`): o CK com pastetools (SEI 4.1) ja a converte pela RTF; o CK 4.5 (SEI 3.x) nao.
 */
export function imagemColada(dt: DadosColados, temPastetools: boolean, Analisador?: typeof DOMParser): Colada {
  const tipos = Array.from(dt.types ?? []).filter((t) => t !== "application/x-moz-file");
  if (tipos.length === 1 && String(tipos[0]).toLowerCase() === "files") return { substituir: false };
  let html = "";
  try {
    html = dt.getData("text/html") || "";
  } catch {
    html = "";
  }
  const Parser = Analisador ?? globalThis.DOMParser;
  if (!html || typeof Parser === "undefined") return false;
  try {
    const corpo = new Parser().parseFromString(html, "text/html").body;
    const imagens = corpo ? corpo.getElementsByTagName("img") : [];
    if (imagens.length !== 1) return false;
    if ((corpo.textContent ?? "").replace(INVISIVEIS, "") !== "") return false;
    if (corpo.querySelector(ESTRUTURAS)) return false;
    const src = imagens[0]?.getAttribute("src") ?? "";
    if (/^((https?:)?\/\/|blob:)/i.test(src)) return { substituir: src };
    if (/^file:/i.test(src) && !temPastetools) return { substituir: false };
  } catch {
    // HTML ilegivel: segue com o editor
  }
  return false;
}

/** O que a colagem usa do CK4 cru (`CKEDITOR.editor` e `CKEDITOR.dom.element`). */
interface Ck4Elemento {
  $: HTMLElement;
}
interface Ck4Colagem {
  document?: { createElement(tag: string, def: { attributes: Record<string, string> }): Ck4Elemento };
  editable?(): { on(evento: string, fn: (evt: EventoCk4) => void, escopo: unknown, dados: unknown): void } | null;
  addFeature?(def: { allowedContent: string }): void;
  on?(evento: string, fn: (evt: EventoCk4) => void, escopo?: unknown, dados?: unknown, prioridade?: number): void;
  insertElement(el: Ck4Elemento): void;
  getSelection(): { getStartElement(): Ck4Elemento | null } | null;
}
interface EventoCk4 {
  data: {
    $?: { clipboardData?: DataTransfer | null };
    method?: string;
    dataValue?: string;
    dataTransfer?: {
      isFileTransfer?(): boolean;
      getFilesCount?(): number;
      getFile?(i: number): { type?: string } | null;
    };
  };
  listenerData?: { editor?: Ck4Colagem };
  cancel(): void;
  removeListener(): void;
}

/** Intervalo (ms) antes de inserir: o CK4 insere na primeira posicao do cursor se for na hora (bug do `insertElement`). */
const ATRASO_INSERCAO_MS = 10;

/** Remove do paragrafo da base64 a `<img>` colada pelo CK com esse `src`. Devolve se removeu alguma. */
function removerImagemSubstituida(editor: Ck4Colagem, elemento: Ck4Elemento, substituir: string): boolean {
  let p = elemento.$.closest("p");
  if (!p) p = editor.getSelection()?.getStartElement()?.$.closest("p") ?? null;
  if (!p) return false;
  const alvos = Array.from(p.querySelectorAll("img")).filter(
    (img) =>
      !img.classList.contains("img-base64") &&
      (img.getAttribute("src") === substituir || img.getAttribute("data-cke-saved-src") === substituir),
  );
  for (const img of alvos) img.remove();
  return alvos.length > 0;
}

/**
 * Le a imagem (item do clipboard ou do arrasto) e a insere como `<img class="img-base64">`, comprimida se a qualidade
 * configurada for maior que 0. `substituir`: so na colagem de "Copiar imagem" de um site, o `src` da imagem hospedada fora
 * que o CK colou junto e que a base64 substitui (no arrasto e no arquivo de imagem nao ha o que trocar: uma remocao geral
 * de `<img>` http do paragrafo apagaria imagem que ja estava la).
 */
export function lerImagemComoBase64(
  c: Contexto,
  item: { getAsFile?(): File | null } | null,
  editor: Editor,
  substituir: string | false = false,
): void {
  if (!item || typeof item.getAsFile !== "function") return;
  const arquivo = item.getAsFile();
  if (!arquivo) return;
  const ed = editor as unknown as Ck4Colagem;
  const Leitor = (c.win as unknown as { FileReader: typeof FileReader }).FileReader;
  const leitor = new Leitor();
  leitor.onload = () => {
    const elemento = ed.document?.createElement("img", { attributes: { src: String(leitor.result ?? ""), class: "img-base64" } });
    if (!elemento) return;
    if (qualidadeConfigurada(c.win) > 0)
      (c.comprimirImagem ?? comprimirImagem)(elemento.$ as HTMLImageElement, elemento.$ as HTMLImageElement);
    c.win.setTimeout(() => {
      ed.insertElement(elemento);
      if (!substituir) return;
      if (removerImagemSubstituida(ed, elemento, substituir) || typeof ed.on !== "function") return;
      // A <img> do CK ainda nao entrou: na primeira colagem da pagina o pastefromword do SEI 4.1 cancela o paste, carrega os
      // filtros pela rede e cola de novo. A troca fica para o afterPaste dessa colagem.
      ed.on("afterPaste", (evt) => {
        evt.removeListener();
        removerImagemSubstituida(ed, elemento, substituir);
      });
    }, ATRASO_INSERCAO_MS);
  };
  leitor.readAsDataURL(arquivo);
}

/** `paste` do editavel: com arquivo de imagem no clipboard e a regra de `imagemColada`, insere a base64. */
function aoColar(c: Contexto, evt: EventoCk4): void {
  const editor = evt.listenerData?.editor;
  const dados = evt.data.$?.clipboardData;
  if (!editor || !dados?.items) return;
  const item = Array.from(dados.items).find((i) => i.kind === "file" && /^image/.test(i.type || ""));
  if (!item) return;
  const pastetools = !!(c.win as unknown as { CKEDITOR?: { plugins?: { pastetools?: unknown } } }).CKEDITOR?.plugins?.pastetools;
  const colada = imagemColada(dados, pastetools, (c.win as unknown as { DOMParser?: typeof DOMParser }).DOMParser);
  if (colada) lerImagemComoBase64(c, item, editor as unknown as Editor, colada.substituir);
}

/**
 * O CKEditor 4.17 (SEI 4.1 e CK4 do SEI 5) ja insere sozinho, sem compressao, o arquivo de imagem colado (clipboard so com
 * "Files"). Como `aoColar` insere a imagem (comprimida conforme `qualidadeimagens`), a insercao nativa e cancelada para nao
 * duplicar. Prioridade 0: antes do listener nativo (prioridade 1). No CK 4.5 (SEI 3.x) o `dataTransfer` nao tem
 * `isFileTransfer` e nada muda.
 */
function cancelarImagemColadaNativa(evt: EventoCk4): void {
  const dados = evt.data;
  if (dados?.method !== "paste" || dados.dataValue || !dados.dataTransfer) return;
  const dt = dados.dataTransfer;
  if (typeof dt.isFileTransfer !== "function" || !dt.isFileTransfer() || typeof dt.getFilesCount !== "function") return;
  for (let i = 0; i < dt.getFilesCount(); i++) {
    const arquivo = dt.getFile?.(i);
    if (arquivo && /^image/.test(arquivo.type || "")) {
      evt.cancel();
      return;
    }
  }
}

const ligadasCk4 = new WeakSet<object>();

/**
 * Uma vez por instancia. O listener de `paste` fica no editavel, que `setData` e o modo Codigo-Fonte recriam: o `contentDom`
 * liga de novo no editavel novo.
 */
export function ligarColagemCk4(c: Contexto, editor: Editor): void {
  if (!editor || ligadasCk4.has(editor)) return;
  ligadasCk4.add(editor);
  const ed = editor as unknown as Ck4Colagem;
  ed.addFeature?.({ allowedContent: "img[alt,id,!src]{width,height};" });
  const ligar = () => {
    const alvo = ed.editable?.();
    alvo?.on("paste", (evt) => aoColar(c, evt), null, { editor: ed });
  };
  if (typeof ed.on === "function") {
    ed.on("contentDom", ligar);
    ed.on("paste", cancelarImagemColadaNativa, null, null, 0);
  }
  ligar();
}

/** O que a colagem usa do CK5 cru. */
interface Ck5Colagem {
  editing?: {
    view: {
      document: {
        on(evento: string, fn: (evt: { stop(): void }, dados: DadosCk5) => void, opcoes: { priority: string }): void;
      };
    };
  };
  commands?: { get(nome: string): unknown };
  isReadOnly?: boolean;
  execute(comando: string, args?: unknown): void;
}
interface DadosCk5 {
  method?: string;
  dataTransfer?: { _native?: DadosColados; files?: ArrayLike<File> } & Partial<DadosColados>;
}

const ligadasCk5 = new WeakSet<object>();

/**
 * CK5 (SEI 5): "Copiar imagem" de um site, do WhatsApp Web ou do Teams traz o HTML de uma unica `<img>` hospedada fora (http ou
 * `blob:`) e o arquivo da imagem; o SEI 5 recusa a imagem referenciada ("Nao sao permitidas imagens referenciadas") e nada
 * entrava. Com o arquivo junto, cola o arquivo pelo upload do proprio editor (base64), sem o endereco externo. Mesma regra do
 * CK4 (`imagemColada`): HTML com texto ou tabela (Excel, Word) segue com o editor, sem a imagem, e a imagem pura (so "Files")
 * ja vira base64 no upload nativo.
 */
export function ligarColagemCk5(c: Contexto, editor: Editor): void {
  const ed = editor as unknown as Ck5Colagem | null;
  if (!ed?.editing || ligadasCk5.has(ed)) return;
  ligadasCk5.add(ed);
  ed.editing.view.document.on(
    "clipboardInput",
    (evt, dados) => {
      const dt = dados?.dataTransfer;
      if (!dt || (dados.method && dados.method !== "paste")) return;
      if (!ed.commands?.get("uploadImage") || ed.isReadOnly) return;
      const nativo = (dt._native ?? dt) as DadosColados;
      const colada = imagemColada(nativo, false, (c.win as unknown as { DOMParser?: typeof DOMParser }).DOMParser);
      if (colada === false || !colada.substituir) return;
      const arquivos = Array.from(dt.files ?? []).filter((f) => f && /^image\//.test(f.type || ""));
      const primeiro = arquivos[0];
      if (!primeiro) return;
      evt.stop();
      ed.execute("uploadImage", { file: [primeiro] });
    },
    { priority: "high" },
  );
}
