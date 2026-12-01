/* GERADO por anotacoes-controle/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{function F(e,o){let a=e;if(typeof e=="string"){if(!e.trim())return;try{a=JSON.parse(e)}catch{return}}return!Array.isArray(a)||a.length===0?void 0:a.map(r=>r?.configGeral).find(Array.isArray)?.find(r=>r?.name===o)?.value}function b(e,o){let a=F(e,o);return a===!0||a===1||a==="1"}function G(e){let o=e.head?.firstElementChild;return!!o&&o.localName==="meta"&&o.getAttribute("name")==="seipro-modulo"}function O(e,o){return G(e)?o.SEIPRO_MODULO===void 0:!1}var u={fill:"currentColor",stroke:"none"},C="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",N={estrela:[["path",{d:C}]],estrelaCheia:[["path",{d:C,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...u}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...u}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...u}],["circle",{cx:"12",cy:"12",r:"1.4",...u}],["circle",{cx:"19",cy:"12",r:"1.4",...u}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...u}],["circle",{cx:"15",cy:"6",r:"1.3",...u}],["circle",{cx:"9",cy:"12",r:"1.3",...u}],["circle",{cx:"15",cy:"12",r:"1.3",...u}],["circle",{cx:"9",cy:"18",r:"1.3",...u}],["circle",{cx:"15",cy:"18",r:"1.3",...u}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},re=Object.keys(N);function A(e,o=18,a=document){let t="http://www.w3.org/2000/svg",r=a.createElementNS(t,"svg"),n={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,s]of Object.entries(n))r.setAttribute(i,s);for(let[i,s]of N[e]){let p=a.createElementNS(t,i);for(let[d,f]of Object.entries(s))p.setAttribute(d,f);r.append(p)}return r}var j={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function M(e){return e.includes("&")?e.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(o,a)=>{let t=a[0]==="#"?a[1]==="x"||a[1]==="X"?parseInt(a.slice(2),16):parseInt(a.slice(1),10):j[a];return t===void 0||Number.isNaN(t)?o:String.fromCodePoint(t)}):e}var B={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function U(e,o){let a=e[o],t="";for(o+=1;o<e.length;){let r=e[o];if(r==="\\"){let n=e[o+1];if(n==="u"&&/^[0-9a-fA-F]{4}$/.test(e.slice(o+2,o+6))){t+=String.fromCharCode(parseInt(e.slice(o+2,o+6),16)),o+=6;continue}t+=B[n]??n,o+=2;continue}if(r===a)return[t,o+1];t+=r,o+=1}return[t,o]}function _(e,o){let a=[],t=o;for(;t<e.length;){let r=e[t];if(r===")")return[a,t+1];if(r===","||/\s/.test(r)){t+=1;continue}if(r==='"'||r==="'"){let[s,p]=U(e,t);a.push(s),t=p;continue}let n=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(e.slice(t,t+32));if(n){let s=n[1];a.push(s==="null"?null:s==="true"?!0:s==="false"?!1:Number(s)),t+=s.length;continue}let i=0;for(;t<e.length;){let s=e[t];if(s==="(")i+=1;else if(s===")"){if(i===0)break;i-=1}else if(s===","&&i===0)break;t+=1}a.push(null)}return[a,t]}function z(e,o){let a=[],t=new RegExp(`\\b${o}\\(`,"g");for(let r of e.matchAll(t)){let[n]=_(e,r.index+r[0].length);a.push(n)}return a}function E(e){return typeof e=="string"?M(e):e==null?"":String(e)}var $=/<div(?: style="text-decoration: line-through;")?><i class="(far fa-square|fas fa-check-square)"><\/i> ?([\s\S]*?)<\/div>/g;function J(e){return e.includes("<div")?e.replace($,(o,a,t)=>`
${a==="far fa-square"?"[ ]":"[X]"} ${t}
`).replace(/\n{2,}/g,`
`).trim():e}var X=/^Anota[\u00e7c][\u00e3a]o( com prioridade)?\s+\/\s+([\s\S]*)\s+\/\s+(.*)$/i;function q(e){let o=e.querySelector('a[href*="acao=anotacao_registrar"]');if(!o)return null;let a=o.querySelector("img")?.getAttribute("src")??"",t=/anotacao2\.|prioridade/i.test(a),r=X.exec(o.getAttribute("aria-label")??"");if(r){let s=M(r[2]).replace(/\r\n?/g,`
`).trim();return s?{texto:s,autor:r[3].trim(),prioridade:!!r[1]||t}:null}let n=z(o.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];if(typeof n?.[0]!="string")return null;let i=J(E(n[0])).trim();return i?{texto:i,autor:E(n[1]).trim(),prioridade:t}:null}var g="#tblProcessosRecebidos, #tblProcessosGerados",D='a[href*="acao=procedimento_trabalhar"]',T=e=>JSON.stringify([e.texto,e.autor,e.prioridade]);function w(e,o){let a=o?"Recolher anota\xE7\xE3o":"Ver anota\xE7\xE3o completa";e.setAttribute("aria-expanded",String(o)),e.setAttribute("title",a),e.setAttribute("aria-label",a)}function h(e,o,a,t){let r=e.createElement(o);return r.className=a,t!==void 0&&(r.textContent=t),r}var K=/^\s*\[( |x|X)\]\s?(.*)$/;function W(e,o){let a=h(e,"span","spro-anotacao-caixa");return a.setAttribute("role","img"),a.setAttribute("aria-label",o?"conclu\xEDdo":"pendente"),o&&a.append(A("check",10,e)),a}function Z(e,o){let a=K.exec(o);if(!a){let n=h(e,"div","spro-anotacao-linha");return n.append(h(e,"span","spro-anotacao-conteudo",o)),n}let t=a[1]!==" ",r=h(e,"div",`spro-anotacao-linha spro-anotacao-item${t?" spro-anotacao-item-feito":""}`);return r.append(W(e,t),h(e,"span","spro-anotacao-conteudo",a[2])),r}function Y(e,o){let a=h(e,"div",o.prioridade?"spro-anotacao spro-anotacao-prioridade":"spro-anotacao");a.setAttribute("data-spro-chave",T(o)),o.autor&&a.setAttribute("title",`Anota\xE7\xE3o de ${o.autor}`);let t=h(e,"div","spro-anotacao-texto");if(t.append(...o.texto.split(`
`).map(i=>Z(e,i))),o.prioridade){let i=h(e,"span","spro-anotacao-pilula","Prioridade"),s=t.firstElementChild;s?.classList.contains("spro-anotacao-item")?t.prepend(i):s?.prepend(i)}let r=h(e,"div","spro-anotacao-corpo");r.append(t),o.autor&&r.append(h(e,"div","spro-anotacao-rodape",o.autor.replace(" em "," \xB7 ")));let n=e.createElement("button");return n.setAttribute("type","button"),n.className="spro-anotacao-seta",n.hidden=!0,n.append(A("chevron",14,e)),w(n,!1),a.append(A("nota",14,e),r,n),a}function Q(e){let o=e.map(t=>t.classList.contains("spro-anotacao-expandida"));for(let t of e)t.classList.remove("spro-anotacao-expandida");let a=e.map(t=>{let r=t.querySelector(".spro-anotacao-texto");return!!r&&r.clientHeight>0&&r.scrollHeight>r.clientHeight+1});e.forEach((t,r)=>{let n=t.querySelector(".spro-anotacao-seta");n&&(n.hidden=!a[r],a[r]&&o[r]?t.classList.add("spro-anotacao-expandida"):o[r]&&w(n,!1))})}function ee(e,o){let a=!1;for(let t of e.querySelectorAll("tr")){if(t.querySelector(D)||t.classList.contains("tablesorter-filter-row"))continue;let r=t.querySelector(".spro-anotacao-coluna");if(!o){r&&(r.remove(),a=!0);for(let i of t.querySelectorAll("[data-spro-colspan]"))i.setAttribute("colspan",i.getAttribute("data-spro-colspan")),i.removeAttribute("data-spro-colspan"),a=!0;continue}let n=t.querySelector("[colspan]");if(n&&!n.hasAttribute("data-spro-colspan")){let i=n.getAttribute("colspan");n.setAttribute("data-spro-colspan",i),n.setAttribute("colspan",String(Number(i)+1)),a=!0}else if(!n&&!r&&t.children.length>=3){let i=e.ownerDocument.createElement(t.children[2].tagName.toLowerCase());i.className="spro-anotacao-coluna",i.tagName==="TH"&&(i.classList.add("infraTh"),i.textContent="Anota\xE7\xE3o",i.setAttribute("scope","col")),t.insertBefore(i,t.children[2]),a=!0}}return a}function S(e,o,a=!1){let t=[];for(let r of e.querySelectorAll(g)){let n=o&&a,i=ee(r,n);for(let s of r.querySelectorAll("tr")){let p=s.querySelector(D)?.closest("td"),d=p,f=[...s.querySelectorAll("td.spro-anotacao-coluna")];n&&p&&(d=f.shift()??e.createElement("td"),d.className="spro-anotacao-coluna",(d.parentElement!==s||d.nextElementSibling!==p)&&(s.insertBefore(d,p),i=!0));let x=o&&p?q(s):null,y=x?T(x):null,v=[...s.querySelectorAll(".spro-anotacao")],l=v.find(m=>m.getAttribute("data-spro-chave")===y);for(let m of v)m!==l&&m.remove();for(let m of f)m.remove(),i=!0;if(!x||!d)continue;let c=l??Y(e,x);c.parentElement!==d&&d.append(c),t.push(c)}i&&r.dispatchEvent(new e.defaultView.Event("spro-anotacao-colunas",{bubbles:!0}))}Q(t)}function L(e){let a=e.target?.closest?.(".spro-anotacao-seta"),t=a?.closest(".spro-anotacao");if(!a||!t)return;e.preventDefault(),e.stopPropagation();let r=a.getAttribute("aria-expanded")!=="true";t.classList.toggle("spro-anotacao-expandida",r),w(a,r)}function H(e){let o=e.defaultView,a=!1,t=!1,r=!1,n,i=new Map,s=l=>!!(l.nodeType===1?l:l.parentElement)?.closest?.(g),p=l=>l.nodeType===1&&(!!l.closest?.(g)||!!l.querySelector?.(g)),d=o?.MutationObserver?new o.MutationObserver(l=>{l.some(c=>s(c.target)||[...c.addedNodes].some(p)||[...c.removedNodes].some(p))&&x()}):null,f=o?.ResizeObserver?new o.ResizeObserver(l=>{let c=!1;for(let{target:m,contentRect:k}of l)i.get(m)!==k.width&&(c=!0),i.set(m,k.width);c&&x()}):null;function x(){r||!a||n!==void 0||(n=setTimeout(()=>{n=void 0,v()},40))}function y(){clearTimeout(n),n=void 0,d?.disconnect(),f?.disconnect(),i.clear(),e.removeEventListener("click",L,!0)}function v(){if(d?.disconnect(),S(e,a,t),!a)return;let l=new Set(e.querySelectorAll(g));for(let c of[...i.keys()])l.has(c)||(f?.unobserve(c),i.delete(c));for(let c of l)i.has(c)||(i.set(c,-1),f?.observe(c));d?.observe(e.body,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["aria-label","onmouseover","src","href"]})}return{configurar(l,c=!1){r||(a=l,t=c,y(),a&&e.addEventListener("click",L,!0),v())},fechar(){r=!0,y(),S(e,!1)}}}var V=`/*
 * Linguagem visual dos favoritos e do hist\xF3rico (sei-comum/src/ui/base.css),
 * com os tokens declarados s\xF3 no cart\xE3o: a p\xE1gina \xE9 do SEI, e o base.css tem
 * regras globais. Fundo tingido pelo tom, como a p\xEDlula de lembrete dos
 * favoritos. Modo noturno do SEI Pro = classe dark-mode no body.
 */
