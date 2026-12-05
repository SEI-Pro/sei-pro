/* GERADO por estilo-avancado/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function to(r){let o=r.head?.querySelector(":scope > meta");return!!o&&o.getAttribute("name")==="seipro-modulo"}function L(r,o){return to(r)?o.SEIPRO_MODULO===void 0:!1}function B(r,o){return new Promise(t=>{let e=()=>!!r.head?.firstElementChild;if(r.readyState!=="loading"||e()){t(L(r,o));return}let a=null,n=()=>{a?.disconnect(),a=null,r.removeEventListener("DOMContentLoaded",n),t(L(r,o))},i=o.MutationObserver;i&&r.documentElement&&(a=new i(()=>{e()&&n()}),a.observe(r.documentElement,{childList:!0,subtree:!0})),r.addEventListener("DOMContentLoaded",n)})}function D(r,o){let t=r.documentElement,e=r.head;e&&e.parentNode===t?t.insertBefore(o,e):(e??t).appendChild(o)}var E="#1f5fbf",eo="#79acff",z="#14181d",no={claro:"#ffffff",escuro:"#1a1d21"},_=4.5,j=[{id:"sei-pro",nome:"SEI Pro",cor:"#1f5fbf"},{id:"oceano",nome:"Oceano",cor:"#0b6e99"},{id:"floresta",nome:"Floresta",cor:"#1f7a4d"},{id:"esmeralda",nome:"Esmeralda",cor:"#0e7c66"},{id:"grafite",nome:"Grafite",cor:"#3a4350"},{id:"vinho",nome:"Vinho",cor:"#8a2a43"},{id:"roxo",nome:"Roxo",cor:"#5b43b8"},{id:"ambar",nome:"\xC2mbar",cor:"#a85d00"},{id:"ardosia",nome:"Ard\xF3sia",cor:"#475c7a"},{id:"preto",nome:"Preto",cor:"#14181d"},{id:"rosa",nome:"Rosa",cor:"#c2417a"},{id:"magenta",nome:"Magenta",cor:"#9c2a8c"},{id:"indigo",nome:"\xCDndigo",cor:"#3949ab"},{id:"turquesa",nome:"Turquesa",cor:"#0a7c86"},{id:"terracota",nome:"Terracota",cor:"#a8452a"},{id:"oliva",nome:"Oliva",cor:"#5a7424"},{id:"cobre",nome:"Cobre",cor:"#8a5a3c"},{id:"azul-petroleo",nome:"Azul-petr\xF3leo",cor:"#1b4f72"}],u={claro:[{id:"padrao",nome:"Branco (padr\xE3o)",cor:"#ffffff"},{id:"gelo",nome:"Gelo",cor:"#f3f6fa"},{id:"creme",nome:"Creme",cor:"#fbf6ea"},{id:"sepia",nome:"S\xE9pia",cor:"#f1e5cc"}],escuro:[{id:"padrao",nome:"Grafite (padr\xE3o)",cor:"#1a1d21"},{id:"azul-noite",nome:"Azul-noite",cor:"#172030"},{id:"preto",nome:"Preto",cor:"#0c0c0d"},{id:"sepia",nome:"S\xE9pia escuro",cor:"#262017"},{id:"musgo",nome:"Musgo",cor:"#1a221d"}]},M=(r,o=0,t=1)=>Math.min(t,Math.max(o,r));function f(r){let o=String(r).trim().toLowerCase(),t=/^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(o);if(t)return[t[1],t[2],t[3]].map(a=>Number.parseInt(a+a,16));let e=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/.exec(o);return e?[e[1],e[2],e[3]].map(a=>Number.parseInt(a,16)):null}var io=r=>`#${r.map(o=>Math.round(M(o,0,255)).toString(16).padStart(2,"0")).join("")}`,N=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4,so=r=>r<=.0031308?12.92*r:1.055*r**(1/2.4)-.055;function po(r){let[o,t,e]=r.map(s=>N(s/255)),a=Math.cbrt(.4122214708*o+.5363325363*t+.0514459929*e),n=Math.cbrt(.2119034982*o+.6806995451*t+.1073969566*e),i=Math.cbrt(.0883024619*o+.2817188376*t+.6299787005*e);return[.2104542553*a+.793617785*n-.0040720468*i,1.9779984951*a-2.428592205*n+.4505937099*i,.0259040371*a+.7827717662*n-.808675766*i]}function co(r,o,t){let e=(r+.3963377774*o+.2158037573*t)**3,a=(r-.1055613458*o-.0638541728*t)**3,n=(r-.0894841775*o-1.291485548*t)**3;return[4.0767416621*e-3.3077115913*a+.2309699292*n,-1.2684380046*e+2.6097574011*a-.3413193965*n,-.0041960863*e-.7034186147*a+1.707614701*n]}function v(r){let o=f(r)??f(E),[t,e,a]=po(o),n=Math.hypot(e,a);return{l:t,c:n,h:n<1e-4?0:(Math.atan2(a,e)*180/Math.PI+360)%360}}var U=r=>r.every(o=>o>=-5e-4&&o<=1.0005);function c({l:r,c:o,h:t}){let e=M(r),a=t*Math.PI/180,n=s=>co(e,s*Math.cos(a),s*Math.sin(a)),i=n(o);if(!U(i)){let s=0,d=o;for(let l=0;l<24;l++){let p=(s+d)/2;U(n(p))?s=p:d=p}i=n(s)}return io(i.map(s=>so(M(s))*255))}function P(r){let o=f(r)??[0,0,0],[t,e,a]=o.map(n=>N(n/255));return .2126*t+.7152*e+.0722*a}function x(r,o){let[t,e]=[P(r),P(o)];return(Math.max(t,e)+.05)/(Math.min(t,e)+.05)}function $(r,o,t){let e=f(r)?r:E,{l:a,c:n,h:i}=v(e),s=n<.03;o==="escuro"&&(a=Math.min(a,.42),n*=.85);let d=c({l:a,c:n,h:i}),l=x("#ffffff",d)>=x(z,d)?"#ffffff":z;for(let m=0;m<100&&x(l,d)<_;m++)a+=l==="#ffffff"?-.01:.01,d=c({l:a,c:n,h:i});let h=c({l:a+(o==="escuro"?.05:-.05),c:n,h:i}),k=c({l:a-.08,c:n,h:i}),w=c({l:Math.min(a,.26),c:n*.55,h:i}),g=(typeof t=="string"?[t]:t??[]).filter(m=>f(m)),A=g.length?g:[no[o]],I=m=>Math.min(...A.map(ao=>x(m,ao))),b=v(s?o==="escuro"?eo:E:e),O=o==="escuro"?Math.max(b.l,.7):Math.min(b.l,.55),T=c({l:O,c:b.c,h:b.h});for(let m=0;m<100&&I(T)<_;m++)O+=o==="escuro"?.01:-.01,T=c({l:O,c:b.c,h:b.h});return{barra:d,texto:l,hover:h,borda:k,menu:w,destaque:T}}var y="spro_tema",R="spro_tema_cache",lo=["moderno","duotom","pastilhas","originais"],S={versao:1,ativo:!1,modo:"auto",paleta:"sei-pro",corBarra:E,escurecerDocumentos:!0,tomClaro:"padrao",fundoClaro:u.claro[0].cor,tomEscuro:"padrao",fundoEscuro:u.escuro[0].cor,icones:"moderno"};function H(r,o,t){let e=u[r].find(n=>n.id===o);if(e)return{tom:e.id,cor:e.cor};let a=typeof t=="string"?t.trim().toLowerCase():"";return o==="livre"&&/^#[0-9a-f]{6}$/.test(a)?{tom:"livre",cor:a}:{tom:"padrao",cor:u[r][0].cor}}function C(r){if(typeof r=="string")try{return C(JSON.parse(r))}catch{return{...S}}if(!r||typeof r!="object"||r.versao!==1)return{...S};let o=r,t=o.modo==="claro"||o.modo==="escuro"||o.modo==="auto"?o.modo:S.modo,e=j.find(d=>d.id===o.paleta),a=typeof o.corBarra=="string"?o.corBarra.trim().toLowerCase():"",n=f(a)&&/^#[0-9a-f]{6}$/.test(a)?a:null,i=e?e.id:"livre",s=e?e.cor:n??S.corBarra;return{versao:1,ativo:o.ativo===!0,modo:t,paleta:e||n?i:S.paleta,corBarra:s,escurecerDocumentos:o.escurecerDocumentos!==!1,...(()=>{let d=H("claro",o.tomClaro,o.fundoClaro),l=H("escuro",o.tomEscuro,o.fundoEscuro);return{tomClaro:d.tom,fundoClaro:d.cor,tomEscuro:l.tom,fundoEscuro:l.cor}})(),icones:lo.includes(o.icones)?o.icones:"moderno"}}function F(r,o){return r.modo==="claro"?"claro":r.modo==="escuro"||o?"escuro":"claro"}var G=`/*
 * Tela de login do SEI (sip/login.php) com o Estilo Avan\xE7ado ligado. S\xF3 var(--spro-*): nenhuma cor literal
 * (h\xE1 um teste que confere). Tudo sob :root[data-spro-tema-ativo][data-spro-login], marca posta pelo
 * init_estilo_login.js s\xF3 nesta tela.
 *
 * Desenho: a cor da barra desce da barra superior como uma faixa s\xF3lida no ter\xE7o de cima da tela e o cart\xE3o
 * de acesso fica no centro, cruzando a borda da faixa. Duas estruturas:
 *   - SEI 4.x e 5.x: cart\xE3o Bootstrap (#area-cards-login .card), campos .input-group, bot\xE3o #sbmAcessar;
 *   - SEI 3.x: caixa #divAreaRestrita em posi\xE7\xE3o absoluta, com #divSistema (logo do SEI), #divUsuario e #divOpcoes.
 *
 * O !important aqui s\xF3 vence o que o pr\xF3prio SEI marca com !important ou p\xF5e no atributo style
 * (cores do esquema .infraCor*, .text-white do Bootstrap, raio inline do cart\xE3o, fundos do SEI 3).
 */

