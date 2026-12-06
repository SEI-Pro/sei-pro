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
const compareVersionNumbers_init = (v1, v2) => /^\d+(\.\d+)*$/.test(v1) && /^\d+(\.\d+)*$/.test(v2) ? ((a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const n1 = +a[i] || 0, n2 = +b[i] || 0; if (n1 !== n2) return n1 > n2 ? 1 : -1; } return 0; })(v1.split('.'), v2.split('.')) : NaN;
var isNewSEI = $('#divInfraSidebarMenu ul#infraMenu').length ? true : false;
var isSEI_5 = isNewSEI && sessionStorage.getItem('versaoSei') && compareVersionNumbers_init(sessionStorage.getItem('versaoSei'),'5') >= 0 ? true : false;
// A p\u00E1gina do editor CK5 n\u00E3o tem o menu lateral, ent\u00E3o isNewSEI/isSEI_5 s\u00E3o false ali
// e o seletor cairia no do CK4. Detecta o container do CK5 primeiro, com fallback CK4.
var frmEditor = $('.infra-editor__editor-completo').length ? $('.infra-editor__editor-completo') : $('#frmEditor');
// Varre TODOS os scripts: no SEI 5.0.4 h\u00E1 6 script[charset=utf-8] e o INFRA_EDITOR_CONFIG
// fica no primeiro, ent\u00E3o o .last() dava false e o editor do SEI Pro n\u00E3o carregava.
var frmEditor5Exists = $('html script[charset="utf-8"]').toArray().some(function (s) {
    return !!(s.innerHTML && s.innerHTML.indexOf('INFRA_EDITOR_CONFIG') !== -1);
});

