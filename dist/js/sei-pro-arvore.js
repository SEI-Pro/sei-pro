const loadSEIProArvore = true;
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
        }
    });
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
function initSeiProArvore(loop = true) {
    if (checkArvoreProntaPro()) initSeiProArvoreAplicado = true;
    checkProcessoSigiloso();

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