/* Esquema de cores do SEI (vari\xE1veis e classes que ele usa com !important) */
:root[data-spro-tema-ativo][data-spro-login] {
  --infra-esquema-cor-barra-superior: var(--spro-barra-borda);
  --infra-esquema-cor-barra-sistema: var(--spro-barra);
  --infra-esquema-cor-clara: var(--spro-destaque);
  --infra-esquema-cor-escura: var(--spro-barra-borda);
  --infra-esquema-cor-texto: var(--spro-texto);
  --spro-login-faixa: 34vh;
  --spro-login-campo: 44px;
  --spro-login-raio-campo: 10px;
}

/* P\xE1gina: faixa da cor da barra no alto, fundo da p\xE1gina embaixo */
:root[data-spro-tema-ativo][data-spro-login] body,
:root[data-spro-tema-ativo][data-spro-login] #divInfraAreaGlobal {
  background: var(--spro-pagina) !important;
  color: var(--spro-texto);
  font-family: var(--spro-fonte);
}
:root[data-spro-tema-ativo][data-spro-login] #divInfraAreaTela {
  background: linear-gradient(to bottom, var(--spro-barra) 0, var(--spro-barra) var(--spro-login-faixa), var(--spro-pagina) var(--spro-login-faixa));
}
:root[data-spro-tema-ativo][data-spro-login] #divInfraAreaTelaD,
:root[data-spro-tema-ativo][data-spro-login] .divInfraAreaTelaD,
:root[data-spro-tema-ativo][data-spro-login] #divInfraAreaDados {
  background: transparent;
}

