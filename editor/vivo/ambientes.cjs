/**
 * Acesso aos dois ambientes de teste.
 *  - SP treinamento (SEI 4.1.5, CK4): login por SEI_SP_USUARIO / SEI_SP_SENHA (conta de teste: memoria
 *    reference_sei_sp_treinamento); orgao `0` (GESP-TREINAMENTO). Processo e documento de teste: SEI_SP_PROCESSO
 *    (padrao 000032/2025) e SEI_SP_DOC (padrao 162824).
 *  - ANTAQ (SEI 5, CK5): o login Microsoft e do AUTOR; o editor `editor_montar` do documento de teste (Despacho-MINUTA
 *    3385255, processo 50300.018905/2018-67) ja deve estar aberto numa aba.
 */
const { pagina, esperar } = require('./lib.cjs');

/**
 * Traz a aba para a frente so com SPRO_FOCO=1: o bringToFront tira o foco do sistema de quem trabalha em outra janela
 * (o que se digita la cai no editor de teste). A suite emula o foco pelo CDP e nao precisa dele.
 */
async function trazerParaFrente(p) {
  if (process.env.SPRO_FOCO === '1') await p.bringToFront();
}

/** Fecha o modal "Novidades" do SEI (bloqueia todos os cliques). */
async function fecharModalSp(p) {
  await p.keyboard.press('Escape');
  await esperar(1500);
}

/** Garante uma aba do SP logada no Controle de Processos; devolve a pagina. */
async function logarSp(browser) {
  const usuario = process.env.SEI_SP_USUARIO;
  const senha = process.env.SEI_SP_SENHA;
  const p = await pagina(browser, /treinamento\.sei\.sp\.gov\.br/);
  if (!p) throw new Error('Nenhuma aba do SP treinamento aberta no Chrome de teste.');
  await trazerParaFrente(p);
  const semCampoDeLogin = !(await p.$('#txtUsuario'));
  const frameDeLogin = p.frames().some((f) => /login\.php/.test(f.url()));
  if (semCampoDeLogin && /\/sei\/controlador\.php/.test(p.url()) && !frameDeLogin) return p;
  if (!usuario || !senha) throw new Error('Sessao do SP expirada: defina SEI_SP_USUARIO e SEI_SP_SENHA.');
  await p.goto('https://treinamento.sei.sp.gov.br/sei/', { waitUntil: 'domcontentloaded' }).catch(() => {});
  await esperar(3000);
  if (await p.$('#txtUsuario')) {
    await p.evaluate(
      (u, s) => {
        document.querySelector('#txtUsuario').value = u;
        document.querySelectorAll('input[name=pwdSenha], #pwdSenha').forEach((i) => {
          i.value = s;
        });
        const o = document.querySelector('#selOrgao');
        if (o) {
          o.value = '0';
          o.dispatchEvent(new Event('change', { bubbles: true }));
        }
      },
      usuario,
      senha,
    );
    await p.evaluate(() => document.querySelector('#sbmAcessar').click());
    await esperar(8000);
  }
  await fecharModalSp(p);
  return p;
}

/** Abre o documento de teste no editor do SP (clique em "Editar Conteudo"); devolve a aba do editor. */
async function abrirEditorSp(browser) {
  const ja = await pagina(browser, /treinamento\.sei\.sp\.gov\.br.*acao=editor_montar/);
  if (ja) return ja;
  const p = await logarSp(browser);
  const processo = process.env.SEI_SP_PROCESSO || '000032/2025';
  const doc = process.env.SEI_SP_DOC || '162824';
  if (!/procedimento_trabalhar/.test(p.url())) {
    if (!/procedimento_controlar/.test(p.url())) {
      const menu = await p.$('a[href*="acao=procedimento_controlar"]');
      if (menu) await Promise.all([p.waitForNavigation({ waitUntil: 'domcontentloaded' }).catch(() => {}), menu.click()]);
      await esperar(4000);
    }
    // A tabela do Controle de Processos so abre por clique de DOM (o do puppeteer devolve "nao clicavel").
    await p.evaluate((alvo) => {
      const a = [...document.querySelectorAll('a[href*="acao=procedimento_trabalhar"]')].find((x) => x.textContent.includes(alvo));
      if (a) a.click();
    }, processo);
    await esperar(8000);
  }
  // Frame da arvore do documento principal (ha outra ifrArvore dentro do iframe oculto frmCheckerProcessoPro).
  const arvore = p.mainFrame().childFrames().find((f) => f.name() === 'ifrArvore');
  if (!arvore) throw new Error('Arvore do processo nao abriu (a sessao do SP cai com facilidade: tente de novo).');
  // No SEI 4.1 o clique por DOM (`a.click()`) nao seleciona o documento: precisa do clique real do puppeteer.
  const ancora = await arvore.$(`#anchor${doc}`);
  if (!ancora) throw new Error(`Documento ${doc} nao esta na arvore do processo (confira SEI_SP_DOC).`);
  await ancora.click();
  await esperar(5000);
  let alvo = null;
  for (const f of p.frames()) {
    const ok = await f
      .evaluate(() => !!Array.from(document.querySelectorAll('a')).find((x) => /editarConteudo/.test(x.getAttribute('onclick') || '')))
      .catch(() => false);
    if (ok) {
      alvo = f;
      break;
    }
  }
  if (!alvo) throw new Error('Link "Editar Conteudo" nao encontrado (o documento de teste foi selecionado?).');
  const novo = browser.waitForTarget((t) => /treinamento\.sei\.sp\.gov\.br.*editor_montar/.test(t.url()), { timeout: 40000 }).catch(() => null);
  await alvo.evaluate(() => Array.from(document.querySelectorAll('a')).find((x) => /editarConteudo/.test(x.getAttribute('onclick') || '')).click());
  if (!(await novo)) throw new Error('O editor do SP nao abriu.');
  await esperar(4000);
  return pagina(browser, /treinamento\.sei\.sp\.gov\.br.*acao=editor_montar/);
}

