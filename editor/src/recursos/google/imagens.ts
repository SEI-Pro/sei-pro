import { urlExterna } from "../../util/recurso";

const ERRO = "[!Erro ao converter a imagem!]";
/** Recorte que o Google poe na imagem e no `<span>` que a envolve. */
const RECORTE = ["overflow", "display", "transform", "margin-top", "margin-left"];

function comPrazo<T>(promessa: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const prazo = setTimeout(() => reject(new Error("imagem sem resposta")), ms);
    promessa.then(resolve, reject).finally(() => clearTimeout(prazo));
  });
}

function aviso(doc: Document): HTMLElement {
  const fora = doc.createElement("span");
  fora.setAttribute("style", "color:#FF0000;");
  const dentro = doc.createElement("span");
  dentro.setAttribute("style", "background-color:#FFFF00;");
  dentro.textContent = ERRO;
  fora.appendChild(dentro);
  return fora;
}

/** `style` sem as propriedades do recorte (por texto: serve no documento inerte, com ou sem CSSOM). */
function semRecorte(img: Element): void {
  const fica = (img.getAttribute("style") ?? "")
    .split(";")
    // com os prefixados (`-webkit-transform`): o SEI recusa o documento inteiro ao salvar
    .filter(
      (d) =>
        d.trim() &&
        !RECORTE.includes(
          (d.split(":")[0] ?? "")
            .trim()
            .toLowerCase()
            .replace(/^-(webkit|moz|ms|o)-/, ""),
        ),
    );
  if (fica.length) img.setAttribute("style", fica.join(";"));
  else img.removeAttribute("style");
}

/**
 * Troca as imagens do documento inerte por data URI (o SEI nao deve depender de imagem hospedada fora). Uma tentativa por
 * imagem; a que falha vira o aviso no lugar. A convertida fica mesmo com PNG fora do `arrImgPermitida` da pagina, como no
 * legado (quem recusa e o SEI, ao salvar).
 */
export async function imagensParaDataUri(
  doc: Document,
  carregar: (src: string) => Promise<string>,
  prazo = 15000,
  hostDoSei = "",
): Promise<void> {
  await Promise.all(
    Array.from(doc.querySelectorAll("img"), async (img) => {
      const src = img.getAttribute("src") ?? "";
      try {
        if (!urlExterna(src, hostDoSei)) throw new Error("imagem recusada");
        const dados = await comPrazo(carregar(src), prazo);
        if (!/^data:image\//i.test(dados)) throw new Error("nao e imagem");
        img.setAttribute("src", dados);
        img.removeAttribute("srcset");
        img.classList.add("img-base64");
        semRecorte(img);
        const span = img.parentElement;
        if (span?.tagName === "SPAN") {
          while (span.firstChild) span.parentNode?.insertBefore(span.firstChild, span);
          span.remove();
        }
      } catch {
        img.parentNode?.insertBefore(aviso(doc), img);
        img.remove();
      }
    }),
  );
}
