/* GERADO por blocos-assinatura/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var d=class extends Error{codigo;detalhe;constructor(o,e,t){super(e),this.name="ErroSei",this.codigo=o,this.detalhe=t}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function X(r){if(r instanceof d)return r;if(r instanceof DOMException&&r.name==="AbortError")return new d("CANCELADO","Opera\xE7\xE3o cancelada.");let o=r instanceof Error?r.message:String(r);return new d("SEI_REDE",`Falha ao falar com o SEI: ${o}`)}var Jo={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function O(r){return r.includes("&")?r.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(o,e)=>{let t=e[0]==="#"?e[1]==="x"||e[1]==="X"?parseInt(e.slice(2),16):parseInt(e.slice(1),10):Jo[e];return t===void 0||Number.isNaN(t)?o:String.fromCodePoint(t)}):r}var uo={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var po=null;function K(r){return po?po(r):new DOMParser().parseFromString(r,"text/html")}function v(r){return(r?.textContent??"").replace(/\s+/g," ").trim()}var Zo={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function Y(r,o){let e=r[o],t="";for(o+=1;o<r.length;){let n=r[o];if(n==="\\"){let a=r[o+1];if(a==="u"&&/^[0-9a-fA-F]{4}$/.test(r.slice(o+2,o+6))){t+=String.fromCharCode(parseInt(r.slice(o+2,o+6),16)),o+=6;continue}t+=Zo[a]??a,o+=2;continue}if(n===e)return[t,o+1];t+=n,o+=1}return[t,o]}function Q(r,o){let e=[],t=o;for(;t<r.length;){let n=r[t];if(n===")")return[e,t+1];if(n===","||/\s/.test(n)){t+=1;continue}if(n==='"'||n==="'"){let[s,l]=Y(r,t);e.push(s),t=l;continue}let a=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(r.slice(t,t+32));if(a){let s=a[1];e.push(s==="null"?null:s==="true"?!0:s==="false"?!1:Number(s)),t+=s.length;continue}let i=0;for(;t<r.length;){let s=r[t];if(s==="(")i+=1;else if(s===")"){if(i===0)break;i-=1}else if(s===","&&i===0)break;t+=1}e.push(null)}return[e,t]}function A(r){return typeof r=="string"?O(r):r==null?"":String(r)}var Wo=/controlador(?:_ajax)?\.php\?acao=[^"'\s<>\\]*?infra_hash=[0-9a-f]{64,192}/g;function R(r){let o=new Set;for(let e of r.replace(/&amp;/g,"&").matchAll(Wo))o.add(e[0]);return[...o]}function D(r){let o=r.indexOf("?");return new URLSearchParams(o>=0?r.slice(o+1):"")}function j(r,o,e={}){let t=Array.isArray(r)?r:R(r);for(let n of t){let a=D(n),i=a.get("acao")??"";if(!(typeof o=="string"?i!==o:!o.test(i))&&Object.entries(e).every(([s,l])=>a.get(s)===l))return n}return null}function mo(r,o){let e=[...r.doc.querySelectorAll("#infraMenu a[href], #main-menu a[href], .infraMenu a[href]")].map(i=>i.getAttribute("href")??"").join(`
`),t=R(e).filter(i=>D(i).get("acao")===o),a=(t.length?t:R(r.html).filter(i=>D(i).get("acao")===o)).sort((i,s)=>[...D(i).keys()].length-[...D(s).keys()].length)[0];if(!a)throw new d("SEI_ACAO_INDISPONIVEL",`O menu do SEI n\xE3o oferece "${o}" para este usu\xE1rio.`);return a}function Yo(r){let o=new Map;for(let e of r.matchAll(/Nos\[(\d+)\]\s*=\s*new\s+infraArvoreNo\(/g)){let[t]=Q(r,e.index+e[0].length);o.set(Number(e[1]),{indice:Number(e[1]),args:t,props:{}})}for(let e of r.matchAll(/Nos\[(\d+)\]\.(\w+)\s*=\s*(['"])/g)){let t=o.get(Number(e[1]));if(!t)continue;let[n]=Y(r,e.index+e[0].length-1);t.props[e[2]]=n}return[...o.values()].sort((e,t)=>e.indice-t.indice)}function Qo(r){let o=[];for(let e of r.matchAll(/new\s+infraArvoreAcao\(/g)){let[t]=Q(r,e.index+e[0].length);o.push({tipo:A(t[0]),idPai:A(t[2]),href:A(t[3]),titulo:A(t[5]),icone:A(t[6]),extra:t[8]==null?void 0:A(t[8])})}return o}function fo(r,o){let e=r.find(i=>i.tipo==="NIVEL_ACESSO"&&i.idPai===o);if(!e)return{nivel:"publico"};let[t,...n]=e.titulo.split(`
`);return{nivel:/sigilos/i.test(t)||/sigiloso/.test(e.icone)?"sigiloso":"restrito",hipotese:n.join(" ").trim()||void 0}}function go(r){return[...new Set([...r.matchAll(/<img[^>]*\btitle="([^"]+)"/g)].map(o=>A(o[1])))]}function ho(r){return[...new Set([...r.matchAll(/onclick=\\?"([A-Za-z_]\w*)\(/g)].map(o=>o[1]))]}var oe=/\s*\(\d{5,}\)\s*$/;function ee(r,o){return r.filter(e=>e.args[0]==="DOCUMENTO").map(e=>{let t=A(e.args[1]),n=A(e.args[5]),a=A(e.args[7]),i=(e.props.src??"").replace(/&amp;/g,"&"),s=o.find(u=>u.tipo==="ASSINATURA"&&u.idPai===t),{nivel:l,hipotese:c}=fo(o,t),p=(/documento_([a-z0-9]+)\.svg/.exec(a)?.[1]??"interno").replace("cancelado","interno");return{id:t,numero:A(e.args[15])||(/\((\d{5,})\)\s*$/.exec(n)?.[1]??""),titulo:n.replace(oe,""),rotulo:n,icone:a,pasta:e.args[2]&&String(e.args[2]).startsWith("PASTA")?String(e.args[2]):null,externo:/documento_download_anexo/.test(i)||!/documento_interno|documento_cancelado|formulario|email/.test(a),formato:p,nivel:l,hipotese:c,assinado:!!s,assinaturas:s?s.titulo.split(`
`).slice(1).filter(Boolean):[],cancelado:/documento_cancelado/.test(a),unidadeGeradora:o.find(u=>u.tipo==="UNIDADE_GERADORA"&&u.idPai===t)?.extra,link:A(e.args[3]).replace(/&amp;/g,"&"),src:i,acoes:R(e.props.acoes??""),botoes:go(e.props.acoes??""),funcoes:ho(e.props.acoes??"")}})}function re(r){let o=r.html,e=Yo(o),t=Qo(o),n=e.find(l=>l.args[0]==="PROCESSO");if(!n)throw new d("SEI_VERSAO_NAO_SUPORTADA","A \xE1rvore do processo n\xE3o tem o n\xF3 do processo.");let a=A(n.args[1]),i=fo(t,a),s=ee(e,t);return{idProcedimento:a,protocolo:A(n.args[5])||A(n.args[15]),tipo:A(n.args[6]),nivel:i.nivel,hipotese:i.hipotese,marcadores:t.filter(l=>l.tipo==="MARCADOR"&&l.idPai===a).map(l=>l.titulo.replace(/^Marcador\n/,"").replace(/\n/g," \u2014 ")),documentos:s,acoesProcesso:R(n.props.acoes??""),botoesProcesso:go(n.props.acoes??""),funcoesProcesso:ho(n.props.acoes??""),linkProcesso:A(n.args[3]).replace(/&amp;/g,"&"),sinais:t.filter(l=>l.idPai===a),links:R(o),pagina:r}}async function bo(r,o,e){let t=await r.obter(o,e);if(!/acao=procedimento_visualizar/.test(t.url)){let n=t.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!n)throw new d("SEI_NAO_ENCONTRADO","N\xE3o foi poss\xEDvel abrir a \xE1rvore do processo.");t=await r.obter(n,e)}if(/infraArvoreNo\("PASTA"/.test(t.html)){let n=j(t.html,"procedimento_visualizar")&&R(t.html).find(a=>/abrir_pastas=1/.test(a));n&&(t=await r.obter(n,e))}return re(t)}var wo="\xA5",oo="\xB1";function vo(r){return r.map(o=>`${o.id}${oo}${o.texto}`).join(wo)}function te(r){return r?r.split(wo).map(o=>{let[e,...t]=o.split(oo);return{id:e,texto:t.join(oo)}}):[]}function xo(r){let o=[];for(let e of r.matchAll(/new\s+infraLupaSelect\(\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g))o.push([e[1],e[2]]);return o}var P=class r{constructor(o,e,t){this.http=o;this.pagina=e;this.elemento=t,this.id=t.id,this.action=(t.getAttribute("action")??"").replace(/&amp;/g,"&"),this.campos=ae(t),this.sincronizarLupas()}id;action;campos;elemento;static async abrir(o,e,t,n){let a=await o.obter(e,n);return r.de(a,t,o)}static de(o,e,t=null){let n=o.doc.querySelector(e);if(!n)throw new d("SEI_VERSAO_NAO_SUPORTADA",`A tela do SEI n\xE3o tem o formul\xE1rio esperado (${e}).`,v(o.doc.querySelector("title")));return new r(t,o,n)}pares(){return this.campos.map(o=>[o.nome,o.valor])}valor(o){return this.campos.find(e=>e.nome===o)?.valor}tem(o){return this.elemento.querySelector(`[name="${o}"]`)!==null||this.campos.some(e=>e.nome===o)}opcoes(o){let e=this.elemento.querySelector(`select[name="${o}"], select#${Ao(o)}`);return e?[...e.querySelectorAll("option")].map(t=>({valor:t.getAttribute("value")??v(t),texto:v(t),selecionada:t.hasAttribute("selected")})):[]}definir(o){for(let[e,t]of Object.entries(o)){if(t===void 0)continue;if(t===null){this.campos=this.campos.filter(a=>a.nome!==e);continue}let n=this.campos.find(a=>a.nome===e);n?n.valor=t:this.campos.push({nome:e,valor:t})}return this}escolher(o,e){let t=this.opcoes(o),n=z(e),a=t.find(i=>i.valor===e)??t.find(i=>z(i.texto)===n)??Eo(t.filter(i=>z(i.texto).includes(n)));if(!a)throw new d("ARGUMENTO_INVALIDO",`"${e}" n\xE3o \xE9 uma op\xE7\xE3o de ${o}.`,t.slice(0,40).map(i=>i.texto).join(" | "));return this.definir({[o]:a.valor}),a}linhas(o){return[...this.elemento.querySelectorAll(`${o} tr`)].filter(e=>e.querySelector("input[type=checkbox]"))}itensLupa(o){let e=this.hiddenDaLupa(o);return e?te(this.valor(e)??""):[]}definirLupa(o,e){let t=this.hiddenDaLupa(o);if(!t)throw new d("SEI_VERSAO_NAO_SUPORTADA",`A lupa ${o} n\xE3o existe nesta tela.`);return this.definir({[t]:vo(e)}),this.campos=this.campos.filter(n=>n.nome!==o&&n.nome!==`${o}[]`),this}async enviar(o={}){if(!this.http)throw new d("SEI_RESPOSTA_INESPERADA","Formul\xE1rio sem transporte HTTP.");if(!this.action)throw new d("SEI_VERSAO_NAO_SUPORTADA",`O formul\xE1rio ${this.id} n\xE3o tem action.`);let e=this.pares();o.botao&&e.push(this.botaoDeEnvio(o.botao));let t=await this.http.enviar(this.action,e,o);if(o.sucesso&&!o.sucesso(t))throw new d("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o confirmou ${o.operacao??"a opera\xE7\xE3o"}.`,`${v(t.doc.querySelector("title"))} \u2014 ${t.url.replace(/infra_hash=\w+/,"infra_hash=\u2026")}`);return t}botaoDeEnvio(o){let e=this.elemento.querySelector(`[name="${o}"]`)??Eo([...this.elemento.querySelectorAll('button[type="submit"][name^="sbm"], input[type="submit"][name^="sbm"]')]);return e?[e.getAttribute("name")??o,e.getAttribute("value")??v(e)??o]:[o,o]}hiddenDaLupa(o){let e=xo(this.pagina.html).find(([t])=>t===o);return e?e[1]:null}sincronizarLupas(){for(let[o,e]of xo(this.pagina.html)){let t=this.elemento.querySelector(`select#${Ao(o)}`);if(!t)continue;let n=[...t.querySelectorAll("option")].map(a=>({id:a.getAttribute("value")??"",texto:v(a)}));(this.valor(e)??"")||this.definir({[e]:vo(n)}),this.campos=this.campos.filter(a=>a.nome!==o&&a.nome!==`${o}[]`)}}};function ae(r){let o=[];for(let e of r.querySelectorAll("input, select, textarea")){let t=e.getAttribute("name");if(!t||e.hasAttribute("disabled"))continue;let n=e.tagName.toLowerCase();if(n==="input"){let a=(e.getAttribute("type")??"text").toLowerCase();if(["submit","button","image","reset","file"].includes(a)||(a==="checkbox"||a==="radio")&&!e.hasAttribute("checked"))continue;o.push({nome:t,valor:e.getAttribute("value")??(a==="checkbox"||a==="radio"?"on":"")})}else if(n==="textarea")o.push({nome:t,valor:e.textContent??""});else{let a=[...e.querySelectorAll("option")],i=a.filter(c=>c.hasAttribute("selected")),s=e.hasAttribute("multiple"),l=i.length?i:!s&&a.length?[a[0]]:[];for(let c of l)o.push({nome:t,valor:c.getAttribute("value")??v(c)})}}return o}function z(r){return r.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function Eo(r){return r.length===1?r[0]:void 0}function Ao(r){return r.replace(/([^\w-])/g,"\\$1")}var ne={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function J(r,o="texto"){let e="";for(let t of r){let n=t.codePointAt(0);if(n<=255){e+=t;continue}let a=ne[t];if(o==="html"){e+=a===""?"":`&#${n};`;continue}if(a!==void 0){e+=a;continue}let i=t.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");e+=[...i].every(s=>s.codePointAt(0)<=255)?i:""}return e}var ie=/[A-Za-z0-9\-_.*]/;function So(r){let o="";for(let e of r)e===" "?o+="+":ie.test(e)?o+=e:o+="%"+e.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return o}function Io(r,o={}){return r.map(([e,t])=>{let n=o[e]??"texto";return`${So(J(e))}=${So(J(t??"",n))}`}).join("&")}function yo(r){let o=e=>encodeURIComponent(J(e)).replace(/%20/g,"+");return r.map(([e,t])=>`${o(e)}=${o(t??"")}`).join("&")}var Oo="application/x-www-form-urlencoded";function eo(r){let o=r instanceof Uint8Array?r:new Uint8Array(r),e=[],t=16384;for(let n=0;n<o.length;n+=t){let a=o.subarray(n,n+t),i=new Array(a.length);for(let s=0;s<a.length;s+=1)i[s]=uo[a[s]]??a[s];e.push(String.fromCharCode(...i))}return e.join("")}var Do="application/x-www-form-urlencoded; charset=ISO-8859-1";function Po(r,o,e){let t=null;return{url:r,status:o,html:e,get doc(){return t??=K(e)}}}function Lo(r,o={}){if(/\/login\.php/i.test(r.url)||/[?&]acao=(?:infra_)?sair\b/.test(r.url))throw new d("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(r.status>=500)throw new d("SEI_EXCECAO",`O SEI respondeu com erro ${r.status}.`);if(r.html.includes('id="divInfraExcecao"')){let e=r.doc.querySelector("#divInfraExcecao");if(e){let t=v(e);throw new d("SEI_EXCECAO",t||"O SEI exibiu uma p\xE1gina de erro.",t)}}if(!o.aceitarValidacao&&r.html.includes("txaInfraValidacao")){let e=r.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(e)throw new d("SEI_VALIDACAO",e,e)}return r}function _o(r,o={}){let e=new URL(".",r),t=o.fetch??((...f)=>fetch(...f)),n=Math.max(1,o.concorrencia??3),a=0,i=[];async function s(f){a>=n&&await new Promise(b=>i.push(b)),a+=1;try{return await f()}finally{a-=1,i.shift()?.()}}let l=f=>new URL(f.replace(/&amp;/g,"&"),e).href;async function c(f,b,g){return s(async()=>{try{let x=await t(l(f),{credentials:"same-origin",redirect:"follow",...b,signal:g.sinal}),L=eo(await x.arrayBuffer());return Lo(Po(x.url||l(f),x.status,L),g)}catch(x){throw X(x)}})}async function p(f,b={}){return s(async()=>{try{let g=await t(l(f),{credentials:"same-origin",redirect:"follow",signal:b.sinal}),x=new Uint8Array(await g.arrayBuffer()),L=(g.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();L==="text/html"&&Lo(Po(g.url||l(f),g.status,eo(x)),b);let E=g.headers?.get("content-disposition")??"",m=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(E)?.[1]??/filename="?([^";]+)"?/i.exec(E)?.[1]??"");return{bytes:x,tipo:L,nome:m}}catch(g){throw X(g)}})}let u=9e5;function I(f,b,g,x){return new Promise((L,E)=>{let m=new XMLHttpRequest;m.open("POST",f,!0),m.withCredentials=!0,m.timeout=u;let B=()=>m.abort();x.sinal?.addEventListener("abort",B,{once:!0});let y=()=>x.sinal?.removeEventListener("abort",B);m.upload.addEventListener("progress",w=>{w.lengthComputable&&x.aoProgredir?.(w.loaded,w.total)}),m.addEventListener("load",()=>{y(),/login\.php/.test(m.responseURL??"")?E(new d("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI acabou durante o envio do arquivo.")):m.status>=200&&m.status<300?L(m.responseText):E(new d("SEI_REDE",`O SEI respondeu ao upload com o c\xF3digo ${m.status}.`))}),m.addEventListener("error",()=>{y(),E(new d("SEI_REDE","N\xE3o foi poss\xEDvel enviar o arquivo ao SEI."))}),m.addEventListener("timeout",()=>{y(),E(new d("SEI_REDE","O envio do arquivo demorou demais e foi interrompido."))}),m.addEventListener("abort",()=>{y(),E(new d("CANCELADO","Envio cancelado."))});let S=new FormData;S.append("filArquivo",b,g),m.send(S)})}async function $(f,b,g,x={}){if(x.sinal?.aborted)throw new d("CANCELADO","Envio cancelado.");try{return await(o.enviarArquivo??I)(l(f),b,g,x)}catch(L){throw X(L)}}return{base:e,absoluta:l,baixar:p,enviarArquivo:$,obter:(f,b={})=>c(f,{method:"GET"},b),enviar:(f,b,g={})=>c(f,g.utf8?{method:"POST",headers:{"Content-Type":Oo},body:yo(b)}:{method:"POST",headers:{"Content-Type":Do},body:Io(b,g.modos)},g)}}function se(r){let o=/Sistema Eletr(?:\u00F4|&ocirc;|\\u00F4)nico de Informa[^"]*?Vers(?:\u00E3|&atilde;)o\s*([\d.]+)/i.exec(r);return o?o[1]:/\.(?:js|svg|css)\?(\d+\.\d+\.\d+)-/.exec(r)?.[1]??""}function ce(r){let o=r.doc.querySelector("#lnkInfraUnidade")?.getAttribute("onclick")??"",e=/infra_unidade_atual=(\d+)/.exec(o)?.[1];if(e)return e;let t=/[?&]infra_unidade_atual=(\d+)/.exec(r.url)?.[1];return t||(r.doc.querySelector("#selInfraUnidades option[selected]")?.getAttribute("value")??"")}function le(r){let o=r.doc,e=o.querySelector("#lnkInfraUnidade"),t=o.querySelector("#lnkUsuarioSistema")?.getAttribute("title")??"",[,n="",a="",i=""]=/^(.*?)\s*\(([^/)]+)(?:\/([^)]+))?/.exec(t)??[],s=se(r.html);return{host:new URL(r.url).host,versao:s,maior:Number(s.split(".")[0])||0,unidade:{id:ce(r),sigla:v(e)||v(o.querySelector("#selInfraUnidades option[selected]")),nome:e?.getAttribute("title")??""},usuario:{nome:n.trim(),login:a.trim(),orgao:i.trim()}}}var de=3e4,Z=class{constructor(o,e=null,t){this.paginaViva=e;this.http=_o(o,t)}http;paginaBase=null;arvores=new Map;localizados=new Map;base(){let o=this.paginaViva?.();if(o&&o.html.includes("frmProtocoloPesquisaRapida"))return o;if(this.paginaBase)return this.paginaBase;if(o)return o;throw new d("SEI_NAO_ENCONTRADO","Abra uma tela do SEI (por exemplo, Controle de Processos) nesta aba.")}contexto(){return le(this.base())}linkMenu(o){return mo(this.base(),o)}async renovarBase(o){return this.paginaBase=await this.http.obter(this.linkMenu("procedimento_controlar"),o),this.arvores.clear(),this.localizados.clear(),this.paginaBase}async localizar(o,e){let t=o.trim();if(!t)throw new d("ARGUMENTO_INVALIDO","Informe o n\xFAmero do processo ou o n\xBA SEI do documento.");let n=this.localizados.get(t);if(n)return n;let a=P.de(this.base(),"#frmProtocoloPesquisaRapida",this.http);a.definir({txtPesquisaRapida:t});let i=await a.enviar(e);return this.guardarLocalizado(t,i)}async localizarPorLink(o,e,t){let n=o.trim(),a=this.localizados.get(n);if(a)return a;let i=D(e);if(i.get("acao")!=="procedimento_trabalhar"||!/^[0-9a-f]{64,192}$/.test(i.get("infra_hash")??""))return this.localizar(n,t);let s=await this.http.obter(e,t);return this.guardarLocalizado(n,s)}guardarLocalizado(o,e){let t=D(e.url);if(t.get("acao")!=="procedimento_trabalhar")throw new d("SEI_NAO_ENCONTRADO",`Nada encontrado no SEI para "${o}", ou voc\xEA n\xE3o tem acesso a ele.`);let n=e.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!n)throw new d("SEI_VERSAO_NAO_SUPORTADA","A tela do processo n\xE3o trouxe a \xE1rvore.");let i=D(O(n)).get("id_procedimento")??"",s=t.get("id_protocolo")??"",l={idProcedimento:i,idDocumento:s&&s!==i?s:void 0,linkArvore:O(n),linkProcesso:e.url};return this.localizados.set(o,l),l}async arvore(o,e={}){let t=await this.localizar(o,e),n=this.arvores.get(t.idProcedimento);if(n&&!e.forcar&&Date.now()-n.quando<de)return n.arvore;let a=await bo(this.http,t.linkArvore,e);return this.arvores.set(t.idProcedimento,{quando:Date.now(),arvore:a}),a}invalidar(o){o?this.arvores.delete(o):this.arvores.clear()}esquecer(o){this.localizados.delete(o.trim())}async ajax(o,e,t){let n=await this.http.enviar(o,e,{...t,aceitarValidacao:!0}),a=[];for(let i of n.html.matchAll(/<option[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>/g))a.push({id:O(i[1]),texto:O(i[2]).trim()});for(let i of n.html.matchAll(/<item\s+([^>]*)>/g)){let s=K(`<i ${i[1]}></i>`).querySelector("i");a.push({id:s?.getAttribute("id")??"",texto:s?.getAttribute("descricao")??s?.getAttribute("complemento")??""})}return a.filter(i=>i.id&&i.id!=="null")}};function Mo(r,o=r.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:o,status:200,get html(){return r.documentElement.outerHTML},doc:r}}function ro(){try{return window.top?.document??document}catch{return document}}function ue(r,o){let e=r;if(typeof r=="string"){if(!r.trim())return;try{e=JSON.parse(r)}catch{return}}return!Array.isArray(e)||e.length===0?void 0:e.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===o)?.value}function to(r,o){let e=ue(r,o);return!(e===!1||e===0||e==="")}function pe(r){let o=r.head?.querySelector(":scope > meta");return!!o&&o.getAttribute("name")==="seipro-modulo"}function No(r,o){return pe(r)?o.SEIPRO_MODULO===void 0:!1}var fe={assinatura:"bloco_assinatura_listar",interno:"bloco_interno_listar"},ge=r=>r.split(/[\n;/]|\s{2,}/).map(o=>o.trim()).filter(Boolean);function W(r){let o={};return[...([...r?.querySelectorAll("tr")??[]].find(t=>t.querySelector("th"))??r?.querySelector("tr"))?.querySelectorAll("th, td")??[]].forEach((t,n)=>{let a=z(v(t)).replace(/[^a-z0-9 ]/g,"").trim();a&&(o[a]=n)}),o}function he(r,o){let e=r.doc.querySelector("#tblBlocos"),t=W(e),n=[];for(let a of e?.querySelectorAll("tr")??[]){let s=a.querySelector("input[type=checkbox]")?.getAttribute("value")??"";if(!s)continue;let l=[...a.querySelectorAll("td")],c=u=>t[u]===void 0?"":v(l[t[u]]).replace(/\s+/g," ").trim(),p=[...a.querySelectorAll("a")].map(u=>u.getAttribute("href")??"").find(u=>u.includes("rel_bloco_protocolo_listar"));n.push({numero:s,tipo:o,estado:c("estado"),descricao:c("descricao"),geradora:c("geradora"),disponibilizado:ge(c("disponibilizacao")),grupo:c("grupo"),atribuido:c("atribuicao"),link:(p??"").replace(/&amp;/g,"&")})}return n}async function be(r,o,e){let t=await r.http.obter(r.linkMenu(fe[o]),{sinal:e,aceitarValidacao:!0});return{pagina:t,blocos:he(t,o)}}function ao(r){let o=[...r.doc.querySelector("#frmBlocoLista")?.querySelectorAll("table")??[]].find(n=>{let a=W(n);return(a.estado??a.situacao)!==void 0&&a.descricao!==void 0&&(a.numero??a.n)!==void 0});if(!o)throw new d("SEI_VERSAO_NAO_SUPORTADA","A listagem de blocos de assinatura n\xE3o foi reconhecida.");let e=W(o),t=[];for(let n of o.querySelectorAll("tr")){let a=[...n.querySelectorAll("td")];if(z(v(a[e.estado??e.situacao]))!=="disponibilizado")continue;let i=[...n.querySelectorAll("[onclick]")].map(c=>/\bacaoCancelarDisponibilizacao\(\s*['"]([^'"]+)['"]\s*\)/.exec(c.getAttribute("onclick")??"")?.[1]).find(Boolean);if(!i)continue;let s=n.querySelector('input[type="checkbox"]')?.getAttribute("value");if(s&&s!==i)continue;let l=e.numero??e.n;t.push({id:i,numero:v(a[l])||i,descricao:v(a[e.descricao])})}return t}async function Ro(r,o={}){return $o(r,o,async e=>[...new Map(e.flatMap(ao).map(t=>[t.id,t])).values()])}async function $o(r,o,e){let{pagina:t}=await be(r,"assinatura",o.sinal),n=P.de(t,"#frmBlocoLista",r.http),a={},i=t.doc.querySelector("#chkSinEstadoDisponibilizado");i&&!i.hasAttribute("checked")&&(a.chkSinEstadoDisponibilizado="on");for(let c of t.doc.querySelectorAll("#frmBlocoLista input[name], #frmBlocoLista select[name], #frmBlocoLista textarea[name]")){let p=W(c.closest("table"));if(!((p.estado??p.situacao)!==void 0&&p.descricao!==void 0&&(p.numero??p.n)!==void 0)){if(/^(txt|txa)/.test(c.name)&&c.getAttribute("type")!=="hidden"&&n.valor(c.name))a[c.name]="";else if(/^sel(?!Infra)/.test(c.name)&&c.tagName.toLowerCase()==="select"){let u=n.opcoes(c.name).find(I=>I.valor===""||/^(todos?|todas?|selecione)(\b|$)/.test(z(I.texto)));u&&n.valor(c.name)!==u.valor&&(a[c.name]=u.valor)}}}n.tem("hdnInfraPaginaAtual")&&n.valor("hdnInfraPaginaAtual")!=="0"&&(a.hdnInfraPaginaAtual="0");let s=!1,l=async(c,p,u=!1)=>(s=!0,P.de(c,"#frmBlocoLista",r.http).definir({...p,hdnInfraItemId:"",hdnInfraItensSelecionados:""}).enviar({sinal:o.sinal,...u?{botao:"sbmPesquisar"}:{},aceitarValidacao:!0}));try{let c=Object.keys(a).length?await l(t,a,!0):t,p=[];for(let u=0;ao(c),p.push(c),!!/infraAcaoPaginar\(\s*['"]\+['"]/.test(c.html);u++){if(u>=199||!P.de(c,"#frmBlocoLista").tem("hdnInfraPaginaAtual"))throw new d("SEI_VERSAO_NAO_SUPORTADA","N\xE3o foi poss\xEDvel consultar todas as p\xE1ginas de blocos.");c=await l(c,{hdnInfraPaginaAtual:String(u+1)})}return await e(p)}finally{if(s)try{await P.de(t,"#frmBlocoLista",r.http).definir({hdnInfraItemId:"",hdnInfraItensSelecionados:""}).enviar({botao:"sbmPesquisar",aceitarValidacao:!0})}catch{let c="N\xE3o foi poss\xEDvel restaurar os filtros da listagem de blocos. Confira-os na tela de Blocos de Assinatura.";try{o.aoAviso?.(c)}catch{}}}}async function Co(r,o,e,t={}){let n=new URL(r.http.absoluta(e));if(n.origin!==r.http.base.origin||n.searchParams.get("acao")!=="bloco_escolher"||!n.searchParams.get("infra_hash"))throw new d("ARGUMENTO_INVALIDO","A tela de inclus\xE3o deve pertencer \xE0 sess\xE3o atual do SEI.");return $o(r,t,async a=>{let i=a.find(c=>ao(c).some(p=>p.id===o));if(!i)throw new d("SEI_ACAO_INDISPONIVEL","O SEI n\xE3o oferece cancelar a disponibiliza\xE7\xE3o deste bloco nesta unidade.");await xe(r,i,o,"cancelar",t);let l=[...(await r.http.obter(n.href,t)).doc.querySelectorAll("#frmBlocoEscolher #selBloco option")].find(c=>c.getAttribute("value")===o&&!c.hasAttribute("disabled")&&!c.parentElement?.hasAttribute("disabled"));if(!l)throw new d("SEI_RESPOSTA_INESPERADA","O SEI n\xE3o confirmou o retorno do bloco na tela de inclus\xE3o. Confira seu estado antes de tentar novamente.");return{id:o,rotulo:v(l)}})}var ve={disponibilizar:{sei:"bloco_disponibilizar",vira:"Disponibilizado",ja:["Disponibilizado"],exige:["Gerado","Retornado"],frase:r=>`disponibilizar o bloco ${r}`},cancelar:{sei:"bloco_cancelar_disponibilizacao",vira:"Gerado",ja:["Gerado"],exige:["Disponibilizado"],frase:r=>`cancelar a disponibiliza\xE7\xE3o do bloco ${r}`},concluir:{sei:"bloco_concluir",vira:"Conclu\xEDdo",ja:["Conclu\xEDdo"],frase:r=>`concluir o bloco ${r}`},reabrir:{sei:"bloco_reabrir",vira:"Gerado",ja:["Gerado","Disponibilizado","Retornado"],exige:["Conclu\xEDdo"],frase:r=>`reabrir o bloco ${r}`},retornar:{sei:"bloco_retornar",vira:"Retornado",ja:["Retornado"],exige:["Disponibilizado"],frase:r=>`retornar o bloco ${r}`},excluir:{sei:"bloco_excluir",vira:"(exclu\xEDdo)",frase:r=>`excluir o bloco ${r}`}};async function xe(r,o,e,t,n){let a=ve[t],i=j(o.html,a.sei);if(!i)throw new d("SEI_ACAO_INDISPONIVEL",`O SEI n\xE3o oferece ${a.frase(e)} nesta unidade.`);let s=P.de(o,"#frmBlocoLista",r.http).definir({hdnInfraItemId:e,hdnInfraItensSelecionados:""});await r.http.enviar(i,s.pares(),{sinal:n.sinal})}var M={fill:"currentColor",stroke:"none"},To="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",qo={estrela:[["path",{d:To}]],estrelaCheia:[["path",{d:To,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...M}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...M}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...M}],["circle",{cx:"12",cy:"12",r:"1.4",...M}],["circle",{cx:"19",cy:"12",r:"1.4",...M}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...M}],["circle",{cx:"15",cy:"6",r:"1.3",...M}],["circle",{cx:"9",cy:"12",r:"1.3",...M}],["circle",{cx:"15",cy:"12",r:"1.3",...M}],["circle",{cx:"9",cy:"18",r:"1.3",...M}],["circle",{cx:"15",cy:"18",r:"1.3",...M}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},zr=Object.keys(qo);function no(r,o=18,e=document){let t="http://www.w3.org/2000/svg",n=e.createElementNS(t,"svg"),a={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,s]of Object.entries(a))n.setAttribute(i,s);for(let[i,s]of qo[r]){let l=e.createElementNS(t,i);for(let[c,p]of Object.entries(s))l.setAttribute(c,p);n.append(l)}return n}var zo="spro-blk-host";function N(r,o,e="",t){let n=r.createElement(o);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n}function Bo(r,o,e){let t=N(r,"button",o,e);return t.type="button",t}function Vo(r,o={}){r.querySelectorAll(`.${zo}`).forEach(x=>x.remove());let e=N(r,"div",zo);e.setAttribute("data-tema",o.escuro?"escuro":"claro");let t=e.attachShadow({mode:"open"}),n=r.createElement("style");n.textContent=o.css??"";let a=N(r,"dialog","spro-dialogo spro-blk-dialogo");a.setAttribute("aria-labelledby","spro-blk-titulo");let i=N(r,"h2","","Retornar bloco disponibilizado");i.id="spro-blk-titulo";let s=N(r,"span","spro-dialogo-icone");s.setAttribute("aria-hidden","true"),s.append(no("restaurar",18,r));let l=Bo(r,"spro-botao-icone","");l.setAttribute("aria-label","Fechar"),l.title="Fechar (Esc)",l.dataset.sproFechar="",l.append(no("fechar",16,r));let c=r.createElement("header");c.append(s,i,l);let p=N(r,"p","spro-blk-texto","O retorno cancela a disponibiliza\xE7\xE3o para outras unidades e libera o bloco para incluir novos documentos. Depois da inclus\xE3o, voc\xEA pode disponibiliz\xE1-lo novamente."),u=N(r,"p","spro-blk-status","Carregando blocos disponibilizados\u2026");u.setAttribute("role","status"),u.setAttribute("aria-live","polite");let I=N(r,"fieldset","spro-blk-lista");I.hidden=!0,I.append(N(r,"legend","","Selecione o bloco"));let $=Bo(r,"spro-botao primario","Retornar bloco");$.dataset.sproConfirmar="",$.disabled=!0;let f=N(r,"div","spro-dialogo-rodape");f.append($);let b=N(r,"div","spro-dialogo-corpo");b.append(p,u,I,f),a.append(c,b),t.append(n,a);let g=()=>{typeof a.close=="function"&&a.open&&a.close(),e.remove()};return a.addEventListener("close",()=>e.remove()),{host:e,raiz:t,dialogo:a,titulo:i,explicacao:p,status:u,lista:I,confirmar:$,fecharX:l,remover:g,abrir(){(r.body??r.documentElement).append(e),typeof a.showModal=="function"?a.showModal():a.setAttribute("open","")}}}function Ho({doc:r,url:o,sei:e,topo:t=r,css:n=""}){let a=!1,i=!1,s=!1,l=null,c=null,p=null,u=new Set,I=new URL(o).searchParams.get("acao")==="bloco_escolher";function $(){c?.abort(),c=null;let E=l;l=null,E?.remover(),p?.isConnected&&p.focus(),p=null}function f(){$();for(let E of u)E.remove();u.clear()}function b(){if(!a||i||!I)return;let E=r.querySelector("#frmBlocoEscolher #selBloco");if(!E)return;for(let y of u)y.isConnected||u.delete(y);let m=[...r.querySelectorAll("#frmBlocoEscolher #divInfraBarraComandosSuperior, #frmBlocoEscolher #divInfraBarraComandosInferior")],B=m.length?m:[E.parentElement];for(let y of B){if(y.querySelector(".spro-blocos-retornar"))continue;let S=r.createElement("button");S.type="button",S.className="infraButton spro-blocos-retornar",S.textContent="Retornar bloco disponibilizado",S.disabled=s,S.addEventListener("click",()=>{g(S)}),y.append(S),u.add(S)}}async function g(E){if(!a||i||l||s)return;p=E;let m=Vo(t,{css:n,escuro:!!t.body?.classList.contains("dark-mode")}),{dialogo:B,titulo:y,explicacao:S,status:w,lista:C,confirmar:T,fecharX:F}=m;l=m;let io=()=>{s||$()};B.addEventListener("cancel",h=>{h.preventDefault(),io()}),B.addEventListener("close",()=>{l===m&&(l=null,c?.abort(),c=null)}),F.addEventListener("click",io),m.abrir(),F.focus();let G="",_="",so=h=>{_=h};C.addEventListener("change",()=>{G=C.querySelector("input:checked")?.value??"",T.disabled=!G||s});let co=new AbortController;c=co;let V=()=>!i&&a&&l===m;try{let h=await Ro(e,{sinal:co.signal,aoAviso:so});if(!V())return;if(c=null,!h.length){w.textContent="Nenhum bloco disponibilizado que possa retornar nesta unidade foi encontrado."+(_?` ${_}`:""),T.remove();return}for(let k of h){let q=t.createElement("label"),H=t.createElement("input");H.type="radio",H.name="spro-bloco-retorno",H.value=k.id;let U=t.createElement("span");U.textContent=`${k.numero} - ${k.descricao}`,q.append(H,U),C.append(q)}C.hidden=!1,w.textContent="Escolha um bloco e confirme o retorno."+(_?` ${_}`:""),C.querySelector("input")?.focus()}catch(h){if(!V())return;c=null,w.textContent=h instanceof Error?h.message:"N\xE3o foi poss\xEDvel carregar os blocos. Tente novamente.",_&&(w.textContent+=` ${_}`),T.remove()}T.addEventListener("click",()=>{Ko()});async function Ko(){if(!(!V()||s||!G||T.disabled)){s=!0,T.disabled=!0,F.disabled=!0,C.disabled=!0;for(let h of u)h.disabled=!0;w.textContent="Retornando o bloco e verificando a inclus\xE3o\u2026";try{let h=await Co(e,G,o,{aoAviso:so});if(!V())return;let k=r.querySelector("#frmBlocoEscolher #selBloco");if(!k)w.textContent="Bloco retornado no SEI. A tela de inclus\xE3o mudou; atualize-a antes de continuar.";else{let q=[...k.options].find(U=>U.value===h.id);if(!q){q=r.createElement("option"),q.value=h.id;let U=[...k.options].find(lo=>/^\d+$/.test(lo.value)&&Number(lo.value)<Number(h.id));k.insertBefore(q,U??null)}q.textContent=h.rotulo,k.value=h.id;let H=r.defaultView.Event;k.dispatchEvent(new H("chosen:updated",{bubbles:!0})),w.textContent="Bloco retornado e selecionado no campo Bloco. Voc\xEA pode incluir os documentos marcados."}_&&(w.textContent+=` ${_}`),y.textContent="Bloco retornado",S.remove(),C.remove(),T.remove()}catch(h){if(!V())return;w.textContent=h instanceof Error?h.message:"N\xE3o foi poss\xEDvel confirmar o retorno. Confira o bloco no SEI antes de tentar novamente.",_&&(w.textContent+=` ${_}`),T.disabled=!1}finally{s=!1;for(let h of u)h.disabled=!1;V()&&(F.disabled=!1,C.disabled=!1,F.focus())}}}}let x=r.defaultView.MutationObserver,L=new x(b);return I&&L.observe(r.body,{childList:!0,subtree:!0}),{configurar(E){i||(a=E,a?b():f())},fechar(){i=!0,a=!1,L.disconnect(),f()}}}var Uo=`/*
 * Base visual dos m\xF3dulos novos do SEI Pro.
 *
 * Tokens no :root (e no :host, para valerem dentro de Shadow DOM: o bal\xE3o que o
 * content script abre na p\xE1gina do SEI). O modo escuro vem de duas formas:
 * for\xE7ado por data-tema (o painel abaixo da lista segue o SEI, que s\xF3 \xE9 escuro
 * com o modo noturno do SEI Pro) ou pelo sistema, quando ningu\xE9m for\xE7ou nada
 * (o painel lateral). A cor de destaque pode vir do tema do SEI
 * (--spro-cor-sei, posta pelo app embutido).
 */
