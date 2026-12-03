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
function getUrlExtension(url) {
    if (typeof browser === "undefined") {
        return chrome.runtime.getURL(url);
    } else {
        return browser.runtime.getURL(url);
    }
}
function pathExtensionSEIPro() {
    var URL_SPRO = getUrlExtension("js/sei-pro.js");
        URL_SPRO = URL_SPRO.toString().replace('js/sei-pro.js', '');
    return URL_SPRO;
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

        var htmlStyleFont = '<style type="text/css" data-style="seipro-fonticon" data-index="3">'+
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
function verifyConfigValue(name) {
    var configBasePro = ( typeof localStorage.getItem('configBasePro') !== 'undefined' && localStorage.getItem('configBasePro') != '' ) ? JSON.parse(localStorage.getItem('configBasePro')) : [];
    var dataValuesConfig = (typeof jmespath !== 'undefined') ? jmespath.search(configBasePro, "[*].configGeral | [0]") : false;
        dataValuesConfig = (typeof jmespath !== 'undefined') ? jmespath.search(dataValuesConfig, "[?name=='"+name+"'].value | [0]") : false;
        dataValuesConfig = (dataValuesConfig !== null) ? dataValuesConfig : false;
    
    if (dataValuesConfig == true ) {
        return true;
    } else {
        return false;
    }
}
function initNewIcons(TimeOut = 9000) {
    if (TimeOut <= 0) { return; }
    if (typeof parent.insertNewIcons !== 'undefined' ) { 
        parent.insertNewIcons();
    } else {
        setTimeout(function(){ 
            initNewIcons(TimeOut - 100); 
            if(typeof verifyConfigValue !== 'undefined' && verifyConfigValue('debugpage'))console.log('Reload initNewIcons', typeof parent.insertNewIcons); 
        }, 500);
    }
}
function loadStyleDesign() {
    var body = document.body;
    if (localStorage.getItem('seiSlim')) {
        body.classList.add("seiSlim");
        body.classList.add("seiSlim_view");
        if (localStorage.getItem('darkModePro')) {
            body.classList.add("dark-mode");
        }
        if (localStorage.getItem('seiBtnRight')) {
            body.classList.add("seiBtnRight");
        }
        if (localStorage.getItem('iconLabel')) {
            body.classList.add("seiIconLabel");
        }
        // initNewIcons();
    }
}
if (!sproCedeAoModulo()) {
    loadStyleDesign();
    loadFontIcons('head');
    setTimeout(() => {
        if ($('#ifrConteudoVisualizacao, #ifrVisualizacao').length) {
            loadFontIcons('head', $('#ifrConteudoVisualizacao, #ifrVisualizacao').contents());
        }
    }, 500);
    if (typeof loadFunctionsPro === 'undefined') sproGetScript("js/sei-functions-pro.js");
    if (typeof loadSEIProVisualizacao === 'undefined') sproGetScript("js/sei-pro-visualizacao.js");
}
