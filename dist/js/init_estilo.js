/* GERADO por estilo-avancado/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function Xa(o){let a=o.head?.querySelector(":scope > meta");return!!a&&a.getAttribute("name")==="seipro-modulo"}function Po(o,a){return Xa(o)?a.SEIPRO_MODULO===void 0:!1}function Ro(o,a){return new Promise(r=>{let e=()=>!!o.head?.firstElementChild;if(o.readyState!=="loading"||e()){r(Po(o,a));return}let t=null,n=()=>{t?.disconnect(),t=null,o.removeEventListener("DOMContentLoaded",n),r(Po(o,a))},i=a.MutationObserver;i&&o.documentElement&&(t=new i(()=>{e()&&n()}),t.observe(o.documentElement,{childList:!0,subtree:!0})),o.addEventListener("DOMContentLoaded",n)})}function qo(o,a){let r=o.documentElement,e=o.head;e&&e.parentNode===r?r.insertBefore(a,e):(e??r).appendChild(a)}var J="#1f5fbf",Ja="#79acff",Do="#14181d",Qa={claro:"#ffffff",escuro:"#1a1d21"},$o=4.5,ro=[{id:"sei-pro",nome:"SEI Pro",cor:"#1f5fbf"},{id:"oceano",nome:"Oceano",cor:"#0b6e99"},{id:"floresta",nome:"Floresta",cor:"#1f7a4d"},{id:"esmeralda",nome:"Esmeralda",cor:"#0e7c66"},{id:"grafite",nome:"Grafite",cor:"#3a4350"},{id:"vinho",nome:"Vinho",cor:"#8a2a43"},{id:"roxo",nome:"Roxo",cor:"#5b43b8"},{id:"ambar",nome:"\xC2mbar",cor:"#a85d00"},{id:"ardosia",nome:"Ard\xF3sia",cor:"#475c7a"},{id:"preto",nome:"Preto",cor:"#14181d"},{id:"rosa",nome:"Rosa",cor:"#c2417a"},{id:"magenta",nome:"Magenta",cor:"#9c2a8c"},{id:"indigo",nome:"\xCDndigo",cor:"#3949ab"},{id:"turquesa",nome:"Turquesa",cor:"#0a7c86"},{id:"terracota",nome:"Terracota",cor:"#a8452a"},{id:"oliva",nome:"Oliva",cor:"#5a7424"},{id:"cobre",nome:"Cobre",cor:"#8a5a3c"},{id:"azul-petroleo",nome:"Azul-petr\xF3leo",cor:"#1b4f72"}],P={claro:[{id:"padrao",nome:"Branco (padr\xE3o)",cor:"#ffffff"},{id:"gelo",nome:"Gelo",cor:"#f3f6fa"},{id:"creme",nome:"Creme",cor:"#fbf6ea"},{id:"sepia",nome:"S\xE9pia",cor:"#f1e5cc"}],escuro:[{id:"padrao",nome:"Grafite (padr\xE3o)",cor:"#1a1d21"},{id:"azul-noite",nome:"Azul-noite",cor:"#172030"},{id:"preto",nome:"Preto",cor:"#0c0c0d"},{id:"sepia",nome:"S\xE9pia escuro",cor:"#262017"},{id:"musgo",nome:"Musgo",cor:"#1a221d"}]},bo=(o,a=0,r=1)=>Math.min(r,Math.max(a,o));function T(o){let a=String(o).trim().toLowerCase(),r=/^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(a);if(r)return[r[1],r[2],r[3]].map(t=>Number.parseInt(t+t,16));let e=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/.exec(a);return e?[e[1],e[2],e[3]].map(t=>Number.parseInt(t,16)):null}var to=o=>`#${o.map(a=>Math.round(bo(a,0,255)).toString(16).padStart(2,"0")).join("")}`,Vo=o=>o<=.04045?o/12.92:((o+.055)/1.055)**2.4,Ka=o=>o<=.0031308?12.92*o:1.055*o**(1/2.4)-.055;function Wa(o){let[a,r,e]=o.map(s=>Vo(s/255)),t=Math.cbrt(.4122214708*a+.5363325363*r+.0514459929*e),n=Math.cbrt(.2119034982*a+.6806995451*r+.1073969566*e),i=Math.cbrt(.0883024619*a+.2817188376*r+.6299787005*e);return[.2104542553*t+.793617785*n-.0040720468*i,1.9779984951*t-2.428592205*n+.4505937099*i,.0259040371*t+.7827717662*n-.808675766*i]}function Ya(o,a,r){let e=(o+.3963377774*a+.2158037573*r)**3,t=(o-.1055613458*a-.0638541728*r)**3,n=(o-.0894841775*a-1.291485548*r)**3;return[4.0767416621*e-3.3077115913*t+.2309699292*n,-1.2684380046*e+2.6097574011*t-.3413193965*n,-.0041960863*e-.7034186147*t+1.707614701*n]}function L(o){let a=T(o)??T(J),[r,e,t]=Wa(a),n=Math.hypot(e,t);return{l:r,c:n,h:n<1e-4?0:(Math.atan2(t,e)*180/Math.PI+360)%360}}var No=o=>o.every(a=>a>=-5e-4&&a<=1.0005);function y({l:o,c:a,h:r}){let e=bo(o),t=r*Math.PI/180,n=s=>Ya(e,s*Math.cos(t),s*Math.sin(t)),i=n(a);if(!No(i)){let s=0,d=a;for(let u=0;u<24;u++){let m=(s+d)/2;No(n(m))?s=m:d=m}i=n(s)}return to(i.map(s=>Ka(bo(s))*255))}function Ho(o){let a=T(o)??[0,0,0],[r,e,t]=a.map(n=>Vo(n/255));return .2126*r+.7152*e+.0722*t}function $(o,a){let[r,e]=[Ho(o),Ho(a)];return(Math.max(r,e)+.05)/(Math.min(r,e)+.05)}function eo(o,a,r){let e=T(o)?o:J,{l:t,c:n,h:i}=L(e),s=n<.03;a==="escuro"&&(t=Math.min(t,.42),n*=.85);let d=y({l:t,c:n,h:i}),u=$("#ffffff",d)>=$(Do,d)?"#ffffff":Do;for(let w=0;w<100&&$(u,d)<$o;w++)t+=u==="#ffffff"?-.01:.01,d=y({l:t,c:n,h:i});let c=y({l:t+(a==="escuro"?.05:-.05),c:n,h:i}),l=y({l:t-.08,c:n,h:i}),M=y({l:Math.min(t,.26),c:n*.55,h:i}),x=(typeof r=="string"?[r]:r??[]).filter(w=>T(w)),g=x.length?x:[Qa[a]],b=w=>Math.min(...g.map(_=>$(w,_))),f=L(s?a==="escuro"?Ja:J:e),v=a==="escuro"?Math.max(f.l,.7):Math.min(f.l,.55),E=y({l:v,c:f.c,h:f.h});for(let w=0;w<100&&b(E)<$o;w++)v+=a==="escuro"?.01:-.01,E=y({l:v,c:f.c,h:f.h});return{barra:d,texto:u,hover:c,borda:l,menu:M,destaque:E}}var no="#1a1d21",jo="#e7e9ec",Uo=L(no).l;function Go(o,a){!T(o)||!T(a)||(no=o,jo=a,Uo=L(o).l)}var Fo={black:"#000000",white:"#ffffff",red:"#ff0000",blue:"#0000ff",green:"#008000",lime:"#00ff00",yellow:"#ffff00",orange:"#ffa500",purple:"#800080",gray:"#808080",grey:"#808080",silver:"#c0c0c0",navy:"#000080",maroon:"#800000",teal:"#008080",aqua:"#00ffff",cyan:"#00ffff",fuchsia:"#ff00ff",magenta:"#ff00ff",olive:"#808000",brown:"#a52a2a",pink:"#ffc0cb"};function Za(o){let a=o.trim().toLowerCase();if(!a||a==="transparent"||a==="inherit"||a==="initial"||a==="unset"||a==="currentcolor")return null;if(Fo[a])return Fo[a];if(a.startsWith("#"))return T(a)?to(T(a)):null;let r=/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)$/.exec(a);if(!r||!((r[4]===void 0?1:r[4].endsWith("%")?Number.parseFloat(r[4])/100:Number.parseFloat(r[4]))>0))return null;let t=[r[1],r[2],r[3]].map(n=>Number(n));return t.some(n=>!Number.isFinite(n)||n<0||n>255)?null:to(t)}function ho(o,a){let r=Za(o);if(!r)return null;let{l:e,c:t,h:n}=L(r),i=t<.02;if(a==="texto"){if(i&&(e<.3||e>.9))return jo;let d=e>=.75?Math.max(.85,e):.62+(1-e)*.33,u=y({l:d,c:t,h:n});for(let m=0;m<40&&$(u,no)<4.5;m++)d+=.01,u=y({l:d,c:t,h:n});return u}if(i&&e>.97)return no;let s=Math.min(.36,Uo+(1-e)*.16+Math.min(t,.2)*.8);return y({l:s,c:t,h:n})}var I="spro_tema",io="spro_tema_cache",or=["moderno","duotom","pastilhas","originais"],N={versao:1,ativo:!1,modo:"auto",paleta:"sei-pro",corBarra:J,escurecerDocumentos:!0,tomClaro:"padrao",fundoClaro:P.claro[0].cor,tomEscuro:"padrao",fundoEscuro:P.escuro[0].cor,icones:"moderno"};function Xo(o,a,r){let e=P[o].find(n=>n.id===a);if(e)return{tom:e.id,cor:e.cor};let t=typeof r=="string"?r.trim().toLowerCase():"";return a==="livre"&&/^#[0-9a-f]{6}$/.test(t)?{tom:"livre",cor:t}:{tom:"padrao",cor:P[o][0].cor}}function B(o){if(typeof o=="string")try{return B(JSON.parse(o))}catch{return{...N}}if(!o||typeof o!="object"||o.versao!==1)return{...N};let a=o,r=a.modo==="claro"||a.modo==="escuro"||a.modo==="auto"?a.modo:N.modo,e=ro.find(d=>d.id===a.paleta),t=typeof a.corBarra=="string"?a.corBarra.trim().toLowerCase():"",n=T(t)&&/^#[0-9a-f]{6}$/.test(t)?t:null,i=e?e.id:"livre",s=e?e.cor:n??N.corBarra;return{versao:1,ativo:a.ativo===!0,modo:r,paleta:e||n?i:N.paleta,corBarra:s,escurecerDocumentos:a.escurecerDocumentos!==!1,...(()=>{let d=Xo("claro",a.tomClaro,a.fundoClaro),u=Xo("escuro",a.tomEscuro,a.fundoEscuro);return{tomClaro:d.tom,fundoClaro:d.cor,tomEscuro:u.tom,fundoEscuro:u.cor}})(),icones:or.includes(a.icones)?a.icones:"moderno"}}function U(o,a){return o.modo==="claro"?"claro":o.modo==="escuro"||a?"escuro":"claro"}var Jo={claro:{"--spro-fundo":"#ffffff","--spro-fundo-2":"#f6f7f9","--spro-fundo-3":"#eceef2","--spro-pagina":"#f3f4f7","--spro-texto":"#1b1f24","--spro-suave":"#5d6772","--spro-fraco":"#6e767f","--spro-borda":"#e3e6eb","--spro-borda-forte":"#cfd4db","--spro-perigo":"#d1352b","--spro-aviso":"#b45c0a","--spro-ok":"#12805c","--spro-tom-azul":"#2563eb","--spro-tom-verde":"#12805c","--spro-tom-ambar":"#b45c0a","--spro-tom-laranja":"#c2410c","--spro-tom-roxo":"#6d4fd8","--spro-tom-rosa":"#be2f78","--spro-tom-ciano":"#0e7490","--spro-sombra-1":"0 1px 2px rgb(16 24 40 / 6%)","--spro-sombra-2":"0 2px 4px -2px rgb(16 24 40 / 8%), 0 6px 14px -4px rgb(16 24 40 / 12%)","--spro-sombra-3":"0 10px 24px -6px rgb(16 24 40 / 18%), 0 24px 56px -12px rgb(16 24 40 / 24%)","--spro-veu":"rgb(17 21 28 / 46%)"},escuro:{"--spro-fundo":"#1a1d21","--spro-fundo-2":"#22262b","--spro-fundo-3":"#2b3036","--spro-pagina":"#141619","--spro-texto":"#e7e9ec","--spro-suave":"#a4abb3","--spro-fraco":"#767e87","--spro-borda":"#2f343a","--spro-borda-forte":"#3d434a","--spro-perigo":"#ff7d73","--spro-aviso":"#e8b04a","--spro-ok":"#4fcf96","--spro-tom-azul":"#7aa8ff","--spro-tom-verde":"#4fcf96","--spro-tom-ambar":"#e8b04a","--spro-tom-laranja":"#fb923c","--spro-tom-roxo":"#ab98ff","--spro-tom-rosa":"#f58bbd","--spro-tom-ciano":"#5fd3e6","--spro-sombra-1":"0 1px 2px rgb(0 0 0 / 30%)","--spro-sombra-2":"0 2px 4px -2px rgb(0 0 0 / 40%), 0 6px 14px -4px rgb(0 0 0 / 45%)","--spro-sombra-3":"0 10px 24px -6px rgb(0 0 0 / 50%), 0 24px 56px -12px rgb(0 0 0 / 60%)","--spro-veu":"rgb(0 0 0 / 58%)"}},ar=["--spro-pagina","--spro-fundo-2","--spro-fundo-3","--spro-borda","--spro-borda-forte"],rr=[["--spro-texto",10.5],["--spro-suave",4.8],["--spro-fraco",2.7]];function go(o,a){let r=Jo[o];if(!a||a.toLowerCase()===P[o][0].cor)return r;let e=L(r["--spro-fundo"]),t=L(a),n=o==="escuro"?Math.min(t.l,.27):Math.max(t.l,.88);o==="escuro"&&(t.c=Math.min(t.c,.05));let i=m=>Math.min(1,Math.max(0,m)),s={...r,"--spro-fundo":y({l:n,c:t.c,h:t.h})};for(let m of ar){let c=L(r[m]);s[m]=y({l:i(n+(c.l-e.l)),c:t.c,h:t.h})}let d=s["--spro-fundo-3"],u=o==="escuro"?.01:-.01;for(let[m,c]of rr){let l=L(r[m]),M=Math.min(t.c*.6,.035),x=l.l,g=y({l:x,c:M,h:t.h});for(let b=0;b<100&&$(g,d)<c;b++)x=i(x+u),g=y({l:x,c:M,h:t.h});s[m]=g}return s}function tr(o){return["--spro-fundo","--spro-fundo-2","--spro-fundo-3","--spro-pagina"].map(a=>o[a]).filter(Boolean)}var er={claro:"#ffffff",escuro:"#0a1526"};function xo(o,a){let r=go(a,a==="escuro"?o.fundoEscuro:o.fundoClaro),e=eo(o.corBarra,a,r===Jo[a]?r["--spro-fundo"]:tr(r));return{...r,"--spro-barra":e.barra,"--spro-barra-texto":e.texto,"--spro-barra-hover":e.hover,"--spro-barra-borda":e.borda,"--spro-menu":e.menu,"--spro-menu-texto":"#f2f4f7","--spro-destaque":e.destaque,"--spro-destaque-texto":er[a],"--spro-destaque-suave":"color-mix(in srgb, var(--spro-destaque) 12%, transparent)","--spro-destaque-medio":"color-mix(in srgb, var(--spro-destaque) 22%, transparent)","--spro-anel":"0 0 0 3px color-mix(in srgb, var(--spro-destaque) 30%, transparent)","--spro-raio-p":"6px","--spro-raio":"8px","--spro-raio-g":"12px","--spro-raio-xg":"16px","--spro-fonte":'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',"--spro-dur":"150ms","--spro-curva":"cubic-bezier(0.22, 0.61, 0.36, 1)"}}function Qo(o,a,r=""){let e=xo(o,a);return`:root[data-spro-tema-ativo] {
${Object.entries(e).map(([n,i])=>`  ${n}: ${i};`).join(`
`)}
  color-scheme: ${a==="escuro"?"dark":"light"};
}
${sr(o,a,e)}${r}`}var nr="#spro-grade, #spro-dica-host, .spro-pnl-host, .spro-blk-host, .spro-prz-host, .spro-prj-balao",ir=["--spro-fundo","--spro-fundo-2","--spro-fundo-3","--spro-pagina","--spro-borda","--spro-borda-forte","--spro-texto","--spro-suave","--spro-fraco","--spro-destaque"];function sr(o,a,r){let e=a==="escuro"?o.fundoEscuro:o.fundoClaro;if(!e||e.toLowerCase()===P[a][0].cor)return"";let t=ir.filter(n=>r[n]).map(n=>`  ${n}: ${r[n]};`);return`:root[data-spro-tema-ativo] :is(${nr}) {
${t.join(`
`)}
}
`}var Ko=`/*
 * Folha base do Estilo Avan\xE7ado (sub-projeto 1): barra, p\xE1gina, links, tabelas, campos,
 * bot\xF5es e di\xE1logos. S\xF3 var(--spro-*): nenhuma cor literal aqui (h\xE1 um teste que confere).
 * Tudo sob :root[data-spro-tema-ativo], que s\xF3 existe com a op\xE7\xE3o ligada.
 *
 * Seletores do SEI 4.1.5 e do 5.0.x (infra-global-esquema-3.css). A casca completa
 * (menu, \xE1rvore, barra de a\xE7\xF5es) \xE9 do sub-projeto 2; telas nativas, do 3.
 */

/*
 * Tema nativo do SEI (esquemas de cor do infra): o SEI define as cores da barra, do menu e do
 * t\xEDtulo dos di\xE1logos em classes com !important e em vari\xE1veis no :root. S\xF3 aqui o !important
 * \xE9 permitido (o teste confere): \xE9 a \xFAnica forma de uma regra de tema vencer outra de tema.
 */
:root[data-spro-tema-ativo] {
  --infra-esquema-cor-barra-superior: var(--spro-barra-borda);
  --infra-esquema-cor-barra-sistema: var(--spro-barra);
  --infra-esquema-cor-clara: var(--spro-destaque);
  --infra-esquema-cor-escura: var(--spro-barra-borda);
  --infra-esquema-cor-texto: var(--spro-texto);
}
/* No escuro, a "cor escura" do esquema serve de texto de destaque (r\xF3tulos de cart\xF5es do Painel de Controle): precisa ser clara */
:root[data-spro-tema="escuro"] {
  --infra-esquema-cor-escura: var(--spro-destaque);
}
:root[data-spro-tema-ativo] .infraCorBarraSuperior {
  background-color: var(--spro-barra-borda) !important;
}
:root[data-spro-tema-ativo] .infraCorBarraSistema:not(img):not(#divInfraBarraSistemaPadraoE) {
  background-color: var(--spro-barra) !important;
  color: var(--spro-barra-texto);
}
/* O SEI Pro p\xF5e infraCorBarraSistema nas imagens dos bot\xF5es que injeta (Monitorados, PDF, Agente de IA, Fluxos):
   o esquema do SEI as pintaria com a cor da barra. \xCDcone \xE9 \xEDcone: sem fundo, como os bot\xF5es nativos. */
:root[data-spro-tema-ativo] img.infraCorBarraSistema,
:root[data-spro-tema-ativo] .botaoSEI img {
  background-color: transparent !important;
}
:root[data-spro-tema-ativo] .infraCorMenu {
  background-color: var(--spro-menu) !important;
}
:root[data-spro-tema-ativo] .sparkling-modal-title {
  background-color: var(--spro-barra) !important;
  color: var(--spro-barra-texto);
}
:root[data-spro-tema-ativo] div.pesquisaPaginaSelecionada {
  background-color: var(--spro-destaque) !important;
  color: var(--spro-destaque-texto);
}
:root[data-spro-tema-ativo] .divInfraAreaTelaE,
:root[data-spro-tema-ativo] #divInfraPesquisarMenu {
  background-color: var(--spro-menu);
  color: var(--spro-menu-texto);
}

/* O bot\xE3o da unidade e os da barra conjugada t\xEAm cor fixa com !important no SEI */
:root[data-spro-tema-ativo] a.infraAcaoBarraConjugada {
  color: var(--spro-texto) !important;
}

/* P\xE1gina */
:root[data-spro-tema-ativo] body,
:root[data-spro-tema-ativo] #divInfraAreaGlobal,
:root[data-spro-tema-ativo] div.infraAreaGlobal,
:root[data-spro-tema-ativo] #divInfraAreaTela,
:root[data-spro-tema-ativo] div.infraAreaTela {
  background-color: var(--spro-pagina);
  color: var(--spro-texto);
  font-family: var(--spro-fonte);
}
:root[data-spro-tema-ativo] div.infraAreaTela {
  background-image: none;
}
/*
 * SEI 3 (infra-global-esquema.css): \`* { color: #000 }\` pinta todo elemento de preto e anula a heran\xE7a da cor do
 * tema. No escuro dava texto preto sobre fundo escuro nos pain\xE9is da \xE1rvore, na capa e na tabela do Controle.
 * Especificidade de elemento (0,0,1, pelo :not(font)): vence o \`*\` do SEI mesmo quando a folha dele vem depois (nos
 * quadros), e perde para qualquer regra do SEI com classe ou id. <font color> fica de fora (dica de apresenta\xE7\xE3o).
 */
