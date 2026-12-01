/**
 * SEI Pro - Editor Feature: minuta-watermark
 *
 * Adiciona ou remove uma marca d'agua unica de "MINUTA" (Minuta de Documento)
 * ao documento. A marca persiste no HTML salvo como um paragrafo com:
 *   - um <span class="minutaAncora"> visivel ("* MINUTA DE DOCUMENTO");
 *   - um <style data-style="seipro-watermark"> que pinta uma unica marca d'agua
 *     "MINUTA" via body:after (sem duplicar em .ck-editor__editable_inline).
 *
 * Entradas:
 *   - getMinutaWatermark(this_)        -> botao da toolbar (liga/desliga):
 *       sem marca  -> insere MINUTA;
 *       com marca  -> remove completamente a ancora e o <style>.
 *   - insertMinutaWatermark(_iframe, type) -> insere a marca MINUTA no inicio.
 *   - removeMinutaWatermark(editor)    -> remove toda ancora e <style> da marca.
 *   - insertAutomaticMinutaWatermark() -> insere automaticamente se o nome do
 *       documento contiver "minuta"; senao remove marcas automaticas.
 */
(function () {
    'use strict';

    var TEXTO_FUNDO = 'MINUTA';
    var TEXTO_ANCORA = '* MINUTA DE DOCUMENTO';

    function withBodyDoc(html, fn) {
        var doc = new DOMParser().parseFromString('<!doctype html><html><body>' + html + '</body></html>', 'text/html');
        var body = doc.body;
        fn(body);
        return body.innerHTML;
    }

    function getNomeDocumento() {
        try {
            if (typeof jmespath === 'undefined' || typeof dadosProcessoPro === 'undefined'
                || typeof getParamsUrlPro !== 'function') {
                return null;
            }
            var idDoc = getParamsUrlPro(window.location.href).id_documento;
            return jmespath.search(
                dadosProcessoPro.listDocumentos,
                "[?id_protocolo=='" + idDoc + "'].documento | [0]"
            );
        } catch (e) {
            return null;
        }
    }

    /**
     * Monta o HTML do paragrafo da marca d'agua com UMA unica palavra "MINUTA"
     * no fundo (apenas body:after, evitando sobreposicao em multiplas secoes
     * .ck-editor__editable_inline do CK5).
     */
    function buildMinutaHtml(type) {
        var tipo = type || 'manual';
        return '<p class="Texto_Alinhado_Esquerda">\n'
            + '   <span class="minutaAncora" data-type="' + tipo + '">\n'
            + '      <style type="text/css" data-style="seipro-watermark">\n'
            + '          body:after { content: "' + TEXTO_FUNDO + '"; font-size: 9em; font-weight: bold; color: rgb(167 167 167 / 20%); z-index: 999; display: flex; align-items: center; justify-content: center; position: fixed; top: 0; right: 0; left: 0; bottom: 0; transform: rotate(-45deg); pointer-events: none; user-select: none; font-family: Arial, sans-serif; }\n'
            + '          html.dark-mode .minutaAncora, html.dark-mode .minutaAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; }\n'
            + '          .minutaAncora { text-indent: 0; font-size: .8em; padding: 2px 6px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color: #d45656; margin: 0 5px; }\n'
            + '          body.cke_editable .minutaAncora:after, .ck-editor__editable_inline .minutaAncora:after { content: " [apague este texto ou clique no bot\u00E3o para remover]"; color: #888; font-weight: normal; font-size: .85em; margin: 0 5px; }\n'
            + '      </style>\n'
            + '      ' + TEXTO_ANCORA + '\n'
            + '   </span>&nbsp;\n'
            + '</p>\n';
    }

    function limparNosWatermark(body, somenteAuto) {
        var mudou = false;
        var selAncora = somenteAuto ? '.minutaAncora[data-type="auto"]' : '.minutaAncora';
        var ancoras = body.querySelectorAll(selAncora);
        for (var i = 0; i < ancoras.length; i++) {
            var sp = ancoras[i];
            var p = sp.closest ? sp.closest('p') : null;
            if (p && p.parentNode) {
                // Se o paragrafo so contem a ancora (e espacos), remove o paragrafo inteiro
                var clone = p.cloneNode(true);
                var inner = clone.querySelectorAll('.minutaAncora, style[data-style="seipro-watermark"]');
                for (var k = 0; k < inner.length; k++) {
                    if (inner[k].parentNode) inner[k].parentNode.removeChild(inner[k]);
                }
                if (!(clone.textContent || '').replace(/\u00a0/g, '').trim()) {
                    p.parentNode.removeChild(p);
                } else if (sp.parentNode) {
                    sp.parentNode.removeChild(sp);
                }
            } else if (sp.parentNode) {
                sp.parentNode.removeChild(sp);
            }
            mudou = true;
        }

        if (!somenteAuto) {
            var styles = body.querySelectorAll('style[data-style="seipro-watermark"]');
            for (var j = 0; j < styles.length; j++) {
                var st = styles[j];
                var pSt = st.closest ? st.closest('p') : null;
                if (st.parentNode) st.parentNode.removeChild(st);
                if (pSt && pSt.parentNode && !(pSt.textContent || '').replace(/\u00a0/g, '').trim() && !pSt.querySelector('img, table, hr')) {
                    pSt.parentNode.removeChild(pSt);
                }
                mudou = true;
            }
        }
        return mudou;
    }

    function possuiWatermark(editor) {
        var $anc = SeiProEditorAdapter.findInBody(editor, '.minutaAncora');
        if ($anc && $anc.length) return true;
        var $st = SeiProEditorAdapter.findInBody(editor, 'style[data-style="seipro-watermark"]');
        if ($st && $st.length) return true;
        return false;
    }

    function limparWatermarkOrfaDoDom(editor) {
        if (!editor) return;
        var $st = SeiProEditorAdapter.findInBody(editor, 'style[data-style="seipro-watermark"]');
        if (!$st || !$st.length) return;

        var $anc = SeiProEditorAdapter.findInBody(editor, '.minutaAncora');
        var precisaRemover = false;

        if (!$anc || !$anc.length) {
            // O usuario deletou a ancora mas o <style> ficou orfao no documento
            precisaRemover = true;
        } else {
            // Se o usuario apagou ou alterou o texto "* MINUTA DE DOCUMENTO" (ex: Backspace/Delete),
            // remove a marca inteira imediatamente.
            var cloneAnc = $anc.first().clone();
            cloneAnc.find('style').remove();
            var txt = (cloneAnc.text() || '').replace(/\u00a0/g, ' ').trim().toUpperCase();
            if (txt.indexOf('MINUTA DE DOCUMENTO') === -1 && txt.indexOf('MODELO DE DOCUMENTO') === -1) {
                precisaRemover = true;
            }
        }

        if (precisaRemover) {
            window.removeMinutaWatermark(editor);
        }
    }

    window.removeMinutaWatermark = function (editor) {
        var ed = editor || SeiProEditorAdapter.getInstance();
        if (!ed) return;
        var removeu = false;
        SeiProEditorAdapter.transformBodyHtml(ed, function (html) {
            return withBodyDoc(html || '', function (body) {
                removeu = limparNosWatermark(body, false);
            });
        });
        // Tambem remove qualquer <style data-style="seipro-watermark"> solto fora do corpo
        try {
            var soltos = document.querySelectorAll('style[data-style="seipro-watermark"]');
            for (var i = 0; i < soltos.length; i++) {
                if (!soltos[i].closest || !soltos[i].closest('.ck-editor__editable_inline')) {
                    if (soltos[i].parentNode) soltos[i].parentNode.removeChild(soltos[i]);
                }
            }
        } catch (e) { /* ignora */ }
        if (removeu && typeof enableButtonSavePro === 'function') enableButtonSavePro();
    };

    window.insertMinutaWatermark = function (_iframe, type) {
        var editor = SeiProEditorAdapter.getInstance();
        if (!editor) return;

        var htmlMinuta = buildMinutaHtml(type || 'manual');

        SeiProEditorAdapter.transformBodyHtml(editor, function (html) {
            var limpo = withBodyDoc(html || '', function (body) {
                limparNosWatermark(body, false);
            });
            return htmlMinuta + limpo;
        });

        if (typeof enableButtonSavePro === 'function') enableButtonSavePro();
    };

    // Botao da toolbar: liga/desliga a marca d'agua de "MINUTA"
    window.getMinutaWatermark = function (this_) {
        var editor = SeiProEditorAdapter.getInstance(this_);
        if (!editor) return;

        if (possuiWatermark(editor)) {
            window.removeMinutaWatermark(editor);
        } else {
            window.insertMinutaWatermark(null, 'manual');
        }
    };

    window.insertAutomaticMinutaWatermark = function () {
        var editor = SeiProEditorAdapter.getInstance();
        if (!editor) return;

        var nomeDocumento = getNomeDocumento();
        var ehMinuta = (nomeDocumento !== null && typeof nomeDocumento === 'string'
            && nomeDocumento.toLowerCase().indexOf('minuta') !== -1);

        if (ehMinuta) {
            if (!possuiWatermark(editor)) {
                window.insertMinutaWatermark(null, 'auto');
            }
        } else {
            var $auto = SeiProEditorAdapter.findInBody(editor, '.minutaAncora[data-type="auto"]');
            if ($auto && $auto.length) {
                SeiProEditorAdapter.transformBodyHtml(editor, function (html) {
                    return withBodyDoc(html || '', function (body) {
                        limparNosWatermark(body, true);
                    });
                });
            }
        }
    };

    // Monitora exclusao manual da marca d'agua via teclado (Backspace/Delete)
    // para remover o <style data-style="seipro-watermark"> junto com a ancora.
    var monitorLigado = false;
    window.initMinutaWatermarkMonitorPro = function () {
        if (monitorLigado) return;
        monitorLigado = true;
        var timer = null;
        var agendarChecagem = function () {
            if (timer) clearTimeout(timer);
            timer = setTimeout(function () {
                timer = null;
                try {
                    var ed = typeof SeiProEditorAdapter !== 'undefined' ? SeiProEditorAdapter.getInstance() : null;
                    if (ed) limparWatermarkOrfaDoDom(ed);
                } catch (e) { /* ignora */ }
            }, 120);
        };
        document.addEventListener('keyup', function (ev) {
            if (ev.key === 'Backspace' || ev.key === 'Delete' || ((ev.ctrlKey || ev.metaKey) && (ev.key === 'x' || ev.key === 'X'))) {
                agendarChecagem();
            }
        }, true);
        document.addEventListener('cut', agendarChecagem, true);
    };

    // API interna para testes automatizados
    window.SeiProMinutaWatermark = {
        buildMinutaHtml: buildMinutaHtml,
        limparNosWatermark: limparNosWatermark
    };

    if (typeof SeiProEditorAdapter !== 'undefined' && typeof SeiProEditorAdapter.registerFeature === 'function') {
        SeiProEditorAdapter.registerFeature({
            id: 'minuta-watermark',
            init: function () {
                window.initMinutaWatermarkMonitorPro();
            }
        });
    }
})();