// A pagina do SEI ja vem com jQuery (3.7.0 no 4.1.5 e no 5.0.4) e com a jQuery UI 1.13.2
// ligada nele. Injetar o nosso jQuery troca o window.$ da pagina e leva aquela UI junto: ate a
// nossa 1.12.1 chegar, todo $(...).resizable/.dialog na pagina lanca TypeError - inclusive o
// adicionarLinha do proprio SEI, que monta a divisoria arrastavel entre a arvore e o documento.
// Carregar a UI no callback fecha essa janela. O guard de loadFilesUI() nao resolve: ele roda no
// mundo isolado da extensao, onde a jQuery UI ja existe como content script, entao da sempre
// falso e nunca chega a carregar nada na pagina. Quem repunha a UI era o checkLoadJqueryUI(),
// dentro do sei-functions-pro.js, que roda no mundo certo mas so bem depois.
// A partir do SEI 4 a pagina ja vem com jQuery proprio (3.7.0 no 4.1.5 e no 5.0.4) e com a jQuery
// UI 1.13.2, o jquery.toolbar e o jquery.modalLink acoplados NELE. Injetar o nosso jQuery por cima
// trocava o window.$ da pagina e levava os tres junto: ate a nossa jQuery UI 1.12.1 chegar, todo
// $(...).resizable / .dialog na pagina lancava TypeError - inclusive dentro do adicionarLinha do
// proprio SEI, que e o que monta a divisoria arrastavel entre a arvore e o documento. Medido ao
// vivo: 4 excecoes por carregamento no SEI 4.1.5 e no 5.0.4, zero depois desta mudanca.
// No SEI 3.x a injecao continua necessaria: la o InfraPagina::adicionarJQuery() e false por padrao,
// muitas paginas nao tem jQuery nenhum e as que tem trazem a 1.12.4.
// A checagem le o <script> do DOM em vez de testar typeof jQuery porque este arquivo roda no mundo
// ISOLADO da extensao, onde o jQuery dela sempre existe - qualquer teste direto daria a resposta
// errada. O run_at e document_idle, entao o DOM ja esta completo aqui.
var versaoJqueryPaginaPro = null;
Array.prototype.slice.call(document.querySelectorAll('script[src*="jquery"]')).some(function (s) {
    var m = (s.src || '').match(/jquery-(\d+(?:\.\d+)*)(?:\.min)?\.js/);
    if (m) { versaoJqueryPaginaPro = m[1]; return true; }
    return false;
});
// Trava dos plugins do jQuery: liberada quando o jQuery da pagina pode receber plugins. Sem injecao (SEI 4 e 5, ou o modulo
// do servidor assumindo) ja nasce liberada. Com injecao (SEI 3), so depois de o jQuery novo e a preservacao chegarem e de o
// tablesorter ser recarregado sobre ele: pedidos em paralelo, os plugins as vezes executavam sobre o jQuery ANTIGO da pagina,
// e o preservar so leva funcoes -- o $.fn.tablesorter passava e o objeto $.tablesorter se perdia (no Controle do SEI 3.1.7,
// "Cannot set properties of undefined (setting 'characterEquivalents')" em ~6 de 10 cargas, tabela sem ordenacao/filtro).
// Objeto simples, sem $.Deferred: abrir() libera a fila; depois(fn) roda ja (se aberta) ou quando abrir.
var sproPortaoJqueryPro = (function () {
    var aberto = false, fila = [];
    return {
        abrir: function () { if (aberto) return; aberto = true; var f = fila; fila = []; for (var i = 0; i < f.length; i++) f[i](); },
        depois: function (fn) { if (aberto) fn(); else fila.push(fn); }
    };
})();
if (!sproCedeAoModulo()) {
    // 3.4.1 e a versao MINIMA que o codigo do SEI Pro exige da pagina (SEI 3: sem jQuery ou 1.12.4); o arquivo injetado e o
    // jQuery 3.7.1 oficial (antes era um 3.4.1 alterado, com as CVE-2020-11022/11023; docs/bibliotecas-terceiros.md).
    if (!versaoJqueryPaginaPro || compareVersionNumbers_init(versaoJqueryPaginaPro, '3.4.1') < 0) {
        var liberarPortaoJqueryPro = function () { sproPortaoJqueryPro.abrir(); };
        // O preservar leva para o jQuery novo os plugins do jQuery da pagina (ex.: $.fn.collapse do
        // Bootstrap, usado pela pesquisa do menu lateral - #111) antes de a nossa jQuery UI chegar.
        // O tablesorter e pedido de novo depois dele: o init_all.js o pede em paralelo e a copia pode ter
        // executado sobre o jQuery antigo. Se um pedido falhar (o callback nao vem), a trava abre pelo tempo limite.
        sproGetScript("js/lib/jquery-3.7.1.min.js", function () {
            sproGetScript("js/lib/jquery-preservar-plugins-pro.js", function () {
                var pendentesPortaoPro = 2;
                var umProntoPortaoPro = function () { if (--pendentesPortaoPro === 0) liberarPortaoJqueryPro(); };
                sproGetScript("js/lib/jquery-ui.min.js", umProntoPortaoPro);
                sproGetScript("js/lib/jquery.tablesorter.combined.min.js", umProntoPortaoPro);
            });
        });
        setTimeout(liberarPortaoJqueryPro, 15000);
    } else {
        sproPortaoJqueryPro.abrir();
    }
    sproGetScript("js/lib/jmespath.min.js");
    sproGetScript("js/lib/purify.min.js");
    sproGetScript("js/lib/moment.min.js", function () {
        sproGetScript("js/lib/moment-duration-format.min.js");
    });
    sproGetScript("js/lib/crypto-js.min.js");
} else {
    sproPortaoJqueryPro.abrir();
}
// O teste de window.name serve as janelas e iframes nomeados (editor, iframes internos), onde o init_all.js
// nao injeta o arquivo no mundo da pagina. Mas o jquery.modalLink (do SEI e o nosso) faz window.name = idModal
// na janela principal ao abrir qualquer modal - Assinar Documento, por exemplo - e o nome dura enquanto a aba
// existir. Dali em diante, nas telas comuns do topo, o arquivo era pedido duas vezes (init_all.js e aqui) e a
// segunda copia morria em "Identifier 'loadFunctionsPro' has already been declared". Por isso nao pede de novo
// quando o init_all.js ja pediu o arquivo (sfpPedidoPaginaPro, global do mundo isolado que os dois compartilham)
// ou quando o <script> dele ainda esta no DOM (o jQuery so o remove ao terminar de carregar). E a ordem entre os
// dois nao e fixa: no SEI 4.1.5 este arquivo chegou a executar ANTES do init_all.js no topo, por isso a marca vale
// nos dois sentidos - quem pede primeiro marca, e o init_all.js tambem a respeita. Sem nenhum dos dois pedidos,
// tudo segue como antes.
var sfpEmCursoPro = !!window.sfpPedidoPaginaPro || !!document.querySelector('script[src*="/js/sei-functions-pro.js"]');
if (!sproCedeAoModulo()) {
    if ((typeof loadFunctionsPro === 'undefined' || window.name != '') && !sfpEmCursoPro) { window.sfpPedidoPaginaPro = true; sproGetScript("js/sei-functions-pro.js"); }
}