:where(:root[data-spro-tema="escuro"]) *:not(font) {
  color: inherit;
}
:root[data-spro-tema-ativo] div.infraBarraLocalizacao,
:root[data-spro-tema-ativo] label,
:root[data-spro-tema-ativo] .infraLegend,
:root[data-spro-tema-ativo] legend {
  color: var(--spro-texto);
}

/* Barra superior */
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao,
:root[data-spro-tema-ativo] #divInfraBarraSistema,
:root[data-spro-tema-ativo] div.infraBarraSistema,
:root[data-spro-tema-ativo] .infraBarraSistemaPadraoE,
:root[data-spro-tema-ativo] .infraCorBarraSistema {
  background-color: var(--spro-barra);
  color: var(--spro-barra-texto);
}
/* O bloco da logo n\xE3o tem cor pr\xF3pria: deixa o degrad\xEA da barra (no pai) aparecer */
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadraoE {
  background-color: transparent;
  color: var(--spro-barra-texto);
}
:root[data-spro-tema-ativo] #divInfraBarraSistemaLinha {
  background-color: var(--spro-barra-borda);
}
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao a,
:root[data-spro-tema-ativo] #divInfraBarraSistema a,
:root[data-spro-tema-ativo] div.infraBarraSistema a,
:root[data-spro-tema-ativo] div.infraBarraSistema h6,
:root[data-spro-tema-ativo] #spnInfraIdentificacaoSistema,
:root[data-spro-tema-ativo] .infraBarraSistemaPadraoE span {
  color: var(--spro-barra-texto);
}
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao a:hover,
:root[data-spro-tema-ativo] div.infraAcaoBarraSistema a:hover {
  background-color: var(--spro-barra-hover);
}

/* Painel de visualiza\xE7\xE3o (SEI 4.1 aninha a tela da \xE1rvore dentro dele; o 5 usa os mesmos cont\xEAineres) */
:root[data-spro-tema-ativo] #divArvoreConteudo,
:root[data-spro-tema-ativo] #divArvoreConteudoIfr,
:root[data-spro-tema-ativo] #divArvoreAcoes,
:root[data-spro-tema-ativo] div.barraBotoesSEI,
:root[data-spro-tema-ativo] iframe.ifrVisualizacao {
  background-color: var(--spro-fundo);
  color: var(--spro-texto);
}

/* T\xEDtulos de bloco dos formul\xE1rios (o esquema do SEI pinta com a cor dele) */
:root[data-spro-tema-ativo] label.infraLabelTitulo,
:root[data-spro-tema-ativo] legend.infraLegend {
  background: var(--spro-barra);
  color: var(--spro-barra-texto);
  border-radius: var(--spro-raio-p);
}

/* \xC1rea ao redor do documento, \xE1rvore do processo e capa (SEI Pro e SEI 4.1/5) */
:root[data-spro-tema-ativo] #divInfraAreaTelaD,
:root[data-spro-tema-ativo] .divInfraAreaTelaD {
  background-color: var(--spro-pagina);
}
:root[data-spro-tema-ativo] span.noVisitado,
:root[data-spro-tema-ativo] span.noVisitado a {
  background-color: var(--spro-destaque-suave);
  color: var(--spro-texto);
  border-radius: var(--spro-raio-p);
}
:root[data-spro-tema-ativo] a.newLink,
:root[data-spro-tema-ativo] .newLink {
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo] a.newLink:hover {
  color: var(--spro-destaque);
}
:root[data-spro-tema-ativo] .txt_cinza,
:root[data-spro-tema-ativo] .label.txt_cinza {
  color: var(--spro-suave);
}
:root[data-spro-tema-ativo] a#lnkInfraUnidade {
  background-color: var(--spro-fundo);
  color: var(--spro-texto);
  border: 1px solid var(--spro-borda-forte);
}

/* Capa do processo (o SEI Pro injeta cores fixas com #capaProcessoPro) */
:root[data-spro-tema-ativo] div#capaProcessoPro .data a.newLink,
:root[data-spro-tema-ativo] div#capaProcessoPro a.newLink {
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo] div#capaProcessoPro .label,
:root[data-spro-tema-ativo] div#capaProcessoPro .label i {
  color: var(--spro-suave);
}

/* Destaques e superf\xEDcies que o SEI e o SEI Pro pintam de claro */
:root[data-spro-tema-ativo] a.infraArvoreNo.highlight,
:root[data-spro-tema-ativo] .highlight,
:root[data-spro-tema-ativo] .highlight span {
  background-color: var(--spro-destaque-medio);
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo] a.openNewTab {
  background-color: var(--spro-fundo-2) !important;
  color: var(--spro-texto) !important;
}
:root[data-spro-tema-ativo] table.infraTable {
  background-color: var(--spro-fundo);
}
:root[data-spro-tema-ativo] span.spanRealce {
  background-color: var(--spro-destaque-medio);
  color: var(--spro-texto);
}

/* Tooltips do SEI (o que aparece ao passar o mouse) e caixas de alerta */
:root[data-spro-tema-ativo] div.infraTooltip,
:root[data-spro-tema-ativo] div#divInfraTooltip {
  background-color: var(--spro-fundo-3);
  color: var(--spro-texto);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-raio);
  box-shadow: var(--spro-sombra-2);
}
:root[data-spro-tema-ativo] .infoAlerta {
  background-color: color-mix(in srgb, var(--spro-perigo) 18%, var(--spro-fundo));
  color: var(--spro-texto);
  border-color: color-mix(in srgb, var(--spro-perigo) 45%, transparent);
}
/* O fundo deste alerta \xE9 inline (gravado pelo SEI Pro): s\xF3 !important vence */
:root[data-spro-tema-ativo] #checkNaoAssinados {
  background-color: color-mix(in srgb, var(--spro-perigo) 18%, var(--spro-fundo)) !important;
  color: var(--spro-texto);
  border-color: color-mix(in srgb, var(--spro-perigo) 45%, transparent);
}

/* Linhas de status das listas (o SEI Pro injeta o fundo rosado das atrasadas com !important) */
/* Processo urgente: o SEI Pro (sei-slim.css) pinta a linha de rosa claro com !important; no tema, o tom do perigo */
:root[data-spro-tema-ativo] table.infraTable tr.urgentePro {
  background-color: color-mix(in srgb, var(--spro-perigo) 16%, var(--spro-fundo)) !important;
}
:root[data-spro-tema-ativo] tr.infraTrAtrasada,
:root[data-spro-tema-ativo] td.infraTdAtrasada,
:root[data-spro-tema-ativo] tr.infraTrVermelha {
  background-color: color-mix(in srgb, var(--spro-perigo) 16%, var(--spro-fundo)) !important;
}
:root[data-spro-tema-ativo] tr.infraTrAlerta {
  background-color: color-mix(in srgb, var(--spro-aviso) 16%, var(--spro-fundo)) !important;
}
/* Caixa do menu do SEI 5 (aplicativo do SEI) com fundo claro inline */
:root[data-spro-tema-ativo] #divInfraAreaTelaE div[style*="f5f6f7"] {
  background-color: var(--spro-fundo-2) !important;
  color: var(--spro-menu-texto) !important;
}
/* Bot\xF5es claros do Bootstrap do SEI 5 e o quadro do modal */
:root[data-spro-tema-ativo] .btn-light,
:root[data-spro-tema-ativo] .btn-default {
  background-color: var(--spro-fundo-3);
  color: var(--spro-texto);
  border-color: var(--spro-borda-forte);
}
:root[data-spro-tema-ativo] .btn-light.active,
:root[data-spro-tema-ativo] .btn-light:hover,
:root[data-spro-tema-ativo] .btn-default:hover {
  background-color: var(--spro-destaque-medio);
}
:root[data-spro-tema-ativo] .sparkling-modal-frame {
  background-color: var(--spro-fundo);
}

/* Selos de prazo do SEI Pro e bot\xF5es do Bootstrap: as variantes escuras deles s\xE3o do modo noturno antigo (.seiSlim.dark-mode) */
:root[data-spro-tema="escuro"] .dateboxDisplay.spro-prazo-atrasado,
:root[data-spro-tema="escuro"] .dateboxDisplay.spro-prazo-atrasado .spro-prazo-icone {
  color: var(--spro-perigo);
}
:root[data-spro-tema="escuro"] .dateboxDisplay.spro-prazo-concluido {
  color: var(--spro-suave);
}
:root[data-spro-tema="escuro"] .dateboxDisplay.spro-prazo-concluido .spro-prazo-icone {
  color: var(--spro-ok);
}
:root[data-spro-tema="escuro"] .dateboxDisplay.spro-prazo-hoje .spro-prazo-icone {
  color: var(--spro-aviso);
}
:root[data-spro-tema="escuro"] .dateboxDisplay.spro-prazo-desde .spro-prazo-icone {
  color: var(--spro-suave);
}
:root[data-spro-tema-ativo] .btn-light *,
:root[data-spro-tema-ativo] .btn-default * {
  color: inherit;
}

/* O SEI Pro reinjeta cor fixa em .btn-light:not(:disabled):not(.disabled):active; precisa da mesma especificidade */
:root[data-spro-tema-ativo] .btn-light:not(:disabled):not(.disabled),
:root[data-spro-tema-ativo] .btn-default:not(:disabled):not(.disabled) {
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo] .btn-light:not(:disabled):not(.disabled):active,
:root[data-spro-tema-ativo] .btn-default:not(:disabled):not(.disabled):active {
  background-color: var(--spro-destaque-medio);
}

/* Listagens do SEI: a tabela orden\xE1vel (tablesorter) traz fundo #ccc inline, e a legenda fica sobre ele */
:root[data-spro-tema-ativo] table.tablesorter,
:root[data-spro-tema-ativo] table.infraTable {
  background-color: var(--spro-fundo) !important;
}
:root[data-spro-tema-ativo] caption.infraCaption {
  color: var(--spro-suave);
  background-color: transparent;
}
/* Linhas de destaque das listas (Blocos de Assinatura etc.): tom do tema, texto normal */
:root[data-spro-tema-ativo] tr.trVermelha,
:root[data-spro-tema-ativo] tr.trVermelha > td {
  background-color: color-mix(in srgb, var(--spro-perigo) 16%, var(--spro-fundo));
}
/* Os !important do SEI para a linha marcada (ciano) e o destaque de "sigiloso" (vermelho puro) */
:root[data-spro-tema-ativo] tr.infraTrMarcada,
:root[data-spro-tema-ativo] tr.infraTrMarcada td,
:root[data-spro-tema-ativo] td.infraTdMarcada {
  background-color: var(--spro-destaque-medio) !important;
}
/* Iniciar Processo: a lista de tipos (SEI 5 for\xE7a branco com !important) e os tipos sigilosos (vermelho do SEI) */
:root[data-spro-tema-ativo] table.tabelaOpcoes,
:root[data-spro-tema-ativo] table.tabelaOpcoes tr {
  background-color: var(--spro-fundo) !important;
}
:root[data-spro-tema-ativo] td.tdOpcaoSigiloso,
:root[data-spro-tema-ativo] td.tdOpcaoSigiloso a {
  background-color: color-mix(in srgb, var(--spro-perigo) 24%, var(--spro-fundo)) !important;
  color: var(--spro-texto);
}
/* Calend\xE1rio do SEI (Retorno Programado, datas) */
:root[data-spro-tema-ativo] #divCalendario td.diaUtil {
  background-color: var(--spro-fundo-3);
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo] #divCalendario td.diaFimDeSemana {
  background-color: var(--spro-fundo-2);
  color: var(--spro-texto);
}
/* Texto vermelho inline (#ed1c24) do Painel de Controle: no escuro usa o vermelho do tema */
:root[data-spro-tema="escuro"] [style*="color:#ed1c24"] {
  color: var(--spro-perigo) !important;
}

/* Bootstrap do SEI 5 (telas de administra\xE7\xE3o e dos m\xF3dulos): campos, fieldsets, alertas e r\xF3tulos */
:root[data-spro-tema-ativo] .form-control,
:root[data-spro-tema-ativo] fieldset.infraFieldset {
  background-color: var(--spro-fundo);
  color: var(--spro-texto);
  border-color: var(--spro-borda-forte);
}
:root[data-spro-tema-ativo] .input-group-text {
  background-color: var(--spro-fundo-3);
  color: var(--spro-texto);
  border-color: var(--spro-borda-forte);
}
:root[data-spro-tema-ativo] .alert {
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo] .alert-danger {
  background-color: color-mix(in srgb, var(--spro-perigo) 16%, var(--spro-fundo));
  border-color: color-mix(in srgb, var(--spro-perigo) 40%, transparent);
}
:root[data-spro-tema-ativo] .alert-warning {
  background-color: color-mix(in srgb, var(--spro-aviso) 16%, var(--spro-fundo));
  border-color: color-mix(in srgb, var(--spro-aviso) 40%, transparent);
}
:root[data-spro-tema-ativo] .alert-success {
  background-color: color-mix(in srgb, var(--spro-ok) 16%, var(--spro-fundo));
  border-color: color-mix(in srgb, var(--spro-ok) 40%, transparent);
}
:root[data-spro-tema-ativo] .alert-info {
  background-color: var(--spro-destaque-suave);
  border-color: var(--spro-destaque-medio);
}
:root[data-spro-tema-ativo] label.input-label-first,
:root[data-spro-tema-ativo] label.input-label-second {
  color: var(--spro-suave) !important;
}
:root[data-spro-tema-ativo] .cke_inner,
:root[data-spro-tema-ativo] iframe.cke_wysiwyg_frame {
  background-color: var(--spro-fundo);
}
/* Linha de destaque laranja que um m\xF3dulo grava no atributo bgcolor (#F4A460) */
:root[data-spro-tema-ativo] tr[bgcolor="#f4a460" i],
:root[data-spro-tema-ativo] tr[bgcolor="#f4a460" i] > td {
  background-color: color-mix(in srgb, var(--spro-aviso) 18%, var(--spro-fundo));
}
/* Linha de destaque verde que um m\xF3dulo grava inline (#d8f5b9) */
:root[data-spro-tema-ativo] tr[style*="d8f5b9"] {
  background-color: color-mix(in srgb, var(--spro-ok) 16%, var(--spro-fundo)) !important;
}

/* Seletor m\xFAltiplo (multiple-select), campos somente leitura e cart\xF5es do Bootstrap (Painel de Controle) */
:root[data-spro-tema-ativo] button.ms-choice,
:root[data-spro-tema-ativo] .ms-drop {
  background-color: var(--spro-fundo);
  color: var(--spro-texto);
  border-color: var(--spro-borda-forte);
}
:root[data-spro-tema-ativo] input.infraReadOnly,
:root[data-spro-tema-ativo] input.infraText[readonly],
:root[data-spro-tema-ativo] input.infraText:disabled {
  background-color: var(--spro-fundo-2);
  color: var(--spro-suave);
}
:root[data-spro-tema-ativo] .card,
:root[data-spro-tema-ativo] .card-body,
:root[data-spro-tema-ativo] .card-header {
  background-color: var(--spro-fundo);
  color: var(--spro-texto);
  border-color: var(--spro-borda);
}

/* O SEI pinta o r\xF3tulo do menu de branco com !important (div.infraSidebarMenu span); o menu agora \xE9 uma superf\xEDcie neutra */
:root[data-spro-tema-ativo] #infraMenu li > a {
  color: var(--spro-texto) !important;
}
:root[data-spro-tema-ativo] #infraMenu li > a > span {
  color: inherit !important;
}
:root[data-spro-tema-ativo] #infraMenu li > a.infraMenuSelecionado,
:root[data-spro-tema-ativo] #infraMenu li > a[aria-current] {
  color: var(--spro-destaque) !important;
}

/* Controles do Estilo Avan\xE7ado v1 (interruptor do modo noturno e paleta) no mesmo eixo dos \xEDcones da barra.
   O SEI Pro os escreve com style inline (display, float, margin): s\xF3 !important vence. */
:root[data-spro-tema-ativo] div[data-ref="infraAcaoBarraSistema"] {
  display: flex !important;
  align-items: center;
  float: none !important;
  gap: 10px;
  height: 40px;
  margin: 5px 10px 0 4px !important;
}
:root[data-spro-tema-ativo] div[data-ref="infraAcaoBarraSistema"] > i {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo] div[data-ref="infraAcaoBarraSistema"] > i:hover {
  background-color: color-mix(in srgb, var(--spro-barra-texto) 18%, transparent);
}

/* Menu suspenso dos documentos e do processo na \xE1rvore (jquery.toolbar do SEI Pro): o plugin for\xE7a cores com !important */
:root[data-spro-tema-ativo] .tool-container {
  background-color: var(--spro-fundo);
  border: 1px solid var(--spro-borda);
  border-radius: 12px;
  box-shadow: var(--spro-sombra-3);
}
:root[data-spro-tema-ativo] .tool-container .tool-item {
  color: var(--spro-texto) !important;
  border-radius: 8px;
}
:root[data-spro-tema-ativo] .tool-container .tool-item > .fa {
  color: var(--spro-suave);
}
:root[data-spro-tema-ativo] .tool-container .tool-item .info {
  color: var(--spro-texto);
  font-size: 13px;
}
:root[data-spro-tema-ativo] .tool-container .tool-item:hover,
:root[data-spro-tema-ativo] .tool-container .tool-item.selected {
  background: var(--spro-destaque-suave);
  color: var(--spro-texto) !important;
  border-radius: 8px;
}
:root[data-spro-tema-ativo] .tool-container .tool-item:hover > .fa,
:root[data-spro-tema-ativo] .tool-container .tool-item.selected > .fa {
  color: var(--spro-destaque);
}
:root[data-spro-tema-ativo] .tool-container .tool-item:hover .info,
:root[data-spro-tema-ativo] .tool-container .tool-item.selected .info {
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo] .tool-container.tool-bottom .arrow {
  border-color: transparent transparent var(--spro-borda);
}
:root[data-spro-tema-ativo] .tool-container.tool-top .arrow {
  border-color: var(--spro-borda) transparent transparent;
}

/* Links */
:root[data-spro-tema-ativo] a,
:root[data-spro-tema-ativo] a.ancoraPadraoAzul,
:root[data-spro-tema-ativo] a.ancoraPadraoPreta,
:root[data-spro-tema-ativo] a.infraAncoraSigla {
  color: var(--spro-destaque);
}
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao a {
  color: var(--spro-barra-texto);
}

/* Tabelas */
:root[data-spro-tema-ativo] table.infraTable {
  color: var(--spro-texto);
  border-color: var(--spro-borda);
}
:root[data-spro-tema-ativo] table.infraTable td {
  border-color: var(--spro-borda);
}
:root[data-spro-tema-ativo] tr.infraTrMarcada,
:root[data-spro-tema-ativo] tr.infraTrAcessada {
  background-color: var(--spro-destaque-suave);
}
/* O hover do SEI marca a linha com infraTrSelecionada (via JS) e o esquema pinta #e5e5e5 com !important:
   no tema, a linha ganha o destaque suave e o texto continua leg\xEDvel */
:root[data-spro-tema-ativo] tr.infraTrSelecionada,
:root[data-spro-tema-ativo] tr.infraTrSelecionada td,
:root[data-spro-tema-ativo] td.infraTdSelecionada {
  background-color: var(--spro-destaque-suave) !important;
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo] tr.infraTrClara:hover,
:root[data-spro-tema-ativo] tr.infraTrEscura:hover {
  background-color: var(--spro-destaque-suave);
}
:root[data-spro-tema-ativo] caption.infraCaption {
  color: var(--spro-suave);
}

/* Campos */
:root[data-spro-tema-ativo] input.infraText,
:root[data-spro-tema-ativo] textarea.infraTextarea,
:root[data-spro-tema-ativo] select.infraSelect,
:root[data-spro-tema-ativo] input[type="text"],
:root[data-spro-tema-ativo] input[type="password"],
:root[data-spro-tema-ativo] input[type="search"],
:root[data-spro-tema-ativo] input[type="date"],
:root[data-spro-tema-ativo] input[type="number"],
:root[data-spro-tema-ativo] textarea,
:root[data-spro-tema-ativo] select,
:root[data-spro-tema-ativo] .chosen-container-single .chosen-single,
:root[data-spro-tema-ativo] .chosen-container-multi .chosen-choices {
  background-color: var(--spro-fundo);
  color: var(--spro-texto);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-raio-p);
}
:root[data-spro-tema-ativo] input.infraText:focus,
:root[data-spro-tema-ativo] textarea.infraTextarea:focus,
:root[data-spro-tema-ativo] select.infraSelect:focus,
:root[data-spro-tema-ativo] input:focus,
:root[data-spro-tema-ativo] textarea:focus,
:root[data-spro-tema-ativo] select:focus {
  outline: none;
  border-color: var(--spro-destaque);
  box-shadow: var(--spro-anel);
}
:root[data-spro-tema-ativo] input:disabled,
:root[data-spro-tema-ativo] input[readonly],
:root[data-spro-tema-ativo] textarea:disabled,
:root[data-spro-tema-ativo] select:disabled {
  background-color: var(--spro-fundo-2);
  color: var(--spro-suave);
}
:root[data-spro-tema-ativo] ::placeholder {
  color: var(--spro-fraco);
}