/* Barra superior: a mesma da casca; a linha do \xF3rg\xE3o em cima, mais escura */
:root[data-spro-tema-ativo][data-spro-login] .infraCorBarraSistema:not(img) {
  background-color: var(--spro-barra) !important;
  color: var(--spro-barra-texto);
}
:root[data-spro-tema-ativo][data-spro-login] .infraBarraSistema .infraCorBarraSuperior,
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSuperior {
  background-color: var(--spro-barra-borda) !important;
  background-image: none;
  color: var(--spro-barra-texto);
}
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSistema,
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSistemaPadrao,
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSistemaPadraoE {
  background-color: var(--spro-barra);
  background-image: none;
  color: var(--spro-barra-texto);
  border: 0;
}
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSistemaLinha {
  background-color: var(--spro-barra-borda);
}
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSistema h6,
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSistema label,
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSuperior label,
:root[data-spro-tema-ativo][data-spro-login] #spnInfraIdentificacaoSistema {
  color: var(--spro-barra-texto);
  font-family: var(--spro-fonte);
}
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSistema h6,
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSuperior label {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  opacity: 0.88;
}
:root[data-spro-tema-ativo][data-spro-login] #spnInfraIdentificacaoSistema,
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSistemaE label {
  font-size: 1rem;
  font-weight: 600;
}

/* ---------- SEI 4.x e 5.x: cart\xE3o Bootstrap ---------- */

