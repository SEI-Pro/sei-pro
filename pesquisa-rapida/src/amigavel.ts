/**
 * Abrir um endereço amigável (`<instalação>/#<protocolo>[@<número SEI>]`, o que a opção `urlamigavel` do processo põe
 * na barra): o SEI não o entende, então a tela que tem a pesquisa rápida nativa pesquisa o número do documento (ou o
 * protocolo) e leva ao processo. Vale com a opção ligada ou não: quem recebe o endereço pode não usá-la (a ajuda,
 * `pages/URLAMIGAVEL.md`, promete).
 *
 * Porte de `observeUrlPage` (sei-pro-all.js), que fazia um POST por fora com o termo e, achado o processo, navegava
 * para a resposta: eram duas requisições. Aqui é só a do usuário: o formulário nativo, enviado uma vez.
 */

/** O critério do legado: hash com `/` (protocolo) ou `@` (documento). Pedidos do próprio SEI Pro (`#&acao_pro=...`) não contam. */
function termoDoHash(hash: string): string | null {
  let h = hash.replace(/^#/, '');
  try {
    h = decodeURIComponent(h);
  } catch {
    // hash com `%` solto: fica como veio
  }
  h = h.trim();
  if (!h || (!h.includes('/') && !h.includes('@'))) return null;
  if (/[&=?]/.test(h)) return null;
  const i = h.indexOf('@');
  if (i < 0) return h;
  const numero = h.slice(i + 1).trim();
  return numero || h.slice(0, i).trim() || null;
}

/**
 * Com hash `#<protocolo>[@<número>]`, põe o número do documento (ou o protocolo) em `#txtPesquisaRapida` e envia o
 * formulário nativo `#frmProtocoloPesquisaRapida` uma vez. O hash sai antes, para o Voltar não repetir a pesquisa.
 * Devolve true se enviou.
 */
export function abrirEnderecoAmigavel(doc: Document, hash: string): boolean {
  const termo = termoDoHash(hash);
  if (!termo) return false;
  const form = doc.getElementById('frmProtocoloPesquisaRapida') as HTMLFormElement | null;
  const campo = doc.getElementById('txtPesquisaRapida') as HTMLInputElement | null;
  if (!form || !campo) return false;
  // Na própria tela do processo o hash é o que a URL amigável acabou de pôr (`processo/src/pagina/urlAmigavel.ts`):
  // pesquisá-lo de novo recarregaria a tela.
  if (doc.getElementById('ifrArvore')) return false;
  const janela = doc.defaultView;
  if (janela) janela.history.replaceState(janela.history.state, '', `${janela.location.pathname}${janela.location.search}`);
  campo.value = termo;
  if (typeof form.requestSubmit === 'function') form.requestSubmit();
  else form.submit();
  return true;
}
