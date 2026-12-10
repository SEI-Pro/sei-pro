/* GERADO por estilo-avancado/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function to(a){let o=a.head?.querySelector(":scope > meta");return!!o&&o.getAttribute("name")==="seipro-modulo"}function B(a,o){return to(a)?o.SEIPRO_MODULO===void 0:!1}function R(a,o){return new Promise(t=>{let e=()=>!!a.head?.firstElementChild;if(a.readyState!=="loading"||e()){t(B(a,o));return}let r=null,i=()=>{r?.disconnect(),r=null,a.removeEventListener("DOMContentLoaded",i),t(B(a,o))},n=o.MutationObserver;n&&a.documentElement&&(r=new n(()=>{e()&&i()}),r.observe(a.documentElement,{childList:!0,subtree:!0})),a.addEventListener("DOMContentLoaded",i)})}function D(a,o){let t=a.documentElement,e=a.head;e&&e.parentNode===t?t.insertBefore(o,e):(e??t).appendChild(o)}var S="#1f5fbf",eo="#79acff",U="#14181d",io={claro:"#ffffff",escuro:"#1a1d21"},z=4.5,N=[{id:"sei-pro",nome:"SEI Pro",cor:"#1f5fbf"},{id:"oceano",nome:"Oceano",cor:"#0b6e99"},{id:"floresta",nome:"Floresta",cor:"#1f7a4d"},{id:"esmeralda",nome:"Esmeralda",cor:"#0e7c66"},{id:"grafite",nome:"Grafite",cor:"#3a4350"},{id:"vinho",nome:"Vinho",cor:"#8a2a43"},{id:"roxo",nome:"Roxo",cor:"#5b43b8"},{id:"ambar",nome:"\xC2mbar",cor:"#a85d00"},{id:"ardosia",nome:"Ard\xF3sia",cor:"#475c7a"},{id:"preto",nome:"Preto",cor:"#14181d"},{id:"rosa",nome:"Rosa",cor:"#c2417a"},{id:"magenta",nome:"Magenta",cor:"#9c2a8c"},{id:"indigo",nome:"\xCDndigo",cor:"#3949ab"},{id:"turquesa",nome:"Turquesa",cor:"#0a7c86"},{id:"terracota",nome:"Terracota",cor:"#a8452a"},{id:"oliva",nome:"Oliva",cor:"#5a7424"},{id:"cobre",nome:"Cobre",cor:"#8a5a3c"},{id:"azul-petroleo",nome:"Azul-petr\xF3leo",cor:"#1b4f72"}],u={claro:[{id:"padrao",nome:"Branco (padr\xE3o)",cor:"#ffffff"},{id:"gelo",nome:"Gelo",cor:"#f3f6fa"},{id:"creme",nome:"Creme",cor:"#fbf6ea"},{id:"sepia",nome:"S\xE9pia",cor:"#f1e5cc"}],escuro:[{id:"padrao",nome:"Grafite (padr\xE3o)",cor:"#1a1d21"},{id:"azul-noite",nome:"Azul-noite",cor:"#172030"},{id:"preto",nome:"Preto",cor:"#0c0c0d"},{id:"sepia",nome:"S\xE9pia escuro",cor:"#262017"},{id:"musgo",nome:"Musgo",cor:"#1a221d"}]},T=(a,o=0,t=1)=>Math.min(t,Math.max(o,a));function v(a){let o=String(a).trim().toLowerCase(),t=/^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(o);if(t)return[t[1],t[2],t[3]].map(r=>Number.parseInt(r+r,16));let e=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/.exec(o);return e?[e[1],e[2],e[3]].map(r=>Number.parseInt(r,16)):null}var no=a=>`#${a.map(o=>Math.round(T(o,0,255)).toString(16).padStart(2,"0")).join("")}`,j=a=>a<=.04045?a/12.92:((a+.055)/1.055)**2.4,so=a=>a<=.0031308?12.92*a:1.055*a**(1/2.4)-.055;function po(a){let[o,t,e]=a.map(s=>j(s/255)),r=Math.cbrt(.4122214708*o+.5363325363*t+.0514459929*e),i=Math.cbrt(.2119034982*o+.6806995451*t+.1073969566*e),n=Math.cbrt(.0883024619*o+.2817188376*t+.6299787005*e);return[.2104542553*r+.793617785*i-.0040720468*n,1.9779984951*r-2.428592205*i+.4505937099*n,.0259040371*r+.7827717662*i-.808675766*n]}function co(a,o,t){let e=(a+.3963377774*o+.2158037573*t)**3,r=(a-.1055613458*o-.0638541728*t)**3,i=(a-.0894841775*o-1.291485548*t)**3;return[4.0767416621*e-3.3077115913*r+.2309699292*i,-1.2684380046*e+2.6097574011*r-.3413193965*i,-.0041960863*e-.7034186147*r+1.707614701*i]}function f(a){let o=v(a)??v(S),[t,e,r]=po(o),i=Math.hypot(e,r);return{l:t,c:i,h:i<1e-4?0:(Math.atan2(r,e)*180/Math.PI+360)%360}}var _=a=>a.every(o=>o>=-5e-4&&o<=1.0005);function c({l:a,c:o,h:t}){let e=T(a),r=t*Math.PI/180,i=s=>co(e,s*Math.cos(r),s*Math.sin(r)),n=i(o);if(!_(n)){let s=0,d=o;for(let m=0;m<24;m++){let p=(s+d)/2;_(i(p))?s=p:d=p}n=i(s)}return no(n.map(s=>so(T(s))*255))}function P(a){let o=v(a)??[0,0,0],[t,e,r]=o.map(i=>j(i/255));return .2126*t+.7152*e+.0722*r}function x(a,o){let[t,e]=[P(a),P(o)];return(Math.max(t,e)+.05)/(Math.min(t,e)+.05)}function $(a,o,t){let e=v(a)?a:S,{l:r,c:i,h:n}=f(e),s=i<.03;o==="escuro"&&(r=Math.min(r,.42),i*=.85);let d=c({l:r,c:i,h:n}),m=x("#ffffff",d)>=x(U,d)?"#ffffff":U;for(let l=0;l<100&&x(m,d)<z;l++)r+=m==="#ffffff"?-.01:.01,d=c({l:r,c:i,h:n});let h=c({l:r+(o==="escuro"?.05:-.05),c:i,h:n}),k=c({l:r-.08,c:i,h:n}),C=c({l:Math.min(r,.26),c:i*.55,h:n}),g=(typeof t=="string"?[t]:t??[]).filter(l=>v(l)),A=g.length?g:[io[o]],w=l=>Math.min(...A.map(ro=>x(l,ro))),b=f(s?o==="escuro"?eo:S:e),L=o==="escuro"?Math.max(b.l,.7):Math.min(b.l,.55),O=c({l:L,c:b.c,h:b.h});for(let l=0;l<100&&w(O)<z;l++)L+=o==="escuro"?.01:-.01,O=c({l:L,c:b.c,h:b.h});return{barra:d,texto:m,hover:h,borda:k,menu:C,destaque:O}}var y="spro_tema",M="spro_tema_cache",mo=["moderno","duotom","pastilhas","originais"],E={versao:1,ativo:!1,modo:"auto",paleta:"sei-pro",corBarra:S,escurecerDocumentos:!0,tomClaro:"padrao",fundoClaro:u.claro[0].cor,tomEscuro:"padrao",fundoEscuro:u.escuro[0].cor,icones:"moderno"};function H(a,o,t){let e=u[a].find(i=>i.id===o);if(e)return{tom:e.id,cor:e.cor};let r=typeof t=="string"?t.trim().toLowerCase():"";return o==="livre"&&/^#[0-9a-f]{6}$/.test(r)?{tom:"livre",cor:r}:{tom:"padrao",cor:u[a][0].cor}}function I(a){if(typeof a=="string")try{return I(JSON.parse(a))}catch{return{...E}}if(!a||typeof a!="object"||a.versao!==1)return{...E};let o=a,t=o.modo==="claro"||o.modo==="escuro"||o.modo==="auto"?o.modo:E.modo,e=N.find(d=>d.id===o.paleta),r=typeof o.corBarra=="string"?o.corBarra.trim().toLowerCase():"",i=v(r)&&/^#[0-9a-f]{6}$/.test(r)?r:null,n=e?e.id:"livre",s=e?e.cor:i??E.corBarra;return{versao:1,ativo:o.ativo===!0,modo:t,paleta:e||i?n:E.paleta,corBarra:s,escurecerDocumentos:o.escurecerDocumentos!==!1,...(()=>{let d=H("claro",o.tomClaro,o.fundoClaro),m=H("escuro",o.tomEscuro,o.fundoEscuro);return{tomClaro:d.tom,fundoClaro:d.cor,tomEscuro:m.tom,fundoEscuro:m.cor}})(),icones:mo.includes(o.icones)?o.icones:"moderno"}}function F(a,o){return a.modo==="claro"?"claro":a.modo==="escuro"||o?"escuro":"claro"}var G=`/*
 * Telas de login do SEI com o Estilo Avan\xE7ado ligado: a do SIP (sip/login.php) e a do usu\xE1rio externo
 * (controlador_externo.php?acao=usuario_externo_logar). S\xF3 var(--spro-*): nenhuma cor literal
 * (h\xE1 um teste que confere). Tudo sob :root[data-spro-tema-ativo][data-spro-login], marca posta pelo
 * init_estilo_login.js s\xF3 nessas telas.
 *
 * Desenho: a cor da barra desce da barra superior como uma faixa s\xF3lida no ter\xE7o de cima da tela e o cart\xE3o
 * de acesso fica no centro, cruzando a borda da faixa. Duas estruturas:
 *   - SEI 4.x e 5.x: cart\xE3o Bootstrap (#area-cards-login .card), campos .input-group, bot\xE3o #sbmAcessar; no login
 *     do usu\xE1rio externo, o mesmo cart\xE3o com os campos em #frmUsuario/#frmSenha e o bot\xE3o #sbmLogin;
 *   - SEI 3.x: caixa #divAreaRestrita em posi\xE7\xE3o absoluta, com #divSistema (logo do SEI), #divUsuario e #divOpcoes; no
 *     login do usu\xE1rio externo, a caixa #divAutenticacao, com os bot\xF5es e o link dentro de #divUsuario.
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
/* Linha do \xF3rg\xE3o mais alta, com o nome no meio. No SEI 4/5 a faixa #divInfraBarraSistemaLinha (4px, mesma cor)
   fica logo acima do <h6>: o respiro de cima desconta essa faixa. No SEI 3 a linha \xE9 #divInfraBarraSuperior. */
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSistemaLinha {
  height: 4px;
}
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSistema h6.infraCorBarraSuperior {
  padding-top: 4px;
  padding-bottom: 8px;
  line-height: 1.2;
}
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSuperior {
  height: auto;
  padding-top: 7px;
  padding-bottom: 7px;
}
:root[data-spro-tema-ativo][data-spro-login] #divInfraBarraSuperior label {
  display: block;
  line-height: 1.2;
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
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login :is(#divUsuario, #divSenha, #divOrgao, #divContexto, #frmUsuario, #frmSenha) {
  display: flex;
  flex-wrap: nowrap;
  align-items: stretch;
  margin-bottom: 14px !important;
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-login-raio-campo);
  background-color: var(--spro-fundo-2);
  transition: border-color var(--spro-dur) var(--spro-curva), box-shadow var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login :is(#divUsuario, #divSenha, #divOrgao, #divContexto, #frmUsuario, #frmSenha):hover {
  border-color: var(--spro-fraco);
}
:root[data-spro-tema-ativo][data-spro-login] #area-cards-login :is(#divUsuario, #divSenha, #divOrgao, #divContexto, #frmUsuario, #frmSenha):focus-within {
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