:root[data-spro-tema-ativo][data-spro-login] #area-cards-login {
  width: 100%;
  max-width: 420px !important;
  flex: 0 0 auto;
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login .card {
  background-color: var(--spro-fundo);
  color: var(--spro-texto);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-xg) !important;
  box-shadow: var(--spro-sombra-3);
  overflow: hidden;
  animation: spro-login-entrada 360ms var(--spro-curva) both;
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login .card-body {
  padding: 36px 32px 28px;
  margin-bottom: 0 !important;
}
/* As colunas internas do SEI (88% / 82% de largura no style) viram a largura toda do cart\xE3o */
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login .card-body .row > div {
  width: 100% !important;
  padding: 0;
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login .card-body .row {
  margin: 0;
}

/* Logo do \xF3rg\xE3o: a caixa j\xE1 tem raio no SEI; no escuro ganha fundo claro para a imagem continuar leg\xEDvel */
:root[data-spro-tema-ativo][data-spro-login] #divIdentificacaoSistema {
  margin-bottom: 28px !important;
}
:root[data-spro-tema-ativo][data-spro-login] #divLogo {
  border-radius: var(--spro-raio-g);
}
:root[data-spro-tema-ativo][data-spro-login][data-spro-tema="escuro"] #divLogo {
  background-color: var(--spro-texto);
  box-shadow: var(--spro-sombra-1);
  /* a imagem do \xF3rg\xE3o pode ser maior que a caixa (o SEI corta): no ladrilho ela cabe inteira, com respiro */
  background-size: contain;
  background-origin: content-box;
  box-sizing: border-box;
  padding: 14px;
}
:root[data-spro-tema-ativo][data-spro-login] #divIdentificacaoSistema h3 {
  color: var(--spro-texto);
  font-weight: 600;
}

/* Campos: \xEDcone e caixa formam uma pe\xE7a s\xF3, com o anel do destaque no foco */
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login :is(#divUsuario, #divSenha, #divOrgao, #divContexto) {
  display: flex;
  flex-wrap: nowrap;
  align-items: stretch;
  margin-bottom: 14px !important;
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-login-raio-campo);
  background-color: var(--spro-fundo-2);
  transition: border-color var(--spro-dur) var(--spro-curva), box-shadow var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login :is(#divUsuario, #divSenha, #divOrgao, #divContexto):hover {
  border-color: var(--spro-fraco);
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login :is(#divUsuario, #divSenha, #divOrgao, #divContexto):focus-within {
  border-color: var(--spro-destaque);
  box-shadow: var(--spro-anel);
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login .input-group-prepend {
  display: flex;
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login .input-group-text {
  width: 44px;
  justify-content: center;
  background: transparent;
  border: 0;
  border-right: 1px solid var(--spro-borda);
  border-radius: 0;
  padding: 0;
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login .input-group-text img {
  width: 18px;
  height: 18px;
  opacity: 0.62;
}
:root[data-spro-tema-ativo][data-spro-login][data-spro-tema="escuro"] #area-cards-login .input-group-text img {
  filter: invert(1);
  opacity: 0.7;
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login :is(input.form-control, select.form-control, select.form-select) {
  flex: 1 1 auto;
  min-width: 0;
  height: var(--spro-login-campo);
  background-color: transparent;
  color: var(--spro-texto);
  border: 0 !important;
  border-radius: 0 var(--spro-login-raio-campo) var(--spro-login-raio-campo) 0 !important;
  box-shadow: none !important;
  font-family: var(--spro-fonte);
  font-size: 0.95rem;
  padding: 0 14px;
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login select :is(option, optgroup) {
  background-color: var(--spro-fundo);
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login input::placeholder {
  color: var(--spro-fraco);
  opacity: 1;
}
/* Preenchimento autom\xE1tico do navegador: sem o fundo amarelo/azul dele */
:root[data-spro-tema-ativo][data-spro-login] input:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 1000px var(--spro-fundo-2) inset !important;
  -webkit-text-fill-color: var(--spro-texto);
  caret-color: var(--spro-texto);
}

/* Bot\xE3o Acessar: o destaque do tema, em toda a largura */
:root[data-spro-tema-ativo][data-spro-login] #sbmAcessar,
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login button.btn.infraCorBarraSuperior {
  height: var(--spro-login-campo);
  margin-top: 6px;
  background-color: var(--spro-destaque) !important;
  color: var(--spro-destaque-texto) !important;
  border: 0;
  border-radius: var(--spro-login-raio-campo);
  font-family: var(--spro-fonte);
  font-size: 0.92rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  box-shadow: var(--spro-sombra-1);
  transition: background-color var(--spro-dur) var(--spro-curva), box-shadow var(--spro-dur) var(--spro-curva), transform var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo][data-spro-login] #sbmAcessar:hover,
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login button.btn.infraCorBarraSuperior:hover {
  background-color: color-mix(in srgb, var(--spro-destaque) 86%, var(--spro-texto)) !important;
  box-shadow: var(--spro-sombra-2);
  transform: translateY(-1px);
}
:root[data-spro-tema-ativo][data-spro-login] #sbmAcessar:active {
  transform: translateY(0);
  box-shadow: var(--spro-sombra-1);
}
:root[data-spro-tema-ativo][data-spro-login] #sbmAcessar:focus-visible,
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login button.btn:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
/* Os outros bot\xF5es do cart\xE3o (dois fatores: voltar, validar) */
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login button.btn:not(.infraCorBarraSuperior) {
  border-radius: var(--spro-login-raio-campo);
  font-family: var(--spro-fonte);
}

/* Links e textos de apoio (dois fatores, liberar dispositivo, chave digit\xE1vel) */
:root[data-spro-tema-ativo][data-spro-login] a.linkLogin,
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login a {
  color: var(--spro-destaque);
  font-size: 0.8rem;
  font-weight: 500;
  text-decoration: none;
  border-radius: var(--spro-raio-p);
}
:root[data-spro-tema-ativo][data-spro-login] a.linkLogin:hover,
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login a:hover {
  color: var(--spro-destaque);
  text-decoration: underline;
  text-underline-offset: 3px;
}
:root[data-spro-tema-ativo][data-spro-login] a.linkLogin:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login :is(p, label, span:not(.input-group-text)) {
  color: var(--spro-texto);
}
:root[data-spro-tema-ativo][data-spro-login] #lblLiberar,
:root[data-spro-tema-ativo][data-spro-login] #divIntroducao2FA p,
:root[data-spro-tema-ativo][data-spro-login] #divValidacao2FA p {
  color: var(--spro-suave);
}
:root[data-spro-tema-ativo][data-spro-login] #lblChaveDigitavel {
  color: var(--spro-destaque);
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login input[type="checkbox"] {
  accent-color: var(--spro-destaque);
}
:root[data-spro-tema-ativo][data-spro-login] #txtInfraCaptcha {
  background-color: var(--spro-fundo-2);
  color: var(--spro-texto);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-login-raio-campo);
}
:root[data-spro-tema-ativo][data-spro-login] #divInfraNavegadorAviso {
  border-radius: var(--spro-raio);
}

