const loadSEIProVisualizacao = true;

if (typeof jmespath === 'undefined' && typeof parent.URL_SPRO !== 'undefined') $.getScript(parent.URL_SPRO+"js/lib/jmespath.min.js");

function initSeiProVisualizacao() {
    if (typeof parent.insertIconIntegrity === 'function' || typeof parent.insertIconIntegrity !== 'undefined') {
        parent.insertIconIntegrity();
    }
    if (typeof parent.insertIconDynamicField === 'function' || typeof parent.insertIconDynamicField !== 'undefined') {
        parent.insertIconDynamicField();
    }
    if (typeof parent.initDocVideoPro === 'function' || typeof parent.initDocVideoPro !== 'undefined' || typeof parent.initDocZipPro !== 'undefined') {
        parent.initDocVideoPro();
        parent.initDocImagemPro();
        if (parent.checkConfigValue('visualizarzip') && !document.documentElement.hasAttribute('data-seipro-visualizacao-zip')) parent.initDocZipPro();
    }
    if (typeof parent.insertIconNewDoc === 'function' && typeof parent.linksArvore !== 'undefined') {
        parent.insertIconNewDoc();
    }
    if (typeof parent.insertTooltipOnButtons === 'function' && !localStorage.getItem('seiSlim')) {
        parent.insertTooltipOnButtons();
    }
    if (typeof parent.insertIconDocCertidao === 'function' && typeof parent.linksArvore !== 'undefined') {
        parent.insertIconDocCertidao();
    }
    if (typeof parent.setTipoPrescricaoProcesso === 'function' && parent.checkTipoPrescricaoProcesso()) {
        parent.appendIconCtrPrescricao();
    }
    if (typeof parent.checkHostLimit !== 'undefined' && !parent.checkHostLimit() && typeof parent.insertIconBatchActions === 'function' && parent.checkConfigValue('acoesemlote')) {
        parent.insertIconBatchActions();
    }
    if (typeof parent.initMoveIconDeleteToEnd === 'function' && parent.checkConfigValue('movericone') && !document.documentElement.hasAttribute('data-seipro-visualizacao-zip')) {
        parent.initMoveIconDeleteToEnd();
    }
    if (typeof parent.checkHostLimit !== 'undefined' && !parent.checkHostLimit() && typeof parent.insertIconBatchDocs === 'function' && parent.checkConfigValue('documentosemlote')) {
        parent.insertIconBatchDocs();
    }
    if (typeof parent.insertIconCompareDocs === 'function' && parent.checkConfigValue('comparardocumentos')) {
        parent.insertIconCompareDocs();
    }
    if (typeof parent.insertIconFerramentasPdf === 'function' && parent.checkConfigValue('ferramentaspdf')) {
        parent.insertIconFerramentasPdf();
    }
    if (typeof parent.insertIconAIActions === 'function' && parent.restrictConfigValue('ferramentasia')) {
        parent.insertIconAIActions();
    }
    if (typeof parent.insertIconEstudioFluxo === 'function' && parent.restrictConfigValue('estudiofluxo')) {
        parent.insertIconEstudioFluxo();
    }
    if (typeof parent.insertIconHistoricoProcessos === 'function' && parent.checkConfigValue('historicoproc')) {
        parent.insertIconHistoricoProcessos();
    }
    if (typeof parent.insertNewIcons === 'function' && typeof parent.insertNewIcons !== 'undefined') {
        parent.insertNewIcons();
    }
    if (typeof parent.insertActionInteressadosSend !== 'undefined') {
        parent.insertActionInteressadosSend();
    }
    if (
        (typeof parent.insertIconAtividade === 'function' || typeof parent.insertIconAtividade !== 'undefined' ) && 
        parent.checkConfigValue('gerenciaratividades') && localStorage.getItem('configBasePro_atividades') !== null
        ) {
        parent.insertIconAtividade();
    }
    if (typeof parent.insertIconNewTab === 'function') {
        parent.insertIconNewTab();
    }
    if (typeof parent.setCapaProcesso === 'function') {
        parent.setCapaProcesso();
    }
}
$(document).ready(function () { initSeiProVisualizacao() });