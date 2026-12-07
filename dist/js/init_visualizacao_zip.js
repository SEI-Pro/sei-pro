/* GERADO por visualizacao-zip/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var O=`#divZip.seipro-zip {
  clear: both;
  margin: 12px 0;
  font-size: 0.875rem;
}
/* Estilo Avan\xE7ado escuro: no SEI 3 o pai do painel fica com texto preto sobre o fundo escurecido. CanvasText segue o
   color-scheme: dark que o tema p\xF5e no <html>. */
html[data-spro-tema="escuro"] #divZip.seipro-zip {
  color: CanvasText;
}
/* O SEI 3 pinta tudo de preto (\`* { color: #000 }\` no infra-global-esquema.css): dentro do painel a cor vem do painel. */
#divZip.seipro-zip * {
  color: inherit;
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
`;function q(e,t){let n=e;if(typeof e=="string"){if(!e.trim())return;try{n=JSON.parse(e)}catch{return}}return!Array.isArray(n)||n.length===0?void 0:n.map(r=>r?.configGeral).find(Array.isArray)?.find(r=>r?.name===t)?.value}function y(e,t){let n=q(e,t);return!(n===!1||n===0||n==="")}function G(e){let t=e.head?.querySelector(":scope > meta");return!!t&&t.getAttribute("name")==="seipro-modulo"}function M(e,t){return G(e)?t.SEIPRO_MODULO===void 0:!1}var F="\xC7\xFC\xE9\xE2\xE4\xE0\xE5\xE7\xEA\xEB\xE8\xEF\xEE\xEC\xC4\xC5\xC9\xE6\xC6\xF4\xF6\xF2\xFB\xF9\xFF\xD6\xDC\xA2\xA3\xA5\u20A7\u0192\xE1\xED\xF3\xFA\xF1\xD1\xAA\xBA\xBF\u2310\xAC\xBD\xBC\xA1\xAB\xBB\u2591\u2592\u2593\u2502\u2524\u2561\u2562\u2556\u2555\u2563\u2551\u2557\u255D\u255C\u255B\u2510\u2514\u2534\u252C\u251C\u2500\u253C\u255E\u255F\u255A\u2554\u2569\u2566\u2560\u2550\u256C\u2567\u2568\u2564\u2565\u2559\u2558\u2552\u2553\u256B\u256A\u2518\u250C\u2588\u2584\u258C\u2590\u2580\u03B1\xDF\u0393\u03C0\u03A3\u03C3\xB5\u03C4\u03A6\u0398\u03A9\u03B4\u221E\u03C6\u03B5\u2229\u2261\xB1\u2265\u2264\u2320\u2321\xF7\u2248\xB0\u2219\xB7\u221A\u207F\xB2\u25A0\xA0";function z(e,t){if(t)return new TextDecoder("utf-8").decode(e);try{return new TextDecoder("utf-8",{fatal:!0}).decode(e)}catch{let n="";for(let o of e)n+=o<128?String.fromCharCode(o):F[o-128];return n}}var u=class extends Error{constructor(n,o){super(o??n);this.motivo=n;this.name="ErroZip"}},j=101010256,J=33639248,U=22,x=46;function K(e,t){return new Date(1980+(e>>9),(e>>5&15)-1,e&31,t>>11,t>>5&63,(t&31)*2)}function S(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=-1,o=Math.max(0,e.length-(65535+U));for(let c=e.length-U;c>=o;c--)if(t.getUint32(c,!0)===j){n=c;break}if(n<0)throw new u("formato","Fim do diretorio central nao encontrado");let r=t.getUint16(n+10,!0),i=t.getUint32(n+12,!0),s=t.getUint32(n+16,!0);if(r===65535||i===4294967295||s===4294967295)throw new u("zip64");if(s+i>n)throw new u("corrompido","Diretorio central truncado");let l=[],a=s;for(let c=0;c<r;c++){if(a+x>e.length||t.getUint32(a,!0)!==J)throw new u("corrompido","Diretorio central truncado ou invalido");let d=t.getUint16(a+8,!0),p=t.getUint32(a+20,!0),g=t.getUint32(a+24,!0),m=t.getUint16(a+28,!0),b=t.getUint16(a+30,!0),v=t.getUint16(a+32,!0),f=t.getUint32(a+42,!0);if(p===4294967295||g===4294967295||f===4294967295)throw new u("zip64");let D=a+x+m+b+v;if(D>e.length)throw new u("corrompido","Entrada do diretorio central truncada");let L=z(e.subarray(a+x,a+x+m),(d&2048)!==0);l.push({nome:L,pasta:L.endsWith("/"),tamanho:g,comprimido:p,data:K(t.getUint16(a+14,!0),t.getUint16(a+12,!0)),metodo:t.getUint16(a+10,!0),deslocamento:f,criptografado:(d&1)!==0}),a=D}return l}var X=67324752,C=30,Y=200*1024*1024;async function Q(e,t){let n=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader(),o=[],r=0;for(;;){let{done:l,value:a}=await n.read();if(l)break;if(r+=a.length,r>t)throw await n.cancel(),new u("corrompido","Dados descomprimidos maiores que o declarado");o.push(a)}if(r!==t)throw new u("corrompido","Tamanho descomprimido diferente do declarado");let i=new Uint8Array(r),s=0;for(let l of o)i.set(l,s),s+=l.length;return i}async function I(e,t){if(t.criptografado)throw new u("nao-suportado","Entrada criptografada");if(t.metodo!==0&&t.metodo!==8)throw new u("nao-suportado",`Metodo de compressao ${t.metodo}`);if(t.tamanho>Y)throw new u("grande-demais","Entrada acima do limite de 200 MiB");let n=new DataView(e.buffer,e.byteOffset,e.byteLength),o=t.deslocamento;if(o+C>e.length||n.getUint32(o,!0)!==X)throw new u("corrompido","Cabecalho local invalido");let r=o+C+n.getUint16(o+26,!0)+n.getUint16(o+28,!0),i=r+t.comprimido;if(i>e.length)throw new u("corrompido","Dados da entrada truncados");let s=e.subarray(r,i);if(t.metodo===0){if(t.comprimido!==t.tamanho)throw new u("corrompido","Entrada sem compressao com tamanhos diferentes");return s.slice()}try{return await Q(s,t.tamanho)}catch(l){throw l instanceof u?l:new u("corrompido","Dados deflate invalidos")}}var w="N\xE3o foi poss\xEDvel abrir este pacote. Baixe o arquivo inteiro pelo link acima.",ee="Carregando\u2026",k=/[\u0000-\u001f\u007f-\u009f\p{Cf}]/gu,h=e=>String(e).padStart(2,"0");function te(e){return`${h(e.getDate())}/${h(e.getMonth()+1)}/${e.getFullYear()} ${h(e.getHours())}:${h(e.getMinutes())}:${h(e.getSeconds())}`}function ne(e){let t=n=>Math.round(n*100)/100;return e>1099511627776?`${t(e/1099511627776)} Tb`:e>1073741824?`${t(e/1073741824)} Gb`:e>1048576?`${t(e/1048576)} Mb`:`${t(e/1024)} Kb`}function oe(e){let t=e.split(/[/\\]/);return(t[t.length-1]??"").replace(k,"").trim()||"arquivo"}function re(e,t){let n=t.nome.replace(/\/+$/,"").split("/"),o=Math.max(0,n.length-1),r=(n[n.length-1]??"").replace(k,"")+(t.pasta?"/":""),i=e.createElement("li");i.className=t.pasta?"seipro-zip-item pasta":"seipro-zip-item";for(let c=0;c<o;c++){let d=e.createElement("span");d.className=c===o-1?"tab ultima":"tab",i.append(d)}let s=null;if(t.pasta){let c=e.createElement("span");c.className="seipro-zip-nome",c.textContent=r,i.append(c)}else s=e.createElement("button"),s.type="button",s.className="seipro-zip-nome",s.title="Baixar este arquivo",s.textContent=r,i.append(s);let l=e.createElement("span");l.className="date",l.textContent=te(t.data);let a=e.createElement("span");return a.className="size",a.textContent=t.pasta?"":ne(t.tamanho),i.append(l,a),{li:i,botao:s}}function P(e,t,n){let o=e.createElement("div");o.id="divZip",o.className="seipro-zip";let r=e.createElement("button");r.type="button",r.className="seipro-zip-ver",r.textContent="Ver arquivos do ZIP";let i=e.createElement("div");i.className="seipro-zip-estado",i.setAttribute("role","status");let s=e.createElement("ul");s.className="seipro-zip-lista",o.append(r,i,s);let l=()=>t.isConnected&&o.isConnected,a=!1,c=null;async function d(g,m){if(!a){a=!0,i.textContent="";try{let b=await I(g,m);if(!l())return;let v=e.defaultView??globalThis;c&&v.URL.revokeObjectURL(c),c=v.URL.createObjectURL(new v.Blob([b]));let f=e.createElement("a");f.href=c,f.download=oe(m.nome),f.style.display="none",(e.body??e.documentElement).append(f),f.click(),f.remove()}catch{l()&&(i.textContent=w)}finally{a=!1}}}async function p(){if(a)return;a=!0,r.disabled=!0,r.hidden=!0,i.textContent=ee;let g,m;try{try{m=await n(t.href)}catch{l()&&(i.textContent=w,r.hidden=!1,r.disabled=!1);return}if(!l())return;try{g=S(m)}catch{i.textContent=w;return}}finally{a=!1}i.textContent="";for(let b of g){let{li:v,botao:f}=re(e,b);f?.addEventListener("click",()=>void d(m,b)),s.append(v)}}return r.addEventListener("click",()=>void p()),o}var T='a[onclick*="excluirDocumento("]';function Z(e,t){let n=()=>{let d=e.getElementById("divArvoreAcoes"),p=d?.querySelector(`:scope > ${T}`)??d?.querySelector(T);d&&p&&d.lastElementChild!==p&&d.append(p)};n();let o=t.MutationObserver??MutationObserver,r=e.getElementById("divArvoreAcoes"),i=r??e.body??e.documentElement,s=new o(n);s.observe(i,{childList:!0,subtree:!r});let l=!0,a=t.setTimeout(()=>c(),1e4);function c(){l&&(l=!1,s.disconnect(),t.clearTimeout(a))}return c}var ie="#divArvoreInformacao a.ancoraVisualizacaoArvore, #divInformacao a.ancoraArvoreDownload";function E(e){return e.querySelector(ie)}function N(e){if(E(e))return e;try{let t=e.getElementById("ifrVisualizacao")?.contentDocument;if(t&&E(t))return t}catch{}return null}function ae(e){try{let t=new URL(e,"http://sei.invalido/").searchParams.get("id_documento");return t&&/^\d+$/.test(t)?t:null}catch{return null}}function se(e){let t=e;for(let n=0;n<=4;n++)try{let o=t.document.getElementById("ifrArvore");if(o)return o.contentDocument;if(!t.parent||t.parent===t)return null;t=t.parent}catch{return null}return null}function R(e,t){let n=ae(t.location?.href||e.URL);if(!n)return!1;try{return(se(t)?.querySelector(`#anchorImg${n} img`)?.getAttribute("src")??"").includes("zip")}catch{return!1}}function _(e){try{let t=e.top;return t?!t.document.querySelector("#divInfraSidebarMenu ul#infraMenu"):!1}catch{return!1}}var B="data-seipro-visualizacao-zip",V="seipro-visualizacao-zip-estilo",ce=9e3;function A(e){let t=N(e),n=t?E(t):null;return t&&n?{doc:t,link:n}:null}function le(e,t){let n=A(e);return n?Promise.resolve(n):new Promise(o=>{let r=t.MutationObserver??MutationObserver,i=e.getElementById("ifrVisualizacao"),s=!1,l=p=>{s||(s=!0,c.disconnect(),i?.removeEventListener("load",a),t.clearTimeout(d),o(p))},a=()=>{let p=A(e);p&&l(p)},c=new r(a);c.observe(e.body??e.documentElement,{childList:!0,subtree:!0}),i?.addEventListener("load",a);let d=t.setTimeout(()=>l(null),ce)})}function ue(e,t){return async n=>{let o=new URL(e.location.href).origin;if(new URL(n,e.location.href).origin!==o)throw new Error("link do anexo de outra origem");return t.baixar(n)}}function H(e,t,n){let{doc:o,link:r}=e;if(o.getElementById("divZip"))return;let i=r.closest("#divArvoreInformacao, #divInformacao");if(i){if(n.estilo&&!o.getElementById(V)){let s=o.createElement("style");s.id=V,s.textContent=n.estilo,(o.head??o.documentElement).append(s)}i.after(P(o,r,ue(t,n)))}}async function W(e,t,n){if(M(e,t))return;let o=e.documentElement;if(!o||o.hasAttribute(B))return;o.setAttribute(B,"1");let r;try{r=await n.lerDataValues()}catch{r=void 0}if(y(r,"movericone")&&_(t)&&Z(e,t),y(r,"visualizarzip")&&R(e,t)){de(e,t,n);let i=await le(e,t);i&&H(i,t,n)}}function de(e,t,n){e.getElementById("ifrVisualizacao")?.addEventListener("load",()=>{let o=A(e);o&&H(o,t,n)})}async function pe(e){let t=await fetch(e,{credentials:"include"});if(!t.ok)throw new Error(`HTTP ${t.status}`);return new Uint8Array(await t.arrayBuffer())}W(document,window,{lerDataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues,baixar:pe,estilo:O}).catch(e=>console.warn("[SEI Pro] visualizacao do ZIP:",e));})();