/* ---------- SEI 3.x: caixa #divAreaRestrita ---------- */

/* O SEI 3 emoldura a p\xE1gina (margem e borda na \xE1rea global) e tem div { margin: auto } global */
:root[data-spro-tema-ativo][data-spro-login] body:has(#divAreaRestrita) {
  margin: 0;
}
:root[data-spro-tema-ativo][data-spro-login] div.infraAreaGlobal {
  /* \xE9 display: table no SEI 3: largura autom\xE1tica encolheria ao conte\xFAdo */
  width: 100%;
  margin: 0;
  border: 0;
}
:root[data-spro-tema-ativo][data-spro-login] div.infraAreaGlobal :is(#divInfraBarraSuperior, #divInfraBarraSistema, #divInfraAreaTela) {
  width: 100%;
  box-sizing: border-box;
  margin: 0;
  border: 0;
}
:root[data-spro-tema-ativo][data-spro-login] div.infraAreaGlobal > :is(#divInfraBarraSuperior, div.infraBarraSistema) {
  padding-left: 16px;
}

:root[data-spro-tema-ativo][data-spro-login] div.infraAreaTela {
  background-image: linear-gradient(to bottom, var(--spro-barra) 0, var(--spro-barra) var(--spro-login-faixa), var(--spro-pagina) var(--spro-login-faixa));
}
:root[data-spro-tema-ativo][data-spro-login] #divInfraAreaDados {
  height: calc(100vh - 80px) !important;
  min-height: 420px;
}
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraLocalizacao {
  display: none;
}
:root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita {
  position: absolute;
  top: calc(var(--spro-login-faixa) - 120px) !important;
  left: 50% !important;
  transform: translateX(-50%);
  width: min(640px, calc(100vw - 32px));
  height: auto;
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-rows: 1fr auto;
  /* coluna da logo num tom neutro (a imagem j\xE1 traz o azul do SEI), formul\xE1rio no fundo do cart\xE3o */
  background: linear-gradient(to right, var(--spro-fundo-2) 0, var(--spro-fundo-2) 200px, var(--spro-borda) 200px, var(--spro-borda) 201px, var(--spro-fundo) 201px) !important;
  overflow: hidden;
  color: var(--spro-texto);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio-xg);
  box-shadow: var(--spro-sombra-3);
  font-family: var(--spro-fonte);
  animation: spro-login-entrada-3 360ms var(--spro-curva) both;
}
:root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita > * {
  margin: 0;
}
/* A logo do SEI 3 \xE9 uma imagem 150x200 com fundo azul pr\xF3prio: vira um ladrilho arredondado sobre a coluna */
:root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita > #divSistema {
  grid-column: 1;
  grid-row: 1 / span 3;
  align-self: center;
  justify-self: center;
  float: none;
  width: 150px;
  height: 200px;
  margin: 24px 0;
  background-color: transparent !important;
  border-radius: var(--spro-raio-g);
  box-shadow: var(--spro-sombra-2);
}
:root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita > #divUsuario {
  grid-column: 2;
  grid-row: 1;
  float: none;
  width: auto;
  height: auto;
  padding: 28px 28px 8px;
}
:root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita > #divCaptcha {
  grid-column: 2;
  float: none;
  width: auto;
  height: auto;
  padding: 0 28px;
}
:root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita > #divOpcoes {
  grid-column: 2;
  float: none;
  width: auto;
  height: auto;
  padding: 8px 28px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
