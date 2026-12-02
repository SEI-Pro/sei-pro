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

/**
 * A marca so vale como PRIMEIRA `<meta>` filha de `<head>` (o modulo a insere logo apos `<head>`, antes da
 * `<meta charset>` do SEI): um documento de usuario exibido num quadro, com uma meta igual em outro ponto, nao
 * desliga a extensao. Nao exige ser o 1o elemento: a copia do modulo poe `<style>`/`<link>` no inicio do `<head>`
 * (insertStyle 'prepend' do sei-pro-arvore.js) antes de as entradas em document_idle da extensao decidirem.
 */
function marcaNoInicioDoHead(doc: Document): boolean {
  const meta = doc.head?.querySelector(":scope > meta");
  return !!meta && meta.getAttribute("name") === "seipro-modulo";
}

/**
 * true se esta copia e a do modulo (mundo da pagina, `window.SEIPRO_MODULO` definido). No modo modulo nao ha
 * service worker (fase 1): o que depende dele (paineis embutidos com porta ao background) nao deve ser montado.
 * Na extensao (mundo isolado) e sempre false.
 */
export function emModoModulo(win: Window | null | undefined): boolean {
  return !!win && typeof (win as Window & { SEIPRO_MODULO?: unknown }).SEIPRO_MODULO !== "undefined";
}

/** true se a pagina traz a marca do modulo e esta copia e a da extensao (mundo isolado). */
export function extensaoDeveCeder(doc: Document, win: Window): boolean {
  if (!marcaNoInicioDoHead(doc)) return false;
  return (win as Window & { SEIPRO_MODULO?: unknown }).SEIPRO_MODULO === undefined;
}

/**
 * Para pontos de entrada em `run_at: document_start`, quando o `<head>` ainda
 * pode estar vazio. Resolve assim que o 1o elemento de `<head>` existir (a meta
 * do modulo, quando houver, e sempre o primeiro) ou, no limite, no
 * `DOMContentLoaded`. Se o documento ja nao esta em `loading`, resolve na hora.
 * `true` = ceder.
 *
 * Custo sem o modulo (uso normal da extensao): a decisao sai assim que o
 * primeiro filho de `<head>` for analisado pelo navegador, ou na hora se ele ja
 * existir; o atraso em relacao a iniciar de imediato e so ate esse ponto.
 * O observador e sempre desligado.
 */
export function aguardarDecisaoModulo(doc: Document, win: Window): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    const pronto = (): boolean => !!doc.head?.firstElementChild;
    // Documento ja analisado (ou injecao tardia): nada a esperar, e nunca fica observador pendurado.
    if (doc.readyState !== "loading" || pronto()) {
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

/**
 * Insere um `<style>`/`<link>` na MESMA posicao em que, em `document_start`, ele ficava antes de a decisao do
 * modulo adiar a partida: como filho de `<html>` logo ANTES de `<head>` (portanto antes de todas as folhas do SEI,
 * que ganham os empates da cascata). Sem `<head>` ainda, vai para o fim de `<html>` (o parser depois cria o `<head>` apos ele).
 */
export function inserirAntesDoHead(doc: Document, el: Element): void {
  const raiz = doc.documentElement;
  const head = doc.head;
  if (head && head.parentNode === raiz) raiz.insertBefore(el, head);
  else (head ?? raiz).appendChild(el);
}
