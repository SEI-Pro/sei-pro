/**
 * dist/js/lib/jquery-preservar-plugins-pro.js (#111): quando o init.js troca o jQuery antigo da pagina pelo
 * jquery-3.7.1.min.js, o que so o antigo tinha passa para o novo.
 *
 * No modo modulo tudo roda no mundo da pagina, e o $.tablesorter (objeto, nao funcao) carregado antes da troca
 * sumia: o setSortLocaleCompare do sei-functions-pro.js quebrava a inicializacao no Controle do SEI 3 e do SEI 4.0
 * (jQuery 1.12.4). Regras verificadas aqui (o jQuery novo e um falso com o noConflict do 3.7.1):
 *  - funcoes de $.fn e de $ que so o antigo tem passam ($.fn.collapse do Bootstrap, $.fn.tablesorter);
 *  - objetos simples que so o antigo tem passam ($.tablesorter);
 *  - $.ui NAO passa: a jQuery UI nova do SEI Pro vem em seguida e estenderia o $.ui da jQuery UI antiga da pagina;
 *  - instancias de classe (ex.: $.datepicker) e valores primitivos nao passam;
 *  - nada que o jQuery novo ja tenha e substituido; window.jQuery/$ continuam sendo o novo.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const LIB = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "dist", "js", "lib");
const PRESERVAR = readFileSync(resolve(LIB, "jquery-preservar-plugins-pro.js"), "utf8");

type Qualquer = Record<string, unknown> & { fn: Record<string, unknown> };

function cenario() {
  const w: Record<string, unknown> = {};
  // jQuery antigo da pagina, com o que a pagina e os scripts carregados antes da troca acoplaram a ele.
  class Datepicker {}
  const antigo = Object.assign(function antigo() {}, {
    fn: {
      jquery: "1.12.4",
      collapse() {}, // Bootstrap (#111)
      tablesorter() {}, // tablesorter, carregado antes do init.js no modo modulo
      dialog() {}, // jQuery UI antiga
      each() {}, // o novo tambem tem: nao pode ser substituido
    },
    tablesorter: { characterEquivalents: {}, addParser() {} },
    ui: { version: "1.11.1", keyCode: {} },
    widget() {},
    datepicker: new Datepicker(),
    each() {}, // o novo tambem tem
    support: { antigo: true }, // o novo tambem tem
    versaoTexto: "1.12.4",
  }) as unknown as Qualquer;
  w.jQuery = w.$ = antigo;
  // jQuery novo: como o jquery-3.7.1.min.js ao carregar, guarda o window.jQuery/$ anteriores, toma os dois e devolve
  // o antigo no noConflict(true) (mesma logica do jQuery 3.7.1).
  const _jQuery = w.jQuery;
  const _$ = w.$;
  const novo = Object.assign(function novo() {}, {
    fn: { jquery: "3.7.1", each() {} },
    each() {},
    support: { novo: true },
    noConflict(deep?: boolean) {
      if (w.$ === novo) w.$ = _$;
      if (deep && w.jQuery === novo) w.jQuery = _jQuery;
      return novo;
    },
  }) as unknown as Qualquer;
  w.jQuery = w.$ = novo;
  const ctx = vm.createContext(w);
  w.window = ctx;
  const eachNovo = novo.each;
  const fnEachNovo = novo.fn.each;
  const supportNovo = novo.support;
  vm.runInContext(PRESERVAR, ctx);
  return { w, antigo, novo, eachNovo, fnEachNovo, supportNovo };
}

const { w, antigo, novo, eachNovo, fnEachNovo, supportNovo } = cenario();

assert.equal(w.jQuery, novo, "window.jQuery continua o novo");
assert.equal(w.$, novo, "window.$ continua o novo");
assert.equal(novo.fn.collapse, antigo.fn.collapse, "$.fn.collapse do Bootstrap passa (#111)");
assert.equal(novo.fn.tablesorter, antigo.fn.tablesorter, "$.fn.tablesorter passa");
assert.equal(novo.tablesorter, antigo.tablesorter, "$.tablesorter (objeto simples) passa");
assert.equal(novo.widget, antigo.widget, "funcao utilitaria passa (a jQuery UI nova a substitui ao carregar)");
assert.equal(novo.ui, undefined, "$.ui da jQuery UI antiga nao passa");
assert.equal(novo.datepicker, undefined, "instancia de classe nao passa");
assert.equal(novo.versaoTexto, undefined, "valor primitivo nao passa");
assert.equal(novo.each, eachNovo, "$.each do novo nao e substituido");
assert.equal(novo.fn.each, fnEachNovo, "$.fn.each do novo nao e substituido");
assert.equal(novo.support, supportNovo, "objeto que o novo ja tem nao e substituido");
assert.equal(novo.fn.jquery, "3.7.1", "o novo continua 3.7.1");

console.log("ok    preservar-jquery: plugins, $.tablesorter e sem $.ui");
