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
/*
 * Autopreencher senha (SEI 4 e 5), no login do SIP, no login do usuario externo e nas duas telas de assinatura (a
 * interna e a do usuario externo). O SEI mascara a senha com o MaskedPassword.js: o campo visivel (#pwdSenha) vira um
 * texto sem nome, e o de verdade (type="password", name="pwdSenha", sem id) fica escondido. O gerenciador de senhas do
 * navegador so preenche campo de senha visivel: aqui o verdadeiro aparece (e e ele que vai no formulario) e o valor e
 * copiado para o #pwdSenha, que o SEI valida antes de entrar ou assinar. No SEI 3 o #pwdSenha ja e o campo de senha e
 * nada muda.
 *
 * #104 - nao funcionava porque:
 *  - a opcao era lida do localStorage da pagina (configBasePro), que so o Controle de Processos grava: com o login em
 *    outro endereco (sip.orgao x sei.orgao), o navegador limpo ou o usuario externo (que nunca abre o Controle), nao
 *    ligava. Agora a opcao vem do chrome.storage (este arquivo e content script); o localStorage fica como reserva, e e
 *    a unica fonte na copia do modulo (mundo da pagina, sem chrome.storage);
 *  - so agia no sip/login.php com #divIdentificacaoSistema (a assinatura do SP nao tem; o login externo e o
 *    controlador_externo.php): agora valem as quatro telas, desde que os dois campos existam;
 *  - so copiava no "change": senha posta sem esse evento (preenchimento automatico) dava "Informe a Senha.". Agora copia
 *    no "input" e logo antes do envio (clique, Enter, submit, na fase de captura, antes dos tratadores do SEI).
 */
function opcaoAutopreencherSenhaPro(callback) {
    var porLocalStorage = function () { try { return verifyConfigValue('autopreenchersenha'); } catch (e) { return false; } };
    // chrome.* aceita callback no Chrome e no Firefox (o browser.* do Firefox so devolve Promise)
    var api = (typeof chrome !== 'undefined' && chrome && chrome.storage && chrome.storage.sync) ? chrome : null;
    if (!api) { callback(porLocalStorage()); return; }
    try {
        api.storage.sync.get({ dataValues: '' }, function (items) {
            var ligado = null;
            try {
                var lista = (items && items.dataValues) ? JSON.parse(items.dataValues) : [];
                for (var i = 0; i < lista.length && ligado === null; i++) {
                    var geral = lista[i] && lista[i].configGeral;
                    if (!Array.isArray(geral)) continue;
                    for (var j = 0; j < geral.length; j++) {
                        if (geral[j] && geral[j].name === 'autopreenchersenha') { ligado = (geral[j].value === true || geral[j].value === 'true'); break; }
                    }
                }
            } catch (e) {}
            callback(ligado === null ? porLocalStorage() : ligado);
        });
    } catch (e) {
        callback(porLocalStorage());
    }
}
// Qual das quatro telas e esta ('' = nenhuma).
function telaSenhaPro() {
    var url = window.location.href;
    if (url.indexOf('controlador_externo.php') !== -1) {
        if (url.indexOf('acao=usuario_externo_logar') !== -1) return 'login_externo';
        if (url.indexOf('acao=usuario_externo_assinar') !== -1) return 'assinar_externo';
        return '';
    }
    if (url.indexOf('login.php') !== -1) return 'login';
    if (url.indexOf('acao=documento_assinar') !== -1) return 'assinar';
    return '';
}
// Os dois campos do SEI 4+. No SEI 3 o #pwdSenha ja e type="password" e o seletor do mascarado nao o pega.
var SELETOR_SENHA_MASCARADA_PRO = '#pwdSenha:not([type="password"])';
var SELETOR_SENHA_REAL_PRO = 'input[type="password"][name="pwdSenha"]:not(#pwdSenha)';
// O MaskedPassword roda no $(document).ready da pagina, que pode vir depois deste script: espera os dois campos (ate 3 s).
function aguardarCamposSenhaPro(callback, tentativas) {
    tentativas = tentativas || 0;
    if ($(SELETOR_SENHA_MASCARADA_PRO).length && $(SELETOR_SENHA_REAL_PRO).length) { callback(); return; }
    if (tentativas >= 30) return;
    setTimeout(function () { aguardarCamposSenhaPro(callback, tentativas + 1); }, 100);
}
function corrigirCampoSenhaPro(tela) {
    var ehLogin = (tela === 'login' || tela === 'login_externo');
    var $mascarado = $(SELETOR_SENHA_MASCARADA_PRO);
    var $real = $(SELETOR_SENHA_REAL_PRO);
    var ultimo = null;
    var copiar = function () {
        var valor = $real.val();
        if (valor === ultimo) return;
        ultimo = valor;
        $mascarado.val(valor).trigger('change');
    };
    $mascarado.hide();
    $real.show().attr('autocomplete', 'current-password');
    // o campo verdadeiro nasce sem o "Senha" do mascarado
    if (!$real.attr('placeholder') && $mascarado.attr('placeholder')) $real.attr('placeholder', $mascarado.attr('placeholder'));
    if (ehLogin) {
        $real.css({ borderTopLeftRadius: '0', borderBottomLeftRadius: '0' }).addClass('form-control masked');
        // o usuario da credencial salva: login do SIP (#txtUsuario) ou e-mail do usuario externo (#txtEmail)
        $('#txtUsuario, #txtEmail').attr('autocomplete', 'username');
    } else {
        $real.css(tela === 'assinar' ? { width: '25%' } : { width: '140px', marginTop: '4px' }).addClass('infraText masked');
        // Nas assinaturas o SEI trata o Enter so no campo mascarado (tratarSenha): no verdadeiro, faz o mesmo que o botao.
        $real.on('keydown', function (e) {
            if (e.key !== 'Enter' && e.which !== 13) return;
            e.preventDefault();
            copiar();
            $('#btnAssinar').trigger('click');
        });
    }
    $real.on('input change', copiar);
    // Antes do envio: o valor preenchido pelo navegador pode so ficar legivel depois de um gesto do usuario, sem evento.
    // As assinaturas enviam por form.submit(), que nao dispara "submit": o clique no botao cobre.
    document.addEventListener('click', copiar, true);
    document.addEventListener('submit', copiar, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Enter') copiar(); }, true);
    // No login externo o foco fica onde o SEI o pos (no e-mail, se vazio).
    if (tela !== 'login_externo') $real.focus();
    console.log('loadRepairPwdNewSei');
}
function loadRepairPwdNewSei() {
    var tela = telaSenhaPro();
    if (!tela) return;
    opcaoAutopreencherSenhaPro(function (ligado) {
        if (ligado) aguardarCamposSenhaPro(function () { corrigirCampoSenhaPro(tela); });
    });
}
// Copia do modulo sem jQuery (documento_visualizar): nada a fazer. O SEI 3 sai em aguardarCamposSenhaPro.
if (!sproCedeAoModulo() && typeof $ !== 'undefined') {
    loadRepairPwdNewSei();
}
