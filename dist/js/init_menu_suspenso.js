/* GERADO por menu-suspenso/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{function G(e,a){let n=e;if(typeof e=="string"){if(!e.trim())return;try{n=JSON.parse(e)}catch{return}}return!Array.isArray(n)||n.length===0?void 0:n.map(r=>r?.configGeral).find(Array.isArray)?.find(r=>r?.name===a)?.value}function A(e,a){let n=G(e,a);return n===!0||n===1||n==="1"}function W(e){let a=e.head?.firstElementChild;return!!a&&a.localName==="meta"&&a.getAttribute("name")==="seipro-modulo"}function O(e,a){return W(e)?a.SEIPRO_MODULO===void 0:!1}var F={novo:"#divInfraBarraSistemaPadraoE, #lnkInfraMenuSistema",antigo:"#divInfraBarraSistemaE, #lnkInfraMenuSistema"};function C(e){return e.getElementById("divInfraAreaTelaE")?e.querySelector("#divInfraSidebarMenu ul#infraMenu")?"novo":"antigo":null}var M=e=>e==="novo"?"divInfraBarraSistemaPadraoE":"divInfraBarraSistemaE",p=e=>e.getElementById("divInfraAreaTelaE"),E=e=>F[e],D=768,B=e=>(e.defaultView?.innerWidth??D)>=D,T="div.barraBotoesSEI",j=8;function P(e,a,n,o){return!e||a.left>=o||a.bottom<=n?0:Math.ceil(a.bottom-n+j)}var R="data-spro-menu-suspenso",V="data-spro-menu",y="seiSlim_hidemenu",h="--spro-menu-recuo",w="data-spro-menu-sem-animacao",J="Abrir ou fechar o menu";function _(e){let a=e.documentElement,n=null,o=!1,r=!1,c=new Map;function x(){return n?[...e.querySelectorAll(E(n))]:[]}function g(){a.setAttribute(V,o?"aberto":"fechado");for(let t of x())t.setAttribute("aria-expanded",String(o))}function u(){let t=p(e),i=e.defaultView;if(!t)return;let s=0;if(n==="novo"&&i){let m=t.getBoundingClientRect();for(let l of e.querySelectorAll(T)){let d=i.getComputedStyle(l).position,b=l.getBoundingClientRect();s=Math.max(s,P(d==="fixed"||d==="sticky",b,m.top,m.width))}}s?t.style.setProperty(h,`${s}px`):t.style.removeProperty(h)}function L(){n&&(o=!0,g(),u(),e.defaultView?.addEventListener("scroll",u,!0),e.defaultView?.addEventListener("resize",u))}function f(){n&&(o=!1,g(),e.defaultView?.removeEventListener("scroll",u,!0),e.defaultView?.removeEventListener("resize",u))}function v(){o?f():L()}function S(t){let i=t.target;!i||typeof i.closest!="function"||!n||!B(e)||(i.closest(E(n))?(t.preventDefault(),t.stopImmediatePropagation(),v()):o&&!p(e)?.contains(i)&&f())}function I(t){t.key==="Escape"&&o&&!t.defaultPrevented&&f();let i=t.target;(t.key==="Enter"||t.key===" ")&&n&&i?.id===M(n)&&(t.preventDefault(),v())}function z(){if(n=C(e),!n)return;a.setAttribute(R,n);for(let s of x()){let m=[],l=(d,b)=>{s.hasAttribute(d)||(s.setAttribute(d,b),m.push(d))};l("aria-controls","divInfraAreaTelaE"),s.id.startsWith("divInfraBarra")&&(l("role","button"),l("tabindex","0"),l("aria-label",J)),c.set(s,m)}n==="antigo"&&e.body&&!e.body.classList.contains(y)&&(e.body.classList.add(y),r=!0),e.addEventListener("click",S,!0),e.addEventListener("keydown",I),o=!1,a.setAttribute(w,""),g();let t=e.defaultView,i=()=>a.removeAttribute(w);t?.requestAnimationFrame?t.requestAnimationFrame(()=>t.requestAnimationFrame(i)):setTimeout(i,50)}function k(){e.defaultView?.removeEventListener("scroll",u,!0),e.defaultView?.removeEventListener("resize",u),p(e)?.style.removeProperty(h),e.removeEventListener("click",S,!0),e.removeEventListener("keydown",I);for(let[t,i]of c){t.removeAttribute("aria-expanded");for(let s of i)t.removeAttribute(s)}c.clear(),r&&e.body?.classList.remove(y),r=!1,a.removeAttribute(R),a.removeAttribute(V),a.removeAttribute(w),n=null,o=!1}return{configurar(t){t!==(n!==null)&&(t?z():k())},abrir:L,fechar:f,alternar:v,aberto:()=>o,encerrar:k}}var q=`/* Tudo vale s\xF3 com o atributo que o content script p\xF5e no <html>: desligada, a p\xE1gina \xE9 a do SEI. */

