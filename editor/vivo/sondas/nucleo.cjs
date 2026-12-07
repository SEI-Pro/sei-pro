/**
 * Cenarios ao vivo do NUCLEO do editor (a barra do SEI Pro e o que o antigo monolito fazia), usados por
 * `node vivo/suite.cjs nucleo <ambiente>`. Cada cenario recebe a aba do editor e devolve [nome, passou, detalhe?].
 * Mesmos cenarios no CK4 (SP, SEI 3) e no CK5 (SEI 5); o que nao se aplica a um editor volta com `passou === null`
 * (a suite lista como "N/A", sem contar como falha) e o motivo.
 */
const path = require('node:path');
const { rodarEm } = require('../cenario.cjs');
const { trazerParaFrente } = require('../lib.cjs');

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Conteudo de teste: dois paragrafos, uma tabela, um artigo para a legistica (paragrafo que comeca com "art.", que ela
 * enumera) e um fecho. Nada e salvo (so edicao em memoria).
 */
const HTML_TESTE =
  '<p id="sproA">texto de teste do SEI Pro para os botoes da barra.</p>' +
  '<p class="Texto_Justificado" id="sproB">Segundo paragrafo com outro trecho.</p>' +
  '<table border="1" id="sproT" style="width:50%"><tbody><tr><td><p id="sproTd">celula</p></td><td><p>b1</p></td></tr></tbody></table>' +
  '<p class="Texto_Justificado" id="sproArt">art. Fica instituido o teste do SEI Pro.</p>' +
  '<p class="Texto_Justificado" id="sproC">Ultimo paragrafo.</p>';

/**
 * O que cada botao do CATALOGO faz ao receber um clique real (com uma palavra do corpo selecionada). Tipos:
 *   dialogo   abre um dialogo (dialog[open], jQuery UI ou CKEDITOR.dialog)
 *   painel    mostra um painel da barra; com `painel: 'x'`, so vale o painel cuja classe tem `x`
 *   conteudo  muda o HTML do corpo
 *   janela    abre uma janela/aba (window.open)
 *   agente    posta {__seiProAgente:"abrir"} para o topo
 *   arquivo   abre o seletor de arquivo
 *   aviso     mostra um aviso do SEI Pro
 * Uma lista aceita qualquer um dos tipos. Nao ha tipo generico de "estado" (qualquer mudanca de classe ou de storage
 * passaria com a acao quebrada): botao liga/desliga declara em `estado` os efeitos NOMEADOS que exige, TODOS:
 *   botao:on                   o proprio botao ganhou `cke_button_on`
 *   classe:+X                  a classe X entrou no <html>/<body> da pagina, no <html>/<body> do documento do editor ou
 *                              no elemento do corpo
 *   ls:+chave                  a chave entrou no localStorage
 *   dom:+marca                 o corpo ganhou mais elementos da marca (rotulo de MARCAS_NO_CORPO)
 *   fala:start                 o reconhecimento de voz recebeu `start()` (espiao no prototipo, so neste Chrome)
 * `digitar: 'x'` = depois do clique, seleciona a palavra de novo e digita a letra de verdade (teclado do CDP);
 * `soCom: { fato: [estados] }` = estados exigidos so quando o FATO, medido na pagina, vale (CONDICOES); sem ele sai
 * um item N/A com o motivo. Nunca por ambiente: o fato e lido no editor aberto.
 * `ts: 'id'` = o recurso TS que responde ao botao precisa estar no `data-seipro-editor-ts` (nao o legado).
 * `tabela: true` = o cursor vai para uma celula antes do clique; `noPainel` = o botao mora no dropdown de outro (aberto
 * antes); `classeA` = classe do 1o paragrafo de teste; `alternar` = liga/desliga (um 2o clique o devolve ao estado
 * inicial). Depois de cada botao o localStorage/sessionStorage volta a foto inicial.
 */
const ESPERADO = {
  getQuickTableButtom: { tipos: ['painel'], painel: 'divQuickTable' },
  getTablestylesButtom: { tipos: ['dialogo'], tabela: true },
  getTabelaColunasButtom: { tipos: ['dialogo'] },
  getBatchImgQualityButtom: { tipos: ['dialogo'] },
  getInsertCheckboxButtom: { tipos: ['conteudo'] },
  // pincel: a classe do CK no conteiner do corpo e o botao ligado
  getCopyStyleButtom: { estado: ['botao:on', 'classe:+cke_copyformatting_active'], alternar: true },
  getAlignLeftButtom: { tipos: ['conteudo'], noPainel: 'getAlignButtom' },
  getAlignCenterButtom: { tipos: ['conteudo'], noPainel: 'getAlignButtom' },
  getAlignRightButtom: { tipos: ['conteudo'], noPainel: 'getAlignButtom' },
  // o SEI grava paragrafo sem classe como Texto_Justificado: parte de um centralizado
  getAlignJustifyButtom: { tipos: ['conteudo'], noPainel: 'getAlignButtom', classeA: 'Texto_Centralizado' },
  getAlignButtom: { tipos: ['painel'], painel: 'divAlignText' },
  getCapLetterButtom: { tipos: ['conteudo'] },
  getFontSizeUpButtom: { tipos: ['conteudo'] },
  getFontSizeDownButtom: { tipos: ['conteudo'] },
  getLinkSeiLoteButtom: { tipos: ['dialogo', 'aviso'] },
  getPlataformAIButtom: { tipos: ['agente'] },
  importDocButtom: { tipos: ['dialogo', 'arquivo'] },
  getLinkLegisButtom: { tipos: ['dialogo'] },
  getCitacaoDocumentoButtom: { tipos: ['dialogo'] },
  getNotaRodapeButtom: { tipos: ['dialogo'] },
  // sem referencias no documento de teste: avisa
  getRefInternaButtom: { tipos: ['dialogo', 'aviso'] },
  getSumarioButtom: { tipos: ['dialogo'] },
  getDadosProcessoButtom: { tipos: ['dialogo'] },
  getTinyUrlButtom: { tipos: ['dialogo'] },
  getQrCodeButtom: { tipos: ['dialogo'] },
  getPageBreakButtom: { tipos: ['conteudo'] },
  getSessionBreakButtom: { tipos: ['conteudo'] },
  getLatexButtom: { tipos: ['dialogo'] },
  getProcessoPublicoButton: { tipos: ['dialogo'] },
  getMinutaWatermarkButton: { tipos: ['conteudo'] },
  pageImageBackgroundButtom: { tipos: ['dialogo'] },
  getMarkSigiloButton: { tipos: ['conteudo'] },
  getTarjaSigiloButton: { tipos: ['conteudo'] },
  getBoxSigiloButton: { tipos: ['dialogo'] },
  // modo revisao: liga o botao e, ao digitar sobre a palavra selecionada, marca o trecho apagado (s em fundo rosa) e o
  // digitado (u em fundo azul); onde o editor guarda classe em <span>, a marca e o span.reviewSeiPro
  getReviewButton: {
    estado: ['botao:on', 'dom:+revisao:apagado', 'dom:+revisao:inserido'],
    soCom: { classeEmSpan: ['dom:+.reviewSeiPro'] },
    digitar: 'x',
    alternar: true,
  },
  getCtrReviewButton: { tipos: ['dialogo'] },
  // modo legistica (recurso TS `legistica`): liga o botao e enumera o paragrafo "art." do texto de teste
  // (span.legis.art "Art. 1º"); o botao so existe no CK4
  getLegisButtom: { estado: ['botao:on'], soCom: { corpoEmIframe: ['dom:+.legis.art'] }, ts: 'legistica', alternar: true },
  helpLegisButtom: { tipos: ['janela'] },
  // ditado: liga o botao e chama start() no reconhecimento de voz
  getDitadoButton: { estado: ['botao:on', 'fala:start'], alternar: true },
  getCtrDitadoButton: { tipos: ['dialogo'] },
  // folha de papel: a chave do localStorage e o botao ligado
  getPaperViewButtom: { estado: ['botao:on', 'ls:+spro_editor_folha'], alternar: true },
  // Estilo Avancado: a chave do localStorage e as classes slim no <body> da pagina
  getNewStyleButton: { estado: ['ls:+seiSlim_editor', 'classe:+seiSlim'], alternar: true },
};

