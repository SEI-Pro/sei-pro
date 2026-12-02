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
// Copia do modulo numa pagina sem jQuery (documento_visualizar: o modulo nao injeta a jQuery da extensao): nada a
// fazer aqui (isNewSEI false). Na extensao o jQuery sempre vem antes e SEIPRO_MODULO e invisivel: nada muda.
var isNewSEI = (typeof window.SEIPRO_MODULO !== 'undefined' && typeof $ === 'undefined') ? false : ($('#divIdentificacaoSistema').length || $('#divInfraAreaTela').hasClass('divInfraAreaTelaSimples') ? true : false);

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
            borderTopLeftRadius: '0',
            borderBottomLeftRadius: '0'
        }).addClass('form-control masked').focus().on('change',function(){ $('#pwdSenha').val($(this).val()).trigger('change'); });
        console.log('loadRepairPwdNewSei');
    } else if (verifyConfigValue('autopreenchersenha') && window.location.href.indexOf('acao=documento_assinar') !== -1 && $('#frmAssinaturas').length) {
        $('#pwdSenha').hide();
        $('input[type="password"]').show().attr('autocomplete','current-password').css({
            width: '25%'
        }).addClass('infraText masked').focus().on('change',function(){ $('#pwdSenha').val($(this).val()).trigger('change'); });
    }
}
if (!sproCedeAoModulo()) {
    if (isNewSEI) {
        loadRepairPwdNewSei();
    }
}
