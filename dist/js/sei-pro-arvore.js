const loadSEIProArvore = true;
var arrayLinksArvore = [];
var arrayLinksArvoreAll = [];
var arrayLinksPastasArvore = [];
var arrayIconsView = [];
var arrayLinksPage = [];
var containerUpload = 'body';
var delayAjax = false;
var selectedItensPanelArvore = false;
var stickNoteDivSelected = 0;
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
// Chamados NA MONTAGEM das strings (o codemod gera argsArvorePro aqui).
function argsArvorePro() {
    var f = blocoArvorePro('argsPro');
    return f ? f.apply(null, arguments) : '[]';
}
// Estilo constante por DOM API, sem depender do bloco (como o init.js): um <style> que comeca o
// fragmento nunca sobrevive ao portao.
function estiloArvorePro(chave, css, posicao) {
    if (document.querySelector('style[data-style="' + chave + '"]')) return;
    var el = document.createElement('style');
    el.setAttribute('type', 'text/css');
    el.setAttribute('data-style', chave);
    el.textContent = css;
    var casa = document.head || document.documentElement;
    if (posicao === 'prepend' && casa.firstChild) casa.insertBefore(el, casa.firstChild);
    else casa.appendChild(el);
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
// === FIM RESOLVEDOR ARVORE ===
// O caminho das imagens da arvore e o seletor dos documentos dependem de parent.isNewSEI e
// parent.isSEI_5, que so existem depois que o sei-functions-pro.js do topo termina de carregar. Ele
// entra por $.getScript, sem ordem garantida em relacao a este arquivo. Guardados em const no
// carregamento, ficavam congelados com o valor errado quando a arvore chegava antes: no SEI 4.1 o
// caminho virava /infra_js/arvore/ (404) e "Dividir em duas linhas" mostrava imagem quebrada no
// ultimo documento. Por isso sao lidos na hora do uso.
function getPathArvorePro() {
    return parent.isNewSEI ? '/infra_js/arvore/24/' : '/infra_js/arvore/';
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
            parent.getDocumentosActions();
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
function getDadosDoc(doc, openEditor = true, callback = false, callback_error = false, removeMinuta = false) {    
    var paraUrl = getParamsUrlPro(doc.attr('href'));
    var nameDoc = doc.text().trim();
        nameDoc = removeMinuta ? nameDoc.replace(/[-\s]?\bminuta\b/gi, '').trim() : nameDoc;
    var hrefConsulta = false;
    $('script').not('[src*="js"]').each(function(index, value){
        if ($(this).text().indexOf('var objArvore = null;') !== -1) {
            $.each($(this).text().split('\n'), function(ind, val){
                var linkConsultar = 'controlador.php?acao=documento_consultar&acao_origem=arvore_visualizar&acao_retorno=arvore_visualizar&id_procedimento='+paraUrl.id_procedimento+'&id_documento='+paraUrl.id_documento;
                var linkAlterar = 'controlador.php?acao=documento_alterar&acao_origem=arvore_visualizar&acao_retorno=arvore_visualizar&id_procedimento='+paraUrl.id_procedimento+'&id_documento='+paraUrl.id_documento;
                if (val.indexOf(linkConsultar) !== -1 || val.indexOf(linkAlterar) !== -1) {
                    hrefConsulta = $.map(val.split('"'),function(v){ if (v.indexOf(linkConsultar) !== -1 || v.indexOf(linkAlterar) !== -1) { return v } })[0];
                }
            });
        }
    });
    // console.log(hrefConsulta);
    if (!delayAjax) {
        delayAjax = true;
        setTimeout(function(){ delayAjax = false }, 1000);
        if (hrefConsulta) {
            $.ajax({ url: hrefConsulta }).done(function (html) {
                var $htmlConsulta = lerHtmlArvorePro(html);
                var paramDoc = {};
                    paramDoc['selAssuntos'] = $htmlConsulta.find('#selAssuntos option').map(function(){ return $(this).val() }).get();
                    paramDoc['hdnAssuntos'] = ($htmlConsulta.find('#selAssuntos option').length == 0) ? [] : $htmlConsulta.find('#selAssuntos option').map(function(){ return $(this).val()+'\u00B1'+$(this).text() }).get().join('\u00A5').replaceAll(' ','+');
                    paramDoc['hdnAssuntos'] = (paramDoc['hdnAssuntos'].length == 0) ? [] : encodeURIComponent(paramDoc['hdnAssuntos']).replaceAll('%C2','').replaceAll('%2B','+');
                    paramDoc['hdnAssuntos'] = (paramDoc['hdnAssuntos'].length == 0) ? '' : paramDoc['hdnAssuntos'];
                    paramDoc['selInteressados'] = $htmlConsulta.find('#selInteressados option').map(function(){ return $(this).val() }).get();
                    paramDoc['hdnInteressados'] = $htmlConsulta.find('#selInteressados option').map(function(){ return $(this).val()+'\u00B1'+$(this).text() }).get().join('\u00A5').replaceAll(' ','+');
                    paramDoc['hdnInteressados'] = encodeURIComponent(paramDoc['hdnInteressados']).replaceAll('%C2','').replaceAll('%2B','+');
                    paramDoc['hdnInteressados'] = (paramDoc['selInteressados'].length == 0) ? '' : paramDoc['hdnInteressados'];
                    paramDoc['txtNumero'] = $htmlConsulta.find('#txtNumero').val();
                    paramDoc['txtDescricao'] = $htmlConsulta.find('#txtDescricao').val();
                    paramDoc['txaObservacoes'] = $htmlConsulta.find('#txaObservacoes').val();
                    paramDoc['rdoNivelAcesso'] = $htmlConsulta.find('input[name="rdoNivelAcesso"]:checked').val();
                    paramDoc['selHipoteseLegal'] = $htmlConsulta.find('#selHipoteseLegal').val();
                    paramDoc['urlHipoteseLegal'] = parent.getUrlHipoteseLegal(html);
                // console.log(nameDoc, paraUrl.id_documento, paramDoc);
                getDuplicateDoc(nameDoc, paramDoc, openEditor, callback, callback_error);
            }).fail(function(data){
                getDuplicateDoc(nameDoc, false, openEditor, callback, callback_error);
            })
        } else {
            getDuplicateDoc(nameDoc, false, openEditor, callback, callback_error);
        }
    }
}
function getDuplicateDoc(nameDoc = false, paramDoc = false, openEditor = true, callback = false, callback_error = false) {
    if (nameDoc && nameDoc != '') {
        var itemSelected = false;
        var nr_sei = getNrSei(nameDoc);
        var href = parent.jmespath.search(arrayLinksArvore, "[?name=='Incluir Documento'].url | [0]");
        // console.log('getDuplicateDoc === else', nameDoc, nr_sei, href, arrayLinksArvore);
        if (href !== null) {
            $.ajax({ url: href }).done(function (html) {
                let $html = lerHtmlArvorePro(html);
                $html.find('#tblSeries tbody tr').each(function (v) {
                    var text = $(this).data('desc').trim();
                    var value = $(this).find('input').val();
                    var urlDoc = $(this).find('a.ancoraOpcao').attr('href');
                    var checkPost = $html.find('#tblSeries').find('a.ancoraOpcao').attr('href');
                        checkPost = typeof checkPost !== 'undefined' && checkPost == '#' ? true : false;
                    if (text != '') {
                        var nameOption = escapeRegExp(text.replace(/_|:/g, ' '));
                            nameDoc = nameDoc.replace(/_|:/g, ' ');
                        var reg = new RegExp('^\\b'+nameOption, "igm");
                        if (reg.test(parent.removeAcentos(nameDoc.trim().toLowerCase()))) { 
                            if (typeof urlDoc !== 'undefined' && text != 'externo') {
                                itemSelected = true;
                                // console.log('checkPost', checkPost, urlDoc, text, value);
                                if (checkPost) {
                                    ajaxPostDuplicateArvore($html, value, nr_sei, paramDoc, openEditor, callback, callback_error);
                                } else {
                                    ajaxGetDuplicateArvore(urlDoc, nr_sei, paramDoc, openEditor, callback, callback_error);
                                }
                            }
                            return false;
                        }
                    }
                });
                if (!itemSelected) { 
                    // A busca acima varre a lista de tipos de documento da unidade procurando o tipo
                    // deste documento. Nao achar significa documento externo ou tipo fora da lista da
                    // unidade, nao um erro interno - a mensagem antiga nao dizia nada ao usuario.
                    openAlertDuplicateDoc('Documento n\u00E3o nativo do SEI ou tipo indispon\u00EDvel nesta unidade: n\u00E3o \u00E9 poss\u00EDvel duplicar.');
                }
            });
        } else {
            if (!itemSelected) { 
                openAlertDuplicateDoc('Erro ao localizar o link de inserir documento. Verifique se o processo encontra-se aberto em sua unidade!');
            }
        }
    } else {
        if (!itemSelected) { 
            openAlertDuplicateDoc('Erro ao encontrar o documento de modelo');
        }
    }
}
function ajaxPostDuplicateArvore($html, value, nr_sei, paramDoc, openEditor, callback, callback_error) {
    var urlForm = $html.find('#frmDocumentoEscolherTipo').attr('action');
    var param = {};
        $html.find('#frmDocumentoEscolherTipo').find("input[type=hidden]").map(function () {
            if ( $(this).attr('name') && $(this).attr('id').indexOf('hdn') !== -1) {
                param[$(this).attr('name')] = $(this).val(); 
            }
        });
        param.hdnIdSerie = value;
    $.ajax({ 
        method: 'POST',
        data: param,
        url: urlForm
    }).done(function (htmlDoc) {
        saveDuplicateArvore(htmlDoc, nr_sei, paramDoc, openEditor, callback, callback_error);
    });
}
function ajaxGetDuplicateArvore(urlDoc, nr_sei, paramDoc, openEditor, callback, callback_error) {
    $.ajax({ url: urlDoc }).done(function (htmlDoc) {
        saveDuplicateArvore(htmlDoc, nr_sei, paramDoc, openEditor, callback, callback_error);
    });
}
function saveDuplicateArvore(htmlDoc, nr_sei, paramDoc, openEditor, callback, callback_error) {
    var $htmlDoc = lerHtmlArvorePro(htmlDoc);
    var form = $htmlDoc.find('#frmDocumentoCadastro');
    var hrefForm = form.attr('action');
    var param = {};
        form.find("input[type=hidden]").each(function () {
            if ( $(this).attr('name') && $(this).attr('id').indexOf('hdn') !== -1) {
                param[$(this).attr('name')] = $(this).val(); 
            }
        });
        form.find('input[type=text]').each(function () { 
            if ( $(this).attr('id') && $(this).attr('id').indexOf('txt') !== -1) {
                param[$(this).attr('id')] = $(this).val();
            }
        });
        form.find('select').each(function () { 
            if ( $(this).attr('id') && $(this).attr('id').indexOf('sel') !== -1) {
                param[$(this).attr('id')] = $(this).val();
            }
        });
        form.find('input[type=radio]').each(function () { 
            if ( $(this).attr('name') && $(this).attr('name').indexOf('rdo') !== -1) {
                param[$(this).attr('name')] = $(this).val();
            }
        });
    param.selTextoPadrao = "0";
    param.hdnFlagDocumentoCadastro = "2";
    param.rdoTextoInicial = "D";
    param.selTextoPadrao = null;
    param.txtProtocoloDocumentoTextoBase = nr_sei;
    param.selAssuntos = (paramDoc && typeof paramDoc.selAssuntos !== 'undefined') ? paramDoc.selAssuntos : param.selAssuntos;
    param.hdnAssuntos = (paramDoc && typeof paramDoc.hdnAssuntos !== 'undefined') ? paramDoc.hdnAssuntos : param.hdnAssuntos;
    param.selInteressados = (paramDoc && typeof paramDoc.selInteressados !== 'undefined') ? paramDoc.selInteressados : param.selInteressados;
    param.hdnInteressados = (paramDoc && typeof paramDoc.hdnInteressados !== 'undefined') ? paramDoc.hdnInteressados : param.hdnInteressados;
    param.txtNumero = (paramDoc && typeof paramDoc.txtNumero !== 'undefined' && !parent.isNumeric(paramDoc.txtNumero)) ? paramDoc.txtNumero : param.txtNumero;
    param.txtDescricao = (paramDoc && typeof paramDoc.txtDescricao !== 'undefined') ? paramDoc.txtDescricao : param.txtDescricao;
    param.txaObservacoes = (paramDoc && typeof paramDoc.txaObservacoes !== 'undefined') ? paramDoc.txaObservacoes : "";
    param.rdoNivelAcesso = (paramDoc && typeof paramDoc.rdoNivelAcesso !== 'undefined') ? paramDoc.rdoNivelAcesso : param.rdoNivelAcesso;
    param.selHipoteseLegal = (paramDoc && typeof paramDoc.selHipoteseLegal !== 'undefined') ? paramDoc.selHipoteseLegal : param.selHipoteseLegal;
    // console.log({nr_sei: nr_sei, value: value, url: urlDoc, param: param});
    var postData = '';
    for (var k in param) {
        if (postData !== '') postData = postData + '&';
        var valor = (k=='hdnAssuntos') ? param[k] : escapeComponent(param[k]);
            valor = (k=='hdnInteressados') ? param[k] : valor;
            valor = (k=='txtDescricao') ? parent.encodeURI_toHex(param[k].normalize('NFC')) : valor;
            valor = (k=='txtNumero') ? escapeComponent(param[k]) : valor;
            postData = postData + k + '=' + valor;
    }
    // console.log(postData);

    var xhr = new XMLHttpRequest();
    $.ajax({
        method: 'POST',
        // data: param,
        data: postData,
        url: hrefForm,
        contentType: 'application/x-www-form-urlencoded; charset=ISO-8859-1',
        xhr: function() {
            return xhr;
        },
    }).done(function (htmlResult) {
        // console.log('htmlResult', htmlResult);
        var status = (xhr.responseURL.indexOf('controlador.php?acao=arvore_visualizar&acao_origem=documento_gerar') !== -1) ? true : false;
        var class_icon = '';
        var text_icon = '';
        if (status) {
            // console.log(status);
            class_icon = 'fas fa-check verdeColor';
            text_icon = 'Documento duplicado com sucesso!';
            var $htmlResult = lerHtmlArvorePro(htmlResult);
            var urlEditor = [];
            var idUser = false;
            var urlReload = false; // sem declarar, a leitura lancava ReferenceError quando a resposta nao trazia o link
            $.each($htmlResult.text().split('\n'), function(i, v){
                if (v.indexOf("var linkMontarArvoreProcessoDocumento") !== -1) {
                    urlReload = v.split("'")[1];
                }
                if (v.indexOf("atualizarArvore('") !== -1) {
                    urlReload = v.split("'")[1];
                }
                if (v.indexOf("acao=editor_montar") !== -1) {
                    urlEditor.push(v.split("'")[1]);
                }
                if (v.indexOf("iniciarEditor(") !== -1) {
                    idUser = v.split("'")[1];
                }
                if (v.indexOf("janelaEditor_") !== -1) {
                    idUser = v.split("_")[1];
                }
            });
            if (urlEditor.length > 0 && idUser && openEditor) {
                parent.openWindowEditor(urlEditor[0], idUser);
            }
            if (openEditor) {
                if (urlReload) {
                    window.location.href = urlReload;
                } else {
                    window.location.reload();
                }
            }
            if (typeof callback === 'function') callback();
        } else {
            class_icon = 'fas fa-exclamation-circle vermelhoColor';
            text_icon = 'Erro ao duplicar o documento';
            if (typeof callback_error === 'function') callback_error();
        }
        if (class_icon != '') {
            $(containerUpload).find('.loading-action-doc').attr('data-spro-tip', text_icon).find('i').attr('class', class_icon);
        }
    });
}
function openAlertDuplicateDoc(textAlert) {
    if ($(containerUpload).find('.loading-action-doc').length > 0) {
        $(containerUpload).find('.loading-action-doc').attr('data-spro-tip', textAlert).find('i').attr('class', 'fas fa-exclamation-circle vermelhoColor') 
    } else {
        parent.alertaBoxPro('Error', 'exclamation-triangle', textAlert);
    }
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