/** Marcas contadas no corpo a cada foto (rotulo -> seletor), para os estados `dom:+rotulo`. */
const MARCAS_NO_CORPO = {
  '.legis.art': '.legis.art',
  '.reviewSeiPro': '.reviewSeiPro',
  // cores de review.ts (cores("delete"/"add")): o que o usuario ve, com ou sem a classe
  'revisao:apagado': 'span[style*="#FFF0F5" i] > s',
  'revisao:inserido': 'span[style*="#F0F8FF" i] > u',
};

/** Fatos do editor aberto que condicionam estados (`soCom`): o motivo do N/A quando o fato nao vale. */
const CONDICOES = {
  corpoEmIframe: 'corpo fora de iframe (CK5): a legistica so enumera as secoes do CK4 (no CK5 o botao nem aparece)',
  classeEmSpan:
    'este CK5 nao guarda classe nem data-* em <span> ($text sem htmlSpan no schema: o GHS nao registra span depois do init), entao a marca fica sem .reviewSeiPro',
};

/** Na pagina: guarda (sem argumento) ou devolve (com a foto) o localStorage e o sessionStorage. */
function armazenamento(foto) {
  const ler = (st) => Object.fromEntries(Object.keys(st).map((k) => [k, st.getItem(k)]));
  const repor = (st, o) => {
    for (const k of Object.keys(st)) if (!(k in o)) st.removeItem(k);
    for (const [k, v] of Object.entries(o)) if (st.getItem(k) !== v) st.setItem(k, v);
  };
  if (!foto) return { l: ler(localStorage), s: ler(sessionStorage) };
  repor(localStorage, foto.l);
  repor(sessionStorage, foto.s);
  return null;
}

/** Na pagina: liga observadores (window.open, postMessage) uma vez. */
function instalarObservadores() {
  if (window.__sproVivo) return;
  const o = { abertos: [], msgs: [], open: window.open };
  window.__sproVivo = o;
  window.open = function (u) {
    o.abertos.push(String(u));
    return null;
  };
  window.addEventListener('message', (e) => {
    if (e.data && e.data.__seiProAgente) o.msgs.push(JSON.stringify(e.data));
  });
  // espiao no start() do reconhecimento de voz (no prototipo: pega tambem a instancia que o ditado criou no boot)
  o.fala = 0;
  const Fala = window.webkitSpeechRecognition || window.SpeechRecognition;
  if (Fala && Fala.prototype && Fala.prototype.start && !Fala.prototype.start.__sproVivo) {
    const orig = Fala.prototype.start;
    const espiao = function () {
      o.fala++;
      return orig.apply(this, arguments);
    };
    espiao.__sproVivo = true;
    Fala.prototype.start = espiao;
  }
}

/** Na pagina: tira a foto do que um clique pode mudar. `classe` = botao alvo (ja marcado com data-spro-vivo). */
function foto(marcas) {
  const S = window.__spro;
  const vis = (el) => {
    const r = el.getClientRects();
    if (!r.length) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && Number(cs.opacity) > 0;
  };
  const SEL_DIALOGO = 'dialog[open], .ui-dialog, .cke_dialog, [role=dialog]:not(.ck-balloon-panel), .swal2-popup';
  const SEL_PAINEL = '.divQuickTable, .divAlignText, .cke_panel, .ck-balloon-panel_visible, .ck-dropdown__panel_visible';
  const SEL_AVISO = '.spro-aviso, #alertaBoxPro, .alertaBoxPro, .ui-tooltip';
  const lista = (sel) =>
    [...document.querySelectorAll(sel)].filter(vis).map((d) => {
      const t = d.querySelector('.ui-dialog-title, h1, h2, .cke_dialog_title, header');
      return `${d.tagName}.${String(d.className).split(' ').slice(0, 2).join('.')}${t ? `:${(t.textContent || '').trim().slice(0, 40)}` : ''}`;
    });
  const alvo = document.querySelector('[data-spro-vivo="alvo"]');
  const corpo = S.corpo();
  const docEd = corpo.ownerDocument;
  const armazenado = (st) => {
    try {
      return Object.keys(st)
        .sort()
        .map((k) => `${k}=${String(st.getItem(k)).length}`)
        .join(';');
    } catch (_) {
      return '';
    }
  };
  const ls = `${armazenado(localStorage)}|${armazenado(sessionStorage)}`;
  return {
    dialogos: lista(SEL_DIALOGO),
    paineis: lista(SEL_PAINEL),
    avisos: lista(SEL_AVISO),
    html: S.obterHtml(),
    botao: alvo ? alvo.className.replace(/\s*ck-(on|off)\b/g, '') : '',
    botaoOn: !!alvo && alvo.classList.contains('cke_button_on'),
    // classes por lugar, sem as de foco do CK5 (mudam a cada clique)
    classes: Object.fromEntries(
      Object.entries({ pgHtml: document.documentElement, pgBody: document.body, edHtml: docEd.documentElement, edBody: docEd.body, corpo }).map(([k, el]) => [
        k,
        [...el.classList].filter((c) => !/^ck-(focused|blurred)$/.test(c)),
      ]),
    ),
    chaves: (() => {
      try {
        return Object.keys(localStorage);
      } catch (_) {
        return [];
      }
    })(),
    ls,
    marcas: Object.fromEntries(Object.entries(marcas || {}).map(([k, sel]) => [k, corpo.querySelectorAll(sel).length])),
    corpoEmIframe: !!(docEd.defaultView && docEd.defaultView.frameElement),
    ts: (document.documentElement.getAttribute('data-seipro-editor-ts') || '').split(',').filter(Boolean),
    // CK4 guarda qualquer classe; no CK5 so se o GHS tiver registrado <span> (atributo htmlSpan no texto)
    classeEmSpan: (() => {
      if (S.versao === 4) return true;
      const ed = corpo.ckeditorInstance;
      try {
        return !!ed && ed.model.schema.checkAttribute(['$root', 'paragraph', '$text'], 'htmlSpan');
      } catch (_) {
        return false;
      }
    })(),
    fala: window.__sproVivo.fala || 0,
    abertos: window.__sproVivo.abertos.length,
    msgs: window.__sproVivo.msgs.length,
  };
}