/* ---------- SEI 3.x: caixa #divAreaRestrita (SIP) e #divAutenticacao (login do usu\xE1rio externo) ---------- */

/* O SEI 3 emoldura a p\xE1gina (margem e borda na \xE1rea global) e tem div { margin: auto } global */
:root[data-spro-tema-ativo][data-spro-login] body:has(:is(#divAreaRestrita, #frmLogin > #divAutenticacao)) {
  margin: 0;
}
:root[data-spro-tema-ativo][data-spro-login] div.infraAreaGlobal {
  /* \xE9 display: table no SEI 3: largura autom\xE1tica encolheria ao conte\xFAdo; no login externo o infraProcessarResize
     ainda grava a largura no atributo style */
  width: 100% !important;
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
:root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) {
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
:root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) > * {
  margin: 0;
}
/* A logo do SEI 3 \xE9 uma imagem 150x200 com fundo azul pr\xF3prio: vira um ladrilho arredondado sobre a coluna */
:root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) > #divSistema {
  grid-column: 1;
  grid-row: 1 / span 3;
  align-self: center;
  justify-self: center;
  float: none;
  width: 150px;
  height: 200px;
  margin: 24px 0;
  border: 0;
  background-color: transparent !important;
  border-radius: var(--spro-raio-g);
  box-shadow: var(--spro-sombra-2);
}
:root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) > #divUsuario {
  grid-column: 2;
  grid-row: 1;
  float: none;
  width: auto;
  height: auto;
  padding: 28px 28px 8px;
}
:root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) > #divCaptcha {
  grid-column: 2;
  float: none;
  width: auto;
  height: auto;
  padding: 0 28px;
}
:root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) > #divOpcoes {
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
:root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) label {
  color: var(--spro-suave);
  font-family: var(--spro-fonte);
  font-size: 0.82rem;
  font-weight: 600;
}
:root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) .infraTeclaAtalho {
  color: inherit;
}
:root[data-spro-tema-ativo][data-spro-login] #divUsuario label {
  padding: 0 0 6px;
}
:root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) :is(#txtUsuario, #pwdSenha, input.infraText) {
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
:root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) input.infraText:focus {
  border-color: var(--spro-destaque);
  box-shadow: var(--spro-anel);
}
:root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) input[type="checkbox"] {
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

/* Login do usu\xE1rio externo no SEI 3: aviso, bot\xF5es e link ficam dentro de #divUsuario (no SIP ficam em #divOpcoes) */
/* a barra "conex\xE3o n\xE3o segura" e a barra do sistema somam mais altura que no SIP: sem isto sobraria rolagem */
:root[data-spro-tema-ativo][data-spro-login] body:has(#frmLogin > #divAutenticacao) #divInfraAreaDados {
  height: calc(100vh - 110px) !important;
}
:root[data-spro-tema-ativo][data-spro-login] #frmLogin > #divAutenticacao #divAviso {
  padding: 0 0 18px;
  text-align: left;
}
:root[data-spro-tema-ativo][data-spro-login] #frmLogin > #divAutenticacao #spnAviso {
  color: var(--spro-texto);
  font-family: var(--spro-fonte);
  font-size: 1.05rem;
  font-weight: 600;
}
:root[data-spro-tema-ativo][data-spro-login] #frmLogin > #divAutenticacao #divUsuario {
  padding-bottom: 28px;
}
:root[data-spro-tema-ativo][data-spro-login] #frmLogin > #divAutenticacao #divUsuario button {
  margin-top: 6px;
}
:root[data-spro-tema-ativo][data-spro-login] #btnEsqueci {
  height: var(--spro-login-campo);
  padding: 0 16px;
  background: transparent;
  color: var(--spro-texto);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-login-raio-campo);
  font-family: var(--spro-fonte);
  font-size: 0.88rem;
  cursor: pointer;
  transition: border-color var(--spro-dur) var(--spro-curva), background-color var(--spro-dur) var(--spro-curva);
}
:root[data-spro-tema-ativo][data-spro-login] #btnEsqueci:hover {
  background: var(--spro-fundo-2);
  border-color: var(--spro-fraco);
}
:root[data-spro-tema-ativo][data-spro-login] #btnEsqueci:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
:root[data-spro-tema-ativo][data-spro-login] #btnEsqueci * {
  color: inherit;
}
:root[data-spro-tema-ativo][data-spro-login] #lnkCadastro {
  margin-top: 16px;
  color: var(--spro-destaque);
  font-family: var(--spro-fonte);
  font-size: 0.86rem;
  text-decoration: none;
}
:root[data-spro-tema-ativo][data-spro-login] #lnkCadastro:hover {
  text-decoration: underline;
}

