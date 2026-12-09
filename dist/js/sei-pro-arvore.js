const loadSEIProArvore = true;
var arrayLinksArvore = [];
var arrayLinksArvoreAll = [];
var arrayLinksPastasArvore = [];
var arrayIconsView = [];
var arrayLinksPage = [];
var selectedItensPanelArvore = false;
var initSeiProArvoreAplicado = false;
// === INICIO RESOLVEDOR ARVORE ===
// O init_arvore.js pede o sei-functions-pro.js e este arquivo EM PARALELO (linhas 92-93, $.getScript
// assincrono), e initSeiProArvore roda no ready: pode chegar antes de o bloco existir neste frame. Um
// ReferenceError ali abortaria a inicializacao inteira da arvore. O topo carregou muito antes e tem o
// bloco; o htmlPro dele insere no documento DESTE frame e instala o despachante nele. Sem nenhum dos
// dois, a insercao nao acontece -- HTML cru nao e opcao -- e fica o aviso.
// O htmlPro local sem o DOMPurify do frame (o purify tambem chega por $.getScript em paralelo) abortaria
// a insercao; nesse caso o do topo, que tem o seu, e quem serve.
function blocoArvorePro(nome) {
    var localServe = typeof window[nome] === 'function' && (nome !== 'htmlPro' || typeof DOMPurify !== 'undefined');
    if (localServe) return window[nome];
    try { if (window.parent !== window && typeof window.parent[nome] === 'function') return window.parent[nome]; } catch (e) {}
    try { console.warn('[SEIPro] ' + nome + ' indisponivel na arvore'); } catch (e) {}
    return null;
}
// O alvo vira jQuery DESTE documento antes de ir ao topo: um seletor entregue ao htmlPro do topo
// seria procurado no documento do topo.
function htmlArvorePro(alvo, html, modo) {
    var $alvo = (alvo && alvo.jquery) ? alvo : $(alvo);
    if (!$alvo.length) return $alvo;   // colecao vazia: sem efeito, como no jQuery
    var f = blocoArvorePro('htmlPro');
    return f ? f($alvo, html, modo) : $alvo;
}
function lerHtmlArvorePro(html) {
    var f = blocoArvorePro('lerHtmlPro');
    return f ? f(html) : $([]);
}
// No ready da arvore pode nao haver htmlPro em lugar nenhum: o sei-functions-pro.js do TOPO tambem chega
// por $.getScript (medido no SEI SP 4.1.5: 1 em 6 aberturas). A inicializacao espera ate 10 s e depois
// segue assim mesmo, como as outras esperas do projeto.
function blocoDisponivelArvorePro() {
    if (typeof window.htmlPro === 'function' && typeof DOMPurify !== 'undefined') return true;
    try { return window.parent !== window && typeof window.parent.htmlPro === 'function'; } catch (e) { return false; }
}
function aguardarBlocoArvorePro(fn, TimeOut) {
    if (typeof TimeOut === 'undefined') TimeOut = 10000;
    if (blocoDisponivelArvorePro() || TimeOut <= 0) { fn(); return; }
    setTimeout(function () { aguardarBlocoArvorePro(fn, TimeOut - 100); }, 100);
}