/** Na pagina: escolhe o botao visivel `classe` da barra da secao do corpo e o marca; devolve se esta desativado. */
function marcarBotao(classe) {
  const S = window.__spro;
  for (const el of document.querySelectorAll('[data-spro-vivo]')) el.removeAttribute('data-spro-vivo');
  const vis = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
  const raizes = S.versao === 4 ? [...document.querySelectorAll(`div[id="cke_${S.nome}"]`)] : [document];
  const todos = raizes.flatMap((r) => [...r.querySelectorAll(`.cke_buttonPro.${classe}`)]);
  const el = todos.find(vis) || todos[0];
  if (!el) return null;
  el.setAttribute('data-spro-vivo', 'alvo');
  const g = el.closest('.cke_iconPro.cke_toolgroup');
  return {
    visivel: vis(el),
    desativado: el.classList.contains('cke_button_disabled') || !!(g && g.classList.contains('cke_button_disabled')),
    quantos: todos.length,
  };
}

/** Na pagina: poe o conteudo de teste e devolve as coordenadas (pagina) de um ponto dentro de `sel` no corpo. */
async function prepararCorpo(html, sel) {
  const S = window.__spro;
  if (html) await S.definirHtml(html);
  const corpo = S.corpo();
  const el = corpo.querySelector(sel);
  if (!el) return null;
  el.scrollIntoView({ block: 'center' });
  let ox = 0;
  let oy = 0;
  if (S.versao === 4) {
    const fr = corpo.ownerDocument.defaultView.frameElement.getBoundingClientRect();
    ox = fr.left;
    oy = fr.top;
  }
  const r = el.getBoundingClientRect();
  return { x: ox + r.left + Math.min(20, r.width / 3), y: oy + r.top + r.height / 2 };
}

/** Fecha o que um clique abriu (dialogos, paineis) sem salvar nada. */
async function fecharTudo(p) {
  await p.keyboard.press('Escape').catch(() => {});
  await esperar(250);
  await p
    .evaluate(() => {
      for (const x of document.querySelectorAll('.ui-dialog-titlebar-close, .cke_dialog_close_button, .spro-dialogo-fechar')) if (x.getClientRects().length) x.click();
      for (const d of document.querySelectorAll('dialog[open]')) d.close();
      for (const d of document.querySelectorAll('.divQuickTable, .divAlignText')) d.style.display = 'none';
    })
    .catch(() => {});
  await esperar(250);
}

/** Classifica a diferenca entre duas fotos nos tipos de ESPERADO. */
function efeitos(antes, depois, arquivo) {
  const novos = (a, b) => b.filter((x) => !a.includes(x));
  const t = [];
  if (novos(antes.dialogos, depois.dialogos).length) t.push('dialogo');
  if (novos(antes.paineis, depois.paineis).length) t.push('painel');
  if (novos(antes.avisos, depois.avisos).length) t.push('aviso');
  if (antes.html !== depois.html) t.push('conteudo');
  // estados nomeados (para os botoes liga/desliga) e o generico "estado" so para o modo de descoberta
  const estados = [];
  if (!antes.botaoOn && depois.botaoOn) estados.push('botao:on');
  if (antes.botaoOn && !depois.botaoOn) estados.push('botao:off');
  for (const lugar of Object.keys(depois.classes)) {
    for (const c of novos(antes.classes[lugar], depois.classes[lugar])) estados.push(`classe:+${c}`);
    for (const c of novos(depois.classes[lugar], antes.classes[lugar])) estados.push(`classe:-${c}`);
  }
  for (const k of novos(antes.chaves, depois.chaves)) estados.push(`ls:+${k}`);
  for (const k of novos(depois.chaves, antes.chaves)) estados.push(`ls:-${k}`);
  for (const m of Object.keys(depois.marcas || {})) if (depois.marcas[m] > (antes.marcas[m] || 0)) estados.push(`dom:+${m}`);
  if (depois.fala > antes.fala) estados.push('fala:start');
  if (estados.length || antes.botao !== depois.botao || antes.ls !== depois.ls) t.push('estado');
  if (depois.abertos > antes.abertos) t.push('janela');
  if (depois.msgs > antes.msgs) t.push('agente');
  if (arquivo) t.push('arquivo');
  return {
    tipos: t,
    estados: [...new Set(estados)],
    paineis: novos(antes.paineis, depois.paineis),
    detalhe: [...novos(antes.dialogos, depois.dialogos), ...novos(antes.paineis, depois.paineis), ...novos(antes.avisos, depois.avisos)].join(' ; '),
  };
}

let catalogoCompilado = null;
/**
 * O CATALOGO de verdade (`src/nucleo/barra/catalogo.ts`, com as condicoes `quando` de cada botao) e a leitura de opcoes
 * do nucleo (`src/opcoes.ts`), compilados na hora pelo esbuild: a lista esperada nao se descola do codigo.
 */
function catalogo() {
  if (catalogoCompilado) return catalogoCompilado;
  const esbuild = require('esbuild');
  const r = esbuild.buildSync({
    stdin: {
      contents: 'export { CATALOGO, BOTAO_TARJA, botoesDoGrupo } from "./src/nucleo/barra/catalogo"; export { checkOpcao } from "./src/opcoes";',
      resolveDir: path.join(__dirname, '..', '..'),
      loader: 'ts',
    },
    bundle: true,
    format: 'cjs',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });
  const m = { exports: {} };
  new Function('module', 'exports', 'require', r.outputFiles[0].text)(m, m.exports, require);
  catalogoCompilado = m.exports;
  return catalogoCompilado;
}

/** Na pagina: os fatos que decidem a barra (os mesmos de `ambienteBarra`) e as ancoras nativas do CK4. */
function fatosDaBarra(classesConhecidas) {
  const S = window.__spro;
  const ck4 = S.versao === 4;
  const raizes = ck4 ? [...document.querySelectorAll(`div[id="cke_${S.nome}"]`)] : [document];
  const nativo = (k) => raizes.some((r) => !!r.querySelector(`span.cke_toolgroup .cke_button__${k}`));
  const lerLs = (k) => {
    try {
      return localStorage.getItem(k);
    } catch (_) {
      return null;
    }
  };
  const presentes = new Set();
  const estranhos = [];
  for (const r of raizes)
    for (const el of r.querySelectorAll('.cke_buttonPro')) {
      const k = [...el.classList].find((c) => classesConhecidas.includes(c));
      if (k) presentes.add(k);
      else estranhos.push(el.className.slice(0, 80));
    }
  return {
    versao: S.versao,
    temFrmEditor: !!document.querySelector('.infra-editor__editor-completo, #frmEditor'),
    ferramentasIA: typeof window.restrictConfigValue === 'function' ? !!window.restrictConfigValue('ferramentasia') : false,
    configBasePro: lerLs('configBasePro'),
    seiNovo: !!window.isNewSEI,
    estiloAvancadoEditor: !!lerLs('seiSlim_editor'),
    seiSlim: !!lerLs('seiSlim'),
    nativos: { table: nativo('table'), minuscula: nativo('minuscula'), cut: nativo('cut'), numberedlist: nativo('numberedlist'), base64image: nativo('base64image') },
    presentes: [...presentes],
    estranhos,
  };
}

/**
 * Lista esperada x barra montada. Quem entra: as condicoes `quando` do proprio catalogo, com o ambiente lido na pagina.
 * Onde entra (espelho de `montar.ts`): no CK5 todo grupo entra (ancora ausente = fim da barra), menos `antesDoRecortar`,
 * que o CK5 nunca teve; no CK4 `padrao` e `novoBloco` sempre e os outros grupos so se a ancora nativa existe (o CK 4.5 do
 * SEI 3 nao tem `base64image`, entao a caixa de selecao e a qualidade de imagens nao entram, como no legado). A tarja de
 * sigilo (`BOTAO_TARJA`) so entra nos fluxos de certidao: na barra comum e um estranho.
 */
