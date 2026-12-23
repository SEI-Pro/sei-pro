/**
 * Dicas dos botoes (`data-seipro-dica`) pelo tooltip do proprio SEI, sem o despachante do `sei-functions-pro.js`
 * (que escuta `data-spro-tip`: o atributo proprio evita a dica em dobro).
 *
 * O `infraTooltipMostrar` interpreta HTML, e no CK5 o conteudo do documento mora neste mesmo `document`: a dica vai
 * sempre como texto (escapada) e o que esta dentro de area editavel e ignorado.
 */
import { escaparHtml } from "../util/html";

const ligados = new WeakSet<Document>();

/** Conteudo do documento. O `contenteditable="false"` FORA do editavel (cartao de revisao) continua com dica. */
const EDITAVEL = '[contenteditable]:not([contenteditable="false"]), .ck-editor__editable';

interface JanelaSei {
  infraTooltipMostrar?: (texto: string) => void;
  infraTooltipOcultar?: () => void;
}

/** Uma delegacao por documento: cobre tambem o que for inserido depois. */
export function ligarDicas(doc: Document): void {
  if (ligados.has(doc)) return;
  ligados.add(doc);
  const tratar = (evento: Event, fn: (win: JanelaSei, texto: string) => void) => {
    const alvo = (evento.target as Element | null)?.closest?.("[data-seipro-dica]");
    if (!alvo || alvo.closest(EDITAVEL)) return;
    try {
      fn((doc.defaultView ?? {}) as unknown as JanelaSei, escaparHtml(alvo.getAttribute("data-seipro-dica") ?? ""));
    } catch {
      /* a dica nunca atrapalha o clique */
    }
  };
  doc.addEventListener("mouseover", (e) => tratar(e, (w, texto) => w.infraTooltipMostrar?.(texto)));
  doc.addEventListener("mouseout", (e) => tratar(e, (w) => w.infraTooltipOcultar?.()));
}
