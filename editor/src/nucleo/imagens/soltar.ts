import type { Editor } from "../../adaptador";
import type { Contexto } from "../../recursos/tipos";
import { lerImagemComoBase64 } from "./colar";

/**
 * Arrastar e soltar imagem no corpo do CK4 (o `initDropImages` do monolito): o arquivo de imagem solto vira
 * `<img class="img-base64">` (base64, comprimida conforme `qualidadeimagens`) no ponto solto.
 */

/** A parte do plugin de area de transferencia do CK4 usada aqui. */
interface Ck4Clipboard {
  dragData?: { sourceEditor?: unknown; id?: unknown } | null;
  dataTransfer?: new (nativo: DataTransfer | null) => { id?: unknown };
  getRangeAtDropPosition?(evt: { data: unknown }, editor: unknown): { select(): void } | null;
}
type Ck4Global = { CKEDITOR?: { plugins?: { clipboard?: Ck4Clipboard }; dom?: { event?: new (nativo: Event) => unknown } } };

/**
 * Arrasto que comecou num editor CK (mover uma imagem do proprio documento): quem trata e o CK. O Chrome pode anexar o
 * arquivo da imagem arrastada, e sem esta checagem o SEI Pro inseria uma copia e o original ficava. O CK marca o arrasto no
 * `dragstart` (`clipboard.dragData`, com o id gravado no `dataTransfer`), no 4.5 e no 4.17.
 */
function arrastoInternoDoCk(c: Contexto, ev: DragEvent): boolean {
  try {
    const clip = (c.win as unknown as Ck4Global).CKEDITOR?.plugins?.clipboard;
    if (!clip?.dragData?.sourceEditor || typeof clip.dataTransfer !== "function") return false;
    const dt = new clip.dataTransfer(ev.dataTransfer);
    return !!dt.id && dt.id === clip.dragData.id;
  } catch {
    return false;
  }
}

const corposLigados = new WeakSet<object>();

/**
 * Liga o arrasto de imagem no corpo (documento do iframe) da secao editavel, uma vez por corpo. So com `editarimagens`
 * ligada. `preventDefault` evita que o CK 4.17 insira a mesma imagem de novo, sem compressao; a imagem entra onde foi solta
 * (como o drop nativo), e nao onde estava o cursor.
 */
export function ligarSoltarCk4(c: Contexto, docIframe: Document, editor: Editor): void {
  if (!c.checkOpcao("editarimagens")) return;
  const corpo = docIframe.body;
  if (!corpo || corposLigados.has(corpo)) return;
  corposLigados.add(corpo);
  const aoSoltar = (ev: Event) => {
    const soltar = ev as DragEvent;
    const itens = soltar.dataTransfer?.items;
    if (typeof itens === "undefined" || arrastoInternoDoCk(c, soltar)) return;
    const imagens = Array.from(itens).filter((i) => i.type.includes("image"));
    if (!imagens.length) return;
    soltar.preventDefault();
    try {
      const w = c.win as unknown as Ck4Global;
      const Evento = w.CKEDITOR?.dom?.event;
      const clip = w.CKEDITOR?.plugins?.clipboard;
      if (Evento && clip?.getRangeAtDropPosition) clip.getRangeAtDropPosition({ data: new Evento(soltar) }, editor)?.select();
    } catch {
      // sem o ponto solto, a imagem entra onde esta o cursor
    }
    for (const imagem of imagens) lerImagemComoBase64(c, imagem, editor);
  };
  corpo.addEventListener("drop", aoSoltar);
  corpo.addEventListener("dragdrop", aoSoltar);
}