async function barraCompleta(p) {
  const C = catalogo();
  const conhecidas = [...C.CATALOGO, C.BOTAO_TARJA].map((b) => b.classe);
  const f = await p.evaluate(fatosDaBarra, conhecidas);
  const armazem = { getItem: (k) => (k === 'configBasePro' ? f.configBasePro : null) };
  const amb = {
    versao: f.versao === 5 ? 5 : 4,
    temFrmEditor: f.temFrmEditor,
    ferramentasIA: f.ferramentasIA,
    revisao: C.checkOpcao('revisaotexto', armazem),
    ditado: C.checkOpcao('ditado', armazem),
    seiNovo: f.seiNovo,
    estiloAvancadoEditor: f.estiloAvancadoEditor,
    seiSlim: f.seiSlim,
  };
  const grupos =
    amb.versao === 5
      ? ['padrao', 'tabelas', 'antesDaLista', 'depoisDaImagem', 'depoisDasLetras', 'linkSeiLote', 'novoBloco']
      : [
          'padrao',
          'novoBloco',
          ...(f.nativos.table ? ['tabelas'] : []),
          ...(f.nativos.minuscula ? ['depoisDasLetras'] : []),
          ...(f.nativos.cut ? ['antesDoRecortar'] : []),
          ...(f.nativos.numberedlist ? ['antesDaLista'] : []),
          ...(f.nativos.base64image ? ['depoisDaImagem'] : []),
        ];
  const esperadas = grupos.flatMap((g) => C.botoesDoGrupo(g, amb).map((b) => b.classe));
  const faltam = esperadas.filter((k) => !f.presentes.includes(k));
  const sobram = f.presentes.filter((k) => !esperadas.includes(k));
  const resumo = `CK${amb.versao} ia=${amb.ferramentasIA} revisao=${amb.revisao} ditado=${amb.ditado} seiNovo=${amb.seiNovo} frm=${amb.temFrmEditor} grupos=${grupos.join(',')}`;
  return [
    [`barra: os ${esperadas.length} botoes do CATALOGO esperados neste ambiente estao na barra`, faltam.length === 0, faltam.length ? `faltam: ${faltam.join(', ')}` : resumo],
    ['barra: nenhum botao fora da lista do ambiente', !sobram.length && !f.estranhos.length, [...sobram, ...f.estranhos].join(', ') || `${f.presentes.length} presentes`],
  ];
}

/** Aplica o criterio de ESPERADO ao efeito observado: [passou, criterio legivel]. */
function conferirEfeito(esp, ef, fatos) {
  const partes = [];
  let ok = true;
  if (esp.tipos) {
    partes.push(esp.tipos.join('|') + (esp.painel ? `:${esp.painel}` : ''));
    ok = esp.tipos.some((t) => (t === 'painel' && esp.painel ? ef.paineis.some((x) => x.includes(esp.painel)) : ef.tipos.includes(t)));
  }
  if (esp.ts) {
    partes.push(`ts:${esp.ts}`);
    ok = ok && (fatos.ts || []).includes(esp.ts);
  }
  const condicionais = Object.entries(esp.soCom || {}).flatMap(([fato, estados]) => (fatos[fato] ? estados : []));
  const exigidos = [...(esp.estado || []), ...condicionais];
  if (exigidos.length) {
    partes.push(exigidos.join('+'));
    ok = ok && exigidos.every((d) => ef.estados.includes(d));
  }
  return [ok, partes.join(' ; ')];
}

/**
 * Clique real em cada botao do nucleo presente na barra. Com `descobrir`, so imprime o efeito de cada um. Devolve
 * [nome, passou, detalhe] por botao (presente e com efeito esperado).
 */
async function botoesDaBarra(p, { descobrir = false, so = null } = {}) {
  const r = [];
  await rodarEm(p, instalarObservadores); // define window.__spro (e liga a emulacao de foco)
  // daqui em diante `p.evaluate` (e nao `rodarEm`): com SPRO_FOCO=1 o bringToFront de cada chamada tira o foco do corpo
  // e o blur fecha paineis e o pincel antes da foto
  const naPagina = (fn, ...a) => p.evaluate(fn, ...a);
  const guardado = await naPagina(armazenamento);
  if (!descobrir && !so) r.push(...(await barraCompleta(p)));
  const classes = await naPagina(() => {
    const S = window.__spro;
    const raizes = S.versao === 4 ? [...document.querySelectorAll(`div[id="cke_${S.nome}"]`)] : [document];
    const vistas = new Set();
    for (const raiz of raizes) for (const el of raiz.querySelectorAll('.cke_buttonPro')) for (const k of el.classList) if (/Butto/.test(k)) vistas.add(k);
    return [...vistas];
  });
  for (const classe of classes) {
    if (so && !so.includes(classe)) continue;
    const esp = ESPERADO[classe];
    if (!esp && !descobrir) {
      r.push([`barra: ${classe} tem efeito esperado na suite`, false, 'classe nova: acrescente em ESPERADO']);
      continue;
    }
    const alvoSel = esp && esp.tabela ? '#sproTd' : '#sproA';
    // o painel lateral do agente (botao de IA) leva o foco da janela; com SPRO_FOCO=1 a aba volta para a frente
    await trazerParaFrente(p);
    const html = esp && esp.classeA ? HTML_TESTE.replace('<p id="sproA">', `<p class="${esp.classeA}" id="sproA">`) : HTML_TESTE;
    const ponto = await naPagina(prepararCorpo, html, alvoSel);
    if (!ponto) {
      r.push([`barra: ${classe}: corpo de teste`, false, 'nao achou o paragrafo de teste']);
      continue;
    }
    // selecao real: duplo clique numa palavra (no CK4 o foco tambem ativa a barra da secao)
    await p.mouse.click(ponto.x, ponto.y, { count: 2 });
    await esperar(350);
    let info = null;
    // dropdown: abre o botao pai ate o filho ficar visivel (o blur do corpo pode fechar o dropdown logo depois)
    for (let i = 0; esp && esp.noPainel && i < 5 && !(info && info.visivel); i++) {
      await naPagina(marcarBotao, esp.noPainel);
      const pai = await p.$('[data-spro-vivo="alvo"]');
      if (pai) await pai.click();
      await esperar(150);
      info = await naPagina(marcarBotao, classe);
    }
    if (!info) info = await naPagina(marcarBotao, classe);
    const el = await p.$('[data-spro-vivo="alvo"]');
    const caixa = el && (await el.boundingBox());
    if (!info || !el || !caixa || !caixa.width) {
      if (descobrir) console.log(`  ${classe}: NAO VISIVEL ${JSON.stringify(info)}`);
      r.push([`barra: ${classe} visivel`, false, JSON.stringify(info)]);
      await fecharTudo(p);
      continue;
    }
    // Estado inicial conhecido para os criterios nomeados: botao de painel fechado e liga/desliga com `cke_button_off`
    // (um botao anterior pode ter deixado o painel aberto, e no CK5 os botoes nascem sem `cke_button_off`: o 1o clique da
    // legistica so o desliga, igual no legado). Cada clique de ajuste fica no detalhe.
    let ajustes = 0;
    for (; esp && (esp.painel || esp.estado) && ajustes < 2; ajustes++) {
      const st = await naPagina(() => {
        const e = document.querySelector('[data-spro-vivo="alvo"]');
        return { on: e.classList.contains('cke_button_on'), off: e.classList.contains('cke_button_off') };
      });
      if (!st.on && (!esp.estado || st.off)) break;
      await el.click();
      await esperar(800);
      await fecharTudo(p);
    }
    if (ajustes) {
      const de = await naPagina(prepararCorpo, html, alvoSel);
      await p.mouse.click(de.x, de.y, { count: 2 });
      await esperar(350);
    }
    const antes = await naPagina(foto, MARCAS_NO_CORPO);
    const arquivo = p
      .waitForFileChooser({ timeout: 2500 })
      .then(async (f) => {
        await f.cancel().catch(() => {});
        return true;
      })
      .catch(() => false);
    await el.click();
    // tres fotos: paineis da barra fecham no blur do corpo (como no legado) e alguns efeitos chegam depois
    const fotos = [];
    for (const ms of [80, 300, 1500]) {
      await esperar(ms);
      fotos.push(await naPagina(foto, MARCAS_NO_CORPO));
    }
    const arq = await arquivo;
    if (esp && esp.digitar) {
      // digitacao real sobre a palavra selecionada de novo (o clique no botao tirou o foco do corpo)
      const de = await naPagina(prepararCorpo, null, alvoSel);
      await p.mouse.click(de.x, de.y, { count: 2 });
      await esperar(350);
      await p.keyboard.type(esp.digitar, { delay: 80 });
      await esperar(800);
      fotos.push(await naPagina(foto, MARCAS_NO_CORPO));
    }
    const efs = fotos.map((f) => efeitos(antes, f, arq));
    const uniao = (k) => [...new Set(efs.flatMap((e) => e[k]))];
    const ef = { tipos: uniao('tipos'), estados: uniao('estados'), paineis: uniao('paineis'), detalhe: efs.map((e) => e.detalhe).find(Boolean) || '' };
    if (descobrir) {
      console.log(`  ${classe}${info.desativado ? ' (DESATIVADO)' : ''}: ${ef.tipos.join(',') || 'SEM EFEITO'} ${ef.detalhe}`);
      if (!ef.tipos.length && process.env.SPRO_DEPURAR) console.log('    antes:', antes.html.slice(0, 120), '\n    depois:', depois.html.slice(0, 120));
    }
    else {
      const [ok, criterio] = conferirEfeito(esp, ef, antes);
      for (const [fato, estados] of Object.entries(esp.soCom || {}))
        if (!antes[fato]) r.push([`barra: clique em ${classe} (${estados.join('+')})`, null, CONDICOES[fato]]);
      r.push([
        `barra: clique em ${classe} (${criterio})`,
        !info.desativado && ok,
        `${info.desativado ? 'desativado; ' : ''}${ajustes ? `ajuste=${ajustes} clique(s); ` : ''}efeitos=${ef.tipos.join(',') || 'nenhum'} estados=${ef.estados.join(',') || '-'} ${ef.detalhe}`,
      ]);
    }
    await fecharTudo(p);
    if (esp && esp.alternar && ef.tipos.includes('estado')) {
      const de = await p.$('[data-spro-vivo="alvo"]');
      if (de) await de.click().catch(() => {});
      await esperar(800);
      await fecharTudo(p);
    }
    await naPagina(armazenamento, guardado);
  }
  await naPagina((h) => window.__spro.definirHtml(h), HTML_TESTE);
  return r;
}