/* Telas estreitas (SEI 3): a logo vira uma faixa em cima do formul\xE1rio */
@media (max-width: 560px) {
  :root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) {
    grid-template-columns: 1fr;
    background: linear-gradient(to bottom, var(--spro-fundo-2) 0, var(--spro-fundo-2) 248px, var(--spro-fundo) 248px) !important;
  }
  :root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) > #divSistema {
    grid-column: 1;
    grid-row: auto;
  }
  :root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) > :is(#divUsuario, #divCaptcha, #divOpcoes) {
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
  :root[data-spro-tema-ativo][data-spro-login] :is(#divAreaRestrita, #frmLogin > #divAutenticacao) {
    animation: none;
  }
  :root[data-spro-tema-ativo][data-spro-login] #sbmAcessar,
  :root[data-spro-tema-ativo][data-spro-login] #sbmLogin {
    transition: none;
  }
}
`;function V(a){try{let o=a.getItem(M);return o?I(o):null}catch{return null}}function X(a,o){try{a.setItem(M,JSON.stringify(o))}catch{}}var Y={claro:{"--spro-fundo":"#ffffff","--spro-fundo-2":"#f6f7f9","--spro-fundo-3":"#eceef2","--spro-pagina":"#f3f4f7","--spro-texto":"#1b1f24","--spro-suave":"#5d6772","--spro-fraco":"#6e767f","--spro-borda":"#e3e6eb","--spro-borda-forte":"#cfd4db","--spro-perigo":"#d1352b","--spro-aviso":"#b45c0a","--spro-ok":"#12805c","--spro-tom-azul":"#2563eb","--spro-tom-verde":"#12805c","--spro-tom-ambar":"#b45c0a","--spro-tom-laranja":"#c2410c","--spro-tom-roxo":"#6d4fd8","--spro-tom-rosa":"#be2f78","--spro-tom-ciano":"#0e7490","--spro-sombra-1":"0 1px 2px rgb(16 24 40 / 6%)","--spro-sombra-2":"0 2px 4px -2px rgb(16 24 40 / 8%), 0 6px 14px -4px rgb(16 24 40 / 12%)","--spro-sombra-3":"0 10px 24px -6px rgb(16 24 40 / 18%), 0 24px 56px -12px rgb(16 24 40 / 24%)","--spro-veu":"rgb(17 21 28 / 46%)"},escuro:{"--spro-fundo":"#1a1d21","--spro-fundo-2":"#22262b","--spro-fundo-3":"#2b3036","--spro-pagina":"#141619","--spro-texto":"#e7e9ec","--spro-suave":"#a4abb3","--spro-fraco":"#767e87","--spro-borda":"#2f343a","--spro-borda-forte":"#3d434a","--spro-perigo":"#ff7d73","--spro-aviso":"#e8b04a","--spro-ok":"#4fcf96","--spro-tom-azul":"#7aa8ff","--spro-tom-verde":"#4fcf96","--spro-tom-ambar":"#e8b04a","--spro-tom-laranja":"#fb923c","--spro-tom-roxo":"#ab98ff","--spro-tom-rosa":"#f58bbd","--spro-tom-ciano":"#5fd3e6","--spro-sombra-1":"0 1px 2px rgb(0 0 0 / 30%)","--spro-sombra-2":"0 2px 4px -2px rgb(0 0 0 / 40%), 0 6px 14px -4px rgb(0 0 0 / 45%)","--spro-sombra-3":"0 10px 24px -6px rgb(0 0 0 / 50%), 0 24px 56px -12px rgb(0 0 0 / 60%)","--spro-veu":"rgb(0 0 0 / 58%)"}},uo=["--spro-pagina","--spro-fundo-2","--spro-fundo-3","--spro-borda","--spro-borda-forte"],go=[["--spro-texto",10.5],["--spro-suave",4.8],["--spro-fraco",2.7]];function vo(a,o){let t=Y[a];if(!o||o.toLowerCase()===u[a][0].cor)return t;let e=f(t["--spro-fundo"]),r=f(o),i=a==="escuro"?Math.min(r.l,.27):Math.max(r.l,.88);a==="escuro"&&(r.c=Math.min(r.c,.05));let n=p=>Math.min(1,Math.max(0,p)),s={...t,"--spro-fundo":c({l:i,c:r.c,h:r.h})};for(let p of uo){let h=f(t[p]);s[p]=c({l:n(i+(h.l-e.l)),c:r.c,h:r.h})}let d=s["--spro-fundo-3"],m=a==="escuro"?.01:-.01;for(let[p,h]of go){let k=f(t[p]),C=Math.min(r.c*.6,.035),g=k.l,A=c({l:g,c:C,h:r.h});for(let w=0;w<100&&x(A,d)<h;w++)g=n(g+m),A=c({l:g,c:C,h:r.h});s[p]=A}return s}function fo(a){return["--spro-fundo","--spro-fundo-2","--spro-fundo-3","--spro-pagina"].map(o=>a[o]).filter(Boolean)}var bo={claro:"#ffffff",escuro:"#0a1526"};function xo(a,o){let t=vo(o,o==="escuro"?a.fundoEscuro:a.fundoClaro),e=$(a.corBarra,o,t===Y[o]?t["--spro-fundo"]:fo(t));return{...t,"--spro-barra":e.barra,"--spro-barra-texto":e.texto,"--spro-barra-hover":e.hover,"--spro-barra-borda":e.borda,"--spro-menu":e.menu,"--spro-menu-texto":"#f2f4f7","--spro-destaque":e.destaque,"--spro-destaque-texto":bo[o],"--spro-destaque-suave":"color-mix(in srgb, var(--spro-destaque) 12%, transparent)","--spro-destaque-medio":"color-mix(in srgb, var(--spro-destaque) 22%, transparent)","--spro-anel":"0 0 0 3px color-mix(in srgb, var(--spro-destaque) 30%, transparent)","--spro-raio-p":"6px","--spro-raio":"8px","--spro-raio-g":"12px","--spro-raio-xg":"16px","--spro-fonte":'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',"--spro-dur":"150ms","--spro-curva":"cubic-bezier(0.22, 0.61, 0.36, 1)"}}function J(a,o,t=""){let e=xo(a,o);return`:root[data-spro-tema-ativo] {
${Object.entries(e).map(([i,n])=>`  ${i}: ${n};`).join(`
`)}
  color-scheme: ${o==="escuro"?"dark":"light"};
}
${So(a,o,e)}${t}`}var ho="#spro-grade, #spro-dica-host, .spro-pnl-host, .spro-blk-host, .spro-prz-host, .spro-prj-balao",Ao=["--spro-fundo","--spro-fundo-2","--spro-fundo-3","--spro-pagina","--spro-borda","--spro-borda-forte","--spro-texto","--spro-suave","--spro-fraco","--spro-destaque"];function So(a,o,t){let e=o==="escuro"?a.fundoEscuro:a.fundoClaro;if(!e||e.toLowerCase()===u[o][0].cor)return"";let r=Ao.filter(i=>t[i]).map(i=>`  ${i}: ${t[i]};`);return`:root[data-spro-tema-ativo] :is(${ho}) {
${r.join(`
`)}
}
`}var Q="data-spro-tema",W="data-spro-tema-ativo",q="data-spro-tema-estilo";function Z(a,o,t,e){if(!o.ativo){Eo(a);return}let r=F(o,t),i=a.documentElement;if(!i)return;let n=a.querySelector(`style[${q}]`);n||(n=a.createElement("style"),n.setAttribute(q,""),D(a,n));let s=J(o,r,e);n.textContent!==s&&(n.textContent=s),i.setAttribute(W,""),i.setAttribute(Q,r),i.style.colorScheme=r==="escuro"?"dark":"light"}function Eo(a){for(let t of a.querySelectorAll(`style[${q}]`))t.remove();let o=a.documentElement;o&&(o.removeAttribute(W),o.removeAttribute(Q),o.style.removeProperty("color-scheme"),o.getAttribute("style")||o.removeAttribute("style"))}var K="data-spro-login";function oo(a,o,t,e){let r=a.documentElement;r&&(o.ativo?r.setAttribute(K,""):r.removeAttribute(K),Z(a,o,t,e))}var ao=window;function yo(){if(ao.__seiProEstiloLogin)return;ao.__seiProEstiloLogin=!0;let a=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null,o=V(localStorage),t=()=>{o&&oo(document,o,a?.matches??!1,G)};t();let e=r=>{o=I(r),X(localStorage,o),t()};chrome.storage.sync.get(y).then(r=>e(r[y])).catch(r=>console.warn("[SEI Pro] estilo avancado (login):",r)),chrome.storage.onChanged.addListener((r,i)=>{i==="sync"&&r[y]&&e(r[y].newValue)}),a?.addEventListener("change",t)}R(document,window).then(a=>{a||yo()});})();