// O tooltip do SEI (infraTooltipMostrar) e funcao NATIVA da pagina e so existe no mundo da
// PAGINA. Este arquivo e content script, roda no mundo ISOLADO: uma clausura daqui que
// chamasse infraTooltipMostrar resolveria o nome no escopo errado, nao acharia nada e nao
// faria nada -- em silencio, porque o typeof nem chega a lancar. (Era o que o onmouseover=
// antigo escondia: atributo inline executa no mundo da pagina, nao neste.)
//
// A saida e declarar a dica em data-spro-tip e deixar o despachante do mundo da pagina
// atender. A delegacao e no documento, entao funciona mesmo se o atributo for posto antes
// de o despachante existir -- e este mesmo arquivo injeta o sei-functions-pro.js na pagina.
function ligarTooltipIsoladoPro(el, texto) {
    if (!el) return;
    el.setAttribute('data-spro-tip', texto);
}
// Marcacao 100% constante e sem sanitizador: construida por DOM API.
//
// POR QUE NAO htmlPro AQUI. init.js e carregado por 12 manifests, e no bloco do editor
// (acao=editor_montar) ele vem SEM sei-functions-pro.js -- htmlPro/estiloPro nao existem
// naquele contexto. E divIconsLoginPro E alcancavel la: loadConfigPro roda tambem no ramo
// do editor e, para quem tem Base de Dados configurada, chama esta funcao. Depender do
// helper faria os icones sumirem na janela do editor, so para esses usuarios.
function criarIconeBarraPro(id, classeIcone, dicaTooltip, dicaAtributo) {
    var a = document.createElement('a');
    a.id = id;
    a.href = '#';
    a.setAttribute('data-tippy-content', dicaAtributo);
    a.style.display = 'none';
    var i = document.createElement('i');
    i.className = classeIcone;
    a.appendChild(i);
    ligarTooltipIsoladoPro(a, dicaTooltip);
    return a;
}
function classBodyPro() {
    if (typeof getParamsUrlPro === 'function') {
        var acao_pro = getParamsUrlPro(window.location.href).acao_pro;
        if (typeof acao_pro !== 'undefined') {
            $('body').addClass('SeiPro_'+acao_pro);
        }
    }
}
function getUrlExtension(url) {
    if (typeof browser === "undefined") {
        return chrome.runtime.getURL(url);
    } else {
        return browser.runtime.getURL(url);
    }
}
function getManifestExtension() {
    if (typeof browser === "undefined") {
        return chrome.runtime.getManifest();
    } else {
        return browser.runtime.getManifest();
    }
}
/**
 * Guarda no localStorage da pagina o MINIMO que os scripts do mundo da pagina
 * precisam: as opcoes marcadas (configGeral) e a base de ATIVIDADES.
 *
 * Antes ia o dataValues inteiro, e com ele todas as credenciais da Base de
 * Dados - a API_KEY do Google Sheets e as chaves de OpenAI/Gemini - ficavam
 * legiveis para qualquer script da pagina do SEI, e sobreviviam a
 * desinstalacao da extensao (localStorage e do site, nao da extensao).
 *
 * Por que a base de atividades CONTINUA aqui: sei-pro-atividades.js roda no
 * mundo da pagina (e carregado por $.getScript, nao e content script), nao
 * alcanca chrome.storage, e le daqui o URL_API/KEY_USER do perfil e o
 * baseName para montar o seletor de perfis. Tirar isso exige uma ponte de
 * mensagens com o mundo isolado - outra empreitada.
 *
 * Quem le, e o que espera: checkConfigValue (sei-functions-pro.js),
 * verifyConfigValue (init_pwd.js, init_visualizacao.js) usam
 * "[*].configGeral | [0]"; sei-pro-atividades.js usa
 * "[?baseTipo=='atividades'] | [?conexaoTipo=='api']". O formato de array se
 * mantem e nada mais muda. As demais bases seguem por parametro, em memoria
 * (ver loadScriptDataBasePro).
 */
