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
function loadStyleDesign() {
    var body = document.body;
    if (localStorage.getItem('seiSlim')) {
        body.classList.add("seiSlim");
        body.classList.add("seiSlim_html");
        if (localStorage.getItem('darkModePro')) {
            body.classList.add("dark-mode");
            var script = {
                type: 'text/css', style: document.createElement('style'), 
                content:  '   p.Texto_Fundo_Cinza_Maiusculas_Negrito, \n'
                         +'   p.Texto_Fundo_Cinza_Negrito, \n'
                         +'   p .ancoraSei, \n'
                         +'   p.Item_Nivel1 { \n'
                         +'       background-color: #e5e5e566 !important;  \n'
                         +'   } \n'
                         +'   .dark-mode-color-black, \n'
                         +'   .dark-mode-color-black * { \n'
                         +'       color: #000 !important;  \n'
                         +'   } \n'
                         +'   .dark-mode-color-white, \n'
                         +'   .dark-mode-color-white * { \n'
                         +'       color: #fff !important;  \n'
                         +'   } \n'
                         +'   .pageBreakPro { background: #6f7071; height: 15px; } \n',
                append: function() {
                  this.style.type = this.type;
                  this.style.appendChild(document.createTextNode(this.content));
                  document.head.appendChild(this.style);
              }}; script.append();
              initRepareBgTableColor();
        }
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
function initLinhaNumerada(TimeOut = 9000) {
    if (TimeOut <= 0) { return; }
    if (typeof parent.parent.getLinhaNumerada !== 'undefined') { 
        parent.parent.getLinhaNumerada();
    } else if (parent.window.name != 'ifrConteudoVisualizacao') {
        setTimeout(function(){ 
            initLinhaNumerada(TimeOut - 100); 
            if(typeof verifyConfigValue !== 'undefined' && verifyConfigValue('debugpage')) console.log('Reload initLinhaNumerada'); 
        }, 500);
    }
}
function initRepareBgTableColor(TimeOut = 9000) {
    if (TimeOut <= 0) { return; }
    if (typeof parent.parent.getBrightnessColor !== 'undefined') { 
        repareBgTableColor();
    } else {
        setTimeout(function(){ 
            initRepareBgTableColor(TimeOut - 100); 
            if(typeof verifyConfigValue !== 'undefined' && verifyConfigValue('debugpage'))console.log('Reload repareBgTableColor'); 
        }, 500);
    }
}
function repareBgTableColor() {
    $('body').find('span[style*="background-color"], tr[style*="background-color"],td[style*="background-color"]').each(function(){
        setBgTableColor(this);
    });
}
function setBgTableColor(this_) {
    var bgColor = $(this_).css('background-color');
    if (typeof bgColor !== 'undefined' && bgColor !== null) {
        var brightness = parent.parent.getBrightnessColor(parent.parent.rgbToHexString(bgColor));
        var textColour = (brightness > 125) ? 'black' : 'white';
        $(this_).addClass('dark-mode-color-'+textColour);
    }
}
if (!sproCedeAoModulo()) {
    loadStyleDesign();
    initLinhaNumerada();
}

// if (typeof jmespath === 'undefined') $.getScript(getUrlExtension("js/lib/jmespath.min.js"));
// if (typeof loadSEIProVisualizacao === 'undefined') $.getScript(getUrlExtension("js/sei-pro-visualizacao.js"));