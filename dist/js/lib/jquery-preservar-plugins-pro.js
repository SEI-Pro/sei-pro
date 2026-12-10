// SEI Pro - roda no mundo da pagina ANTES do jquery-3.7.1.min.js que o init.js injeta quando o jQuery da pagina e
// mais antigo (SEI 3 e 4.0: 1.12.4). Ao carregar, o jQuery novo toma o window.jQuery/$ e os plugins acoplados ao
// jQuery da pagina somem junto: o $.fn.collapse do Bootstrap, que a pesquisa do menu lateral usa (#111), e o
// $.fn.smartmenus, com que o SEI 3 monta o menu. Antes, esta copia rodava DEPOIS do jQuery novo, noutra requisicao:
// no intervalo o SEI chamava $(...).smartmenus e dava "is not a function". Agora um gancho no window.jQuery faz a
// copia no instante em que o jQuery novo se atribui (`window.jQuery = window.$ = jQuery`, dentro do proprio script
// dele), sem intervalo. O que so o antigo tinha (plugins em $.fn e utilitarios em $) passa para o novo, que continua
// sendo o window.jQuery/$. Nada que o novo ja tenha e substituido. Passam funcoes e objetos simples: no modo modulo o
// tablesorter carrega antes da troca, e sem o objeto $.tablesorter o setSortLocaleCompare do sei-functions-pro.js
// quebrava o Controle. O $.ui fica de fora: a jQuery UI nova vem logo depois e estenderia o $.ui da antiga.
(function () {
    var antigo = window.jQuery;
    if (!antigo || !antigo.fn || window.__sproGanchoJqueryPro) return;
    window.__sproGanchoJqueryPro = true;
    var proprio = Object.prototype.hasOwnProperty;
    var objetoSimples = function (v) {
        if (!v || typeof v !== 'object') return false;
        var p = Object.getPrototypeOf(v);
        return p === null || Object.getPrototypeOf(p) === null;
    };
    var copiar = function (de, para, deFora) {
        for (var nome in de) {
            if (!proprio.call(de, nome) || nome in para || (deFora && deFora[nome])) continue;
            var v = de[nome];
            if (typeof v === 'function' || objetoSimples(v)) para[nome] = v;
        }
    };
    var atual = antigo;
    try {
        Object.defineProperty(window, 'jQuery', {
            configurable: true,
            enumerable: true,
            get: function () { return atual; },
            set: function (novo) {
                atual = novo;
                if (!novo || novo === antigo || !novo.fn) return;
                // Uma vez so: dai em diante o window.jQuery e uma propriedade comum.
                Object.defineProperty(window, 'jQuery', { configurable: true, enumerable: true, writable: true, value: novo });
                copiar(antigo.fn, novo.fn);
                copiar(antigo, novo, { ui: true });
            }
        });
    } catch (e) {
        window.__sproGanchoJqueryPro = false;
    }
})();