function cacheConfigPaginaPro(texto) {
    try {
        var lista = (typeof texto === 'string' && texto != '') ? JSON.parse(texto) : [];
        var paraPagina = [];
        for (var i = 0; i < lista.length; i++) {
            if (typeof lista[i]['configGeral'] !== 'undefined') { paraPagina.push({configGeral: lista[i]['configGeral']}); }
            else if (lista[i]['baseTipo'] == 'atividades') { paraPagina.push(lista[i]); }
        }
        localStorage.setItem('configBasePro', JSON.stringify(paraPagina));
    } catch (e) {
        localStorage.setItem('configBasePro', '');
    }
}
function loadConfigPro() {
    var navegador = (typeof browser === "undefined") ? chrome : browser;
    navegador.storage.sync.get({
        dataValues: ''
    }, function(items) {  
        if (typeof items !== 'undefined') {
            cacheConfigPaginaPro(items.dataValues);
            loadDataBaseProStorage(items);
        }
    });
}
/**
 * Mudanca feita em OUTRO computador chega aqui pela area `sync`.
 *
 * Sem isto, a opcao alterada no outro navegador so passava a valer depois de
 * um recarregamento manual. A pagina nao e recarregada sozinha (seria
 * atropelar o trabalho de quem esta no meio de um processo): o cache local e
 * atualizado, e a proxima leitura ja usa o valor novo.
 */
