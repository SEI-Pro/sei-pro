/**
 * SEI Pro - Editor feature: mini-toolbar
 *
 * Mini barra flutuante exibida acima (ou abaixo) do texto selecionado no
 * editor do SEI (CKEditor 5 no SEI 5 e CKEditor 4 no SEI 4), oferecendo
 * atalhos rapidos sem precisar subir ate a barra principal:
 *   Linha 1: Seletor de Estilo (integrado a SeiProEstilosFrequentes),
 *            Diminuir recuo, Aumentar recuo, Lista numerada, Lista com marcadores.
 *   Linha 2: Negrito, Italico, Sublinhado, Alinhar texto, Cor de fundo, Cor do texto.
 *
 * Regras:
 *   - 100% ASCII (\uXXXX para acentos).
 *   - mousedown com preventDefault() em todos os botoes para preservar a selecao.
 *   - Nenhum MutationObserver em loop; reagindo apenas a mouseup/keyup/scroll/Escape.
 */
(function () {
    'use strict';

    var STYLE_ID = 'seipro-mini-toolbar-css';
    var BAR_ID = 'spro-mini-toolbar';
    var MARGEM_VP = 8;
    var FOLGA_SELECAO = 10;

    var CORES_TEXTO = [
        { nome: 'Automatico', valor: '' },
        { nome: 'Preto', valor: '#000000' },
        { nome: 'Cinza escuro', valor: '#434343' },
        { nome: 'Cinza', valor: '#666666' },
        { nome: 'Vermelho escuro', valor: '#990000' },
        { nome: 'Vermelho', valor: '#cc0000' },
        { nome: 'Laranja', valor: '#e69138' },
        { nome: 'Verde', valor: '#38761d' },
        { nome: 'Azul', valor: '#1155cc' },
        { nome: 'Azul escuro', valor: '#0b5394' },
        { nome: 'Roxo', valor: '#674ea7' }
    ];

    var CORES_FUNDO = [
        { nome: 'Sem cor', valor: '' },
        { nome: 'Amarelo', valor: '#ffff00' },
        { nome: 'Amarelo suave', valor: '#fff2cc' },
        { nome: 'Verde suave', valor: '#d9ead3' },
        { nome: 'Ciano suave', valor: '#d0e0e3' },
        { nome: 'Azul suave', valor: '#cfe2f3' },
        { nome: 'Roxo suave', valor: '#d9d2e9' },
        { nome: 'Rosa suave', valor: '#f4cccc' },
        { nome: 'Cinza claro', valor: '#e6e6e6' }
    ];

    var ICONES = {
        chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
        outdent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M10 10h10M10 14h10M4 18h16"/><path d="m7 9.5-3 2.5 3 2.5"/></svg>',
        indent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M10 10h10M10 14h10M4 18h16"/><path d="m4 9.5 3 2.5-3 2.5"/></svg>',
        numberedList: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6h10M10 12h10M10 18h10"/><path d="M4 6h1.5v4M4 10h3M4 15.5c0-.8.7-1.5 1.5-1.5s1.5.6 1.5 1.4c0 1-3 2.6-3 2.6h3"/></svg>',
        bulletedList: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="5" cy="6" r="1.1" fill="currentColor" stroke="none"/><circle cx="5" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="5" cy="18" r="1.1" fill="currentColor" stroke="none"/></svg>',
        bold: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 5h6a3.5 3.5 0 0 1 0 7H7z"/><path d="M7 12h7a3.5 3.5 0 0 1 0 7H7z"/></svg>',
        italic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5h8M6 19h8M14 5l-4 14"/></svg>',
        underline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M7 5v6a5 5 0 0 0 10 0V5"/><path d="M5 19h14"/></svg>',
        alignLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M4 10h11M4 14h16M4 18h11"/></svg>',
        alignCenter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M7 10h10M4 14h16M7 18h10"/></svg>',
        alignRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M9 10h11M4 14h16M9 18h11"/></svg>',
        alignJustify: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>',
        fontColor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2"/><rect x="4" y="17.6" width="16" height="3" rx="0.8" fill="#cc0000" stroke="none"/></svg>',
        fontBg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z"/><path d="m6.6 11.4-2.5 5 2.5 2.5 5-2.5"/><rect x="4" y="19" width="16" height="2.4" rx="0.7" fill="#f1c232" stroke="none"/></svg>'
    };

    var barraEl = null;
    var popoverAtual = null;
    var estiloBtnLabel = null;
    var botoesEstado = {};
    var ativo = false;
    var iniciado = false;
    var timerSelecao = null;
    var iframesVinculados = typeof WeakSet === 'function' ? new WeakSet() : null;

    function injetarCss(doc) {
        if (!doc || !doc.head) return;
        if (doc.querySelector('style[data-style="' + STYLE_ID + '"]')) return;
        var st = doc.createElement('style');
        st.type = 'text/css';
        st.setAttribute('data-style', STYLE_ID);
        st.textContent =
            '#' + BAR_ID + ' {' +
            '  --mb-fundo: var(--spro-fundo, #ffffff);' +
            '  --mb-fundo-hover: var(--spro-fundo-3, #edf2fa);' +
            '  --mb-ativo-fundo: var(--spro-destaque-medio, #d3e3fd);' +
            '  --mb-ativo-cor: var(--spro-destaque, #0b57d0);' +
            '  --mb-texto: var(--spro-texto, #202124);' +
            '  --mb-suave: var(--spro-suave, #5f6368);' +
            '  --mb-borda: var(--spro-borda, #dadce0);' +
            '  position: fixed;' +
            '  z-index: 2147483000;' +
            '  display: none;' +
            '  flex-direction: column;' +
            '  gap: 3px;' +
            '  padding: 5px 6px;' +
            '  background: var(--mb-fundo);' +
            '  color: var(--mb-texto);' +
            '  border: 1px solid var(--mb-borda);' +
            '  border-radius: 12px;' +
            '  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.16);' +
            '  font: 500 12px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;' +
            '  user-select: none;' +
            '}' +
            '.dark-mode #' + BAR_ID + ', [data-spro-tema="escuro"] #' + BAR_ID + ' {' +
            '  --mb-fundo: var(--spro-fundo, #1f242b);' +
            '  --mb-fundo-hover: var(--spro-fundo-3, #2d343e);' +
            '  --mb-ativo-fundo: var(--spro-destaque-medio, rgba(121, 172, 255, 0.22));' +
            '  --mb-ativo-cor: var(--spro-destaque, #79acff);' +
            '  --mb-texto: var(--spro-texto, #e6edf3);' +
            '  --mb-suave: var(--spro-suave, #9aa4b2);' +
            '  --mb-borda: var(--spro-borda, #363e49);' +
            '  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);' +
            '}' +
            '#' + BAR_ID + '.spro-mb-visivel { display: flex; }' +
            '#' + BAR_ID + ' .spro-mb-linha { display: flex; align-items: center; gap: 2px; }' +
            '#' + BAR_ID + ' .spro-mb-sep { width: 1px; height: 18px; background: var(--mb-borda); margin: 0 3px; flex: none; }' +
            '#' + BAR_ID + ' .spro-mb-btn {' +
            '  display: inline-flex; align-items: center; justify-content: center; gap: 3px;' +
            '  height: 28px; min-width: 28px; padding: 0 5px;' +
            '  border: 1px solid transparent; border-radius: 7px;' +
            '  background: transparent; color: var(--mb-texto); cursor: pointer;' +
            '  font: inherit; transition: background-color 0.12s ease, color 0.12s ease;' +
            '}' +
            '#' + BAR_ID + ' .spro-mb-btn:hover { background: var(--mb-fundo-hover); }' +
            '#' + BAR_ID + ' .spro-mb-btn.is-active { background: var(--mb-ativo-fundo); color: var(--mb-ativo-cor); }' +
            '#' + BAR_ID + ' .spro-mb-btn svg { width: 16px; height: 16px; flex: none; }' +
            '#' + BAR_ID + ' .spro-mb-btn .spro-mb-caret { width: 11px; height: 11px; opacity: 0.75; }' +
            '#' + BAR_ID + ' .spro-mb-estilo {' +
            '  min-width: 118px; max-width: 156px; justify-content: space-between;' +
            '  padding: 0 7px; border-color: var(--mb-borda); border-radius: 8px;' +
            '}' +
            '#' + BAR_ID + ' .spro-mb-estilo-txt {' +
            '  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; flex: 1;' +
            '}' +
            '#' + BAR_ID + ' .spro-mb-popover {' +
            '  position: absolute; top: calc(100% + 5px); left: 0;' +
            '  background: var(--mb-fundo); color: var(--mb-texto);' +
            '  border: 1px solid var(--mb-borda); border-radius: 10px;' +
            '  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);' +
            '  padding: 6px; z-index: 2;' +
            '}' +
            '#' + BAR_ID + ' .spro-mb-lista-estilos {' +
            '  width: 240px; max-height: 240px; overflow-y: auto; overscroll-behavior: contain; display: block;' +
            '}' +
            '#' + BAR_ID + ' .spro-mb-grupo-titulo {' +
            '  display: block; box-sizing: border-box;' +
            '  font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em;' +
            '  color: var(--mb-suave); padding: 6px 8px 3px; line-height: 1.2;' +
            '}' +
            '#' + BAR_ID + ' .spro-mb-item-estilo {' +
            '  display: block; box-sizing: border-box; width: 100%; height: auto; min-height: 28px;' +
            '  margin: 1px 0; text-align: left; border: 0; border-radius: 6px;' +
            '  background: transparent; color: var(--mb-texto); padding: 5px 8px;' +
            '  font: 400 12.5px/1.35 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;' +
            '  cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;' +
            '}' +
            '#' + BAR_ID + ' .spro-mb-item-estilo:hover { background: var(--mb-fundo-hover); }' +
            '#' + BAR_ID + ' .spro-mb-grade-cores { display: grid; grid-template-columns: repeat(5, 22px); gap: 5px; }' +
            '#' + BAR_ID + ' .spro-mb-cor {' +
            '  width: 22px; height: 22px; border-radius: 6px; border: 1px solid var(--mb-borda);' +
            '  cursor: pointer; padding: 0; transition: transform 0.1s ease;' +
            '}' +
            '#' + BAR_ID + ' .spro-mb-cor:hover { transform: scale(1.12); }' +
            '#' + BAR_ID + ' .spro-mb-cor-limpar {' +
            '  grid-column: 1 / -1; height: 24px; border-radius: 6px; border: 1px solid var(--mb-borda);' +
            '  background: transparent; color: var(--mb-texto); font-size: 11px; cursor: pointer;' +
            '}' +
            '#' + BAR_ID + ' .spro-mb-cor-limpar:hover { background: var(--mb-fundo-hover); }' +
            '#' + BAR_ID + ' .spro-mb-alinhar-grid { display: flex; gap: 3px; }';
        doc.head.appendChild(st);
    }

    /**
     * Calcula a posicao ideal (fixed) para a mini barra acima ou abaixo da selecao,
     * mantendo-a sempre dentro dos limites da viewport.
     */
    function calcularPosicao(selRect, barW, barH, vpW, vpH) {
        var w = barW || 260;
        var h = barH || 70;
        var vw = vpW || 1200;
        var vh = vpH || 800;

        var left = selRect.left + (selRect.width / 2) - (w / 2);
        left = Math.max(MARGEM_VP, Math.min(left, Math.max(MARGEM_VP, vw - w - MARGEM_VP)));

        var acima = selRect.top - h - FOLGA_SELECAO;
        var top;
        if (acima >= MARGEM_VP) {
            top = acima;
        } else {
            var abaixo = selRect.bottom + FOLGA_SELECAO;
            top = Math.min(abaixo, Math.max(MARGEM_VP, vh - h - MARGEM_VP));
        }

        return { left: Math.round(left), top: Math.round(top) };
    }

    function fecharPopover() {
        if (popoverAtual && popoverAtual.parentNode) {
            popoverAtual.parentNode.removeChild(popoverAtual);
        }
        popoverAtual = null;
    }

    function ocultar() {
        fecharPopover();
        if (barraEl) barraEl.classList.remove('spro-mb-visivel');
        ativo = false;
    }

    function obterEditorAtual() {
        if (typeof SeiProEditorAdapter !== 'undefined' && typeof SeiProEditorAdapter.getInstance === 'function') {
            return SeiProEditorAdapter.getInstance();
        }
        return null;
    }

    function listarEstilosDisponiveis(doc) {
        var root = doc || document;
        var nomes = [];
        var vistos = {};
        var adicionar = function (n) {
            var limpo = String(n || '').trim();
            if (!limpo || vistos[limpo]) return;
            vistos[limpo] = true;
            nomes.push(limpo);
        };

        // 1) CK5: le opcoes do dropdown de estilos se ja estiver renderizado no DOM
        var dd = root.querySelector('.ck-dropdown[data-spro-estilos-dropdown="1"]');
        if (dd) {
            var labels = dd.querySelectorAll('.ck-dropdown__panel ul.ck-list > li:not(.spro-estilos-cabecalho) .ck-button__label');
            for (var i = 0; i < labels.length; i++) adicionar(labels[i].textContent);
        }

        // 2) CK5: fallback via configuracao do editor (styles / estilo / style)
        if (!nomes.length) {
            var ed = obterEditorAtual();
            if (ed && ed.config && typeof ed.config.get === 'function') {
                var defs = ed.config.get('style.definitions') || ed.config.get('estilos') || ed.config.get('seiEstilos');
                if (Array.isArray(defs)) {
                    for (var j = 0; j < defs.length; j++) {
                        adicionar(typeof defs[j] === 'string' ? defs[j] : (defs[j] && (defs[j].name || defs[j].nome || defs[j].classe)));
                    }
                }
            }
        }

        // 3) CK4 / global SEI Pro: stylesEditor salvo em opcoes
        if (!nomes.length && typeof window.getOptionsPro === 'function') {
            var lista = window.getOptionsPro('stylesEditor');
            if (Array.isArray(lista)) {
                for (var k = 0; k < lista.length; k++) adicionar(lista[k]);
            }
        }

        return nomes;
    }

    function lerEstiloAtual(doc) {
        var root = doc || document;
        var dd = root.querySelector('.ck-dropdown[data-spro-estilos-dropdown="1"] > .ck-dropdown__button .ck-button__label');
        if (dd && dd.textContent && dd.textContent.trim()) {
            return dd.textContent.trim();
        }
        var ed = obterEditorAtual();
        if (ed && typeof SeiProEditorAdapter !== 'undefined' && typeof SeiProEditorAdapter.getSelectionParagraph === 'function') {
            try {
                var p = SeiProEditorAdapter.getSelectionParagraph(ed);
                var cls = p && p.getAttribute ? (p.getAttribute('class') || '').trim().split(/\s+/)[0] : '';
                if (cls) return cls;
            } catch (e) { /* ignora */ }
        }
        return 'Estilo';
    }

    function aplicarEstiloSelecionado(nome) {
        var ed = obterEditorAtual();
        if (!ed || !nome) return;

        // 1) Tenta clicar diretamente no item correspondente do dropdown nativo CK5
        var aplicou = false;
        var dd = document.querySelector('.ck-dropdown[data-spro-estilos-dropdown="1"]');
        if (dd) {
            var itens = dd.querySelectorAll('.ck-dropdown__panel ul.ck-list > li:not(.spro-estilos-cabecalho) button.ck-button');
            for (var i = 0; i < itens.length; i++) {
                var lbl = itens[i].querySelector('.ck-button__label');
                if (lbl && lbl.textContent.trim() === nome) {
                    itens[i].click();
                    aplicou = true;
                    break;
                }
            }
        }

        // 2) Fallback: aplica classe no paragrafo da selecao via SeiProGhs (CK5) ou CK4
        if (!aplicou) {
            SeiProEditorAdapter.withEdit(ed, function () {
                if (ed.commands && ed.commands.get && ed.commands.get('style')) {
                    try { ed.execute('style', { value: nome }); aplicou = true; } catch (e) {}
                }
                if (!aplicou && typeof window.SeiProGhs !== 'undefined' && typeof window.SeiProGhs.addClasse === 'function') {
                    var p = SeiProEditorAdapter.getSelectionParagraph(ed);
                    if (p) {
                        window.SeiProGhs.addClasse(ed, p, nome);
                        aplicou = true;
                    }
                } else if (!aplicou && ed.getSelection) {
                    try {
                        var start = ed.getSelection().getStartElement();
                        if (start && start.$) {
                            var bloco = start.$.closest ? start.$.closest('p, div, h1, h2, h3, h4, td, th') : start.$;
                            if (bloco) bloco.setAttribute('class', nome);
                        }
                    } catch (e) {}
                }
            });
        }

        if (typeof window.SeiProEstilosFrequentes !== 'undefined' && typeof window.SeiProEstilosFrequentes.registrarUsoEstilo === 'function') {
            window.SeiProEstilosFrequentes.registrarUsoEstilo(nome);
        }
        if (estiloBtnLabel) estiloBtnLabel.textContent = nome;
    }

    function aplicarCor(tipo, hex) {
        var ed = obterEditorAtual();
        if (!ed) return;
        var cmdCk5 = tipo === 'fundo' ? 'fontBackgroundColor' : 'fontColor';
        var propCss = tipo === 'fundo' ? 'background-color' : 'color';

        if (ed.execute && ed.commands && ed.commands.get && ed.commands.get(cmdCk5)) {
            try {
                ed.execute(cmdCk5, hex ? { value: hex } : {});
                return;
            } catch (e) { /* tenta fallback */ }
        }

        // CK4 fallback
        if (typeof window.CKEDITOR !== 'undefined' && ed.applyStyle) {
            try {
                var styles = {};
                styles[propCss] = hex || 'inherit';
                var st = new window.CKEDITOR.style({ element: 'span', styles: styles });
                if (hex) ed.applyStyle(st);
                else ed.removeStyle(st);
            } catch (e) { /* ignora */ }
        }
    }

    function executarComando(cmd) {
        var ed = obterEditorAtual();
        if (!ed) return;
        if (typeof SeiProEditorAdapter !== 'undefined' && typeof SeiProEditorAdapter.execCommand === 'function') {
            SeiProEditorAdapter.execCommand(ed, cmd);
        } else if (ed.execute) {
            try { ed.execute(cmd); } catch (e) {}
        } else if (ed.execCommand) {
            try { ed.execCommand(cmd); } catch (e) {}
        }
        atualizarEstados();
    }

    function atualizarEstados() {
        var ed = obterEditorAtual();
        var comandos = ['bold', 'italic', 'underline', 'numberedList', 'bulletedList'];
        for (var i = 0; i < comandos.length; i++) {
            var cmd = comandos[i];
            var btn = botoesEstado[cmd];
            if (!btn) continue;
            var ligado = false;
            if (ed && ed.commands && typeof ed.commands.get === 'function') {
                var c = ed.commands.get(cmd);
                ligado = !!(c && c.value);
            } else if (ed && typeof ed.getCommand === 'function') {
                var c4 = ed.getCommand(cmd.toLowerCase());
                ligado = !!(c4 && c4.state === 1);
            }
            btn.classList.toggle('is-active', ligado);
        }
        if (estiloBtnLabel) {
            estiloBtnLabel.textContent = lerEstiloAtual(document);
        }
    }

    function criarBotao(doc, opcoes) {
        var btn = doc.createElement('button');
        btn.type = 'button';
        btn.className = 'spro-mb-btn' + (opcoes.classeExtra ? ' ' + opcoes.classeExtra : '');
        btn.title = opcoes.titulo || '';
        btn.setAttribute('aria-label', opcoes.titulo || '');
        btn.addEventListener('mousedown', function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
        });
        btn.addEventListener('click', function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            if (typeof opcoes.onClick === 'function') opcoes.onClick(btn);
        });
        if (opcoes.icone) {
            var wrap = doc.createElement('span');
            wrap.style.display = 'inline-flex';
            wrap.innerHTML = opcoes.icone;
            btn.appendChild(wrap.firstChild);
        }
        if (opcoes.comCaret) {
            var caretWrap = doc.createElement('span');
            caretWrap.innerHTML = ICONES.chevron;
            var svg = caretWrap.firstChild;
            if (svg) svg.setAttribute('class', 'spro-mb-caret');
            btn.appendChild(svg);
        }
        return btn;
    }

    function abrirPopover(ancoraBtn, montarConteudo) {
        var jaAberto = popoverAtual && popoverAtual._ancora === ancoraBtn;
        fecharPopover();
        if (jaAberto || !barraEl) return;

        var doc = barraEl.ownerDocument;
        var pop = doc.createElement('div');
        pop.className = 'spro-mb-popover';
        pop._ancora = ancoraBtn;
        pop.addEventListener('mousedown', function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
        });
        montarConteudo(pop, doc);
        barraEl.appendChild(pop);
        popoverAtual = pop;

        // Alinha popover sob o botao sem sair da mini barra / viewport
        var leftBtn = ancoraBtn.offsetLeft;
        var maxLeft = Math.max(0, barraEl.offsetWidth - pop.offsetWidth);
        pop.style.left = Math.min(leftBtn, maxLeft) + 'px';
    }

    function abrirPopoverEstilos(ancoraBtn) {
        abrirPopover(ancoraBtn, function (pop, doc) {
            var lista = doc.createElement('div');
            lista.className = 'spro-mb-lista-estilos';
            var todos = listarEstilosDisponiveis(doc);

            if (!todos.length) {
                // Se o CK5 ainda nao populou a lista lazy, abre o seletor nativo da barra principal
                fecharPopover();
                var nativo = doc.querySelector('.ck-dropdown[data-spro-estilos-dropdown="1"] > .ck-dropdown__button');
                if (nativo) nativo.click();
                return;
            }

            var ordenado = { frequentes: [], outros: todos.slice().sort() };
            if (typeof window.SeiProEstilosFrequentes !== 'undefined' && typeof window.SeiProEstilosFrequentes.ordenarEstilos === 'function') {
                ordenado = window.SeiProEstilosFrequentes.ordenarEstilos(todos, window.SeiProEstilosFrequentes.lerUso());
            }

            var addGrupo = function (titulo, itens) {
                if (!itens.length) return;
                if (titulo) {
                    var h = doc.createElement('div');
                    h.className = 'spro-mb-grupo-titulo';
                    h.textContent = titulo;
                    lista.appendChild(h);
                }
                for (var i = 0; i < itens.length; i++) {
                    (function (nome) {
                        var item = doc.createElement('button');
                        item.type = 'button';
                        item.className = 'spro-mb-item-estilo';
                        item.textContent = nome;
                        item.title = nome;
                        item.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
                        item.addEventListener('click', function (ev) {
                            ev.preventDefault();
                            ev.stopPropagation();
                            aplicarEstiloSelecionado(nome);
                            fecharPopover();
                        });
                        lista.appendChild(item);
                    })(itens[i]);
                }
            };

            if (ordenado.frequentes.length) {
                addGrupo('Mais usados', ordenado.frequentes);
                addGrupo('Outros estilos (A\u2013Z)', ordenado.outros);
            } else {
                addGrupo('', ordenado.outros);
            }

            pop.appendChild(lista);
        });
    }

    function abrirPopoverCores(ancoraBtn, tipo) {
        var paleta = tipo === 'fundo' ? CORES_FUNDO : CORES_TEXTO;
        abrirPopover(ancoraBtn, function (pop, doc) {
            var grade = doc.createElement('div');
            grade.className = 'spro-mb-grade-cores';
            for (var i = 0; i < paleta.length; i++) {
                (function (cor) {
                    var b = doc.createElement('button');
                    b.type = 'button';
                    if (!cor.valor) {
                        b.className = 'spro-mb-cor-limpar';
                        b.textContent = cor.nome;
                    } else {
                        b.className = 'spro-mb-cor';
                        b.style.backgroundColor = cor.valor;
                        b.title = cor.nome;
                    }
                    b.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
                    b.addEventListener('click', function (ev) {
                        ev.preventDefault();
                        ev.stopPropagation();
                        aplicarCor(tipo, cor.valor);
                        fecharPopover();
                    });
                    grade.appendChild(b);
                })(paleta[i]);
            }
            pop.appendChild(grade);
        });
    }

    function abrirPopoverAlinhamento(ancoraBtn) {
        var opcoes = [
            { modo: 'left', titulo: 'Alinhar \u00E0 esquerda', icone: ICONES.alignLeft },
            { modo: 'center', titulo: 'Centralizar', icone: ICONES.alignCenter },
            { modo: 'right', titulo: 'Alinhar \u00E0 direita', icone: ICONES.alignRight },
            { modo: 'justify', titulo: 'Justificar', icone: ICONES.alignJustify }
        ];
        abrirPopover(ancoraBtn, function (pop, doc) {
            var row = doc.createElement('div');
            row.className = 'spro-mb-alinhar-grid';
            for (var i = 0; i < opcoes.length; i++) {
                (function (op) {
                    row.appendChild(criarBotao(doc, {
                        titulo: op.titulo,
                        icone: op.icone,
                        onClick: function (btn) {
                            if (typeof window.setAlignText === 'function') {
                                window.setAlignText(btn, op.modo);
                            } else {
                                executarComando('alignment:' + op.modo);
                            }
                            fecharPopover();
                        }
                    }));
                })(opcoes[i]);
            }
            pop.appendChild(row);
        });
    }

    function garantirBarra(doc) {
        if (barraEl && barraEl.ownerDocument === doc && barraEl.isConnected) return barraEl;
        injetarCss(doc);

        var el = doc.createElement('div');
        el.id = BAR_ID;
        el.setAttribute('data-spro-ui', '');
        el.setAttribute('role', 'toolbar');
        el.setAttribute('aria-label', 'Formata\u00E7\u00E3o r\u00E1pida');
        el.addEventListener('mousedown', function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
        });

        var sep = function () {
            var s = doc.createElement('span');
            s.className = 'spro-mb-sep';
            return s;
        };

        // --- Linha 1: Estilo, Recuo (-/+), Listas ---
        var l1 = doc.createElement('div');
        l1.className = 'spro-mb-linha';

        var btnEstilo = criarBotao(doc, {
            classeExtra: 'spro-mb-estilo',
            titulo: 'Estilo de texto',
            comCaret: true,
            onClick: function (b) { abrirPopoverEstilos(b); }
        });
        estiloBtnLabel = doc.createElement('span');
        estiloBtnLabel.className = 'spro-mb-estilo-txt';
        estiloBtnLabel.textContent = 'Estilo';
        btnEstilo.insertBefore(estiloBtnLabel, btnEstilo.firstChild);
        l1.appendChild(btnEstilo);
        l1.appendChild(sep());

        l1.appendChild(criarBotao(doc, {
            titulo: 'Diminuir recuo',
            icone: ICONES.outdent,
            onClick: function () { fecharPopover(); executarComando('outdent'); }
        }));
        l1.appendChild(criarBotao(doc, {
            titulo: 'Aumentar recuo',
            icone: ICONES.indent,
            onClick: function () { fecharPopover(); executarComando('indent'); }
        }));
        l1.appendChild(sep());

        botoesEstado.numberedList = criarBotao(doc, {
            titulo: 'Lista numerada',
            icone: ICONES.numberedList,
            onClick: function () { fecharPopover(); executarComando('numberedList'); }
        });
        botoesEstado.bulletedList = criarBotao(doc, {
            titulo: 'Lista com marcadores',
            icone: ICONES.bulletedList,
            onClick: function () { fecharPopover(); executarComando('bulletedList'); }
        });
        l1.appendChild(botoesEstado.numberedList);
        l1.appendChild(botoesEstado.bulletedList);

        // --- Linha 2: N, I, S, Alinhar, Cor de fundo, Cor do texto ---
        var l2 = doc.createElement('div');
        l2.className = 'spro-mb-linha';

        botoesEstado.bold = criarBotao(doc, {
            titulo: 'Negrito',
            icone: ICONES.bold,
            onClick: function () { fecharPopover(); executarComando('bold'); }
        });
        botoesEstado.italic = criarBotao(doc, {
            titulo: 'It\u00E1lico',
            icone: ICONES.italic,
            onClick: function () { fecharPopover(); executarComando('italic'); }
        });
        botoesEstado.underline = criarBotao(doc, {
            titulo: 'Sublinhado',
            icone: ICONES.underline,
            onClick: function () { fecharPopover(); executarComando('underline'); }
        });
        l2.appendChild(botoesEstado.bold);
        l2.appendChild(botoesEstado.italic);
        l2.appendChild(botoesEstado.underline);
        l2.appendChild(sep());

        l2.appendChild(criarBotao(doc, {
            titulo: 'Alinhar texto',
            icone: ICONES.alignJustify,
            comCaret: true,
            onClick: function (b) { abrirPopoverAlinhamento(b); }
        }));
        l2.appendChild(sep());

        l2.appendChild(criarBotao(doc, {
            titulo: 'Cor de fundo',
            icone: ICONES.fontBg,
            comCaret: true,
            onClick: function (b) { abrirPopoverCores(b, 'fundo'); }
        }));
        l2.appendChild(criarBotao(doc, {
            titulo: 'Cor do texto',
            icone: ICONES.fontColor,
            comCaret: true,
            onClick: function (b) { abrirPopoverCores(b, 'texto'); }
        }));

        el.appendChild(l1);
        el.appendChild(l2);
        doc.body.appendChild(el);
        barraEl = el;
        return el;
    }

    function obterRectSelecaoAtiva(docAlvo, iframeEl) {
        var win = docAlvo.defaultView || window;
        var sel = win && win.getSelection ? win.getSelection() : null;
        if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;
        if (!String(sel.toString() || '').trim()) return null;

        var ancora = sel.anchorNode;
        var elAncora = ancora && ancora.nodeType === 1 ? ancora : (ancora ? ancora.parentElement : null);
        if (!elAncora) return null;

        // No CK5, a selecao precisa estar dentro de uma area editavel do editor
        if (!iframeEl) {
            if (!elAncora.closest || !elAncora.closest('.ck-editor__editable_inline')) return null;
        }

        var range = sel.getRangeAt(0);
        var rect = range.getBoundingClientRect();
        if (!rect || (rect.width === 0 && rect.height === 0)) return null;

        if (iframeEl && iframeEl.getBoundingClientRect) {
            var ir = iframeEl.getBoundingClientRect();
            return {
                left: ir.left + rect.left,
                top: ir.top + rect.top,
                right: ir.left + rect.right,
                bottom: ir.top + rect.bottom,
                width: rect.width,
                height: rect.height
            };
        }
        return rect;
    }

    function mostrarParaSelecao(docPai, selRect) {
        if (!selRect || !docPai || !docPai.body) {
            ocultar();
            return false;
        }
        var barra = garantirBarra(docPai);
        fecharPopover();
        atualizarEstados();
        barra.classList.add('spro-mb-visivel');

        var vw = (docPai.defaultView && docPai.defaultView.innerWidth) || 1200;
        var vh = (docPai.defaultView && docPai.defaultView.innerHeight) || 800;
        var pos = calcularPosicao(selRect, barra.offsetWidth || 268, barra.offsetHeight || 72, vw, vh);
        barra.style.left = pos.left + 'px';
        barra.style.top = pos.top + 'px';
        ativo = true;
        return true;
    }

    function agendarAvaliacao(docAlvo, iframeEl) {
        if (timerSelecao) clearTimeout(timerSelecao);
        timerSelecao = setTimeout(function () {
            timerSelecao = null;
            var rect = obterRectSelecaoAtiva(docAlvo, iframeEl);
            if (rect) mostrarParaSelecao(document, rect);
            else ocultar();
        }, 160);
    }

    function vincularIframesCK4() {
        var iframes = document.querySelectorAll('iframe.cke_wysiwyg_frame');
        for (var i = 0; i < iframes.length; i++) {
            var ifr = iframes[i];
            if (iframesVinculados && iframesVinculados.has(ifr)) continue;
            try {
                var iDoc = ifr.contentDocument;
                if (!iDoc || !iDoc.body) continue;
                if (iframesVinculados) iframesVinculados.add(ifr);
                (function (d, frame) {
                    d.addEventListener('mouseup', function () { agendarAvaliacao(d, frame); });
                    d.addEventListener('keyup', function (ev) {
                        if (ev.key === 'Escape') { ocultar(); return; }
                        if (ev.shiftKey || ev.key === 'a' || ev.key === 'A') agendarAvaliacao(d, frame);
                        else if (ativo) ocultar();
                    });
                })(iDoc, ifr);
            } catch (e) { /* iframe inacessivel */ }
        }
    }

    window.initMiniToolbarPro = function () {
        if (iniciado) {
            vincularIframesCK4();
            return;
        }
        iniciado = true;

        document.addEventListener('mouseup', function (ev) {
            var alvo = ev.target;
            if (barraEl && alvo && barraEl.contains(alvo)) return;
            agendarAvaliacao(document, null);
        }, true);

        document.addEventListener('keyup', function (ev) {
            if (ev.key === 'Escape') { ocultar(); return; }
            if (ev.shiftKey || ((ev.ctrlKey || ev.metaKey) && (ev.key === 'a' || ev.key === 'A'))) {
                agendarAvaliacao(document, null);
            } else if (ativo) {
                ocultar();
            }
        }, true);

        document.addEventListener('mousedown', function (ev) {
            var alvo = ev.target;
            if (barraEl && alvo && barraEl.contains(alvo)) return;
            if (ativo) ocultar();
        }, true);

        window.addEventListener('scroll', function (ev) {
            if (!ativo) return;
            var alvo = ev && ev.target;
            if (barraEl && alvo && (alvo === barraEl || (barraEl.contains && barraEl.contains(alvo)))) return;
            ocultar();
        }, true);

        vincularIframesCK4();
    };

    window.SeiProMiniToolbar = {
        calcularPosicao: calcularPosicao,
        mostrarParaSelecao: mostrarParaSelecao,
        ocultar: ocultar,
        listarEstilosDisponiveis: listarEstilosDisponiveis,
        CORES_TEXTO: CORES_TEXTO,
        CORES_FUNDO: CORES_FUNDO
    };

    if (typeof SeiProEditorAdapter !== 'undefined' && typeof SeiProEditorAdapter.registerFeature === 'function') {
        SeiProEditorAdapter.registerFeature({
            id: 'mini-toolbar',
            init: function () {
                if (typeof window.checkConfigValue !== 'function' || window.checkConfigValue('minibarraeditor')) {
                    window.initMiniToolbarPro();
                }
            }
        });
    }
})();
