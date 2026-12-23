/**
 * O processo do documento aberto e sigiloso? (o `checkProcessoSigiloso` do `sei-functions-pro.js`). Duas vias: um `<script>`
 * da pagina que valida o acesso (`usuario_validar_acesso`) ou a marca `sessionStorage.processo_sigiloso_<id_procedimento>`
 * que o `processo/` grava.
 */

/** O botao "Processos com Credencial de Acesso" (SEI 3 e 4) tambem passa pela validacao e nao indica sigilo de processo. */
const LISTA_DE_CREDENCIAIS = /usuario_validar_acesso[^'"]*?acao_destino=procedimento_credencial_listar/g;

function temScriptDeSigilo(doc: Document): boolean {
  return Array.from(doc.querySelectorAll("script:not([src])")).some((s) =>
    (s.textContent ?? "").replace(LISTA_DE_CREDENCIAIS, "").includes("usuario_validar_acesso"),
  );
}

function marcadoNaSessao(win: Window): boolean {
  try {
    const id = new URL(win.location.href).searchParams.get("id_procedimento");
    if (id === null) return false;
    const v = win.sessionStorage.getItem(`processo_sigiloso_${id}`);
    // o legado fazia `JSON.parse(v) !== null`; um valor ilegivel bloqueia por cautela
    return v !== null && v !== "null";
  } catch {
    return false;
  }
}

export function processoSigiloso(html: Document | string, win: Window): boolean {
  const doc =
    typeof html === "string"
      ? new (win as unknown as { DOMParser: typeof DOMParser }).DOMParser().parseFromString(html, "text/html")
      : html;
  return temScriptDeSigilo(doc) || marcadoNaSessao(win);
}