// A selecao dos paineis da arvore (Painel de Informacoes), lida com o menu rapido; a capa legada a consulta
// (selectedItensPanelArvore, Bloco Interno).
function loadSelectedItensPanelArvorePro() {
    selectedItensPanelArvore = ( typeof localStorageRestorePro('configViewFlashPanelArvorePro') !== 'undefined' && !$.isEmptyObject(localStorageRestorePro('configViewFlashPanelArvorePro')) ) ? localStorageRestorePro('configViewFlashPanelArvorePro') : [["Anota\u00E7\u00F5es"],["Marcador"],["Acompanhamento Especial"],["Tipo de Procedimento"],["Assuntos"],["Interessados"],["Atribui\u00E7\u00E3o"],["N\u00EDvel de Acesso"],["Observa\u00E7\u00F5es"]];
    return selectedItensPanelArvore;
}
// Pedidos do modulo processo/ (mundo isolado) para as telas que o legado ainda desenha: o modulo grava o pedido no
// <html> e dispara o evento; aqui (mundo da pagina) o pedido e lido e apagado na hora. Registrado uma vez so por janela.
if (!window.__seiProMenuPonteArvore) {
    window.__seiProMenuPonteArvore = true;
    document.addEventListener('seipro-processo-menu', function () {
        var partes = (document.documentElement.getAttribute('data-spro-pm-pedido') || '').split('|');
        document.documentElement.removeAttribute('data-spro-pm-pedido');
        if (partes[0] == 'acoes-em-lote') {
            // As Acoes em lote sao do pacote acoes-lote/ (ouve este evento no documento do topo).
            parent.document.dispatchEvent(new parent.CustomEvent('spro-acoes-lote-abrir'));
        } else if (partes[0] == 'personalizar') {
            parent.configFlashMenuPro(arrayLinksArvore);
        }
    });
}
function getLinksPage() {
    var links = [];
    $('script').not('[src*="js"]').each(function(index, value){
        if ($(this).text().indexOf('Nos[0].acoes = ') !== -1) {
            $.each($(this).text().split('\n'), function(ind, val){
                if (val.indexOf('Nos[0].acoes = ') !== -1) {
                    var barraControle = val.trim().replace("Nos[0].acoes = '",'').slice(0,-2);
                    lerHtmlArvorePro('<div>'+barraControle+'</div>').find(parent.isNewSEI ? 'a[href*="controlador.php?acao="]' : 'a.botaoSEI').each(function(){ 
                        if (typeof $(this).attr('href') !== 'undefined' && $(this).attr('href') != '#') { 
                            links.push({name: $(this).find('img').attr('title'), url: $(this).attr('href')}); 
                        }
                    });
                }
            });
        }
    });
    return links;
}
// O no raiz da arvore (o numero do processo) aponta para o iframe interno de visualizacao,
// target "ifrVisualizacao", enquanto os DOCUMENTOS apontam para "ifrConteudoVisualizacao".
// A partir do SEI 4.1 as variaveis de target do projeto passaram a valer "ifrConteudoVisualizacao",
// entao usa-las aqui devolvia o primeiro documento no lugar do processo. A classe fica no <a>
// no SEI 4.1+/5 e no <span> no SEI 3.x, dai a cascata.
function getLinksInText(text) {
    var array = [];
    var index = 0;
    text.split("'").filter(function(el) { return el.indexOf('controlador.php') !== -1 }).map(function(v){
        if (v.indexOf('\"') !== -1) {
            v.split('"').filter(function(i){ return i.indexOf('controlador.php') !== -1}).map(function(j){
                var link = j.replace(/[\\"]/g, '');
                var ldownload = (link.indexOf('documento_download_anexo') !== -1 && link.indexOf('arvore=1') === -1 && typeof parent.getParamsUrlPro !== 'undefined' && typeof parent.getParamsUrlPro(array[index-2]).id_documento !== 'undefined') ? '#&_fake_acao=documento_visualizar&_id_documento='+parent.getParamsUrlPro(array[index-2]).id_documento : '';
                array.push(link+ldownload);
                index++;
            });
            return false;
        } else {
            var link = v.replace(/[\\"]/g, '');
            var ldownload = (link.indexOf('documento_download_anexo') !== -1 && link.indexOf('arvore=1') === -1 && typeof parent.getParamsUrlPro !== 'undefined' &&  typeof parent.getParamsUrlPro(array[index-2]).id_documento !== 'undefined') ? '#&_fake_acao=documento_visualizar&_id_documento='+parent.getParamsUrlPro(array[index-2]).id_documento : '';
            array.push(link+ldownload);
            index++;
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
function getLinksArvore() {
    var linksArvore = [];
    $('script').each(function(i){
        if (typeof $(this).attr('src') === 'undefined' && $(this).html().indexOf('Nos[0].acoes') !== -1) { 
            var text = $(this).html();
            var linkDocs = $.map(text.split("'"), function(substr, i) {
               return (i % 2 && substr.indexOf('href') !== -1) ? substr : null;
            });
            $.each($(linkDocs[0]),function(index, value){
                if ( typeof $(this).attr('href') !== 'undefined' && $(value).attr('href') != '#' && $(value).attr('href') != '' ) { 
                    var name = $(value).find('img').attr('title');
                    var url = $(value).attr('href');
                    var action = '';
                    var data = ( typeof jmespath !== 'undefined' ) ? jmespath.search(parent.iconsFlashMenu, "[?name=='"+name+"'] | [0]") : null;
                        data = ( data === null ) ? {name: name, icon: '', alt: ''} : data;

                    linksArvore.push({ url: url, name: data.name, icon: data.icon, alt: data.alt}); 
                }
            });
            $.each(text.split('\n'), function(ind, val){
                if (val.indexOf("].acoes = '") !== -1) {
                    var arrayIconsAcoes = [];
                    if (val.indexOf('"') !== -1) {
                        var id_documento = (val.indexOf('id_documento') !== -1) ? val.match(/id_documento=([^&]*)/)[1] : false;
                        if (id_documento) {
                            val.split('"').filter(function(i){ return i.indexOf(parent.isNewSEI ? 'svg/' :  'imagens/') !== -1}).map(function(j){
                                arrayIconsAcoes.push(j);
                            });
                            arrayIconsView.push({id_documento: parseInt(id_documento), icones: arrayIconsAcoes});
                        }
                    }
                }
            });
        }
    });
    var textLink = $('script').not('[src*="js"]').text();
    arrayLinksArvoreAll = getLinksInText(textLink);
    // Os documentos das pastas abertas depois nao estao nos <script> da arvore (veja guardarLinksPastaArvorePro).
    if (arrayLinksPastasArvore.length) arrayLinksArvoreAll = uniqPro($.merge(arrayLinksArvoreAll, arrayLinksPastasArvore.slice()));

    if ( typeof parent.iconsFlashMenu !== 'undefined' ) {
        linksArvore.push(parent.iconsFlashMenu[0]); 
        linksArvore.push(parent.iconsFlashMenu[1]); 
        linksArvore.push(parent.iconsFlashMenu[2]); 
        if (parent.checkConfigValue('uploaddocsexternos')) {
            linksArvore.push(parent.iconsFlashMenu[3]); 
        }
        if (parent.checkConfigValue('acoesemlote')) {
            linksArvore.push(parent.iconsFlashMenu[4]); 
        }
        linksArvore.push(parent.iconsFlashMenu[5]); 
    }
    return linksArvore;
}
function checkProcessoSigiloso() {
    if ($('a[id*="anchorNA"] img[src*="_sigiloso"]').length > 0) {
        var id_protocolo = getParamsUrlPro(window.location.href).id_procedimento;
        sessionStorageStorePro('processo_sigiloso_'+id_protocolo,true);
    }
}
/* function initOnClickPasta() {
    $('a[id*="ancjoinPASTA"]').on('click', function(){
        initAnchorImg();
        console.log('initOnClickPasta');
    });
    $('a[id*="anchorImgPASTA"]').on('click', function(){
        initAnchorImg();
        console.log('initOnClickPasta');
    });
    $('a[id*="anchorPASTA"]').on('click', function(){
        initAnchorImg();
        console.log('initOnClickPasta');
    });
} */
// A arvore do SEI e montada no onload da pagina (inicializar()), e o $(document).ready deste arquivo
// roda antes disso: medido no SEI 4.1.5, a chamada do ready encontrava 0 documentos. As dependencias
// tambem chegam sem ordem garantida - o sei-functions-pro.js desta pagina e o do topo entram por
// $.getScript -, entao os testes typeof de initSeiProArvore podiam dar falso. Cada recurso era pulado
// sem nova tentativa, e a arvore so recebia numeracao, duas linhas e menu rapido se outra chamada
// viesse depois: a da carga pelo iframe oculto (removida no plano 4 da arvore/controle) era uma delas, e a de
// initLoadSeiProArvore nunca casa no 4.1 (execArvorePro espera a[target="ifrVisualizacao"] dentro de
// #divArvore, onde os documentos usam ifrConteudoVisualizacao).
function checkArvoreProntaPro() {
    return typeof localStorageRestorePro === 'function' &&
        typeof parent.verifyConfigValue !== 'undefined' &&
        typeof parent.checkConfigValue !== 'undefined' &&
        $('#topmenu, #divArvore').find('a[id^="anchor"]').length > 0;
}
// Espera a arvore e as dependencias e aplica uma vez. Se outra chamada ja aplicou com tudo pronto
// (o proprio ready ou execArvorePro no SEI 3.x e 5), nao repete.
function waitInitSeiProArvore(TimeOut = 9000) {
    if (TimeOut <= 0 || initSeiProArvoreAplicado) { return; }
    if (checkArvoreProntaPro()) {
        // Folga para a chamada de execArvorePro, que dispara no load do iframe da arvore.
        setTimeout(function(){
            aguardarBlocoArvorePro(function () { if (!initSeiProArvoreAplicado) initSeiProArvore(); });
        }, 1000);
    } else {
        setTimeout(function(){
            waitInitSeiProArvore(TimeOut - 100);
        }, 500);
    }
}
// Processo com mais documentos que o tamanho da pasta: o SEI so carrega os documentos de uma pasta
// fechada quando ela e aberta. Ele submete frmArvore para o iframe #ifrPasta e o onload desse iframe
// (processarPasta, igual no SEI 3.1.7, 4.1.5 e 5.0.0) insere os nos em #divPASTAn. A reaplicacao que
// existia (execArvorePro) so escuta o clique no sinal de + da pasta e, no 4.1, nem chega a ser ligada
// (espera a[target="ifrVisualizacao"], e os documentos usam ifrConteudoVisualizacao): os documentos
// da pasta ficavam sem numeracao, duas linhas e menu rapido. Aqui escuta o fim do carregamento, por
// qualquer caminho (nome da pasta, sinal de +, navegacao), e so reaplica se nenhuma outra chamada ja
// marcou os documentos novos com arvore-pro (a de execArvorePro verifica a cada 100 ms).
function initLoadPastaArvorePro() {
    var ifrPasta = $('#ifrPasta');
    if (!ifrPasta.length || ifrPasta.data('sproLoadPasta')) return;
    ifrPasta.data('sproLoadPasta', true).on('load', function(){
        guardarLinksPastaArvorePro(this);
        setTimeout(function(){
            var idPasta = $('#hdnPastaAtual').val();
            if (!idPasta || typeof parent.ifrVisualizacao_ === 'undefined') return;
            var docsNovos = $('#div'+idPasta).find('a[id*="anchor"][target="'+parent.ifrVisualizacao_+'"]').filter(function(){
                return typeof $(this).data('arvore-pro') === 'undefined';
            });
            if (docsNovos.length) {
                initSeiProArvore();
            }
        }, 500);
    });
}
// Links dos documentos de uma pasta aberta depois (Abrir em nova aba, Baixar HTML/DOCX do insertIconNewTab procuram o
// documento_visualizar em arrayLinksArvoreAll). O SEI ja trouxe a pasta para #ifrPasta, e processarPasta le o
// body.innerHTML desse iframe ("OK" e os Nos[...] dentro de um comentario): aqui so se le o mesmo texto, sem
// requisicao e sem inserir nada. Ficam guardados a parte, acumulando pasta a pasta, porque getLinksArvore refaz
// arrayLinksArvoreAll so com os <script> da arvore.
function guardarLinksPastaArvorePro(iframe) {
    var docPasta = null;
    try { docPasta = iframe.contentWindow.document; } catch (e) { return; }
    var texto = (docPasta && docPasta.body) ? docPasta.body.innerHTML : '';
    if (texto.substring(0, 2) != 'OK') return;
    var novos = getLinksInText(texto);
    if (!novos.length) return;
    arrayLinksPastasArvore = uniqPro($.merge(arrayLinksPastasArvore.slice(), novos));
    arrayLinksArvoreAll = uniqPro($.merge(arrayLinksArvoreAll.slice(), arrayLinksPastasArvore));
}
function initSeiProArvore(loop = true) {
    if (checkArvoreProntaPro()) initSeiProArvoreAplicado = true;
    checkProcessoSigiloso();
    arrayLinksArvore = getLinksArvore();
    arrayLinksPage = getLinksPage();
    parent.linksArvore = getLinksPage(); 

    // O estilo do Consultar Andamento e dos Processos Relacionados e o aviso de consultas bloqueadas sao do modulo processo/
    // (nativos.ts).

    // Com infoarvore a selecao tambem era lida (pelo initStylePanelArvore, que saiu): a capa legada a consulta.
    if (typeof localStorageRestorePro === "function" && typeof parent.checkConfigValue !== 'undefined'  && (parent.checkConfigValue('menurapido') || parent.checkConfigValue('infoarvore')) ) { 
        loadSelectedItensPanelArvorePro();
    }
    if (typeof resizeArvoreMaxWidth === "function" && typeof parent.verifyConfigValue !== 'undefined'  && parent.verifyConfigValue('resizearvore') ) { 
        parent.resizeArvoreMaxWidth();
    }
    if (typeof parent.getOptionsPro !== 'undefined' && parent.getOptionsPro('iframeSizeSlimPro') && typeof parent.setSizeIframePro !== 'undefined') {
        parent.setSizeIframePro(parent.getOptionsPro('iframeSizeSlimPro'));
    }
    
    $('a[id*="anchor"][target="'+parent.ifrVisualizacao_+'"]').data('arvore-pro', true);
    htmlArvorePro($('a[target="ifrVisualizacao"]:contains("(URGENTE)")').addClass('urgentePro').find('div.urgentePro').remove().end(), '<div class="urgentePro"></div>', 'prepend');

    setTimeout(function(){ 
        var arrayCheckActions = $('a[id*="anchor"][target="'+parent.ifrVisualizacao_+'"]').map(function(){ if (typeof $(this).data('arvore-pro') === 'undefined') return true ; }).get();
        if (typeof parent.execArvorePro !== 'undefined' && loop && typeof arrayCheckActions !== 'undefined' && arrayCheckActions.length > 0) {
            parent.execArvorePro(initSeiProArvore);
            if(typeof verifyConfigValue !== 'undefined' && verifyConfigValue('debugpage'))console.log('Reload initSeiProArvore Loop');
        } 
        if (typeof parent.loadResizeIframeArvoreNewSEI !== 'undefined') parent.loadResizeIframeArvoreNewSEI();
        if (typeof jmespath === 'undefined' && typeof parent.URL_SPRO !== 'undefined') $.getScript(parent.URL_SPRO+"js/lib/jmespath.min.js");
        if (typeof DOMPurify === 'undefined' && typeof parent.URL_SPRO !== 'undefined') $.getScript(parent.URL_SPRO+"js/lib/purify.min.js");
    }, 500);
}

$(document).ready(function () {
    aguardarBlocoArvorePro(function () { if (!initSeiProArvoreAplicado) initSeiProArvore(); });
    waitInitSeiProArvore();
    initLoadPastaArvorePro();
});