/**
 * Boot depois de recarregar: o atributo tem `nucleo`, o monolito e o adapter legado nao carregaram, a barra entra
 * logo (segundos, nao os ~45 s da espera esgotada) e ja com o botao de IA (precisa do `restrictConfigValue`) e, no SEI
 * 4+, o do Estilo Avancado; cada botao uma vez por barra; o CSS do conteudo uma vez por documento.
 */
async function boot(p, { limiteMs = 15000 } = {}) {
  const r = [];
  const t0 = Date.now();
  await p.reload({ waitUntil: 'domcontentloaded' }).catch(() => {});
  let tBarra = null;
  let noMomento = null;
  while (Date.now() - t0 < 60000) {
    noMomento = await p
      .evaluate(() =>
        document.querySelector('.cke_buttonPro')
          ? {
              ia: !!document.querySelector('.getPlataformAIButtom'),
              estilo: !!document.querySelector('.getNewStyleButton'),
              restrict: typeof window.restrictConfigValue === 'function',
              iaLigada: typeof window.restrictConfigValue === 'function' && !!window.restrictConfigValue('ferramentasia'),
              seiNovo: !!window.isNewSEI,
            }
          : null,
      )
      .catch(() => null);
    if (noMomento) {
      tBarra = Date.now() - t0;
      break;
    }
    await esperar(250);
  }
  r.push(['boot: barra montada', tBarra !== null, tBarra === null ? 'sem .cke_buttonPro em 60 s' : `${tBarra} ms`]);
  r.push([`boot: barra em menos de ${limiteMs / 1000} s`, tBarra !== null && tBarra < limiteMs, `${tBarra} ms`]);
  if (noMomento) {
    r.push(['boot: restrictConfigValue ja existia quando a barra entrou', noMomento.restrict]);
    r.push(['boot: botao de IA na barra (IA ligada nas opcoes)', noMomento.ia === noMomento.iaLigada && noMomento.ia, JSON.stringify(noMomento)]);
    r.push(['boot: botao do Estilo Avancado se e so se SEI 4+', noMomento.estilo === noMomento.seiNovo, JSON.stringify(noMomento)]);
  }
  await esperar(4000);
  const info = await rodarEm(p, () => {
    const S = window.__spro;
    const ts = (document.documentElement.getAttribute('data-seipro-editor-ts') || '').split(',');
    const barras =
      S.versao === 4
        ? [...document.querySelectorAll('span.cke_toolbox')].filter((t) => t.querySelector('.cke_buttonPro'))
        : [...document.querySelectorAll('.ck.ck-toolbar__items')].filter((t) => t.querySelector('.cke_buttonPro'));
    const repetidos = [];
    for (const barra of barras) {
      const vistos = {};
      for (const el of barra.querySelectorAll('.cke_buttonPro')) {
        const k = [...el.classList].find((x) => /Butto/.test(x)) || el.className;
        vistos[k] = (vistos[k] || 0) + 1;
      }
      for (const [k, n] of Object.entries(vistos)) if (n > 1) repetidos.push(`${k}x${n}`);
    }
    const docs = S.versao === 4 ? Object.values(window.CKEDITOR.instances).map((e) => e.document && e.document.$).filter(Boolean) : [];
    return {
      nucleo: ts.includes('nucleo'),
      monolito: !!document.querySelector('script[src*="js/sei-pro-editor.js"]') || typeof window.initFunctions === 'function' || typeof window.addButton === 'function',
      adapter: !!document.querySelector('script[src*="sei-pro-editor-adapter"]'),
      fachada: !!(window.SeiProEditorAdapter && typeof window.SeiProEditorAdapter.registerFeature === 'function'),
      barras: barras.length,
      porBarra: barras.map((b) => b.querySelectorAll('.cke_buttonPro').length),
      repetidos,
      estilos: docs.map((d) => d.querySelectorAll('style[data-style="seipro"]').length),
    };
  });
  r.push(['boot: data-seipro-editor-ts contem nucleo', info.nucleo]);
  r.push(['boot: monolito (sei-pro-editor.js) nao carregou', !info.monolito]);
  r.push(['boot: adapter legado nao carregou', !info.adapter]);
  r.push(['boot: fachada SeiProEditorAdapter instalada', info.fachada]);
  r.push(['barra: presente', info.barras > 0, JSON.stringify(info.porBarra)]);
  r.push(['barra: cada botao uma vez por barra', info.repetidos.length === 0, info.repetidos.join(',')]);
  r.push(['barra: todas as barras com o mesmo numero de botoes', new Set(info.porBarra).size <= 1, JSON.stringify(info.porBarra)]);
  if (info.estilos.length) r.push(['css: <style data-style=seipro> uma vez por documento CK4', info.estilos.every((n) => n === 1), JSON.stringify(info.estilos)]);
  return r;
}