/* Bot\xF5es */
:root[data-spro-tema-ativo] input.infraButton,
:root[data-spro-tema-ativo] button.infraButton,
:root[data-spro-tema-ativo] a.infraAnchorButton {
  background-color: var(--spro-fundo);
  color: var(--spro-texto);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-raio);
  transition: background-color var(--spro-dur), border-color var(--spro-dur), box-shadow var(--spro-dur);
}
:root[data-spro-tema-ativo] input.infraButton span,
:root[data-spro-tema-ativo] button.infraButton span,
:root[data-spro-tema-ativo] button.infraButton:hover span,
:root[data-spro-tema-ativo] input.infraButton:hover span {
  color: inherit;
}
:root[data-spro-tema-ativo] input.infraButton:focus-visible,
:root[data-spro-tema-ativo] button.infraButton:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}

/* Di\xE1logos (jQuery UI e Bootstrap do SEI 5) */
:root[data-spro-tema-ativo] .ui-dialog,
:root[data-spro-tema-ativo] .modal-content,
:root[data-spro-tema-ativo] .ui-widget-content {
  background-color: var(--spro-fundo);
  color: var(--spro-texto);
  border-color: var(--spro-borda);
}
:root[data-spro-tema-ativo] .ui-dialog {
  border-radius: var(--spro-raio-g);
  box-shadow: var(--spro-sombra-3);
}
:root[data-spro-tema-ativo] .ui-dialog-titlebar,
:root[data-spro-tema-ativo] .ui-widget-header,
:root[data-spro-tema-ativo] .modal-header,
:root[data-spro-tema-ativo] .modal-footer,
:root[data-spro-tema-ativo] .ui-dialog-buttonpane {
  background-color: var(--spro-fundo-2);
  color: var(--spro-texto);
  border-color: var(--spro-borda);
}
:root[data-spro-tema-ativo] .ui-widget-overlay {
  background: var(--spro-veu);
  opacity: 1;
}

/* Rolagem */
:root[data-spro-tema-ativo] {
  scrollbar-color: var(--spro-borda-forte) var(--spro-pagina);
}

/* Editor CKEditor 4 (SEI 4.x e as \xE1reas edit\xE1veis, que s\xE3o iframes about:srcdoc) */
:root[data-spro-tema-ativo] .cke_chrome {
  border-color: var(--spro-borda);
  background: var(--spro-fundo);
  box-shadow: none;
}
:root[data-spro-tema-ativo] .cke_top,
:root[data-spro-tema-ativo] .cke_bottom,
:root[data-spro-tema-ativo] .cke_dialog_footer {
  background: var(--spro-fundo-2);
  border-color: var(--spro-borda);
  box-shadow: none;
}
:root[data-spro-tema-ativo] .cke_toolgroup,
:root[data-spro-tema-ativo] .cke_combo_button {
  background: var(--spro-fundo-3);
  border-color: var(--spro-borda-forte);
  box-shadow: none;
  border-radius: var(--spro-raio-p);
}
:root[data-spro-tema-ativo] a.cke_button,
:root[data-spro-tema-ativo] .cke_button_label,
:root[data-spro-tema-ativo] .cke_combo_text,
:root[data-spro-tema-ativo] .cke_combo_label,
:root[data-spro-tema-ativo] .cke_path_item,
:root[data-spro-tema-ativo] .cke_voice_label {
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo] a.cke_button_on,
:root[data-spro-tema-ativo] a.cke_button_off:hover,
:root[data-spro-tema-ativo] a.cke_button_off:focus {
  background: var(--spro-destaque-medio);
  border-color: var(--spro-destaque);
}
/* Os \xEDcones do CK4 s\xE3o imagens escuras: no escuro viram claros (s\xF3 decora\xE7\xE3o, n\xE3o conte\xFAdo). */
:root[data-spro-tema="escuro"] .cke_button_icon,
:root[data-spro-tema="escuro"] .cke_combo_arrow,
:root[data-spro-tema="escuro"] .cke_toolbox_collapser {
  filter: invert(0.88) hue-rotate(180deg);
}
:root[data-spro-tema-ativo] .cke_contents {
  background: var(--spro-pagina);
}
:root[data-spro-tema-ativo] .cke_dialog,
:root[data-spro-tema-ativo] .cke_dialog_body,
:root[data-spro-tema-ativo] .cke_dialog_contents,
:root[data-spro-tema-ativo] .cke_dialog_contents_body,
:root[data-spro-tema-ativo] .cke_dialog_title,
:root[data-spro-tema-ativo] .cke_dialog_tabs {
  background: var(--spro-fundo);
  color: var(--spro-texto);
  border-color: var(--spro-borda);
}
:root[data-spro-tema-ativo] a.cke_dialog_tab {
  background: var(--spro-fundo-2);
  color: var(--spro-texto);
  border-color: var(--spro-borda);
}
:root[data-spro-tema-ativo] a.cke_dialog_tab_selected {
  background: var(--spro-fundo);
  color: var(--spro-destaque);
}
:root[data-spro-tema-ativo] .cke_dialog_ui_input_text input,
:root[data-spro-tema-ativo] .cke_dialog_ui_input_password input,
:root[data-spro-tema-ativo] .cke_dialog_ui_input_textarea textarea,
:root[data-spro-tema-ativo] .cke_dialog_ui_input_select select {
  background: var(--spro-fundo-2);
  color: var(--spro-texto);
  border-color: var(--spro-borda-forte);
}
:root[data-spro-tema-ativo] a.cke_dialog_ui_button {
  background: var(--spro-fundo-3);
  color: var(--spro-texto);
  border-color: var(--spro-borda-forte);
}
:root[data-spro-tema-ativo] a.cke_dialog_ui_button_ok {
  background: var(--spro-destaque);
  color: var(--spro-destaque-texto);
}

/* Se\xE7\xF5es do documento no editor: o body das somente-leitura traz fundo cinza inline (s\xF3 !important vence, sem tocar no DOM) */
:root[data-spro-tema-ativo] body.cke_editable {
  background-color: var(--spro-pagina) !important;
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo] a.cke_button_off:hover,
:root[data-spro-tema-ativo] a.cke_button_on {
  background-image: none;
}

/* A borda superior das se\xE7\xF5es da \xE1rvore \xE9 inline (SEI Pro): zerada aqui; o fio degrad\xEA est\xE1 em casca.css. */
:root[data-spro-tema-ativo] #divConsultarAndamento,
:root[data-spro-tema-ativo] .panelDadosArvore,
:root[data-spro-tema-ativo] .panelDadosArvorePro,
:root[data-spro-tema-ativo] .stickDadosArvore,
:root[data-spro-tema-ativo] #divRelacionados {
  border-top: 0 !important;
}

/* Barra de a\xE7\xF5es fixa: o legado grava o top inline (altura da barra no instante da rolagem); acompanha a altura atual. */
:root[data-spro-tema-ativo]:has(#navInfraBarraNavegacao) #divComandos.fixed,
:root[data-spro-tema-ativo]:has(#navInfraBarraNavegacao) #divBotoesControleProcessos.fixed {
  /* 5 px abaixo do fim da barra superior: respiro fino pedido (colada, ela parecia invadir a barra) */
  top: calc(var(--spro-nav-fim, var(--spro-nav-total)) + 5px) !important;
}

/* Bot\xF5es do canto do documento (Abrir em nova aba, Baixar HTML/DOCX): o SEI Pro os p\xF5e em posi\xE7\xE3o absoluta, com cor,
   margem e raio inline; no grupo (largura.ts) eles seguem o estilo do bot\xE3o de largura. */
:root[data-spro-tema-ativo] a.openNewTab.spro-doc-acao {
  position: static !important;
  margin: 0 !important;
  padding: 0 12px !important;
  border-radius: var(--spro-raio) var(--spro-raio) 0 0 !important;
  background-color: var(--spro-fundo-2) !important;
  color: var(--spro-texto) !important;
}

/* Menu suspenso do documento na \xE1rvore (plugin de toolbar do SEI Pro): a largura vem fixa (185/175 px) e o texto
   quebrava ("Copiar nome do documento"); passa a acompanhar o conte\xFAdo, sem quebrar. */
:root[data-spro-tema-ativo] .tool-container.toolbar-menu {
  width: max-content !important;
  min-width: 185px;
  max-width: calc(100vw - 16px);
}
:root[data-spro-tema-ativo] .tool-container.toolbar-menu .tool-items {
  width: auto !important;
}
:root[data-spro-tema-ativo] .tool-container.toolbar-menu .tool-item {
  width: auto !important;
  float: none !important;
  clear: both;
  white-space: nowrap;
}
:root[data-spro-tema-ativo] div.spro-doc-acoes[data-spro-compacto] > a.openNewTab.spro-doc-acao {
  padding: 0 !important;
}
`;var Wo=`/*
 * Casca do SEI (sub-projeto 2): a barra superior, o menu lateral, a barra de a\xE7\xF5es, os t\xEDtulos, os
 * tooltips e a \xE1rvore do processo, redesenhados no vocabul\xE1rio dos pain\xE9is (Favoritos, Projetos,
 * Demandas): superf\xEDcies em camadas, raios generosos, \xEDcones de tra\xE7o (m\xE1scaras geradas em
 * src/icones) e estados de hover, foco e sele\xE7\xE3o bem marcados. S\xF3 var(--spro-*): nenhuma cor
 * literal e nenhum !important aqui (o teste confere). As cores base v\xEAm da folha base.
 */

/* ============================== Barra superior ============================== */
/* Profundidade: um brilho sutil sobre a cor escolhida (a cor em si vem da folha base, com !important do SEI) */
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao,
:root[data-spro-tema-ativo] #divInfraBarraSistema .infraCorBarraSistema {
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--spro-barra-texto) 10%, transparent), transparent 70%);
  box-shadow: 0 1px 0 var(--spro-barra-borda), 0 6px 18px -8px color-mix(in srgb, var(--spro-barra) 70%, transparent);
}
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao img.infraImg,
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao a > img[src*="svg/"] {
  color: var(--spro-barra-texto);
}
/* Altura da barra: mais alta no topo da p\xE1gina, normal depois de rolar (navbar.ts liga data-spro-nav-compacta).
   A barra de a\xE7\xF5es fixa acompanha por --spro-nav-total, com a mesma transi\xE7\xE3o. */
:root[data-spro-tema-ativo] {
  --spro-nav-base: 65px;
  --spro-nav-extra: 14px;
  /* A troca de altura \xE9 lenta e suave (a barra de a\xE7\xF5es fixa acompanha quadro a quadro pelo valor medido) */
  --spro-nav-dur: 380ms;
  --spro-nav-curva: cubic-bezier(0.22, 0.61, 0.36, 1);
  --spro-nav-total: calc(var(--spro-nav-base) + var(--spro-nav-extra));
}
/* Compacta: some a faixa do \xF3rg\xE3o (4 + 15 px) e a barra fica s\xF3 com a altura da linha principal */
:root[data-spro-tema-ativo][data-spro-nav-compacta] {
  --spro-nav-extra: 0px;
  --spro-nav-total: 50px;
}
/* A faixa com o nome do \xF3rg\xE3o: recolhe suave ao compactar (o nome passa para junto da logo) */
:root[data-spro-tema-ativo] #divInfraBarraSistemaLinha,
:root[data-spro-tema-ativo] #divInfraBarraSistema > h6.d-md-block {
  max-height: 20px;
  overflow: hidden;
  transition:
    max-height var(--spro-nav-dur) var(--spro-nav-curva),
    opacity calc(var(--spro-nav-dur) * 0.7) var(--spro-nav-curva);
}
:root[data-spro-tema-ativo][data-spro-nav-compacta] #divInfraBarraSistemaLinha,
:root[data-spro-tema-ativo][data-spro-nav-compacta] #divInfraBarraSistema > h6.d-md-block {
  max-height: 0;
  opacity: 0;
}
/* O nome do \xF3rg\xE3o, ao lado da logo, s\xF3 na barra compacta (navbar.ts copia o texto para data-spro-orgao) */
:root[data-spro-tema-ativo][data-spro-nav-compacta] #divInfraBarraSistemaPadraoE > div[data-spro-orgao]::after {
  content: attr(data-spro-orgao);
  display: inline-block;
  margin-left: 14px;
  padding-left: 14px;
  border-left: 1px solid color-mix(in srgb, var(--spro-barra-texto) 32%, transparent);
  vertical-align: middle;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 30vw;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--spro-barra-texto) 88%, transparent);
  animation: spro-orgao-entra var(--spro-nav-dur) var(--spro-nav-curva);
}
@keyframes spro-orgao-entra {
  from {
    opacity: 0;
    transform: translateX(-6px);
  }
}

:root[data-spro-tema-ativo] #navInfraBarraNavegacao {
  height: var(--spro-nav-total);
  min-height: var(--spro-nav-total);
  transition:
    height var(--spro-nav-dur) var(--spro-nav-curva),
    min-height var(--spro-nav-dur) var(--spro-nav-curva);
}
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao {
  height: calc(50px + var(--spro-nav-extra));
  min-height: calc(50px + var(--spro-nav-extra));
  align-items: center;
  transition:
    height var(--spro-nav-dur) var(--spro-nav-curva),
    min-height var(--spro-nav-dur) var(--spro-nav-curva);
}
/* \xCDcones da barra: bot\xF5es redondos de 40 px */
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao a.align-self-center,
:root[data-spro-tema-ativo] #lnkInfraMenuSistema,
:root[data-spro-tema-ativo] #lnkInfraMenuSistemaMovel {
  /* O Bootstrap do SEI for\xE7a display:block (d-md-block): o centro vem do respiro, n\xE3o do flex */
  box-sizing: border-box;
  width: 40px;
  height: 40px;
  padding: 8px;
  border-radius: 999px;
  transition:
    background-color var(--spro-dur) var(--spro-curva),
    transform var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao a.align-self-center:hover,
:root[data-spro-tema-ativo] #lnkInfraMenuSistema:hover,
:root[data-spro-tema-ativo] #lnkInfraMenuSistemaMovel:hover {
  background-color: color-mix(in srgb, var(--spro-barra-texto) 18%, transparent);
}
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao a.align-self-center:active {
  transform: scale(0.94);
}
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao a:focus-visible,
:root[data-spro-tema-ativo] #lnkInfraMenuSistema:focus-visible {
  outline: 2px solid var(--spro-barra-texto);
  outline-offset: 1px;
}
/* O bot\xE3o "Menu" tem texto: vira uma p\xEDlula com respiro, afastada da pesquisa */
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao a#lnkInfraMenuSistema {
  display: flex;
  align-items: center;
  width: auto;
  margin-right: 10px;
  padding: 0 14px;
}
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao a#lnkInfraMenuSistema > span {
  padding: 0;
  font-size: 14px;
  letter-spacing: 0.2px;
}
/* Pesquisa r\xE1pida: p\xEDlula transl\xFAcida que vira superf\xEDcie ao focar */
:root[data-spro-tema-ativo] #txtPesquisaRapida {
  height: 36px;
  padding-left: 16px;
  color: var(--spro-barra-texto);
  background-color: color-mix(in srgb, var(--spro-barra-texto) 16%, transparent);
  border: 1px solid color-mix(in srgb, var(--spro-barra-texto) 22%, transparent);
  border-radius: 999px 0 0 999px;
  transition:
    background-color var(--spro-dur),
    border-color var(--spro-dur);
}
:root[data-spro-tema-ativo] #txtPesquisaRapida::placeholder {
  color: color-mix(in srgb, var(--spro-barra-texto) 72%, transparent);
}
:root[data-spro-tema-ativo] #txtPesquisaRapida:focus {
  color: var(--spro-texto);
  background-color: var(--spro-fundo);
  border-color: transparent;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--spro-barra-texto) 28%, transparent);
}
:root[data-spro-tema-ativo] #txtPesquisaRapida:focus::placeholder {
  color: var(--spro-fraco);
}
/* O bot\xE3o da lupa fecha a p\xEDlula da pesquisa; fica sobre superf\xEDcie clara, ent\xE3o o \xEDcone usa a cor do texto */
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao span.infraAcaoBarraConjugada {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 46px;
  height: 36px;
  min-height: 0;
  padding: 0;
  background-color: var(--spro-fundo);
  border: 0;
  border-radius: 0 999px 999px 0;
}
:root[data-spro-tema-ativo] #divInfraBarraSistemaPadrao .infraAcaoBarraConjugada img {
  color: var(--spro-texto);
}
/* A unidade vira uma p\xEDlula */
:root[data-spro-tema-ativo] a#lnkInfraUnidade {
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  padding: 0 14px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--spro-barra-texto) 24%, transparent);
  box-shadow: var(--spro-sombra-1);
}

/* ============================== Menu lateral ============================== */
:root[data-spro-tema-ativo] .divInfraAreaTelaE,
:root[data-spro-tema-ativo] #divInfraAreaTelaE {
  background-color: var(--spro-fundo);
  color: var(--spro-texto);
  border-right: 1px solid var(--spro-borda);
}
:root[data-spro-tema-ativo] .divInfraAreaTelaE.infraAreaTelaEEscondeGrande,
:root[data-spro-tema-ativo] #divInfraAreaTelaE.infraAreaTelaEEscondeGrande {
  border-right: 0;
}
:root[data-spro-tema-ativo] #divInfraPesquisarMenu {
  background-color: var(--spro-fundo);
  /* respiro antes e depois do campo: ele n\xE3o cola na barra nem no primeiro item.
     O SEI fixa a altura do cont\xEAiner (36px, sticky): sem altura autom\xE1tica o campo vaza para fora dele. */
  box-sizing: border-box;
  height: auto;
  min-height: 0;
  padding: 18px 12px 16px;
}
:root[data-spro-tema-ativo] #txtInfraPesquisarMenu {
  height: 38px;
  padding-left: 14px;
  color: var(--spro-texto);
  background-color: var(--spro-fundo-2);
  border: 1px solid var(--spro-borda);
  border-radius: 999px;
}
:root[data-spro-tema-ativo] #txtInfraPesquisarMenu:focus {
  background-color: var(--spro-fundo);
  border-color: var(--spro-destaque);
  box-shadow: var(--spro-anel);
}
:root[data-spro-tema-ativo] #infraMenu {
  padding: 4px 0 16px;
}
:root[data-spro-tema-ativo] #infraMenu li > a {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 42px;
  margin: 2px 10px;
  padding-right: 10px;
  font-size: 14px;
  font-weight: 500;
  border-radius: 12px;
  transition:
    background-color var(--spro-dur) var(--spro-curva),
    color var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo] #infraMenu li > a > img:not(.infraImgSetaMenu),
:root[data-spro-tema-ativo] #infraMenu li > a > svg.iconMenuPro {
  flex: none;
  margin-left: 6px;
  color: var(--spro-suave);
  transition: color var(--spro-dur) var(--spro-curva);
}
/* O SEI 5 reserva 20px para a seta e quebra a palavra em qualquer letra: o r\xF3tulo sa\xEDa "Acompanham-ento" */
:root[data-spro-tema-ativo] #infraMenu li > a > span {
  flex: 1;
  min-width: 0;
  margin-right: 0;
  overflow-wrap: normal;
}
:root[data-spro-tema-ativo] #infraMenu li > a:hover {
  background-color: var(--spro-fundo-3);
}
:root[data-spro-tema-ativo] #infraMenu li > a:hover > img:not(.infraImgSetaMenu),
:root[data-spro-tema-ativo] #infraMenu li > a:hover > svg.iconMenuPro {
  color: var(--spro-destaque);
}
:root[data-spro-tema-ativo] #infraMenu li > a:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
/* Item da tela atual (o SEI marca com a classe infraMenuSelecionado): faixa de destaque */
:root[data-spro-tema-ativo] #infraMenu li > a.infraMenuSelecionado,
:root[data-spro-tema-ativo] #infraMenu li > a.active,
:root[data-spro-tema-ativo] #infraMenu li > a[aria-current] {
  font-weight: 650;
  background-color: var(--spro-destaque-suave);
  box-shadow: inset 3px 0 0 var(--spro-destaque);
}
:root[data-spro-tema-ativo] #infraMenu li > a.infraMenuSelecionado > img:not(.infraImgSetaMenu) {
  color: var(--spro-destaque);
}
/* Itens do SEI Pro: mesmo ritmo dos nativos (o r\xF3tulo vem sem <span>) */
:root[data-spro-tema-ativo] #infraMenu a.newLinksMenuPro {
  padding-left: 5px;
  padding-right: 12px;
}

/* A seta dos submenus vira um chevron de tra\xE7o */
:root[data-spro-tema-ativo] #infraMenu img.infraImgSetaMenu {
  flex: none;
  width: 16px;
  height: 16px;
  margin-right: 2px;
  content: url("data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7");
  background-color: var(--spro-fraco);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / contain no-repeat;
  transition: transform var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo] #infraMenu a[aria-expanded="true"] img.infraImgSetaMenu {
  transform: rotate(180deg);
}
/* Submenus: recuados, com uma guia \xE0 esquerda */
:root[data-spro-tema-ativo] #infraMenu ul.collapse,
:root[data-spro-tema-ativo] #infraMenu ul.collapsing,
:root[data-spro-tema-ativo] #infraMenu ul.show {
  margin-left: 28px;
  border-left: 1px solid var(--spro-borda);
}

/* ============================== T\xEDtulos ============================== */
:root[data-spro-tema-ativo] div.infraBarraLocalizacao {
  font-size: 24px;
  font-weight: 750;
  letter-spacing: -0.015em;
  line-height: 1.2;
  color: var(--spro-texto);
}

