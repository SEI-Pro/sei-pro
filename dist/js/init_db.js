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
// Dominios de SEI com tratamento proprio (antes em config_hosts.json). A mesma lista esta em sei-functions-pro.js.
var CONFIG_HOSTS_PRO = { matches: ['.sp.gov.br', '.antt.gov.br'] };
function getConfigHost(callback = false, callback_else = false) {
    setConfigHost(CONFIG_HOSTS_PRO, callback, callback_else);
}
function setConfigHost(host, callback, callback_else){
    var set_host = false;
    if (typeof host !== 'undefined' && host !== null &&typeof host.matches !== 'undefined' && host.matches !== null && host.matches.length > 0) {
        for (i = 0; i < host.matches.length; i++) {
            if (window.location.host.indexOf(host.matches[i]) !== -1) set_host = true;
        }
    }
    if (set_host && typeof callback === 'function') {
        sessionStorage.setItem('configHost_Pro', JSON.stringify(host));
        callback();
    } else if (!set_host && typeof callback_else === 'function') {
        callback_else();
    }
}
/* function appendIconEntidadeLogin() {
    if ($('#divAreaRestrita').length > 0 && $('#iconEntidade').length == 0) {
        $.getScript(getUrlExtension("js/lib/jquery-3.7.1.min.js"));
        if (typeof loadFunctionsPro === 'undefined') $.getScript(getUrlExtension("js/sei-functions-pro.js"));
        $.getScript(getUrlExtension("js/sei-pro-icons.js"));

    }
} */
function getParamsUrlPro(url) {
    var params = {};
    if (typeof url !== 'undefined' && url.indexOf('?') !== -1 && url.indexOf('&') !== -1) {
        var vars = url.split('?')[1].split('&');
        for (var i = 0; i < vars.length; i++) {
            var pair = vars[i].split('=');
            params[pair[0]] = decodeURIComponent(pair[1]);
        }
        return params;
    } else { return false; }
}
function setOptionsSEIPro(option_key, option_value) {
    chrome.storage.sync.get({
        dataValues: ''
    }, function(items) {
        var dataValues = ( items.dataValues != '' ) ? JSON.parse(items.dataValues) : []; 
        for (i = 0; i < dataValues.length; i++) {
            if (typeof dataValues[i]['configGeral'] !== 'undefined') {
                var configGeral = dataValues[i]['configGeral'];
                var checkChangeConfig = false;
                for (j = 0; j < configGeral.length; j++) {
                    if (configGeral[j]['name'] == option_key) {
                        option_value = (option_value == 'true') ? true : option_value;
                        option_value = (option_value == 'false') ? false : option_value;
                        dataValues[i]['configGeral'][j]['value'] = option_value;
                        checkChangeConfig = true;
                    }
                }
                if (!checkChangeConfig) {
                    dataValues[i]['configGeral'].push({name: option_key, value: option_value});
                }
            }
        }
        if (dataValues.length > 0) {
            chrome.storage.sync.set({
                dataValues: JSON.stringify(dataValues)
            }, function() {
                /* Sem esta checagem, a opcao parecia salva e nao estava (cota
                   do item, limite de escritas por hora). */
                if (chrome.runtime.lastError) {
                    console.warn('SEI Pro: nao foi possivel salvar a opcao - ' + chrome.runtime.lastError.message);
                    return;
                }
                /* So o que o mundo da pagina precisa: as opcoes e a base de
                   atividades. As outras credenciais nao vao para o
                   localStorage do SEI (o porque esta em cacheConfigPaginaPro,
                   em init.js - mantenha os dois iguais). */
                var paraPagina = [];
                for (var k = 0; k < dataValues.length; k++) {
                    if (typeof dataValues[k]['configGeral'] !== 'undefined') { paraPagina.push({configGeral: dataValues[k]['configGeral']}); }
                    else if (dataValues[k]['baseTipo'] == 'atividades') { paraPagina.push(dataValues[k]); }
                }
                localStorage.setItem('configBasePro', JSON.stringify(paraPagina)); 
            });
        }
    });
}
function getOptionsSEIPro(data) {
    if (data.type && (data.type == "NEW_BASE")) {
        var newItem = data.newItem;
        // console.log(newItem, data);

        chrome.storage.sync.get({
            dataValues: ''
        }, function(items) {
            var dataValues = ( items.dataValues != '' ) ? JSON.parse(items.dataValues) : [];  
            if (data.mode == 'insert' || data.mode == 'remove') {
                for (i = 0; i < dataValues.length; i++) {
                    if ( dataValues[i]['baseTipo'] == data.base) {
                        dataValues.splice(i,1);
                        i--;
                    }
                }
            }
            if (data.mode != 'remove') dataValues.push(newItem);
            // console.log(dataValues);
            chrome.storage.sync.set({
                dataValues: JSON.stringify(dataValues)
            }, function() {
                if (chrome.runtime.lastError) {
                    alert('N\u00e3o foi poss\u00edvel salvar a configura\u00e7\u00e3o da base: ' + chrome.runtime.lastError.message);
                    return;
                }
                if (data.alert) { 
                    if (data.mode == 'insert') {
                        alert('Configura\u00e7\u00f5es carregadas com sucesso!'); 
                    } else {
                        alert('Configura\u00e7\u00f5es removidas com sucesso!\n\n Recarregue a p\u00E1gina.'); 
                    }
                }
                if (typeof window.jQuery !== 'undefined') {
                    var urlHome = $(isNewSEI ? '#infraMenu' : '#main-menu').find('a[href*="controlador.php?acao=procedimento_controlar"]').attr('href');
                    if (typeof urlHome !== 'undefined') {
                        // localStorage.setItem('configBasePro_atividades', JSON.stringify({URL_API: newItem.url, KEY_USER: newItem.token}));
                        console.log({URL_API: newItem.url, KEY_USER: newItem.token});
                        setTimeout(function(){ 
                            console.log('saved OptionsSEIPro'); 
                            window.location.href = urlHome;
                        }, 1500);
                    }
                }
            });
        });
    }
}
function changeBasePro() {
    var url_param = getParamsUrlPro(window.location.href);
    if (typeof url_param.acao_pro !== 'undefined' && url_param.acao_pro == 'change_database' && typeof url_param.url !== 'undefined') {
        if (url_param.base == 'atividades') {
            var perfilLoginAtiv = JSON.parse(localStorage.getItem('configBasePro_atividades'));
            var param = {
                base: 'atividades',
                mode: 'insert',
                url: url_param.url,
                token: perfilLoginAtiv.KEY_USER
            };
            var baseName = 'Atividades';
            var data = { 
                type: "NEW_BASE", 
                mode: param.mode, 
                base: param.base, 
                alert: false, 
                newItem: {
                    "baseName": baseName,
                    "baseTipo": param.base,
                    "conexaoTipo": "api",
                    "CLIENT_ID": "",
                    "API_KEY": "",
                    "spreadsheetId": "",
                    "URL_API": param.url,
                    "KEY_USER": param.token
                }
            };
            // console.log(data);
            getOptionsSEIPro(data);
        }
    }
}
function observeAcaoPro() {
    var param = getParamsUrlPro(window.location.href);
    var manifest = getManifestExtension();
    if (typeof param.acao_pro !== 'undefined' && param.acao_pro == 'set_database' && typeof param.token !== 'undefined' && typeof param.url !== 'undefined') {
        if (param.base == 'atividades') {
            var baseName = manifest.short_name;
            var typeconnect = (param.token == '') ? 'googleapi' : 'api';
            var client_id = (param.token == '') ? param.client_id : '';
            var alert = (param.token == '') ? false : true;
            var data = { 
                type: "NEW_BASE", 
                mode: param.mode, 
                base: param.base, 
                alert: alert, 
                newItem: {
                    "baseName": baseName,
                    "baseTipo": param.base,
                    "conexaoTipo": typeconnect,
                    "CLIENT_ID": client_id,
                    "API_KEY": "",
                    "spreadsheetId": "",
                    "URL_API": param.url,
                    "KEY_USER": param.token
                }
            };
            // console.log(data);
            getOptionsSEIPro(data);
        } else if (param.base == 'openai') {
            var data = { 
                type: "NEW_BASE", 
                mode: param.mode, 
                base: param.base, 
                alert: true, 
                newItem: {
                    "baseName": "Open AI (Chat GPT)",
                    "baseTipo": "openai",
                    "conexaoTipo": "api",
                    "CLIENT_ID": "",
                    "API_KEY": "",
                    "spreadsheetId": "",
                    "URL_API": param.url,
                    "KEY_USER": param.token
                }
            };
            // console.log(data);
            getOptionsSEIPro(data);
        } else if (param.base == 'gemini') {
            var data = { 
                type: "NEW_BASE", 
                mode: param.mode, 
                base: param.base, 
                alert: true, 
                newItem: {
                    "baseName": "Gemini (Google)",
                    "baseTipo": "gemini",
                    "conexaoTipo": "api",
                    "CLIENT_ID": "",
                    "API_KEY": "",
                    "spreadsheetId": "",
                    "URL_API": param.url,
                    "KEY_USER": param.token
                }
            };
            // console.log(data);
            getOptionsSEIPro(data);
        }
    } else if (typeof param.acao_pro !== 'undefined' && param.acao_pro == 'set_option' && typeof param.option_key !== 'undefined' && typeof param.option_value !== 'undefined') {
        setOptionsSEIPro(param.option_key, param.option_value);
    }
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
function getManifestExtension() {
    if (typeof browser === "undefined") {
        return chrome.runtime.getManifest();
    } else {
        return browser.runtime.getManifest();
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
function loadRepairPwdNewSei() {
    if (verifyConfigValue('autopreenchersenha') && window.location.href.indexOf('sip/login.php') !== -1 && $('#divIdentificacaoSistema').length) {
        $('#pwdSenha').hide();
        $('input[type="password"]').show().attr('autocomplete','current-password').css({
            fontSize: '2em',
            height: 'calc(1em + .75rem)',
            borderTopLeftRadius: '0',
            borderBottomLeftRadius: '0'
        }).addClass('form-control masked').on('change',function(){ $('#pwdSenha').val($(this).val()).trigger('change'); });
        console.log('loadRepairPwdNewSei');
    }
}
// Listas que so o SEI conhece (hipoteses legais), lidas pelo sei-functions-pro.js (mundo da pagina, sem chrome.*) e entregues por
// postMessage. Ficam em chrome.storage.local, por endereco do SEI, para a pagina de opcoes montar o combo. O endereco vem do proprio
// frame (nunca da mensagem) e o conteudo e reduzido a texto.
function ouvirListasSeiPro() {
    window.addEventListener('message', function (ev) {
        if (ev.source !== window || !ev.data || typeof ev.data.seiProListas !== 'object' || ev.data.seiProListas === null) return;
        var bruta = ev.data.seiProListas.hipoteses;
        if (!Array.isArray(bruta)) return;
        var hipoteses = [];
        for (var i = 0; i < bruta.length && hipoteses.length < 300; i++) {
            var h = bruta[i];
            if (!h || typeof h.id !== 'string' || typeof h.nome !== 'string') continue;
            var nivel = (h.nivel === 2) ? 2 : 1;
            hipoteses.push({ id: h.id.slice(0, 20), nome: h.nome.slice(0, 300), nivel: nivel });
        }
        if (!hipoteses.length) return;
        var host = window.location.host;
        chrome.storage.local.get({ listasSei: {} }, function (items) {
            var listas = (items.listasSei && typeof items.listasSei === 'object') ? items.listasSei : {};
            listas[host] = { hipoteses: hipoteses, atualizadoEm: Date.now() };
            chrome.storage.local.set({ listasSei: listas });
        });
    });
}
function loadScriptProDB() {
    observeAcaoPro();
    ouvirListasSeiPro();
    changeBasePro();
    // getConfigHost(appendIconEntidadeLogin);
    getPathExtensionPro();
    // loadRepairPwdNewSei();
}
// Copia do modulo numa pagina sem jQuery (documento_visualizar: o modulo nao injeta a jQuery da extensao): nada
// a fazer aqui. Na extensao o jQuery sempre vem antes e SEIPRO_MODULO e invisivel: nada muda.
if (!sproCedeAoModulo() && !(typeof window.SEIPRO_MODULO !== 'undefined' && typeof $ === 'undefined')) {
    if (getManifestExtension().short_name == 'SPro') {
        setTimeout(function(){
            if (sessionStorage.getItem('new_extension') === null){
                loadScriptProDB();
            } else {
                chrome.storage.sync.get({
                    dataValues: ''
                }, function(items) {
                    var dataValues = ( items.dataValues != '' ) ? JSON.parse(items.dataValues) : [];
                    console.log(dataValues);
                    sessionStorage.setItem('config_transition',  JSON.stringify(dataValues));
                });
            }
        }, 1000);
    } else {
        loadScriptProDB();
    }
}