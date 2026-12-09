const loadFunctionsPro = true;
// Modulo SEI Pro: quando o modulo (instalado no servidor do SEI) esta na pagina, a copia da extensao (mundo isolado) cede.
// Mesma funcao de init_all.js (modulo-sei/tests/verificar-sfp.ts confere). Sem a meta do modulo, nada muda.
function sproCedeAoModulo() {
    var meta = document.head ? document.head.querySelector(':scope > meta') : null;
    if (!meta || meta.getAttribute('name') !== 'seipro-modulo') return false;
    return typeof window.SEIPRO_MODULO === 'undefined';
}
// Chrome com o evento "unload" desativado (Permissions-Policy): o jQuery do SEI (3.7) registra um "unload" na janela do
// iframe toda vez que a consulta alterna entre o documento da pagina e o de um iframe, o que o SEI Pro faz o tempo todo
// (arvore, visualizacao, atividades) e enche o console de "Permissions policy violation: unload is not allowed".
// Aqui so se descarta esse registro especifico (handler minusculo que apenas chama uma funcao, o `setDocument` do jQuery);
// "unload" de qualquer outro codigo, inclusive do proprio SEI, segue intacto.
if (!sproCedeAoModulo()) { (function silenciarUnloadDoJqueryPro() {
    var ehHandlerDoJquery = function (fn) {
        try { return /^function\s*\w*\s*\(\s*\)\s*\{\s*\w+\(\s*\)\s*;?\s*\}$/.test(Function.prototype.toString.call(fn)); } catch (e) { return false; }
    };
    var tratarJanela = function (win, nivel) {
        try {
            if (!win || nivel > 3) { return; }
            if (!win.__sproUnloadJquery && typeof win.addEventListener === 'function') {
                var original = win.addEventListener;
                win.addEventListener = function (tipo, fn) {
                    if (tipo === 'unload' && typeof fn === 'function' && ehHandlerDoJquery(fn)) { return; }
                    return original.apply(this, arguments);
                };
                win.__sproUnloadJquery = true;
                // iframes que carregam depois, dentro desta janela
                win.document.addEventListener('load', function (ev) {
                    var t = ev.target;
                    if (t && (t.tagName === 'IFRAME' || t.tagName === 'FRAME')) { tratarJanela(t.contentWindow, nivel + 1); }
                }, true);
            }
            var frames = win.document.querySelectorAll('iframe, frame');
            for (var i = 0; i < frames.length; i++) { tratarJanela(frames[i].contentWindow, nivel + 1); }
        } catch (e) { /* iframe de outra origem: nao se aplica */ }
    };
    try {
        tratarJanela(window, 0);
        if (window.__sproUnloadJqueryObs) { return; }
        window.__sproUnloadJqueryObs = true;
        new MutationObserver(function (mutacoes) {
            // so quando entra um iframe: a pagina do SEI muda o tempo todo e o resto nao interessa
            var novoFrame = mutacoes.some(function (m) {
                return Array.prototype.some.call(m.addedNodes, function (n) {
                    return n.nodeType === 1 && (n.tagName === 'IFRAME' || n.tagName === 'FRAME' || (n.querySelector && n.querySelector('iframe, frame')));
                });
            });
            if (novoFrame) { tratarJanela(window, 0); }
        }).observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) { /* sem DOM ainda */ }
})(); }
var dadosProcessoPro = window.dadosProcessoPro || {};
var dialogBoxPro = false;
var configBoxPro = false;
var alertBoxPro = false;
var iframeBoxPro = false;
var editorBoxPro = false;
var linksArvore = [];
var delayCrash = false;
var isNewSEI = sproCedeAoModulo() ? false : getIsNewSEI(); // getIsNewSEI grava em optionsPro: na copia que cede nao grava nada
// As globais abaixo (isSEI_5, divComandos, ifrVisualizacao_, targetIframeVisualizacao_...) dependem da
// versao do SEI guardada no sessionStorage, que so era gravada pelo initSeiPro do Controle de Processos.
// Numa aba que abre o processo sem passar por ele (link colado, favorito, pesquisa em aba nova), a versao
// ainda nao existia e as globais congelavam no valor do SEI 3: no SEI 4.1 a arvore ficava sem "Dividir em
// duas linhas" e sem os paineis de dados do processo. O logo da barra do sistema traz a versao no title
// (SEI 3, 4 e 5): quando ele esta na pagina, grava a versao antes de calcular as globais.
if (!sproCedeAoModulo()) { if (!getSeiVersionPro() && $('img[title*="Sistema Eletr\u00F4nico de Informa\u00E7\u00F5es - Vers\u00E3o"]').length) setSeiVersionPro(); }
var isSEI_5 = isNewSEI && getSeiVersionPro() && compareVersionNumbers(getSeiVersionPro(),'5') >= 0 ? true : false;
const lnkInfraUnidade = $('#lnkInfraUnidade').attr('onclick');
const infra_unidade_atual = lnkInfraUnidade ? getParamsUrlPro(lnkInfraUnidade.split("'")[1]).infra_unidade_atual : null;
var siglaUnidadeAtual = isNewSEI ? $('#lnkInfraUnidade').text().trim() : $('#selInfraUnidades').find('option:selected').text().trim();
var frmEditor = isSEI_5 ? $('.infra-editor__editor-completo') : $('#frmEditor');
var idUnidade = isNewSEI ? infra_unidade_atual : $('#selInfraUnidades').val();
var divInformacao = isNewSEI ? '#divArvoreInformacao' : '#divInformacao';
var ancoraArvoreDownload = isNewSEI ? 'a.ancoraVisualizacaoArvore' : 'a.ancoraArvoreDownload';
var infraBarraComandos = isNewSEI ? '.barraBotoesSEI' : '.infraBarraComandos';
var divComandos = isNewSEI && getSeiVersionPro() && compareVersionNumbers(getSeiVersionPro(),'4.1.0') >= 0 ? '#divBotoesControleProcessos' : '#divComandos';
/*
 * A linha acima e avaliada no TOPO do arquivo, e nesse instante o
 * sessionStorage pode ainda nao ter a versao do SEI -- ela e gravada por
 * setSeiVersionPro(), que roda depois. Quando isso acontece, a global fica
 * congelada em '#divComandos', seletor que NAO existe no SEI 4.1+, e todos os
 * botoes da barra de acoes deixam de ser injetados: o append acontece sobre
 * um seletor que nao casa nada, sem erro nenhum no console. O sintoma e a
 * tela de Controle de Processos sem nenhum icone do SEI Pro ate o usuario
 * recarregar a pagina e a versao ja estar em cache.
 *
 * Esta funcao reavalia a global quando a informacao ja existe. E chamada de
 * initSeiPro(), que roda com o DOM pronto.
 */