/* Abaixo de 768px o SEI usa o menu de celular dele e nada daqui vale. */
@media (min-width: 768px) {
  /* \u2630 no bloco do logo (o SEI novo e o antigo trazem o bloco; o \xEDcone \xE9 desenhado aqui, sem fonte de \xEDcones). */
  :root[data-spro-menu-suspenso] :is(#divInfraBarraSistemaPadraoE, #divInfraBarraSistemaE) {
    cursor: pointer;
  }
  :root[data-spro-menu-suspenso] :is(#divInfraBarraSistemaPadraoE, #divInfraBarraSistemaE)::before {
    content: '';
    display: inline-block;
    flex: none;
    align-self: center;
    vertical-align: middle;
    width: 30px;
    height: 30px;
    margin-right: 12px;
    background: #fff;
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M3 6h18M3 12h18M3 18h18' stroke='black' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E") center / contain no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M3 6h18M3 12h18M3 18h18' stroke='black' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E") center / contain no-repeat;
  }
  /* O bot\xE3o nativo de exibir/ocultar menu do SEI 5 (link redondo ao lado do logo) d\xE1 lugar ao \u2630: um s\xF3 bot\xE3o. */
  :root[data-spro-menu-suspenso] #divInfraMenuSistema {
    display: none;
  }

  /* SEI 4.1+ e 5: a coluna do menu sai do fluxo e o conte\xFAdo ocupa a largura toda. */
  :root[data-spro-menu-suspenso='novo'] #divInfraAreaTela {
    position: relative;
  }
  :root[data-spro-menu-suspenso='novo'] #divInfraAreaTelaE {
    position: absolute;
    /* Ajuste fino medido: o menu e a barra de a\xE7\xF5es fixa terminam alinhados \xE0 borda da barra superior. */
    top: 4px;
    bottom: 0;
    left: 0;
    z-index: 1030;
    width: min(320px, 85vw) !important;
    min-width: 0 !important;
    max-width: none !important;
    overflow-y: auto !important;
    padding-top: var(--spro-menu-recuo, 0);
    transform: translateX(-100%);
    visibility: hidden;
    transition: transform 0.18s ease, visibility 0s linear 0.18s;
  }
  :root[data-spro-menu-suspenso='novo'][data-spro-menu='aberto'] #divInfraAreaTelaE {
    transform: none;
    visibility: visible;
    box-shadow: 4px 0 18px rgba(0, 0, 0, 0.35);
    transition: transform 0.18s ease;
  }
  :root[data-spro-menu-sem-animacao] #divInfraAreaTelaE {
    transition: none !important;
  }
  :root[data-spro-menu-suspenso='novo'] div.barraBotoesSEI.fixed {
    margin-top: -2px !important;
  }
  :root[data-spro-menu-suspenso='novo'] #divInfraAreaTelaD {
    display: block !important;
    width: auto !important;
    min-width: 0 !important;
    max-width: none !important;
    padding-left: 1rem !important;
  }
  @media (prefers-reduced-motion: reduce) {
    :root[data-spro-menu-suspenso='novo'] #divInfraAreaTelaE,
    :root[data-spro-menu-suspenso='novo'][data-spro-menu='aberto'] #divInfraAreaTelaE {
      transition: none;
    }
  }
}

/* SEI 3 e 4.0: a coluna flutuante vira camada, como o legado fazia. */
:root[data-spro-menu-suspenso='antigo'] #divInfraAreaTelaE {
  position: absolute;
  z-index: 99999;
  background: #fff;
  box-shadow: 3px 3px 5px 0 #8686868a;
}
:root[data-spro-menu-suspenso='antigo'][data-spro-menu='fechado'] #divInfraAreaTelaE {
  display: none;
}
:root[data-spro-menu-suspenso='antigo'] #divInfraAreaTelaD {
  width: 99%;
}
`;var N="menususpenso";function U(){if(O(document,window)||!document.getElementById("divInfraAreaTelaE"))return;let e=document.createElement("style");e.textContent=q,document.head.append(e);let a=_(document),n=!1,o=(r,c)=>{c!=="sync"||!("dataValues"in r)||(n=!0,a.configurar(A(r.dataValues.newValue,N)))};chrome.storage.onChanged.addListener(o),chrome.storage.sync.get("dataValues").then(r=>{n||a.configurar(A(r.dataValues,N))}).catch(()=>{}),window.addEventListener("pagehide",r=>{r.persisted||(chrome.storage.onChanged.removeListener(o),a.encerrar(),e.remove())})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",U,{once:!0}):U();})();