function ouvirConfigSyncPro() {
    var navegador = (typeof browser === "undefined") ? chrome : browser;
    if (!navegador.storage || !navegador.storage.onChanged) { return; }
    navegador.storage.onChanged.addListener(function(mudancas, area) {
        if (area !== 'sync' || !mudancas.dataValues) { return; }
        cacheConfigPaginaPro(mudancas.dataValues.newValue || '');
    });
}
if (!sproCedeAoModulo()) ouvirConfigSyncPro();
function loadScriptDataBasePro(dataValues) { 
    /* As bases vem por PARAMETRO e ficam so aqui, no mundo isolado do content
       script: nao passam mais pelo localStorage da pagina (ver
       cacheConfigPaginaPro). O parametro era recebido e ignorado. */
    var dataValues = (dataValues && dataValues.length) ? dataValues : [];
    var dataValues_OpenAI = jmespath.search(dataValues, "[?baseTipo=='openai'] | [?conexaoTipo=='api'] | [?KEY_USER!='']");
    var dataValues_Gemini = jmespath.search(dataValues, "[?baseTipo=='gemini'] | [?conexaoTipo=='api'] | [?KEY_USER!='']");
    var dataValues_AtividadesAPI = jmespath.search(dataValues, "[?baseTipo=='atividades'] | [?conexaoTipo=='api'||conexaoTipo=='googleapi']");
    if (dataValues_AtividadesAPI.length > 0 && checkConfigValue('gerenciaratividades')) {
        loadDataBaseApiAtividadesPro(dataValues_AtividadesAPI);
    } else {
        removeLocalStorageAtividades();
    }
    if (dataValues_OpenAI.length > 0 && checkConfigValue('ferramentasia')) {
        loadDataBaseApiPlataformAIPro(dataValues_OpenAI, 'openai');
    } else {
        removeLocalStoragePlataformAI('openai');
    }
    if (dataValues_Gemini.length > 0 && checkConfigValue('ferramentasia')) {
        loadDataBaseApiPlataformAIPro(dataValues_Gemini, 'gemini');
    } else {
        removeLocalStoragePlataformAI('gemini');
    }
}
function removeLocalStoragePlataformAI(plataform) { 
    localStorageRemovePro('configBasePro_'+plataform);
}
function loadDataBaseApiPlataformAIPro(dataValues, plataform = 'openai' ) { 
    var perfilSelected = (getOptionsPro('configBaseSelectedPro_'+plataform) && getOptionsPro('configBaseSelectedPro_'+plataform) <= dataValues.length) ? getOptionsPro('configBaseSelectedPro_'+plataform) : 0;
    var perfil = (dataValues && dataValues !== null && dataValues.length > 0 && typeof dataValues[perfilSelected] !== 'undefined' &&  typeof dataValues[perfilSelected].hasOwnProperty('KEY_USER')) 
                    ? dataValues[perfilSelected] 
                    : false;
    if (perfil && checkConfigValue('ferramentasia')) {
        localStorage.setItem('configBasePro_'+plataform, JSON.stringify({URL_API: perfil.URL_API, KEY_USER: perfil.KEY_USER}));
    } else {
        removeLocalStoragePlataformAI(plataform);
    }
}
function removeLocalStorageAtividades() { 
    localStorageRemovePro('configBasePro_atividades');
    localStorageRemovePro('configDataAtividadesPro');
    localStorageRemovePro('configDataAtividadesProcPro');
    removeOptionsPro('configBaseSelectedPro_atividades');
}
function loadDataBaseApiAtividadesPro(dataValues) { 
    var perfilSelected = (getOptionsPro('configBaseSelectedPro_atividades') && getOptionsPro('configBaseSelectedPro_atividades') <= dataValues.length) ? getOptionsPro('configBaseSelectedPro_atividades') : 0;
    var perfil = (dataValues && dataValues !== null && dataValues.length > 0 && typeof dataValues[perfilSelected] !== 'undefined' &&  typeof dataValues[perfilSelected].hasOwnProperty('KEY_USER')) 
                    ? dataValues[perfilSelected] 
                    : false;
    // console.log(perfil, perfilSelected, dataValues);
    if (perfil && checkConfigValue('gerenciaratividades')) {
        localStorage.setItem('configBasePro_atividades', JSON.stringify({URL_API: perfil.URL_API, KEY_USER: perfil.KEY_USER, CLIENT_ID: perfil.CLIENT_ID}));
    } else {
        removeLocalStorageAtividades();
    }
}
function loadDataBaseProStorage(items) { 
    if (typeof getParamsUrlPro === 'function') {
        if ( typeof items.dataValues !== 'undefined' && items.dataValues != '' && typeof getParamsUrlPro(window.location.href).acao_pro === 'undefined') {
            //localStorage.setItem('configBasePro', items.dataValues);
            
            var dataValues = JSON.parse(items.dataValues);
            loadScriptDataBasePro(dataValues);
        } else {
            removeLocalStorageAtividades();
        }
    }
}
function loadFontIcons(elementTo, target = $('html')) {
    var iconBoxSlim = (localStorage.getItem('seiSlim') || localStorage.getItem('seiSlim_editor')) ? true : false;
    var pathExtension = pathExtensionSEIPro();
    if (target.find('link[data-style="seipro-fonticon"]').length == 0 && target.find('style[data-style="seipro-fonticon"]').length == 0) {
        $("<link/>", {
            rel: "stylesheet",
            type: "text/css",
            datastyle: "seipro-fonticon",
            href: getUrlExtension("css/fontawesome.pro.min.css") 
        }).appendTo(target.find(elementTo));
        
        // O CSS deixa de ser marcacao: vira texto dentro de um <style> construido por DOM
        // API. O DOMPurify remove <style> de um fragmento, e afrouxar a config so por causa
        // disto enfraqueceria o argumento perante a AMO. De quebra some um defeito antigo --
        // faltava um "+" antes do '</style>', entao o bloco era injetado SEM tag de
        // fechamento e so funcionava porque o parser a fecha sozinha no fim do fragmento.
        var cssPro = `
    @font-face {
       font-family: "Font Awesome 5 Pro";
       font-style: normal;
       font-weight: 900;
       font-display: block;
       src: url(${pathExtension}webfonts/pro/fa-solid-900.eot) !important;
       src: url(${pathExtension}webfonts/pro/fa-solid-900.eot?#iefix) format("embedded-opentype"),url(${pathExtension}webfonts/pro/fa-solid-900.woff2) format("woff2"),url(${pathExtension}webfonts/pro/fa-solid-900.woff) format("woff"),url(${pathExtension}webfonts/pro/fa-solid-900.ttf) format("truetype"),url(${pathExtension}webfonts/pro/fa-solid-900.svg#fontawesome) format("svg") !important;
   }
   @font-face {
       font-family: "Font Awesome 5 Pro";
       font-style: normal;
       font-weight: 400;
       font-display: block;
       src: url(${pathExtension}webfonts/pro/fa-regular-400.eot) !important;
       src: url(${pathExtension}webfonts/pro/fa-regular-400.eot?#iefix) format("embedded-opentype"),url(${pathExtension}webfonts/pro/fa-regular-400.woff2) format("woff2"),url(${pathExtension}webfonts/pro/fa-regular-400.woff) format("woff"),url(${pathExtension}webfonts/pro/fa-regular-400.ttf) format("truetype"),url(${pathExtension}webfonts/pro/fa-regular-400.svg#fontawesome) format("svg") !important;
   }
` + (iconBoxSlim ? `
   @font-face {
       font-family: "Font Awesome 5 Pro";
       font-style: normal;
       font-weight: 300;
       font-display: block;
       src: url(${pathExtension}webfonts/pro/fa-light-300.eot) !important;
       src: url(${pathExtension}webfonts/pro/fa-light-300.eot?#iefix) format("embedded-opentype"), url(${pathExtension}webfonts/pro/fa-light-300.woff2) format("woff2"), url(${pathExtension}webfonts/pro/fa-light-300.woff) format("woff"), url(${pathExtension}webfonts/pro/fa-light-300.ttf) format("truetype"), url(${pathExtension}webfonts/pro/fa-light-300.svg#fontawesome) format("svg") !important;
   }
   @font-face {
       font-family: "Font Awesome 5 Duotone";
       font-style: normal;
       font-weight: 900;
       font-display: block;
       src: url(${pathExtension}webfonts/pro/fa-duotone-900.eot) !important;
       src: url(${pathExtension}webfonts/pro/fa-duotone-900.eot?#iefix) format("embedded-opentype"), url(${pathExtension}webfonts/pro/fa-duotone-900.woff2) format("woff2"), url(${pathExtension}webfonts/pro/fa-duotone-900.woff) format("woff"), url(${pathExtension}webfonts/pro/fa-duotone-900.ttf) format("truetype"), url(${pathExtension}webfonts/pro/fa-duotone-900.svg#fontawesome) format("svg") !important;
   }
` : '');
        // Mesmo motivo de divIconsLoginPro: este arquivo pode rodar sem o bloco do
        // sei-functions-pro.js, entao o <style> tambem e construido por DOM API, sem helper.
        var casaEstilo = target.find(elementTo);
        if (casaEstilo.length) {
            var elEstilo = document.createElement('style');
            elEstilo.setAttribute('type', 'text/css');
            elEstilo.setAttribute('data-style', 'seipro-fonticon');
            elEstilo.setAttribute('data-index', '5');
            elEstilo.textContent = cssPro;
            casaEstilo[0].appendChild(elEstilo);
        }
    }
}
function loadStylePro(url, elementTo) {
    if ($('link[data-style="seipro-style"]').length == 0) {
        $("<link/>", {
            rel: "stylesheet",
            type: "text/css",
            href: url
        }).appendTo(elementTo);
    }
}
function loadFilesUI() {
    if (typeof jQuery.ui === 'undefined') sproGetScript('js/lib/jquery-ui.min.js');
    loadStylePro(getUrlExtension('css/jquery-ui.css'), 'head');
}
function loadStyleDesign(body = $('body'), secondClass = false) {
    if (localStorage.getItem('seiSlim')) {
        body.addClass("seiSlim");
        if (secondClass) body.addClass("seiSlim_"+secondClass);
        if (localStorage.getItem('darkModePro')) {
            body.addClass("dark-mode");
        }
    }
}
if (!sproCedeAoModulo()) loadStyleDesign();
function pathExtensionSEIPro() {
    var URL_SPRO = getUrlExtension("js/sei-pro.js");
        URL_SPRO = URL_SPRO.toString().replace('js/sei-pro.js', '');
    return URL_SPRO;
}
function getPathExtensionPro() {
    if ($('script[data-config="config-seipro"]').length == 0) {
        var URL_SPRO = pathExtensionSEIPro();
        var manifest = getManifestExtension();
        var VERSION_SPRO = manifest.version;
        var NAMESPACE_SPRO = manifest.short_name;
        var URLPAGES_SPRO = manifest.homepage_url;
        setSessionNameSpace({URL_SPRO: URL_SPRO, NAMESPACE_SPRO: NAMESPACE_SPRO, URLPAGES_SPRO: URLPAGES_SPRO, VERSION_SPRO: VERSION_SPRO, ICON_SPRO: manifest.icons});
    }
}
function setSessionNameSpace(param) {
    sessionStorage.setItem((param.NAMESPACE_SPRO != 'SPro' ? 'new_extension' : 'old_extension'),  JSON.stringify(param));
}