/* ============================== Barra de a\xE7\xF5es (processo e Controle) ============================== */
:root[data-spro-tema-ativo] div.barraBotoesSEI {
  padding: 6px;
  background-color: var(--spro-fundo);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-g);
  box-shadow: var(--spro-sombra-2);
}
:root[data-spro-tema-ativo] a.botaoSEI {
  border-radius: 12px;
  transition:
    background-color var(--spro-dur) var(--spro-curva),
    color var(--spro-dur) var(--spro-curva),
    transform var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo] a.botaoSEI > img {
  color: var(--spro-suave);
  transition: color var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo] a.botaoSEI:hover {
  background-color: var(--spro-fundo-3);
  transform: translateY(-1px);
}
:root[data-spro-tema-ativo] a.botaoSEI:active {
  transform: translateY(0) scale(0.96);
}
:root[data-spro-tema-ativo] a.botaoSEI:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}

/* ============================== Tooltips ============================== */
:root[data-spro-tema-ativo] div.infraTooltip,
:root[data-spro-tema-ativo] div#divInfraTooltip,
:root[data-spro-tema-ativo] div[data-spro-dica-caixa] {
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  color: var(--spro-fundo);
  background-color: var(--spro-texto);
  border: 0;
  border-radius: var(--spro-raio);
  box-shadow: var(--spro-sombra-3);
}
/* A caixa pr\xF3pria (bot\xF5es que s\xF3 tinham title): flutua sobre tudo e nunca captura o mouse */
:root[data-spro-tema-ativo] div[data-spro-dica-caixa] {
  position: fixed;
  z-index: 2147483600;
  max-width: 280px;
  white-space: pre-line;
  font-family: var(--spro-fonte);
  pointer-events: none;
  animation: spro-dica-entra var(--spro-dur) var(--spro-curva);
}
@keyframes spro-dica-entra {
  from {
    opacity: 0;
    transform: translateY(-3px);
  }
}

/* ============================== \xC1rvore do processo ============================== */
:root[data-spro-tema-ativo] a.infraArvoreNo span {
  padding: 2px 6px;
  border-radius: var(--spro-raio-p);
  transition: background-color var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo] a.infraArvoreNo:hover span {
  background-color: var(--spro-fundo-3);
}
:root[data-spro-tema-ativo] a.infraArvoreNo span.infraArvoreNoSelecionado {
  background-color: var(--spro-destaque-medio);
  color: var(--spro-texto);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--spro-destaque) 45%, transparent);
}

/* ============================== P\xE1gina do processo: divisor, selo da unidade e se\xE7\xF5es ============================== */
/* Divisor vertical entre a \xE1rvore e o visualizador: fio fino com uma al\xE7a que acende ao passar o mouse. */
:root[data-spro-tema-ativo] #divIframeArvore > .ui-resizable-e {
  background: linear-gradient(var(--spro-borda), var(--spro-borda)) center / 1px 100% no-repeat var(--spro-pagina);
  transition: background-color var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo] #divIframeArvore > .ui-resizable-e::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 5px;
  height: 44px;
  transform: translate(-50%, -50%);
  border-radius: 999px;
  background-color: var(--spro-borda-forte);
  box-shadow: 0 0 0 2px var(--spro-pagina);
  transition:
    background-color var(--spro-dur) var(--spro-curva),
    height var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo] #divIframeArvore > .ui-resizable-e:hover {
  background: linear-gradient(var(--spro-destaque), var(--spro-destaque)) center / 2px 100% no-repeat var(--spro-pagina);
}
:root[data-spro-tema-ativo] #divIframeArvore > .ui-resizable-e:hover::before {
  height: 64px;
  background-color: var(--spro-destaque);
}

/* Selo da unidade ao lado de cada documento. */
:root[data-spro-tema-ativo] a.infraArvoreInformacao > span {
  display: inline-block;
  padding: 1px 8px;
  border: 0;
  border-radius: 999px;
  background-color: var(--spro-destaque-suave);
  color: var(--spro-destaque);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--spro-destaque) 30%, transparent);
  font-size: 10px;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.04em;
  transition:
    background-color var(--spro-dur) var(--spro-curva),
    color var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo] a.infraArvoreInformacao:hover > span {
  background-color: var(--spro-destaque);
  color: var(--spro-destaque-texto);
}

/* Divisores das se\xE7\xF5es da coluna da \xE1rvore: fio que some nas pontas, no lugar da linha cheia
   (a linha cheia vem de estilo inline, zerada em base.css). */
:root[data-spro-tema-ativo] #divConsultarAndamento,
:root[data-spro-tema-ativo] .panelDadosArvore,
:root[data-spro-tema-ativo] .panelDadosArvorePro,
:root[data-spro-tema-ativo] .stickDadosArvore,
:root[data-spro-tema-ativo] #divRelacionados {
  background-image: linear-gradient(
    90deg,
    transparent,
    var(--spro-borda-forte) 14%,
    var(--spro-borda-forte) 86%,
    transparent
  );
  background-position: top;
  background-repeat: no-repeat;
  background-size: 100% 1px;
}

/* ============================== Barra de a\xE7\xF5es fixa no topo ============================== */
/* O legado cria uma c\xF3pia da barra (fica no fluxo, guardando o espa\xE7o) e fixa a original. A fixa gruda na barra
   superior, sem v\xE3o e com os cantos de cima retos, como uma aba que desce dela; a c\xF3pia s\xF3 segura o lugar. */
:root[data-spro-tema-ativo]:has(#navInfraBarraNavegacao) div.barraBotoesSEI.fixed {
  margin-top: 0;
  border-top-color: transparent;
  border-radius: 0 0 var(--spro-raio-g) var(--spro-raio-g);
  box-shadow:
    0 10px 24px -10px color-mix(in srgb, var(--spro-barra) 45%, transparent),
    var(--spro-sombra-2);
  animation: spro-barra-fixa var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo]:has(#navInfraBarraNavegacao) div.barraBotoesSEI:has(+ div.barraBotoesSEI.fixed) {
  visibility: hidden;
}
@keyframes spro-barra-fixa {
  from {
    opacity: 0.6;
    transform: translateY(-8px);
  }
}

/* ============================== P\xE1gina do processo: respiro e alinhamento da \xE1rvore ============================== */
/* Respiro entre a barra superior e a linha do n\xFAmero do processo (a tela da \xE1rvore tem o cabe\xE7alho de altura fixa) */
:root[data-spro-tema-ativo] body:has(> #header.px-2) {
  padding-top: 12px;
}
/* O selo da unidade ao lado de cada documento: o legado o p\xF5e em "text-top" (fica mais baixo que os \xEDcones de copiar,
   que est\xE3o em "super"); no mesmo alinhamento deles, os dois ficam na mesma linha horizontal. */
:root[data-spro-tema-ativo] .infraArvore > a.infraArvoreInformacao {
  vertical-align: super;
}
`;var Yo=`/*
 * Tabelas e bot\xF5es do SEI e do SEI Pro no vocabul\xE1rio dos pain\xE9is refatorados (Favoritos, Projetos,
 * Demandas): as medidas, os raios e os estados de .spro-botao (sei-comum/src/ui/base.css) e de
 * .dem-tabela (demandas.css), s\xF3 que sobre os elementos nativos. S\xF3 var(--spro-*): nenhuma cor
 * literal e nenhum !important aqui. Vem depois da base e da casca, ent\xE3o ganha dela no empate.
 */

/* ---------- Bot\xF5es nativos (infraButton) ---------- */
:root[data-spro-tema-ativo] input.infraButton,
:root[data-spro-tema-ativo] button.infraButton,
:root[data-spro-tema-ativo] a.infraAnchorButton {
  min-height: 36px;
  padding: 0 18px;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.1px;
  line-height: 1.2;
  color: var(--spro-texto);
  background-color: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte);
  border-radius: 10px;
  box-shadow: var(--spro-sombra-1);
  cursor: pointer;
  transition:
    background-color var(--spro-dur) var(--spro-curva),
    border-color var(--spro-dur) var(--spro-curva),
    box-shadow var(--spro-dur) var(--spro-curva),
    transform var(--spro-dur) var(--spro-curva),
    color var(--spro-dur);
}
:root[data-spro-tema-ativo] input.infraButton:hover,
:root[data-spro-tema-ativo] button.infraButton:hover,
:root[data-spro-tema-ativo] a.infraAnchorButton:hover {
  color: var(--spro-texto);
  background-color: var(--spro-fundo-2);
  border-color: color-mix(in srgb, var(--spro-destaque) 45%, var(--spro-borda-forte));
  box-shadow: var(--spro-sombra-2);
  transform: translateY(-1px);
}
:root[data-spro-tema-ativo] input.infraButton:active,
:root[data-spro-tema-ativo] button.infraButton:active,
:root[data-spro-tema-ativo] a.infraAnchorButton:active {
  background-color: var(--spro-fundo-3);
  box-shadow: none;
  transform: translateY(0);
}
:root[data-spro-tema-ativo] input.infraButton:focus-visible,
:root[data-spro-tema-ativo] button.infraButton:focus-visible,
:root[data-spro-tema-ativo] a.infraAnchorButton:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
/* O bot\xE3o que envia o formul\xE1rio (Salvar, Pesquisar...) \xE9 o prim\xE1rio: gradiente, brilho interno e halo na cor de destaque */
:root[data-spro-tema-ativo] input[type="submit"].infraButton,
:root[data-spro-tema-ativo] button[type="submit"].infraButton {
  color: var(--spro-destaque-texto);
  background-color: var(--spro-destaque);
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--spro-destaque-texto) 16%, transparent), transparent 60%);
  border-color: transparent;
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--spro-destaque-texto) 28%, transparent),
    0 6px 14px -6px color-mix(in srgb, var(--spro-destaque) 70%, transparent);
}
:root[data-spro-tema-ativo] input[type="submit"].infraButton:hover,
:root[data-spro-tema-ativo] button[type="submit"].infraButton:hover {
  color: var(--spro-destaque-texto);
  background-color: color-mix(in srgb, var(--spro-destaque) 90%, var(--spro-texto));
  border-color: transparent;
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--spro-destaque-texto) 28%, transparent),
    0 10px 20px -8px color-mix(in srgb, var(--spro-destaque) 80%, transparent);
}
:root[data-spro-tema-ativo] input.infraButton:disabled,
:root[data-spro-tema-ativo] button.infraButton:disabled {
  opacity: 0.5;
  cursor: default;
}

/* ---------- Grupo de bot\xF5es da tabela (Baixar, Copiar, Pesquisar) e bot\xF5es dos di\xE1logos do SEI Pro ---------- */
:root[data-spro-tema-ativo] .btn-group.filterIfraTable .btn,
:root[data-spro-tema-ativo] .ui-dialog .ui-dialog-buttonpane button {
  min-height: 34px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--spro-texto);
  background-color: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte);
  box-shadow: var(--spro-sombra-1);
  transition:
    background-color var(--spro-dur),
    border-color var(--spro-dur);
}
:root[data-spro-tema-ativo] .ui-dialog .ui-dialog-buttonpane button {
  border-radius: 10px;
  padding: 0 16px;
  cursor: pointer;
}
:root[data-spro-tema-ativo] .btn-group.filterIfraTable .btn:hover,
:root[data-spro-tema-ativo] .ui-dialog .ui-dialog-buttonpane button:hover {
  background-color: var(--spro-fundo-2);
  border-color: color-mix(in srgb, var(--spro-borda-forte) 60%, var(--spro-texto));
}
:root[data-spro-tema-ativo] .btn-group.filterIfraTable .btn:focus-visible,
:root[data-spro-tema-ativo] .ui-dialog .ui-dialog-buttonpane button:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
:root[data-spro-tema-ativo] .btn-group.filterIfraTable .btn:first-child {
  border-radius: var(--spro-raio) 0 0 var(--spro-raio);
}
:root[data-spro-tema-ativo] .btn-group.filterIfraTable .btn:last-child {
  border-radius: 0 var(--spro-raio) var(--spro-raio) 0;
}

/* ---------- Tabelas (infraTable): a caixa, o cabe\xE7alho e as linhas como em .dem-tabela ---------- */
:root[data-spro-tema-ativo] table.infraTable {
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-g);
}
/* Os cantos s\xE3o das c\xE9lulas das pontas (overflow: hidden cortaria o grupo de bot\xF5es que mora na legenda da tabela) */
:root[data-spro-tema-ativo] table.infraTable > thead > tr:first-child > th:first-child {
  border-top-left-radius: calc(var(--spro-raio-g) - 1px);
}
:root[data-spro-tema-ativo] table.infraTable > thead > tr:first-child > th:last-child {
  border-top-right-radius: calc(var(--spro-raio-g) - 1px);
}
:root[data-spro-tema-ativo] table.infraTable > tbody > tr:last-child > td:first-child {
  border-bottom-left-radius: calc(var(--spro-raio-g) - 1px);
}
:root[data-spro-tema-ativo] table.infraTable > tbody > tr:last-child > td:last-child {
  border-bottom-right-radius: calc(var(--spro-raio-g) - 1px);
}
:root[data-spro-tema-ativo] table.infraTable thead tr,
:root[data-spro-tema-ativo] table.infraTable tr > th.infraTh,
:root[data-spro-tema-ativo] th.infraTh {
  padding: 8px 10px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: var(--spro-suave);
  background-color: var(--spro-fundo-2);
  border-top: 0;
  border-bottom: 1px solid var(--spro-borda);
}
:root[data-spro-tema-ativo] th.infraTh a,
:root[data-spro-tema-ativo] th.infraTh span {
  color: inherit;
}
:root[data-spro-tema-ativo] th.infraTh div.tablesorter-header-inner,
:root[data-spro-tema-ativo] th.infraTh div.infraDivRotuloOrdenacao,
:root[data-spro-tema-ativo] th.infraTh div.infraDivThCheckRotulo {
  color: inherit;
}
:root[data-spro-tema-ativo] table.infraTable td {
  padding: 8px 10px;
  border-top: 0;
  border-bottom: 1px solid color-mix(in srgb, var(--spro-borda) 60%, transparent);
}
:root[data-spro-tema-ativo] table.infraTable tr:last-child > td {
  border-bottom: 0;
}
/* Sem zebra, como nos pain\xE9is */
:root[data-spro-tema-ativo] tr.infraTrClara,
:root[data-spro-tema-ativo] td.infraTdClara,
:root[data-spro-tema-ativo] tr.infraTrEscura,
:root[data-spro-tema-ativo] td.infraTdEscura {
  background-color: var(--spro-fundo);
}
:root[data-spro-tema-ativo] tr.infraTrClara:hover,
:root[data-spro-tema-ativo] tr.infraTrEscura:hover {
  background-color: var(--spro-destaque-suave);
}

/* ---------- Campos e formul\xE1rios ---------- */
:root[data-spro-tema-ativo] input.infraText,
:root[data-spro-tema-ativo] select.infraSelect,
:root[data-spro-tema-ativo] input[type="text"],
:root[data-spro-tema-ativo] input[type="password"],
:root[data-spro-tema-ativo] input[type="search"],
:root[data-spro-tema-ativo] input[type="date"],
:root[data-spro-tema-ativo] input[type="number"],
:root[data-spro-tema-ativo] select {
  min-height: 36px;
  padding: 0 12px;
  border-radius: 10px;
  transition:
    border-color var(--spro-dur),
    box-shadow var(--spro-dur);
}
:root[data-spro-tema-ativo] textarea.infraTextarea,
:root[data-spro-tema-ativo] textarea {
  padding: 10px 12px;
  border-radius: 10px;
}
:root[data-spro-tema-ativo] label.infraLabelObrigatorio,
:root[data-spro-tema-ativo] label.infraLabelOpcional {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1px;
  color: var(--spro-suave);
}
/* Respiro entre r\xF3tulo e campo, e entre um campo e o r\xF3tulo seguinte (nas telas internas eles vinham colados) */
:root[data-spro-tema-ativo] label.infraLabelObrigatorio:has(+ :is(input, select, textarea, .chosen-container, div.infraAreaDados)),
:root[data-spro-tema-ativo] label.infraLabelOpcional:has(+ :is(input, select, textarea, .chosen-container, div.infraAreaDados)) {
  display: inline-block;
  margin-bottom: 6px;
}
:root[data-spro-tema-ativo] :is(input.infraText, select.infraSelect, textarea.infraTextarea, .chosen-container):has(+ label) {
  margin-bottom: 16px;
}

/* Quadros de formul\xE1rio viram cart\xF5es; a legenda vira uma etiqueta pequena */
:root[data-spro-tema-ativo] fieldset.infraFieldset {
  padding: 16px 18px 14px;
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-g);
  box-shadow: var(--spro-sombra-1);
}
:root[data-spro-tema-ativo] legend.infraLegend {
  padding: 3px 12px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  border-radius: 999px;
}
:root[data-spro-tema-ativo] input[type="checkbox"],
:root[data-spro-tema-ativo] input[type="radio"] {
  accent-color: var(--spro-destaque);
}

/* ---------- Di\xE1logos (jQuery UI e do SEI Pro) ---------- */
:root[data-spro-tema-ativo] .ui-dialog {
  border-radius: 16px;
  box-shadow: var(--spro-sombra-3);
  overflow: hidden;
}
:root[data-spro-tema-ativo] .ui-dialog .ui-dialog-titlebar {
  padding: 14px 18px;
  font-size: 15px;
  font-weight: 650;
  background-color: var(--spro-fundo);
  border: 0;
  border-bottom: 1px solid var(--spro-borda);
  border-radius: 0;
}
:root[data-spro-tema-ativo] .ui-dialog .ui-dialog-buttonpane {
  padding: 12px 18px;
  background-color: var(--spro-fundo-2);
  border-top: 1px solid var(--spro-borda);
}
:root[data-spro-tema-ativo] .ui-widget-overlay {
  backdrop-filter: blur(3px);
}

/* ---------- Sele\xE7\xE3o de texto e barras de rolagem ---------- */
:root[data-spro-tema-ativo] ::selection {
  background-color: var(--spro-destaque-medio);
}
:root[data-spro-tema-ativo] ::-webkit-scrollbar {
  width: 11px;
  height: 11px;
}
:root[data-spro-tema-ativo] ::-webkit-scrollbar-thumb {
  background-color: var(--spro-borda-forte);
  background-clip: padding-box;
  border: 3px solid transparent;
  border-radius: 999px;
}
:root[data-spro-tema-ativo] ::-webkit-scrollbar-thumb:hover {
  background-color: var(--spro-fraco);
}
:root[data-spro-tema-ativo] ::-webkit-scrollbar-track {
  background: transparent;
}

/* ---------- O documento como papel (s\xF3 nas telas de leitura, e s\xF3 na tela: a impress\xE3o segue a do SEI) ---------- */
@media screen {
  :root[data-spro-tema-ativo][data-spro-papel] {
    background-color: var(--spro-pagina);
  }
  :root[data-spro-tema-ativo][data-spro-papel] body {
    box-sizing: border-box;
    max-width: 940px;
    margin: 52px auto 28px;
    padding: 40px 56px;
    background-color: var(--spro-fundo);
    border: 1px solid var(--spro-borda);
    border-radius: var(--spro-raio-g);
    box-shadow: var(--spro-sombra-2);
  }
  :root[data-spro-tema-ativo][data-spro-papel][data-spro-papel-largo] body {
    max-width: none;
    margin: 52px 16px 16px;
  }
}
/* Impress\xE3o (e PDF pelo navegador) do documento de leitura: sem o papel, sem a tela cinza e com as cores do SEI.
   O tema escuro p\xF5e color-scheme: dark inline na raiz, que pintaria a folha impressa de escuro e faria o "initial"
   da cor ser texto claro: s\xF3 um !important vence o inline (\xFAnica exce\xE7\xE3o da folha, e s\xF3 na impress\xE3o). */
@media print {
  :root[data-spro-tema-ativo][data-spro-papel] {
    color-scheme: light !important;
    background: none;
  }
  :root[data-spro-tema-ativo][data-spro-papel] body {
    color: initial;
    background: none;
  }
  :root[data-spro-tema-ativo] div.spro-doc-acoes {
    display: none;
  }
}

/* ---------- Visualiza\xE7\xE3o do documento: uma caixa s\xF3 (o papel), e a largura escolhida ---------- */
/* A tela de fora (arvore_visualizar) tinha um cart\xE3o branco com sombra em volta do iframe, e o papel de dentro
   outro: ficam s\xF3 o papel (estreito) ou o documento em toda a largura. */
:root[data-spro-tema-ativo] #divArvoreConteudoIfr {
  padding: 0;
  background-color: transparent;
  border-radius: 0;
  box-shadow: none;
}
:root[data-spro-tema-ativo] #divArvoreConteudoIfr iframe.ifrVisualizacao {
  background-color: transparent;
}
/* Grupo de bot\xF5es no canto do documento: o de largura e os do SEI Pro, no mesmo estilo (aba presa ao papel) */
:root[data-spro-tema-ativo] div.spro-doc-acoes {
  position: absolute;
  z-index: 2;
  right: 28px;
  display: flex;
  align-items: stretch;
  gap: 6px;
  margin-top: 10px;
}
:root[data-spro-tema-ativo] .spro-doc-acao {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  min-width: 0;
  border: 1px solid var(--spro-borda);
  font: 600 12px/1 var(--spro-fonte);
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  transition:
    background-color var(--spro-dur) var(--spro-curva),
    color var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo] button.spro-largura {
  margin: 0;
  padding: 0 12px;
  border-radius: var(--spro-raio) var(--spro-raio) 0 0;
  background-color: var(--spro-fundo-2);
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo] .spro-doc-acao[data-spro-rotulo]::after {
  content: attr(data-spro-rotulo);
}
:root[data-spro-tema-ativo] .spro-doc-acao img {
  width: 16px;
  height: 16px;
}
:root[data-spro-tema-ativo] button.spro-largura::before {
  content: "\\2194";
  font-size: 14px;
  color: var(--spro-destaque);
}
:root[data-spro-tema-ativo] .spro-doc-acao:hover {
  background-color: var(--spro-destaque-suave);
}
:root[data-spro-tema-ativo] button.spro-largura[aria-pressed="true"] {
  background-color: var(--spro-destaque-suave);
  border-color: color-mix(in srgb, var(--spro-destaque) 45%, transparent);
}
:root[data-spro-tema-ativo] button.spro-largura:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}