:root[data-spro-tema-ativo][data-spro-login] #divUsuario > br {
  display: none;
}
/* Contexto fica s\xF3 invis\xEDvel (ocupa espa\xE7o) quando o \xF3rg\xE3o n\xE3o tem contextos; o SEI o mostra pelo style */
:root[data-spro-tema-ativo][data-spro-login] #divUsuario :is(#lblContexto, #selContexto):not([style*="visible"]) {
  display: none;
}
:root[data-spro-tema-ativo][data-spro-login] #divOpcoes > div {
  margin: 0;
}
:root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita label {
  color: var(--spro-suave);
  font-family: var(--spro-fonte);
  font-size: 0.82rem;
  font-weight: 600;
}
:root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita .infraTeclaAtalho {
  color: inherit;
}
:root[data-spro-tema-ativo][data-spro-login] #divUsuario label {
  padding: 0 0 6px;
}
:root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita :is(#txtUsuario, #pwdSenha, input.infraText) {
  width: 100% !important;
  box-sizing: border-box;
  height: var(--spro-login-campo);
  margin-bottom: 14px;
  padding: 0 14px;
  background-color: var(--spro-fundo-2);
  color: var(--spro-texto);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-login-raio-campo);
  font-family: var(--spro-fonte);
  font-size: 0.95rem;
  outline: none;
  transition: border-color var(--spro-dur) var(--spro-curva), box-shadow var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita input.infraText:focus {
  border-color: var(--spro-destaque);
  box-shadow: var(--spro-anel);
}
:root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita input[type="checkbox"] {
  accent-color: var(--spro-destaque);
}
:root[data-spro-tema-ativo][data-spro-login] #divLembrar {
  display: flex;
  align-items: center;
  gap: 6px;
  float: none;
}
:root[data-spro-tema-ativo][data-spro-login] #divBotoes {
  float: none;
}
:root[data-spro-tema-ativo][data-spro-login] #sbmLogin {
  height: var(--spro-login-campo);
  min-width: 140px;
  padding: 0 22px;
  background: var(--spro-destaque);
  color: var(--spro-destaque-texto);
  border: 0;
  border-radius: var(--spro-login-raio-campo);
  font-family: var(--spro-fonte);
  font-size: 0.92rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  box-shadow: var(--spro-sombra-1);
  cursor: pointer;
  transition: background-color var(--spro-dur) var(--spro-curva), box-shadow var(--spro-dur) var(--spro-curva), transform var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo][data-spro-login] #sbmLogin:hover {
  background: color-mix(in srgb, var(--spro-destaque) 86%, var(--spro-texto));
  box-shadow: var(--spro-sombra-2);
  transform: translateY(-1px);
}
:root[data-spro-tema-ativo][data-spro-login] #sbmLogin:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
:root[data-spro-tema-ativo][data-spro-login] #sbmLogin .infraTeclaAtalho,
:root[data-spro-tema-ativo][data-spro-login] #sbmLogin * {
  color: inherit;
}

/* Telas estreitas (SEI 3): a logo vira uma faixa em cima do formul\xE1rio */
@media (max-width: 560px) {
  :root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita {
    grid-template-columns: 1fr;
    background: linear-gradient(to bottom, var(--spro-fundo-2) 0, var(--spro-fundo-2) 248px, var(--spro-fundo) 248px) !important;
  }
  :root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita > #divSistema {
    grid-column: 1;
    grid-row: auto;
  }
  :root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita > :is(#divUsuario, #divCaptcha, #divOpcoes) {
    grid-column: 1;
  }
}