:root,
:host {
  --spro-fundo: #ffffff;
  --spro-fundo-2: #f6f7f9;
  --spro-fundo-3: #eceef2;
  --spro-pagina: #f3f4f7;
  --spro-texto: #1b1f24;
  --spro-suave: #5d6772;
  --spro-fraco: #6e767f;
  --spro-borda: #e3e6eb;
  --spro-borda-forte: #cfd4db;
  --spro-destaque: #1f5fbf;
  --spro-destaque-texto: #ffffff;
  --spro-perigo: #d1352b;
  --spro-aviso: #b45c0a;
  --spro-ok: #12805c;
  --spro-novidade: #6d4fd8;
  --spro-estrela: #f2a516;
  --spro-sombra-1: 0 1px 2px rgb(16 24 40 / 6%);
  --spro-sombra-2: 0 2px 4px -2px rgb(16 24 40 / 8%), 0 6px 14px -4px rgb(16 24 40 / 12%);
  --spro-sombra-3: 0 10px 24px -6px rgb(16 24 40 / 18%), 0 24px 56px -12px rgb(16 24 40 / 24%);
  --spro-veu: rgb(17 21 28 / 46%);
  --spro-raio-p: 6px;
  --spro-raio: 8px;
  --spro-raio-g: 12px;
  --spro-raio-xg: 16px;
  --spro-fonte: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --spro-mono: ui-monospace, "SF Mono", "Cascadia Mono", "Roboto Mono", Menlo, Consolas, monospace;
  --spro-dur: 150ms;
  --spro-curva: cubic-bezier(0.2, 0.8, 0.2, 1);
  --spro-destaque-suave: color-mix(in srgb, var(--spro-destaque) 10%, transparent);
  --spro-destaque-medio: color-mix(in srgb, var(--spro-destaque) 18%, transparent);
  --spro-anel: 0 0 0 3px color-mix(in srgb, var(--spro-destaque) 30%, transparent);
  color-scheme: light;
}
:root[data-tema="escuro"],
:host([data-tema="escuro"]) {
  --spro-fundo: #1a1d21;
  --spro-fundo-2: #22262b;
  --spro-fundo-3: #2b3036;
  --spro-pagina: #141619;
  --spro-texto: #e7e9ec;
  --spro-suave: #a4abb3;
  --spro-fraco: #767e87;
  --spro-borda: #2f343a;
  --spro-borda-forte: #3d434a;
  --spro-destaque: #79acff;
  --spro-destaque-texto: #0a1526;
  --spro-perigo: #ff7d73;
  --spro-aviso: #e8b04a;
  --spro-ok: #4fcf96;
  --spro-novidade: #ab98ff;
  --spro-estrela: #f6b73c;
  --spro-sombra-1: 0 1px 2px rgb(0 0 0 / 30%);
  --spro-sombra-2: 0 2px 4px -2px rgb(0 0 0 / 40%), 0 6px 14px -4px rgb(0 0 0 / 45%);
  --spro-sombra-3: 0 10px 24px -6px rgb(0 0 0 / 50%), 0 24px 56px -12px rgb(0 0 0 / 60%);
  --spro-veu: rgb(0 0 0 / 58%);
  --spro-destaque-suave: color-mix(in srgb, var(--spro-destaque) 14%, transparent);
  --spro-destaque-medio: color-mix(in srgb, var(--spro-destaque) 24%, transparent);
  color-scheme: dark;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-tema]),
  :host(:not([data-tema])) {
    --spro-fundo: #1a1d21;
    --spro-fundo-2: #22262b;
    --spro-fundo-3: #2b3036;
    --spro-pagina: #141619;
    --spro-texto: #e7e9ec;
    --spro-suave: #a4abb3;
    --spro-fraco: #767e87;
    --spro-borda: #2f343a;
    --spro-borda-forte: #3d434a;
    --spro-destaque: #79acff;
    --spro-destaque-texto: #0a1526;
    --spro-perigo: #ff7d73;
    --spro-aviso: #e8b04a;
    --spro-ok: #4fcf96;
    --spro-novidade: #ab98ff;
    --spro-estrela: #f6b73c;
    --spro-sombra-1: 0 1px 2px rgb(0 0 0 / 30%);
    --spro-sombra-2: 0 2px 4px -2px rgb(0 0 0 / 40%), 0 6px 14px -4px rgb(0 0 0 / 45%);
    --spro-sombra-3: 0 10px 24px -6px rgb(0 0 0 / 50%), 0 24px 56px -12px rgb(0 0 0 / 60%);
    --spro-veu: rgb(0 0 0 / 58%);
    --spro-destaque-suave: color-mix(in srgb, var(--spro-destaque) 14%, transparent);
    --spro-destaque-medio: color-mix(in srgb, var(--spro-destaque) 24%, transparent);
    color-scheme: dark;
  }
}
/* Destaque na cor do tema do SEI (painel abaixo da lista). No escuro, clareado para ter contraste. */
:root[data-cor-sei] {
  --spro-destaque: var(--spro-cor-sei);
}
:root[data-cor-sei][data-tema="escuro"] {
  --spro-destaque: color-mix(in srgb, var(--spro-cor-sei) 45%, #ffffff);
}

/* [hidden] perde para display de classe; o agente aprendeu isso do jeito dif\xEDcil. */
[hidden] {
  /* biome-ignore lint/complexity/noImportantStyles: [hidden] precisa vencer o display das classes */
  display: none !important;
}
.spro-icone {
  flex: none;
  vertical-align: middle;
}

/* ---------- Bot\xF5es ---------- */
.spro-botao {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 30px;
  padding: 0 12px;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-raio);
  box-shadow: var(--spro-sombra-1);
  cursor: pointer;
  transition:
    background var(--spro-dur),
    border-color var(--spro-dur),
    box-shadow var(--spro-dur),
    color var(--spro-dur);
}
.spro-botao:hover {
  background: var(--spro-fundo-2);
  border-color: color-mix(in srgb, var(--spro-borda-forte) 60%, var(--spro-texto));
}
.spro-botao:active {
  background: var(--spro-fundo-3);
}
.spro-botao .spro-icone {
  color: var(--spro-suave);
}
.spro-botao.primario {
  color: var(--spro-destaque-texto);
  background: var(--spro-destaque);
  border-color: transparent;
  box-shadow:
    var(--spro-sombra-1),
    inset 0 1px 0 rgb(255 255 255 / 14%);
}
.spro-botao.primario .spro-icone {
  color: inherit;
}
.spro-botao.primario:hover {
  background: color-mix(in srgb, var(--spro-destaque) 88%, #000000);
}
.spro-botao.perigo {
  color: var(--spro-perigo);
}
.spro-botao.perigo .spro-icone {
  color: inherit;
}
.spro-botao.primario.perigo {
  color: #ffffff;
  background: var(--spro-perigo);
}
.spro-botao.fantasma {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}
.spro-botao.fantasma:hover {
  background: var(--spro-fundo-3);
}
.spro-botao.pequeno {
  min-height: 26px;
  padding: 0 9px;
  font-size: 12px;
}
.spro-botao:disabled,
.spro-botao-icone:disabled {
  opacity: 0.5;
  cursor: default;
  pointer-events: none;
}
.spro-botao-icone {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 30px;
  height: 30px;
  padding: 0;
  color: var(--spro-suave);
  background: none;
  border: 0;
  border-radius: var(--spro-raio);
  cursor: pointer;
  transition:
    background var(--spro-dur),
    color var(--spro-dur);
}
.spro-botao-icone:hover,
.spro-botao-icone[aria-expanded="true"] {
  color: var(--spro-texto);
  background: var(--spro-fundo-3);
}
.spro-botao-icone.pequeno {
  width: 26px;
  height: 26px;
}

/* ---------- Campos ---------- */
.spro-campo {
  box-sizing: border-box;
  min-height: 32px;
  min-width: 0;
  padding: 5px 10px;
  font: inherit;
  font-size: 13px;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-raio);
  transition:
    border-color var(--spro-dur),
    box-shadow var(--spro-dur);
}
.spro-campo::placeholder {
  color: var(--spro-fraco);
}
.spro-campo:hover {
  border-color: color-mix(in srgb, var(--spro-borda-forte) 70%, var(--spro-texto));
}
textarea.spro-campo {
  resize: vertical;
  line-height: 1.45;
  padding: 8px 10px;
}
.spro-campo:focus,
.spro-campo:focus-visible {
  outline: none;
  border-color: var(--spro-destaque);
  box-shadow: var(--spro-anel);
}
.spro-botao:focus-visible,
.spro-botao-icone:focus-visible,
.spro-combo:focus-visible,
.spro-chip:focus-visible,
.spro-segmentado button:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
/* No menu o fundo j\xE1 mostra o item em foco (o foco anda junto com o mouse). */
.spro-menu-item:focus-visible {
  outline: none;
}
input[type="checkbox"],
input[type="radio"] {
  accent-color: var(--spro-destaque);
}

