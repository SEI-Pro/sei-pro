/* GERADO por grade-controle/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{function Ki(o){let e={};for(let[r,t]of Object.entries(o)){let a={};t&&"newValue"in t&&(a.novo=t.newValue),t&&"oldValue"in t&&(a.antigo=t.oldValue),e[r]=a}return e}function $r(o,e){return{obter:async(r=null)=>await o.get(r),gravar:async r=>{await o.set(r)},remover:async r=>{await o.remove(r)},chaves:typeof o.getKeys=="function"?async()=>await o.getKeys():void 0,aoMudar(r){let t=(a,n)=>{n===e&&r(Ki(a))};try{chrome.storage.onChanged.addListener(t)}catch{}return()=>{try{chrome.storage.onChanged.removeListener(t)}catch{}}}}}var ma=o=>String(o).padStart(2,"0");function Ko(o=new Date){return`${o.getFullYear()}-${ma(o.getMonth()+1)}-${ma(o.getDate())}`}function $e(o){let e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o);if(!e)throw new Error(`Data inv\xE1lida: ${o}`);return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]),12)}function qo(o,e){return Math.round(($e(e).getTime()-$e(o).getTime())/864e5)}function Ao(o){let[e,r,t]=o.split("-");return`${t}/${r}/${e}`}function fa(o,e){let r=o;if(typeof o=="string"){if(!o.trim())return;try{r=JSON.parse(o)}catch{return}}return!Array.isArray(r)||r.length===0?void 0:r.map(a=>a?.configGeral).find(Array.isArray)?.find(a=>a?.name===e)?.value}function ga(o,e){let r=fa(o,e);return!(r===!1||r===0||r==="")}function ha(o,e){let r=fa(o,e);return r===!0||r===1||r==="1"}function ba(o){try{return!!o.getItem("darkModePro")}catch{return!1}}function va(o){let e=o.documentElement?.getAttribute("data-spro-tema");return e==="claro"||e==="escuro"?e:null}function xa(o,e){let r=o.defaultView?.MutationObserver??globalThis.MutationObserver;if(typeof r!="function"||!o.documentElement)return()=>{};let t=new r(e);return t.observe(o.documentElement,{attributes:!0,attributeFilter:["data-spro-tema"]}),()=>t.disconnect()}function Aa(o=crypto){if(typeof o.randomUUID=="function")return o.randomUUID();let e=o.getRandomValues(new Uint8Array(16));e[6]=(e[6]??0)&15|64,e[8]=(e[8]??0)&63|128;let r=[...e].map(t=>t.toString(16).padStart(2,"0")).join("");return`${r.slice(0,8)}-${r.slice(8,12)}-${r.slice(12,16)}-${r.slice(16,20)}-${r.slice(20)}`}var Ea=`/*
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
`;function d(o,e={},...r){let t=document.createElement(o);for(let[a,n]of Object.entries(e))n===void 0||n===!1||(typeof n=="function"?t.addEventListener(a.replace(/^on/,""),n):n===!0?t.setAttribute(a,""):a==="class"?t.className=n:a==="value"&&o==="textarea"?t.value=n:t.setAttribute(a,n));for(let a of r)a!=null&&a!==!1&&t.append(a);return t}var Eo={fill:"currentColor",stroke:"none"},ya="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",Pa={estrela:[["path",{d:ya}]],estrelaCheia:[["path",{d:ya,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...Eo}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...Eo}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...Eo}],["circle",{cx:"12",cy:"12",r:"1.4",...Eo}],["circle",{cx:"19",cy:"12",r:"1.4",...Eo}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...Eo}],["circle",{cx:"15",cy:"6",r:"1.3",...Eo}],["circle",{cx:"9",cy:"12",r:"1.3",...Eo}],["circle",{cx:"15",cy:"12",r:"1.3",...Eo}],["circle",{cx:"9",cy:"18",r:"1.3",...Eo}],["circle",{cx:"15",cy:"18",r:"1.3",...Eo}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},uu=Object.keys(Pa);function q(o,e=18,r=document){let t="http://www.w3.org/2000/svg",a=r.createElementNS(t,"svg"),n={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[s,i]of Object.entries(n))a.setAttribute(s,i);for(let[s,i]of Pa[o]){let c=r.createElementNS(t,s);for(let[l,u]of Object.entries(i))c.setAttribute(l,u);a.append(c)}return a}function Sa(o,e,r,t=1e4){let a=URL.createObjectURL(new Blob([e],{type:r})),n=d("a",{href:a,download:o});document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(a),t).unref?.()}var N=class extends Error{codigo;detalhe;constructor(e,r,t){super(r),this.name="ErroSei",this.codigo=e,this.detalhe=t}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function Lo(o){if(o instanceof N)return o;if(o instanceof DOMException&&o.name==="AbortError")return new N("CANCELADO","Opera\xE7\xE3o cancelada.");let e=o instanceof Error?o.message:String(o);return new N("SEI_REDE",`Falha ao falar com o SEI: ${e}`)}var Yi={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function j(o){return o.includes("&")?o.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(e,r)=>{let t=r[0]==="#"?r[1]==="x"||r[1]==="X"?parseInt(r.slice(2),16):parseInt(r.slice(1),10):Yi[r];return t===void 0||Number.isNaN(t)?e:String.fromCodePoint(t)}):o}var wa={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var Da=null;function Te(o){return Da?Da(o):new DOMParser().parseFromString(o,"text/html")}function H(o){return(o?.textContent??"").replace(/\s+/g," ").trim()}var Zi={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function Tr(o,e){let r=o[e],t="";for(e+=1;e<o.length;){let a=o[e];if(a==="\\"){let n=o[e+1];if(n==="u"&&/^[0-9a-fA-F]{4}$/.test(o.slice(e+2,e+6))){t+=String.fromCharCode(parseInt(o.slice(e+2,e+6),16)),e+=6;continue}t+=Zi[n]??n,e+=2;continue}if(a===r)return[t,e+1];t+=a,e+=1}return[t,e]}function _e(o,e){let r=[],t=e;for(;t<o.length;){let a=o[t];if(a===")")return[r,t+1];if(a===","||/\s/.test(a)){t+=1;continue}if(a==='"'||a==="'"){let[i,c]=Tr(o,t);r.push(i),t=c;continue}let n=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(o.slice(t,t+32));if(n){let i=n[1];r.push(i==="null"?null:i==="true"?!0:i==="false"?!1:Number(i)),t+=i.length;continue}let s=0;for(;t<o.length;){let i=o[t];if(i==="(")s+=1;else if(i===")"){if(s===0)break;s-=1}else if(i===","&&s===0)break;t+=1}r.push(null)}return[r,t]}function go(o,e){let r=[],t=new RegExp(`\\b${e}\\(`,"g");for(let a of o.matchAll(t)){let[n]=_e(o,a.index+a[0].length);r.push(n)}return r}function V(o){return typeof o=="string"?j(o):o==null?"":String(o)}var oc=/controlador(?:_ajax)?\.php\?acao=[^"'\s<>\\]*?infra_hash=[0-9a-f]{64,192}/g;function ko(o){let e=new Set;for(let r of o.replace(/&amp;/g,"&").matchAll(oc))e.add(r[0]);return[...e]}function Y(o){let e=o.indexOf("?");return new URLSearchParams(e>=0?o.slice(e+1):"")}function so(o,e,r={}){let t=Array.isArray(o)?o:ko(o);for(let a of t){let n=Y(a),s=n.get("acao")??"";if(!(typeof e=="string"?s!==e:!e.test(s))&&Object.entries(r).every(([i,c])=>n.get(i)===c))return a}return null}function Ma(o,e){let r=[...o.doc.querySelectorAll("#infraMenu a[href], #main-menu a[href], .infraMenu a[href]")].map(s=>s.getAttribute("href")??"").join(`
`),t=ko(r).filter(s=>Y(s).get("acao")===e),n=(t.length?t:ko(o.html).filter(s=>Y(s).get("acao")===e)).sort((s,i)=>[...Y(s).keys()].length-[...Y(i).keys()].length)[0];if(!n)throw new N("SEI_ACAO_INDISPONIVEL",`O menu do SEI n\xE3o oferece "${e}" para este usu\xE1rio.`);return n}function ec(o){let e=new Map;for(let r of o.matchAll(/Nos\[(\d+)\]\s*=\s*new\s+infraArvoreNo\(/g)){let[t]=_e(o,r.index+r[0].length);e.set(Number(r[1]),{indice:Number(r[1]),args:t,props:{}})}for(let r of o.matchAll(/Nos\[(\d+)\]\.(\w+)\s*=\s*(['"])/g)){let t=e.get(Number(r[1]));if(!t)continue;let[a]=Tr(o,r.index+r[0].length-1);t.props[r[2]]=a}return[...e.values()].sort((r,t)=>r.indice-t.indice)}function rc(o){let e=[];for(let r of o.matchAll(/new\s+infraArvoreAcao\(/g)){let[t]=_e(o,r.index+r[0].length);e.push({tipo:V(t[0]),idPai:V(t[2]),href:V(t[3]),titulo:V(t[5]),icone:V(t[6]),extra:t[8]==null?void 0:V(t[8])})}return e}function Ca(o,e){let r=o.find(s=>s.tipo==="NIVEL_ACESSO"&&s.idPai===e);if(!r)return{nivel:"publico"};let[t,...a]=r.titulo.split(`
`);return{nivel:/sigilos/i.test(t)||/sigiloso/.test(r.icone)?"sigiloso":"restrito",hipotese:a.join(" ").trim()||void 0}}function Oa(o){return[...new Set([...o.matchAll(/<img[^>]*\btitle="([^"]+)"/g)].map(e=>V(e[1])))]}function La(o){return[...new Set([...o.matchAll(/onclick=\\?"([A-Za-z_]\w*)\(/g)].map(e=>e[1]))]}var tc=/\s*\(\d{5,}\)\s*$/;function ac(o,e){return o.filter(r=>r.args[0]==="DOCUMENTO").map(r=>{let t=V(r.args[1]),a=V(r.args[5]),n=V(r.args[7]),s=(r.props.src??"").replace(/&amp;/g,"&"),i=e.find(f=>f.tipo==="ASSINATURA"&&f.idPai===t),{nivel:c,hipotese:l}=Ca(e,t),u=(/documento_([a-z0-9]+)\.svg/.exec(n)?.[1]??"interno").replace("cancelado","interno");return{id:t,numero:V(r.args[15])||(/\((\d{5,})\)\s*$/.exec(a)?.[1]??""),titulo:a.replace(tc,""),rotulo:a,icone:n,pasta:r.args[2]&&String(r.args[2]).startsWith("PASTA")?String(r.args[2]):null,externo:/documento_download_anexo/.test(s)||!/documento_interno|documento_cancelado|formulario|email/.test(n),formato:u,nivel:c,hipotese:l,assinado:!!i,assinaturas:i?i.titulo.split(`
`).slice(1).filter(Boolean):[],cancelado:/documento_cancelado/.test(n),unidadeGeradora:e.find(f=>f.tipo==="UNIDADE_GERADORA"&&f.idPai===t)?.extra,link:V(r.args[3]).replace(/&amp;/g,"&"),src:s,acoes:ko(r.props.acoes??""),botoes:Oa(r.props.acoes??""),funcoes:La(r.props.acoes??"")}})}function nc(o){let e=o.html,r=ec(e),t=rc(e),a=r.find(c=>c.args[0]==="PROCESSO");if(!a)throw new N("SEI_VERSAO_NAO_SUPORTADA","A \xE1rvore do processo n\xE3o tem o n\xF3 do processo.");let n=V(a.args[1]),s=Ca(t,n),i=ac(r,t);return{idProcedimento:n,protocolo:V(a.args[5])||V(a.args[15]),tipo:V(a.args[6]),nivel:s.nivel,hipotese:s.hipotese,marcadores:t.filter(c=>c.tipo==="MARCADOR"&&c.idPai===n).map(c=>c.titulo.replace(/^Marcador\n/,"").replace(/\n/g," \u2014 ")),documentos:i,acoesProcesso:ko(a.props.acoes??""),botoesProcesso:Oa(a.props.acoes??""),funcoesProcesso:La(a.props.acoes??""),linkProcesso:V(a.args[3]).replace(/&amp;/g,"&"),sinais:t.filter(c=>c.idPai===n),links:ko(e),pagina:o}}async function ka(o,e,r){let t=await o.obter(e,r);if(!/acao=procedimento_visualizar/.test(t.url)){let a=t.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!a)throw new N("SEI_NAO_ENCONTRADO","N\xE3o foi poss\xEDvel abrir a \xE1rvore do processo.");t=await o.obter(a,r)}if(/infraArvoreNo\("PASTA"/.test(t.html)){let a=so(t.html,"procedimento_visualizar")&&ko(t.html).find(n=>/abrir_pastas=1/.test(n));a&&(t=await o.obter(a,r))}return nc(t)}function vo(o,e,r){if(r){let t=o.documentos.find(a=>a.id===r);return t?so(t.acoes,e):null}return so(o.acoesProcesso,e)??so(o.links,e,{id_procedimento:o.idProcedimento})}function _r(o){return vo(o,"acompanhamento_gerenciar")??vo(o,"acompanhamento_cadastrar")}function uo(o,e,r){let t=(e??"").trim(),a=(r??"").trim();return r===void 0||t===a?[]:[{campo:o,antes:t,depois:a}]}var me={publico:"0",restrito:"1"},ze={0:"P\xFAblico",1:"Restrito",2:"Sigiloso"};function zr(o){let e=/<label\b[^>]*\bid=["']lblHipoteseLegal["'][^>]*>/i.exec(o.pagina.html)?.[0];return e?/\bclass=["'][^"']*\binfraLabelObrigatorio\b/i.test(e):!0}async function fe(o,e,r,t){let a=/controlador_ajax\.php\?acao_ajax=hipotese_legal_select[^'"]*/.exec(e.pagina.html)?.[0];return a?o.ajax(j(a),[["primeiroItemValor","null"],["primeiroItemDescricao"," "],["valorItemSelecionado",""],["staNivelAcesso",r]],{sinal:t}):e.opcoes("selHipoteseLegal").filter(n=>n.valor!=="null").map(n=>({id:n.valor,texto:n.texto}))}var $a="\xA5",qr="\xB1";function Ia(o){return o.map(e=>`${e.id}${qr}${e.texto}`).join($a)}function sc(o){return o?o.split($a).map(e=>{let[r,...t]=e.split(qr);return{id:r,texto:t.join(qr)}}):[]}function Na(o){let e=[];for(let r of o.matchAll(/new\s+infraLupaSelect\(\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g))e.push([r[1],r[2]]);return e}var B=class o{constructor(e,r,t){this.http=e;this.pagina=r;this.elemento=t,this.id=t.id,this.action=(t.getAttribute("action")??"").replace(/&amp;/g,"&"),this.campos=ic(t),this.sincronizarLupas()}id;action;campos;elemento;static async abrir(e,r,t,a){let n=await e.obter(r,a);return o.de(n,t,e)}static de(e,r,t=null){let a=e.doc.querySelector(r);if(!a)throw new N("SEI_VERSAO_NAO_SUPORTADA",`A tela do SEI n\xE3o tem o formul\xE1rio esperado (${r}).`,H(e.doc.querySelector("title")));return new o(t,e,a)}pares(){return this.campos.map(e=>[e.nome,e.valor])}valor(e){return this.campos.find(r=>r.nome===e)?.valor}tem(e){return this.elemento.querySelector(`[name="${e}"]`)!==null||this.campos.some(r=>r.nome===e)}opcoes(e){let r=this.elemento.querySelector(`select[name="${e}"], select#${Ra(e)}`);return r?[...r.querySelectorAll("option")].map(t=>({valor:t.getAttribute("value")??H(t),texto:H(t),selecionada:t.hasAttribute("selected")})):[]}definir(e){for(let[r,t]of Object.entries(e)){if(t===void 0)continue;if(t===null){this.campos=this.campos.filter(n=>n.nome!==r);continue}let a=this.campos.find(n=>n.nome===r);a?a.valor=t:this.campos.push({nome:r,valor:t})}return this}escolher(e,r){let t=this.opcoes(e),a=ao(r),n=t.find(s=>s.valor===r)??t.find(s=>ao(s.texto)===a)??Hr(t.filter(s=>ao(s.texto).includes(a)));if(!n)throw new N("ARGUMENTO_INVALIDO",`"${r}" n\xE3o \xE9 uma op\xE7\xE3o de ${e}.`,t.slice(0,40).map(s=>s.texto).join(" | "));return this.definir({[e]:n.valor}),n}linhas(e){return[...this.elemento.querySelectorAll(`${e} tr`)].filter(r=>r.querySelector("input[type=checkbox]"))}itensLupa(e){let r=this.hiddenDaLupa(e);return r?sc(this.valor(r)??""):[]}definirLupa(e,r){let t=this.hiddenDaLupa(e);if(!t)throw new N("SEI_VERSAO_NAO_SUPORTADA",`A lupa ${e} n\xE3o existe nesta tela.`);return this.definir({[t]:Ia(r)}),this.campos=this.campos.filter(a=>a.nome!==e&&a.nome!==`${e}[]`),this}async enviar(e={}){if(!this.http)throw new N("SEI_RESPOSTA_INESPERADA","Formul\xE1rio sem transporte HTTP.");if(!this.action)throw new N("SEI_VERSAO_NAO_SUPORTADA",`O formul\xE1rio ${this.id} n\xE3o tem action.`);let r=this.pares();e.botao&&r.push(this.botaoDeEnvio(e.botao));let t=await this.http.enviar(this.action,r,e);if(e.sucesso&&!e.sucesso(t))throw new N("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o confirmou ${e.operacao??"a opera\xE7\xE3o"}.`,`${H(t.doc.querySelector("title"))} \u2014 ${t.url.replace(/infra_hash=\w+/,"infra_hash=\u2026")}`);return t}botaoDeEnvio(e){let r=this.elemento.querySelector(`[name="${e}"]`)??Hr([...this.elemento.querySelectorAll('button[type="submit"][name^="sbm"], input[type="submit"][name^="sbm"]')]);return r?[r.getAttribute("name")??e,r.getAttribute("value")??H(r)??e]:[e,e]}hiddenDaLupa(e){let r=Na(this.pagina.html).find(([t])=>t===e);return r?r[1]:null}sincronizarLupas(){for(let[e,r]of Na(this.pagina.html)){let t=this.elemento.querySelector(`select#${Ra(e)}`);if(!t)continue;let a=[...t.querySelectorAll("option")].map(n=>({id:n.getAttribute("value")??"",texto:H(n)}));(this.valor(r)??"")||this.definir({[r]:Ia(a)}),this.campos=this.campos.filter(n=>n.nome!==e&&n.nome!==`${e}[]`)}}};function ic(o){let e=[];for(let r of o.querySelectorAll("input, select, textarea")){let t=r.getAttribute("name");if(!t||r.hasAttribute("disabled"))continue;let a=r.tagName.toLowerCase();if(a==="input"){let n=(r.getAttribute("type")??"text").toLowerCase();if(["submit","button","image","reset","file"].includes(n)||(n==="checkbox"||n==="radio")&&!r.hasAttribute("checked"))continue;e.push({nome:t,valor:r.getAttribute("value")??(n==="checkbox"||n==="radio"?"on":"")})}else if(a==="textarea")e.push({nome:t,valor:r.textContent??""});else{let n=[...r.querySelectorAll("option")],s=n.filter(l=>l.hasAttribute("selected")),i=r.hasAttribute("multiple"),c=s.length?s:!i&&n.length?[n[0]]:[];for(let l of c)e.push({nome:t,valor:l.getAttribute("value")??H(l)})}}return e}function ao(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function Vr(o,e,r){let t=ao(e),a=o.find(n=>n.id===e)??o.find(n=>ao(n.texto)===t)??Hr(o.filter(n=>ao(n.texto).includes(t)));if(!a)throw new N("ARGUMENTO_INVALIDO",`${r} "${e}" n\xE3o encontrado(a) ou amb\xEDguo(a).`,o.slice(0,40).map(n=>n.texto).join(" | "));return a}function Hr(o){return o.length===1?o[0]:void 0}function Ra(o){return o.replace(/([^\w-])/g,"\\$1")}var cc={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function qe(o,e="texto"){let r="";for(let t of o){let a=t.codePointAt(0);if(a<=255){r+=t;continue}let n=cc[t];if(e==="html"){r+=n===""?"":`&#${a};`;continue}if(n!==void 0){r+=n;continue}let s=t.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");r+=[...s].every(i=>i.codePointAt(0)<=255)?s:""}return r}var lc=/[A-Za-z0-9\-_.*]/;function Ta(o){let e="";for(let r of o)r===" "?e+="+":lc.test(r)?e+=r:e+="%"+r.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return e}function _a(o,e={}){return o.map(([r,t])=>{let a=e[r]??"texto";return`${Ta(qe(r))}=${Ta(qe(t??"",a))}`}).join("&")}function za(o){let e=r=>encodeURIComponent(qe(r)).replace(/%20/g,"+");return o.map(([r,t])=>`${e(r)}=${e(t??"")}`).join("&")}var qa="application/x-www-form-urlencoded";function Fr(o){let e=o instanceof Uint8Array?o:new Uint8Array(o),r=[],t=16384;for(let a=0;a<e.length;a+=t){let n=e.subarray(a,a+t),s=new Array(n.length);for(let i=0;i<n.length;i+=1)s[i]=wa[n[i]]??n[i];r.push(String.fromCharCode(...s))}return r.join("")}var Ha="application/x-www-form-urlencoded; charset=ISO-8859-1";function jr(o,e){let r=e==="assunto"?"arrAssuntosNegados":"arrInteressadosNegados",t=e==="assunto"?"id_assunto":"id_contato",a=new RegExp(`${r}\\[\\d+\\]\\s*=\\s*\\{\\s*${t}\\s*:\\s*['"]([^'"]*)['"]\\s*,\\s*sigla_unidade\\s*:\\s*['"]([^'"]*)['"]`,"g"),n=new Map;for(let s of o.matchAll(a))n.set(s[1],s[2]);return n}async function dc(o,e,r){let t=vo(e,"documento_escolher_tipo");if(!t)throw new N("SEI_ACAO_INDISPONIVEL",`N\xE3o \xE9 poss\xEDvel incluir documento no processo ${e.protocolo} (fechado na unidade?).`);let a=await B.abrir(o.http,t,"#frmDocumentoEscolherTipo",{sinal:r});if(a.tem("hdnFiltroSerie")&&a.valor("hdnFiltroSerie")!=="T"){let n=await a.definir({hdnFiltroSerie:"T"}).enviar({sinal:r});a=B.de(n,"#frmDocumentoEscolherTipo",o.http)}return a}function uc(o){let e=new Map;for(let r of o.doc.querySelectorAll("[onclick*='escolher(']")){let t=/escolher\((-?\d+)\)/.exec(r.getAttribute("onclick")??"")?.[1];t&&!e.has(t)&&e.set(t,H(r))}for(let r of o.doc.querySelectorAll("a[href*='id_serie=']")){let t=Y(r.getAttribute("href")??"").get("id_serie");t&&!e.has(t)&&e.set(t,H(r))}return[...e].filter(([,r])=>r).map(([r,t])=>({id:r,nome:t}))}async function Va(o,e,r){let t=await o.arvore(e,{sinal:r});return uc((await dc(o,t,r)).pagina)}var Fa={tipos_processo:{acao:"procedimento_alterar",form:"#frmProcedimentoCadastro",campo:"selTipoProcedimento"},hipoteses_legais:{acao:"procedimento_alterar",form:"#frmProcedimentoCadastro",campo:"selHipoteseLegal"},usuarios:{acao:"procedimento_atribuicao_cadastrar",form:"#frmAtividadeAtribuir",campo:"selAtribuicao"},marcadores:{acao:"andamento_marcador_gerenciar",form:"#frmAndamentoMarcadorCadastro",campo:"selMarcador"},grupos_acompanhamento:{acao:"acompanhamento_gerenciar",form:"#frmAcompanhamentoCadastro",campo:"selGrupoAcompanhamento"}};async function ja(o,e,r,t={}){let a;if(e==="tipos_documento")a=(await Va(o,r,t.sinal)).map(s=>({id:s.id,nome:s.nome}));else{let s=Fa[e];if(!s)throw new N("ARGUMENTO_INVALIDO",`Lista desconhecida: ${e}.`,Object.keys(Fa).concat("tipos_documento").join(" | "));let i=await o.arvore(r,{sinal:t.sinal}),c=e==="grupos_acompanhamento"?_r(i):vo(i,s.acao);if(!c)throw new N("SEI_ACAO_INDISPONIVEL",`Para listar ${e} use um processo aberto na sua unidade.`);if(e==="marcadores"&&(c=so((await o.http.obter(c,{sinal:t.sinal,aceitarValidacao:!0})).html,"andamento_marcador_cadastrar"),!c))throw new N("SEI_VERSAO_NAO_SUPORTADA","Tela de marcadores n\xE3o reconhecida.");let l=await B.abrir(o.http,c,s.form,{sinal:t.sinal,aceitarValidacao:!0});a=e==="hipoteses_legais"?(await fe(o,l,"1",t.sinal)).map(u=>({id:u.id,nome:u.texto})):l.opcoes(s.campo).filter(u=>u.valor&&u.valor!=="null"&&u.texto).map(u=>({id:u.valor,nome:u.texto}))}let n=t.filtro?ao(t.filtro):"";return n?a.filter(s=>ao(s.nome).includes(n)):a}function Ga(o,e){let r=o.valor(e);return o.opcoes(e).find(t=>t.valor===r&&r!=="null")?.texto??""}async function pc(o,e,r){let t=vo(e,"procedimento_alterar"),a=t??vo(e,"procedimento_consultar");if(!a)throw new N("SEI_ACAO_INDISPONIVEL",`O SEI n\xE3o oferece a consulta do processo ${e.protocolo} para voc\xEA.`);return{form:await B.abrir(o,a,"#frmProcedimentoCadastro",r),editavel:!!t}}function He(o){return o.map(e=>e.texto).filter(Boolean)}function Ua(o,e,r,t){let a=new Set(e.map(n=>n.id));for(let n of o){let s=r.get(n.id);if(s!==void 0&&!a.has(n.id))throw new N("ARGUMENTO_INVALIDO",`${t} "${n.texto}" n\xE3o pode ser removido porque foi adicionado pela unidade ${s}.`)}}async function Ba(o,e,r,t){let a=await o.arvore(e,{sinal:t.sinal});if(a.nivel==="sigiloso")throw new N("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let{form:n,editavel:s}=await pc(o.http,a,{sinal:t.sinal});if(!s)throw new N("SEI_ACAO_INDISPONIVEL",`O processo ${a.protocolo} n\xE3o est\xE1 aberto na sua unidade.`);let i=[];if(r.especificacao!==void 0&&(i.push(...uo("Especifica\xE7\xE3o",n.valor("txtDescricao"),r.especificacao)),n.definir({txtDescricao:r.especificacao.slice(0,100)})),r.tipo!==void 0){let u=Ga(n,"selTipoProcedimento"),f=n.escolher("selTipoProcedimento",r.tipo);n.definir({hdnIdTipoProcedimento:f.valor}),i.push(...uo("Tipo",u,f.texto))}if(r.nivel!==void 0){let u=ze[n.valor("rdoNivelAcesso")??""]??"";n.definir({rdoNivelAcesso:me[r.nivel]}),i.push(...uo("N\xEDvel de acesso",u,ze[me[r.nivel]])),r.nivel==="publico"&&n.definir({selHipoteseLegal:"null"})}if(r.hipotese!==void 0){let u=Ga(n,"selHipoteseLegal"),f=n.valor("rdoNivelAcesso")||me.restrito,p=Vr(await fe(o,n,f,t.sinal),r.hipotese,"Hip\xF3tese legal");n.definir({selHipoteseLegal:p.id}),i.push(...uo("Hip\xF3tese legal",u,p.texto))}if(n.valor("rdoNivelAcesso")==="1"&&(n.valor("selHipoteseLegal")??"null")==="null"&&zr(n))throw new N("ARGUMENTO_INVALIDO","Processo restrito exige hip\xF3tese legal. Informe a hip\xF3tese.");let c=r.observacoes??r.observacoesDe?.(n.valor("txaObservacoes")??"");if(c!==void 0&&(i.push(...uo("Observa\xE7\xF5es da unidade",n.valor("txaObservacoes"),c)),n.definir({txaObservacoes:c})),r.interessados!==void 0){let u=n.itensLupa("selInteressadosProcedimento");Ua(u,r.interessados,jr(n.pagina.html,"interessado"),"Interessado"),i.push(...uo("Interessados",He(u).join("; "),He(r.interessados).join("; "))),n.definirLupa("selInteressadosProcedimento",r.interessados)}if(r.assuntos!==void 0){if(!r.assuntos.length)throw new N("ARGUMENTO_INVALIDO","Informe os assuntos: o processo precisa ter ao menos um.");let u=n.itensLupa("selAssuntos");Ua(u,r.assuntos,jr(n.pagina.html,"assunto"),"Assunto"),i.push(...uo("Assuntos",He(u).join("; "),He(r.assuntos).join("; "))),n.definirLupa("selAssuntos",r.assuntos)}let l={alvo:a.protocolo,mudancas:i,aplicado:!1,resumo:""};return i.length?t.aplicar?(n.definir({hdnFlagProcedimentoCadastro:"2"}),await n.enviar({sinal:t.sinal,operacao:`a altera\xE7\xE3o do processo ${a.protocolo}`,sucesso:u=>Y(u.url).get("acao")!=="procedimento_alterar"}),o.invalidar(a.idProcedimento),{...l,aplicado:!0,resumo:`Processo ${a.protocolo} alterado.`}):{...l,resumo:`${i.length} campo(s) a alterar.`}:{...l,resumo:"Nada a alterar: os valores j\xE1 s\xE3o esses."}}async function Qa(o,e,r){let t=await o.arvore(e,{sinal:r});if(t.nivel==="sigiloso")throw new N("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");return t}function Ja(o,e,r,t){let a=t?t(o):vo(o,e);if(!a)throw new N("SEI_ACAO_INDISPONIVEL",`"${r}" n\xE3o est\xE1 dispon\xEDvel no processo ${o.protocolo} (processo fechado na unidade ou sem permiss\xE3o).`);return a}var Ka=o=>e=>Y(e.url).get("acao")!==o;async function mc(o,e,r,t){let a=await o.http.obter(Ja(e,r.acao,r.nomeAcao,r.resolverLink),{sinal:t,aceitarValidacao:!0});if(a.doc.querySelector(r.form))return B.de(a,r.form,o.http);let n=(r.formularios??[]).map(s=>so(a.html,s)).find(Boolean);if(!n)throw new N("SEI_VERSAO_NAO_SUPORTADA",`A tela "${r.nomeAcao}" n\xE3o tem o formul\xE1rio esperado.`);return B.abrir(o.http,n,r.form,{sinal:t,aceitarValidacao:!0})}async function Wa(o,e,r,t){let a=await Qa(o,e,t.sinal),n=await mc(o,a,r,t.sinal),s=r.preparar(n),i={alvo:a.protocolo,mudancas:s,aplicado:!1,resumo:""};return s.length?t.aplicar?(await n.enviar({sinal:t.sinal,botao:r.botao,operacao:`${r.nomeAcao} em ${a.protocolo}`,sucesso:r.sucesso??Ka(r.acao)}),o.invalidar(a.idProcedimento),{...i,aplicado:!0,resumo:r.resumo(a.protocolo).replace(/^Vai /,"")}):{...i,resumo:r.resumo(a.protocolo)}:{...i,resumo:"Nada a alterar: j\xE1 est\xE1 assim."}}function Ya(o,e,r,t){return Wa(o,e,{acao:"anotacao_registrar",nomeAcao:"Anota\xE7\xF5es",form:"#frmAnotacaoCadastro",botao:"sbmRegistrarAnotacao",preparar:a=>{let n=r.texto.slice(0,500),s=uo("Anota\xE7\xE3o",a.valor("txaDescricao"),n),i=a.valor("chkSinPrioridade")?"sim":"n\xE3o",c=n?r.prioridade===void 0?i:r.prioridade?"sim":"n\xE3o":"n\xE3o";return a.definir({txaDescricao:n,chkSinPrioridade:c==="sim"?"on":null}),[...s,...uo("Prioridade",i,c)]},resumo:a=>r.texto?`Anota\xE7\xE3o definida em ${a}.`:`Anota\xE7\xE3o removida de ${a}.`},t)}function Za(o,e,r,t){return Wa(o,e,{acao:"procedimento_atribuicao_cadastrar",nomeAcao:"Atribuir Processo",form:"#frmAtividadeAtribuir",botao:"sbmSalvar",preparar:a=>{let n=a.opcoes("selAtribuicao").find(l=>l.valor===a.valor("selAtribuicao")&&l.valor!=="null")?.texto??"";if(r===null)return a.definir({selAtribuicao:"null"}),[{campo:"Atribui\xE7\xE3o",antes:n||"(atribui\xE7\xE3o atual)",depois:"(nenhuma)"}];let s=ao(r),i=a.opcoes("selAtribuicao").filter(l=>l.valor!=="null"),c=i.find(l=>l.valor===r)??i.find(l=>ao(l.texto.split(" - ")[0])===s)??i.find(l=>ao(l.texto.split(" - ").slice(1).join(" - "))===s)??(i.filter(l=>ao(l.texto).includes(s)).length===1?i.find(l=>ao(l.texto).includes(s)):void 0);if(!c)throw new N("ARGUMENTO_INVALIDO",`Usu\xE1rio "${r}" n\xE3o encontrado (ou amb\xEDguo) na unidade.`,i.map(l=>l.texto).join(" | "));return a.definir({selAtribuicao:c.valor}),uo("Atribui\xE7\xE3o",n,c.texto)},resumo:a=>r?`Processo ${a} atribu\xEDdo.`:`Atribui\xE7\xE3o removida de ${a}.`},t)}async function fc(o,e,r){let t=Ja(e,"andamento_marcador_gerenciar","Gerenciar Marcador");return o.http.obter(t,{sinal:r,aceitarValidacao:!0})}function Xa(o){return[...o.doc.querySelectorAll("#tblMarcadores tr")].filter(r=>r.querySelector("input[type=checkbox]")).map(r=>{let t=[...r.querySelectorAll("td")];return{id:r.querySelector("input[type=checkbox]")?.getAttribute("value")??"",marcador:H(t[1]),texto:H(t[2]),usuario:H(t[3]),data:H(t[4])}})}async function on(o,e,r,t){let a=await Qa(o,e,t.sinal),n=await fc(o,a,t.sinal),s=Xa(n),i=ao(r.marcador),c=s.find(p=>ao(p.marcador)===i),l={alvo:a.protocolo,mudancas:[],aplicado:!1,resumo:""};if(r.remover){if(!c)return{...l,resumo:`O processo ${a.protocolo} n\xE3o tem o marcador "${r.marcador}".`};if(l.mudancas=[{campo:"Marcador",antes:`${c.marcador}${c.texto?`: ${c.texto}`:""}`,depois:""}],!t.aplicar)return{...l,resumo:`Vai remover o marcador "${c.marcador}" de ${a.protocolo}.`};let p=so(n.html,"andamento_marcador_remover");if(!p)throw new N("SEI_ACAO_INDISPONIVEL","A tela de marcadores n\xE3o oferece remo\xE7\xE3o.");let E=B.de(n,"#frmGerenciarMarcador",o.http);E.definir({hdnInfraItemId:c.id,hdnInfraItensSelecionados:c.id});let v=await o.http.enviar(p,E.pares(),{sinal:t.sinal,aceitarValidacao:!0});if(Xa(v).some(y=>y.id===c.id))throw new N("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o removeu o marcador "${c.marcador}".`);return o.invalidar(a.idProcedimento),{...l,aplicado:!0,resumo:`Marcador "${c.marcador}" removido de ${a.protocolo}.`}}let u;if(n.doc.querySelector("#frmAndamentoMarcadorCadastro"))u=B.de(n,"#frmAndamentoMarcadorCadastro",o.http);else{let p=so(n.html,"andamento_marcador_cadastrar");if(!p)throw new N("SEI_VERSAO_NAO_SUPORTADA","Esta vers\xE3o do SEI n\xE3o tem a tela de marcadores esperada (4.1 ou superior).");u=await B.abrir(o.http,p,"#frmAndamentoMarcadorCadastro",{sinal:t.sinal})}let f=u.escolher("selMarcador",r.marcador);return u.definir({hdnIdMarcador:f.valor,txaTexto:(r.texto??c?.texto??"").slice(0,250)}),l.mudancas=c?uo(`Texto do marcador ${f.texto}`,c.texto,r.texto):[{campo:"Marcador",antes:"",depois:`${f.texto}${r.texto?`: ${r.texto}`:""}`}],l.mudancas.length?t.aplicar?(await u.enviar({sinal:t.sinal,botao:"sbmSalvar",operacao:`o marcador em ${a.protocolo}`,sucesso:Ka("andamento_marcador_cadastrar")}),o.invalidar(a.idProcedimento),{...l,aplicado:!0,resumo:`Marcador "${f.texto}" aplicado em ${a.protocolo}.`}):{...l,resumo:`Vai marcar ${a.protocolo} com "${f.texto}".`}:{...l,resumo:"Nada a alterar: o marcador j\xE1 est\xE1 assim."}}function gc(){let o=globalThis,e=o.wrappedJSObject??o.window?.wrappedJSObject,r=o.exportFunction;return!e||typeof r!="function"?null:{pagina:e,exportFunction:t=>r(t,e)}}function hc(o,e){if(!e.pagina.Object)return o;let r=new e.pagina.Object;for(let[t,a]of Object.entries(o))a!==void 0&&(r[t]=a);return r}function en(o,e,r,t,a=gc()){if(!a)return r?o.request(e,r,t):o.request(e,t);let n=null,{pagina:s,exportFunction:i}=a,c=i(u=>new s.Promise(i(f=>{t(u).then(p=>{n={ok:!0,valor:p},f()},p=>{n={ok:!1,erro:p},f()})}))),l=r?o.request(e,hc(r,a),c):o.request(e,c);return Promise.resolve(l).then(()=>{let u=n;if(!u)throw new Error("trava: o gerente de travas soltou sem rodar a fun\xE7\xE3o");if(u.ok)return u.valor;throw u.erro})}var bc="seipro-historico-sessao",Gr="seiProHistoricoRestauro",vc=600*1e3,rn;function Ur(){if(rn!==void 0)return rn;try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function an(o,e,r=Date.now()){try{let t={host:o,tipo:e.tipo,pagina:e.pagina,em:r};Ur()?.setItem(Gr,JSON.stringify(t))}catch{}}function Ve(){try{Ur()?.removeItem(Gr)}catch{}}function Br(o,e=Date.now()){try{let r=Ur()?.getItem(Gr);if(!r)return null;let t=JSON.parse(r);return t.host!==o||typeof t.tipo!="string"||typeof t.pagina!="string"||typeof t.em!="number"||e-t.em>vc?null:{tipo:t.tipo,pagina:t.pagina}}catch{return null}}var tn=Promise.resolve();function nn(o,e){let r=typeof navigator<"u"?navigator.locks:void 0;if(r?.request)return en(r,bc,e?{signal:e}:null,()=>o()).catch(n=>{throw Lo(n)});let t=tn.then(()=>{if(e?.aborted)throw Lo(new DOMException("cancelado","AbortError"));return o()});return tn=t.catch(()=>{}),t}var sn={gerado:["Processo p\xFAblico gerado","Processo restrito gerado","Processo sigiloso gerado"],recebido:"Processo recebido na unidade",remetidoPrefixo:"Processo remetido pela unidade",reabertura:"Reabertura do processo na unidade",conclusao:"Conclus\xE3o do processo na unidade",documentoGerado:"Gerado documento",documentoAssinado:"Assinado Documento"},Ep=120*1e3;function cn(o){let e=/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{1,2}):(\d{2})/.exec(o.trim());return e?`${e[3]}-${e[2]}-${e[1]}T${e[4].padStart(2,"0")}:${e[5]}:00`:""}var xc={resumido:"R",completo:"P",total:"T"},ln=500,Ac=2e3;function dn(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase()}function Ec(o){let e=[...o.querySelectorAll("td")],r=H(e[0]),t=e[1]?.querySelector("a")?.getAttribute("title")??"",a=e[2]?.querySelector("a")?.getAttribute("title")??"",n=H(e[3]),s={data:r,unidade:H(e[1]),...t?{unidadeNome:t}:{},usuario:H(e[2]),descricao:n},i=cn(r);i&&(s.dataISO=i),a&&(s.usuarioNome=a),o.classList.contains("andamentoAberto")&&(s.aberto=!0);let c=e[3]?.querySelector("a.ancoraHistoricoProcesso");if(c){let l=H(c);/^\d+$/.test(l)&&(s.nrSei=l);let u=Y(c.getAttribute("href")??"").get("id_documento");u&&(s.idDocumento=u)}if(dn(n).startsWith(dn(sn.remetidoPrefixo))){let l=e[3]?.querySelector("a.ancoraSigla"),u=H(l);u&&(s.unidadeCitada=u);let f=l?.getAttribute("title")??"";f&&(s.unidadeCitadaNome=f)}return s}function Xr(o){let e=o.doc.querySelector("#tblHistorico"),r=Number(/\((\d+)\s+registro/.exec(H(e?.querySelector("caption")))?.[1]??0);return{itens:[...e?.querySelectorAll("tr")??[]].filter(a=>a.querySelector("td")).map(Ec),total:r}}async function mn(o,e,r={}){let t=await Pc(o,e,{tipo:xc[r.tipo??"resumido"],limite:r.limite??ln,sinal:r.sinal});return{total:t.total,andamentos:t.andamentos.slice(0,r.limite??ln)}}function Wo(o,e){return o.doc.querySelector(`#frmProcedimentoHistorico input[name="${e}"]`)?.getAttribute("value")??""}function Fe(o){let e=/\((\d+)\s+registros?\s*-\s*\d+\s+a\s+(\d+)\)/.exec(H(o.doc.querySelector("#tblHistorico caption")));if(e)return Number(e[2])<Number(e[1]);if([...o.doc.querySelectorAll("#lnkInfraProximaPaginaSuperior, #lnkInfraProximaPaginaInferior")].some(a=>!a.classList.contains("disabled")&&a.getAttribute("aria-disabled")!=="true"))return!0;let t=[...o.doc.querySelectorAll("#selInfraPaginacaoSuperior option")];return t.length>0&&!t[t.length-1].hasAttribute("selected")}function un(o){return[o.dataISO||o.data,o.unidade,o.usuario,o.descricao].join("|")}function yc(o,e,r,t){if(!o||!e||!r||o.hash!==e||!o.andamentos.length||o.andamentos.length!==o.total||!t.length)return null;let a=r-o.total;if(a<0)return null;let n=Math.min(10,o.andamentos.length);for(let s=0;s<=a&&s+n<=t.length;s+=1){let i=!0;for(let c=0;c<n;c+=1)if(un(t[s+c])!==un(o.andamentos[c])){i=!1;break}if(i)return[...t.slice(0,s),...o.andamentos]}return null}async function Pc(o,e,r){try{r.sinal?.throwIfAborted();let t=await o.http.obter(e,{sinal:r.sinal}),a=await Sc(o,t,r);return a||await nn(()=>wc(o,e,r),r.sinal)}catch(t){throw Lo(t)}}async function Sc(o,e,r){if(!e.doc.querySelector("#frmProcedimentoHistorico")||!e.doc.querySelector("#tblHistorico")||(Wo(e,"hdnTipoHistorico")||"R")!==r.tipo||(Wo(e,"hdnInfraPaginaAtual")||"0")!=="0"||Br(o.http.base.host))return null;let{itens:t,total:a}=Xr(e);return Fe(e)&&t.length<r.limite&&!await r.pararQuando?.(t)?null:(r.aoProgresso?.(1,1),{andamentos:t,total:a||t.length,hash:Wo(e,"hdnInfraHashCriterios"),completo:a?t.length>=a:!Fe(e),aproveitouCache:!1})}async function pn(o,e,r){await B.de(e,"#frmProcedimentoHistorico",o.http).definir({hdnTipoHistorico:r.tipo,hdnInfraPaginaAtual:r.pagina}).enviar()}async function wc(o,e,r){let t=o.http.base.host,a=await o.http.obter(e,{sinal:r.sinal});if(!a.doc.querySelector("#frmProcedimentoHistorico"))throw new N("SEI_VERSAO_NAO_SUPORTADA","A tela do SEI n\xE3o \xE9 a do hist\xF3rico do processo.",H(a.doc.querySelector("title")));let n=Br(t);if(n){try{await pn(o,a,n),Ve()}catch{}a=await o.http.obter(e,{sinal:r.sinal})}let s={tipo:Wo(a,"hdnTipoHistorico")||"R",pagina:Wo(a,"hdnInfraPaginaAtual")||"0"},i=s,c=!1,l=async(u,f)=>{c||(an(t,s),c=!0);let p={tipo:r.tipo,pagina:String(f)},E=await B.de(u,"#frmProcedimentoHistorico",o.http).definir({hdnTipoHistorico:p.tipo,hdnInfraPaginaAtual:p.pagina}).enviar({sinal:r.sinal});return i=p,E};try{let u=s.tipo===r.tipo&&s.pagina==="0"?a:await l(a,0);if(!u.doc.querySelector("#tblHistorico"))throw new N("SEI_RESPOSTA_INESPERADA","O SEI n\xE3o devolveu a tabela de andamentos.",H(u.doc.querySelector("title")));let f=Xr(u),p=Wo(u,"hdnInfraHashCriterios"),E=f.total,v=E?Math.min(E,r.limite):r.limite,y=yc(r.cache,p,E,f.itens);if(y)return r.aoProgresso?.(1,1),{andamentos:y,total:E,hash:p,completo:!0,aproveitouCache:!0};let g=[...f.itens],P=f.itens.length,C=u.doc.querySelectorAll("#selInfraPaginacaoSuperior option").length,b=C>0?C:E>P&&P>0?Math.ceil(E/P):1;r.aoProgresso?.(1,b);for(let O=1;g.length<v&&Fe(u)&&O<Ac&&!await r.pararQuando?.(g);O+=1){u=await l(u,O);let M=Xr(u);if(!M.itens.length)break;g.push(...M.itens),r.aoProgresso?.(O+1,Math.max(b,O+1))}let w=E?g.length>=E:!Fe(u);return{andamentos:g,total:E||g.length,hash:p,completo:w,aproveitouCache:!1}}finally{if(c)if(i.tipo!==s.tipo||i.pagina!==s.pagina)try{await pn(o,a,s),Ve()}catch{}else Ve()}}function fn(o){let e=/^(\d{2})\/(\d{2})\/(\d{4})/.exec(o.trim());return e?`${e[3]}-${e[2]}-${e[1]}`:void 0}var Dc=["Processo recebido na unidade","Reabertura do processo na unidade"],gn=/^Processo (?:p\u00FAblico|restrito|sigiloso) gerado/i,Mc=/^Processo remetido pela unidade\s+(.+)$/i;function Cc(o,e){return o.unidade.trim()===e.sigla.trim()&&e.sigla.trim()?!0:!!e.nome?.trim()&&o.unidadeNome?.trim()===e.nome.trim()}function hn(o,e){let r=typeof e=="string"?{sigla:e}:e,t={},a=o.filter(i=>gn.test(i.descricao.trim())),n=a[a.length-1],s=n?fn(n.data):void 0;s&&(t.autuacao=s);for(let i of o){if(!Cc(i,r))continue;let c=i.descricao.trim(),l=fn(i.data);if(l&&(!t.recebimento&&(Dc.includes(c)||gn.test(c))&&(t.recebimento=l),!t.envio)){let u=Mc.exec(c);u&&(t.envio=l,t.unidadeEnvio=u[1].trim())}}return t}var Qr=[["hoje","Hoje"],["semana","Nos \xFAltimos 7 dias"],["mes","Nos \xFAltimos 30 dias"],["trimestre","Nos \xFAltimos 90 dias"],["antigo","H\xE1 mais de 90 dias"],["sem","Sem informa\xE7\xE3o"]];function bn(o,e){if(!o)return"sem";let r=qo(o,e);return Number.isNaN(r)||r<0?"sem":r<1?"hoje":r<=7?"semana":r<=30?"mes":r<=90?"trimestre":"antigo"}var Jr=1440*6e4,ge=(o,e)=>e-o.consultadoEm>=0&&e-o.consultadoEm<Jr;var vn="configDataRecebimentoPro",xn="Processo remetido pela unidade";var he=o=>String(o).padStart(2,"0");function Oc(o){return`${o.getFullYear()}-${he(o.getMonth()+1)}-${he(o.getDate())} ${he(o.getHours())}:${he(o.getMinutes())}:${he(o.getSeconds())}`}function Kr(o){if(o.dataISO)return o.dataISO.replace("T"," ").replace(/^(\S+ \d{2}:\d{2})$/,"$1:00");let e=/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/.exec(o.data);return e?`${e[3]}-${e[2]}-${e[1]} ${e[4]??"00"}:${e[5]??"00"}:00`:""}var An=o=>o.descricao.includes("Processo p\xFAblico gerado")||o.descricao.includes("Processo restrito gerado");function En(o,e){let r=e.sigla.trim().toLowerCase(),t=i=>i.unidade.trim().toLowerCase()===r,a=o.find(An),n=o.find(i=>t(i)&&i.descricao.includes(xn)),s=o.find(i=>t(i)&&(i.descricao==="Processo recebido na unidade"||i.descricao==="Reabertura do processo na unidade"||An(i)));return s?{id_procedimento:e.idProcedimento,processo:e.protocolo,datahora:Kr(s),unidade:s.unidade,descricao:s.descricao,datetime:Oc(e.agora),datesend:n?Kr(n):"",descricaosend:n?.descricao??"",unidadesend:n?n.descricao.replace(xn,"").trim():"",unidadesendfull:"",datageracao:a?Kr(a):"",descricaodatageracao:a?.descricao??"",observacoes:"",acompanhamentoesp:""}:null}function yn(o,e){try{let r=o.getItem(vn),t=r?JSON.parse(r):[],a=Array.isArray(t)?t:[],n=a.findIndex(s=>s.id_procedimento===e.id_procedimento);if(n===-1?a.push(e):a[n]=e,a.length>2e3){let s=l=>l.datetime??"",i=a.map((l,u)=>({x:l,n:u})).sort((l,u)=>s(l.x)<s(u.x)?1:s(l.x)>s(u.x)?-1:u.n-l.n),c=new Set(i.slice(0,2e3).map(l=>l.n));a.splice(0,a.length,...a.filter((l,u)=>c.has(u)))}o.setItem(vn,JSON.stringify(a))}catch{}}var je=class extends Error{sessao=!0},Lc=2,kc=250,Ic=5,Nc=o=>new Promise(e=>setTimeout(e,o));async function Pn(o){let e=[...o.alvos],r=o.esperar??Nc,t={feitos:0,total:e.length,semDados:0},a="concluida",n=0,s=o.limiteErros??Ic;async function i(){for(;a==="concluida";){if(o.sinal.aborted){a="cancelada";return}let c=e.shift();if(!c)return;try{let l=await o.consultar(c,o.sinal);n=0,t.feitos+=1,l||(t.semDados+=1),o.aoResolver(c,l,{...t},!1)}catch(l){if(o.sinal.aborted){a="cancelada";return}if(l.sessao){a="sessao";return}if(n+=1,t.feitos+=1,t.semDados+=1,o.aoResolver(c,null,{...t},!0),n>=s){a="erros";return}}e.length&&await r(o.pausaMs??kc)}}return await Promise.all(Array.from({length:Math.max(1,o.simultaneas??Lc)},()=>i())),{motivo:a,progresso:t}}var Rc=500;async function Sn(o,e,r,t){if(!e.link)return null;try{let a=await o.http.obter(e.link,{sinal:t});if(!/acao=procedimento_visualizar/.test(a.url)){let c=a.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!c)return null;a=await o.http.obter(c.replace(/&amp;/g,"&"),{sinal:t})}let n=so(a.html,"procedimento_consultar_historico");if(!n)return null;let{andamentos:s}=await mn(o,n,{tipo:"resumido",limite:Rc,sinal:t});try{let c=En(s,{idProcedimento:e.id,protocolo:e.protocolo,sigla:r.sigla,agora:new Date});c&&typeof localStorage<"u"&&yn(localStorage,c)}catch{}let i=hn(s,r);return Object.keys(i).length?i:null}catch(a){if(a instanceof N&&a.codigo==="SEI_SESSAO_EXPIRADA")throw new je(a.message);if(a instanceof N&&(a.codigo==="SEI_SIGILOSO"||a.codigo==="SEI_ACAO_INDISPONIVEL"||a.codigo==="SEI_NAO_ENCONTRADO"))return null;throw a}}function wn(o,e,r){let t=null;return{url:o,status:e,html:r,get doc(){return t??=Te(r)}}}function Dn(o,e={}){if(/\/login\.php/i.test(o.url)||/[?&]acao=(?:infra_)?sair\b/.test(o.url))throw new N("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(o.status>=500)throw new N("SEI_EXCECAO",`O SEI respondeu com erro ${o.status}.`);if(o.html.includes('id="divInfraExcecao"')){let r=o.doc.querySelector("#divInfraExcecao");if(r){let t=H(r);throw new N("SEI_EXCECAO",t||"O SEI exibiu uma p\xE1gina de erro.",t)}}if(!e.aceitarValidacao&&o.html.includes("txaInfraValidacao")){let r=o.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(r)throw new N("SEI_VALIDACAO",r,r)}return o}function Mn(o,e={}){let r=new URL(".",o),t=e.fetch??((...v)=>fetch(...v)),a=Math.max(1,e.concorrencia??3),n=0,s=[];async function i(v){n>=a&&await new Promise(y=>s.push(y)),n+=1;try{return await v()}finally{n-=1,s.shift()?.()}}let c=v=>new URL(v.replace(/&amp;/g,"&"),r).href;async function l(v,y,g){return i(async()=>{try{let P=await t(c(v),{credentials:"same-origin",redirect:"follow",...y,signal:g.sinal}),C=Fr(await P.arrayBuffer());return Dn(wn(P.url||c(v),P.status,C),g)}catch(P){throw Lo(P)}})}async function u(v,y={}){return i(async()=>{try{let g=await t(c(v),{credentials:"same-origin",redirect:"follow",signal:y.sinal}),P=new Uint8Array(await g.arrayBuffer()),C=(g.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();C==="text/html"&&Dn(wn(g.url||c(v),g.status,Fr(P)),y);let b=g.headers?.get("content-disposition")??"",w=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(b)?.[1]??/filename="?([^";]+)"?/i.exec(b)?.[1]??"");return{bytes:P,tipo:C,nome:w}}catch(g){throw Lo(g)}})}let f=9e5;function p(v,y,g,P){return new Promise((C,b)=>{let w=new XMLHttpRequest;w.open("POST",v,!0),w.withCredentials=!0,w.timeout=f;let O=()=>w.abort();P.sinal?.addEventListener("abort",O,{once:!0});let M=()=>P.sinal?.removeEventListener("abort",O);w.upload.addEventListener("progress",$=>{$.lengthComputable&&P.aoProgredir?.($.loaded,$.total)}),w.addEventListener("load",()=>{M(),/login\.php/.test(w.responseURL??"")?b(new N("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI acabou durante o envio do arquivo.")):w.status>=200&&w.status<300?C(w.responseText):b(new N("SEI_REDE",`O SEI respondeu ao upload com o c\xF3digo ${w.status}.`))}),w.addEventListener("error",()=>{M(),b(new N("SEI_REDE","N\xE3o foi poss\xEDvel enviar o arquivo ao SEI."))}),w.addEventListener("timeout",()=>{M(),b(new N("SEI_REDE","O envio do arquivo demorou demais e foi interrompido."))}),w.addEventListener("abort",()=>{M(),b(new N("CANCELADO","Envio cancelado."))});let R=new FormData;R.append("filArquivo",y,g),w.send(R)})}async function E(v,y,g,P={}){if(P.sinal?.aborted)throw new N("CANCELADO","Envio cancelado.");try{return await(e.enviarArquivo??p)(c(v),y,g,P)}catch(C){throw Lo(C)}}return{base:r,absoluta:c,baixar:u,enviarArquivo:E,obter:(v,y={})=>l(v,{method:"GET"},y),enviar:(v,y,g={})=>l(v,g.utf8?{method:"POST",headers:{"Content-Type":qa},body:za(y)}:{method:"POST",headers:{"Content-Type":Ha},body:_a(y,g.modos)},g)}}function $c(o){let e=/Sistema Eletr(?:\u00F4|&ocirc;|\\u00F4)nico de Informa[^"]*?Vers(?:\u00E3|&atilde;)o\s*([\d.]+)/i.exec(o);return e?e[1]:/\.(?:js|svg|css)\?(\d+\.\d+\.\d+)-/.exec(o)?.[1]??""}function Tc(o){let e=o.doc.querySelector("#lnkInfraUnidade")?.getAttribute("onclick")??"",r=/infra_unidade_atual=(\d+)/.exec(e)?.[1];if(r)return r;let t=/[?&]infra_unidade_atual=(\d+)/.exec(o.url)?.[1];return t||(o.doc.querySelector("#selInfraUnidades option[selected]")?.getAttribute("value")??"")}function Wr(o){let e=o.doc,r=e.querySelector("#lnkInfraUnidade"),t=e.querySelector("#lnkUsuarioSistema")?.getAttribute("title")??"",[,a="",n="",s=""]=/^(.*?)\s*\(([^/)]+)(?:\/([^)]+))?/.exec(t)??[],i=$c(o.html);return{host:new URL(o.url).host,versao:i,maior:Number(i.split(".")[0])||0,unidade:{id:Tc(o),sigla:H(r)||H(e.querySelector("#selInfraUnidades option[selected]")),nome:r?.getAttribute("title")??""},usuario:{nome:a.trim(),login:n.trim(),orgao:s.trim()}}}var _c=3e4,Ge=class{constructor(e,r=null,t){this.paginaViva=r;this.http=Mn(e,t)}http;paginaBase=null;arvores=new Map;localizados=new Map;base(){let e=this.paginaViva?.();if(e&&e.html.includes("frmProtocoloPesquisaRapida"))return e;if(this.paginaBase)return this.paginaBase;if(e)return e;throw new N("SEI_NAO_ENCONTRADO","Abra uma tela do SEI (por exemplo, Controle de Processos) nesta aba.")}contexto(){return Wr(this.base())}linkMenu(e){return Ma(this.base(),e)}async renovarBase(e){return this.paginaBase=await this.http.obter(this.linkMenu("procedimento_controlar"),e),this.arvores.clear(),this.localizados.clear(),this.paginaBase}async localizar(e,r){let t=e.trim();if(!t)throw new N("ARGUMENTO_INVALIDO","Informe o n\xFAmero do processo ou o n\xBA SEI do documento.");let a=this.localizados.get(t);if(a)return a;let n=B.de(this.base(),"#frmProtocoloPesquisaRapida",this.http);n.definir({txtPesquisaRapida:t});let s=await n.enviar(r);return this.guardarLocalizado(t,s)}async localizarPorLink(e,r,t){let a=e.trim(),n=this.localizados.get(a);if(n)return n;let s=Y(r);if(s.get("acao")!=="procedimento_trabalhar"||!/^[0-9a-f]{64,192}$/.test(s.get("infra_hash")??""))return this.localizar(a,t);let i=await this.http.obter(r,t);return this.guardarLocalizado(a,i)}guardarLocalizado(e,r){let t=Y(r.url);if(t.get("acao")!=="procedimento_trabalhar")throw new N("SEI_NAO_ENCONTRADO",`Nada encontrado no SEI para "${e}", ou voc\xEA n\xE3o tem acesso a ele.`);let a=r.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!a)throw new N("SEI_VERSAO_NAO_SUPORTADA","A tela do processo n\xE3o trouxe a \xE1rvore.");let s=Y(j(a)).get("id_procedimento")??"",i=t.get("id_protocolo")??"",c={idProcedimento:s,idDocumento:i&&i!==s?i:void 0,linkArvore:j(a),linkProcesso:r.url};return this.localizados.set(e,c),c}async arvore(e,r={}){let t=await this.localizar(e,r),a=this.arvores.get(t.idProcedimento);if(a&&!r.forcar&&Date.now()-a.quando<_c)return a.arvore;let n=await ka(this.http,t.linkArvore,r);return this.arvores.set(t.idProcedimento,{quando:Date.now(),arvore:n}),n}invalidar(e){e?this.arvores.delete(e):this.arvores.clear()}esquecer(e){this.localizados.delete(e.trim())}async ajax(e,r,t){let a=await this.http.enviar(e,r,{...t,aceitarValidacao:!0}),n=[];for(let s of a.html.matchAll(/<option[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>/g))n.push({id:j(s[1]),texto:j(s[2]).trim()});for(let s of a.html.matchAll(/<item\s+([^>]*)>/g)){let i=Te(`<i ${s[1]}></i>`).querySelector("i");n.push({id:i?.getAttribute("id")??"",texto:i?.getAttribute("descricao")??i?.getAttribute("complemento")??""})}return n.filter(s=>s.id&&s.id!=="null")}};function be(o,e=o.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:e,status:200,get html(){return o.documentElement.outerHTML},doc:o}}var Cn={recebidos:"Recebidos",gerados:"Gerados",detalhado:"Detalhado"},Ho=(o,e)=>`${o}:${e}`;function On(o,e,r="resumida"){let t={},a=r==="detalhada"?["detalhado"]:["recebidos","gerados"];for(let n of a){let s=n==="detalhado"?[...o]:o.filter(f=>f.grupo===n);if(!s.length)continue;let i=[...new Set(s.map(f=>f.pagina))].sort((f,p)=>f-p),c=n==="detalhado"?"na lista":`em ${Cn[n]}`;if(i.length>1){let f=i.map(p=>p+1).join(" e ");return{ok:!1,motivo:`O SEI s\xF3 aceita, de uma vez, processos de uma mesma p\xE1gina ${c} (marcados nas p\xE1ginas ${f}). Deixe s\xF3 uma p\xE1gina marcada.`}}let l=i[0],u=e.get(Ho(n,l));if(!u?.itens||!u.hash)return{ok:!1,motivo:`Os dados da p\xE1gina ${l+1} ainda n\xE3o foram lidos. Espere o carregamento terminar.`};t[n]={ids:s.map(f=>f.id),pagina:l,selecao:u}}return{ok:!0,plano:{porGrupo:t,todosNaPaginaAtual:o.every(n=>n.naPaginaAtual)}}}function zc(o){let e={},r=o.porGrupo.detalhado?["detalhado"]:["recebidos","gerados"];for(let t of r){let a=o.porGrupo[t],n=Cn[t];if(e[`hdn${n}ItemId`]="",!a){e[`hdn${n}ItensSelecionados`]="";continue}e[`hdn${n}ItensSelecionados`]=a.ids.join(","),e[`hdn${n}Itens`]=a.selecao.itens,e[`hdn${n}ItensHash`]=a.selecao.hash}return e}function Ln(o,e,r){let t=o.getElementById("frmProcedimentoControlar");if(!t)throw new Error("Formul\xE1rio do Controle de Processos n\xE3o encontrado.");let a=o.createElement("form");a.setAttribute("method","post"),a.setAttribute("action",e),a.style.display="none";let n=new Map;for(let s of Array.from(t.querySelectorAll("input, select, textarea")))!s.name||s.disabled||s.type==="checkbox"||s.type==="radio"||s.type==="button"||s.type==="submit"||n.set(s.name,s.value);for(let[s,i]of Object.entries(zc(r)))n.set(s,i);for(let[s,i]of n){let c=o.createElement("input");c.setAttribute("type","hidden"),c.setAttribute("name",s),c.setAttribute("value",i),a.append(c)}o.body.append(a),a.submit()}var kn=o=>o.some(e=>e.sigiloso);var qc='a[onclick*="acaoControleProcessos"]';function In(o){let e=/acaoControleProcessos\(\s*'([^']*)'\s*,\s*(true|false)\s*,\s*(true|false)/.exec(o.elemento.getAttribute("onclick")??"");return e?{url:e[1].replace(/&amp;/g,"&"),requerSelecao:e[2]==="true",aceitaSigiloso:e[3]==="true"}:null}function Nn(o){let e=new Set,r=[];for(let t of o.querySelectorAll(qc)){let a=/[?&]acao=([a-z0-9_]+)/.exec(t.getAttribute("onclick")??"")?.[1],n=t.querySelector("img");if(!a||!n||e.has(a))continue;e.add(a);let s=n.getAttribute("title")||n.getAttribute("alt")||a,i=n.getAttribute("src")??"";try{i=new URL(i,o.baseURI||o.location?.href).href}catch{}r.push({acao:a,rotulo:s,icone:i,elemento:t})}return r}var Hc="data-spro-recolhido",Vc=".collapseTabelaProcesso";function Fc(o){let e=[...o.querySelectorAll(Vc)].filter(r=>r.id!=="spro-grade");return e.length>0&&e.some(r=>r.classList.contains("displayNone"))}function Rn(o,e,r=o.defaultView?.MutationObserver){let t=()=>e.toggleAttribute(Hc,Fc(o));if(t(),!r)return()=>{};let a=new r(t);return a.observe(o.body??o.documentElement,{attributes:!0,attributeFilter:["class"],subtree:!0}),()=>a.disconnect()}var jc=/^\s*\[( |x|X)\]\s?(.*)$/;function Io(o){return o.replace(/\r\n?/g,`
`).split(`
`).map(e=>{let r=jc.exec(e);return r?{marca:r[1]!==" ",texto:r[2]}:{marca:null,texto:e}})}function Ue(o){return o.map(e=>e.marca===null?e.texto:`${e.marca?"[X]":"[ ]"} ${e.texto}`).join(`
`)}function Yr(o,e){let r=new Set(e.filter(a=>a>=0&&a<o.length));if(!r.size)return[...o];let t=[...r].every(a=>o[a].marca!==null);return o.map((a,n)=>r.has(n)?{...a,marca:t?null:a.marca??!1}:a)}function Be(o,e){return o.map((r,t)=>t===e&&r.marca!==null?{...r,marca:!r.marca}:r)}function $n(o){return Io(o).filter(e=>e.marca!==null||e.texto.trim()).map(e=>e.marca===null?e.texto:`${e.marca?"\u2611":"\u2610"} ${e.texto}`).join(" / ")}var Qe="data-tip",Tn="data-tip-nota",Gc="data-tip-autor",Xe=0,Uc=`
:host { all: initial; }
.dica { position: fixed; inset: auto; margin: 0; border: 0; overflow: visible; z-index: 2147483647; max-width: 320px; padding: 6px 10px; font: 12px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: #fff; white-space: pre-line; pointer-events: none; background: #1b1f24; border-radius: 8px; box-shadow: 0 6px 18px rgb(0 0 0 / 28%); opacity: 0; transform: translateY(2px); transition: opacity 120ms ease, transform 120ms ease; }
.dica.claro { color: #1b1f24; background: #fff; box-shadow: 0 6px 18px rgb(0 0 0 / 22%), 0 0 0 1px rgb(0 0 0 / 10%); }
.dica.on { opacity: 1; transform: none; }
.nota { display: flex; flex-direction: column; gap: 3px; }
.nota-l { position: relative; min-height: 1.45em; }
.nota-l[data-t] { padding-left: 22px; }
.nota-l[data-t]::before { content: ""; position: absolute; left: 1px; top: 0.2em; box-sizing: border-box; width: 14px; height: 14px; border: 1.6px solid currentColor; border-radius: 4px; opacity: 0.75; }
.nota-l[data-t="x"] { text-decoration: line-through; opacity: 0.8; }
.nota-l[data-t="x"]::before { content: "\\2713"; opacity: 1; text-align: center; font: 700 11px/11px system-ui; color: #fff; background: #4a8f5a; border-color: #4a8f5a; }
.nota-autor { margin-top: 4px; font-size: 11px; opacity: 0.7; }
.dica[hidden] { display: none; }
@media (prefers-reduced-motion: reduce) { .dica { transition: none; } }
`,_n=o=>o.nodeType===1,Bc=o=>o.some(e=>_n(e)&&(e.id==="spro-grade"||e.classList.contains("spro-grade-botao")));function Zr(o){if(!Bc(o))return null;for(let e of o)if(_n(e)){if(e.id==="spro-grade")return null;if(e.hasAttribute(Qe)||e.hasAttribute(Tn)||e.hasAttribute("title"))return e}return null}function Vo(o){let e=o.getAttribute("title");return e&&(o.hasAttribute(Qe)||o.setAttribute(Qe,e),!o.hasAttribute("aria-label")&&!(o.textContent??"").trim()&&o.setAttribute("aria-label",e.split(`
`)[0]),o.removeAttribute("title")),o.getAttribute(Qe)??""}function Xc(o,e,r){let t=o.ownerDocument,a=t.createElement("div");a.className="nota";for(let n of Io(e)){if(n.marca===null&&!n.texto.trim())continue;let s=t.createElement("div");s.className="nota-l",n.marca!==null&&s.setAttribute("data-t",n.marca?"x":"o"),s.textContent=n.texto,a.append(s)}if(r){let n=t.createElement("div");n.className="nota-autor",n.textContent=r,a.append(n)}o.replaceChildren(a)}var ot=null;function zn(o){let e=a=>{if(a.nodeType!==1)return;let n=a;n.hasAttribute("title")&&Vo(n);for(let s of Array.from(n.querySelectorAll("[title]")))Vo(s)};if(e(o.nodeType===11?o.host:o),o.nodeType===11)for(let a of Array.from(o.querySelectorAll("[title]")))Vo(a);let r=(o.ownerDocument??o).defaultView?.MutationObserver;if(!r)return()=>{};let t=new r(a=>{for(let n of a)if(n.type==="attributes")e(n.target);else for(let s of Array.from(n.addedNodes))e(s);ot?.()});return t.observe(o,{attributes:!0,attributeFilter:["title"],childList:!0,subtree:!0}),()=>t.disconnect()}function Qc(o){let e=[],r=o;for(;r;)e.push(r),r=r.nodeType===11?r.host??null:r.parentNode;return e}function Jc(o,e,r){let a=o.bottom+8,n=!1;a+e.altura>r.h-4&&o.top-8-e.altura>=4&&(a=o.top-8-e.altura,n=!0);let s=o.left+o.width/2-e.largura/2;return s=Math.max(4,Math.min(s,r.w-e.largura-4)),{x:Math.round(s),y:Math.round(Math.max(4,a)),acima:n}}function qn(o,e=()=>!1){let r=o.defaultView;if(!r)return()=>{};let t=o.createElement("div");t.id="spro-dica-host";let a=t.attachShadow({mode:"open"}),n=o.createElement("style");n.textContent=Uc;let s=o.createElement("div");s.className="dica",s.setAttribute("role","tooltip"),s.hidden=!0,s.setAttribute("popover","manual"),a.append(n,s),o.documentElement.append(t);let i=null,c,l=!1,u=null;function f(){clearTimeout(c),i=null,l=!1,s.classList.remove("on"),s.hidden=!0;try{s.matches?.(":popover-open")&&s.hidePopover()}catch{}}function p(){if(!i||!i.isConnected)return v();let C=i.getAttribute(Tn),b=C!==null?C:Vo(i);if(!b)return f();C!==null?Xc(s,C,i.getAttribute(Gc)??""):s.textContent=b,s.classList.toggle("claro",!e()),s.hidden=!1;try{typeof s.showPopover=="function"&&!s.matches(":popover-open")&&s.showPopover()}catch{}let w=i.getBoundingClientRect(),O=s.getBoundingClientRect(),M=Jc(w,{largura:O.width,altura:O.height},{w:r.innerWidth,h:r.innerHeight});s.style.left=`${M.x}px`,s.style.top=`${M.y}px`,s.classList.add("on"),l=!0}function E(C,b){let w=o.elementFromPoint(C,b);for(let O=0;O<4&&w?.shadowRoot;O++){let M=w.shadowRoot.elementFromPoint(C,b);if(!M||M===w)break;w=M}return w}function v(){if(!u)return f();let C=E(u.x,u.y),b=C?Zr(Qc(C)):null;if(b===i&&i?.isConnected)return;let w=l;f(),b&&(Vo(b),i=b,w||Xe===0?p():c=setTimeout(p,Xe))}ot=()=>{i&&!i.isConnected&&v()};let y=C=>{let b=C;typeof b.clientX=="number"&&(u={x:b.clientX,y:b.clientY});let w=Zr(C.composedPath());w===i&&i?.isConnected||(f(),w&&(Vo(w),i=w,Xe>0?c=setTimeout(p,Xe):p()))},g=C=>{let b=Zr(C.composedPath());!b||!b.matches?.(":focus-visible")||(f(),Vo(b),i=b,p())},P=()=>f();return o.addEventListener("pointerover",y,!0),o.addEventListener("mouseover",y,!0),o.addEventListener("pointermove",y,!0),o.addEventListener("mousemove",y,!0),o.addEventListener("focusin",g,!0),o.addEventListener("focusout",f,!0),o.addEventListener("pointerdown",f,!0),o.addEventListener("keydown",f,!0),o.addEventListener("scroll",f,!0),o.documentElement.addEventListener("pointerleave",P),()=>{f(),ot=null,o.removeEventListener("pointerover",y,!0),o.removeEventListener("mouseover",y,!0),o.removeEventListener("pointermove",y,!0),o.removeEventListener("mousemove",y,!0),o.documentElement.removeEventListener("pointerleave",P),o.removeEventListener("focusin",g,!0),o.removeEventListener("focusout",f,!0),o.removeEventListener("pointerdown",f,!0),o.removeEventListener("keydown",f,!0),o.removeEventListener("scroll",f,!0),t.remove()}}function Kc(o){let e=o.head?.querySelector(":scope > meta");return!!e&&e.getAttribute("name")==="seipro-modulo"}function Hn(o,e){return Kc(o)?e.SEIPRO_MODULO===void 0:!1}function Vn(o,e){return new Promise(r=>{let t=()=>!!o.head?.firstElementChild;if(o.readyState!=="loading"||t()){r(Hn(o,e));return}let a=null,n=()=>{a?.disconnect(),a=null,o.removeEventListener("DOMContentLoaded",n),r(Hn(o,e))},s=e.MutationObserver;s&&o.documentElement&&(a=new s(()=>{t()&&n()}),a.observe(o.documentElement,{childList:!0,subtree:!0})),o.addEventListener("DOMContentLoaded",n)})}function Je(o,e){let r=o.documentElement,t=o.head;t&&t.parentNode===r?r.insertBefore(e,t):(t??r).appendChild(e)}var io="data-spro-grade",Po="data-spro-grade-pronta",ve="data-spro-grade-escuro",et="spro_grade",rt="spro-grade-pre",Wc=1500,Yc=1e4,Zc="#tblProcessosRecebidos, #tblProcessosGerados, #tblProcessosDetalhado";function ol(){let o=Zc.split(", ").map(t=>`html[${io}] ${t}`).join(`,
`),e=`html[${io}]:not([${Po}]) #divTabelaProcesso::before,
html[${io}]:not([${Po}]) #frmProcedimentoControlar:not(:has(#divTabelaProcesso))::before`,r=["#divFiltro","#newFiltro","#processosProActions","#processosKanban"].map(t=>`html[${io}] ${t}`).join(`,
`);return`${o} { display: none !important; }
/* Com a grade pronta, o container nativo das tabelas (min-height: 200px) so deixaria um vazio entre a grade e o painel de baixo. */
html[${io}][${Po}] #divTabelaProcesso { display: none !important; }
${r} { display: none !important; }
html[${io}] #divRecebidosAreaPaginacaoSuperior, html[${io}] #divRecebidosAreaPaginacaoInferior,
html[${io}] #divGeradosAreaPaginacaoSuperior, html[${io}] #divGeradosAreaPaginacaoInferior { display: none !important; }
${e} {
  content: "";
  display: block;
  flex: 0 0 100%;
  box-sizing: border-box;
  width: 100%;
  height: 392px;
  margin: 6px 0;
  border-radius: 10px;
  --spro-sk: #e6e9ee;
  --spro-sk-2: #f3f4f7;
  background:
    linear-gradient(var(--spro-sk), var(--spro-sk)) 0 0 / 38% 36px no-repeat,
    linear-gradient(var(--spro-sk-2), var(--spro-sk-2)) 100% 0 / 56% 36px no-repeat,
    linear-gradient(var(--spro-sk-2), var(--spro-sk-2)) 0 52px / 100% 34px no-repeat,
    repeating-linear-gradient(to bottom, var(--spro-sk) 0 20px, transparent 20px 44px) 0 100px / 100% 352px no-repeat;
  animation: spro-grade-pulso 1.3s ease-in-out infinite;
}
html[${io}][${ve}]:not([${Po}]) #divTabelaProcesso::before,
html[${io}][${ve}]:not([${Po}]) #frmProcedimentoControlar:not(:has(#divTabelaProcesso))::before { --spro-sk: #2c333b; --spro-sk-2: #232a31; }
@keyframes spro-grade-pulso { 0%, 100% { opacity: 1; } 50% { opacity: 0.55; } }
@media (prefers-reduced-motion: reduce) {
  html[${io}]:not([${Po}]) #divTabelaProcesso::before,
  html[${io}]:not([${Po}]) #frmProcedimentoControlar:not(:has(#divTabelaProcesso))::before { animation: none; }
}`}function Fn(o){try{return o.getItem(et)==="1"}catch{return!1}}function Ke(o,e){try{e?o.setItem(et,"1"):o.removeItem(et)}catch{}}function We(o,e){let r=o.documentElement;if(r.setAttribute(io,"1"),r.removeAttribute(Po),e?r.setAttribute(ve,"1"):r.removeAttribute(ve),!o.getElementById(rt)){let t=o.createElement("style");t.id=rt,t.textContent=ol(),Je(o,t)}}function Ye(o){let e=o.documentElement;e.removeAttribute(io),e.removeAttribute(Po),e.removeAttribute(ve),o.getElementById(rt)?.remove()}var Fo=o=>o.documentElement.hasAttribute(io);function tt(o){o.documentElement.setAttribute(Po,"1")}function Ze(o,e={setTimeout:(r,t)=>setTimeout(r,t),clearTimeout:r=>clearTimeout(r)}){let r=!1,t,a=s=>{r||(r=!0,e.clearTimeout(n),e.clearTimeout(t),o(s))},n=e.setTimeout(()=>a("teto"),Yc);return{iniciarContagem(){r||(t=e.setTimeout(()=>a("prazo"),Wc))},pronta(){r=!0,e.clearTimeout(n),e.clearTimeout(t)},falhou:s=>a(s),encerrada:()=>r}}var jn="http://www.w3.org/2000/svg",el={grade:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M3.5 9.5h17M9 9.5v10M3.5 14.5h17"}]],quadro:[["rect",{x:"3.5",y:"4.5",width:"4.6",height:"15",rx:"1.2"}],["rect",{x:"9.7",y:"4.5",width:"4.6",height:"9",rx:"1.2"}],["rect",{x:"15.9",y:"4.5",width:"4.6",height:"12",rx:"1.2"}]],lista:[["path",{d:"M8 6.5h12M8 12h12M8 17.5h12M4 6.5h.01M4 12h.01M4 17.5h.01"}]],agrupar:[["path",{d:"M4 6h16M4 12h10M4 18h13"}],["path",{d:"M18 10l3 2-3 2"}]],colunas:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M9.2 4.5v15M14.8 4.5v15"}]],disquete:[["path",{d:"M5 4.5h11l3.5 3.5v11a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 19z"}],["path",{d:"M8 4.5v5h7v-5M8 20v-6h8v6"}]],densidade:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]],semPessoa:[["circle",{cx:"12",cy:"8.5",r:"3.6"}],["path",{d:"M5 20c.8-3.6 3.5-5.5 7-5.5s6.2 1.9 7 5.5M4 4l16 16"}]],olhoFechado:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}],["path",{d:"M4 4l16 16"}]],recebido:[["path",{d:"M4 13.5l2.2-7A1.6 1.6 0 0 1 7.7 5.4h8.6a1.6 1.6 0 0 1 1.5 1.1l2.2 7"}],["path",{d:"M4 13.5V18a1.6 1.6 0 0 0 1.6 1.6h12.8A1.6 1.6 0 0 0 20 18v-4.5h-4.6a3.4 3.4 0 0 1-6.8 0z"}]],gerado:[["path",{d:"M14 3.5H7.5A1.5 1.5 0 0 0 6 5v14a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19V7.5z"}],["path",{d:"M14 3.5V7.5h4M9.5 14.5h5M9.5 17h3"}],["path",{d:"M9.5 11.5l2-2 2 2M11.5 9.5v3.5"}]],novaGuia:[["path",{d:"M14 4.5h5.5V10M19.5 4.5L11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],prioridade:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M12 7.5v5.5M12 16.4h.01"}]],seta:[["path",{d:"M6 9l6 6 6-6"}]],setaDireita:[["path",{d:"M9 6l6 6-6 6"}]],desfazer:[["path",{d:"M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"}]],bloquear:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],cadeado:[["rect",{x:"5",y:"10.5",width:"14",height:"9.5",rx:"2"}],["path",{d:"M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"}]],informacao:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M12 11v5M12 8h.01"}]]};function po(o,e=16,r=document){let t=r.createElementNS(jn,"svg"),a={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[n,s]of Object.entries(a))t.setAttribute(n,s);for(let[n,s]of el[o]){let i=r.createElementNS(jn,n);for(let[c,l]of Object.entries(s))i.setAttribute(c,l);t.append(i)}return t}var or="spro-grade-botao",rl="#processosSEIPro .titlePanelHome, #processosSEIPro #divInfraBarraLocalizacao, #divInfraBarraLocalizacao.titlePanelHome, #divInfraBarraLocalizacao",tl="Usar o Novo Controle de Processos",al="Voltar \xE0 vis\xE3o nativa do SEI";function nl(o,e,r){let t=o.querySelector(rl);if(!t)return!1;let a=e?al:tl,n=t.querySelector(`.${or}`);n||(n=o.createElement("button"),n.type="button",n.className=or,n.append(po("grade",18,o)),t.append(n));let s=[...t.children].filter(i=>i.classList.contains("spro-pnl-botao")).at(-1);return s&&s.compareDocumentPosition(n)&2&&s.after(n),n.setAttribute("data-tip",a),n.removeAttribute("title"),n.setAttribute("aria-label",a),n.setAttribute("aria-pressed",String(e)),!0}function Un(o,e){let r=t=>{(t.composedPath?.()[0]??t.target)?.closest?.(`.${or}`)&&(t.preventDefault(),t.stopPropagation(),e())};return o.addEventListener("click",r,!0),()=>o.removeEventListener("click",r,!0)}var Gn=o=>{for(let e of o.querySelectorAll(`.${or}`))e.remove()};function er(o,e,r){let t=()=>nl(o,e(),r);t();let a=o.defaultView?.MutationObserver;if(!a||!o.body)return()=>Gn(o);let n=!1,s=new a(()=>{n||(n=!0,queueMicrotask(()=>{n=!1,s.disconnect(),t(),s.observe(o.body,{childList:!0,subtree:!0})}))});return s.observe(o.body,{childList:!0,subtree:!0}),()=>{s.disconnect(),Gn(o)}}function J(o){return o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim()}var sl=/<div(?: style="text-decoration: line-through;")?><i class="(far fa-square|fas fa-check-square)"><\/i> ?([\s\S]*?)<\/div>/g;function il(o){return o.includes("<div")?o.replace(sl,(e,r,t)=>`
${r==="far fa-square"?"[ ]":"[X]"} ${t}
`).replace(/\n{2,}/g,`
`).trim():o}var cl=/^Anota[\u00e7c][\u00e3a]o( com prioridade)?\s+\/\s+([\s\S]*)\s+\/\s+(.*)$/i;function Bn(o){let e=o.querySelector('a[href*="acao=anotacao_registrar"]');if(!e)return null;let r=e.querySelector("img")?.getAttribute("src")??"",t=/anotacao2\.|prioridade/i.test(r),a=cl.exec(e.getAttribute("aria-label")??"");if(a){let i=j(a[2]).replace(/\r\n?/g,`
`).trim();return i?{texto:i,autor:a[3].trim(),prioridade:!!a[1]||t}:null}let n=go(e.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];if(typeof n?.[0]!="string")return null;let s=il(V(n[0])).trim();return s?{texto:s,autor:V(n[1]).trim(),prioridade:t}:null}function Xn(o,e,r){if(e){let a={idProcedimento:o,origem:"nativo",vencimento:e.data,idControlePrazo:e.idControlePrazo,sigla:e.sigla,linkNativo:e.link,...e.concluidoEm?{concluidoEm:e.concluidoEm}:{}};return r?.vencimento&&r.data===e.data?{...a,origem:"ambos",hora:r.hora,texto:r.texto||void 0}:a}if(!r)return null;let t={idProcedimento:o,origem:"marcador",hora:r.hora,texto:r.texto||void 0};return r.vencimento?{...t,vencimento:r.data}:{...t,inicio:r.data}}var ll='a[href*="acao=controle_prazo_definir"]',dl=/^Controle de Prazo\s*\/\s*(\S+)\s+(\d{2})\/(\d{2})\/(\d{4})\s*\(([^)]*)\)\s*$/s,Qn=(o,e,r)=>`${r}-${e}-${o}`;function ul(o){let e=o.trim().toLowerCase(),r=/^conclu[i\u00ED]do em (\d{2})\/(\d{2})\/(\d{4})$/.exec(e);return r?{estado:"concluido",concluidoEm:Qn(r[1],r[2],r[3])}:/^at[e\u00E9] hoje$/.test(e)?{estado:"hoje"}:/^atrasado \d+ dias?$/.test(e)?{estado:"atrasado"}:/^\d+ dias?$/.test(e)?{estado:"noPrazo"}:null}function at(o){let e=o.querySelector(ll);if(!e)return null;let r=e.getAttribute("aria-label")??"";if(!r){let l=go(e.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];typeof l?.[0]=="string"&&(r=`Controle de Prazo / ${V(l[0])}`)}let t=dl.exec(j(r).replace(/\s+/g," ").trim());if(!t)return null;let a=ul(t[5]);if(!a)return null;let n=j(e.getAttribute("href")??""),s=Y(n),i=s.get("id_controle_prazo")??"",c=s.get("id_procedimento")??o.id.replace(/^P/,"");return!i||!c?null:{idControlePrazo:i,idProcedimento:c,sigla:t[1],data:Qn(t[2],t[3],t[4]),link:n,...a}}var Jn=/(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{4})/,Kn=/\b([01]?\d|2[0-3]):([0-5]\d)\b/,Wn=new RegExp("(?<!\\p{L})at[e\\u00E9](?!\\p{L})","iu");function pl(o,e,r){let t=`${r}-${e}-${o}`;try{return Ko($e(t))===t?t:null}catch{return null}}var ml=o=>o.padStart(2,"0");function nt(o){let e=o.replace(/\r\n?/g,`
`),r=Jn.exec(e);if(!r)return null;let t=pl(r[1],r[2],r[3]);if(!t)return null;let a=Kn.exec(e),n=a?`${ml(a[1])}:${a[2]}`:void 0,s=Wn.test(e),i=e.replace(Wn,"").replace(Jn,"");return a&&(i=i.replace(Kn,"")),i=i.replace(/[ \t]+/g," ").replace(/^[ \t]*\n+|\n+[ \t]*$/g,"").trim(),{data:t,hora:n,vencimento:s,texto:i}}function Yn(o){let e=[];for(let r of o.querySelectorAll('a[href*="acao=andamento_marcador_gerenciar"]')){let t=go(r.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];typeof t?.[0]=="string"&&e.push({texto:V(t[0]),nome:V(t[1])})}return e}function fl(o,e){let r=/Tipo (.*?)(?: \/ Especifica|$)/.exec(o)?.[1]?.trim()??"",t=/Especifica\S* (.*)$/.exec(o)?.[1]?.trim()??"";if(r)return{tipo:r,especificacao:t};let a=go(e.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];return a&&a.length>=2?{tipo:V(a[1]).trim(),especificacao:V(a[0]).trim()}:{tipo:r,especificacao:t}}function gl(o,e){let r=o.querySelector("a[href*='procedimento_atribuicao_listar']");return r?r.closest("td")??void 0:e.filter(t=>!t.classList.contains("prazoBoxDisplay")).at(-1)}function hl(o){return o?.querySelector("a[data-spro-login]")?.getAttribute("data-spro-login")?.trim()||H(o).replace(/^\(|\)$/g,"")}function Zn(o,e){let r=o.querySelector("input[type=checkbox]"),t=o.querySelector("a[href*='procedimento_trabalhar']");if(!r||!t)return null;let a=r.getAttribute("aria-label")??"",n=/^Sigiloso\b/.test(a)||/Sigiloso/.test(t.getAttribute("class")??""),s=fl(a,t),i=[...o.querySelectorAll("td")],c=n?[]:[...i[1]?.querySelectorAll("a[aria-label]")??[]].map(l=>l.getAttribute("aria-label")??"");return{idProcedimento:r.getAttribute("value")??Y(t.getAttribute("href")??"").get("id_procedimento")??"",protocolo:r.getAttribute("title")??H(t),grupo:e,tipo:s.tipo,especificacao:n?"":s.especificacao,sigiloso:n,novo:/NaoVisualizado/.test(t.getAttribute("class")??""),atribuido:hl(gl(o,i)),sinais:c,documentoNovo:!!i[1]?.querySelector("img[src*='exclamacao']")||c.some(l=>/documento foi inclu/i.test(l))}}var bl=/marcador_([a-z0-9_]+)\.svg/i,vl=/\b(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?\b/;function os(o){let e=vl.exec(o);if(!e)return;let r=new Date(Number(e[3]),Number(e[2])-1,Number(e[1]),Number(e[4]??0),Number(e[5]??0),Number(e[6]??0)).getTime();return Number.isFinite(r)?r:void 0}function xl(o){let e=[];for(let r of o.querySelectorAll('a[href*="acao=andamento_marcador_gerenciar"]')){let t=go(r.getAttribute("onmouseover")??"","infraTooltipMostrar")[0],a=j(r.getAttribute("aria-label")??"").trim(),n=/^Marcador\s*\/\s*(.*)$/s.exec(a),s=(typeof t?.[1]=="string"&&t[1]?V(t[1]):n?.[1]??"").trim();if(!s)continue;let i=typeof t?.[0]=="string"?V(t[0]).trim():"",c=os(a)??os(i);e.push({nome:s,cor:bl.exec(r.querySelector("img")?.getAttribute("src")??"")?.[1]??"",texto:i,...c!==void 0?{dataHora:c}:{}})}return e}function Al(o){let e=[];for(let r of o.querySelectorAll("a")){let t=r.querySelector("img")?.getAttribute("src")??"",a=/retorno_(programado|aguardando)(\d)?\.svg/.exec(t);if(!a)continue;let n=j(r.getAttribute("aria-label")??"").trim();e.push({tipo:a[1],descricao:n,atrasado:a[2]==="3"||/atrasad/i.test(n)})}return e}function El(o){let e=o.querySelector('a[href*="acao=procedimento_atribuicao_listar"], a.ancoraSigla'),r=(e?.getAttribute("data-spro-login")??e?.textContent)?.trim();if(!e||!r)return;let t=j(e.getAttribute("title")??"").replace(/^Atribu[i\u00ED]do para\s+/i,"").trim();return{sigla:r,nome:t||r}}function st(o,e){let r=Zn(o,e.grupo);if(!r?.idProcedimento)return null;let t=xl(o),a=null;for(let g of Yn(o)){let P=nt(g.texto);if(P){a=P;break}}let n={id:r.idProcedimento,protocolo:r.protocolo,grupo:e.grupo,tipo:r.tipo,especificacao:r.especificacao,sigiloso:r.sigiloso,naoVisualizado:r.novo,marcadores:t,retornos:Al(o),acompanhamentoEspecial:!!o.querySelector('a[href*="acao=acompanhamento"] , img[src*="acompanhamento_especial"], .acompanhamentoesp_icon'),documentoNovo:r.documentoNovo,pagina:e.pagina,naPaginaAtual:e.naPaginaAtual},s=o.querySelector('a[href*="acao=procedimento_trabalhar"]')?.getAttribute("onmouseover")??"";/\(URGENTE\)/.test(s)&&(n.urgente=!0),/\(TRANCADO\)/.test(s)&&(n.trancado=!0);let i=o.querySelector(".acompanhamentoesp_icon");if(i){let g=i.getAttribute("data-spro-grupo");if(g)n.acompanhamentoGrupo=V(g);else{let P=go(i.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];typeof P?.[1]=="string"&&P[1]&&(n.acompanhamentoGrupo=V(P[1]))}}let c=o.querySelector('a[href*="acao=procedimento_trabalhar"]')?.getAttribute("href");c&&(n.link=j(c));let l=o.querySelector('a[href*="acao=andamento_marcador_gerenciar"]')?.getAttribute("href");l&&!r.sigiloso&&(n.linkMarcadores=j(l));let u=o.querySelector('img[src*="exclamacao"]'),f=u?.closest("a")??u;if(f){let g=go(f.getAttribute("onmouseover")??"","infraTooltipMostrar")[0],P=((typeof g?.[0]=="string"&&g[0]?V(g[0]):"")||j(f.getAttribute("aria-label")??"")||j(f.getAttribute("title")??"")||j(u?.getAttribute("title")??"")||j(u?.getAttribute("alt")??"")).trim();P&&(n.documentoNovoDica=P)}let p=o.querySelector('a[href*="andamento_situacao_gerenciar"]');if(p){let g=go(p.getAttribute("onmouseover")??"","infraTooltipMostrar")[0],P=((typeof g?.[0]=="string"&&g[0]?V(g[0]):"")||j(p.getAttribute("aria-label")??"")).trim();P&&(n.pontoControle=P)}let E=El(o);E&&(n.atribuicao=E);let v=Bn(o);v&&(n.anotacao=v);let y=Xn(n.id,at(o),a);return y&&(n.prazo=y),n}var rs="#tblProcessosRecebidos, #tblProcessosGerados, #tblProcessosDetalhado",yl={recebidos:"tblProcessosRecebidos",gerados:"tblProcessosGerados"},Pl=[[/^tipo( do processo)?$/,"tipo"],[/^especificacao$/,"especificacao"],[/^(atribuicao|atribuido( para)?|responsavel)$/,"atribuicao"],[/^marcador(es)?$/,"marcador"],[/^prioridade$/,"prioridade"],[/^interessados?$/,"interessados"],[/^observacao$/,"observacao"],[/^ultima mov/,"ultimaMov"]];function Sl(o){let e=new Map;return[...(o.querySelector("thead tr")??[...o.querySelectorAll("tr")].find(t=>t.querySelector("th")))?.children??[]].forEach((t,a)=>{let n=J(t.textContent??""),s=Pl.find(([i])=>i.test(n));s&&e.set(a,s[1])}),e}function es(o){let e=(o?.querySelector("caption")?.textContent??"").replace(/\s+/g," "),r=Number(/(\d+)\s+registro/.exec(e)?.[1]??0),t=/(\d+)\s+a\s+(\d+)\s*\)?/.exec(e);return{total:r,porPagina:t?Number(t[2])-Number(t[1])+1:0}}function wl(o,e,r){if(!r.size)return;let t=[...e.children];for(let[a,n]of r){let s=(t[a]?.textContent??"").replace(/\s+/g," ").trim();if(s)if(n==="tipo"&&!o.tipo)o.tipo=s;else if(n==="especificacao"&&!o.especificacao&&!o.sigiloso)o.especificacao=s;else if(n==="atribuicao"&&!o.atribuicao){let i=s.replace(/^\(|\)$/g,"");o.atribuicao={sigla:i,nome:i}}else if(n==="marcador"&&!o.marcadores.length)o.marcadores=[{nome:s,cor:"",texto:""}];else{if(o.sigiloso&&(n==="interessados"||n==="observacao"))continue;if(n==="prioridade")o.prioridade=s;else if(n==="interessados")o.interessados=s;else if(n==="observacao")o.observacao=s;else if(n==="ultimaMov"){let i=/(\d{2})\/(\d{2})\/(\d{4})/.exec(s);i&&(o.ultimaMov=`${i[3]}-${i[2]}-${i[1]}`)}}}}function Dl(o){let e=o.querySelector("input[type=checkbox]")?.getAttribute("name")??"";return/^chkGerados/i.test(e)?"gerados":"recebidos"}function Yo(o,e={}){let r=e.pagina??0,t=e.naPaginaAtual??!0,a=[],n={recebidos:0,gerados:0},s={recebidos:0,gerados:0},i=o.getElementById("tblProcessosDetalhado"),c=new Set,l=p=>{p&&!c.has(p.id)&&(c.add(p.id),a.push(p))};for(let p of["recebidos","gerados"]){let E=o.getElementById(yl[p]),{total:v,porPagina:y}=es(E);n[p]=v,s[p]=y;for(let g of E?.querySelectorAll('tr[id^="P"]')??[]){let P=g.classList.contains("typeGerados")?"gerados":p;l(st(g,{grupo:P,pagina:r,naPaginaAtual:t}))}}if(i){let p=Sl(i),{total:E,porPagina:v}=es(i);for(let y of i.querySelectorAll("tr")){if(!y.querySelector('a[href*="procedimento_trabalhar"]'))continue;let g=Dl(y),P=st(y,{grupo:g,pagina:r,naPaginaAtual:t});P&&!c.has(P.id)&&(wl(P,y,p),l(P),n[g]=Math.max(n[g],E),s[g]=Math.max(s[g],v))}}let u=p=>o.getElementById(p)?.getAttribute("value")??"",f={recebidos:{itens:u("hdnRecebidosItens"),hash:u("hdnRecebidosItensHash")},gerados:{itens:u("hdnGeradosItens"),hash:u("hdnGeradosItensHash")},detalhado:{itens:u("hdnDetalhadoItens"),hash:u("hdnDetalhadoItensHash")}};return{processos:a,totais:n,porPagina:s,visao:i?"detalhada":"resumida",selecoes:f}}var Ml=/\b(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})(?::(\d{2}))?\b/;function Cl(o){let e=Ml.exec(o);if(!e)return;let r=new Date(Number(e[3]),Number(e[2])-1,Number(e[1]),Number(e[4]),Number(e[5]),Number(e[6]??0)).getTime();return Number.isFinite(r)?r:void 0}function Ol(o){let e={};for(let r of o.querySelectorAll("tr.infraTrClara, tr.infraTrEscura, table.infraTable tr")){let t=[...r.children].filter(i=>i.tagName==="TD");if(t.length<3)continue;let a="",n;for(let i of t){let c=(i.textContent??"").replace(/\u00A0/g," ").replace(/\s+/g," ").trim();if(!a&&i.querySelector('img[src*="marcador_"]')&&(a=c||(i.querySelector("img")?.getAttribute("title")??"").trim()),n===void 0){let l=Cl(c);l!==void 0&&(n=l)}}if(!a||n===void 0)continue;let s=J(a);(e[s]===void 0||n>e[s])&&(e[s]=n)}return e}async function ts(o,e,r){if(!e.linkMarcadores)return null;try{let t=await o.http.obter(e.linkMarcadores,{sinal:r}),a=Ol(t.doc);return Object.keys(a).length?a:null}catch(t){return t instanceof N&&(t.codigo==="SEI_SIGILOSO"||t.codigo==="SEI_ACAO_INDISPONIVEL"||t.codigo==="SEI_NAO_ENCONTRADO"||t.codigo==="CANCELADO"),null}}var Ll=60;async function as(o,e,r={}){let t=r.maxPaginas??Ll,a=[],n=new Set(o.processos.map(l=>l.id)),s=!0,i,c=!1;try{for(let l of["recebidos","gerados"]){let u=o.totais[l],f=o.processos.filter(v=>v.grupo===l).length,p=o.porPagina[l]||f||1,E=Math.max(1,Math.ceil(u/p));for(let v=1;f<u;v+=1){if(r.sinal?.aborted)return s=!1,{processos:a,completo:s,...i?{erro:i}:{}};if(v>=t){s=!1;break}c=!0;let y=await e.pagina(l,v,r.sinal),g=Yo(y,{pagina:v,naPaginaAtual:!1}),P=g.processos.filter(C=>C.grupo===l&&!n.has(C.id));if(!P.length)break;for(let C of P)n.add(C.id);f+=P.length,a.push(...P),g.visao==="detalhada"?r.aoSelecao?.("detalhado",v,g.selecoes.detalhado):r.aoSelecao?.(l,v,g.selecoes[l]),r.aoPagina?.(P),r.aoProgresso?.({grupo:l,paginasLidas:v+1,paginasTotal:E,processos:f,total:u})}f<u&&(s=!1)}}catch(l){s=!1,i=l instanceof Error?l.message:String(l)}finally{if(c)try{await e.restaurar()}catch(l){i??=`N\xE3o foi poss\xEDvel voltar \xE0 primeira p\xE1gina: ${l instanceof Error?l.message:String(l)}`}}return{processos:a,completo:s,...i?{erro:i}:{}}}var kl=["hdnRecebidosItensSelecionados","hdnGeradosItensSelecionados","hdnRecebidosItemId","hdnGeradosItemId","hdnDetalhadoItensSelecionados","hdnDetalhadoItemId"];function it(o,e,r="resumida"){let t="#frmProcedimentoControlar",a=()=>({hdnRecebidosPaginaAtual:"0",hdnGeradosPaginaAtual:"0",hdnDetalhadoPaginaAtual:"0",...Object.fromEntries(kl.map(n=>[n,""]))});return{async pagina(n,s,i){let c=r==="detalhada"?"hdnDetalhadoPaginaAtual":n==="recebidos"?"hdnRecebidosPaginaAtual":"hdnGeradosPaginaAtual";return(await B.de(e,t,o).definir({...a(),[c]:String(s)}).enviar({sinal:i,aceitarValidacao:!0})).doc},async restaurar(n){await B.de(e,t,o).definir(a()).enviar({sinal:n,aceitarValidacao:!0})},restaurarAoSair(){try{let n=B.de(e,t,o);fetch(o.absoluta(n.action),{method:"POST",keepalive:!0,credentials:"include",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams(n.definir(a()).pares()).toString()}).catch(()=>{})}catch{}}}}var Il=30*6e4,ns=5e3,ct=()=>({vistoEm:{}});function is(o){if(!o||typeof o!="object")return ct();let e=o,r={};if(e.vistoEm&&typeof e.vistoEm=="object")for(let[i,c]of Object.entries(e.vistoEm))typeof c=="number"&&Number.isFinite(c)&&c>0&&(r[i]=c);let t=i=>typeof i=="number"&&Number.isFinite(i)?i:void 0,a={vistoEm:r},n=t(e.visitaAtual),s=t(e.visitaAnterior);return n!==void 0&&(a.visitaAtual=n),s!==void 0&&(a.visitaAnterior=s),a}function cs(o,e){return o.visitaAtual===void 0?{...o,visitaAtual:e}:e-o.visitaAtual>Il?{...o,visitaAnterior:o.visitaAtual,visitaAtual:e}:o}function lt(o,e,r,t){let a={...o.vistoEm};for(let s of e)a[s]===void 0&&(a[s]=r);if(t){let s=new Set(e);for(let i of Object.keys(a))s.has(i)||delete a[i]}let n=Object.keys(a);if(n.length>ns)for(let s of n.sort((i,c)=>a[c]-a[i]).slice(ns))delete a[s];return{...o,vistoEm:a}}function ls(o,e){return o.map(r=>e.vistoEm[r.id]!==void 0?{...r,vistoEm:e.vistoEm[r.id]}:r)}function Zo(o){if(o===null)return"";if(o<1)return"hoje";if(o===1)return"1 dia";if(o<60)return`${o} dias`;let e=Math.floor(o/30);return e<24?`${e} meses`:`${Math.floor(o/365)} anos`}var ds="Contado desde a primeira vez que o SEI Pro viu o processo nesta unidade (o SEI n\xE3o informa a data de chegada).";var rr=o=>`${o} ${Math.abs(o)===1?"dia":"dias"}`,us=Number.MAX_SAFE_INTEGER;function dt(o,e){let r=[e];return o.hora&&o.vencimento&&(r[0]=e.replace(/\.$/,"")+` \xE0s ${o.hora}.`),o.texto&&r.push(o.texto),o.sigla&&r.push(`Definido por ${o.sigla} no controle de prazo do SEI.`),r.join(`
`)}function ps(o,e){let r=o.vencimento;if(o.concluidoEm&&r)return{situacao:"concluido",texto:`conclu\xEDdo em ${Ao(o.concluidoEm).slice(0,5)}`,dica:dt(o,`Prazo de ${Ao(r)} conclu\xEDdo em ${Ao(o.concluidoEm)}.`),ordem:us,sorter:`${r} 23:59:59`};if(r){let s=qo(e,r),i=`${r} ${o.hora??"23:59"}:00`,c=dt(o,`Vence em ${Ao(r)}.`);return s===0?{situacao:"hoje",texto:"vence hoje",dica:c,ordem:0,sorter:i}:s<0?{situacao:"atrasado",texto:`${rr(-s)} de atraso`,dica:c,ordem:s,sorter:i}:{situacao:"noPrazo",texto:`vence em ${rr(s)}`,dica:c,ordem:s,sorter:i}}let t=o.inicio??e,a=qo(t,e);return{situacao:"desde",texto:a===0?"hoje":a>0?`h\xE1 ${rr(a)}`:`em ${rr(-a)}`,dica:dt(o,`Contando desde ${Ao(t)}.`),ordem:us-1,sorter:`${t} ${o.hora??"23:59"}:00`}}function ho(o,e){return o.prazo?ps(o.prazo,e.hoje):null}function So(o,e){return o.vistoEm===void 0?null:Math.max(0,Math.floor((e.agora-o.vistoEm)/864e5))}function No(o,e){return o.ultimaMov?Math.max(0,qo(o.ultimaMov,e.hoje)):null}function ms(o,e){return e.visitaAnterior!==void 0&&o.vistoEm!==void 0&&o.vistoEm>e.visitaAnterior}function xe(o,e){let r=ho(o,e);return!r||r.situacao==="concluido"||r.situacao==="desde"?null:r.ordem}var Nl=new Intl.Collator("pt-BR",{sensitivity:"base",numeric:!0});function Rl(o,e=[]){return[...o.values()].sort((r,t)=>{let a=e.indexOf(r.chave),n=e.indexOf(t.chave);return a>=0||n>=0?(a<0?-1:a)-(n<0?-1:n):Nl.compare(r.rotulo,t.rotulo)})}function K(o,e,r,t){let a=o.get(e);return a||(a={chave:e,rotulo:r,itens:[],...t?{tom:t}:{}},o.set(e,a)),a}var oe=[["atrasado","Atrasados","perigo"],["hoje","Vencem hoje","aviso"],["semana","Pr\xF3ximos 7 dias","aviso"],["mes","Pr\xF3ximos 30 dias","neutro"],["depois","Depois de 30 dias","neutro"],["desde","Contando desde uma data","neutro"],["concluido","Prazo conclu\xEDdo","neutro"],["sem","Sem prazo","neutro"]];function Ae(o,e){let r=ho(o,e);if(!r)return"sem";if(r.situacao==="concluido")return"concluido";if(r.situacao==="desde")return"desde";if(r.situacao==="atrasado")return"atrasado";if(r.situacao==="hoje")return"hoje";let t=xe(o,e)??0;return t<=7?"semana":t<=30?"mes":"depois"}var fs=[["recente","Chegaram hoje"],["semana","Nos \xFAltimos 7 dias"],["mes","Nos \xFAltimos 30 dias"],["antigo","H\xE1 mais de 30 dias"],["desconhecido","Sem registro"]];function $l(o,e){let r=So(o,e);return r===null?"desconhecido":r<1?"recente":r<=7?"semana":r<=30?"mes":"antigo"}function Ro(o,e){return e.map(r=>o.get(r[0])).filter(r=>!!r)}function Ee(o){if(!o.marcadores.length)return;if(o.marcadores.length===1)return o.marcadores[0];let e=o.marcadores[o.marcadores.length-1],r=e.dataHora!==void 0;for(let t=0;t<o.marcadores.length;t++){let a=o.marcadores[t];a.dataHora!==void 0&&(!r||a.dataHora>e.dataHora)&&(e=a,r=!0)}return e}function tr(o,e,r){if(e==="nenhum")return[{chave:"todos",rotulo:"Todos",itens:o}];let t=new Map;for(let a of o)switch(e){case"responsavel":a.atribuicao?K(t,`u:${a.atribuicao.sigla}`,a.atribuicao.nome===a.atribuicao.sigla?a.atribuicao.sigla:`${a.atribuicao.nome} (${a.atribuicao.sigla})`).itens.push(a):K(t,"sem","Sem respons\xE1vel").itens.push(a);break;case"tipo":K(t,`t:${a.tipo||"-"}`,a.tipo||"Sem tipo").itens.push(a);break;case"marcador":{let n=Ee(a);n?K(t,`m:${n.nome}`,n.nome).itens.push(a):K(t,"sem","Sem marcador").itens.push(a);break}case"prazo":{let n=Ae(a,r),s=oe.find(i=>i[0]===n);K(t,n,s[1],s[2]).itens.push(a);break}case"situacao":a.naoVisualizado?K(t,"novo","N\xE3o visualizados","aviso").itens.push(a):K(t,"lido","Visualizados").itens.push(a);break;case"grupo":K(t,a.grupo,a.grupo==="recebidos"?"Recebidos":"Gerados").itens.push(a);break;case"anotacao":a.anotacao?.prioridade?K(t,"prio","Anota\xE7\xE3o com prioridade","aviso").itens.push(a):a.anotacao?K(t,"com","Com anota\xE7\xE3o").itens.push(a):K(t,"sem","Sem anota\xE7\xE3o").itens.push(a);break;case"acompanhamento":a.acompanhamentoEspecial?K(t,"com","Em acompanhamento especial").itens.push(a):K(t,"sem","Fora do acompanhamento especial").itens.push(a);break;case"retorno":a.retornos.some(n=>n.atrasado)?K(t,"atrasado","Retorno atrasado","perigo").itens.push(a):a.retornos.some(n=>n.tipo==="aguardando")?K(t,"aguardando","Aguardando retorno").itens.push(a):a.retornos.length?K(t,"programado","Retorno programado").itens.push(a):K(t,"sem","Sem retorno").itens.push(a);break;case"caixa":{let n=$l(a,r);K(t,n,fs.find(s=>s[0]===n)[1]).itens.push(a);break}case"autuacao":case"recebimento":case"envio":{let n=bn(r.andamentos?.[a.id]?.[e],r.hoje);K(t,n,Qr.find(s=>s[0]===n)[1]).itens.push(a);break}case"unidadeEnvio":{let n=r.andamentos?.[a.id]?.unidadeEnvio;n?K(t,`u:${n}`,n).itens.push(a):K(t,"sem","Sem informa\xE7\xE3o").itens.push(a);break}}return e==="prazo"?Ro(t,oe):e==="caixa"?Ro(t,fs):e==="autuacao"||e==="recebimento"||e==="envio"?Ro(t,Qr):e==="situacao"?Ro(t,[["novo",""],["lido",""]]):e==="grupo"?Ro(t,[["recebidos",""],["gerados",""]]):e==="anotacao"?Ro(t,[["prio",""],["com",""],["sem",""]]):e==="acompanhamento"?Ro(t,[["com",""],["sem",""]]):e==="retorno"?Ro(t,[["atrasado",""],["aguardando",""],["programado",""],["sem",""]]):Rl(t,["sem"])}var ut={nenhum:"Sem agrupamento",responsavel:"Respons\xE1vel",tipo:"Tipo de processo",marcador:"Marcador",prazo:"Prazo",situacao:"Visualiza\xE7\xE3o",grupo:"Recebidos e gerados",anotacao:"Anota\xE7\xE3o",acompanhamento:"Acompanhamento especial",retorno:"Retorno programado",caixa:"Tempo na caixa",autuacao:"Data de autua\xE7\xE3o",recebimento:"Data de recebimento",envio:"Data de envio",unidadeEnvio:"Unidade de envio"};var ar=new Intl.Collator("pt-BR",{sensitivity:"base",numeric:!0}),xo="sem";function mt(o,e,r,t={}){let a=new Map,n=(i,c,l,u,f)=>{let p=a.get(i);return p||(p={chave:i,titulo:c,itens:[],aceitaSoltar:l,excedeu:!1,...u?{motivoSomenteLeitura:u}:{},...f?{tom:f}:{}},a.set(i,p)),p};if(e.colunas==="marcador"){if(e.colunasVazias){n(xo,"Sem marcador",!0);for(let i of[...t.marcadores??[]].sort(ar.compare))n(`m:${i}`,i,!0)}for(let i of o){let c=Ee(i);c?n(`m:${c.nome}`,c.nome,!0).itens.push(i):n(xo,"Sem marcador",!0).itens.push(i)}}else if(e.colunas==="responsavel"){n(xo,"Sem respons\xE1vel",!0);for(let i of t.responsaveis??[])n(`u:${i.sigla}`,`${i.nome} (${i.sigla})`,!0);for(let i of o)i.atribuicao?n(`u:${i.atribuicao.sigla}`,`${i.atribuicao.nome} (${i.atribuicao.sigla})`,!0).itens.push(i):n(xo,"Sem respons\xE1vel",!0).itens.push(i)}else if(e.colunas==="prazo"){for(let[i,c,l]of oe)i!=="desde"&&n(i,c,!1,"O prazo \xE9 definido pelo bot\xE3o de prazo, n\xE3o arrastando.",l);for(let i of o){let c=Ae(i,r);n(c==="desde"?"sem":c,"",!1).itens.push(i)}}else for(let i of o)n(`t:${i.tipo}`,i.tipo||"Sem tipo",!1,"O tipo do processo n\xE3o muda arrastando.").itens.push(i);let s=[...a.values()];if(e.colunas==="prazo"&&(s=s.filter(i=>i.itens.length||i.titulo)),e.colunas==="marcador"?(e.colunasVazias||(s=s.filter(i=>i.itens.length>0)),s.sort((i,c)=>{let l=c.itens.length-i.itens.length;return l!==0?l:i.chave===xo?1:c.chave===xo?-1:ar.compare(i.titulo,c.titulo)})):e.colunas==="responsavel"?s.sort((i,c)=>i.chave===xo?-1:c.chave===xo?1:ar.compare(i.titulo,c.titulo)):e.colunas==="tipo"&&s.sort((i,c)=>ar.compare(i.titulo,c.titulo)),e.ordemColunas?.length){let i=new Map(e.ordemColunas.map((c,l)=>[c,l]));s.sort((c,l)=>{let u=i.get(c.chave),f=i.get(l.chave);return u!==void 0&&f!==void 0?u-f:u!==void 0?-1:f!==void 0?1:0})}if(e.ordemCartoes)for(let i of s){let c=e.ordemCartoes[ht(e.colunas,i.chave)];if(!c?.length||i.itens.length<2)continue;let l=new Map(c.map((u,f)=>[u,f]));i.itens.sort((u,f)=>{let p=l.get(u.id),E=l.get(f.id);return p!==void 0&&E!==void 0?p-E:p!==void 0?-1:E!==void 0?1:0})}if(e.limite>0)for(let i of s)i.excedeu=i.itens.length>e.limite;return s}function gs(o,e,r){if(e===r)return[...o];let t=o.indexOf(e),a=o.indexOf(r);if(t<0||a<0)return[...o];let n=[...o];return n.splice(t,1),n.splice(a,0,e),n}function pt(o,e,r,t="antes"){let a=[...new Set(o)],n=a.indexOf(e);if(n<0||e===r)return a;let s=[...a];if(s.splice(n,1),r===null)return s.push(e),s;let i=s.indexOf(r);return i<0?(s.push(e),s):(s.splice(t==="depois"?i+1:i,0,e),s)}var ft=500,gt=100,ht=(o,e)=>`${o}|${e}`;function hs(o,e,r,t,a){let n=[...new Set(o)],s=new Set(n);for(let c of e)s.has(c)||(n.push(c),s.add(c));if(t!==null)return pt(n,r,t,a);let i=e.filter(c=>c!==r);return i.length?pt(n,r,i[i.length-1],"depois"):pt(n,r,null)}function bs(o,e,r,t){let a=mt(o,{colunas:e.colunas,limite:0,raiasPorResponsavel:!1},r);return new Set(a.find(n=>n.chave===t)?.itens.map(n=>n.id)??[])}function vs(o,e,r,t){let a=(t?r.filter(i=>t.has(i)):r).slice(0,ft),n={};for(let[i,c]of Object.entries(o??{}))i!==e&&(n[i]=c);a.length&&(n[e]=a);let s=Object.keys(n);for(let i of s.slice(0,Math.max(0,s.length-gt)))delete n[i];return Object.keys(n).length?n:void 0}var nr=o=>o.slice(o.indexOf(":")+1);function xs(o,e,r,t){if(r===t)return{ok:!1,motivo:"Mesma coluna."};if(o==="marcador"){if(e.sigiloso)return{ok:!1,motivo:"O SEI Pro n\xE3o altera marcadores de processo sigiloso."};let a=r===xo?void 0:nr(r),n=t===xo?void 0:nr(t);if(a&&!e.marcadores.some(l=>l.nome===a))return{ok:!1,motivo:"O processo j\xE1 n\xE3o tem esse marcador."};let s=n?e.marcadores.some(l=>l.nome===n):!1,i=a?e.marcadores.find(l=>l.nome===a)?.texto:void 0,c={tipo:"marcador",id:e.id,protocolo:e.protocolo};return a&&(c.remover=a),n&&!s&&(c.adicionar=n,i&&(c.texto=i)),!c.remover&&!c.adicionar?{ok:!1,motivo:"Nada a mudar."}:{ok:!0,movimento:c}}return o==="responsavel"?{ok:!0,movimento:{tipo:"atribuicao",id:e.id,protocolo:e.protocolo,para:t===xo?null:nr(t),de:r===xo?null:nr(r)}}:{ok:!1,motivo:"Esta divis\xE3o do quadro \xE9 s\xF3 de leitura."}}function bt(o,e,r={}){if(e.tipo==="atribuicao"){if(e.para===null){let{atribuicao:a,...n}=o;return n}return{...o,atribuicao:{sigla:e.para,nome:r[e.para]??e.para}}}let t=o.marcadores;return e.remover&&(t=t.filter(a=>a.nome!==e.remover)),e.adicionar&&(t=[...t,{nome:e.adicionar,cor:"",texto:e.texto??"",dataHora:Date.now()}]),{...o,marcadores:t}}var ee=["processo","especificacao","tipo","responsavel","marcadores","prazo","anotacao","caixa","parado","sinais"],jo={processo:"Processo",tipo:"Tipo",especificacao:"Especifica\xE7\xE3o",responsavel:"Respons\xE1vel",marcadores:"Marcadores",prazo:"Prazo",anotacao:"Anota\xE7\xE3o",caixa:"Na caixa",parado:"Parado h\xE1",sinais:"Sinais"};var Tl=30,_l=40,zl=()=>({colunas:"marcador",limite:0,raiasPorResponsavel:!1}),ql=["processo","especificacao","tipo","responsavel","marcadores","prazo","anotacao"],vt=2;function re(){return{id:"",nome:"Padr\xE3o",busca:"",ordem:[],agrupar:"nenhum",modo:"tabela",colv:vt,colunas:[...ql],densidade:"confortavel",quadro:zl()}}var Hl=["nenhum","responsavel","tipo","marcador","prazo","situacao","grupo","anotacao","acompanhamento","retorno","caixa","autuacao","recebimento","envio","unidadeEnvio"],Vl=["protocolo","tipo","responsavel","marcador","prazo","caixa","parado","novo"],Fl=["marcador","responsavel","prazo","tipo"];function sr(o){let e=re();if(!o||typeof o!="object")return e;let r=o,t=Array.isArray(r.ordem)?r.ordem.filter(u=>!!u&&typeof u=="object"&&Vl.includes(u.campo)).slice(0,4).map(u=>({campo:u.campo,decrescente:u.decrescente===!0})):[],a=Array.isArray(r.colunas)?[...new Set(r.colunas.filter(u=>ee.includes(u)))]:[];if(a.includes("processo")&&r.colv!==vt&&!a.includes("especificacao")){let u=a.indexOf("processo");a=[...a.slice(0,u+1),"especificacao",...a.slice(u+1)]}let n=r.quadro&&typeof r.quadro=="object"?r.quadro:{},s=Array.isArray(n.ordemColunas)?[...new Set(n.ordemColunas.filter(u=>typeof u=="string"&&u.length>0))].slice(0,200):void 0,i;if(n.ordemCartoes&&typeof n.ordemCartoes=="object"&&!Array.isArray(n.ordemCartoes)){let u={};for(let[f,p]of Object.entries(n.ordemCartoes)){if(!f||!Array.isArray(p))continue;let E=[...new Set(p.filter(v=>typeof v=="string"&&v.length>0))].slice(0,ft);if(E.length&&(u[f]=E),Object.keys(u).length>=gt)break}Object.keys(u).length&&(i=u)}let c=Array.isArray(n.colunasRecolhidas)?[...new Set(n.colunasRecolhidas.filter(u=>typeof u=="string"&&u.length>0))].slice(0,200):void 0,l=typeof n.larguraColuna=="number"&&Number.isFinite(n.larguraColuna)?Math.max(200,Math.min(500,Math.round(n.larguraColuna))):void 0;return{id:typeof r.id=="string"?r.id:"",colv:vt,nome:typeof r.nome=="string"&&r.nome.trim()?r.nome.trim().slice(0,_l):e.nome,busca:typeof r.busca=="string"?r.busca.slice(0,500):"",ordem:t,agrupar:Hl.includes(r.agrupar)?r.agrupar:"nenhum",modo:r.modo==="quadro"?"quadro":"tabela",colunas:a.length?a:e.colunas,densidade:r.densidade==="compacta"?"compacta":"confortavel",quadro:{colunas:Fl.includes(n.colunas)?n.colunas:"marcador",limite:typeof n.limite=="number"&&n.limite>0?Math.min(99,Math.floor(n.limite)):0,raiasPorResponsavel:n.raiasPorResponsavel===!0,...s?.length?{ordemColunas:s}:{},...i?{ordemCartoes:i}:{},...c?.length?{colunasRecolhidas:c}:{},...l!==void 0?{larguraColuna:l}:{},...n.colunasVazias===!0?{colunasVazias:!0}:{}}}}function ye(o){if(!o.quadro.ordemCartoes)return o;let{ordemCartoes:e,...r}=o.quadro;return{...o,quadro:r}}function As(o,e,r){let t=ye(sr(e)),a=t.id?o.findIndex(s=>s.id===t.id):-1;if(a>=0){let s=[...o];return s[a]=t,{lista:s,visao:t}}if(o.length>=Tl)return null;let n={...t,id:r()};return{lista:[...o,n],visao:n}}var Es=(o,e)=>o.filter(r=>r.id!==e);function ys(o,e){let r=t=>JSON.stringify({...ye(t),id:"",nome:""});return r(o)!==r(e)}var ir="spro_grade_v_ids",cr=o=>`spro_grade_v:${o}`,jl=o=>`spro_grade:${o||"x"}`,Gl=(o,e)=>`spro_grade_and:${o||"x"}:${e||"x"}`,Ps=5e3;function Ul(){return{visao:re(),idade:ct(),recolhidos:[]}}function Bl(o){if(!o||typeof o!="object")return Ul();let e=o;return{visao:sr(e.visao),idade:is(e.idade),recolhidos:Array.isArray(e.recolhidos)?e.recolhidos.filter(r=>typeof r=="string").slice(0,200):[]}}var Xl=/^\d{4}-\d{2}-\d{2}$/;function Ql(o){if(!o||typeof o!="object")return null;let e=o;if(typeof e.consultadoEm!="number"||!Number.isFinite(e.consultadoEm))return null;let r={consultadoEm:e.consultadoEm};for(let t of["autuacao","recebimento","envio"])typeof e[t]=="string"&&Xl.test(e[t])&&(r[t]=e[t]);return typeof e.unidadeEnvio=="string"&&e.unidadeEnvio&&(r.unidadeEnvio=e.unidadeEnvio.slice(0,120)),r}function Ss(o,e,r=""){let{local:t,sync:a}=o,n=jl(e),s=Gl(e,r);async function i(){return Bl((await t.obter(n))[n])}async function c(E){let v=await i();await t.gravar({[n]:{...v,...E}})}async function l(){let E=(await a.obter(ir))[ir],v=Array.isArray(E)?E.filter(g=>typeof g=="string"):[];if(!v.length)return[];let y=await a.obter(v.map(cr));return v.flatMap(g=>{let P=y[cr(g)];return P?[{...ye(sr(P)),id:g}]:[]})}async function u(E,v=[]){let y=new Set(E.map(C=>C.id)),g={[ir]:E.map(C=>C.id)};for(let C of E)g[cr(C.id)]=ye(C);await a.gravar(g);let P=v.filter(C=>!y.has(C.id)).map(C=>cr(C.id));P.length&&await a.remover(P)}async function f(E){let v=(await t.obter(s))[s],y=v&&typeof v=="object"?v.itens:void 0,g={};if(!y||typeof y!="object")return g;for(let[P,C]of Object.entries(y)){let b=Ql(C);b&&ge(b,E)&&(g[P]=b)}return g}async function p(E){let v=Object.keys(E),y=v.length>Ps?Object.fromEntries(v.sort((g,P)=>E[P].consultadoEm-E[g].consultadoEm).slice(0,Ps).map(g=>[g,E[g]])):E;await t.gravar({[s]:{itens:y}})}return{areaLocal:t,lerAndamentos:f,gravarAndamentos:p,lerEstado:i,gravarVisao:E=>c({visao:E}),gravarIdade:E=>c({idade:E}),gravarRecolhidos:E=>c({recolhidos:E}),lerVisoes:l,gravarVisoes:u,aoMudarVisoes:E=>a.aoMudar(v=>ir in v||Object.keys(v).some(y=>y.startsWith("spro_grade_v:"))?E():void 0)}}function ws(o){let e=r=>{let t=/^[=+\-@\t\r]/.test(r)?`'${r}`:r;return/[;"\n\r]/.test(t)?`"${t.replace(/"/g,'""')}"`:t};return`\uFEFF${o.map(r=>r.map(e).join(";")).join(`\r
`)}`}var Ds=new Set;var Jl=null;function Kl(o){let e=o.closest?.("dialog[open]");if(e)return e;let r=o.getRootNode?.(),t=o.ownerDocument;return r&&r!==t&&r.host?r:t.body??t.documentElement}function Ms(o,e){let r=o;try{r?.CustomEvent&&r.dispatchEvent(new r.CustomEvent("spro-popover",{detail:{fundo:e}}))}catch{}}function Cs(o,e,r){let t=o.ownerDocument,a=t.defaultView;Kl(o).append(e);let n=!0,s=()=>{if(!n)return;let p=o.getBoundingClientRect?.();if(!p)return;let E=a?.innerHeight??0,v=a?.innerWidth??0,y=Math.min(r.largura??Math.max(p.width,r.larguraMinima??0),Math.max(180,v-16)),g=r.alinharDireita?p.right-y:p.left,P=Math.max(8,Math.min(g,v-y-8)),C=r.alturaMaxima??360,b=r.distancia??4;e.style.maxHeight="none";let w=Math.min(e.scrollHeight||C,C),O=E-p.bottom-8,M=p.top-8,R=Jl?.()??!1,$=!R&&O<Math.min(w,200)&&M>O;e.style.left=`${P}px`,e.style.width=`${y}px`,e.style.maxHeight=`${R?C:Math.max(140,Math.min(C,$?M:O>140?O:C))}px`,e.classList.toggle("spro-flutuante-cima",$),$?(e.style.top="",e.style.bottom=`${E-p.top+b}px`):(e.style.bottom="",e.style.top=`${p.bottom+b}px`),Ms(a,$?0:Math.ceil(p.bottom+b+w+12))},i=p=>{let E=p.composedPath?.()??[],v=p.target,y=g=>E.includes(g)||!!v&&!!g.contains?.(v);y(e)||y(o)||r.aoFechar()},c=()=>{o.isConnected?s():r.aoFechar()},l=p=>{p.target instanceof Node&&e.contains(p.target)||c()},u=()=>r.aoFechar();t.addEventListener("pointerdown",i,!0),a?.addEventListener("scroll",l,!0),a?.addEventListener("resize",c),a?.addEventListener("blur",u);let f={ancora:o,fechar:()=>r.aoFechar()};return Ds.add(f),s(),{posicionar:s,fechar(){n&&(n=!1,Ds.delete(f),t.removeEventListener("pointerdown",i,!0),a?.removeEventListener("scroll",l,!0),a?.removeEventListener("resize",c),a?.removeEventListener("blur",u),e.remove(),Ms(a,0))}}}function Os(o,e){let r=J(e);if(!r)return[...o];let t=r.split(" "),a=[];return o.forEach((n,s)=>{let i=J(n.rotulo),c=J(n.complemento??""),l=`${i} ${c} ${J(n.descricao??"")}`;if(!t.every(f=>l.includes(f)))return;let u=i.startsWith(r)?0:`${i} ${c}`.split(" ").some(f=>f.startsWith(t[0]))?1:2;a.push({o:n,nota:u,i:s})}),a.sort((n,s)=>n.nota-s.nota||n.i-s.i).map(n=>n.o)}function Ls(o,e){let r=o.normalize("NFC"),t=J(e).split(" ").filter(Boolean);if(!t.length)return[{texto:r,marcado:!1}];let a=[...r],n="",s=[];a.forEach((l,u)=>{let f=l.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();for(let p of f)n+=p,s.push(u)});let i=new Array(a.length).fill(!1);for(let l of t){let u=n.indexOf(l);if(!(u<0))for(let f=u;f<u+l.length;f++)i[s[f]]=!0}let c=[];return a.forEach((l,u)=>{let f=c[c.length-1];f&&f.marcado===i[u]?f.texto+=l:c.push({texto:l,marcado:i[u]})}),c}var Wl=0;function $o(o){let e=`spro-combo-${++Wl}`,r=()=>typeof o.opcoes=="function"?o.opcoes():o.opcoes,t=new Map,a=S=>r().find(T=>T.valor===S)??t.get(S),n=[...o.valor??[]],s=null,i="",c=0,l=[],u=null,f=o.vazio??"Escolher\u2026",p={tipo:"pronto"},E=0,v=d("button",{type:"button",class:`spro-combo${o.classe?` ${o.classe}`:""}`,role:"combobox","aria-haspopup":"listbox","aria-expanded":"false","aria-label":o.rotulo,title:o.rotulo}),y=()=>o.aoMudar?.([...n]);function g(){let S=[];o.icone&&S.push(q(o.icone,15));let T=n.map(I=>a(I)).filter(I=>!!I),D=d("span",{class:"spro-combo-texto"});if(!T.length)D.classList.add("spro-combo-vazio"),D.append(f);else{let I=T[0];I.marca&&D.append(I.marca()),I.cor&&D.append(d("span",{class:"spro-combo-cor",style:`background:${I.cor}`})),D.append(d("span",{class:"spro-combo-rotulo"},I.rotulo)),I.complemento&&D.append(d("span",{class:"spro-combo-compl"},I.complemento)),T.length>1&&D.append(d("span",{class:"spro-combo-mais"},`+${T.length-1}`))}S.push(D,q("chevron",14)),v.setAttribute("aria-busy",p.tipo==="carregando"?"true":"false"),v.classList.toggle("spro-combo-erro",p.tipo==="erro"),v.classList.toggle("spro-combo-ativo",o.multiplo===!0&&T.length>0),v.replaceChildren(...S)}let P=()=>o.busca??(r().length>7||!!o.multiplo||!!o.criar);function C(S){if(o.multiplo){n=n.includes(S.valor)?n.filter(D=>D!==S.valor):[...n,S.valor],y(),g(),M();return}let T=n.length!==1||n[0]!==S.valor;n=[S.valor],g(),Q(!0),T&&y()}async function b(){if(!o.criar)return;let S=i.trim();if(!S)return;let T=await o.criar(S);if(T){if(t.set(T.valor,T),i="",s){let D=s.querySelector(".spro-combo-busca");D&&(D.value="")}o.multiplo&&n.includes(T.valor)?M():C(T)}}function w(S,T){let D=n.includes(S.valor),I=d("span",{class:"spro-combo-op-rotulo"});for(let z of Ls(S.rotulo,i))I.append(z.marcado?d("mark",{},z.texto):z.texto);let U=S.complemento?d("span",{class:"spro-combo-op-compl"}):null;if(U&&S.complemento)for(let z of Ls(S.complemento,i))U.append(z.marcado?d("mark",{},z.texto):z.texto);let eo=d("li",{role:"option",id:`${e}-op-${T}`,class:`spro-combo-op${T===c?" spro-combo-op-ativa":""}`,"data-valor":S.valor,"aria-selected":D?"true":"false"},o.multiplo?d("span",{class:"spro-combo-caixa","aria-hidden":"true"},D?q("check",12):null):null,S.marca?S.marca():null,S.cor?d("span",{class:"spro-combo-cor",style:`background:${S.cor}`}):null,S.icone?q(S.icone,15):null,d("span",{class:"spro-combo-op-textos"},U?d("span",{class:"spro-combo-op-linha"},I,U):I,S.descricao?d("span",{class:"spro-combo-op-desc"},S.descricao):null),S.contagem!==void 0?d("span",{class:"spro-combo-conta"},String(S.contagem)):null,!o.multiplo&&D?d("span",{class:"spro-combo-marca"},q("check",14)):null);return eo.addEventListener("pointerdown",z=>z.preventDefault()),eo.addEventListener("click",()=>{c=T,C(S)}),eo.addEventListener("pointermove",()=>{c!==T&&(c=T,O())}),eo}function O(){if(!s)return;let S=[...s.querySelectorAll('[role="option"]')];S.forEach((U,eo)=>{U.classList.toggle("spro-combo-op-ativa",eo===c)});let T=S[c],I=s.querySelector(".spro-combo-busca")??s.querySelector('[role="listbox"]');T?(I?.setAttribute("aria-activedescendant",T.id),T.scrollIntoView?.({block:"nearest"})):I?.removeAttribute("aria-activedescendant")}function M(){if(!s)return;let S=Os(r(),i);E=S.length,l=o.limite!==void 0&&S.length>o.limite?S.slice(0,o.limite):S,p.tipo!=="pronto"&&(l=[]),c>=l.length&&(c=Math.max(0,l.length-1));let T=s.querySelector('[role="listbox"]');T.setAttribute("aria-busy",p.tipo==="carregando"?"true":"false");let D=s.querySelector(".spro-combo-extras");if(D.replaceChildren(),p.tipo==="carregando")T.replaceChildren(...[62,84,48,74].map(z=>d("li",{role:"presentation",class:"spro-combo-esqueleto","aria-hidden":"true"},d("span",{style:`width:${z}%`})))),D.append(d("p",{class:"spro-combo-nada",role:"status"},"Carregando\u2026"));else if(p.tipo==="erro"){T.replaceChildren();let z=p.tentar;if(D.append(d("p",{class:"spro-combo-nada spro-combo-falha",role:"alert"},p.mensagem)),z){let ro=d("button",{type:"button",class:"spro-combo-criar spro-combo-de-novo"},q("atualizar",14),d("span",{},"Tentar de novo"));ro.addEventListener("pointerdown",fo=>fo.preventDefault()),ro.addEventListener("click",z),D.append(ro)}}else{T.replaceChildren(...l.map(w));let z=i.trim();l.length||D.append(d("p",{class:"spro-combo-nada"},z?"Nada encontrado.":"Nenhuma op\xE7\xE3o."));let ro=l.length?o.resumo?.(l.length,E,r().length):void 0;ro&&D.append(d("p",{class:"spro-combo-resumo",role:"status"},ro)),l.length<E&&D.append(d("p",{class:"spro-combo-resumo",role:"status"},`Mostrando ${l.length} de ${E}. Digite para refinar.`))}let I=i.trim(),U=r().some(z=>J(z.rotulo)===J(I));if(o.criar&&I&&!U&&p.tipo==="pronto"){let z=d("button",{type:"button",class:"spro-combo-criar"},q("mais",14),d("span",{},o.rotuloCriar?o.rotuloCriar(I):`Criar \u201C${I}\u201D`));z.addEventListener("pointerdown",ro=>ro.preventDefault()),z.addEventListener("click",()=>void b()),D.append(z)}let eo=s.querySelector(".spro-combo-rodape");if(eo){let z=l.filter(no=>!n.includes(no.valor)),ro=d("button",{type:"button",class:"spro-combo-acao",disabled:!I||!z.length},`Marcar os filtrados${I&&z.length?` (${z.length})`:""}`);ro.addEventListener("click",()=>{n=[...n,...z.map(no=>no.valor)],y(),g(),M()});let fo=d("button",{type:"button",class:"spro-combo-acao spro-combo-limpar",disabled:!n.length},"Limpar");fo.addEventListener("click",()=>{n=[],y(),g(),M()}),eo.replaceChildren(d("span",{class:"spro-combo-total"},n.length?`${n.length} marcado${n.length>1?"s":""}`:""),ro,fo)}O()}let R=()=>u?.posicionar();function $(S){let T=l.length,D=S.target,I=s?[...s.querySelectorAll(".spro-combo-rodape button:not(:disabled), .spro-combo-de-novo")]:[],U=!!D?.closest?.(".spro-combo-rodape, .spro-combo-criar");if(S.key==="Tab"){let z=I.indexOf(D);if(!S.shiftKey&&z<I.length-1)I[z+1]?.focus();else if(S.shiftKey&&z>=0)z>0?I[z-1]?.focus():(s?.querySelector(".spro-combo-busca")??s?.querySelector('[role="listbox"]'))?.focus();else{Q(!0);return}S.preventDefault(),S.stopPropagation();return}if(U&&S.key!=="Escape")return;let eo=!s?.querySelector(".spro-combo-busca");if(eo&&S.key===" "){let z=l[c];z&&C(z),S.preventDefault(),S.stopPropagation();return}if(eo&&S.key.length===1&&!S.ctrlKey&&!S.metaKey&&!S.altKey){let z=J(S.key),fo=[...l.keys()].map(no=>(c+1+no)%Math.max(1,T)).find(no=>J(l[no]?.rotulo??"").startsWith(z));fo!==void 0&&(c=fo,O()),S.preventDefault(),S.stopPropagation();return}switch(S.key){case"ArrowDown":c=T?(c+1)%T:0,O();break;case"ArrowUp":c=T?(c-1+T)%T:0,O();break;case"Home":if(S.target?.classList?.contains("spro-combo-busca")&&i)return;c=0,O();break;case"End":if(S.target?.classList?.contains("spro-combo-busca")&&i)return;c=Math.max(0,T-1),O();break;case"Enter":{let z=l[c];z?C(z):b();break}case"Escape":Q(!0);break;case"Backspace":if(!o.multiplo||i||!n.length)return;n=n.slice(0,-1),y(),g(),M();break;default:return}S.preventDefault(),S.stopPropagation()}function oo(S=""){if(s)return;i=S,c=S?0:(()=>{let U=Os(r(),i).findIndex(eo=>eo.valor===n[n.length-1]);return U<0?0:U})();let D=P()?d("input",{type:"text",class:"spro-combo-busca",placeholder:o.dicaBusca??(o.criar?"Buscar ou criar\u2026":"Buscar\u2026"),"aria-label":`Filtrar ${o.rotulo.toLowerCase()}`,"aria-controls":`${e}-lista`,"aria-autocomplete":"list",autocomplete:"off",spellcheck:"false",value:S}):null;if(D&&(D.value=S,D.addEventListener("input",()=>{i=D.value,c=0,M(),R()})),s=d("div",{class:`spro-combo-pop${o.multiplo?" spro-combo-pop-multi":""}`},D?d("div",{class:"spro-combo-cabeca"},q("busca",15),D):null,d("ul",{role:"listbox",id:`${e}-lista`,class:"spro-combo-lista",tabindex:D?void 0:"-1","aria-label":o.rotulo,"aria-multiselectable":o.multiplo?"true":void 0}),d("div",{class:"spro-combo-extras"}),o.multiplo?d("div",{class:"spro-combo-rodape"}):null),s.addEventListener("keydown",$),u=Cs(v,s,{larguraMinima:o.larguraLista??220,alturaMaxima:360,aoFechar:()=>Q(!1)}),v.setAttribute("aria-expanded","true"),v.setAttribute("aria-controls",`${e}-lista`),v.classList.add("spro-combo-aberto"),M(),R(),!s)return;(D??s.querySelector('[role="listbox"]'))?.focus?.({preventScroll:!0}),D&&S&&D.setSelectionRange?.(S.length,S.length)}function Q(S=!1){s&&(u?.fechar(),u=null,s=null,i="",v.setAttribute("aria-expanded","false"),v.removeAttribute("aria-controls"),v.classList.remove("spro-combo-aberto"),S&&v.focus?.({preventScroll:!0}))}return v.addEventListener("click",()=>s?Q(!0):oo()),v.addEventListener("keydown",S=>{s||(S.key==="ArrowDown"||S.key==="ArrowUp"?(S.preventDefault(),oo()):S.key.length===1&&S.key!==" "&&!S.ctrlKey&&!S.metaKey&&!S.altKey&&P()&&(S.preventDefault(),oo(S.key)))}),g(),{el:v,valor:()=>[...n],definir(S,T=!1){n=[...S],g(),M(),T&&y()},atualizar(){g(),M()},definirVazio(S){f=S,g()},definirEstado(S){p=S,g(),M(),R()},abrir:oo,fechar:()=>Q(!1)}}var ks="#tblProcessosRecebidos input[type=checkbox], #tblProcessosGerados input[type=checkbox], #tblProcessosDetalhado input[type=checkbox]",xt=o=>o.getAttribute("value")??o.closest("tr")?.id.replace(/^P/,"")??"";function At(o){let e=new Set;for(let r of o.querySelectorAll(ks))r.checked&&xt(r)&&e.add(xt(r));return e}function Is(o,e){let r=new Set(e);for(let t of o.querySelectorAll(ks)){let a=xt(t);a&&(r.delete(a),!t.disabled&&!!t.checked!==e.has(a)&&t.click())}return[...r]}function Yl(o){let e=o.composedPath?.()??[];if(e.length)return e.some(r=>r.id==="spro-grade");for(let r=o.target;r;r=r.parentNode)if(r.id==="spro-grade")return!0;return!1}function Ns(o,e){let r=!1,t=a=>{a&&Yl(a)||r||(r=!0,queueMicrotask(()=>{r=!1,e(At(o))}))};return o.addEventListener("click",t,!0),o.addEventListener("change",t,!0),()=>{o.removeEventListener("click",t,!0),o.removeEventListener("change",t,!0)}}function Zl(o){return/acaoControleProcessos\(\s*['"][^'"]*['"]\s*,\s*true/.test(o.elemento.getAttribute("onclick")??"")}function Rs(o,e){return Zl(o)&&e===0?{ok:!1,motivo:"Marque ao menos um processo."}:(o.elemento.click(),{ok:!0})}var od=o=>o instanceof Error?o.message:String(o);function $s(o){if(o.tipo==="atribuicao")return{...o,para:o.de,de:o.para};let e={tipo:"marcador",id:o.id,protocolo:o.protocolo};return o.adicionar&&(e.remover=o.adicionar),o.remover&&(e.adicionar=o.remover,o.texto&&(e.texto=o.texto)),e}async function ed(o,e){try{if(o.tipo==="atribuicao")return await e.atribuir(o.protocolo,o.para),{ok:!0,desfazer:$s(o)};if(o.adicionar&&await e.marcador(o.protocolo,{marcador:o.adicionar,...o.texto?{texto:o.texto}:{}}),o.remover)try{await e.marcador(o.protocolo,{marcador:o.remover,remover:!0})}catch(r){throw o.adicionar&&await e.marcador(o.protocolo,{marcador:o.adicionar,remover:!0}).catch(()=>{}),r}return{ok:!0,desfazer:$s(o)}}catch(r){return{ok:!1,erro:od(r)}}}function Ts(o){let e=Promise.resolve();return{mover(r){let t=e.then(()=>ed(r,o));return e=t.catch(()=>{}),t}}}var rd={resp:"resp",responsavel:"resp",atribuido:"resp",atribuicao:"resp",tipo:"tipo",marcador:"marcador",marcadores:"marcador",marc:"marcador",espec:"espec",especificacao:"espec",anot:"anot",anotacao:"anot",nota:"anot",prazo:"prazo",caixa:"caixa",idade:"caixa",novo:"novo",sigilo:"sigilo",sigiloso:"sigilo",grupo:"grupo",retorno:"retorno",protocolo:"protocolo",proc:"protocolo",processo:"protocolo",parado:"parado",mov:"parado",prio:"prio",prioridade:"prio",interessado:"interessado",interessados:"interessado"};function Pt(o){let e=[],r="",t=!1;for(let a of o)a==='"'?(t=!t,r+=a):/\s/.test(a)&&!t?(r&&e.push(r),r=""):r+=a;return r&&e.push(r),e}var td=o=>o.replace(/^"|"$/g,"");function St(o){let e=[],r=[];for(let t of Pt(o)){let a=t,n=!1;a.startsWith("-")&&a.length>1&&(n=!0,a=a.slice(1));let s,i=/^([a-zA-Z\u00C0-\u017F]+):(.*)$/.exec(a);if(i){let f=rd[J(i[1])];f&&(s=f,a=i[2])}let c="=";s&&/^[<>]/.test(a)&&(c=a[0],a=a.slice(1));let l=J(td(a));if(!l&&!s)continue;let u={...s?{campo:s}:{},valor:l,original:t,negado:n,comparador:c};e.push(u),r.push({texto:t,termo:u})}return{termos:e,tokens:r}}var ad=o=>J([o.protocolo,o.protocolo.replace(/\D/g,""),o.tipo,o.especificacao,o.atribuicao?.sigla,o.atribuicao?.nome,...o.marcadores.flatMap(e=>[e.nome,e.texto]),o.anotacao?.texto,o.prazo?.texto,o.prioridade,o.interessados,o.observacao].filter(Boolean).join(" ")),wo=(o,e)=>J(o??"").includes(e),_s=/^(s|sim|1|true|yes)$/;function Et(o){let e=/^(\d+)\s*(d|dia|dias)?$/.exec(o);return e?Number(e[1]):null}function yt(o,e,r){return o===null?!1:e==="<"?o<r:e===">"?o>r:o===r}function nd(o,e,r){let t=ho(o,r),a=e.valor;if(a==="sem"||a==="nenhum"||a==="nao")return!o.prazo;if(a==="com"||a==="sim")return!!o.prazo;if(!t)return!1;if(a==="atrasado"||a==="atrasados"||a==="vencido")return t.situacao==="atrasado";if(a==="hoje")return t.situacao==="hoje";if(a==="concluido"||a==="concluidos")return t.situacao==="concluido";if(a==="semana"){let s=xe(o,r);return s!==null&&s>=0&&s<=7}let n=Et(a);return n!==null?yt(xe(o,r),e.comparador==="="?"<":e.comparador,n):wo(o.prazo?.texto,a)}function sd(o,e,r){let t=e.valor;switch(e.campo){case"resp":return t==="sem"||t==="ninguem"?!o.atribuicao:t==="eu"?!!r.eu&&J(o.atribuicao?.sigla??"")===J(r.eu):wo(o.atribuicao?.sigla,t)||wo(o.atribuicao?.nome,t);case"tipo":return wo(o.tipo,t);case"marcador":return t==="sem"||t==="nenhum"?o.marcadores.length===0:t==="com"?o.marcadores.length>0:o.marcadores.some(a=>wo(a.nome,t)||wo(a.texto,t));case"espec":return wo(o.especificacao,t);case"anot":return t==="sem"||t==="nao"?!o.anotacao:t==="com"||t==="sim"?!!o.anotacao:t==="prioridade"||t==="prioritaria"?!!o.anotacao?.prioridade:wo(o.anotacao?.texto,t);case"prazo":return nd(o,e,r);case"caixa":{let a=Et(t);return a===null?!1:yt(So(o,r),e.comparador==="="?">":e.comparador,a)}case"novo":return t==="visita"?ms(o,r):_s.test(t)?o.naoVisualizado:t==="nao"?!o.naoVisualizado:!1;case"sigilo":return _s.test(t)?o.sigiloso:!o.sigiloso;case"grupo":return t.startsWith("rec")?o.grupo==="recebidos":t.startsWith("ger")?o.grupo==="gerados":!1;case"retorno":return t==="sem"||t==="nao"?o.retornos.length===0:t==="atrasado"?o.retornos.some(a=>a.atrasado):t==="aguardando"?o.retornos.some(a=>a.tipo==="aguardando"):t==="programado"?o.retornos.some(a=>a.tipo==="programado"):o.retornos.length>0;case"parado":{let a=Et(t);return a===null?!1:yt(No(o,r),e.comparador==="="?">":e.comparador,a)}case"prio":return wo(o.prioridade,t);case"interessado":return wo(o.interessados,t);case"protocolo":return J(o.protocolo).includes(t)||o.protocolo.replace(/\D/g,"").includes(t.replace(/\D/g,"")||"\0");default:return!0}}function id(o,e,r){if(!o.termos.length)return!0;let t;for(let a of o.termos){let n;if(a.campo?n=sd(e,a,r):(t??=ad(e),n=t.includes(a.valor)),a.negado?n:!n)return!1}return!0}var zs=(o,e,r)=>{let t=St(e);return t.termos.length?o.filter(a=>id(t,a,r)):o};function lr(o,e){return Pt(o).filter(r=>r!==e).join(" ")}function qs(o,e,r){let t=/\s/.test(r)?`"${r}"`:r,a=`${e}:${t}`,n=Pt(o);return n.includes(a)?o:[...n,a].join(" ")}var cd=new Intl.Collator("pt-BR",{sensitivity:"base",numeric:!0});function dr(o,e){let r=new Map;for(let t of o)for(let a of e(t)){let n=r.get(a.valor)??{valor:a.valor,rotulo:a.rotulo,n:0};n.n+=1,r.set(a.valor,n)}return[...r.values()].sort((t,a)=>a.n-t.n||cd.compare(t.rotulo,a.rotulo))}function wt(o,e){let r=dr(o,t=>{let a=Ae(t,e),n=oe.find(i=>i[0]===a)[1],s=a==="atrasado"?"atrasado":a==="hoje"?"hoje":a==="semana"?"semana":a==="sem"?"sem":a==="concluido"?"concluido":"";return s?[{valor:s,rotulo:n}]:[]});return{responsaveis:dr(o,t=>t.atribuicao?[{valor:t.atribuicao.sigla,rotulo:`${t.atribuicao.nome} (${t.atribuicao.sigla})`}]:[{valor:"sem",rotulo:"Sem respons\xE1vel"}]),tipos:dr(o,t=>t.tipo?[{valor:t.tipo,rotulo:t.tipo}]:[]),marcadores:dr(o,t=>t.marcadores.length?t.marcadores.map(a=>({valor:a.nome,rotulo:a.nome})):[{valor:"sem",rotulo:"Sem marcador"}]),prazos:r}}function Dt(o){let e=[];o.sigiloso&&e.push("Sigiloso"),o.naoVisualizado&&e.push("N\xE3o visualizado"),o.documentoNovo&&e.push("Documento novo"),o.urgente&&e.push("Urgente"),o.trancado&&e.push("Trancado"),o.acompanhamentoEspecial&&e.push(o.acompanhamentoGrupo?`Acompanhamento especial (${o.acompanhamentoGrupo})`:"Acompanhamento especial");for(let r of o.retornos)e.push(`${r.tipo==="aguardando"?"Aguardando retorno":"Retorno programado"}${r.atrasado?" (atrasado)":""}`);return e}function Mt(o,e){let r=ho(o,e);if(!o.prazo||!r)return"";let t=o.prazo.vencimento??o.prazo.inicio;return`${t?Ao(t):""}${o.prazo.hora?` ${o.prazo.hora}`:""} (${r.texto})`.trim()}var ld=(o,e,r)=>{switch(e){case"processo":return o.protocolo;case"tipo":return o.tipo;case"especificacao":return o.especificacao;case"responsavel":return o.atribuicao?o.atribuicao.nome===o.atribuicao.sigla?o.atribuicao.sigla:`${o.atribuicao.nome} (${o.atribuicao.sigla})`:"";case"marcadores":return o.marcadores.map(t=>t.texto?`${t.nome}: ${t.texto}`:t.nome).join("; ");case"prazo":return Mt(o,r);case"anotacao":return o.anotacao?.texto.replace(/\s*\n\s*/g," / ")??"";case"caixa":return Zo(So(o,r));case"parado":return Zo(No(o,r));case"sinais":return Dt(o).join("; ")}};function Hs(o,e,r){return[e.map(t=>jo[t]),...o.map(t=>e.map(a=>ld(t,a,r)))]}var Vs=o=>`processos-${o}.csv`,dd=["ID","Protocolo","Link_Permanente","Atribuicao","Etiqueta","Etiqueta_Descricao","Anotacao","Anotacao_Responsavel","Ponto_Controle","Especificacao","Tipo","Data_Autuacao","Data_Autuacao_Descricao","Data_Recebimento","Data_Recebimento_Descricao","Data_Envio","Data_Envio_Descricao","Unidade_Envio","Documento_Incluido","Observacoes","Acompanhamento_Especial"];function Fs(o){let e=new Map;if(!o)return e;try{let r=o.getItem("configDataRecebimentoPro");if(!r)return e;let t=JSON.parse(r);if(!Array.isArray(t))return e;for(let a of t)a&&typeof a=="object"&&a.id_procedimento&&e.set(String(a.id_procedimento),a)}catch{}return e}function te(o){if(!o)return"-";let e=/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}:\d{2}(?::\d{2})?))?/.exec(o.trim());if(!e)return o.trim()||"-";let r=e[4]?e[4].length===5?`${e[4]}:00`:e[4]:"00:00:00";return`${e[3]}/${e[2]}/${e[1]} ${r}`}var co=(o,e="-")=>(o??"").replace(/;/g,"").trim()||e;function ud(o,e){if(o?.observacoes&&Array.isArray(o.observacoes)){let r=o.observacoes.filter(t=>t&&t.unidade).map(t=>`${t.unidade}: ${t.observacao??""}`);if(r.length)return co(r.join(","))}return typeof o?.observacoes=="string"&&o.observacoes.trim()?co(o.observacoes):co(e)}function js(o,e,r={}){let t=r.urlBase??"",a=r.recebimentos;return[[...dd],...o.map(n=>{let s=Ee(n),i=a?.get(n.id),c=e.andamentos?.[n.id],l=t?`${t}?acao=procedimento_trabalhar&id_procedimento=${n.id}`:n.link??"-",u=i?.datageracao?te(i.datageracao):c?.autuacao?te(c.autuacao):"-",f=i?.datahora?te(i.datahora):c?.recebimento?te(c.recebimento):"-",p=i?.datesend?te(i.datesend):c?.envio?te(c.envio):"-",E=co(i?.unidadesend??c?.unidadeEnvio),v=co(i?.acompanhamentoesp??n.acompanhamentoGrupo);return[n.id,n.protocolo,l,co(n.atribuicao?.sigla),co(s?.nome),co(s?.texto),co(n.anotacao?.texto),co(n.anotacao?.autor),co(n.pontoControle),co(n.especificacao),co(n.tipo),u,co(i?.descricaodatageracao),f,co(i?.descricao),p,co(i?.descricaosend),E,n.documentoNovo?"Um novo documento foi incluido ou assinado":"",ud(i,n.observacao),v]})]}function Gs(o){let e=r=>{let t=r.replace(/;/g,""),a=t!=="-"&&/^[=+\-@\t\r]/.test(t)?`'${t}`:t;return/["\n\r]/.test(a)?`"${a.replace(/"/g,'""')}"`:a};return`\uFEFF${o.map(r=>r.map(e).join(";")).join(`\r
`)}`}function Us(o){let e=new Date(o),r=t=>String(t).padStart(2,"0");return`ListaProcessos_SEIPro_${e.getFullYear()}${r(e.getMonth()+1)}${r(e.getDate())}_${r(e.getHours())}_${r(e.getMinutes())}_${r(e.getSeconds())}.csv`}function Bs(o,e,r){let t=[];for(let a of o){let n=r&&e.has(a.chave);if(r&&t.push({tipo:"grupo",grupo:a,recolhido:n}),!n)for(let s of a.itens)t.push({tipo:"processo",processo:s,grupo:a.chave})}return t}var Ct=new Intl.Collator("pt-BR",{numeric:!0,sensitivity:"base"});function Xs(o){let e=/(\d+)\/(\d{4})-\d+\s*$/.exec(o);if(!e)return null;let r=/(\d+)\s*$/.exec(e[1].split(/[.-]/).pop()??"")?.[1]??e[1];return[Number(e[2]),Number(r)]}function pd(o,e){let r=Xs(o),t=Xs(e);return r&&t&&(r[0]-t[0]||r[1]-t[1])||Ct.compare(o,e)}function Qs(o,e,r){switch(e){case"tipo":return o.tipo||null;case"responsavel":return o.atribuicao?.sigla??null;case"marcador":return o.marcadores[0]?.nome??null;case"prazo":{let t=ho(o,r);return t?t.ordem:null}case"caixa":return So(o,r);case"parado":return No(o,r);case"novo":return o.naoVisualizado?0:1}}function md(o,e){return(r,t)=>{for(let a of o){let n;if(a.campo==="protocolo")n=pd(r.protocolo,t.protocolo),a.decrescente&&(n=-n);else{let s=Qs(r,a.campo,e),i=Qs(t,a.campo,e);if(s===null&&i===null)continue;if(s===null)return 1;if(i===null)return-1;n=typeof s=="number"&&typeof i=="number"?s-i:Ct.compare(String(s),String(i)),a.decrescente&&(n=-n)}if(n)return n}return 0}}function Js(o,e,r){return e.length?[...o].sort(md(e,r)):o}function Ks(o,e,r){let t=o.findIndex(s=>s.campo===e),a=t<0?{campo:e,decrescente:!1}:o[t].decrescente?null:{campo:e,decrescente:!0};if(!r)return a?[a]:[];if(t<0)return[...o,a];let n=[...o];return a?n[t]=a:n.splice(t,1),n}function Ws(o,e){let r=s=>s.trim().toLowerCase(),t=new Map;for(let s of e)s.nome.trim()&&!t.has(r(s.nome))&&t.set(r(s.nome),{nome:s.nome.trim(),texto:s.texto.trim().slice(0,250)});let a=new Map(o.map(s=>[r(s.nome),s])),n=[];for(let s of o)t.has(r(s.nome))||n.push({tipo:"remover",nome:s.nome});for(let[s,i]of t)a.has(s)||n.push({tipo:"adicionar",nome:i.nome,texto:i.texto});for(let[s,i]of t){let c=a.get(s);c&&c.texto.trim()!==i.texto&&n.push({tipo:"texto",nome:c.nome,texto:i.texto})}return n}function Ys(o,e,r=()=>""){let t=[...o.marcadores];for(let a of e)a.tipo==="remover"?t=t.filter(n=>n.nome!==a.nome):a.tipo==="adicionar"?t.push({nome:a.nome,cor:r(a.nome),texto:a.texto}):t=t.map(n=>n.nome===a.nome?{...n,texto:a.texto}:n);return{...o,marcadores:t}}function ur(o){return o.replace(/\r\n?/g,`
`).trim().slice(0,500)}function pr(o,e,r,t=""){let a=ur(e);if(!a){let{anotacao:n,...s}=o;return s}return{...o,anotacao:{texto:a,autor:o.anotacao?.autor??t,prioridade:r}}}function Zs(o,e){if(!e){let{atribuicao:r,...t}=o;return t}return{...o,atribuicao:e}}function mr(o,e,r,t,a){let n=new Set([o.id]);if(t)for(let s of e)n.add(s);return r.filter(s=>n.has(s.id)&&a(s))}function Ot(o,e){let r=new Set(e.marcadores.map(t=>t.nome.trim().toLowerCase()));return o.filter(t=>{let a=r.has(t.nome.trim().toLowerCase());return t.tipo==="adicionar"?!a:a})}function ae(o,e){let r=o.ownerDocument??document;for(let n of Array.from(o.querySelectorAll("dialog.spro-dialogo-grade")))n.remove();let t=d("dialog",{class:`spro-dialogo spro-dialogo-grade${e.largo?" spro-dialogo-largo":""}`,"aria-label":e.titulo}),a=()=>{t.open?t.close():t.remove()};return t.append(d("header",{},e.icone?d("span",{class:"spro-dialogo-icone","aria-hidden":"true"},q(e.icone,18)):null,d("h2",{},e.titulo,e.subtitulo?d("small",{class:"spro-dialogo-sub"},e.subtitulo):null),d("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:a},q("fechar",16))),d("div",{class:"spro-dialogo-corpo"},e.conteudo)),t.addEventListener("close",()=>{t.remove(),e.aoFechar?.()}),o.append(t),typeof t.showModal=="function"?t.showModal():t.setAttribute("open",""),t.querySelector(".spro-combo, textarea, input:not([type=checkbox])")?.focus({preventScroll:!0}),{fechar:a,dlg:t}}var fd=["autuacao","recebimento","envio","unidadeEnvio"],Se=o=>fd.includes(o);function gd(o){let e=Math.floor(o/6e4);return e<1?"agora h\xE1 pouco":e<60?`h\xE1 ${e} min`:`h\xE1 ${Math.floor(e/60)} h`}var Pe=(o,e,r)=>`${o} ${o===1?e:r}`;function oi(o){let e={},r=null,t=!1,a=!1,n,s=d("div",{class:"spro-andamento",hidden:!0,role:"status","aria-live":"polite"}),i=()=>o.processos().filter(b=>!!b.link&&!b.sigiloso&&!b.naoVisualizado),c=()=>Object.values(e).filter(b=>ge(b,o.agora())),l=()=>i().filter(b=>!e[b.id]||!ge(e[b.id],o.agora())),u=()=>{let b=o.processos();return{naoVistos:b.filter(w=>w.naoVisualizado&&!w.sigiloso).length,sigilosos:b.filter(w=>w.sigiloso).length,semLink:b.filter(w=>!w.link&&!w.sigiloso&&!w.naoVisualizado).length}};async function f(){try{e=await o.armazem.lerAndamentos(o.agora())}catch{e={}}o.aoMudar()}function p(b,w){return new Promise(O=>{let M=!1,R=u(),$=[];R.naoVistos&&$.push(`${Pe(R.naoVistos,"processo ainda n\xE3o visualizado","processos ainda n\xE3o visualizados")} nesta unidade (abrir o andamento o marcaria como visualizado ou recebido em seu nome)`),R.sigilosos&&$.push(`${Pe(R.sigilosos,"processo sigiloso","processos sigilosos")}`);let oo=d("button",{type:"button",class:"spro-botao primario",onclick:()=>{M=!0,O(!0),S.fechar()}},q("busca",15),"Consultar andamento"),Q=d("div",{class:"spro-confirma-andamento"},d("p",{},"Para agrupar por data ou por unidade de envio, o SEI Pro precisa ",d("strong",{},"abrir o andamento de cada processo, um por um")," no SEI. A consulta \xE9 s\xF3 de leitura, mas faz v\xE1rias requisi\xE7\xF5es por processo e pode levar alguns minutos."),d("p",{},d("strong",{},`Ser\xE3o consultados ${Pe(b,"processo","processos")}.`),w?` Outros ${w} j\xE1 est\xE3o guardados e ficam como est\xE3o.`:""),$.length?d("div",{},d("p",{},"Ficam de fora:"),d("ul",{},...$.map(T=>d("li",{},T)))):null,d("p",{class:"spro-suave"},"O resultado fica guardado neste navegador por 24 horas: ao recarregar a p\xE1gina, ele reaparece sem nova consulta. Voc\xEA pode cancelar a consulta a qualquer momento."),d("div",{class:"spro-dialogo-rodape"},oo)),S=ae(o.sombra,{titulo:"Consultar o andamento dos processos",icone:"alerta",conteudo:Q,aoFechar:()=>O(M)})})}function E(){if(o.semDebounce)return o.aoMudar();n||(n=setTimeout(()=>{n=void 0,t||o.aoMudar()},400))}async function v(){try{await o.armazem.gravarAndamentos(e)}catch{}}async function y(b){if(r||!b.length||t)return;let w=new AbortController;r={ctl:w,progresso:{feitos:0,total:b.length,semDados:0}},C();let O=0,M=await Pn({alvos:b,sinal:w.signal,simultaneas:o.simultaneas,pausaMs:o.pausaMs,esperar:o.esperar,consultar:(R,$)=>o.consultar(R,$),aoResolver:(R,$,oo,Q)=>{r&&(r.progresso=oo),Q||(e[R.id]={...$??{},consultadoEm:o.agora()}),O+=1,O>=10&&(O=0,v()),C(),E()}});r=null,await v(),clearTimeout(n),n=void 0,!t&&(o.aoMudar(),M.motivo==="sessao"?o.aviso("A sess\xE3o do SEI expirou: a consulta parou. O que j\xE1 foi lido ficou guardado."):M.motivo==="erros"?o.aviso("O SEI parou de responder: a consulta foi interrompida. O que j\xE1 foi lido ficou guardado."):M.motivo==="concluida"&&o.aviso(`Andamento consultado: ${Pe(M.progresso.feitos-M.progresso.semDados,"processo","processos")} com dados${M.progresso.semDados?`, ${M.progresso.semDados} sem informa\xE7\xE3o`:""}.`))}async function g(b){if(r)return!0;let w=b==="todos"?i():l();if(!w.length)return o.aviso(b==="todos"?"Nenhum processo eleg\xEDvel para consultar.":"Todos os processos j\xE1 t\xEAm o andamento guardado."),!1;let O=b==="todos"?0:i().length-w.length;return await p(w.length,O)?(y(w),!0):!1}async function P(){return r||!l().length?!0:await g("novo")||c().length>0}function C(){if(s.hidden=!a||t,s.hidden)return;if(r){let{feitos:R,total:$}=r.progresso;s.replaceChildren(d("span",{},`Consultando o andamento dos processos\u2026 ${R} de ${$}`),d("progress",{max:String($),value:String(R),"aria-label":"Progresso da consulta"}),d("button",{type:"button",class:"spro-link",onclick:()=>r?.ctl.abort()},"Cancelar"));return}let b=c();if(!b.length){s.replaceChildren(d("span",{},'O andamento dos processos ainda n\xE3o foi consultado, por isso todos aparecem em "Sem informa\xE7\xE3o".'),d("button",{type:"button",class:"spro-link",onclick:()=>void g("novo")},"Consultar agora"));return}let w=Math.min(...b.map(R=>R.consultadoEm)),O=w+Jr,M=l().length;s.replaceChildren(d("span",{},`Andamento consultado ${gd(o.agora()-w)} (guardado at\xE9 ${new Date(O).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})`,M?` \xB7 ${Pe(M,"processo ainda sem consulta","processos ainda sem consulta")}`:""),d("button",{type:"button",class:"spro-link",onclick:()=>void g("todos")},q("atualizar",13)," Atualizar"))}return{faixa:s,carregar:f,dados:()=>e,definirAtivo(b){a=b,C()},atualizarFaixa:C,aoEscolherAgrupamento:P,pedir:g,emAndamento:()=>!!r,fechar(){t=!0,r?.ctl.abort(),clearTimeout(n)}}}var hd=[[/azul_marinho|marinho/,"#1d3557"],[/azul_claro|ciano|celeste/,"#2a9fd6"],[/azul/,"#2563c9"],[/verde_escuro/,"#166534"],[/verde|lima/,"#2e9e4f"],[/amarelo/,"#e0b000"],[/laranja/,"#ee7d11"],[/vermelho/,"#d1352b"],[/rosa|magenta/,"#d6409f"],[/roxo|violeta|lilas/,"#7048c6"],[/marrom/,"#8a5a3c"],[/preto/,"#222831"],[/branco/,"#ffffff"],[/cinza/,"#7b838c"]];function Go(o){let e=o.toLowerCase();return hd.find(([r])=>r.test(e))?.[1]??"#8b939c"}var bd="http://www.w3.org/2000/svg";function Uo(o,e,r=document){let t=r.createElementNS(bd,o);for(let[a,n]of Object.entries(e))t.setAttribute(a,n);return t}function vd(){let o=Uo("svg",{viewBox:"0 0 24 24",width:"17",height:"17","aria-hidden":"true",focusable:"false"});return o.append(Uo("path",{d:"M12 3L2.2 20h19.6L12 3z",fill:"#facc15",stroke:"#9ca3af","stroke-width":"1.4","stroke-linejoin":"round"}),Uo("path",{d:"M12 9.2v5.2",stroke:"#111827","stroke-width":"2.1","stroke-linecap":"round"}),Uo("circle",{cx:"12",cy:"17.3",r:"1.2",fill:"#111827"})),o}function xd(o){let e=Go(o),r=e==="#ffffff"||e==="#e0b000",t=Uo("svg",{viewBox:"0 0 24 24",width:"16",height:"16","aria-hidden":"true",focusable:"false"});return t.append(Uo("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z",fill:e,stroke:r?"#9ca3af":"none","stroke-width":r?"1.5":"0","stroke-linejoin":"round"}),Uo("circle",{cx:"7.2",cy:"7.2",r:"1.7",fill:r?"#9ca3af":"#ffffff"})),t}var gr="application/x-spro-cartao",fr="application/x-spro-coluna",bo=null;function ei(o){let e=o.dataTransfer?.getData(gr);if(!e)return bo;try{let r=JSON.parse(e);return typeof r.id=="string"&&typeof r.de=="string"?{id:r.id,de:r.de,raia:typeof r.raia=="string"?r.raia:""}:null}catch{return null}}function Ad(o,e){if(!o.anotacao?.texto?.trim())return null;let t=!o.sigiloso&&!!e.aoEditarAnotacao,n=Io(o.anotacao.texto).map((c,l)=>{if(c.marca===null)return d("div",{class:"spro-anot-linha"},c.texto||"\xA0");let u=d("button",{type:"button",role:"checkbox",class:`spro-anot-check${c.marca?" spro-anot-check-on":""}`,"aria-checked":String(c.marca),"aria-label":c.marca?`Desmarcar ${c.texto}`:`Marcar ${c.texto}`,title:c.marca?"Desmarcar tarefa":"Marcar tarefa como conclu\xEDda",draggable:"false",onmousedown:f=>f.stopPropagation(),onclick:f=>{f.preventDefault(),f.stopPropagation(),e.aoAlternarTarefa?.(o.id,l)}},c.marca?"\u2713":"");return d("div",{class:`spro-anot-linha spro-anot-tarefa${c.marca?" spro-anot-feita":""}`},u,d("span",{class:"spro-anot-txt"},c.texto))}),s=[o.anotacao?.autor?`\xDAltima edi\xE7\xE3o: ${o.anotacao.autor}`:"",t?"Clique para editar a anota\xE7\xE3o":""].filter(Boolean).join(`
`);return d("div",{class:`spro-cartao-anotacao${o.anotacao?.prioridade?" spro-cartao-anotacao-prio":""}${t?" spro-cartao-anotacao-editavel":""}`,title:s||void 0,...t?{onclick:c=>{c.stopPropagation(),e.aoEditarAnotacao?.(o.id)}}:{}},...n)}function Ed(o,e,r){let t=[];if(o.documentoNovo){let n=o.documentoNovoDica||"Um documento foi inclu\xEDdo ou assinado neste processo";t.push(d("span",{class:"spro-cartao-excl",title:n,"aria-label":n},vd()))}let a=r.cfg.colunas==="marcador"?o.marcadores.filter(n=>`m:${n.nome}`!==e):o.marcadores;for(let n of a){let s=n.texto?`${n.nome}
${n.texto}`:n.nome;t.push(d("span",{class:"spro-cartao-marc-ic",title:s,"aria-label":s},xd(n.cor)))}return t.length?d("div",{class:"spro-cartao-sinais"},...t):null}function yd(o,e,r,t,a){let n=ho(o,a.ctx),s=d("input",{type:"checkbox",class:"spro-cb","aria-label":`Marcar ${o.protocolo}`});s.checked=a.selecionados.has(o.id),s.addEventListener("change",()=>a.aoSelecionar(o.id,s.checked));let i=n?"Editar o prazo":"Definir um prazo",c=a.aoAbrirPrazo?d("button",{type:"button",class:"spro-prazo-b",title:n?`${n.dica}

${i}`:i,"aria-label":i,onclick:y=>{y.preventDefault(),y.stopPropagation(),a.aoAbrirPrazo?.(o.id)}},n?d("span",{class:`spro-prazo spro-prazo-${n.situacao}`},n.texto):d("span",{class:"spro-prazo-vazio"},"definir")):n?d("span",{class:`spro-prazo spro-prazo-${n.situacao}`,title:n.dica},n.texto):null,l=Ad(o,a),u=Ed(o,e,a),f=!l&&!o.sigiloso&&a.aoEditarAnotacao?d("button",{type:"button",class:"spro-anot-vazia",title:"Adicionar anota\xE7\xE3o","aria-label":"Adicionar anota\xE7\xE3o",onclick:y=>{y.preventDefault(),y.stopPropagation(),a.aoEditarAnotacao?.(o.id)}},"+ anota\xE7\xE3o"):null,p=d("div",{class:`spro-cartao${s.checked?" spro-sel":""}`,draggable:"true","data-id":o.id,"data-de":e},d("div",{class:"spro-cartao-topo"},s,d("a",{class:`spro-proc${o.naoVisualizado?" spro-novo":""}`,href:o.link??"#",draggable:"false"},o.protocolo)),o.tipo?d("div",{class:"spro-cartao-tipo"},o.tipo):null,o.especificacao?d("div",{class:"spro-cartao-espec",title:o.especificacao},o.especificacao):null,l,u,d("div",{class:"spro-cartao-rodape"},d("div",{class:"spro-cartao-acoes"},c,f),o.atribuicao?d("span",{class:"spro-avatar",title:o.atribuicao.nome},o.atribuicao.sigla.slice(0,2).toUpperCase()):null));p.addEventListener("dragstart",y=>{y.stopPropagation(),bo={id:o.id,de:e,raia:r},y.dataTransfer?.setData(gr,JSON.stringify(bo)),y.dataTransfer?.setData("text/plain",o.protocolo),y.dataTransfer&&(y.dataTransfer.effectAllowed="move"),p.classList.add("spro-arrastando")}),p.addEventListener("dragend",()=>{bo=null,p.classList.remove("spro-arrastando")});let E=()=>{p.classList.remove("spro-cartao-antes","spro-cartao-depois")},v=y=>{let g=p.getBoundingClientRect?.();return!g||g.height<=0||y.clientY<g.top+g.height/2?"antes":"depois"};return p.addEventListener("dragover",y=>{if(!a.aoReordenarCartao||!bo||bo.de!==e||bo.raia!==r||bo.id===o.id)return;y.preventDefault(),y.stopPropagation();let g=v(y);p.classList.toggle("spro-cartao-antes",g==="antes"),p.classList.toggle("spro-cartao-depois",g==="depois")}),p.addEventListener("dragleave",E),p.addEventListener("drop",y=>{if(E(),!a.aoReordenarCartao)return;let g=ei(y);!g||g.de!==e||g.raia!==r||(y.preventDefault(),y.stopPropagation(),bo=null,g.id!==o.id&&a.aoReordenarCartao(e,g.id,o.id,v(y),t))}),p}function Pd(o,e,r,t){let a=t.cfg.colunasRecolhidas?.includes(o.chave)??!1,n=o.itens.map(p=>p.id),s=d("div",{class:"spro-col-corpo"},...o.itens.map(p=>yd(p,o.chave,r,n,t)));o.itens.length||s.append(d("div",{class:"spro-col-vazia"},o.aceitaSoltar?"Solte aqui":"Vazia"));let i=t.cfg.limite,c=!!t.aoReordenarColuna,l=t.aoAlternarColuna?d("button",{type:"button",class:"spro-col-recolher","aria-expanded":String(!a),"aria-label":a?`Expandir coluna ${o.titulo}`:`Recolher coluna ${o.titulo}`,title:a?"Expandir coluna":"Recolher coluna",draggable:"false",onmousedown:p=>p.stopPropagation(),onclick:p=>{p.preventDefault(),p.stopPropagation(),t.aoAlternarColuna?.(o.chave)}},a?"+":"\u2212"):null,u=d("div",{class:`spro-col-topo${c?" spro-col-arrastavel":""}`,...c?{draggable:"true",title:"Arraste para reordenar a coluna"}:{}},c?d("span",{class:"spro-col-alca","aria-hidden":"true"},"\u22EE\u22EE"):null,d("span",{class:"spro-col-titulo",title:o.titulo},o.titulo),d("span",{class:`spro-col-n${o.excedeu?" spro-excedeu":""}`,title:o.excedeu?`Passou do limite de ${i}`:void 0},i>0?`${o.itens.length}/${i}`:String(o.itens.length)),l,o.aceitaSoltar?null:d("span",{class:"spro-col-trava",title:o.motivoSomenteLeitura},po("bloquear",13))),f=d("section",{class:`spro-col${o.tom?` spro-tom-${o.tom}`:""}${o.excedeu?" spro-col-cheia":""}${a?" spro-col-recolhida":""}`,"data-chave":o.chave},u,s);return c&&(u.addEventListener("dragstart",p=>{p.stopPropagation(),p.dataTransfer?.setData(fr,o.chave),p.dataTransfer?.setData("text/plain",o.titulo),p.dataTransfer&&(p.dataTransfer.effectAllowed="move"),f.classList.add("spro-col-arrastando")}),u.addEventListener("dragend",()=>f.classList.remove("spro-col-arrastando"))),f.addEventListener("dragover",p=>{if(c&&p.dataTransfer?.types.includes(fr)){p.preventDefault(),f.classList.add("spro-col-alvo");return}if(!p.dataTransfer?.types.includes(gr))return;let E=!!bo&&bo.de===o.chave;E&&bo.raia!==r||E&&!t.aoReordenarCartao||!o.aceitaSoltar&&!E||(p.preventDefault(),E||f.classList.add("spro-alvo"))}),f.addEventListener("dragleave",()=>{f.classList.remove("spro-alvo"),f.classList.remove("spro-col-alvo")}),f.addEventListener("drop",p=>{if(f.classList.remove("spro-alvo"),f.classList.remove("spro-col-alvo"),c&&p.dataTransfer?.types.includes(fr)){let v=p.dataTransfer.getData(fr);if(v){p.preventDefault(),v!==o.chave&&t.aoReordenarColuna?.(v,o.chave,e);return}}if(!p.dataTransfer?.getData(gr))return;let E=ei(p);bo=null,E&&(p.preventDefault(),E.de===o.chave?E.raia===r&&t.aoReordenarCartao&&t.aoReordenarCartao(o.chave,E.id,null,"depois",n):t.aoMover(E.id,E.de,o.chave))}),f}function ri(o){let e=d("div",{class:"spro-quadro"});e.style.setProperty("--spro-col-largura",`${o.cfg.larguraColuna??280}px`);let r=(t,a)=>{let n=mt(t,o.cfg,o.ctx,o.extras),s=n.map(i=>i.chave);return d("div",{class:"spro-colunas"},...n.map(i=>Pd(i,s,a,o)))};if(o.cfg.raiasPorResponsavel&&o.cfg.colunas!=="responsavel")for(let t of tr(o.processos,"responsavel",o.ctx))e.append(d("div",{class:"spro-raia"},d("div",{class:"spro-raia-nome"},t.rotulo,d("span",{class:"spro-grupo-n"},String(t.itens.length))),r(t.itens,`r:${t.chave}`)));else e.append(r(o.processos,""));return o.processos.length||e.prepend(d("div",{class:"spro-vazio"},"Nenhum processo corresponde ao filtro.")),e}var ti=".spro-fav-estrela, .spro-prj-ic, .spro-dem-cx",Sd=[".spro-fav-",".spro-prj-",".spro-dem-cx"],ai=(o,e)=>o.getElementById(`P${e}`)?.querySelectorAll("td")[1],hr=["spro-fav-estrela","spro-prj-ic","spro-dem-cx"],Lt=o=>hr.find(e=>o.classList.contains(e))??"";function wd(o,e,r){for(let t of Array.from(o.attributes))!e.hasAttribute(t.name)&&t.name!=="data-spro-id"&&t.name!=="data-tip"&&o.removeAttribute(t.name);for(let t of Array.from(e.attributes))t.name!=="aria-busy"&&t.name!=="title"&&o.getAttribute(t.name)!==t.value&&o.setAttribute(t.name,t.value);e.getAttribute("title")&&o.getAttribute("data-tip")!==e.getAttribute("title")&&o.setAttribute("data-tip",e.getAttribute("title")),o.removeAttribute("aria-busy"),o.setAttribute("data-spro-id",r),o.innerHTML!==e.innerHTML&&o.replaceChildren(...Array.from(e.cloneNode(!0).childNodes))}function ni(){let o=new Map;return function(r,t){let a=ai(r,t),n=new Set,s=[];if(a){let i=[...a.querySelectorAll(ti)].sort((c,l)=>hr.indexOf(Lt(c))-hr.indexOf(Lt(l)));for(let c of i){let l=`${t}|${Lt(c)}`;n.add(l);let u=o.get(l);u?wd(u,c,t):(u=c.cloneNode(!0),u.removeAttribute("aria-busy"),u.setAttribute("data-spro-id",t),o.set(l,u)),s.push(u)}}for(let i of hr)n.has(`${t}|${i}`)||o.delete(`${t}|${i}`);return s}}function kt(o,e){let r=ai(o,e);return r?[...r.querySelectorAll(`${ti}, .acompanhamentoesp_icon`)].map(t=>`${t.className}|${t.getAttribute("aria-pressed")??""}|${t.getAttribute("aria-label")??""}|${t.hasAttribute("data-atraso")?1:0}|${t.querySelector('[class$="-n"]')?.textContent??""}`).join(";"):""}function si(o){let e=[];for(let r of Array.from(o.styleSheets??[])){let t;try{t=r.cssRules}catch{continue}for(let a of Array.from(t)){let n=a.cssText;Sd.some(s=>n.includes(s))&&e.push(n)}}return e.join(`
`)}var Dd=30;function Md(o){let e=[],r=(a,n)=>{let s=a?.getAttribute("data-tarefa");e.push({marca:s==null?null:s==="x",texto:n.replace(/\u00a0/g," ").replace(/\n+$/,"")})},t="";for(let a of Array.from(o.childNodes))if(a.nodeType===3)t+=a.textContent??"";else if(a.nodeType===1){let n=a;if(t){for(let s of t.split(`
`))r(null,s);t=""}n.tagName==="BR"?r(null,""):r(n,n.textContent??"")}if(t)for(let a of t.split(`
`))r(null,a);return e.length?e:[{marca:null,texto:""}]}function ii(o,e){let r=o.ownerDocument;o.replaceChildren(...e.map(t=>{let a=r.createElement("div");return a.className="spro-pi-linha",t.marca!==null&&a.setAttribute("data-tarefa",t.marca?"x":"o"),t.texto?a.textContent=t.texto:a.append(r.createElement("br")),a}))}function ci(o,e){let r=o.prioridade,t=()=>{},a=d("div",{class:"spro-pi-editor",contenteditable:"true",role:"textbox","aria-multiline":"true","aria-label":"Anota\xE7\xE3o",spellcheck:"true"}),n=d("span",{class:"spro-pi-contador"}),s=d("button",{type:"button",class:"spro-pi-bt","data-tip":"Lista de tarefas (nas linhas selecionadas)","aria-label":"Lista de tarefas"},q("check",16)),i=d("button",{type:"button",class:"spro-pi-bt","data-tip":"Prioridade","aria-label":"Prioridade"},po("prioridade",16)),c=d("button",{type:"button",class:"spro-pi-bt","data-tip":"Inserir a data de hoje","aria-label":"Inserir a data de hoje"},q("calendario",16)),l=d("div",{class:"spro-pi-barra"},s,c,i,n),u=d("div",{class:"spro-pi"},a,l),f=()=>Md(a),p=()=>Ue(f());function E(){u.classList.toggle("spro-pi-prio",r),i.setAttribute("aria-pressed",String(r));let g=p().length;n.textContent=`${g}/${500}`,n.classList.toggle("spro-pi-estouro",g>500),t()}ii(a,Io(o.texto)),E();function v(){let g=e.getSelection?.()??e.ownerDocument.getSelection?.()??null,P=Array.from(a.children),C=R=>{let $=R;for(;$&&$.parentNode!==a;)$=$.parentNode;return $?P.indexOf($):-1};if(!g||!g.rangeCount)return[];let b=C(g.anchorNode),w=C(g.focusNode);if(b<0&&w<0)return[];let[O,M]=[Math.min(b<0?w:b,w<0?b:w),Math.max(b,w)];return Array.from({length:M-O+1},(R,$)=>O+$)}let y=g=>{ii(a,g),E()};for(let g of[s,c,i])g.addEventListener("mousedown",P=>P.preventDefault());return s.addEventListener("click",()=>{let g=f(),P=v();y(Yr(g,P.length?P:g.map((C,b)=>b).filter(C=>C===g.length-1))),a.focus()}),i.addEventListener("click",()=>{r=!r,E()}),c.addEventListener("click",()=>{a.focus();let g=Ao(Ko());e.ownerDocument.execCommand?.("insertText",!1,g)||(a.append(g),E())}),a.addEventListener("input",E),a.addEventListener("paste",g=>{g.preventDefault();let P=g.clipboardData?.getData("text/plain")??"";e.ownerDocument.execCommand?.("insertText",!1,P.replace(/\r\n?/g,`
`))}),a.addEventListener("mousedown",g=>{let P=g.target.closest?.(".spro-pi-linha");!P||!P.hasAttribute("data-tarefa")||g.clientX-P.getBoundingClientRect().left>Dd||(g.preventDefault(),y(Be(f(),Array.from(a.children).indexOf(P))))}),a.addEventListener("keydown",g=>{if(g.key!=="Enter"||g.shiftKey)return;let P=e.getSelection?.()??e.ownerDocument.getSelection?.()??null,C=v(),b=f();P?.isCollapsed&&C.length===1&&b[C[0]]?.marca!==null&&!b[C[0]].texto.trim()&&(g.preventDefault(),y(Yr(b,[C[0]])))}),{el:u,texto:p,prioridade:()=>r,aoMudar:g=>{t=g},foco:()=>{a.focus()}}}var Od=o=>o instanceof Error?o.message:String(o);async function It(o,e,r,t,a){let n=0,s=[],i=0;for(let c of e){let l=o.todos().find(u=>u.id===c.id)??c;o.aplicarLocal(l.id,r(l));try{await o.gravar(()=>t(l)),n+=1}catch(u){o.aplicarLocal(l.id,l),s.push(`${l.protocolo}: ${Od(u)}`)}a?.(i+=1,e.length)}return{ok:n,falhas:s}}function Nt(o,e,r){e.falhas.length?o.aviso(`${r}: ${e.ok} ok, ${e.falhas.length} com erro \u2014 ${e.falhas[0]}`):o.aviso(`${r}: ${e.ok} ${e.ok===1?"processo atualizado":"processos atualizados"}.`)}function li(o,e,r){let t=mr(e,o.selecionados(),o.todos(),!0,r).filter(n=>n.id!==e.id);if(!t.length)return null;let a=d("input",{type:"checkbox"});return{el:d("label",{class:"spro-rotulo-linha spro-estender"},a,` Aplicar tamb\xE9m aos ${t.length} ${t.length===1?"outro selecionado":"outros selecionados"}`),marcado:()=>a.checked,n:()=>t.length}}var Rt=(...o)=>d("div",{class:"spro-dialogo-rodape"},...o),$t=(o="Salvar")=>d("button",{type:"button",class:"spro-botao primario"},q("check",15),o);function di(o,e){let r=[],t=e.atribuicao?.sigla??"",a=$o({rotulo:"Respons\xE1vel",icone:"pessoa",busca:!0,larguraLista:320,vazio:"Escolher o respons\xE1vel\u2026",opcoes:()=>[{valor:"",rotulo:"Sem respons\xE1vel",descricao:"Remove a atribui\xE7\xE3o"},...r.map(u=>({valor:u.sigla,rotulo:u.nome===u.sigla?u.sigla:u.nome,descricao:u.sigla}))],valor:[t],aoMudar:([u])=>{t=u??"",c()}}),n=li(o,e,()=>!0),s=$t(),i=d("p",{class:"spro-suave"},"Carregando os usu\xE1rios da unidade\u2026"),c=()=>{s.disabled=!r.length||t===(e.atribuicao?.sigla??"")},l=ae(o.raiz,{titulo:"Respons\xE1vel",subtitulo:e.protocolo,icone:"pessoa",conteudo:d("div",{class:"spro-form"},d("label",{class:"spro-campo-rotulo"},"Atribuir a",a.el),i,n?.el??null,Rt(s))});o.extras().then(u=>{r=u.responsaveis??[],i.textContent=r.length?"":"N\xE3o foi poss\xEDvel ler os usu\xE1rios da unidade.",a.atualizar(),c()}).catch(()=>{i.textContent="N\xE3o foi poss\xEDvel ler os usu\xE1rios da unidade."}),c(),s.addEventListener("click",async()=>{let u=t?r.find(p=>p.sigla===t)??{sigla:t,nome:t}:null,f=n?.marcado()?mr(e,o.selecionados(),o.todos(),!0,()=>!0):[e];s.disabled=!0,l.fechar(),Nt(o,await It(o,f,p=>Zs(p,u),p=>o.atribuir(p.protocolo,u?.sigla??null)),u?`Respons\xE1vel: ${u.nome}`:"Atribui\xE7\xE3o removida")})}function Tt(o,e){let r=ci({texto:e.anotacao?.texto??"",prioridade:e.anotacao?.prioridade??!1},o.raiz),t=$t(),a=e.anotacao?d("button",{type:"button",class:"spro-botao perigo"},q("lixeira",15),"Remover anota\xE7\xE3o"):null,n=()=>{let c=ur(r.texto()),l=r.texto().length>500;t.disabled=!c||l||c===(e.anotacao?.texto??"")&&r.prioridade()===(e.anotacao?.prioridade??!1)};r.aoMudar(n);let s=ae(o.raiz,{titulo:"Anota\xE7\xE3o",subtitulo:e.protocolo,icone:"nota",largo:!0,conteudo:d("div",{class:"spro-form"},r.el,e.anotacao?.autor?d("p",{class:"spro-suave"},`\xDAltima edi\xE7\xE3o: ${e.anotacao.autor}`):null,Rt(a,t))});r.foco(),n();let i=async(c,l,u)=>{s.fechar(),Nt(o,await It(o,[e],f=>pr(f,c,l,o.autor),f=>o.anotar(f.protocolo,{texto:c,prioridade:l})),u)};t.addEventListener("click",()=>void i(ur(r.texto()),r.prioridade(),"Anota\xE7\xE3o salva")),a?.addEventListener("click",()=>void i("",!1,"Anota\xE7\xE3o removida"))}function ui(o,e){let r=e.marcadores.map(p=>({nome:p.nome,texto:p.texto})),t=[],a=d("div",{class:"spro-marcadores-lista"}),n=li(o,e,p=>!p.sigiloso),s=$t(),i=d("p",{class:"spro-suave"},"Carregando os marcadores da unidade\u2026"),c=$o({rotulo:"Adicionar marcador",icone:"etiqueta",busca:!0,larguraLista:320,vazio:"Adicionar marcador\u2026",opcoes:()=>t.filter(p=>!r.some(E=>E.nome.toLowerCase()===p.toLowerCase())).map(p=>({valor:p,rotulo:p,cor:Go(o.corDoMarcador(p))})),aoMudar:([p])=>{p&&(r=[...r,{nome:p,texto:""}],c.definir([],!1),u())}}),l=()=>Ws(e.marcadores,r);function u(){a.replaceChildren(...r.length?r.map((p,E)=>{let v=d("input",{type:"text",class:"spro-campo",maxlength:String(250),placeholder:"Texto do marcador (opcional)","aria-label":`Texto de ${p.nome}`,value:p.texto});return v.addEventListener("input",()=>{r[E]={...p,texto:v.value},s.disabled=!l().length}),d("div",{class:"spro-marcador-linha"},d("span",{class:"spro-marcador",title:p.nome},d("i",{style:`background:${Go(o.corDoMarcador(p.nome))}`}),p.nome),v,d("button",{type:"button",class:"spro-botao-icone pequeno",title:`Remover ${p.nome}`,"aria-label":`Remover ${p.nome}`,onclick:()=>{r=r.filter((y,g)=>g!==E),u()}},q("fechar",13)))}):[d("p",{class:"spro-suave"},"Nenhum marcador. Adicione abaixo.")]),c.atualizar(),s.disabled=!l().length}let f=ae(o.raiz,{titulo:"Marcadores",subtitulo:e.protocolo,icone:"etiqueta",conteudo:d("div",{class:"spro-form"},a,c.el,i,n?.el??null,Rt(s))});u(),o.extras().then(p=>{t=p.marcadores??[],i.textContent=t.length?"":"N\xE3o foi poss\xEDvel ler os marcadores da unidade.",u()}).catch(()=>{i.textContent="N\xE3o foi poss\xEDvel ler os marcadores da unidade."}),s.addEventListener("click",async()=>{let p=l();if(!p.length)return;let E=n?.marcado()?mr(e,o.selecionados(),o.todos(),!0,v=>!v.sigiloso):[e];f.fechar(),Nt(o,await It(o,E,v=>Ys(v,Ot(p,v),o.corDoMarcador),async v=>{for(let y of Ot(p,v))y.tipo==="remover"?await o.marcar(v.protocolo,{marcador:y.nome,remover:!0}):await o.marcar(v.protocolo,{marcador:y.nome,texto:y.texto})}),"Marcadores")})}function pi(o,e,r,t,a=8){let n=Math.max(1,e),s=t>0?t:n*40,i=Math.max(0,Math.min(o,Math.floor(r/n)-a)),c=Math.min(o,Math.ceil((r+s)/n)+a);return{inicio:i,fim:c,antes:i*n,depois:Math.max(0,o-c)*n}}async function Ld(o,e){let r=o.defaultView?.navigator?.clipboard?o.defaultView.navigator:globalThis.navigator;try{if(r?.clipboard?.writeText)return await r.clipboard.writeText(e),!0}catch{}try{let t=d("textarea",{readonly:!0,"aria-hidden":"true",style:"position:fixed;top:0;left:-9999px;opacity:0"});t.value=e,o.body.append(t),t.select();let a=o.execCommand("copy");return t.remove(),a}catch{return!1}}var kd=1500;function mi(o){let r=f=>`${f}${o.compacto?" spro-acao-num-compacta":""}`,t=`Abrir ${o.protocolo} em nova aba`,a;o.href?(a=d("a",{class:r("spro-nova-guia"),href:o.href,target:"_blank",rel:"noopener","aria-label":t},q("novaAba",14)),a.addEventListener("click",f=>f.stopPropagation())):(a=d("button",{type:"button",class:r("spro-nova-guia"),"aria-label":t},q("novaAba",14)),a.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation(),o.aoAbrirNovaAba?.()})),a.addEventListener("keydown",f=>f.stopPropagation());let n=o.copiar??(f=>Ld(o.doc,f)),s=d("span",{class:"spro-sr",role:"status","aria-live":"polite"}),i=d("button",{type:"button",class:r("spro-copiar-num"),"aria-label":"Copiar n\xFAmero do processo"},q("copiar",14),s),c,l=f=>{i.classList.toggle("spro-copiado",f),i.querySelector("svg")?.replaceWith(q(f?"check":"copiar",14))};i.addEventListener("keydown",f=>f.stopPropagation()),i.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation(),n(o.protocolo).then(p=>{s.textContent=p?"N\xFAmero copiado":"N\xE3o foi poss\xEDvel copiar",p&&(l(!0),clearTimeout(c),c=setTimeout(()=>{l(!1),s.textContent=""},kd))})});let u=o.doc.createDocumentFragment();return u.append(a,i),u}var _t=5e3,gi=120,Id=480,Nd=24,Rd=96,$d="spro_altura:",Td={},fi=new WeakMap,_d=o=>{let e=o??Td,r=fi.get(e);if(r)return r;let t=new Map;return fi.set(e,t),t};function zd(o,e=gi,r=_t){let t=typeof o=="object"&&o!==null?o:{},a=typeof t.px=="number"&&Number.isFinite(t.px)?Math.round(Math.min(r,Math.max(e,t.px))):null;return{auto:t.auto===!0,px:a}}function hi(o){let{rolagem:e}=o,r=e.ownerDocument,t=o.minPx??gi,a=Math.max(t,o.maxPx??_t),n=o.area??null,s=_d(n),i=`${$d}${o.chave}`,c=o.padraoVh!==void 0?`${o.padraoVh}vh`:`${o.padraoPx??Id}px`,l=D=>Math.round(Math.min(a,Math.max(t,D))),u=s.get(o.chave)??{auto:!1,px:null},f=s.has(o.chave),p=!1,E=0,v=null,y=`spro-altura-${o.chave.replace(/[^\w-]/g,"-")}`;e.classList.add("spro-altura-rolagem"),e.id||(e.id=y);let g=d("div",{class:"spro-altura-alca",role:"separator","aria-orientation":"horizontal","aria-label":o.rotulo??"Redimensionar a altura da lista","aria-controls":e.id,"aria-valuemin":String(t),"aria-valuemax":String(a),tabindex:"0"}),P=()=>{let D=e.getBoundingClientRect?.().height||e.offsetHeight||0;return D>0?D:u.px??t};function C(){e.style.setProperty("--spro-altura-max",u.auto?`${_t}px`:u.px!==null?`${u.px}px`:c);let D=u.auto?"auto":"limitada";e.setAttribute("data-altura",D),g.setAttribute("data-altura",D);let I=Math.round(P());g.setAttribute("aria-valuenow",String(Math.min(a,Math.max(t,I)))),g.setAttribute("aria-valuetext",u.auto?"Ajustada ao conte\xFAdo":`${I} pixels`),g.setAttribute("title",u.auto?"Duplo clique: voltar \xE0 altura limitada":"Arraste para mudar a altura. Duplo clique: ajustar ao conte\xFAdo")}function b(){if(s.set(o.chave,{...u}),!!n)try{n.gravar({[i]:{auto:u.auto,px:u.px}}).catch(()=>{})}catch{}}function w(D){let I=()=>{E=0,p||o.aoMudar?.({...u})},U=r.defaultView;if(D||!U?.requestAnimationFrame){E&&U?.cancelAnimationFrame&&U.cancelAnimationFrame(E),I();return}E||(E=U.requestAnimationFrame(I))}function O(D,I=!1){f=!0,u=D,C(),w(!I),I||b()}let M=()=>O({auto:!0,px:u.px}),R=D=>O({auto:!1,px:D!==void 0?l(D):u.px});function $(D){let I=D;if(!(I.button!==void 0&&I.button>0)){D.preventDefault(),v={y:I.clientY,base:P()},g.classList.add("spro-altura-arrastando");try{g.setPointerCapture?.(I.pointerId)}catch{}}}function oo(D){if(!v)return;let I=D;if(I.buttons===0)return Q(D);O({auto:!1,px:l(v.base+(I.clientY-v.y))},!0)}function Q(D){if(!v)return;let I=D;v=null,g.classList.remove("spro-altura-arrastando");try{g.releasePointerCapture?.(I.pointerId)}catch{}b(),w(!0)}function S(D){D.preventDefault(),u.auto?R():M()}function T(D){let I=D;D.stopPropagation();let U=I.shiftKey?Rd:Nd;switch(I.key){case"ArrowUp":R(P()-U);break;case"ArrowDown":R(P()+U);break;case"Home":R(t);break;case"End":M();break;case"Enter":case" ":u.auto?R():M();break;default:return}D.preventDefault()}if(g.addEventListener("pointerdown",$),g.addEventListener("pointermove",oo),g.addEventListener("pointerup",Q),g.addEventListener("pointercancel",Q),g.addEventListener("lostpointercapture",Q),g.addEventListener("dblclick",S),g.addEventListener("keydown",T),g.addEventListener("click",D=>D.stopPropagation()),C(),!f&&n)try{n.obter(i).then(D=>{f||p||!(i in D)||(u=zd(D[i],t,a),s.set(o.chave,{...u}),C(),w(!0))}).catch(()=>{})}catch{}return{alca:g,estado:()=>({...u}),ajustarAoConteudo:M,limitar:D=>R(D),destruir(){p=!0,v=null}}}var vr={compacta:34,confortavel:48},qd={processo:"minmax(340px, 370px)",tipo:"minmax(120px, 1.2fr)",especificacao:"minmax(200px, 2fr)",responsavel:"minmax(90px, 130px)",marcadores:"minmax(120px, 1.3fr)",prazo:"minmax(120px, 150px)",anotacao:"minmax(130px, 1.4fr)",caixa:"84px",parado:"84px",sinais:"minmax(110px, 150px)"},Hd={processo:"protocolo",tipo:"tipo",responsavel:"responsavel",marcadores:"marcador",prazo:"prazo",caixa:"caixa",parado:"parado",sinais:"novo"};function Vd(o){let e=o.trim().split(/\s+/);return e.length>2?`${e[0]} ${e[e.length-1]}`:o}function xr(o,e){return d("button",{type:"button",class:"spro-lapis",title:o,"aria-label":o,onclick:r=>{r.preventDefault(),r.stopPropagation(),e()}},q("lapis",13))}var mo=(o,e,r)=>d(o,{class:e},r);function Fd(o,e,r,t){let a=mo("div",`spro-c spro-c-${e}`);switch(e){case"processo":{let n=t.icones(o.id),s=u=>n.find(f=>f.classList.contains(u))??d("span",{class:"spro-slot"}),i=o.acompanhamentoEspecial?d("span",{class:"spro-acomp",title:o.acompanhamentoGrupo?`Acompanhamento especial: ${o.acompanhamentoGrupo}`:"Acompanhamento especial"},q("olho",15)):d("span",{class:"spro-slot"});a.append(d("span",{class:"spro-icones"},s("spro-fav-estrela"),s("spro-prj-ic"),s("spro-dem-cx"),i));let c=o.grupo==="recebidos";t.semOrigem||a.append(d("span",{class:`spro-origem spro-origem-${o.grupo}`,title:c?"Processo recebido: veio de outra unidade":"Processo gerado: autuado nesta unidade",role:"img","aria-label":c?"Processo recebido":"Processo gerado"},po(c?"recebido":"gerado",16)));let l=d("a",{class:`spro-proc${o.naoVisualizado?" spro-novo":""}`,href:o.link??"#",title:"Abrir o processo"},o.protocolo);a.append(l),o.sigiloso&&a.append(d("span",{class:"spro-sigilo spro-sigilo-ic","data-tip":"Processo sigiloso",role:"img","aria-label":"Processo sigiloso"},po("cadeado",13))),o.urgente&&a.append(d("span",{class:"spro-urgente",title:"Marcado como urgente"},"urgente")),o.trancado&&a.append(d("span",{class:"spro-sigilo",title:"Processo trancado"},"trancado")),a.append(mi({protocolo:o.protocolo,doc:document,href:o.link}));break}case"tipo":a.append(mo("span","spro-corta",o.tipo)),a.title=o.tipo;break;case"especificacao":{if(a.classList.add("spro-editavel"),t.editando===o.id){let n=d("input",{type:"text",class:"spro-espec-input",maxlength:"100",value:t.rascunho,"aria-label":"Especifica\xE7\xE3o do processo"});n.addEventListener("input",()=>t.aoDigitarEspec(n.value)),n.addEventListener("keydown",l=>{l.stopPropagation(),l.key==="Enter"?t.aoSalvarEspec(o.id):l.key==="Escape"&&t.aoCancelarEspec()});let s=l=>l.preventDefault(),i=d("button",{type:"button",class:"spro-lapis spro-lapis-ok",title:"Salvar (Enter)","aria-label":"Salvar",onclick:()=>t.aoSalvarEspec(o.id)},q("check",14)),c=d("button",{type:"button",class:"spro-lapis",title:"Cancelar (Esc)","aria-label":"Cancelar",onclick:()=>t.aoCancelarEspec()},q("fechar",14));i.addEventListener("pointerdown",s),c.addEventListener("pointerdown",s),a.append(d("span",{class:"spro-edicao"},n,i,c));break}a.append(mo("span","spro-corta",o.especificacao)),a.title=o.especificacao,o.sigiloso||a.append(xr("Editar a especifica\xE7\xE3o",()=>t.aoEditarEspec(o.id)));break}case"responsavel":a.classList.add("spro-editavel"),o.atribuicao?(a.append(mo("span","spro-corta",t.nomesCompletos?Vd(o.atribuicao.nome):o.atribuicao.sigla)),a.title=t.nomesCompletos?o.atribuicao.sigla:o.atribuicao.nome):a.append(d("span",{class:"spro-prazo-vazio spro-vazio-edicao"},"atribuir")),a.append(xr(o.atribuicao?"Mudar o respons\xE1vel":"Atribuir a algu\xE9m",()=>t.aoEditar(o.id,"responsavel")));break;case"marcadores":a.classList.add("spro-editavel"),o.marcadores.length&&a.append(d("span",{class:"spro-pilulas"},...o.marcadores.map(n=>d("span",{class:"spro-marcador",title:n.texto?`${n.nome}: ${n.texto}`:n.nome},d("i",{style:`background:${Go(n.cor)}`}),n.nome)))),o.sigiloso||(o.marcadores.length||a.append(d("span",{class:"spro-prazo-vazio spro-vazio-edicao"},"marcar")),a.append(xr(o.marcadores.length?"Editar os marcadores":"Adicionar marcador",()=>t.aoEditar(o.id,"marcadores"))));break;case"prazo":{let n=ho(o,r);a.classList.add("spro-editavel");let s=n?"Editar o prazo":"Definir um prazo",i=d("button",{type:"button",class:"spro-prazo-b",title:n?`${Mt(o,r)}
${n.dica}

${s}`:s,"aria-label":s,onclick:c=>{c.preventDefault(),c.stopPropagation(),t.aoAbrirPrazo(o.id)}},n?mo("span",`spro-prazo spro-prazo-${n.situacao}`,n.texto):mo("span","spro-prazo-vazio","definir"));a.append(i,d("span",{class:"spro-lapis spro-lapis-fixo","aria-hidden":"true"},q("lapis",13)));break}case"anotacao":a.classList.add("spro-editavel"),o.anotacao?(a.append(mo("span",`spro-corta${o.anotacao.prioridade?" spro-prio":""}`,$n(o.anotacao.texto))),a.setAttribute("data-tip-nota",o.anotacao.texto),a.setAttribute("data-tip-autor",o.anotacao.autor)):o.sigiloso||a.append(d("span",{class:"spro-prazo-vazio spro-vazio-edicao"},"anotar")),o.sigiloso||a.append(xr(o.anotacao?"Editar a anota\xE7\xE3o":"Adicionar anota\xE7\xE3o",()=>t.aoEditar(o.id,"anotacao")));break;case"caixa":{let n=Zo(So(o,r));a.append(mo("span","spro-suave",n)),n&&(a.title=ds);break}case"parado":{let n=No(o,r);a.append(mo("span","spro-suave",Zo(n))),n!==null&&(a.title="Dias desde a \xFAltima movimenta\xE7\xE3o (vis\xE3o detalhada do SEI).");break}case"sinais":for(let n of Dt(o))a.append(mo("span","spro-sinal",n));break}return a}var jd=68;function bi(o,e={}){let r=o,t=mo("div","spro-cab"),a=mo("div","spro-corpo"),n=d("div",{class:"spro-rolagem",tabindex:"-1"},a),s=d("div",{class:"spro-tabela",role:"table"},t,n),i=hi({rolagem:n,chave:"grade-controle",padraoVh:jd,area:e.area??null,rotulo:"Redimensionar a altura da grade de processos",aoMudar:()=>{r.linhas.length&&y()}});s.append(i.alca);let c="",l=!1,u=!1,f=()=>`36px ${r.colunas.map(b=>qd[b]).join(" ")}`;function p(){t.replaceChildren(),t.style.gridTemplateColumns=f();let b=r.linhas.filter(M=>M.tipo==="processo").map(M=>M.processo.id),w=b.filter(M=>r.selecionados.has(M)).length,O=d("input",{type:"checkbox",class:"spro-cb","aria-label":"Marcar todos os processos vis\xEDveis",title:"Marcar todos os vis\xEDveis",disabled:!b.length});O.checked=b.length>0&&w===b.length,O.indeterminate=w>0&&w<b.length,O.addEventListener("change",()=>r.aoMarcarGrupo(b,O.checked)),t.append(mo("div","spro-c spro-c-cb")),t.firstElementChild.append(O);for(let M of r.colunas){let R=Hd[M],$=R?r.ordem.findIndex(Q=>Q.campo===R):-1,oo=d("div",{class:`spro-c spro-th${R?" spro-ordenavel":""}`,role:"columnheader",...$>=0?{"aria-sort":r.ordem[$].decrescente?"descending":"ascending"}:{}});if(R){let Q=d("button",{type:"button",class:"spro-th-b",title:"Ordenar (Shift acrescenta outro crit\xE9rio)",onclick:S=>r.aoOrdenar(R,S.shiftKey)},jo[M]);$>=0&&Q.append(d("span",{class:"spro-seta-ordem"},`${r.ordem[$].decrescente?"\u2193":"\u2191"}${r.ordem.length>1?$+1:""}`)),oo.append(Q)}else oo.append(jo[M]);t.append(oo)}}function E(b,w){let O=r.selecionados.has(b.id),M=d("input",{type:"checkbox",class:"spro-cb","aria-label":`Marcar ${b.protocolo}`,title:b.naPaginaAtual?void 0:`Est\xE1 na p\xE1gina ${b.pagina+1} do SEI: as a\xE7\xF5es do SEI aceitam processos de uma p\xE1gina por vez`});M.checked=O,M.addEventListener("change",()=>r.aoSelecionar(b.id,M.checked));let R=d("div",{class:`spro-linha${O?" spro-sel":""}${r.foco===b.id?" spro-foco":""}${b.urgente?" spro-linha-urgente":""}`,role:"row","data-id":b.id,"data-grupo":w});R.style.gridTemplateColumns=f(),R.style.height=`${vr[r.densidade]}px`;let $=mo("div","spro-c spro-c-cb");return $.append(M),R.append($,...r.colunas.map(oo=>Fd(b,oo,r.ctx,r))),R}function v(b){let w=b.grupo.itens.map(R=>R.id),O=d("button",{type:"button",class:"spro-grupo-b","aria-expanded":String(!b.recolhido),onclick:()=>r.aoGrupo(b.grupo.chave)},d("span",{class:`spro-grupo-seta${b.recolhido?" spro-fechado":""}`},po("seta",14)),d("span",{class:"spro-grupo-nome"},b.grupo.rotulo),d("span",{class:"spro-grupo-n"},String(b.grupo.itens.length))),M=d("div",{class:`spro-grupo${b.grupo.tom?` spro-tom-${b.grupo.tom}`:""}`,role:"row"},O);if(w.length){let R=w.every($=>r.selecionados.has($));M.append(d("button",{type:"button",class:"spro-link",onclick:()=>r.aoMarcarGrupo(w,!R)},R?"Desmarcar grupo":"Marcar grupo"))}return M.style.height=`${vr[r.densidade]}px`,M}function y(){let b=vr[r.densidade],w=pi(r.linhas.length,b,n.scrollTop||0,n.clientHeight||0);a.style.paddingTop=`${w.antes}px`,a.style.paddingBottom=`${w.depois}px`,a.replaceChildren(...r.linhas.slice(w.inicio,w.fim).map(M=>M.tipo==="grupo"?v(M):E(M.processo,M.grupo)));let O=a.querySelector(".spro-espec-input");O&&l?(l=!1,O.focus(),O.setSelectionRange?.(O.value.length,O.value.length)):O&&O.getRootNode()instanceof ShadowRoot&&O.getRootNode().activeElement!==O&&u&&O.focus()}let g=0;n.addEventListener("scroll",()=>{if(g)return;let b=n.ownerDocument.defaultView;if(!b?.requestAnimationFrame)return y();g=b.requestAnimationFrame(()=>{g=0,y()})});function P(b){let w=b.colunas.join()!==r.colunas.join()||b.ordem!==r.ordem||b.selecionados!==r.selecionados;b.editando&&b.editando!==r.editando&&(l=!0),u=!!b.editando,r=b;let O=`${r.colunas.join()}|${r.densidade}`;if((w||O!==c)&&(p(),c=O),!r.linhas.length){a.style.paddingTop=a.style.paddingBottom="0",a.replaceChildren(d("div",{class:"spro-vazio"},"Nenhum processo corresponde ao filtro."));return}y()}function C(b){let w=r.linhas.findIndex(M=>M.tipo==="processo"&&M.processo.id===b);if(w<0)return!1;let O=vr[r.densidade];return w*O<n.scrollTop?n.scrollTop=w*O:(w+1)*O>n.scrollTop+n.clientHeight&&n.clientHeight>0&&(n.scrollTop=(w+1)*O-n.clientHeight),y(),!0}return P(o),{el:s,atualizar:P,mostrar:C,rolagem:n,altura:i}}var Gd=[["/","Buscar"],["j / k","Linha seguinte / anterior"],["x","Marcar a linha"],["Enter","Abrir o processo"],["g t","Ver a tabela"],["g q","Ver o quadro"],["Esc","Limpar a busca ou a sele\xE7\xE3o"],["?","Esta ajuda"]],vi=o=>o==="grupo:recebidos"?"grupo:gerados":o==="grupo:gerados"?"grupo:recebidos":null,Ud={"resp:eu":"Processos atribu\xEDdos a voc\xEA","grupo:recebidos":"Processos que vieram de outra unidade","grupo:gerados":"Processos autuados nesta unidade","prazo:atrasado":"Prazo vencido e ainda n\xE3o conclu\xEDdo","prazo:semana":"Vencem nos pr\xF3ximos 7 dias","resp:sem":"Processos sem respons\xE1vel","novo:sim":"Ainda n\xE3o abertos nesta unidade","novo:visita":"Chegaram depois da sua \xFAltima visita","parado:>30d":"Sem movimenta\xE7\xE3o h\xE1 mais de 30 dias (vis\xE3o detalhada do SEI)"},Bd=[["Meus","resp:eu",{comum:"pessoa"},""],["Recebidos","grupo:recebidos",{grade:"recebido"},""],["Gerados","grupo:gerados",{grade:"gerado"},""],["Atrasados","prazo:atrasado",{comum:"alerta"},"perigo"],["Vencem na semana","prazo:semana",{comum:"calendario"},"aviso"],["Sem respons\xE1vel","resp:sem",{grade:"semPessoa"},""],["N\xE3o visualizados","novo:sim",{grade:"olhoFechado"},""],["Novos desde a \xFAltima visita","novo:visita",{comum:"brilho"},"novo"],["Parados h\xE1 +30 dias","parado:>30d",{comum:"historico"},""]];function xi(o){let{doc:e}=o,r=o.inicial.processos,t=re(),a=[],n="",s=new Set,i=new Set(At(e)),c=null,l={vistoEm:{}},u,f=null,p=!1,E=!1,v="",y={},g=!1,P=!1,C,b=!1,w=Ts(o.mover),O=new AbortController,M=()=>({hoje:o.hoje(),agora:o.agora(),...o.eu?{eu:o.eu}:{},...u!==void 0?{visitaAnterior:u}:{},...D?{andamentos:D.dados()}:{}}),R=e.createElement("div");R.id="spro-grade",R.setAttribute("data-spro-grade-host","1"),R.setAttribute("data-tema",o.escuro?"escuro":"claro");let $=R.attachShadow({mode:"open"}),oo=e.createElement("style");oo.textContent=o.css;let Q=d("div",{class:`spro-app${o.escuro?" spro-escuro":""}`}),S=e.createElement("style");$.append(oo,S,Q);let T=zn($),D=o.consultarAndamento?oi({sombra:$,agora:()=>o.agora(),armazem:o.armazem,consultar:(m,h)=>o.consultarAndamento(m,h),processos:()=>r,aoMudar:()=>W(),aviso:m=>Z(m),simultaneas:o.andamentoSimultaneas,pausaMs:o.andamentoPausaMs,semDebounce:o.semDebounce}):null,I=d("input",{type:"search",class:"spro-busca",placeholder:"Buscar: texto, resp:ana, prazo:<7d, marcador:urgente...","aria-label":"Buscar processos",spellcheck:"false",autocomplete:"off"}),U=d("div",{class:"spro-chips"}),eo=d("div",{class:"spro-rapidos"}),z=d("div",{class:"spro-status",role:"status","aria-live":"polite"}),ro=d("div",{class:"spro-lote",hidden:!0}),fo=d("div",{class:"spro-conteudo"}),no=d("div",{class:"spro-painel",hidden:!0}),Ht=d("div",{class:"spro-avisos","aria-live":"polite"}),ie=d("div",{class:"spro-ajuda-atalhos",hidden:!0},d("strong",{},"Atalhos"),...Gd.map(([m,h])=>d("div",{},d("kbd",{},m),` ${h}`))),Ci=[["protocolo","N\xFAmero do processo"],["prazo","Prazo"],["tipo","Tipo"],["responsavel","Respons\xE1vel"],["marcador","Marcador"],["caixa","Tempo na caixa"],["parado","Parado h\xE1"],["novo","N\xE3o visualizados"]],Pr=$o({rotulo:"Agrupar por",icone:"camadas",classe:"spro-combo-compacto",busca:!1,vazio:"Sem agrupamento",opcoes:Object.keys(ut).filter(m=>D||!Se(m)).map(m=>({valor:m,rotulo:m==="nenhum"?"Sem agrupamento":`Agrupar: ${ut[m]}`,...Se(m)?{descricao:"Consulta o andamento de cada processo"}:{}})),valor:["nenhum"],aoMudar:([m])=>{let h=m??"nenhum",x=t.agrupar;G({agrupar:h}),D&&Se(h)&&D.aoEscolherAgrupamento().then(A=>{!A&&t.agrupar===h&&G({agrupar:x})})}}),Vt=$o({rotulo:"Ordenar por",icone:"ordenar",classe:"spro-combo-compacto",busca:!1,vazio:"Ordem do SEI",opcoes:[{valor:"",rotulo:"Ordem do SEI"},...Ci.flatMap(([m,h])=>[{valor:`${m}:a`,rotulo:`${h} \u2191`,descricao:"Crescente"},{valor:`${m}:d`,rotulo:`${h} \u2193`,descricao:"Decrescente"}])],valor:[""],aoMudar:([m])=>{let[h,x]=(m??"").split(":");G({ordem:h?[{campo:h,decrescente:x==="d"}]:[]})}}),De=wt([],M()),Sr=(m,h,x,A,k)=>{let L=$o({rotulo:m,vazio:h,icone:A,classe:"spro-combo-compacto",busca:!0,larguraLista:260,opcoes:()=>k().map(_=>({valor:_.valor,rotulo:_.rotulo,contagem:_.n})),aoMudar:([_])=>{_&&(G({busca:qs(t.busca,x,_)}),I.value=t.busca,L.definir([],!1))}});return L},Ft=Sr("Filtrar por respons\xE1vel","Respons\xE1vel\u2026","resp","pessoa",()=>De.responsaveis),jt=Sr("Filtrar por tipo","Tipo\u2026","tipo","documento",()=>De.tipos),Gt=Sr("Filtrar por marcador","Marcador\u2026","marcador","etiqueta",()=>De.marcadores),Ut=(m,h)=>d("button",{type:"button",class:"spro-seg-b","data-modo":m,title:h,onclick:()=>G({modo:m})},po(m==="tabela"?"lista":"quadro",16),d("span",{},h)),Bt=d("div",{class:"spro-seg",role:"group","aria-label":"Modo de exibi\xE7\xE3o"},Ut("tabela","Tabela"),Ut("quadro","Quadro")),ce=(m,h,x,A="")=>d("button",{type:"button",class:`spro-bt ${A}`.trim(),title:h,"aria-label":h,onclick:x},po(m,16),d("span",{},h)),Xt=ce("colunas","Colunas",()=>Qo("colunas")),Oi=ce("disquete","Vis\xF5es",()=>Qo("visoes")),Li=ce("lista","Exportar CSV",()=>Gi()),Qt=ce("lista","CSV completo",()=>Ui());Qt.title="CSV completo (ListaProcessos_SEIPro, 21 colunas)";let ki=d("button",{type:"button",class:"spro-bt spro-bt-icone",title:"Atalhos de teclado (?)","aria-label":"Atalhos de teclado",onclick:()=>{ie.hidden=!ie.hidden}},"?"),Jt=ce("densidade","Densidade",()=>G({densidade:t.densidade==="compacta"?"confortavel":"compacta"})),Me=d("div",{class:"spro-quadro-cfg",hidden:!0});Q.append(d("div",{class:"spro-barra"},Bt,d("div",{class:"spro-busca-caixa"},I),Pr.el,Vt.el,Xt,Jt,Oi,Li,Qt,ki),U,d("div",{class:"spro-faixa"},eo,Ft.el,jt.el,Gt.el),Me,ie,no,z,...D?[D.faixa]:[],ro,fo,Ht);let Kt=()=>ls(r,l),le="",de=()=>zs(Kt(),`${t.busca} ${le}`.trim(),M()),Ce=()=>Js(de(),t.ordem,M());function G(m){t={...t,...m},m.busca===void 0?o.armazem.gravarVisao(t).catch(()=>{}):Ii(),W()}let wr;function Ii(){clearTimeout(wr),wr=setTimeout(()=>void o.armazem.gravarVisao(t).catch(()=>{}),400)}function Z(m,h){let x=d("div",{class:"spro-aviso",role:"status"},d("span",{},m));h&&x.append(d("button",{type:"button",class:"spro-link",onclick:()=>{h.fazer(),x.remove()}},h.rotulo)),x.append(d("button",{type:"button",class:"spro-aviso-x","aria-label":"Fechar aviso",onclick:()=>x.remove()},"\xD7")),Ht.append(x),setTimeout(()=>x.remove(),h?9e3:6e3).unref?.()}function Xo(m,h){let x=new Set(i);for(let A of m)h?x.add(A):x.delete(A);i=x,Is(e,x),Or(),yo()}let Oe=new Map;function Co(m,h){let x=r.find(A=>A.id===m);if(x){let A=Oe.get(m)??{};for(let k of new Set([...Object.keys(x),...Object.keys(h)]))JSON.stringify(x[k])!==JSON.stringify(h[k])&&(A[k]=h[k]);Oe.set(m,A)}r=r.map(A=>A.id===m?h:A)}let Wt=Promise.resolve();function Yt(m){_o+=1;let h=Wt.then(m,m);return Wt=h.catch(()=>{}).finally(()=>{_o-=1}),h}let Dr=null,Le={raiz:$,extras:()=>(Dr??=(o.extras?o.extras().then(m=>(y=m,m)):Promise.resolve({})).catch(m=>{throw Dr=null,m}),Dr),todos:()=>r,selecionados:()=>i,corDoMarcador:m=>r.flatMap(h=>h.marcadores).find(h=>h.nome===m)?.cor??"",autor:o.eu??"",aplicarLocal:(m,h)=>{Co(m,h),W()},gravar:Yt,atribuir:(m,h)=>o.mover.atribuir(m,h),marcar:(m,h)=>o.mover.marcador(m,h),anotar:(m,h)=>o.anotar(m,h),aviso:m=>Z(m)};async function Ni(m,h,x){let A=r.find(F=>F.id===m);if(!A)return;let k=xs(t.quadro.colunas,A,h,x);if(!k.ok)return Z(k.motivo);let L=Object.fromEntries((y.responsaveis??[]).map(F=>[F.sigla,F.nome]));Co(m,bt(A,k.movimento,L)),W(),_o+=1;let _=await w.mover(k.movimento).finally(()=>{_o-=1});if(!P){if(!_.ok)return Co(m,A),W(),Z(`N\xE3o foi poss\xEDvel mover ${A.protocolo}: ${_.erro}`);Z(`${A.protocolo} movido.`,{rotulo:"Desfazer",fazer:()=>{let F=r.find(to=>to.id===m)??A;Co(m,bt(F,_.desfazer,L)),W(),w.mover(_.desfazer).then(to=>{to.ok||P||(Co(m,F),W(),Z(`N\xE3o foi poss\xEDvel desfazer: ${to.erro}`))})}})}}let Ri=ni(),Mr=new Map([[Ho("recebidos",0),o.inicial.selecoes.recebidos],[Ho("gerados",0),o.inicial.selecoes.gerados],[Ho("detalhado",0),o.inicial.selecoes.detalhado]]),Cr=o.inicial.visao==="detalhada";function $i(m){let h=r.filter(k=>i.has(k.id)),x=In(m);if(x?.requerSelecao&&!h.length)return Z("Marque ao menos um processo.");if(x&&!x.aceitaSigiloso&&kn(h))return Z("Opera\xE7\xE3o n\xE3o aplic\xE1vel em processo sigiloso.");let A=On(h,Mr,Cr?"detalhada":"resumida");if(!A.ok)return Z(A.motivo);if(A.plano.todosNaPaginaAtual||!x){let k=Rs(m,h.length);!k.ok&&k.motivo&&Z(k.motivo);return}try{o.enviarAcao(x.url,A.plano)}catch(k){Z(`N\xE3o foi poss\xEDvel enviar a a\xE7\xE3o: ${k instanceof Error?k.message:String(k)}`)}}let _o=0,ke=null,Ie="",Zt=!1,oa=m=>({linhas:m,colunas:t.colunas,densidade:t.densidade,ctx:M(),ordem:t.ordem,selecionados:i,foco:c,icones:h=>Ri(e,h),nomesCompletos:Zt,editando:ke,rascunho:Ie,semOrigem:Cr,aoOrdenar:(h,x)=>G({ordem:Ks(t.ordem,h,x)}),aoSelecionar:(h,x)=>Xo([h],x),aoGrupo:h=>{let x=new Set(s);x.has(h)?x.delete(h):x.add(h),s=x,o.armazem.gravarRecolhidos([...x]).catch(()=>{}),yo()},aoMarcarGrupo:(h,x)=>Xo(h,x),aoEditarEspec:h=>{ke=h,Ie=r.find(x=>x.id===h)?.especificacao??"",yo()},aoDigitarEspec:h=>{Ie=h},aoCancelarEspec:()=>{ke=null,yo()},aoSalvarEspec:h=>void Ti(h),aoAbrirPrazo:h=>o.abrirPrazo(h),aoEditar:(h,x)=>{let A=r.find(k=>k.id===h);A&&(x==="responsavel"?di(Le,A):x==="anotacao"?Tt(Le,A):ui(Le,A))}}),Ne=bi(oa([]),{area:o.armazem.areaLocal});async function Ti(m){let h=r.find(A=>A.id===m),x=Ie.trim();if(ke=null,!h||x===h.especificacao.trim())return yo();if(!x)return Z("A especifica\xE7\xE3o n\xE3o pode ficar vazia."),yo();Co(m,{...h,especificacao:x}),W(),_o+=1;try{await o.editarEspecificacao(h.protocolo,x),Z(`Especifica\xE7\xE3o de ${h.protocolo} salva.`)}catch(A){Co(m,h),W(),Z(`N\xE3o foi poss\xEDvel salvar a especifica\xE7\xE3o: ${A instanceof Error?A.message:String(A)}`)}finally{_o-=1}}async function _i(m,h){let x=r.find(_=>_.id===m);if(!x?.anotacao||x.sigiloso)return;let A=Io(x.anotacao.texto);if(A[h]?.marca==null)return;let k=Ue(Be(A,h)),L=x.anotacao.prioridade;Co(m,pr(x,k,L,o.eu??"")),W();try{await Yt(()=>o.anotar(x.protocolo,{texto:k,prioridade:L}))}catch(_){Co(m,x),W(),Z(`N\xE3o foi poss\xEDvel atualizar a anota\xE7\xE3o: ${_ instanceof Error?_.message:String(_)}`)}}function zi(m){let h=t.quadro.colunasRecolhidas??[],x=h.includes(m)?h.filter(L=>L!==m):[...h,m],{colunasRecolhidas:A,...k}=t.quadro;G({quadro:x.length?{...k,colunasRecolhidas:x}:k})}function qi(m,h,x,A,k){let L=t.quadro,_=ht(L.colunas,m),F=hs(L.ordemCartoes?.[_]??[],k,h,x,A),to=E?bs(r,L,M(),m):void 0,zo=vs(L.ordemCartoes,_,F,to),{ordemCartoes:ue,...pe}=L;G({quadro:zo?{...pe,ordemCartoes:zo}:pe})}function yo(){let m=Ce();if(t.modo==="quadro"){fo.replaceChildren(ri({processos:m,cfg:t.quadro,ctx:M(),extras:y,selecionados:i,aoMover:(x,A,k)=>void Ni(x,A,k),aoSelecionar:(x,A)=>Xo([x],A),aoAbrirPrazo:x=>o.abrirPrazo(x),aoReordenarColuna:(x,A,k)=>G({quadro:{...t.quadro,ordemColunas:gs(k,x,A)}}),aoReordenarCartao:(x,A,k,L,_)=>qi(x,A,k,L,_),aoEditarAnotacao:x=>{let A=r.find(k=>k.id===x);A&&!A.sigiloso&&Tt(Le,A)},aoAlternarTarefa:(x,A)=>void _i(x,A),aoAlternarColuna:x=>zi(x)}));return}let h=tr(m,t.agrupar,M());Ne.atualizar(oa(Bs(h,s,t.agrupar!=="nenhum"))),fo.firstElementChild!==Ne.el&&fo.replaceChildren(Ne.el)}function ea(m){let h=[`${m} de ${r.length} processo${r.length===1?"":"s"}`];le&&h.push(`filtro da pesquisa r\xE1pida: ${le}`);let x=o.inicial.totais.recebidos+o.inicial.totais.gerados;p&&f?h.push(`carregando ${f.grupo} (${f.paginasLidas}/${f.paginasTotal})\u2026`):!E&&x>r.length&&h.push(`o SEI informa ${x}; os demais n\xE3o foram carregados`),v&&h.push(`aviso: ${v}`),z.replaceChildren(h.join(" \xB7 ")),z.classList.toggle("spro-status-alerta",!!v||!E&&!p&&x>r.length)}function Or(){let m=i.size;if(ro.hidden=m===0,!m)return ro.replaceChildren();let h=new Set(de().map(A=>A.id)),x=[...i].filter(A=>!h.has(A)).length;ro.replaceChildren(d("strong",{},`${m} selecionado${m===1?"":"s"}`),...x?[d("span",{class:"spro-suave"},`(${x} fora do filtro atual)`)]:[],...o.acoes().map(A=>d("button",{type:"button",class:"spro-bt",title:A.rotulo,onclick:()=>$i(A)},d("img",{src:A.icone,alt:"",width:"16",height:"16"}),d("span",{},A.rotulo))),d("button",{type:"button",class:"spro-link",onclick:()=>Xo([...i],!1)},"Limpar sele\xE7\xE3o"))}function Hi(){let m=St(t.busca);U.replaceChildren(...m.tokens.map(x=>d("span",{class:`spro-chip${x.termo.negado?" spro-chip-neg":""}`},x.texto,d("button",{type:"button","aria-label":`Remover ${x.texto}`,onclick:()=>{G({busca:lr(t.busca,x.texto)}),I.value=t.busca}},"\xD7")))),U.hidden=!m.tokens.length;let h=new Set(m.tokens.map(x=>x.texto));eo.replaceChildren(...Bd.filter(([,x])=>!(Cr&&x.startsWith("grupo:"))).map(([x,A,k,L])=>d("button",{type:"button","data-tip":`${x}
${Ud[A]??""}
Busca: ${A}${h.has(A)?`
Clique para desligar`:""}`,"aria-label":x,class:`spro-rapido${L?` spro-rapido-${L}`:""}${h.has(A)?" spro-rapido-on":""}`,"aria-pressed":String(h.has(A)),onclick:()=>{G({busca:h.has(A)?lr(t.busca,A):`${vi(A)?lr(t.busca,vi(A)):t.busca} ${A}`.trim()}),I.value=t.busca}},"comum"in k?q(k.comum,14,e):po(k.grade,14,e),d("span",{class:"spro-rapido-rotulo"},x)))),ra()}let Oo=R.shadowRoot.querySelector(".spro-faixa");function ra(){P||(Oo.classList.remove("spro-faixa-c1","spro-faixa-c2"),Oo.clientWidth&&(Oo.scrollWidth>Oo.clientWidth+1&&Oo.classList.add("spro-faixa-c1"),Oo.scrollWidth>Oo.clientWidth+1&&Oo.classList.add("spro-faixa-c2")))}let ta=e.defaultView?.ResizeObserver,aa=ta?new ta(()=>ra()):null;aa?.observe(Oo);let na=new Map,sa=new Set,ia=m=>`${m.id}|${m.marcadores.map(h=>h.nome).join("|")}`;function ca(m){if(m.marcadores.length<=1)return m;let h=na.get(m.id);if(!h)return m;let x=!1,A=m.marcadores.map(k=>{if(k.dataHora!==void 0)return k;let L=h[J(k.nome)];return L===void 0?k:(x=!0,{...k,dataHora:L})});return x?{...m,marcadores:A}:m}function Vi(){if(!o.consultarDatasMarcadores||P||!(t.modo==="quadro"&&t.quadro.colunas==="marcador"||t.modo==="tabela"&&t.agrupar==="marcador"))return;let h=r.filter(L=>L.marcadores.length>1&&L.linkMarcadores&&!sa.has(ia(L)));if(!h.length)return;for(let L of h)sa.add(ia(L));let x=[...h],A=Math.min(4,x.length),k=async()=>{for(;x.length&&!P&&!O.signal.aborted;){let L=x.shift(),_=await o.consultarDatasMarcadores(L,O.signal).catch(()=>null);!_||P||(na.set(L.id,_),r=r.map(F=>F.id===L.id?ca(F):F),W())}};for(let L=0;L<A;L++)k()}function W(){if(P)return;De=wt(Kt(),M());for(let h of[Ft,jt,Gt])h.atualizar();Pr.definir([t.agrupar],!1),Pr.el.disabled=t.modo==="quadro",Vt.definir([t.ordem[0]?`${t.ordem[0].campo}:${t.ordem[0].decrescente?"d":"a"}`:""],!1);for(let h of Bt.querySelectorAll("[data-modo]"))h.setAttribute("aria-pressed",String(h.getAttribute("data-modo")===t.modo));Jt.title=t.densidade==="compacta"?"Linhas confort\xE1veis":"Linhas compactas",Xt.hidden=t.modo==="quadro",Fi(),Hi(),D?.definirAtivo(Se(t.agrupar)&&t.modo==="tabela"),yo(),ea(de().length),Or(),Vi(),t.modo==="quadro"&&!g&&o.extras&&(g=!0,o.extras().then(h=>{y=h,P||yo()}).catch(()=>{}))}function Fi(){if(Me.hidden=t.modo!=="quadro",Me.hidden)return;let m=t.quadro,h=$o({rotulo:"Colunas do quadro",icone:"mapa",classe:"spro-combo-compacto",busca:!1,opcoes:[{valor:"marcador",rotulo:"Colunas: marcador"},{valor:"responsavel",rotulo:"Colunas: respons\xE1vel"},{valor:"prazo",rotulo:"Colunas: prazo (leitura)"},{valor:"tipo",rotulo:"Colunas: tipo (leitura)"}],valor:[m.colunas],aoMudar:([lo])=>{g=!1,G({quadro:{...m,colunas:lo??"marcador"}})}}),x=d("input",{type:"number",min:"0",max:"99",class:"spro-num",value:String(m.limite),"aria-label":"Limite de cart\xF5es por coluna (0 = sem limite)",title:"Limite de cart\xF5es por coluna (0 = sem limite)",onchange:lo=>G({quadro:{...m,limite:Math.max(0,Math.min(99,Number(lo.target.value)||0))}})}),A=d("input",{type:"checkbox",onchange:lo=>{let{colunasVazias:Jo,...Re}=t.quadro;G({quadro:lo.target.checked?{...Re,colunasVazias:!0}:Re})}});A.checked=m.colunasVazias===!0;let k=d("input",{type:"checkbox",onchange:lo=>G({quadro:{...m,raiasPorResponsavel:lo.target.checked}})});k.checked=m.raiasPorResponsavel;let L=m.larguraColuna??280,_=lo=>{let Jo=Math.max(200,Math.min(500,Math.round(lo)));G({quadro:{...t.quadro,larguraColuna:Jo}})},F=d("span",{class:"spro-largura-val"},`${L}px`),to=d("input",{type:"range",min:"200",max:"500",step:"20",value:String(L),class:"spro-largura-range","aria-label":"Largura das colunas",title:"Ajustar largura das colunas e cart\xF5es",oninput:lo=>{let Jo=Number(lo.target.value)||280;F.textContent=`${Jo}px`,fo.querySelector(".spro-quadro")?.style.setProperty("--spro-col-largura",`${Jo}px`)},onchange:lo=>_(Number(lo.target.value)||280)}),zo=d("div",{class:"spro-largura-ctrl"},d("span",{},"Largura"),d("button",{type:"button",class:"spro-largura-bt","aria-label":"Diminuir largura das colunas",title:"Diminuir largura das colunas",onclick:()=>_(L-20)},"\u2212"),to,d("button",{type:"button",class:"spro-largura-bt","aria-label":"Aumentar largura das colunas",title:"Aumentar largura das colunas",onclick:()=>_(L+20)},"+"),F),pe=!!m.ordemColunas?.length||!!(m.ordemCartoes&&Object.keys(m.ordemCartoes).length)?d("button",{type:"button",class:"spro-link",title:"Voltar \xE0 ordena\xE7\xE3o autom\xE1tica das colunas e cart\xF5es",onclick:()=>{let{ordemColunas:lo,ordemCartoes:Jo,...Re}=t.quadro;G({quadro:Re})}},"Restaurar ordem"):null;Me.replaceChildren(h.el,d("label",{class:"spro-rotulo-inline"},"Limite ",x),zo,d("label",{class:"spro-rotulo-inline"},k," Raias por respons\xE1vel"),...m.colunas==="marcador"?[d("label",{class:"spro-rotulo-inline",title:"Mostra marcadores sem processos, para arrastar cart\xF5es at\xE9 eles"},A," Colunas vazias")]:[],...pe?[pe]:[],d("span",{class:"spro-suave"},m.colunas==="marcador"||m.colunas==="responsavel"?"Arraste cart\xF5es ou cabe\xE7alhos das colunas.":"Arraste os cabe\xE7alhos para reordenar as colunas."))}function Qo(m){if(!no.hidden&&no.getAttribute("data-qual")===m){no.hidden=!0;return}if(no.setAttribute("data-qual",m),no.hidden=!1,m==="colunas"){no.replaceChildren(d("strong",{},"Colunas"),...ee.map(L=>{let _=d("input",{type:"checkbox",disabled:L==="processo"});return _.checked=t.colunas.includes(L),_.addEventListener("change",()=>{let F=_.checked?ee.filter(to=>to===L||t.colunas.includes(to)):t.colunas.filter(to=>to!==L);G({colunas:F})}),d("label",{class:"spro-rotulo-linha"},_,` ${jo[L]}`)}),d("button",{type:"button",class:"spro-link",onclick:()=>G({colunas:re().colunas})},"Restaurar padr\xE3o"));return}let h=d("input",{type:"text",class:"spro-nome",maxlength:"40",placeholder:"Nome da vis\xE3o","aria-label":"Nome da vis\xE3o"}),x=a.find(L=>L.id===n);h.value=x?.nome??"";let A=async(L,_=a)=>{a=L,await o.armazem.gravarVisoes(L,_).catch(()=>Z("N\xE3o foi poss\xEDvel sincronizar as vis\xF5es."))},k=async L=>{let _={...t,nome:h.value.trim()||"Minha vis\xE3o",id:L==="atualizar"?n:""},F=As(a,_,o.novoId);if(!F)return Z("Limite de vis\xF5es salvas atingido.");n=F.visao.id,await A(F.lista),Z(`Vis\xE3o "${F.visao.nome}" salva.`),Qo("visoes"),Qo("visoes")};no.replaceChildren(d("strong",{},"Vis\xF5es salvas"),a.length?d("ul",{class:"spro-lista-visoes"},...a.map(L=>d("li",{},d("button",{type:"button",class:`spro-link${L.id===n?" spro-ativa":""}`,onclick:()=>{n=L.id,I.value=L.busca,G(ji(L))}},L.nome),d("button",{type:"button",class:"spro-aviso-x","aria-label":`Excluir ${L.nome}`,title:"Excluir",onclick:async()=>{await A(Es(a,L.id),a),n===L.id&&(n=""),Qo("visoes"),Qo("visoes")}},"\xD7")))):d("p",{class:"spro-suave"},"Nenhuma vis\xE3o salva ainda."),d("div",{class:"spro-linha-form"},h,d("button",{type:"button",class:"spro-bt",onclick:()=>void k("nova")},"Salvar como nova"),x&&ys(t,x)?d("button",{type:"button",class:"spro-bt",onclick:()=>void k("atualizar")},"Atualizar"):null))}function ji(m){let h=t.quadro.ordemCartoes;return{...m,id:"",quadro:h?{...m.quadro,ordemCartoes:h}:m.quadro}}function Gi(){let m=Hs(Ce(),t.modo==="quadro"?[...ee]:t.colunas,M());o.baixar(Vs(o.hoje()),ws(m),"text/csv;charset=utf-8"),Z(`${m.length-1} processos exportados.`)}function Ui(){let m=e.defaultView?.location,h=m&&/^https?:$/i.test(m.protocol)?`${m.origin}${m.pathname}`:"",x=Fs(e.defaultView?.localStorage),A=js(Ce(),M(),{urlBase:h,recebimentos:x});o.baixar(Us(o.agora()),Gs(A),"text/csv;charset=utf-8"),Z(`${A.length-1} processos exportados.`)}I.addEventListener("input",()=>{let m=I.value;if(o.semDebounce)return G({busca:m});clearTimeout(C),C=setTimeout(()=>G({busca:m}),120)}),I.addEventListener("keydown",m=>{m.key==="Escape"&&(I.value="",G({busca:""}),I.blur())});function la(m){if(P||m.ctrlKey||m.metaKey||m.altKey)return;let h=m.target;if(h&&(/^(input|textarea|select)$/i.test(h.tagName)||h.isContentEditable)||R.hidden)return;let A=m.key;if(b){b=!1,A==="t"?G({modo:"tabela"}):A==="q"&&G({modo:"quadro"});return}let k=Ce().map(_=>_.id),L=c?k.indexOf(c):-1;if(A==="/")m.preventDefault(),I.focus();else if(A==="?")ie.hidden=!ie.hidden;else if(A==="g")b=!0;else if(A==="Escape")i.size&&Xo([...i],!1);else if((A==="j"||A==="k")&&t.modo==="tabela"&&k.length)c=k[Math.max(0,Math.min(k.length-1,L+(A==="j"?1:-1)))],yo(),Ne.mostrar(c);else if(A==="x"&&c)r.find(F=>F.id===c)&&Xo([c],!i.has(c));else if(A==="Enter"&&c){let _=r.find(F=>F.id===c)?.link;_&&e.defaultView?.location.assign(_)}}e.addEventListener("keydown",la);let Bi=Ns(e,m=>{i=m,Or(),yo()}),Xi=o.armazem.aoMudarVisoes(()=>void o.armazem.lerVisoes().then(m=>{a=m}).catch(()=>{})),Lr=new Map;function kr(){if(P||_o>0)return;let m=Yo(e),h=new Map(m.processos.map(A=>[A.id,A])),x=!1;r=r.map(A=>{if(!A.naPaginaAtual)return A;let k=h.get(A.id);if(!k)return A;let L=Oe.get(A.id),_=kt(e,A.id),F=Lr.get(A.id);Lr.set(A.id,_);let to=ca(k);if(L){for(let ue of Object.keys(L))JSON.stringify(k[ue])===JSON.stringify(L[ue])&&delete L[ue];Object.keys(L).length?to={...k,...L}:Oe.delete(A.id)}let zo=JSON.stringify(to)===JSON.stringify(A);return zo&&F===_?A:(x=!0,zo?A:to)}),x&&(Rr(),W())}let Ir,da=e.defaultView?.MutationObserver,Nr=da?new da(()=>{clearTimeout(Ir),Ir=setTimeout(kr,o.semDebounce?0:150)}):null,ua=e.querySelector("#frmProcedimentoControlar")??e.body;Nr&&ua&&Nr.observe(ua,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["aria-pressed","aria-label","onmouseover","src","href","class"]});function Rr(){let m=si(e);S.textContent!==m&&(S.textContent=m)}async function Qi(){if(!o.fonte)return E=!0,pa(!0);p=!0,W();let m=()=>o.fonte?.restaurarAoSair?.();e.defaultView?.addEventListener("pagehide",m);let h=await as(o.inicial,o.fonte,{sinal:O.signal,aoProgresso:x=>{f=x,ea(de().length)},aoSelecao:(x,A,k)=>{Mr.set(Ho(x,A),k)},aoPagina:x=>{r=[...r,...x],W()}});e.defaultView?.removeEventListener("pagehide",m),p=!1,E=h.completo,h.erro&&(v=h.erro),pa(h.completo)}function pa(m){l=lt(l,r.map(h=>h.id),o.agora(),m),o.armazem.gravarIdade(l).catch(()=>{}),W()}async function Ji(){try{let m=await o.armazem.lerEstado();t=m.visao,s=new Set(m.recolhidos),l=cs(m.idade,o.agora()),u=l.visitaAnterior,a=await o.armazem.lerVisoes()}catch{}l=lt(l,r.map(m=>m.id),o.agora(),!1),D&&await D.carregar(),I.value=t.busca,Rr();for(let[m]of r.map(h=>[h.id]))Lr.set(m,kt(e,m));W(),Qi();for(let m of[1200,3500])setTimeout(()=>{Rr(),kr()},m).unref?.()}return{host:R,iniciar:Ji,render:W,estado:()=>({visao:t,todos:r,selecionados:i,completo:E,carregando:p,filtrados:de().length}),definirVisao:m=>{t={...t,...m},I.value=t.busca,W()},fechar(){P=!0,O.abort(),D?.fechar(),clearTimeout(C),clearTimeout(wr),clearTimeout(Ir),Nr?.disconnect(),aa?.disconnect(),T(),e.removeEventListener("keydown",la),Bi(),Xi(),R.remove()},mostrar:m=>{R.hidden=!m},definirTema:m=>{R.setAttribute("data-tema",m?"escuro":"claro"),Q.classList.toggle("spro-escuro",m)},definirNomesCompletos:m=>{Zt=m,W()},definirFiltroExterno:m=>{let h=m.trim();h!==le&&(le=h,W())},sincronizar:kr,registrarSelecaoParaTeste:(m,h,x)=>void Mr.set(Ho(m,h),x)}}function Ai(o){return o.getElementById("divTabelaProcesso")??o.getElementById("divRecebidos")??o.getElementById("divGerados")??o.querySelector(rs)?.parentElement??null}var Ei=`/* Dentro do Shadow DOM: o base.css do sei-comum (tokens) vem antes deste arquivo. */
:host { display: block; all: initial; font-family: var(--spro-fonte); }
:host([hidden]) { display: none; }
.spro-app { --fundo: var(--spro-fundo); display: block; box-sizing: border-box; margin: 4px 0 12px; color: var(--spro-texto); font: 13px/1.4 var(--spro-fonte); }
.spro-app *, .spro-app *::before, .spro-app *::after { box-sizing: border-box; }
.spro-escuro { color-scheme: dark; }
button, input, select { font: inherit; color: inherit; }
a { color: var(--spro-destaque); text-decoration: none; }
a:hover { text-decoration: underline; }
:focus-visible { outline: 2px solid var(--spro-destaque); outline-offset: 1px; }

.spro-barra { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 8px; }
.spro-busca-caixa { flex: 1 1 260px; min-width: 200px; }
.spro-busca { width: 100%; height: 34px; padding: 0 12px; background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio); }
.spro-busca:focus { border-color: var(--spro-destaque); }
.spro-combo-compacto { height: 34px; min-width: 150px; max-width: 220px; }
.spro-faixa .spro-combo-compacto { height: 28px; font-size: 12px; min-width: 130px; }
.spro-sel-campo, .spro-nome, .spro-num { height: 34px; max-width: 190px; padding: 0 8px; background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio); }
.spro-num { width: 64px; }
.spro-nome { max-width: none; flex: 1; }
.spro-bt { display: inline-flex; gap: 6px; align-items: center; height: 34px; padding: 0 10px; cursor: pointer; background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio); }
.spro-bt:hover { background: var(--spro-fundo-2); }
.spro-bt-icone { width: 34px; justify-content: center; padding: 0; font-weight: 600; }
.spro-bt[hidden] { display: none; }
/* Botoes so com icone: o rotulo fica no tooltip (title) e no aria-label. */
.spro-barra .spro-bt span, .spro-seg-b span, .spro-lote .spro-bt span { display: none; }
.spro-barra .spro-bt, .spro-lote .spro-bt { width: 34px; justify-content: center; padding: 0; }
.spro-seg-b { width: 34px; justify-content: center; padding: 0; }
.spro-seg { display: inline-flex; border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio); overflow: hidden; }
.spro-seg-b { display: inline-flex; gap: 6px; align-items: center; height: 32px; padding: 0 10px; cursor: pointer; background: var(--spro-fundo); border: 0; }
.spro-seg-b[aria-pressed="true"] { background: var(--spro-destaque); color: var(--spro-destaque-texto); }
.spro-link { padding: 0; cursor: pointer; background: none; border: 0; color: var(--spro-destaque); }
.spro-link:hover { text-decoration: underline; }
.spro-ativa { font-weight: 700; }

.spro-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
.spro-chip { display: inline-flex; gap: 4px; align-items: center; padding: 2px 4px 2px 10px; background: color-mix(in srgb, var(--spro-destaque) 14%, transparent); border-radius: 99px; }
.spro-chip-neg { background: color-mix(in srgb, var(--spro-perigo) 16%, transparent); }
.spro-chip button, .spro-aviso-x { width: 20px; height: 20px; line-height: 1; cursor: pointer; background: none; border: 0; border-radius: 99px; }
.spro-chip button:hover, .spro-aviso-x:hover { background: color-mix(in srgb, currentColor 16%, transparent); }
.spro-faixa { display: flex; flex-wrap: nowrap; gap: 6px; align-items: center; margin-bottom: 8px; overflow: hidden; }
.spro-rapidos { display: flex; flex: none; flex-wrap: nowrap; gap: 6px; }
.spro-faixa .spro-rapido { flex: none; white-space: nowrap; }
.spro-faixa .spro-combo-compacto { flex: none; }
/* Sem espaco: os filtros rapidos viram so icone (o nome fica na dica). */
/* Os tres primeiros (Meus, Recebidos, Gerados) mantem o rotulo sempre. */
.spro-faixa-c1 .spro-rapido:nth-child(n+4) .spro-rapido-rotulo { display: none; }
.spro-faixa-c1 .spro-rapido:nth-child(n+4) { width: 30px; padding: 0; justify-content: center; }
/* Ainda sem espaco: os seletores encolhem e cortam o texto com reticencias. */
.spro-faixa-c2 .spro-combo-compacto { flex: 0 1 auto; min-width: 74px; }
.spro-faixa-c2 .spro-combo-compacto .spro-combo-texto { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.spro-rapido { height: 26px; padding: 0 10px; cursor: pointer; background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: 99px; font-size: 12px; }
.spro-rapido { display: inline-flex; gap: 5px; align-items: center; }
.spro-rapido-perigo .spro-icone { color: var(--spro-perigo); }
.spro-rapido-aviso .spro-icone { color: var(--spro-aviso); }
.spro-rapido-novo .spro-icone { color: var(--spro-novidade); }
.spro-rapido-on .spro-icone { color: inherit; }
.spro-rapido-on { color: var(--spro-destaque-texto); background: var(--spro-destaque); border-color: var(--spro-destaque); }
.spro-faixa .spro-sel-campo { height: 28px; font-size: 12px; }
.spro-quadro-cfg { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 8px; }
.spro-rotulo-inline { display: inline-flex; gap: 4px; align-items: center; }
.spro-painel, .spro-ajuda-atalhos { display: flex; flex-direction: column; gap: 6px; max-width: 420px; padding: 12px; margin-bottom: 8px; background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio); box-shadow: var(--spro-sombra-2); }
.spro-painel[hidden], .spro-ajuda-atalhos[hidden], .spro-lote[hidden], .spro-quadro-cfg[hidden], .spro-chips[hidden] { display: none; }
.spro-rotulo-linha { display: flex; gap: 6px; align-items: center; }
.spro-linha-form { display: flex; gap: 6px; flex-wrap: wrap; }
.spro-lista-visoes { padding: 0; margin: 0; list-style: none; }
.spro-lista-visoes li { display: flex; gap: 6px; align-items: center; justify-content: space-between; }
kbd { padding: 0 5px; font: 12px var(--spro-mono); background: var(--spro-fundo-3); border: 1px solid var(--spro-borda-forte); border-radius: 4px; }
.spro-status { margin: 4px 2px 8px; color: var(--spro-suave); font-size: 12px; }
.spro-status-alerta { color: var(--spro-aviso); }
.spro-suave { color: var(--spro-suave); }
.spro-lote { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 8px 10px; margin-bottom: 8px; background: var(--spro-fundo); border: 1px solid var(--spro-destaque); border-radius: var(--spro-raio); box-shadow: var(--spro-sombra-2); }
.spro-lote .spro-bt { height: 30px; }

.spro-tabela { background: var(--spro-fundo); border: 1px solid var(--spro-borda); border-radius: var(--spro-raio-g); overflow: hidden; }
.spro-cab, .spro-linha { display: grid; align-items: center; column-gap: 8px; padding: 0 10px; }
.spro-cab { height: 38px; font-weight: 600; background: var(--spro-fundo-2); border-bottom: 1px solid var(--spro-borda); }
.spro-th-b { display: inline-flex; gap: 4px; align-items: center; padding: 0; font-weight: 600; cursor: pointer; background: none; border: 0; }
.spro-seta-ordem { color: var(--spro-destaque); font-size: 11px; }
/* A altura (68vh por padrao) e a rolagem vem de .spro-altura-rolagem (sei-comum/ui/alturaRedimensionavel.css). */
.spro-rolagem { overflow: auto; }
.spro-linha { border-bottom: 1px solid var(--spro-borda); }
.spro-linha:hover { background: var(--spro-fundo-2); }
.spro-sel { background: color-mix(in srgb, var(--spro-destaque) 10%, transparent); }
.spro-foco { box-shadow: inset 3px 0 0 var(--spro-destaque); }
.spro-c { min-width: 0; overflow: hidden; }
.spro-c-marcadores, .spro-c-sinais { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; max-height: 100%; }
/* Marcadores: as p\xEDlulas quebram dentro de .spro-pilulas; o l\xE1pis nunca desce para a linha de baixo. */
.spro-c-marcadores { flex-wrap: nowrap; }
.spro-corta { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.spro-proc { font-weight: 600; white-space: nowrap; }
.spro-novo { font-weight: 800; color: var(--spro-perigo); }
.spro-novo:hover { color: var(--spro-perigo); }
.spro-novo::before { content: ""; display: inline-block; width: 7px; height: 7px; margin-right: 5px; background: var(--spro-perigo); border-radius: 50%; }
.spro-sigilo { flex: none; margin-left: 6px; padding: 0 5px; font-size: 11px; color: var(--spro-perigo); border: 1px solid currentColor; border-radius: 99px; }
.spro-sigilo-ic { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 18px; padding: 0; }
.spro-pilulas { display: flex; flex: 0 1 auto; flex-wrap: wrap; gap: 4px; align-items: center; min-width: 0; }
.spro-marcador { display: inline-flex; gap: 4px; align-items: center; max-width: 100%; box-sizing: border-box; height: 20px; padding: 0 7px; overflow: hidden; font-size: 12px; text-overflow: ellipsis; white-space: nowrap; background: var(--spro-fundo-3); border-radius: 99px; }
.spro-marcador i { flex: none; width: 8px; height: 8px; border-radius: 50%; }
.spro-prazo { display: inline-flex; align-items: center; box-sizing: border-box; height: 20px; padding: 0 7px; font-size: 12px; white-space: nowrap; border-radius: 99px; background: var(--spro-fundo-3); }
.spro-prazo-atrasado { color: #fff; background: var(--spro-perigo); }
.spro-prazo-hoje { color: #fff; background: var(--spro-aviso); }
.spro-prazo-noPrazo { background: color-mix(in srgb, var(--spro-ok) 18%, transparent); }
.spro-prazo-concluido { color: var(--spro-suave); text-decoration: line-through; }
.spro-prio { color: var(--spro-aviso); font-weight: 600; }
.spro-sinal { padding: 0 6px; font-size: 11px; color: var(--spro-suave); border: 1px solid var(--spro-borda-forte); border-radius: 99px; white-space: nowrap; }
.spro-grupo { display: flex; gap: 12px; align-items: center; padding: 0 10px; background: var(--spro-fundo-2); border-bottom: 1px solid var(--spro-borda); }
.spro-tom-perigo > .spro-grupo-b, .spro-tom-perigo .spro-col-titulo { color: var(--spro-perigo); }
.spro-grupo-b { display: inline-flex; gap: 6px; align-items: center; font-weight: 700; cursor: pointer; background: none; border: 0; }
.spro-grupo-seta { display: inline-flex; transition: transform var(--spro-dur); }
.spro-fechado { transform: rotate(-90deg); }
.spro-grupo-n { padding: 0 7px; font-size: 11px; font-weight: 600; color: var(--spro-suave); background: var(--spro-fundo-3); border-radius: 99px; }
.spro-vazio { padding: 32px 16px; text-align: center; color: var(--spro-suave); }
.spro-cb { width: 16px; height: 16px; cursor: pointer; }

.spro-quadro { display: flex; flex-direction: column; gap: 14px; }
.spro-colunas { display: flex; gap: 10px; padding-bottom: 8px; overflow-x: auto; align-items: flex-start; }
.spro-raia-nome { margin-bottom: 6px; font-weight: 700; }
.spro-col { flex: 0 0 var(--spro-col-largura, 280px); width: var(--spro-col-largura, 280px); max-height: 70vh; display: flex; flex-direction: column; background: var(--spro-fundo-2); border: 1px solid var(--spro-borda); border-radius: var(--spro-raio-g); }
.spro-col-topo { display: flex; gap: 6px; align-items: center; padding: 8px 10px; font-weight: 700; border-bottom: 1px solid var(--spro-borda); }
.spro-col-arrastavel { cursor: grab; user-select: none; }
.spro-col-arrastavel:active { cursor: grabbing; }
.spro-col-alca { color: var(--spro-fraco); font-size: 12px; letter-spacing: -2px; line-height: 1; flex: none; }
.spro-col-arrastando { opacity: 0.45; }
.spro-col-alvo { outline: 2px solid var(--spro-destaque); outline-offset: -2px; }
.spro-col-titulo { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.spro-col-n { padding: 0 7px; font-size: 11px; color: var(--spro-suave); background: var(--spro-fundo-3); border-radius: 99px; }
.spro-col-recolher { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 22px; height: 22px; padding: 0; font-size: 14px; font-weight: 700; line-height: 1; color: var(--spro-suave); cursor: pointer; background: none; border: 1px solid transparent; border-radius: var(--spro-raio-p); }
.spro-col-recolher:hover { color: var(--spro-texto); background: var(--spro-fundo-3); border-color: var(--spro-borda-forte); }
.spro-col-recolhida .spro-col-topo { border-bottom: 0; }
.spro-col-recolhida .spro-col-corpo { display: none; }
.spro-excedeu { color: #fff; background: var(--spro-perigo); }
.spro-col-cheia { border-color: var(--spro-perigo); }
.spro-col-trava { color: var(--spro-fraco); display: inline-flex; }
.spro-col-corpo { display: flex; flex-direction: column; gap: 8px; padding: 8px; overflow-y: auto; min-height: 60px; }
.spro-col-vazia { padding: 18px 0; text-align: center; color: var(--spro-fraco); font-size: 12px; border: 1px dashed var(--spro-borda-forte); border-radius: var(--spro-raio); }
.spro-alvo { outline: 2px dashed var(--spro-destaque); outline-offset: -2px; }
.spro-cartao { display: flex; flex-direction: column; gap: 6px; padding: 8px 10px; cursor: grab; background: var(--spro-fundo); border: 1px solid var(--spro-borda); border-radius: var(--spro-raio); box-shadow: var(--spro-sombra-1); }
.spro-cartao:hover { border-color: var(--spro-borda-forte); box-shadow: var(--spro-sombra-2); }
.spro-arrastando { opacity: 0.45; }
.spro-cartao-antes { box-shadow: 0 -3px 0 0 var(--spro-destaque), var(--spro-sombra-1); }
.spro-cartao-depois { box-shadow: 0 3px 0 0 var(--spro-destaque), var(--spro-sombra-1); }
.spro-cartao-topo { display: flex; gap: 6px; align-items: center; }
.spro-cartao-tipo { font-size: 12px; color: var(--spro-suave); }
.spro-cartao-espec { padding: 5px 8px; font-size: 12px; line-height: 1.35; background: rgba(34, 197, 94, 0.14); border: 1px solid rgba(34, 197, 94, 0.28); border-radius: 8px; word-break: break-word; }
.spro-escuro .spro-cartao-espec { background: rgba(34, 197, 94, 0.16); border-color: rgba(74, 222, 128, 0.28); }
.spro-cartao-anotacao { display: flex; flex-direction: column; gap: 3px; padding: 6px 8px; font-size: 12px; line-height: 1.4; background: rgba(250, 204, 21, 0.2); border: 1px solid rgba(234, 179, 8, 0.35); border-radius: 8px; word-break: break-word; }
.spro-cartao-anotacao-editavel { cursor: pointer; transition: border-color var(--spro-dur), background-color var(--spro-dur); }
.spro-cartao-anotacao-editavel:hover { background: rgba(250, 204, 21, 0.28); border-color: rgba(202, 138, 4, 0.55); }
.spro-escuro .spro-cartao-anotacao { background: rgba(250, 204, 21, 0.16); border-color: rgba(250, 204, 21, 0.3); }
.spro-escuro .spro-cartao-anotacao-editavel:hover { background: rgba(250, 204, 21, 0.24); border-color: rgba(250, 204, 21, 0.55); }
.spro-cartao-anotacao-prio { border-color: rgba(234, 179, 8, 0.65); }
.spro-anot-linha { min-height: 1.2em; }
.spro-anot-tarefa { display: flex; gap: 6px; align-items: flex-start; }
.spro-anot-check { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 15px; height: 15px; margin-top: 1px; padding: 0; font: 700 11px/1 system-ui; color: #fff; cursor: pointer; background: rgba(255, 255, 255, 0.55); border: 1.6px solid rgba(75, 85, 99, 0.8); border-radius: 3px; }
.spro-anot-check:hover { border-color: var(--spro-texto); }
.spro-anot-check-on { background: #4b5563; border-color: #4b5563; }
.spro-escuro .spro-anot-check { background: rgba(255, 255, 255, 0.08); border-color: rgba(209, 213, 219, 0.7); }
.spro-escuro .spro-anot-check-on { background: #9ca3af; border-color: #9ca3af; color: #111827; }
.spro-anot-txt { flex: 1; min-width: 0; }
.spro-anot-feita .spro-anot-txt { text-decoration: line-through; opacity: 0.72; }
.spro-cartao-sinais { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; padding-top: 2px; }
.spro-cartao-excl, .spro-cartao-marc-ic { display: inline-flex; align-items: center; justify-content: center; line-height: 0; cursor: default; }
.spro-cartao-rodape { display: flex; gap: 6px; align-items: center; justify-content: space-between; }
.spro-cartao-acoes { display: inline-flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.spro-anot-vazia { padding: 1px 8px; font-size: 12px; color: var(--spro-fraco); cursor: pointer; background: none; border: 1px dashed var(--spro-borda-forte); border-radius: 99px; opacity: 0; }
.spro-cartao:hover .spro-anot-vazia, .spro-anot-vazia:focus-visible { opacity: 1; }
.spro-anot-vazia:hover { color: var(--spro-texto); border-color: var(--spro-destaque); }
.spro-avatar { display: inline-grid; place-items: center; width: 24px; height: 24px; font-size: 10px; font-weight: 700; color: var(--spro-destaque-texto); background: var(--spro-destaque); border-radius: 50%; }
.spro-largura-ctrl { display: inline-flex; gap: 4px; align-items: center; }
.spro-largura-bt { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; padding: 0; font-weight: 700; cursor: pointer; background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio-p); }
.spro-largura-bt:hover { background: var(--spro-fundo-2); }
.spro-largura-range { width: 84px; accent-color: var(--spro-destaque); cursor: pointer; }
.spro-largura-val { min-width: 38px; font-size: 11px; color: var(--spro-suave); text-align: right; }

.spro-avisos { position: fixed; right: 16px; bottom: 16px; z-index: 2147483000; display: flex; flex-direction: column; gap: 8px; }
.spro-aviso { display: flex; gap: 10px; align-items: center; max-width: 420px; padding: 10px 12px; color: var(--spro-texto); background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio); box-shadow: var(--spro-sombra-3); }
@media (max-width: 760px) { .spro-seg-b span, .spro-bt span { display: none; } .spro-col { flex-basis: min(var(--spro-col-largura, 280px), 85vw); width: min(var(--spro-col-largura, 280px), 85vw); } }
@media (prefers-reduced-motion: reduce) { .spro-grupo-seta { transition: none; } }

/* ---- Icones dos outros modulos, edicao inline ---- */
.spro-icones { display: inline-flex; gap: 2px; align-items: center; margin-right: 6px; vertical-align: middle; }
.spro-icones > * { box-sizing: border-box; flex: 0 0 22px; width: 22px; min-width: 0; max-width: 22px; height: 24px; padding: 0 !important; margin: 0 !important; }
.spro-slot { display: inline-block; }
.spro-acomp { align-items: center; justify-content: center; }
.spro-icones button { display: inline-flex; align-items: center; justify-content: center; padding: 2px; cursor: pointer; background: none; border: 0; border-radius: 6px; color: var(--spro-suave); position: relative; }
.spro-icones button:hover { background: var(--spro-fundo-3); }
.spro-icones .spro-fav-estrela[aria-pressed="true"] { color: var(--spro-estrela); }
.spro-acomp { display: inline-flex; color: var(--spro-destaque); }
.spro-urgente { flex: none; margin-left: 6px; padding: 0 6px; font-size: 11px; font-weight: 700; color: #fff; background: var(--spro-perigo); border-radius: 99px; }
.spro-linha-urgente { box-shadow: inset 3px 0 0 var(--spro-perigo); }
.spro-c-processo { display: flex; align-items: center; min-width: 0; }
.spro-c-processo .spro-proc { flex: none; }
.spro-editavel { position: relative; display: flex; align-items: center; gap: 4px; }
.spro-lapis { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 22px; height: 22px; padding: 0; cursor: pointer; color: var(--spro-suave); background: none; border: 0; border-radius: 6px; opacity: 0; transition: opacity var(--spro-dur); }
.spro-linha:hover .spro-lapis, .spro-lapis:focus-visible, .spro-edicao .spro-lapis { opacity: 1; }
.spro-lapis:hover { color: var(--spro-destaque); background: var(--spro-fundo-3); }
.spro-lapis-ok { color: var(--spro-ok); }
.spro-lapis-fixo { cursor: default; pointer-events: none; }
.spro-edicao { display: flex; flex: 1; gap: 2px; align-items: center; min-width: 0; }
.spro-espec-input { flex: 1; min-width: 0; height: 28px; padding: 0 8px; background: var(--spro-fundo); border: 1px solid var(--spro-destaque); border-radius: var(--spro-raio-p); }
.spro-prazo-b { display: inline-flex; padding: 0; cursor: pointer; background: none; border: 0; text-align: left; }
.spro-prazo-vazio { padding: 1px 8px; font-size: 12px; color: var(--spro-fraco); border: 1px dashed var(--spro-borda-forte); border-radius: 99px; opacity: 0; }
.spro-linha:hover .spro-prazo-vazio, .spro-cartao:hover .spro-prazo-vazio, .spro-prazo-b:focus-visible .spro-prazo-vazio { opacity: 1; }
.spro-prazo-b:hover .spro-prazo, .spro-prazo-b:hover .spro-prazo-vazio { outline: 2px solid color-mix(in srgb, var(--spro-destaque) 40%, transparent); }
.spro-corta { flex: 1; min-width: 0; }

/* ---- Modais de edicao (responsavel, anotacao, marcadores) ---- */
.spro-form { display: flex; flex-direction: column; gap: 12px; min-width: min(420px, 80vw); }
.spro-campo-rotulo { display: flex; flex-direction: column; gap: 6px; font-weight: 600; }
.spro-area { width: 100%; min-height: 120px; padding: 8px 10px; resize: vertical; font: inherit; }
.spro-contador { margin-left: auto; font-size: 12px; }
.spro-estender { padding: 8px 10px; background: var(--spro-fundo-2); border-radius: var(--spro-raio); }
.spro-dialogo-sub { display: block; margin-top: 2px; font-size: 12px; font-weight: 400; color: var(--spro-suave); }
.spro-marcadores-lista { display: flex; flex-direction: column; gap: 8px; }
.spro-marcador-linha { display: grid; grid-template-columns: minmax(120px, 190px) 1fr auto; gap: 8px; align-items: center; }
.spro-vazio-edicao { opacity: 0; font-size: 11px; }
.spro-linha:hover .spro-vazio-edicao { opacity: 1; }

/* ---- Origem do processo e abrir em nova guia ---- */
.spro-origem { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 22px; height: 24px; margin-right: 4px; color: var(--spro-suave); }
.spro-origem-recebidos { color: var(--spro-destaque); }
.spro-origem-gerados { color: var(--spro-ok); }

/* ---- Anotacao em post-it com lista de tarefas ---- */
.spro-dialogo-largo { width: min(640px, 94vw); }
.spro-dialogo-largo .spro-form { min-width: 0; }
.spro-pi { position: relative; display: flex; flex-direction: column; border-radius: 3px; background: linear-gradient(rgb(249, 239, 175), rgb(247, 233, 141)); box-shadow: rgb(0 0 0 / 14%) 0 4px 8px; transition: background 300ms linear; }
.spro-pi-prio { background: linear-gradient(rgb(253, 221, 221), rgb(250, 194, 195)); }
.spro-pi-prio::after { content: "!"; position: absolute; top: 6px; right: 20px; font: 700 54px/1 var(--spro-fonte); color: #e46f642d; pointer-events: none; }
.spro-pi-editor { min-height: 170px; max-height: 46vh; padding: 20px 34px 16px; overflow-y: auto; outline: none; font-size: 14.5px; line-height: 1.55; color: rgb(97, 97, 97); word-break: break-word; white-space: pre-wrap; }
.spro-pi-linha { position: relative; min-height: 1.55em; }
.spro-pi-linha[data-tarefa] { padding-left: 30px; }
.spro-pi-linha[data-tarefa]::before { content: ""; position: absolute; left: 2px; top: 0.28em; width: 16px; height: 16px; box-sizing: border-box; cursor: pointer; border: 1.8px solid rgb(120, 110, 60); border-radius: 4px; background: rgb(255 255 255 / 55%); }
.spro-pi-linha[data-tarefa="x"] { text-decoration: line-through; opacity: 0.8; }
.spro-pi-linha[data-tarefa="x"]::before { content: "\\2713"; text-align: center; font: 700 13px/13px system-ui; color: #fff; background: #4a8f5a; border-color: #4a8f5a; }
.spro-pi-barra { display: flex; gap: 4px; align-items: center; padding: 6px 12px 10px 28px; }
.spro-pi-bt { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; padding: 0; cursor: pointer; color: #4285f4; background: none; border: 0; border-radius: 6px; }
.spro-pi-bt:hover { background: rgb(0 0 0 / 7%); }
.spro-pi-bt[aria-pressed="true"] { color: #e46e64; background: rgb(228 110 100 / 14%); }
.spro-pi-contador { margin-left: auto; font-size: 11px; color: #666; }
.spro-pi-estouro { color: var(--spro-perigo); font-weight: 700; }
.spro-escuro .spro-pi-editor { color: #4b4b4b; }

/* ---- Consulta do andamento (agrupar por data de recebimento, envio, autuacao e unidade de envio) ---- */
.spro-andamento { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin: 0 0 8px; padding: 6px 10px; font-size: 12px; color: var(--spro-suave); background: var(--spro-fundo-2); border: 1px solid var(--spro-borda); border-radius: var(--spro-raio); }
.spro-andamento[hidden] { display: none; }
.spro-andamento progress { flex: 1 1 120px; max-width: 260px; height: 8px; accent-color: var(--spro-destaque); }
.spro-andamento .spro-link { display: inline-flex; gap: 4px; align-items: center; }
.spro-confirma-andamento p { margin: 0 0 10px; line-height: 1.45; }
.spro-confirma-andamento ul { margin: 0 0 10px 18px; padding: 0; }
.spro-confirma-andamento .spro-dialogo-rodape { margin-top: 14px; }
`;var yi=`/* Botoes "Abrir em nova aba" e "Copiar numero do processo" ao lado do numero (acoesNumeroProcesso.ts). */
.spro-nova-guia,
.spro-copiar-num {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  cursor: pointer;
  color: var(--spro-suave);
  background: none;
  border: 0;
  border-radius: 6px;
  opacity: 0;
  transition: opacity var(--spro-dur);
}
.spro-nova-guia {
  margin-left: 4px;
}
.spro-copiar-num {
  margin-left: 2px;
}
.spro-acao-num-compacta {
  width: 20px;
  height: 20px;
}
.spro-linha:hover .spro-nova-guia,
.spro-linha:hover .spro-copiar-num,
.spro-lista-item:hover .spro-nova-guia,
.spro-lista-item:hover .spro-copiar-num,
.spro-lista-item:focus-within .spro-nova-guia,
.spro-lista-item:focus-within .spro-copiar-num,
.fav-item:hover .spro-nova-guia,
.fav-item:hover .spro-copiar-num,
.fav-item:focus-within .spro-nova-guia,
.fav-item:focus-within .spro-copiar-num,
.spro-nova-guia:focus-visible,
.spro-copiar-num:focus-visible,
.spro-copiar-num.spro-copiado {
  opacity: 1;
}
@media (hover: none) {
  .spro-nova-guia,
  .spro-copiar-num {
    opacity: 1;
  }
}
.spro-nova-guia:hover,
.spro-copiar-num:hover {
  color: var(--spro-destaque);
  background: var(--spro-fundo-3);
  text-decoration: none;
}
.spro-nova-guia:focus-visible,
.spro-copiar-num:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
.spro-copiar-num.spro-copiado {
  color: var(--spro-ok);
}
.spro-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
`;var Pi=`/* Altura limitada com rolagem interna e a alca que a redimensiona (alturaRedimensionavel.ts). Usa os tokens de base.css. */
.spro-altura-rolagem {
  max-height: var(--spro-altura-max, 480px);
  overflow: auto;
}
/* Tabela dentro da area: o cabecalho acompanha a rolagem. */
.spro-altura-rolagem > table > thead th {
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--spro-fundo);
  box-shadow: inset 0 -1px 0 var(--spro-borda);
}
.spro-altura-alca {
  position: relative;
  box-sizing: border-box;
  height: 14px;
  cursor: ns-resize;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  background: var(--spro-fundo-2);
  border-top: 1px solid var(--spro-borda);
  outline: none;
}
.spro-altura-alca::before {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 44px;
  height: 4px;
  content: "";
  background: var(--spro-borda-forte);
  border-radius: 2px;
  transform: translate(-50%, -50%);
  transition: background var(--spro-dur), width var(--spro-dur);
}
.spro-altura-alca[data-altura="auto"]::before {
  width: 28px;
}
.spro-altura-alca:hover::before,
.spro-altura-alca.spro-altura-arrastando::before {
  background: var(--spro-destaque);
}
.spro-altura-alca:focus-visible {
  box-shadow: inset var(--spro-anel);
}
.spro-altura-alca:focus-visible::before {
  background: var(--spro-destaque);
}
@media (pointer: coarse) {
  .spro-altura-alca {
    height: 22px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .spro-altura-alca::before {
    transition: none;
  }
}
`;var Si=`/* Na p\xE1gina do SEI (fora do Shadow DOM): o bot\xE3o alternador e o espa\xE7o da grade. */
/* Mesmo tamanho, margem e cor dos botoes vizinhos da barra de titulo (seta de recolher e ordenar os paineis). */
.spro-grade-botao { display: inline-flex; flex: none; align-items: center; justify-content: center; margin-left: 4px; padding: 2px; line-height: 0; color: inherit; vertical-align: middle; position: relative; top: -3px; cursor: pointer; background: none; border: 0; border-radius: 6px; }
.spro-grade-botao:hover { background: color-mix(in srgb, currentColor 14%, transparent); }
.spro-grade-botao[aria-pressed="true"] { background: color-mix(in srgb, currentColor 9%, transparent); }
.spro-grade-botao:focus-visible { outline: 2px solid #1f5fbf; outline-offset: 1px; }
/* Com a grade ativa a barra de acoes sobe um pouco e ganha respiro antes da barra de ferramentas da grade. */
html[data-spro-grade] #collapseControle { margin-top: -6px; margin-bottom: 22px; }
#spro-grade { display: block; width: 100%; flex: 0 0 100%; }
#spro-grade[hidden], #spro-grade[data-spro-recolhido] { display: none !important; }

/* A seta de recolher (do legado) e os outros botoes da barra de titulo ficam na mesma linha de centro. */
#divInfraBarraLocalizacao:has(.spro-grade-botao) .spro-fav-recolher { vertical-align: middle; position: relative; top: -3px; }
`;var Wd="gradecontrole",wi="data-spro-pesquisa-rapida";function Yd(){return new URL(location.href).searchParams.get("acao")==="procedimento_controlar"}var se=()=>{let o=va(document);return o?o==="escuro":!!document.body?.classList.contains("dark-mode")||ba(localStorage)},Er=null,Do=!1,X=null,Mo=null,ne=null,Di=0,zt=!1,Ar=null,Mi=null,Bo=null,qt=document.readyState!=="loading";function Zd(){return Ai(document)}function To(o){Mo?.pronta(),X?.mostrar(!1),Ye(document),o&&o!=="usuario"&&console.warn("[SEI Pro] Grade do controle indispon\xEDvel, usando a vis\xE3o nativa:",o)}function yr(){if(X||!Do)return;let o=new Ge(location.href,()=>be(document,location.href)),e=Wr(be(document,location.href)),r=e.unidade.id,t=Ss({local:$r(chrome.storage.local,"local"),sync:$r(chrome.storage.sync,"sync")},String(r),e.usuario.login);if(["hdnRecebidosPaginaAtual","hdnGeradosPaginaAtual","hdnDetalhadoPaginaAtual"].some(c=>document.getElementById(c)?.value&&document.getElementById(c).value!=="0")&&!sessionStorage.getItem("spro_grade_reset")){try{sessionStorage.setItem("spro_grade_reset","1")}catch{}it(o.http,be(document,location.href)).restaurar().then(()=>location.reload()).catch(()=>To("pagina intermediaria"));return}try{sessionStorage.removeItem("spro_grade_reset")}catch{}let n=Yo(document);if(!n.processos.length&&!n.totais.recebidos&&!n.totais.gerados)return Mo?.pronta(),To("caixa vazia");let s=Zd();if(!s)return To("sem ponto de encaixe");let i=n.processos.filter(c=>!c.sigiloso&&c.naPaginaAtual).slice(0,6).map(c=>c.protocolo);X=xi({doc:document,inicial:n,agora:()=>Date.now(),hoje:()=>Ko(),eu:e.usuario.login||void 0,armazem:t,fonte:it(o.http,be(document,location.href),n.visao),mover:{marcador:async(c,l)=>void await on(o,c,l,{aplicar:!0}),atribuir:async(c,l)=>void await Za(o,c,l,{aplicar:!0})},acoes:()=>Nn(document),css:`${Ea}
${yi}
${Pi}
${Ei}`,escuro:se(),baixar:(c,l,u)=>Sa(c,l,u),novoId:()=>Aa(),extras:i.length?async()=>{let c=async f=>{let p;for(let E of i)try{return await ja(o,f,E)}catch(v){p=v}return console.warn(`[SEI Pro] Grade: nao foi possivel ler a lista de ${f}`,p instanceof Error?p.message:p),[]},[l,u]=await Promise.all([c("marcadores"),c("usuarios")]);return{marcadores:l.map(f=>f.nome),responsaveis:u.map(f=>{let[p,...E]=f.nome.split(" - ");return{sigla:p.trim(),nome:E.join(" - ").trim()||p.trim()}})}}:void 0,aoVoltarNativa:()=>we(),enviarAcao:(c,l)=>Ln(document,c,l),editarEspecificacao:async(c,l)=>void await Ba(o,c,{especificacao:l},{aplicar:!0}),abrirPrazo:c=>{document.documentElement.setAttribute("data-spro-prazos-alvo",c),document.dispatchEvent(new CustomEvent("spro-prazos-abrir"))},anotar:async(c,l)=>void await Ya(o,c,l,{aplicar:!0}),consultarAndamento:(c,l)=>Sn(o,c,{sigla:e.unidade.sigla,nome:e.unidade.nome},l),consultarDatasMarcadores:(c,l)=>ts(o,c,l)}),X.definirNomesCompletos(zt),ou(X),Mi?.(),Mi=xa(document,()=>X?.definirTema(se())),s.before(X.host),Rn(document,X.host),eu(),X.iniciar().then(()=>{Mo?.pronta(),Fo(document)&&tt(document)}).catch(c=>To(String(c)))}function ou(o){Bo?.disconnect();let e=()=>o.definirFiltroExterno(document.documentElement.getAttribute(wi)??"");e(),Bo=new window.MutationObserver(e),Bo.observe(document.documentElement,{attributes:!0,attributeFilter:[wi]})}function eu(){Ar?.disconnect();let o=window.MutationObserver,e=!1;Ar=new o(()=>{e||(e=!0,setTimeout(()=>{if(e=!1,!(!X||!Do||X.host.isConnected&&!!X.host.shadowRoot&&document.querySelectorAll("#spro-grade").length===1||Di>=6)){Di+=1,X.fechar(),X=null,Bo?.disconnect(),Bo=null;for(let t of document.querySelectorAll("#spro-grade"))t.remove();(Fo(document)||Do)&&yr()}},150))}),Ar.observe(document.body??document.documentElement,{childList:!0,subtree:!0})}function we(){Er&&(Fo(document)?(Do=!1,Ke(localStorage,!1),X?.mostrar(!1),Ye(document)):(Do=!0,Ke(localStorage,!0),We(document,se()),X&&X.host.isConnected&&X.host.shadowRoot?(X.mostrar(!0),tt(document)):(X&&(X.fechar(),X=null),Mo=Ze(To),Mo.iniciarContagem(),yr())),ne?.(),ne=er(document,()=>Fo(document),we))}function ru(o){o!==Er&&(Er=o,o?(qt&&(ne??=er(document,()=>Fo(document),we)),Do&&(We(document,se()),Mo??=Ze(To),qt&&(Mo.iniciarContagem(),yr()))):(Do=!1,Ke(localStorage,!1),ne?.(),ne=null,Ar?.disconnect(),Bo?.disconnect(),Bo=null,X?.fechar(),X=null,Mo?.pronta(),Ye(document)))}function tu(){if(!Yd())return;let o=document.createElement("style");o.textContent=Si,Je(document,o),Fn(localStorage)&&(Do=!0,We(document,se()),Mo=Ze(To)),Un(document,we),qn(document,se);let e=()=>{qt=!0,Do&&(Mo?.iniciarContagem(),yr()),Er&&(ne??=er(document,()=>Fo(document),we))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e();let r=a=>{zt=ha(a,"nomesusuarios"),X?.definirNomesCompletos(zt),ru(ga(a,Wd))},t=!1;chrome.storage.onChanged.addListener((a,n)=>{n!=="sync"||!("dataValues"in a)||(t=!0,r(a.dataValues.newValue))}),chrome.storage.sync.get("dataValues").then(a=>{t||r(a.dataValues)}).catch(()=>{Do&&To("sem prefer\xEAncias")})}Vn(document,window).then(o=>{o||tu()});})();
