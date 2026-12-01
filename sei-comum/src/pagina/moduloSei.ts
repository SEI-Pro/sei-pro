/**
 * Convivencia da extensao com o modulo SEI Pro (instalado no servidor do SEI).
 *
 * O modulo insere, como PRIMEIRO filho de `<head>`, `<meta name="seipro-modulo">`
 * e um script que define `window.SEIPRO_MODULO`, e depois carrega os mesmos
 * pacotes da extensao como scripts comuns da pagina. Quando os dois existem, a
 * extensao cede.
 *
 * A distincao vem dos mundos de execucao: a copia do modulo roda no mundo da
 * pagina, onde `window.SEIPRO_MODULO` existe; a copia da extensao roda no mundo
 * isolado, onde as variaveis da pagina sao invisiveis mas o DOM (a meta) e
 * visivel. Logo, "meta presente e SEIPRO_MODULO indefinido" = "sou a extensao
 * e devo ceder".
 */

const SELETOR_META = 'meta[name="seipro-modulo"]';

/** true se a pagina traz a marca do modulo e esta copia e a da extensao (mundo isolado). */
export function extensaoDeveCeder(doc: Document, win: Window): boolean {
  if (!doc.querySelector(SELETOR_META)) return false;
  return (win as Window & { SEIPRO_MODULO?: unknown }).SEIPRO_MODULO === undefined;
}

/**
 * Para pontos de entrada em `run_at: document_start`, quando o `<head>` ainda
 * pode estar vazio. Resolve assim que o 1o elemento de `<head>` existir (a meta
 * do modulo, quando houver, e sempre o primeiro) ou, no limite, no
 * `DOMContentLoaded`. `true` = ceder.
 *
 * Custo sem o modulo (uso normal da extensao): a decisao sai assim que o
 * primeiro filho de `<head>` for analisado pelo navegador, ou na hora se ele ja
 * existir; o atraso em relacao a iniciar de imediato e so ate esse ponto.
 * O observador e sempre desligado.
 */
export function aguardarDecisaoModulo(doc: Document, win: Window): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    const pronto = (): boolean => !!doc.head?.firstElementChild;
    if (pronto()) {
      resolve(extensaoDeveCeder(doc, win));
      return;
    }
    let observador: MutationObserver | null = null;
    const concluir = (): void => {
      observador?.disconnect();
      observador = null;
      doc.removeEventListener("DOMContentLoaded", concluir);
      resolve(extensaoDeveCeder(doc, win));
    };
    const Observador = (win as unknown as { MutationObserver?: typeof MutationObserver }).MutationObserver;
    if (Observador && doc.documentElement) {
      observador = new Observador(() => {
        if (pronto()) concluir();
      });
      observador.observe(doc.documentElement, { childList: true, subtree: true });
    }
    doc.addEventListener("DOMContentLoaded", concluir);
  });
}
