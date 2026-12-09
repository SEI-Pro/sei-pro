// sei-pro.js: o que restou do legado da tela de Controle de Processos. Toda a tela foi portada para os pacotes TS
// (controle-processos/, prazos/, ordem-paineis/, grade-controle/, telas-sei/). O arquivo continua existindo por dois motivos:
// o init.js, o init_all.js, o init_arvore.js, o init_db.js e o shim do Modulo SEI Pro derivam dele o endereco da extensao
// (getUrlExtension("js/sei-pro.js")), e ele religa o reloadModalLink() do sei-functions-pro.js.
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
