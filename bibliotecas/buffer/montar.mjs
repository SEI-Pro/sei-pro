// Monta dist/js/lib/buffer.min.js: o polyfill do Buffer do Node que a exportacao para DOCX precisa no navegador
// (o bundle browser do @turbodocx/html-to-docx usa o global Buffer no caminho das imagens; a 1.24.0 ainda usa).
//
// O arquivo NAO e minificado: e a moldura abaixo (shims de global/process/setImmediate e um carregador minimo de modulos)
// com os tres arquivos oficiais do npm embutidos SEM ALTERACAO, nas versoes fixadas no package.json desta pasta:
//   base64-js 1.5.1 (MIT), ieee754 1.2.1 (BSD-3-Clause), buffer 6.0.3 (MIT) -- o index.js de cada pacote.
// Nao existe arquivo oficial pronto para o navegador: o pacote buffer so publica CommonJS. Por isso a receita fica aqui,
// para conferencia (loja do Firefox: docs/bibliotecas-terceiros.md).
//
// Uso (nesta pasta):  npm install  &&  node montar.mjs            -> grava ../../dist/js/lib/buffer.min.js
//                     npm install  &&  node montar.mjs --conferir -> so compara com o arquivo atual (sai com erro se diferir)
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const MODULOS = ["base64-js", "ieee754", "buffer"];
const PREFIXO = "/*! Buffer polyfill global (feross/buffer 6.0.3 + base64-js 1.5.1 + ieee754 1.2.1) — vendorizado para SEI Pro.\n    Expõe globalThis.Buffer e um process minimo, necessarios para @turbodocx/html-to-docx no navegador. MIT. */\n;(function (globalScope) {\n  // Shims dos globais do Node que o bundle browser do @turbodocx/html-to-docx assume existir.\n  if (typeof globalScope.global === 'undefined') { globalScope.global = globalScope; }\n  if (typeof globalScope.process === 'undefined') {\n    globalScope.process = { env: {}, argv: [], browser: true, version: '', versions: {}, nextTick: function (f) { setTimeout(f, 0); } };\n  }\n  if (typeof globalScope.setImmediate === 'undefined') {\n    globalScope.setImmediate = function (f) { var a = [].slice.call(arguments, 1); return setTimeout(function () { f.apply(null, a); }, 0); };\n    globalScope.clearImmediate = function (id) { clearTimeout(id); };\n  }\n  if (typeof globalScope.Buffer !== 'undefined' && globalScope.Buffer && typeof globalScope.Buffer.from === 'function') { return; }\n  var __mods = {}, __cache = {};\n  function __require(name) {\n    if (__cache[name]) return __cache[name].exports;\n    var m = __cache[name] = { exports: {} };\n    __mods[name].call(m.exports, m, m.exports, __require);\n    return m.exports;\n  }\n";
const SUFIXO = "  var __buf = __require('buffer');\n  globalScope.Buffer = __buf.Buffer;\n})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : (typeof window !== 'undefined' ? window : this)));\n";
const DESTINO = new URL("../../dist/js/lib/buffer.min.js", import.meta.url);

const exigir = createRequire(import.meta.url);
let saida = PREFIXO;
for (const nome of MODULOS) {
  const fonte = readFileSync(exigir.resolve(`${nome}/index.js`), "utf8");
  saida += `  __mods['${nome}'] = function (module, exports, require) {\n${fonte}\n  };\n`;
}
saida += SUFIXO;

if (process.argv.includes("--conferir")) {
  const atual = readFileSync(DESTINO, "utf8");
  if (atual !== saida) {
    console.error("buffer.min.js DIFERE da montagem a partir do npm");
    process.exit(1);
  }
  console.log("buffer.min.js confere com a montagem a partir do npm");
} else {
  writeFileSync(DESTINO, saida);
  console.log(`buffer.min.js gravado (${saida.length} caracteres)`);
}