var ifrVisualizacao_ = isNewSEI && getSeiVersionPro() && compareVersionNumbers(getSeiVersionPro(),'4.1.0') >= 0 ? 'ifrConteudoVisualizacao' : 'ifrVisualizacao';
var targetIframeVisualizacao_ = isSEI_5 ? 'ifrConteudoVisualizacao' : 'ifrVisualizacao';
var $ifrVisualizacao = '#'+ifrVisualizacao_;
// A partir do SEI 4.1 o documento e os formularios abrem num iframe ANINHADO:
// #ifrConteudoVisualizacao (barra #divArvoreAcoes) > #ifrVisualizacao. Vale para o 4.1.x e
// para o 5.x; antes do 4.1 o proprio $ifrVisualizacao ja e o frame do conteudo. A deteccao e
// pela PRESENCA do iframe interno, e nao por isSEI_5: tratar so o SEI 5 deixava o 4.1 procurando
// formularios, anexos e a capa no frame da barra, onde eles nao existem.
function getIframeVisualizacaoPro() {
    var ifrConteudo = $($ifrVisualizacao);
    if (ifrVisualizacao_ !== 'ifrVisualizacao' && ifrConteudo.length) {
        var ifrInterno = ifrConteudo.contents().find('#ifrVisualizacao');
        if (ifrInterno.length) { return ifrInterno; }
    }
    return ifrConteudo;
}
function getContentsVisualizacaoPro() {
    return getIframeVisualizacaoPro().contents();
}
// Janela da tela do processo (a que tem o #ifrArvore). O HTML que o SEI Pro injeta no
// visualizador chama parent.xxx(): no SEI 3.x esse parent ja e a tela do processo, mas a partir
// do SEI 4.1 o documento fica aninhado e o parent vira o #ifrConteudoVisualizacao, que nao tem
// a arvore nem os dados do processo. Sobe na hierarquia ate achar o #ifrArvore.
function getJanelaProcessoPro() {
    var janela = window;
    while (janela) {
        try {
            if (janela.document.getElementById('ifrArvore')) { return janela; }
        } catch (e) { break; }
        if (janela === janela.parent) { break; }
        janela = janela.parent;
    }
    return window;
}
// Na tela do processo este arquivo roda em DUAS copias: a do manifest (content script, mundo
// isolado) e a do $.getScript de init_all.js (mundo da pagina). Cada uma liga os proprios handlers
// da visualizacao. So a copia da pagina enxerga os dados da arvore (arrayLinksArvore,
// parent.linksArvore) e as funcoes do SEI: na isolada a lista de links e vazia e
// updateDadosArvoreIframe faz attr('src', null) no mesmo #frmCheckerProcessoPro que a outra copia
// esta usando. Por isso os handlers que gravam dados ou acumulam linhas ficam com uma copia so.
// Runtime da extensao, ou null no mundo da pagina. Nao basta existir browser.runtime.getURL: outra extensao ou
// script da pagina pode definir um 'browser' falso no mundo da pagina (ex.: um Proxy em que todo metodo devolve
// Promise). A copia da pagina tomava esse objeto pelo runtime e montava URL_SPRO como "[object Promise]": os icones
// da barra saiam com src="[object Promise]icons/menu/...". So vale o runtime cuja getURL devolve uma URL de extensao.
function getRuntimeExtensaoPro() {
    var candidatos = [];
    try { if (typeof chrome !== 'undefined' && chrome && chrome.runtime) { candidatos.push(chrome.runtime); } } catch (e) {}
    try { if (typeof browser !== 'undefined' && browser && browser.runtime) { candidatos.push(browser.runtime); } } catch (e) {}
    for (var i = 0; i < candidatos.length; i++) {
        try {
            var url = (typeof candidatos[i].getURL === 'function') ? candidatos[i].getURL('') : null;
            if (typeof url === 'string' && /^[a-z-]+-extension:\/\/[^\/]+\//.test(url)) { return candidatos[i]; }
        } catch (e) {}
    }
    return null;
}
function isCopiaIsoladaPro() {
    return getRuntimeExtensaoPro() !== null;
}
// A copia da pagina marca o <html> (visivel aos dois mundos) quando registra a visualizacao; se ela
// nao chegou a registrar, a copia isolada continua responsavel, como antes.
function isCopiaResponsavelVisualizacaoPro() {
    return !isCopiaIsoladaPro() || document.documentElement.getAttribute('data-spro-visualizacao') !== 'pagina';
}
// O SEI 4 e o 5 carregam o Bootstrap 4 depois do jQuery UI, e o plugin de botao do Bootstrap toma o nome $.fn.button.
// O dialogo do jQuery UI monta os botoes (e o de fechar do titulo) com .button(): caia no Bootstrap, que nao aplica as
// classes ui-button nem o icone, e os botoes saiam com a borda padrao do navegador e o fechar como um quadrado vazio
// (no SEI 3, sem Bootstrap, o problema nao existia). O SEI nao chama $.fn.button (so o jQuery UI chama, e o data-api do
// Bootstrap usa o plugin por dentro), entao o nome volta para o widget do jQuery UI; o do Bootstrap fica em
// $.fn.bootstrapButtonPro. Nao faz nada sem o Bootstrap (SEI 3) nem na copia isolada, que usa o jQuery da extensao.
function restaurarBotaoJqueryUIPro(jq) {
    try {
        if (jq && jq.fn && jq.fn.button && jq.fn.button.Constructor && jq.ui && jq.ui.button && jq.widget && typeof jq.widget.bridge === 'function') {
            jq.fn.bootstrapButtonPro = jq.fn.button;
            jq.widget.bridge('button', jq.ui.button);
        }
    } catch (e) {}
}
if (!sproCedeAoModulo()) { restaurarBotaoJqueryUIPro(window.jQuery); }
// Mais de uma instalacao do SEI Pro ativa no navegador (ex.: o SEI Pro Lab da Chrome Web Store e uma copia carregada
// sem compactacao, ou uma versao institucional). As copias disputam os mesmos nomes no mundo da pagina e o mesmo
// sessionStorage ('new_extension'), o que gera falhas dificeis de diagnosticar: icones que nao carregam, "Identifier
// '...' has already been declared", scripts bloqueados pelo CSP do mundo isolado. A copia isolada do topo registra
// no <html> (que todas as extensoes enxergam) o host da propria URL, nome, versao e origem. As versoes anteriores nao
// registram e sao reconhecidas pelos arquivos que carregam com a URL da propria extensao, confirmados um a um (ver
// verificarCopiasSeiPro). Com mais de uma copia aparece uma barra amarela fixa no topo da pagina; fechada,
// nao volta na mesma aba para o mesmo conjunto de copias. Os dados lidos do <html> entram so como texto.
var IDS_LOJA_SEIPRO = {'ajchjgnbfdchmhldfbmajofhgnkojhab': 'SEI Pro Lab', 'pdbbapplhjopafpgidbgceccbbmehcjj': 'SEI Pro'};
function isFirefoxSeiPro() {
    var runtimePro = getRuntimeExtensaoPro();
    return !!runtimePro && typeof runtimePro.getBrowserInfo === 'function' && /^moz-extension:/.test(runtimePro.getURL(''));
}
function getCopiasRegistradasSeiPro() {
    try {
        var lista = JSON.parse(document.documentElement.getAttribute('data-spro-copias') || '[]');
        return Array.isArray(lista) ? lista.filter(function (c) { return c && typeof c.host === 'string' && c.host != ''; }) : [];
    } catch (e) { return []; }
}
function initAlertaCopiasSeiPro() {
    if (window.alertaCopiasSeiProIniciado || window.top !== window || !isCopiaIsoladaPro()) { return; }
    window.alertaCopiasSeiProIniciado = true;
    try {
        var runtimePro = getRuntimeExtensaoPro();
        var manifestPro = runtimePro.getManifest();
        // A extensao antiga (SPro) convive de proposito com a nova durante a migracao e se desliga sozinha (init_all.js).
        if (manifestPro.short_name == 'SPro') { return; }
        var host = String(runtimePro.getURL('')).split('/')[2];
        var copias = getCopiasRegistradasSeiPro();
        if (!copias.some(function (c) { return c.host == host; })) {
            // update_url so existe no manifest de quem veio de uma loja (o Chrome acrescenta ao instalar).
            copias.push({host: host, id: runtimePro.id, nome: manifestPro.name, versao: manifestPro.version,
                         origem: manifestPro.update_url || (isFirefoxSeiPro() ? '' : 'descompactada')});
            document.documentElement.setAttribute('data-spro-copias', JSON.stringify(copias));
        }
        // As outras copias podem terminar de carregar depois desta.
        [0, 3000, 10000].forEach(function (espera) { setTimeout(function () { verificarCopiasSeiPro(espera > 0); }, espera); });
    } catch (e) {}
}
// Versoes anteriores deixam o css/jquery-ui.css do loadFilesUI e, quando carregam primeiro, as fontes (o loadFontIcons
// pula se ja ha fontes na pagina). Nenhum desses rastros e exclusivo do SEI Pro: extensoes derivadas do codigo dele
// (ex.: SFIS Pro) injetam o mesmo CSS e as mesmas fontes em /webfonts/, com a mesma marca data-style="seipro-fonticon",
// e contar as fontes direto acusava essas extensoes como copia. Os rastros e o host que outra copia grava no
// sessionStorage ('new_extension', lido so a partir de 3 s, quando todas ja gravaram) viram candidatos, confirmados pelo
// arquivo proprio do SEI Pro (js/sei-functions-pro.js, acessivel pela web em todas as versoes): outra extensao, ou uma
// copia ja desinstalada que ficou no sessionStorage, nao contam. Um pedido por host e pagina.
var verificacaoHostsSeiPro = {};
function confirmarCopiaSeiPro(base, incluirSessao) {
    var host = base.split('/')[2];
    if (verificacaoHostsSeiPro[host] !== undefined) { return verificacaoHostsSeiPro[host] === true; }
    verificacaoHostsSeiPro[host] = 'pendente';
    fetch(base + 'js/sei-functions-pro.js', {method: 'HEAD', cache: 'no-store'}).then(function (r) {
        verificacaoHostsSeiPro[host] = r.ok;
        if (r.ok) { verificarCopiasSeiPro(incluirSessao); }
    }, function () { verificacaoHostsSeiPro[host] = false; });
    return false;
}
function verificarCopiasSeiPro(incluirSessao) {
    try {
        var copias = getCopiasRegistradasSeiPro();
        var hosts = copias.map(function (c) { return c.host; });
        var candidatos = [];
        document.querySelectorAll('link[href*="-extension://"][href$="/css/jquery-ui.css"]').forEach(function (l) { candidatos.push(l.getAttribute('href')); });
        if (incluirSessao) {
            try { var ns = JSON.parse(sessionStorage.getItem('new_extension')); if (ns && ns.URL_SPRO) { candidatos.push(String(ns.URL_SPRO)); } } catch (e) {}
        }
        var rastros = [];
        document.querySelectorAll('link[href*="fontawesome.pro.min.css"]').forEach(function (l) { rastros.push(l.getAttribute('href')); });
        document.querySelectorAll('style').forEach(function (s) { if (s.textContent.indexOf('/webfonts/') !== -1) rastros.push(s.textContent); });
        var reFontes = /(?:chrome|moz)-extension:\/\/[^\/"'\s)]+\/(?=webfonts\/|css\/fontawesome\.pro\.min\.css)/g, fonte;
        var textoFontes = rastros.join(' ');
        while ((fonte = reFontes.exec(textoFontes)) !== null) { candidatos.push(fonte[0]); }
        candidatos.forEach(function (url) {
            var m = String(url).match(/^((?:chrome|moz)-extension:\/\/[^\/"'\s)]+\/)/);
            if (!m) { return; }
            var host = m[1].split('/')[2];
            if (hosts.indexOf(host) === -1 && confirmarCopiaSeiPro(m[1], incluirSessao)) { hosts.push(host); copias.push({host: host}); }
        });
        if (copias.length > 1) { mostrarAlertaCopiasSeiPro(copias); }
    } catch (e) {}
}
function descricaoCopiaSeiPro(c) {
    if (!c.nome) {
        return IDS_LOJA_SEIPRO[c.host] ? IDS_LOJA_SEIPRO[c.host] + ' da Chrome Web Store (vers\u00E3o antiga)' : 'outra c\u00F3pia (ID ' + c.host.slice(0, 8) + '\u2026)';
    }
    var origem = (c.origem == 'descompactada') ? 'sem compacta\u00E7\u00E3o'
               : /google\.com/.test(c.origem || '') ? 'Chrome Web Store'
               : /microsoft\.com/.test(c.origem || '') ? 'Microsoft Edge Add-ons' : '';
    return String(c.nome) + ' ' + String(c.versao || '') + (origem ? ' (' + origem + ')' : '');
}
// A barra e fixa: o layout do SEI ocupa a janela inteira, e uma barra no fluxo criava rolagem na pagina, que o SEI
// chegava a rolar sozinho, escondendo a barra. A instrucao vem antes da lista de copias, que e cortada em telas estreitas
// (o texto completo fica no title).
function mostrarAlertaCopiasSeiPro(copias) {
    var chave = copias.map(function (c) { return c.host; }).sort().join(',');
    try { if (sessionStorage.getItem('sproAlertaCopiasFechado') === chave) { return; } } catch (e) {}
    if (!document.body) { return; }
    var barra = document.getElementById('sproAlertaCopias');
    if (!barra) {
        barra = document.createElement('div');
        barra.id = 'sproAlertaCopias';
        barra.setAttribute('role', 'alert');
        barra.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:2147483000;box-sizing:border-box;margin:0;padding:3px 36px 3px 12px;'+
                              'background:#FFD700;color:#1f1f1f;border-bottom:1px solid #c9a400;box-shadow:0 1px 4px rgba(0,0,0,.25);'+
                              'font:12px/1.4 Arial,Helvetica,sans-serif;text-align:center;text-shadow:none;letter-spacing:normal;'+
                              'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
        document.body.insertBefore(barra, document.body.firstChild);
    }
    var nomes = copias.map(descricaoCopiaSeiPro);
    var lista = nomes.slice(0, -1).join(', ') + ' e ' + nomes[nomes.length - 1];
    var titulo = '\u26A0 ' + copias.length + ' c\u00F3pias do SEI Pro ativas neste navegador';
    var texto = ': elas conflitam e causam falhas, como \u00EDcones que n\u00E3o carregam. Deixe s\u00F3 uma ativa em ' +
                (isFirefoxSeiPro() ? 'about:addons' : 'chrome://extensions') + '. C\u00F3pias: ' + lista + '.';
    barra.textContent = '';
    barra.title = titulo + texto;
    var forte = document.createElement('strong');
    forte.style.cssText = 'font-weight:bold;';
    forte.textContent = titulo;
    barra.appendChild(forte);
    barra.appendChild(document.createTextNode(texto));
    var fechar = document.createElement('button');
    fechar.type = 'button';
    fechar.title = 'Fechar aviso';
    fechar.setAttribute('aria-label', 'Fechar aviso');
    fechar.textContent = '\u00D7';
    fechar.style.cssText = 'position:absolute;right:8px;top:50%;transform:translateY(-50%);margin:0;padding:0 6px;border:0;background:transparent;'+
                           'color:#1f1f1f;font:bold 16px/1 Arial,Helvetica,sans-serif;cursor:pointer;min-width:0;width:auto;height:auto;box-shadow:none;';
    fechar.addEventListener('click', function () {
        try { sessionStorage.setItem('sproAlertaCopiasFechado', chave); } catch (e) {}
        barra.remove();
    });
    barra.appendChild(fechar);
}
if (!sproCedeAoModulo()) { initAlertaCopiasSeiPro(); }
var dialogIsDraggable = false;
// Namespace da extensao gravado no sessionStorage ('new_extension') por init_all.js/init.js. No content
// script este arquivo roda ANTES deles (ordem do manifest); na primeira pagina de uma aba nova o
// sessionStorage ainda esta vazio, _P() devolve null e parent._P().NAMESPACE_SPRO lancava
// "Cannot read properties of null (reading 'NAMESPACE_SPRO')": a copia isolada parava aqui e nada do
// resto do arquivo rodava (loadScriptPro, consts em TDZ). Sem a sessao, a copia do content script le do
// manifest os mesmos valores que getPathExtensionPro() grava logo depois; fora dele (mundo da pagina,
// sem runtime.getURL) os valores ficam undefined, como ja acontecia com URL_SPRO.
// No content script o manifest vale ANTES da sessao: 'new_extension' e uma chave unica da origem do SEI,
// gravada por qualquer copia do SEI Pro aberta na aba. Com duas instalacoes (ex.: SEI Pro Lab da loja e uma
// copia descompactada) ou com a extensao reinstalada com outro ID, a copia isolada pegava a URL da outra
// extensao, e o Chrome bloqueava os scripts que ela injeta nos iframes (o CSP do mundo isolado so aceita
// a propria extensao: "Loading the script 'chrome-extension://.../chosen.jquery.min.js' violates...").
// A copia da pagina (sem runtime) continua lendo a sessao.
function getNameSpaceSessionPro() {
    try {
        var runtimePro = getRuntimeExtensaoPro();
        if (runtimePro) {
            var manifestPro = runtimePro.getManifest();
            // A extensao antiga (SPro) grava em 'old_extension', que o _P() nao le.
            if (manifestPro && typeof manifestPro.short_name === 'string' && manifestPro.short_name != 'SPro') {
                return JSON.parse(JSON.stringify({URL_SPRO: runtimePro.getURL('js/sei-pro.js').toString().replace('js/sei-pro.js', ''), NAMESPACE_SPRO: manifestPro.short_name, URLPAGES_SPRO: manifestPro.homepage_url, VERSION_SPRO: manifestPro.version, ICON_SPRO: manifestPro.icons}));
            }
        }
    } catch (e) {}
    if (typeof parent._P === 'undefined') { return {}; }
    var ns = parent._P();
    return (ns !== null) ? ns : {};
}
var nameSpaceSessionPro = getNameSpaceSessionPro();
var URL_SPRO = (typeof nameSpaceSessionPro.URL_SPRO !== 'undefined' && nameSpaceSessionPro.URL_SPRO !== null) ? nameSpaceSessionPro.URL_SPRO : undefined;
var NAMESPACE_SPRO = (typeof nameSpaceSessionPro.NAMESPACE_SPRO !== 'undefined') ? nameSpaceSessionPro.NAMESPACE_SPRO : undefined;
var URLPAGES_SPRO = (typeof nameSpaceSessionPro.URLPAGES_SPRO !== 'undefined') ? nameSpaceSessionPro.URLPAGES_SPRO : undefined;
var VERSION_SPRO = (typeof nameSpaceSessionPro.VERSION_SPRO !== 'undefined') ? nameSpaceSessionPro.VERSION_SPRO : undefined;
var ICON_SPRO = (typeof nameSpaceSessionPro.ICON_SPRO !== 'undefined') ? nameSpaceSessionPro.ICON_SPRO : undefined;

var iconsFlashMenu = [
                    {name: 'Copiar n\u00FAmero do processo', icon: 'fas fa-copyright', alt: ''},
                    {name: 'Copiar somente o n\u00FAmero', icon: 'fab fa-cuttlefish', alt: ''},
                    {name: 'Copiar link do processo', icon: 'fas fa-link', alt: ''},
                    {name: 'Enviar Documento Externo', icon: 'fa-upload', alt: ''},
                    {name: 'A\u00E7\u00F5es em Lote', icon: 'fa-cogs', alt: ''},
                    {name: 'Adicionar ou Remover Urg\u00EAncia', icon: 'fa-exclamation-circle', alt: 'Add/Remover Urg\u00EAncia'},
                    {name: 'Incluir Documento', icon: 'fas fa-file-alt', alt: 'Incluir Novo Documento'},
                    {name: 'Consultar/Alterar Processo', icon: 'fa-file-signature', alt: ''},
                    {name: 'Iniciar Processo Relacionado', icon: 'fa-sync-alt', alt: 'Iniciar Proc. Relacionado'},
                    {name: 'Acompanhamento Especial', icon: 'fas fa-eye', alt: ''},
                    {name: 'Enviar Processo', icon: 'fas fa-share-square', alt: ''},
                    {name: 'Atualizar Andamento', icon: 'fas fa-globe-americas', alt: ''},
                    {name: 'Atribuir Processo', icon: 'fa-user-friends', alt: ''},
                    {name: 'Duplicar Processo', icon: 'fa-copy', alt: ''},
                    {name: 'Relacionamentos do Processo', icon: 'fa-retweet', alt: ''},
                    {name: 'Gerenciar Disponibiliza\u00E7\u00F5es de Acesso Externo', icon: 'fa-users-cog', alt: 'Gerenciar Acesso Externo'},
                    {name: 'Anota\u00E7\u00F5es', icon: 'fas fa-sticky-note', alt: ''},
                    {name: 'Sobrestar Processo', icon: 'fa-pause-circle', alt: ''},
                    {name: 'Anexar Processo', icon: 'fa-paperclip', alt: ''},
                    {name: 'Gerar Arquivo PDF do Processo', icon: 'fa-file-pdf', alt: 'Gerar Arquivo PDF'},
                    {name: 'Gerar Arquivo ZIP do Processo', icon: 'fa-file-archive', alt: 'Gerar Arquivo ZIP'},
                    {name: 'Gerenciar Ponto de Controle', icon: 'fa-flag', alt: 'Gerenciar Ponto de Controle'},
                    {name: 'Gerenciar Marcador', icon: 'fa-tags', alt: ''},
                    {name: 'Concluir Processo', icon: 'fa-folder-open', alt: 'Concluir/Reabrir Processo'},
                    {name: 'Ci\u00EAncia', icon: 'fa-thumbs-up', alt: ''},
                    {name: 'Enviar Correspond\u00EAncia Eletr\u00F4nica', icon: 'fa-envelope-open-text', alt: 'Enviar Correspond\u00EAncia'},
                    {name: 'Incluir em Bloco', icon: 'fa-layer-group', alt: ''},
                    {name: 'Reabrir Processo', icon: 'fa-folder-open', alt: 'Concluir/Reabrir Processo'},
                    {name: 'Ordenar \u00C1rvore do Processo', icon: 'fa-sort-amount-down-alt', alt: 'Ordenar \u00C1rvore'}
                ];
var iconsFlashDocMenu = [
                    {name: 'Copiar n\u00FAmero SEI', icon: 'fas fa-copyright', alt: '', show: true},
                    {name: 'Copiar nome do documento', icon: 'fas fa-file-alt', alt: '', show: true},
                    {name: 'Copiar link do documento', icon: 'fas fa-link', alt: '', show: true},
                    {name: 'Duplicar documento', icon: 'fa-copy', alt: '', show: true},
                    {name: 'Copiar para...', icon: 'fa-share', alt: '', show: true},
                    {name: 'Imprimir Web', icon: 'fa-print', alt: '', show: false},
                    {name: 'Visualizar em nova aba', icon: 'fa-window-restore', alt: '', show: false},
                    {name: 'Baixar documento', icon: 'fa-download', alt: '', show: false},
                    {name: 'Consultar documento', icon: 'fa-users', alt: '', show: false},
                    {name: 'Incluir em bloco', icon: 'fa-book', alt: '', show: false},
                    {name: 'Cancelar documento', icon: 'fa-ban', alt: '', show: false},
                    {name: 'Vers\u00F5es do documento', icon: 'fa-code-branch', alt: '', show: false},
                    {name: 'Gerar circular', icon: 'fa-circle-notch', alt: '', show: false},
                    {name: 'Assinatura externa', icon: 'fa-file-signature', alt: '', show: false},
                    {name: 'Excluir documento', icon: 'fa-trash-alt', alt: '', show: false},
                    {name: 'Editar documento', icon: 'fa-edit', alt: '', show: false},
                    {name: 'Assinar documento', icon: 'fa-pen-alt', alt: '', show: false},
                    {name: 'Adicionar aos favoritos', icon: 'fa-star', alt: '', show: false},
                    {name: 'Ci\u00EAncia', icon: 'fa-thumbs-up', alt: '', show: false},
                    {name: 'Enviar por e-mail', icon: 'fa-at', alt: '', show: false},
                    {name: 'Mover p/ outro processo', icon: 'fa-people-carry', alt: '', show: false},
                    {name: 'Intima\u00E7\u00E3o eletr\u00F4nica', icon: 'fa-bullhorn', alt: '', show: false},
                    {name: 'Copiar n\u00FAmero com link', icon: 'fab fa-creative-commons-sa', alt: '', show: true},
                    {name: 'Copiar nome com link', icon: 'fa-external-link-alt', alt: '', show: true}
                ];
var iconsFlashDocArvore = [
                    {name: 'Copiar n\u00FAmero SEI', icon: 'far fa-copyright', alt: '', mode: 'copy'},
                    {name: 'Copiar nome do documento', icon: 'far fa-file-alt', alt: '', mode: 'name'},
                    {name: 'Copiar link do documento', icon: 'fas fa-link', alt: '', mode: 'link'},
                    {name: 'Duplicar documento', icon: 'far fa-copy', alt: '', mode: 'clone'},
                    {name: 'Copiar para...', icon: 'fas fa-share', alt: 'Copiar documento para outro processo', mode: 'copyto'},
                    {name: 'Copiar n\u00FAmero com link', icon: 'fab fa-creative-commons-sa', alt: '', mode: 'numberlink'},
                    {name: 'Copiar nome com link', icon: 'fas fa-external-link-alt', alt: '', mode: 'namelink'},
                    {name: 'Visualizar em nova aba', icon: 'fas fa-window-restore', alt: '', mode: 'view'},
                ];
var iconsFlashPanelArvore = [
                    {name: 'Anota\u00E7\u00F5es', icon: 'fas fa-sticky-note', alt: 'Anota\u00E7\u00F5es'},
                    {name: 'Atribui\u00E7\u00E3o', icon: 'fas fa-user-tie', alt: 'Atribui\u00E7\u00E3o'},
                    {name: 'Tipo de Procedimento', icon: 'fas fa-inbox', alt: 'Tipo de Procedimento'},
                    {name: 'Marcador', icon: 'fas fa-tags', alt: 'Marcador'},
                    {name: 'N\u00EDvel de Acesso', icon: 'fas fa-lock', alt: 'N\u00EDvel de Acesso'},
                    {name: 'Interessados', icon: 'fas fa-users', alt: 'Interessados'},
                    {name: 'Assuntos', icon: 'fas fa-bookmark', alt: 'Assuntos'},
                    {name: 'Observa\u00E7\u00F5es', icon: 'fas fa-comment-alt', alt: 'Observa\u00E7\u00F5es'},
                    {name: 'Bloco Interno', icon: 'fas fa-book', alt: 'Bloco Interno'},
                    {name: 'Acompanhamento Especial', icon: 'fas fa-eye', alt: 'Acompanhamento Especial'}
                ];

/* Login do usuario logado no SEI.
 * 1) title do link do usuario no topo: "NOME (login/ORGAO)" (SEI 3.1 a 5.0). Preserva o login original.
 *    Procura no documento atual e, se for um quadro, no documento de topo.
 * 2) Reserva: #hdnInfraPrefixoCookie = "ORGAO_SISTEMA_login". A partir do SEI 4.1.5 o SEI troca
 *    "." e " " por "_" no prefixo, entao devolve TUDO depois de "ORGAO_SISTEMA_" (nao so o ultimo pedaco)
 *    e a comparacao tem que ser feita com loginsEquivalentesPro(). */
function getLoginSEIPro() {
    var docs = [document];
    try { if (window.top !== window && window.top.document) docs.push(window.top.document); } catch (e) {}
    for (var i = 0; i < docs.length; i++) {
        var els = docs[i].querySelectorAll('[id="lnkUsuarioSistema"][title]');
        for (var j = 0; j < els.length; j++) {
            var m = String(els[j].getAttribute('title')).match(/\(([^\/()]+)(?:\/[^()]*)?\)\s*$/);
            if (m && m[1].trim()) return { login: m[1].trim().toLowerCase(), fonte: 'lnkUsuarioSistema' };
        }
    }
    for (var k = 0; k < docs.length; k++) {
        var h = docs[k].getElementById('hdnInfraPrefixoCookie');
        var partes = (h && h.value) ? String(h.value).split('_') : [];
        if (partes.length > 2) return { login: partes.slice(2).join('_').toLowerCase(), fonte: 'hdnInfraPrefixoCookie' };
    }
    return false;
}
var userSEI = getLoginSEIPro();
    userSEI = (userSEI) ? userSEI.login : false;



var html_initContentPro = '<div class="sheetsUpdate seiProForm" id="sheetsCompleteEtapaForm" style="display:none"></div>';
if (!sproCedeAoModulo()) { if ( $('#sheetsCompleteEtapaForm').length == 0 ) { $(isNewSEI ? '#divInfraBarraSistemaPadrao' : '#divInfraBarraSistema').append(html_initContentPro) } }

function setSeiVersionPro() {
    var version = $('img[title*="Sistema Eletr\u00F4nico de Informa\u00E7\u00F5es - Vers\u00E3o"]').attr('title');
        version = typeof version !== 'undefined' ? version.match(/[0-9.]/g).join('') : false;
        sessionStorage.setItem('versaoSei', version);
}
function getSeiVersionPro() {
    return sessionStorage.getItem('versaoSei') || false;
}
function compareVersionNumbers(v1, v2){
    function isPositiveInteger(x) {
        // http://stackoverflow.com/a/1019526/11236
        return /^\d+$/.test(x);
    }
    
    var v1parts = v1.split('.');
    var v2parts = v2.split('.');

    // First, validate both numbers are true version numbers
    function validateParts(parts) {
        for (var i = 0; i < parts.length; ++i) {
            if (!isPositiveInteger(parts[i])) return false;
        }
        return true;
    }
    if (!validateParts(v1parts) || !validateParts(v2parts)) return NaN;

    for (var i = 0; i < v1parts.length; ++i) {
        if (v2parts.length === i) return 1;
        if (v1parts[i] === v2parts[i]) continue; 
        if (v1parts[i] > v2parts[i]) return 1;
        return -1;
    }
    if (v1parts.length != v2parts.length)  return -1;
    return 0;
}

// Tabela de equivalentes ASCII usada por quem grava texto no SEI (marcador, nome de documento enviado por arrastar).
// Veio do sei-pro-proc-lote.js, que saiu (o Processos em lote agora e o modulo TS): os chamadores seguem aqui.
/**
 * O SEI recebe o formulario em ISO-8859-1 e o SEI Pro serializa com escape(),
 * que transforma o que nao cabe em latin-1 num %uXXXX que o PHP nao decodifica:
 * o caractere entra no processo como o texto literal "%u2014". Como as
 * especificacoes normalmente sao coladas do Word ou do Excel -- que trocam
 * hifen por travessao e aspas retas por curvas -- isso aconteceria o tempo
 * todo. Comprovado no SEI 4.1.5: "Teste travessao (travessao) aqui" gravou
 * "Teste travessao %u2014 aqui".
 */

/** Deixa o texto inteiro representavel em ISO-8859-1, sem perder sentido. */
function _P() { // get  Session Name Space
    return JSON.parse(sessionStorage.getItem('new_extension'));
}
/* function loadAPIGooglePro() {
    if (!!URL_SPRO) $.getScript(URL_SPRO+"js/lib/google_api.js");
} */


// === INICIO SEI PRO DOM ===
// Portao unico de insercao de HTML da extensao. Existe por causa da rejeicao da AMO de
// 17/06/2025 ("Unsanitized DOM injection"): toda marcacao gerada pela extensao passa por
// aqui, e nenhuma acao viaja mais em atributo on*.
//
// POR QUE NAO BASTA CHAMAR sanitizeHTML NOS PONTOS DE INSERCAO. O DOMPurify parseia o
// fragmento fora do elemento-pai, e o parser de HTML descarta <tr>, <td> e <tbody> que nao
// estejam dentro de uma tabela: "<tr><td>a</td></tr>" volta como "a". Medido com o
// purify.min.js 3.2.5 desta pasta. sanitizarFragmentoPro embrulha antes e desembrulha depois.
var SEIPRO_PURIFY_CONFIG = {
    // 'target' ja era necessario ao sanitizeHTML; 'accesskey' aparece em 33 pontos da
    // extensao (a marca de "selecionar tudo" do SEI) e o DOMPurify o remove por padrao.
    ADD_ATTR: ['target', 'accesskey'],
    ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|tel|chrome-extension|moz-extension):|[^a-z]|[a-z+\-.]+(?:[^a-z+\-.:]|$))/i
};

// Tag inicial do fragmento -> abertura que o parser precisa para nao descartar o conteudo.
var ENVELOPES_PRO = {
    tr: '<table>', tbody: '<table>', thead: '<table>', tfoot: '<table>', colgroup: '<table>',
    td: '<table><tr>', th: '<table><tr>',
    option: '<select>', optgroup: '<select>',
    li: '<ul>', dt: '<dl>', dd: '<dl>'
};

function avisarPro(msg, detalhe) {
    try { console.warn('[SEIPro] ' + msg, detalhe === undefined ? '' : detalhe); } catch (e) {}
}

function erroPro(msg, detalhe) {
    try { console.error('[SEIPro] ' + msg, detalhe === undefined ? '' : detalhe); } catch (e) {}
}

// A mesma configuracao, devolvendo um DocumentFragment: o portao insere NOS, e nenhuma linha daqui
// atribui innerHTML (o web-ext lint acusava "caixa.innerHTML = limpo" mesmo com o resultado do DOMPurify).
var SEIPRO_PURIFY_FRAGMENTO = (function () {
    var c = {};
    for (var k in SEIPRO_PURIFY_CONFIG) {
        if (Object.prototype.hasOwnProperty.call(SEIPRO_PURIFY_CONFIG, k)) c[k] = SEIPRO_PURIFY_CONFIG[k];
    }
    c.RETURN_DOM_FRAGMENT = true;
    return c;
})();

// Sanitiza um fragmento respeitando o contexto de parsing que ele exige, e o devolve como
// DocumentFragment do documento de destino.
function fragmentoLimpoPro(html, doc) {
    doc = doc || document;
    var texto = (html === null || html === undefined) ? '' : String(html);
    var achadoTag = /^\s*<\s*([a-zA-Z][\w-]*)/.exec(texto);
    var tag = achadoTag ? achadoTag[1].toLowerCase() : '';
    var abre = ENVELOPES_PRO[tag];
    var frag;
    if (!abre) {
        frag = DOMPurify.sanitize(texto, SEIPRO_PURIFY_FRAGMENTO);
    } else {
        // '<table><tr>' -> '</tr></table>'
        var fecha = abre.match(/[a-z]+/g).reverse().map(function (t) { return '</' + t + '>'; }).join('');
        var envolto = DOMPurify.sanitize(abre + texto + fecha, SEIPRO_PURIFY_FRAGMENTO);
        frag = (envolto.ownerDocument || document).createDocumentFragment();
        // O parser insere <tbody> sozinho, entao a profundidade do desembrulho nao e fixa:
        // acha-se o primeiro elemento da tag original e levam-se os filhos do pai dele.
        var achado = envolto.querySelector(tag);
        if (achado && achado.parentNode) {
            var pai = achado.parentNode;
            while (pai.firstChild) frag.appendChild(pai.firstChild);
        }
    }
    return (frag.ownerDocument === doc) ? frag : doc.importNode(frag, true);
}


// Insere HTML com sanitizacao. E o unico caminho permitido: o verificador
// tools/check-dom-injection.mjs reprova .html()/.innerHTML em arquivo ja convertido.
// Devolve o jQuery do alvo, como .html()/.append()/.after(), para ser drop-in.
function htmlPro(alvo, html, modo) {
    var $alvo = (alvo && alvo.jquery) ? alvo : $(alvo);
    // Colecao jQuery vazia e o idioma normal do jQuery (sem efeito); so o seletor em texto avisa.
    if (!$alvo.length) { if (typeof alvo === 'string') avisarPro('htmlPro: alvo inexistente', alvo); return $alvo; }
    var doc = $alvo[0].ownerDocument || document;
    var texto = (html === null || html === undefined) ? '' : String(html);
    var limpo;
    if (typeof DOMPurify === 'undefined' || !DOMPurify || typeof DOMPurify.sanitize !== 'function') {
        // O purify entra por $.getScript, de forma assincrona. Cair para HTML cru aqui
        // derrotaria o proposito do portao, entao texto puro passa e marcacao nao.
        if (/[<&]/.test(texto)) { avisarPro('htmlPro: DOMPurify ausente, insercao abortada', texto.slice(0, 80)); return $alvo; }
        limpo = doc.createTextNode(texto);
    } else {
        // Fragmento que COMECA com <style>, <script>, <iframe>... some inteiro e sem passar pelo
        // DOMPurify.removed: o parser o manda para o <head> antes de o sanitizador olhar.
        if (/^\s*<(style|script|iframe|link|meta|object|embed)\b/i.test(texto)) avisarPro('htmlPro: fragmento comeca com uma tag que nunca sobrevive ao portao -- construir por DOM API', texto.slice(0, 60));
        limpo = fragmentoLimpoPro(texto, doc);
        relatarRemocoesPro();
    }
    switch (modo || 'html') {
        case 'append':  $alvo.append(limpo); break;
        case 'prepend': $alvo.prepend(limpo); break;
        case 'before':  $alvo.before(limpo); break;
        case 'after':   $alvo.after(limpo); break;
        case 'replace': $alvo.replaceWith(limpo); break;
        default:        $alvo.empty().append(limpo);
    }
    if (typeof installActionsPro === 'function' && !installActionsPro(doc)) cobrarDespachantePro(doc);
    return $alvo;
}

// Bloco <style> por DOM API. O DOMPurify remove <style> do fragmento, e a config
// permissiva que o deixaria passar enfraqueceria o argumento perante a AMO; como sao
// poucos pontos, eles constroem o elemento em vez de injetar marcacao.
// Resolve o Document a partir de um Document, de um elemento ou de um objeto jQuery de
// qualquer dos dois. Existe por um caso real: loadFontIcons recebe
// $('#ifrVisualizacao').contents(), que e o proprio Document do iframe -- e
// document.ownerDocument e null, entao resolver so por ownerDocument mandaria o CSS para o
// documento do topo, em silencio.
function documentoDePro(alvo) {
    if (!alvo) return document;
    if (alvo.jquery) alvo = alvo[0];
    if (!alvo) return document;
    if (alvo.nodeType === 9) return alvo;
    return alvo.ownerDocument || document;
}

function estiloPro(alvo, chave, css, opcoes) {
    var doc = documentoDePro(alvo);
    opcoes = opcoes || {};
    var posicao = opcoes.posicao;
    if (!/^[\w-]+$/.test(String(chave))) { avisarPro('estiloPro: chave invalida', chave); return null; }
    var anterior = doc.querySelector('style[data-style="' + chave + '"]');
    if (anterior && anterior.parentNode) anterior.parentNode.removeChild(anterior);
    var el = doc.createElement('style');
    el.setAttribute('type', 'text/css');
    el.setAttribute('data-style', chave);
    // Marca de qual copia do loadFontIcons criou o bloco (ha cinco, uma por init*).
    if (opcoes.indice !== undefined && opcoes.indice !== null) el.setAttribute('data-index', String(opcoes.indice));
    el.textContent = String(css);
    var casa = doc.head || doc.documentElement;
    if (posicao === 'prepend' && casa.firstChild) casa.insertBefore(el, casa.firstChild);
    else casa.appendChild(el);
    return el;
}



// Eventos que podem carregar acao em data-spro-<evento>.
// Quanto se espera pela copia da pagina antes de reclamar que o documento ficou sem
// despachante. E generoso de proposito: a copia da pagina entra por $.getScript, assincrono.
var ATRASO_AVISO_DESPACHANTE_PRO = 4000;

var EVENTOS_ACAO_PRO = ['click', 'change', 'input', 'blur', 'focus', 'keyup', 'keydown',
    'keypress', 'submit', 'dblclick', 'contextmenu', 'paste', 'mouseenter', 'mouseleave',
    'mouseover', 'mouseout'];

// Resolve "fn", "parent.fn" ou "top.a.b" andando no objeto. Sem eval, sem new Function.
// Devolve tambem o dono, para que a chamada preserve o 'this' que o onclick tinha:
// "parent.fn(x)" chamava com this = parent, e "fn(x)" com this = window.
// No SEI 4.1 o formulario do processo fica num iframe ANINHADO (ifrVisualizacao dentro de
// ifrConteudoVisualizacao): "parent.fn" a partir dali cai numa janela sem as funcoes do SEI Pro.
// O onclick inline dependia de getHtmlJanelaProcessoPro reescrever o HTML; aqui o resolvedor sobe
// de janela sozinho, ate o topo, quando nao acha o nome onde o elemento esta. A janela do proprio
// elemento vem primeiro: funcao local sempre ganha.
function resolverAcaoPro(nome, win) {
    if (!/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/.test(String(nome))) return null;
    var janela = win;
    for (var degrau = 0; janela && degrau < 6; degrau++) {
        var achado = resolverAcaoNaJanelaPro(nome, janela);
        if (achado) return achado;
        var pai = null;
        try { pai = janela.parent; } catch (e) { pai = null; }
        if (!pai || pai === janela) break;
        janela = pai;
    }
    return null;
}

function resolverAcaoNaJanelaPro(nome, win) {
    var partes = String(nome).split('.');
    var dono = win, atual = win;
    for (var i = 0; i < partes.length; i++) {
        if (atual === null || atual === undefined) return null;
        dono = atual;
        try { atual = atual[partes[i]]; } catch (e) { return null; } // iframe de outra origem
    }
    return (typeof atual === 'function') ? { fn: atual, dono: dono } : null;
}

// Sem data-spro-args, o argumento e o proprio elemento: cobre fn(this) e fn() de uma vez,
// porque o JavaScript ignora argumento a mais. Devolve null quando o JSON esta quebrado.
function argumentosAcaoPro(el, ev) {
    var bruto = el.getAttribute('data-spro-args');
    if (bruto === null) return [el];
    var lista;
    try { lista = JSON.parse(bruto); } catch (e) { avisarPro('argumentos invalidos', bruto); return null; }
    if (!(lista instanceof Array)) lista = [lista];
    var saida = [];
    for (var i = 0; i < lista.length; i++) {
        if (lista[i] === '$el') saida.push(el);
        else if (lista[i] === '$ev') saida.push(ev);
        else saida.push(lista[i]);
    }
    return saida;
}

// So ancora sem destino real. Prevenir sempre mataria link de navegacao legitima.
function devePrevenirPro(el) {
    if (!el || el.tagName !== 'A') return false;
    var href = el.getAttribute('href');
    return href === null || href === '' || href === '#' || /^javascript:/i.test(href);
}

function dispararAcaoPro(el, ev, atributo) {
    var nome = el.getAttribute(atributo) || '';
    var win = (el.ownerDocument && el.ownerDocument.defaultView) || window;
    var alvo = resolverAcaoPro(nome, win);
    if (!alvo) { avisarPro('acao inexistente: ' + nome, el); return; }
    var args = argumentosAcaoPro(el, ev);
    if (args === null) return;
    if (devePrevenirPro(el)) ev.preventDefault();
    try { alvo.fn.apply(alvo.dono, args); }
    catch (e) { erroPro('erro na acao ' + nome, e); }
}

function mostrarTipPro(el) {
    var texto = el.getAttribute('data-spro-tip') || '';
    var win = (el.ownerDocument && el.ownerDocument.defaultView) || window;
    try {
        if (el.hasAttribute('data-spro-tip-el')) {
            if (typeof win._infraTooltipMostrar === 'function') win._infraTooltipMostrar(el, texto);
        } else if (typeof win.infraTooltipMostrar === 'function') {
            var titulo = el.getAttribute('data-spro-tip-titulo');
            if (titulo !== null) win.infraTooltipMostrar(texto, titulo);
            else win.infraTooltipMostrar(texto);
        }
    } catch (e) {}
}

function ocultarTipPro(el) {
    var win = (el && el.ownerDocument && el.ownerDocument.defaultView) || window;
    try { if (typeof win.infraTooltipOcultar === 'function') win.infraTooltipOcultar(); } catch (e) {}
}

// Instala UM despachante por documento, por delegacao a partir do proprio documento --
// o que cobre tambem o que for inserido depois.
//
// SO O MUNDO DA PAGINA INSTALA. Este arquivo roda em duas copias (content script no mundo
// isolado e $.getScript no mundo da pagina); um despachante em cada mundo dispararia toda
// acao DUAS VEZES. E as funcoes do SEI (infraTooltipMostrar) e dos demais modulos so
// existem no mundo da pagina, entao e la que a resolucao tem de acontecer.
// A spec previa a copia isolada "assumir" o despachante quando a da pagina nao instalasse.
// Nao da: a isolada nao enxerga as funcoes dos modulos nem o infraTooltipMostrar nativo do
// SEI -- ela despacharia para o vazio. O que se pode garantir e que a falha nao seja
// silenciosa. Cenario real em que isso acontece: duas instalacoes do SEI Pro ativas, com a
// politica de seguranca barrando o $.getScript do mundo da pagina.
function cobrarDespachantePro(doc) {
    var raiz = doc && doc.documentElement;
    if (!raiz || raiz.getAttribute('data-spro-cobranca') === 'sim') return;
    raiz.setAttribute('data-spro-cobranca', 'sim');
    setTimeout(function () {
        try {
            if (raiz.getAttribute('data-spro-actions') === 'sim') return;
            if (!doc.querySelector('[data-spro-click],[data-spro-change],[data-spro-tip]')) return;
            avisarPro('documento sem despachante: as acoes do SEI Pro nao vao responder nesta tela. ' +
                'A copia do mundo da pagina nao chegou a carregar (politica de seguranca ou duas ' +
                'instalacoes da extensao ativas).', (doc.location && doc.location.href) || '');
        } catch (e) {}
    }, ATRASO_AVISO_DESPACHANTE_PRO);
}

function installActionsPro(doc) {
    doc = doc || document;
    var raiz = doc.documentElement;
    if (!raiz) return false;
    if (raiz.getAttribute('data-spro-actions') === 'sim') return true;
    if (isCopiaIsoladaPro()) return false;
    var $doc = $(doc);
    for (var i = 0; i < EVENTOS_ACAO_PRO.length; i++) {
        (function (evento) {
            var atributo = 'data-spro-' + evento;
            $doc.on(evento + '.sproAcoes', '[' + atributo + ']', function (e) {
                if (evento === 'click' && this.hasAttribute('data-spro-captura')) return;
                dispararAcaoPro(this, e, atributo);
            });
        })(EVENTOS_ACAO_PRO[i]);
    }
    // Acao que precisa PARAR a propagacao nao pode esperar a delegacao: quando o clique chega ao
    // documento, quem escuta num ancestral ja agiu -- um seletor de arquivos, por exemplo, ja se
    // abriu. O onclick inline rodava no proprio alvo, antes disso. data-spro-captura liga a
    // acao na fase de CAPTURA do documento, que vem antes de todos.
    if (doc.addEventListener) {
        doc.addEventListener('click', function (ev) {
            var el = (ev.target && ev.target.closest) ? ev.target.closest('[data-spro-click][data-spro-captura]') : null;
            if (el) dispararAcaoPro(el, ev, 'data-spro-click');
        }, true);
    }
    $doc.on('mouseover.sproAcoes', '[data-spro-tip]', function () { mostrarTipPro(this); });
    $doc.on('mouseout.sproAcoes', '[data-spro-tip]', function () { ocultarTipPro(this); });
    raiz.setAttribute('data-spro-actions', 'sim');
    return true;
}

// O despachante do documento principal sobe junto com o arquivo, para que marcacao
// inserida pela copia isolada tambem encontre quem a atenda.
if (!sproCedeAoModulo()) { if (typeof isCopiaIsoladaPro === 'function' && !isCopiaIsoladaPro()) {
    try { installActionsPro(document); } catch (e) {}
} }


// Reescreve o conteudo de um elemento QUE JA ESTA no documento aberto no editor, a partir
// do conteudo dele mesmo. NAO sanitiza -- e de proposito, e a diferenca importa:
//
//   htmlPro              dado que ENTRA na pagina (vem de um servico, de outra aba, do
//                        usuario) e vira marcacao. Sanitiza. E o caminho da regra da AMO.
//   reescreverDocumentoPro  o texto do PROPRIO usuario saindo do documento e voltando,
//                        com marcacao constante da extensao no meio (os marcadores de
//                        numeracao da Legistica). Nao ha dado externo virando marcacao.
//
// Sanitizar aqui nao aumentaria a seguranca e apagaria em silencio o que o DOMPurify nao
// reconhece do documento do usuario, a comecar pelo contenteditable="false" dos
// marcadores -- que existe justamente para o usuario nao apagar o marcador sem querer.
// Perder conteudo de documento e pior do que qualquer coisa que isto evitaria.
function reescreverDocumentoPro(alvo, html, modo) {
    var $alvo = (alvo && alvo.jquery) ? alvo : $(alvo);
    if (!$alvo.length) { avisarPro('reescreverDocumentoPro: alvo inexistente', alvo); return $alvo; }
    var texto = (html === null || html === undefined) ? '' : String(html);
    switch (modo || 'html') {
        case 'append':  $alvo.append(texto); break;
        case 'prepend': $alvo.prepend(texto); break;
        case 'before':  $alvo.before(texto); break;
        case 'after':   $alvo.after(texto); break;
        case 'replace': $alvo.replaceWith(texto); break;
        default:        $alvo.html(texto);
    }
    // Acao data-spro-* que entra no documento (balao do link, revisao): no CK4 o corpo e um iframe, e o
    // despachante tem de existir NAQUELE documento -- como o htmlPro faz.
    if (/data-spro-/.test(texto) && typeof installActionsPro === 'function') {
        var docDestino = $alvo[0].nodeType === 9 ? $alvo[0] : ($alvo[0].ownerDocument || document);
        // Documento inerte (DOMParser, sem janela) nao recebe despachante: o HTML dele e serializado de volta.
        if (docDestino.defaultView && !installActionsPro(docDestino)) cobrarDespachantePro(docDestino);
    }
    return $alvo;
}

// Texto qualquer (data, nome vindo do SEI) pronto para um atributo entre aspas duplas: sem isto um
// apostrofo, aspas ou "<" no dado fechava o atributo ou a tag.
function atributoPro(v) {
    var s = (v === null || v === undefined) ? '' : String(v);
    return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;');
}

// Monta o valor de data-spro-args a partir dos argumentos, ja escapado para caber num
// atributo HTML entre aspas duplas.
//
// POR QUE NAO ESCREVER O JSON A MAO NO TEMPLATE. O valor e JSON (que usa aspas duplas)
// dentro de um atributo (que tambem usa aspas duplas), e os dados vem do SEI: um nome de
// documento com aspas fecha o atributo, e um com "<" pode fechar a tag. Uso:
//     `<a data-spro-click="abrirDoc" data-spro-args="${argsPro(id, nome)}">`
function argsPro() {
    var lista = Array.prototype.slice.call(arguments);
    var json;
    try { json = JSON.stringify(lista); } catch (e) { avisarPro('argsPro: valor nao serializavel', e); return '[]'; }
    return json.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
               .replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;');
}
// Atributo removido nao deixa rastro: foi assim que o selo de prazo da janela de prescricoes
// perdeu o tooltip na 2.2.2 sem que teste, verificador ou validacao ao vivo notassem. O DOMPurify
// guarda em DOMPurify.removed o que tirou na ULTIMA chamada; aqui isso vira aviso no console, uma
// vez por assinatura, para que a validacao ao vivo enxergue a perda.
var REMOCOES_RELATADAS_PRO = {};
function relatarRemocoesPro() {
    var lista = (typeof DOMPurify !== 'undefined' && DOMPurify && DOMPurify.removed) ? DOMPurify.removed : [];
    for (var i = 0; i < lista.length; i++) {
        var r = lista[i], assinatura = null;
        if (r.attribute && /^on/i.test(r.attribute.name)) {
            var de = '?';
            if (r.from && r.from.tagName) {
                var classe = r.from.getAttribute ? (r.from.getAttribute('class') || '') : '';
                de = r.from.tagName.toLowerCase() + (classe ? '.' + classe.split(/\s+/)[0] : '');
            }
            assinatura = 'handler inline removido: ' + r.attribute.name + ' em <' + de + '> = ' + String(r.attribute.value).slice(0, 60);
        } else if (r.element && r.element.nodeType === 1 && /^(script|style|iframe|object|embed|link)$/i.test(r.element.tagName)) {
            assinatura = 'elemento removido: <' + r.element.tagName.toLowerCase() + '>';
        }
        if (assinatura && !REMOCOES_RELATADAS_PRO[assinatura]) {
            REMOCOES_RELATADAS_PRO[assinatura] = true;
            avisarPro('htmlPro: ' + assinatura);
        }
    }
}


// Parse SO PARA LER. $(html) parseia no documento VIVO: um <img src=x onerror=...> que venha na
// resposta do servidor dispara ali mesmo, antes de qualquer insercao. O DOMParser devolve um
// documento inerte, sem contexto de navegacao: nada carrega, nada executa. Devolve os mesmos nos
// de topo que o $(html) devolvia -- o jQuery descarta as tags html/head/body e poe o conteudo das
// duas no mesmo nivel --, entao .find(), .filter(), .hasClass() e .html() respondem igual.
// Cuidado ao MOVER um desses nos para a pagina com .append(): o jQuery executa <script> que
// encontrar ao inserir.
function lerHtmlPro(html) {
    var texto = (html === null || html === undefined) ? '' : String(html);
    var ini = texto.indexOf('<'), fim = texto.lastIndexOf('>');
    if (ini < 0 || fim < ini) return $([]);
    var doc = new DOMParser().parseFromString(texto.slice(ini, fim + 1), 'text/html');
    var nos = Array.prototype.slice.call(doc.head.childNodes).concat(Array.prototype.slice.call(doc.body.childNodes));
    return $(nos);
}





// === FIM SEI PRO DOM ===




function getIsNewSEI() {
    var isNewSEI = $('#divInfraSidebarMenu ul#infraMenu').length ? true : false;
    if (isNewSEI) setOptionsPro('isNewSEI', true);
    return getOptionsPro('isNewSEI') ? true : isNewSEI;
}



// Dominios de SEI com tratamento proprio (antes em config_hosts.json). A mesma lista esta em init_db.js.
var CONFIG_HOSTS_PRO = { matches: ['.sp.gov.br', '.antt.gov.br'] };
function initUrlExtension(url) {
    if (typeof getUrlExtension === 'function') {
        return getUrlExtension(url);
    } else if (typeof URL_SPRO !== 'undefined') {
        return URL_SPRO+url;
    }
}
function checkProcessoSigiloso(content = $('html')) {
    var id_protocolo = getParamsUrlPro(window.location.href).id_procedimento;
    // O botao "Processos com Credencial de Acesso nesta Unidade" (listarCredenciais, no Controle de Processos do SEI 3 e 4)
    // tambem passa por usuario_validar_acesso, mas nao indica sigilo de processo nenhum: sem descarta-lo, a home inteira
    // contava como processo sigiloso para quem tem credencial e bloqueava favoritos, historico etc.
    var check = content.find('script').map(function(v){ if(typeof $(this).attr('src') == 'undefined' && $(this).html().replace(/usuario_validar_acesso[^'"]*?acao_destino=procedimento_credencial_listar/g, '').indexOf('usuario_validar_acesso') !== -1) { return true; } }).get();
        check = check.length ? check[0] : false;
    var checkSession = (typeof id_protocolo !== 'undefined' && sessionStorageRestorePro('processo_sigiloso_'+id_protocolo) !== null) ? true : false;
    var _return = (checkSession || check) ? true : false;
    return _return;
}
function insertFontIcon(elementTo, target = $('html')) {
    var iconBoxSlim = (localStorage.getItem('seiSlim') || localStorage.getItem('seiSlim_editor')) ? true : false;
    var pathExtension = URL_SPRO;
    if ( target, target.find('link[data-style="seipro-fonticon"]').length == 0 && target.find('style[data-style="seipro-fonticon"]').length == 0) {
        $("<link/>", {
            rel: "stylesheet",
            type: "text/css",
            datastyle: "seipro-fonticon",
            href: initUrlExtension("css/fontawesome.pro.min.css") 
        }).appendTo(target.find(elementTo));
        
        var cssFont = '    @font-face {\n'+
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
                            : '');
        estiloPro(target.find('head'), 'seipro-fonticon', cssFont, { indice: 1 });
    }
    if (localStorage.getItem('seiSlim_editor')) {
        $('body').addClass('seiSlim seiSlim_parent seiSlim_view');
        // Tema escuro: o CSS escuro da barra e do documento depende de body.dark-mode (que o Estilo Avancado novo nao poe).
        if (localStorage.getItem('darkModePro') || document.documentElement.getAttribute('data-spro-tema') === 'escuro') { $('body').addClass('dark-mode'); }
        if (target && target[0] === document.documentElement) { setAccentToolbarEditorPro(target); }
    }
}
// Cor de destaque da barra do editor (Estilo Avancado): segue a paleta escolhida em "Cor personalizada".
function setAccentToolbarEditorPro(target) {
    try {
        var base = (typeof getOptionsPro === 'function' && getOptionsPro('colorSlimPro')) ? getOptionsPro('colorSlimPro') : '#1f2a44';
        if (!/^#[0-9a-f]{6}$/i.test(base)) { base = '#1f2a44'; }
        var texto = (getBrightnessColor(base) > 125) ? '#2a3042' : '#ffffff';
        var css = ':root, html, body {\n'
                + '  --spro-accent: ' + base + ';\n'
                + '  --spro-accent-text: ' + texto + ';\n'
                + '  --spro-accent-soft: ' + addAlpha(base, 0.14) + ';\n'
                + '  --spro-accent-shadow: ' + addAlpha(base, 0.35) + ';\n'
                + '}';
        estiloPro((target && target.length) ? target.find('head') : $('head'), 'seipro-accent-editor', css);
    } catch (e) {
        if (typeof avisarPro === 'function') { avisarPro('setAccentToolbarEditorPro', e); }
    }
}
function reloadModalLink() {
    var urlModalink = $('head').find('script[src*="modalLink"]');
        urlModalink = (typeof urlModalink !== 'undefined') ? urlModalink.attr('src') : false;
    if (urlModalink) {
        $.getScript(urlModalink);
    }
}
function loadStylePro(url, elementTo = $('head'), iframeTo = $('head')) {
    if (iframeTo.find('link[data-style="seipro-style"]').length == 0) {
        $("<link/>", {
            rel: "stylesheet",
            type: "text/css",
            href: url
        }).appendTo(elementTo);
    }
}
function checkLoadFileRobot(callback = false) {
    if (typeof window.FilerobotImageEditor === 'undefined') {
        // scriptCharset UTF-8: o arquivo oficial do Filerobot traz caracteres fora do ASCII (as setas do recorte) e a pagina
        // do SEI e ISO-8859-1; sem isso o navegador lia o script na codificacao da pagina e as setas viravam mojibake.
        $.ajax({ url: URL_SPRO+"js/lib/filerobot-image-editor.min.js", dataType: 'script', scriptCharset: 'UTF-8', cache: true }).done(function(){
            if (typeof callback === 'function') callback();
        });
    } else {
        if (typeof callback === 'function') callback();
    }
}
function isJson(str) {
    try {
        JSON.parse(str);
    } catch (e) {
        return false;
    }
    return true;
}
;
if (!sproCedeAoModulo()) { String.prototype.repeat = function( num )
{
    return new Array( num + 1 ).join( this );
} }
function resizeArvoreMaxWidth() {
    if ($('#ifrArvore').length > 0 && verifyConfigValue('resizearvore')) { // verifica se a arvore existe e se a opcao da extensao esta ativa
        var indent = 60; // adiciona 40 pixel a largura da arvore para compensar as margens internas e externas
        // resizeWinArvore(widthArvore+indent); // chama a funcao de redimensar as janelas da arvore e do visualizador de documentos, já com o valor da arvore menos o folga de 20pixels
        waitLoadPro($('#ifrArvore').contents(), 'form', "#divArvore", function(){
            setResizeArvoreMaxWidth(indent);
        });
    }
}
function setResizeArvoreMaxWidth(indent, saveSize = false, jaEncolheu = false) {
    var divArvore = $('#ifrArvore').contents().find('#divArvore')[0]; // arvore de processo dentro do iframe
    if (!divArvore) return; // arvore ainda nao montada
    var widthArvore = divArvore.scrollWidth; // captura a largura da arvore
        widthArvore = (typeof widthArvore !== 'undefined') ? widthArvore : false;
        if (widthArvore > $('#ifrArvore').width()) {
            if (!saveSize) removeOptionsPro('iframeSizeSlimPro');
            setSizeIframePro(widthArvore+indent, saveSize);
        } else if (widthArvore && !jaEncolheu) {
            // Encolhe ate o minimo UMA vez e remede: com o iframe menor que a
            // arvore, a passada seguinte cai no ramo de cima e ajusta a largura
            // exata. A trava jaEncolheu e o que impede o loop -- sem ela, arvore
            // estreita (conteudo menor que 200px) ou pagina fora do modo slim
            // (onde o CSS de setSizeIframePro nao se aplica e a largura medida
            // nunca muda) repetia este ramo indefinidamente, estourando a pilha
            // com RangeError e abortando o resto do boot do SEI Pro na pagina.
            setSizeIframePro(200, saveSize);
            setResizeArvoreMaxWidth(indent, saveSize, true);
        }
    console.log('setResizeArvoreMaxWidth');
}
function infraFormatarTamanhoBytes(numBytes){
    var ret = null;
    if (numBytes > 1099511627776){
        ret = Math.round(numBytes/1099511627776 * 100) / 100 + ' Tb';
    } else if (numBytes > 1073741824) {
        ret = Math.round(numBytes/1073741824 * 100) / 100 + ' Gb';
    } else if (numBytes > 1048576) {
        ret = Math.round(numBytes/1048576 * 100) / 100 + ' Mb';
    } else /* if (numBytes > 1024) */ {
        ret = Math.round(numBytes/1024* 100) / 100 +' Kb';
    }
    return ret;
}
// encodeURIComponent para ISO-8859-1
function escapeComponent(str) {  
    return escape(str).replace(/\+/g, '%2B');
}
// Texto vindo do SEI (especificacao, interessados, assuntos, observacoes, nomes de tipo e de documento), lido com
// .val()/.text(), para dentro de HTML montado por concatenacao: sem o escape, uma especificacao como
// <img src=x onerror=...> virava elemento no documento do editor (no CK4, no DOM vivo do iframe, com a sessao do SEI).
function textoParaHtmlPro(valor) {
    return String((valor === null || typeof valor === 'undefined') ? '' : valor).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
// rgbToHexString() -> barra-documento (plano 8)/ (extraido para modulo)
// rgbToHex() -> barra-documento (plano 8)/ (extraido para modulo)
function hexToRgb(hex) {
  var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}
function addAlpha(color, opacity) {
    // coerce values so ti is between 0 and 1.
    var _opacity = Math.round(Math.min(Math.max(opacity || 1, 0), 1) * 255);
    return color + _opacity.toString(16).toUpperCase();
}

function getHashTagsPro(inputText) {  
    var regex = /(?:^|\s)(?:#)([a-zA-Z+-§\d]+)/gm;
    var matches = [];
    var match;
    while ((match = regex.exec(inputText))) {
        matches.push(match[1].trim().replace(/\.|\,|\:|\//g, ''));
    }
    return matches;
}
function getBrightnessColor(value) {
    var rgb = hexToRgb(value);
    return Math.round(((parseInt(rgb.r) * 299) + (parseInt(rgb.g) * 587) + (parseInt(rgb.b) * 114)) / 1000);
}
function resetDialogBoxPro(elementBox) {
    if (elementBox == 'alertBoxPro' && alertBoxPro) { 
        alertBoxPro.dialog('destroy');
        alertBoxPro = false;
        $('.alertaBoxDiv').remove();
    } else if (elementBox == 'dialogBoxPro' && dialogBoxPro) { 
        dialogBoxPro.dialog('destroy');
        dialogBoxPro = false;
        $('.dialogBoxDiv').remove();
    } else if (elementBox == 'configBoxPro' && configBoxPro) { 
        configBoxPro.dialog('destroy');
        configBoxPro = false;
        $('.configBoxProDiv').remove();
    } else if (elementBox == 'iframeBoxPro' && iframeBoxPro) { 
        iframeBoxPro.dialog('destroy');
        iframeBoxPro = false;
        $('.iframeBoxDiv').remove();
    } else if (elementBox == 'editorBoxPro' && editorBoxPro) { 
        editorBoxPro.dialog('destroy');
        editorBoxPro = false;
        $('.editorBoxProDiv').remove();
    }
    infraTooltipOcultar();
    dialogIsDraggable = false;
}
// O Comparador de Documentos e o modulo TS (comparador-documentos/, content script init_comparador.js): este botao
// so dispara o evento dele. Sem o content script na pagina, avisa em vez de sumir.
// initDialogCompareDocs() -> barra-documento (plano 8)/ (extraido para modulo)
// getLinhaNumerada() -> barra-documento (plano 8)/ (extraido para modulo)
/*
function getLinksArvorePasta(nomePasta) {
    var ifrArvore = $('#ifrArvore');
    var ifrArvoreForm = ifrArvore.contents();
    var arrayLinksArvoreAll = ifrArvore[0].contentWindow.arrayLinksArvoreAll;
    var href = (nomePasta) ? arrayLinksArvoreAll.filter(function(v){ return (v.indexOf('procedimento_paginar') !== -1 && v.indexOf('no_pai='+nomePasta) !== -1) }) : [];
    console.log(nomePasta, href, {
        hdnArvore: ifrArvoreForm.find('#hdnArvore').val(),
        hdnPastaAtual: ifrArvoreForm.find('#hdnPastaAtual').val(),
        hdnProtocolos: ifrArvoreForm.find('#hdnProtocolos').val(),
    });
    
    if (href.length > 0) {
        $.ajax({ 
            method: 'POST',
            url: href[0],
            data: {
                hdnArvore: ifrArvoreForm.find('#hdnArvore').val(),
                hdnPastaAtual: ifrArvoreForm.find('#hdnPastaAtual').val(),
                hdnProtocolos: ifrArvoreForm.find('#hdnProtocolos').val(),
            }
        }).done(function (html) {
            // var $html = $('<script>'+html+'</script>');
            // console.log(getLinksInText($html.text()));
            var newLinks = getLinksInText(html);
                $.merge(newLinks, arrayLinksArvoreAll);
                newLinks = uniqPro(newLinks);
                ifrArvore[0].contentWindow.arrayLinksArvoreAll = newLinks;
                console.log(newLinks);
        });
    }
}
*/
function getLinksInText(text) {
    var array = [];
    text.split("'").filter(function(el) { return el.indexOf('controlador.php') !== -1 }).map(function(v){
        if (v.indexOf('\"') !== -1) {
            v.split('"').filter(function(i){ return i.indexOf('controlador.php') !== -1}).map(function(j){
                var link = j.replace(/[\\"]/g, '');
                array.push(link);
            });
            return false;
        } else {
            var link = v.replace(/[\\"]/g, '');
            array.push(link);
            return false;
        }
    });
    array = (array.length > 0) 
        ?   array.sort().filter(function(item, pos, ary) {
                return !pos || item != ary[pos - 1];
            }) 
        : [];
    return array;
}
function waitLoadPro(Obj, ElemRaiz, Elem, func, TimeOut = 6000) {
  if (TimeOut <= 0) { 
    //   console.log("Script não executado: TIMEOUT"); 
      return; 
  }
  setTimeout(function () {
    if (Obj.find(ElemRaiz).find(Elem).length == 0) {
    //   console.log(ElemRaiz + ": find -> " + Elem + " : carregando...");
      waitLoadPro(Obj, ElemRaiz, Elem, func, TimeOut - 100);
    } else {
    //   console.log(ElemRaiz + " : Script executado.");
      func();
    }
  }, 100);
}
function execArvorePro(func) {
  var Obj = $("#ifrArvore").contents();
  waitLoadPro(Obj, "#divArvore > div", `a[target="${targetIframeVisualizacao_}"]`, function () {
    func();
    Obj.find("#divArvore > div > div:hidden").each(function () {
      var idPasta = Obj.find(this).attr("id").substr(3);
    //   console.log(idPasta + " -> evento click adicionado.");
      Obj.find("#ancjoin" + idPasta).on('click', function () {
        waitLoadPro(Obj, "#div" + idPasta, `a[target="${targetIframeVisualizacao_}"]`, func);
        // console.log(idPasta + " -> evento click adicionado2."); 
        $(this).off("click");
      });
    });
  });
}
// Coletas do historico completo em curso (mergeAllAndamentosProcesso). Enquanto a coleta percorre as paginas, a
// sessao do SEI (compartilhada por todas as abas do usuario) fica no tipo completo, numa pagina do meio: o
// "Consultar Andamento" aberto nesse intervalo saia no historico completo a partir dessa pagina (SEI 5.0.4:
// "3388 registros - 1501 a 1600"), a remocao da paginacao juntava as paginas fora de ordem e "restaurava" a sessao
// para o tipo completo, que ficava preso. O registro fica no localStorage, visivel as outras abas e aos dois mundos
// da extensao: {token, inicio, ultima (pulso a cada pagina), fim (sessao ja restaurada)}.
var CHAVE_COLETA_HISTORICO_PRO = 'seiProColetaHistorico';
function lerColetasHistoricoPro() {
    try {
        var lista = JSON.parse(localStorage.getItem(CHAVE_COLETA_HISTORICO_PRO) || '[]');
        return Array.isArray(lista) ? lista : [];
    } catch (e) { return []; }
}
function coletaHistoricoAtivaPro(coleta) {
    // Sem pulso ha 20 s a coleta parou (aba fechada, falha de rede) e deixa de segurar as outras.
    return !!coleta && !coleta.fim && Date.now() - (coleta.ultima || 0) < 20000;
}
// Parou sem restaurar a sessao do SEI (sem fim nem pulso) e ainda nao foi restaurada por outra aba depois do ultimo pulso.
function coletaHistoricoInterrompidaPro(coleta) {
    return !!coleta && !coleta.fim && !!coleta.restauro && !coletaHistoricoAtivaPro(coleta) && !((coleta.restaurada || 0) >= (coleta.ultima || 0));
}
// Reenvia o estado de antes de cada coleta interrompida, da mais recente para a mais antiga (o ultimo POST e o estado
// mais antigo, o de antes de todas elas). Enquanto restaura, o pulso no registro faz as outras abas esperarem.
function restaurarColetasInterrompidasPro(aoTerminar, limite = 5) {
    var terminar = function () { if (typeof aoTerminar === 'function') aoTerminar(); };
    var pendentes = lerColetasHistoricoPro().filter(coletaHistoricoInterrompidaPro).sort(function (a, b) { return (b.inicio || 0) - (a.inicio || 0); });
    if (!pendentes.length || limite <= 0) { terminar(); return; }
    var coleta = pendentes[0];
    registrarColetaHistoricoPro(coleta.token);
    $.ajax({ method: 'POST', data: coleta.restauro.dados, url: coleta.restauro.url }).always(function () {
        registrarColetaHistoricoPro(coleta.token, true, null, true);
        restaurarColetasInterrompidasPro(aoTerminar, limite - 1);
    });
}
function registrarColetaHistoricoPro(token, encerrada, restauro, restaurada) {
    if (!token) return;
    var agora = Date.now();
    var lista = lerColetasHistoricoPro().filter(function (c) {
        if (!c) return false;
        // A interrompida fica ate alguem restaurar a sessao (limite de 12 h); as demais, 2 min depois do ultimo registro.
        if (coletaHistoricoInterrompidaPro(c)) return agora - (c.ultima || 0) < 43200000;
        return agora - Math.max(c.fim || 0, c.ultima || 0, c.restaurada || 0) < 120000;
    });
    var coleta = lista.filter(function (c) { return c.token === token; })[0];
    if (!coleta) { coleta = {token: token, inicio: agora}; lista.push(coleta); }
    if (restaurada) {
        coleta.restaurada = agora;
    } else {
        // Pulso da propria coleta depois de outra aba te-la dado por interrompida (pagina que demorou mais de 20 s):
        // ela continua, e volta a segurar as outras.
        if (!encerrada && coleta.fim && coleta.fim === coleta.restaurada) delete coleta.fim;
        coleta.ultima = agora;
    }
    if (restauro) coleta.restauro = restauro;
    if (encerrada) coleta.fim = agora;
    try { localStorage.setItem(CHAVE_COLETA_HISTORICO_PRO, JSON.stringify(lista)); } catch (e) {}
}
// A tela do historico (win) comecou a carregar durante uma coleta, ainda em curso ou encerrada depois disso?
function historicoCarregadoDuranteColetaPro(win) {
    var inicioNavegacao = 0;
    // Relogio de parede, como o Date.now() gravado pelas outras abas: o performance.timeOrigin do Chromium vem do
    // relogio monotonico, que nao anda com o computador suspenso e se descola do Date.now() numa aba aberta ha horas.
    try { inicioNavegacao = Math.round(win.Date.now() - win.performance.now()); } catch (e) { return false; }
    if (!inicioNavegacao) return false;
    return lerColetasHistoricoPro().some(function (c) {
        return inicioNavegacao >= (c.inicio || 0) - 1000 && (c.fim ? inicioNavegacao < c.fim : coletaHistoricoAtivaPro(c));
    });
}
// Espera a coleta terminar com a tabela escondida e recarrega a tela pelo proprio link assinado (GET): o SEI
// renderiza entao o tipo/pagina que a sessao tinha antes da coleta.
function aguardarColetaHistoricoPro(ifrView, esperas = 180, restaurou = false) {
    var win = ifrView[0] && ifrView[0].defaultView;
    if (!win) return;
    if (ifrView.find('#avisoColetaHistoricoPro').length == 0) {
        ifrView.find('#tblHistorico, .infraAreaPaginacao, #ancTipoHistorico, #ancTipoHistoricoTotal').css('visibility', 'hidden');
        htmlPro(ifrView.find('.infraAreaTabela').first(), '<div id="avisoColetaHistoricoPro" style="margin: 10px 0;font-size: 1em;"><i class="fas fa-sync fa-spin" style="margin-right: 5px;"></i> Aguarde... o '+NAMESPACE_SPRO+' est&aacute; consultando o hist&oacute;rico do processo.</div>', 'before');
    }
    if (esperas > 0 && lerColetasHistoricoPro().some(coletaHistoricoAtivaPro)) {
        setTimeout(function () {
            if (getContentsVisualizacaoPro()[0] === ifrView[0]) aguardarColetaHistoricoPro(ifrView, esperas - 1);
        }, 500);
        return;
    }
    if (!restaurou && lerColetasHistoricoPro().some(coletaHistoricoInterrompidaPro)) {
        restaurarColetasInterrompidasPro(function () {
            if (getContentsVisualizacaoPro()[0] === ifrView[0]) aguardarColetaHistoricoPro(ifrView, 0, true);
        });
        return;
    }
    var href = String(win.location.href || '');
    // No maximo 2 recargas seguidas da mesma tela em 1 min: se ainda assim ela cair numa coleta, fica como veio.
    var CHAVE_RECARGA = 'seiProRecargaHistorico', recarga = null;
    try { recarga = JSON.parse(sessionStorage.getItem(CHAVE_RECARGA) || 'null'); } catch (e) {}
    recarga = (recarga && recarga.href === href && Date.now() - (recarga.t || 0) < 60000) ? recarga : {href: href, t: Date.now(), n: 0};
    if (/[?&]infra_hash=/.test(href) && recarga.n < 2) {
        recarga.n++;
        try { sessionStorage.setItem(CHAVE_RECARGA, JSON.stringify(recarga)); } catch (e) {}
        win.location.replace(href);
    } else {
        ifrView.find('#avisoColetaHistoricoPro').remove();
        ifrView.find('#tblHistorico, .infraAreaPaginacao, #ancTipoHistorico, #ancTipoHistoricoTotal').css('visibility', '');
    }
}
function initTablePaginacaoHistorico() {
    // Cada copia anexaria as mesmas paginas na tabela (historico duplicado): so uma remove a paginacao.
    if (!isCopiaResponsavelVisualizacaoPro()) return;
    var ifrView = getContentsVisualizacaoPro();
    if (ifrView[0] && (historicoCarregadoDuranteColetaPro(ifrView[0].defaultView) || lerColetasHistoricoPro().some(coletaHistoricoInterrompidaPro))) {
        aguardarColetaHistoricoPro(ifrView);
        return;
    }
    if (typeof verifyConfigValue !== 'undefined' && verifyConfigValue('removepaginacao')) {
        getTablePaginacao(ifrView, '#frmProcedimentoHistorico', '#tblHistorico', 1);
    }
}
// "Cancelar" da remocao de paginacao: pela janela do processo, como o parent.getJanelaProcessoPro() de antes.
function cancelarPaginacaoPro(el) {
    getJanelaProcessoPro().cancelTablePaginacao(el);
}
function getTablePaginacao(ifrView, formID, tableID, index) {
    if (ifrView.find('.infraAreaPaginacao a').length > 0 && typeof window.tablepaginacao_cancel == 'undefined') {
        var form = ifrView.find(formID);
        // A lista pode abrir numa pagina do meio (o SEI guarda na sessao a pagina do ultimo POST): as paginas
        // seguintes eram anexadas a partir dela, fora de ordem e repetindo as anteriores. Recomeca da pagina 0.
        var paginaExibida = parseInt(form.find('#hdnInfraPaginaAtual').val(), 10);
        if (index == 1 && paginaExibida > 0) {
            ifrView.find(tableID+' tbody').find('tr').not('.infraTrOrdenacao').filter(function(){
                return $(this).find('th').length == 0 && $(this).find('td').length > 0 && !$(this).find('td').hasClass('infraTdSetaOrdenacao');
            }).remove();
            form.find('#hdnInfraPaginaAtual').val('0');
            index = 0;
        }
        var href = form.attr('action');
        var param = {};
            form.find("input[type=hidden]").map(function () { 
                if ( $(this).attr('name') && $(this).attr('id').indexOf('hdn') !== -1) { 
                    param[$(this).attr('name')] = $(this).val(); 
                }
            });
            param['hdnInfraPaginaAtual'] = index;
            console.log(index);

        $.ajax({ 
            method: 'POST',
            data: param,
            url: href
        }).done(function (html) {
            let $html = lerHtmlPro(html);
            var tr = $html.find(tableID+' tbody').find('tr').not('.infraTrOrdenacao');
                if(tr.length > 0) {
                    tr.each(function(index){
                        if ($(this).find('th').length == 0 && !$(this).find('td').hasClass('infraTdSetaOrdenacao')) {
                            if ($(this).find('input.infraCheckbox').length > 0) {
                                $(this).find('input.infraCheckbox').attr('disabled', true).closest('td').attr('data-spro-tip', 'Desative a op\u00E7\u00E3o "Remover pagina\u00E7\u00E3o de processos" nas configura\u00E7\u00F0es do '+NAMESPACE_SPRO+' para utilizar esta sele\u00E7\u00E3o');
                            }
                            // A linha vem do documento inerte da resposta: e movida, nao reparseada (P4).
                            ifrView.find(tableID+' tbody').append(this);
                        }
                    });
                    getTablePaginacao(ifrView, formID, tableID, index+1);
                    var caption = ifrView.find(tableID).find('caption.infraCaption');
                    var nrRegistros = caption.text();
                        nrRegistros = (nrRegistros.indexOf('-') !== -1) ? nrRegistros.split('-')[0].trim()+'):' : nrRegistros;
                        htmlPro(caption, '<span>'+nrRegistros+'</span>');
                } else {
                    param['hdnInfraPaginaAtual'] = 0;
                    $.ajax({  method: 'POST', data: param, url: href });
                    ifrView.find('.infraAreaPaginacao').css('visibility','hidden');
                    ifrView.find('.loadRemovePag').remove();
                    ifrView.find(tableID).trigger('update');
                }
        });
        if (ifrView.find('.loadRemovePag').length == 0) {
            htmlPro(ifrView.find('.infraAreaPaginacao'), '<label class="loadRemovePag" style="float: right;margin-right: 30px;"><i class="fas fa-sync fa-spin"></i> Removendo pagina\u00E7\u00E3o... <a href="javascript:void(0);" style="font-size: 1em;" data-spro-click="cancelarPaginacaoPro"><i class="fas fa-times" style="text-decoration: underline;"></i> Cancelar</a></label>', 'prepend');
        }
    }
}
function cancelTablePaginacao(this_) {
    var _this = $(this_);
    window.tablepaginacao_cancel = true;
    _this.closest('label').remove();
}
function configFlashMenuTrPro(value, color, state, mode) { 
    var index = randomString(4);
    return  '        <tr>'+
            '           <td>'+
            '               <p><i class="iconPopup fa '+value.icon+' '+color+'"></i><span class="info">'+value.name+'</span></p>'+
            '           </td>'+
            '           <td>'+
            '               <div class="infraAncoraSigla">'+
            '                   <input type="checkbox" data-name="'+value.name+'" data-spro-change="changeFlashMenuPro" data-spro-args="'+argsPro('$el', String(mode))+'" name="infraAncoraSigla" class="infraLinkOrgao" id="itemFlashMenu_'+index+'" tabindex="0" '+state+'>'+
            '                   <label class="infraAreaDados" for="itemFlashMenu_'+index+'"></label>'+
            '               </div>'+
            '           </td>'+
            '        </tr>';
}
// Tela nova (js/init_processo_arvore.js, SEI Pro Lab): o modulo processo/ escuta este pedido no documento do quadro da arvore e
// confirma com um atributo no <html> dele, no mesmo instante. Sem a confirmacao (modulo ausente ou desligado) abre a janela abaixo.
function abrirPersonalizarMenuNovoPro() {
    try {
        var ifrNovoPro = document.getElementById('ifrArvore');
        var docNovoPro = ifrNovoPro && ifrNovoPro.contentDocument;
        if (!docNovoPro || !docNovoPro.documentElement) return false;
        docNovoPro.documentElement.removeAttribute('data-spro-pers-ack');
        docNovoPro.dispatchEvent(new CustomEvent('spro-processo-personalizar-abrir'));
        if (docNovoPro.documentElement.hasAttribute('data-spro-pers-ack')) {
            docNovoPro.documentElement.removeAttribute('data-spro-pers-ack');
            return true;
        }
    } catch (e) {}
    return false;
}
function configFlashMenuPro(arrayLinksArvore) { 
    if (abrirPersonalizarMenuNovoPro()) return;
    var selectedItensMenu = ( typeof localStorageRestorePro('configViewFlashMenuPro') !== 'undefined' && !$.isEmptyObject(localStorageRestorePro('configViewFlashMenuPro')) ) ? (function(l){ return Array.isArray(l) ? l.map(function(v){ return (v && v[0] == 'A\u00E7\u00F5es em lote') ? ['A\u00E7\u00F5es em Lote'] : v; }) : l; })(localStorageRestorePro('configViewFlashMenuPro')) : [['Incluir Documento'],['Consultar/Alterar Processo'],['Enviar Documento Externo'],['Atribuir Processo'],['Add/Remover Urg\u00EAncia']];
    var selectedItensDocMenu = ( typeof localStorageRestorePro('configViewFlashDocMenuPro') !== 'undefined' && !$.isEmptyObject(localStorageRestorePro('configViewFlashDocMenuPro')) ) ? localStorageRestorePro('configViewFlashDocMenuPro') : [['Copiar n\u00FAmero SEI'],['Copiar nome do documento'],['Copiar link do documento']];
    var selectedItensDocArvore = ( typeof localStorageRestorePro('configViewFlashDocArvorePro') !== 'undefined' && !$.isEmptyObject(localStorageRestorePro('configViewFlashDocArvorePro')) ) ? localStorageRestorePro('configViewFlashDocArvorePro') : [["Copiar n\u00FAmero SEI"],["Copiar link do documento"],["Duplicar documento"]];
    var selectedItensPanelArvore = ( typeof localStorageRestorePro('configViewFlashPanelArvorePro') !== 'undefined' && !$.isEmptyObject(localStorageRestorePro('configViewFlashPanelArvorePro')) ) ? localStorageRestorePro('configViewFlashPanelArvorePro') : [["Anota\u00E7\u00F5es"],["Marcador"],["Acompanhamento Especial"],["Tipo de Procedimento"],["Assuntos"],["Interessados"],["Atribui\u00E7\u00E3o"],["N\u00EDvel de Acesso"],["Observa\u00E7\u00F5es"]];

    var textBox =   '<div id="flashMenu_tabs" style="border: none; min-height: 300px; margin: 0;">'+
                    '   <ul style="font-size: 10px;">'+
                    '       <li><a href="#tabs_flashMenuPro"><i class="fa fa-scroll cinzaColor"></i> Processo</a></li>'+
                    '       <li><a href="#tabs_flashDocMenuPro"><i class="fa fa-file cinzaColor"></i> Documentos</a></li>'+
                    '       <li><a href="#tabs_flashDocArvorePro"><i class="fa fa-tree cinzaColor"></i> \u00C1rvore</a></li>'+
                    '       <li><a href="#tabs_flashPanelArvorePro"><i class="fa fa-info-circle cinzaColor"></i> Painel</a></li>'+
                    '   </ul>'+
                    '   <div id="tabs_flashMenuPro">'+
                    '       <h3 style="font-weight: bold; color: #666;">'+
                    '          <div class="infraAncoraSigla" style="position: absolute;right: 30px;">'+
                    '              <input type="checkbox" data-name="Ativar menu do processo" data-mode="menuproc" data-spro-change="changeFlashMenuGeneralPro" name="infraAncoraSigla" class="infraLinkOrgao optionFlashMenu" id="optionFlashMenu_proc" tabindex="0" '+(getOptionsPro('optionsFlashMenu_menuproc') == 'disabled' ? '' : 'checked')+'>'+
                    '              <label class="infraAreaDados" for="optionFlashMenu_proc"></label>'+
                    '          </div>'+
                    '          <i class="iconPopup fa fa-scroll cinzaColor"></i> Menu r\u00E1pido do processo'+
                    '       </h3>'+
                    '       <div class="details-container optionsFlashMenu_menuproc '+(getOptionsPro('optionsFlashMenu_menuproc') == 'disabled' ? 'disableOptions' : '')+'" style="height: 500px;overflow-y: scroll;">'+
                    '          <table class="tableInfo popup-wrapper tableZebra tableFlashMenu" style="font-size: 10pt;width: 100%;">';
    
        $.each(selectedItensMenu,function(index, value){
            if ( jmespath.search(iconsFlashMenu, "[?name=='"+value+"'] | length(@)") > 0 ) {
                var data = jmespath.search(iconsFlashMenu, "[?name=='"+value+"'] | [0]");
                    textBox += configFlashMenuTrPro(data, 'azulColor', 'checked', 'proc');
            }         
        });
        $.each(iconsFlashMenu,function(index, value){
            if ( jmespath.search(selectedItensMenu, "[?[0]=='"+value.name+"'] | length(@)") == 0 ) {
                textBox += configFlashMenuTrPro(value, 'cinzaColor', '', 'proc');
            }            
        });
        textBox +=  '          </table>'+
                    '       </div>'+
                    '   </div>';
    
        textBox +=  '   <div id="tabs_flashDocMenuPro">'+
                    '       <h3 style="font-weight: bold;color: #666;">'+
                    '          <div class="infraAncoraSigla" style="position: absolute;right: 30px;">'+
                    '              <input type="checkbox" data-name="Ativar menu dos documentos" data-mode="menudoc" data-spro-change="changeFlashMenuGeneralPro" name="infraAncoraSigla" class="infraLinkOrgao optionFlashMenu" id="optionFlashMenu_doc" tabindex="0" '+(getOptionsPro('optionsFlashMenu_menudoc') == 'disabled' ? '' : 'checked')+'>'+
                    '              <label class="infraAreaDados" for="optionFlashMenu_doc"></label>'+
                    '          </div>'+
                    '          <i class="iconPopup fa fa-file cinzaColor"></i> Menu r\u00E1pido dos documentos'+
                    '       </h3>'+
                    '       <div class="details-container optionsFlashMenu_menudoc '+(getOptionsPro('optionsFlashMenu_menudoc') == 'disabled' ? 'disableOptions' : '')+'" style="height: 500px;overflow-y: scroll;">'+
                    '          <table class="tableInfo popup-wrapper tableZebra tableFlashDocMenu" style="font-size: 10pt;width: 100%;">';
    
    var statusMenuClick = ( jmespath.search(selectedItensDocMenu, "[?[0]=='Ativar menu ao clicar'] | length(@)") > 0 ) ? {chekbox: 'checked', class: 'azulColor'} : {chekbox: '', class: 'cinzaColor'};    
    textBox += configFlashMenuTrPro({name: "Ativar menu ao clicar", icon: "fas fa-mouse-pointer", alt: ""}, statusMenuClick.class, statusMenuClick.chekbox, 'doc');
    
        $.each(selectedItensDocMenu,function(index, value){
            if ( jmespath.search(iconsFlashDocMenu, "[?name=='"+value+"'] | length(@)") > 0 ) {
                var data = jmespath.search(iconsFlashDocMenu, "[?name=='"+value+"'] | [0]");
                    textBox += configFlashMenuTrPro(data, 'azulColor', 'checked', 'doc');
            }         
        });
        $.each(iconsFlashDocMenu,function(index, value){
            if ( jmespath.search(selectedItensDocMenu, "[?[0]=='"+value.name+"'] | length(@)") == 0 ) {
                textBox += configFlashMenuTrPro(value, 'cinzaColor', '', 'doc');
            }            
        });
        textBox +=  '          </table>'+
                    '       </div>'+
                    '   </div>';

        textBox +=  '   <div id="tabs_flashDocArvorePro">'+
                    '       <h3 style="font-weight: bold;color: #666;">'+
                    '          <div class="infraAncoraSigla" style="position: absolute;right: 30px;">'+
                    '              <input type="checkbox" data-name="Ativar icones na arvore" data-mode="iconstree" data-spro-change="changeFlashMenuGeneralPro" name="infraAncoraSigla" class="infraLinkOrgao optionFlashMenu" id="optionFlashMenu_tree" tabindex="0" '+(getOptionsPro('optionsFlashMenu_iconstree') == 'disabled' ? '' : 'checked')+'>'+
                    '              <label class="infraAreaDados" for="optionFlashMenu_tree"></label>'+
                    '          </div>'+
                    '          <i class="iconPopup fa fa-tree cinzaColor"></i> \u00CDcones r\u00E1pidos na \u00E1rvore'+
                    '       </h3>'+
                    '       <div class="details-container optionsFlashMenu_iconstree '+(getOptionsPro('optionsFlashMenu_iconstree') == 'disabled' ? 'disableOptions' : '')+'" style="height: 500px;overflow-y: scroll;">'+
                    '          <table class="tableInfo popup-wrapper tableZebra tableFlashDocArvore" style="font-size: 10pt;width: 100%;">';    
        $.each(selectedItensDocArvore,function(index, value){
            if ( jmespath.search(iconsFlashDocArvore, "[?name=='"+value+"'] | length(@)") > 0 ) {
                var data = jmespath.search(iconsFlashDocArvore, "[?name=='"+value+"'] | [0]");
                    textBox += configFlashMenuTrPro(data, 'azulColor', 'checked', 'tree');
            }         
        });
        $.each(iconsFlashDocArvore,function(index, value){
            if ( jmespath.search(selectedItensDocArvore, "[?[0]=='"+value.name+"'] | length(@)") == 0 ) {
                textBox += configFlashMenuTrPro(value, 'cinzaColor', '', 'tree');
            }            
        });
        textBox +=  '          </table>'+
                    '       </div>'+
                    '   </div>';

        textBox +=  '   <div id="tabs_flashPanelArvorePro">'+
                    '       <h3 style="font-weight: bold;color: #666;">'+
                    '          <div class="infraAncoraSigla" style="position: absolute;right: 30px;">'+
                    '              <input type="checkbox" data-name="Ativar painel de informa\u00E7\u00F5es na arvore" data-mode="panelinfo" data-spro-change="changeFlashMenuGeneralPro" name="infraAncoraSigla" class="infraLinkOrgao optionFlashMenu" id="optionFlashMenu_panelinfo" tabindex="0" '+(getOptionsPro('optionsFlashMenu_panelinfo') == 'disabled' ? '' : 'checked')+'>'+
                    '              <label class="infraAreaDados" for="optionFlashMenu_panelinfo"></label>'+
                    '          </div>'+
                    '          <i class="iconPopup fa fa-info-circle cinzaColor"></i> Painel de Informa\u00E7\u00F5es na \u00E1rvore'+
                    '       </h3>'+
                    '       <div class="details-container optionsFlashMenu_panelinfo '+(getOptionsPro('optionsFlashMenu_panelinfo') == 'disabled' ? 'disableOptions' : '')+'">'+
                    '          <table class="tableInfo popup-wrapper tableZebra tableFlashDocArvore" style="font-size: 10pt;width: 100%;">';    
        $.each(selectedItensPanelArvore,function(index, value){
            if ( jmespath.search(iconsFlashPanelArvore, "[?name=='"+value+"'] | length(@)") > 0 ) {
                var data = jmespath.search(iconsFlashPanelArvore, "[?name=='"+value+"'] | [0]");
                    textBox += configFlashMenuTrPro(data, 'azulColor', 'checked', 'panel');
            }         
        });
        $.each(iconsFlashPanelArvore,function(index, value){
            if ( jmespath.search(selectedItensPanelArvore, "[?[0]=='"+value.name+"'] | length(@)") == 0 ) {
                textBox += configFlashMenuTrPro(value, 'cinzaColor', '', 'panel');
            }            
        });
        textBox +=  '           </table>'+
                    '       </div>'+
                    '   </div>'+
                    '</div>';
    
    resetDialogBoxPro('dialogBoxPro');
    dialogBoxPro = htmlPro($('#dialogBoxPro'), '<div class="dialogBoxDiv"> '+textBox+'</div>')
        .dialog({
            title: "Personalizar Menu R\u00E1pido",
        	width: 600,
        	open: function(){
                $('#flashMenu_tabs').tabs();
                setTimeout(function(){ 
                    centralizeDialogBox(dialogBoxPro);
                }, 100);
            },
        	buttons: [{
                text: "Ok",
                click: function() { 
                    document.getElementById('ifrArvore').contentWindow.location.reload();
                    resetDialogBoxPro('dialogBoxPro');
                }
            }]
    }).on('dialogclose', function(event) {
         document.getElementById('ifrArvore').contentWindow.location.reload();
     });
    $(".tableFlashMenu").sortable({
        items: 'tr',
        cursor: 'pointer',
        axis: 'y',
        dropOnEmpty: false,
        start: function (e, ui) {
            ui.item.addClass("selected");
        },
        stop: function (e, ui) {
            ui.item.removeClass("selected");
            changeFlashMenuPro(ui.item, 'proc');
        }
    });
    $(".tableFlashDocMenu").sortable({
        items: 'tr',
        cursor: 'pointer',
        axis: 'y',
        dropOnEmpty: false,
        start: function (e, ui) {
            ui.item.addClass("selected");
        },
        stop: function (e, ui) {
            ui.item.removeClass("selected");
            changeFlashMenuPro(ui.item, 'doc');
        }
    });
    $(".tableFlashDocArvore").sortable({
        items: 'tr',
        cursor: 'pointer',
        axis: 'y',
        dropOnEmpty: false,
        start: function (e, ui) {
            ui.item.addClass("selected");
        },
        stop: function (e, ui) {
            ui.item.removeClass("selected");
            changeFlashMenuPro(ui.item, 'tree');
        }
    });
}
function changeFlashMenuGeneralPro(this_) {
    var _this = $(this_);
    var mode = _this.data('mode');
    var _parent = _this.closest('.dialogBoxDiv');
    var status = _this.is(':checked');
    var status_var = (status) ? 'enabled' : 'disabled';
    if (status) {
        _parent.find('.optionsFlashMenu_'+mode).removeClass('disableOptions');
    } else {
        _parent.find('.optionsFlashMenu_'+mode).addClass('disableOptions');
    }
    setOptionsPro('optionsFlashMenu_'+mode, status_var);
    console.log('.optionsFlashMenu_'+mode, status, status_var);
}
function changeFlashMenuPro(this_, mode) {
    var configView = '';
    if (mode == 'proc') {
        configView = 'configViewFlashMenuPro';
    } else if (mode == 'doc') {
        configView = 'configViewFlashDocMenuPro';
    } else if (mode == 'tree') {
        configView = 'configViewFlashDocArvorePro';
    } else if (mode == 'panel') {
        configView = 'configViewFlashPanelArvorePro';
    } 
    var arrayShowItensMenu = []
    $(this_).closest('table').find('input').each(function(){
        if ($(this).is(':checked')) {
            arrayShowItensMenu.push([$(this).data('name')]);
            $(this).closest('tr').find('.iconPopup').addClass('azulColor').removeClass('cinzaColor');
        } else {
            $(this).closest('tr').find('.iconPopup').removeClass('azulColor').addClass('cinzaColor');
        }
    });
    console.log(configView, arrayShowItensMenu);
    localStorageStorePro(configView, arrayShowItensMenu);
}
function getConfigValue(name) {
    var configBasePro = ( typeof localStorage.getItem('configBasePro') !== 'undefined' && localStorage.getItem('configBasePro') != '' ) ? JSON.parse(localStorage.getItem('configBasePro')) : [];
    var dataValuesConfig = (typeof jmespath !== 'undefined') ? jmespath.search(configBasePro, "[*].configGeral | [0]") : false;
        dataValuesConfig = (typeof jmespath !== 'undefined') ? jmespath.search(dataValuesConfig, "[?name=='"+name+"'].value | [0]") : false;
        dataValuesConfig = (dataValuesConfig !== null) ? dataValuesConfig : false;

    return (dataValuesConfig !== null) ? dataValuesConfig : false;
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
function checkHostLimit() {
    if (verifyConfigValue('disablequery')) {
        return true;
    } else {
        if (NAMESPACE_SPRO == 'SEI Pro') {
            var set_host = false;
            for (i = 0; i < CONFIG_HOSTS_PRO.matches.length; i++) {
                if (window.location.host.indexOf(CONFIG_HOSTS_PRO.matches[i]) !== -1) set_host = true;
            }
            if (set_host) {
                if (!checkConfigValue('disablequery') && !verifyConfigValue('disablequery')) return false;
                else return true;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }
}
function restrictConfigValue(name) {
    if (NAMESPACE_SPRO == 'ANTAQ Pro' || NAMESPACE_SPRO == 'ANTT Pro') {
        // As unidades liberadas vinham da configuracao do servidor do Atividades (checkUnidadeFuncBeta), que saiu em
        // 09/12/2026: no ANTAQ Pro e no ANTT Pro o recurso restrito fica desligado, como ja ficava sem esse servidor.
        return false;
    } else {
        return checkConfigValue(name);
    }
}
function checkConfigValue(name) {
    var configBasePro = ( typeof localStorage.getItem('configBasePro') !== 'undefined' && localStorage.getItem('configBasePro') != '' ) ? JSON.parse(localStorage.getItem('configBasePro')) : [];
    var dataValuesConfig = (typeof jmespath !== 'undefined') ? jmespath.search(configBasePro, "[*].configGeral | [0]") : false;
        dataValuesConfig = (typeof jmespath !== 'undefined') ? jmespath.search(dataValuesConfig, "[?name=='"+name+"'].value | [0]") : false;
        // dataValuesConfig = (dataValuesConfig !== null) ? dataValuesConfig : false;
    if (dataValuesConfig == false && typeof configBasePro !== 'undefined' && configBasePro !== null && configBasePro.length > 0 ) {
        return false;
    } else {
        return true;
    }
}
;
function uniqPro(a) {
    return a.sort().filter(function(item, pos, ary) {
        return !pos || item != ary[pos - 1];
    })
}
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
;


// Prefixo da citacao de documento (opcao citacaodoc). Fica: o editor TS le window.getCitacaoDoc (editor/src/recursos/citacao.ts,
// escrita-interativa.ts, campos-dinamicos.ts, processo-publico.ts). O porte da barra da visualizacao e barra-documento/src/modelo/opcoes.ts.
function getCitacaoDoc() {
    var citacaoDoc = 'SEI n\u00BA ';
        citacaoDoc = (getConfigValue('citacaodoc') == 'citacaodoc_2') ? 'SEI ' : citacaoDoc;
        citacaoDoc = (getConfigValue('citacaodoc') == 'citacaodoc_5') ? 'Doc. SEI n\u00BA ' : citacaoDoc;
        citacaoDoc = (getConfigValue('citacaodoc') == 'citacaodoc_3' || getConfigValue('citacaodoc') == 'citacaodoc_4') ? '' : citacaoDoc;
    return citacaoDoc;
}
function alertaBoxPro(status, icon, text, func_ok = false) {
    resetDialogBoxPro('alertBoxPro');
    alertBoxPro = htmlPro($('#alertaBoxPro'), '<strong class="alerta'+status+'Pro dialogBoxDiv"><i class="fas fa-'+icon+'" style="margin-right: 5px;"></i> '+text+'</strong>')
        .dialog({
            title: NAMESPACE_SPRO,
        	width: 400,
        	close: function() { 
                alertBoxPro = false;
                $('.alerta'+status+'Pro').empty();
             },
        	buttons: [{
                text: "OK",
                class: "confirm",
                click: function() {
                    $(this).dialog('close');
                    if (typeof func_ok === 'function') func_ok();
                }
            }]
        });
}
function localStorageRestorePro(item) {
    return isJson(localStorage.getItem(item)) ? JSON.parse(localStorage.getItem(item)) : false;
}
function localStorageStorePro(item, result) {
    localStorage.setItem(item, JSON.stringify(result));
}
function localStorageRemovePro(item) {
    localStorage.removeItem(item);
}
function sessionStorageRestorePro(item) {
    return JSON.parse(sessionStorage.getItem(item));
}
function sessionStorageStorePro(item, result) {
    try {
        sessionStorage.setItem(item, JSON.stringify(result));
    } catch (e) {
        console.log("Local Storage is full:", item);
    }
}
function getOptionsPro(item) {
    updateOptionsPro(item);
    var option = localStorageRestorePro('optionsPro');
    if (typeof option !== 'undefined' && !$.isEmptyObject(option) && typeof option[item] !== 'undefined' && option[item] !== null) {
        return option[item];
    } else {
        return false;
    }
}
function setOptionsPro(item, value) {
    var option = localStorageRestorePro('optionsPro');
    if (typeof option !== 'undefined') {
        if ($.isEmptyObject(option)) {
            option = {[item]: value};
        } else {
            option[item] = value;
        }
        localStorageStorePro('optionsPro', option);
        return true;
    } else {
        return false;
    }
}
function removeOptionsPro(item) {
    var option = localStorageRestorePro('optionsPro');
    if (typeof option !== 'undefined' && !$.isEmptyObject(option) && option[item] !== null) {
        delete option[item];
        localStorageStorePro('optionsPro', option);
    }
    return true;
}
function updateOptionsPro(item) {
    var oldOption = localStorageRestorePro(item);
    if (typeof oldOption !== 'undefined' && oldOption !== null) {
        setOptionsPro(item, oldOption);
        localStorageRemovePro(item);
    }
}
function removeAcentos(str) {
    return (typeof str !== 'undefined' && str !== null && typeof str.normalize === 'function') ? str.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : '';
}
function randomString(length) {
    var result = '';
    var chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (var i = length; i > 0; --i) result += chars[Math.floor(Math.random() * chars.length)];
    return result;
}
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}


function setDataDocs(htmlArvore, id_procedimento) {
    let listDocs = [];
    const lines = htmlArvore.split('\n');
    const pattern1 = /^Nos\[\d{1,}\] = new infraArvoreNo\("DOCUMENTO/i;
    const pattern2 = /^Nos\[\d{1,}\]\.src = 'controlador/i;

    lines.forEach((line) => {
        if (pattern1.test(line)) {
            const nrNo = line.substring(1, line.indexOf(']')).match(/\d{1,}/)[0];
            const props = line.slice(line.indexOf('(') + 1, line.lastIndexOf(')')).replaceAll(`"`, ``).replaceAll(`\\\\`).split(',');
            const split_doc = line.split('"');
            // O numero SEI e o ULTIMO parametro entre aspas do no. Indice fixo (25 no SEI 4/5) so valia para documento
            // ja visitado na sessao: o SEI 4.1/5 escreve "noVisitado" (com aspas) ou null (sem aspas) conforme
            // PROTOCOLOS_VISITADOS, e em documento nao visitado o numero cai no indice 23. Numa sessao nova o modelo do
            // Documentos em Lote ia com numero undefined ("Documento Base nao encontrado"). No SEI 3 o ultimo tambem e o 21.
            const numero_doc = split_doc[split_doc.length - 2];
            if (props[17]) { //documentos com vírgula têm quebra de linha por conta do split. Esta condição concatena as linhas quebradas
                listDocs.push({
                    nrNo,
                    nome: `${props[5]},${props[6]}`,
                    numero: numero_doc,
                    id_documento: split_doc[3],
                    cancelado: props[7].startsWith('Documento Cancelado') ? true : false,
                    externo: props[9].includes('documento_interno') || /email/i.test(split_doc[15]) ? false : true,
                    image: split_doc[15],
                    id_procedimento: id_procedimento
                });
            } else {
                listDocs.push({
                    nrNo,
                    nome: props[5],
                    numero: numero_doc,
                    id_documento: split_doc[3],
                    cancelado: props[6].startsWith('Documento Cancelado') ? true : false,
                    externo: props[9].includes('documento_interno') || /email/i.test(split_doc[15]) ? false : true,
                    image: split_doc[15],
                    id_procedimento: id_procedimento
                });
            }
        }
    });
    lines.forEach((line) => {   //Percorre o array novamente em busca dos links diretos para os documentos
        if (pattern2.test(line)) {
            const nrNo = line.substring(1, line.indexOf(']')).match(/\d{1,}/)[0];
            const src = line.substring(line.indexOf(`'`) + 1, line.lastIndexOf(`'`))
            const docMatched = listDocs.find((dataDoc) => dataDoc.nrNo === nrNo);
            listDocs[listDocs.indexOf(docMatched)] = { ...docMatched, src };
        }
    });
    return listDocs;
}
function _infraTooltipMostrar(_this, text) {
    if (!$(_this).find('.text').is(':visible')) {
        infraTooltipMostrar(text);
    }
}

// SINCRONIZA COM GOOGLE DOCS
var CSSJSON=new function(){var e=this;e.init=function(){String.prototype.trim=function(){return this.replace(/^\s+|\s+$/g,"")},String.prototype.repeat=function(e){return new Array(1+e).join(this)}},sproCedeAoModulo()||e.init();var t=/\/\*[\s\S]*?\*\//g,r=/([^\:]+):([^\;]*);/,n=/(\/\*[\s\S]*?\*\/)|([^\s\;\{\}][^\;\{\}]*(?=\{))|(\})|([^\;\{\}]+\;(?!\s*\*\/))/gim,o=function(e){return void 0===e||0==e.length||null==e};e.toJSON=function(i,a){var s={children:{},attributes:{}},u=null,l=0;if(void 0===a)a={ordered:!1,comments:!1,stripComments:!1,split:!1};for(a.stripComments&&(a.comments=!1,i=i.replace(t,""));null!=(u=n.exec(i));)if(!o(u[1])&&a.comments){var f=u[1].trim();s[l++]=f}else if(o(u[2])){if(!o(u[3]))return s;if(!o(u[4])){var c=u[4].trim(),d=r.exec(c);if(d){p=d[1].trim();var m=d[2].trim();if(a.ordered)(S={}).name=p,S.value=m,S.type="attr",s[l++]=S;else if(p in s.attributes){var v=s.attributes[p];v instanceof Array||(s.attributes[p]=[v]),s.attributes[p].push(m)}else s.attributes[p]=m}else s[l++]=c}}else{var p=u[2].trim(),h=e.toJSON(i,a);if(a.ordered){var S;(S={}).name=p,S.value=h,S.type="rule",s[l++]=S}else{if(a.split)var y=p.split(",");else y=[p];for(var b=0;b<y.length;b++){var g=y[b].trim();if(g in s.children)for(var C in h.attributes)s.children[g].attributes[C]=h.attributes[C];else s.children[g]=h}}}return s},e.toCSS=function(e,t,r){var n="";if(void 0===t&&(t=0),void 0===r&&(r=!1),e.attributes)for(i in e.attributes){var o=e.attributes[i];if(o instanceof Array)for(var a=0;a<o.length;a++)n+=u(i,o[a],t);else n+=u(i,o,t)}if(e.children){var s=!0;for(i in e.children)r&&!s?n+="\n":s=!1,n+=l(i,e.children[i],t)}return n},e.toHEAD=function(t,r,i){var n=document.getElementsByTagName("head")[0],u=document.getElementById(r),l=null!==u&&u instanceof HTMLStyleElement;if(!o(t)&&n instanceof HTMLHeadElement){if(l){if(!0!==i&&!o(i))return;u.removeAttribute("id")}(function(e){return!o(e)&&e.attributes&&e.children})(t)&&(t=e.toCSS(t));var f=document.createElement("style");if(f.type="text/css",o(r)?f.id="cssjson_"+s():f.id=r,f.styleSheet?f.styleSheet.cssText=t:f.appendChild(document.createTextNode(t)),n.appendChild(f),a(f))l&&u.parentNode.removeChild(u);else{if(f.parentNode.removeChild(f),!l)return;u.setAttribute("id",r),f=u}return f}},"undefined"!=typeof window&&(window.createCSS=e.toHEAD);var a=function(e){return e instanceof HTMLStyleElement&&e.sheet.cssRules.length>0},s=function(){return Date.now()||+new Date},u=function(e,t,r){return"\t".repeat(r)+e+": "+t+";\n"},l=function(t,r,i){var n="\t".repeat(i)+t+" {\n";return n+=e.toCSS(r,i+1),n+="\t".repeat(i)+"}\n"}};if (!sproCedeAoModulo()) { "object"==typeof module&&(module.exports=CSSJSON); }

function loadGoogleDocs(url, iframeDoc, mode) {
    $.ajax({
        url: url,
        type: 'GET',
        success: function(data){ 
            if ( data ) { 
                console.log(data);
                var r = confirm("Deseja substituir o conte\u00FAdo atual pelo arquivo importado?");
                if (r == true) { 
                    oEditor.focus();
                    oEditor.fire('saveSnapshot');
                    if ( $((mode == 'sheets' ? '#replaceTextSheets' : '#replaceTextDocs')).val() == true ) {
                        reescreverDocumentoPro(iframeDoc.find('body'), data);
                        oEditor.fire('saveSnapshot');
                        enableButtonSavePro();
                        DocsToSEI(iframeDoc, mode);
                    } else {
                        var select = oEditor.getSelection().getStartElement();
                        var pElement = $(select.$).closest('p');
                        if ( pElement.length > 0 ) {
                            reescreverDocumentoPro(iframeDoc.find(pElement), data, 'before');
                            oEditor.fire('saveSnapshot');
                            enableButtonSavePro();
                            DocsToSEI(iframeDoc, mode);
                        }
                    }
                    resetDialogBoxPro('dialogBoxPro');
                }
            }
        },
        error: function(data) {
            alertaBoxPro('Error', 'exclamation-triangle', 'Nenhum documento encontrado! \nConfira se o documento est\u00E1 acess\u00EDvel por qualquer pessoa na internet e tente novamente.')
        }
    });
}
function getBase64Image(imgObj) {
    var imgUrl = imgObj.attr('src');
    var img = new Image();

    // set attributes and src 
    img.setAttribute('crossOrigin', 'anonymous'); //
    img.src = imgUrl;

    // onload fires when the image is fully loadded, and has width and height
    img.onload = function(){

      var canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      var ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      var dataURL = canvas.toDataURL("image/png");
          imgObj.attr('src', dataURL).css({'overflow': '', 'display': '', 'transform': '', 'margin-top': '', 'margin-left': ''}).addClass('img-base64');
          imgObj.closest('span').replaceWith(function() {
             return $('img', this);
          });
    };
}
function validarTagsPro() {
  for (inst in CKEDITOR.instances) {
    var editor = CKEDITOR.instances[inst];
    if (!editor.readOnly) {
      var tags = ['img', 'button', 'input', 'select', 'iframe', 'frame', 'embed', 'object', 'param', 'video', 'audio', 'form'];
      for (var i = 0; i < tags.length; i++) {
        var elements = editor.document.getElementsByTag(tags[i]);
        if (elements.count() > 0) {
          switch (tags[i]) {
            case 'img':
                var erro=false;
              if (arrImgPermitida.length == 0) {
                console.log('Nao sao permitidas imagens no conteudo.');
                erro=true;
                break;
              } else {
                var posIni = null;
                var posFim = null;
                var n = elements.count();
                for (var j = 0; j < n; j++) {
                  ImgSrc = elements.getItem(j).getAttribute('src');
                  posIni = ImgSrc.indexOf('/');
                  if (posIni != -1) {
                    posFim = ImgSrc.indexOf(';', posIni);
                    if (posFim != -1) {
                      posIni = posIni + 1;
                      if (arrImgPermitida.indexOf(ImgSrc.substr(posIni, (posFim - posIni))) == -1) {
                        console.log('Imagem formato "' + ImgSrc.substr(posIni, (posFim - posIni)) + '" nao permitida.');
                        erro=true;
                        break;
                      }
                    } else {
                      console.log('Nao sao permitidas imagens referenciadas.'); 
                      console.log(ImgSrc, posIni, posFim);
                      erro=true;
                      break;
                    }
                  }
                }
              }
              if (erro) break;
              continue;
            case 'button':
            case 'input':
            case 'select':
              console.log('Nao sao permitidos componentes de formulario HTML no conteudo.');
              break;

            case 'iframe':
              console.log('Nao sao permitidos formularios ocultos no conteúdo.');
              break;

            case 'frame':
            case 'form':
              console.log('Nao sao permitidos formularios no conteúdo.');
              break;

            case 'embed':
            case 'object':
            case 'param':
              console.log('Nao sao permitidos objetos no conteudo.');
              break;

            case 'video':
              console.log('Nao sao permitidos videos no conteudo.');
              break;

            case 'audio':
              console.log('Nao e permitido audio no conteúdo.');
              break;
          }
          return false;
        }
      }
    }
  }
	return true;
}
function enableButtonSavePro() {
    // No CK5 n\u00E3o existem CKEDITOR.instances nem o bot\u00E3o .cke_button__save: o pr\u00F3prio
    // editor gerencia o estado do salvar. Sem esta guarda, no SEI 5 a linha
    // CKEDITOR.instances[idEditor] lan\u00E7a "Cannot read properties of undefined",
    // porque frmEditor aponta para .infra-editor__editor-completo (que existe).
    if (typeof CKEDITOR === 'undefined' || !CKEDITOR.instances) { return; }
    if (frmEditor.length) {
        var idEditor = $('#idEditor').val();
        $('div#cke_'+idEditor).find('.cke_button__save').removeClass('cke_button_disabled').addClass('cke_button_off').removeAttr('aria-disabled').css('background-color','');
        CKEDITOR.instances[idEditor].commands.save.state = undefined;
        if (CKEDITOR.dialog.getCurrent() != null ) {
            CKEDITOR.dialog.getCurrent().hide();
        }
    }
}
function DocsToSEI(iframeDoc, mode) {
    if (mode == 'sheets') {
        iframeDoc.find('body #sheets-viewport div').each(function(){
            var _this = $(this);
            var idTab = _this.attr('id');
            var titleTab = iframeDoc.find('#sheet-button-'+idTab);
                titleTab = (titleTab.length > 0) ? titleTab.text() : false;
                _this.show();
            if (titleTab) {
                htmlPro(_this, '<p class="Texto_Alinhado_Esquerda"><br></p>'+
                                '<p class="Texto_Alinhado_Esquerda"><strong>'+titleTab+'</strong></p>'+
                                '<p class="Texto_Alinhado_Esquerda"><br></p>', 'prepend');
            }
        });
        iframeDoc.find('body #sheets-viewport').css('display', 'contents');
        iframeDoc.find('body #top-bar').remove();
        iframeDoc.find('body #footer').remove();
        iframeDoc.find('body table tbody th.row-headers-background.row-header-shim').remove();
    }
    iframeDoc.find('body link').remove();
    iframeDoc.find('body style').data('style','seipro-import');
    iframeDoc.find('body meta').remove();
    iframeDoc.find('body title').remove();
    iframeDoc.find('body script').remove();
    iframeDoc.find('a').each(function(){
        var urlLink = ( typeof $(this).attr('href') !== 'undefined' && $(this).attr('href') != '' ) ? $(this).attr('href') : '';
            urlLink = ( urlLink != '' && urlLink.indexOf('https://www.google.com/url?q=') !== -1 ) 
                        ? getParamsUrlPro(urlLink).q
                        : urlLink;
        $(this).attr('href', urlLink).attr('target', '_blank').attr('rel', 'noreferrer');
    });
    ImgToBase64(iframeDoc);
    convertCSSToStyle(iframeDoc);
    enableButtonSavePro();
    //setAllLinkTips();
}
function convertCSSToStyle(iframeDoc) {
    var seiproImport = iframeDoc.find('style[data-style="seipro-import"]');
    if (typeof seiproImport !== 'undefined' && seiproImport.length > 0) {

        seiproImport.each(function(){
            var css = $.map($(this).text().split(';'), function(substr, i) {
                return (substr.indexOf('@import') === -1) ? substr : null;
            }).join(';');
            $(this).text(css);
        });
        var CSSString = seiproImport.html().toString();
        var arrayCSS = CSSJSON.toJSON(CSSString).children;
        for (var key in arrayCSS) {
            if (arrayCSS.hasOwnProperty(key)) {
                var style = arrayCSS[key].attributes;
                var className = key.toString().replace('.','');
                if ( !$.isEmptyObject(style) ) {
                    iframeDoc.find(key).each(function(){
                        if ( (typeof $(this)[0] !== 'undefined' && $(this)[0].tagName == 'P') || (typeof $(this)[0] !== 'undefined' && $(this)[0].tagName == 'SPAN') ) {
                            for (var key in style) {
                                if (style.hasOwnProperty(key)) {
                                    if ( key == 'font-style' && style[key] == 'italic' ) {
                                        $(this).wrapInner('<em></em>');
                                    } else if ( key == 'font-weight' && ( style[key] == 'bold' || style[key] == 'bolder' || parseFloat(style[key]) >= 600 ) ) {
                                        $(this).wrapInner('<strong></strong>');
                                    } else if ( key == 'text-decoration' && style[key] == 'underline' ) {
                                        $(this).wrapInner('<u></u>');
                                    } else if ( key == 'text-decoration' && style[key] == 'line-through' ) {
                                        $(this).wrapInner('<s></s>');
                                    } else if ( key == 'vertical-align' && style[key] == 'sub' ) {
                                        $(this).wrapInner('<sub></sub>');
                                    } else if ( key == 'vertical-align' && style[key] == 'super' ) {
                                        $(this).wrapInner('<sup></sup>');
                                    }
                                }
                            }
                        }
                        if ( typeof $(this)[0] !== 'undefined' && $(this)[0].tagName == 'P' ) {
                            var styleP = ( style['text-align'] == 'center' ) ? 'Texto_Centralizado': 'Texto_Alinhado_Esquerda';
                                styleP = ( $(this).hasClass('Texto_Centralizado') ) ? 'Texto_Centralizado' : styleP;
                                styleP = ( $(this).hasClass('Tabela_Texto_Alinhado_Esquerda') ) ? 'Tabela_Texto_Alinhado_Esquerda' : styleP;
                            var allowed = ['background-color'];
                            var filteredStyle = Object.keys(style)
                                          .filter(key => allowed.includes(key))
                                          .reduce((obj, key) => {
                                            obj[key] = style[key];
                                            return obj;
                                          }, {});
                            $(this).addClass(styleP).removeClass(className);
                        } else if ( typeof $(this)[0] !== 'undefined' && $(this)[0].tagName == 'TABLE' ) {
                            $(this).css('margin','auto');
                        } else if ( typeof $(this)[0] !== 'undefined' && $(this)[0].tagName == 'SPAN' ) {
                            var allowed = ['color', 'background-color'];
                            var filteredStyle = Object.keys(style)
                                          .filter(key => allowed.includes(key))
                                          .reduce((obj, key) => {
                                            obj[key] = style[key];
                                            return obj;
                                          }, {});
                            $(this).css(filteredStyle).removeClass(className);
                            if ($.isEmptyObject(filteredStyle)) {
                                $(this).after($(this).html()).remove();
                            }
                        } else if ( (typeof $(this)[0] !== 'undefined' && $(this)[0].tagName == 'LI') || (typeof $(this)[0] !== 'undefined' && $(this)[0].tagName == 'UL') ) {
                            var allowed = ['margin', 'margin-left', 'margin-top', 'margin-right', 'margin-left', 'padding', 'padding-left', 'padding-top', 'padding-right', 'padding-left', 'color', 'background-color'];
                            var filteredStyle = Object.keys(style)
                                          .filter(key => allowed.includes(key))
                                          .reduce((obj, key) => {
                                            obj[key] = style[key];
                                            return obj;
                                          }, {});
                            if ( typeof $(this)[0] !== 'undefined' && $(this)[0].tagName == 'LI' && $(this).find('p.Tabela_Texto_Alinhado_Esquerda').length == 0 ) {
                                $(this).wrapInner('<p></p>').find('p').eq(0).addClass('Tabela_Texto_Alinhado_Esquerda').css('display','contents');
                            }
                            $(this).css(filteredStyle).removeClass(className);
                        } else {
                            $(this).css(style).removeClass(className);
                        }
                    });
                } else {
                    iframeDoc.find(key).each(function(){
                        if (typeof $(this)[0] !== 'undefined' && ( $(this)[0].tagName == 'P' || $(this)[0].tagName == 'SPAN')) {
                            $(this).removeClass(className);
                        }
                    });
                }
            }
        }
    }
    //iframeDoc.find('style[data-style="seipro-import"]').remove();
}
function isBase64(str) {
    try {
        return btoa(atob(str)) == str;
    } catch (err) {
        return false;
    }
}
function ImgToBase64(iframeDoc, TimeOut = 1000) {
    if (TimeOut <= 0) { 
        iframeDoc.find('img').not('.img-base64').each(function(){
            if (!isBase64($(this).attr('src'))) { 
                htmlPro($(this), '<span style="color:#FF0000;"><span style="background-color:#FFFF00;">[!Erro ao converter a imagem!]</span></span>', 'after');
                $(this).remove();
            }
        });
        return; 
    }
    iframeDoc.find('img').not('.img-base64').each(function(){
        if (!isBase64($(this).attr('src'))) { 
            getBase64Image($(this));
        }
    });
    setTimeout(function(){ 
        if (!validarTagsPro()) { 
            if(typeof verifyConfigValue !== 'undefined' && verifyConfigValue('debugpage'))console.log('Reload => '+TimeOut);
            ImgToBase64(iframeDoc, TimeOut - 200); 
        }
    }, 1000);
}
function centralizeDialogBox(el, resize = true) {
    if (!dialogIsDraggable) {
        $(document).ready(function() {
            if (el) {
                var paramPos = $(window).height() > $(el).outerHeight() ? { my: "center", at: "center", of: window } : { my: "top", at: "top", of: window }
                el.dialog({ position: paramPos, width: resize && $(el).outerWidth() < 800 ? 'auto' : undefined});
                if (resize) el.dialog({ width: $(el).outerWidth() });
            }
        });
    }
}
// selectTextPro() -> barra-documento (plano 8)/ (extraido para modulo)
// hashCompareDocToggle() -> barra-documento (plano 8)/ (extraido para modulo)
// updateChecksumPro() -> barra-documento (plano 8)/ (extraido para modulo)
// compareChecksumPro() -> barra-documento (plano 8)/ (extraido para modulo)
// openChecksumPro() -> barra-documento (plano 8)/ (extraido para modulo)
// calculateHashPro() -> barra-documento (plano 8)/ (extraido para modulo)
// sendChecksumPro() -> barra-documento (plano 8)/ (extraido para modulo)
// getChecksumPro() -> barra-documento (plano 8)/ (extraido para modulo)

;

function checkPageVisualizacao() {
    const ifrV = getContentsVisualizacaoPro();

    waitLoadPro(ifrV, '#frmDocumentoCadastro', "label#lblPublico", setNewDocDefault);
    waitLoadPro(ifrV, '#frmProcedimentoHistorico[action*="acao=procedimento_consultar_historico"]', ".infraAreaTabela", initTablePaginacaoHistorico);
    waitLoadPro(ifrV, 'form', ".infraImg, .InfraImg", function() { setInfraImg(ifrV) });
}
function setNewDocDefault() {
    var ifrVisualizacao = getContentsVisualizacaoPro();
        ifrVisualizacao.find('#txtProtocoloDocumentoTextoBase').removeAttr('maxlength'); // remove atributo de largura do campo de modelo de documento

    var form = ifrVisualizacao.find('#frmDocumentoCadastro');
    var now = moment().format('DD/MM/YYYY');
    if (form.length > 0 && typeof checkConfigValue !== 'undefined' && checkConfigValue('newdocdefault') ) {
        if (form.attr('action').indexOf('controlador.php?acao=documento_gerar&acao_origem=documento_gerar&arvore=1') !== -1) {
            if (checkConfigValue('newdocnivel')) { ifrVisualizacao.find('#optPublico').trigger('click') }
            if (getConfigValue('newdocname') && ifrVisualizacao.find('#txtNumero').is(':visible')) { ifrVisualizacao.find('#txtNumero').val(getConfigValue('newdocname')) }
            if (getConfigValue('newdocobs')) { ifrVisualizacao.find('#txaObservacoes').val(getConfigValue('newdocobs')) }
            if (getConfigValue('newdocespec')) { ifrVisualizacao.find('#txtDescricao').val(getConfigValue('newdocespec')) }
            if (checkConfigValue('newdocsigilo')) { 
                var valueNewDocSigilo = getConfigValue('newdocsigilo');
                    valueNewDocSigilo = (valueNewDocSigilo != '' && valueNewDocSigilo.indexOf('|') !== -1) ? valueNewDocSigilo.split('|') : false;
                    if (valueNewDocSigilo) {
                        ifrVisualizacao.find('input[name="rdoNivelAcesso"][value="'+valueNewDocSigilo[1]+'"]').trigger('click');
                        waitLoadPro(ifrVisualizacao, '#selHipoteseLegal', 'option[value="'+valueNewDocSigilo[0]+'"]', function(){
                            ifrVisualizacao.find('#selHipoteseLegal').val(valueNewDocSigilo[0]).trigger('chosen:updated');
                        });
                    }
            }
        } else if (form.attr('action').indexOf('controlador.php?acao=documento_receber&acao_origem=documento_receber&arvore=1') !== -1) {
            // ifrVisualizacao.find('#optNato').trigger('click'); 
            if (typeof checkConfigValue !== 'undefined' && checkConfigValue('newdocformat') && getConfigValue('newdocformat').indexOf('digitalizado') !== -1) { 
                ifrVisualizacao.find('#optDigitalizado').trigger('click');
                var tipoConferencia = parseInt(getConfigValue('newdocformat').split('_')[1]);
                ifrVisualizacao.find('#selTipoConferencia').val(tipoConferencia);
            } else { 
                ifrVisualizacao.find('#optNato').trigger('click');
            }
            if (typeof checkConfigValue !== 'undefined' && checkConfigValue('newdocnivel')) { ifrVisualizacao.find('#optPublico').trigger('click') }
            if (typeof checkConfigValue !== 'undefined' && checkConfigValue('newdoctoday')) { ifrVisualizacao.find('#txtDataElaboracao').val(now) }
            if (typeof getConfigValue !== 'undefined' && getConfigValue('newdocname') && ifrVisualizacao.find('#txtNumero').is(':visible')) { ifrVisualizacao.find('#txtNumero').val(getConfigValue('newdocname')) }
            if (typeof getConfigValue !== 'undefined' && getConfigValue('newdocobs')) { ifrVisualizacao.find('#txaObservacoes').val(getConfigValue('newdocobs')) }
            if (typeof getConfigValue !== 'undefined' && getConfigValue('newdocespec')) { ifrVisualizacao.find('#txtDescricao').val(getConfigValue('newdocespec')) }
            if (typeof checkConfigValue !== 'undefined' && checkConfigValue('newdocsigilo')) { 
                var valueNewDocSigilo = getConfigValue('newdocsigilo');
                    valueNewDocSigilo = (valueNewDocSigilo != '' && valueNewDocSigilo.indexOf('|') !== -1) ? valueNewDocSigilo.split('|') : false;
                    if (valueNewDocSigilo) {
                        ifrVisualizacao.find('input[name="rdoNivelAcesso"][value="'+valueNewDocSigilo[1]+'"]').trigger('click');
                        waitLoadPro(ifrVisualizacao, '#selHipoteseLegal', 'option[value="'+valueNewDocSigilo[0]+'"]', function(){
                            ifrVisualizacao.find('#selHipoteseLegal').val(valueNewDocSigilo[0]).trigger('chosen:updated');
                        });
                    }
            }
        }
    }
}
// reagendarIconeBarraPro() -> barra-documento (plano 8)/ (extraido para modulo)
// insertIconBatchActions() -> barra-documento (plano 8)/ (extraido para modulo)
// appendIconBatchActions() -> barra-documento (plano 8)/ (extraido para modulo)
// insertIconAIActions() -> barra-documento (plano 8)/ (extraido para modulo)
// appendIconAIActions() -> barra-documento (plano 8)/ (extraido para modulo)
// Agente de IA (substitui as "Ferramentas de IA"): o icone e o botao do editor pedem ao
// content script do agente (js/init_agente.js, mundo isolado) que abra o painel.
// abrirAgenteIAPro() -> barra-documento (plano 8)/ (extraido para modulo)
// initBoxAIActions() -> barra-documento (plano 8)/ (extraido para modulo)
// insertIconFerramentasPdf() -> barra-documento (plano 8)/ (extraido para modulo)
// appendIconFerramentasPdf() -> barra-documento (plano 8)/ (extraido para modulo)
// Estudio de Fluxo na barra de acoes DENTRO do processo. O icone da tela de
// Controle de Processos (sei-pro.js) nao alcanca aqui: esta barra vive no
// #divArvoreAcoes do iframe da visualizacao, que recarrega a cada clique na
// arvore -- por isso o reagendamento, como nos outros icones desta barra.
// insertIconEstudioFluxo() -> barra-documento (plano 8)/ (extraido para modulo)
// appendIconEstudioFluxo() -> barra-documento (plano 8)/ (extraido para modulo)
// Icone de traco do Historico de Processos Visitados, embutido (data URI): vale em todas as versoes e
// dispensa liberar um arquivo no manifest. A marca <!--spro-historico--> deixa o Estilo Avancado troca-lo.
// iconeHistoricoBarraPro() -> barra-documento (plano 8)/ (extraido para modulo)
// Historico de Processos Visitados na barra de acoes DENTRO do processo, ao lado do Estudio de Fluxo.
// insertIconHistoricoProcessos() -> barra-documento (plano 8)/ (extraido para modulo)
// appendIconHistoricoProcessos() -> barra-documento (plano 8)/ (extraido para modulo)
// insertIconCompareDocs() -> barra-documento (plano 8)/ (extraido para modulo)
// appendIconCompareDocs() -> barra-documento (plano 8)/ (extraido para modulo)
// insertIconBatchDocs() -> barra-documento (plano 8)/ (extraido para modulo)
// appendIconBatchDocs() -> barra-documento (plano 8)/ (extraido para modulo)
// initDocLoteModalSelecaoDoc() -> barra-documento (plano 8)/ (extraido para modulo)
// insertIconDocCertidao() -> barra-documento (plano 8)/ (extraido para modulo)
// appendIconDocCertidao() -> barra-documento (plano 8)/ (extraido para modulo)
// insertTooltipOnButtons() -> barra-documento (plano 8)/ (extraido para modulo)
// appendTooltipOnButtons() -> barra-documento (plano 8)/ (extraido para modulo)
// insertIconNewDoc() -> barra-documento (plano 8)/ (extraido para modulo)
// appendIconNewDoc() -> barra-documento (plano 8)/ (extraido para modulo)
// O link de download fica no iframe interno a partir do SEI 4.1, que ainda pode estar carregando
// quando a barra chama esta funcao: o conteudo e resolvido de novo a cada tentativa.
// insertIconIntegrity() -> barra-documento (plano 8)/ (extraido para modulo)
// appendIconIntegrity() -> barra-documento (plano 8)/ (extraido para modulo)
// insertNewIcons() -> barra-documento (plano 8)/ (extraido para modulo)
// appendStyleNewIcons() -> barra-documento (plano 8)/ (extraido para modulo)
// appendNewIcons() -> barra-documento (plano 8)/ (extraido para modulo)
// replaceNewIcons() -> barra-documento (plano 8)/ (extraido para modulo)
// replaceColorsIcons() -> barra-documento (plano 8)/ (extraido para modulo)


function setSizeIframePro(tLeft, saveSize = true) {
      estiloPro(document, 'seipro-sizeiframe', " "
                          +"  .seiSlim:not(.newSEI) iframe#ifrArvore {\n"
                          +"      width: "+(tLeft-6)+"px !important;\n"
                          +"  }\n"
                          +"  .seiSlim.seiSlim_hidemenu:not(.newSEI) iframe#ifrVisualizacao,\n"
                          +"  .seiSlim.seiSlim_hidemenu:not(.newSEI) iframe#ifrConteudoVisualizacao {\n"
                          +"      width: calc(97vw - "+(tLeft-6)+"px) !important;\n"
                          +"  }\n"
                          +"  .seiSlim:not(.newSEI) iframe#ifrVisualizacao,\n"
                          +"  .seiSlim:not(.newSEI) iframe#ifrConteudoVisualizacao {\n"
                          +"      width: calc(78vw - "+(tLeft-6)+"px) !important;\n"
                          +"  }\n"
                          , { posicao: 'prepend' });
    if (saveSize) setOptionsPro('iframeSizeSlimPro',tLeft);
    if (isNewSEI) $('#divIframeArvore').css('width',tLeft);
}

function setInfraImg(target = $('html')) {
    target.find('img[src*="/infra_css/"], img.infraImg, img.InfraImg').wrap(function(){
        if ($(this).is(':visible')) {
            return ($(this).closest('.infraImgPro').length == 0 && $(this).closest('#tblAnexos').length == 0) ? '<span class="infraImgPro" data-img="'+$(this).attr('src')+'"></span>' : false;
        } else {
            return false;
        }
    });
}
// Socorro para o modal de senha do processo sigiloso ("Identificacao de Acesso") quando ele nao abre. Quem abre o
// modal e o inicializar() da propria pagina, no onload; este arquivo roda antes, no document.ready. Chamar o
// inicializar() ja no ready abria um modal e o onload abria outro: no SEI 4.1+ (modalLink, um iframe por modal) os
// dois ficavam empilhados e o foco nao parava no campo de senha. O modalLink devolve o foco ao ultimo modal registrado
// a cada blur, e o campo do outro modal perdia o foco a cada tecla: nao dava para digitar a senha. A trava antiga so
// enxergava o modal do SEI 4.0 (#divInfraSparklingModalContent). Agora so age depois do onload e se nenhum modal abriu.
function isModalAcessoAbertoPro() {
    if ($('#divInfraSparklingModalContent').is(':visible')) { return true; }
    if (typeof window.arrModal !== 'undefined' && window.arrModal && window.arrModal.length) { return true; }
    return $('iframe[name="modal-frame"], iframe.modal-frame').filter(function () { return /usuario_validar_acesso/.test(this.src || ''); }).length > 0;
}
function initModalNewSEISigiloso(TimeOut = 1000) {
    if (TimeOut <= 0 || !isNewSEI || typeof inicializar !== 'function' || !checkProcessoSigiloso() || isModalAcessoAbertoPro()) { return; }
    if (document.readyState !== 'complete') {
        $(window).one('load', function () { setTimeout(function () { initModalNewSEISigiloso(TimeOut); }, 1500); });
        return;
    }
    if (typeof $.modalLink !== 'undefined' && typeof $().resizable !== 'undefined') { 
        if (checkProcessoSigiloso()) { 
            inicializar();
        }
    } else {
        setTimeout(function(){ 
            initModalNewSEISigiloso(TimeOut - 100); 
            if(typeof verifyConfigValue !== 'undefined' && verifyConfigValue('debugpage'))console.log('Reload initModalNewSEISigiloso'); 
        }, 500);
    }
}
function fnJqueryPro() {
    if (typeof $.tablesorter !== 'undefined') {
        $.tablesorter.characterEquivalents = {
            'a' : '\u00e1\u00e0\u00e2\u00e3\u00e4\u0105\u00e5', // áàâãäąå
            'A' : '\u00c1\u00c0\u00c2\u00c3\u00c4\u0104\u00c5', // ÁÀÂÃÄĄÅ
            'c' : '\u00e7\u0107\u010d', // çćč
            'C' : '\u00c7\u0106\u010c', // ÇĆČ
            'e' : '\u00e9\u00e8\u00ea\u00eb\u011b\u0119', // éèêëěę
            'E' : '\u00c9\u00c8\u00ca\u00cb\u011a\u0118', // ÉÈÊËĚĘ
            'i' : '\u00ed\u00ec\u0130\u00ee\u00ef\u0131', // íìİîïı
            'I' : '\u00cd\u00cc\u0130\u00ce\u00cf', // ÍÌİÎÏ
            'o' : '\u00f3\u00f2\u00f4\u00f5\u00f6\u014d', // óòôõöō
            'O' : '\u00d3\u00d2\u00d4\u00d5\u00d6\u014c', // ÓÒÔÕÖŌ
            'ss': '\u00df', // ß (s sharp)
            'SS': '\u1e9e', // ẞ (Capital sharp s)
            'u' : '\u00fa\u00f9\u00fb\u00fc\u016f', // úùûüů
            'U' : '\u00da\u00d9\u00db\u00dc\u016e' // ÚÙÛÜŮ
        };
    }
    $.fn.wrapInTag = function (opts) {
        function getText(obj) {
            return obj.textContent ? obj.textContent : obj.innerText;
        }

        var tag = opts.tag || 'span',
            words = opts.words || [],
            tagclass = opts.class || '',
            regex = RegExp('\\b'+words.join('|')+'\\b', 'igm'),
            replacement = '<'+tag+' class="'+tagclass+'">$&</'+tag+'>';

        $(this).contents().each(function () {
            if (this.nodeType === 3) //Node.TEXT_NODE
            {
                // O texto do no e TEXTO: escapado antes de ganhar as tags do destaque.
                htmlPro($(this), atributoPro(getText(this)).replace(regex, replacement), 'replace');
            }
            else if (!opts.ignoreChildNodes) {
                $(this).wrapInTag(opts);
            }
        });
    };
    $.fn.extend({
        insertAtCaret: function(myValue) {
        this.each(function() {
            if (document.selection) {
            this.focus();
            var sel = document.selection.createRange();
            sel.text = myValue;
            this.focus();
            } else if (this.selectionStart || this.selectionStart == '0') {
            var startPos = this.selectionStart;
            var endPos = this.selectionEnd;
            var scrollTop = this.scrollTop;
            this.value = this.value.substring(0, startPos) +
                myValue + this.value.substring(endPos,this.value.length);
            this.focus();
            this.selectionStart = startPos + myValue.length;
            this.selectionEnd = startPos + myValue.length;
            this.scrollTop = scrollTop;
            } else {
            this.value += myValue;
            this.focus();
            }
        });
        return this;
        }
    });
    $.fn.moveTo = function(selector){
        return this.each(function(){
            var cl = $(this).clone();
            $(cl).prependTo(selector);
            $(this).remove();
        });
    };
    $.extend({
        replaceTag: function (element, tagName, withDataAndEvents, deepWithDataAndEvents) {
            var newTag = $("<" + tagName + ">")[0];
            $.each(element.attributes, function() {
                newTag.setAttribute(this.name, this.value);
            });
            $(element).children().clone(withDataAndEvents, deepWithDataAndEvents).appendTo(newTag);
            return newTag;
        }
    })
    $.fn.extend({
        replaceTag: function (tagName, withDataAndEvents, deepWithDataAndEvents) {
            // Use map to reconstruct the selector with newly created elements
            return this.map(function() {
                return jQuery.replaceTag(this, tagName, withDataAndEvents, deepWithDataAndEvents);
            })
        }
    });
    if (isNewSEI) $('body').addClass('newSEI');
    if (isSEI_5) $('body').addClass('isSEI_5');
    initModalNewSEISigiloso();
}
if (!sproCedeAoModulo()) { $(document).ready(function () { fnJqueryPro() }); }


function loadStyleDesign(body = $('body'), secondClass = false) {
    if (localStorage.getItem('seiSlim')) {
        if (typeof body.addClass === 'function') body.addClass("seiSlim");
        if (secondClass) body.addClass("seiSlim_"+secondClass);
        if (localStorage.getItem('darkModePro')) {
            if (typeof body.addClass === 'function') body.addClass("dark-mode");
        }
    }
}
function loadScriptVisualizacaoPro() {
    if ( $($ifrVisualizacao).length ) {
        if (!isCopiaIsoladaPro()) document.documentElement.setAttribute('data-spro-visualizacao', 'pagina');
        $($ifrVisualizacao).on("load", function() {
            // SEI 4.1+ (inclusive o 5): os formularios abrem no iframe interno, que navega sem
            // recarregar a barra; e o load dele que precisa ser observado.
            var ifrInterno = getIframeVisualizacaoPro();
            if (ifrInterno[0] !== this) {
                loadScriptIframeInternoPro(ifrInterno);
            } else {
                scriptVisualizacaoPro($($ifrVisualizacao).contents());
            }
        });
        // A copia do mundo da pagina chega por $.getScript e pode registrar depois do primeiro load
        // da barra: nesse caso o iframe interno ja existe e ninguem observava a navegacao dele.
        var ifrInternoAtual = getIframeVisualizacaoPro();
        if (ifrInternoAtual[0] !== $($ifrVisualizacao)[0]) loadScriptIframeInternoPro(ifrInternoAtual);
    }
}
function loadScriptIframeInternoPro(ifrInterno) {
    if (ifrInterno.data('sproLoadVisualizacao')) return; // uma ligacao por elemento (e por copia)
    ifrInterno.data('sproLoadVisualizacao', true).on("load", function() {
        scriptVisualizacaoPro(getContentsVisualizacaoPro());
    });
}
function scriptVisualizacaoPro(ifrV) {
    if (typeof loadStyleDesign === 'function') loadStyleDesign(ifrV.find('body'), 'view');
    if (typeof loadFontIcons === 'function') loadFontIcons('head', ifrV);
    if (typeof checkPageVisualizacao === 'function') checkPageVisualizacao();
}

function loadScriptArvorePro() {
    if ( $('#ifrArvore').length ) {
        $('#ifrArvore').on("load", function() {
            initLoadSeiProArvore();
        });
    }
}
function initLoadSeiProArvore(TimeOut = 1000) {
    if (TimeOut <= 0) { return; }
    if (typeof $('#ifrArvore')[0].contentWindow.initSeiProArvore !== 'undefined' ) {
        execArvorePro($('#ifrArvore')[0].contentWindow.initSeiProArvore);
    } else {
        setTimeout(function(){
            initLoadSeiProArvore(TimeOut - 100);
            if(typeof verifyConfigValue !== 'undefined' && verifyConfigValue('debugpage'))console.log('Reload initLoadSeiProArvore');
        }, 500);
    }
}
// Subscreve funcao nativa do SEI
if (!sproCedeAoModulo()) { if (localStorage.getItem('seiSlim') && !isNewSEI) {
    function movemouse(e) { 
        if (e == null) { e = window.event } 
        if (e.button <= 1 && isdrag){
        var tamanhoRedimensionamento = null;
            tamanhoRedimensionamento = nn6 ? tx + e.clientX - x : tx + event.clientX - x;
        var tamanhoLeft = 0;
        var tamanhoRight = 0;
        if (tamanhoRedimensionamento > 0){
            tamanhoLeft = (divLeftTamanhoInicial + tamanhoRedimensionamento);
            tamanhoRight = (divRightTamanhoInicial - tamanhoRedimensionamento);
        } else{
            tamanhoLeft = (divLeftTamanhoInicial - Math.abs(tamanhoRedimensionamento));
            tamanhoRight = (divRightTamanhoInicial + Math.abs(tamanhoRedimensionamento));
        }
        if (tamanhoLeft < 0 || tamanhoRight < 0){
            if (tamanhoRedimensionamento > 0){
            tamanhoLeft = 0;
            tamanhoRight = (divLeftTamanhoInicial - divRightTamanhoInicial) ;
            }else{
            tamanhoLeft = (divLeftTamanhoInicial - divRightTamanhoInicial);
            tamanhoRight = 0;
            }
        }   
        if(tamanhoLeft > 50 && tamanhoRight > 100){
            setSizeIframePro(tamanhoLeft);
        }
        }
        return false;
    }
} else if (localStorage.getItem('seiSlim') && isNewSEI && typeof $().resizable === 'function') {
    loadResizeIframeArvoreNewSEI();
} }
function loadResizeIframeArvoreNewSEI() {
    if ($("#divIframeArvore").length) {
        setTimeout(() => {
            $("#divIframeArvore").resizable({
                handles: "e,  w",
                minWidth: 200,
                maxWidth: $(document).width() - 600,
                start: function() {
                    ifr = $('#ifrArvore');
                    var d = $('<div></div>');
                    $('#divConteudo').append(d[0]);
                    d[0].id = 'temp_div';
                    d.css({
                        position: 'absolute'
                    });
                    d.css({
                        top: ifr.position().top,
                        left: 0
                    });
                    d.height(ifr.height());
                    d.width('100%');
                },
                stop: function() {
                    $('#temp_div').remove();
                    setSizeIframePro($('#ifrArvore').width());
                }
            });
            loadDBClickResizeIframeArvore();
        }, 2000);
    }
}
function loadDBClickResizeIframeArvore() {
    $("#divIframeArvore").on('dblclick', function() { setResizeArvoreMaxWidth(60, true) }).attr('onmouseover', 'return infraTooltipMostrar(\'Duplo clique para redimensionar pela largura total da \u00E1rvore\')').attr('onmouseout', 'return infraTooltipOcultar();');
}
function loadScriptPro() {
	if ( frmEditor.length || $('#divEditores').length ) {
	} else {
        $(document).ready(function () {
            loadScriptVisualizacaoPro();
            loadScriptArvorePro();
        });
    }
}
if (!sproCedeAoModulo()) { loadScriptPro(); }
