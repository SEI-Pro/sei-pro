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
const compareVersionNumbers_initall = (v1, v2) => /^\d+(\.\d+)*$/.test(v1) && /^\d+(\.\d+)*$/.test(v2) ? ((a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const n1 = +a[i] || 0, n2 = +b[i] || 0; if (n1 !== n2) return n1 > n2 ? 1 : -1; } return 0; })(v1.split('.'), v2.split('.')) : NaN;
var isNewSEI = $('#divInfraSidebarMenu ul#infraMenu').length ? true : false;
var isSEI_5 = isNewSEI && sessionStorage.getItem('versaoSei') && compareVersionNumbers_initall(sessionStorage.getItem('versaoSei'),'5') >= 0 ? true : false;
var frmEditor = isSEI_5 ? $('.infra-editor__editor-completo') : $('#frmEditor');

// O init_all.js e o init.js pedem o sei-functions-pro.js para o mundo da pagina, e a ordem entre os dois nao e
// garantida: no SEI 4.1.5 o init.js chegou a executar ANTES deste arquivo no topo (Controle de Processos e
// processo). Uma segunda copia no mesmo documento nunca executa nada - morre em "Identifier 'loadFunctionsPro'
// has already been declared" -, entao quem pede primeiro marca sfpPedidoPaginaPro (global do mundo isolado da
// extensao, que os dois arquivos compartilham no mesmo documento) e o outro nao pede de novo. O <script> ainda
// no DOM cobre um pedido feito por outro caminho que ainda nao terminou de carregar.
if (!sproCedeAoModulo()) {
    if (!frmEditor.length
        // && (!isNewSEI || (isNewSEI && typeof loadFunctionsPro === 'undefined'))
        && !window.sfpPedidoPaginaPro && !document.querySelector('script[src*="/js/sei-functions-pro.js"]')
    ) { window.sfpPedidoPaginaPro = true; sproGetScript("js/sei-functions-pro.js"); }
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
function loadFontIcons(elementTo, target = $('html')) {
    var iconBoxSlim = (localStorage.getItem('seiSlim')) ? true : false;
    var pathExtension = pathExtensionSEIPro();
    if (target.find('link[data-style="seipro-fonticon"]').length == 0 && target.find('style[data-style="seipro-fonticon"]').length == 0) {
        $("<link/>", {
            rel: "stylesheet",
            type: "text/css",
            datastyle: "seipro-fonticon",
            href: getUrlExtension("css/fontawesome.pro.min.css") 
        }).appendTo(target.find(elementTo));
        
        var htmlStyleFont = '<style type="text/css" data-style="seipro-fonticon" data-index="1">'+
                            '    @font-face {\n'+
                            '       font-family: "Font Awesome 5 Pro";\n'+
                            '       font-style: normal;\n'+
                            '       font-weight: 900;\n'+
                            '       font-display: block;\n'+
                            '       src: url('+pathExtension+'webfonts/pro/fa-solid-900.eot) !important;\n'+
                            '       src: url('+pathExtension+'webfonts/pro/fa-solid-900.eot?#iefix) format("embedded-opentype"),url('+pathExtension+'webfonts/pro/fa-solid-900.woff2) format("woff2"),url('+pathExtension+'webfonts/pro/fa-solid-900.woff) format("woff"),url('+pathExtension+'webfonts/pro/fa-solid-900.ttf) format("truetype"),url('+pathExtension+'webfonts/pro/fa-solid-900.svg#fontawesome) format("svg") !important;\n'+
                            '   }\n'+
                            '   @font-face {\n'+
                            '       font-family: \"Font Awesome 5 Pro";\n'+
                            '       font-style: normal;\n'+
                            '       font-weight: 400;\n'+
                            '       font-display: block;\n'+
                            '       src: url('+pathExtension+'webfonts/pro/fa-regular-400.eot) !important;\n'+
                            '       src: url('+pathExtension+'webfonts/pro/fa-regular-400.eot?#iefix) format("embedded-opentype"),url('+pathExtension+'webfonts/pro/fa-regular-400.woff2) format("woff2"),url('+pathExtension+'webfonts/pro/fa-regular-400.woff) format("woff"),url('+pathExtension+'webfonts/pro/fa-regular-400.ttf) format("truetype"),url('+pathExtension+'webfonts/pro/fa-regular-400.svg#fontawesome) format("svg") !important;\n'+
                            '   }\n'+
                            (iconBoxSlim ?
                            '   @font-face { \n'+
                            '       font-family: "Font Awesome 5 Pro";\n'+
                            '       font-style: normal;\n'+
                            '       font-weight: 300;\n'+
                            '       font-display: block;\n'+
                            '       src: url('+pathExtension+'webfonts/pro/fa-light-300.eot) !important;\n'+
                            '       src: url('+pathExtension+'webfonts/pro/fa-light-300.eot?#iefix) format("embedded-opentype"), url('+pathExtension+'webfonts/pro/fa-light-300.woff2) format("woff2"), url('+pathExtension+'webfonts/pro/fa-light-300.woff) format("woff"), url('+pathExtension+'webfonts/pro/fa-light-300.ttf) format("truetype"), url('+pathExtension+'webfonts/pro/fa-light-300.svg#fontawesome) format("svg") !important; }\n'+
                            '   }\n'+
                            '   @font-face {\n'+
                            '       font-family: \"Font Awesome 5 Duotone\";\n'+
                            '       font-style: normal;\n'+
                            '       font-weight: 900;\n'+
                            '       font-display: block;\n'+
                            '       src: url('+pathExtension+'webfonts/pro/fa-duotone-900.eot) !important;\n'+
                            '       src: url('+pathExtension+'webfonts/pro/fa-duotone-900.eot?#iefix) format(\"embedded-opentype\"), url('+pathExtension+'webfonts/pro/fa-duotone-900.woff2) format("woff2"), url('+pathExtension+'webfonts/pro/fa-duotone-900.woff) format("woff"), url('+pathExtension+'webfonts/pro/fa-duotone-900.ttf) format("truetype"), url('+pathExtension+'webfonts/pro/fa-duotone-900.svg#fontawesome) format("svg") !important; }\n'+
                            '   }\n'
                            : '')
                            '</style>';
        target.find('head').append(htmlStyleFont);
    }
}
function loadStylePro(url, elementTo) {
    if ($('link[data-style="seipro-style"]').length == 0) {
        $("<link/>", {
            rel: "stylesheet",
            type: "text/css",
            datastyle: "seipro-style",
            href: url
        }).appendTo(elementTo);
    }
}
function loadFilesUI() {
    if (typeof jQuery.ui === 'undefined') sproGetScript('js/lib/jquery-ui.min.js');
    loadStylePro(getUrlExtension('css/jquery-ui.css'), 'head');
}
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
function _P() { // get  Session Name Space
    return JSON.parse(sessionStorage.getItem('new_extension'));
}
function loadStyleDesign() {
    var body = document.body;
    if (localStorage.getItem('seiSlim')) {
    // if (localStorage.getItem('seiSlim') && !isNewSEI) {
        body.classList.add("seiSlim");
        body.classList.add("seiSlim_parent");
        if (document.getElementById("divInfraAreaTelaE") === null) body.classList.add("seiSlim_view");
        if (localStorage.getItem('darkModePro')) {
            body.classList.add("dark-mode");
        }
    }
}
function divDialogsPro() {
    var html_box = '<div class="divBoxPro" style="display: none;">'
                            +'  <div id="alertaBoxPro" style="display: none;"></div>'
                            +'  <div id="dialogBoxPro" style="display: none;"></div>'
                            +'  <div id="configBoxPro" style="display: none;"></div>'
                            +'  <div id="iframeBoxPro" style="display: none;"></div>'
                            +'  <div id="editorBoxPro" style="display: none;"></div>'
                            +'  <div id="printBoxPro" class="ck-content" style="display: none;"></div>'
                            +'</div>';
    $('.divBoxPro').remove();
    $('body').append(html_box);
}
function loadScriptProAll() {
    getPathExtensionPro();
    divDialogsPro();
    loadFilesUI();
	if (!frmEditor.length) {
        loadFontIcons('head');
        if (typeof jmespath === 'undefined') sproGetScript("js/lib/jmespath.min.js");
        // Sem "typeof DOMPurify": aqui e o mundo ISOLADO, onde o manifest ja carregou o purify, e a guarda
        // dava sempre falso -- o purify nunca chegava ao mundo da PAGINA, onde o sei-pro-all.js e o htmlPro
        // rodam (mesma armadilha documentada no init_arvore.js). O <script> ja no DOM evita pedir duas vezes.
        if (!document.querySelector('script[src*="/js/lib/purify.min.js"]')) sproGetScript("js/lib/purify.min.js");
        if (typeof moment === 'undefined') sproGetScript("js/lib/moment.min.js");
        if (typeof $.tablesorter === 'undefined') sproGetScript("js/lib/jquery.tablesorter.combined.min.js");
        if (typeof $().chosen === 'undefined') sproGetScript("js/lib/chosen.jquery.min.js");
        // chosenImage (djgrant/chosen-image): antes vinha colado no fim do chosen.jquery.min.js; agora e arquivo proprio, e o
        // chosen e o do fork hanoii sem alteracao (docs/bibliotecas-terceiros.md). O teste e pelo DOM, como o do purify: no mundo
        // isolado o manifest ja o carregou e um "typeof" daria sempre falso. So precisa do jQuery; o chosen, so ao ser chamado.
        if (!document.querySelector('script[src*="/js/lib/chosenImage.jquery.js"]')) sproGetScript("js/lib/chosenImage.jquery.js");
        if (typeof Favico === 'undefined') sproGetScript("js/lib/favico-0.3.10.min.js");
        if (typeof loadSEIProAll === 'undefined') sproGetScript("js/sei-pro-all.js");
    }
}
if (!sproCedeAoModulo()) {
    if (getManifestExtension().short_name == 'SPro') {
        setTimeout(function(){
            if (sessionStorage.getItem('new_extension') === null){
                loadScriptProAll();
            } else {
                var URL_SPRO = pathExtensionSEIPro();
                var manifest = getManifestExtension();
                var VERSION_SPRO = manifest.version;
                var NAMESPACE_SPRO = manifest.short_name;
                setSessionNameSpace({URL_SPRO: URL_SPRO, NAMESPACE_SPRO: NAMESPACE_SPRO, VERSION_SPRO: VERSION_SPRO, ICON_SPRO: manifest.icons});
            }
        }, 1000);
    } else {
        loadScriptProAll();
    }
    loadStyleDesign();
}