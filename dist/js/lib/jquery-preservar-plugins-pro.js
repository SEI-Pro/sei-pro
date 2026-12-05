// SEI Pro - roda no mundo da pagina logo depois do jquery-3.7.1.min.js que o init.js injeta quando o
// jQuery da pagina e mais antigo (ou nao existe). Ao carregar, o jQuery novo toma o window.jQuery/$ e
// os plugins acoplados ao jQuery da pagina somem junto - entre eles o $.fn.collapse do Bootstrap, que a
// pesquisa do menu lateral do SEI (infraFiltrarMenuBootstrap) usa (#111). Aqui o jQuery da pagina e
// recuperado pelo noConflict(true) e o que so ele tinha (plugins em $.fn e utilitarios em $) passa para
// o jQuery novo, que continua sendo o window.jQuery/$. Nada que o jQuery novo ja tenha e substituido.
// Passam funcoes e objetos simples: no modo modulo o tablesorter carrega antes da troca, e sem o objeto
// $.tablesorter o setSortLocaleCompare do sei-functions-pro.js quebrava o Controle (SEI 3 e 4.0, jQuery 1.12.4).
// O $.ui fica de fora: a jQuery UI nova vem logo depois e estenderia o $.ui da jQuery UI antiga da pagina.
(function () {
    var novo = window.jQuery;
    if (!novo || typeof novo.noConflict !== 'function') return;
    novo.noConflict(true);
    var antigo = window.jQuery;
    window.jQuery = window.$ = novo;
    if (!antigo || antigo === novo || !antigo.fn) return;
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
    copiar(antigo.fn, novo.fn);
    copiar(antigo, novo, { ui: true });
})();
