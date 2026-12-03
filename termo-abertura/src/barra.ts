/**
 * Botão do documento de abertura na barra de ações do processo (`#divArvoreAcoes`), logo depois do "Incluir
 * Documento" do SEI. A barra fica num iframe da mesma origem: no SEI 4.1+ em `#ifrConteudoVisualizacao`, antes
 * em `#ifrVisualizacao`. O script roda só na janela de topo e alcança a barra pelo `contentDocument`.
 *
 * O ícone é o do próprio "Incluir Documento" (mesmo tamanho e mesmas cores em qualquer tema do SEI) com um selo
 * "1", de "primeiro documento". Só aparece na barra do PROCESSO com o "Incluir Documento" (processo aberto na
 * unidade): a barra de um documento não tem esse link.
 */

export const MARCA_BOTAO = 'data-spro-doc-abertura';
const INCLUIR = 'a[href*="acao=documento_escolher_tipo"]';

/** Instala o botão (uma vez) na barra; devolve se ele está lá. */
export function instalarBotao(barra: Element, titulo: string, aoClicar: () => Promise<void>): boolean {
  if (barra.querySelector(`[${MARCA_BOTAO}]`)) return true;
  const incluir = barra.querySelector<HTMLAnchorElement>(INCLUIR);
  if (!incluir) return false;
  const doc = barra.ownerDocument;
  const botao = doc.createElement('a');
  botao.href = '#';
  botao.setAttribute(MARCA_BOTAO, '');
  botao.setAttribute('role', 'button');
  botao.setAttribute('title', titulo);
  botao.setAttribute('aria-label', titulo);
  const tab = incluir.getAttribute('tabindex');
  if (tab) botao.setAttribute('tabindex', tab);

  const caixa = doc.createElement('span');
  caixa.style.cssText = 'position:relative;display:inline-block;line-height:0;';
  const icone = incluir.firstElementChild?.cloneNode(true) as Element | undefined;
  if (icone) {
    icone.removeAttribute('id');
    icone.setAttribute('alt', '');
    icone.removeAttribute('title');
    caixa.append(icone);
  } else caixa.textContent = '1';
  const selo = doc.createElement('span');
  selo.textContent = '1';
  selo.setAttribute('aria-hidden', 'true');
  selo.style.cssText =
    'position:absolute;right:-3px;bottom:-3px;min-width:12px;height:12px;padding:0 2px;border-radius:6px;background:#1f6e43;color:#fff;font:bold 9px/12px Arial,sans-serif;text-align:center;box-shadow:0 0 0 1px #fff;pointer-events:none;';
  caixa.append(selo);
  botao.append(caixa);

  let ocupado = false;
  botao.addEventListener('click', (ev) => {
    ev.preventDefault();
    if (ocupado) return;
    ocupado = true;
    botao.style.opacity = '0.4';
    botao.style.cursor = 'wait';
    void aoClicar().finally(() => {
      ocupado = false;
      botao.style.opacity = '';
      botao.style.cursor = '';
    });
  });
  incluir.after(botao);
  return true;
}

const IFRAMES = ['ifrConteudoVisualizacao', 'ifrVisualizacao'];

/**
 * Procura a barra nos iframes do processo a cada carga e a cada mudança dela (o SEI a redesenha ao clicar
 * noutro nó da árvore) e chama `montar`.
 */
export function vigiarBarra(topo: Document, montar: (barra: Element) => void): void {
  const vigiadas = new WeakSet<Element>();
  const tentar = () => {
    for (const id of IFRAMES) {
      const ifr = topo.getElementById(id) as HTMLIFrameElement | null;
      let doc: Document | null = null;
      try {
        doc = ifr?.contentDocument ?? null;
      } catch {
        doc = null;
      }
      const barra = doc?.getElementById('divArvoreAcoes');
      if (!barra) continue;
      montar(barra);
      if (vigiadas.has(barra)) continue;
      vigiadas.add(barra);
      new (doc?.defaultView?.MutationObserver ?? MutationObserver)(() => montar(barra)).observe(barra, { childList: true });
    }
  };
  for (const id of IFRAMES) topo.getElementById(id)?.addEventListener('load', tentar);
  tentar();
}
