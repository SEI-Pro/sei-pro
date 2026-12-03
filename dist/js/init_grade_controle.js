/* GERADO por grade-controle/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{function Hi(o){let e={};for(let[r,t]of Object.entries(o)){let a={};t&&"newValue"in t&&(a.novo=t.newValue),t&&"oldValue"in t&&(a.antigo=t.oldValue),e[r]=a}return e}function Rr(o,e){return{obter:async(r=null)=>await o.get(r),gravar:async r=>{await o.set(r)},remover:async r=>{await o.remove(r)},chaves:typeof o.getKeys=="function"?async()=>await o.getKeys():void 0,aoMudar(r){let t=(a,n)=>{n===e&&r(Hi(a))};try{chrome.storage.onChanged.addListener(t)}catch{}return()=>{try{chrome.storage.onChanged.removeListener(t)}catch{}}}}}var la=o=>String(o).padStart(2,"0");function Ko(o=new Date){return`${o.getFullYear()}-${la(o.getMonth()+1)}-${la(o.getDate())}`}function Re(o){let e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o);if(!e)throw new Error(`Data inv\xE1lida: ${o}`);return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]),12)}function qo(o,e){return Math.round((Re(e).getTime()-Re(o).getTime())/864e5)}function xo(o){let[e,r,t]=o.split("-");return`${t}/${r}/${e}`}function da(o,e){let r=o;if(typeof o=="string"){if(!o.trim())return;try{r=JSON.parse(o)}catch{return}}return!Array.isArray(r)||r.length===0?void 0:r.map(a=>a?.configGeral).find(Array.isArray)?.find(a=>a?.name===e)?.value}function ua(o,e){let r=da(o,e);return!(r===!1||r===0||r==="")}function pa(o,e){let r=da(o,e);return r===!0||r===1||r==="1"}function ma(o){try{return!!o.getItem("darkModePro")}catch{return!1}}function fa(o){let e=o.documentElement?.getAttribute("data-spro-tema");return e==="claro"||e==="escuro"?e:null}function ga(o,e){let r=o.defaultView?.MutationObserver??globalThis.MutationObserver;if(typeof r!="function"||!o.documentElement)return()=>{};let t=new r(e);return t.observe(o.documentElement,{attributes:!0,attributeFilter:["data-spro-tema"]}),()=>t.disconnect()}function ha(o=crypto){if(typeof o.randomUUID=="function")return o.randomUUID();let e=o.getRandomValues(new Uint8Array(16));e[6]=(e[6]??0)&15|64,e[8]=(e[8]??0)&63|128;let r=[...e].map(t=>t.toString(16).padStart(2,"0")).join("");return`${r.slice(0,8)}-${r.slice(8,12)}-${r.slice(12,16)}-${r.slice(16,20)}-${r.slice(20)}`}var ba=`/*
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
  --spro-fraco: #8b939c;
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
`;function d(o,e={},...r){let t=document.createElement(o);for(let[a,n]of Object.entries(e))n===void 0||n===!1||(typeof n=="function"?t.addEventListener(a.replace(/^on/,""),n):n===!0?t.setAttribute(a,""):a==="class"?t.className=n:a==="value"&&o==="textarea"?t.value=n:t.setAttribute(a,n));for(let a of r)a!=null&&a!==!1&&t.append(a);return t}var Ao={fill:"currentColor",stroke:"none"},va="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",xa={estrela:[["path",{d:va}]],estrelaCheia:[["path",{d:va,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...Ao}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...Ao}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...Ao}],["circle",{cx:"12",cy:"12",r:"1.4",...Ao}],["circle",{cx:"19",cy:"12",r:"1.4",...Ao}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...Ao}],["circle",{cx:"15",cy:"6",r:"1.3",...Ao}],["circle",{cx:"9",cy:"12",r:"1.3",...Ao}],["circle",{cx:"15",cy:"12",r:"1.3",...Ao}],["circle",{cx:"9",cy:"18",r:"1.3",...Ao}],["circle",{cx:"15",cy:"18",r:"1.3",...Ao}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},Yd=Object.keys(xa);function q(o,e=18,r=document){let t="http://www.w3.org/2000/svg",a=r.createElementNS(t,"svg"),n={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[s,i]of Object.entries(n))a.setAttribute(s,i);for(let[s,i]of xa[o]){let c=r.createElementNS(t,s);for(let[l,u]of Object.entries(i))c.setAttribute(l,u);a.append(c)}return a}function Aa(o,e,r,t=1e4){let a=URL.createObjectURL(new Blob([e],{type:r})),n=d("a",{href:a,download:o});document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(a),t).unref?.()}var R=class extends Error{codigo;detalhe;constructor(e,r,t){super(r),this.name="ErroSei",this.codigo=e,this.detalhe=t}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function Io(o){if(o instanceof R)return o;if(o instanceof DOMException&&o.name==="AbortError")return new R("CANCELADO","Opera\xE7\xE3o cancelada.");let e=o instanceof Error?o.message:String(o);return new R("SEI_REDE",`Falha ao falar com o SEI: ${e}`)}var Fi={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function j(o){return o.includes("&")?o.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(e,r)=>{let t=r[0]==="#"?r[1]==="x"||r[1]==="X"?parseInt(r.slice(2),16):parseInt(r.slice(1),10):Fi[r];return t===void 0||Number.isNaN(t)?e:String.fromCodePoint(t)}):o}var ya={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var Ea=null;function Te(o){return Ea?Ea(o):new DOMParser().parseFromString(o,"text/html")}function H(o){return(o?.textContent??"").replace(/\s+/g," ").trim()}var ji={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function Tr(o,e){let r=o[e],t="";for(e+=1;e<o.length;){let a=o[e];if(a==="\\"){let n=o[e+1];if(n==="u"&&/^[0-9a-fA-F]{4}$/.test(o.slice(e+2,e+6))){t+=String.fromCharCode(parseInt(o.slice(e+2,e+6),16)),e+=6;continue}t+=ji[n]??n,e+=2;continue}if(a===r)return[t,e+1];t+=a,e+=1}return[t,e]}function $e(o,e){let r=[],t=e;for(;t<o.length;){let a=o[t];if(a===")")return[r,t+1];if(a===","||/\s/.test(a)){t+=1;continue}if(a==='"'||a==="'"){let[i,c]=Tr(o,t);r.push(i),t=c;continue}let n=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(o.slice(t,t+32));if(n){let i=n[1];r.push(i==="null"?null:i==="true"?!0:i==="false"?!1:Number(i)),t+=i.length;continue}let s=0;for(;t<o.length;){let i=o[t];if(i==="(")s+=1;else if(i===")"){if(s===0)break;s-=1}else if(i===","&&s===0)break;t+=1}r.push(null)}return[r,t]}function go(o,e){let r=[],t=new RegExp(`\\b${e}\\(`,"g");for(let a of o.matchAll(t)){let[n]=$e(o,a.index+a[0].length);r.push(n)}return r}function V(o){return typeof o=="string"?j(o):o==null?"":String(o)}var Gi=/controlador(?:_ajax)?\.php\?acao=[^"'\s<>\\]*?infra_hash=[0-9a-f]{64,192}/g;function ko(o){let e=new Set;for(let r of o.replace(/&amp;/g,"&").matchAll(Gi))e.add(r[0]);return[...e]}function Z(o){let e=o.indexOf("?");return new URLSearchParams(e>=0?o.slice(e+1):"")}function so(o,e,r={}){let t=Array.isArray(o)?o:ko(o);for(let a of t){let n=Z(a),s=n.get("acao")??"";if(!(typeof e=="string"?s!==e:!e.test(s))&&Object.entries(r).every(([i,c])=>n.get(i)===c))return a}return null}function Pa(o,e){let r=[...o.doc.querySelectorAll("#infraMenu a[href], #main-menu a[href], .infraMenu a[href]")].map(s=>s.getAttribute("href")??"").join(`
`),t=ko(r).filter(s=>Z(s).get("acao")===e),n=(t.length?t:ko(o.html).filter(s=>Z(s).get("acao")===e)).sort((s,i)=>[...Z(s).keys()].length-[...Z(i).keys()].length)[0];if(!n)throw new R("SEI_ACAO_INDISPONIVEL",`O menu do SEI n\xE3o oferece "${e}" para este usu\xE1rio.`);return n}function Ui(o){let e=new Map;for(let r of o.matchAll(/Nos\[(\d+)\]\s*=\s*new\s+infraArvoreNo\(/g)){let[t]=$e(o,r.index+r[0].length);e.set(Number(r[1]),{indice:Number(r[1]),args:t,props:{}})}for(let r of o.matchAll(/Nos\[(\d+)\]\.(\w+)\s*=\s*(['"])/g)){let t=e.get(Number(r[1]));if(!t)continue;let[a]=Tr(o,r.index+r[0].length-1);t.props[r[2]]=a}return[...e.values()].sort((r,t)=>r.indice-t.indice)}function Bi(o){let e=[];for(let r of o.matchAll(/new\s+infraArvoreAcao\(/g)){let[t]=$e(o,r.index+r[0].length);e.push({tipo:V(t[0]),idPai:V(t[2]),href:V(t[3]),titulo:V(t[5]),icone:V(t[6]),extra:t[8]==null?void 0:V(t[8])})}return e}function Sa(o,e){let r=o.find(s=>s.tipo==="NIVEL_ACESSO"&&s.idPai===e);if(!r)return{nivel:"publico"};let[t,...a]=r.titulo.split(`
`);return{nivel:/sigilos/i.test(t)||/sigiloso/.test(r.icone)?"sigiloso":"restrito",hipotese:a.join(" ").trim()||void 0}}function wa(o){return[...new Set([...o.matchAll(/<img[^>]*\btitle="([^"]+)"/g)].map(e=>V(e[1])))]}function Da(o){return[...new Set([...o.matchAll(/onclick=\\?"([A-Za-z_]\w*)\(/g)].map(e=>e[1]))]}var Qi=/\s*\(\d{5,}\)\s*$/;function Xi(o,e){return o.filter(r=>r.args[0]==="DOCUMENTO").map(r=>{let t=V(r.args[1]),a=V(r.args[5]),n=V(r.args[7]),s=(r.props.src??"").replace(/&amp;/g,"&"),i=e.find(m=>m.tipo==="ASSINATURA"&&m.idPai===t),{nivel:c,hipotese:l}=Sa(e,t),u=(/documento_([a-z0-9]+)\.svg/.exec(n)?.[1]??"interno").replace("cancelado","interno");return{id:t,numero:V(r.args[15])||(/\((\d{5,})\)\s*$/.exec(a)?.[1]??""),titulo:a.replace(Qi,""),pasta:r.args[2]&&String(r.args[2]).startsWith("PASTA")?String(r.args[2]):null,externo:/documento_download_anexo/.test(s)||!/documento_interno|documento_cancelado|formulario|email/.test(n),formato:u,nivel:c,hipotese:l,assinado:!!i,assinaturas:i?i.titulo.split(`
`).slice(1).filter(Boolean):[],cancelado:/documento_cancelado/.test(n),unidadeGeradora:e.find(m=>m.tipo==="UNIDADE_GERADORA"&&m.idPai===t)?.extra,link:V(r.args[3]).replace(/&amp;/g,"&"),src:s,acoes:ko(r.props.acoes??""),botoes:wa(r.props.acoes??""),funcoes:Da(r.props.acoes??"")}})}function Ji(o){let e=o.html,r=Ui(e),t=Bi(e),a=r.find(c=>c.args[0]==="PROCESSO");if(!a)throw new R("SEI_VERSAO_NAO_SUPORTADA","A \xE1rvore do processo n\xE3o tem o n\xF3 do processo.");let n=V(a.args[1]),s=Sa(t,n),i=Xi(r,t);return{idProcedimento:n,protocolo:V(a.args[5])||V(a.args[15]),tipo:V(a.args[6]),nivel:s.nivel,hipotese:s.hipotese,marcadores:t.filter(c=>c.tipo==="MARCADOR"&&c.idPai===n).map(c=>c.titulo.replace(/^Marcador\n/,"").replace(/\n/g," \u2014 ")),documentos:i,acoesProcesso:ko(a.props.acoes??""),botoesProcesso:wa(a.props.acoes??""),funcoesProcesso:Da(a.props.acoes??""),linkProcesso:V(a.args[3]).replace(/&amp;/g,"&"),sinais:t.filter(c=>c.idPai===n),links:ko(e),pagina:o}}async function Ma(o,e,r){let t=await o.obter(e,r);if(!/acao=procedimento_visualizar/.test(t.url)){let a=t.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!a)throw new R("SEI_NAO_ENCONTRADO","N\xE3o foi poss\xEDvel abrir a \xE1rvore do processo.");t=await o.obter(a,r)}if(/infraArvoreNo\("PASTA"/.test(t.html)){let a=so(t.html,"procedimento_visualizar")&&ko(t.html).find(n=>/abrir_pastas=1/.test(n));a&&(t=await o.obter(a,r))}return Ji(t)}function Eo(o,e,r){if(r){let t=o.documentos.find(a=>a.id===r);return t?so(t.acoes,e):null}return so(o.acoesProcesso,e)??so(o.links,e,{id_procedimento:o.idProcedimento})}function uo(o,e,r){let t=(e??"").trim(),a=(r??"").trim();return r===void 0||t===a?[]:[{campo:o,antes:t,depois:a}]}var me={publico:"0",restrito:"1"},ze={0:"P\xFAblico",1:"Restrito",2:"Sigiloso"};async function fe(o,e,r,t){let a=/controlador_ajax\.php\?acao_ajax=hipotese_legal_select[^'"]*/.exec(e.pagina.html)?.[0];return a?o.ajax(j(a),[["primeiroItemValor","null"],["primeiroItemDescricao"," "],["valorItemSelecionado",""],["staNivelAcesso",r]],{sinal:t}):e.opcoes("selHipoteseLegal").filter(n=>n.valor!=="null").map(n=>({id:n.valor,texto:n.texto}))}var La="\xA5",$r="\xB1";function Ca(o){return o.map(e=>`${e.id}${$r}${e.texto}`).join(La)}function Ki(o){return o?o.split(La).map(e=>{let[r,...t]=e.split($r);return{id:r,texto:t.join($r)}}):[]}function Oa(o){let e=[];for(let r of o.matchAll(/new\s+infraLupaSelect\(\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g))e.push([r[1],r[2]]);return e}var B=class o{constructor(e,r,t){this.http=e;this.pagina=r;this.elemento=t,this.id=t.id,this.action=(t.getAttribute("action")??"").replace(/&amp;/g,"&"),this.campos=Wi(t),this.sincronizarLupas()}id;action;campos;elemento;static async abrir(e,r,t,a){let n=await e.obter(r,a);return o.de(n,t,e)}static de(e,r,t=null){let a=e.doc.querySelector(r);if(!a)throw new R("SEI_VERSAO_NAO_SUPORTADA",`A tela do SEI n\xE3o tem o formul\xE1rio esperado (${r}).`,H(e.doc.querySelector("title")));return new o(t,e,a)}pares(){return this.campos.map(e=>[e.nome,e.valor])}valor(e){return this.campos.find(r=>r.nome===e)?.valor}tem(e){return this.elemento.querySelector(`[name="${e}"]`)!==null||this.campos.some(r=>r.nome===e)}opcoes(e){let r=this.elemento.querySelector(`select[name="${e}"], select#${ka(e)}`);return r?[...r.querySelectorAll("option")].map(t=>({valor:t.getAttribute("value")??H(t),texto:H(t),selecionada:t.hasAttribute("selected")})):[]}definir(e){for(let[r,t]of Object.entries(e)){if(t===void 0)continue;if(t===null){this.campos=this.campos.filter(n=>n.nome!==r);continue}let a=this.campos.find(n=>n.nome===r);a?a.valor=t:this.campos.push({nome:r,valor:t})}return this}escolher(e,r){let t=this.opcoes(e),a=ao(r),n=t.find(s=>s.valor===r)??t.find(s=>ao(s.texto)===a)??zr(t.filter(s=>ao(s.texto).includes(a)));if(!n)throw new R("ARGUMENTO_INVALIDO",`"${r}" n\xE3o \xE9 uma op\xE7\xE3o de ${e}.`,t.slice(0,40).map(s=>s.texto).join(" | "));return this.definir({[e]:n.valor}),n}linhas(e){return[...this.elemento.querySelectorAll(`${e} tr`)].filter(r=>r.querySelector("input[type=checkbox]"))}itensLupa(e){let r=this.hiddenDaLupa(e);return r?Ki(this.valor(r)??""):[]}definirLupa(e,r){let t=this.hiddenDaLupa(e);if(!t)throw new R("SEI_VERSAO_NAO_SUPORTADA",`A lupa ${e} n\xE3o existe nesta tela.`);return this.definir({[t]:Ca(r)}),this.campos=this.campos.filter(a=>a.nome!==e&&a.nome!==`${e}[]`),this}async enviar(e={}){if(!this.http)throw new R("SEI_RESPOSTA_INESPERADA","Formul\xE1rio sem transporte HTTP.");if(!this.action)throw new R("SEI_VERSAO_NAO_SUPORTADA",`O formul\xE1rio ${this.id} n\xE3o tem action.`);let r=this.pares();e.botao&&r.push(this.botaoDeEnvio(e.botao));let t=await this.http.enviar(this.action,r,e);if(e.sucesso&&!e.sucesso(t))throw new R("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o confirmou ${e.operacao??"a opera\xE7\xE3o"}.`,`${H(t.doc.querySelector("title"))} \u2014 ${t.url.replace(/infra_hash=\w+/,"infra_hash=\u2026")}`);return t}botaoDeEnvio(e){let r=this.elemento.querySelector(`[name="${e}"]`)??zr([...this.elemento.querySelectorAll('button[type="submit"][name^="sbm"], input[type="submit"][name^="sbm"]')]);return r?[r.getAttribute("name")??e,r.getAttribute("value")??H(r)??e]:[e,e]}hiddenDaLupa(e){let r=Oa(this.pagina.html).find(([t])=>t===e);return r?r[1]:null}sincronizarLupas(){for(let[e,r]of Oa(this.pagina.html)){let t=this.elemento.querySelector(`select#${ka(e)}`);if(!t)continue;let a=[...t.querySelectorAll("option")].map(n=>({id:n.getAttribute("value")??"",texto:H(n)}));(this.valor(r)??"")||this.definir({[r]:Ca(a)}),this.campos=this.campos.filter(n=>n.nome!==e&&n.nome!==`${e}[]`)}}};function Wi(o){let e=[];for(let r of o.querySelectorAll("input, select, textarea")){let t=r.getAttribute("name");if(!t||r.hasAttribute("disabled"))continue;let a=r.tagName.toLowerCase();if(a==="input"){let n=(r.getAttribute("type")??"text").toLowerCase();if(["submit","button","image","reset","file"].includes(n)||(n==="checkbox"||n==="radio")&&!r.hasAttribute("checked"))continue;e.push({nome:t,valor:r.getAttribute("value")??(n==="checkbox"||n==="radio"?"on":"")})}else if(a==="textarea")e.push({nome:t,valor:r.textContent??""});else{let n=[...r.querySelectorAll("option")],s=n.filter(l=>l.hasAttribute("selected")),i=r.hasAttribute("multiple"),c=s.length?s:!i&&n.length?[n[0]]:[];for(let l of c)e.push({nome:t,valor:l.getAttribute("value")??H(l)})}}return e}function ao(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function _r(o,e,r){let t=ao(e),a=o.find(n=>n.id===e)??o.find(n=>ao(n.texto)===t)??zr(o.filter(n=>ao(n.texto).includes(t)));if(!a)throw new R("ARGUMENTO_INVALIDO",`${r} "${e}" n\xE3o encontrado(a) ou amb\xEDguo(a).`,o.slice(0,40).map(n=>n.texto).join(" | "));return a}function zr(o){return o.length===1?o[0]:void 0}function ka(o){return o.replace(/([^\w-])/g,"\\$1")}var Yi={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function _e(o,e="texto"){let r="";for(let t of o){let a=t.codePointAt(0);if(a<=255){r+=t;continue}let n=Yi[t];if(e==="html"){r+=n===""?"":`&#${a};`;continue}if(n!==void 0){r+=n;continue}let s=t.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");r+=[...s].every(i=>i.codePointAt(0)<=255)?s:""}return r}var Zi=/[A-Za-z0-9\-_.*]/;function Ia(o){let e="";for(let r of o)r===" "?e+="+":Zi.test(r)?e+=r:e+="%"+r.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return e}function Na(o,e={}){return o.map(([r,t])=>{let a=e[r]??"texto";return`${Ia(_e(r))}=${Ia(_e(t??"",a))}`}).join("&")}function Ra(o){let e=r=>encodeURIComponent(_e(r)).replace(/%20/g,"+");return o.map(([r,t])=>`${e(r)}=${e(t??"")}`).join("&")}var Ta="application/x-www-form-urlencoded";function qr(o){let e=o instanceof Uint8Array?o:new Uint8Array(o),r=[],t=16384;for(let a=0;a<e.length;a+=t){let n=e.subarray(a,a+t),s=new Array(n.length);for(let i=0;i<n.length;i+=1)s[i]=ya[n[i]]??n[i];r.push(String.fromCharCode(...s))}return r.join("")}var $a="application/x-www-form-urlencoded; charset=ISO-8859-1";function Hr(o,e){let r=e==="assunto"?"arrAssuntosNegados":"arrInteressadosNegados",t=e==="assunto"?"id_assunto":"id_contato",a=new RegExp(`${r}\\[\\d+\\]\\s*=\\s*\\{\\s*${t}\\s*:\\s*['"]([^'"]*)['"]\\s*,\\s*sigla_unidade\\s*:\\s*['"]([^'"]*)['"]`,"g"),n=new Map;for(let s of o.matchAll(a))n.set(s[1],s[2]);return n}async function oc(o,e,r){let t=Eo(e,"documento_escolher_tipo");if(!t)throw new R("SEI_ACAO_INDISPONIVEL",`N\xE3o \xE9 poss\xEDvel incluir documento no processo ${e.protocolo} (fechado na unidade?).`);let a=await B.abrir(o.http,t,"#frmDocumentoEscolherTipo",{sinal:r});if(a.tem("hdnFiltroSerie")&&a.valor("hdnFiltroSerie")!=="T"){let n=await a.definir({hdnFiltroSerie:"T"}).enviar({sinal:r});a=B.de(n,"#frmDocumentoEscolherTipo",o.http)}return a}function ec(o){let e=new Map;for(let r of o.doc.querySelectorAll("[onclick*='escolher(']")){let t=/escolher\((-?\d+)\)/.exec(r.getAttribute("onclick")??"")?.[1];t&&!e.has(t)&&e.set(t,H(r))}for(let r of o.doc.querySelectorAll("a[href*='id_serie=']")){let t=Z(r.getAttribute("href")??"").get("id_serie");t&&!e.has(t)&&e.set(t,H(r))}return[...e].filter(([,r])=>r).map(([r,t])=>({id:r,nome:t}))}async function za(o,e,r){let t=await o.arvore(e,{sinal:r});return ec((await oc(o,t,r)).pagina)}var _a={tipos_processo:{acao:"procedimento_alterar",form:"#frmProcedimentoCadastro",campo:"selTipoProcedimento"},hipoteses_legais:{acao:"procedimento_alterar",form:"#frmProcedimentoCadastro",campo:"selHipoteseLegal"},usuarios:{acao:"procedimento_atribuicao_cadastrar",form:"#frmAtividadeAtribuir",campo:"selAtribuicao"},marcadores:{acao:"andamento_marcador_gerenciar",form:"#frmAndamentoMarcadorCadastro",campo:"selMarcador"},grupos_acompanhamento:{acao:"acompanhamento_gerenciar",form:"#frmAcompanhamentoCadastro",campo:"selGrupoAcompanhamento"}};async function qa(o,e,r,t={}){let a;if(e==="tipos_documento")a=(await za(o,r,t.sinal)).map(s=>({id:s.id,nome:s.nome}));else{let s=_a[e];if(!s)throw new R("ARGUMENTO_INVALIDO",`Lista desconhecida: ${e}.`,Object.keys(_a).concat("tipos_documento").join(" | "));let i=await o.arvore(r,{sinal:t.sinal}),c=Eo(i,s.acao);if(!c)throw new R("SEI_ACAO_INDISPONIVEL",`Para listar ${e} use um processo aberto na sua unidade.`);if(e==="marcadores"&&(c=so((await o.http.obter(c,{sinal:t.sinal,aceitarValidacao:!0})).html,"andamento_marcador_cadastrar"),!c))throw new R("SEI_VERSAO_NAO_SUPORTADA","Tela de marcadores n\xE3o reconhecida.");let l=await B.abrir(o.http,c,s.form,{sinal:t.sinal,aceitarValidacao:!0});a=e==="hipoteses_legais"?(await fe(o,l,"1",t.sinal)).map(u=>({id:u.id,nome:u.texto})):l.opcoes(s.campo).filter(u=>u.valor&&u.valor!=="null"&&u.texto).map(u=>({id:u.valor,nome:u.texto}))}let n=t.filtro?ao(t.filtro):"";return n?a.filter(s=>ao(s.nome).includes(n)):a}function Ha(o,e){let r=o.valor(e);return o.opcoes(e).find(t=>t.valor===r&&r!=="null")?.texto??""}async function rc(o,e,r){let t=Eo(e,"procedimento_alterar"),a=t??Eo(e,"procedimento_consultar");if(!a)throw new R("SEI_ACAO_INDISPONIVEL",`O SEI n\xE3o oferece a consulta do processo ${e.protocolo} para voc\xEA.`);return{form:await B.abrir(o,a,"#frmProcedimentoCadastro",r),editavel:!!t}}function qe(o){return o.map(e=>e.texto).filter(Boolean)}function Va(o,e,r,t){let a=new Set(e.map(n=>n.id));for(let n of o){let s=r.get(n.id);if(s!==void 0&&!a.has(n.id))throw new R("ARGUMENTO_INVALIDO",`${t} "${n.texto}" n\xE3o pode ser removido porque foi adicionado pela unidade ${s}.`)}}async function Fa(o,e,r,t){let a=await o.arvore(e,{sinal:t.sinal});if(a.nivel==="sigiloso")throw new R("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let{form:n,editavel:s}=await rc(o.http,a,{sinal:t.sinal});if(!s)throw new R("SEI_ACAO_INDISPONIVEL",`O processo ${a.protocolo} n\xE3o est\xE1 aberto na sua unidade.`);let i=[];if(r.especificacao!==void 0&&(i.push(...uo("Especifica\xE7\xE3o",n.valor("txtDescricao"),r.especificacao)),n.definir({txtDescricao:r.especificacao.slice(0,100)})),r.tipo!==void 0){let l=Ha(n,"selTipoProcedimento"),u=n.escolher("selTipoProcedimento",r.tipo);n.definir({hdnIdTipoProcedimento:u.valor}),i.push(...uo("Tipo",l,u.texto))}if(r.nivel!==void 0){let l=ze[n.valor("rdoNivelAcesso")??""]??"";n.definir({rdoNivelAcesso:me[r.nivel]}),i.push(...uo("N\xEDvel de acesso",l,ze[me[r.nivel]])),r.nivel==="publico"&&n.definir({selHipoteseLegal:"null"})}if(r.hipotese!==void 0){let l=Ha(n,"selHipoteseLegal"),u=n.valor("rdoNivelAcesso")||me.restrito,m=_r(await fe(o,n,u,t.sinal),r.hipotese,"Hip\xF3tese legal");n.definir({selHipoteseLegal:m.id}),i.push(...uo("Hip\xF3tese legal",l,m.texto))}if(n.valor("rdoNivelAcesso")==="1"&&(n.valor("selHipoteseLegal")??"null")==="null")throw new R("ARGUMENTO_INVALIDO","Processo restrito exige hip\xF3tese legal. Informe a hip\xF3tese.");if(r.observacoes!==void 0&&(i.push(...uo("Observa\xE7\xF5es da unidade",n.valor("txaObservacoes"),r.observacoes)),n.definir({txaObservacoes:r.observacoes})),r.interessados!==void 0){let l=n.itensLupa("selInteressadosProcedimento");Va(l,r.interessados,Hr(n.pagina.html,"interessado"),"Interessado"),i.push(...uo("Interessados",qe(l).join("; "),qe(r.interessados).join("; "))),n.definirLupa("selInteressadosProcedimento",r.interessados)}if(r.assuntos!==void 0){if(!r.assuntos.length)throw new R("ARGUMENTO_INVALIDO","Informe os assuntos: o processo precisa ter ao menos um.");let l=n.itensLupa("selAssuntos");Va(l,r.assuntos,Hr(n.pagina.html,"assunto"),"Assunto"),i.push(...uo("Assuntos",qe(l).join("; "),qe(r.assuntos).join("; "))),n.definirLupa("selAssuntos",r.assuntos)}let c={alvo:a.protocolo,mudancas:i,aplicado:!1,resumo:""};return i.length?t.aplicar?(n.definir({hdnFlagProcedimentoCadastro:"2"}),await n.enviar({sinal:t.sinal,operacao:`a altera\xE7\xE3o do processo ${a.protocolo}`,sucesso:l=>Z(l.url).get("acao")!=="procedimento_alterar"}),o.invalidar(a.idProcedimento),{...c,aplicado:!0,resumo:`Processo ${a.protocolo} alterado.`}):{...c,resumo:`${i.length} campo(s) a alterar.`}:{...c,resumo:"Nada a alterar: os valores j\xE1 s\xE3o esses."}}async function Ga(o,e,r){let t=await o.arvore(e,{sinal:r});if(t.nivel==="sigiloso")throw new R("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");return t}function Ua(o,e,r){let t=Eo(o,e);if(!t)throw new R("SEI_ACAO_INDISPONIVEL",`"${r}" n\xE3o est\xE1 dispon\xEDvel no processo ${o.protocolo} (processo fechado na unidade ou sem permiss\xE3o).`);return t}var Ba=o=>e=>Z(e.url).get("acao")!==o;async function tc(o,e,r,t){let a=await o.http.obter(Ua(e,r.acao,r.nomeAcao),{sinal:t,aceitarValidacao:!0});if(a.doc.querySelector(r.form))return B.de(a,r.form,o.http);let n=(r.formularios??[]).map(s=>so(a.html,s)).find(Boolean);if(!n)throw new R("SEI_VERSAO_NAO_SUPORTADA",`A tela "${r.nomeAcao}" n\xE3o tem o formul\xE1rio esperado.`);return B.abrir(o.http,n,r.form,{sinal:t,aceitarValidacao:!0})}async function Qa(o,e,r,t){let a=await Ga(o,e,t.sinal),n=await tc(o,a,r,t.sinal),s=r.preparar(n),i={alvo:a.protocolo,mudancas:s,aplicado:!1,resumo:""};return s.length?t.aplicar?(await n.enviar({sinal:t.sinal,botao:r.botao,operacao:`${r.nomeAcao} em ${a.protocolo}`,sucesso:r.sucesso??Ba(r.acao)}),o.invalidar(a.idProcedimento),{...i,aplicado:!0,resumo:r.resumo(a.protocolo).replace(/^Vai /,"")}):{...i,resumo:r.resumo(a.protocolo)}:{...i,resumo:"Nada a alterar: j\xE1 est\xE1 assim."}}function Xa(o,e,r,t){return Qa(o,e,{acao:"anotacao_registrar",nomeAcao:"Anota\xE7\xF5es",form:"#frmAnotacaoCadastro",botao:"sbmRegistrarAnotacao",preparar:a=>{let n=r.texto.slice(0,500),s=uo("Anota\xE7\xE3o",a.valor("txaDescricao"),n),i=a.valor("chkSinPrioridade")?"sim":"n\xE3o",c=n?r.prioridade===void 0?i:r.prioridade?"sim":"n\xE3o":"n\xE3o";return a.definir({txaDescricao:n,chkSinPrioridade:c==="sim"?"on":null}),[...s,...uo("Prioridade",i,c)]},resumo:a=>r.texto?`Anota\xE7\xE3o definida em ${a}.`:`Anota\xE7\xE3o removida de ${a}.`},t)}function Ja(o,e,r,t){return Qa(o,e,{acao:"procedimento_atribuicao_cadastrar",nomeAcao:"Atribuir Processo",form:"#frmAtividadeAtribuir",botao:"sbmSalvar",preparar:a=>{let n=a.opcoes("selAtribuicao").find(l=>l.valor===a.valor("selAtribuicao")&&l.valor!=="null")?.texto??"";if(r===null)return a.definir({selAtribuicao:"null"}),[{campo:"Atribui\xE7\xE3o",antes:n||"(atribui\xE7\xE3o atual)",depois:"(nenhuma)"}];let s=ao(r),i=a.opcoes("selAtribuicao").filter(l=>l.valor!=="null"),c=i.find(l=>l.valor===r)??i.find(l=>ao(l.texto.split(" - ")[0])===s)??i.find(l=>ao(l.texto.split(" - ").slice(1).join(" - "))===s)??(i.filter(l=>ao(l.texto).includes(s)).length===1?i.find(l=>ao(l.texto).includes(s)):void 0);if(!c)throw new R("ARGUMENTO_INVALIDO",`Usu\xE1rio "${r}" n\xE3o encontrado (ou amb\xEDguo) na unidade.`,i.map(l=>l.texto).join(" | "));return a.definir({selAtribuicao:c.valor}),uo("Atribui\xE7\xE3o",n,c.texto)},resumo:a=>r?`Processo ${a} atribu\xEDdo.`:`Atribui\xE7\xE3o removida de ${a}.`},t)}async function ac(o,e,r){let t=Ua(e,"andamento_marcador_gerenciar","Gerenciar Marcador");return o.http.obter(t,{sinal:r,aceitarValidacao:!0})}function ja(o){return[...o.doc.querySelectorAll("#tblMarcadores tr")].filter(r=>r.querySelector("input[type=checkbox]")).map(r=>{let t=[...r.querySelectorAll("td")];return{id:r.querySelector("input[type=checkbox]")?.getAttribute("value")??"",marcador:H(t[1]),texto:H(t[2]),usuario:H(t[3]),data:H(t[4])}})}async function Ka(o,e,r,t){let a=await Ga(o,e,t.sinal),n=await ac(o,a,t.sinal),s=ja(n),i=ao(r.marcador),c=s.find(p=>ao(p.marcador)===i),l={alvo:a.protocolo,mudancas:[],aplicado:!1,resumo:""};if(r.remover){if(!c)return{...l,resumo:`O processo ${a.protocolo} n\xE3o tem o marcador "${r.marcador}".`};if(l.mudancas=[{campo:"Marcador",antes:`${c.marcador}${c.texto?`: ${c.texto}`:""}`,depois:""}],!t.aplicar)return{...l,resumo:`Vai remover o marcador "${c.marcador}" de ${a.protocolo}.`};let p=so(n.html,"andamento_marcador_remover");if(!p)throw new R("SEI_ACAO_INDISPONIVEL","A tela de marcadores n\xE3o oferece remo\xE7\xE3o.");let b=B.de(n,"#frmGerenciarMarcador",o.http);b.definir({hdnInfraItemId:c.id,hdnInfraItensSelecionados:c.id});let y=await o.http.enviar(p,b.pares(),{sinal:t.sinal,aceitarValidacao:!0});if(ja(y).some(E=>E.id===c.id))throw new R("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o removeu o marcador "${c.marcador}".`);return o.invalidar(a.idProcedimento),{...l,aplicado:!0,resumo:`Marcador "${c.marcador}" removido de ${a.protocolo}.`}}let u;if(n.doc.querySelector("#frmAndamentoMarcadorCadastro"))u=B.de(n,"#frmAndamentoMarcadorCadastro",o.http);else{let p=so(n.html,"andamento_marcador_cadastrar");if(!p)throw new R("SEI_VERSAO_NAO_SUPORTADA","Esta vers\xE3o do SEI n\xE3o tem a tela de marcadores esperada (4.1 ou superior).");u=await B.abrir(o.http,p,"#frmAndamentoMarcadorCadastro",{sinal:t.sinal})}let m=u.escolher("selMarcador",r.marcador);return u.definir({hdnIdMarcador:m.valor,txaTexto:(r.texto??c?.texto??"").slice(0,250)}),l.mudancas=c?uo(`Texto do marcador ${m.texto}`,c.texto,r.texto):[{campo:"Marcador",antes:"",depois:`${m.texto}${r.texto?`: ${r.texto}`:""}`}],l.mudancas.length?t.aplicar?(await u.enviar({sinal:t.sinal,botao:"sbmSalvar",operacao:`o marcador em ${a.protocolo}`,sucesso:Ba("andamento_marcador_cadastrar")}),o.invalidar(a.idProcedimento),{...l,aplicado:!0,resumo:`Marcador "${m.texto}" aplicado em ${a.protocolo}.`}):{...l,resumo:`Vai marcar ${a.protocolo} com "${m.texto}".`}:{...l,resumo:"Nada a alterar: o marcador j\xE1 est\xE1 assim."}}function nc(){let o=globalThis,e=o.wrappedJSObject??o.window?.wrappedJSObject,r=o.exportFunction;return!e||typeof r!="function"?null:{pagina:e,exportFunction:t=>r(t,e)}}function sc(o,e){if(!e.pagina.Object)return o;let r=new e.pagina.Object;for(let[t,a]of Object.entries(o))a!==void 0&&(r[t]=a);return r}function Wa(o,e,r,t,a=nc()){if(!a)return r?o.request(e,r,t):o.request(e,t);let n=null,{pagina:s,exportFunction:i}=a,c=i(u=>new s.Promise(i(m=>{t(u).then(p=>{n={ok:!0,valor:p},m()},p=>{n={ok:!1,erro:p},m()})}))),l=r?o.request(e,sc(r,a),c):o.request(e,c);return Promise.resolve(l).then(()=>{let u=n;if(!u)throw new Error("trava: o gerente de travas soltou sem rodar a fun\xE7\xE3o");if(u.ok)return u.valor;throw u.erro})}var ic="seipro-historico-sessao",Vr="seiProHistoricoRestauro",cc=600*1e3,Ya;function Fr(){if(Ya!==void 0)return Ya;try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function on(o,e,r=Date.now()){try{let t={host:o,tipo:e.tipo,pagina:e.pagina,em:r};Fr()?.setItem(Vr,JSON.stringify(t))}catch{}}function He(){try{Fr()?.removeItem(Vr)}catch{}}function jr(o,e=Date.now()){try{let r=Fr()?.getItem(Vr);if(!r)return null;let t=JSON.parse(r);return t.host!==o||typeof t.tipo!="string"||typeof t.pagina!="string"||typeof t.em!="number"||e-t.em>cc?null:{tipo:t.tipo,pagina:t.pagina}}catch{return null}}var Za=Promise.resolve();function en(o,e){let r=typeof navigator<"u"?navigator.locks:void 0;if(r?.request)return Wa(r,ic,e?{signal:e}:null,()=>o()).catch(n=>{throw Io(n)});let t=Za.then(()=>{if(e?.aborted)throw Io(new DOMException("cancelado","AbortError"));return o()});return Za=t.catch(()=>{}),t}var rn={gerado:["Processo p\xFAblico gerado","Processo restrito gerado","Processo sigiloso gerado"],recebido:"Processo recebido na unidade",remetidoPrefixo:"Processo remetido pela unidade",reabertura:"Reabertura do processo na unidade",conclusao:"Conclus\xE3o do processo na unidade",documentoGerado:"Gerado documento",documentoAssinado:"Assinado Documento"},cp=120*1e3;function tn(o){let e=/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{1,2}):(\d{2})/.exec(o.trim());return e?`${e[3]}-${e[2]}-${e[1]}T${e[4].padStart(2,"0")}:${e[5]}:00`:""}var lc={resumido:"R",completo:"P",total:"T"},an=500,dc=2e3;function nn(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase()}function uc(o){let e=[...o.querySelectorAll("td")],r=H(e[0]),t=e[1]?.querySelector("a")?.getAttribute("title")??"",a=e[2]?.querySelector("a")?.getAttribute("title")??"",n=H(e[3]),s={data:r,unidade:H(e[1]),...t?{unidadeNome:t}:{},usuario:H(e[2]),descricao:n},i=tn(r);i&&(s.dataISO=i),a&&(s.usuarioNome=a),o.classList.contains("andamentoAberto")&&(s.aberto=!0);let c=e[3]?.querySelector("a.ancoraHistoricoProcesso");if(c){let l=H(c);/^\d+$/.test(l)&&(s.nrSei=l);let u=Z(c.getAttribute("href")??"").get("id_documento");u&&(s.idDocumento=u)}if(nn(n).startsWith(nn(rn.remetidoPrefixo))){let l=e[3]?.querySelector("a.ancoraSigla"),u=H(l);u&&(s.unidadeCitada=u);let m=l?.getAttribute("title")??"";m&&(s.unidadeCitadaNome=m)}return s}function Gr(o){let e=o.doc.querySelector("#tblHistorico"),r=Number(/\((\d+)\s+registro/.exec(H(e?.querySelector("caption")))?.[1]??0);return{itens:[...e?.querySelectorAll("tr")??[]].filter(a=>a.querySelector("td")).map(uc),total:r}}async function ln(o,e,r={}){let t=await mc(o,e,{tipo:lc[r.tipo??"resumido"],limite:r.limite??an,sinal:r.sinal});return{total:t.total,andamentos:t.andamentos.slice(0,r.limite??an)}}function Wo(o,e){return o.doc.querySelector(`#frmProcedimentoHistorico input[name="${e}"]`)?.getAttribute("value")??""}function Ve(o){let e=/\((\d+)\s+registros?\s*-\s*\d+\s+a\s+(\d+)\)/.exec(H(o.doc.querySelector("#tblHistorico caption")));if(e)return Number(e[2])<Number(e[1]);if([...o.doc.querySelectorAll("#lnkInfraProximaPaginaSuperior, #lnkInfraProximaPaginaInferior")].some(a=>!a.classList.contains("disabled")&&a.getAttribute("aria-disabled")!=="true"))return!0;let t=[...o.doc.querySelectorAll("#selInfraPaginacaoSuperior option")];return t.length>0&&!t[t.length-1].hasAttribute("selected")}function sn(o){return[o.dataISO||o.data,o.unidade,o.usuario,o.descricao].join("|")}function pc(o,e,r,t){if(!o||!e||!r||o.hash!==e||!o.andamentos.length||o.andamentos.length!==o.total||!t.length)return null;let a=r-o.total;if(a<0)return null;let n=Math.min(10,o.andamentos.length);for(let s=0;s<=a&&s+n<=t.length;s+=1){let i=!0;for(let c=0;c<n;c+=1)if(sn(t[s+c])!==sn(o.andamentos[c])){i=!1;break}if(i)return[...t.slice(0,s),...o.andamentos]}return null}async function mc(o,e,r){try{r.sinal?.throwIfAborted();let t=await o.http.obter(e,{sinal:r.sinal}),a=await fc(o,t,r);return a||await en(()=>gc(o,e,r),r.sinal)}catch(t){throw Io(t)}}async function fc(o,e,r){if(!e.doc.querySelector("#frmProcedimentoHistorico")||!e.doc.querySelector("#tblHistorico")||(Wo(e,"hdnTipoHistorico")||"R")!==r.tipo||(Wo(e,"hdnInfraPaginaAtual")||"0")!=="0"||jr(o.http.base.host))return null;let{itens:t,total:a}=Gr(e);return Ve(e)&&t.length<r.limite&&!await r.pararQuando?.(t)?null:(r.aoProgresso?.(1,1),{andamentos:t,total:a||t.length,hash:Wo(e,"hdnInfraHashCriterios"),completo:a?t.length>=a:!Ve(e),aproveitouCache:!1})}async function cn(o,e,r){await B.de(e,"#frmProcedimentoHistorico",o.http).definir({hdnTipoHistorico:r.tipo,hdnInfraPaginaAtual:r.pagina}).enviar()}async function gc(o,e,r){let t=o.http.base.host,a=await o.http.obter(e,{sinal:r.sinal});if(!a.doc.querySelector("#frmProcedimentoHistorico"))throw new R("SEI_VERSAO_NAO_SUPORTADA","A tela do SEI n\xE3o \xE9 a do hist\xF3rico do processo.",H(a.doc.querySelector("title")));let n=jr(t);if(n){try{await cn(o,a,n),He()}catch{}a=await o.http.obter(e,{sinal:r.sinal})}let s={tipo:Wo(a,"hdnTipoHistorico")||"R",pagina:Wo(a,"hdnInfraPaginaAtual")||"0"},i=s,c=!1,l=async(u,m)=>{c||(on(t,s),c=!0);let p={tipo:r.tipo,pagina:String(m)},b=await B.de(u,"#frmProcedimentoHistorico",o.http).definir({hdnTipoHistorico:p.tipo,hdnInfraPaginaAtual:p.pagina}).enviar({sinal:r.sinal});return i=p,b};try{let u=s.tipo===r.tipo&&s.pagina==="0"?a:await l(a,0);if(!u.doc.querySelector("#tblHistorico"))throw new R("SEI_RESPOSTA_INESPERADA","O SEI n\xE3o devolveu a tabela de andamentos.",H(u.doc.querySelector("title")));let m=Gr(u),p=Wo(u,"hdnInfraHashCriterios"),b=m.total,y=b?Math.min(b,r.limite):r.limite,E=pc(r.cache,p,b,m.itens);if(E)return r.aoProgresso?.(1,1),{andamentos:E,total:b,hash:p,completo:!0,aproveitouCache:!0};let h=[...m.itens],w=m.itens.length,O=u.doc.querySelectorAll("#selInfraPaginacaoSuperior option").length,x=O>0?O:b>w&&w>0?Math.ceil(b/w):1;r.aoProgresso?.(1,x);for(let C=1;h.length<y&&Ve(u)&&C<dc&&!await r.pararQuando?.(h);C+=1){u=await l(u,C);let D=Gr(u);if(!D.itens.length)break;h.push(...D.itens),r.aoProgresso?.(C+1,Math.max(x,C+1))}let M=b?h.length>=b:!Ve(u);return{andamentos:h,total:b||h.length,hash:p,completo:M,aproveitouCache:!1}}finally{if(c)if(i.tipo!==s.tipo||i.pagina!==s.pagina)try{await cn(o,a,s),He()}catch{}else He()}}function dn(o){let e=/^(\d{2})\/(\d{2})\/(\d{4})/.exec(o.trim());return e?`${e[3]}-${e[2]}-${e[1]}`:void 0}var hc=["Processo recebido na unidade","Reabertura do processo na unidade"],un=/^Processo (?:p\u00FAblico|restrito|sigiloso) gerado/i,bc=/^Processo remetido pela unidade\s+(.+)$/i;function vc(o,e){return o.unidade.trim()===e.sigla.trim()&&e.sigla.trim()?!0:!!e.nome?.trim()&&o.unidadeNome?.trim()===e.nome.trim()}function pn(o,e){let r=typeof e=="string"?{sigla:e}:e,t={},a=o.filter(i=>un.test(i.descricao.trim())),n=a[a.length-1],s=n?dn(n.data):void 0;s&&(t.autuacao=s);for(let i of o){if(!vc(i,r))continue;let c=i.descricao.trim(),l=dn(i.data);if(l&&(!t.recebimento&&(hc.includes(c)||un.test(c))&&(t.recebimento=l),!t.envio)){let u=bc.exec(c);u&&(t.envio=l,t.unidadeEnvio=u[1].trim())}}return t}var Ur=[["hoje","Hoje"],["semana","Nos \xFAltimos 7 dias"],["mes","Nos \xFAltimos 30 dias"],["trimestre","Nos \xFAltimos 90 dias"],["antigo","H\xE1 mais de 90 dias"],["sem","Sem informa\xE7\xE3o"]];function mn(o,e){if(!o)return"sem";let r=qo(o,e);return Number.isNaN(r)||r<0?"sem":r<1?"hoje":r<=7?"semana":r<=30?"mes":r<=90?"trimestre":"antigo"}var Br=1440*6e4,ge=(o,e)=>e-o.consultadoEm>=0&&e-o.consultadoEm<Br;var Fe=class extends Error{sessao=!0},xc=2,Ac=250,yc=5,Ec=o=>new Promise(e=>setTimeout(e,o));async function fn(o){let e=[...o.alvos],r=o.esperar??Ec,t={feitos:0,total:e.length,semDados:0},a="concluida",n=0,s=o.limiteErros??yc;async function i(){for(;a==="concluida";){if(o.sinal.aborted){a="cancelada";return}let c=e.shift();if(!c)return;try{let l=await o.consultar(c,o.sinal);n=0,t.feitos+=1,l||(t.semDados+=1),o.aoResolver(c,l,{...t},!1)}catch(l){if(o.sinal.aborted){a="cancelada";return}if(l.sessao){a="sessao";return}if(n+=1,t.feitos+=1,t.semDados+=1,o.aoResolver(c,null,{...t},!0),n>=s){a="erros";return}}e.length&&await r(o.pausaMs??Ac)}}return await Promise.all(Array.from({length:Math.max(1,o.simultaneas??xc)},()=>i())),{motivo:a,progresso:t}}var Pc=500;async function gn(o,e,r,t){if(!e.link)return null;try{let a=await o.http.obter(e.link,{sinal:t});if(!/acao=procedimento_visualizar/.test(a.url)){let c=a.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!c)return null;a=await o.http.obter(c.replace(/&amp;/g,"&"),{sinal:t})}let n=so(a.html,"procedimento_consultar_historico");if(!n)return null;let{andamentos:s}=await ln(o,n,{tipo:"resumido",limite:Pc,sinal:t}),i=pn(s,r);return Object.keys(i).length?i:null}catch(a){if(a instanceof R&&a.codigo==="SEI_SESSAO_EXPIRADA")throw new Fe(a.message);if(a instanceof R&&(a.codigo==="SEI_SIGILOSO"||a.codigo==="SEI_ACAO_INDISPONIVEL"||a.codigo==="SEI_NAO_ENCONTRADO"))return null;throw a}}function hn(o,e,r){let t=null;return{url:o,status:e,html:r,get doc(){return t??=Te(r)}}}function bn(o,e={}){if(/\/login\.php/i.test(o.url)||/[?&]acao=(?:infra_)?sair\b/.test(o.url))throw new R("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(o.status>=500)throw new R("SEI_EXCECAO",`O SEI respondeu com erro ${o.status}.`);if(o.html.includes('id="divInfraExcecao"')){let r=o.doc.querySelector("#divInfraExcecao");if(r){let t=H(r);throw new R("SEI_EXCECAO",t||"O SEI exibiu uma p\xE1gina de erro.",t)}}if(!e.aceitarValidacao&&o.html.includes("txaInfraValidacao")){let r=o.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(r)throw new R("SEI_VALIDACAO",r,r)}return o}function vn(o,e={}){let r=new URL(".",o),t=e.fetch??((...m)=>fetch(...m)),a=Math.max(1,e.concorrencia??3),n=0,s=[];async function i(m){n>=a&&await new Promise(p=>s.push(p)),n+=1;try{return await m()}finally{n-=1,s.shift()?.()}}let c=m=>new URL(m.replace(/&amp;/g,"&"),r).href;async function l(m,p,b){return i(async()=>{try{let y=await t(c(m),{credentials:"same-origin",redirect:"follow",...p,signal:b.sinal}),E=qr(await y.arrayBuffer());return bn(hn(y.url||c(m),y.status,E),b)}catch(y){throw Io(y)}})}async function u(m,p={}){return i(async()=>{try{let b=await t(c(m),{credentials:"same-origin",redirect:"follow",signal:p.sinal}),y=new Uint8Array(await b.arrayBuffer()),E=(b.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();E==="text/html"&&bn(hn(b.url||c(m),b.status,qr(y)),p);let h=b.headers?.get("content-disposition")??"",w=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(h)?.[1]??/filename="?([^";]+)"?/i.exec(h)?.[1]??"");return{bytes:y,tipo:E,nome:w}}catch(b){throw Io(b)}})}return{base:r,absoluta:c,baixar:u,obter:(m,p={})=>l(m,{method:"GET"},p),enviar:(m,p,b={})=>l(m,b.utf8?{method:"POST",headers:{"Content-Type":Ta},body:Ra(p)}:{method:"POST",headers:{"Content-Type":$a},body:Na(p,b.modos)},b)}}function Sc(o){let e=/Sistema Eletr(?:\u00F4|&ocirc;|\\u00F4)nico de Informa[^"]*?Vers(?:\u00E3|&atilde;)o\s*([\d.]+)/i.exec(o);return e?e[1]:/\.(?:js|svg|css)\?(\d+\.\d+\.\d+)-/.exec(o)?.[1]??""}function wc(o){let e=o.doc.querySelector("#lnkInfraUnidade")?.getAttribute("onclick")??"",r=/infra_unidade_atual=(\d+)/.exec(e)?.[1];if(r)return r;let t=/[?&]infra_unidade_atual=(\d+)/.exec(o.url)?.[1];return t||(o.doc.querySelector("#selInfraUnidades option[selected]")?.getAttribute("value")??"")}function Qr(o){let e=o.doc,r=e.querySelector("#lnkInfraUnidade"),t=e.querySelector("#lnkUsuarioSistema")?.getAttribute("title")??"",[,a="",n="",s=""]=/^(.*?)\s*\(([^/)]+)(?:\/([^)]+))?/.exec(t)??[],i=Sc(o.html);return{host:new URL(o.url).host,versao:i,maior:Number(i.split(".")[0])||0,unidade:{id:wc(o),sigla:H(r)||H(e.querySelector("#selInfraUnidades option[selected]")),nome:r?.getAttribute("title")??""},usuario:{nome:a.trim(),login:n.trim(),orgao:s.trim()}}}var Dc=3e4,je=class{constructor(e,r=null,t){this.paginaViva=r;this.http=vn(e,t)}http;paginaBase=null;arvores=new Map;localizados=new Map;base(){let e=this.paginaViva?.();if(e&&e.html.includes("frmProtocoloPesquisaRapida"))return e;if(this.paginaBase)return this.paginaBase;if(e)return e;throw new R("SEI_NAO_ENCONTRADO","Abra uma tela do SEI (por exemplo, Controle de Processos) nesta aba.")}contexto(){return Qr(this.base())}linkMenu(e){return Pa(this.base(),e)}async renovarBase(e){return this.paginaBase=await this.http.obter(this.linkMenu("procedimento_controlar"),e),this.arvores.clear(),this.localizados.clear(),this.paginaBase}async localizar(e,r){let t=e.trim();if(!t)throw new R("ARGUMENTO_INVALIDO","Informe o n\xFAmero do processo ou o n\xBA SEI do documento.");let a=this.localizados.get(t);if(a)return a;let n=B.de(this.base(),"#frmProtocoloPesquisaRapida",this.http);n.definir({txtPesquisaRapida:t});let s=await n.enviar(r),i=Z(s.url);if(i.get("acao")!=="procedimento_trabalhar")throw new R("SEI_NAO_ENCONTRADO",`Nada encontrado no SEI para "${t}", ou voc\xEA n\xE3o tem acesso a ele.`);let c=s.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!c)throw new R("SEI_VERSAO_NAO_SUPORTADA","A tela do processo n\xE3o trouxe a \xE1rvore.");let u=Z(j(c)).get("id_procedimento")??"",m=i.get("id_protocolo")??"",p={idProcedimento:u,idDocumento:m&&m!==u?m:void 0,linkArvore:j(c)};return this.localizados.set(t,p),p}async arvore(e,r={}){let t=await this.localizar(e,r),a=this.arvores.get(t.idProcedimento);if(a&&!r.forcar&&Date.now()-a.quando<Dc)return a.arvore;let n=await Ma(this.http,t.linkArvore,r);return this.arvores.set(t.idProcedimento,{quando:Date.now(),arvore:n}),n}invalidar(e){e?this.arvores.delete(e):this.arvores.clear()}esquecer(e){this.localizados.delete(e.trim())}async ajax(e,r,t){let a=await this.http.enviar(e,r,{...t,aceitarValidacao:!0}),n=[];for(let s of a.html.matchAll(/<option[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>/g))n.push({id:j(s[1]),texto:j(s[2]).trim()});for(let s of a.html.matchAll(/<item\s+([^>]*)>/g)){let i=Te(`<i ${s[1]}></i>`).querySelector("i");n.push({id:i?.getAttribute("id")??"",texto:i?.getAttribute("descricao")??i?.getAttribute("complemento")??""})}return n.filter(s=>s.id&&s.id!=="null")}};function he(o,e=o.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:e,status:200,get html(){return o.documentElement.outerHTML},doc:o}}var xn={recebidos:"Recebidos",gerados:"Gerados",detalhado:"Detalhado"},Ho=(o,e)=>`${o}:${e}`;function An(o,e,r="resumida"){let t={},a=r==="detalhada"?["detalhado"]:["recebidos","gerados"];for(let n of a){let s=n==="detalhado"?[...o]:o.filter(m=>m.grupo===n);if(!s.length)continue;let i=[...new Set(s.map(m=>m.pagina))].sort((m,p)=>m-p),c=n==="detalhado"?"na lista":`em ${xn[n]}`;if(i.length>1){let m=i.map(p=>p+1).join(" e ");return{ok:!1,motivo:`O SEI s\xF3 aceita, de uma vez, processos de uma mesma p\xE1gina ${c} (marcados nas p\xE1ginas ${m}). Deixe s\xF3 uma p\xE1gina marcada.`}}let l=i[0],u=e.get(Ho(n,l));if(!u?.itens||!u.hash)return{ok:!1,motivo:`Os dados da p\xE1gina ${l+1} ainda n\xE3o foram lidos. Espere o carregamento terminar.`};t[n]={ids:s.map(m=>m.id),pagina:l,selecao:u}}return{ok:!0,plano:{porGrupo:t,todosNaPaginaAtual:o.every(n=>n.naPaginaAtual)}}}function Mc(o){let e={},r=o.porGrupo.detalhado?["detalhado"]:["recebidos","gerados"];for(let t of r){let a=o.porGrupo[t],n=xn[t];if(e[`hdn${n}ItemId`]="",!a){e[`hdn${n}ItensSelecionados`]="";continue}e[`hdn${n}ItensSelecionados`]=a.ids.join(","),e[`hdn${n}Itens`]=a.selecao.itens,e[`hdn${n}ItensHash`]=a.selecao.hash}return e}function yn(o,e,r){let t=o.getElementById("frmProcedimentoControlar");if(!t)throw new Error("Formul\xE1rio do Controle de Processos n\xE3o encontrado.");let a=o.createElement("form");a.setAttribute("method","post"),a.setAttribute("action",e),a.style.display="none";let n=new Map;for(let s of Array.from(t.querySelectorAll("input, select, textarea")))!s.name||s.disabled||s.type==="checkbox"||s.type==="radio"||s.type==="button"||s.type==="submit"||n.set(s.name,s.value);for(let[s,i]of Object.entries(Mc(r)))n.set(s,i);for(let[s,i]of n){let c=o.createElement("input");c.setAttribute("type","hidden"),c.setAttribute("name",s),c.setAttribute("value",i),a.append(c)}o.body.append(a),a.submit()}var En=o=>o.some(e=>e.sigiloso);var Cc='a[onclick*="acaoControleProcessos"]';function Pn(o){let e=/acaoControleProcessos\(\s*'([^']*)'\s*,\s*(true|false)\s*,\s*(true|false)/.exec(o.elemento.getAttribute("onclick")??"");return e?{url:e[1].replace(/&amp;/g,"&"),requerSelecao:e[2]==="true",aceitaSigiloso:e[3]==="true"}:null}function Sn(o){let e=new Set,r=[];for(let t of o.querySelectorAll(Cc)){let a=/[?&]acao=([a-z0-9_]+)/.exec(t.getAttribute("onclick")??"")?.[1],n=t.querySelector("img");if(!a||!n||e.has(a))continue;e.add(a);let s=n.getAttribute("title")||n.getAttribute("alt")||a,i=n.getAttribute("src")??"";try{i=new URL(i,o.baseURI||o.location?.href).href}catch{}r.push({acao:a,rotulo:s,icone:i,elemento:t})}return r}var Oc="data-spro-recolhido",kc=".collapseTabelaProcesso";function Lc(o){let e=[...o.querySelectorAll(kc)].filter(r=>r.id!=="spro-grade");return e.length>0&&e.some(r=>r.classList.contains("displayNone"))}function wn(o,e,r=o.defaultView?.MutationObserver){let t=()=>e.toggleAttribute(Oc,Lc(o));if(t(),!r)return()=>{};let a=new r(t);return a.observe(o.body??o.documentElement,{attributes:!0,attributeFilter:["class"],subtree:!0}),()=>a.disconnect()}var Ic=/^\s*\[( |x|X)\]\s?(.*)$/;function Lo(o){return o.replace(/\r\n?/g,`
`).split(`
`).map(e=>{let r=Ic.exec(e);return r?{marca:r[1]!==" ",texto:r[2]}:{marca:null,texto:e}})}function Ge(o){return o.map(e=>e.marca===null?e.texto:`${e.marca?"[X]":"[ ]"} ${e.texto}`).join(`
`)}function Xr(o,e){let r=new Set(e.filter(a=>a>=0&&a<o.length));if(!r.size)return[...o];let t=[...r].every(a=>o[a].marca!==null);return o.map((a,n)=>r.has(n)?{...a,marca:t?null:a.marca??!1}:a)}function Ue(o,e){return o.map((r,t)=>t===e&&r.marca!==null?{...r,marca:!r.marca}:r)}function Dn(o){return Lo(o).filter(e=>e.marca!==null||e.texto.trim()).map(e=>e.marca===null?e.texto:`${e.marca?"\u2611":"\u2610"} ${e.texto}`).join(" / ")}var Qe="data-tip",Mn="data-tip-nota",Nc="data-tip-autor",Be=0,Rc=`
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
`,Cn=o=>o.nodeType===1,Tc=o=>o.some(e=>Cn(e)&&(e.id==="spro-grade"||e.classList.contains("spro-grade-botao")));function Jr(o){if(!Tc(o))return null;for(let e of o)if(Cn(e)){if(e.id==="spro-grade")return null;if(e.hasAttribute(Qe)||e.hasAttribute(Mn)||e.hasAttribute("title"))return e}return null}function Vo(o){let e=o.getAttribute("title");return e&&(o.hasAttribute(Qe)||o.setAttribute(Qe,e),!o.hasAttribute("aria-label")&&!(o.textContent??"").trim()&&o.setAttribute("aria-label",e.split(`
`)[0]),o.removeAttribute("title")),o.getAttribute(Qe)??""}function $c(o,e,r){let t=o.ownerDocument,a=t.createElement("div");a.className="nota";for(let n of Lo(e)){if(n.marca===null&&!n.texto.trim())continue;let s=t.createElement("div");s.className="nota-l",n.marca!==null&&s.setAttribute("data-t",n.marca?"x":"o"),s.textContent=n.texto,a.append(s)}if(r){let n=t.createElement("div");n.className="nota-autor",n.textContent=r,a.append(n)}o.replaceChildren(a)}var Kr=null;function On(o){let e=a=>{if(a.nodeType!==1)return;let n=a;n.hasAttribute("title")&&Vo(n);for(let s of Array.from(n.querySelectorAll("[title]")))Vo(s)};if(e(o.nodeType===11?o.host:o),o.nodeType===11)for(let a of Array.from(o.querySelectorAll("[title]")))Vo(a);let r=(o.ownerDocument??o).defaultView?.MutationObserver;if(!r)return()=>{};let t=new r(a=>{for(let n of a)if(n.type==="attributes")e(n.target);else for(let s of Array.from(n.addedNodes))e(s);Kr?.()});return t.observe(o,{attributes:!0,attributeFilter:["title"],childList:!0,subtree:!0}),()=>t.disconnect()}function zc(o){let e=[],r=o;for(;r;)e.push(r),r=r.nodeType===11?r.host??null:r.parentNode;return e}function _c(o,e,r){let a=o.bottom+8,n=!1;a+e.altura>r.h-4&&o.top-8-e.altura>=4&&(a=o.top-8-e.altura,n=!0);let s=o.left+o.width/2-e.largura/2;return s=Math.max(4,Math.min(s,r.w-e.largura-4)),{x:Math.round(s),y:Math.round(Math.max(4,a)),acima:n}}function kn(o,e=()=>!1){let r=o.defaultView;if(!r)return()=>{};let t=o.createElement("div");t.id="spro-dica-host";let a=t.attachShadow({mode:"open"}),n=o.createElement("style");n.textContent=Rc;let s=o.createElement("div");s.className="dica",s.setAttribute("role","tooltip"),s.hidden=!0,s.setAttribute("popover","manual"),a.append(n,s),o.documentElement.append(t);let i=null,c,l=!1,u=null;function m(){clearTimeout(c),i=null,l=!1,s.classList.remove("on"),s.hidden=!0;try{s.matches?.(":popover-open")&&s.hidePopover()}catch{}}function p(){if(!i||!i.isConnected)return y();let O=i.getAttribute(Mn),x=O!==null?O:Vo(i);if(!x)return m();O!==null?$c(s,O,i.getAttribute(Nc)??""):s.textContent=x,s.classList.toggle("claro",!e()),s.hidden=!1;try{typeof s.showPopover=="function"&&!s.matches(":popover-open")&&s.showPopover()}catch{}let M=i.getBoundingClientRect(),C=s.getBoundingClientRect(),D=_c(M,{largura:C.width,altura:C.height},{w:r.innerWidth,h:r.innerHeight});s.style.left=`${D.x}px`,s.style.top=`${D.y}px`,s.classList.add("on"),l=!0}function b(O,x){let M=o.elementFromPoint(O,x);for(let C=0;C<4&&M?.shadowRoot;C++){let D=M.shadowRoot.elementFromPoint(O,x);if(!D||D===M)break;M=D}return M}function y(){if(!u)return m();let O=b(u.x,u.y),x=O?Jr(zc(O)):null;if(x===i&&i?.isConnected)return;let M=l;m(),x&&(Vo(x),i=x,M||Be===0?p():c=setTimeout(p,Be))}Kr=()=>{i&&!i.isConnected&&y()};let E=O=>{let x=O;typeof x.clientX=="number"&&(u={x:x.clientX,y:x.clientY});let M=Jr(O.composedPath());M===i&&i?.isConnected||(m(),M&&(Vo(M),i=M,Be>0?c=setTimeout(p,Be):p()))},h=O=>{let x=Jr(O.composedPath());!x||!x.matches?.(":focus-visible")||(m(),Vo(x),i=x,p())},w=()=>m();return o.addEventListener("pointerover",E,!0),o.addEventListener("mouseover",E,!0),o.addEventListener("pointermove",E,!0),o.addEventListener("mousemove",E,!0),o.addEventListener("focusin",h,!0),o.addEventListener("focusout",m,!0),o.addEventListener("pointerdown",m,!0),o.addEventListener("keydown",m,!0),o.addEventListener("scroll",m,!0),o.documentElement.addEventListener("pointerleave",w),()=>{m(),Kr=null,o.removeEventListener("pointerover",E,!0),o.removeEventListener("mouseover",E,!0),o.removeEventListener("pointermove",E,!0),o.removeEventListener("mousemove",E,!0),o.documentElement.removeEventListener("pointerleave",w),o.removeEventListener("focusin",h,!0),o.removeEventListener("focusout",m,!0),o.removeEventListener("pointerdown",m,!0),o.removeEventListener("keydown",m,!0),o.removeEventListener("scroll",m,!0),t.remove()}}function qc(o){let e=o.head?.querySelector(":scope > meta");return!!e&&e.getAttribute("name")==="seipro-modulo"}function Ln(o,e){return qc(o)?e.SEIPRO_MODULO===void 0:!1}function In(o,e){return new Promise(r=>{let t=()=>!!o.head?.firstElementChild;if(o.readyState!=="loading"||t()){r(Ln(o,e));return}let a=null,n=()=>{a?.disconnect(),a=null,o.removeEventListener("DOMContentLoaded",n),r(Ln(o,e))},s=e.MutationObserver;s&&o.documentElement&&(a=new s(()=>{t()&&n()}),a.observe(o.documentElement,{childList:!0,subtree:!0})),o.addEventListener("DOMContentLoaded",n)})}function Xe(o,e){let r=o.documentElement,t=o.head;t&&t.parentNode===r?r.insertBefore(e,t):(t??r).appendChild(e)}var io="data-spro-grade",Po="data-spro-grade-pronta",be="data-spro-grade-escuro",Wr="spro_grade",Yr="spro-grade-pre",Hc=1500,Vc=1e4,Fc="#tblProcessosRecebidos, #tblProcessosGerados, #tblProcessosDetalhado";function jc(){let o=Fc.split(", ").map(t=>`html[${io}] ${t}`).join(`,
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
html[${io}][${be}]:not([${Po}]) #divTabelaProcesso::before,
html[${io}][${be}]:not([${Po}]) #frmProcedimentoControlar:not(:has(#divTabelaProcesso))::before { --spro-sk: #2c333b; --spro-sk-2: #232a31; }
@keyframes spro-grade-pulso { 0%, 100% { opacity: 1; } 50% { opacity: 0.55; } }
@media (prefers-reduced-motion: reduce) {
  html[${io}]:not([${Po}]) #divTabelaProcesso::before,
  html[${io}]:not([${Po}]) #frmProcedimentoControlar:not(:has(#divTabelaProcesso))::before { animation: none; }
}`}function Nn(o){try{return o.getItem(Wr)==="1"}catch{return!1}}function Je(o,e){try{e?o.setItem(Wr,"1"):o.removeItem(Wr)}catch{}}function Ke(o,e){let r=o.documentElement;if(r.setAttribute(io,"1"),r.removeAttribute(Po),e?r.setAttribute(be,"1"):r.removeAttribute(be),!o.getElementById(Yr)){let t=o.createElement("style");t.id=Yr,t.textContent=jc(),Xe(o,t)}}function We(o){let e=o.documentElement;e.removeAttribute(io),e.removeAttribute(Po),e.removeAttribute(be),o.getElementById(Yr)?.remove()}var Fo=o=>o.documentElement.hasAttribute(io);function Zr(o){o.documentElement.setAttribute(Po,"1")}function Ye(o,e={setTimeout:(r,t)=>setTimeout(r,t),clearTimeout:r=>clearTimeout(r)}){let r=!1,t,a=s=>{r||(r=!0,e.clearTimeout(n),e.clearTimeout(t),o(s))},n=e.setTimeout(()=>a("teto"),Vc);return{iniciarContagem(){r||(t=e.setTimeout(()=>a("prazo"),Hc))},pronta(){r=!0,e.clearTimeout(n),e.clearTimeout(t)},falhou:s=>a(s),encerrada:()=>r}}var Rn="http://www.w3.org/2000/svg",Gc={grade:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M3.5 9.5h17M9 9.5v10M3.5 14.5h17"}]],quadro:[["rect",{x:"3.5",y:"4.5",width:"4.6",height:"15",rx:"1.2"}],["rect",{x:"9.7",y:"4.5",width:"4.6",height:"9",rx:"1.2"}],["rect",{x:"15.9",y:"4.5",width:"4.6",height:"12",rx:"1.2"}]],lista:[["path",{d:"M8 6.5h12M8 12h12M8 17.5h12M4 6.5h.01M4 12h.01M4 17.5h.01"}]],agrupar:[["path",{d:"M4 6h16M4 12h10M4 18h13"}],["path",{d:"M18 10l3 2-3 2"}]],colunas:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M9.2 4.5v15M14.8 4.5v15"}]],disquete:[["path",{d:"M5 4.5h11l3.5 3.5v11a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 19z"}],["path",{d:"M8 4.5v5h7v-5M8 20v-6h8v6"}]],densidade:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]],semPessoa:[["circle",{cx:"12",cy:"8.5",r:"3.6"}],["path",{d:"M5 20c.8-3.6 3.5-5.5 7-5.5s6.2 1.9 7 5.5M4 4l16 16"}]],olhoFechado:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}],["path",{d:"M4 4l16 16"}]],recebido:[["path",{d:"M4 13.5l2.2-7A1.6 1.6 0 0 1 7.7 5.4h8.6a1.6 1.6 0 0 1 1.5 1.1l2.2 7"}],["path",{d:"M4 13.5V18a1.6 1.6 0 0 0 1.6 1.6h12.8A1.6 1.6 0 0 0 20 18v-4.5h-4.6a3.4 3.4 0 0 1-6.8 0z"}]],gerado:[["path",{d:"M14 3.5H7.5A1.5 1.5 0 0 0 6 5v14a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19V7.5z"}],["path",{d:"M14 3.5V7.5h4M9.5 14.5h5M9.5 17h3"}],["path",{d:"M9.5 11.5l2-2 2 2M11.5 9.5v3.5"}]],novaGuia:[["path",{d:"M14 4.5h5.5V10M19.5 4.5L11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],prioridade:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M12 7.5v5.5M12 16.4h.01"}]],seta:[["path",{d:"M6 9l6 6 6-6"}]],setaDireita:[["path",{d:"M9 6l6 6-6 6"}]],desfazer:[["path",{d:"M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"}]],bloquear:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],cadeado:[["rect",{x:"5",y:"10.5",width:"14",height:"9.5",rx:"2"}],["path",{d:"M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"}]],informacao:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M12 11v5M12 8h.01"}]]};function po(o,e=16,r=document){let t=r.createElementNS(Rn,"svg"),a={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[n,s]of Object.entries(a))t.setAttribute(n,s);for(let[n,s]of Gc[o]){let i=r.createElementNS(Rn,n);for(let[c,l]of Object.entries(s))i.setAttribute(c,l);t.append(i)}return t}var Ze="spro-grade-botao",Uc="#processosSEIPro .titlePanelHome, #processosSEIPro #divInfraBarraLocalizacao, #divInfraBarraLocalizacao.titlePanelHome, #divInfraBarraLocalizacao",Bc="Usar o Novo Controle de Processos",Qc="Voltar \xE0 vis\xE3o nativa do SEI";function Xc(o,e,r){let t=o.querySelector(Uc);if(!t)return!1;let a=e?Qc:Bc,n=t.querySelector(`.${Ze}`);n||(n=o.createElement("button"),n.type="button",n.className=Ze,n.append(po("grade",18,o)),t.append(n));let s=[...t.children].filter(i=>i.classList.contains("spro-pnl-botao")).at(-1);return s&&s.compareDocumentPosition(n)&2&&s.after(n),n.setAttribute("data-tip",a),n.removeAttribute("title"),n.setAttribute("aria-label",a),n.setAttribute("aria-pressed",String(e)),!0}function $n(o,e){let r=t=>{(t.composedPath?.()[0]??t.target)?.closest?.(`.${Ze}`)&&(t.preventDefault(),t.stopPropagation(),e())};return o.addEventListener("click",r,!0),()=>o.removeEventListener("click",r,!0)}var Tn=o=>{for(let e of o.querySelectorAll(`.${Ze}`))e.remove()};function or(o,e,r){let t=()=>Xc(o,e(),r);t();let a=o.defaultView?.MutationObserver;if(!a||!o.body)return()=>Tn(o);let n=!1,s=new a(()=>{n||(n=!0,queueMicrotask(()=>{n=!1,s.disconnect(),t(),s.observe(o.body,{childList:!0,subtree:!0})}))});return s.observe(o.body,{childList:!0,subtree:!0}),()=>{s.disconnect(),Tn(o)}}function J(o){return o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim()}var Jc=/<div(?: style="text-decoration: line-through;")?><i class="(far fa-square|fas fa-check-square)"><\/i> ?([\s\S]*?)<\/div>/g;function Kc(o){return o.includes("<div")?o.replace(Jc,(e,r,t)=>`
${r==="far fa-square"?"[ ]":"[X]"} ${t}
`).replace(/\n{2,}/g,`
`).trim():o}var Wc=/^Anota[\u00e7c][\u00e3a]o( com prioridade)?\s+\/\s+([\s\S]*)\s+\/\s+(.*)$/i;function zn(o){let e=o.querySelector('a[href*="acao=anotacao_registrar"]');if(!e)return null;let r=e.querySelector("img")?.getAttribute("src")??"",t=/anotacao2\.|prioridade/i.test(r),a=Wc.exec(e.getAttribute("aria-label")??"");if(a){let i=j(a[2]).replace(/\r\n?/g,`
`).trim();return i?{texto:i,autor:a[3].trim(),prioridade:!!a[1]||t}:null}let n=go(e.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];if(typeof n?.[0]!="string")return null;let s=Kc(V(n[0])).trim();return s?{texto:s,autor:V(n[1]).trim(),prioridade:t}:null}function _n(o,e,r){if(e){let a={idProcedimento:o,origem:"nativo",vencimento:e.data,idControlePrazo:e.idControlePrazo,sigla:e.sigla,linkNativo:e.link,...e.concluidoEm?{concluidoEm:e.concluidoEm}:{}};return r?.vencimento&&r.data===e.data?{...a,origem:"ambos",hora:r.hora,texto:r.texto||void 0}:a}if(!r)return null;let t={idProcedimento:o,origem:"marcador",hora:r.hora,texto:r.texto||void 0};return r.vencimento?{...t,vencimento:r.data}:{...t,inicio:r.data}}var Yc='a[href*="acao=controle_prazo_definir"]',Zc=/^Controle de Prazo\s*\/\s*(\S+)\s+(\d{2})\/(\d{2})\/(\d{4})\s*\(([^)]*)\)\s*$/s,qn=(o,e,r)=>`${r}-${e}-${o}`;function ol(o){let e=o.trim().toLowerCase(),r=/^conclu[i\u00ED]do em (\d{2})\/(\d{2})\/(\d{4})$/.exec(e);return r?{estado:"concluido",concluidoEm:qn(r[1],r[2],r[3])}:/^at[e\u00E9] hoje$/.test(e)?{estado:"hoje"}:/^atrasado \d+ dias?$/.test(e)?{estado:"atrasado"}:/^\d+ dias?$/.test(e)?{estado:"noPrazo"}:null}function ot(o){let e=o.querySelector(Yc);if(!e)return null;let r=e.getAttribute("aria-label")??"";if(!r){let l=go(e.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];typeof l?.[0]=="string"&&(r=`Controle de Prazo / ${V(l[0])}`)}let t=Zc.exec(j(r).replace(/\s+/g," ").trim());if(!t)return null;let a=ol(t[5]);if(!a)return null;let n=j(e.getAttribute("href")??""),s=Z(n),i=s.get("id_controle_prazo")??"",c=s.get("id_procedimento")??o.id.replace(/^P/,"");return!i||!c?null:{idControlePrazo:i,idProcedimento:c,sigla:t[1],data:qn(t[2],t[3],t[4]),link:n,...a}}var Hn=/(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{4})/,Vn=/\b([01]?\d|2[0-3]):([0-5]\d)\b/,Fn=new RegExp("(?<!\\p{L})at[e\\u00E9](?!\\p{L})","iu");function el(o,e,r){let t=`${r}-${e}-${o}`;try{return Ko(Re(t))===t?t:null}catch{return null}}var rl=o=>o.padStart(2,"0");function et(o){let e=o.replace(/\r\n?/g,`
`),r=Hn.exec(e);if(!r)return null;let t=el(r[1],r[2],r[3]);if(!t)return null;let a=Vn.exec(e),n=a?`${rl(a[1])}:${a[2]}`:void 0,s=Fn.test(e),i=e.replace(Fn,"").replace(Hn,"");return a&&(i=i.replace(Vn,"")),i=i.replace(/[ \t]+/g," ").replace(/^[ \t]*\n+|\n+[ \t]*$/g,"").trim(),{data:t,hora:n,vencimento:s,texto:i}}function jn(o){let e=[];for(let r of o.querySelectorAll('a[href*="acao=andamento_marcador_gerenciar"]')){let t=go(r.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];typeof t?.[0]=="string"&&e.push({texto:V(t[0]),nome:V(t[1])})}return e}function tl(o,e){let r=/Tipo (.*?)(?: \/ Especifica|$)/.exec(o)?.[1]?.trim()??"",t=/Especifica\S* (.*)$/.exec(o)?.[1]?.trim()??"";if(r)return{tipo:r,especificacao:t};let a=go(e.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];return a&&a.length>=2?{tipo:V(a[1]).trim(),especificacao:V(a[0]).trim()}:{tipo:r,especificacao:t}}function Gn(o,e){let r=o.querySelector("input[type=checkbox]"),t=o.querySelector("a[href*='procedimento_trabalhar']");if(!r||!t)return null;let a=r.getAttribute("aria-label")??"",n=/^Sigiloso\b/.test(a)||/Sigiloso/.test(t.getAttribute("class")??""),s=tl(a,t),i=[...o.querySelectorAll("td")],c=n?[]:[...i[1]?.querySelectorAll("a[aria-label]")??[]].map(l=>l.getAttribute("aria-label")??"");return{idProcedimento:r.getAttribute("value")??Z(t.getAttribute("href")??"").get("id_procedimento")??"",protocolo:r.getAttribute("title")??H(t),grupo:e,tipo:s.tipo,especificacao:n?"":s.especificacao,sigiloso:n,novo:/NaoVisualizado/.test(t.getAttribute("class")??""),atribuido:H(i[i.length-1]).replace(/^\(|\)$/g,""),sinais:c,documentoNovo:!!i[1]?.querySelector("img[src*='exclamacao']")||c.some(l=>/documento foi inclu/i.test(l))}}var al=/marcador_([a-z0-9_]+)\.svg/i,nl=/\b(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?\b/;function Un(o){let e=nl.exec(o);if(!e)return;let r=new Date(Number(e[3]),Number(e[2])-1,Number(e[1]),Number(e[4]??0),Number(e[5]??0),Number(e[6]??0)).getTime();return Number.isFinite(r)?r:void 0}function sl(o){let e=[];for(let r of o.querySelectorAll('a[href*="acao=andamento_marcador_gerenciar"]')){let t=go(r.getAttribute("onmouseover")??"","infraTooltipMostrar")[0],a=j(r.getAttribute("aria-label")??"").trim(),n=/^Marcador\s*\/\s*(.*)$/s.exec(a),s=(typeof t?.[1]=="string"&&t[1]?V(t[1]):n?.[1]??"").trim();if(!s)continue;let i=typeof t?.[0]=="string"?V(t[0]).trim():"",c=Un(a)??Un(i);e.push({nome:s,cor:al.exec(r.querySelector("img")?.getAttribute("src")??"")?.[1]??"",texto:i,...c!==void 0?{dataHora:c}:{}})}return e}function il(o){let e=[];for(let r of o.querySelectorAll("a")){let t=r.querySelector("img")?.getAttribute("src")??"",a=/retorno_(programado|aguardando)(\d)?\.svg/.exec(t);if(!a)continue;let n=j(r.getAttribute("aria-label")??"").trim();e.push({tipo:a[1],descricao:n,atrasado:a[2]==="3"||/atrasad/i.test(n)})}return e}function cl(o){let e=o.querySelector('a[href*="acao=procedimento_atribuicao_listar"], a.ancoraSigla'),r=e?.textContent?.trim();if(!e||!r)return;let t=j(e.getAttribute("title")??"").replace(/^Atribu[i\u00ED]do para\s+/i,"").trim();return{sigla:r,nome:t||r}}function rt(o,e){let r=Gn(o,e.grupo);if(!r?.idProcedimento)return null;let t=sl(o),a=null;for(let h of jn(o)){let w=et(h.texto);if(w){a=w;break}}let n={id:r.idProcedimento,protocolo:r.protocolo,grupo:e.grupo,tipo:r.tipo,especificacao:r.especificacao,sigiloso:r.sigiloso,naoVisualizado:r.novo,marcadores:t,retornos:il(o),acompanhamentoEspecial:!!o.querySelector('a[href*="acao=acompanhamento"] , img[src*="acompanhamento_especial"], .acompanhamentoesp_icon'),documentoNovo:r.documentoNovo,pagina:e.pagina,naPaginaAtual:e.naPaginaAtual},s=o.querySelector('a[href*="acao=procedimento_trabalhar"]')?.getAttribute("onmouseover")??"";/\(URGENTE\)/.test(s)&&(n.urgente=!0),/\(TRANCADO\)/.test(s)&&(n.trancado=!0);let i=o.querySelector(".acompanhamentoesp_icon");if(i){let h=go(i.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];typeof h?.[1]=="string"&&h[1]&&(n.acompanhamentoGrupo=V(h[1]))}let c=o.querySelector('a[href*="acao=procedimento_trabalhar"]')?.getAttribute("href");c&&(n.link=j(c));let l=o.querySelector('a[href*="acao=andamento_marcador_gerenciar"]')?.getAttribute("href");l&&!r.sigiloso&&(n.linkMarcadores=j(l));let u=o.querySelector('img[src*="exclamacao"]'),m=u?.closest("a")??u;if(m){let h=go(m.getAttribute("onmouseover")??"","infraTooltipMostrar")[0],w=((typeof h?.[0]=="string"&&h[0]?V(h[0]):"")||j(m.getAttribute("aria-label")??"")||j(m.getAttribute("title")??"")||j(u?.getAttribute("title")??"")||j(u?.getAttribute("alt")??"")).trim();w&&(n.documentoNovoDica=w)}let p=o.querySelector('a[href*="andamento_situacao_gerenciar"]');if(p){let h=go(p.getAttribute("onmouseover")??"","infraTooltipMostrar")[0],w=((typeof h?.[0]=="string"&&h[0]?V(h[0]):"")||j(p.getAttribute("aria-label")??"")).trim();w&&(n.pontoControle=w)}let b=cl(o);b&&(n.atribuicao=b);let y=zn(o);y&&(n.anotacao=y);let E=_n(n.id,ot(o),a);return E&&(n.prazo=E),n}var Qn="#tblProcessosRecebidos, #tblProcessosGerados, #tblProcessosDetalhado",ll={recebidos:"tblProcessosRecebidos",gerados:"tblProcessosGerados"},dl=[[/^tipo( do processo)?$/,"tipo"],[/^especificacao$/,"especificacao"],[/^(atribuicao|atribuido( para)?|responsavel)$/,"atribuicao"],[/^marcador(es)?$/,"marcador"],[/^prioridade$/,"prioridade"],[/^interessados?$/,"interessados"],[/^observacao$/,"observacao"],[/^ultima mov/,"ultimaMov"]];function ul(o){let e=new Map;return[...(o.querySelector("thead tr")??[...o.querySelectorAll("tr")].find(t=>t.querySelector("th")))?.children??[]].forEach((t,a)=>{let n=J(t.textContent??""),s=dl.find(([i])=>i.test(n));s&&e.set(a,s[1])}),e}function Bn(o){let e=(o?.querySelector("caption")?.textContent??"").replace(/\s+/g," "),r=Number(/(\d+)\s+registro/.exec(e)?.[1]??0),t=/(\d+)\s+a\s+(\d+)\s*\)?/.exec(e);return{total:r,porPagina:t?Number(t[2])-Number(t[1])+1:0}}function pl(o,e,r){if(!r.size)return;let t=[...e.children];for(let[a,n]of r){let s=(t[a]?.textContent??"").replace(/\s+/g," ").trim();if(s)if(n==="tipo"&&!o.tipo)o.tipo=s;else if(n==="especificacao"&&!o.especificacao&&!o.sigiloso)o.especificacao=s;else if(n==="atribuicao"&&!o.atribuicao){let i=s.replace(/^\(|\)$/g,"");o.atribuicao={sigla:i,nome:i}}else if(n==="marcador"&&!o.marcadores.length)o.marcadores=[{nome:s,cor:"",texto:""}];else{if(o.sigiloso&&(n==="interessados"||n==="observacao"))continue;if(n==="prioridade")o.prioridade=s;else if(n==="interessados")o.interessados=s;else if(n==="observacao")o.observacao=s;else if(n==="ultimaMov"){let i=/(\d{2})\/(\d{2})\/(\d{4})/.exec(s);i&&(o.ultimaMov=`${i[3]}-${i[2]}-${i[1]}`)}}}}function ml(o){let e=o.querySelector("input[type=checkbox]")?.getAttribute("name")??"";return/^chkGerados/i.test(e)?"gerados":"recebidos"}function Yo(o,e={}){let r=e.pagina??0,t=e.naPaginaAtual??!0,a=[],n={recebidos:0,gerados:0},s={recebidos:0,gerados:0},i=o.getElementById("tblProcessosDetalhado"),c=new Set,l=p=>{p&&!c.has(p.id)&&(c.add(p.id),a.push(p))};for(let p of["recebidos","gerados"]){let b=o.getElementById(ll[p]),{total:y,porPagina:E}=Bn(b);n[p]=y,s[p]=E;for(let h of b?.querySelectorAll('tr[id^="P"]')??[]){let w=h.classList.contains("typeGerados")?"gerados":p;l(rt(h,{grupo:w,pagina:r,naPaginaAtual:t}))}}if(i){let p=ul(i),{total:b,porPagina:y}=Bn(i);for(let E of i.querySelectorAll("tr")){if(!E.querySelector('a[href*="procedimento_trabalhar"]'))continue;let h=ml(E),w=rt(E,{grupo:h,pagina:r,naPaginaAtual:t});w&&!c.has(w.id)&&(pl(w,E,p),l(w),n[h]=Math.max(n[h],b),s[h]=Math.max(s[h],y))}}let u=p=>o.getElementById(p)?.getAttribute("value")??"",m={recebidos:{itens:u("hdnRecebidosItens"),hash:u("hdnRecebidosItensHash")},gerados:{itens:u("hdnGeradosItens"),hash:u("hdnGeradosItensHash")},detalhado:{itens:u("hdnDetalhadoItens"),hash:u("hdnDetalhadoItensHash")}};return{processos:a,totais:n,porPagina:s,visao:i?"detalhada":"resumida",selecoes:m}}var fl=/\b(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})(?::(\d{2}))?\b/;function gl(o){let e=fl.exec(o);if(!e)return;let r=new Date(Number(e[3]),Number(e[2])-1,Number(e[1]),Number(e[4]),Number(e[5]),Number(e[6]??0)).getTime();return Number.isFinite(r)?r:void 0}function hl(o){let e={};for(let r of o.querySelectorAll("tr.infraTrClara, tr.infraTrEscura, table.infraTable tr")){let t=[...r.children].filter(i=>i.tagName==="TD");if(t.length<3)continue;let a="",n;for(let i of t){let c=(i.textContent??"").replace(/\u00A0/g," ").replace(/\s+/g," ").trim();if(!a&&i.querySelector('img[src*="marcador_"]')&&(a=c||(i.querySelector("img")?.getAttribute("title")??"").trim()),n===void 0){let l=gl(c);l!==void 0&&(n=l)}}if(!a||n===void 0)continue;let s=J(a);(e[s]===void 0||n>e[s])&&(e[s]=n)}return e}async function Xn(o,e,r){if(!e.linkMarcadores)return null;try{let t=await o.http.obter(e.linkMarcadores,{sinal:r}),a=hl(t.doc);return Object.keys(a).length?a:null}catch(t){return t instanceof R&&(t.codigo==="SEI_SIGILOSO"||t.codigo==="SEI_ACAO_INDISPONIVEL"||t.codigo==="SEI_NAO_ENCONTRADO"||t.codigo==="CANCELADO"),null}}var bl=60;async function Jn(o,e,r={}){let t=r.maxPaginas??bl,a=[],n=new Set(o.processos.map(l=>l.id)),s=!0,i,c=!1;try{for(let l of["recebidos","gerados"]){let u=o.totais[l],m=o.processos.filter(y=>y.grupo===l).length,p=o.porPagina[l]||m||1,b=Math.max(1,Math.ceil(u/p));for(let y=1;m<u;y+=1){if(r.sinal?.aborted)return s=!1,{processos:a,completo:s,...i?{erro:i}:{}};if(y>=t){s=!1;break}c=!0;let E=await e.pagina(l,y,r.sinal),h=Yo(E,{pagina:y,naPaginaAtual:!1}),w=h.processos.filter(O=>O.grupo===l&&!n.has(O.id));if(!w.length)break;for(let O of w)n.add(O.id);m+=w.length,a.push(...w),h.visao==="detalhada"?r.aoSelecao?.("detalhado",y,h.selecoes.detalhado):r.aoSelecao?.(l,y,h.selecoes[l]),r.aoPagina?.(w),r.aoProgresso?.({grupo:l,paginasLidas:y+1,paginasTotal:b,processos:m,total:u})}m<u&&(s=!1)}}catch(l){s=!1,i=l instanceof Error?l.message:String(l)}finally{if(c)try{await e.restaurar()}catch(l){i??=`N\xE3o foi poss\xEDvel voltar \xE0 primeira p\xE1gina: ${l instanceof Error?l.message:String(l)}`}}return{processos:a,completo:s,...i?{erro:i}:{}}}var vl=["hdnRecebidosItensSelecionados","hdnGeradosItensSelecionados","hdnRecebidosItemId","hdnGeradosItemId","hdnDetalhadoItensSelecionados","hdnDetalhadoItemId"];function tt(o,e,r="resumida"){let t="#frmProcedimentoControlar",a=()=>({hdnRecebidosPaginaAtual:"0",hdnGeradosPaginaAtual:"0",hdnDetalhadoPaginaAtual:"0",...Object.fromEntries(vl.map(n=>[n,""]))});return{async pagina(n,s,i){let c=r==="detalhada"?"hdnDetalhadoPaginaAtual":n==="recebidos"?"hdnRecebidosPaginaAtual":"hdnGeradosPaginaAtual";return(await B.de(e,t,o).definir({...a(),[c]:String(s)}).enviar({sinal:i,aceitarValidacao:!0})).doc},async restaurar(n){await B.de(e,t,o).definir(a()).enviar({sinal:n,aceitarValidacao:!0})},restaurarAoSair(){try{let n=B.de(e,t,o);fetch(o.absoluta(n.action),{method:"POST",keepalive:!0,credentials:"include",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams(n.definir(a()).pares()).toString()}).catch(()=>{})}catch{}}}}var xl=30*6e4,Kn=5e3,at=()=>({vistoEm:{}});function Yn(o){if(!o||typeof o!="object")return at();let e=o,r={};if(e.vistoEm&&typeof e.vistoEm=="object")for(let[i,c]of Object.entries(e.vistoEm))typeof c=="number"&&Number.isFinite(c)&&c>0&&(r[i]=c);let t=i=>typeof i=="number"&&Number.isFinite(i)?i:void 0,a={vistoEm:r},n=t(e.visitaAtual),s=t(e.visitaAnterior);return n!==void 0&&(a.visitaAtual=n),s!==void 0&&(a.visitaAnterior=s),a}function Zn(o,e){return o.visitaAtual===void 0?{...o,visitaAtual:e}:e-o.visitaAtual>xl?{...o,visitaAnterior:o.visitaAtual,visitaAtual:e}:o}function nt(o,e,r,t){let a={...o.vistoEm};for(let s of e)a[s]===void 0&&(a[s]=r);if(t){let s=new Set(e);for(let i of Object.keys(a))s.has(i)||delete a[i]}let n=Object.keys(a);if(n.length>Kn)for(let s of n.sort((i,c)=>a[c]-a[i]).slice(Kn))delete a[s];return{...o,vistoEm:a}}function os(o,e){return o.map(r=>e.vistoEm[r.id]!==void 0?{...r,vistoEm:e.vistoEm[r.id]}:r)}function Zo(o){if(o===null)return"";if(o<1)return"hoje";if(o===1)return"1 dia";if(o<60)return`${o} dias`;let e=Math.floor(o/30);return e<24?`${e} meses`:`${Math.floor(o/365)} anos`}var es="Contado desde a primeira vez que o SEI Pro viu o processo nesta unidade (o SEI n\xE3o informa a data de chegada).";var er=o=>`${o} ${Math.abs(o)===1?"dia":"dias"}`,rs=Number.MAX_SAFE_INTEGER;function st(o,e){let r=[e];return o.hora&&o.vencimento&&(r[0]=e.replace(/\.$/,"")+` \xE0s ${o.hora}.`),o.texto&&r.push(o.texto),o.sigla&&r.push(`Definido por ${o.sigla} no controle de prazo do SEI.`),r.join(`
`)}function ts(o,e){let r=o.vencimento;if(o.concluidoEm&&r)return{situacao:"concluido",texto:`conclu\xEDdo em ${xo(o.concluidoEm).slice(0,5)}`,dica:st(o,`Prazo de ${xo(r)} conclu\xEDdo em ${xo(o.concluidoEm)}.`),ordem:rs,sorter:`${r} 23:59:59`};if(r){let s=qo(e,r),i=`${r} ${o.hora??"23:59"}:00`,c=st(o,`Vence em ${xo(r)}.`);return s===0?{situacao:"hoje",texto:"vence hoje",dica:c,ordem:0,sorter:i}:s<0?{situacao:"atrasado",texto:`${er(-s)} de atraso`,dica:c,ordem:s,sorter:i}:{situacao:"noPrazo",texto:`vence em ${er(s)}`,dica:c,ordem:s,sorter:i}}let t=o.inicio??e,a=qo(t,e);return{situacao:"desde",texto:a===0?"hoje":a>0?`h\xE1 ${er(a)}`:`em ${er(-a)}`,dica:st(o,`Contando desde ${xo(t)}.`),ordem:rs-1,sorter:`${t} ${o.hora??"23:59"}:00`}}function ho(o,e){return o.prazo?ts(o.prazo,e.hoje):null}function So(o,e){return o.vistoEm===void 0?null:Math.max(0,Math.floor((e.agora-o.vistoEm)/864e5))}function No(o,e){return o.ultimaMov?Math.max(0,qo(o.ultimaMov,e.hoje)):null}function as(o,e){return e.visitaAnterior!==void 0&&o.vistoEm!==void 0&&o.vistoEm>e.visitaAnterior}function ve(o,e){let r=ho(o,e);return!r||r.situacao==="concluido"||r.situacao==="desde"?null:r.ordem}var Al=new Intl.Collator("pt-BR",{sensitivity:"base",numeric:!0});function yl(o,e=[]){return[...o.values()].sort((r,t)=>{let a=e.indexOf(r.chave),n=e.indexOf(t.chave);return a>=0||n>=0?(a<0?-1:a)-(n<0?-1:n):Al.compare(r.rotulo,t.rotulo)})}function K(o,e,r,t){let a=o.get(e);return a||(a={chave:e,rotulo:r,itens:[],...t?{tom:t}:{}},o.set(e,a)),a}var oe=[["atrasado","Atrasados","perigo"],["hoje","Vencem hoje","aviso"],["semana","Pr\xF3ximos 7 dias","aviso"],["mes","Pr\xF3ximos 30 dias","neutro"],["depois","Depois de 30 dias","neutro"],["desde","Contando desde uma data","neutro"],["concluido","Prazo conclu\xEDdo","neutro"],["sem","Sem prazo","neutro"]];function xe(o,e){let r=ho(o,e);if(!r)return"sem";if(r.situacao==="concluido")return"concluido";if(r.situacao==="desde")return"desde";if(r.situacao==="atrasado")return"atrasado";if(r.situacao==="hoje")return"hoje";let t=ve(o,e)??0;return t<=7?"semana":t<=30?"mes":"depois"}var ns=[["recente","Chegaram hoje"],["semana","Nos \xFAltimos 7 dias"],["mes","Nos \xFAltimos 30 dias"],["antigo","H\xE1 mais de 30 dias"],["desconhecido","Sem registro"]];function El(o,e){let r=So(o,e);return r===null?"desconhecido":r<1?"recente":r<=7?"semana":r<=30?"mes":"antigo"}function Ro(o,e){return e.map(r=>o.get(r[0])).filter(r=>!!r)}function Ae(o){if(!o.marcadores.length)return;if(o.marcadores.length===1)return o.marcadores[0];let e=o.marcadores[o.marcadores.length-1],r=e.dataHora!==void 0;for(let t=0;t<o.marcadores.length;t++){let a=o.marcadores[t];a.dataHora!==void 0&&(!r||a.dataHora>e.dataHora)&&(e=a,r=!0)}return e}function rr(o,e,r){if(e==="nenhum")return[{chave:"todos",rotulo:"Todos",itens:o}];let t=new Map;for(let a of o)switch(e){case"responsavel":a.atribuicao?K(t,`u:${a.atribuicao.sigla}`,a.atribuicao.nome===a.atribuicao.sigla?a.atribuicao.sigla:`${a.atribuicao.nome} (${a.atribuicao.sigla})`).itens.push(a):K(t,"sem","Sem respons\xE1vel").itens.push(a);break;case"tipo":K(t,`t:${a.tipo||"-"}`,a.tipo||"Sem tipo").itens.push(a);break;case"marcador":{let n=Ae(a);n?K(t,`m:${n.nome}`,n.nome).itens.push(a):K(t,"sem","Sem marcador").itens.push(a);break}case"prazo":{let n=xe(a,r),s=oe.find(i=>i[0]===n);K(t,n,s[1],s[2]).itens.push(a);break}case"situacao":a.naoVisualizado?K(t,"novo","N\xE3o visualizados","aviso").itens.push(a):K(t,"lido","Visualizados").itens.push(a);break;case"grupo":K(t,a.grupo,a.grupo==="recebidos"?"Recebidos":"Gerados").itens.push(a);break;case"anotacao":a.anotacao?.prioridade?K(t,"prio","Anota\xE7\xE3o com prioridade","aviso").itens.push(a):a.anotacao?K(t,"com","Com anota\xE7\xE3o").itens.push(a):K(t,"sem","Sem anota\xE7\xE3o").itens.push(a);break;case"acompanhamento":a.acompanhamentoEspecial?K(t,"com","Em acompanhamento especial").itens.push(a):K(t,"sem","Fora do acompanhamento especial").itens.push(a);break;case"retorno":a.retornos.some(n=>n.atrasado)?K(t,"atrasado","Retorno atrasado","perigo").itens.push(a):a.retornos.some(n=>n.tipo==="aguardando")?K(t,"aguardando","Aguardando retorno").itens.push(a):a.retornos.length?K(t,"programado","Retorno programado").itens.push(a):K(t,"sem","Sem retorno").itens.push(a);break;case"caixa":{let n=El(a,r);K(t,n,ns.find(s=>s[0]===n)[1]).itens.push(a);break}case"autuacao":case"recebimento":case"envio":{let n=mn(r.andamentos?.[a.id]?.[e],r.hoje);K(t,n,Ur.find(s=>s[0]===n)[1]).itens.push(a);break}case"unidadeEnvio":{let n=r.andamentos?.[a.id]?.unidadeEnvio;n?K(t,`u:${n}`,n).itens.push(a):K(t,"sem","Sem informa\xE7\xE3o").itens.push(a);break}}return e==="prazo"?Ro(t,oe):e==="caixa"?Ro(t,ns):e==="autuacao"||e==="recebimento"||e==="envio"?Ro(t,Ur):e==="situacao"?Ro(t,[["novo",""],["lido",""]]):e==="grupo"?Ro(t,[["recebidos",""],["gerados",""]]):e==="anotacao"?Ro(t,[["prio",""],["com",""],["sem",""]]):e==="acompanhamento"?Ro(t,[["com",""],["sem",""]]):e==="retorno"?Ro(t,[["atrasado",""],["aguardando",""],["programado",""],["sem",""]]):yl(t,["sem"])}var it={nenhum:"Sem agrupamento",responsavel:"Respons\xE1vel",tipo:"Tipo de processo",marcador:"Marcador",prazo:"Prazo",situacao:"Visualiza\xE7\xE3o",grupo:"Recebidos e gerados",anotacao:"Anota\xE7\xE3o",acompanhamento:"Acompanhamento especial",retorno:"Retorno programado",caixa:"Tempo na caixa",autuacao:"Data de autua\xE7\xE3o",recebimento:"Data de recebimento",envio:"Data de envio",unidadeEnvio:"Unidade de envio"};var tr=new Intl.Collator("pt-BR",{sensitivity:"base",numeric:!0}),vo="sem";function lt(o,e,r,t={}){let a=new Map,n=(i,c,l,u,m)=>{let p=a.get(i);return p||(p={chave:i,titulo:c,itens:[],aceitaSoltar:l,excedeu:!1,...u?{motivoSomenteLeitura:u}:{},...m?{tom:m}:{}},a.set(i,p)),p};if(e.colunas==="marcador"){if(e.colunasVazias){n(vo,"Sem marcador",!0);for(let i of[...t.marcadores??[]].sort(tr.compare))n(`m:${i}`,i,!0)}for(let i of o){let c=Ae(i);c?n(`m:${c.nome}`,c.nome,!0).itens.push(i):n(vo,"Sem marcador",!0).itens.push(i)}}else if(e.colunas==="responsavel"){n(vo,"Sem respons\xE1vel",!0);for(let i of t.responsaveis??[])n(`u:${i.sigla}`,`${i.nome} (${i.sigla})`,!0);for(let i of o)i.atribuicao?n(`u:${i.atribuicao.sigla}`,`${i.atribuicao.nome} (${i.atribuicao.sigla})`,!0).itens.push(i):n(vo,"Sem respons\xE1vel",!0).itens.push(i)}else if(e.colunas==="prazo"){for(let[i,c,l]of oe)i!=="desde"&&n(i,c,!1,"O prazo \xE9 definido pelo bot\xE3o de prazo, n\xE3o arrastando.",l);for(let i of o){let c=xe(i,r);n(c==="desde"?"sem":c,"",!1).itens.push(i)}}else for(let i of o)n(`t:${i.tipo}`,i.tipo||"Sem tipo",!1,"O tipo do processo n\xE3o muda arrastando.").itens.push(i);let s=[...a.values()];if(e.colunas==="prazo"&&(s=s.filter(i=>i.itens.length||i.titulo)),e.colunas==="marcador"?(e.colunasVazias||(s=s.filter(i=>i.itens.length>0)),s.sort((i,c)=>{let l=c.itens.length-i.itens.length;return l!==0?l:i.chave===vo?1:c.chave===vo?-1:tr.compare(i.titulo,c.titulo)})):e.colunas==="responsavel"?s.sort((i,c)=>i.chave===vo?-1:c.chave===vo?1:tr.compare(i.titulo,c.titulo)):e.colunas==="tipo"&&s.sort((i,c)=>tr.compare(i.titulo,c.titulo)),e.ordemColunas?.length){let i=new Map(e.ordemColunas.map((c,l)=>[c,l]));s.sort((c,l)=>{let u=i.get(c.chave),m=i.get(l.chave);return u!==void 0&&m!==void 0?u-m:u!==void 0?-1:m!==void 0?1:0})}if(e.ordemCartoes)for(let i of s){let c=e.ordemCartoes[pt(e.colunas,i.chave)];if(!c?.length||i.itens.length<2)continue;let l=new Map(c.map((u,m)=>[u,m]));i.itens.sort((u,m)=>{let p=l.get(u.id),b=l.get(m.id);return p!==void 0&&b!==void 0?p-b:p!==void 0?-1:b!==void 0?1:0})}if(e.limite>0)for(let i of s)i.excedeu=i.itens.length>e.limite;return s}function ss(o,e,r){if(e===r)return[...o];let t=o.indexOf(e),a=o.indexOf(r);if(t<0||a<0)return[...o];let n=[...o];return n.splice(t,1),n.splice(a,0,e),n}function ct(o,e,r,t="antes"){let a=[...new Set(o)],n=a.indexOf(e);if(n<0||e===r)return a;let s=[...a];if(s.splice(n,1),r===null)return s.push(e),s;let i=s.indexOf(r);return i<0?(s.push(e),s):(s.splice(t==="depois"?i+1:i,0,e),s)}var dt=500,ut=100,pt=(o,e)=>`${o}|${e}`;function is(o,e,r,t,a){let n=[...new Set(o)],s=new Set(n);for(let c of e)s.has(c)||(n.push(c),s.add(c));if(t!==null)return ct(n,r,t,a);let i=e.filter(c=>c!==r);return i.length?ct(n,r,i[i.length-1],"depois"):ct(n,r,null)}function cs(o,e,r,t){let a=lt(o,{colunas:e.colunas,limite:0,raiasPorResponsavel:!1},r);return new Set(a.find(n=>n.chave===t)?.itens.map(n=>n.id)??[])}function ls(o,e,r,t){let a=(t?r.filter(i=>t.has(i)):r).slice(0,dt),n={};for(let[i,c]of Object.entries(o??{}))i!==e&&(n[i]=c);a.length&&(n[e]=a);let s=Object.keys(n);for(let i of s.slice(0,Math.max(0,s.length-ut)))delete n[i];return Object.keys(n).length?n:void 0}var ar=o=>o.slice(o.indexOf(":")+1);function ds(o,e,r,t){if(r===t)return{ok:!1,motivo:"Mesma coluna."};if(o==="marcador"){if(e.sigiloso)return{ok:!1,motivo:"O SEI Pro n\xE3o altera marcadores de processo sigiloso."};let a=r===vo?void 0:ar(r),n=t===vo?void 0:ar(t);if(a&&!e.marcadores.some(l=>l.nome===a))return{ok:!1,motivo:"O processo j\xE1 n\xE3o tem esse marcador."};let s=n?e.marcadores.some(l=>l.nome===n):!1,i=a?e.marcadores.find(l=>l.nome===a)?.texto:void 0,c={tipo:"marcador",id:e.id,protocolo:e.protocolo};return a&&(c.remover=a),n&&!s&&(c.adicionar=n,i&&(c.texto=i)),!c.remover&&!c.adicionar?{ok:!1,motivo:"Nada a mudar."}:{ok:!0,movimento:c}}return o==="responsavel"?{ok:!0,movimento:{tipo:"atribuicao",id:e.id,protocolo:e.protocolo,para:t===vo?null:ar(t),de:r===vo?null:ar(r)}}:{ok:!1,motivo:"Esta divis\xE3o do quadro \xE9 s\xF3 de leitura."}}function mt(o,e,r={}){if(e.tipo==="atribuicao"){if(e.para===null){let{atribuicao:a,...n}=o;return n}return{...o,atribuicao:{sigla:e.para,nome:r[e.para]??e.para}}}let t=o.marcadores;return e.remover&&(t=t.filter(a=>a.nome!==e.remover)),e.adicionar&&(t=[...t,{nome:e.adicionar,cor:"",texto:e.texto??"",dataHora:Date.now()}]),{...o,marcadores:t}}var ee=["processo","especificacao","tipo","responsavel","marcadores","prazo","anotacao","caixa","parado","sinais"],jo={processo:"Processo",tipo:"Tipo",especificacao:"Especifica\xE7\xE3o",responsavel:"Respons\xE1vel",marcadores:"Marcadores",prazo:"Prazo",anotacao:"Anota\xE7\xE3o",caixa:"Na caixa",parado:"Parado h\xE1",sinais:"Sinais"};var Pl=30,Sl=40,wl=()=>({colunas:"marcador",limite:0,raiasPorResponsavel:!1}),Dl=["processo","especificacao","tipo","responsavel","marcadores","prazo","anotacao"],ft=2;function re(){return{id:"",nome:"Padr\xE3o",busca:"",ordem:[],agrupar:"nenhum",modo:"tabela",colv:ft,colunas:[...Dl],densidade:"confortavel",quadro:wl()}}var Ml=["nenhum","responsavel","tipo","marcador","prazo","situacao","grupo","anotacao","acompanhamento","retorno","caixa","autuacao","recebimento","envio","unidadeEnvio"],Cl=["protocolo","tipo","responsavel","marcador","prazo","caixa","parado","novo"],Ol=["marcador","responsavel","prazo","tipo"];function nr(o){let e=re();if(!o||typeof o!="object")return e;let r=o,t=Array.isArray(r.ordem)?r.ordem.filter(u=>!!u&&typeof u=="object"&&Cl.includes(u.campo)).slice(0,4).map(u=>({campo:u.campo,decrescente:u.decrescente===!0})):[],a=Array.isArray(r.colunas)?[...new Set(r.colunas.filter(u=>ee.includes(u)))]:[];if(a.includes("processo")&&r.colv!==ft&&!a.includes("especificacao")){let u=a.indexOf("processo");a=[...a.slice(0,u+1),"especificacao",...a.slice(u+1)]}let n=r.quadro&&typeof r.quadro=="object"?r.quadro:{},s=Array.isArray(n.ordemColunas)?[...new Set(n.ordemColunas.filter(u=>typeof u=="string"&&u.length>0))].slice(0,200):void 0,i;if(n.ordemCartoes&&typeof n.ordemCartoes=="object"&&!Array.isArray(n.ordemCartoes)){let u={};for(let[m,p]of Object.entries(n.ordemCartoes)){if(!m||!Array.isArray(p))continue;let b=[...new Set(p.filter(y=>typeof y=="string"&&y.length>0))].slice(0,dt);if(b.length&&(u[m]=b),Object.keys(u).length>=ut)break}Object.keys(u).length&&(i=u)}let c=Array.isArray(n.colunasRecolhidas)?[...new Set(n.colunasRecolhidas.filter(u=>typeof u=="string"&&u.length>0))].slice(0,200):void 0,l=typeof n.larguraColuna=="number"&&Number.isFinite(n.larguraColuna)?Math.max(200,Math.min(500,Math.round(n.larguraColuna))):void 0;return{id:typeof r.id=="string"?r.id:"",colv:ft,nome:typeof r.nome=="string"&&r.nome.trim()?r.nome.trim().slice(0,Sl):e.nome,busca:typeof r.busca=="string"?r.busca.slice(0,500):"",ordem:t,agrupar:Ml.includes(r.agrupar)?r.agrupar:"nenhum",modo:r.modo==="quadro"?"quadro":"tabela",colunas:a.length?a:e.colunas,densidade:r.densidade==="compacta"?"compacta":"confortavel",quadro:{colunas:Ol.includes(n.colunas)?n.colunas:"marcador",limite:typeof n.limite=="number"&&n.limite>0?Math.min(99,Math.floor(n.limite)):0,raiasPorResponsavel:n.raiasPorResponsavel===!0,...s?.length?{ordemColunas:s}:{},...i?{ordemCartoes:i}:{},...c?.length?{colunasRecolhidas:c}:{},...l!==void 0?{larguraColuna:l}:{},...n.colunasVazias===!0?{colunasVazias:!0}:{}}}}function ye(o){if(!o.quadro.ordemCartoes)return o;let{ordemCartoes:e,...r}=o.quadro;return{...o,quadro:r}}function us(o,e,r){let t=ye(nr(e)),a=t.id?o.findIndex(s=>s.id===t.id):-1;if(a>=0){let s=[...o];return s[a]=t,{lista:s,visao:t}}if(o.length>=Pl)return null;let n={...t,id:r()};return{lista:[...o,n],visao:n}}var ps=(o,e)=>o.filter(r=>r.id!==e);function ms(o,e){let r=t=>JSON.stringify({...ye(t),id:"",nome:""});return r(o)!==r(e)}var sr="spro_grade_v_ids",ir=o=>`spro_grade_v:${o}`,kl=o=>`spro_grade:${o||"x"}`,Ll=(o,e)=>`spro_grade_and:${o||"x"}:${e||"x"}`,fs=5e3;function Il(){return{visao:re(),idade:at(),recolhidos:[]}}function Nl(o){if(!o||typeof o!="object")return Il();let e=o;return{visao:nr(e.visao),idade:Yn(e.idade),recolhidos:Array.isArray(e.recolhidos)?e.recolhidos.filter(r=>typeof r=="string").slice(0,200):[]}}var Rl=/^\d{4}-\d{2}-\d{2}$/;function Tl(o){if(!o||typeof o!="object")return null;let e=o;if(typeof e.consultadoEm!="number"||!Number.isFinite(e.consultadoEm))return null;let r={consultadoEm:e.consultadoEm};for(let t of["autuacao","recebimento","envio"])typeof e[t]=="string"&&Rl.test(e[t])&&(r[t]=e[t]);return typeof e.unidadeEnvio=="string"&&e.unidadeEnvio&&(r.unidadeEnvio=e.unidadeEnvio.slice(0,120)),r}function gs(o,e,r=""){let{local:t,sync:a}=o,n=kl(e),s=Ll(e,r);async function i(){return Nl((await t.obter(n))[n])}async function c(b){let y=await i();await t.gravar({[n]:{...y,...b}})}async function l(){let b=(await a.obter(sr))[sr],y=Array.isArray(b)?b.filter(h=>typeof h=="string"):[];if(!y.length)return[];let E=await a.obter(y.map(ir));return y.flatMap(h=>{let w=E[ir(h)];return w?[{...ye(nr(w)),id:h}]:[]})}async function u(b,y=[]){let E=new Set(b.map(O=>O.id)),h={[sr]:b.map(O=>O.id)};for(let O of b)h[ir(O.id)]=ye(O);await a.gravar(h);let w=y.filter(O=>!E.has(O.id)).map(O=>ir(O.id));w.length&&await a.remover(w)}async function m(b){let y=(await t.obter(s))[s],E=y&&typeof y=="object"?y.itens:void 0,h={};if(!E||typeof E!="object")return h;for(let[w,O]of Object.entries(E)){let x=Tl(O);x&&ge(x,b)&&(h[w]=x)}return h}async function p(b){let y=Object.keys(b),E=y.length>fs?Object.fromEntries(y.sort((h,w)=>b[w].consultadoEm-b[h].consultadoEm).slice(0,fs).map(h=>[h,b[h]])):b;await t.gravar({[s]:{itens:E}})}return{areaLocal:t,lerAndamentos:m,gravarAndamentos:p,lerEstado:i,gravarVisao:b=>c({visao:b}),gravarIdade:b=>c({idade:b}),gravarRecolhidos:b=>c({recolhidos:b}),lerVisoes:l,gravarVisoes:u,aoMudarVisoes:b=>a.aoMudar(y=>sr in y||Object.keys(y).some(E=>E.startsWith("spro_grade_v:"))?b():void 0)}}function hs(o){let e=r=>{let t=/^[=+\-@\t\r]/.test(r)?`'${r}`:r;return/[;"\n\r]/.test(t)?`"${t.replace(/"/g,'""')}"`:t};return`\uFEFF${o.map(r=>r.map(e).join(";")).join(`\r
`)}`}var bs=new Set;var $l=null;function zl(o){let e=o.closest?.("dialog[open]");if(e)return e;let r=o.getRootNode?.(),t=o.ownerDocument;return r&&r!==t&&r.host?r:t.body??t.documentElement}function vs(o,e){let r=o;try{r?.CustomEvent&&r.dispatchEvent(new r.CustomEvent("spro-popover",{detail:{fundo:e}}))}catch{}}function xs(o,e,r){let t=o.ownerDocument,a=t.defaultView;zl(o).append(e);let n=!0,s=()=>{if(!n)return;let p=o.getBoundingClientRect?.();if(!p)return;let b=a?.innerHeight??0,y=a?.innerWidth??0,E=Math.min(r.largura??Math.max(p.width,r.larguraMinima??0),Math.max(180,y-16)),h=r.alinharDireita?p.right-E:p.left,w=Math.max(8,Math.min(h,y-E-8)),O=r.alturaMaxima??360,x=r.distancia??4;e.style.maxHeight="none";let M=Math.min(e.scrollHeight||O,O),C=b-p.bottom-8,D=p.top-8,N=$l?.()??!1,z=!N&&C<Math.min(M,200)&&D>C;e.style.left=`${w}px`,e.style.width=`${E}px`,e.style.maxHeight=`${N?O:Math.max(140,Math.min(O,z?D:C>140?C:O))}px`,e.classList.toggle("spro-flutuante-cima",z),z?(e.style.top="",e.style.bottom=`${b-p.top+x}px`):(e.style.bottom="",e.style.top=`${p.bottom+x}px`),vs(a,z?0:Math.ceil(p.bottom+x+M+12))},i=p=>{let b=p.composedPath?.()??[],y=p.target,E=h=>b.includes(h)||!!y&&!!h.contains?.(y);E(e)||E(o)||r.aoFechar()},c=()=>{o.isConnected?s():r.aoFechar()},l=p=>{p.target instanceof Node&&e.contains(p.target)||c()},u=()=>r.aoFechar();t.addEventListener("pointerdown",i,!0),a?.addEventListener("scroll",l,!0),a?.addEventListener("resize",c),a?.addEventListener("blur",u);let m={ancora:o,fechar:()=>r.aoFechar()};return bs.add(m),s(),{posicionar:s,fechar(){n&&(n=!1,bs.delete(m),t.removeEventListener("pointerdown",i,!0),a?.removeEventListener("scroll",l,!0),a?.removeEventListener("resize",c),a?.removeEventListener("blur",u),e.remove(),vs(a,0))}}}function As(o,e){let r=J(e);if(!r)return[...o];let t=r.split(" "),a=[];return o.forEach((n,s)=>{let i=J(n.rotulo),c=J(n.complemento??""),l=`${i} ${c} ${J(n.descricao??"")}`;if(!t.every(m=>l.includes(m)))return;let u=i.startsWith(r)?0:`${i} ${c}`.split(" ").some(m=>m.startsWith(t[0]))?1:2;a.push({o:n,nota:u,i:s})}),a.sort((n,s)=>n.nota-s.nota||n.i-s.i).map(n=>n.o)}function ys(o,e){let r=o.normalize("NFC"),t=J(e).split(" ").filter(Boolean);if(!t.length)return[{texto:r,marcado:!1}];let a=[...r],n="",s=[];a.forEach((l,u)=>{let m=l.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();for(let p of m)n+=p,s.push(u)});let i=new Array(a.length).fill(!1);for(let l of t){let u=n.indexOf(l);if(!(u<0))for(let m=u;m<u+l.length;m++)i[s[m]]=!0}let c=[];return a.forEach((l,u)=>{let m=c[c.length-1];m&&m.marcado===i[u]?m.texto+=l:c.push({texto:l,marcado:i[u]})}),c}var _l=0;function To(o){let e=`spro-combo-${++_l}`,r=()=>typeof o.opcoes=="function"?o.opcoes():o.opcoes,t=new Map,a=P=>r().find(T=>T.valor===P)??t.get(P),n=[...o.valor??[]],s=null,i="",c=0,l=[],u=null,m=o.vazio??"Escolher\u2026",p={tipo:"pronto"},b=0,y=d("button",{type:"button",class:`spro-combo${o.classe?` ${o.classe}`:""}`,role:"combobox","aria-haspopup":"listbox","aria-expanded":"false","aria-label":o.rotulo,title:o.rotulo}),E=()=>o.aoMudar?.([...n]);function h(){let P=[];o.icone&&P.push(q(o.icone,15));let T=n.map(I=>a(I)).filter(I=>!!I),S=d("span",{class:"spro-combo-texto"});if(!T.length)S.classList.add("spro-combo-vazio"),S.append(m);else{let I=T[0];I.marca&&S.append(I.marca()),I.cor&&S.append(d("span",{class:"spro-combo-cor",style:`background:${I.cor}`})),S.append(d("span",{class:"spro-combo-rotulo"},I.rotulo)),I.complemento&&S.append(d("span",{class:"spro-combo-compl"},I.complemento)),T.length>1&&S.append(d("span",{class:"spro-combo-mais"},`+${T.length-1}`))}P.push(S,q("chevron",14)),y.setAttribute("aria-busy",p.tipo==="carregando"?"true":"false"),y.classList.toggle("spro-combo-erro",p.tipo==="erro"),y.classList.toggle("spro-combo-ativo",o.multiplo===!0&&T.length>0),y.replaceChildren(...P)}let w=()=>o.busca??(r().length>7||!!o.multiplo||!!o.criar);function O(P){if(o.multiplo){n=n.includes(P.valor)?n.filter(S=>S!==P.valor):[...n,P.valor],E(),h(),D();return}let T=n.length!==1||n[0]!==P.valor;n=[P.valor],h(),X(!0),T&&E()}async function x(){if(!o.criar)return;let P=i.trim();if(!P)return;let T=await o.criar(P);if(T){if(t.set(T.valor,T),i="",s){let S=s.querySelector(".spro-combo-busca");S&&(S.value="")}o.multiplo&&n.includes(T.valor)?D():O(T)}}function M(P,T){let S=n.includes(P.valor),I=d("span",{class:"spro-combo-op-rotulo"});for(let _ of ys(P.rotulo,i))I.append(_.marcado?d("mark",{},_.texto):_.texto);let U=P.complemento?d("span",{class:"spro-combo-op-compl"}):null;if(U&&P.complemento)for(let _ of ys(P.complemento,i))U.append(_.marcado?d("mark",{},_.texto):_.texto);let eo=d("li",{role:"option",id:`${e}-op-${T}`,class:`spro-combo-op${T===c?" spro-combo-op-ativa":""}`,"data-valor":P.valor,"aria-selected":S?"true":"false"},o.multiplo?d("span",{class:"spro-combo-caixa","aria-hidden":"true"},S?q("check",12):null):null,P.marca?P.marca():null,P.cor?d("span",{class:"spro-combo-cor",style:`background:${P.cor}`}):null,P.icone?q(P.icone,15):null,d("span",{class:"spro-combo-op-textos"},U?d("span",{class:"spro-combo-op-linha"},I,U):I,P.descricao?d("span",{class:"spro-combo-op-desc"},P.descricao):null),P.contagem!==void 0?d("span",{class:"spro-combo-conta"},String(P.contagem)):null,!o.multiplo&&S?d("span",{class:"spro-combo-marca"},q("check",14)):null);return eo.addEventListener("pointerdown",_=>_.preventDefault()),eo.addEventListener("click",()=>{c=T,O(P)}),eo.addEventListener("pointermove",()=>{c!==T&&(c=T,C())}),eo}function C(){if(!s)return;let P=[...s.querySelectorAll('[role="option"]')];P.forEach((U,eo)=>{U.classList.toggle("spro-combo-op-ativa",eo===c)});let T=P[c],I=s.querySelector(".spro-combo-busca")??s.querySelector('[role="listbox"]');T?(I?.setAttribute("aria-activedescendant",T.id),T.scrollIntoView?.({block:"nearest"})):I?.removeAttribute("aria-activedescendant")}function D(){if(!s)return;let P=As(r(),i);b=P.length,l=o.limite!==void 0&&P.length>o.limite?P.slice(0,o.limite):P,p.tipo!=="pronto"&&(l=[]),c>=l.length&&(c=Math.max(0,l.length-1));let T=s.querySelector('[role="listbox"]');T.setAttribute("aria-busy",p.tipo==="carregando"?"true":"false");let S=s.querySelector(".spro-combo-extras");if(S.replaceChildren(),p.tipo==="carregando")T.replaceChildren(...[62,84,48,74].map(_=>d("li",{role:"presentation",class:"spro-combo-esqueleto","aria-hidden":"true"},d("span",{style:`width:${_}%`})))),S.append(d("p",{class:"spro-combo-nada",role:"status"},"Carregando\u2026"));else if(p.tipo==="erro"){T.replaceChildren();let _=p.tentar;if(S.append(d("p",{class:"spro-combo-nada spro-combo-falha",role:"alert"},p.mensagem)),_){let ro=d("button",{type:"button",class:"spro-combo-criar spro-combo-de-novo"},q("atualizar",14),d("span",{},"Tentar de novo"));ro.addEventListener("pointerdown",fo=>fo.preventDefault()),ro.addEventListener("click",_),S.append(ro)}}else{T.replaceChildren(...l.map(M));let _=i.trim();l.length||S.append(d("p",{class:"spro-combo-nada"},_?"Nada encontrado.":"Nenhuma op\xE7\xE3o."));let ro=l.length?o.resumo?.(l.length,b,r().length):void 0;ro&&S.append(d("p",{class:"spro-combo-resumo",role:"status"},ro)),l.length<b&&S.append(d("p",{class:"spro-combo-resumo",role:"status"},`Mostrando ${l.length} de ${b}. Digite para refinar.`))}let I=i.trim(),U=r().some(_=>J(_.rotulo)===J(I));if(o.criar&&I&&!U&&p.tipo==="pronto"){let _=d("button",{type:"button",class:"spro-combo-criar"},q("mais",14),d("span",{},o.rotuloCriar?o.rotuloCriar(I):`Criar \u201C${I}\u201D`));_.addEventListener("pointerdown",ro=>ro.preventDefault()),_.addEventListener("click",()=>void x()),S.append(_)}let eo=s.querySelector(".spro-combo-rodape");if(eo){let _=l.filter(no=>!n.includes(no.valor)),ro=d("button",{type:"button",class:"spro-combo-acao",disabled:!I||!_.length},`Marcar os filtrados${I&&_.length?` (${_.length})`:""}`);ro.addEventListener("click",()=>{n=[...n,..._.map(no=>no.valor)],E(),h(),D()});let fo=d("button",{type:"button",class:"spro-combo-acao spro-combo-limpar",disabled:!n.length},"Limpar");fo.addEventListener("click",()=>{n=[],E(),h(),D()}),eo.replaceChildren(d("span",{class:"spro-combo-total"},n.length?`${n.length} marcado${n.length>1?"s":""}`:""),ro,fo)}C()}let N=()=>u?.posicionar();function z(P){let T=l.length,S=P.target,I=s?[...s.querySelectorAll(".spro-combo-rodape button:not(:disabled), .spro-combo-de-novo")]:[],U=!!S?.closest?.(".spro-combo-rodape, .spro-combo-criar");if(P.key==="Tab"){let _=I.indexOf(S);if(!P.shiftKey&&_<I.length-1)I[_+1]?.focus();else if(P.shiftKey&&_>=0)_>0?I[_-1]?.focus():(s?.querySelector(".spro-combo-busca")??s?.querySelector('[role="listbox"]'))?.focus();else{X(!0);return}P.preventDefault(),P.stopPropagation();return}if(U&&P.key!=="Escape")return;let eo=!s?.querySelector(".spro-combo-busca");if(eo&&P.key===" "){let _=l[c];_&&O(_),P.preventDefault(),P.stopPropagation();return}if(eo&&P.key.length===1&&!P.ctrlKey&&!P.metaKey&&!P.altKey){let _=J(P.key),fo=[...l.keys()].map(no=>(c+1+no)%Math.max(1,T)).find(no=>J(l[no]?.rotulo??"").startsWith(_));fo!==void 0&&(c=fo,C()),P.preventDefault(),P.stopPropagation();return}switch(P.key){case"ArrowDown":c=T?(c+1)%T:0,C();break;case"ArrowUp":c=T?(c-1+T)%T:0,C();break;case"Home":if(P.target?.classList?.contains("spro-combo-busca")&&i)return;c=0,C();break;case"End":if(P.target?.classList?.contains("spro-combo-busca")&&i)return;c=Math.max(0,T-1),C();break;case"Enter":{let _=l[c];_?O(_):x();break}case"Escape":X(!0);break;case"Backspace":if(!o.multiplo||i||!n.length)return;n=n.slice(0,-1),E(),h(),D();break;default:return}P.preventDefault(),P.stopPropagation()}function oo(P=""){if(s)return;i=P,c=P?0:(()=>{let U=As(r(),i).findIndex(eo=>eo.valor===n[n.length-1]);return U<0?0:U})();let S=w()?d("input",{type:"text",class:"spro-combo-busca",placeholder:o.dicaBusca??(o.criar?"Buscar ou criar\u2026":"Buscar\u2026"),"aria-label":`Filtrar ${o.rotulo.toLowerCase()}`,"aria-controls":`${e}-lista`,"aria-autocomplete":"list",autocomplete:"off",spellcheck:"false",value:P}):null;if(S&&(S.value=P,S.addEventListener("input",()=>{i=S.value,c=0,D(),N()})),s=d("div",{class:`spro-combo-pop${o.multiplo?" spro-combo-pop-multi":""}`},S?d("div",{class:"spro-combo-cabeca"},q("busca",15),S):null,d("ul",{role:"listbox",id:`${e}-lista`,class:"spro-combo-lista",tabindex:S?void 0:"-1","aria-label":o.rotulo,"aria-multiselectable":o.multiplo?"true":void 0}),d("div",{class:"spro-combo-extras"}),o.multiplo?d("div",{class:"spro-combo-rodape"}):null),s.addEventListener("keydown",z),u=xs(y,s,{larguraMinima:o.larguraLista??220,alturaMaxima:360,aoFechar:()=>X(!1)}),y.setAttribute("aria-expanded","true"),y.setAttribute("aria-controls",`${e}-lista`),y.classList.add("spro-combo-aberto"),D(),N(),!s)return;(S??s.querySelector('[role="listbox"]'))?.focus?.({preventScroll:!0}),S&&P&&S.setSelectionRange?.(P.length,P.length)}function X(P=!1){s&&(u?.fechar(),u=null,s=null,i="",y.setAttribute("aria-expanded","false"),y.removeAttribute("aria-controls"),y.classList.remove("spro-combo-aberto"),P&&y.focus?.({preventScroll:!0}))}return y.addEventListener("click",()=>s?X(!0):oo()),y.addEventListener("keydown",P=>{s||(P.key==="ArrowDown"||P.key==="ArrowUp"?(P.preventDefault(),oo()):P.key.length===1&&P.key!==" "&&!P.ctrlKey&&!P.metaKey&&!P.altKey&&w()&&(P.preventDefault(),oo(P.key)))}),h(),{el:y,valor:()=>[...n],definir(P,T=!1){n=[...P],h(),D(),T&&E()},atualizar(){h(),D()},definirVazio(P){m=P,h()},definirEstado(P){p=P,h(),D(),N()},abrir:oo,fechar:()=>X(!1)}}var Es="#tblProcessosRecebidos input[type=checkbox], #tblProcessosGerados input[type=checkbox], #tblProcessosDetalhado input[type=checkbox]",gt=o=>o.getAttribute("value")??o.closest("tr")?.id.replace(/^P/,"")??"";function ht(o){let e=new Set;for(let r of o.querySelectorAll(Es))r.checked&&gt(r)&&e.add(gt(r));return e}function Ps(o,e){let r=new Set(e);for(let t of o.querySelectorAll(Es)){let a=gt(t);a&&(r.delete(a),!t.disabled&&!!t.checked!==e.has(a)&&t.click())}return[...r]}function ql(o){let e=o.composedPath?.()??[];if(e.length)return e.some(r=>r.id==="spro-grade");for(let r=o.target;r;r=r.parentNode)if(r.id==="spro-grade")return!0;return!1}function Ss(o,e){let r=!1,t=a=>{a&&ql(a)||r||(r=!0,queueMicrotask(()=>{r=!1,e(ht(o))}))};return o.addEventListener("click",t,!0),o.addEventListener("change",t,!0),()=>{o.removeEventListener("click",t,!0),o.removeEventListener("change",t,!0)}}function Hl(o){return/acaoControleProcessos\(\s*['"][^'"]*['"]\s*,\s*true/.test(o.elemento.getAttribute("onclick")??"")}function ws(o,e){return Hl(o)&&e===0?{ok:!1,motivo:"Marque ao menos um processo."}:(o.elemento.click(),{ok:!0})}var Vl=o=>o instanceof Error?o.message:String(o);function Ds(o){if(o.tipo==="atribuicao")return{...o,para:o.de,de:o.para};let e={tipo:"marcador",id:o.id,protocolo:o.protocolo};return o.adicionar&&(e.remover=o.adicionar),o.remover&&(e.adicionar=o.remover,o.texto&&(e.texto=o.texto)),e}async function Fl(o,e){try{if(o.tipo==="atribuicao")return await e.atribuir(o.protocolo,o.para),{ok:!0,desfazer:Ds(o)};if(o.adicionar&&await e.marcador(o.protocolo,{marcador:o.adicionar,...o.texto?{texto:o.texto}:{}}),o.remover)try{await e.marcador(o.protocolo,{marcador:o.remover,remover:!0})}catch(r){throw o.adicionar&&await e.marcador(o.protocolo,{marcador:o.adicionar,remover:!0}).catch(()=>{}),r}return{ok:!0,desfazer:Ds(o)}}catch(r){return{ok:!1,erro:Vl(r)}}}function Ms(o){let e=Promise.resolve();return{mover(r){let t=e.then(()=>Fl(r,o));return e=t.catch(()=>{}),t}}}var jl={resp:"resp",responsavel:"resp",atribuido:"resp",atribuicao:"resp",tipo:"tipo",marcador:"marcador",marcadores:"marcador",marc:"marcador",espec:"espec",especificacao:"espec",anot:"anot",anotacao:"anot",nota:"anot",prazo:"prazo",caixa:"caixa",idade:"caixa",novo:"novo",sigilo:"sigilo",sigiloso:"sigilo",grupo:"grupo",retorno:"retorno",protocolo:"protocolo",proc:"protocolo",processo:"protocolo",parado:"parado",mov:"parado",prio:"prio",prioridade:"prio",interessado:"interessado",interessados:"interessado"};function xt(o){let e=[],r="",t=!1;for(let a of o)a==='"'?(t=!t,r+=a):/\s/.test(a)&&!t?(r&&e.push(r),r=""):r+=a;return r&&e.push(r),e}var Gl=o=>o.replace(/^"|"$/g,"");function At(o){let e=[],r=[];for(let t of xt(o)){let a=t,n=!1;a.startsWith("-")&&a.length>1&&(n=!0,a=a.slice(1));let s,i=/^([a-zA-Z\u00C0-\u017F]+):(.*)$/.exec(a);if(i){let m=jl[J(i[1])];m&&(s=m,a=i[2])}let c="=";s&&/^[<>]/.test(a)&&(c=a[0],a=a.slice(1));let l=J(Gl(a));if(!l&&!s)continue;let u={...s?{campo:s}:{},valor:l,original:t,negado:n,comparador:c};e.push(u),r.push({texto:t,termo:u})}return{termos:e,tokens:r}}var Ul=o=>J([o.protocolo,o.protocolo.replace(/\D/g,""),o.tipo,o.especificacao,o.atribuicao?.sigla,o.atribuicao?.nome,...o.marcadores.flatMap(e=>[e.nome,e.texto]),o.anotacao?.texto,o.prazo?.texto,o.prioridade,o.interessados,o.observacao].filter(Boolean).join(" ")),wo=(o,e)=>J(o??"").includes(e),Cs=/^(s|sim|1|true|yes)$/;function bt(o){let e=/^(\d+)\s*(d|dia|dias)?$/.exec(o);return e?Number(e[1]):null}function vt(o,e,r){return o===null?!1:e==="<"?o<r:e===">"?o>r:o===r}function Bl(o,e,r){let t=ho(o,r),a=e.valor;if(a==="sem"||a==="nenhum"||a==="nao")return!o.prazo;if(a==="com"||a==="sim")return!!o.prazo;if(!t)return!1;if(a==="atrasado"||a==="atrasados"||a==="vencido")return t.situacao==="atrasado";if(a==="hoje")return t.situacao==="hoje";if(a==="concluido"||a==="concluidos")return t.situacao==="concluido";if(a==="semana"){let s=ve(o,r);return s!==null&&s>=0&&s<=7}let n=bt(a);return n!==null?vt(ve(o,r),e.comparador==="="?"<":e.comparador,n):wo(o.prazo?.texto,a)}function Ql(o,e,r){let t=e.valor;switch(e.campo){case"resp":return t==="sem"||t==="ninguem"?!o.atribuicao:t==="eu"?!!r.eu&&J(o.atribuicao?.sigla??"")===J(r.eu):wo(o.atribuicao?.sigla,t)||wo(o.atribuicao?.nome,t);case"tipo":return wo(o.tipo,t);case"marcador":return t==="sem"||t==="nenhum"?o.marcadores.length===0:t==="com"?o.marcadores.length>0:o.marcadores.some(a=>wo(a.nome,t)||wo(a.texto,t));case"espec":return wo(o.especificacao,t);case"anot":return t==="sem"||t==="nao"?!o.anotacao:t==="com"||t==="sim"?!!o.anotacao:t==="prioridade"||t==="prioritaria"?!!o.anotacao?.prioridade:wo(o.anotacao?.texto,t);case"prazo":return Bl(o,e,r);case"caixa":{let a=bt(t);return a===null?!1:vt(So(o,r),e.comparador==="="?">":e.comparador,a)}case"novo":return t==="visita"?as(o,r):Cs.test(t)?o.naoVisualizado:t==="nao"?!o.naoVisualizado:!1;case"sigilo":return Cs.test(t)?o.sigiloso:!o.sigiloso;case"grupo":return t.startsWith("rec")?o.grupo==="recebidos":t.startsWith("ger")?o.grupo==="gerados":!1;case"retorno":return t==="sem"||t==="nao"?o.retornos.length===0:t==="atrasado"?o.retornos.some(a=>a.atrasado):t==="aguardando"?o.retornos.some(a=>a.tipo==="aguardando"):t==="programado"?o.retornos.some(a=>a.tipo==="programado"):o.retornos.length>0;case"parado":{let a=bt(t);return a===null?!1:vt(No(o,r),e.comparador==="="?">":e.comparador,a)}case"prio":return wo(o.prioridade,t);case"interessado":return wo(o.interessados,t);case"protocolo":return J(o.protocolo).includes(t)||o.protocolo.replace(/\D/g,"").includes(t.replace(/\D/g,"")||"\0");default:return!0}}function Xl(o,e,r){if(!o.termos.length)return!0;let t;for(let a of o.termos){let n;if(a.campo?n=Ql(e,a,r):(t??=Ul(e),n=t.includes(a.valor)),a.negado?n:!n)return!1}return!0}var Os=(o,e,r)=>{let t=At(e);return t.termos.length?o.filter(a=>Xl(t,a,r)):o};function cr(o,e){return xt(o).filter(r=>r!==e).join(" ")}function ks(o,e,r){let t=/\s/.test(r)?`"${r}"`:r,a=`${e}:${t}`,n=xt(o);return n.includes(a)?o:[...n,a].join(" ")}var Jl=new Intl.Collator("pt-BR",{sensitivity:"base",numeric:!0});function lr(o,e){let r=new Map;for(let t of o)for(let a of e(t)){let n=r.get(a.valor)??{valor:a.valor,rotulo:a.rotulo,n:0};n.n+=1,r.set(a.valor,n)}return[...r.values()].sort((t,a)=>a.n-t.n||Jl.compare(t.rotulo,a.rotulo))}function yt(o,e){let r=lr(o,t=>{let a=xe(t,e),n=oe.find(i=>i[0]===a)[1],s=a==="atrasado"?"atrasado":a==="hoje"?"hoje":a==="semana"?"semana":a==="sem"?"sem":a==="concluido"?"concluido":"";return s?[{valor:s,rotulo:n}]:[]});return{responsaveis:lr(o,t=>t.atribuicao?[{valor:t.atribuicao.sigla,rotulo:`${t.atribuicao.nome} (${t.atribuicao.sigla})`}]:[{valor:"sem",rotulo:"Sem respons\xE1vel"}]),tipos:lr(o,t=>t.tipo?[{valor:t.tipo,rotulo:t.tipo}]:[]),marcadores:lr(o,t=>t.marcadores.length?t.marcadores.map(a=>({valor:a.nome,rotulo:a.nome})):[{valor:"sem",rotulo:"Sem marcador"}]),prazos:r}}function Et(o){let e=[];o.sigiloso&&e.push("Sigiloso"),o.naoVisualizado&&e.push("N\xE3o visualizado"),o.documentoNovo&&e.push("Documento novo"),o.urgente&&e.push("Urgente"),o.trancado&&e.push("Trancado"),o.acompanhamentoEspecial&&e.push(o.acompanhamentoGrupo?`Acompanhamento especial (${o.acompanhamentoGrupo})`:"Acompanhamento especial");for(let r of o.retornos)e.push(`${r.tipo==="aguardando"?"Aguardando retorno":"Retorno programado"}${r.atrasado?" (atrasado)":""}`);return e}function Pt(o,e){let r=ho(o,e);if(!o.prazo||!r)return"";let t=o.prazo.vencimento??o.prazo.inicio;return`${t?xo(t):""}${o.prazo.hora?` ${o.prazo.hora}`:""} (${r.texto})`.trim()}var Kl=(o,e,r)=>{switch(e){case"processo":return o.protocolo;case"tipo":return o.tipo;case"especificacao":return o.especificacao;case"responsavel":return o.atribuicao?o.atribuicao.nome===o.atribuicao.sigla?o.atribuicao.sigla:`${o.atribuicao.nome} (${o.atribuicao.sigla})`:"";case"marcadores":return o.marcadores.map(t=>t.texto?`${t.nome}: ${t.texto}`:t.nome).join("; ");case"prazo":return Pt(o,r);case"anotacao":return o.anotacao?.texto.replace(/\s*\n\s*/g," / ")??"";case"caixa":return Zo(So(o,r));case"parado":return Zo(No(o,r));case"sinais":return Et(o).join("; ")}};function Ls(o,e,r){return[e.map(t=>jo[t]),...o.map(t=>e.map(a=>Kl(t,a,r)))]}var Is=o=>`processos-${o}.csv`,Wl=["ID","Protocolo","Link_Permanente","Atribuicao","Etiqueta","Etiqueta_Descricao","Anotacao","Anotacao_Responsavel","Ponto_Controle","Especificacao","Tipo","Data_Autuacao","Data_Autuacao_Descricao","Data_Recebimento","Data_Recebimento_Descricao","Data_Envio","Data_Envio_Descricao","Unidade_Envio","Documento_Incluido","Observacoes","Acompanhamento_Especial"];function Ns(o){let e=new Map;if(!o)return e;try{let r=o.getItem("configDataRecebimentoPro");if(!r)return e;let t=JSON.parse(r);if(!Array.isArray(t))return e;for(let a of t)a&&typeof a=="object"&&a.id_procedimento&&e.set(String(a.id_procedimento),a)}catch{}return e}function te(o){if(!o)return"-";let e=/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}:\d{2}(?::\d{2})?))?/.exec(o.trim());if(!e)return o.trim()||"-";let r=e[4]?e[4].length===5?`${e[4]}:00`:e[4]:"00:00:00";return`${e[3]}/${e[2]}/${e[1]} ${r}`}var co=(o,e="-")=>(o??"").replace(/;/g,"").trim()||e;function Yl(o,e){if(o?.observacoes&&Array.isArray(o.observacoes)){let r=o.observacoes.filter(t=>t&&t.unidade).map(t=>`${t.unidade}: ${t.observacao??""}`);if(r.length)return co(r.join(","))}return typeof o?.observacoes=="string"&&o.observacoes.trim()?co(o.observacoes):co(e)}function Rs(o,e,r={}){let t=r.urlBase??"",a=r.recebimentos;return[[...Wl],...o.map(n=>{let s=Ae(n),i=a?.get(n.id),c=e.andamentos?.[n.id],l=t?`${t}?acao=procedimento_trabalhar&id_procedimento=${n.id}`:n.link??"-",u=i?.datageracao?te(i.datageracao):c?.autuacao?te(c.autuacao):"-",m=i?.datahora?te(i.datahora):c?.recebimento?te(c.recebimento):"-",p=i?.datesend?te(i.datesend):c?.envio?te(c.envio):"-",b=co(i?.unidadesend??c?.unidadeEnvio),y=co(i?.acompanhamentoesp??n.acompanhamentoGrupo);return[n.id,n.protocolo,l,co(n.atribuicao?.sigla),co(s?.nome),co(s?.texto),co(n.anotacao?.texto),co(n.anotacao?.autor),co(n.pontoControle),co(n.especificacao),co(n.tipo),u,co(i?.descricaodatageracao),m,co(i?.descricao),p,co(i?.descricaosend),b,n.documentoNovo?"Um novo documento foi incluido ou assinado":"",Yl(i,n.observacao),y]})]}function Ts(o){let e=r=>{let t=r.replace(/;/g,""),a=t!=="-"&&/^[=+\-@\t\r]/.test(t)?`'${t}`:t;return/["\n\r]/.test(a)?`"${a.replace(/"/g,'""')}"`:a};return`\uFEFF${o.map(r=>r.map(e).join(";")).join(`\r
`)}`}function $s(o){let e=new Date(o),r=t=>String(t).padStart(2,"0");return`ListaProcessos_SEIPro_${e.getFullYear()}${r(e.getMonth()+1)}${r(e.getDate())}_${r(e.getHours())}_${r(e.getMinutes())}_${r(e.getSeconds())}.csv`}function zs(o,e,r){let t=[];for(let a of o){let n=r&&e.has(a.chave);if(r&&t.push({tipo:"grupo",grupo:a,recolhido:n}),!n)for(let s of a.itens)t.push({tipo:"processo",processo:s,grupo:a.chave})}return t}var St=new Intl.Collator("pt-BR",{numeric:!0,sensitivity:"base"});function _s(o){let e=/(\d+)\/(\d{4})-\d+\s*$/.exec(o);if(!e)return null;let r=/(\d+)\s*$/.exec(e[1].split(/[.-]/).pop()??"")?.[1]??e[1];return[Number(e[2]),Number(r)]}function Zl(o,e){let r=_s(o),t=_s(e);return r&&t&&(r[0]-t[0]||r[1]-t[1])||St.compare(o,e)}function qs(o,e,r){switch(e){case"tipo":return o.tipo||null;case"responsavel":return o.atribuicao?.sigla??null;case"marcador":return o.marcadores[0]?.nome??null;case"prazo":{let t=ho(o,r);return t?t.ordem:null}case"caixa":return So(o,r);case"parado":return No(o,r);case"novo":return o.naoVisualizado?0:1}}function od(o,e){return(r,t)=>{for(let a of o){let n;if(a.campo==="protocolo")n=Zl(r.protocolo,t.protocolo),a.decrescente&&(n=-n);else{let s=qs(r,a.campo,e),i=qs(t,a.campo,e);if(s===null&&i===null)continue;if(s===null)return 1;if(i===null)return-1;n=typeof s=="number"&&typeof i=="number"?s-i:St.compare(String(s),String(i)),a.decrescente&&(n=-n)}if(n)return n}return 0}}function Hs(o,e,r){return e.length?[...o].sort(od(e,r)):o}function Vs(o,e,r){let t=o.findIndex(s=>s.campo===e),a=t<0?{campo:e,decrescente:!1}:o[t].decrescente?null:{campo:e,decrescente:!0};if(!r)return a?[a]:[];if(t<0)return[...o,a];let n=[...o];return a?n[t]=a:n.splice(t,1),n}function Fs(o,e){let r=s=>s.trim().toLowerCase(),t=new Map;for(let s of e)s.nome.trim()&&!t.has(r(s.nome))&&t.set(r(s.nome),{nome:s.nome.trim(),texto:s.texto.trim().slice(0,250)});let a=new Map(o.map(s=>[r(s.nome),s])),n=[];for(let s of o)t.has(r(s.nome))||n.push({tipo:"remover",nome:s.nome});for(let[s,i]of t)a.has(s)||n.push({tipo:"adicionar",nome:i.nome,texto:i.texto});for(let[s,i]of t){let c=a.get(s);c&&c.texto.trim()!==i.texto&&n.push({tipo:"texto",nome:c.nome,texto:i.texto})}return n}function js(o,e,r=()=>""){let t=[...o.marcadores];for(let a of e)a.tipo==="remover"?t=t.filter(n=>n.nome!==a.nome):a.tipo==="adicionar"?t.push({nome:a.nome,cor:r(a.nome),texto:a.texto}):t=t.map(n=>n.nome===a.nome?{...n,texto:a.texto}:n);return{...o,marcadores:t}}function dr(o){return o.replace(/\r\n?/g,`
`).trim().slice(0,500)}function ur(o,e,r,t=""){let a=dr(e);if(!a){let{anotacao:n,...s}=o;return s}return{...o,anotacao:{texto:a,autor:o.anotacao?.autor??t,prioridade:r}}}function Gs(o,e){if(!e){let{atribuicao:r,...t}=o;return t}return{...o,atribuicao:e}}function pr(o,e,r,t,a){let n=new Set([o.id]);if(t)for(let s of e)n.add(s);return r.filter(s=>n.has(s.id)&&a(s))}function wt(o,e){let r=new Set(e.marcadores.map(t=>t.nome.trim().toLowerCase()));return o.filter(t=>{let a=r.has(t.nome.trim().toLowerCase());return t.tipo==="adicionar"?!a:a})}function ae(o,e){let r=o.ownerDocument??document;for(let n of Array.from(o.querySelectorAll("dialog.spro-dialogo-grade")))n.remove();let t=d("dialog",{class:`spro-dialogo spro-dialogo-grade${e.largo?" spro-dialogo-largo":""}`,"aria-label":e.titulo}),a=()=>{t.open?t.close():t.remove()};return t.append(d("header",{},e.icone?d("span",{class:"spro-dialogo-icone","aria-hidden":"true"},q(e.icone,18)):null,d("h2",{},e.titulo,e.subtitulo?d("small",{class:"spro-dialogo-sub"},e.subtitulo):null),d("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:a},q("fechar",16))),d("div",{class:"spro-dialogo-corpo"},e.conteudo)),t.addEventListener("close",()=>{t.remove(),e.aoFechar?.()}),o.append(t),typeof t.showModal=="function"?t.showModal():t.setAttribute("open",""),t.querySelector(".spro-combo, textarea, input:not([type=checkbox])")?.focus({preventScroll:!0}),{fechar:a,dlg:t}}var ed=["autuacao","recebimento","envio","unidadeEnvio"],Pe=o=>ed.includes(o);function rd(o){let e=Math.floor(o/6e4);return e<1?"agora h\xE1 pouco":e<60?`h\xE1 ${e} min`:`h\xE1 ${Math.floor(e/60)} h`}var Ee=(o,e,r)=>`${o} ${o===1?e:r}`;function Us(o){let e={},r=null,t=!1,a=!1,n,s=d("div",{class:"spro-andamento",hidden:!0,role:"status","aria-live":"polite"}),i=()=>o.processos().filter(x=>!!x.link&&!x.sigiloso&&!x.naoVisualizado),c=()=>Object.values(e).filter(x=>ge(x,o.agora())),l=()=>i().filter(x=>!e[x.id]||!ge(e[x.id],o.agora())),u=()=>{let x=o.processos();return{naoVistos:x.filter(M=>M.naoVisualizado&&!M.sigiloso).length,sigilosos:x.filter(M=>M.sigiloso).length,semLink:x.filter(M=>!M.link&&!M.sigiloso&&!M.naoVisualizado).length}};async function m(){try{e=await o.armazem.lerAndamentos(o.agora())}catch{e={}}o.aoMudar()}function p(x,M){return new Promise(C=>{let D=!1,N=u(),z=[];N.naoVistos&&z.push(`${Ee(N.naoVistos,"processo ainda n\xE3o visualizado","processos ainda n\xE3o visualizados")} nesta unidade (abrir o andamento o marcaria como visualizado ou recebido em seu nome)`),N.sigilosos&&z.push(`${Ee(N.sigilosos,"processo sigiloso","processos sigilosos")}`);let oo=d("button",{type:"button",class:"spro-botao primario",onclick:()=>{D=!0,C(!0),P.fechar()}},q("busca",15),"Consultar andamento"),X=d("div",{class:"spro-confirma-andamento"},d("p",{},"Para agrupar por data ou por unidade de envio, o SEI Pro precisa ",d("strong",{},"abrir o andamento de cada processo, um por um")," no SEI. A consulta \xE9 s\xF3 de leitura, mas faz v\xE1rias requisi\xE7\xF5es por processo e pode levar alguns minutos."),d("p",{},d("strong",{},`Ser\xE3o consultados ${Ee(x,"processo","processos")}.`),M?` Outros ${M} j\xE1 est\xE3o guardados e ficam como est\xE3o.`:""),z.length?d("div",{},d("p",{},"Ficam de fora:"),d("ul",{},...z.map(T=>d("li",{},T)))):null,d("p",{class:"spro-suave"},"O resultado fica guardado neste navegador por 24 horas: ao recarregar a p\xE1gina, ele reaparece sem nova consulta. Voc\xEA pode cancelar a consulta a qualquer momento."),d("div",{class:"spro-dialogo-rodape"},oo)),P=ae(o.sombra,{titulo:"Consultar o andamento dos processos",icone:"alerta",conteudo:X,aoFechar:()=>C(D)})})}function b(){if(o.semDebounce)return o.aoMudar();n||(n=setTimeout(()=>{n=void 0,t||o.aoMudar()},400))}async function y(){try{await o.armazem.gravarAndamentos(e)}catch{}}async function E(x){if(r||!x.length||t)return;let M=new AbortController;r={ctl:M,progresso:{feitos:0,total:x.length,semDados:0}},O();let C=0,D=await fn({alvos:x,sinal:M.signal,simultaneas:o.simultaneas,pausaMs:o.pausaMs,esperar:o.esperar,consultar:(N,z)=>o.consultar(N,z),aoResolver:(N,z,oo,X)=>{r&&(r.progresso=oo),X||(e[N.id]={...z??{},consultadoEm:o.agora()}),C+=1,C>=10&&(C=0,y()),O(),b()}});r=null,await y(),clearTimeout(n),n=void 0,!t&&(o.aoMudar(),D.motivo==="sessao"?o.aviso("A sess\xE3o do SEI expirou: a consulta parou. O que j\xE1 foi lido ficou guardado."):D.motivo==="erros"?o.aviso("O SEI parou de responder: a consulta foi interrompida. O que j\xE1 foi lido ficou guardado."):D.motivo==="concluida"&&o.aviso(`Andamento consultado: ${Ee(D.progresso.feitos-D.progresso.semDados,"processo","processos")} com dados${D.progresso.semDados?`, ${D.progresso.semDados} sem informa\xE7\xE3o`:""}.`))}async function h(x){if(r)return!0;let M=x==="todos"?i():l();if(!M.length)return o.aviso(x==="todos"?"Nenhum processo eleg\xEDvel para consultar.":"Todos os processos j\xE1 t\xEAm o andamento guardado."),!1;let C=x==="todos"?0:i().length-M.length;return await p(M.length,C)?(E(M),!0):!1}async function w(){return r||!l().length?!0:await h("novo")||c().length>0}function O(){if(s.hidden=!a||t,s.hidden)return;if(r){let{feitos:N,total:z}=r.progresso;s.replaceChildren(d("span",{},`Consultando o andamento dos processos\u2026 ${N} de ${z}`),d("progress",{max:String(z),value:String(N),"aria-label":"Progresso da consulta"}),d("button",{type:"button",class:"spro-link",onclick:()=>r?.ctl.abort()},"Cancelar"));return}let x=c();if(!x.length){s.replaceChildren(d("span",{},'O andamento dos processos ainda n\xE3o foi consultado, por isso todos aparecem em "Sem informa\xE7\xE3o".'),d("button",{type:"button",class:"spro-link",onclick:()=>void h("novo")},"Consultar agora"));return}let M=Math.min(...x.map(N=>N.consultadoEm)),C=M+Br,D=l().length;s.replaceChildren(d("span",{},`Andamento consultado ${rd(o.agora()-M)} (guardado at\xE9 ${new Date(C).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})`,D?` \xB7 ${Ee(D,"processo ainda sem consulta","processos ainda sem consulta")}`:""),d("button",{type:"button",class:"spro-link",onclick:()=>void h("todos")},q("atualizar",13)," Atualizar"))}return{faixa:s,carregar:m,dados:()=>e,definirAtivo(x){a=x,O()},atualizarFaixa:O,aoEscolherAgrupamento:w,pedir:h,emAndamento:()=>!!r,fechar(){t=!0,r?.ctl.abort(),clearTimeout(n)}}}var td=[[/azul_marinho|marinho/,"#1d3557"],[/azul_claro|ciano|celeste/,"#2a9fd6"],[/azul/,"#2563c9"],[/verde_escuro/,"#166534"],[/verde|lima/,"#2e9e4f"],[/amarelo/,"#e0b000"],[/laranja/,"#ee7d11"],[/vermelho/,"#d1352b"],[/rosa|magenta/,"#d6409f"],[/roxo|violeta|lilas/,"#7048c6"],[/marrom/,"#8a5a3c"],[/preto/,"#222831"],[/branco/,"#ffffff"],[/cinza/,"#7b838c"]];function Go(o){let e=o.toLowerCase();return td.find(([r])=>r.test(e))?.[1]??"#8b939c"}var ad="http://www.w3.org/2000/svg";function Uo(o,e,r=document){let t=r.createElementNS(ad,o);for(let[a,n]of Object.entries(e))t.setAttribute(a,n);return t}function nd(){let o=Uo("svg",{viewBox:"0 0 24 24",width:"17",height:"17","aria-hidden":"true",focusable:"false"});return o.append(Uo("path",{d:"M12 3L2.2 20h19.6L12 3z",fill:"#facc15",stroke:"#9ca3af","stroke-width":"1.4","stroke-linejoin":"round"}),Uo("path",{d:"M12 9.2v5.2",stroke:"#111827","stroke-width":"2.1","stroke-linecap":"round"}),Uo("circle",{cx:"12",cy:"17.3",r:"1.2",fill:"#111827"})),o}function sd(o){let e=Go(o),r=e==="#ffffff"||e==="#e0b000",t=Uo("svg",{viewBox:"0 0 24 24",width:"16",height:"16","aria-hidden":"true",focusable:"false"});return t.append(Uo("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z",fill:e,stroke:r?"#9ca3af":"none","stroke-width":r?"1.5":"0","stroke-linejoin":"round"}),Uo("circle",{cx:"7.2",cy:"7.2",r:"1.7",fill:r?"#9ca3af":"#ffffff"})),t}var fr="application/x-spro-cartao",mr="application/x-spro-coluna",bo=null;function Bs(o){let e=o.dataTransfer?.getData(fr);if(!e)return bo;try{let r=JSON.parse(e);return typeof r.id=="string"&&typeof r.de=="string"?{id:r.id,de:r.de,raia:typeof r.raia=="string"?r.raia:""}:null}catch{return null}}function id(o,e){if(!o.anotacao?.texto?.trim())return null;let t=!o.sigiloso&&!!e.aoEditarAnotacao,n=Lo(o.anotacao.texto).map((c,l)=>{if(c.marca===null)return d("div",{class:"spro-anot-linha"},c.texto||"\xA0");let u=d("button",{type:"button",role:"checkbox",class:`spro-anot-check${c.marca?" spro-anot-check-on":""}`,"aria-checked":String(c.marca),"aria-label":c.marca?`Desmarcar ${c.texto}`:`Marcar ${c.texto}`,title:c.marca?"Desmarcar tarefa":"Marcar tarefa como conclu\xEDda",draggable:"false",onmousedown:m=>m.stopPropagation(),onclick:m=>{m.preventDefault(),m.stopPropagation(),e.aoAlternarTarefa?.(o.id,l)}},c.marca?"\u2713":"");return d("div",{class:`spro-anot-linha spro-anot-tarefa${c.marca?" spro-anot-feita":""}`},u,d("span",{class:"spro-anot-txt"},c.texto))}),s=[o.anotacao?.autor?`\xDAltima edi\xE7\xE3o: ${o.anotacao.autor}`:"",t?"Clique para editar a anota\xE7\xE3o":""].filter(Boolean).join(`
`);return d("div",{class:`spro-cartao-anotacao${o.anotacao?.prioridade?" spro-cartao-anotacao-prio":""}${t?" spro-cartao-anotacao-editavel":""}`,title:s||void 0,...t?{onclick:c=>{c.stopPropagation(),e.aoEditarAnotacao?.(o.id)}}:{}},...n)}function cd(o,e,r){let t=[];if(o.documentoNovo){let n=o.documentoNovoDica||"Um documento foi inclu\xEDdo ou assinado neste processo";t.push(d("span",{class:"spro-cartao-excl",title:n,"aria-label":n},nd()))}let a=r.cfg.colunas==="marcador"?o.marcadores.filter(n=>`m:${n.nome}`!==e):o.marcadores;for(let n of a){let s=n.texto?`${n.nome}
${n.texto}`:n.nome;t.push(d("span",{class:"spro-cartao-marc-ic",title:s,"aria-label":s},sd(n.cor)))}return t.length?d("div",{class:"spro-cartao-sinais"},...t):null}function ld(o,e,r,t,a){let n=ho(o,a.ctx),s=d("input",{type:"checkbox",class:"spro-cb","aria-label":`Marcar ${o.protocolo}`});s.checked=a.selecionados.has(o.id),s.addEventListener("change",()=>a.aoSelecionar(o.id,s.checked));let i=n?"Editar o prazo":"Definir um prazo",c=a.aoAbrirPrazo?d("button",{type:"button",class:"spro-prazo-b",title:n?`${n.dica}

${i}`:i,"aria-label":i,onclick:E=>{E.preventDefault(),E.stopPropagation(),a.aoAbrirPrazo?.(o.id)}},n?d("span",{class:`spro-prazo spro-prazo-${n.situacao}`},n.texto):d("span",{class:"spro-prazo-vazio"},"definir")):n?d("span",{class:`spro-prazo spro-prazo-${n.situacao}`,title:n.dica},n.texto):null,l=id(o,a),u=cd(o,e,a),m=!l&&!o.sigiloso&&a.aoEditarAnotacao?d("button",{type:"button",class:"spro-anot-vazia",title:"Adicionar anota\xE7\xE3o","aria-label":"Adicionar anota\xE7\xE3o",onclick:E=>{E.preventDefault(),E.stopPropagation(),a.aoEditarAnotacao?.(o.id)}},"+ anota\xE7\xE3o"):null,p=d("div",{class:`spro-cartao${s.checked?" spro-sel":""}`,draggable:"true","data-id":o.id,"data-de":e},d("div",{class:"spro-cartao-topo"},s,d("a",{class:`spro-proc${o.naoVisualizado?" spro-novo":""}`,href:o.link??"#",draggable:"false"},o.protocolo)),o.tipo?d("div",{class:"spro-cartao-tipo"},o.tipo):null,o.especificacao?d("div",{class:"spro-cartao-espec",title:o.especificacao},o.especificacao):null,l,u,d("div",{class:"spro-cartao-rodape"},d("div",{class:"spro-cartao-acoes"},c,m),o.atribuicao?d("span",{class:"spro-avatar",title:o.atribuicao.nome},o.atribuicao.sigla.slice(0,2).toUpperCase()):null));p.addEventListener("dragstart",E=>{E.stopPropagation(),bo={id:o.id,de:e,raia:r},E.dataTransfer?.setData(fr,JSON.stringify(bo)),E.dataTransfer?.setData("text/plain",o.protocolo),E.dataTransfer&&(E.dataTransfer.effectAllowed="move"),p.classList.add("spro-arrastando")}),p.addEventListener("dragend",()=>{bo=null,p.classList.remove("spro-arrastando")});let b=()=>{p.classList.remove("spro-cartao-antes","spro-cartao-depois")},y=E=>{let h=p.getBoundingClientRect?.();return!h||h.height<=0||E.clientY<h.top+h.height/2?"antes":"depois"};return p.addEventListener("dragover",E=>{if(!a.aoReordenarCartao||!bo||bo.de!==e||bo.raia!==r||bo.id===o.id)return;E.preventDefault(),E.stopPropagation();let h=y(E);p.classList.toggle("spro-cartao-antes",h==="antes"),p.classList.toggle("spro-cartao-depois",h==="depois")}),p.addEventListener("dragleave",b),p.addEventListener("drop",E=>{if(b(),!a.aoReordenarCartao)return;let h=Bs(E);!h||h.de!==e||h.raia!==r||(E.preventDefault(),E.stopPropagation(),bo=null,h.id!==o.id&&a.aoReordenarCartao(e,h.id,o.id,y(E),t))}),p}function dd(o,e,r,t){let a=t.cfg.colunasRecolhidas?.includes(o.chave)??!1,n=o.itens.map(p=>p.id),s=d("div",{class:"spro-col-corpo"},...o.itens.map(p=>ld(p,o.chave,r,n,t)));o.itens.length||s.append(d("div",{class:"spro-col-vazia"},o.aceitaSoltar?"Solte aqui":"Vazia"));let i=t.cfg.limite,c=!!t.aoReordenarColuna,l=t.aoAlternarColuna?d("button",{type:"button",class:"spro-col-recolher","aria-expanded":String(!a),"aria-label":a?`Expandir coluna ${o.titulo}`:`Recolher coluna ${o.titulo}`,title:a?"Expandir coluna":"Recolher coluna",draggable:"false",onmousedown:p=>p.stopPropagation(),onclick:p=>{p.preventDefault(),p.stopPropagation(),t.aoAlternarColuna?.(o.chave)}},a?"+":"\u2212"):null,u=d("div",{class:`spro-col-topo${c?" spro-col-arrastavel":""}`,...c?{draggable:"true",title:"Arraste para reordenar a coluna"}:{}},c?d("span",{class:"spro-col-alca","aria-hidden":"true"},"\u22EE\u22EE"):null,d("span",{class:"spro-col-titulo",title:o.titulo},o.titulo),d("span",{class:`spro-col-n${o.excedeu?" spro-excedeu":""}`,title:o.excedeu?`Passou do limite de ${i}`:void 0},i>0?`${o.itens.length}/${i}`:String(o.itens.length)),l,o.aceitaSoltar?null:d("span",{class:"spro-col-trava",title:o.motivoSomenteLeitura},po("bloquear",13))),m=d("section",{class:`spro-col${o.tom?` spro-tom-${o.tom}`:""}${o.excedeu?" spro-col-cheia":""}${a?" spro-col-recolhida":""}`,"data-chave":o.chave},u,s);return c&&(u.addEventListener("dragstart",p=>{p.stopPropagation(),p.dataTransfer?.setData(mr,o.chave),p.dataTransfer?.setData("text/plain",o.titulo),p.dataTransfer&&(p.dataTransfer.effectAllowed="move"),m.classList.add("spro-col-arrastando")}),u.addEventListener("dragend",()=>m.classList.remove("spro-col-arrastando"))),m.addEventListener("dragover",p=>{if(c&&p.dataTransfer?.types.includes(mr)){p.preventDefault(),m.classList.add("spro-col-alvo");return}if(!p.dataTransfer?.types.includes(fr))return;let b=!!bo&&bo.de===o.chave;b&&bo.raia!==r||b&&!t.aoReordenarCartao||!o.aceitaSoltar&&!b||(p.preventDefault(),b||m.classList.add("spro-alvo"))}),m.addEventListener("dragleave",()=>{m.classList.remove("spro-alvo"),m.classList.remove("spro-col-alvo")}),m.addEventListener("drop",p=>{if(m.classList.remove("spro-alvo"),m.classList.remove("spro-col-alvo"),c&&p.dataTransfer?.types.includes(mr)){let y=p.dataTransfer.getData(mr);if(y){p.preventDefault(),y!==o.chave&&t.aoReordenarColuna?.(y,o.chave,e);return}}if(!p.dataTransfer?.getData(fr))return;let b=Bs(p);bo=null,b&&(p.preventDefault(),b.de===o.chave?b.raia===r&&t.aoReordenarCartao&&t.aoReordenarCartao(o.chave,b.id,null,"depois",n):t.aoMover(b.id,b.de,o.chave))}),m}function Qs(o){let e=d("div",{class:"spro-quadro"});e.style.setProperty("--spro-col-largura",`${o.cfg.larguraColuna??280}px`);let r=(t,a)=>{let n=lt(t,o.cfg,o.ctx,o.extras),s=n.map(i=>i.chave);return d("div",{class:"spro-colunas"},...n.map(i=>dd(i,s,a,o)))};if(o.cfg.raiasPorResponsavel&&o.cfg.colunas!=="responsavel")for(let t of rr(o.processos,"responsavel",o.ctx))e.append(d("div",{class:"spro-raia"},d("div",{class:"spro-raia-nome"},t.rotulo,d("span",{class:"spro-grupo-n"},String(t.itens.length))),r(t.itens,`r:${t.chave}`)));else e.append(r(o.processos,""));return o.processos.length||e.prepend(d("div",{class:"spro-vazio"},"Nenhum processo corresponde ao filtro.")),e}var Xs=".spro-fav-estrela, .spro-prj-ic, .spro-dem-cx",ud=[".spro-fav-",".spro-prj-",".spro-dem-cx"],Js=(o,e)=>o.getElementById(`P${e}`)?.querySelectorAll("td")[1],gr=["spro-fav-estrela","spro-prj-ic","spro-dem-cx"],Dt=o=>gr.find(e=>o.classList.contains(e))??"";function pd(o,e,r){for(let t of Array.from(o.attributes))!e.hasAttribute(t.name)&&t.name!=="data-spro-id"&&t.name!=="data-tip"&&o.removeAttribute(t.name);for(let t of Array.from(e.attributes))t.name!=="aria-busy"&&t.name!=="title"&&o.getAttribute(t.name)!==t.value&&o.setAttribute(t.name,t.value);e.getAttribute("title")&&o.getAttribute("data-tip")!==e.getAttribute("title")&&o.setAttribute("data-tip",e.getAttribute("title")),o.removeAttribute("aria-busy"),o.setAttribute("data-spro-id",r),o.innerHTML!==e.innerHTML&&o.replaceChildren(...Array.from(e.cloneNode(!0).childNodes))}function Ks(){let o=new Map;return function(r,t){let a=Js(r,t),n=new Set,s=[];if(a){let i=[...a.querySelectorAll(Xs)].sort((c,l)=>gr.indexOf(Dt(c))-gr.indexOf(Dt(l)));for(let c of i){let l=`${t}|${Dt(c)}`;n.add(l);let u=o.get(l);u?pd(u,c,t):(u=c.cloneNode(!0),u.removeAttribute("aria-busy"),u.setAttribute("data-spro-id",t),o.set(l,u)),s.push(u)}}for(let i of gr)n.has(`${t}|${i}`)||o.delete(`${t}|${i}`);return s}}function Mt(o,e){let r=Js(o,e);return r?[...r.querySelectorAll(`${Xs}, .acompanhamentoesp_icon`)].map(t=>`${t.className}|${t.getAttribute("aria-pressed")??""}|${t.getAttribute("aria-label")??""}|${t.hasAttribute("data-atraso")?1:0}|${t.querySelector('[class$="-n"]')?.textContent??""}`).join(";"):""}function Ws(o){let e=[];for(let r of Array.from(o.styleSheets??[])){let t;try{t=r.cssRules}catch{continue}for(let a of Array.from(t)){let n=a.cssText;ud.some(s=>n.includes(s))&&e.push(n)}}return e.join(`
`)}var md=30;function fd(o){let e=[],r=(a,n)=>{let s=a?.getAttribute("data-tarefa");e.push({marca:s==null?null:s==="x",texto:n.replace(/\u00a0/g," ").replace(/\n+$/,"")})},t="";for(let a of Array.from(o.childNodes))if(a.nodeType===3)t+=a.textContent??"";else if(a.nodeType===1){let n=a;if(t){for(let s of t.split(`
`))r(null,s);t=""}n.tagName==="BR"?r(null,""):r(n,n.textContent??"")}if(t)for(let a of t.split(`
`))r(null,a);return e.length?e:[{marca:null,texto:""}]}function Ys(o,e){let r=o.ownerDocument;o.replaceChildren(...e.map(t=>{let a=r.createElement("div");return a.className="spro-pi-linha",t.marca!==null&&a.setAttribute("data-tarefa",t.marca?"x":"o"),t.texto?a.textContent=t.texto:a.append(r.createElement("br")),a}))}function Zs(o,e){let r=o.prioridade,t=()=>{},a=d("div",{class:"spro-pi-editor",contenteditable:"true",role:"textbox","aria-multiline":"true","aria-label":"Anota\xE7\xE3o",spellcheck:"true"}),n=d("span",{class:"spro-pi-contador"}),s=d("button",{type:"button",class:"spro-pi-bt","data-tip":"Lista de tarefas (nas linhas selecionadas)","aria-label":"Lista de tarefas"},q("check",16)),i=d("button",{type:"button",class:"spro-pi-bt","data-tip":"Prioridade","aria-label":"Prioridade"},po("prioridade",16)),c=d("button",{type:"button",class:"spro-pi-bt","data-tip":"Inserir a data de hoje","aria-label":"Inserir a data de hoje"},q("calendario",16)),l=d("div",{class:"spro-pi-barra"},s,c,i,n),u=d("div",{class:"spro-pi"},a,l),m=()=>fd(a),p=()=>Ge(m());function b(){u.classList.toggle("spro-pi-prio",r),i.setAttribute("aria-pressed",String(r));let h=p().length;n.textContent=`${h}/${500}`,n.classList.toggle("spro-pi-estouro",h>500),t()}Ys(a,Lo(o.texto)),b();function y(){let h=e.getSelection?.()??e.ownerDocument.getSelection?.()??null,w=Array.from(a.children),O=N=>{let z=N;for(;z&&z.parentNode!==a;)z=z.parentNode;return z?w.indexOf(z):-1};if(!h||!h.rangeCount)return[];let x=O(h.anchorNode),M=O(h.focusNode);if(x<0&&M<0)return[];let[C,D]=[Math.min(x<0?M:x,M<0?x:M),Math.max(x,M)];return Array.from({length:D-C+1},(N,z)=>C+z)}let E=h=>{Ys(a,h),b()};for(let h of[s,c,i])h.addEventListener("mousedown",w=>w.preventDefault());return s.addEventListener("click",()=>{let h=m(),w=y();E(Xr(h,w.length?w:h.map((O,x)=>x).filter(O=>O===h.length-1))),a.focus()}),i.addEventListener("click",()=>{r=!r,b()}),c.addEventListener("click",()=>{a.focus();let h=xo(Ko());e.ownerDocument.execCommand?.("insertText",!1,h)||(a.append(h),b())}),a.addEventListener("input",b),a.addEventListener("paste",h=>{h.preventDefault();let w=h.clipboardData?.getData("text/plain")??"";e.ownerDocument.execCommand?.("insertText",!1,w.replace(/\r\n?/g,`
`))}),a.addEventListener("mousedown",h=>{let w=h.target.closest?.(".spro-pi-linha");!w||!w.hasAttribute("data-tarefa")||h.clientX-w.getBoundingClientRect().left>md||(h.preventDefault(),E(Ue(m(),Array.from(a.children).indexOf(w))))}),a.addEventListener("keydown",h=>{if(h.key!=="Enter"||h.shiftKey)return;let w=e.getSelection?.()??e.ownerDocument.getSelection?.()??null,O=y(),x=m();w?.isCollapsed&&O.length===1&&x[O[0]]?.marca!==null&&!x[O[0]].texto.trim()&&(h.preventDefault(),E(Xr(x,[O[0]])))}),{el:u,texto:p,prioridade:()=>r,aoMudar:h=>{t=h},foco:()=>{a.focus()}}}var hd=o=>o instanceof Error?o.message:String(o);async function Ct(o,e,r,t,a){let n=0,s=[],i=0;for(let c of e){let l=o.todos().find(u=>u.id===c.id)??c;o.aplicarLocal(l.id,r(l));try{await o.gravar(()=>t(l)),n+=1}catch(u){o.aplicarLocal(l.id,l),s.push(`${l.protocolo}: ${hd(u)}`)}a?.(i+=1,e.length)}return{ok:n,falhas:s}}function Ot(o,e,r){e.falhas.length?o.aviso(`${r}: ${e.ok} ok, ${e.falhas.length} com erro \u2014 ${e.falhas[0]}`):o.aviso(`${r}: ${e.ok} ${e.ok===1?"processo atualizado":"processos atualizados"}.`)}function oi(o,e,r){let t=pr(e,o.selecionados(),o.todos(),!0,r).filter(n=>n.id!==e.id);if(!t.length)return null;let a=d("input",{type:"checkbox"});return{el:d("label",{class:"spro-rotulo-linha spro-estender"},a,` Aplicar tamb\xE9m aos ${t.length} ${t.length===1?"outro selecionado":"outros selecionados"}`),marcado:()=>a.checked,n:()=>t.length}}var kt=(...o)=>d("div",{class:"spro-dialogo-rodape"},...o),Lt=(o="Salvar")=>d("button",{type:"button",class:"spro-botao primario"},q("check",15),o);function ei(o,e){let r=[],t=e.atribuicao?.sigla??"",a=To({rotulo:"Respons\xE1vel",icone:"pessoa",busca:!0,larguraLista:320,vazio:"Escolher o respons\xE1vel\u2026",opcoes:()=>[{valor:"",rotulo:"Sem respons\xE1vel",descricao:"Remove a atribui\xE7\xE3o"},...r.map(u=>({valor:u.sigla,rotulo:u.nome===u.sigla?u.sigla:u.nome,descricao:u.sigla}))],valor:[t],aoMudar:([u])=>{t=u??"",c()}}),n=oi(o,e,()=>!0),s=Lt(),i=d("p",{class:"spro-suave"},"Carregando os usu\xE1rios da unidade\u2026"),c=()=>{s.disabled=!r.length||t===(e.atribuicao?.sigla??"")},l=ae(o.raiz,{titulo:"Respons\xE1vel",subtitulo:e.protocolo,icone:"pessoa",conteudo:d("div",{class:"spro-form"},d("label",{class:"spro-campo-rotulo"},"Atribuir a",a.el),i,n?.el??null,kt(s))});o.extras().then(u=>{r=u.responsaveis??[],i.textContent=r.length?"":"N\xE3o foi poss\xEDvel ler os usu\xE1rios da unidade.",a.atualizar(),c()}).catch(()=>{i.textContent="N\xE3o foi poss\xEDvel ler os usu\xE1rios da unidade."}),c(),s.addEventListener("click",async()=>{let u=t?r.find(p=>p.sigla===t)??{sigla:t,nome:t}:null,m=n?.marcado()?pr(e,o.selecionados(),o.todos(),!0,()=>!0):[e];s.disabled=!0,l.fechar(),Ot(o,await Ct(o,m,p=>Gs(p,u),p=>o.atribuir(p.protocolo,u?.sigla??null)),u?`Respons\xE1vel: ${u.nome}`:"Atribui\xE7\xE3o removida")})}function It(o,e){let r=Zs({texto:e.anotacao?.texto??"",prioridade:e.anotacao?.prioridade??!1},o.raiz),t=Lt(),a=e.anotacao?d("button",{type:"button",class:"spro-botao perigo"},q("lixeira",15),"Remover anota\xE7\xE3o"):null,n=()=>{let c=dr(r.texto()),l=r.texto().length>500;t.disabled=!c||l||c===(e.anotacao?.texto??"")&&r.prioridade()===(e.anotacao?.prioridade??!1)};r.aoMudar(n);let s=ae(o.raiz,{titulo:"Anota\xE7\xE3o",subtitulo:e.protocolo,icone:"nota",largo:!0,conteudo:d("div",{class:"spro-form"},r.el,e.anotacao?.autor?d("p",{class:"spro-suave"},`\xDAltima edi\xE7\xE3o: ${e.anotacao.autor}`):null,kt(a,t))});r.foco(),n();let i=async(c,l,u)=>{s.fechar(),Ot(o,await Ct(o,[e],m=>ur(m,c,l,o.autor),m=>o.anotar(m.protocolo,{texto:c,prioridade:l})),u)};t.addEventListener("click",()=>void i(dr(r.texto()),r.prioridade(),"Anota\xE7\xE3o salva")),a?.addEventListener("click",()=>void i("",!1,"Anota\xE7\xE3o removida"))}function ri(o,e){let r=e.marcadores.map(p=>({nome:p.nome,texto:p.texto})),t=[],a=d("div",{class:"spro-marcadores-lista"}),n=oi(o,e,p=>!p.sigiloso),s=Lt(),i=d("p",{class:"spro-suave"},"Carregando os marcadores da unidade\u2026"),c=To({rotulo:"Adicionar marcador",icone:"etiqueta",busca:!0,larguraLista:320,vazio:"Adicionar marcador\u2026",opcoes:()=>t.filter(p=>!r.some(b=>b.nome.toLowerCase()===p.toLowerCase())).map(p=>({valor:p,rotulo:p,cor:Go(o.corDoMarcador(p))})),aoMudar:([p])=>{p&&(r=[...r,{nome:p,texto:""}],c.definir([],!1),u())}}),l=()=>Fs(e.marcadores,r);function u(){a.replaceChildren(...r.length?r.map((p,b)=>{let y=d("input",{type:"text",class:"spro-campo",maxlength:String(250),placeholder:"Texto do marcador (opcional)","aria-label":`Texto de ${p.nome}`,value:p.texto});return y.addEventListener("input",()=>{r[b]={...p,texto:y.value},s.disabled=!l().length}),d("div",{class:"spro-marcador-linha"},d("span",{class:"spro-marcador",title:p.nome},d("i",{style:`background:${Go(o.corDoMarcador(p.nome))}`}),p.nome),y,d("button",{type:"button",class:"spro-botao-icone pequeno",title:`Remover ${p.nome}`,"aria-label":`Remover ${p.nome}`,onclick:()=>{r=r.filter((E,h)=>h!==b),u()}},q("fechar",13)))}):[d("p",{class:"spro-suave"},"Nenhum marcador. Adicione abaixo.")]),c.atualizar(),s.disabled=!l().length}let m=ae(o.raiz,{titulo:"Marcadores",subtitulo:e.protocolo,icone:"etiqueta",conteudo:d("div",{class:"spro-form"},a,c.el,i,n?.el??null,kt(s))});u(),o.extras().then(p=>{t=p.marcadores??[],i.textContent=t.length?"":"N\xE3o foi poss\xEDvel ler os marcadores da unidade.",u()}).catch(()=>{i.textContent="N\xE3o foi poss\xEDvel ler os marcadores da unidade."}),s.addEventListener("click",async()=>{let p=l();if(!p.length)return;let b=n?.marcado()?pr(e,o.selecionados(),o.todos(),!0,y=>!y.sigiloso):[e];m.fechar(),Ot(o,await Ct(o,b,y=>js(y,wt(p,y),o.corDoMarcador),async y=>{for(let E of wt(p,y))E.tipo==="remover"?await o.marcar(y.protocolo,{marcador:E.nome,remover:!0}):await o.marcar(y.protocolo,{marcador:E.nome,texto:E.texto})}),"Marcadores")})}function ti(o,e,r,t,a=8){let n=Math.max(1,e),s=t>0?t:n*40,i=Math.max(0,Math.min(o,Math.floor(r/n)-a)),c=Math.min(o,Math.ceil((r+s)/n)+a);return{inicio:i,fim:c,antes:i*n,depois:Math.max(0,o-c)*n}}async function bd(o,e){let r=o.defaultView?.navigator?.clipboard?o.defaultView.navigator:globalThis.navigator;try{if(r?.clipboard?.writeText)return await r.clipboard.writeText(e),!0}catch{}try{let t=d("textarea",{readonly:!0,"aria-hidden":"true",style:"position:fixed;top:0;left:-9999px;opacity:0"});t.value=e,o.body.append(t),t.select();let a=o.execCommand("copy");return t.remove(),a}catch{return!1}}var vd=1500;function ai(o){let r=m=>`${m}${o.compacto?" spro-acao-num-compacta":""}`,t=`Abrir ${o.protocolo} em nova aba`,a;o.href?(a=d("a",{class:r("spro-nova-guia"),href:o.href,target:"_blank",rel:"noopener","aria-label":t},q("novaAba",14)),a.addEventListener("click",m=>m.stopPropagation())):(a=d("button",{type:"button",class:r("spro-nova-guia"),"aria-label":t},q("novaAba",14)),a.addEventListener("click",m=>{m.preventDefault(),m.stopPropagation(),o.aoAbrirNovaAba?.()})),a.addEventListener("keydown",m=>m.stopPropagation());let n=o.copiar??(m=>bd(o.doc,m)),s=d("span",{class:"spro-sr",role:"status","aria-live":"polite"}),i=d("button",{type:"button",class:r("spro-copiar-num"),"aria-label":"Copiar n\xFAmero do processo"},q("copiar",14),s),c,l=m=>{i.classList.toggle("spro-copiado",m),i.querySelector("svg")?.replaceWith(q(m?"check":"copiar",14))};i.addEventListener("keydown",m=>m.stopPropagation()),i.addEventListener("click",m=>{m.preventDefault(),m.stopPropagation(),n(o.protocolo).then(p=>{s.textContent=p?"N\xFAmero copiado":"N\xE3o foi poss\xEDvel copiar",p&&(l(!0),clearTimeout(c),c=setTimeout(()=>{l(!1),s.textContent=""},vd))})});let u=o.doc.createDocumentFragment();return u.append(a,i),u}var Nt=5e3,si=120,xd=480,Ad=24,yd=96,Ed="spro_altura:",Pd={},ni=new WeakMap,Sd=o=>{let e=o??Pd,r=ni.get(e);if(r)return r;let t=new Map;return ni.set(e,t),t};function wd(o,e=si,r=Nt){let t=typeof o=="object"&&o!==null?o:{},a=typeof t.px=="number"&&Number.isFinite(t.px)?Math.round(Math.min(r,Math.max(e,t.px))):null;return{auto:t.auto===!0,px:a}}function ii(o){let{rolagem:e}=o,r=e.ownerDocument,t=o.minPx??si,a=Math.max(t,o.maxPx??Nt),n=o.area??null,s=Sd(n),i=`${Ed}${o.chave}`,c=o.padraoVh!==void 0?`${o.padraoVh}vh`:`${o.padraoPx??xd}px`,l=S=>Math.round(Math.min(a,Math.max(t,S))),u=s.get(o.chave)??{auto:!1,px:null},m=s.has(o.chave),p=!1,b=0,y=null,E=`spro-altura-${o.chave.replace(/[^\w-]/g,"-")}`;e.classList.add("spro-altura-rolagem"),e.id||(e.id=E);let h=d("div",{class:"spro-altura-alca",role:"separator","aria-orientation":"horizontal","aria-label":o.rotulo??"Redimensionar a altura da lista","aria-controls":e.id,"aria-valuemin":String(t),"aria-valuemax":String(a),tabindex:"0"}),w=()=>{let S=e.getBoundingClientRect?.().height||e.offsetHeight||0;return S>0?S:u.px??t};function O(){e.style.setProperty("--spro-altura-max",u.auto?`${Nt}px`:u.px!==null?`${u.px}px`:c);let S=u.auto?"auto":"limitada";e.setAttribute("data-altura",S),h.setAttribute("data-altura",S);let I=Math.round(w());h.setAttribute("aria-valuenow",String(Math.min(a,Math.max(t,I)))),h.setAttribute("aria-valuetext",u.auto?"Ajustada ao conte\xFAdo":`${I} pixels`),h.setAttribute("title",u.auto?"Duplo clique: voltar \xE0 altura limitada":"Arraste para mudar a altura. Duplo clique: ajustar ao conte\xFAdo")}function x(){if(s.set(o.chave,{...u}),!!n)try{n.gravar({[i]:{auto:u.auto,px:u.px}}).catch(()=>{})}catch{}}function M(S){let I=()=>{b=0,p||o.aoMudar?.({...u})},U=r.defaultView;if(S||!U?.requestAnimationFrame){b&&U?.cancelAnimationFrame&&U.cancelAnimationFrame(b),I();return}b||(b=U.requestAnimationFrame(I))}function C(S,I=!1){m=!0,u=S,O(),M(!I),I||x()}let D=()=>C({auto:!0,px:u.px}),N=S=>C({auto:!1,px:S!==void 0?l(S):u.px});function z(S){let I=S;if(!(I.button!==void 0&&I.button>0)){S.preventDefault(),y={y:I.clientY,base:w()},h.classList.add("spro-altura-arrastando");try{h.setPointerCapture?.(I.pointerId)}catch{}}}function oo(S){if(!y)return;let I=S;if(I.buttons===0)return X(S);C({auto:!1,px:l(y.base+(I.clientY-y.y))},!0)}function X(S){if(!y)return;let I=S;y=null,h.classList.remove("spro-altura-arrastando");try{h.releasePointerCapture?.(I.pointerId)}catch{}x(),M(!0)}function P(S){S.preventDefault(),u.auto?N():D()}function T(S){let I=S;S.stopPropagation();let U=I.shiftKey?yd:Ad;switch(I.key){case"ArrowUp":N(w()-U);break;case"ArrowDown":N(w()+U);break;case"Home":N(t);break;case"End":D();break;case"Enter":case" ":u.auto?N():D();break;default:return}S.preventDefault()}if(h.addEventListener("pointerdown",z),h.addEventListener("pointermove",oo),h.addEventListener("pointerup",X),h.addEventListener("pointercancel",X),h.addEventListener("lostpointercapture",X),h.addEventListener("dblclick",P),h.addEventListener("keydown",T),h.addEventListener("click",S=>S.stopPropagation()),O(),!m&&n)try{n.obter(i).then(S=>{m||p||!(i in S)||(u=wd(S[i],t,a),s.set(o.chave,{...u}),O(),M(!0))}).catch(()=>{})}catch{}return{alca:h,estado:()=>({...u}),ajustarAoConteudo:D,limitar:S=>N(S),destruir(){p=!0,y=null}}}var br={compacta:34,confortavel:48},Dd={processo:"minmax(340px, 370px)",tipo:"minmax(120px, 1.2fr)",especificacao:"minmax(200px, 2fr)",responsavel:"minmax(90px, 130px)",marcadores:"minmax(120px, 1.3fr)",prazo:"minmax(120px, 150px)",anotacao:"minmax(130px, 1.4fr)",caixa:"84px",parado:"84px",sinais:"minmax(110px, 150px)"},Md={processo:"protocolo",tipo:"tipo",responsavel:"responsavel",marcadores:"marcador",prazo:"prazo",caixa:"caixa",parado:"parado",sinais:"novo"};function Cd(o){let e=o.trim().split(/\s+/);return e.length>2?`${e[0]} ${e[e.length-1]}`:o}function vr(o,e){return d("button",{type:"button",class:"spro-lapis",title:o,"aria-label":o,onclick:r=>{r.preventDefault(),r.stopPropagation(),e()}},q("lapis",13))}var mo=(o,e,r)=>d(o,{class:e},r);function Od(o,e,r,t){let a=mo("div",`spro-c spro-c-${e}`);switch(e){case"processo":{let n=t.icones(o.id),s=u=>n.find(m=>m.classList.contains(u))??d("span",{class:"spro-slot"}),i=o.acompanhamentoEspecial?d("span",{class:"spro-acomp",title:o.acompanhamentoGrupo?`Acompanhamento especial: ${o.acompanhamentoGrupo}`:"Acompanhamento especial"},q("olho",15)):d("span",{class:"spro-slot"});a.append(d("span",{class:"spro-icones"},s("spro-fav-estrela"),s("spro-prj-ic"),s("spro-dem-cx"),i));let c=o.grupo==="recebidos";t.semOrigem||a.append(d("span",{class:`spro-origem spro-origem-${o.grupo}`,title:c?"Processo recebido: veio de outra unidade":"Processo gerado: autuado nesta unidade",role:"img","aria-label":c?"Processo recebido":"Processo gerado"},po(c?"recebido":"gerado",16)));let l=d("a",{class:`spro-proc${o.naoVisualizado?" spro-novo":""}`,href:o.link??"#",title:"Abrir o processo"},o.protocolo);a.append(l),o.sigiloso&&a.append(d("span",{class:"spro-sigilo spro-sigilo-ic","data-tip":"Processo sigiloso",role:"img","aria-label":"Processo sigiloso"},po("cadeado",13))),o.urgente&&a.append(d("span",{class:"spro-urgente",title:"Marcado como urgente"},"urgente")),o.trancado&&a.append(d("span",{class:"spro-sigilo",title:"Processo trancado"},"trancado")),a.append(ai({protocolo:o.protocolo,doc:document,href:o.link}));break}case"tipo":a.append(mo("span","spro-corta",o.tipo)),a.title=o.tipo;break;case"especificacao":{if(a.classList.add("spro-editavel"),t.editando===o.id){let n=d("input",{type:"text",class:"spro-espec-input",maxlength:"100",value:t.rascunho,"aria-label":"Especifica\xE7\xE3o do processo"});n.addEventListener("input",()=>t.aoDigitarEspec(n.value)),n.addEventListener("keydown",l=>{l.stopPropagation(),l.key==="Enter"?t.aoSalvarEspec(o.id):l.key==="Escape"&&t.aoCancelarEspec()});let s=l=>l.preventDefault(),i=d("button",{type:"button",class:"spro-lapis spro-lapis-ok",title:"Salvar (Enter)","aria-label":"Salvar",onclick:()=>t.aoSalvarEspec(o.id)},q("check",14)),c=d("button",{type:"button",class:"spro-lapis",title:"Cancelar (Esc)","aria-label":"Cancelar",onclick:()=>t.aoCancelarEspec()},q("fechar",14));i.addEventListener("pointerdown",s),c.addEventListener("pointerdown",s),a.append(d("span",{class:"spro-edicao"},n,i,c));break}a.append(mo("span","spro-corta",o.especificacao)),a.title=o.especificacao,o.sigiloso||a.append(vr("Editar a especifica\xE7\xE3o",()=>t.aoEditarEspec(o.id)));break}case"responsavel":a.classList.add("spro-editavel"),o.atribuicao?(a.append(mo("span","spro-corta",t.nomesCompletos?Cd(o.atribuicao.nome):o.atribuicao.sigla)),a.title=t.nomesCompletos?o.atribuicao.sigla:o.atribuicao.nome):a.append(d("span",{class:"spro-prazo-vazio spro-vazio-edicao"},"atribuir")),a.append(vr(o.atribuicao?"Mudar o respons\xE1vel":"Atribuir a algu\xE9m",()=>t.aoEditar(o.id,"responsavel")));break;case"marcadores":a.classList.add("spro-editavel"),o.marcadores.length&&a.append(d("span",{class:"spro-pilulas"},...o.marcadores.map(n=>d("span",{class:"spro-marcador",title:n.texto?`${n.nome}: ${n.texto}`:n.nome},d("i",{style:`background:${Go(n.cor)}`}),n.nome)))),o.sigiloso||(o.marcadores.length||a.append(d("span",{class:"spro-prazo-vazio spro-vazio-edicao"},"marcar")),a.append(vr(o.marcadores.length?"Editar os marcadores":"Adicionar marcador",()=>t.aoEditar(o.id,"marcadores"))));break;case"prazo":{let n=ho(o,r);a.classList.add("spro-editavel");let s=n?"Editar o prazo":"Definir um prazo",i=d("button",{type:"button",class:"spro-prazo-b",title:n?`${Pt(o,r)}
${n.dica}

${s}`:s,"aria-label":s,onclick:c=>{c.preventDefault(),c.stopPropagation(),t.aoAbrirPrazo(o.id)}},n?mo("span",`spro-prazo spro-prazo-${n.situacao}`,n.texto):mo("span","spro-prazo-vazio","definir"));a.append(i,d("span",{class:"spro-lapis spro-lapis-fixo","aria-hidden":"true"},q("lapis",13)));break}case"anotacao":a.classList.add("spro-editavel"),o.anotacao?(a.append(mo("span",`spro-corta${o.anotacao.prioridade?" spro-prio":""}`,Dn(o.anotacao.texto))),a.setAttribute("data-tip-nota",o.anotacao.texto),a.setAttribute("data-tip-autor",o.anotacao.autor)):o.sigiloso||a.append(d("span",{class:"spro-prazo-vazio spro-vazio-edicao"},"anotar")),o.sigiloso||a.append(vr(o.anotacao?"Editar a anota\xE7\xE3o":"Adicionar anota\xE7\xE3o",()=>t.aoEditar(o.id,"anotacao")));break;case"caixa":{let n=Zo(So(o,r));a.append(mo("span","spro-suave",n)),n&&(a.title=es);break}case"parado":{let n=No(o,r);a.append(mo("span","spro-suave",Zo(n))),n!==null&&(a.title="Dias desde a \xFAltima movimenta\xE7\xE3o (vis\xE3o detalhada do SEI).");break}case"sinais":for(let n of Et(o))a.append(mo("span","spro-sinal",n));break}return a}var kd=68;function ci(o,e={}){let r=o,t=mo("div","spro-cab"),a=mo("div","spro-corpo"),n=d("div",{class:"spro-rolagem",tabindex:"-1"},a),s=d("div",{class:"spro-tabela",role:"table"},t,n),i=ii({rolagem:n,chave:"grade-controle",padraoVh:kd,area:e.area??null,rotulo:"Redimensionar a altura da grade de processos",aoMudar:()=>{r.linhas.length&&E()}});s.append(i.alca);let c="",l=!1,u=!1,m=()=>`36px ${r.colunas.map(x=>Dd[x]).join(" ")}`;function p(){t.replaceChildren(),t.style.gridTemplateColumns=m();let x=r.linhas.filter(D=>D.tipo==="processo").map(D=>D.processo.id),M=x.filter(D=>r.selecionados.has(D)).length,C=d("input",{type:"checkbox",class:"spro-cb","aria-label":"Marcar todos os processos vis\xEDveis",title:"Marcar todos os vis\xEDveis",disabled:!x.length});C.checked=x.length>0&&M===x.length,C.indeterminate=M>0&&M<x.length,C.addEventListener("change",()=>r.aoMarcarGrupo(x,C.checked)),t.append(mo("div","spro-c spro-c-cb")),t.firstElementChild.append(C);for(let D of r.colunas){let N=Md[D],z=N?r.ordem.findIndex(X=>X.campo===N):-1,oo=d("div",{class:`spro-c spro-th${N?" spro-ordenavel":""}`,role:"columnheader",...z>=0?{"aria-sort":r.ordem[z].decrescente?"descending":"ascending"}:{}});if(N){let X=d("button",{type:"button",class:"spro-th-b",title:"Ordenar (Shift acrescenta outro crit\xE9rio)",onclick:P=>r.aoOrdenar(N,P.shiftKey)},jo[D]);z>=0&&X.append(d("span",{class:"spro-seta-ordem"},`${r.ordem[z].decrescente?"\u2193":"\u2191"}${r.ordem.length>1?z+1:""}`)),oo.append(X)}else oo.append(jo[D]);t.append(oo)}}function b(x,M){let C=r.selecionados.has(x.id),D=d("input",{type:"checkbox",class:"spro-cb","aria-label":`Marcar ${x.protocolo}`,title:x.naPaginaAtual?void 0:`Est\xE1 na p\xE1gina ${x.pagina+1} do SEI: as a\xE7\xF5es do SEI aceitam processos de uma p\xE1gina por vez`});D.checked=C,D.addEventListener("change",()=>r.aoSelecionar(x.id,D.checked));let N=d("div",{class:`spro-linha${C?" spro-sel":""}${r.foco===x.id?" spro-foco":""}${x.urgente?" spro-linha-urgente":""}`,role:"row","data-id":x.id,"data-grupo":M});N.style.gridTemplateColumns=m(),N.style.height=`${br[r.densidade]}px`;let z=mo("div","spro-c spro-c-cb");return z.append(D),N.append(z,...r.colunas.map(oo=>Od(x,oo,r.ctx,r))),N}function y(x){let M=x.grupo.itens.map(N=>N.id),C=d("button",{type:"button",class:"spro-grupo-b","aria-expanded":String(!x.recolhido),onclick:()=>r.aoGrupo(x.grupo.chave)},d("span",{class:`spro-grupo-seta${x.recolhido?" spro-fechado":""}`},po("seta",14)),d("span",{class:"spro-grupo-nome"},x.grupo.rotulo),d("span",{class:"spro-grupo-n"},String(x.grupo.itens.length))),D=d("div",{class:`spro-grupo${x.grupo.tom?` spro-tom-${x.grupo.tom}`:""}`,role:"row"},C);if(M.length){let N=M.every(z=>r.selecionados.has(z));D.append(d("button",{type:"button",class:"spro-link",onclick:()=>r.aoMarcarGrupo(M,!N)},N?"Desmarcar grupo":"Marcar grupo"))}return D.style.height=`${br[r.densidade]}px`,D}function E(){let x=br[r.densidade],M=ti(r.linhas.length,x,n.scrollTop||0,n.clientHeight||0);a.style.paddingTop=`${M.antes}px`,a.style.paddingBottom=`${M.depois}px`,a.replaceChildren(...r.linhas.slice(M.inicio,M.fim).map(D=>D.tipo==="grupo"?y(D):b(D.processo,D.grupo)));let C=a.querySelector(".spro-espec-input");C&&l?(l=!1,C.focus(),C.setSelectionRange?.(C.value.length,C.value.length)):C&&C.getRootNode()instanceof ShadowRoot&&C.getRootNode().activeElement!==C&&u&&C.focus()}let h=0;n.addEventListener("scroll",()=>{if(h)return;let x=n.ownerDocument.defaultView;if(!x?.requestAnimationFrame)return E();h=x.requestAnimationFrame(()=>{h=0,E()})});function w(x){let M=x.colunas.join()!==r.colunas.join()||x.ordem!==r.ordem||x.selecionados!==r.selecionados;x.editando&&x.editando!==r.editando&&(l=!0),u=!!x.editando,r=x;let C=`${r.colunas.join()}|${r.densidade}`;if((M||C!==c)&&(p(),c=C),!r.linhas.length){a.style.paddingTop=a.style.paddingBottom="0",a.replaceChildren(d("div",{class:"spro-vazio"},"Nenhum processo corresponde ao filtro."));return}E()}function O(x){let M=r.linhas.findIndex(D=>D.tipo==="processo"&&D.processo.id===x);if(M<0)return!1;let C=br[r.densidade];return M*C<n.scrollTop?n.scrollTop=M*C:(M+1)*C>n.scrollTop+n.clientHeight&&n.clientHeight>0&&(n.scrollTop=(M+1)*C-n.clientHeight),E(),!0}return w(o),{el:s,atualizar:w,mostrar:O,rolagem:n,altura:i}}var Ld=[["/","Buscar"],["j / k","Linha seguinte / anterior"],["x","Marcar a linha"],["Enter","Abrir o processo"],["g t","Ver a tabela"],["g q","Ver o quadro"],["Esc","Limpar a busca ou a sele\xE7\xE3o"],["?","Esta ajuda"]],li=o=>o==="grupo:recebidos"?"grupo:gerados":o==="grupo:gerados"?"grupo:recebidos":null,Id={"resp:eu":"Processos atribu\xEDdos a voc\xEA","grupo:recebidos":"Processos que vieram de outra unidade","grupo:gerados":"Processos autuados nesta unidade","prazo:atrasado":"Prazo vencido e ainda n\xE3o conclu\xEDdo","prazo:semana":"Vencem nos pr\xF3ximos 7 dias","resp:sem":"Processos sem respons\xE1vel","novo:sim":"Ainda n\xE3o abertos nesta unidade","novo:visita":"Chegaram depois da sua \xFAltima visita","parado:>30d":"Sem movimenta\xE7\xE3o h\xE1 mais de 30 dias (vis\xE3o detalhada do SEI)"},Nd=[["Meus","resp:eu",{comum:"pessoa"},""],["Recebidos","grupo:recebidos",{grade:"recebido"},""],["Gerados","grupo:gerados",{grade:"gerado"},""],["Atrasados","prazo:atrasado",{comum:"alerta"},"perigo"],["Vencem na semana","prazo:semana",{comum:"calendario"},"aviso"],["Sem respons\xE1vel","resp:sem",{grade:"semPessoa"},""],["N\xE3o visualizados","novo:sim",{grade:"olhoFechado"},""],["Novos desde a \xFAltima visita","novo:visita",{comum:"brilho"},"novo"],["Parados h\xE1 +30 dias","parado:>30d",{comum:"historico"},""]];function di(o){let{doc:e}=o,r=o.inicial.processos,t=re(),a=[],n="",s=new Set,i=new Set(ht(e)),c=null,l={vistoEm:{}},u,m=null,p=!1,b=!1,y="",E={},h=!1,w=!1,O,x=!1,M=Ms(o.mover),C=new AbortController,D=()=>({hoje:o.hoje(),agora:o.agora(),...o.eu?{eu:o.eu}:{},...u!==void 0?{visitaAnterior:u}:{},...S?{andamentos:S.dados()}:{}}),N=e.createElement("div");N.id="spro-grade",N.setAttribute("data-spro-grade-host","1"),N.setAttribute("data-tema",o.escuro?"escuro":"claro");let z=N.attachShadow({mode:"open"}),oo=e.createElement("style");oo.textContent=o.css;let X=d("div",{class:`spro-app${o.escuro?" spro-escuro":""}`}),P=e.createElement("style");z.append(oo,P,X);let T=On(z),S=o.consultarAndamento?Us({sombra:z,agora:()=>o.agora(),armazem:o.armazem,consultar:(f,g)=>o.consultarAndamento(f,g),processos:()=>r,aoMudar:()=>W(),aviso:f=>Y(f),simultaneas:o.andamentoSimultaneas,pausaMs:o.andamentoPausaMs,semDebounce:o.semDebounce}):null,I=d("input",{type:"search",class:"spro-busca",placeholder:"Buscar: texto, resp:ana, prazo:<7d, marcador:urgente...","aria-label":"Buscar processos",spellcheck:"false",autocomplete:"off"}),U=d("div",{class:"spro-chips"}),eo=d("div",{class:"spro-rapidos"}),_=d("div",{class:"spro-status",role:"status","aria-live":"polite"}),ro=d("div",{class:"spro-lote",hidden:!0}),fo=d("div",{class:"spro-conteudo"}),no=d("div",{class:"spro-painel",hidden:!0}),$t=d("div",{class:"spro-avisos","aria-live":"polite"}),ie=d("div",{class:"spro-ajuda-atalhos",hidden:!0},d("strong",{},"Atalhos"),...Ld.map(([f,g])=>d("div",{},d("kbd",{},f),` ${g}`))),vi=[["protocolo","N\xFAmero do processo"],["prazo","Prazo"],["tipo","Tipo"],["responsavel","Respons\xE1vel"],["marcador","Marcador"],["caixa","Tempo na caixa"],["parado","Parado h\xE1"],["novo","N\xE3o visualizados"]],Er=To({rotulo:"Agrupar por",icone:"camadas",classe:"spro-combo-compacto",busca:!1,vazio:"Sem agrupamento",opcoes:Object.keys(it).filter(f=>S||!Pe(f)).map(f=>({valor:f,rotulo:f==="nenhum"?"Sem agrupamento":`Agrupar: ${it[f]}`,...Pe(f)?{descricao:"Consulta o andamento de cada processo"}:{}})),valor:["nenhum"],aoMudar:([f])=>{let g=f??"nenhum",v=t.agrupar;G({agrupar:g}),S&&Pe(g)&&S.aoEscolherAgrupamento().then(A=>{!A&&t.agrupar===g&&G({agrupar:v})})}}),zt=To({rotulo:"Ordenar por",icone:"ordenar",classe:"spro-combo-compacto",busca:!1,vazio:"Ordem do SEI",opcoes:[{valor:"",rotulo:"Ordem do SEI"},...vi.flatMap(([f,g])=>[{valor:`${f}:a`,rotulo:`${g} \u2191`,descricao:"Crescente"},{valor:`${f}:d`,rotulo:`${g} \u2193`,descricao:"Decrescente"}])],valor:[""],aoMudar:([f])=>{let[g,v]=(f??"").split(":");G({ordem:g?[{campo:g,decrescente:v==="d"}]:[]})}}),we=yt([],D()),Pr=(f,g,v,A,L)=>{let k=To({rotulo:f,vazio:g,icone:A,classe:"spro-combo-compacto",busca:!0,larguraLista:260,opcoes:()=>L().map($=>({valor:$.valor,rotulo:$.rotulo,contagem:$.n})),aoMudar:([$])=>{$&&(G({busca:ks(t.busca,v,$)}),I.value=t.busca,k.definir([],!1))}});return k},_t=Pr("Filtrar por respons\xE1vel","Respons\xE1vel\u2026","resp","pessoa",()=>we.responsaveis),qt=Pr("Filtrar por tipo","Tipo\u2026","tipo","documento",()=>we.tipos),Ht=Pr("Filtrar por marcador","Marcador\u2026","marcador","etiqueta",()=>we.marcadores),Vt=(f,g)=>d("button",{type:"button",class:"spro-seg-b","data-modo":f,title:g,onclick:()=>G({modo:f})},po(f==="tabela"?"lista":"quadro",16),d("span",{},g)),Ft=d("div",{class:"spro-seg",role:"group","aria-label":"Modo de exibi\xE7\xE3o"},Vt("tabela","Tabela"),Vt("quadro","Quadro")),ce=(f,g,v,A="")=>d("button",{type:"button",class:`spro-bt ${A}`.trim(),title:g,"aria-label":g,onclick:v},po(f,16),d("span",{},g)),jt=ce("colunas","Colunas",()=>Xo("colunas")),xi=ce("disquete","Vis\xF5es",()=>Xo("visoes")),Ai=ce("lista","Exportar CSV",()=>Ri()),Gt=ce("lista","CSV completo",()=>Ti());Gt.title="CSV completo (ListaProcessos_SEIPro, 21 colunas)";let yi=d("button",{type:"button",class:"spro-bt spro-bt-icone",title:"Atalhos de teclado (?)","aria-label":"Atalhos de teclado",onclick:()=>{ie.hidden=!ie.hidden}},"?"),Ut=ce("densidade","Densidade",()=>G({densidade:t.densidade==="compacta"?"confortavel":"compacta"})),De=d("div",{class:"spro-quadro-cfg",hidden:!0});X.append(d("div",{class:"spro-barra"},Ft,d("div",{class:"spro-busca-caixa"},I),Er.el,zt.el,jt,Ut,xi,Ai,Gt,yi),U,d("div",{class:"spro-faixa"},eo,_t.el,qt.el,Ht.el),De,ie,no,_,...S?[S.faixa]:[],ro,fo,$t);let Bt=()=>os(r,l),le="",de=()=>Os(Bt(),`${t.busca} ${le}`.trim(),D()),Me=()=>Hs(de(),t.ordem,D());function G(f){t={...t,...f},f.busca===void 0?o.armazem.gravarVisao(t).catch(()=>{}):Ei(),W()}let Sr;function Ei(){clearTimeout(Sr),Sr=setTimeout(()=>void o.armazem.gravarVisao(t).catch(()=>{}),400)}function Y(f,g){let v=d("div",{class:"spro-aviso",role:"status"},d("span",{},f));g&&v.append(d("button",{type:"button",class:"spro-link",onclick:()=>{g.fazer(),v.remove()}},g.rotulo)),v.append(d("button",{type:"button",class:"spro-aviso-x","aria-label":"Fechar aviso",onclick:()=>v.remove()},"\xD7")),$t.append(v),setTimeout(()=>v.remove(),g?9e3:6e3).unref?.()}function Qo(f,g){let v=new Set(i);for(let A of f)g?v.add(A):v.delete(A);i=v,Ps(e,v),Cr(),yo()}let Ce=new Map;function Co(f,g){let v=r.find(A=>A.id===f);if(v){let A=Ce.get(f)??{};for(let L of new Set([...Object.keys(v),...Object.keys(g)]))JSON.stringify(v[L])!==JSON.stringify(g[L])&&(A[L]=g[L]);Ce.set(f,A)}r=r.map(A=>A.id===f?g:A)}let Qt=Promise.resolve();function Xt(f){zo+=1;let g=Qt.then(f,f);return Qt=g.catch(()=>{}).finally(()=>{zo-=1}),g}let wr=null,Oe={raiz:z,extras:()=>(wr??=(o.extras?o.extras().then(f=>(E=f,f)):Promise.resolve({})).catch(f=>{throw wr=null,f}),wr),todos:()=>r,selecionados:()=>i,corDoMarcador:f=>r.flatMap(g=>g.marcadores).find(g=>g.nome===f)?.cor??"",autor:o.eu??"",aplicarLocal:(f,g)=>{Co(f,g),W()},gravar:Xt,atribuir:(f,g)=>o.mover.atribuir(f,g),marcar:(f,g)=>o.mover.marcador(f,g),anotar:(f,g)=>o.anotar(f,g),aviso:f=>Y(f)};async function Pi(f,g,v){let A=r.find(F=>F.id===f);if(!A)return;let L=ds(t.quadro.colunas,A,g,v);if(!L.ok)return Y(L.motivo);let k=Object.fromEntries((E.responsaveis??[]).map(F=>[F.sigla,F.nome]));Co(f,mt(A,L.movimento,k)),W(),zo+=1;let $=await M.mover(L.movimento).finally(()=>{zo-=1});if(!w){if(!$.ok)return Co(f,A),W(),Y(`N\xE3o foi poss\xEDvel mover ${A.protocolo}: ${$.erro}`);Y(`${A.protocolo} movido.`,{rotulo:"Desfazer",fazer:()=>{let F=r.find(to=>to.id===f)??A;Co(f,mt(F,$.desfazer,k)),W(),M.mover($.desfazer).then(to=>{to.ok||w||(Co(f,F),W(),Y(`N\xE3o foi poss\xEDvel desfazer: ${to.erro}`))})}})}}let Si=Ks(),Dr=new Map([[Ho("recebidos",0),o.inicial.selecoes.recebidos],[Ho("gerados",0),o.inicial.selecoes.gerados],[Ho("detalhado",0),o.inicial.selecoes.detalhado]]),Mr=o.inicial.visao==="detalhada";function wi(f){let g=r.filter(L=>i.has(L.id)),v=Pn(f);if(v?.requerSelecao&&!g.length)return Y("Marque ao menos um processo.");if(v&&!v.aceitaSigiloso&&En(g))return Y("Opera\xE7\xE3o n\xE3o aplic\xE1vel em processo sigiloso.");let A=An(g,Dr,Mr?"detalhada":"resumida");if(!A.ok)return Y(A.motivo);if(A.plano.todosNaPaginaAtual||!v){let L=ws(f,g.length);!L.ok&&L.motivo&&Y(L.motivo);return}try{o.enviarAcao(v.url,A.plano)}catch(L){Y(`N\xE3o foi poss\xEDvel enviar a a\xE7\xE3o: ${L instanceof Error?L.message:String(L)}`)}}let zo=0,ke=null,Le="",Jt=!1,Kt=f=>({linhas:f,colunas:t.colunas,densidade:t.densidade,ctx:D(),ordem:t.ordem,selecionados:i,foco:c,icones:g=>Si(e,g),nomesCompletos:Jt,editando:ke,rascunho:Le,semOrigem:Mr,aoOrdenar:(g,v)=>G({ordem:Vs(t.ordem,g,v)}),aoSelecionar:(g,v)=>Qo([g],v),aoGrupo:g=>{let v=new Set(s);v.has(g)?v.delete(g):v.add(g),s=v,o.armazem.gravarRecolhidos([...v]).catch(()=>{}),yo()},aoMarcarGrupo:(g,v)=>Qo(g,v),aoEditarEspec:g=>{ke=g,Le=r.find(v=>v.id===g)?.especificacao??"",yo()},aoDigitarEspec:g=>{Le=g},aoCancelarEspec:()=>{ke=null,yo()},aoSalvarEspec:g=>void Di(g),aoAbrirPrazo:g=>o.abrirPrazo(g),aoEditar:(g,v)=>{let A=r.find(L=>L.id===g);A&&(v==="responsavel"?ei(Oe,A):v==="anotacao"?It(Oe,A):ri(Oe,A))}}),Ie=ci(Kt([]),{area:o.armazem.areaLocal});async function Di(f){let g=r.find(A=>A.id===f),v=Le.trim();if(ke=null,!g||v===g.especificacao.trim())return yo();if(!v)return Y("A especifica\xE7\xE3o n\xE3o pode ficar vazia."),yo();Co(f,{...g,especificacao:v}),W(),zo+=1;try{await o.editarEspecificacao(g.protocolo,v),Y(`Especifica\xE7\xE3o de ${g.protocolo} salva.`)}catch(A){Co(f,g),W(),Y(`N\xE3o foi poss\xEDvel salvar a especifica\xE7\xE3o: ${A instanceof Error?A.message:String(A)}`)}finally{zo-=1}}async function Mi(f,g){let v=r.find($=>$.id===f);if(!v?.anotacao||v.sigiloso)return;let A=Lo(v.anotacao.texto);if(A[g]?.marca==null)return;let L=Ge(Ue(A,g)),k=v.anotacao.prioridade;Co(f,ur(v,L,k,o.eu??"")),W();try{await Xt(()=>o.anotar(v.protocolo,{texto:L,prioridade:k}))}catch($){Co(f,v),W(),Y(`N\xE3o foi poss\xEDvel atualizar a anota\xE7\xE3o: ${$ instanceof Error?$.message:String($)}`)}}function Ci(f){let g=t.quadro.colunasRecolhidas??[],v=g.includes(f)?g.filter(k=>k!==f):[...g,f],{colunasRecolhidas:A,...L}=t.quadro;G({quadro:v.length?{...L,colunasRecolhidas:v}:L})}function Oi(f,g,v,A,L){let k=t.quadro,$=pt(k.colunas,f),F=is(k.ordemCartoes?.[$]??[],L,g,v,A),to=b?cs(r,k,D(),f):void 0,_o=ls(k.ordemCartoes,$,F,to),{ordemCartoes:ue,...pe}=k;G({quadro:_o?{...pe,ordemCartoes:_o}:pe})}function yo(){let f=Me();if(t.modo==="quadro"){fo.replaceChildren(Qs({processos:f,cfg:t.quadro,ctx:D(),extras:E,selecionados:i,aoMover:(v,A,L)=>void Pi(v,A,L),aoSelecionar:(v,A)=>Qo([v],A),aoAbrirPrazo:v=>o.abrirPrazo(v),aoReordenarColuna:(v,A,L)=>G({quadro:{...t.quadro,ordemColunas:ss(L,v,A)}}),aoReordenarCartao:(v,A,L,k,$)=>Oi(v,A,L,k,$),aoEditarAnotacao:v=>{let A=r.find(L=>L.id===v);A&&!A.sigiloso&&It(Oe,A)},aoAlternarTarefa:(v,A)=>void Mi(v,A),aoAlternarColuna:v=>Ci(v)}));return}let g=rr(f,t.agrupar,D());Ie.atualizar(Kt(zs(g,s,t.agrupar!=="nenhum"))),fo.firstElementChild!==Ie.el&&fo.replaceChildren(Ie.el)}function Wt(f){let g=[`${f} de ${r.length} processo${r.length===1?"":"s"}`];le&&g.push(`filtro da pesquisa r\xE1pida: ${le}`);let v=o.inicial.totais.recebidos+o.inicial.totais.gerados;p&&m?g.push(`carregando ${m.grupo} (${m.paginasLidas}/${m.paginasTotal})\u2026`):!b&&v>r.length&&g.push(`o SEI informa ${v}; os demais n\xE3o foram carregados`),y&&g.push(`aviso: ${y}`),_.replaceChildren(g.join(" \xB7 ")),_.classList.toggle("spro-status-alerta",!!y||!b&&!p&&v>r.length)}function Cr(){let f=i.size;if(ro.hidden=f===0,!f)return ro.replaceChildren();let g=new Set(de().map(A=>A.id)),v=[...i].filter(A=>!g.has(A)).length;ro.replaceChildren(d("strong",{},`${f} selecionado${f===1?"":"s"}`),...v?[d("span",{class:"spro-suave"},`(${v} fora do filtro atual)`)]:[],...o.acoes().map(A=>d("button",{type:"button",class:"spro-bt",title:A.rotulo,onclick:()=>wi(A)},d("img",{src:A.icone,alt:"",width:"16",height:"16"}),d("span",{},A.rotulo))),d("button",{type:"button",class:"spro-link",onclick:()=>Qo([...i],!1)},"Limpar sele\xE7\xE3o"))}function ki(){let f=At(t.busca);U.replaceChildren(...f.tokens.map(v=>d("span",{class:`spro-chip${v.termo.negado?" spro-chip-neg":""}`},v.texto,d("button",{type:"button","aria-label":`Remover ${v.texto}`,onclick:()=>{G({busca:cr(t.busca,v.texto)}),I.value=t.busca}},"\xD7")))),U.hidden=!f.tokens.length;let g=new Set(f.tokens.map(v=>v.texto));eo.replaceChildren(...Nd.filter(([,v])=>!(Mr&&v.startsWith("grupo:"))).map(([v,A,L,k])=>d("button",{type:"button","data-tip":`${v}
${Id[A]??""}
Busca: ${A}${g.has(A)?`
Clique para desligar`:""}`,"aria-label":v,class:`spro-rapido${k?` spro-rapido-${k}`:""}${g.has(A)?" spro-rapido-on":""}`,"aria-pressed":String(g.has(A)),onclick:()=>{G({busca:g.has(A)?cr(t.busca,A):`${li(A)?cr(t.busca,li(A)):t.busca} ${A}`.trim()}),I.value=t.busca}},"comum"in L?q(L.comum,14,e):po(L.grade,14,e),d("span",{class:"spro-rapido-rotulo"},v)))),Yt()}let Oo=N.shadowRoot.querySelector(".spro-faixa");function Yt(){w||(Oo.classList.remove("spro-faixa-c1","spro-faixa-c2"),Oo.clientWidth&&(Oo.scrollWidth>Oo.clientWidth+1&&Oo.classList.add("spro-faixa-c1"),Oo.scrollWidth>Oo.clientWidth+1&&Oo.classList.add("spro-faixa-c2")))}let Zt=e.defaultView?.ResizeObserver,oa=Zt?new Zt(()=>Yt()):null;oa?.observe(Oo);let ea=new Map,ra=new Set,ta=f=>`${f.id}|${f.marcadores.map(g=>g.nome).join("|")}`;function aa(f){if(f.marcadores.length<=1)return f;let g=ea.get(f.id);if(!g)return f;let v=!1,A=f.marcadores.map(L=>{if(L.dataHora!==void 0)return L;let k=g[J(L.nome)];return k===void 0?L:(v=!0,{...L,dataHora:k})});return v?{...f,marcadores:A}:f}function Li(){if(!o.consultarDatasMarcadores||w||!(t.modo==="quadro"&&t.quadro.colunas==="marcador"||t.modo==="tabela"&&t.agrupar==="marcador"))return;let g=r.filter(k=>k.marcadores.length>1&&k.linkMarcadores&&!ra.has(ta(k)));if(!g.length)return;for(let k of g)ra.add(ta(k));let v=[...g],A=Math.min(4,v.length),L=async()=>{for(;v.length&&!w&&!C.signal.aborted;){let k=v.shift(),$=await o.consultarDatasMarcadores(k,C.signal).catch(()=>null);!$||w||(ea.set(k.id,$),r=r.map(F=>F.id===k.id?aa(F):F),W())}};for(let k=0;k<A;k++)L()}function W(){if(w)return;we=yt(Bt(),D());for(let g of[_t,qt,Ht])g.atualizar();Er.definir([t.agrupar],!1),Er.el.disabled=t.modo==="quadro",zt.definir([t.ordem[0]?`${t.ordem[0].campo}:${t.ordem[0].decrescente?"d":"a"}`:""],!1);for(let g of Ft.querySelectorAll("[data-modo]"))g.setAttribute("aria-pressed",String(g.getAttribute("data-modo")===t.modo));Ut.title=t.densidade==="compacta"?"Linhas confort\xE1veis":"Linhas compactas",jt.hidden=t.modo==="quadro",Ii(),ki(),S?.definirAtivo(Pe(t.agrupar)&&t.modo==="tabela"),yo(),Wt(de().length),Cr(),Li(),t.modo==="quadro"&&!h&&o.extras&&(h=!0,o.extras().then(g=>{E=g,w||yo()}).catch(()=>{}))}function Ii(){if(De.hidden=t.modo!=="quadro",De.hidden)return;let f=t.quadro,g=To({rotulo:"Colunas do quadro",icone:"mapa",classe:"spro-combo-compacto",busca:!1,opcoes:[{valor:"marcador",rotulo:"Colunas: marcador"},{valor:"responsavel",rotulo:"Colunas: respons\xE1vel"},{valor:"prazo",rotulo:"Colunas: prazo (leitura)"},{valor:"tipo",rotulo:"Colunas: tipo (leitura)"}],valor:[f.colunas],aoMudar:([lo])=>{h=!1,G({quadro:{...f,colunas:lo??"marcador"}})}}),v=d("input",{type:"number",min:"0",max:"99",class:"spro-num",value:String(f.limite),"aria-label":"Limite de cart\xF5es por coluna (0 = sem limite)",title:"Limite de cart\xF5es por coluna (0 = sem limite)",onchange:lo=>G({quadro:{...f,limite:Math.max(0,Math.min(99,Number(lo.target.value)||0))}})}),A=d("input",{type:"checkbox",onchange:lo=>{let{colunasVazias:Jo,...Ne}=t.quadro;G({quadro:lo.target.checked?{...Ne,colunasVazias:!0}:Ne})}});A.checked=f.colunasVazias===!0;let L=d("input",{type:"checkbox",onchange:lo=>G({quadro:{...f,raiasPorResponsavel:lo.target.checked}})});L.checked=f.raiasPorResponsavel;let k=f.larguraColuna??280,$=lo=>{let Jo=Math.max(200,Math.min(500,Math.round(lo)));G({quadro:{...t.quadro,larguraColuna:Jo}})},F=d("span",{class:"spro-largura-val"},`${k}px`),to=d("input",{type:"range",min:"200",max:"500",step:"20",value:String(k),class:"spro-largura-range","aria-label":"Largura das colunas",title:"Ajustar largura das colunas e cart\xF5es",oninput:lo=>{let Jo=Number(lo.target.value)||280;F.textContent=`${Jo}px`,fo.querySelector(".spro-quadro")?.style.setProperty("--spro-col-largura",`${Jo}px`)},onchange:lo=>$(Number(lo.target.value)||280)}),_o=d("div",{class:"spro-largura-ctrl"},d("span",{},"Largura"),d("button",{type:"button",class:"spro-largura-bt","aria-label":"Diminuir largura das colunas",title:"Diminuir largura das colunas",onclick:()=>$(k-20)},"\u2212"),to,d("button",{type:"button",class:"spro-largura-bt","aria-label":"Aumentar largura das colunas",title:"Aumentar largura das colunas",onclick:()=>$(k+20)},"+"),F),pe=!!f.ordemColunas?.length||!!(f.ordemCartoes&&Object.keys(f.ordemCartoes).length)?d("button",{type:"button",class:"spro-link",title:"Voltar \xE0 ordena\xE7\xE3o autom\xE1tica das colunas e cart\xF5es",onclick:()=>{let{ordemColunas:lo,ordemCartoes:Jo,...Ne}=t.quadro;G({quadro:Ne})}},"Restaurar ordem"):null;De.replaceChildren(g.el,d("label",{class:"spro-rotulo-inline"},"Limite ",v),_o,d("label",{class:"spro-rotulo-inline"},L," Raias por respons\xE1vel"),...f.colunas==="marcador"?[d("label",{class:"spro-rotulo-inline",title:"Mostra marcadores sem processos, para arrastar cart\xF5es at\xE9 eles"},A," Colunas vazias")]:[],...pe?[pe]:[],d("span",{class:"spro-suave"},f.colunas==="marcador"||f.colunas==="responsavel"?"Arraste cart\xF5es ou cabe\xE7alhos das colunas.":"Arraste os cabe\xE7alhos para reordenar as colunas."))}function Xo(f){if(!no.hidden&&no.getAttribute("data-qual")===f){no.hidden=!0;return}if(no.setAttribute("data-qual",f),no.hidden=!1,f==="colunas"){no.replaceChildren(d("strong",{},"Colunas"),...ee.map(k=>{let $=d("input",{type:"checkbox",disabled:k==="processo"});return $.checked=t.colunas.includes(k),$.addEventListener("change",()=>{let F=$.checked?ee.filter(to=>to===k||t.colunas.includes(to)):t.colunas.filter(to=>to!==k);G({colunas:F})}),d("label",{class:"spro-rotulo-linha"},$,` ${jo[k]}`)}),d("button",{type:"button",class:"spro-link",onclick:()=>G({colunas:re().colunas})},"Restaurar padr\xE3o"));return}let g=d("input",{type:"text",class:"spro-nome",maxlength:"40",placeholder:"Nome da vis\xE3o","aria-label":"Nome da vis\xE3o"}),v=a.find(k=>k.id===n);g.value=v?.nome??"";let A=async(k,$=a)=>{a=k,await o.armazem.gravarVisoes(k,$).catch(()=>Y("N\xE3o foi poss\xEDvel sincronizar as vis\xF5es."))},L=async k=>{let $={...t,nome:g.value.trim()||"Minha vis\xE3o",id:k==="atualizar"?n:""},F=us(a,$,o.novoId);if(!F)return Y("Limite de vis\xF5es salvas atingido.");n=F.visao.id,await A(F.lista),Y(`Vis\xE3o "${F.visao.nome}" salva.`),Xo("visoes"),Xo("visoes")};no.replaceChildren(d("strong",{},"Vis\xF5es salvas"),a.length?d("ul",{class:"spro-lista-visoes"},...a.map(k=>d("li",{},d("button",{type:"button",class:`spro-link${k.id===n?" spro-ativa":""}`,onclick:()=>{n=k.id,I.value=k.busca,G(Ni(k))}},k.nome),d("button",{type:"button",class:"spro-aviso-x","aria-label":`Excluir ${k.nome}`,title:"Excluir",onclick:async()=>{await A(ps(a,k.id),a),n===k.id&&(n=""),Xo("visoes"),Xo("visoes")}},"\xD7")))):d("p",{class:"spro-suave"},"Nenhuma vis\xE3o salva ainda."),d("div",{class:"spro-linha-form"},g,d("button",{type:"button",class:"spro-bt",onclick:()=>void L("nova")},"Salvar como nova"),v&&ms(t,v)?d("button",{type:"button",class:"spro-bt",onclick:()=>void L("atualizar")},"Atualizar"):null))}function Ni(f){let g=t.quadro.ordemCartoes;return{...f,id:"",quadro:g?{...f.quadro,ordemCartoes:g}:f.quadro}}function Ri(){let f=Ls(Me(),t.modo==="quadro"?[...ee]:t.colunas,D());o.baixar(Is(o.hoje()),hs(f),"text/csv;charset=utf-8"),Y(`${f.length-1} processos exportados.`)}function Ti(){let f=e.defaultView?.location,g=f&&/^https?:$/i.test(f.protocol)?`${f.origin}${f.pathname}`:"",v=Ns(e.defaultView?.localStorage),A=Rs(Me(),D(),{urlBase:g,recebimentos:v});o.baixar($s(o.agora()),Ts(A),"text/csv;charset=utf-8"),Y(`${A.length-1} processos exportados.`)}I.addEventListener("input",()=>{let f=I.value;if(o.semDebounce)return G({busca:f});clearTimeout(O),O=setTimeout(()=>G({busca:f}),120)}),I.addEventListener("keydown",f=>{f.key==="Escape"&&(I.value="",G({busca:""}),I.blur())});function na(f){if(w||f.ctrlKey||f.metaKey||f.altKey)return;let g=f.target;if(g&&(/^(input|textarea|select)$/i.test(g.tagName)||g.isContentEditable)||N.hidden)return;let A=f.key;if(x){x=!1,A==="t"?G({modo:"tabela"}):A==="q"&&G({modo:"quadro"});return}let L=Me().map($=>$.id),k=c?L.indexOf(c):-1;if(A==="/")f.preventDefault(),I.focus();else if(A==="?")ie.hidden=!ie.hidden;else if(A==="g")x=!0;else if(A==="Escape")i.size&&Qo([...i],!1);else if((A==="j"||A==="k")&&t.modo==="tabela"&&L.length)c=L[Math.max(0,Math.min(L.length-1,k+(A==="j"?1:-1)))],yo(),Ie.mostrar(c);else if(A==="x"&&c)r.find(F=>F.id===c)&&Qo([c],!i.has(c));else if(A==="Enter"&&c){let $=r.find(F=>F.id===c)?.link;$&&e.defaultView?.location.assign($)}}e.addEventListener("keydown",na);let $i=Ss(e,f=>{i=f,Cr(),yo()}),zi=o.armazem.aoMudarVisoes(()=>void o.armazem.lerVisoes().then(f=>{a=f}).catch(()=>{})),Or=new Map;function kr(){if(w||zo>0)return;let f=Yo(e),g=new Map(f.processos.map(A=>[A.id,A])),v=!1;r=r.map(A=>{if(!A.naPaginaAtual)return A;let L=g.get(A.id);if(!L)return A;let k=Ce.get(A.id),$=Mt(e,A.id),F=Or.get(A.id);Or.set(A.id,$);let to=aa(L);if(k){for(let ue of Object.keys(k))JSON.stringify(L[ue])===JSON.stringify(k[ue])&&delete k[ue];Object.keys(k).length?to={...L,...k}:Ce.delete(A.id)}let _o=JSON.stringify(to)===JSON.stringify(A);return _o&&F===$?A:(v=!0,_o?A:to)}),v&&(Nr(),W())}let Lr,sa=e.defaultView?.MutationObserver,Ir=sa?new sa(()=>{clearTimeout(Lr),Lr=setTimeout(kr,o.semDebounce?0:150)}):null,ia=e.querySelector("#frmProcedimentoControlar")??e.body;Ir&&ia&&Ir.observe(ia,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["aria-pressed","aria-label","onmouseover","src","href","class"]});function Nr(){let f=Ws(e);P.textContent!==f&&(P.textContent=f)}async function _i(){if(!o.fonte)return b=!0,ca(!0);p=!0,W();let f=()=>o.fonte?.restaurarAoSair?.();e.defaultView?.addEventListener("pagehide",f);let g=await Jn(o.inicial,o.fonte,{sinal:C.signal,aoProgresso:v=>{m=v,Wt(de().length)},aoSelecao:(v,A,L)=>{Dr.set(Ho(v,A),L)},aoPagina:v=>{r=[...r,...v],W()}});e.defaultView?.removeEventListener("pagehide",f),p=!1,b=g.completo,g.erro&&(y=g.erro),ca(g.completo)}function ca(f){l=nt(l,r.map(g=>g.id),o.agora(),f),o.armazem.gravarIdade(l).catch(()=>{}),W()}async function qi(){try{let f=await o.armazem.lerEstado();t=f.visao,s=new Set(f.recolhidos),l=Zn(f.idade,o.agora()),u=l.visitaAnterior,a=await o.armazem.lerVisoes()}catch{}l=nt(l,r.map(f=>f.id),o.agora(),!1),S&&await S.carregar(),I.value=t.busca,Nr();for(let[f]of r.map(g=>[g.id]))Or.set(f,Mt(e,f));W(),_i();for(let f of[1200,3500])setTimeout(()=>{Nr(),kr()},f).unref?.()}return{host:N,iniciar:qi,render:W,estado:()=>({visao:t,todos:r,selecionados:i,completo:b,carregando:p,filtrados:de().length}),definirVisao:f=>{t={...t,...f},I.value=t.busca,W()},fechar(){w=!0,C.abort(),S?.fechar(),clearTimeout(O),clearTimeout(Sr),clearTimeout(Lr),Ir?.disconnect(),oa?.disconnect(),T(),e.removeEventListener("keydown",na),$i(),zi(),N.remove()},mostrar:f=>{N.hidden=!f},definirTema:f=>{N.setAttribute("data-tema",f?"escuro":"claro"),X.classList.toggle("spro-escuro",f)},definirNomesCompletos:f=>{Jt=f,W()},definirFiltroExterno:f=>{let g=f.trim();g!==le&&(le=g,W())},sincronizar:kr,registrarSelecaoParaTeste:(f,g,v)=>void Dr.set(Ho(f,g),v)}}var ui=`/* Dentro do Shadow DOM: o base.css do sei-comum (tokens) vem antes deste arquivo. */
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
`;var pi=`/* Botoes "Abrir em nova aba" e "Copiar numero do processo" ao lado do numero (acoesNumeroProcesso.ts). */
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
`;var mi=`/* Altura limitada com rolagem interna e a alca que a redimensiona (alturaRedimensionavel.ts). Usa os tokens de base.css. */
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
`;var fi=`/* Na p\xE1gina do SEI (fora do Shadow DOM): o bot\xE3o alternador e o espa\xE7o da grade. */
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
`;var _d="gradecontrole",gi="data-spro-pesquisa-rapida";function qd(){return new URL(location.href).searchParams.get("acao")==="procedimento_controlar"}var se=()=>{let o=fa(document);return o?o==="escuro":!!document.body?.classList.contains("dark-mode")||ma(localStorage)},Ar=null,Do=!1,Q=null,Mo=null,ne=null,hi=0,Rt=!1,xr=null,bi=null,Bo=null,Tt=document.readyState!=="loading";function Hd(){let o=document.querySelector(Qn);return document.getElementById("divTabelaProcesso")??o?.parentElement??null}function $o(o){Mo?.pronta(),Q?.mostrar(!1),We(document),o&&o!=="usuario"&&console.warn("[SEI Pro] Grade do controle indispon\xEDvel, usando a vis\xE3o nativa:",o)}function yr(){if(Q||!Do)return;let o=new je(location.href,()=>he(document,location.href)),e=Qr(he(document,location.href)),r=e.unidade.id,t=gs({local:Rr(chrome.storage.local,"local"),sync:Rr(chrome.storage.sync,"sync")},String(r),e.usuario.login);if(["hdnRecebidosPaginaAtual","hdnGeradosPaginaAtual","hdnDetalhadoPaginaAtual"].some(c=>document.getElementById(c)?.value&&document.getElementById(c).value!=="0")&&!sessionStorage.getItem("spro_grade_reset")){try{sessionStorage.setItem("spro_grade_reset","1")}catch{}tt(o.http,he(document,location.href)).restaurar().then(()=>location.reload()).catch(()=>$o("pagina intermediaria"));return}try{sessionStorage.removeItem("spro_grade_reset")}catch{}let n=Yo(document);if(!n.processos.length&&!n.totais.recebidos&&!n.totais.gerados)return Mo?.pronta(),$o("caixa vazia");let s=Hd();if(!s)return $o("sem ponto de encaixe");let i=n.processos.filter(c=>!c.sigiloso&&c.naPaginaAtual).slice(0,6).map(c=>c.protocolo);Q=di({doc:document,inicial:n,agora:()=>Date.now(),hoje:()=>Ko(),eu:e.usuario.login||void 0,armazem:t,fonte:tt(o.http,he(document,location.href),n.visao),mover:{marcador:async(c,l)=>void await Ka(o,c,l,{aplicar:!0}),atribuir:async(c,l)=>void await Ja(o,c,l,{aplicar:!0})},acoes:()=>Sn(document),css:`${ba}
${pi}
${mi}
${ui}`,escuro:se(),baixar:(c,l,u)=>Aa(c,l,u),novoId:()=>ha(),extras:i.length?async()=>{let c=async m=>{let p;for(let b of i)try{return await qa(o,m,b)}catch(y){p=y}return console.warn(`[SEI Pro] Grade: nao foi possivel ler a lista de ${m}`,p instanceof Error?p.message:p),[]},[l,u]=await Promise.all([c("marcadores"),c("usuarios")]);return{marcadores:l.map(m=>m.nome),responsaveis:u.map(m=>{let[p,...b]=m.nome.split(" - ");return{sigla:p.trim(),nome:b.join(" - ").trim()||p.trim()}})}}:void 0,aoVoltarNativa:()=>Se(),enviarAcao:(c,l)=>yn(document,c,l),editarEspecificacao:async(c,l)=>void await Fa(o,c,{especificacao:l},{aplicar:!0}),abrirPrazo:c=>{document.documentElement.setAttribute("data-spro-prazos-alvo",c),document.dispatchEvent(new CustomEvent("spro-prazos-abrir"))},anotar:async(c,l)=>void await Xa(o,c,l,{aplicar:!0}),consultarAndamento:(c,l)=>gn(o,c,{sigla:e.unidade.sigla,nome:e.unidade.nome},l),consultarDatasMarcadores:(c,l)=>Xn(o,c,l)}),Q.definirNomesCompletos(Rt),Vd(Q),bi?.(),bi=ga(document,()=>Q?.definirTema(se())),s.before(Q.host),wn(document,Q.host),Fd(),Q.iniciar().then(()=>{Mo?.pronta(),Fo(document)&&Zr(document)}).catch(c=>$o(String(c)))}function Vd(o){Bo?.disconnect();let e=()=>o.definirFiltroExterno(document.documentElement.getAttribute(gi)??"");e(),Bo=new window.MutationObserver(e),Bo.observe(document.documentElement,{attributes:!0,attributeFilter:[gi]})}function Fd(){xr?.disconnect();let o=window.MutationObserver,e=!1;xr=new o(()=>{e||(e=!0,setTimeout(()=>{if(e=!1,!(!Q||!Do||Q.host.isConnected&&!!Q.host.shadowRoot&&document.querySelectorAll("#spro-grade").length===1||hi>=6)){hi+=1,Q.fechar(),Q=null,Bo?.disconnect(),Bo=null;for(let t of document.querySelectorAll("#spro-grade"))t.remove();(Fo(document)||Do)&&yr()}},150))}),xr.observe(document.body??document.documentElement,{childList:!0,subtree:!0})}function Se(){Ar&&(Fo(document)?(Do=!1,Je(localStorage,!1),Q?.mostrar(!1),We(document)):(Do=!0,Je(localStorage,!0),Ke(document,se()),Q&&Q.host.isConnected&&Q.host.shadowRoot?(Q.mostrar(!0),Zr(document)):(Q&&(Q.fechar(),Q=null),Mo=Ye($o),Mo.iniciarContagem(),yr())),ne?.(),ne=or(document,()=>Fo(document),Se))}function jd(o){o!==Ar&&(Ar=o,o?(Tt&&(ne??=or(document,()=>Fo(document),Se)),Do&&(Ke(document,se()),Mo??=Ye($o),Tt&&(Mo.iniciarContagem(),yr()))):(Do=!1,Je(localStorage,!1),ne?.(),ne=null,xr?.disconnect(),Bo?.disconnect(),Bo=null,Q?.fechar(),Q=null,Mo?.pronta(),We(document)))}function Gd(){if(!qd())return;let o=document.createElement("style");o.textContent=fi,Xe(document,o),Nn(localStorage)&&(Do=!0,Ke(document,se()),Mo=Ye($o)),$n(document,Se),kn(document,se);let e=()=>{Tt=!0,Do&&(Mo?.iniciarContagem(),yr()),Ar&&(ne??=or(document,()=>Fo(document),Se))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e();let r=a=>{Rt=pa(a,"nomesusuarios"),Q?.definirNomesCompletos(Rt),jd(ua(a,_d))},t=!1;chrome.storage.onChanged.addListener((a,n)=>{n!=="sync"||!("dataValues"in a)||(t=!0,r(a.dataValues.newValue))}),chrome.storage.sync.get("dataValues").then(a=>{t||r(a.dataValues)}).catch(()=>{Do&&$o("sem prefer\xEAncias")})}In(document,window).then(o=>{o||Gd()});})();
