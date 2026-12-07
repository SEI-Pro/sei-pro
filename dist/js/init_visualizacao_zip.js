/* GERADO por visualizacao-zip/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var D=`#divZip.seipro-zip {
  clear: both;
  margin: 12px 0;
  font-size: 0.875rem;
}
#divZip.seipro-zip .seipro-zip-ver {
  cursor: pointer;
  padding: 4px 12px;
  border: 1px solid currentColor;
  border-radius: 4px;
  background: transparent;
  color: inherit;
  font: inherit;
}
#divZip.seipro-zip .seipro-zip-estado {
  margin: 8px 0;
}
#divZip.seipro-zip .seipro-zip-estado:empty {
  display: none;
}
#divZip.seipro-zip .seipro-zip-lista {
  margin: 8px 0;
  padding: 8px 8px 8px 40px;
  border-radius: 8px;
  background: rgba(127, 127, 127, 0.08);
  font-family: monospace;
  font-size: 0.75rem;
}
#divZip.seipro-zip .seipro-zip-lista:empty {
  display: none;
}
#divZip.seipro-zip li {
  list-style: decimal-leading-zero;
  padding: 4px;
  border-radius: 4px;
}
#divZip.seipro-zip li:hover {
  background: rgba(67, 133, 244, 0.15);
}
#divZip.seipro-zip li.pasta {
  font-weight: bold;
}
#divZip.seipro-zip button.seipro-zip-nome {
  cursor: pointer;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  text-decoration: underline;
}
#divZip.seipro-zip .date,
#divZip.seipro-zip .size {
  float: right;
  margin: 0 10px;
}
#divZip.seipro-zip span.tab {
  display: inline-block;
  width: 1.5em;
}
#divZip.seipro-zip span.tab.ultima::before {
  content: "\\21B3";
}
`;function W(t,e){let n=t;if(typeof t=="string"){if(!t.trim())return;try{n=JSON.parse(t)}catch{return}}return!Array.isArray(n)||n.length===0?void 0:n.map(o=>o?.configGeral).find(Array.isArray)?.find(o=>o?.name===e)?.value}function y(t,e){let n=W(t,e);return!(n===!1||n===0||n==="")}function q(t){let e=t.head?.querySelector(":scope > meta");return!!e&&e.getAttribute("name")==="seipro-modulo"}function O(t,e){return q(t)?e.SEIPRO_MODULO===void 0:!1}var G="\xC7\xFC\xE9\xE2\xE4\xE0\xE5\xE7\xEA\xEB\xE8\xEF\xEE\xEC\xC4\xC5\xC9\xE6\xC6\xF4\xF6\xF2\xFB\xF9\xFF\xD6\xDC\xA2\xA3\xA5\u20A7\u0192\xE1\xED\xF3\xFA\xF1\xD1\xAA\xBA\xBF\u2310\xAC\xBD\xBC\xA1\xAB\xBB\u2591\u2592\u2593\u2502\u2524\u2561\u2562\u2556\u2555\u2563\u2551\u2557\u255D\u255C\u255B\u2510\u2514\u2534\u252C\u251C\u2500\u253C\u255E\u255F\u255A\u2554\u2569\u2566\u2560\u2550\u256C\u2567\u2568\u2564\u2565\u2559\u2558\u2552\u2553\u256B\u256A\u2518\u250C\u2588\u2584\u258C\u2590\u2580\u03B1\xDF\u0393\u03C0\u03A3\u03C3\xB5\u03C4\u03A6\u0398\u03A9\u03B4\u221E\u03C6\u03B5\u2229\u2261\xB1\u2265\u2264\u2320\u2321\xF7\u2248\xB0\u2219\xB7\u221A\u207F\xB2\u25A0\xA0";function L(t,e){if(e)return new TextDecoder("utf-8").decode(t);try{return new TextDecoder("utf-8",{fatal:!0}).decode(t)}catch{let n="";for(let r of t)n+=r<128?String.fromCharCode(r):G[r-128];return n}}var u=class extends Error{constructor(n,r){super(r??n);this.motivo=n;this.name="ErroZip"}},F=101010256,j=33639248,M=22,x=46;function J(t,e){return new Date(1980+(t>>9),(t>>5&15)-1,t&31,e>>11,e>>5&63,(e&31)*2)}function z(t){let e=new DataView(t.buffer,t.byteOffset,t.byteLength),n=-1,r=Math.max(0,t.length-(65535+M));for(let c=t.length-M;c>=r;c--)if(e.getUint32(c,!0)===F){n=c;break}if(n<0)throw new u("formato","Fim do diretorio central nao encontrado");let o=e.getUint16(n+10,!0),i=e.getUint32(n+12,!0),s=e.getUint32(n+16,!0);if(o===65535||i===4294967295||s===4294967295)throw new u("zip64");if(s+i>n)throw new u("corrompido","Diretorio central truncado");let l=[],a=s;for(let c=0;c<o;c++){if(a+x>t.length||e.getUint32(a,!0)!==j)throw new u("corrompido","Diretorio central truncado ou invalido");let d=e.getUint16(a+8,!0),p=e.getUint32(a+20,!0),g=e.getUint32(a+24,!0),m=e.getUint16(a+28,!0),v=e.getUint16(a+30,!0),f=e.getUint16(a+32,!0),h=e.getUint32(a+42,!0);if(p===4294967295||g===4294967295||h===4294967295)throw new u("zip64");let w=a+x+m+v+f;if(w>t.length)throw new u("corrompido","Entrada do diretorio central truncada");let A=L(t.subarray(a+x,a+x+m),(d&2048)!==0);l.push({nome:A,pasta:A.endsWith("/"),tamanho:g,comprimido:p,data:J(e.getUint16(a+14,!0),e.getUint16(a+12,!0)),metodo:e.getUint16(a+10,!0),deslocamento:h,criptografado:(d&1)!==0}),a=w}return l}var K=67324752,U=30,X=200*1024*1024;async function Y(t,e){let n=new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader(),r=[],o=0;for(;;){let{done:l,value:a}=await n.read();if(l)break;if(o+=a.length,o>e)throw await n.cancel(),new u("corrompido","Dados descomprimidos maiores que o declarado");r.push(a)}if(o!==e)throw new u("corrompido","Tamanho descomprimido diferente do declarado");let i=new Uint8Array(o),s=0;for(let l of r)i.set(l,s),s+=l.length;return i}async function S(t,e){if(e.criptografado)throw new u("nao-suportado","Entrada criptografada");if(e.metodo!==0&&e.metodo!==8)throw new u("nao-suportado",`Metodo de compressao ${e.metodo}`);if(e.tamanho>X)throw new u("grande-demais","Entrada acima do limite de 200 MiB");let n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=e.deslocamento;if(r+U>t.length||n.getUint32(r,!0)!==K)throw new u("corrompido","Cabecalho local invalido");let o=r+U+n.getUint16(r+26,!0)+n.getUint16(r+28,!0),i=o+e.comprimido;if(i>t.length)throw new u("corrompido","Dados da entrada truncados");let s=t.subarray(o,i);if(e.metodo===0){if(e.comprimido!==e.tamanho)throw new u("corrompido","Entrada sem compressao com tamanhos diferentes");return s.slice()}try{return await Y(s,e.tamanho)}catch(l){throw l instanceof u?l:new u("corrompido","Dados deflate invalidos")}}var C="N\xE3o foi poss\xEDvel abrir este pacote. Baixe o arquivo inteiro pelo link acima.",Q="Carregando\u2026",k=/[\u0000-\u001f\u007f-\u009f]/g,b=t=>String(t).padStart(2,"0");function ee(t){return`${b(t.getDate())}/${b(t.getMonth()+1)}/${t.getFullYear()} ${b(t.getHours())}:${b(t.getMinutes())}:${b(t.getSeconds())}`}function te(t){let e=n=>Math.round(n*100)/100;return t>1099511627776?`${e(t/1099511627776)} Tb`:t>1073741824?`${e(t/1073741824)} Gb`:t>1048576?`${e(t/1048576)} Mb`:`${e(t/1024)} Kb`}function ne(t){let e=t.split(/[/\\]/);return(e[e.length-1]??"").replace(k,"").trim()||"arquivo"}function re(t,e){let n=e.nome.replace(/\/+$/,"").split("/"),r=Math.max(0,n.length-1),o=(n[n.length-1]??"").replace(k,"")+(e.pasta?"/":""),i=t.createElement("li");i.className=e.pasta?"seipro-zip-item pasta":"seipro-zip-item";for(let c=0;c<r;c++){let d=t.createElement("span");d.className=c===r-1?"tab ultima":"tab",i.append(d)}let s=null;if(e.pasta){let c=t.createElement("span");c.className="seipro-zip-nome",c.textContent=o,i.append(c)}else s=t.createElement("button"),s.type="button",s.className="seipro-zip-nome",s.title="Baixar este arquivo",s.textContent=o,i.append(s);let l=t.createElement("span");l.className="date",l.textContent=ee(e.data);let a=t.createElement("span");return a.className="size",a.textContent=e.pasta?"":te(e.tamanho),i.append(l,a),{li:i,botao:s}}function P(t,e,n){let r=t.createElement("div");r.id="divZip",r.className="seipro-zip";let o=t.createElement("button");o.type="button",o.className="seipro-zip-ver",o.textContent="Ver arquivos do ZIP";let i=t.createElement("div");i.className="seipro-zip-estado",i.setAttribute("role","status");let s=t.createElement("ul");s.className="seipro-zip-lista",r.append(o,i,s);let l=()=>e.isConnected&&r.isConnected,a=!1,c=null;async function d(g,m){if(!a){a=!0,i.textContent="";try{let v=await S(g,m);if(!l())return;c&&URL.revokeObjectURL(c),c=URL.createObjectURL(new Blob([v]));let f=t.createElement("a");f.href=c,f.download=ne(m.nome),f.style.display="none",(t.body??t.documentElement).append(f),f.click(),f.remove()}catch{l()&&(i.textContent=C)}finally{a=!1}}}async function p(){if(a)return;a=!0,o.disabled=!0,o.hidden=!0,i.textContent=Q;let g,m;try{if(m=await n(e.href),!l())return;g=z(m)}catch{l()&&(i.textContent=C);return}finally{a=!1}i.textContent="";for(let v of g){let{li:f,botao:h}=re(t,v);h?.addEventListener("click",()=>void d(m,v)),s.append(f)}}return o.addEventListener("click",()=>void p()),r}var I='a[onclick*="excluirDocumento("]';function T(t,e){let n=()=>{let d=t.getElementById("divArvoreAcoes"),p=d?.querySelector(`:scope > ${I}`)??d?.querySelector(I);d&&p&&d.lastElementChild!==p&&d.append(p)};n();let r=e.MutationObserver??MutationObserver,o=t.getElementById("divArvoreAcoes"),i=o??t.body??t.documentElement,s=new r(n);s.observe(i,{childList:!0,subtree:!o});let l=!0,a=e.setTimeout(()=>c(),1e4);function c(){l&&(l=!1,s.disconnect(),e.clearTimeout(a))}return c}var oe="#divArvoreInformacao a.ancoraVisualizacaoArvore, #divInformacao a.ancoraArvoreDownload";function E(t){return t.querySelector(oe)}function N(t){if(E(t))return t;try{let e=t.getElementById("ifrVisualizacao")?.contentDocument;if(e&&E(e))return e}catch{}return null}function ie(t){try{let e=new URL(t,"http://sei.invalido/").searchParams.get("id_documento");return e&&/^\d+$/.test(e)?e:null}catch{return null}}function ae(t){let e=t;for(let n=0;n<=4;n++)try{let r=e.document.getElementById("ifrArvore");if(r)return r.contentDocument;if(!e.parent||e.parent===e)return null;e=e.parent}catch{return null}return null}function Z(t,e){let n=ie(e.location?.href||t.URL);if(!n)return!1;try{return(ae(e)?.querySelector(`#anchorImg${n} img`)?.getAttribute("src")??"").includes("zip")}catch{return!1}}function R(t){try{let e=t.top;return e?!e.document.querySelector("#divInfraSidebarMenu ul#infraMenu"):!1}catch{return!1}}var _="data-seipro-visualizacao-zip",B="seipro-visualizacao-zip-estilo",se=9e3;function H(t){let e=N(t),n=e?E(e):null;return e&&n?{doc:e,link:n}:null}function ce(t,e){let n=H(t);return n?Promise.resolve(n):new Promise(r=>{let o=e.MutationObserver??MutationObserver,i=t.getElementById("ifrVisualizacao"),s=!1,l=p=>{s||(s=!0,c.disconnect(),i?.removeEventListener("load",a),e.clearTimeout(d),r(p))},a=()=>{let p=H(t);p&&l(p)},c=new o(a);c.observe(t.body??t.documentElement,{childList:!0,subtree:!0}),i?.addEventListener("load",a);let d=e.setTimeout(()=>l(null),se)})}function le(t,e){let{doc:n,link:r}=t;if(n.getElementById("divZip"))return;let o=r.closest("#divArvoreInformacao, #divInformacao");if(o){if(e.estilo&&!n.getElementById(B)){let i=n.createElement("style");i.id=B,i.textContent=e.estilo,(n.head??n.documentElement).append(i)}o.after(P(n,r,e.baixar))}}async function V(t,e,n){if(O(t,e))return;let r=t.documentElement;if(!r||r.hasAttribute(_))return;r.setAttribute(_,"1");let o;try{o=await n.lerDataValues()}catch{o=void 0}if(y(o,"movericone")&&R(e)&&T(t,e),y(o,"visualizarzip")&&Z(t,e)){let i=await ce(t,e);i&&le(i,n)}}async function ue(t){let e=await fetch(t,{credentials:"include"});if(!e.ok)throw new Error(`HTTP ${e.status}`);return new Uint8Array(await e.arrayBuffer())}V(document,window,{lerDataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues,baixar:ue,estilo:D}).catch(t=>console.warn("[SEI Pro] visualizacao do ZIP:",t));})();
