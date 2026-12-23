const ERRO = "[!Erro ao converter a imagem!]";
/** Recorte que o Google poe na imagem e no `<span>` que a envolve. */
const RECORTE = ["overflow", "display", "transform", "margin-top", "margin-left"];
/** So o que e de fora: um endereco relativo viraria pedido ao SEI com a sessao da pessoa. */
const REMOTA = /^(https?:|data:image\/)/i;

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
    .filter((d) => d.trim() && !RECORTE.includes((d.split(":")[0] ?? "").trim().toLowerCase()));
  if (fica.length) img.setAttribute("style", fica.join(";"));
  else img.removeAttribute("style");
}

/**
 * Troca as imagens do documento inerte por data URI (o SEI nao deve depender de imagem hospedada fora). Uma tentativa por
 * imagem; a que falha, a de tipo fora de `permitidas` (o `arrImgPermitida` da pagina; ausente = sem restricao) e todas, se
 * a lista vier vazia, viram o aviso no lugar.
 */
export async function imagensParaDataUri(
  doc: Document,
  carregar: (src: string) => Promise<string>,
  permitidas?: string[],
  prazo = 15000,
): Promise<void> {
  await Promise.all(
    Array.from(doc.querySelectorAll("img"), async (img) => {
      const src = img.getAttribute("src") ?? "";
      try {
        if (permitidas?.length === 0 || !REMOTA.test(src)) throw new Error("imagem recusada");
        const dados = await comPrazo(carregar(src), prazo);
        const tipo = /^data:image\/([^;,]+);/i.exec(dados)?.[1]?.toLowerCase();
        if (!tipo || (permitidas && !permitidas.includes(tipo))) throw new Error("tipo de imagem nao permitido");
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