/** Colar imagem (ClipboardEvent sintetico com arquivo): print vira uma imagem base64; "copiar imagem" de site troca a externa. */
async function colarImagem(p) {
  const r = [];
  const casos = [
    ['print (so arquivo)', null, 1, 0],
    ['copiar imagem de site (<img http> + arquivo)', '<html><body><!--StartFragment--><img src="https://exemplo.org/foto.png"><!--EndFragment--></body></html>', 1, 0],
  ];
  const ck45 = await rodarEm(p, () => !!(window.CKEDITOR && /^4\.5\./.test(window.CKEDITOR.version)));
  for (const [rotulo, html, base64, externas] of casos) {
    if (ck45 && !html) {
      // CK 4.5 (SEI 3): a colagem so de arquivo nao chega ao editor nem com o legado (conferido com o build anterior)
      r.push([`colar: ${rotulo}`, null, 'CK 4.5 (SEI 3): o legado tambem nao cola arquivo sem HTML']);
      continue;
    }
    const res = await rodarEm(
      p,
      async (html, teste) => {
        const S = window.__spro;
        await S.definirHtml(teste);
        await S.cursorEm('#sproB');
        const alvo = S.versao === 4 ? S.ed.editable().$ : S.corpo();
        const win = alvo.ownerDocument.defaultView;
        const cv = document.createElement('canvas');
        cv.width = 300;
        cv.height = 200;
        const ctx = cv.getContext('2d');
        ctx.fillStyle = '#3367d6';
        ctx.fillRect(0, 0, 300, 200);
        ctx.fillStyle = '#fff';
        ctx.fillText('SEI Pro', 20, 100);
        const blob = await new Promise((ok) => cv.toBlob(ok, 'image/png'));
        const dt = new win.DataTransfer();
        if (html) dt.setData('text/html', html);
        dt.items.add(new win.File([blob], 'img.png', { type: 'image/png' }));
        alvo.dispatchEvent(new win.ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
        await S.espera(3500);
        const h = S.obterHtml();
        return { base64: (h.match(/<img[^>]*src="data:image/g) || []).length, externas: (h.match(/<img[^>]*src="(https?:|blob:|file:)/g) || []).length };
      },
      html,
      HTML_TESTE,
    );
    r.push([`colar: ${rotulo}`, res.base64 === base64 && res.externas === externas, JSON.stringify(res)]);
  }
  await rodarEm(p, (h) => window.__spro.definirHtml(h), HTML_TESTE);
  return r;
}

/** CK4: atalho de estilo (Ctrl+Alt+Shift+1) troca a classe do paragrafo do cursor; no CK5 nao ha (como o legado). */
async function atalhoEstilo(p) {
  const versao = await rodarEm(p, () => window.__spro.versao);
  if (versao !== 4) return [];
  const ponto = await rodarEm(p, prepararCorpo, HTML_TESTE, '#sproB');
  await p.mouse.click(ponto.x, ponto.y);
  await esperar(500);
  const classe = () => p.evaluate(() => window.__spro.corpo().querySelector('#sproB').getAttribute('class'));
  const antes = await classe();
  for (const m of ['Control', 'Alt', 'Shift']) await p.keyboard.down(m);
  await p.keyboard.press('Digit1');
  for (const m of ['Shift', 'Alt', 'Control']) await p.keyboard.up(m);
  await esperar(700);
  const depois = await classe();
  await p.evaluate((h) => window.__spro.definirHtml(h), HTML_TESTE);
  return [['atalho de estilo (CK4): Ctrl+Alt+Shift+1 troca a classe do paragrafo', !!depois && depois !== antes, `${antes} -> ${depois}`]];
}

/** CK4: caixa de selecao pelo botao (clique real) e alternada por clique real no texto. */
async function caixaSelecao(p) {
  const versao = await rodarEm(p, () => window.__spro.versao);
  if (versao !== 4) return [];
  const r = [];
  const ponto = await rodarEm(p, prepararCorpo, HTML_TESTE, '#sproB');
  await p.mouse.click(ponto.x, ponto.y);
  await esperar(400);
  await p.evaluate(() => {
    const S = window.__spro;
    for (const e of document.querySelectorAll('[data-spro-vivo]')) e.removeAttribute('data-spro-vivo');
    const el = [...document.querySelectorAll(`div[id="cke_${S.nome}"] .getInsertCheckboxButtom`)].find((e) => e.getClientRects().length);
    if (el) el.setAttribute('data-spro-vivo', 'alvo');
  });
  const bt = await p.$('[data-spro-vivo="alvo"]');
  if (!bt) {
    const existe = await p.evaluate(() => !!document.querySelector('.getInsertCheckboxButtom'));
    // CK 4.5 (SEI 3) nao tem o botao nativo de imagem base64, depois do qual o grupo entra (o legado fazia igual)
    return [['caixa de selecao: botao na barra', existe ? false : null, existe ? 'botao nao visivel' : 'sem o botao base64image do CK (SEI 3), como o legado']];
  }
  await bt.click();
  await esperar(800);
  const texto = () => p.evaluate(() => (window.__spro.corpo().querySelector('.checkboxSEI') || {}).textContent || null);
  const t0 = await texto();
  r.push(['caixa de selecao: botao insere .checkboxSEI', !!t0, String(t0)]);
  const caixa = await rodarEm(p, prepararCorpo, null, '.checkboxSEI');
  if (caixa) {
    await p.mouse.click(caixa.x, caixa.y);
    await esperar(600);
    const t1 = await texto();
    r.push(['caixa de selecao: clique real alterna a marca', !!t1 && t1 !== t0, `${t0} -> ${t1}`]);
    await p.mouse.click(caixa.x, caixa.y);
    await esperar(600);
    r.push(['caixa de selecao: segundo clique volta', (await texto()) === t0]);
  }
  await p.evaluate((h) => window.__spro.definirHtml(h), HTML_TESTE);
  return r;
}

/** Dados do processo: o dialogo lista os campos, insere o Processo (link) e substitui #campos (precisa de frmEditor). */
async function camposDinamicos(p) {
  const r = [];
  const tem = await rodarEm(p, () => !!document.querySelector('.getDadosProcessoButtom'));
  if (!tem) return [];
  await p.waitForFunction(() => window.dadosProcessoPro && window.dadosProcessoPro.propProcesso, { timeout: 60000 }).catch(() => {});
  const ponto = await rodarEm(p, prepararCorpo, HTML_TESTE, '#sproB');
  await p.mouse.click(ponto.x, ponto.y);
  await esperar(500);
  const abrir = async () => {
    await p.evaluate(() => {
      for (const e of document.querySelectorAll('[data-spro-vivo]')) e.removeAttribute('data-spro-vivo');
      const el = [...document.querySelectorAll('.getDadosProcessoButtom')].find((e) => e.getClientRects().length && !e.classList.contains('cke_button_disabled'));
      if (el) el.setAttribute('data-spro-vivo', 'alvo');
    });
    const bt = await p.$('[data-spro-vivo="alvo"]');
    if (bt) await bt.click();
    await esperar(2500);
  };
  const clicarTexto = async (t) => {
    const h = await p.evaluateHandle((t) => [...document.querySelectorAll('dialog.spro-dialogo[open] button')].find((x) => x.textContent.trim() === t) || null, t);
    if (h.asElement()) await h.asElement().click();
    await esperar(900);
    return !!h.asElement();
  };
  await abrir();
  const opcoes = await p.evaluate(() => [...document.querySelectorAll('#listDados option')].map((o) => o.textContent));
  r.push(['campos: dialogo lista os dados do processo', opcoes.length > 3, `${opcoes.length} opcoes`]);
  const valor = await p.evaluate(() => (([...document.querySelectorAll('#listDados option')].find((o) => /^Processo:/.test(o.textContent)) || {}).value || null));
  if (valor) {
    await p.select('#listDados', valor);
    await clicarTexto('Inserir');
    const h = await p.evaluate(() => window.__spro.obterHtml());
    r.push(['campos: inserir o Processo poe o link do processo', /ancoraSei|ancora_sei|lnkSei/.test(h), h.slice(0, 160)]);
  } else r.push(['campos: opcao Processo na lista', false, opcoes.slice(0, 5).join(' | ')]);
  await fecharTudo(p);
  const fim = await rodarEm(p, prepararCorpo, null, '#sproC');
  await p.mouse.click(fim.x + 40, fim.y);
  await esperar(300);
  await p.keyboard.press('End');
  await p.keyboard.type(' #processo #hoje');
  await esperar(600);
  await abrir();
  const aba = await p.$('#dadosTab_substituir');
  if (aba) {
    await aba.click();
    await esperar(500);
    await clicarTexto('Substituir campos dinâmicos');
    await esperar(800);
    const h = await p.evaluate(() => window.__spro.obterHtml());
    const ultimo = h.slice(h.lastIndexOf('<p'));
    r.push(['campos: substituir troca #processo e #hoje', !/#processo|#hoje/.test(ultimo), ultimo.replace(/<[^>]+>/g, ' ').slice(0, 160)]);
  } else r.push(['campos: aba Substituir', false]);
  await fecharTudo(p);
  await p.evaluate((h) => window.__spro.definirHtml(h), HTML_TESTE);
  return r;
}

/** Na pagina: liga so a escrita interativa (opcao explicita) e devolve a configuracao anterior; ou a repoe. */
function configEscrita(anterior) {
  if (anterior === undefined) {
    const o = localStorage.getItem('configBasePro');
    localStorage.setItem('configBasePro', JSON.stringify([{ configGeral: [{ name: 'escrivainterativa', value: true }] }]));
    return o;
  }
  if (anterior === null) localStorage.removeItem('configBasePro');
  else localStorage.setItem('configBasePro', anterior);
  return null;
}

/** Escrita interativa: "#" lista os dados do processo; "@TES" lista unidades (consulta do Enviar Processo do SEI). */
async function escritaInterativa(p, { unidade = 'TES' } = {}) {
  const r = [];
  const anterior = await rodarEm(p, configEscrita);
  try {
    const ler = () =>
      p.evaluate(() => {
        const vis = (e) => e.getClientRects().length > 0;
        const ck4 = [...document.querySelectorAll('.seipro-escrita-lista li')].filter(vis);
        const ck5 = [...document.querySelectorAll('.ck-mentions .ck-list__item, .ck-mentions .seipro-escrita-item')].filter(vis);
        return [...ck4, ...ck5].map((l) => l.textContent.trim().slice(0, 60));
      });
    const digitar = async (texto, espera, resto = '', esperaResto = 0) => {
      const fim = await rodarEm(p, prepararCorpo, HTML_TESTE, '#sproC');
      await p.mouse.click(fim.x + 40, fim.y);
      await esperar(300);
      await p.keyboard.press('End');
      await p.keyboard.type(texto, { delay: 60 });
      await esperar(espera);
      if (resto) {
        await p.keyboard.type(resto, { delay: 60 });
        await esperar(esperaResto);
      }
      return ler();
    };
    // os dados do processo vem do iframe oculto (frmCheckerProcessoPro), que leva alguns segundos depois do boot
    await p.waitForFunction(() => window.dadosProcessoPro && window.dadosProcessoPro.propProcesso, { timeout: 60000 }).catch(() => {});
    let cerca = await digitar(' #', 2000);
    // logo depois de carregar, a 1a digitacao no corpo pode nao abrir a lista (o legado faz igual): mais uma tentativa
    if (!cerca.length) {
      await p.keyboard.press('Escape');
      cerca = await digitar(' #', 2000);
    }
    r.push(['escrita: "#" lista os dados do processo', cerca.length > 0, `${cerca.length}: ${cerca.slice(0, 4).join(' | ')}`]);
    await p.keyboard.press('Escape');
    await esperar(400);
    // Observa a resposta da PROPRIA consulta da escrita (o autocompletar de unidades do Enviar Processo, pedido pelo
    // recurso ao digitar "@"): nada de requisicao a mais. Se o SEI responder sem nenhuma unidade para a consulta (base
    // local com uma unidade so: o autocompletar do envio nao oferece a unidade atual), o item e N/A com esse motivo.
    await p.evaluate(() => {
      const w = window;
      w.__sproVivoUnidades = [];
      if (typeof w.getInteressadosProcesso !== 'function' || w.getInteressadosProcesso.__sproVivo) return;
      const orig = w.getInteressadosProcesso;
      const embrulho = function (consulta, cb) {
        const reg = { consulta: String(consulta), n: null };
        w.__sproVivoUnidades.push(reg);
        return orig.call(this, consulta, function (lista) {
          reg.n = Array.isArray(lista) ? lista.length : -1;
          return typeof cb === 'function' ? cb.apply(this, arguments) : undefined;
        });
      };
      embrulho.__sproVivo = true;
      w.getInteressadosProcesso = embrulho;
    });
    // no 1o "@" a escrita descobre o autocompletar do Enviar Processo (arvore -> Enviar Processo): segundos
    const arroba = await digitar(' @', 4000, unidade, 8000);
    const unidades = arroba.filter((t) => t.toUpperCase().includes(unidade.toUpperCase()));
    const consultas = await p.evaluate(() => window.__sproVivoUnidades || []);
    const respostas = consultas.filter((c) => c.consulta && c.n !== null);
    const nome = `escrita: "@${unidade}" lista unidades`;
    if (!unidades.length && respostas.length && respostas.every((c) => c.n === 0))
      r.push([nome, null, `o autocompletar do SEI respondeu 0 unidades para ${respostas.map((c) => `"${c.consulta}"`).join(', ')} neste ambiente`]);
    else r.push([nome, unidades.length > 0, `${arroba.length}: ${arroba.slice(0, 4).join(' | ')} | consultas=${JSON.stringify(consultas)}`]);
    await p.keyboard.press('Escape');
    await esperar(400);
  } finally {
    await p.evaluate(configEscrita, anterior);
    await p.evaluate((h) => window.__spro.definirHtml(h), HTML_TESTE).catch(() => {});
  }
  return r;
}

/**
 * Prende-se ao service worker da extensao (acordando-o se dorme) e devolve uma funcao que diz se ele recebeu o pedido do
 * agente depois deste ponto (`painelAba` no storage.session) e quantas vezes pediu `sidePanel.open` com sucesso.
 * null se o service worker nao aparece.
 */
async function observarPainel(browser, p) {
  const ehSw = (t) => t.type() === 'service_worker' && /\/background\.js$/.test(t.url());
  // o service worker dorme depois de ~30 s parado: acorda pelo CDP (ServiceWorker.startWorker no escopo da extensao)
  const ext = await p.evaluate(() => {
    const u = [...document.querySelectorAll('script[src], link[href]')].map((x) => x.src || x.href).find((x) => /^chrome-extension:\/\//.test(x));
    return u ? u.match(/^chrome-extension:\/\/[^/]+\//)[0] : null;
  });
  if (!browser.targets().find(ehSw) && ext) {
    const cdp = await p.createCDPSession();
    await cdp.send('ServiceWorker.enable').catch(() => {});
    await cdp.send('ServiceWorker.startWorker', { scopeURL: ext }).catch(() => {});
    await cdp.detach().catch(() => {});
  }
  const achar = async () => browser.targets().find(ehSw) || (await browser.waitForTarget(ehSw, { timeout: 8000 }).catch(() => null));
  const alvo = await achar();
  if (!alvo) return null;
  await (await alvo.worker()).evaluate(() => {
    globalThis.__sproVivoPainel = [];
    if (globalThis.__sproVivoPatch) return;
    globalThis.__sproVivoPatch = true;
    const abrir = chrome.sidePanel.open.bind(chrome.sidePanel);
    chrome.sidePanel.open = (a) =>
      abrir(a).then(
        (x) => {
          globalThis.__sproVivoPainel.push('ok');
          return x;
        },
        (e) => {
          globalThis.__sproVivoPainel.push(`erro ${e.message}`);
          throw e;
        },
      );
  });
  const t0 = Date.now();
  // le de novo o alvo: se o worker reiniciou, o remendo se perdeu (aberturas = null), mas o painelAba gravado continua
  return async () => {
    const a = await achar();
    if (!a) return { aba: null, recente: false, aberturas: null };
    return (await a.worker()).evaluate(async (desde) => {
      const s = await chrome.storage.session.get('painelAba');
      const pa = s && s.painelAba;
      return { aba: pa ? pa.aba : null, recente: !!pa && pa.t >= desde, aberturas: globalThis.__sproVivoPainel || null };
    }, t0);
  };
}

/** CK4: botao direito com texto selecionado mostra "Inteligencia artificial"; o clique real abre o painel do agente. */
async function menuIA(p, browser) {
  const versao = await rodarEm(p, () => window.__spro.versao);
  if (versao !== 4) return [['menu IA: item no botao direito', null, 'CK5: o item "Inteligencia artificial" e so do menu do CK4, como o legado']];
  const r = [];
  await rodarEm(p, instalarObservadores);
  const painel = await observarPainel(browser, p);
  const ponto = await rodarEm(p, prepararCorpo, HTML_TESTE, '#sproA');
  await p.mouse.click(ponto.x, ponto.y, { count: 2 });
  await esperar(400);
  await p.mouse.click(ponto.x, ponto.y, { button: 'right' });
  await esperar(1200);
  // o menu de contexto do CK4 mora num iframe .cke_panel_frame da pagina
  const caixa = await p.evaluate(() => {
    for (const fr of document.querySelectorAll('iframe.cke_panel_frame')) {
      if (!fr.getClientRects().length) continue;
      const d = fr.contentDocument;
      const item = d && [...d.querySelectorAll('.cke_menubutton_label')].find((x) => /Intelig/.test(x.textContent));
      if (item) {
        const a = fr.getBoundingClientRect();
        const b = item.getBoundingClientRect();
        return { x: a.left + b.left + b.width / 2, y: a.top + b.top + b.height / 2, rotulo: item.textContent.trim() };
      }
    }
    return null;
  });
  r.push(['menu IA: item "Inteligencia artificial" no botao direito com selecao', !!caixa, caixa ? caixa.rotulo : '']);
  if (caixa) {
    const antes = await p.evaluate(() => window.__sproVivo.msgs.length);
    await p.mouse.click(caixa.x, caixa.y);
    await esperar(2500);
    const msgs = (await p.evaluate(() => window.__sproVivo.msgs.length)) - antes;
    r.push(['menu IA: clique real posta {__seiProAgente:"abrir"}', msgs > 0, `${msgs} mensagem(ns)`]);
    if (painel) {
      const ev = await painel();
      r.push(['menu IA: o service worker recebeu "abrirAgente" (painelAba = agente)', ev.aba === 'agente' && ev.recente, JSON.stringify(ev)]);
      r.push([
        'menu IA: o service worker abriu o painel lateral (sidePanel.open ok)',
        ev.aberturas ? ev.aberturas.includes('ok') : null,
        ev.aberturas ? JSON.stringify(ev.aberturas) : 'o worker reiniciou e perdeu o remendo',
      ]);
    } else r.push(['menu IA: service worker da extensao encontrado', false]);
    await trazerParaFrente(p);
  }
  await p.keyboard.press('Escape').catch(() => {});
  return r;
}

/**
 * Tema escuro (`localStorage.darkModePro`): recarrega com ele; no CK4 nenhuma secao fica "alterada" (checkDirty) e os
 * iframes ganham html.dark-mode. Desliga e recarrega no fim.
 */
async function temaEscuro(p) {
  const r = [];
  await p.evaluate(() => localStorage.setItem('darkModePro', 'true'));
  try {
    await p.reload({ waitUntil: 'domcontentloaded' }).catch(() => {});
    await esperar(14000);
    const info = await rodarEm(p, () => {
      const S = window.__spro;
      if (S.versao === 4)
        return Object.values(window.CKEDITOR.instances).map((e) => ({
          nome: e.name,
          sujo: e.checkDirty(),
          escuro: e.document.$.documentElement.classList.contains('dark-mode'),
        }));
      return null;
    });
    // CK5: o conteudo nao tem tema escuro (o legado tambem nao o aplicava; conferido com o build anterior)
    if (!info) return [['tema escuro: conteudo do editor', null, 'CK5: sem tema escuro no conteudo, como o legado']];
    r.push(['tema escuro: nenhuma secao "alterada" (checkDirty)', info.every((i) => !i.sujo), JSON.stringify(info)]);
    r.push(['tema escuro: classe dark-mode aplicada', info.every((i) => i.escuro), JSON.stringify(info)]);
  } finally {
    await p.evaluate(() => localStorage.removeItem('darkModePro'));
    await p.reload({ waitUntil: 'domcontentloaded' }).catch(() => {});
    await esperar(10000);
  }
  return r;
}

module.exports = {
  HTML_TESTE,
  ESPERADO,
  barraCompleta,
  boot,
  botoesDaBarra,
  colarImagem,
  atalhoEstilo,
  caixaSelecao,
  camposDinamicos,
  escritaInterativa,
  menuIA,
  temaEscuro,
  observarPainel,
  prepararCorpo,
  fecharTudo,
  esperar,
};
