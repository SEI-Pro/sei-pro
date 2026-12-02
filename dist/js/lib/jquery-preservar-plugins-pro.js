// SEI Pro - roda no mundo da pagina logo depois do jquery-3.4.1.min.js que o init.js injeta quando o
// jQuery da pagina e mais antigo (ou nao existe). Ao carregar, o jQuery novo toma o window.jQuery/$ e
// os plugins acoplados ao jQuery da pagina somem junto - entre eles o $.fn.collapse do Bootstrap, que a
// pesquisa do menu lateral do SEI (infraFiltrarMenuBootstrap) usa (#111). Aqui o jQuery da pagina e
// recuperado pelo noConflict(true) e o que so ele tinha (plugins em $.fn e utilitarios em $) passa para
// o jQuery novo, que continua sendo o window.jQuery/$. Nada que o jQuery novo ja tenha e substituido.
(function () {
    var novo = window.jQuery;
    if (!novo || typeof novo.noConflict !== 'function') return;
    novo.noConflict(true);
    var antigo = window.jQuery;
    window.jQuery = window.$ = novo;
    if (!antigo || antigo === novo || !antigo.fn) return;
    var proprio = Object.prototype.hasOwnProperty;
    var copiar = function (de, para) {
        for (var nome in de) {
            if (proprio.call(de, nome) && !(nome in para) && typeof de[nome] === 'function') para[nome] = de[nome];
        }
    };
    copiar(antigo.fn, novo.fn);
    copiar(antigo, novo);
})();
