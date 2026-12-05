/**
 * Protecao contra abas de sessoes anteriores ("Hash invalido")
 *
 * PROBLEMA
 * --------
 * Todo link do SEI leva um infra_hash assinado com a sessao em que foi gerado.
 * Se uma aba ou janela aberta ANTES de um novo login (aba do dia anterior,
 * segunda aba do SEI, janela do editor) manda qualquer requisicao com o hash
 * antigo, o SEI responde 302 para o login do SIP com msg="Hash invalido" e a
 * sessao NOVA cai junto. Depois da primeira queda vira efeito domino: cada
 * janela antiga ainda aberta derruba o login seguinte.
 *
 * O QUE ESTE MODULO FAZ
 * ---------------------
 * 1. Marca o inicio de cada sessao. A primeira pagina do SEI carregada logo
 *    apos o login (referrer vindo do SIP) grava o horario em localStorage
 *    (chave CHAVE_INICIO). O localStorage e compartilhado por todas as abas
 *    da mesma origem, entao todas ficam sabendo.
 * 2. Cada pagina (janela de topo) guarda o horario em que foi aberta
 *    (performance.timeOrigin). Se ela foi aberta ANTES do ultimo login, e de
 *    uma sessao anterior: os links dela carregam hash velho.
 * 3. Essas abas recebem um aviso em tela cheia que bloqueia cliques, e os
 *    quadros (iframes) dela param de navegar. O aviso oferece:
 *      - "Abrir SEI atualizado": vai para a raiz do SEI, sem hash, na sessao nova;
 *      - "Fechar janela" (quando a janela foi aberta por script, ex.: editor);
 *      - "Ver conteudo mesmo assim": pede uma segunda confirmacao no proprio
 *        aviso (sem o confirm() do navegador) e entao o esconde, para copiar
 *        um texto nao salvo.
 * 4. O evento "storage" avisa as abas ja abertas no momento em que alguem faz
 *    login em outra aba, sem precisar recarregar nada.
 *
 * Liga/desliga: opcao "protegersessao" nas Configuracoes do SEI Pro (padrao:
 * desligada). O modulo le a configuracao direto de localStorage.configBasePro,
 * no mesmo formato de verifyConfigValue (sei-functions-pro.js): sem valor
 * salvo, ou com erro na leitura, fica desligado.
 *
 * LIMITES
 * -------
 * - A extensao nao le o cookie da sessao (HttpOnly). A "sessao" e identificada
 *   pelo momento do login neste navegador. Login feito em outro navegador nao
 *   e percebido (e nem precisa: la o cookie e outro).
 * - Requisicoes AJAX disparadas por scripts da aba antiga nao sao bloqueadas,
 *   so a navegacao dos quadros e os cliques. Na pratica as quedas observadas
 *   vieram de navegacao de quadro (Iniciador "Outros" no DevTools).
 */