/* ---------- Controle segmentado ---------- */
.spro-segmentado {
  display: inline-flex;
  align-items: stretch;
  gap: 2px;
  padding: 2px;
  background: var(--spro-fundo-3);
  border-radius: calc(var(--spro-raio) + 1px);
}
.spro-segmentado button {
  all: unset;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 26px;
  padding: 0 11px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--spro-suave);
  border-radius: var(--spro-raio-p);
  cursor: pointer;
  white-space: nowrap;
  transition:
    background var(--spro-dur),
    color var(--spro-dur),
    box-shadow var(--spro-dur);
}
.spro-segmentado button:hover {
  color: var(--spro-texto);
}
.spro-segmentado button[aria-selected="true"],
.spro-segmentado button[aria-pressed="true"],
.spro-segmentado button[aria-checked="true"] {
  color: var(--spro-texto);
  background: var(--spro-fundo);
  box-shadow: var(--spro-sombra-1);
  font-weight: 600;
}

/* ---------- Chips (etiquetas) e p\xEDlulas ---------- */
.spro-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 24px;
  padding: 0 10px;
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  color: var(--spro-texto);
  background: color-mix(in srgb, var(--cor, var(--spro-fundo-3)) 30%, var(--spro-fundo));
  border: 1px solid color-mix(in srgb, var(--cor, var(--spro-borda-forte)) 60%, transparent);
  border-radius: 999px;
  cursor: pointer;
  transition:
    background var(--spro-dur),
    border-color var(--spro-dur),
    opacity var(--spro-dur);
}
:root[data-tema="escuro"] .spro-chip,
:host([data-tema="escuro"]) .spro-chip {
  background: color-mix(in srgb, var(--cor, var(--spro-fundo-3)) 16%, var(--spro-fundo));
}
@media (prefers-color-scheme: dark) {
  :root:not([data-tema]) .spro-chip,
  :host(:not([data-tema])) .spro-chip {
    background: color-mix(in srgb, var(--cor, var(--spro-fundo-3)) 16%, var(--spro-fundo));
  }
}
.spro-chip::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--cor, var(--spro-fraco));
}
.spro-chip[aria-pressed="false"] {
  color: var(--spro-suave);
  background: transparent;
  border-color: var(--spro-borda-forte);
  border-style: dashed;
}
.spro-pilula {
  --tom: var(--spro-suave);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 20px;
  max-width: 100%;
  padding: 0 7px;
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  color: var(--tom);
  background: color-mix(in srgb, var(--tom) 11%, transparent);
  border-radius: 999px;
  box-sizing: border-box;
}
.spro-pilula > span {
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ---------- Seletor inteligente (combobox) ---------- */
.spro-combo {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  min-height: 30px;
  min-width: 0;
  max-width: 100%;
  padding: 0 8px 0 10px;
  font: inherit;
  font-size: 13px;
  text-align: left;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-raio);
  box-shadow: var(--spro-sombra-1);
  cursor: pointer;
  transition:
    background var(--spro-dur),
    border-color var(--spro-dur),
    box-shadow var(--spro-dur);
}
.spro-combo:hover {
  background: var(--spro-fundo-2);
}
.spro-combo > .spro-icone {
  color: var(--spro-suave);
}
.spro-combo > .spro-icone:last-child {
  margin-left: auto;
  color: var(--spro-fraco);
  transition: transform var(--spro-dur) var(--spro-curva);
}
.spro-combo-aberto {
  border-color: var(--spro-destaque);
  box-shadow: var(--spro-anel);
}
.spro-combo-aberto > .spro-icone:last-child {
  transform: rotate(180deg);
}
.spro-combo-ativo {
  color: var(--spro-destaque);
  background: var(--spro-destaque-suave);
  border-color: color-mix(in srgb, var(--spro-destaque) 45%, transparent);
}
.spro-combo-ativo:hover {
  background: var(--spro-destaque-medio);
}
.spro-combo-ativo > .spro-icone {
  color: inherit;
}
.spro-combo-texto {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1 1 auto;
}
.spro-combo-rotulo {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.spro-combo-vazio {
  color: var(--spro-suave);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.spro-combo-compl {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  color: var(--spro-suave);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.spro-combo-erro {
  border-color: var(--spro-perigo);
}
.spro-combo-mais {
  flex: none;
  padding: 1px 6px;
  font-size: 11px;
  font-weight: 600;
  color: var(--spro-destaque-texto);
  background: var(--spro-destaque);
  border-radius: 999px;
}
.spro-combo-cor {
  flex: none;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 12%);
}
.spro-combo-pop,
.spro-menu-pop {
  position: fixed;
  z-index: 2147483000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  overflow: hidden;
  font-family: var(--spro-fonte);
  font-size: 13px;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-g);
  box-shadow: var(--spro-sombra-3);
  animation: spro-surgir 140ms var(--spro-curva);
  transform-origin: top center;
}
.spro-flutuante-cima {
  transform-origin: bottom center;
}
@keyframes spro-surgir {
  from {
    opacity: 0;
    transform: translateY(-4px) scale(0.98);
  }
}
.spro-combo-cabeca {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  color: var(--spro-fraco);
  border-bottom: 1px solid var(--spro-borda);
}
.spro-combo-busca {
  flex: 1;
  min-width: 0;
  height: 38px;
  padding: 0;
  font: inherit;
  color: var(--spro-texto);
  background: transparent;
  border: 0;
  outline: none;
}
.spro-combo-busca::placeholder {
  color: var(--spro-fraco);
}
.spro-combo-lista {
  flex: 1 1 auto;
  min-height: 0;
  margin: 0;
  padding: 4px;
  overflow: auto;
  list-style: none;
  outline: none;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.spro-combo-op {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 6px 8px;
  border-radius: var(--spro-raio-p);
  cursor: pointer;
  user-select: none;
}
.spro-combo-op > .spro-icone {
  color: var(--spro-suave);
}
.spro-combo-op-ativa {
  background: var(--spro-fundo-3);
}
.spro-combo-op[aria-selected="true"] {
  font-weight: 600;
}
.spro-combo-op-textos {
  display: grid;
  gap: 1px;
  min-width: 0;
  flex: 1 1 auto;
}
.spro-combo-op-rotulo {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.spro-combo-op-rotulo mark {
  color: inherit;
  background: color-mix(in srgb, var(--spro-estrela) 35%, transparent);
  border-radius: 2px;
}
.spro-combo-op-linha {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}
.spro-combo-op-linha > .spro-combo-op-rotulo {
  flex: none;
  max-width: 55%;
}
.spro-combo-op-compl {
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  font-weight: 400;
  color: var(--spro-suave);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.spro-combo-op-compl mark {
  color: inherit;
  background: color-mix(in srgb, var(--spro-estrela) 35%, transparent);
  border-radius: 2px;
}
.spro-combo-op-desc {
  font-size: 11.5px;
  font-weight: 400;
  color: var(--spro-suave);
  white-space: normal;
}
.spro-combo-caixa {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  color: var(--spro-destaque-texto);
  border: 1.5px solid var(--spro-borda-forte);
  border-radius: 5px;
  transition:
    background var(--spro-dur),
    border-color var(--spro-dur);
}
.spro-combo-op[aria-selected="true"] .spro-combo-caixa {
  background: var(--spro-destaque);
  border-color: var(--spro-destaque);
}
.spro-combo-caixa .spro-icone {
  stroke-width: 3;
}
.spro-combo-conta {
  flex: none;
  margin-left: auto;
  min-width: 18px;
  padding: 0 6px;
  font-size: 11px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  text-align: center;
  color: var(--spro-suave);
  background: var(--spro-fundo-3);
  border-radius: 999px;
}
.spro-combo-marca {
  flex: none;
  margin-left: auto;
  display: inline-flex;
  color: var(--spro-destaque);
}
.spro-combo-conta + .spro-combo-marca {
  margin-left: 0;
}
.spro-combo-extras:empty {
  display: none;
}
.spro-combo-nada {
  margin: 0;
  padding: 14px 12px;
  text-align: center;
  color: var(--spro-suave);
}
.spro-combo-resumo {
  margin: 0;
  padding: 6px 12px 7px;
  font-size: 11.5px;
  color: var(--spro-fraco);
  border-top: 1px solid var(--spro-borda);
}
.spro-combo-falha {
  color: var(--spro-perigo);
}
.spro-combo-esqueleto {
  display: flex;
  align-items: center;
  height: 32px;
  padding: 0 8px;
}
.spro-combo-esqueleto > span {
  display: block;
  height: 10px;
  background: linear-gradient(90deg, var(--spro-fundo-3) 25%, var(--spro-fundo-2) 50%, var(--spro-fundo-3) 75%);
  background-size: 200% 100%;
  border-radius: 5px;
  animation: spro-brilho-esqueleto 1.3s linear infinite;
}
@keyframes spro-brilho-esqueleto {
  to {
    background-position: -200% 0;
  }
}
.spro-combo-criar {
  all: unset;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 4px 4px;
  padding: 7px 8px;
  font-weight: 500;
  color: var(--spro-destaque);
  border-radius: var(--spro-raio-p);
  cursor: pointer;
}
.spro-combo-criar:hover,
.spro-combo-criar:focus-visible {
  background: var(--spro-destaque-suave);
}
.spro-combo-rodape {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 6px 6px 12px;
  background: var(--spro-fundo-2);
  border-top: 1px solid var(--spro-borda);
}
.spro-combo-total {
  flex: 1;
  font-size: 12px;
  color: var(--spro-suave);
  white-space: nowrap;
}
.spro-combo-acao {
  all: unset;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 500;
  color: var(--spro-destaque);
  border-radius: var(--spro-raio-p);
  cursor: pointer;
}
.spro-combo-acao:hover,
.spro-combo-acao:focus-visible {
  background: var(--spro-destaque-suave);
}
.spro-combo-acao:disabled {
  color: var(--spro-fraco);
  pointer-events: none;
}

/* ---------- Menu ---------- */
.spro-menu-pop {
  padding: 5px;
  overflow: auto;
}
.spro-menu-item {
  all: unset;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 10px 7px 8px;
  border-radius: var(--spro-raio-p);
  cursor: pointer;
  white-space: nowrap;
}
.spro-menu-item:hover,
.spro-menu-item:focus {
  background: var(--spro-fundo-3);
}
.spro-menu-icone {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  flex: none;
  color: var(--spro-suave);
  background: var(--spro-fundo-2);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-p);
  box-sizing: border-box;
}
.spro-menu-item:hover .spro-menu-icone,
.spro-menu-item:focus .spro-menu-icone {
  color: var(--spro-destaque);
  background: var(--spro-fundo);
}
.spro-menu-rotulo {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
}
.spro-menu-dica {
  font-size: 11.5px;
  color: var(--spro-fraco);
  font-variant-numeric: tabular-nums;
}
.spro-menu-perigo {
  color: var(--spro-perigo);
}
.spro-menu-perigo .spro-menu-icone,
.spro-menu-perigo:hover .spro-menu-icone,
.spro-menu-perigo:focus .spro-menu-icone {
  color: var(--spro-perigo);
  background: color-mix(in srgb, var(--spro-perigo) 10%, transparent);
  border-color: color-mix(in srgb, var(--spro-perigo) 22%, transparent);
}
.spro-menu-sep {
  height: 1px;
  margin: 5px 6px;
  background: var(--spro-borda);
}

/* ---------- Di\xE1logo ---------- */
dialog.spro-dialogo {
  box-sizing: border-box;
  width: min(580px, calc(100vw - 24px));
  max-width: none;
  max-height: min(calc(100vh - 32px), 820px);
  padding: 0;
  font-family: var(--spro-fonte);
  font-size: 13px;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-xg);
  box-shadow: var(--spro-sombra-3);
  overflow: hidden;
}
dialog.spro-dialogo[open] {
  display: flex;
  flex-direction: column;
  animation: spro-dialogo-entrar 180ms var(--spro-curva);
}
@keyframes spro-dialogo-entrar {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.985);
  }
}
dialog.spro-dialogo::backdrop {
  background: var(--spro-veu);
  backdrop-filter: blur(2px);
}
dialog.spro-dialogo > header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 16px 12px 18px;
  flex: none;
}
.spro-dialogo-icone {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 34px;
  height: 34px;
  color: var(--spro-destaque);
  background: var(--spro-destaque-suave);
  border-radius: var(--spro-raio);
}
dialog.spro-dialogo > header h2 {
  flex: 1;
  min-width: 0;
  margin: 0;
  text-align: left;
  font-size: 15.5px;
  font-weight: 650;
  letter-spacing: -0.005em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.spro-dialogo-corpo {
  display: grid;
  gap: 12px;
  min-height: 0;
  padding: 2px 18px 18px;
  overflow: auto;
  scrollbar-width: thin;
}
.spro-dialogo-rodape {
  position: sticky;
  bottom: -18px;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  margin: 6px -18px -18px;
  padding: 12px 18px;
  background: var(--spro-fundo-2);
  border-top: 1px solid var(--spro-borda);
}
.spro-dialogo-rodape > .spro-esquerda {
  margin-right: auto;
}

/* ---------- Aviso (toast) ---------- */
.spro-aviso {
  position: fixed;
  left: 50%;
  bottom: 16px;
  z-index: 2147483001;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: min(560px, calc(100vw - 24px));
  box-sizing: border-box;
  padding: 10px 10px 10px 14px;
  font-family: var(--spro-fonte);
  font-size: 13px;
  line-height: 1.35;
  color: #f3f5f8;
  background: #1f2329;
  border: 1px solid rgb(255 255 255 / 8%);
  border-radius: var(--spro-raio-g);
  box-shadow: var(--spro-sombra-3);
  transform: translateX(-50%);
  animation: spro-aviso-entrar 220ms var(--spro-curva);
}
/* Como popover (camada de cima, acima de di\xE1logo aberto): sem a posi\xE7\xE3o e a margem padr\xE3o do navegador. */
.spro-aviso[popover] {
  inset: auto auto 16px 50%;
  margin: 0;
  overflow: visible;
}
.spro-aviso > .spro-icone {
  color: #8fd6b4;
}
.spro-aviso > span {
  flex: 1;
}
@keyframes spro-aviso-entrar {
  from {
    opacity: 0;
    transform: translate(-50%, 10px);
  }
}
.spro-aviso button {
  flex: none;
  padding: 5px 10px;
  font: inherit;
  font-weight: 600;
  color: #9cc3ff;
  background: rgb(255 255 255 / 6%);
  border: 0;
  border-radius: var(--spro-raio-p);
  cursor: pointer;
}
.spro-aviso button:hover {
  background: rgb(255 255 255 / 12%);
}

@media (prefers-reduced-motion: reduce) {
  .spro-combo-pop,
  .spro-menu-pop,
  dialog.spro-dialogo[open],
  .spro-combo-esqueleto > span,
  .spro-aviso {
    animation: none;
  }
  * {
    transition-duration: 0ms !important;
  }
}
`;var jo=`/*
 * O modal "Retornar bloco disponibilizado", dentro do Shadow DOM, depois do base.css do sei-comum (tokens,
 * bot\xF5es, dialog.spro-dialogo, cabe\xE7alho com ladrilho, rodap\xE9). Aqui s\xF3 a lista dos blocos.
 */
dialog.spro-blk-dialogo {
  width: min(520px, calc(100vw - 32px));
}
.spro-blk-texto,
.spro-blk-status {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--spro-suave);
}
.spro-blk-status:empty {
  display: none;
}
.spro-blk-lista {
  display: grid;
  gap: 6px;
  min-width: 0;
  max-height: 280px;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  border: 0;
  scrollbar-width: thin;
}
.spro-blk-lista[hidden] {
  display: none;
}
.spro-blk-lista legend {
  margin-bottom: 6px;
  padding: 0;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--spro-suave);
}
.spro-blk-lista label {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 8px 10px;
  background: var(--spro-fundo-2);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio);
  cursor: pointer;
  transition:
    border-color var(--spro-dur),
    background var(--spro-dur);
}
.spro-blk-lista label:hover {
  border-color: var(--spro-borda-forte);
}
.spro-blk-lista label:has(input:checked) {
  background: var(--spro-destaque-suave);
  border-color: var(--spro-destaque);
}
.spro-blk-lista input {
  flex: none;
  accent-color: var(--spro-destaque);
}
.spro-blk-lista span {
  min-width: 0;
  overflow-wrap: anywhere;
}
.spro-blk-lista:disabled {
  opacity: 0.6;
}
/* Sem a\xE7\xE3o no rodap\xE9 (lista vazia, erro de leitura, retorno conclu\xEDdo): o X j\xE1 fecha. */
.spro-dialogo-rodape:empty {
  display: none;
}
`;var Fo=`/* S\xF3 o bot\xE3o na tela de inclus\xE3o (o modal tem o CSS pr\xF3prio, em modal.css, dentro do Shadow DOM). */
.spro-blocos-retornar { margin: 4px 0 4px 8px; }
.spro-blocos-retornar:focus-visible { outline: 2px solid #005ea8; outline-offset: 3px; }
`;var Go="retornarblocodisponibilizado";function Xo(){if(No(document,window)||new URL(location.href).searchParams.get("acao")!=="bloco_escolher")return;let r=document.createElement("style");r.textContent=Fo,document.head.append(r);let o=new Z(location.href,()=>{let a=ro();return Mo(a,a.location?.href??location.href)}),e=Ho({doc:document,url:location.href,sei:o,topo:ro(),css:`${Uo}
${jo}`}),t=!1,n=(a,i)=>{i!=="sync"||!("dataValues"in a)||(t=!0,e.configurar(to(a.dataValues.newValue,Go)))};chrome.storage.onChanged.addListener(n),chrome.storage.sync.get("dataValues").then(a=>{t||e.configurar(to(a.dataValues,Go))}).catch(()=>{}),window.addEventListener("pagehide",a=>{a.persisted||(e.fechar(),chrome.storage.onChanged.removeListener(n),r.remove())},{once:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Xo,{once:!0}):Xo();})();
