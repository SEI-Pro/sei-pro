/**
 * Ultimo passo antes de HTML externo (Google, arquivo do computador) entrar no documento: o DOMPurify, sem o que executa
 * (scripts, `on*`, `javascript:`), sem quadros e formularios, e sem os atributos que o SEI Pro e o CKEditor 4 obedecem
 * (`data-spro-*`, `data-seipro-dica`, `data-cke-*`, que o CK4 volta a transformar no que estiver guardado ali).
 */
import createDOMPurify from "dompurify";
import { urlExterna } from "./recurso";

const PROIBIDAS = [
  "script",
  "style",
  "iframe",
  "object",
  "embed",
  "form",
  "input",
  "button",
  "select",
  "textarea",
  "link",
  "meta",
  "base",
  "video",
  "audio",
  "source",
  "track",
];
const ATRIBUTOS_DE_COMANDO = /^data-(spro-|seipro-dica$|cke-)/i;
/** Declaracao de `style` que sai: busca um recurso (ou esconde a busca com escape), ou tem prefixo de navegador, que o SEI recusa. */
const ESTILO_PROIBIDO = /url\(|image-set\(|image\(|\\|^\s*-/i;
const SEM_IMAGEM = "[!Imagem não importada]";

/** `<img>` sem endereco quebra o Salvar do SEI em silencio: no lugar entra o aviso, que a pessoa ve. */
function avisarImagem(img: Element): void {
  const fora = img.ownerDocument.createElement("span");
  fora.setAttribute("style", "color:#FF0000;");
  const dentro = img.ownerDocument.createElement("span");
  dentro.setAttribute("style", "background-color:#FFFF00;");
  dentro.textContent = SEM_IMAGEM;
  fora.append(dentro);
  img.replaceWith(fora);
}

function limparEstilo(el: Element): void {
  const atual = el.getAttribute("style") ?? "";
  // o ";" dentro de aspas ou parenteses nao separa: senao sobra meia declaracao, com aspas abertas
  const partes = (atual.match(/(?:"[^"]*"|'[^']*'|\([^)]*\)|[^;])+/g) ?? []).filter((d) => d.trim());
  const ficam = partes.filter((d) => !ESTILO_PROIBIDO.test(d));
  if (ficam.length === partes.length) return;
  if (ficam.length) el.setAttribute("style", `${ficam.map((d) => d.trim()).join(";")};`);
  else el.removeAttribute("style");
}

/** Sem um DOM em que o DOMPurify funcione, devolve "" (ele devolveria a entrada como veio). */
export function sanitizarImportado(html: string, win: Window = window): string {
  const purify = createDOMPurify(win as unknown as Parameters<typeof createDOMPurify>[0]);
  if (!purify.isSupported) return "";
  purify.addHook("uponSanitizeAttribute", (_no, dado) => {
    if (ATRIBUTOS_DE_COMANDO.test(dado.attrName)) dado.keepAttr = false;
  });
  purify.addHook("afterSanitizeAttributes", (no) => {
    no.removeAttribute("srcset");
    no.removeAttribute("ping");
    for (const nome of ["src", "poster", "background"]) {
      const valor = no.getAttribute(nome);
      if (valor !== null && !urlExterna(valor, win.location?.hostname)) no.removeAttribute(nome);
    }
    if (no.getAttribute("target") && !no.getAttribute("rel")) no.setAttribute("rel", "noreferrer");
  });
  const opcoes = { USE_PROFILES: { html: true }, FORBID_TAGS: PROIBIDAS, ADD_ATTR: ["target"], RETURN_DOM: true as const };
  const corpo = purify.sanitize(html, opcoes) as Element;
  for (const img of corpo.querySelectorAll("img:not([src])")) avisarImagem(img);
  for (const el of corpo.querySelectorAll("[style]")) limparEstilo(el);
  return corpo.innerHTML;
}
