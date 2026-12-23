/**
 * Ultimo passo antes de HTML externo (Google, arquivo do computador) entrar no documento: o DOMPurify, sem o que executa
 * (scripts, `on*`, `javascript:`), sem quadros e formularios, e sem os atributos que o SEI Pro e o CKEditor 4 obedecem
 * (`data-spro-*`, `data-seipro-dica`, `data-cke-*`, que o CK4 volta a transformar no que estiver guardado ali).
 */
import createDOMPurify from "dompurify";

const PROIBIDAS = ["script", "style", "iframe", "object", "embed", "form", "input", "button", "select", "textarea", "link", "meta", "base"];
const ATRIBUTOS_DE_COMANDO = /^data-(spro-|seipro-dica$|cke-)/i;
/** O que o navegador busca sozinho: so de fora (https) ou embutido (data, o caso do .docx). Relativo iria ao SEI. */
const RECURSO_PERMITIDO = /^(data:|https:)/i;

/** Sem um DOM em que o DOMPurify funcione, devolve "" (ele devolveria a entrada como veio). */
export function sanitizarImportado(html: string, win: Window = window): string {
  const purify = createDOMPurify(win as unknown as Parameters<typeof createDOMPurify>[0]);
  if (!purify.isSupported) return "";
  purify.addHook("uponSanitizeAttribute", (_no, dado) => {
    if (ATRIBUTOS_DE_COMANDO.test(dado.attrName)) dado.keepAttr = false;
  });
  purify.addHook("afterSanitizeAttributes", (no) => {
    no.removeAttribute("srcset");
    for (const nome of ["src", "poster", "background"]) {
      const valor = no.getAttribute(nome);
      if (valor !== null && !RECURSO_PERMITIDO.test(valor.trim())) no.removeAttribute(nome);
    }
    if (no.getAttribute("target") && !no.getAttribute("rel")) no.setAttribute("rel", "noreferrer");
  });
  return purify.sanitize(html, { USE_PROFILES: { html: true }, FORBID_TAGS: PROIBIDAS, ADD_ATTR: ["target"] });
}