/* O iframe da visualiza\xE7\xE3o n\xE3o mostra um documento (formul\xE1rio, capa): sem bot\xF5es de largura, nova aba e baixar */
:root[data-spro-tema-ativo] div.spro-doc-acoes[data-spro-sem-documento] {
  display: none;
}

/* Documento rolado: os bot\xF5es do canto ficam s\xF3 com o \xEDcone, encostados \xE0 direita (os r\xF3tulos continuam nos tooltips) */
:root[data-spro-tema-ativo] div.spro-doc-acoes {
  transition: gap var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo] .spro-doc-acao {
  transition:
    background-color var(--spro-dur) var(--spro-curva),
    color var(--spro-dur) var(--spro-curva),
    font-size var(--spro-nav-dur, 380ms) var(--spro-nav-curva, ease),
    width var(--spro-nav-dur, 380ms) var(--spro-nav-curva, ease),
    padding var(--spro-nav-dur, 380ms) var(--spro-nav-curva, ease),
    gap var(--spro-nav-dur, 380ms) var(--spro-nav-curva, ease);
}
:root[data-spro-tema-ativo] div.spro-doc-acoes[data-spro-compacto] {
  justify-content: flex-end;
  gap: 4px;
}
:root[data-spro-tema-ativo] div.spro-doc-acoes[data-spro-compacto] > .spro-doc-acao {
  gap: 0;
  width: 32px;
  justify-content: center;
  font-size: 0;
}
:root[data-spro-tema-ativo] div.spro-doc-acoes[data-spro-compacto] > button.spro-largura::before {
  font-size: 15px;
}
/* O texto some com font-size 0, mas o \xEDcone (fonte de \xEDcones ou imagem) mant\xE9m o tamanho dele */
:root[data-spro-tema-ativo] div.spro-doc-acoes[data-spro-compacto] > a.spro-doc-acao > * {
  font-size: 14px;
}
/* Largura "auto" tamb\xE9m anima (o bot\xE3o encolhe at\xE9 o \xEDcone em vez de saltar) */
:root[data-spro-tema-ativo] .spro-doc-acao {
  interpolate-size: allow-keywords;
  width: auto;
  overflow: hidden;
}
:root[data-spro-tema-ativo] div.spro-doc-acoes[data-spro-compacto] > .spro-doc-acao {
  width: 32px;
}
`;function p(o,a={},...r){let e=document.createElement(o);for(let[t,n]of Object.entries(a))n===void 0||n===!1||(typeof n=="function"?e.addEventListener(t.replace(/^on/,""),n):n===!0?e.setAttribute(t,""):t==="class"?e.className=n:t==="value"&&o==="textarea"?e.value=n:e.setAttribute(t,n));for(let t of r)t!=null&&t!==!1&&e.append(t);return e}var z={fill:"currentColor",stroke:"none"},Zo="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",Q={estrela:[["path",{d:Zo}]],estrelaCheia:[["path",{d:Zo,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...z}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...z}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...z}],["circle",{cx:"12",cy:"12",r:"1.4",...z}],["circle",{cx:"19",cy:"12",r:"1.4",...z}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...z}],["circle",{cx:"15",cy:"6",r:"1.3",...z}],["circle",{cx:"9",cy:"12",r:"1.3",...z}],["circle",{cx:"15",cy:"12",r:"1.3",...z}],["circle",{cx:"9",cy:"18",r:"1.3",...z}],["circle",{cx:"15",cy:"18",r:"1.3",...z}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},qt=Object.keys(Q);function so(o,a=0,r=1.8){let e=o.map(([t,n])=>{let i=t==="circle"||t==="rect"||t==="path"&&/z/i.test(String(n.d??"")),s=a>0&&i&&!n.fill?` fill="#000" fill-opacity="${a}"`:"",d=Object.entries(n).map(([u,m])=>u==="fill"&&m==="currentColor"?'fill="#000"':u==="stroke"&&m==="none"?'stroke="none"':`${u}="${m}"`).join(" ");return`<${t} ${d}${s}/>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="${r}" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}var oa=o=>`url("data:image/svg+xml,${encodeURIComponent(o).replace(/'/g,"%27").replace(/"/g,"%22")}")`;var H=24,lr=20;function aa(o){let a=o.prefixo?`${o.prefixo} `:"",r=s=>oa(so(s,o.preenchido??0,o.traco)),e=(H-lr)/-2,t=`width: ${H}px !important;
  height: ${H}px !important;
  margin: ${e}px !important;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: ${H}px ${H}px;
  mask-size: ${H}px ${H}px;`,n=`${a}.ck.ck-toolbar button.cke_buttonPro > i`,i=[`${n} {
  display: inline-block !important;
  ${t}
  font-size: 0 !important;
  line-height: 0;
  background-color: ${o.cor};
}`,`${n}::before {
  content: "" !important;
}`,`${a}.ck.ck-toolbar button.cke_buttonPro:is(.ck-on, .cke_button_on, [aria-pressed="true"]) > i {
  background-color: ${o.corLigado};
}`];for(let[s,d]of Object.entries(ur)){let u=r(d);i.push(`${a}.ck.ck-toolbar button.cke_buttonPro.${s} > i {
  -webkit-mask-image: ${u};
  mask-image: ${u};
}`)}if(o.nativos)for(let s of mr){let d=r(s.formas),u=s.seletor.split(",").map(m=>`${a}.ck.ck-toolbar ${m.trim()} > svg.ck-icon:not(.ck-dropdown__arrow)`);i.push(`${u.join(`,
`)} {
  ${t}
  background-color: currentColor;
  -webkit-mask-image: ${d};
  mask-image: ${d};
}`),i.push(`${u.map(m=>`${m} > *`).join(`,
`)} {
  display: none;
}`)}return i.join(`
`)}var ur={getCopyStyleButtom:[["rect",{x:"4",y:"4",width:"14",height:"5.5",rx:"1.5"}],["path",{d:"M18 6.8h1.5a1 1 0 0 1 1 1V11a1.5 1.5 0 0 1-1.5 1.5H11v3"}],["rect",{x:"9.5",y:"15.5",width:"3",height:"5",rx:"1"}]],getAlignButtom:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],getAlignLeftButtom:[["path",{d:"M4 6h16M4 10h11M4 14h16M4 18h11"}]],getAlignCenterButtom:[["path",{d:"M4 6h16M7 10h10M4 14h16M7 18h10"}]],getAlignRightButtom:[["path",{d:"M4 6h16M9 10h11M4 14h16M9 18h11"}]],getAlignJustifyButtom:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]],getCapLetterButtom:[["path",{d:"M3.5 16 7.2 6.5 10.9 16M4.7 13.2h5"}],["path",{d:"M3.5 19h7.4"}],["circle",{cx:"17",cy:"13.5",r:"2.8"}],["path",{d:"M19.8 10.7v5.6"}]],getFontSizePickerButtom:[["path",{d:"M3.5 6.5h9M8 6.5v12M5.8 18.5h4.4"}],["path",{d:"M17.5 6.5v12M15 9l2.5-2.5L20 9M15 16l2.5 2.5L20 16"}]],getFontSizeUpButtom:[["path",{d:"M3.5 18 8 6.5 12.5 18M5 14.2h6"}],["path",{d:"M17.5 14V6.5M14.5 9.5 17.5 6.5l3 3"}]],getFontSizeDownButtom:[["path",{d:"M3.5 18 8 6.5 12.5 18M5 14.2h6"}],["path",{d:"M17.5 6.5V14M14.5 11l3 3 3-3"}]],getQuickTableButtom:[["rect",{x:"3.5",y:"4.5",width:"12.5",height:"12.5",rx:"2"}],["path",{d:"M3.5 10.5h12.5M9.75 4.5v12.5"}],["path",{d:"M18.5 14.5v6M15.5 17.5h6"}]],getTablestylesButtom:[["path",{d:"M4 6.5A2 2 0 0 1 6 4.5h10a2 2 0 0 1 2 2V11H4z",fill:"#000","fill-opacity":"0.22"}],["path",{d:"M4 11v6.5a2 2 0 0 0 2 2h4.5M10.5 11v8.5M4 15h6.5"}],["path",{d:"m14.5 19.5 5.5-5.5-2-2-5.5 5.5-.5 2.5z"}]],getBatchImgQualityButtom:[["rect",{x:"3.5",y:"5",width:"13.5",height:"11",rx:"2"}],["circle",{cx:"7.5",cy:"9",r:"1",fill:"#000",stroke:"none"}],["path",{d:"m4.5 14.5 3.5-3.2 2.5 2.2 2-1.8 3.5 2.8"}],["path",{d:"M19.5 13v7M17 17.5l2.5 2.5 2.5-2.5"}]],getInsertCheckboxButtom:[["rect",{x:"4.5",y:"4.5",width:"15",height:"15",rx:"2.5"}],["path",{d:"m8.5 12.2 2.4 2.4 4.8-5.2"}]],pageImageBackgroundButtom:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14.5h10V20H7z"}]],getMinutaWatermarkButton:[["path",{d:"M12 3.2C12 3.2 5.8 10.1 5.8 14.5a6.2 6.2 0 0 0 12.4 0C18.2 10.1 12 3.2 12 3.2z"}],["path",{d:"M9.4 14.8a2.7 2.7 0 0 0 2.6 2.6"}]],getPlataformAIButtom:[["path",{d:"M12 3.5 13.8 9.2 19.5 11 13.8 12.8 12 18.5 10.2 12.8 4.5 11 10.2 9.2z"}],["path",{d:"M18.5 4.5v2.5M17.25 5.75h2.5"}]],importDocButtom:[["path",{d:"M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z"}],["path",{d:"M14 4v5h5"}],["path",{d:"M12 16v-5m-2.5 2.5L12 11l2.5 2.5"}]],getLinkLegisButtom:[["path",{d:"M12 4v16M6 20h12M5 8h14"}],["path",{d:"m7 8-2.5 5.5a2.8 2.8 0 0 0 5 0zM17 8l-2.5 5.5a2.8 2.8 0 0 0 5 0z"}]],getCitacaoDocumentoButtom:[["path",{d:"M6 4h7.5L18 8.5V19a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 19V5.5A1.5 1.5 0 0 1 6 4z"}],["path",{d:"M13.5 4v4.5H18"}],["path",{d:"M8 14.5h5.5M11.5 12l2.5 2.5-2.5 2.5"}]],getNotaRodapeButtom:[["path",{d:"M5 5.5h14M5 9.5h10M4 14h16"}],["path",{d:"M5.5 19.5v-3.5l-1 .8"}],["path",{d:"M9 18h10"}]],getRefInternaButtom:[["path",{d:"M6.5 4.5h11a1 1 0 0 1 1 1v14.5l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1z"}],["path",{d:"M9.5 9.5h5"}]],getSumarioButtom:[["circle",{cx:"5",cy:"6.5",r:"1.1",fill:"#000",stroke:"none"}],["path",{d:"M8.5 6.5h11"}],["circle",{cx:"7.5",cy:"11.5",r:"1",fill:"#000",stroke:"none"}],["path",{d:"M11 11.5h8.5"}],["circle",{cx:"7.5",cy:"16",r:"1",fill:"#000",stroke:"none"}],["path",{d:"M11 16h8.5"}],["circle",{cx:"5",cy:"20",r:"1.1",fill:"#000",stroke:"none"}],["path",{d:"M8.5 20h7"}]],getDadosProcessoButtom:[["path",{d:"M3.5 7.5A1.5 1.5 0 0 1 5 6h4.2l1.8 2H19a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z"}],["path",{d:"M7.5 12.5h9M7.5 15.8h6"}]],getTinyUrlButtom:[["path",{d:"M9.5 14.5 14.5 9.5"}],["path",{d:"M10.5 7.5 12.6 5.4a3.3 3.3 0 1 1 4.7 4.7L15.2 12.2"}],["path",{d:"m13.5 16.5-2.1 2.1a3.3 3.3 0 1 1-4.7-4.7l2.1-2.1"}]],getQrCodeButtom:[["rect",{x:"4.5",y:"4.5",width:"5.5",height:"5.5",rx:"1"}],["rect",{x:"14",y:"4.5",width:"5.5",height:"5.5",rx:"1"}],["rect",{x:"4.5",y:"14",width:"5.5",height:"5.5",rx:"1"}],["path",{d:"M14 14h2v2h-2zM18 14h1.5M14 18.5h5.5M18 16.5v2"}]],getPageBreakButtom:[["path",{d:"M6 8.5V4.5h12v4M6 15.5v4h12v-4"}],["path",{d:"M3.5 12h3.5M10.25 12h3.5M17 12h3.5"}]],getSessionBreakButtom:[["path",{d:"M6 7.5V4.5h12v3M6 16.5v3h12v-3"}],["path",{d:"M4 10.7h16M4 13.3h16"}]],getLatexButtom:[["path",{d:"M17.5 6H7l5.5 6L7 18h10.5"}]],getProcessoPublicoButton:[["circle",{cx:"12",cy:"12",r:"8"}],["path",{d:"M4.5 9.5h15M4.5 14.5h15M12 4a11 11 0 0 1 0 16M12 4a11 11 0 0 0 0 16"}]],getLinkSeiLoteButtom:[["path",{d:"m14.5 4.5 5 5-9.5 9.5H5v-5z"}],["path",{d:"m12 7 5 5"}],["path",{d:"M5 4.5v3M3.5 6h3"}]],getMarkSigiloButton:[["rect",{x:"5",y:"10.5",width:"14",height:"9.5",rx:"2"}],["path",{d:"M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"}],["circle",{cx:"12",cy:"15.2",r:"1",fill:"#000",stroke:"none"}]],getBoxSigiloButton:[["path",{d:"M12 3.5 5 6.5v5.5c0 4.5 3 7.5 7 8.8 4-1.3 7-4.3 7-8.8V6.5z"}],["path",{d:"m9.5 12.2 1.8 1.8 3.5-3.8"}]],getReviewButton:[["path",{d:"M11 4.5H6.5A1.5 1.5 0 0 0 5 6v12.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"}],["path",{d:"M17.5 4.5a2 2 0 0 1 2.8 2.8l-7.5 7.5-3.3.8.8-3.3z"}]],getCtrReviewButton:[["path",{d:"M5 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.5L5 19.5z"}],["path",{d:"m9 10.5 2 2 4-4"}]],getDitadoButton:[["rect",{x:"9",y:"4",width:"6",height:"10",rx:"3"}],["path",{d:"M6 11a6 6 0 0 0 12 0M12 17v3.5M9 20.5h6"}]],getCtrDitadoButton:[["path",{d:"M4.5 7.5h15M4.5 12h15M4.5 16.5h15"}],["circle",{cx:"9",cy:"7.5",r:"2",fill:"#000"}],["circle",{cx:"15",cy:"12",r:"2",fill:"#000"}],["circle",{cx:"10.5",cy:"16.5",r:"2",fill:"#000"}]],getLegisButtom:[["path",{d:"M5 6.5h14M9 6.5V19M15 6.5V17a2 2 0 0 0 2 2h1"}]],helpLegisButtom:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M9.8 9.2a2.4 2.4 0 0 1 4.4 1.2c0 1.4-2.2 1.8-2.2 3.1"}],["circle",{cx:"12",cy:"16.7",r:"0.9",fill:"#000",stroke:"none"}]],getNewStyleButton:[["path",{d:"M12 4a8 8 0 1 0 0 16h1.2a2.2 2.2 0 0 0 1.6-3.7 1.8 1.8 0 0 1 1.3-3h1.4A2.5 2.5 0 0 0 20 10.8 7.5 7.5 0 0 0 12 4z"}],["circle",{cx:"8.5",cy:"10",r:"1",fill:"#000",stroke:"none"}],["circle",{cx:"11.5",cy:"7.8",r:"1",fill:"#000",stroke:"none"}],["circle",{cx:"15",cy:"9.5",r:"1",fill:"#000",stroke:"none"}]],getPaperViewButtom:[["rect",{x:"4.5",y:"3.5",width:"12",height:"15",rx:"1.5"}],["path",{d:"M7.5 8h6M7.5 11h6M7.5 14h3.5"}],["path",{d:"M19.5 6.5v12a2 2 0 0 1-2 2h-10"}]]},mr=[{seletor:'button[data-cke-tooltip-text*="Cor da fonte" i], button[data-cke-tooltip-text*="Cor do texto" i], button[data-cke-tooltip-text*="Cor de fonte" i], button[aria-label*="Cor da fonte" i], button[aria-label*="Cor do texto" i], button[data-cke-tooltip-text*="Font Color" i]',formas:[["path",{d:"M6.5 14.5 12 4 17.5 14.5M8.4 11.2h7.2","stroke-width":"2"}],["rect",{x:"4",y:"17.6",width:"16",height:"3",rx:"0.8",fill:"#000",stroke:"none"}]]},{seletor:'button[data-cke-tooltip-text*="Cor de fundo" i], button[data-cke-tooltip-text*="Cor do fundo" i], button[data-cke-tooltip-text*="plano de fundo" i], button[data-cke-tooltip-text*="Realce" i], button[aria-label*="Cor de fundo" i], button[aria-label*="plano de fundo" i], button[data-cke-tooltip-text*="Font Background" i]',formas:[["path",{d:"m14.2 3.8 5.2 5.2-7.6 7.6-5.2-5.2z"}],["path",{d:"m6.6 11.4-2.5 5 2.5 2.5 5-2.5"}],["rect",{x:"4",y:"19",width:"16",height:"2.4",rx:"0.7",fill:"#000",stroke:"none"}]]},{seletor:'button[data-cke-tooltip-text*="Salvar" i], button[aria-label*="Salvar" i]',formas:[["path",{d:"M5 5.5A1.5 1.5 0 0 1 6.5 4h9.4a1.5 1.5 0 0 1 1.06.44l1.6 1.6A1.5 1.5 0 0 1 19 7.1V18.5A1.5 1.5 0 0 1 17.5 20h-11A1.5 1.5 0 0 1 5 18.5z"}],["path",{d:"M8 4v4.5h6.5V4"}],["rect",{x:"8",y:"13.5",width:"8",height:"6.5",rx:"0.6"}]]}];function vr(o=8,a=6.4,r=8.6){let e=[],t=Math.PI*2/o,n=i=>Number(i.toFixed(2));for(let i=0;i<o;i++){let s=i*t-Math.PI/2;for(let[d,u]of[[a,-.32],[r,-.2],[r,.2],[a,.32]]){let m=s+u*t*1.2;e.push(`${n(12+d*Math.cos(m))} ${n(12+d*Math.sin(m))}`)}}return[["path",{d:`M${e.join("L")}z`}],["circle",{cx:"12",cy:"12",r:"2.7"}]]}var po={engrenagem:vr(),livro:[["path",{d:"M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"}],["path",{d:"M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"}],["path",{d:"M9 7.5h6"}]],lista:[["path",{d:"M9.5 6.5H20M9.5 12H20M9.5 17.5H20"}],["circle",{cx:"4.8",cy:"6.5",r:"1",fill:"currentColor"}],["circle",{cx:"4.8",cy:"12",r:"1",fill:"currentColor"}],["circle",{cx:"4.8",cy:"17.5",r:"1",fill:"currentColor"}]],pessoas:[["circle",{cx:"9",cy:"8.2",r:"3.2"}],["path",{d:"M3.2 19.2a5.8 5.8 0 0 1 11.6 0"}],["circle",{cx:"17.2",cy:"9",r:"2.4"}],["path",{d:"M16.4 13.6a4.7 4.7 0 0 1 4.6 4.2"}]],pastaMais:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}],["path",{d:"M12 11v5M9.5 13.5h5"}]],escudoCheck:[["path",{d:"M12 3 5 6v5.5c0 4.4 3 7.9 7 9.5 4-1.6 7-5.1 7-9.5V6z"}],["path",{d:"m9.2 12 2 2 3.6-3.8"}]],escudo:[["path",{d:"M12 3 5 6v5.5c0 4.4 3 7.9 7 9.5 4-1.6 7-5.1 7-9.5V6z"}]],bandeira:[["path",{d:"M5.5 21V4.2"}],["path",{d:"M5.5 4.8c2.4-1.2 4.6-1.2 7 0s4.6 1.2 7 0v8.6c-2.4 1.2-4.6 1.2-7 0s-4.6-1.2-7 0"}]],pausa:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M10 9v6M14 9v6"}]],retorno:[["path",{d:"M4 9h13l-3-3M20 15H7l3 3"}]],codigo:[["path",{d:"m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.2 6.5l-2.4 11"}]],megafone:[["path",{d:"M4 10v4a1 1 0 0 0 1 1h2.5l6 4V5l-6 4H5a1 1 0 0 0-1 1z"}],["path",{d:"M17.2 9.4a3.6 3.6 0 0 1 0 5.2"}]],acessibilidade:[["circle",{cx:"12",cy:"5",r:"1.8"}],["path",{d:"M5 8.5l7 1.6 7-1.6M12 10.2V15m0 0-3 6m3-6 3 6"}]],enviar:[["path",{d:"M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"}]],pessoaMais:[["circle",{cx:"9.5",cy:"8",r:"3.4"}],["path",{d:"M3.5 19.5a6 6 0 0 1 12 0"}],["path",{d:"M19 8v6M16 11h6"}]],blocoMais:[["path",{d:"M12 3 3.5 7.5 12 12l8.5-4.5z"}],["path",{d:"M3.5 12 12 16.5l3.5-1.9"}],["path",{d:"M19 15v6M16 18h6"}]],documentoMais:[["path",{d:"M6 3.5h8.5L19 8v12.5H6z"}],["path",{d:"M14.5 3.5V8H19"}],["path",{d:"M12.5 11.5v5M10 14h5"}]],etiquetaMais:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l7.3 7.3"}],["circle",{cx:"8",cy:"8",r:"1.4",fill:"currentColor"}],["path",{d:"M18.5 15.5v6M15.5 18.5h6"}]],etiquetaMenos:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l7.3 7.3"}],["circle",{cx:"8",cy:"8",r:"1.4",fill:"currentColor"}],["path",{d:"M15.5 18.5h6"}]],concluir:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"m8.4 12.3 2.4 2.4 4.8-5.1"}]],chave:[["circle",{cx:"8",cy:"15.5",r:"4"}],["path",{d:"m10.8 12.7 9.2-9.2M17 6.5l3 3M14.5 9l2 2"}]],robo:[["rect",{x:"4.5",y:"8",width:"15",height:"10.5",rx:"3.2"}],["path",{d:"M12 4.3V8"}],["circle",{cx:"12",cy:"3.6",r:"1",fill:"currentColor"}],["circle",{cx:"9",cy:"13",r:"1.1",fill:"currentColor"}],["circle",{cx:"15",cy:"13",r:"1.1",fill:"currentColor"}],["path",{d:"M2.8 12v2M21.2 12v2"}]],fluxo:[["rect",{x:"3.5",y:"3.8",width:"7",height:"5.2",rx:"1.4"}],["rect",{x:"13.5",y:"15",width:"7",height:"5.2",rx:"1.4"}],["path",{d:"M7 9v3.5h10V15"}]],seta:[["path",{d:"M9 6l6 6-6 6"}]],assinar:[["path",{d:"M16.5 3.2l4.3 4.3L10.2 18.1l-4.7 1 1-4.7z"}],["path",{d:"m14.2 5.5 4.3 4.3"}],["path",{d:"M2.8 21.3c1.6-1.5 2.7-1.5 3.3 0s1.7 1.3 2.7-.4 2.3-1.3 3.3.2"}]],documentoLupa:[["path",{d:"M6 3.5h8.5L19 8v4.5"}],["path",{d:"M14.5 3.5V8H19"}],["path",{d:"M6 3.5v17h5.5"}],["circle",{cx:"15.4",cy:"16.4",r:"3.2"}],["path",{d:"m17.8 18.8 3 3"}]],documentoLapis:[["path",{d:"M6 3.5h8.5L19 8v3.5"}],["path",{d:"M14.5 3.5V8H19"}],["path",{d:"M6 3.5v17h6"}],["path",{d:"M9 10.5h4M9 14h2.5"}],["path",{d:"M17.9 12.6a1.6 1.6 0 0 1 2.3 2.3l-6.7 6.7-3 .8.8-3z"}]],certidao:[["path",{d:"M6 3.5h8.5L19 8v5.5"}],["path",{d:"M14.5 3.5V8H19"}],["path",{d:"M6 3.5v17h6"}],["circle",{cx:"16.2",cy:"16.6",r:"3.1"}],["path",{d:"m14.9 19.1-.9 2.4 2.2-1.1 2.2 1.1-.9-2.4"}]],desativar:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"m5.7 5.7 12.6 12.6"}]],paginaAnterior:[["path",{d:"m15 6-6 6 6 6"}]],paginaPrimeira:[["path",{d:"m17 6-6 6 6 6M9 6v12"}]],paginaUltima:[["path",{d:"m7 6 6 6-6 6M15 6v12"}]],polegar:[["path",{d:"M3.5 10.5h3.2v9.5H3.5z"}],["path",{d:"M6.7 10.5 10.8 3.6c1.4 0 2.4 1.2 2.1 2.6L12.2 9.5H18a2 2 0 0 1 1.9 2.5l-1.6 6.3a2 2 0 0 1-1.9 1.5H6.7"}]],selo:[["circle",{cx:"12",cy:"9",r:"5.2"}],["path",{d:"m9 13.6-1.3 7 4.3-2.3 4.3 2.3-1.3-7"}],["path",{d:"m10.2 9 1.3 1.3 2.4-2.6"}]],documentoX:[["path",{d:"M6 3.5h8.5L19 8v12.5H6z"}],["path",{d:"M14.5 3.5V8H19"}],["path",{d:"m10 12.5 5 5M15 12.5l-5 5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2.2"}],["path",{d:"m4 7.8 8 5.8 8-5.8"}]],pdf:[["path",{d:"M6 3.5h8.5L19 8v12.5H6z"}],["path",{d:"M14.5 3.5V8H19"}],["path",{d:"M9 16.5h1.6a1.3 1.3 0 0 0 0-2.6H9v4M13.5 18v-4h1a2 2 0 0 1 0 4z"}]],gerarPdf:[["path",{d:"M6 3.5h8.5L19 8v12.5H6z"}],["path",{d:"M14.5 3.5V8H19"}],["path",{d:"M12.5 11.5V17m0 0-2-2m2 2 2-2"}]],imprimir:[["path",{d:"M7 8.5V3.5h10v5"}],["rect",{x:"3.5",y:"8.5",width:"17",height:"8",rx:"2"}],["path",{d:"M7 14h10v6.5H7z"}]],comentario:[["path",{d:"M4 5.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6.5L7 20.5v-4H6a2 2 0 0 1-2-2z"}]],duplicar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],ordenarLista:[["path",{d:"M4 6.5h16M4 12h10M4 17.5h6"}]]};var k=(o,a)=>({src:`menu/${o}.svg`,icone:a,contexto:"menu"}),R=(o,a)=>({src:`${o}.svg`,icone:a,contexto:"topo"}),O=(o,a,r={})=>({src:`svg/${o}.svg`,icone:a,contexto:"tabela",...r}),co=(o,a,r={})=>({src:`${o}.svg`,icone:a,contexto:"barra",...r}),K=[k("acompanhamento_especial","olho"),k("administracao","engrenagem"),k("base_conhecimento","livro"),k("blocos","camadas"),k("contatos","pessoas"),k("controle_prazo","relogio"),k("controle_processos","lista"),k("favoritos","estrela"),k("grupos","pessoas"),k("iniciar_processo","pastaMais"),k("inspecao_administrativa","escudoCheck"),k("marcadores","etiqueta"),k("painel_controle","painel"),k("pesquisa","busca"),k("pontos_controle","bandeira"),k("processos_sobrestados","pausa"),k("reabertura_programada","historico"),k("relatorios","planilha"),k("retorno_programado","retorno"),k("texto_padrao","documento"),k("infra","codigo"),R("menu_pontos_topo","menu"),R("pesquisa_rapida","busca"),R("controle_processos_barra","lista"),R("painel_controle_barra","painel"),R("novidades","megafone"),R("acessibilidade_topo","acessibilidade"),R("configuracao","engrenagem"),R("usuario_topo","pessoa"),R("sair","saida"),co("ferramentas_pdf","pdf",{daExtensao:!0,proprio:!0}),co("acao_lote","camadas",{daExtensao:!0,proprio:!0}),co("doc_lote","documentos",{daExtensao:!0,proprio:!0}),co("compare_doc","comparar",{daExtensao:!0,proprio:!0}),{src:"spro-historico",icone:"historico",contexto:"barra",proprio:!0},{src:"#iconDocCertidao",seletor:"a#iconDocCertidao > img",icone:"certidao",contexto:"barra",proprio:!0},O("consultar","olho"),O("pre_visualizar","olho"),O("alterar","lapis"),O("desativar","desativar"),O("excluir","lixeira",{tom:"perigo"}),O("clonar","duplicar"),O("valores","lista"),O("historico","historico"),O("check","check"),O("federacao","mapa"),O("paginacao_anterior","paginaAnterior"),O("paginacao_proxima","seta"),O("paginacao_primeira","paginaPrimeira"),O("paginacao_ultima","paginaUltima")],W=[{id:"seiProAgenteMenu",icone:"robo"},{id:"pesquisaLinkPermanentePro",icone:"link"},{id:"historicoProcessosPro",icone:"historico"},{id:"ferramentasPdfPro",icone:"pdf"},{id:"processosLotePro",icone:"camadas"}];var fr={documentos:[["path",{d:"M8 3.5h6.5l4 4V17a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 17V5A1.5 1.5 0 0 1 8 3.5z"}],["path",{d:"M4 7v12.5A1.5 1.5 0 0 0 5.5 21H15"}],["path",{d:"M12.5 9v5M10 11.5h5"}]],comparar:[["rect",{x:"3",y:"4",width:"7.5",height:"16",rx:"1.5"}],["rect",{x:"13.5",y:"4",width:"7.5",height:"16",rx:"1.5"}],["path",{d:"M5.5 9h2.5M5.5 12.5h2.5M16 9h2.5M16 12.5h2.5"}]]},br={...Q,...po,...fr},hr={azul:"#2f6fde",indigo:"#5160d6",roxo:"#7d58d8",rosa:"#cf4685",vermelho:"#d6403a",laranja:"#de6a1c",ambar:"#c98a0a",verde:"#21985a",teal:"#0f9585",ciano:"#1590ad",cinza:"#687482",grafite:"#4a5563"},gr={olho:"azul",engrenagem:"grafite",livro:"indigo",camadas:"roxo",pessoas:"teal",pessoa:"teal",relogio:"laranja",lista:"azul",estrela:"ambar",pastaMais:"verde",escudoCheck:"verde",etiqueta:"rosa",painel:"indigo",busca:"ciano",bandeira:"vermelho",pausa:"cinza",historico:"indigo",planilha:"verde",retorno:"laranja",documento:"azul",codigo:"grafite",menu:"grafite",megafone:"rosa",acessibilidade:"azul",saida:"vermelho",lapis:"ambar",desativar:"cinza",lixeira:"vermelho",duplicar:"roxo",check:"verde",mapa:"teal",paginaAnterior:"cinza",seta:"cinza",paginaPrimeira:"cinza",paginaUltima:"cinza",robo:"roxo",link:"ciano",pdf:"vermelho",documentos:"verde",comparar:"ciano",certidao:"verde"};function ta(o,a){let r=br[o];if(!r)throw new Error(`\xCDcone desconhecido: ${o}`);let e=r.map(([t,n])=>{let i=Object.entries(n).map(([s,d])=>s==="fill"&&d==="currentColor"?`fill="${a}"`:`${s}="${d}"`).join(" ");return`<${t} ${i}/>`}).join("");return`<g transform="translate(12 12) scale(.66) translate(-12 -12)" fill="none" stroke="${a}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${e}</g>`}var xr=o=>`width="${o}" height="${o}"`;function lo(o,a=24){let r=hr[gr[o]??"azul"];return`<svg xmlns="http://www.w3.org/2000/svg" ${xr(a)} viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="5.5" fill="${r}"/><rect x="1" y="1" width="22" height="11" rx="5.5" fill="#fff" fill-opacity=".1"/>${ta(o,"#fff")}</svg>`}function Mr(o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><mask id="m"><rect width="24" height="24" fill="#fff"/>${ta(o,"#000")}</mask></defs><rect x="1" y="1" width="22" height="22" rx="5.5" fill="#000" mask="url(#m)"/></svg>`}var Mo=o=>`url("data:image/svg+xml,${encodeURIComponent(o).replace(/'/g,"%27").replace(/"/g,"%22")}")`,Ar='url("data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7")',ra={menu:"#infraMenu",topo:"#divInfraBarraSistemaPadrao",barra:":is(div.barraBotoesSEI, #divArvoreAcoes)",tabela:"table"},Y=o=>o.seletor?`:root[data-spro-tema-ativo] ${ra[o.contexto]} ${o.seletor}`:`:root[data-spro-tema-ativo] ${ra[o.contexto]} img${o.daExtensao?'[src^="chrome-extension"]':""}[src*="${o.src}"]`,kr={menu:24,topo:24,barra:40,tabela:24};function ea(o=K){let a=[],r=o.filter(n=>n.contexto!=="topo"),e=o.filter(n=>n.contexto==="topo");if(r.length){a.push(`${r.map(Y).join(`,
`)} {
  box-sizing: border-box;
  padding: 0 !important;
  background: none !important;
  -webkit-mask: none;
}`);for(let n of["menu","tabela"]){let i=r.filter(s=>s.contexto===n);i.length&&a.push(`${i.map(Y).join(`,
`)} {
  width: 24px;
  height: 24px;
}`)}for(let n of r)a.push(`${Y(n)} {
  content: ${Mo(lo(n.icone,kr[n.contexto]))};
}`)}if(e.length){a.push(`${e.map(Y).join(`,
`)} {
  content: ${Ar};
  box-sizing: border-box;
  width: 24px;
  height: 24px;
  padding: 0;
  background-color: currentColor;
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
}`);for(let n of e)a.push(`${Y(n)} {
  -webkit-mask-image: ${Mo(Mr(n.icone))};
}`)}let t=":root[data-spro-tema-ativo] #infraMenu a.newLinksMenuPro > svg.iconMenuPro";a.push(`${t} {
  box-sizing: border-box;
  flex: none;
  width: 24px !important;
  height: 24px !important;
  margin: 0 5px 0 6px !important;
  background: center / contain no-repeat;
}`,`${t} > * {
  display: none;
}`);for(let n of W)a.push(`:root[data-spro-tema-ativo] #infraMenu a#${n.id} > svg.iconMenuPro {
  background-image: ${Mo(lo(n.icone))};
}`);return a.join(`
`)}var V=o=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${o}</svg>`,na={alvo:V('<circle cx="12" cy="12" r="10" fill="#e5484d"/><circle cx="12" cy="12" r="6.8" fill="#fff"/><circle cx="12" cy="12" r="3.9" fill="#e5484d"/><circle cx="12" cy="12" r="1.4" fill="#fff"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4" stroke="#9f2a2e" stroke-width="1.6" stroke-linecap="round"/>'),pdf:V('<path d="M5 3.5A1.5 1.5 0 0 1 6.5 2H14l5 5v13.5A1.5 1.5 0 0 1 17.5 22h-11A1.5 1.5 0 0 1 5 20.5z" fill="#f4f4f5"/><path d="M14 2l5 5h-3.5A1.5 1.5 0 0 1 14 5.5z" fill="#c9ccd1"/><rect x="2.5" y="11.5" width="14" height="7" rx="1.8" fill="#e5484d"/><path d="M5 17v-4h1.6a1.2 1.2 0 0 1 0 2.4H5M9 17v-4h1a2 2 0 0 1 0 4zM13.8 13H12.5v4" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>'),camadas:V('<path d="M12 12.8 21.5 17.5 12 22.2 2.5 17.5z" fill="#6d3fd1"/><path d="M12 8.4 21.5 13.1 12 17.8 2.5 13.1z" fill="#8f67ea"/><path d="M12 2 21.5 6.7 12 11.4 2.5 6.7z" fill="#c4b0f7"/><path d="M12 4.9v3.7M10.2 6.8h3.6" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>'),documentos:V('<path d="M3.5 5.5A1.5 1.5 0 0 1 5 4h7l3.5 3.5V19A1.5 1.5 0 0 1 14 20.5H5A1.5 1.5 0 0 1 3.5 19z" fill="#2f9e5b"/><path d="M8.5 7.5A1.5 1.5 0 0 1 10 6h7l3.5 3.5V21A1.5 1.5 0 0 1 19 22.5h-9A1.5 1.5 0 0 1 8.5 21z" transform="translate(0 -1)" fill="#5fd38d"/><path d="M14.5 10.2v6.6M11.2 13.5h6.6" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>'),comparar:V('<rect x="2" y="4" width="10" height="16" rx="2" fill="#0e8fb0"/><rect x="12" y="4" width="10" height="16" rx="2" fill="#5fd0ea"/><path d="M5 9h4M5 12h4M5 15h4" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><path d="M15 9h4M15 12h4M15 15h2.5" stroke="#0e6f88" stroke-width="1.4" stroke-linecap="round"/>'),historico:V('<circle cx="12" cy="12" r="7.6" fill="#dbeafe"/><path d="M6.67 5.64A8.3 8.3 0 1 1 3.88 10.27" fill="none" stroke="#3b82f6" stroke-width="2.3" stroke-linecap="round"/><path d="M12 7.6v4.6l3.2 1.9" fill="none" stroke="#1d4ed8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.96 7.6 5.45 4.18 7.89 7.1z" fill="#1d4ed8" stroke="#1d4ed8" stroke-width="0.8" stroke-linejoin="round"/>'),certidao:V('<path d="M4.5 3.5A1.5 1.5 0 0 1 6 2h9l4.5 4.5V20A1.5 1.5 0 0 1 18 21.5H6A1.5 1.5 0 0 1 4.5 20z" fill="#f4f4f5"/><path d="M15 2l4.5 4.5H16.5A1.5 1.5 0 0 1 15 5z" fill="#c9ccd1"/><path d="M8 8.5h5M8 11.5h8" stroke="#9aa1ab" stroke-width="1.4" stroke-linecap="round"/><path d="m14.2 16.5-1 5 2.3-1.3 2.3 1.3-1-5z" fill="#1f8a4c"/><circle cx="15.5" cy="15" r="3.4" fill="#2fb464"/><path d="m14 15 1 1 2-2.2" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>')};var Er={...Q,...po},yr={menu:"0",topo:"0",barra:"7px",tabela:"2px"},Sr={topo:`width: 24px;
  height: 24px;
  `,tabela:`width: 24px;
  height: 24px;
  `},Ir={menu:"currentColor",topo:"currentColor",barra:"currentColor !important",tabela:"currentColor"},ia={menu:"#infraMenu",topo:"#divInfraBarraSistemaPadrao",barra:":is(div.barraBotoesSEI, #divArvoreAcoes)",tabela:"table"},wr={tabela:`
  color: var(--spro-suave);`};function Z(o,a=0,r=1.8){let e=Er[o]??Or[o];if(!e)throw new Error(`\xCDcone desconhecido: ${o}`);return so(e,a,r)}var Cr={barra:.62},Ao=o=>`url("data:image/svg+xml,${encodeURIComponent(o).replace(/'/g,"%27").replace(/"/g,"%22")}")`,Tr='url("data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7")',uo=o=>o.seletor?`:root[data-spro-tema-ativo] ${ia[o.contexto]} ${o.seletor}`:`:root[data-spro-tema-ativo] ${ia[o.contexto]} img${o.daExtensao?'[src^="chrome-extension"]':""}[src*="${o.src}"]`,Or={megafoneDuo:[["path",{d:"M3.5 10.5v3a1 1 0 0 0 1 1H7l7.5 4.5V5L7 9.5H4.5a1 1 0 0 0-1 1z"}],["path",{d:"M7.5 14.5l1.2 4.6a1 1 0 0 0 1 .7h1.2"}],["path",{d:"M18 9.3c1.3.6 2.2 1.6 2.2 2.7s-.9 2.1-2.2 2.7"}]],painelDuo:[["rect",{x:"3.5",y:"3.5",width:"7",height:"8",rx:"1.6"}],["rect",{x:"13.5",y:"3.5",width:"7",height:"5",rx:"1.6"}],["rect",{x:"13.5",y:"11.5",width:"7",height:"9",rx:"1.6"}],["rect",{x:"3.5",y:"14.5",width:"7",height:"6",rx:"1.6"}]],graficoDuo:[["path",{d:"M4 20.5h16"}],["rect",{x:"5.5",y:"11",width:"3.2",height:"6.5",rx:"1"}],["rect",{x:"10.4",y:"5.5",width:"3.2",height:"12",rx:"1"}],["rect",{x:"15.3",y:"13.5",width:"3.2",height:"4",rx:"1"}]]};function sa(o=K,a={}){let r=[],e=o.filter(t=>t.proprio);if(e.length>0){r.push(`${e.map(uo).join(`,