.spro-anotacao {
  --spro-fundo: #ffffff;
  --spro-texto: #1b1f24;
  --spro-suave: #5d6772;
  --spro-perigo: #d1352b;
  --spro-anel: 0 0 0 3px color-mix(in srgb, #1f5fbf 30%, transparent);
  --tom: #c98408;
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 7px;
  box-sizing: border-box;
  max-width: 440px;
  margin: 5px 0 3px;
  padding: 6px 28px 6px 9px;
  font: 12px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  color: var(--spro-texto);
  text-align: left;
  white-space: normal;
  background: color-mix(in srgb, var(--tom) 11%, var(--spro-fundo));
  border-radius: 8px;
}
.dark-mode .spro-anotacao {
  --spro-fundo: #1a1d21;
  --spro-texto: #e7e9ec;
  --spro-suave: #a4abb3;
  --spro-perigo: #ff7d73;
  --spro-anel: 0 0 0 3px color-mix(in srgb, #79acff 30%, transparent);
  --tom: #e8b04a;
}
/* Mais espec\xEDfico que o modo noturno: a prioridade fica vermelha nos dois temas. */
.spro-anotacao.spro-anotacao-prioridade,
.dark-mode .spro-anotacao.spro-anotacao-prioridade {
  --tom: var(--spro-perigo);
}

.spro-anotacao > .spro-icone {
  flex: none;
  margin-top: 2px;
  color: var(--tom);
}
.spro-anotacao-corpo {
  flex: 1;
  min-width: 0;
}
.spro-anotacao-texto {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  max-height: 2.9em;
  overflow: hidden;
}
.spro-anotacao-expandida .spro-anotacao-texto {
  max-height: none;
}
/* Cada linha da anota\xE7\xE3o; a altura m\xEDnima mant\xE9m as linhas em branco. */
.spro-anotacao-linha {
  min-height: 1.45em;
}

/* Checklist ("[ ]" / "[X]"): caixa desenhada, sem clique; o texto quebra alinhado depois dela. */
.spro-anotacao-item {
  display: flex;
  align-items: flex-start;
  gap: 5px;
}
.spro-anotacao-item > .spro-anotacao-conteudo {
  flex: 1;
  min-width: 0;
}
/* P\xEDlula antes de um checklist: linha pr\xF3pria. */
.spro-anotacao-texto > .spro-anotacao-pilula {
  display: flex;
  width: fit-content;
  margin: 1px 0 3px;
}
.spro-anotacao-caixa {
  flex: none;
  display: grid;
  place-items: center;
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  margin-top: 2.7px;
  border: 1.5px solid color-mix(in srgb, var(--spro-suave) 75%, transparent);
  border-radius: 3px;
  color: var(--spro-fundo);
}
.spro-anotacao-item-feito > .spro-anotacao-caixa {
  background: var(--tom);
  border-color: var(--tom);
}
.spro-anotacao-caixa svg {
  display: block;
  stroke-width: 3.2;
}
.spro-anotacao-item-feito > .spro-anotacao-conteudo {
  color: var(--spro-suave);
  text-decoration: line-through;
  text-decoration-color: color-mix(in srgb, var(--spro-suave) 70%, transparent);
}
.spro-anotacao-pilula {
  display: inline-flex;
  align-items: center;
  height: 16px;
  margin-right: 5px;
  padding: 0 6px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  vertical-align: 1px;
  color: var(--tom);
  background: color-mix(in srgb, var(--tom) 14%, transparent);
}
.spro-anotacao-rodape {
  display: none;
  margin-top: 5px;
  font-size: 11px;
  color: var(--spro-suave);
}
.spro-anotacao-expandida .spro-anotacao-rodape {
  display: block;
}

.spro-anotacao-seta {
  position: absolute;
  right: 4px;
  bottom: 4px;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--spro-suave);
  cursor: pointer;
  transition: background 150ms, color 150ms;
}
.spro-anotacao-seta[hidden] {
  display: none !important;
}
.spro-anotacao-seta:hover {
  color: var(--spro-texto);
  background: color-mix(in srgb, var(--tom) 16%, transparent);
}
.spro-anotacao-seta:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
.spro-anotacao-seta svg {
  display: block;
  transition: transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.spro-anotacao-expandida .spro-anotacao-seta svg {
  transform: rotate(180deg);
}
/*
 * O modo noturno do legado pinta todo elemento (\`.seiSlim.dark-mode * { color }\`,
 * peso 0,2,0, sei-slim.css). Aqui o peso \xE9 0,3,0: as cores do cart\xE3o voltam,
 * qualquer que seja a ordem em que as folhas carregam.
 */
.seiSlim.dark-mode .spro-anotacao,
.seiSlim.dark-mode .spro-anotacao-texto,
.seiSlim.dark-mode .spro-anotacao-conteudo,
.seiSlim.dark-mode .spro-anotacao-seta:hover {
  color: var(--spro-texto);
}
.seiSlim.dark-mode .spro-anotacao-item-feito > .spro-anotacao-conteudo {
  color: var(--spro-suave);
}
.seiSlim.dark-mode .spro-anotacao-caixa {
  color: var(--spro-fundo);
}
.seiSlim.dark-mode .spro-anotacao > .spro-icone,
.seiSlim.dark-mode .spro-anotacao-pilula {
  color: var(--tom);
}
.seiSlim.dark-mode .spro-anotacao-rodape,
.seiSlim.dark-mode .spro-anotacao-seta {
  color: var(--spro-suave);
}
/* O tra\xE7o dos \xEDcones \xE9 currentColor, e a regra universal pinta at\xE9 os <path>. */
.seiSlim.dark-mode .spro-anotacao svg,
.seiSlim.dark-mode .spro-anotacao svg * {
  color: inherit;
}

@media (prefers-reduced-motion: reduce) {
  .spro-anotacao-seta,
  .spro-anotacao-seta svg {
    transition: none;
  }
}

/* Coluna ao lado do n\xFAmero: cart\xE3o compacto, alinhado ao conte\xFAdo da linha. */
td.spro-anotacao-coluna {
  width: 30%;
  min-width: 180px;
  max-width: 440px;
  vertical-align: middle;
}
td.spro-anotacao-coluna > .spro-anotacao {
  margin: 3px 8px;
  max-width: none;
}
`;var R="mostraranotacaocontrole",I="anotacaocontrolecoluna";function P(){if(O(document,window)||new URL(location.href).searchParams.get("acao")!=="procedimento_controlar")return;let e=document.createElement("style");e.textContent=V,document.head.append(e);let o=H(document),a=!1;chrome.storage.onChanged.addListener((t,r)=>{r!=="sync"||!("dataValues"in t)||(a=!0,o.configurar(b(t.dataValues.newValue,R),b(t.dataValues.newValue,I)))}),chrome.storage.sync.get("dataValues").then(t=>{a||o.configurar(b(t.dataValues,R),b(t.dataValues,I))}).catch(()=>{})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",P,{once:!0}):P();})();