// Modulo SEI Pro (instalado no servidor do SEI). Ele poe <meta name="seipro-modulo"> como 1o filho de <head> e
// carrega estes mesmos arquivos como scripts da pagina, onde window.SEIPRO_MODULO existe. Meta presente
// (1a <meta> de <head>; um <style> posto antes dela pela pagina nao conta) e SEIPRO_MODULO invisivel = esta e a copia da extensao (mundo isolado), que cede. Mesma regra de
// extensaoDeveCeder (sei-comum/src/pagina/moduloSei.ts). Sem a meta, nada muda.
// Estas duas funcoes sao iguais em todos os pontos de entrada legados (modulo-sei/tests/verificar-legados.ts confere).
function sproCedeAoModulo() {
    var meta = document.head ? document.head.querySelector(':scope > meta') : null;
    if (!meta || meta.getAttribute('name') !== 'seipro-modulo') return false;
    return typeof window.SEIPRO_MODULO === 'undefined';
}
// Sem o modulo: exatamente $.getScript(getUrlExtension(caminho)[, callback]), como antes.
// Com o modulo (SEIPRO_MODULO definido): nao pede o que o modulo ja carregou nesta pagina (SEIPRO_MODULO.carregados)
// nem o que ja foi pedido aqui; o callback roda do mesmo jeito. Devolve sempre algo com .done/.then.
function sproGetScript(caminho, callback) {
    if (typeof window.SEIPRO_MODULO === 'undefined') {
        return (typeof callback === 'undefined') ? $.getScript(getUrlExtension(caminho)) : $.getScript(getUrlExtension(caminho), callback);
    }
    var modulo = window.SEIPRO_MODULO;
    var carregados = (modulo && Array.isArray(modulo.carregados)) ? modulo.carregados : [];
    var pedidos = window.sproScriptsPedidosPro || (window.sproScriptsPedidosPro = {});
    var pedido = pedidos[caminho];
    if (!pedido) {
        pedido = (carregados.indexOf(caminho) !== -1) ? $.Deferred().resolve().promise() : $.getScript(getUrlExtension(caminho));
        pedidos[caminho] = pedido;
    }
    if (typeof callback === 'function') pedido.done(callback);
    return pedido;
}
(function () {
    'use strict';

    // So a janela de topo decide e mostra o aviso. Os quadros da mesma aba
    // herdam a situacao da janela de topo.
    if (window.top !== window) return;

    var CHAVE_INICIO = 'seipro_sessaoInicio';
    var NOME_OPCAO = 'protegersessao';
    var ID_AVISO = 'seiproAvisoSessao';

    // Horario em que ESTE documento comecou a carregar.
    var abertaEm = Math.floor(performance.timeOrigin || Date.now());

    function opcaoLigada() {
        try {
            var base = JSON.parse(localStorage.getItem('configBasePro') || '[]');
            var geral = null;
            for (var i = 0; i < base.length; i++) {
                if (base[i] && base[i].configGeral) { geral = base[i].configGeral; break; }
            }
            if (!geral) return false;
            for (var j = 0; j < geral.length; j++) {
                if (geral[j] && geral[j].name === NOME_OPCAO) return geral[j].value === true;
            }
            return false;
        } catch (e) {
            return false;
        }
    }

    // A pagina chegou direto do login? Com a Referrer-Policy padrao
    // (strict-origin-when-cross-origin) o referrer vem so com a origem, ex.:
    // "https://sip.portoalegre.rs.gov.br/". Aceita host comecando com "sip" ou
    // caminho com /sip/ (instalacoes em que o SIP fica no mesmo host).
    function vemDoLogin() {
        var ref = document.referrer || '';
        if (!ref) return false;
        try {
            var u = new URL(ref);
            if (u.origin === location.origin) return /\/sip\//i.test(u.pathname) || /login\.php/i.test(u.pathname);
            return /^sip[.-]/i.test(u.hostname) || /\/sip\//i.test(u.pathname);
        } catch (e) {
            return false;
        }
    }

    function inicioDaSessao() {
        var v = parseInt(localStorage.getItem(CHAVE_INICIO) || '0', 10);
        return isNaN(v) ? 0 : v;
    }

    function raizDoSei() {
        // ".../sei/controlador.php?..." -> ".../sei/"
        var m = location.pathname.match(/^(.*?\/sei\/)/i);
        return location.origin + (m ? m[1] : '/');
    }

    function pararQuadros() {
        var quadros = document.querySelectorAll('iframe');
        for (var i = 0; i < quadros.length; i++) {
            try { quadros[i].contentWindow.stop(); } catch (e) { /* cross-origin */ }
            try { quadros[i].removeAttribute('src'); } catch (e) {}
        }
    }

    function mostrarAviso() {
        if (document.getElementById(ID_AVISO)) return;
        if (!document.body) {
            document.addEventListener('DOMContentLoaded', mostrarAviso, { once: true });
            return;
        }
        pararQuadros();

        var aviso = document.createElement('div');
        aviso.id = ID_AVISO;
        aviso.setAttribute('role', 'alertdialog');
        aviso.setAttribute('aria-modal', 'true');
        aviso.style.cssText = [
            'position:fixed', 'inset:0', 'z-index:2147483647',
            'background:rgba(20,24,28,.82)', 'display:flex',
            'align-items:center', 'justify-content:center',
            'font-family:Arial,Helvetica,sans-serif'
        ].join(';');

        var caixa = document.createElement('div');
        caixa.style.cssText = [
            'background:#fff', 'color:#222', 'max-width:460px', 'width:90%',
            'border-radius:10px', 'padding:22px 24px', 'box-shadow:0 10px 40px rgba(0,0,0,.4)',
            'font-size:14px', 'line-height:1.45'
        ].join(';');

        // Montado com createElement (sem innerHTML): o texto e fixo, mas a loja do Firefox pede DOM sem HTML em string.
        function el(tag, estilo, attrs, filhos) {
            var n = document.createElement(tag);
            if (estilo) n.style.cssText = estilo;
            if (attrs) for (var k in attrs) n.setAttribute(k, attrs[k]);
            for (var i = 0; filhos && i < filhos.length; i++) {
                if (filhos[i]) n.appendChild(typeof filhos[i] === 'string' ? document.createTextNode(filhos[i]) : filhos[i]);
            }
            return n;
        }
        function botao(acao, estilo, texto) { return el('button', estilo, { type: 'button', 'data-acao': acao }, [texto]); }

        var podeFechar = !!window.opener;
        var confirmarParte = el('div', 'margin-top:14px;padding:12px;border-radius:6px;background:#fff4e5;color:#5c3b00', { 'data-parte': 'confirmar' }, [
            el('div', 'margin-bottom:10px', null, ['S\u00F3 use esta aba para copiar algum texto que n\u00E3o foi salvo. Clicar em links, salvar ou navegar aqui pode derrubar o seu login atual.']),
            el('div', 'display:flex;gap:8px;flex-wrap:wrap', null, [
                botao('mostrar', 'background:#8a5300;color:#fff;border:0;border-radius:6px;padding:6px 12px;cursor:pointer;font-size:13px', 'Mostrar o conte\u00FAdo'),
                botao('voltar', 'background:none;color:#5c3b00;border:0;padding:6px 4px;cursor:pointer;font-size:13px;text-decoration:underline', 'Voltar')
            ])
        ]);
        confirmarParte.hidden = true;
        [
            el('div', 'font-size:16px;font-weight:bold;margin-bottom:8px', null, ['Esta aba \u00E9 de uma sess\u00E3o anterior do SEI']),
            el('div', 'margin-bottom:16px', null, [
                'Voc\u00EA entrou no SEI de novo depois que esta aba foi aberta. ' +
                'Os links daqui s\u00E3o da sess\u00E3o antiga, e usar esta aba faria o SEI derrubar o seu login atual (',
                el('i', null, null, ['Hash inv\u00E1lido']),
                ').'
            ]),
            el('div', 'display:flex;gap:8px;flex-wrap:wrap', null, [
                botao('abrir', 'background:#155f7a;color:#fff;border:0;border-radius:6px;padding:8px 14px;cursor:pointer;font-size:14px', 'Abrir SEI atualizado'),
                podeFechar ? botao('fechar', 'background:#e9ecef;color:#222;border:0;border-radius:6px;padding:8px 14px;cursor:pointer;font-size:14px', 'Fechar janela') : null,
                botao('ver', 'background:none;color:#555;border:0;padding:8px 4px;cursor:pointer;font-size:13px;text-decoration:underline', 'Ver conte\u00FAdo mesmo assim')
            ]),
            confirmarParte,
            el('div', 'margin-top:12px;font-size:12px;color:#777', null, ['SEI Pro: prote\u00E7\u00E3o de sess\u00E3o. Pode ser desligada nas Configura\u00E7\u00F5es.'])
        ].forEach(function (n) { caixa.appendChild(n); });

        caixa.addEventListener('click', function (ev) {
            var alvo = ev.target.closest('button[data-acao]');
            if (!alvo) return;
            var acao = alvo.getAttribute('data-acao');
            if (acao === 'abrir') {
                location.replace(raizDoSei());
            } else if (acao === 'fechar') {
                window.close();
            } else if (acao === 'ver') {
                var confirmar = caixa.querySelector('[data-parte="confirmar"]');
                confirmar.hidden = false;
                confirmar.querySelector('button').focus();
            } else if (acao === 'voltar') {
                caixa.querySelector('[data-parte="confirmar"]').hidden = true;
                caixa.querySelector('button[data-acao="ver"]').focus();
            } else if (acao === 'mostrar') {
                aviso.remove();
                document.documentElement.setAttribute('data-seipro-sessao-antiga', '1');
            }
        });

        aviso.appendChild(caixa);
        document.body.appendChild(aviso);
        try { aviso.querySelector('button').focus(); } catch (e) {}
    }

    function verificar() {
        if (!opcaoLigada()) return;
        var inicio = inicioDaSessao();
        if (inicio && abertaEm < inicio) mostrarAviso();
    }

    // O SEI abre em branco quando se chega na raiz (/sei/), em index.php,
    // inicializar.php ou em acao=principal -- a area de conteudo vem vazia do proprio servidor.
    // Acontece, por exemplo, depois do botao "Abrir SEI atualizado" deste modulo ou de entrar de novo
    // no SEI apos uma queda de sessao. Nesses casos a pagina vai sozinha para o Controle de Processos,
    // pelo link do proprio menu (que ja traz o hash da sessao atual).
    function paginaInicialVazia() {
        var p = location.pathname;
        var acao = new URLSearchParams(location.search).get('acao');
        var ehInicio = /\/sei\/?$/i.test(p) || /\/sei\/(index|inicializar)\.php$/i.test(p) || acao === 'principal';
        if (!ehInicio) return false;
        var dados = document.getElementById('divInfraAreaDados');
        return !!dados && dados.children.length === 0 && !dados.textContent.trim();
    }

    function irParaControleSeVazio() {
        if (!opcaoLigada() || !paginaInicialVazia()) return;
        // Aba de sessao anterior: os links dela tem hash velho, entao fica o aviso.
        var inicio = inicioDaSessao();
        if (inicio && abertaEm < inicio) return;
        try {
            var ultima = parseInt(sessionStorage.getItem('seipro_irControle') || '0', 10) || 0;
            if (Date.now() - ultima < 15000) return; // nunca entra em laco
            sessionStorage.setItem('seipro_irControle', String(Date.now()));
        } catch (e) {}
        var link = document.querySelector('#infraMenu a[href*="acao=procedimento_controlar"]') ||
                   document.querySelector('a[href*="acao=procedimento_controlar"]');
        if (link && link.href) location.replace(link.href);
    }

    function iniciar() {
        // 1. Esta pagina e a primeira depois do login? Marca o inicio da sessao.
        if (opcaoLigada() && vemDoLogin()) {
            // Grava o horario de abertura DESTA pagina (nao Date.now()), para ela mesma
            // nunca se considerar anterior ao login, por mais que demore para carregar.
            try { localStorage.setItem(CHAVE_INICIO, String(abertaEm)); } catch (e) {}
        }

        // 2. Esta pagina ja nasceu velha (ex.: aba restaurada do dia anterior)?
        verificar();

        // 3. Login feito em OUTRA aba depois desta abrir.
        window.addEventListener('storage', function (ev) {
            if (ev.key === CHAVE_INICIO) verificar();
        });

        // 5. Pagina inicial em branco: vai para o Controle de Processos.
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', irParaControleSeVazio, { once: true });
        else irParaControleSeVazio();

        // 4. Aba que ficou em segundo plano: confere de novo ao voltar a ela.
        document.addEventListener('visibilitychange', function () {
            if (document.visibilityState === 'visible') verificar();
        });
    }

    // Este arquivo roda em document_start, quando o <head> ainda pode estar vazio e a marca do modulo SEI Pro
    // (sempre o 1o filho de <head>) ainda nao existe. A decisao sai assim que o 1o elemento de <head> for
    // analisado (ou na hora, se ja existir ou se o documento nao estiver mais em "loading"); no limite, no
    // DOMContentLoaded. Mesmo criterio de aguardarDecisaoModulo (sei-comum/src/pagina/moduloSei.ts). Nada aqui
    // precisa acontecer antes disso: o aviso so aparece com o <body> e a marca de inicio usa abertaEm, ja lido acima.
    function headTemPrimeiroElemento() {
        return !!(document.head && document.head.firstElementChild);
    }
    function decidir() {
        if (!sproCedeAoModulo()) iniciar();
    }
    if (document.readyState !== 'loading' || headTemPrimeiroElemento()) {
        decidir();
    } else {
        var observador = null;
        var concluido = false;
        var concluir = function () {
            if (concluido) return;
            concluido = true;
            if (observador) { observador.disconnect(); observador = null; }
            document.removeEventListener('DOMContentLoaded', concluir);
            decidir();
        };
        if (typeof MutationObserver === 'function' && document.documentElement) {
            observador = new MutationObserver(function () {
                if (headTemPrimeiroElemento()) concluir();
            });
            observador.observe(document.documentElement, { childList: true, subtree: true });
        }
        document.addEventListener('DOMContentLoaded', concluir);
    }
})();