`)} {
  box-sizing: border-box;
  padding: 0;
  background: none !important;
}`);for(let t of e){let n=na[t.icone];if(!n)throw new Error(`\xCDcone pr\xF3prio desconhecido: ${t.icone}`);r.push(`${uo(t)} {
  content: ${Ao(n)};
}`)}}for(let t of["menu","topo","barra","tabela"]){let n=o.filter(i=>i.contexto===t&&!i.proprio);n.length!==0&&r.push(`${n.map(uo).join(`,
`)} {
  content: ${Tr};
  box-sizing: border-box;
  ${Sr[t]??""}padding: ${yr[t]};
  background-color: ${Ir[t]};
  background-clip: content-box;${wr[t]??""}
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
  -webkit-mask-origin: content-box;
  -webkit-mask-clip: content-box;
}`)}for(let t of o.filter(n=>!n.proprio))r.push(`${uo(t)} {
  -webkit-mask-image: ${Ao(Z(a.trocar?.[t.icone]??t.icone,a.preenchido??Cr[t.contexto]??0,a.traco))};${t.tom?`
  color: var(--${t.tom==="perigo"?"spro-perigo":`spro-tom-${t.tom}`});`:""}
}`);return r.join(`
`)}function da(o=W,a={}){let r=":root[data-spro-tema-ativo] #infraMenu a.newLinksMenuPro > svg.iconMenuPro",e=[`${r} {
  box-sizing: border-box;
  flex: none;
  margin: 0 5px 0 6px !important;
  background-color: currentColor;
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
}`,`${r} > * {
  display: none;
}`];for(let t of o)e.push(`:root[data-spro-tema-ativo] #infraMenu a#${t.id} > svg.iconMenuPro {
  -webkit-mask-image: ${Ao(Z(a.trocar?.[t.icone]??t.icone,a.preenchido??0,a.traco))};
}`);return e.join(`
`)}var F={preenchido:.3,traco:1.5,trocar:{megafone:"megafoneDuo",painel:"painelDuo",planilha:"graficoDuo",retorno:"calendario"}};function pa(o={}){return aa({prefixo:":root[data-spro-tema-ativo]",cor:"var(--spro-texto)",corLigado:"var(--spro-destaque)",preenchido:o.preenchido??0,traco:o.traco,nativos:!0})}function ca(o){return o==="originais"?"":o==="pastilhas"?ea():o==="duotom"?`${sa(K,F)}
${da(W,F)}
${pa(F)}`:`${sa()}
${da()}
${pa()}`}function _r(o,a,r){let e=o;if(typeof o=="string"){if(!o.trim())return null;try{e=JSON.parse(o)}catch{return null}}if(!Array.isArray(e)||e.length===0)return null;let t=e.find(i=>Array.isArray(i?.configGeral));if(!t)return null;let n=t.configGeral.find(i=>i?.name===a);if(n){if(n.value===r)return null;n.value=r}else t.configGeral.push({name:a,value:r});return JSON.stringify(e)}async function la(o,a,r=chrome.storage.sync){let e=await r.get("dataValues"),t=_r(e.dataValues,o,a);return t===null?!1:(await r.set({dataValues:t}),!0)}var Br="gradecontrole";async function ua(o){let a=B((await chrome.storage.sync.get(I))[I]);await chrome.storage.sync.set({[I]:o}),o.ativo&&!a.ativo&&await la(Br,!0)}var ma="data-spro-tema",va="data-spro-tema-ativo",ko="data-spro-tema-estilo";function fa(o,a,r,e){if(!a.ativo){Lr(o);return}let t=U(a,r),n=o.documentElement;if(!n)return;let i=o.querySelector(`style[${ko}]`);i||(i=o.createElement("style"),i.setAttribute(ko,""),qo(o,i));let s=Qo(a,t,e);i.textContent!==s&&(i.textContent=s),n.setAttribute(va,""),n.setAttribute(ma,t),n.style.colorScheme=t==="escuro"?"dark":"light"}function Lr(o){for(let r of o.querySelectorAll(`style[${ko}]`))r.remove();let a=o.documentElement;a&&(a.removeAttribute(va),a.removeAttribute(ma),a.style.removeProperty("color-scheme"),a.getAttribute("style")||a.removeAttribute("style"))}var ba="spro-barra-fixa-estilo",zr=`
#divComandos, #divBotoesControleProcessos { position: sticky; top: 0; z-index: 40; background-color: var(--spro-fundo, Canvas); }
`;function ha(o){let a=o.getElementById(ba);a||(a=o.createElement("style"),a.id=ba,a.textContent=zr,(o.head??o.documentElement).append(a));let r=a;return()=>r.remove()}function ga(o){try{let a=o.getItem(io);return a?B(a):null}catch{return null}}function xa(o,a){try{o.setItem(io,JSON.stringify(a))}catch{}}var oo="data-spro-dica",Pr="data-spro-dica-caixa",Rr=["#divInfraBarraSistemaPadrao","div.barraBotoesSEI","#divArvoreAcoes","#infraMenu","#divInfraAreaTelaE","#divArvore"],Aa=Rr.join(","),qr=`[${oo}],[title]`,Dr="[data-spro-dica-assinatura], [data-tip], [data-rotulo]",$r='img[id*="iconA"], img[id*="iconCD"], img[id*="iconNA"]',Nr="data-spro-dicas-arvore",Hr=250,Vr=o=>o.closest('[onmouseover*="infraTooltipMostrar"]')!==null||o.ownerDocument?.documentElement?.getAttribute("data-spro-actions")==="sim"&&o.closest("[data-spro-tip]")!==null;function Ma(o){return!!(o.closest(Dr)||o.ownerDocument?.documentElement?.hasAttribute(Nr)&&typeof o.matches=="function"&&o.matches($r))}var ka='#divInfraMenuSistema, #lnkInfraMenuSistema, #lnkInfraMenuSistemaMovel, [onclick*="MenuSistema"], [onclick*="MenuBootstrap"]';function Fr(o){if(!o||Ma(o))return null;let a=o.closest?.(qr)??null;return!a||a.closest(ka)||Ma(a)?null:a.closest(Aa)?a:null}function Ea(o){let a=o.defaultView,r=null,e,t=null,n=()=>{clearTimeout(e),r?.remove(),r=null},i=()=>{if(n(),!t)return;let{el:c,titulo:l,ancestrais:M}=t;t=null,c.removeAttribute(oo),c.hasAttribute("title")||c.setAttribute("title",l);for(let x of M)x.el.hasAttribute("title")||x.el.setAttribute("title",x.titulo)},s=c=>{let l=c.getAttribute("title")??"",M=[];for(let g=c.parentElement;g&&g.closest(Aa);g=g.parentElement)g.hasAttribute("title")&&!g.closest(ka)&&(M.push({el:g,titulo:g.getAttribute("title")??""}),g.removeAttribute("title"));t={el:c,titulo:l,ancestrais:M},c.removeAttribute("title");let x=l.trim();x&&!/^(input|textarea|select)$/i.test(c.tagName)&&c.setAttribute(oo,x)},d=c=>{let l=c.getAttribute(oo);if(!l||!o.body)return;n(),r=o.createElement("div"),r.setAttribute(Pr,""),r.setAttribute("role","tooltip"),r.textContent=l,o.body.appendChild(r);let M=c.getBoundingClientRect(),x=r.getBoundingClientRect(),g=a?.innerWidth??1200,b=Math.min(Math.max(8,M.left+M.width/2-x.width/2),Math.max(8,g-x.width-8)),f=M.bottom+8,v=f+x.height<(a?.innerHeight??800)-4;r.style.left=`${Math.round(b)}px`,r.style.top=`${Math.round(v?f:Math.max(4,M.top-x.height-8))}px`},u=c=>{let l=Fr(c.target);if(l){if(t?.el!==l){if(!l.hasAttribute("title"))return;i(),s(l)}Vr(l)||!l.hasAttribute(oo)||(clearTimeout(e),e=setTimeout(()=>d(l),Hr))}},m=c=>{if(!t)return;let l=c.relatedTarget;l&&t.el.contains(l)||i()};return o.addEventListener("mouseover",u,!0),o.addEventListener("mouseout",m,!0),o.addEventListener("mousedown",i,!0),o.addEventListener("scroll",n,!0),()=>{o.removeEventListener("mouseover",u,!0),o.removeEventListener("mouseout",m,!0),o.removeEventListener("mousedown",i,!0),o.removeEventListener("scroll",n,!0),i()}}var G="data-spro-adaptado",j="data-spro-original",yo="--spro-doc-texto",So="--spro-doc-fundo",Eo="data-spro-tema-doc",q="data-spro-ver-original",jr=400,ya="[style],[bgcolor],[color],font,td,th,table",Ur=new Set(["IMG","CANVAS","SVG","IFRAME","EMBED","OBJECT","VIDEO","SCRIPT","STYLE","LINK"]),Gr=`
@media screen {
:root[data-spro-tema="escuro"]:not([${j}]) [${G}~="t"] { color: var(${yo}) !important; }
:root[data-spro-tema="escuro"]:not([${j}]) [${G}~="f"] { background-color: var(${So}) !important; }
}
@media print { [${q}] { display: none !important; } }
:root[${j}] body { background: #fff; color: #000; }
[${q}] { position: fixed; bottom: 12px; left: 12px; z-index: 2147483000; padding: 4px 10px;
  font: 12px/1.4 var(--spro-fonte, system-ui, sans-serif); color: var(--spro-texto); background: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio, 8px); cursor: pointer; box-shadow: var(--spro-sombra-2); }
[${q}]:hover { background: var(--spro-destaque); color: var(--spro-destaque-texto); }
[${q}][aria-pressed="true"] { outline: 2px solid var(--spro-destaque); }
`;function Xr(o,a,r){let e=o.style;return e?.getPropertyValue?.(a)||(a==="background-color"?e?.getPropertyValue?.("background"):"")||""||o.getAttribute(r)||""}function Sa(o,a){let t=Xr(o,a==="texto"?"color":"background-color",a==="texto"?"color":"bgcolor");if(t)return t;if(a==="fundo"&&/^(TD|TH|TABLE)$/.test(o.tagName))try{return o.ownerDocument.defaultView?.getComputedStyle(o).backgroundColor??""}catch{return""}return""}function Jr(o,a){if(Ur.has(o.tagName.toUpperCase())||o.closest?.(`[${q}]`))return;let r="",e=()=>{a.has(o)||a.set(o,o.getAttribute("style"))},t=ho(Sa(o,"texto"),"texto");t&&(e(),o.style.setProperty(yo,t),r+="t");let n=ho(Sa(o,"fundo"),"fundo");n&&(e(),o.style.setProperty(So,n),r+="f"),r&&o.setAttribute(G,r)}function Qr(o){for(let a of[o,...o.querySelectorAll(`[${G}]`)]){if(!a.hasAttribute(G))continue;a.removeAttribute(G);let r=a.style;r.removeProperty(yo),r.removeProperty(So),a.getAttribute("style")||a.removeAttribute("style")}}function Ia(o){let a=globalThis;typeof a.requestIdleCallback=="function"?a.requestIdleCallback(o):setTimeout(o,0)}function wa(o,a={}){let r=(a.raizes??["body"]).flatMap(c=>[...o.querySelectorAll(c)]);if(r.length===0)return()=>{};if(!o.querySelector(`style[${Eo}]`)){let c=o.createElement("style");c.setAttribute(Eo,""),c.textContent=Gr,(o.head??o.documentElement).appendChild(c)}let e=new WeakSet,t=new Map,n=[],i=!1,s=!0,d=()=>{if(i=!1,!!s){for(let c of n.splice(0,jr))e.has(c)||(e.add(c),Jr(c,t));n.length>0&&(i=!0,Ia(d))}},u=c=>{if(c.nodeType===1){c.matches?.(ya)&&n.push(c);for(let l of c.querySelectorAll?.(ya)??[])n.push(l);!i&&n.length>0&&(i=!0,Ia(d))}};for(let c of r)u(c);let m=null;if(typeof MutationObserver=="function"){m=new MutationObserver(c=>{for(let l of c)if(l.type==="childList")for(let M of l.addedNodes)u(M);else l.type==="attributes"&&l.target.nodeType===1&&(e.delete(l.target),u(l.target))});for(let c of r)m.observe(c,{childList:!0,subtree:!0})}return a.botao&&Wr(o),()=>{s=!1,m?.disconnect(),n=[],Qr(o.documentElement);for(let[c,l]of t)l===null?c.removeAttribute("style"):c.setAttribute("style",l);t.clear();for(let c of o.querySelectorAll(`style[${Eo}], [${q}]`))c.remove();o.documentElement.removeAttribute(j)}}function Kr(o){let a=o.documentElement,r=!a.hasAttribute(j);return r?a.setAttribute(j,""):a.removeAttribute(j),o.querySelector(`[${q}]`)?.setAttribute("aria-pressed",String(r)),r}function Wr(o){if(o.querySelector(`[${q}]`)||!o.body)return;let a=o.createElement("button");a.type="button",a.setAttribute(q,""),a.setAttribute("aria-pressed","false"),a.title="Mostra o documento com as cores originais, como ser\xE1 assinado",a.textContent="Ver original",a.addEventListener("click",()=>Kr(o)),o.body.appendChild(a)}var Ca="seiSlim_editor",Ta="spro_editor_sincronia";function Oa(o,a){try{let r=a?"1":"0",e=o.getItem(Ta);if(e===r)return;o.setItem(Ta,r),a?o.setItem(Ca,"true"):e!==null&&o.removeItem(Ca)}catch{}}var Yr="#divInfraBarraSistemaPadraoD, #divInfraBarraSistemaD",Io="changeSlimPro",wo="spro-interruptor-estilo",Zr=`
div[data-ref="infraAcaoBarraSistema"] div.spro-chave { position: relative; display: inline-block; width: 40px; transform: scale(0.7); user-select: none; -webkit-user-select: none; }
div[data-ref="infraAcaoBarraSistema"] input.spro-chave-caixa { position: absolute; opacity: 0; pointer-events: none; }
div[data-ref="infraAcaoBarraSistema"] label.spro-chave-trilho { display: block; overflow: hidden; cursor: pointer; height: 21px; padding: 0; line-height: 21px; border: 2px solid #ffffff7a; border-radius: 21px; background-color: #E8E8E8; transition: background-color 0.3s ease-in; }
div[data-ref="infraAcaoBarraSistema"] label.spro-chave-trilho::before { content: ""; display: block; width: 21px; margin: 0; background: #FFFFFF; position: absolute; top: 0; bottom: 0; right: 17px; border: 2px solid #E3E3E3; border-radius: 21px; transition: all 0.3s ease-in 0s; }
div[data-ref="infraAcaoBarraSistema"] input.spro-chave-caixa:checked + label.spro-chave-trilho { background-color: #007FFF; }
div[data-ref="infraAcaoBarraSistema"] input.spro-chave-caixa:checked + label.spro-chave-trilho::before { right: 0; border-color: #007FFF; }
div[data-ref="infraAcaoBarraSistema"] input.spro-chave-caixa:focus-visible + label.spro-chave-trilho { outline: 2px solid #fff; outline-offset: 2px; }
div[data-ref="infraAcaoBarraSistema"] > i.spro-paleta { float: right; font-size: 16pt; cursor: pointer; color: #FFFFFF; background: none; border: 0; padding: 0; }
`;function ot(o){return o?"Desativar estilo avan\xE7ado":"Ativar estilo avan\xE7ado"}function _a(o,a){let r=null,e=!1,t=()=>{let i=o.getElementById(Io);if(!i)return;let s=a.ativo();i.checked=s;let d=ot(s);i.setAttribute("aria-label",d),i.closest("div.spro-chave")?.setAttribute("title",d)},n=()=>{if(e||r?.isConnected)return;let i=o.querySelector(Yr);if(!i)return;for(let l of o.querySelectorAll('div[data-ref="infraAcaoBarraSistema"]'))l.remove();if(!o.getElementById(wo)){let l=o.createElement("style");l.id=wo,l.textContent=Zr,(o.head??o.documentElement).append(l)}let s=o.createElement("input");s.type="checkbox",s.id=Io,s.name="infraAncoraSigla",s.className="spro-chave-caixa",s.tabIndex=0,s.addEventListener("change",()=>{a.alternar(),t()});let d=o.createElement("label");d.className="spro-chave-trilho",d.htmlFor=Io;let u=o.createElement("div");u.className="spro-chave",u.append(s,d);let m=o.createElement("i");m.className="fas fa-palette brancoColor spro-paleta",m.title="Personalizar a apar\xEAncia",m.setAttribute("role","button"),m.tabIndex=0,m.setAttribute("aria-label","Personalizar a apar\xEAncia"),m.addEventListener("click",()=>a.paleta()),m.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),a.paleta())});let c=o.createElement("div");c.setAttribute("data-ref","infraAcaoBarraSistema"),c.setAttribute("style","display: inline-block;float: right;margin:3px 10px 0 0"),c.append(u,m),i.append(c),r=c,t()};return o.readyState==="loading"?o.addEventListener("DOMContentLoaded",n,{once:!0}):n(),{sincronizar:t,parar(){e=!0,r?.remove(),o.getElementById(wo)?.remove()}}}var vo="spro_papel_largo",Oo="data-spro-papel-largo",at="spro-largura",rt="Largura total",tt="Largura de p\xE1gina",et="Usar toda a largura da visualiza\xE7\xE3o",nt="Voltar \xE0 largura de p\xE1gina",Ba="a.openNewTab";function _o(o){try{return o.getItem(vo)==="1"}catch{return!1}}function it(o,a){try{a?o.setItem(vo,"1"):o.removeItem(vo)}catch{}}function Bo(o,a){a?o.documentElement.setAttribute(Oo,""):o.documentElement.removeAttribute(Oo)}function Pa(o,a){Bo(o,_o(a));let r=o.defaultView,e=t=>{let n=t.key;(n===null||n===vo)&&Bo(o,_o(a))};return r?.addEventListener("storage",e),()=>{r?.removeEventListener("storage",e),o.documentElement.removeAttribute(Oo)}}var mo="spro-doc-acao",st="spro-doc-acoes",Co="data-spro-rotulo",La="data-spro-compacto",za="data-spro-sem-documento",To=16;function dt(o){let a=o.querySelector("iframe#ifrVisualizacao, iframe[name=ifrVisualizacao]");if(!a)return!0;try{let r=a.contentWindow?.location;return r?/[?&]acao=documento_visualizar\b/.test(r.search):!0}catch{return!0}}function pt(o){let a=/Baixar documento \(([^)]+)\)/i.exec(o);return a?`Baixar ${a[1]}`:/Google Docs/i.test(o)?"Google Docs":""}function Ra(o,a){let r=null,e=null,t=_o(a),n=()=>{r&&(r.textContent=t?tt:rt,r.setAttribute("aria-pressed",String(t)),r.title=t?nt:et)},i=()=>{let b=o.createElement("button");return b.type="button",b.className=`${at} ${mo}`,b.addEventListener("click",()=>{t=!t,it(a,t);for(let f of o.querySelectorAll("iframe"))try{f.contentDocument&&Bo(f.contentDocument,t)}catch{}n()}),b},s=new WeakSet,d=b=>{e&&(b?e.setAttribute(La,""):e.removeAttribute(La))},u=b=>{let f=b;return f?.scrollingElement?.scrollTop??f?.documentElement?.scrollTop??f?.scrollTop??0},m=()=>{s.has(o)||(s.add(o),o.addEventListener("scroll",b=>d(u(b.target)>To),!0));for(let b of o.querySelectorAll("iframe")){let f=null;try{f=b.contentDocument}catch{}!f||s.has(f)||(s.add(f),d(u(f)>To),f.addEventListener("scroll",()=>d(u(f)>To),!0))}},c=()=>{e&&(dt(o)?e.removeAttribute(za):e.setAttribute(za,""))},l=()=>{let b=[...o.querySelectorAll(Ba)],f=b[0];if(f?.parentElement){(!e||!e.isConnected)&&(e=o.createElement("div"),e.className=st,f.before(e)),(!r||!r.isConnected)&&(r=i(),e.prepend(r),n());for(let v of b)if(v.parentElement!==e&&e.append(v),v.classList.add(mo),!v.hasAttribute(Co)){let E=pt(v.getAttribute("onmouseover")??"");E&&v.setAttribute(Co,E)}c()}};l(),m();let M=()=>{d(!1),m(),c()};o.addEventListener("load",M,!0);let x=o.defaultView?.MutationObserver??(typeof MutationObserver=="function"?MutationObserver:null),g=x&&o.body?new x(l):null;return g?.observe(o.body,{childList:!0,subtree:!0}),()=>{g?.disconnect(),o.removeEventListener("load",M,!0);for(let b of o.querySelectorAll(`.${mo}`))b.classList.remove(mo),b.removeAttribute(Co);if(e){for(let b of[...e.querySelectorAll(Ba)])e.before(b);e.remove()}r=null,e=null}}var ct=[{id:"claro",rotulo:"Claro"},{id:"escuro",rotulo:"Escuro"},{id:"auto",rotulo:"Autom\xE1tico"}],lt=[{id:"moderno",rotulo:"Moderno"},{id:"duotom",rotulo:"Duotom"},{id:"pastilhas",rotulo:"Pastilhas"},{id:"originais",rotulo:"Originais do SEI"}],ut=["lista","busca","pastaMais","relogio","estrela","etiqueta","lapis","lixeira"],mt={moderno:"Tra\xE7o de uma cor, que acompanha a cor do tema.",duotom:"Vetorial, em tra\xE7o fino com um preenchimento suave na mesma cor. Acompanha a cor do tema.",pastilhas:"Quadradinhos coloridos pela fun\xE7\xE3o, no estilo dos bot\xF5es do pr\xF3prio SEI.",originais:"O Estilo Avan\xE7ado n\xE3o troca nenhum \xEDcone: ficam os do SEI e os do SEI Pro."},vt=o=>`url("data:image/svg+xml,${encodeURIComponent(o)}")`,Da=`
.spro-ap-corpo{display:grid;gap:0}
.spro-ap-linha{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 12px;align-items:center;padding:14px 20px;border-top:1px solid var(--linha)}
.spro-ap-linha>.spro-ap-rotulo{flex:1 1 200px;min-width:0}
.spro-ap-linha:first-child{border-top:0}
.spro-ap-rotulo{display:grid;gap:2px;line-height:1.35}
.spro-ap-dica{font-size:13px;color:var(--tinta-2)}
.spro-ap-selo{padding:2px 10px;border-radius:999px;background:var(--azul-claro);color:var(--azul);font-size:12px;font-weight:600}
.spro-ap-seg{display:inline-flex;flex-wrap:wrap;max-width:100%;border:1px solid var(--linha);border-radius:10px;overflow:hidden}
.spro-ap-seg button{min-height:38px;padding:0 14px;border:0;background:var(--superficie);color:var(--tinta);font:600 14px var(--texto);cursor:pointer}
.spro-ap-seg button+button{border-left:1px solid var(--linha)}
.spro-ap-seg button[aria-checked="true"]{background:var(--azul);color:var(--sobre-azul)}
.spro-ap-cores{display:grid;gap:10px;padding:14px 20px;border-top:1px solid var(--linha)}
.spro-ap-grade{display:flex;flex-wrap:wrap;gap:8px}
.spro-ap-cor{display:inline-flex;align-items:center;gap:8px;min-height:38px;padding:0 12px 0 8px;border:1px solid var(--linha);border-radius:10px;background:var(--superficie);color:var(--tinta);font:600 13px var(--texto);cursor:pointer}
.spro-ap-cor i{width:20px;height:20px;border-radius:6px;border:1px solid rgb(0 0 0/20%)}
.spro-ap-cor[aria-pressed="true"]{border-color:var(--azul);box-shadow:0 0 0 2px var(--azul-claro)}
.spro-ap-livre{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.spro-ap-livre input[type=color]{width:44px;height:38px;padding:2px;border:1px solid var(--linha);border-radius:8px;background:var(--superficie);cursor:pointer}
.spro-ap-aviso{font-size:13px;color:var(--tinta-2);min-height:1.2em}
.spro-ap-previa{margin:0 20px 16px;border:1px solid var(--spro-borda);border-radius:var(--spro-raio-g);overflow:hidden;background:var(--spro-pagina);color:var(--spro-texto);font-family:var(--spro-fonte)}
.spro-ap-previa-barra{display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--spro-barra);color:var(--spro-barra-texto);font-weight:600;border-bottom:1px solid var(--spro-barra-borda)}
.spro-ap-previa-barra span{padding:2px 8px;border-radius:6px;background:var(--spro-barra-hover);font-weight:500;font-size:12px}
.spro-ap-previa-corpo{padding:14px;display:grid;gap:10px}
.spro-ap-previa-tab{width:100%;border-collapse:collapse;font-size:13px;background:var(--spro-fundo);border:1px solid var(--spro-borda);border-radius:var(--spro-raio);overflow:hidden}
.spro-ap-previa-tab th{padding:6px 10px;text-align:left;background:var(--spro-fundo-3)}
.spro-ap-previa-tab td{padding:6px 10px;border-top:1px solid var(--spro-borda)}
.spro-ap-previa-tab tr:nth-child(even) td{background:var(--spro-fundo-2)}
.spro-ap-previa a{color:var(--spro-destaque)}
.spro-ap-previa-botoes{display:flex;gap:8px;align-items:center}
.spro-ap-previa button{min-height:34px;padding:0 14px;border-radius:var(--spro-raio);font:600 13px var(--spro-fonte)}
.spro-ap-previa .p{background:var(--spro-destaque);color:var(--spro-destaque-texto);border:1px solid var(--spro-destaque)}
.spro-ap-previa .s{background:var(--spro-fundo);color:var(--spro-texto);border:1px solid var(--spro-borda-forte)}
.spro-ap-rodape{display:flex;gap:8px;flex-wrap:wrap;padding:0 20px 16px}
.spro-ap-previa-icones{display:flex;gap:10px;align-items:center;min-height:24px;color:var(--spro-suave);font-size:12px}
.spro-ap-previa-icones i{display:inline-block;width:22px;height:22px;background:currentColor;-webkit-mask:center/contain no-repeat}
.spro-ap-previa-icones img{width:22px;height:22px}
`;function qa(o,a,r){let e=p("input",{type:"checkbox",role:"switch","aria-label":a});return e.checked=o,e.addEventListener("change",()=>r(e.checked)),p("label",{class:"chave"},e,p("span",{class:"trilho"}))}async function $a(o){let a=B(await o.ler()),r=p("div",{class:"spro-ap-previa","aria-hidden":"true"},p("div",{class:"spro-ap-previa-barra"},"SEI",p("span",{},"Controle de Processos")),p("div",{class:"spro-ap-previa-corpo"},p("table",{class:"spro-ap-previa-tab"},p("tr",{},p("th",{},"Processo"),p("th",{},"Tipo")),p("tr",{},p("td",{},p("a",{href:"#"},"00000.000000/2026-00")),p("td",{},"Of\xEDcio")),p("tr",{},p("td",{},"00000.000001/2026-11"),p("td",{},"Parecer"))),p("div",{class:"spro-ap-previa-icones"}),p("div",{class:"spro-ap-previa-botoes"},p("button",{type:"button",class:"p"},"Salvar"),p("button",{type:"button",class:"s"},"Cancelar")))),e=p("div",{class:"spro-ap-aviso",role:"status"}),t=p("div",{class:"spro-ap-seg",role:"radiogroup","aria-label":"Modo do tema"}),n=p("div",{class:"spro-ap-grade"}),i=p("input",{type:"color","aria-label":"Cor livre da barra"}),s=p("code",{},""),d=p("div",{class:"spro-ap-corpo"}),u=p("div",{class:"spro-ap-seg",role:"radiogroup","aria-label":"\xCDcones"}),m=p("span",{class:"spro-ap-dica"},""),c=h=>{let S=p("div",{class:"spro-ap-grade"}),C=p("input",{type:"color","aria-label":`Outra cor de fundo do modo ${h}`}),X=p("code",{},""),A=h==="claro"?["tomClaro","fundoClaro"]:["tomEscuro","fundoEscuro"];for(let D of P[h])S.append(p("button",{type:"button",class:"spro-ap-cor","data-fundo":D.id,"aria-pressed":"false",onclick:()=>void v({[A[0]]:D.id,[A[1]]:D.cor})},p("i",{style:`background:${D.cor}`}),D.nome));return C.addEventListener("input",()=>void v({[A[0]]:"livre",[A[1]]:C.value},!1)),C.addEventListener("change",()=>void f()),{bloco:p("div",{class:"spro-ap-cores"},p("strong",{},h==="claro"?"Tom do fundo no modo claro":"Tom do fundo no modo escuro"),S,p("div",{class:"spro-ap-livre"},"Outra cor:",C,X),p("span",{class:"spro-ap-dica"},"As camadas, as bordas e a cor da letra se ajustam ao tom para manter a leitura.")),desenharF:()=>{for(let D of S.querySelectorAll("button"))D.setAttribute("aria-pressed",String(D.dataset.fundo===a[A[0]]));C.value=a[A[1]],X.textContent=a[A[1]]}}},l=c("claro"),M=c("escuro"),x=()=>{let h=U(a,o.sistemaEscuro());for(let[A,zo]of Object.entries(xo(a,h)))r.style.setProperty(A,zo);for(let A of t.querySelectorAll("button"))A.setAttribute("aria-checked",String(A.dataset.modo===a.modo));for(let A of n.querySelectorAll("button"))A.setAttribute("aria-pressed",String(A.dataset.paleta===a.paleta));i.value=a.corBarra,s.textContent=a.corBarra;let S=eo(a.corBarra,"claro"),C=T(S.barra)&&S.barra.toLowerCase()!==a.corBarra.toLowerCase();e.textContent=C?"Ajustamos o tom para manter o texto leg\xEDvel.":"",l.desenharF(),M.desenharF();for(let A of u.querySelectorAll("button"))A.setAttribute("aria-checked",String(A.dataset.icones===a.icones));m.textContent=mt[a.icones];let X=r.querySelector(".spro-ap-previa-icones");X&&X.replaceChildren(...a.icones==="originais"?[p("span",{},"\xCDcones originais do SEI")]:ut.map(A=>a.icones==="pastilhas"?p("img",{alt:"",src:`data:image/svg+xml,${encodeURIComponent(lo(A))}`}):p("i",{style:`-webkit-mask-image:${vt(a.icones==="duotom"?Z(F.trocar?.[A]??A,F.preenchido,F.traco):Z(A))}`}))),d.toggleAttribute("data-inativo",!a.ativo)},g=null,b=JSON.stringify(a),f=async()=>{g&&(clearTimeout(g),g=null);let h=JSON.stringify(a);if(h!==b){b=h;try{await o.gravar(a)}catch{b="",e.textContent="N\xE3o foi poss\xEDvel salvar agora (limite do navegador). Espere um minuto e tente de novo."}}},v=async(h,S=!0)=>{if(a=B({...a,...h}),x(),S){await f();return}g&&clearTimeout(g),g=setTimeout(()=>void f(),700)};globalThis.addEventListener?.("pagehide",()=>{g&&f()});for(let h of ct){let S=p("button",{type:"button",role:"radio","data-modo":h.id,onclick:()=>void v({modo:h.id})},h.rotulo);t.append(S)}for(let h of ro)n.append(p("button",{type:"button",class:"spro-ap-cor","data-paleta":h.id,"aria-pressed":"false",onclick:()=>void v({paleta:h.id,corBarra:h.cor})},p("i",{style:`background:${h.cor}`}),h.nome));i.addEventListener("input",()=>void v({paleta:"livre",corBarra:i.value},!1)),i.addEventListener("change",()=>void f());for(let h of lt)u.append(p("button",{type:"button",role:"radio","data-icones":h.id,onclick:()=>void v({icones:h.id})},h.rotulo));let E=(h,S,C)=>p("div",{class:"spro-ap-linha"},p("div",{class:"spro-ap-rotulo"},p("strong",{},h),p("span",{class:"spro-ap-dica"},S)),C),w=p("button",{type:"button",class:"btn btn-secundario",onclick:()=>void v({...N,ativo:a.ativo})},"Restaurar padr\xE3o");d.append(E("Modo","Autom\xE1tico segue o tema do seu sistema operacional.",t),p("div",{class:"spro-ap-cores"},p("strong",{},"Cor da barra superior"),n,p("div",{class:"spro-ap-livre"},"Outra cor:",i,s),e),l.bloco,M.bloco,p("div",{class:"spro-ap-linha"},p("div",{class:"spro-ap-rotulo"},p("strong",{},"\xCDcones"),m),u),E("Escurecer o conte\xFAdo dos documentos","No modo escuro, o texto dos documentos \xE9 adaptado e h\xE1 um bot\xE3o \u201CVer original\u201D para conferir antes de assinar.",qa(a.escurecerDocumentos,"Escurecer o conte\xFAdo dos documentos",h=>void v({escurecerDocumentos:h}))),r,p("div",{class:"spro-ap-rodape"},w));let _=p("div",{class:"secao-corpo"},E("Ativar o Estilo Avan\xE7ado","Visual novo do SEI, no mesmo estilo das telas do SEI Pro. As mudan\xE7as valem na hora, sem precisar salvar.",qa(a.ativo,"Ativar o Estilo Avan\xE7ado",h=>void v({ativo:h}))),d);return x(),{conteudo:_,atualizar:h=>{let S=B(h);if(b=JSON.stringify(S),g)return;a=S,x();let C=_.querySelectorAll('input[role="switch"]');C[0]&&(C[0].checked=a.ativo),C[1]&&(C[1].checked=a.escurecerDocumentos)}}}var Na="spro-estilo2-modal",ft={claro:"--linha:#e3e6eb;--tinta:#1f2328;--tinta-2:#5b6470;--superficie:#fff;--azul:#1f5fbf;--azul-claro:#e8f0fb;--sobre-azul:#fff;--fundo-modal:#fff;--sombra:0 24px 64px rgb(0 0 0/28%)",escuro:"--linha:#2f343a;--tinta:#e8eaed;--tinta-2:#9aa0a8;--superficie:#1a1d21;--azul:#5f9dff;--azul-claro:#1d2635;--sobre-azul:#0b1220;--fundo-modal:#141619;--sombra:0 24px 64px rgb(0 0 0/60%)"},bt=`
:host{all:initial}
.fundo{position:fixed;inset:0;z-index:2147483600;display:grid;place-items:center;padding:16px;background:rgb(10 12 16/55%);font:14px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--tinta);animation:entra .14s ease-out}
@keyframes entra{from{opacity:0}}
.caixa{width:min(680px,100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column;border:1px solid var(--linha);border-radius:16px;background:var(--fundo-modal);box-shadow:var(--sombra);overflow:hidden}
.topo{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 20px;border-bottom:1px solid var(--linha)}
.topo h2{margin:0;font-size:17px;font-weight:700}
.fechar{display:grid;place-items:center;width:36px;height:36px;border:0;border-radius:10px;background:transparent;color:var(--tinta-2);font-size:22px;line-height:1;cursor:pointer}
.fechar:hover{background:var(--azul-claro);color:var(--tinta)}
.corpo{overflow:auto}
.chave{position:relative;display:inline-block;width:44px;height:26px;cursor:pointer}
.chave input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.trilho{position:absolute;inset:0;border-radius:999px;background:var(--linha);transition:background .15s}
.trilho::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgb(0 0 0/30%);transition:transform .15s}
.chave input:checked+.trilho{background:var(--azul)}
.chave input:checked+.trilho::after{transform:translateX(18px)}
.chave input:focus-visible+.trilho{outline:2px solid var(--azul);outline-offset:2px}
.btn{min-height:38px;padding:0 14px;border:1px solid var(--linha);border-radius:10px;background:var(--superficie);color:var(--tinta);font:600 14px system-ui,sans-serif;cursor:pointer}
.btn:hover{border-color:var(--azul)}
.secao-corpo{display:block}
[data-inativo]{opacity:.5;pointer-events:none}
button:focus-visible{outline:2px solid var(--azul);outline-offset:2px}
`;async function Ha(o,a){o.getElementById(Na)?.remove();let r=o.documentElement.getAttribute("data-spro-tema")==="escuro"||!o.documentElement.hasAttribute("data-spro-tema")&&a.sistemaEscuro(),e=o.createElement("div");e.id=Na;let t=e.attachShadow({mode:"open"}),{conteudo:n,atualizar:i}=await $a(a),s=()=>{o.removeEventListener("keydown",d,!0),chrome.storage.onChanged.removeListener(u),e.remove()},d=l=>{l.key==="Escape"&&(l.stopPropagation(),s())},u=(l,M)=>{M==="sync"&&l[I]&&i(l[I].newValue)};chrome.storage.onChanged.addListener(u),o.addEventListener("keydown",d,!0);let m=p("div",{class:"caixa",role:"dialog","aria-modal":"true","aria-label":"Apar\xEAncia do SEI"},p("div",{class:"topo"},p("h2",{},"Apar\xEAncia do SEI"),p("button",{type:"button",class:"fechar","aria-label":"Fechar",onclick:s},"\xD7")),p("div",{class:"corpo"},n)),c=p("div",{class:"fundo"},m);return c.addEventListener("mousedown",l=>{l.target===c&&s()}),t.append(p("style",{},`:host{${ft[r?"escuro":"claro"]}}${bt}${Da}`),c),(o.body??o.documentElement).append(e),m.querySelector(".fechar")?.focus(),s}var fo="data-spro-nav-compacta",Lo="data-spro-orgao",Va="--spro-nav-fim",ht="#divInfraAreaTelaD";function Fa(o){let a=o.documentElement,r=null,e=!0,t=null,n=()=>{},i=()=>{if(!r)return;let d=r.scrollTop,u=r.scrollHeight-r.clientHeight,m=a.hasAttribute(fo);if(!m&&d>24&&u>54)a.setAttribute(fo,"");else if(m&&d<=4)a.removeAttribute(fo);else return;n()},s=()=>{if(!e||(r=o.querySelector(ht),!r||!o.querySelector("#navInfraBarraNavegacao")))return;r.addEventListener("scroll",i,{passive:!0});let d=o.querySelector("#divInfraBarraSistema > h6.d-md-block")?.textContent?.trim(),u=o.querySelector("#divInfraBarraSistemaPadraoE > div.align-self-center");d&&u&&u.setAttribute(Lo,d);let m=o.querySelector("#navInfraBarraNavegacao");n=()=>{m&&a.style.setProperty(Va,`${m.getBoundingClientRect().bottom}px`)},n(),m&&typeof ResizeObserver=="function"&&(t=new ResizeObserver(n),t.observe(m))};return o.readyState==="loading"?o.addEventListener("DOMContentLoaded",s,{once:!0}):s(),()=>{e=!1,r?.removeEventListener("scroll",i),t?.disconnect(),a.removeAttribute(fo),a.style.removeProperty(Va),o.querySelector(`[${Lo}]`)?.removeAttribute(Lo)}}var gt="spro_grade",xt="button.spro-grade-botao";function ja(o,a){try{a.setItem(gt,"1")}catch{}if(!/[?&]acao=procedimento_controlar\b/.test(o.defaultView?.location?.search??""))return;let r=0,e=()=>{let t=o.querySelector(xt);t?.getAttribute("aria-pressed")==="false"?t.click():!t&&++r<8&&setTimeout(e,700)};setTimeout(e,700)}var ao="data-spro-altura";var Mt='div.infraAreaDados[style*="height"]';function At(o){try{return o.ownerDocument.defaultView?.getComputedStyle(o).position==="absolute"}catch{return!1}}function kt(o,a=At,r=e=>e.getBoundingClientRect().height){let e=0;for(let t of o.querySelectorAll(Mt)){if(t.hasAttribute(ao))continue;let n=[...t.querySelectorAll(":scope > label, :scope > input, :scope > select, :scope > textarea")];if(n.length===0||!n.some(a))continue;let i=r(t);i>0&&(t.setAttribute(ao,t.style.height),t.style.height=`${Math.round(i*1.3)}px`,e++)}return e}function Et(o){for(let a of o.querySelectorAll(`[${ao}]`)){let r=a.getAttribute(ao)??"";r?a.style.height=r:a.style.removeProperty("height"),a.removeAttribute(ao),a.getAttribute("style")||a.removeAttribute("style")}}function Ua(o){let a=()=>void kt(o);o.readyState==="loading"?o.addEventListener("DOMContentLoaded",a,{once:!0}):a();let r=o.defaultView;return r?.addEventListener("load",a,{once:!0}),()=>{o.removeEventListener("DOMContentLoaded",a),r?.removeEventListener("load",a),Et(o)}}var Ga=window;function yt(){if(Ga.__seiProEstilo2)return;Ga.__seiProEstilo2=!0,document.documentElement.setAttribute("data-spro-estilo2","");try{localStorage.removeItem("seiSlim")}catch{}ha(document);let o=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null,a=null,r=/[?&]acao=(documento_visualizar|documento_imprimir_web)\b/.test(location.search),e=null,t=null,n=null,i=/[?&]acao=arvore_visualizar\b/.test(location.search),s=null,d=null,u=null,m=null,c=()=>m?.sincronizar(),l=()=>{if(!a)return;Oa(localStorage,a.ativo),c();let v=o?.matches??!1,E=go("escuro",a.fundoEscuro);Go(E["--spro-fundo"],E["--spro-texto"]),fa(document,a,v,`${Ko}
${Wo}
${Yo}
${ca(a.icones)}`),r&&a.ativo?document.documentElement.setAttribute("data-spro-papel",""):document.documentElement.removeAttribute("data-spro-papel");let w=r&&a.ativo&&a.escurecerDocumentos&&U(a,v)==="escuro";if(a.ativo&&!n?n=Ua(document):!a.ativo&&n&&(n(),n=null),a.ativo&&r&&!d?d=Pa(document,localStorage):!a.ativo&&d&&(d(),d=null),a.ativo&&i&&!u){let _=()=>{u!==null&&(u=Ra(document,localStorage))};u=()=>{},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",_,{once:!0}):_()}else!a.ativo&&u&&(u(),u=null);if(a.ativo&&!s?s=Fa(document):!a.ativo&&s&&(s(),s=null),a.ativo&&!t){let _=()=>{t!==null&&(t=Ea(document))};t=()=>{},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",_,{once:!0}):_()}else!a.ativo&&t&&(t(),t=null);if(w&&!e){let _=()=>{e!==null&&(e=wa(document,{botao:!0}))};e=()=>{},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",_,{once:!0}):_()}else!w&&e&&(e(),e=null)};a=ga(localStorage),l(),typeof MutationObserver=="function"&&document.documentElement&&new MutationObserver(()=>{let v=document.documentElement;a?.ativo&&v&&!v.hasAttribute("data-spro-tema-ativo")&&l()}).observe(document.documentElement,{attributes:!0,attributeFilter:["data-spro-tema-ativo","data-spro-tema"]}),o?.addEventListener("change",l);let M=!0,x=v=>{let E=a;a=B(v),xa(localStorage,a),l(),!M&&!E?.ativo&&a.ativo&&window===window.top&&ja(document,localStorage),M=!1};chrome.storage.sync.get(I).then(v=>x(v[I])).catch(v=>console.warn("[SEI Pro] estilo avancado 2:",v));let g={ler:async()=>(await chrome.storage.sync.get(I))[I],gravar:ua,sistemaEscuro:()=>o?.matches??!1},b=()=>{let v=B(a);g.gravar({...v,ativo:!v.ativo}),x({...v,ativo:!v.ativo})},f=()=>void Ha(document,g);m=_a(document,{ativo:()=>a?.ativo??document.documentElement.hasAttribute("data-spro-tema-ativo"),alternar:b,paleta:f}),document.addEventListener("spro-estilo2-alternar",b),document.addEventListener("spro-estilo2-paleta",f),chrome.storage.onChanged.addListener((v,E)=>{E==="sync"&&v[I]&&x(v[I].newValue)})}Ro(document,window).then(o=>{o||yt()});})();