/* Uma \xFAnica anima\xE7\xE3o: o cart\xE3o sobe ao abrir a tela */
@keyframes spro-login-entrada {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes spro-login-entrada-3 {
  from {
    opacity: 0;
    transform: translate(-50%, 10px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%);
  }
}
@media (prefers-reduced-motion: reduce) {
  :root[data-spro-tema-ativo][data-spro-login] #area-cards-login .card,
  :root[data-spro-tema-ativo][data-spro-login] #divAreaRestrita {
    animation: none;
  }
  :root[data-spro-tema-ativo][data-spro-login] #sbmAcessar,
  :root[data-spro-tema-ativo][data-spro-login] #sbmLogin {
    transition: none;
  }
}
`;function V(r){try{let o=r.getItem(R);return o?C(o):null}catch{return null}}function X(r,o){try{r.setItem(R,JSON.stringify(o))}catch{}}var Y={claro:{"--spro-fundo":"#ffffff","--spro-fundo-2":"#f6f7f9","--spro-fundo-3":"#eceef2","--spro-pagina":"#f3f4f7","--spro-texto":"#1b1f24","--spro-suave":"#5d6772","--spro-fraco":"#8b939c","--spro-borda":"#e3e6eb","--spro-borda-forte":"#cfd4db","--spro-perigo":"#d1352b","--spro-aviso":"#b45c0a","--spro-ok":"#12805c","--spro-tom-azul":"#2563eb","--spro-tom-verde":"#12805c","--spro-tom-ambar":"#b45c0a","--spro-tom-laranja":"#c2410c","--spro-tom-roxo":"#6d4fd8","--spro-tom-rosa":"#be2f78","--spro-tom-ciano":"#0e7490","--spro-sombra-1":"0 1px 2px rgb(16 24 40 / 6%)","--spro-sombra-2":"0 2px 4px -2px rgb(16 24 40 / 8%), 0 6px 14px -4px rgb(16 24 40 / 12%)","--spro-sombra-3":"0 10px 24px -6px rgb(16 24 40 / 18%), 0 24px 56px -12px rgb(16 24 40 / 24%)","--spro-veu":"rgb(17 21 28 / 46%)"},escuro:{"--spro-fundo":"#1a1d21","--spro-fundo-2":"#22262b","--spro-fundo-3":"#2b3036","--spro-pagina":"#141619","--spro-texto":"#e7e9ec","--spro-suave":"#a4abb3","--spro-fraco":"#767e87","--spro-borda":"#2f343a","--spro-borda-forte":"#3d434a","--spro-perigo":"#ff7d73","--spro-aviso":"#e8b04a","--spro-ok":"#4fcf96","--spro-tom-azul":"#7aa8ff","--spro-tom-verde":"#4fcf96","--spro-tom-ambar":"#e8b04a","--spro-tom-laranja":"#fb923c","--spro-tom-roxo":"#ab98ff","--spro-tom-rosa":"#f58bbd","--spro-tom-ciano":"#5fd3e6","--spro-sombra-1":"0 1px 2px rgb(0 0 0 / 30%)","--spro-sombra-2":"0 2px 4px -2px rgb(0 0 0 / 40%), 0 6px 14px -4px rgb(0 0 0 / 45%)","--spro-sombra-3":"0 10px 24px -6px rgb(0 0 0 / 50%), 0 24px 56px -12px rgb(0 0 0 / 60%)","--spro-veu":"rgb(0 0 0 / 58%)"}},uo=["--spro-pagina","--spro-fundo-2","--spro-fundo-3","--spro-borda","--spro-borda-forte"],go=[["--spro-texto",10.5],["--spro-suave",4.8],["--spro-fraco",2.7]];function fo(r,o){let t=Y[r];if(!o||o.toLowerCase()===u[r][0].cor)return t;let e=v(t["--spro-fundo"]),a=v(o),n=r==="escuro"?Math.min(a.l,.27):Math.max(a.l,.88);r==="escuro"&&(a.c=Math.min(a.c,.05));let i=p=>Math.min(1,Math.max(0,p)),s={...t,"--spro-fundo":c({l:n,c:a.c,h:a.h})};for(let p of uo){let h=v(t[p]);s[p]=c({l:i(n+(h.l-e.l)),c:a.c,h:a.h})}let d=s["--spro-fundo-3"],l=r==="escuro"?.01:-.01;for(let[p,h]of go){let k=v(t[p]),w=Math.min(a.c*.6,.035),g=k.l,A=c({l:g,c:w,h:a.h});for(let I=0;I<100&&x(A,d)<h;I++)g=i(g+l),A=c({l:g,c:w,h:a.h});s[p]=A}return s}function vo(r){return["--spro-fundo","--spro-fundo-2","--spro-fundo-3","--spro-pagina"].map(o=>r[o]).filter(Boolean)}var bo={claro:"#ffffff",escuro:"#0a1526"};function xo(r,o){let t=fo(o,o==="escuro"?r.fundoEscuro:r.fundoClaro),e=$(r.corBarra,o,t===Y[o]?t["--spro-fundo"]:vo(t));return{...t,"--spro-barra":e.barra,"--spro-barra-texto":e.texto,"--spro-barra-hover":e.hover,"--spro-barra-borda":e.borda,"--spro-menu":e.menu,"--spro-menu-texto":"#f2f4f7","--spro-destaque":e.destaque,"--spro-destaque-texto":bo[o],"--spro-destaque-suave":"color-mix(in srgb, var(--spro-destaque) 12%, transparent)","--spro-destaque-medio":"color-mix(in srgb, var(--spro-destaque) 22%, transparent)","--spro-anel":"0 0 0 3px color-mix(in srgb, var(--spro-destaque) 30%, transparent)","--spro-raio-p":"6px","--spro-raio":"8px","--spro-raio-g":"12px","--spro-raio-xg":"16px","--spro-fonte":'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',"--spro-dur":"150ms","--spro-curva":"cubic-bezier(0.22, 0.61, 0.36, 1)"}}function J(r,o,t=""){let e=xo(r,o);return`:root[data-spro-tema-ativo] {
${Object.entries(e).map(([n,i])=>`  ${n}: ${i};`).join(`
`)}
  color-scheme: ${o==="escuro"?"dark":"light"};
}
${Eo(r,o,e)}${t}`}var ho="#spro-grade, #spro-dica-host, .spro-pnl-host, .spro-blk-host, .spro-prz-host, .spro-prj-balao",Ao=["--spro-fundo","--spro-fundo-2","--spro-fundo-3","--spro-pagina","--spro-borda","--spro-borda-forte","--spro-texto","--spro-suave","--spro-fraco","--spro-destaque"];function Eo(r,o,t){let e=o==="escuro"?r.fundoEscuro:r.fundoClaro;if(!e||e.toLowerCase()===u[o][0].cor)return"";let a=Ao.filter(n=>t[n]).map(n=>`  ${n}: ${t[n]};`);return`:root[data-spro-tema-ativo] :is(${ho}) {
${a.join(`
`)}
}
`}var Q="data-spro-tema",W="data-spro-tema-ativo",q="data-spro-tema-estilo";function Z(r,o,t,e){if(!o.ativo){So(r);return}let a=F(o,t),n=r.documentElement;if(!n)return;let i=r.querySelector(`style[${q}]`);i||(i=r.createElement("style"),i.setAttribute(q,""),D(r,i));let s=J(o,a,e);i.textContent!==s&&(i.textContent=s),n.setAttribute(W,""),n.setAttribute(Q,a),n.style.colorScheme=a==="escuro"?"dark":"light"}function So(r){for(let t of r.querySelectorAll(`style[${q}]`))t.remove();let o=r.documentElement;o&&(o.removeAttribute(W),o.removeAttribute(Q),o.style.removeProperty("color-scheme"),o.getAttribute("style")||o.removeAttribute("style"))}var K="data-spro-login";function oo(r,o,t,e){let a=r.documentElement;a&&(o.ativo?a.setAttribute(K,""):a.removeAttribute(K),Z(r,o,t,e))}var ro=window;function yo(){if(ro.__seiProEstiloLogin)return;ro.__seiProEstiloLogin=!0;let r=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null,o=V(localStorage),t=()=>{o&&oo(document,o,r?.matches??!1,G)};t();let e=a=>{o=C(a),X(localStorage,o),t()};chrome.storage.sync.get(y).then(a=>e(a[y])).catch(a=>console.warn("[SEI Pro] estilo avancado (login):",a)),chrome.storage.onChanged.addListener((a,n)=>{n==="sync"&&a[y]&&e(a[y].newValue)}),r?.addEventListener("change",t)}B(document,window).then(r=>{r||yo()});})();