/** O editor da ANTAQ (se ja estiver aberto); null caso contrario. */
const editorAntaq = (browser) => pagina(browser, /sei\.antaq\.gov\.br.*acao=editor_montar/);

/**
 * Abre o editor do documento de teste da ANTAQ (processo SEI_ANTAQ_PROCESSO, padrao 50300.018905/2018-67; documento
 * SEI_ANTAQ_DOC, padrao 3385255) a partir de uma aba ja LOGADA (login Microsoft do autor): pesquisa rapida do processo,
 * clica o documento na arvore e "Editar Conteudo".
 */
async function abrirEditorAntaq(browser) {
  const ja = await editorAntaq(browser);
  if (ja) return ja;
  const p = await pagina(browser, /sei\.antaq\.gov\.br\/sei\//);
  if (!p) throw new Error('Nenhuma aba logada da ANTAQ (faca o login no Chrome de teste).');
  await trazerParaFrente(p);
  const processo = process.env.SEI_ANTAQ_PROCESSO || '50300.018905/2018-67';
  const doc = process.env.SEI_ANTAQ_DOC || '3385255';
  if (!p.frames().some((f) => f.name() === 'ifrArvore')) {
    const campo = await p.$('#txtPesquisaRapida');
    if (!campo) throw new Error('Pesquisa rapida nao encontrada: abra o Controle de Processos da ANTAQ.');
    await campo.type(processo);
    await Promise.all([p.waitForNavigation({ waitUntil: 'domcontentloaded' }).catch(() => {}), p.keyboard.press('Enter')]);
    await esperar(8000);
  }
  const arvore = p.frames().find((f) => f.name() === 'ifrArvore');
  if (!arvore) throw new Error('A arvore do processo da ANTAQ nao abriu.');
  await arvore.evaluate((d) => {
    const a = document.getElementById(`anchor${d}`);
    if (a) a.click();
  }, doc);
  await esperar(5000);
  let alvo = null;
  for (const f of p.frames()) {
    const ok = await f
      .evaluate(() => !!Array.from(document.querySelectorAll('a')).find((x) => /editarConteudo/.test(x.getAttribute('onclick') || '')))
      .catch(() => false);
    if (ok) {
      alvo = f;
      break;
    }
  }
  if (!alvo) throw new Error('Link "Editar Conteudo" nao encontrado na ANTAQ.');
  const novo = browser.waitForTarget((t) => /sei\.antaq\.gov\.br.*editor_montar/.test(t.url()), { timeout: 40000 }).catch(() => null);
  await alvo.evaluate(() => Array.from(document.querySelectorAll('a')).find((x) => /editarConteudo/.test(x.getAttribute('onclick') || '')).click());
  if (!(await novo)) throw new Error('O editor da ANTAQ nao abriu.');
  await esperar(4000);
  return editorAntaq(browser);
}

/**
 * O editor de um SEI local (`sei5-local` em :8800, CK5; `sei3-local` em :8310, CK4 do SEI 3), ja aberto numa aba. Os
 * dois montam o MODULO SEI Pro, e com ele a extensao cede: so nesta aba de teste, o CDP Fetch bloqueia os scripts do
 * modulo e tira o `<meta name="seipro-modulo">` do HTML do editor a cada carregamento. A extensao precisa ser a copia
 * do `dist` com o equivalente `localhost` de cada padrao `*.br` (matches e web_accessible_resources).
 */
async function editorLocal(browser) {
  const p = await pagina(browser, /localhost:\d+\/sei\/.*acao=editor_montar/);
  if (!p) return null;
  const s = await p.createCDPSession();
  await s.send('Fetch.enable', {
    patterns: [
      { urlPattern: '*modulos/seipro/*', requestStage: 'Request' },
      { urlPattern: '*acao=editor_montar*', resourceType: 'Document', requestStage: 'Response' },
    ],
  });
  s.on('Fetch.requestPaused', async (ev) => {
    try {
      if (/modulos\/seipro\//.test(ev.request.url)) return await s.send('Fetch.failRequest', { requestId: ev.requestId, errorReason: 'BlockedByClient' });
      const { body, base64Encoded } = await s.send('Fetch.getResponseBody', { requestId: ev.requestId });
      const html = (base64Encoded ? Buffer.from(body, 'base64') : Buffer.from(body, 'utf8'))
        .toString('latin1')
        .replace(/<meta[^>]+name=["']seipro-modulo["'][^>]*>/gi, '')
        .replace(/<script[^>]*modulos\/seipro\/[^>]*>\s*<\/script>/gi, '')
        .replace(/<link[^>]*modulos\/seipro\/[^>]*>/gi, '')
        .replace(/<script[^>]*>\s*window\.SEIPRO_MODULO\s*=[\s\S]*?<\/script>/gi, '');
      await s.send('Fetch.fulfillRequest', {
        requestId: ev.requestId,
        responseCode: ev.responseStatusCode,
        responseHeaders: ev.responseHeaders,
        body: Buffer.from(html, 'latin1').toString('base64'),
      });
    } catch (e) {
      await s.send('Fetch.continueRequest', { requestId: ev.requestId }).catch(() => {});
    }
  });
  return p;
}

module.exports = { logarSp, abrirEditorSp, editorAntaq, abrirEditorAntaq, editorLocal, fecharModalSp };