function loadScriptPro() {
    getPathExtensionPro();
	if ( frmEditor.length || $('#divEditores').length || frmEditor5Exists ) {
        setTimeout(function () {
        	$(document).ready(function () {
                loadConfigPro();
                sproGetScript("js/lib/moment.min.js");
                sproGetScript("js/lib/jquery-qrcode-0.18.0.min.js");
                // O adapter precisa estar em place antes do editor, pois o editor
                // passa a depender de SeiProEditorAdapter para operar em CK4 e CK5
                // de forma transparente.
                // O adapter (mundo da pagina) auto-carrega seus modulos de
                // js/modules/editor/ via SeiProEditorAdapter.MODULES. Aqui so
                // garantimos a ordem adapter -> editor. NAO chamar loadModules
                // daqui: init.js roda no mundo isolado e nao enxerga o
                // window.SeiProEditorAdapter (definido no mundo da pagina).
                // Pacote TS do editor (js/editor/pagina.js) com o nucleo: ele faz o papel do adapter e do
                // monolito, entao nenhum dos dois e carregado (init_editor.js grava os ids no <html>).
                if ((document.documentElement.getAttribute('data-seipro-editor-ts') || '').split(',').indexOf('nucleo') === -1) {
                    sproGetScript("js/sei-pro-editor-adapter.js", function () {
                        sproGetScript("js/sei-pro-editor.js");
                    });
                }
                sproGetScript("js/sei-legis.js");
                console.log('loadScriptPro-Editor');
                loadFilesUI();
        	});
	    },500);
	} else {
        classBodyPro();
        loadFilesUI();
        loadFontIcons('head');
        sproGetScript("js/sei-pro.js");

        $(document).ready(function () {
            loadConfigPro();
            if (typeof moment !== 'undefined' && typeof moment().isoAddWeekdaysFromSet === 'undefined') sproGetScript("js/lib/moment-weekday-calc.js");
            // $.getScript(getUrlExtension("js/lib/moment-duration-format.min.js"));
            if (typeof loadAtividadesPro === 'undefined') sproGetScript("js/sei-pro-atividades.js");
            // Projetos novos (js/init_projetos.js, pacote Lab) marcam o <html>: o legado so carrega sem eles ou
            // com servidor do Atividades configurado (os dois convivem; o legado vira "Projetos (Atividades)").
            function servidorAtividadesConfiguradoPro() {
                try { var c = JSON.parse(localStorage.getItem('configBasePro_atividades')); return !!(c && typeof c === 'object' && typeof c.URL_API === 'string' && c.URL_API !== ''); } catch (e) { return false; }
            }
            if (typeof loadProjetosPro === 'undefined' && (!document.documentElement.hasAttribute('data-seipro-projetos') || servidorAtividadesConfiguradoPro())) sproGetScript("js/sei-pro-projetos.js");
            if (typeof loadPrescricoesPro === 'undefined') sproGetScript("js/sei-pro-prescricoes.js");
            // Ferramentas de PDF: so o lado que atende os pedidos da pagina.
            // A ferramenta em si (pdf.js, Tesseract, os motores) vive na pagina
            // da extensao e NAO entra na pagina do SEI -- se entrasse, um
            // segundo pdf.js sobrescreveria o window.pdfjsLib da pagina.
            //
            // O par deste arquivo e js/init_ferramentaspdf.js, que roda no mundo
            // ISOLADO (declarado no manifest) porque e o unico lado com acesso a
            // chrome.runtime. Os dois conversam por postMessage no documento.
            if (typeof window.loadFerramentasPdfPro === 'undefined') sproGetScript("js/sei-pro-ferramentaspdf.js");
            if (typeof Gantt === 'undefined') sproGetScript("js/lib/frappe-gantt.js");
            if (typeof jKanban === 'undefined') sproGetScript("js/lib/jkanban.min.js");
            if (typeof $().toolbar === 'undefined') sproGetScript("js/lib/jquery.toolbar.min.js");
            if (typeof $().tagsInput === 'undefined') sproGetScript("js/lib/jquery.tagsinput-revisited.js");
            if (typeof $.tablesorter === 'undefined') sproGetScript("js/lib/jquery.tablesorter.combined.min.js");
            if (typeof Chart === 'undefined') sproGetScript("js/lib/chart.min.js");
            if (typeof $().visible === 'undefined') sproGetScript("js/lib/jquery-visible.min.js");
        });
    }
}
if (!sproCedeAoModulo()) {
    if (getManifestExtension().short_name == 'SPro') {
        setTimeout(function(){
            if (sessionStorage.getItem('new_extension') === null){
                sproPortaoJqueryPro.depois(loadScriptPro);   // plugins e sei-pro.js so depois do jQuery pronto (SEI 3)
                // console.log('@@@ LOADING SPRO');
            } else {
                // console.log('&&&&&&& RECUSE SPRO');
                var URL_SPRO = pathExtensionSEIPro();
                var manifest = getManifestExtension();
                var VERSION_SPRO = manifest.version;
                var NAMESPACE_SPRO = manifest.short_name;
                setSessionNameSpace({URL_SPRO: URL_SPRO, NAMESPACE_SPRO: NAMESPACE_SPRO, VERSION_SPRO: VERSION_SPRO, ICON_SPRO: manifest.icons});
            }
        }, 1000);
    } else {
        sproPortaoJqueryPro.depois(loadScriptPro);
    }
}