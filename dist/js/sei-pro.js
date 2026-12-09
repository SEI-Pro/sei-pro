// sei-pro.js: o que restou do legado da tela de Controle de Processos. A tela inteira (barra de acoes, marcas da lista,
// acompanhamento especial, contador da aba, reabertura programada, coluna Prazos, painel #processosSEIPro, agrupar,
// filtro, quadro, CSV, paginacao e ordenacao) foi portada para os pacotes TS (controle-processos/, prazos/,
// ordem-paineis/, grade-controle/, telas-sei/). Ficam aqui so o seletor das caixas de marcar processo e o cronometro
// de depuracao que o sei-functions-pro.js ainda usa, e o carregamento do reloadModalLink. O arquivo continua existindo
// porque o init.js deriva dele o endereco da extensao (getUrlExtension("js/sei-pro.js")).
var totalSecondsTest = 0;
var totalSecondsTestText = '';
var timerTest;
var elemCheckbox = typeof isNewSEI !== 'undefined' && isNewSEI ? '.infraCheckboxInput' : '.infraCheckbox';
// isNewSEI vem do sei-functions-pro.js, que costuma chegar DEPOIS deste arquivo: o seletor e resolvido na hora do uso.
function getElemCheckboxPro() {
    elemCheckbox = typeof isNewSEI !== 'undefined' && isNewSEI ? '.infraCheckboxInput' : '.infraCheckbox';
    return elemCheckbox;
}

function setTimeTest() {
    ++totalSecondsTest;
    var hours = Math.floor((totalSecondsTest % (60 * 60 * 24)) / (3600));
    var minutes = Math.floor((totalSecondsTest % (60 * 60)) / 60);
    var seconds = Math.floor(totalSecondsTest % 60);
    totalSecondsTestText = pad(hours,2)+':'+pad(minutes,2)+':'+pad(seconds,2);
}

// Selecionar todos / inverter / remover selecao da tabela de Acoes em Lote da arvore (getDocumentosActions, sei-functions-pro.js).
function setSelectAllTr(this_) {
    var limit = 100;
    var index = (typeof $(this_).data('index') !== 'undefined') ? $(this_).data('index') : 0;
    var trSelect = $(this_).closest('table').find('tr:visible');
    var listCheckbox = [];
    if (index < 1) {
        var checkbox = trSelect.find('input[type=checkbox]:not(input.infraLinkOrgao)');
        var t = (checkbox.length > limit) ? Math.round(checkbox.length/limit) : true;
        
        if (t) {
            for (i = 0; i <= t; i++) {
                var init = i*limit;
                var end = (i+1)*limit;
                listCheckbox.push(checkbox.slice(init,end));
            }
        } else {
            checkbox.trigger('click');
        }
        $(this_).data('index',index+1);
    } else {
        var checkbox = trSelect.find('input[type=checkbox]:not(input.infraLinkOrgao):checked');
        var t = (checkbox.length > limit) ? Math.round(checkbox.length/limit) : false;
        
        if (t) {
            for (i = 0; i <= t; i++) {
                var init = i*limit;
                var end = (i+1)*limit;
                listCheckbox.push(checkbox.slice(init,end));
            }
        } else {
            checkbox.trigger('click');
        }
        $(this_).data('index',0);
    }
    updateTipSelectAll(this_);
    
    if (t) {
        listCheckbox.forEach(function(value, i) {
            setTimeout(function(){ 
                value.trigger('click');
            });
        });
    }
}
function updateTipSelectAll(this_) {
    var _this = $(this_);
    var data = _this.data();
    var table = _this.closest('table');
    var text = (table.find('input[type="checkbox"]:checked').length > 0) ? 'Inverter Sele\u00E7\u00E3o' : 'Selecionar Todos';
        text = (typeof data.index != 'undefined' && data.index == 1) ? 'Remover Sele\u00E7\u00E3o' : text;
    if (_this.is('[data-spro-tip]')) _this.attr('data-spro-tip', text);
    else $(this_).attr('onmouseenter','return infraTooltipMostrar(\''+text+'\')');
    if (_this.is(':hover')) {
        infraTooltipMostrar(text);
    } else {
        infraTooltipOcultar();
    }
}

function initReloadModalLink(TimeOut = 9000) {
    if (TimeOut <= 0) { return; }
    if (typeof reloadModalLink !== 'undefined') { 
        reloadModalLink();
    } else {
        setTimeout(function(){ 
            initReloadModalLink(TimeOut - 100); 
            if(typeof verifyConfigValue !== 'undefined' && verifyConfigValue('debugpage'))console.log('Reload initReloadModalLink'); 
        }, 500);
    }
}
$(document).ready(function () { initReloadModalLink() });
