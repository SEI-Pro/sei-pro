/**
 * SEI Pro - Editor feature: styles-frequentes
 *
 * Ordena o seletor de estilos do editor (CKEditor 5 no SEI 5 e CKEditor 4 no
 * SEI 3/4) exibindo no topo os estilos mais usados com frequencia pelo usuario,
 * seguidos pelos demais em ordem alfabetica.
 *
 * Compatibilidade CK4 / CK5:
 *   - Reordena apenas os nos <li> existentes no painel do seletor, preservando
 *     todos os listeners nativos do CKEditor.
 *   - Persiste a contagem de uso em localStorage por origem do SEI
 *     (cada orgao possui seu proprio catalogo de estilos).
 *   - Todo texto acentuado usa escape \uXXXX (ASCII puro).
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'spro_estilos_frequentes_v1';
    var LIMITE_FREQUENTES = 8;
    var ATTR_DROPDOWN = 'data-spro-estilos-dropdown';
    var ATTR_BINDS = 'data-spro-estilos-bind';
    var CLASS_CABECALHO = 'spro-estilos-cabecalho';
    var CLASS_FREQUENTE = 'spro-estilos-frequente';
    var STYLE_ID = 'seipro-estilos-frequentes';

    var colador = typeof Intl !== 'undefined' && Intl.Collator
        ? new Intl.Collator('pt-BR', { sensitivity: 'base', numeric: true })
        : null;

    function compararAlfa(a, b) {
        if (colador) return colador.compare(a, b);
        return String(a).toLowerCase().localeCompare(String(b).toLowerCase());
    }

    function lerUso(storage) {
        var arm = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
        if (!arm) return {};
        try {
            var bruto = arm.getItem(STORAGE_KEY);
            if (!bruto) return {};
            var parsed = JSON.parse(bruto);
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
            var limpo = {};
            var chaves = Object.keys(parsed);
            for (var i = 0; i < chaves.length; i++) {
                var k = chaves[i];
                var v = parsed[k];
                if (typeof v === 'number' && v > 0) {
                    limpo[k] = { count: Math.floor(v), last: 0 };
                } else if (v && typeof v === 'object' && typeof v.count === 'number' && v.count > 0) {
                    limpo[k] = {
                        count: Math.floor(v.count),
                        last: typeof v.last === 'number' ? v.last : 0
                    };
                }
            }
            return limpo;
        } catch (e) {
            return {};
        }
    }

    function gravarUso(mapa, storage) {
        var arm = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
        if (!arm) return;
        try {
            arm.setItem(STORAGE_KEY, JSON.stringify(mapa));
        } catch (e) {
            /* storage indisponivel ou cheio */
        }
    }

    function registrarUsoEstilo(nome, storage, agora) {
        var limpo = String(nome || '').trim();
        if (!limpo) return;
        var mapa = lerUso(storage);
        var atual = mapa[limpo] || { count: 0, last: 0 };
        mapa[limpo] = {
            count: atual.count + 1,
            last: typeof agora === 'number' ? agora : Date.now()
        };
        gravarUso(mapa, storage);
        return mapa;
    }

    function limparUsoEstilos(storage) {
        var arm = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
        if (!arm) return;
        try {
            arm.removeItem(STORAGE_KEY);
        } catch (e) {
            /* ignora */
        }
    }

    /**
     * Separa a lista de estilos disponiveis em:
     *   - frequentes: top N estilos com count > 0 (por count desc, last desc, alfa)
     *   - outros: todos os demais estilos em ordem alfabetica
     */
    function ordenarEstilos(nomes, mapaUso, limite) {
        var maxFreq = typeof limite === 'number' && limite >= 0 ? limite : LIMITE_FREQUENTES;
        var uso = mapaUso || {};
        var unicos = [];
        var vistos = {};
        for (var i = 0; i < nomes.length; i++) {
            var n = String(nomes[i] || '').trim();
            if (!n || vistos[n]) continue;
            vistos[n] = true;
            unicos.push(n);
        }

        var comUso = [];
        var semUso = [];
        for (var j = 0; j < unicos.length; j++) {
            var nome = unicos[j];
            var reg = uso[nome];
            if (reg && reg.count > 0 && maxFreq > 0) {
                comUso.push(nome);
            } else {
                semUso.push(nome);
            }
        }

        comUso.sort(function (a, b) {
            var ra = uso[a];
            var rb = uso[b];
            if (rb.count !== ra.count) return rb.count - ra.count;
            if (rb.last !== ra.last) return rb.last - ra.last;
            return compararAlfa(a, b);
        });

        var frequentes = comUso.slice(0, maxFreq);
        var excedentes = comUso.slice(maxFreq);
        var outros = semUso.concat(excedentes);
        outros.sort(compararAlfa);

        return {
            frequentes: frequentes,
            outros: outros
        };
    }

    function injetarCss(doc) {
        if (!doc || !doc.head) return;
        if (doc.querySelector('style[data-style="' + STYLE_ID + '"]')) return;
        var st = doc.createElement('style');
        st.type = 'text/css';
        st.setAttribute('data-style', STYLE_ID);
        st.textContent =
            '.' + CLASS_CABECALHO + ' {' +
            '  display: flex !important;' +
            '  align-items: center;' +
            '  justify-content: space-between;' +
            '  gap: 8px;' +
            '  padding: 5px 10px 4px !important;' +
            '  margin: 0 !important;' +
            '  font: 600 10px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif !important;' +
            '  letter-spacing: 0.04em;' +
            '  text-transform: uppercase;' +
            '  color: #5f6368 !important;' +
            '  background: #f4f6f8 !important;' +
            '  border-top: 1px solid #e0e3e7;' +
            '  border-bottom: 1px solid #e0e3e7;' +
            '  list-style: none !important;' +
            '  cursor: default;' +
            '  user-select: none;' +
            '}' +
            '.' + CLASS_CABECALHO + ':first-child { border-top: none; }' +
            '.' + CLASS_CABECALHO + ' .spro-estilos-limpar {' +
            '  border: none;' +
            '  background: transparent;' +
            '  padding: 1px 4px;' +
            '  margin: 0;' +
            '  font: 600 10px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;' +
            '  text-transform: none;' +
            '  letter-spacing: 0;' +
            '  color: #1a73e8;' +
            '  cursor: pointer;' +
            '  border-radius: 3px;' +
            '}' +
            '.' + CLASS_CABECALHO + ' .spro-estilos-limpar:hover { background: rgba(26,115,232,0.12); }' +
            '.dark-mode .' + CLASS_CABECALHO + ', [data-spro-tema="escuro"] .' + CLASS_CABECALHO + ' {' +
            '  color: #a8b0b8 !important;' +
            '  background: #24282d !important;' +
            '  border-color: #383e46;' +
            '}' +
            '.dark-mode .' + CLASS_CABECALHO + ' .spro-estilos-limpar, [data-spro-tema="escuro"] .' + CLASS_CABECALHO + ' .spro-estilos-limpar {' +
            '  color: #79acff;' +
            '}';
        doc.head.appendChild(st);
    }

    function criarCabecalho(doc, texto, comBotaoLimpar, aoLimpar) {
        var li = doc.createElement('li');
        li.className = CLASS_CABECALHO;
        li.setAttribute('role', 'presentation');
        var span = doc.createElement('span');
        span.textContent = texto;
        li.appendChild(span);

        if (comBotaoLimpar) {
            var btn = doc.createElement('button');
            btn.type = 'button';
            btn.className = 'spro-estilos-limpar';
            btn.textContent = 'Limpar';
            btn.title = 'Limpar lista de estilos mais usados';
            btn.addEventListener('mousedown', function (ev) {
                ev.preventDefault();
                ev.stopPropagation();
            });
            btn.addEventListener('click', function (ev) {
                ev.preventDefault();
                ev.stopPropagation();
                if (typeof aoLimpar === 'function') aoLimpar();
            });
            li.appendChild(btn);
        }
        return li;
    }

    /**
     * Reordena qualquer lista <ul> de itens de estilo (funciona para CK5 e CK4).
     */
    function reordenarLista(listaEl, extrairNome, storage) {
        if (!listaEl || !listaEl.ownerDocument) return false;
        var doc = listaEl.ownerDocument;
        injetarCss(doc);

        // Remove cabecalhos anteriores inseridos por este modulo
        var antigos = listaEl.querySelectorAll('.' + CLASS_CABECALHO);
        for (var r = 0; r < antigos.length; r++) {
            antigos[r].parentNode.removeChild(antigos[r]);
        }

        var itens = [];
        var porNome = {};
        var nomes = [];
        for (var child = listaEl.firstElementChild; child; child = child.nextElementSibling) {
            if (child.tagName !== 'LI') continue;
            var nome = extrairNome(child);
            if (!nome) continue;
            itens.push({ el: child, nome: nome });
            if (!porNome[nome]) {
                porNome[nome] = child;
                nomes.push(nome);
            }
        }
        if (nomes.length < 2) return false;

        var mapaUso = lerUso(storage);
        var ordenado = ordenarEstilos(nomes, mapaUso, LIMITE_FREQUENTES);

        var aoLimpar = function () {
            limparUsoEstilos(storage);
            reordenarLista(listaEl, extrairNome, storage);
        };

        if (ordenado.frequentes.length > 0) {
            listaEl.appendChild(criarCabecalho(doc, 'Mais usados', true, aoLimpar));
            for (var f = 0; f < ordenado.frequentes.length; f++) {
                var elF = porNome[ordenado.frequentes[f]];
                if (elF) {
                    elF.classList.add(CLASS_FREQUENTE);
                    listaEl.appendChild(elF);
                }
            }
            if (ordenado.outros.length > 0) {
                listaEl.appendChild(criarCabecalho(doc, 'Outros estilos (A\u2013Z)', false));
            }
        }

        for (var o = 0; o < ordenado.outros.length; o++) {
            var elO = porNome[ordenado.outros[o]];
            if (elO) {
                elO.classList.remove(CLASS_FREQUENTE);
                listaEl.appendChild(elO);
            }
        }

        return true;
    }

    // ------------------------------------------------------------------------
    // Integracao CKEditor 5 (SEI 5)
    // ------------------------------------------------------------------------

    function textoDoBotaoDropdownCK5(dropdown) {
        var btn = dropdown.querySelector(':scope > .ck-dropdown__button, :scope > button.ck-button');
        if (!btn) return '';
        var partes = [
            btn.getAttribute('aria-label') || '',
            btn.getAttribute('data-cke-tooltip-text') || '',
            btn.getAttribute('title') || '',
            (btn.querySelector('.ck-button__label') || btn).textContent || ''
        ];
        return partes.join(' ').trim();
    }

    function extrairNomeItemCK5(li) {
        var label = li.querySelector('.ck-button__label');
        var txt = (label ? label.textContent : li.textContent) || '';
        return txt.trim();
    }

    function listaPareceEstilosSei(listaEl) {
        if (!listaEl) return false;
        var itens = listaEl.querySelectorAll(':scope > li');
        if (itens.length < 3) return false;
        var validos = 0;
        var zoomOuNumero = 0;
        for (var i = 0; i < itens.length; i++) {
            var n = extrairNomeItemCK5(itens[i]);
            if (!n) continue;
            validos++;
            if (/^\d+\s*%?$/.test(n) || /^[\d.,]+\s*(pt|px)$/i.test(n)) {
                zoomOuNumero++;
            }
        }
        if (validos < 3) return false;
        if (zoomOuNumero === validos) return false;
        // Se ao menos 2 itens tem underscore (padrao SEI: Justificar_t12, Texto_Justificado...)
        // ou o nome contem palavras tipicas de estilo SEI, confirma.
        var comUnderscore = 0;
        for (var j = 0; j < itens.length; j++) {
            var t = extrairNomeItemCK5(itens[j]);
            if (t.indexOf('_') !== -1 || /^(Texto|Tabela|Item|Paragrafo|Citacao|Justificar|Centralizar|Alinhar)/i.test(t)) {
                comUnderscore++;
            }
        }
        return comUnderscore >= 2;
    }

    function ehDropdownEstilosCK5(dropdown) {
        if (!dropdown || !dropdown.classList || !dropdown.classList.contains('ck-dropdown')) return false;
        if (dropdown.getAttribute(ATTR_DROPDOWN) === '1') return true;
        if (dropdown.classList.contains('ck-style-dropdown')) return true;
        var textoBtn = textoDoBotaoDropdownCK5(dropdown);
        if (/escolha\s+o\s+estilo|\bestilos?\b/i.test(textoBtn)) return true;
        var lista = dropdown.querySelector('.ck-dropdown__panel ul.ck-list, .ck-dropdown__panel .ck-list');
        if (lista && listaPareceEstilosSei(lista)) return true;
        return false;
    }

    function vincularListaCK5(listaEl, storage) {
        if (!listaEl) return;
        if (listaEl.getAttribute(ATTR_BINDS) !== '1') {
            listaEl.setAttribute(ATTR_BINDS, '1');
            listaEl.addEventListener('click', function (ev) {
                var alvo = ev.target;
                if (!alvo || typeof alvo.closest !== 'function') return;
                if (alvo.closest('.' + CLASS_CABECALHO)) return;
                var li = alvo.closest('li');
                if (!li || li.parentElement !== listaEl) return;
                var nome = extrairNomeItemCK5(li);
                if (nome) registrarUsoEstilo(nome, storage);
            }, true);
        }
        reordenarLista(listaEl, extrairNomeItemCK5, storage);
    }

    function vincularDropdownCK5(dropdown, storage) {
        if (!dropdown || dropdown.getAttribute(ATTR_DROPDOWN) === '1') return;
        dropdown.setAttribute(ATTR_DROPDOWN, '1');

        var processarPainel = function () {
            var painel = dropdown.querySelector('.ck-dropdown__panel');
            if (!painel) return;
            var lista = painel.querySelector('ul.ck-list, .ck-list');
            if (!lista) return;
            vincularListaCK5(lista, storage);
            try { painel.scrollTop = 0; } catch (e) { /* ignora */ }
        };

        var btn = dropdown.querySelector(':scope > .ck-dropdown__button, :scope > button.ck-button');
        if (btn) {
            btn.addEventListener('click', function () {
                setTimeout(processarPainel, 0);
            });
        }

        if (typeof MutationObserver === 'function') {
            var obs = new MutationObserver(function () {
                var painel = dropdown.querySelector('.ck-dropdown__panel_visible, .ck-dropdown__panel');
                if (painel && (painel.classList.contains('ck-dropdown__panel_visible') || painel.querySelector('ul.ck-list > li'))) {
                    processarPainel();
                }
            });
            obs.observe(dropdown, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
        }

        // Caso o painel ja esteja renderizado no DOM
        processarPainel();
    }

    function varrerDropdownsCK5(doc, storage) {
        var root = doc || document;
        var dropdowns = root.querySelectorAll('.ck-dropdown');
        for (var i = 0; i < dropdowns.length; i++) {
            if (ehDropdownEstilosCK5(dropdowns[i])) {
                vincularDropdownCK5(dropdowns[i], storage);
            }
        }
    }

    // ------------------------------------------------------------------------
    // Integracao CKEditor 4 (SEI 3/4)
    // ------------------------------------------------------------------------

    function extrairNomeItemCK4(li) {
        var a = li.querySelector('a');
        if (!a) return '';
        var titulo = a.getAttribute('title');
        if (titulo && titulo.trim()) return titulo.trim();
        return (a.textContent || '').trim();
    }

    function processarPainelCK4(panelDoc, storage) {
        if (!panelDoc) return false;
        var lista = panelDoc.querySelector('ul.cke_panel_list');
        if (!lista) return false;
        if (lista.getAttribute(ATTR_BINDS) !== '1') {
            lista.setAttribute(ATTR_BINDS, '1');
            lista.addEventListener('click', function (ev) {
                var alvo = ev.target;
                if (!alvo || typeof alvo.closest !== 'function') return;
                if (alvo.closest('.' + CLASS_CABECALHO)) return;
                var li = alvo.closest('li.cke_panel_listItem');
                if (!li) return;
                var nome = extrairNomeItemCK4(li);
                if (nome) registrarUsoEstilo(nome, storage);
            }, true);
        }
        return reordenarLista(lista, extrairNomeItemCK4, storage);
    }

    function vincularCK4(doc, storage) {
        var root = doc || document;
        var botoes = root.querySelectorAll('a.cke_combo_button[href*="Estilos de Format"], .cke_combo__styles a.cke_combo_button');
        for (var i = 0; i < botoes.length; i++) {
            var btn = botoes[i];
            if (btn.getAttribute(ATTR_BINDS) === '1') continue;
            btn.setAttribute(ATTR_BINDS, '1');
            btn.addEventListener('click', function () {
                setTimeout(function () {
                    var iframes = root.querySelectorAll('iframe.cke_panel_frame');
                    for (var j = 0; j < iframes.length; j++) {
                        try {
                            var pDoc = iframes[j].contentDocument;
                            if (pDoc && pDoc.querySelector('ul.cke_panel_list li.cke_panel_listItem')) {
                                processarPainelCK4(pDoc, storage);
                            }
                        } catch (e) {
                            /* iframe inacessivel */
                        }
                    }
                }, 40);
            });
        }
    }

    // ------------------------------------------------------------------------
    // Boot idempotente
    // ------------------------------------------------------------------------

    var iniciado = false;

    window.initStylesFrequentesPro = function (doc, storage) {
        var root = doc || document;
        varrerDropdownsCK5(root, storage);
        vincularCK4(root, storage);

        if (iniciado && !doc) return;
        if (!doc) iniciado = true;

        if (typeof MutationObserver === 'function' && root.body) {
            var agendado = false;
            var obs = new MutationObserver(function () {
                if (agendado) return;
                agendado = true;
                setTimeout(function () {
                    agendado = false;
                    varrerDropdownsCK5(root, storage);
                    vincularCK4(root, storage);
                }, 80);
            });
            obs.observe(root.body, { childList: true, subtree: true });
        }
    };

    // API interna exposta para testes automatizados e integracao com atalhos
    window.SeiProEstilosFrequentes = {
        STORAGE_KEY: STORAGE_KEY,
        LIMITE_FREQUENTES: LIMITE_FREQUENTES,
        lerUso: lerUso,
        registrarUsoEstilo: registrarUsoEstilo,
        limparUsoEstilos: limparUsoEstilos,
        ordenarEstilos: ordenarEstilos,
        reordenarLista: reordenarLista,
        vincularListaCK5: vincularListaCK5,
        processarPainelCK4: processarPainelCK4,
        varrerDropdownsCK5: varrerDropdownsCK5
    };

    if (typeof SeiProEditorAdapter !== 'undefined' && typeof SeiProEditorAdapter.registerFeature === 'function') {
        SeiProEditorAdapter.registerFeature({
            id: 'styles-frequentes',
            init: function () {
                window.initStylesFrequentesPro();
            }
        });
    }
})();
