/* GERADO por processo/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function Qd(o){let e={};for(let[r,t]of Object.entries(o)){let a={};t&&"newValue"in t&&(a.novo=t.newValue),t&&"oldValue"in t&&(a.antigo=t.oldValue),e[r]=a}return e}function Ce(o,e){return{obter:async(r=null)=>await o.get(r),gravar:async r=>{await o.set(r)},remover:async r=>{await o.remove(r)},chaves:typeof o.getKeys=="function"?async()=>await o.getKeys():void 0,aoMudar(r){let t=(a,n)=>{n===e&&r(Qd(a))};try{chrome.storage.onChanged.addListener(t)}catch{}return()=>{try{chrome.storage.onChanged.removeListener(t)}catch{}}}}}function $r(o,e){let r=o;if(typeof o=="string"){if(!o.trim())return;try{r=JSON.parse(o)}catch{return}}return!Array.isArray(r)||r.length===0?void 0:r.map(a=>a?.configGeral).find(Array.isArray)?.find(a=>a?.name===e)?.value}function Ao(o,e){let r=$r(o,e);return!(r===!1||r===0||r==="")}function Uo(o,e){let r=$r(o,e);return r===!0||r===1||r==="1"}function Zd(o,e,r){let t=o;if(typeof o=="string"){if(!o.trim())return null;try{t=JSON.parse(o)}catch{return null}}if(!Array.isArray(t)||t.length===0)return null;let a=t.find(i=>Array.isArray(i?.configGeral));if(!a)return null;let n=a.configGeral.find(i=>i?.name===e);if(n){if(n.value===r)return null;n.value=r}else a.configGeral.push({name:e,value:r});return JSON.stringify(t)}async function Ln(o,e,r=chrome.storage.sync){let t=await r.get("dataValues"),a=Zd(t.dataValues,o,e);return a===null?!1:(await r.set({dataValues:a}),!0)}function Yd(o){let e=o.head?.querySelector(":scope > meta");return!!e&&e.getAttribute("name")==="seipro-modulo"}function Tn(o,e){return Yd(o)?e.SEIPRO_MODULO===void 0:!1}function kn(o,e){return new Promise(r=>{let t=()=>!!o.head?.firstElementChild;if(o.readyState!=="loading"||t()){r(Tn(o,e));return}let a=null,n=()=>{a?.disconnect(),a=null,o.removeEventListener("DOMContentLoaded",n),r(Tn(o,e))},i=e.MutationObserver;i&&o.documentElement&&(a=new i(()=>{t()&&n()}),a.observe(o.documentElement,{childList:!0,subtree:!0})),o.addEventListener("DOMContentLoaded",n)})}var Nn=`/*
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
`;var Kd={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function Co(o){return o.includes("&")?o.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(e,r)=>{let t=r[0]==="#"?r[1]==="x"||r[1]==="X"?parseInt(r.slice(2),16):parseInt(r.slice(1),10):Kd[r];return t===void 0||Number.isNaN(t)?e:String.fromCodePoint(t)}):o}var _n={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var Jd={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function lr(o,e="texto"){let r="";for(let t of o){let a=t.codePointAt(0);if(a<=255){r+=t;continue}let n=Jd[t];if(e==="html"){r+=n===""?"":`&#${a};`;continue}if(n!==void 0){r+=n;continue}let i=t.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");r+=[...i].every(s=>s.codePointAt(0)<=255)?i:""}return r}var ou=/[A-Za-z0-9\-_.*]/;function Rn(o){let e="";for(let r of o)r===" "?e+="+":ou.test(r)?e+=r:e+="%"+r.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return e}function $n(o,e={}){return o.map(([r,t])=>{let a=e[r]??"texto";return`${Rn(lr(r))}=${Rn(lr(t??"",a))}`}).join("&")}function zn(o){let e=r=>encodeURIComponent(lr(r)).replace(/%20/g,"+");return o.map(([r,t])=>`${e(r)}=${e(t??"")}`).join("&")}var qn="application/x-www-form-urlencoded";function va(o){let e=o instanceof Uint8Array?o:new Uint8Array(o),r=[],t=16384;for(let a=0;a<e.length;a+=t){let n=e.subarray(a,a+t),i=new Array(n.length);for(let s=0;s<n.length;s+=1)i[s]=_n[n[s]]??n[s];r.push(String.fromCharCode(...i))}return r.join("")}var Hn="application/x-www-form-urlencoded; charset=ISO-8859-1";var Vn=null;function se(o){return Vn?Vn(o):new DOMParser().parseFromString(o,"text/html")}function H(o){return(o?.textContent??"").replace(/\s+/g," ").trim()}var L=class extends Error{codigo;detalhe;constructor(e,r,t){super(r),this.name="ErroSei",this.codigo=e,this.detalhe=t}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function ee(o){if(o instanceof L)return o;if(o instanceof DOMException&&o.name==="AbortError")return new L("CANCELADO","Opera\xE7\xE3o cancelada.");let e=o instanceof Error?o.message:String(o);return new L("SEI_REDE",`Falha ao falar com o SEI: ${e}`)}function Bn(o,e,r){let t=null;return{url:o,status:e,html:r,get doc(){return t??=se(r)}}}function Fn(o,e={}){if(/\/login\.php/i.test(o.url)||/[?&]acao=(?:infra_)?sair\b/.test(o.url))throw new L("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(o.status>=500)throw new L("SEI_EXCECAO",`O SEI respondeu com erro ${o.status}.`);if(o.html.includes('id="divInfraExcecao"')){let r=o.doc.querySelector("#divInfraExcecao");if(r){let t=H(r);throw new L("SEI_EXCECAO",t||"O SEI exibiu uma p\xE1gina de erro.",t)}}if(!e.aceitarValidacao&&o.html.includes("txaInfraValidacao")){let r=o.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(r)throw new L("SEI_VALIDACAO",r,r)}return o}function dr(o,e={}){let r=new URL(".",o),t=e.fetch??((...p)=>fetch(...p)),a=Math.max(1,e.concorrencia??3),n=0,i=[];async function s(p){n>=a&&await new Promise(m=>i.push(m)),n+=1;try{return await p()}finally{n-=1,i.shift()?.()}}let c=p=>new URL(p.replace(/&amp;/g,"&"),r).href;async function l(p,m,f){return s(async()=>{try{let h=await t(c(p),{credentials:"same-origin",redirect:"follow",...m,signal:f.sinal}),b=va(await h.arrayBuffer());return Fn(Bn(h.url||c(p),h.status,b),f)}catch(h){throw ee(h)}})}async function u(p,m={}){return s(async()=>{try{let f=await t(c(p),{credentials:"same-origin",redirect:"follow",signal:m.sinal}),h=new Uint8Array(await f.arrayBuffer()),b=(f.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();b==="text/html"&&Fn(Bn(f.url||c(p),f.status,va(h)),m);let g=f.headers?.get("content-disposition")??"",E=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(g)?.[1]??/filename="?([^";]+)"?/i.exec(g)?.[1]??"");return{bytes:h,tipo:b,nome:E}}catch(f){throw ee(f)}})}return{base:r,absoluta:c,baixar:u,obter:(p,m={})=>l(p,{method:"GET"},m),enviar:(p,m,f={})=>l(p,f.utf8?{method:"POST",headers:{"Content-Type":qn},body:zn(m)}:{method:"POST",headers:{"Content-Type":Hn},body:$n(m,f.modos)},f)}}function qo(o,e=o.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:e,status:200,get html(){return o.documentElement.outerHTML},doc:o}}function ce(){try{return window.top?.document??document}catch{return document}}var Un=`/*
 * Pain\xE9is abaixo da \xE1rvore do processo (op\xE7\xE3o A da spec: lista refinada) e seus modais.
 * As cores v\xEAm dos tokens --spro-* de sei-comum/src/ui/base.css (anexado antes deste arquivo). O escuro vem de
 * data-tema="escuro" na raiz dos pain\xE9is e no di\xE1logo (o quadro e a janela de topo s\xE3o documentos diferentes).
 */
/* Escala unica de tamanhos do quadro da arvore (README, "Escala de tamanhos"). Vale no <html> do quadro (para o que o legado
   desenha: Consultar Andamento e Processos Relacionados) e nos nossos paineis. Os modais e o menu do documento nao usam. */
html[data-seipro-processo-paineis],
.spro-p-raiz,
.spro-f-barra {
  --spro-p-fonte-titulo: 13.5px;
  --spro-p-fonte-corpo: 13px;
  --spro-p-fonte-pequena: 12px;
  --spro-p-icone: 16px;
  --spro-p-icone-mini: 13px;
  --spro-p-alvo: 26px;
  /* Cabecalho de painel = rotulo nativo "Consultar Andamento" (a.newLink do legado: cinza #666, peso 400, lupa azul #4285f4
     de 16 px com 5 px de cada lado). O icone fica 17,4 px depois da borda do quadro e o texto 21 px depois do icone, os
     mesmos x do rotulo nativo (8 + 2,4 de padding + 5 de margem + 5 de padding do link + 5 de margem do icone). */
  --spro-p-recuo: 17.4px;
  --spro-p-gap-icone: 5px;
  --spro-p-cor-titulo: #666666;
  --spro-p-cor-icone: #4285f4;
  --spro-p-cor-corpo: #444b52;
}
/* Os tokens do base.css seguem o esquema de cores do SISTEMA quando ninguem fixou o tema; aqui o tema e o do SEI
   (claro por padrao, escuro quando o SEI esta escuro), nunca o do sistema operacional. */
.spro-p-raiz,
.spro-pm,
.spro-f-barra,
.spro-g-impressao,
.spro-na,
dialog.spro-dialogo {
  --spro-fundo: #ffffff;
  --spro-fundo-2: #f6f7f9;
  --spro-fundo-3: #eceef2;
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
  --spro-estrela: #f2a516;
  --spro-sombra-3: 0 10px 24px -6px rgb(16 24 40 / 18%), 0 24px 56px -12px rgb(16 24 40 / 24%);
  --spro-veu: rgb(17 21 28 / 46%);
  --spro-destaque-suave: color-mix(in srgb, var(--spro-destaque) 10%, transparent);
  --spro-destaque-medio: color-mix(in srgb, var(--spro-destaque) 18%, transparent);
  color-scheme: light;
}
html[data-seipro-processo-paineis].dark-mode,
.spro-p-raiz[data-tema="escuro"],
.spro-f-barra[data-tema="escuro"] {
  --spro-p-cor-titulo: #fbfbfe;
  --spro-p-cor-icone: #0494c7;
  --spro-p-cor-corpo: #dfe2e6;
}
.spro-p-raiz[data-tema="escuro"],
.spro-pm[data-tema="escuro"],
.spro-f-barra[data-tema="escuro"],
.spro-na[data-tema="escuro"],
dialog.spro-dialogo[data-tema="escuro"] {
  --spro-fundo: #1a1d21;
  --spro-fundo-2: #22262b;
  --spro-fundo-3: #2b3036;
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
  --spro-sombra-3: 0 10px 24px -6px rgb(0 0 0 / 50%), 0 24px 56px -12px rgb(0 0 0 / 60%);
  --spro-veu: rgb(0 0 0 / 58%);
  --spro-destaque-suave: color-mix(in srgb, var(--spro-destaque) 14%, transparent);
  --spro-destaque-medio: color-mix(in srgb, var(--spro-destaque) 24%, transparent);
  color-scheme: dark;
}

.spro-p-raiz {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: var(--spro-fonte);
  font-size: var(--spro-p-fonte-corpo);
  line-height: 1.4;
  color: var(--spro-p-cor-corpo);
}
.spro-p-raiz *,
.spro-p-raiz *::before,
.spro-p-raiz *::after {
  box-sizing: border-box;
}
.spro-p-raiz.anotacoes {
  margin-top: 6px;
}
.spro-p-slot:empty {
  display: none;
}

/* ---------- Painel ---------- */
.spro-p-painel {
  margin: 0;
  padding: 8px 6px 8px var(--spro-p-recuo);
  border-top: 1px solid var(--spro-borda);
}
.spro-p-painel > header {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: var(--spro-p-alvo);
}
/* Icone e titulo como no link nativo: o icone (16 px) na linha de cima da caixa do texto, o texto 5 px depois. */
.spro-p-titulo {
  display: flex;
  flex: 1;
  align-items: flex-start;
  gap: var(--spro-p-gap-icone);
  min-width: 0;
}
.spro-p-painel > header h3 {
  flex: 1;
  min-width: 0;
  margin: 0;
  padding: 0;
  font: inherit;
  font-size: var(--spro-p-fonte-titulo);
  font-weight: 400;
  line-height: 18.9px;
  letter-spacing: normal;
  color: var(--spro-p-cor-titulo);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.spro-p-icone {
  display: inline-flex;
  flex: none;
  width: var(--spro-p-icone);
  height: var(--spro-p-icone);
  margin-top: -0.5px;
  color: var(--spro-p-cor-icone);
}
/* O modo escuro antigo do SEI Pro pinta todo descendente (.seiSlim.dark-mode *) com !important: o icone reafirma o azul. */
.spro-p-raiz .spro-p-icone,
.spro-p-raiz .spro-p-icone .spro-glifo {
  color: var(--spro-p-cor-icone) !important;
}
.spro-p-raiz .spro-icone {
  width: var(--spro-p-icone);
  height: var(--spro-p-icone);
}
.spro-p-acoes {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 2px;
}
.spro-p-acao,
.spro-p-alternar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--spro-p-alvo);
  height: var(--spro-p-alvo);
  margin: 0;
  padding: 0;
  font: inherit;
  color: var(--spro-suave);
  background: transparent;
  border: 0;
  border-radius: var(--spro-raio-p);
  cursor: pointer;
}
.spro-p-acao:hover,
.spro-p-alternar:hover {
  color: var(--spro-destaque);
  background: var(--spro-destaque-suave);
}
.spro-p-acao.perigo:hover {
  color: var(--spro-perigo);
  background: color-mix(in srgb, var(--spro-perigo) 12%, transparent);
}
.spro-p-acao.ativa {
  color: var(--spro-perigo);
  background: color-mix(in srgb, var(--spro-perigo) 12%, transparent);
}
.spro-p-acao:focus-visible,
.spro-p-alternar:focus-visible,
.spro-p-copiavel:focus-visible,
.spro-p-link:focus-visible {
  outline: none;
  box-shadow: var(--spro-anel);
}
.spro-p-alternar .spro-icone {
  transition: transform var(--spro-dur) var(--spro-curva);
}
.spro-p-painel[data-recolhido] .spro-p-alternar .spro-icone {
  transform: rotate(-90deg);
}
.spro-p-corpo {
  display: grid;
  gap: 3px;
  padding: 4px 0 0 calc(var(--spro-p-icone) + var(--spro-p-gap-icone));
}
.spro-p-painel[data-estado="desatualizado"] > header h3::after {
  content: "";
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-left: 6px;
  vertical-align: middle;
  background: var(--spro-fraco);
  border-radius: 50%;
  animation: spro-p-pulsa 1.1s ease-in-out infinite;
}
@keyframes spro-p-pulsa {
  50% {
    opacity: 0.25;
  }
}

/* ---------- Conte\xFAdo ---------- */
.spro-p-linha {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 4px 6px;
  min-width: 0;
}
.spro-p-linha.interessado {
  padding-bottom: 3px;
  border-bottom: 1px solid var(--spro-borda);
}
.spro-p-linha.interessado:last-child {
  border-bottom: 0;
}
.spro-p-copiavel {
  display: inline;
  max-width: 100%;
  margin: 0;
  padding: 1px 3px;
  font: inherit;
  color: inherit;
  text-align: left;
  overflow-wrap: anywhere;
  background: transparent;
  border: 0;
  border-radius: var(--spro-raio-p);
  cursor: copy;
}
.spro-p-copiavel:hover {
  background: var(--spro-destaque-suave);
}
.spro-p-copiavel.forte {
  font-weight: 600;
}
.spro-p-copiavel.suave {
  color: var(--spro-suave);
}
.spro-p-copiavel.urgente {
  color: var(--spro-perigo);
  font-weight: 650;
}
.spro-p-copiavel.trancado {
  color: var(--spro-aviso);
  font-weight: 650;
}
.spro-p-copiavel img,
.spro-p-copiavel .spro-tag,
.spro-p-marcador-icone {
  width: var(--spro-p-icone);
  height: var(--spro-p-icone);
  margin-right: 5px;
  vertical-align: -2px;
}
.spro-p-marcador {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 6px;
  min-width: 0;
}
.spro-p-acoes-linha {
  display: inline-flex;
  flex: none;
  margin-left: auto;
}
.spro-p-prazo-nativo {
  margin-top: 4px;
}
.spro-p-linha:has(> .spro-p-nivel) {
  flex-wrap: nowrap;
}
.spro-p-nivel {
  display: inline-flex;
  color: var(--spro-destaque);
}
.spro-p-nivel.restrito {
  color: var(--spro-aviso);
}
.spro-p-nivel.sigiloso {
  color: var(--spro-perigo);
}
.spro-p-vazio,
.spro-p-nota {
  color: var(--spro-fraco);
  font-size: var(--spro-p-fonte-corpo);
}
.spro-p-raiz .spro-p-chip .spro-icone,
.spro-p-raiz .spro-p-erro-texto .spro-icone,
.spro-p-raiz .spro-p-nivel .spro-icone {
  width: var(--spro-p-icone-mini);
  height: var(--spro-p-icone-mini);
}
.spro-p-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 8px;
  font-size: var(--spro-p-fonte-pequena);
  font-weight: 550;
  line-height: 1.5;
  color: var(--spro-suave);
  background: var(--spro-fundo-3);
  border-radius: 999px;
}
.spro-p-chip.ok {
  color: var(--spro-ok);
  background: color-mix(in srgb, var(--spro-ok) 12%, transparent);
}
.spro-p-chip.atencao,
.spro-p-chip.aviso {
  color: var(--spro-aviso);
  background: color-mix(in srgb, var(--spro-aviso) 14%, transparent);
}
.spro-p-chip.vencido {
  color: var(--spro-perigo);
  background: color-mix(in srgb, var(--spro-perigo) 12%, transparent);
}
.spro-p-link {
  margin: 0;
  padding: 1px 3px;
  font: inherit;
  font-size: var(--spro-p-fonte-corpo);
  font-weight: 600;
  color: var(--spro-destaque);
  background: transparent;
  border: 0;
  border-radius: var(--spro-raio-p);
  cursor: pointer;
}
.spro-p-link:hover {
  text-decoration: underline;
}
.spro-p-link.discreto {
  font-weight: 500;
  color: var(--spro-fraco);
}
.spro-p-link.discreto:hover {
  color: var(--spro-destaque);
}

/* ---------- Anota\xE7\xE3o (post-it) ---------- */
/* A pele \xE9 a do post-it do legado (.stickNotePro): amarelo em degrad\xEA, borda tracejada fina, sombra suave e canto dobrado.
   O papel \xE9 amarelo nos dois temas (como um post-it de verdade), por isso as cores de texto e de estado s\xE3o fixas aqui. */
.spro-p-post-it {
  --spro-texto: #3b3320;
  --spro-suave: #5c5230;
  --spro-fraco: #7a6f45;
  --spro-perigo: #b3261e;
  --spro-aviso: #8f4a00;
  --spro-ok: #0d6b4c;
  --spro-destaque: #1f5fbf;
  position: relative;
  display: grid;
  gap: 3px;
  margin-top: 2px;
  padding: 10px 14px 12px;
  line-height: 1.5;
  color: var(--spro-texto);
  background: linear-gradient(#f9efaf, #f7e98d);
  border: 1px dashed rgb(150 125 30 / 55%);
  border-radius: 3px;
  box-shadow: 0 4px 6px rgb(0 0 0 / 10%);
  overflow: hidden;
}
.spro-p-raiz[data-tema="escuro"] .spro-p-post-it,
dialog.spro-dialogo[data-tema="escuro"] .spro-p-post-it {
  background: linear-gradient(#e9dc9b, #dccb73);
  border-color: rgb(110 90 15 / 60%);
  box-shadow: 0 4px 8px rgb(0 0 0 / 40%);
}
.spro-p-post-it::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  width: 14px;
  height: 14px;
  background: linear-gradient(135deg, transparent 50%, rgb(140 115 20 / 28%) 50%);
  pointer-events: none;
}
.spro-p-post-it.prioridade,
.spro-p-raiz[data-tema="escuro"] .spro-p-post-it.prioridade {
  border-left: 4px solid var(--spro-perigo);
}
.spro-p-post-it .spro-p-chip {
  justify-self: start;
  margin-top: 3px;
  color: var(--spro-suave);
  background: rgb(120 95 10 / 14%);
}
.spro-p-post-it .spro-p-chip.vencido {
  color: #fff;
  background: var(--spro-perigo);
}
.spro-p-post-it .spro-p-chip.aviso,
.spro-p-post-it .spro-p-chip.atencao {
  color: var(--spro-aviso);
  background: rgb(143 74 0 / 16%);
}
.spro-p-post-it .spro-p-chip.ok {
  color: var(--spro-ok);
  background: rgb(13 107 76 / 14%);
}
.spro-p-nota-linha {
  min-height: 1.2em;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.spro-p-nota-linha.item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
  white-space: normal;
}
.spro-p-nota-linha.item.feito span {
  color: var(--spro-fraco);
  text-decoration: line-through;
}
.spro-p-nota-linha.item input {
  flex: none;
  width: 16px;
  height: 16px;
  margin: 2px 0 0;
  accent-color: var(--spro-destaque);
}

/* O modo escuro do SEI Pro pinta todo descendente (.seiSlim.dark-mode *) de claro com !important; o papel segue amarelo,
   ent\xE3o o texto e os chips do post-it reafirmam as cores escuras com mais especificidade. */
.spro-p-raiz .spro-p-post-it .spro-p-nota-linha,
.spro-p-raiz .spro-p-post-it .spro-p-nota-linha span {
  color: var(--spro-texto) !important;
}
.spro-p-raiz .spro-p-post-it .spro-p-nota-linha.item.feito span {
  color: var(--spro-fraco) !important;
}
.spro-p-raiz .spro-p-post-it .spro-p-chip {
  color: var(--spro-suave) !important;
}
.spro-p-raiz .spro-p-post-it .spro-p-chip.vencido {
  color: #fff !important;
}
.spro-p-raiz .spro-p-post-it .spro-p-chip.aviso,
.spro-p-raiz .spro-p-post-it .spro-p-chip.atencao {
  color: var(--spro-aviso) !important;
}
.spro-p-raiz .spro-p-post-it .spro-p-chip.ok {
  color: var(--spro-ok) !important;
}

/* ---------- Esqueleto e erro ---------- */
.spro-p-esqueleto {
  display: grid;
  gap: 6px;
  padding: 3px 0;
}
.spro-p-barra {
  display: block;
  height: 12px;
  background: linear-gradient(90deg, var(--spro-fundo-3) 25%, var(--spro-fundo-2) 50%, var(--spro-fundo-3) 75%);
  background-size: 200% 100%;
  border-radius: 6px;
  animation: spro-p-brilho 1.2s linear infinite;
}
@keyframes spro-p-brilho {
  to {
    background-position: -200% 0;
  }
}
.spro-p-erro {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  color: var(--spro-perigo);
  font-size: var(--spro-p-fonte-corpo);
}
.spro-p-erro-texto {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
@media (prefers-reduced-motion: reduce) {
  .spro-p-barra,
  .spro-p-painel[data-estado="desatualizado"] > header h3::after {
    animation: none;
  }
}

/* ---------- Modais ---------- */
dialog.spro-p-dialogo > header h2 {
  text-align: left;
}
dialog.spro-p-dialogo .spro-dialogo-corpo {
  gap: 10px;
}
.spro-p-modal-lugar {
  display: grid;
  gap: 10px;
}
.spro-p-campo {
  display: grid;
  gap: 4px;
}
.spro-p-campo-rotulo {
  font-size: 12px;
  font-weight: 600;
  color: var(--spro-suave);
}
.spro-p-campo-dica {
  font-size: 11.5px;
  color: var(--spro-fraco);
}
.spro-p-campo .spro-campo,
.spro-p-busca .spro-campo,
.spro-p-grade .spro-campo {
  width: 100%;
}
/* Seletor com busca dos modais (criarCombo): ocupa a largura do campo, com o botao do tamanho dos outros campos. */
.spro-p-campo .spro-p-combo {
  width: 100%;
  min-height: 32px;
}
.spro-p-campo .spro-p-combo .spro-combo-texto {
  flex: 1 1 auto;
}
dialog.spro-p-dialogo .spro-combo-pop {
  max-width: calc(100vw - 32px);
}
/* O CSS do SEI pinta todo input da pagina de topo (fundo cinza, borda); a busca do seletor volta a ser transparente. */
dialog.spro-p-dialogo .spro-combo-pop input.spro-combo-busca {
  height: 38px;
  padding: 0;
  color: var(--spro-texto);
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  outline: none;
}
/* Etiqueta do marcador: preenchida na cor dele (tema claro) ou na versao mais clara (tema escuro), com um contorno fino
   que segura o amarelo no branco e o azul marinho no escuro. */
.spro-tag {
  flex: none;
  color: var(--spro-tag, #9aa3ac);
  stroke: color-mix(in srgb, var(--spro-texto) 32%, transparent);
  stroke-width: 1.1;
  stroke-linejoin: round;
}
[data-tema="escuro"] .spro-tag {
  color: var(--spro-tag-escuro, #9aa3ac);
}
.spro-combo > .spro-tag,
.spro-combo-texto > .spro-tag,
.spro-combo-op > .spro-tag {
  color: var(--spro-tag, #9aa3ac);
}
[data-tema="escuro"] .spro-combo > .spro-tag,
[data-tema="escuro"] .spro-combo-texto > .spro-tag,
[data-tema="escuro"] .spro-combo-op > .spro-tag {
  color: var(--spro-tag-escuro, #9aa3ac);
}
.spro-p-nota-marcador {
  display: flex;
  align-items: center;
  gap: 5px;
}
.spro-p-grade {
  display: grid;
  gap: 8px;
}
.spro-p-par {
  display: grid;
  grid-template-columns: 1fr 120px;
  gap: 8px;
}
.spro-p-opcao {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  cursor: pointer;
}
.spro-p-opcao input[type="checkbox"] {
  accent-color: var(--spro-destaque);
}
.spro-p-ferramentas {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
}
.spro-p-data {
  width: auto !important;
  min-height: 28px;
}
.spro-p-contador {
  font-size: 11.5px;
  color: var(--spro-fraco);
}
.spro-p-pergunta {
  margin: 0;
  font-size: 13.5px;
}
.spro-p-lista-modal {
  display: grid;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.spro-p-linha-modal {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  background: var(--spro-fundo-2);
  border-radius: var(--spro-raio-p);
}
.spro-p-linha-modal[data-retirado] .spro-p-texto-modal {
  color: var(--spro-fraco);
  text-decoration: line-through;
}
.spro-p-texto-modal {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.spro-p-linha-modal .spro-p-acao {
  width: auto;
  padding: 0 8px;
  font-size: 12px;
}
dialog.spro-p-dialogo .spro-p-erro {
  padding: 8px 10px;
  background: color-mix(in srgb, var(--spro-perigo) 10%, transparent);
  border-radius: var(--spro-raio-p);
}

/* ---------- Menu da arvore (menuDoc/) ---------- */
.spro-pm {
  box-sizing: border-box;
  line-height: 1.35;
}
.spro-pm *,
.spro-pm *::before,
.spro-pm *::after {
  box-sizing: border-box;
}
.spro-pm-grupo + .spro-pm-grupo,
.spro-pm-grupo + .spro-menu-sep {
  margin-top: 2px;
}
.spro-pm-grupo + .spro-pm-grupo {
  padding-top: 2px;
  border-top: 1px solid var(--spro-borda);
}
.spro-pm-titulo {
  padding: 5px 10px 2px 8px;
  font-size: 10.5px;
  font-weight: 650;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--spro-fraco);
}
.spro-pm .spro-menu-item {
  padding: 5px 10px 5px 8px;
}
.spro-pm .spro-menu-item:focus-visible {
  box-shadow: var(--spro-anel);
}
.spro-pm .spro-menu-dica {
  margin-left: 6px;
}
.spro-pm-desativado {
  color: var(--spro-fraco);
  cursor: default;
}
.spro-pm-desativado:hover,
.spro-pm-desativado:focus {
  background: transparent;
}
.spro-pm-desativado .spro-menu-icone {
  opacity: 0.55;
}

/* Numeracao dos documentos da arvore (opcao "numerar_documentos"): o span vazio antes do icone traz o numero em
   data-spro-num. Mesmo visual da regra legada (span.numericDocsPro do sei-slim.css), que saiu junto com o legado. */
.newSEI span.spro-num-doc {
  vertical-align: super;
}
#frmArvore span.spro-num-doc::before {
  content: attr(data-spro-num);
  display: inline-block;
  margin: 0 10px 0 5px;
  vertical-align: initial;
  opacity: 0.6;
}
.seiSlim_arvore #frmArvore span.spro-num-doc::before {
  vertical-align: super !important;
}

/* Duas linhas (opcao "duaslinhas"): a segunda linha do documento (span.breackline_doc, nome do legado) traz o recuo da
   arvore e o numero SEI. Mesmas medidas dos estilos inline do legado (breakDocTwoLines). */
#divArvore span.breackline_doc .spro-dl-recuo,
#divArvore span.breackline_doc img.spro-dl-fim {
  margin-left: 18px;
}
#divArvore span.breackline_doc .spro-dl-num {
  font-size: 9pt;
}

/* Nao assinados da unidade (opcao "destacarnaoassinados"): fundo ambar e filete a esquerda no nome do documento. Copiado
   do <style data-style="seipro-naoassinados"> do legado; o modo escuro vem de data-tema="escuro" no proprio no (o tema do
   pacote: Estilo Avancado ou o modo noturno antigo), nao de body.dark-mode. */
#divArvore a.naoAssinadoPro > span[id^="span"] {
  box-shadow: inset 2px 0 0 rgba(214, 150, 20, 0.75);
  border-radius: 3px;
  padding: 1px 6px 1px 7px;
  transition: background 0.2s ease;
}
/* Selecionado: o SEI pinta o texto de branco sobre o fundo dele; o fundo ambar cobriria esse fundo e o nome sumiria. O
   selecionado fica so com o filete. */
#divArvore a.naoAssinadoPro > span[id^="span"]:not(.infraArvoreNoSelecionado) {
  background: rgba(234, 170, 40, 0.5);
}
#divArvore a.naoAssinadoPro:hover > span[id^="span"]:not(.infraArvoreNoSelecionado) {
  background: rgba(234, 170, 40, 0.6);
}
#divArvore a.naoAssinadoPro[data-tema="escuro"] > span[id^="span"] {
  box-shadow: inset 2px 0 0 rgba(240, 190, 80, 0.8);
}
#divArvore a.naoAssinadoPro[data-tema="escuro"] > span[id^="span"]:not(.infraArvoreNoSelecionado) {
  background: rgba(240, 190, 80, 0.16);
}

/* Cores dos marcadores (opcao "coresmarcadores"): o icone do marcador da arvore some e no lugar entra a etiqueta do Font
   Awesome pintada pela cor do link (style.color, posta por coresMarcadores.ts). Copiado das regras [data-color] do
   sei-slim.css que valem para a[href*="andamento_marcador_gerenciar"]; as do legado ficam (outras telas as usam). */
a[href*="andamento_marcador_gerenciar"][data-color] {
  position: relative;
  border: none;
  display: inline-block;
}
a[href*="andamento_marcador_gerenciar"][data-color] img,
a[href*="andamento_marcador_gerenciar"][data-color] img:hover {
  opacity: 0 !important;
}
a[href*="andamento_marcador_gerenciar"][data-color]::before {
  position: absolute;
  font-family: "Font Awesome 5 Pro" !important;
  left: 0;
  font-size: 11pt;
  font-weight: bold;
  content: "\\f02b";
  color: currentColor;
  top: 0;
}
#topmenu a[href*="andamento_marcador_gerenciar"][data-color]::before {
  top: 10px;
}
a[href*="andamento_marcador_gerenciar"][data-shadow="true"]::before {
  text-shadow: 0 0 2px #000;
}

/* Dica dos icones de assinatura, ciencia e nivel de acesso (opcao "menurapido"): o balao proprio que troca o title de
   varias linhas (dicaAssinatura.ts). Fixo na janela do quadro, posto pelo script junto do icone; o \\n do title vira
   quebra de linha. Nao recebe o mouse (sai no mouseleave do icone). */
.spro-dica {
  position: fixed;
  z-index: 2147483000;
  white-space: pre-line;
  max-width: 340px;
  padding: 6px 9px;
  border-radius: 6px;
  background: #1b1f24;
  color: #ffffff;
  font: 12px/1.4 var(--spro-fonte);
  box-shadow: 0 4px 14px rgb(0 0 0 / 28%);
  pointer-events: none;
}

/* Icones fixos ao lado do documento: ficam na propria arvore, entao as cores vem do SEI (claro por padrao). */
/* Alinhamento vertical: a arvore do SEI e \`div.infraArvore { line-height: 0 }\` com o nome (a.infraArvoreNo), a unidade e os
   icones nativos em \`vertical-align: text-top\`. Com line-height 0 o centro dessas caixas cai exatamente no topo da area de
   conteudo da linha. O icone e uma caixa atomica (inline-flex) de altura --spro-pm-h: no mesmo text-top ele ficaria com o TOPO
   ali (centro 8 px abaixo do texto), entao sobe metade da altura (margin-top negativo) e o centro fica no do texto. Mesmo
   porte dos icones de monitoramento (caixa de 20 px, glifo de 16 px). No Estilo Avancado (\`.seiSlim_arvore\`) o nome vira \`baseline\` e a regra e outra (abaixo). */
span.action-doc.spro-pm-icone {
  --spro-pm-h: 20px;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  height: var(--spro-pm-h);
  min-width: var(--spro-pm-h);
  margin: calc(var(--spro-pm-h) / -2) 1px 0;
  padding: 2px;
  vertical-align: text-top;
  color: #017fff9c;
  border-radius: 5px;
  cursor: pointer;
}
span.action-doc.spro-pm-icone:hover,
span.action-doc.spro-pm-icone:focus-visible {
  color: #fff;
  background: #017fff;
  outline: none;
}
span.action-doc.spro-pm-icone.feito {
  color: #12805c;
}
span.action-doc.spro-pm-icone[aria-busy="true"] {
  opacity: 0.5;
  pointer-events: none;
}
span.action-doc.spro-pm-icone svg {
  display: block;
  width: 16px;
  height: 16px;
  pointer-events: none;
}
/* Estilo Avancado: o nome da arvore fica em \`baseline\` (sei-slim.css), cujo centro e ~1,6 px acima do de uma caixa \`middle\`. */
.seiSlim.seiSlim_arvore span.action-doc.spro-pm-icone {
  margin: 0 1px;
  vertical-align: middle;
  top: -1.6px;
}
span.action-doc.spro-pm-icone[data-rotulo]:hover::after,
span.action-doc.spro-pm-icone[data-rotulo]:focus-visible::after {
  content: attr(data-rotulo);
  position: absolute;
  top: calc(100% + 3px);
  left: 0;
  z-index: 2147483000;
  padding: 3px 7px;
  font: 11px/1.3 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  white-space: nowrap;
  color: #fff;
  background: #2b3036;
  border-radius: 5px;
  pointer-events: none;
}
.seiSlim.dark-mode span.action-doc.spro-pm-icone,
html[data-spro-tema="escuro"] span.action-doc.spro-pm-icone {
  color: #0494c7;
}
.seiSlim.dark-mode span.action-doc.spro-pm-icone:hover,
html[data-spro-tema="escuro"] span.action-doc.spro-pm-icone:hover {
  color: #fbfbfe;
  background: #0494c7;
}

/* ---------- Gantt de tramita\xE7\xE3o ---------- */
dialog.spro-g-dialogo {
  height: min(calc(100vh - 32px), 780px);
}
dialog.spro-g-dialogo .spro-dialogo-corpo {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0;
  overflow: hidden;
}
.spro-g-visao {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 10px;
  min-height: 0;
}
.spro-g-topo,
.spro-g-ferramentas,
.spro-g-rodape {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}
.spro-g-topo {
  justify-content: space-between;
}
.spro-g-situacao,
.spro-g-frescor,
.spro-g-resumo,
.spro-g-nota {
  font-size: 12px;
  color: var(--spro-suave);
}
.spro-g-rodape {
  justify-content: flex-end;
  padding-top: 8px;
  border-top: 1px solid var(--spro-borda);
}
.spro-g-frescor {
  margin-right: auto;
}
.spro-g-progresso {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  background: var(--spro-destaque-suave);
  border-radius: var(--spro-raio);
}
.spro-g-progresso[hidden],
.spro-g-aviso[hidden],
.spro-g-dica[hidden] {
  display: none;
}
.spro-g-prog-texto {
  font-size: 12.5px;
  min-width: 0;
}
.spro-g-prog-barra {
  flex: 1;
  height: 6px;
  overflow: hidden;
  background: var(--spro-borda);
  border-radius: 999px;
}
.spro-g-prog-barra > span {
  display: block;
  width: 0;
  height: 100%;
  background: var(--spro-destaque);
  transition: width 200ms var(--spro-curva);
}
.spro-g-prog-barra.indeterminado > span {
  width: 35%;
  animation: spro-g-vai-e-vem 1.1s ease-in-out infinite alternate;
}
@keyframes spro-g-vai-e-vem {
  to {
    transform: translateX(185%);
  }
}
.spro-g-aviso {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  font-size: 12.5px;
  border-radius: var(--spro-raio);
  background: color-mix(in srgb, var(--spro-aviso) 14%, transparent);
  color: var(--spro-texto);
}
.spro-g-aviso .spro-icone {
  flex: none;
  color: var(--spro-aviso);
}
.spro-g-aviso.erro {
  background: color-mix(in srgb, var(--spro-perigo) 12%, transparent);
}
.spro-g-aviso.erro .spro-icone {
  color: var(--spro-perigo);
}
.spro-g-aviso-texto {
  flex: 1;
  min-width: 0;
}
.spro-g-painel {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
}
.spro-g-vazio {
  margin: 24px 0;
  text-align: center;
  color: var(--spro-suave);
}
.spro-g-gantt {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
}
.spro-g-legenda {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin: 0 0 0 auto;
  padding: 0;
  font-size: 11.5px;
  color: var(--spro-suave);
  list-style: none;
}
.spro-g-legenda li {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.spro-g-amostra {
  display: inline-block;
  width: 18px;
  height: 10px;
  border-radius: 3px;
  background: var(--spro-destaque);
}
.spro-g-amostra.em-curso {
  background: repeating-linear-gradient(135deg, var(--spro-ok) 0 4px, color-mix(in srgb, var(--spro-ok) 55%, #ffffff) 4px 8px);
}
.spro-g-amostra.pendente {
  background: radial-gradient(var(--spro-aviso) 1.2px, color-mix(in srgb, var(--spro-aviso) 20%, var(--spro-fundo)) 1.5px) 0 0 / 5px 5px;
  outline: 1px dashed var(--spro-aviso);
  outline-offset: -1px;
}
.spro-g-amostra.mantido-aberto {
  background: linear-gradient(90deg, var(--spro-destaque) 55%, var(--spro-ok) 55%);
}
.spro-g-amostra.losango {
  width: 9px;
  height: 9px;
  background: var(--spro-fundo);
  border: 2px solid var(--spro-destaque);
  border-radius: 1px;
  transform: rotate(45deg);
}
.spro-g-quadro {
  position: relative;
  flex: 1;
  min-height: 220px;
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio);
  overflow: hidden;
}
.spro-g-rolagem {
  position: absolute;
  inset: 0;
  overflow: auto;
  scrollbar-width: thin;
}
.spro-g-rolagem:focus-visible {
  outline: none;
  box-shadow: inset var(--spro-anel);
}
.spro-g-svg {
  display: block;
  max-width: none;
  font-family: var(--spro-fonte);
}
.spro-g-svg .raia-impar {
  fill: var(--spro-fundo);
}
.spro-g-svg .raia-par {
  fill: var(--spro-fundo-2);
}
.spro-g-svg .grade {
  stroke: var(--spro-borda);
  stroke-width: 1;
}
.spro-g-svg .grade-forte {
  stroke: var(--spro-borda-forte);
  stroke-width: 1;
}
.spro-g-svg .cabecalho-fundo {
  fill: var(--spro-fundo-2);
}
.spro-g-svg .rotulos-fundo {
  fill: var(--spro-fundo);
  fill-opacity: 0.96;
}
.spro-g-svg text {
  font-size: 11px;
}
.spro-g-svg .eixo-cima {
  font-weight: 600;
  fill: var(--spro-suave);
}
.spro-g-svg .eixo-baixo {
  font-size: 10px;
  fill: var(--spro-fraco);
}
.spro-g-svg .rotulo-raia {
  font-size: 12px;
  font-weight: 650;
  fill: var(--spro-texto);
}
.spro-g-svg .rotulo-nome {
  font-size: 10px;
  fill: var(--spro-suave);
}
.spro-g-svg .spro-g-barra .fundo {
  fill: var(--spro-destaque);
}
.spro-g-svg .spro-g-barra.em-curso .fundo {
  fill: var(--spro-ok);
}
.spro-g-svg .spro-g-barra.pendente .fundo {
  fill: color-mix(in srgb, var(--spro-aviso) 20%, var(--spro-fundo));
  stroke: var(--spro-aviso);
  stroke-width: 1.2;
  stroke-dasharray: 4 3;
}
.spro-g-svg .padrao {
  pointer-events: none;
}
.spro-g-svg .listra-fundo {
  fill: var(--spro-ok);
}
.spro-g-svg .listra-traco {
  fill: rgb(255 255 255 / 38%);
}
.spro-g-svg .pontos-fundo {
  fill: color-mix(in srgb, var(--spro-aviso) 20%, var(--spro-fundo));
}
.spro-g-svg .pontos-ponto {
  fill: var(--spro-aviso);
}
.spro-g-svg .texto-barra {
  font-size: 10.5px;
  font-weight: 600;
  fill: var(--spro-destaque-texto);
  pointer-events: none;
}
.spro-g-svg .spro-g-barra.pendente .texto-barra {
  fill: var(--spro-texto);
}
.spro-g-svg .marca-remessa {
  stroke: var(--spro-texto);
  stroke-width: 1.5;
  stroke-dasharray: 3 2;
}
.spro-g-svg .spro-g-barra,
.spro-g-svg .spro-g-losango {
  outline: none;
  cursor: default;
}
.spro-g-svg .spro-g-barra:hover .fundo,
.spro-g-svg .spro-g-barra:focus-visible .fundo {
  stroke: var(--spro-texto);
  stroke-width: 2;
  stroke-dasharray: none;
}
.spro-g-svg .spro-g-losango {
  fill: var(--spro-fundo);
  stroke: var(--spro-destaque);
  stroke-width: 1.8;
  cursor: pointer;
}
.spro-g-svg .spro-g-losango:hover,
.spro-g-svg .spro-g-losango:focus-visible {
  fill: var(--spro-destaque);
  stroke: var(--spro-texto);
}
.spro-g-svg .spro-g-agora line {
  stroke: var(--spro-perigo);
  stroke-width: 1.4;
  stroke-dasharray: 4 3;
}
.spro-g-svg .spro-g-agora text {
  font-size: 10px;
  font-weight: 600;
  fill: var(--spro-perigo);
}
.spro-g-dica {
  position: absolute;
  z-index: 3;
  box-sizing: border-box;
  max-width: 360px;
  padding: 9px 11px;
  font-size: 12px;
  line-height: 1.4;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-raio);
  box-shadow: var(--spro-sombra-3);
  pointer-events: none;
}
.spro-g-dica-titulo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  margin-bottom: 4px;
  font-weight: 650;
}
.spro-g-dica-selo {
  padding: 0 7px;
  font-size: 11px;
  font-weight: 600;
  color: var(--spro-destaque);
  background: var(--spro-destaque-suave);
  border-radius: 999px;
}
.spro-g-dica-linha {
  display: grid;
  grid-template-columns: 92px 1fr;
  gap: 8px;
}
.spro-g-dica-rotulo {
  color: var(--spro-suave);
}
.spro-g-dica-docs {
  margin-top: 5px;
  padding-top: 5px;
  border-top: 1px solid var(--spro-borda);
}
.spro-g-dica-docs > div {
  padding-left: 8px;
}
.spro-g-tempo {
  display: grid;
  gap: 10px;
  align-content: start;
  min-height: 0;
  overflow: auto;
}
.spro-g-tabela {
  width: 100%;
  font-size: 12.5px;
  border-collapse: collapse;
}
.spro-g-tabela th,
.spro-g-tabela td {
  padding: 6px 10px;
  text-align: left;
  border-bottom: 1px solid var(--spro-borda);
}
.spro-g-tabela thead th {
  font-size: 11.5px;
  color: var(--spro-suave);
  background: var(--spro-fundo-2);
}
.spro-g-tabela tbody th {
  font-weight: 600;
}
.spro-g-tabela .num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.spro-g-tabela td.barra {
  width: 34%;
}
.spro-g-legenda-tabela {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.spro-g-barra-pct {
  display: block;
  height: 8px;
  background: var(--spro-destaque);
  border-radius: 999px;
}
.spro-g-barra-pct.em-curso {
  background: repeating-linear-gradient(135deg, var(--spro-ok) 0 4px, color-mix(in srgb, var(--spro-ok) 55%, #ffffff) 4px 8px);
}
.spro-g-selo-curso {
  margin-left: 8px;
  padding: 0 7px;
  font-size: 11px;
  font-weight: 600;
  color: var(--spro-ok);
  background: color-mix(in srgb, var(--spro-ok) 14%, transparent);
  border-radius: 999px;
}
dialog.spro-g-dialogo-doc {
  height: min(calc(100vh - 32px), 780px);
}
dialog.spro-g-dialogo-doc .spro-dialogo-corpo {
  flex: 1;
  padding-bottom: 12px;
}
.spro-g-documento {
  width: 100%;
  height: 100%;
  min-height: 420px;
  background: #ffffff;
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio);
}

/* Vis\xE3o para impress\xE3o: invis\xEDvel na tela; ao imprimir, \xE9 a \xFAnica coisa da p\xE1gina. */
.spro-g-impressao {
  display: none;
}
@media print {
  html[data-spro-imprimindo] body > *:not(.spro-g-impressao) {
    display: none !important;
  }
  html[data-spro-imprimindo] body {
    margin: 0 !important;
    background: #ffffff !important;
  }
  html[data-spro-imprimindo] .spro-g-impressao {
    display: block !important;
    box-sizing: border-box;
    padding: 8mm;
    font: 11px/1.4 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
    color: #000000;
    background: #ffffff;
  }
  .spro-g-impressao h1 {
    margin: 0 0 4px;
    font-size: 16px;
  }
  .spro-g-impressao h2 {
    margin: 14px 0 4px;
    font-size: 13px;
    break-after: avoid;
  }
  .spro-g-impressao-sub {
    margin: 0 0 8px;
    color: #444444;
  }
  .spro-g-impressao .spro-g-svg {
    width: 100%;
    height: auto;
  }
  .spro-g-impressao .spro-g-tabela {
    break-inside: auto;
  }
  .spro-g-impressao .spro-g-tabela tr {
    break-inside: avoid;
  }
  .spro-g-impressao * {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
@media (prefers-reduced-motion: reduce) {
  .spro-g-prog-barra.indeterminado > span {
    animation: none;
  }
}

/* ---------- Filtro da \xE1rvore ---------- */
/* O filtro s\xF3 esconde: o atributo vai em cada irm\xE3o da linha do n\xF3 (a \xE1rvore do SEI \xE9 plana) e sai ao limpar. */
[data-spro-f-oculto] {
  display: none !important;
}
.spro-f-barra {
  box-sizing: border-box;
  margin: 0 0 6px;
  padding: 6px 4px 4px;
  font-family: var(--spro-fonte);
  font-size: var(--spro-p-fonte-corpo);
  line-height: 1.4;
  color: var(--spro-texto);
  border-bottom: 1px solid var(--spro-borda);
}
.spro-f-barra[hidden],
.spro-f-barra [hidden] {
  display: none !important;
}
/* Lupa na fileira de \xEDcones do topo da \xE1rvore (#topmenu): glifo cheio azul, no tamanho dos \xEDcones do SEI Pro vizinhos. */
.spro-f-lupa-btn {
  position: relative;
  display: inline-block;
  box-sizing: border-box;
  width: 26px;
  height: 24px;
  margin: 0 1px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: #1f5fbf;
  line-height: 0;
  vertical-align: baseline;
  cursor: pointer;
}
.spro-f-lupa-btn svg {
  display: block;
  width: 18px;
  height: 18px;
  margin: 3px auto;
}
.spro-f-lupa-btn:hover,
.spro-f-lupa-btn[aria-pressed="true"] {
  background: rgb(31 95 191 / 14%);
}
.spro-f-lupa-btn:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: 1px;
}
.spro-f-lupa-btn[data-ativo]::after {
  content: "";
  position: absolute;
  top: 1px;
  right: 1px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #d1352b;
  border: 1.5px solid #fff;
}
.spro-f-lupa-btn[data-tema="escuro"] {
  color: #79acff;
}
.spro-f-lupa-btn[data-tema="escuro"]:hover,
.spro-f-lupa-btn[data-tema="escuro"][aria-pressed="true"] {
  background: rgb(121 172 255 / 18%);
}
.spro-f-lupa-btn[hidden] {
  display: none !important;
}
.spro-f-barra *,
.spro-f-barra *::before,
.spro-f-barra *::after {
  box-sizing: border-box;
}
.spro-f-linha {
  position: relative;
  display: flex;
  align-items: center;
}
.spro-f-lupa {
  position: absolute;
  left: 9px;
  display: inline-flex;
  color: var(--spro-fraco);
  pointer-events: none;
}
.spro-f-busca {
  flex: 1 1 auto;
  min-width: 0;
  height: 30px;
  margin: 0;
  padding: 0 30px 0 30px;
  font: inherit;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte);
  border-radius: 6px;
}
/* O bot\xE3o de limpar \xE9 o nosso (com aria-label); o do navegador apareceria dobrado. */
.spro-f-busca::-webkit-search-cancel-button,
.spro-f-busca::-webkit-search-decoration {
  -webkit-appearance: none;
  appearance: none;
}
.spro-f-busca::placeholder {
  color: var(--spro-fraco);
}
.spro-f-busca:focus-visible,
.spro-f-chip:focus-visible,
.spro-f-limpar:focus-visible {
  outline: 2px solid var(--spro-destaque);
  outline-offset: 1px;
}
.spro-f-limpar {
  position: absolute;
  right: 3px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  color: var(--spro-suave);
  background: transparent;
  border: 0;
  border-radius: 4px;
  cursor: pointer;
}
.spro-f-limpar:hover {
  color: var(--spro-texto);
  background: var(--spro-fundo-3);
}
.spro-f-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 5px;
}
.spro-f-chip {
  height: 26px;
  margin: 0;
  padding: 0 10px;
  font: inherit;
  font-size: var(--spro-p-fonte-pequena);
  color: var(--spro-suave);
  background: var(--spro-fundo-2);
  border: 1px solid var(--spro-borda-forte);
  border-radius: 13px;
  cursor: pointer;
}
.spro-f-chip:hover {
  color: var(--spro-texto);
  background: var(--spro-fundo-3);
}
.spro-f-chip[aria-pressed="true"] {
  color: var(--spro-destaque-texto);
  background: var(--spro-destaque);
  border-color: var(--spro-destaque);
}
.spro-f-status {
  margin-top: 5px;
  color: var(--spro-suave);
  font-size: var(--spro-p-fonte-corpo);
}
.spro-f-status-texto {
  font-weight: 600;
  color: var(--spro-texto);
}
/* Carregamento das pastas fechadas (fila de pastas): linha de estado, botao e barra de progresso fina. */
.spro-f-fila {
  margin-top: 4px;
  font-size: var(--spro-p-fonte-pequena);
  color: var(--spro-suave);
}
.spro-f-fila-linha {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 8px;
}
.spro-f-fila[data-tom="ok"] .spro-f-fila-texto {
  color: var(--spro-ok);
}
.spro-f-fila[data-tom="aviso"] .spro-f-fila-texto {
  color: var(--spro-aviso);
}
.spro-f-fila-acao {
  margin: 0;
  padding: 0;
  font: inherit;
  font-weight: 600;
  color: var(--spro-destaque);
  background: none;
  border: 0;
  cursor: pointer;
  text-decoration: underline;
}
.spro-f-fila-acao:hover {
  filter: brightness(1.15);
}
.spro-f-fila-acao:focus-visible {
  outline: 2px solid var(--spro-destaque);
  outline-offset: 2px;
  border-radius: 2px;
}
.spro-f-prog {
  height: 4px;
  margin-top: 5px;
  overflow: hidden;
  background: var(--spro-borda-forte);
  border-radius: 2px;
}
.spro-f-prog-enchimento {
  width: 0;
  height: 100%;
  background: var(--spro-destaque);
  border-radius: 2px;
  transition: width 0.25s ease;
}
.spro-f-fila[data-tom="ok"] .spro-f-prog-enchimento {
  background: var(--spro-ok);
}
@media (prefers-reduced-motion: reduce) {
  .spro-f-prog-enchimento {
    transition: none;
  }
}
/* Na arvore do SEI: a pasta em carga ganha realce e um aro girando; a que falhou, um x. O atributo e posto pela fila e sai ao fim. */
a[data-spro-pasta="carregando"] {
  background: rgb(66 133 244 / 18%);
  border-radius: 3px;
}
a[data-spro-pasta="carregando"]::after {
  content: "";
  display: inline-block;
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  margin-left: 6px;
  vertical-align: -2px;
  border: 2px solid #4285f4;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spro-f-gira 0.8s linear infinite;
}
a[data-spro-pasta="falhou"]::after {
  content: "\\00a0\\2715";
  margin-left: 4px;
  color: #d1352b;
  font-weight: 700;
}
@keyframes spro-f-gira {
  to {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  a[data-spro-pasta="carregando"]::after {
    animation: none;
    border-right-color: #4285f4;
  }
}

/* ---------- Elementos nativos abaixo da arvore (src/pagina/nativos.ts; porte do stylePanelArvore) ---------- */
/* Os mesmos valores que o legado dava (a.newLink, .panelDadosArvore, azulColor e cinzaColor do sei-pro.css), na escala do
   quadro: o rotulo "Consultar Andamento" e o cabecalho dos nossos paineis sao iguais (README, "Escala"). Lupa em x 25,4 px:
   8 (quadro) + 2,4 (padding do SEI) + 5 (margem do link) + 5 (padding do link) + 5 (margem do icone); o texto 21 px depois. */
body.dark-mode [data-spro-nativo],
html[data-spro-tema="escuro"] [data-spro-nativo] {
  --spro-p-cor-titulo: #fbfbfe;
  --spro-p-cor-icone: #0494c7;
}
#divConsultarAndamento[data-spro-nativo] {
  border-top: 1px solid #dadada;
}
/* O painel do legado (.panelDadosArvore): filete, recuo de 1,2em e a largura que desconta o recuo. */
#divRelacionados[data-spro-nativo] {
  border-top: 1px solid rgb(218, 218, 218);
  padding: 1.2em 0.2em 1.2em 1.2em;
  width: calc(100% - 1.4em);
}
#divRelacionadosParciais[data-spro-nativo] {
  margin-bottom: 10px;
}
#divConsultaExtras {
  width: 99%;
  margin-top: 1em;
  padding: 1em 0.2em;
  border-top: 1px solid rgb(218, 218, 218);
}
/* O link do legado (a.newLink): caixa de 5 px com 5 px de margem, cinza, fundo #eee ao passar o mouse. */
#divConsultarAndamento[data-spro-nativo] a,
#divRelacionadosParciais[data-spro-nativo] a,
#divConsultaExtras a {
  display: inline-block;
  margin: 0 5px;
  padding: 5px;
  border-radius: 5px;
  color: var(--spro-p-cor-titulo, #666666);
  text-decoration: none;
  cursor: pointer;
  word-break: break-word;
  user-select: none;
}
#divConsultarAndamento[data-spro-nativo] a:hover,
#divRelacionadosParciais[data-spro-nativo] a:hover,
#divConsultaExtras a:hover {
  background-color: #eeeeee;
}
body.dark-mode #divConsultarAndamento[data-spro-nativo] a:hover,
body.dark-mode #divRelacionadosParciais[data-spro-nativo] a:hover,
body.dark-mode #divConsultaExtras a:hover {
  color: #202123 !important;
}
#divConsultarAndamento[data-spro-nativo] a,
#divRelacionados[data-spro-nativo] label,
#divConsultaExtras a {
  font-size: var(--spro-p-fonte-titulo, 13.5px);
  font-weight: 400;
  line-height: 1.4;
}
#divRelacionados[data-spro-nativo] label {
  color: var(--spro-p-cor-titulo, #666666);
}
#divRelacionadosParciais[data-spro-nativo] a {
  font-size: var(--spro-p-fonte-corpo, 13px);
}
/* Os icones (SVG preenchidos do processo/, no lugar dos fas fa-*): 16 px, 5 px de cada lado, na linha de base como o glifo da
   fonte. O modo escuro antigo pinta todo descendente (.seiSlim.dark-mode *): a cor e reafirmada. */
svg.spro-nat-icone,
svg.spro-nat-pasta {
  width: var(--spro-p-icone, 16px);
  height: var(--spro-p-icone, 16px);
  margin: 0 var(--spro-p-gap-icone, 5px);
  vertical-align: -0.125em;
}
svg.spro-nat-icone {
  color: var(--spro-p-cor-icone, #4285f4) !important;
}
svg.spro-nat-pasta {
  color: #c0c0c0 !important;
}
/* "Processos Relacionados" e um label dentro do painel (padding de 1,2em): o icone fica 3 px depois do recuo, como medido. */
#divRelacionados[data-spro-nativo] label svg.spro-nat-icone {
  margin: 0 var(--spro-p-gap-icone, 5px) 0 3px;
}

/* ---------- Aviso de documentos nao assinados (quadro do Enviar Processo) ---------- */
.spro-na {
  box-sizing: border-box;
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  margin: 0 20px;
  padding: 4px 10px;
  font: 400 13px/1.4 var(--spro-fonte, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif);
  color: var(--spro-texto);
  background: var(--spro-fundo-2);
  border-radius: 6px;
  vertical-align: middle;
}
.spro-na.pendente {
  background: color-mix(in srgb, var(--spro-perigo) 12%, var(--spro-fundo));
}
.spro-na.falha {
  background: color-mix(in srgb, var(--spro-aviso) 14%, var(--spro-fundo));
}
.spro-na-icone {
  display: inline-flex;
}
.spro-na.pendente .spro-na-icone {
  color: var(--spro-perigo);
}
.spro-na.ok .spro-na-icone {
  color: var(--spro-ok);
}
.spro-na.falha .spro-na-icone {
  color: var(--spro-aviso);
}
.spro-na .spro-p-link {
  color: var(--spro-destaque);
}
.spro-na-lista {
  max-height: 280px;
  overflow-y: auto;
}
.spro-na-lista .spro-p-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  text-align: left;
}
.spro-na-data {
  margin-left: auto;
  flex: none;
  font-size: 12px;
  color: var(--spro-suave);
}

/* ---------- Modal de lista com pesquisa (assuntos e interessados) ---------- */
dialog.spro-p-dialogo .spro-p-lupa-titulo {
  margin: 0;
  font-size: 12.5px;
  font-weight: 650;
  letter-spacing: 0.02em;
  color: var(--spro-suave);
}
dialog.spro-p-dialogo .spro-p-lupa-busca {
  display: grid;
  gap: 6px;
  padding-top: 10px;
  border-top: 1px solid var(--spro-borda);
}
dialog.spro-p-dialogo .spro-p-lupa-estado {
  display: flex;
  align-items: center;
  gap: 4px;
  min-height: 1.4em;
}
dialog.spro-p-dialogo .spro-p-resultados,
dialog.spro-p-dialogo .spro-p-lista-modal[aria-label$="no processo"] {
  max-height: 220px;
  overflow-y: auto;
}
dialog.spro-p-dialogo .spro-p-lista-modal[aria-label$="no processo"] {
  max-height: 200px;
}
dialog.spro-p-dialogo .spro-p-linha-modal[data-estado="novo"] {
  background: color-mix(in srgb, var(--spro-ok) 9%, var(--spro-fundo-2));
}
dialog.spro-p-dialogo .spro-p-linha-modal[data-estado="retirado"] .spro-p-texto-modal {
  color: var(--spro-fraco);
  text-decoration: line-through;
}
dialog.spro-p-dialogo .spro-p-linha-modal .spro-p-acao:disabled {
  color: var(--spro-fraco);
  cursor: default;
}
dialog.spro-p-dialogo .spro-p-lupa-situacao {
  margin-right: auto;
  align-self: center;
}
dialog.spro-p-dialogo .spro-p-vazio {
  padding: 6px 2px;
  color: var(--spro-fraco);
}

/* ---------- Processos do interessado ---------- */
.spro-p-linha.interessado .spro-p-proc-do-interessado {
  margin-left: auto;
  flex: none;
}
dialog.spro-p-dialogo .spro-p-interessado-nome {
  margin: 0;
  font-weight: 650;
  overflow-wrap: anywhere;
}
dialog.spro-p-dialogo .spro-p-lista-processos {
  display: grid;
  gap: 6px;
  max-height: min(420px, 55vh);
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
}
dialog.spro-p-dialogo .spro-p-processo {
  display: grid;
  gap: 2px;
  padding: 7px 10px;
  background: var(--spro-fundo-2);
  border-radius: var(--spro-raio-p, 6px);
}
dialog.spro-p-dialogo .spro-p-processo-topo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
}
dialog.spro-p-dialogo .spro-p-proc-num {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 650;
}
dialog.spro-p-dialogo .spro-p-processo-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 14px;
  font-size: 12px;
  color: var(--spro-suave);
}
dialog.spro-p-dialogo .spro-p-processos-rodape {
  display: flex;
  justify-content: center;
}
dialog.spro-p-dialogo .spro-p-esqueleto {
  padding: 8px 10px;
  list-style: none;
}

/* ---------- Edicao da anotacao NO LUGAR (o proprio papel do post-it, sem modal) ---------- */
/* O papel e amarelo nos dois temas; o modo escuro antigo do SEI Pro pinta todo descendente (.seiSlim.dark-mode *) de claro com
   !important, por isso o que mora no papel reafirma cor e fundo com !important. */
.spro-p-post-it.editavel {
  cursor: text;
}
.spro-p-post-it-edicao {
  gap: 6px;
  padding: 10px 12px 8px;
  margin-top: 2px;
  cursor: auto;
}
.spro-p-post-it-edicao:focus-within {
  box-shadow: 0 0 0 2px var(--spro-destaque), 0 4px 6px rgb(0 0 0 / 10%);
}
.spro-p-raiz .spro-p-post-it-edicao textarea.spro-p-post-it-texto {
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-height: 5.8em;
  max-height: 60vh;
  margin: 0;
  padding: 0;
  font: var(--spro-p-fonte-corpo) / 1.5 var(--spro-fonte, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif);
  color: var(--spro-texto) !important;
  background: transparent !important;
  border: 0 !important;
  border-radius: 0;
  outline: none;
  box-shadow: none !important;
  resize: none;
  overflow-y: auto;
}
.spro-p-raiz .spro-p-post-it-edicao textarea.spro-p-post-it-texto::placeholder {
  color: var(--spro-fraco);
  opacity: 1;
}
.spro-p-raiz .spro-p-post-it-edicao textarea.spro-p-post-it-texto:read-only {
  opacity: 0.75;
}
/* Rodape do papel: o contador ocupa o que sobra e nunca passa por baixo da situacao (quebram de linha antes de sobrepor). */
.spro-p-post-it-rodape {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 10px;
  min-width: 0;
  padding-top: 6px;
  border-top: 1px dashed rgb(150 125 30 / 45%);
}
.spro-p-raiz .spro-p-post-it-rodape .spro-p-contador {
  flex: 1 1 11em;
  min-width: 0;
  font-size: var(--spro-p-fonte-pequena);
  color: var(--spro-suave) !important;
}
.spro-p-raiz .spro-p-post-it-situacao {
  flex: none;
  font-size: var(--spro-p-fonte-pequena);
  color: var(--spro-suave) !important;
}
.spro-p-post-it-situacao:empty {
  display: none;
}
.spro-p-post-it-aviso {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 8px;
  padding: 5px 8px;
  font-size: var(--spro-p-fonte-pequena);
  line-height: 1.4;
  background: rgb(255 255 255 / 55%);
  border-radius: 4px;
}
.spro-p-post-it-aviso[hidden] {
  display: none;
}
.spro-p-raiz .spro-p-post-it-aviso,
.spro-p-raiz .spro-p-post-it-aviso-texto {
  color: var(--spro-texto) !important;
}
.spro-p-post-it-aviso.erro {
  border-left: 3px solid var(--spro-perigo);
}
.spro-p-raiz .spro-p-post-it-aviso.erro .spro-p-post-it-aviso-texto {
  color: var(--spro-perigo) !important;
}
.spro-p-raiz .spro-p-post-it-aviso .spro-p-link {
  color: var(--spro-destaque) !important;
  background: transparent !important;
}
/* Barra de ferramentas: em linha propria; quebra de linha em vez de sobrepor, qualquer que seja a largura da coluna. */
.spro-p-post-it-barra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  min-width: 0;
}
.spro-p-post-it-espaco {
  flex: 1 1 0;
  min-width: 0;
}
.spro-p-raiz .spro-p-post-it-edicao .spro-p-post-it-botao {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-width: var(--spro-p-alvo);
  min-height: var(--spro-p-alvo);
  margin: 0;
  padding: 0 9px;
  font: 600 12.5px/1.4 var(--spro-fonte, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif);
  color: var(--spro-suave) !important;
  background: transparent !important;
  border: 1px solid transparent;
  border-radius: 999px;
  cursor: pointer;
}
.spro-p-raiz .spro-p-post-it-edicao .spro-p-post-it-botao.so-icone {
  padding: 0;
}
.spro-p-raiz .spro-p-post-it-edicao .spro-p-post-it-botao .spro-glifo,
.spro-p-raiz .spro-p-post-it-edicao .spro-p-post-it-botao-texto {
  color: inherit !important;
}
.spro-p-raiz .spro-p-post-it-edicao .spro-p-post-it-botao:hover:not(:disabled) {
  color: var(--spro-destaque) !important;
  background: rgb(120 95 10 / 14%) !important;
}
.spro-p-raiz .spro-p-post-it-edicao .spro-p-post-it-botao.perigo:hover:not(:disabled) {
  color: var(--spro-perigo) !important;
}
.spro-p-raiz .spro-p-post-it-edicao .spro-p-post-it-botao:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--spro-destaque);
}
.spro-p-raiz .spro-p-post-it-edicao .spro-p-post-it-botao:disabled {
  opacity: 0.5;
  cursor: default;
}
.spro-p-raiz .spro-p-post-it-edicao .spro-p-post-it-botao.primario {
  color: #fff !important;
  background: var(--spro-destaque) !important;
}
.spro-p-raiz .spro-p-post-it-edicao .spro-p-post-it-botao.primario:hover:not(:disabled) {
  color: #fff !important;
  background: color-mix(in srgb, var(--spro-destaque) 85%, #000) !important;
}
.spro-p-raiz .spro-p-post-it-edicao .spro-p-post-it-botao[aria-pressed="true"] {
  color: #fff !important;
  background: var(--spro-perigo) !important;
}
.spro-p-post-it-data-rotulo {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  padding-left: 4px;
}
.spro-p-raiz .spro-p-post-it-edicao .spro-p-post-it-data-rotulo {
  color: var(--spro-suave) !important;
}
.spro-p-raiz .spro-p-post-it-edicao input.spro-p-post-it-data {
  box-sizing: border-box;
  min-height: var(--spro-p-alvo);
  padding: 1px 6px;
  font: var(--spro-p-fonte-pequena) / 1.4 var(--spro-fonte, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif);
  color: var(--spro-texto) !important;
  background: rgb(255 255 255 / 45%) !important;
  border: 1px solid rgb(150 125 30 / 40%);
  border-radius: 6px;
  color-scheme: light;
}

/* ---------- Personalizar menu rapido (personalizar/) ---------- */
/* Cor de destaque do tema do SEI (a barra do sistema), como a capa; no escuro, clareada para ter contraste. */
dialog.spro-dialogo[data-cor-sei] {
  --spro-destaque: var(--spro-cor-sei);
}
dialog.spro-dialogo[data-cor-sei][data-tema="escuro"] {
  --spro-destaque: color-mix(in srgb, var(--spro-cor-sei) 45%, #ffffff);
}
dialog.spro-pp .spro-dialogo-corpo {
  gap: 10px;
}
dialog.spro-pp *,
dialog.spro-pp *::before,
dialog.spro-pp *::after {
  box-sizing: border-box;
}
.spro-pp-topo {
  display: flex;
  align-items: center;
  gap: 8px;
}
.spro-pp-topo .spro-pp-busca {
  flex: 1 1 auto;
  width: auto;
  min-width: 0;
  height: 32px;
  color: var(--spro-texto);
  background: var(--spro-fundo);
  border: 1px solid var(--spro-borda-forte);
  border-radius: var(--spro-raio);
  box-shadow: none;
}
.spro-pp-topo .spro-botao {
  flex: none;
  min-height: 32px;
}
.spro-pp-abas {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  border-bottom: 1px solid var(--spro-borda);
}
.spro-pp-aba {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 36px;
  margin: 0 0 -1px;
  padding: 0 12px;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  color: var(--spro-suave);
  background: transparent;
  border: 0;
  border-bottom: 2px solid transparent;
  border-radius: 6px 6px 0 0;
  box-shadow: none;
  cursor: pointer;
}
.spro-pp-aba:hover {
  color: var(--spro-texto);
  background: var(--spro-fundo-2);
}
.spro-pp-aba[aria-selected="true"] {
  color: var(--spro-destaque);
  border-bottom-color: var(--spro-destaque);
}
.spro-pp-aba:focus-visible {
  outline: 2px solid var(--spro-destaque);
  outline-offset: -2px;
}
.spro-pp-aba-glifo {
  display: inline-flex;
}
.spro-pp-aba-conta {
  min-width: 18px;
  padding: 0 5px;
  font-size: 11px;
  line-height: 18px;
  text-align: center;
  color: var(--spro-destaque);
  background: var(--spro-destaque-suave);
  border-radius: 9px;
}
.spro-pp-palco {
  display: grid;
  min-height: 0;
}
.spro-pp-painel {
  display: grid;
  gap: 8px;
  min-height: 0;
  align-content: start;
}
.spro-pp-painel[hidden] {
  display: none;
}
.spro-pp-cabeca {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 4px;
}
.spro-pp-cabeca-glifo {
  display: inline-flex;
  flex: none;
  color: var(--spro-destaque);
}
.spro-pp-cabeca-texto {
  flex: 1 1 auto;
  min-width: 0;
}
.spro-pp-cabeca h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 650;
  line-height: 1.3;
  color: var(--spro-texto);
}
.spro-pp-cabeca p {
  margin: 2px 0 0;
  font-size: 12px;
  line-height: 1.35;
  color: var(--spro-suave);
}
.spro-pp-resumo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: var(--spro-fraco);
}
.spro-pp-aviso {
  margin: 0;
  padding: 8px 10px;
  font-size: 12px;
  line-height: 1.4;
  color: var(--spro-texto);
  background: color-mix(in srgb, var(--spro-aviso) 12%, transparent);
  border-radius: var(--spro-raio-p);
}
.spro-pp-aviso[hidden],
.spro-pp-vazio[hidden] {
  display: none;
}
.spro-pp-vazio {
  margin: 0;
  padding: 14px 4px;
  font-size: 13px;
  color: var(--spro-suave);
}
.spro-pp-lista {
  display: grid;
  gap: 1px;
  max-height: min(48vh, 440px);
  margin: 0;
  padding: 0 2px 0 0;
  overflow-y: auto;
  list-style: none;
  scrollbar-width: thin;
}
.spro-pp-painel[data-geral="false"] .spro-pp-lista {
  opacity: 0.5;
}
.spro-pp-linha {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  margin: 0;
  padding: 5px 8px;
  font-size: 13px;
  border-radius: 8px;
}
.spro-pp-linha[hidden] {
  display: none;
}
.spro-pp-linha:hover {
  background: var(--spro-fundo-2);
}
.spro-pp-especial {
  margin-bottom: 6px;
  background: var(--spro-fundo-2);
}
.spro-pp-alca {
  display: inline-flex;
  flex: none;
  justify-content: center;
  width: 16px;
  color: var(--spro-fraco);
  cursor: grab;
}
.spro-pp-alca.vazio {
  cursor: default;
}
.spro-pp-glifo {
  display: inline-flex;
  flex: none;
  justify-content: center;
  width: 22px;
  color: var(--spro-fraco);
}
.spro-pp-linha[data-ativo="true"] .spro-pp-glifo {
  color: var(--spro-destaque);
}
.spro-pp-texto {
  display: grid;
  flex: 1 1 auto;
  min-width: 0;
  line-height: 1.3;
}
.spro-pp-nome {
  color: var(--spro-texto);
}
.spro-pp-dica {
  font-size: 11.5px;
  color: var(--spro-fraco);
}
.spro-pp-grupo {
  flex: none;
  padding: 0 7px;
  font-size: 11.5px;
  line-height: 18px;
  color: var(--spro-suave);
  background: var(--spro-fundo-3);
  border-radius: 9px;
}
.spro-pp-setas {
  display: inline-flex;
  flex: none;
}
.spro-pp-setas.vazio {
  display: none;
}
.spro-pp-mover {
  width: 26px;
  height: 26px;
}
.spro-pp-linha[data-arrastando] {
  opacity: 0.45;
}
.spro-pp-linha[data-sobre] {
  box-shadow: inset 0 2px 0 var(--spro-destaque);
}
.spro-pp-switch {
  position: relative;
  flex: none;
  width: 38px;
  height: 22px;
  min-width: 38px;
  min-height: 22px;
  margin: 0;
  padding: 0;
  background: var(--spro-borda-forte);
  border: 0;
  border-radius: 11px;
  box-shadow: none;
  cursor: pointer;
  transition: background-color 120ms;
}
.spro-pp-switch[aria-checked="true"] {
  background: var(--spro-destaque);
}
.spro-pp-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  background: #ffffff;
  border-radius: 50%;
  box-shadow: 0 1px 2px rgb(0 0 0 / 28%);
  transition: transform 120ms;
}
.spro-pp-switch[aria-checked="true"] .spro-pp-knob {
  transform: translateX(16px);
}
.spro-pp-switch:focus-visible {
  outline: 2px solid var(--spro-destaque);
  outline-offset: 2px;
}
.spro-pp-switch:disabled {
  cursor: default;
}
.spro-pp-geral {
  width: 44px;
  height: 26px;
  min-width: 44px;
  min-height: 26px;
  border-radius: 13px;
}
.spro-pp-geral .spro-pp-knob {
  width: 22px;
  height: 22px;
}
.spro-pp-geral[aria-checked="true"] .spro-pp-knob {
  transform: translateX(18px);
}
.spro-pp-rodape {
  display: flex;
  justify-content: flex-end;
  padding-top: 2px;
  border-top: 1px solid var(--spro-borda);
}
.spro-pp-situacao {
  padding-top: 8px;
  font-size: 12px;
  color: var(--spro-fraco);
}
.spro-pp-situacao[data-salvo] {
  color: var(--spro-ok);
}
@media (prefers-reduced-motion: reduce) {
  .spro-pp-switch,
  .spro-pp-knob {
    transition: none;
  }
}
`;var Qn="\xA5",ha="\xB1";function Gn(o){return o.map(e=>`${e.id}${ha}${e.texto}`).join(Qn)}function ru(o){return o?o.split(Qn).map(e=>{let[r,...t]=e.split(ha);return{id:r,texto:t.join(ha)}}):[]}function jn(o){let e=[];for(let r of o.matchAll(/new\s+infraLupaSelect\(\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g))e.push([r[1],r[2]]);return e}var eo=class o{constructor(e,r,t){this.http=e;this.pagina=r;this.elemento=t,this.id=t.id,this.action=(t.getAttribute("action")??"").replace(/&amp;/g,"&"),this.campos=tu(t),this.sincronizarLupas()}id;action;campos;elemento;static async abrir(e,r,t,a){let n=await e.obter(r,a);return o.de(n,t,e)}static de(e,r,t=null){let a=e.doc.querySelector(r);if(!a)throw new L("SEI_VERSAO_NAO_SUPORTADA",`A tela do SEI n\xE3o tem o formul\xE1rio esperado (${r}).`,H(e.doc.querySelector("title")));return new o(t,e,a)}pares(){return this.campos.map(e=>[e.nome,e.valor])}valor(e){return this.campos.find(r=>r.nome===e)?.valor}tem(e){return this.elemento.querySelector(`[name="${e}"]`)!==null||this.campos.some(r=>r.nome===e)}opcoes(e){let r=this.elemento.querySelector(`select[name="${e}"], select#${Wn(e)}`);return r?[...r.querySelectorAll("option")].map(t=>({valor:t.getAttribute("value")??H(t),texto:H(t),selecionada:t.hasAttribute("selected")})):[]}definir(e){for(let[r,t]of Object.entries(e)){if(t===void 0)continue;if(t===null){this.campos=this.campos.filter(n=>n.nome!==r);continue}let a=this.campos.find(n=>n.nome===r);a?a.valor=t:this.campos.push({nome:r,valor:t})}return this}escolher(e,r){let t=this.opcoes(e),a=Eo(r),n=t.find(i=>i.valor===r)??t.find(i=>Eo(i.texto)===a)??ba(t.filter(i=>Eo(i.texto).includes(a)));if(!n)throw new L("ARGUMENTO_INVALIDO",`"${r}" n\xE3o \xE9 uma op\xE7\xE3o de ${e}.`,t.slice(0,40).map(i=>i.texto).join(" | "));return this.definir({[e]:n.valor}),n}linhas(e){return[...this.elemento.querySelectorAll(`${e} tr`)].filter(r=>r.querySelector("input[type=checkbox]"))}itensLupa(e){let r=this.hiddenDaLupa(e);return r?ru(this.valor(r)??""):[]}definirLupa(e,r){let t=this.hiddenDaLupa(e);if(!t)throw new L("SEI_VERSAO_NAO_SUPORTADA",`A lupa ${e} n\xE3o existe nesta tela.`);return this.definir({[t]:Gn(r)}),this.campos=this.campos.filter(a=>a.nome!==e&&a.nome!==`${e}[]`),this}async enviar(e={}){if(!this.http)throw new L("SEI_RESPOSTA_INESPERADA","Formul\xE1rio sem transporte HTTP.");if(!this.action)throw new L("SEI_VERSAO_NAO_SUPORTADA",`O formul\xE1rio ${this.id} n\xE3o tem action.`);let r=this.pares();e.botao&&r.push(this.botaoDeEnvio(e.botao));let t=await this.http.enviar(this.action,r,e);if(e.sucesso&&!e.sucesso(t))throw new L("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o confirmou ${e.operacao??"a opera\xE7\xE3o"}.`,`${H(t.doc.querySelector("title"))} \u2014 ${t.url.replace(/infra_hash=\w+/,"infra_hash=\u2026")}`);return t}botaoDeEnvio(e){let r=this.elemento.querySelector(`[name="${e}"]`)??ba([...this.elemento.querySelectorAll('button[type="submit"][name^="sbm"], input[type="submit"][name^="sbm"]')]);return r?[r.getAttribute("name")??e,r.getAttribute("value")??H(r)??e]:[e,e]}hiddenDaLupa(e){let r=jn(this.pagina.html).find(([t])=>t===e);return r?r[1]:null}sincronizarLupas(){for(let[e,r]of jn(this.pagina.html)){let t=this.elemento.querySelector(`select#${Wn(e)}`);if(!t)continue;let a=[...t.querySelectorAll("option")].map(n=>({id:n.getAttribute("value")??"",texto:H(n)}));(this.valor(r)??"")||this.definir({[r]:Gn(a)}),this.campos=this.campos.filter(n=>n.nome!==e&&n.nome!==`${e}[]`)}}};function tu(o){let e=[];for(let r of o.querySelectorAll("input, select, textarea")){let t=r.getAttribute("name");if(!t||r.hasAttribute("disabled"))continue;let a=r.tagName.toLowerCase();if(a==="input"){let n=(r.getAttribute("type")??"text").toLowerCase();if(["submit","button","image","reset","file"].includes(n)||(n==="checkbox"||n==="radio")&&!r.hasAttribute("checked"))continue;e.push({nome:t,valor:r.getAttribute("value")??(n==="checkbox"||n==="radio"?"on":"")})}else if(a==="textarea")e.push({nome:t,valor:r.textContent??""});else{let n=[...r.querySelectorAll("option")],i=n.filter(l=>l.hasAttribute("selected")),s=r.hasAttribute("multiple"),c=i.length?i:!s&&n.length?[n[0]]:[];for(let l of c)e.push({nome:t,valor:l.getAttribute("value")??H(l)})}}return e}function Eo(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function Oe(o,e,r){let t=Eo(e),a=o.find(n=>n.id===e)??o.find(n=>Eo(n.texto)===t)??ba(o.filter(n=>Eo(n.texto).includes(t)));if(!a)throw new L("ARGUMENTO_INVALIDO",`${r} "${e}" n\xE3o encontrado(a) ou amb\xEDguo(a).`,o.slice(0,40).map(n=>n.texto).join(" | "));return a}function ba(o){return o.length===1?o[0]:void 0}function Wn(o){return o.replace(/([^\w-])/g,"\\$1")}var au={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function ur(o,e){let r=o[e],t="";for(e+=1;e<o.length;){let a=o[e];if(a==="\\"){let n=o[e+1];if(n==="u"&&/^[0-9a-fA-F]{4}$/.test(o.slice(e+2,e+6))){t+=String.fromCharCode(parseInt(o.slice(e+2,e+6),16)),e+=6;continue}t+=au[n]??n,e+=2;continue}if(a===r)return[t,e+1];t+=a,e+=1}return[t,e]}function zr(o,e){let r=[],t=e;for(;t<o.length;){let a=o[t];if(a===")")return[r,t+1];if(a===","||/\s/.test(a)){t+=1;continue}if(a==='"'||a==="'"){let[s,c]=ur(o,t);r.push(s),t=c;continue}let n=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(o.slice(t,t+32));if(n){let s=n[1];r.push(s==="null"?null:s==="true"?!0:s==="false"?!1:Number(s)),t+=s.length;continue}let i=0;for(;t<o.length;){let s=o[t];if(s==="(")i+=1;else if(s===")"){if(i===0)break;i-=1}else if(s===","&&i===0)break;t+=1}r.push(null)}return[r,t]}function qr(o,e){let r=[],t=new RegExp(`\\b${e}\\(`,"g");for(let a of o.matchAll(t)){let[n]=zr(o,a.index+a[0].length);r.push(n)}return r}function ho(o){return typeof o=="string"?Co(o):o==null?"":String(o)}var nu=/controlador(?:_ajax)?\.php\?acao=[^"'\s<>\\]*?infra_hash=[0-9a-f]{64,192}/g;function Yo(o){let e=new Set;for(let r of o.replace(/&amp;/g,"&").matchAll(nu))e.add(r[0]);return[...e]}function so(o){let e=o.indexOf("?");return new URLSearchParams(e>=0?o.slice(e+1):"")}function lo(o,e,r={}){let t=Array.isArray(o)?o:Yo(o);for(let a of t){let n=so(a),i=n.get("acao")??"";if(!(typeof e=="string"?i!==e:!e.test(i))&&Object.entries(r).every(([s,c])=>n.get(s)===c))return a}return null}function Zn(o,e){let r=[...o.doc.querySelectorAll("#infraMenu a[href], #main-menu a[href], .infraMenu a[href]")].map(i=>i.getAttribute("href")??"").join(`
`),t=Yo(r).filter(i=>so(i).get("acao")===e),n=(t.length?t:Yo(o.html).filter(i=>so(i).get("acao")===e)).sort((i,s)=>[...so(i).keys()].length-[...so(s).keys()].length)[0];if(!n)throw new L("SEI_ACAO_INDISPONIVEL",`O menu do SEI n\xE3o oferece "${e}" para este usu\xE1rio.`);return n}function Yn(o){let e=new Map;for(let r of o.matchAll(/Nos\[(\d+)\]\s*=\s*new\s+infraArvoreNo\(/g)){let[t]=zr(o,r.index+r[0].length);e.set(Number(r[1]),{indice:Number(r[1]),args:t,props:{}})}for(let r of o.matchAll(/Nos\[(\d+)\]\.(\w+)\s*=\s*(['"])/g)){let t=e.get(Number(r[1]));if(!t)continue;let[a]=ur(o,r.index+r[0].length-1);t.props[r[2]]=a}return[...e.values()].sort((r,t)=>r.indice-t.indice)}function Xn(o){let e=[];for(let r of o.matchAll(/new\s+infraArvoreAcao\(/g)){let[t]=zr(o,r.index+r[0].length);e.push({tipo:ho(t[0]),idPai:ho(t[2]),href:ho(t[3]),titulo:ho(t[5]),icone:ho(t[6]),extra:t[8]==null?void 0:ho(t[8])})}return e}function Kn(o,e){let r=o.find(i=>i.tipo==="NIVEL_ACESSO"&&i.idPai===e);if(!r)return{nivel:"publico"};let[t,...a]=r.titulo.split(`
`);return{nivel:/sigilos/i.test(t)||/sigiloso/.test(r.icone)?"sigiloso":"restrito",hipotese:a.join(" ").trim()||void 0}}function Jn(o){return[...new Set([...o.matchAll(/<img[^>]*\btitle="([^"]+)"/g)].map(e=>ho(e[1])))]}function oi(o){return[...new Set([...o.matchAll(/onclick=\\?"([A-Za-z_]\w*)\(/g)].map(e=>e[1]))]}var iu=/\s*\(\d{5,}\)\s*$/;function ei(o,e){return o.filter(r=>r.args[0]==="DOCUMENTO").map(r=>{let t=ho(r.args[1]),a=ho(r.args[5]),n=ho(r.args[7]),i=(r.props.src??"").replace(/&amp;/g,"&"),s=e.find(p=>p.tipo==="ASSINATURA"&&p.idPai===t),{nivel:c,hipotese:l}=Kn(e,t),u=(/documento_([a-z0-9]+)\.svg/.exec(n)?.[1]??"interno").replace("cancelado","interno");return{id:t,numero:ho(r.args[15])||(/\((\d{5,})\)\s*$/.exec(a)?.[1]??""),titulo:a.replace(iu,""),pasta:r.args[2]&&String(r.args[2]).startsWith("PASTA")?String(r.args[2]):null,externo:/documento_download_anexo/.test(i)||!/documento_interno|documento_cancelado|formulario|email/.test(n),formato:u,nivel:c,hipotese:l,assinado:!!s,assinaturas:s?s.titulo.split(`
`).slice(1).filter(Boolean):[],cancelado:/documento_cancelado/.test(n),unidadeGeradora:e.find(p=>p.tipo==="UNIDADE_GERADORA"&&p.idPai===t)?.extra,link:ho(r.args[3]).replace(/&amp;/g,"&"),src:i,acoes:Yo(r.props.acoes??""),botoes:Jn(r.props.acoes??""),funcoes:oi(r.props.acoes??"")}})}function Hr(o){return ei(Yn(o.html),Xn(o.html))}function xa(o){let e=o.html,r=Yn(e),t=Xn(e),a=r.find(c=>c.args[0]==="PROCESSO");if(!a)throw new L("SEI_VERSAO_NAO_SUPORTADA","A \xE1rvore do processo n\xE3o tem o n\xF3 do processo.");let n=ho(a.args[1]),i=Kn(t,n),s=ei(r,t);return{idProcedimento:n,protocolo:ho(a.args[5])||ho(a.args[15]),tipo:ho(a.args[6]),nivel:i.nivel,hipotese:i.hipotese,marcadores:t.filter(c=>c.tipo==="MARCADOR"&&c.idPai===n).map(c=>c.titulo.replace(/^Marcador\n/,"").replace(/\n/g," \u2014 ")),documentos:s,acoesProcesso:Yo(a.props.acoes??""),botoesProcesso:Jn(a.props.acoes??""),funcoesProcesso:oi(a.props.acoes??""),linkProcesso:ho(a.args[3]).replace(/&amp;/g,"&"),sinais:t.filter(c=>c.idPai===n),links:Yo(e),pagina:o}}async function ri(o,e,r){let t=await o.obter(e,r);if(!/acao=procedimento_visualizar/.test(t.url)){let a=t.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!a)throw new L("SEI_NAO_ENCONTRADO","N\xE3o foi poss\xEDvel abrir a \xE1rvore do processo.");t=await o.obter(a,r)}if(/infraArvoreNo\("PASTA"/.test(t.html)){let a=lo(t.html,"procedimento_visualizar")&&Yo(t.html).find(n=>/abrir_pastas=1/.test(n));a&&(t=await o.obter(a,r))}return xa(t)}function fo(o,e,r){if(r){let t=o.documentos.find(a=>a.id===r);return t?lo(t.acoes,e):null}return lo(o.acoesProcesso,e)??lo(o.links,e,{id_procedimento:o.idProcedimento})}function yo(o,e,r){let t=(e??"").trim(),a=(r??"").trim();return r===void 0||t===a?[]:[{campo:o,antes:t,depois:a}]}var Le={publico:"0",restrito:"1"},Te={0:"P\xFAblico",1:"Restrito",2:"Sigiloso"};async function re(o,e,r,t){let a=/controlador_ajax\.php\?acao_ajax=hipotese_legal_select[^'"]*/.exec(e.pagina.html)?.[0];return a?o.ajax(Co(a),[["primeiroItemValor","null"],["primeiroItemDescricao"," "],["valorItemSelecionado",""],["staNivelAcesso",r]],{sinal:t}):e.opcoes("selHipoteseLegal").filter(n=>n.valor!=="null").map(n=>({id:n.valor,texto:n.texto}))}function su(o){let e=new Set;return o.filter(r=>!e.has(r.id)&&e.add(r.id))}function Aa(o){return o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Ea(o,e){let t=new RegExp(`new\\s+infraAjaxAutoCompletar\\(\\s*['"]${Aa(e)}['"]\\s*,\\s*['"][\\w-]+['"]\\s*,\\s*['"]([^'"]+)['"]`).exec(o);return t?Co(t[1]):null}function ya(o,e){let t=new RegExp(`(\\w+)\\s*=\\s*new\\s+infraAjaxAutoCompletar\\(\\s*['"]${Aa(e)}['"]`).exec(o)?.[1];if(!t)return!1;let a=new RegExp(`\\b${Aa(t)}\\.prepararExecucao\\s*=\\s*function\\s*\\([^)]*\\)\\s*\\{([^}]*)\\}`).exec(o)?.[1];return!!a&&/encodeURIComponent\s*\(/.test(a)}async function Pa(o,e,r,t,a=!1){let n=a?encodeURIComponent(lr(r)):r,i=await o.ajax(e,[["palavras_pesquisa",n]],{sinal:t,utf8:!0});return su(i.map(s=>({...s,texto:Co(s.texto)})))}function ke(o,e){let r=e==="assunto"?"arrAssuntosNegados":"arrInteressadosNegados",t=e==="assunto"?"id_assunto":"id_contato",a=new RegExp(`${r}\\[\\d+\\]\\s*=\\s*\\{\\s*${t}\\s*:\\s*['"]([^'"]*)['"]\\s*,\\s*sigla_unidade\\s*:\\s*['"]([^'"]*)['"]`,"g"),n=new Map;for(let i of o.matchAll(a))n.set(i[1],i[2]);return n}async function Vr(o,e,r){let t=await o.localizar(e,r),a=await o.arvore(e,r),n=e.replace(/\D/g,""),i=a.documentos.find(s=>s.id===t.idDocumento)??a.documentos.find(s=>s.numero.replace(/\D/g,"")===n);if(!i)throw new L("SEI_NAO_ENCONTRADO",`O documento ${e} n\xE3o est\xE1 na \xE1rvore do processo ${a.protocolo}.`);return{arvore:a,documento:i}}async function cu(o,e,r,t){let a=[],n=e.valor("rdoNivelAcesso")??e.valor("hdnStaNivelAcessoLocal")??"",i=r.nivel?Le[r.nivel]:n;if(r.nivel&&(a.push(...yo("N\xEDvel de acesso",Te[n]??"",Te[i])),e.definir({rdoNivelAcesso:i,hdnStaNivelAcessoLocal:i})),i==="0")e.definir({selHipoteseLegal:"null",hdnIdHipoteseLegal:""});else if(r.hipotese!==void 0||r.nivel==="restrito"&&i!==n){if(!r.hipotese)throw new L("ARGUMENTO_INVALIDO","Documento restrito exige hip\xF3tese legal. Informe a hip\xF3tese.");let s=await re(o,e,i,t),c=Oe(s,r.hipotese,"Hip\xF3tese legal");a.push({campo:"Hip\xF3tese legal",antes:"",depois:c.texto}),e.definir({selHipoteseLegal:c.id,hdnIdHipoteseLegal:c.id})}return a}async function lu(o,e,r){let t=await Vr(o,e,{sinal:r});if(t.documento.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Documento sigiloso: o agente n\xE3o atua nele.");let a=t.documento.externo?"documento_alterar_recebido":"documento_alterar",n=lo(t.documento.acoes,a)??lo(t.documento.acoes,/^documento_alterar/);if(!n)throw new L("SEI_ACAO_INDISPONIVEL",`O documento ${t.documento.numero} n\xE3o pode ser alterado por voc\xEA (assinado por outra unidade, ou processo fechado).`);let i=await eo.abrir(o.http,n,"#frmDocumentoCadastro",{sinal:r});return{d:t,acao:a,form:i}}async function du(o,e,r){let t=fo(e,"documento_escolher_tipo");if(!t)throw new L("SEI_ACAO_INDISPONIVEL",`N\xE3o \xE9 poss\xEDvel incluir documento no processo ${e.protocolo} (fechado na unidade?).`);let a=await eo.abrir(o.http,t,"#frmDocumentoEscolherTipo",{sinal:r});if(a.tem("hdnFiltroSerie")&&a.valor("hdnFiltroSerie")!=="T"){let n=await a.definir({hdnFiltroSerie:"T"}).enviar({sinal:r});a=eo.de(n,"#frmDocumentoEscolherTipo",o.http)}return a}function uu(o){let e=new Map;for(let r of o.doc.querySelectorAll("[onclick*='escolher(']")){let t=/escolher\((-?\d+)\)/.exec(r.getAttribute("onclick")??"")?.[1];t&&!e.has(t)&&e.set(t,H(r))}for(let r of o.doc.querySelectorAll("a[href*='id_serie=']")){let t=so(r.getAttribute("href")??"").get("id_serie");t&&!e.has(t)&&e.set(t,H(r))}return[...e].filter(([,r])=>r).map(([r,t])=>({id:r,nome:t}))}async function pu(o,e,r,t,a=!1,n){if(e.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let i=await du(o,e,t),s=uu(i.pagina).filter(l=>l.id!=="-1");n?.(s);let c=s.map(l=>({id:l.id,texto:l.nome}));if(a){let l=c.find(u=>u.id===r);if(!l)throw new L("SEI_ACAO_INDISPONIVEL",`O tipo (id ${r}) n\xE3o est\xE1 dispon\xEDvel nesta unidade.`);return{escolha:i,tipo:l}}return{escolha:i,tipo:Oe(c,r,"Tipo de documento")}}async function mu(o,e,r,t,a,n,i){let s=await t.definir({hdnIdSerie:a.id}).enviar({sinal:i}),c=eo.de(s,"#frmDocumentoCadastro",o.http),l=c.pagina.doc.querySelector("#lblNumero"),u=l!==null&&!/infraLabelOpcional/.test(l.getAttribute("class")??"");if(c.definir({txtDescricao:(n.descricao??"").slice(0,250),txtNumero:n.numero??(u?n.numeroSeExigido:void 0)??c.valor("txtNumero")??"",txtNomeArvore:n.nomeArvore??c.valor("txtNomeArvore")??"",rdoTextoInicial:"N"}),n.documentoModelo&&c.definir({rdoTextoInicial:"D",txtProtocoloDocumentoTextoBase:n.documentoModelo}),n.textoPadraoId){let b=n.textoPadraoId;if(c.pagina.doc.querySelector("#frmDocumentoCadastro select[name='selTextoPadrao'], #frmDocumentoCadastro select#selTextoPadrao")&&!c.opcoes("selTextoPadrao").some(E=>E.valor===b&&E.valor!=="null"))throw new L("SEI_ACAO_INDISPONIVEL",`O texto padr\xE3o (id ${b}) n\xE3o est\xE1 dispon\xEDvel nesta unidade.`);c.definir({rdoTextoInicial:"T",selTextoPadrao:b,hdnIdTextoPadrao:b})}else if(n.textoPadrao){let b=c.opcoes("selTextoPadrao").filter(E=>E.valor!=="null").map(E=>({id:E.valor,texto:E.texto})),g=Oe(b,n.textoPadrao,"Texto padr\xE3o");c.definir({rdoTextoInicial:"T",selTextoPadrao:g.id,hdnIdTextoPadrao:g.id})}n.interessados?.length?c.definirLupa("selInteressados",n.interessados):n.interessados&&c.itensLupa("selInteressados").length&&c.definirLupa("selInteressados",[]),n.assuntos?.length&&c.definirLupa("selAssuntos",n.assuntos),n.observacao&&c.definir({txaObservacoes:n.observacao.slice(0,1e3)}),await cu(o,c,{nivel:n.nivel??"publico",hipotese:n.hipotese},i),c.definir({hdnFlagDocumentoCadastro:"2"}),n.acompanharCadastro?.({fase:"enviando"});let p=await c.enviar({sinal:i,operacao:`a cria\xE7\xE3o do documento em ${r.protocolo}`,sucesso:b=>/acao_origem=documento_(?:gerar|cadastrar)/.test(b.url)||/editor_montar/.test(b.html)}),m=so(p.url).get("id_documento")??/id_documento=(\d+)/.exec(p.html)?.[1]??"";n.acompanharCadastro?.({fase:"enviado",idDocumento:m,idProcedimento:r.idProcedimento}),o.invalidar(r.idProcedimento);let h=(await o.arvore(e,{forcar:!0,sinal:i})).documentos.find(b=>b.id===m);return{idDocumento:m,numero:h?.numero??"",titulo:h?.titulo??""}}function fu(o){return o.replace(/(?:\s*[-\u2013]\s*)?\bminuta\b/gi,"").replace(/\s{2,}/g," ").replace(/^[-\u2013\s]+/,"").trim()}var gu=o=>o&&!/^\d+$/.test(o.trim())?o:void 0;async function vu(o,e,r,t){let a=await Vr(o,e,{sinal:t});if(a.documento.nivel==="sigiloso"||a.arvore.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Documento sigiloso: o agente n\xE3o atua nele.");if(a.documento.externo)throw new L("SEI_ACAO_INDISPONIVEL",`O documento ${a.documento.numero} \xE9 externo (anexo): s\xF3 documento gerado no SEI pode ser ${r}.`);return a}async function hu(o,e,r){let{d:t,form:a}=await lu(o,e,r),n=t.documento,i=a.pagina.doc.querySelector("input[name=rdoNivelAcesso][checked]")?.getAttribute("value")??a.valor("hdnStaNivelAcessoLocal")??"0";if(i==="2"||t.arvore.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Documento sigiloso: o agente n\xE3o atua nele.");let s=i==="1"?"restrito":"publico",c=s==="restrito"?(a.valor("hdnIdHipoteseLegal")||a.opcoes("selHipoteseLegal").find(u=>u.selecionada&&u.valor!=="null")?.valor)??void 0:void 0,l=a.valor("hdnIdSerie")??"";if(!l)throw new L("SEI_VERSAO_NAO_SUPORTADA",`A tela do documento ${n.numero} n\xE3o informa o tipo (hdnIdSerie).`);return{d:t,form:a,nivel:s,hipotese:c,idSerie:l}}function bu(o,e,r){let{form:t}=o,a=n=>r?fu(n):n;return{tipo:e.id,descricao:a(t.valor("txtDescricao")??""),numero:gu(t.valor("txtNumero")),nomeArvore:t.valor("txtNomeArvore")?a(t.valor("txtNomeArvore")??""):void 0,documentoModelo:o.d.documento.numero,interessados:t.itensLupa("selInteressados"),assuntos:t.itensLupa("selAssuntos"),observacao:t.valor("txaObservacoes")??"",nivel:o.nivel,hipotese:o.hipotese}}async function ti(o,e,r,t={}){await vu(o,e,"duplicado",r.sinal);let a=await hu(o,e,r.sinal),{d:n}=a,i=n.documento,{escolha:s,tipo:c}=await pu(o,n.arvore,a.idSerie,r.sinal,!0),l={alvo:i.numero,mudancas:[{campo:"Documento",antes:"",depois:`${c.texto} (c\xF3pia de ${i.numero})`}],aplicado:!1,resumo:""};if(!r.aplicar)return{...l,resumo:`Vai duplicar ${i.titulo} (${i.numero}) no processo ${n.arvore.protocolo}.`};let{idDocumento:u,numero:p,titulo:m}=await mu(o,e,n.arvore,s,c,bu(a,c,t.semMinuta),r.sinal);return{...l,aplicado:!0,resumo:`Documento ${i.numero} duplicado: ${m||c.texto} ${p?`(${p}) `:""}no processo ${n.arvore.protocolo}.`,dados:{idDocumento:u,numero:p}}}var xu={assinatura:"bloco_assinatura_listar",interno:"bloco_interno_listar"},Au=o=>o.split(/[\n;/]|\s{2,}/).map(e=>e.trim()).filter(Boolean);function Eu(o){let e={};return[...([...o?.querySelectorAll("tr")??[]].find(t=>t.querySelector("th"))??o?.querySelector("tr"))?.querySelectorAll("th, td")??[]].forEach((t,a)=>{let n=Eo(H(t)).replace(/[^a-z0-9 ]/g,"").trim();n&&(e[n]=a)}),e}function Fr(o,e){let r=o.doc.querySelector("#tblBlocos"),t=Eu(r),a=[];for(let n of r?.querySelectorAll("tr")??[]){let s=n.querySelector("input[type=checkbox]")?.getAttribute("value")??"";if(!s)continue;let c=[...n.querySelectorAll("td")],l=p=>t[p]===void 0?"":H(c[t[p]]).replace(/\s+/g," ").trim(),u=[...n.querySelectorAll("a")].map(p=>p.getAttribute("href")??"").find(p=>p.includes("rel_bloco_protocolo_listar"));a.push({numero:s,tipo:e,estado:l("estado"),descricao:l("descricao"),geradora:l("geradora"),disponibilizado:Au(l("disponibilizacao")),grupo:l("grupo"),atribuido:l("atribuicao"),link:(u??"").replace(/&amp;/g,"&")})}return a}var Br=["chkSinEstadoGerado","chkSinEstadoDisponibilizado","chkSinEstadoRecebido","chkSinEstadoRetornado","chkSinEstadoConcluido"];async function ai(o,e,r){let t=await o.http.obter(o.linkMenu(xu[e]),{sinal:r,aceitarValidacao:!0});return{pagina:t,blocos:Fr(t,e)}}async function yu(o,e,r){let t=await ai(o,e,r),a=Br.filter(c=>t.pagina.doc.querySelector(`#${c}`)?.hasAttribute("checked"));if(!Br.filter(c=>!a.includes(c)&&t.pagina.doc.querySelector(`#${c}`)).length)return{...t,restaurar:async()=>{}};let i=c=>eo.de(t.pagina,"#frmBlocoLista",o.http).definir({...Object.fromEntries(Br.map(l=>[l,c.includes(l)?"on":null])),hdnInfraItemId:"",hdnInfraItensSelecionados:""}),s=await i(Br).enviar({sinal:r,botao:"sbmPesquisar",aceitarValidacao:!0});return{pagina:s,blocos:Fr(s,e),restaurar:async()=>{await i(a).enviar({sinal:r,botao:"sbmPesquisar",aceitarValidacao:!0})}}}async function ni(o,e="assinatura",r={}){let t;if(r.concluidos){let n=await yu(o,e,r.sinal);t=n.blocos,await n.restaurar()}else t=(await ai(o,e,r.sinal)).blocos;if(!r.filtro)return t;let a=r.filtro.toLowerCase();return t.filter(n=>[n.numero,n.descricao,n.estado,n.grupo].join(" ").toLowerCase().includes(a))}var Ur=(o,e)=>`processo-blocos/${o}|${e}`;async function ii(o,e){try{let r=(await o.obter(e))[e];return r&&typeof r=="object"?r:{}}catch{return{}}}function si(o,e){let r={...o};for(let t of e)r[t.numero]=t.descricao||r[t.numero]||"";return r}async function ci(o,e,r){if(r.length)try{await o.gravar({[e]:si(await ii(o,e),r)})}catch{}}async function li(o,e,r){let t=Fr(o,"interno");return await ci(e,r,t),t.length}function di(o){let e=async()=>o.area?ii(o.area,o.chave):{};return{ler:e,async consultar(){let r=await o.listar();return o.area&&await ci(o.area,o.chave,r),si(await e(),r)}}}var ui="data-seipro-processo-paineis",pi="data-seipro-processo-menu",mi="data-seipro-processo-capa",fi="data-seipro-processo-gantt",Da="data-seipro-processo-titulo",gi="data-seipro-processo-aviso",vi="naoassinados",Gr="spro-processo-gantt-abrir",jr="spro-processo-capa-pedir",Wr="spro-processo-capa-calcular",Qr="spro-processo-capa-cancelar",Zr="data-spro-capa-coleta",Yr="spro-processo-capa-contar",Xr="spro-processo-capa-contar-parar",pr="data-spro-capa-contagem",Kr="spro-processo-capa-editar-",hi=["especificacao","tipo","nivel","assuntos","interessados","observacoes","marcador"],Jr="data-spro-capa-editar-alvo",ot=o=>`processo/pasta-tamanho/${o}`;var bi="filtroarvore";var et="processo/",wa=(o,e)=>`${et}${o}/${e}`,Sa=o=>{let e=o.indexOf("|");return e>0&&e<o.length-1},Ia="processo-historico/",Ma=(o,e)=>`${Ia}${o}/${e}`;var Ca="spro-processo-personalizar-abrir",xi="data-spro-pers-ack";function d(o,e={},...r){let t=document.createElement(o);for(let[a,n]of Object.entries(e))n===void 0||n===!1||(typeof n=="function"?t.addEventListener(a.replace(/^on/,""),n):n===!0?t.setAttribute(a,""):a==="class"?t.className=n:a==="value"&&o==="textarea"?t.value=n:t.setAttribute(a,n));for(let a of r)a!=null&&a!==!1&&t.append(a);return t}var Go={fill:"currentColor",stroke:"none"},Ai="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",Ei={estrela:[["path",{d:Ai}]],estrelaCheia:[["path",{d:Ai,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...Go}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...Go}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...Go}],["circle",{cx:"12",cy:"12",r:"1.4",...Go}],["circle",{cx:"19",cy:"12",r:"1.4",...Go}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...Go}],["circle",{cx:"15",cy:"6",r:"1.3",...Go}],["circle",{cx:"9",cy:"12",r:"1.3",...Go}],["circle",{cx:"15",cy:"12",r:"1.3",...Go}],["circle",{cx:"9",cy:"18",r:"1.3",...Go}],["circle",{cx:"15",cy:"18",r:"1.3",...Go}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},_v=Object.keys(Ei);function W(o,e=18,r=document){let t="http://www.w3.org/2000/svg",a=r.createElementNS(t,"svg"),n={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,s]of Object.entries(n))a.setAttribute(i,s);for(let[i,s]of Ei[o]){let c=r.createElementNS(t,i);for(let[l,u]of Object.entries(s))c.setAttribute(l,u);a.append(c)}return a}function Pu(o){return o===void 0?[]:"rotulo"in o?[o]:[...o]}function yi(o){let e=[...o.querySelectorAll("dialog[open]")],r=!0;return e.filter(n=>{try{return n.matches(":modal")}catch{return r=!1,!1}}).at(-1)??(r?void 0:e.at(-1))??o.body??o.documentElement}function Pi(o,e,r,t,a){let n=o.body??o.documentElement;for(let p of[n,...o.querySelectorAll("dialog")])for(let m of[...p.children])m.classList.contains("spro-aviso")&&m.remove();let i=d("div",{class:"spro-aviso",role:"status"},W("check",16),d("span",{},e),...Pu(r).map(p=>d("button",{type:"button",onclick:()=>{i.remove(),p.fazer()}},p.rotulo)));i.setAttribute("popover","manual");let s=()=>{try{i.showPopover?.()}catch{}},c=Date.now()+t,l=()=>{let p=yi(o);p.append(i),s(),p.localName==="dialog"&&p.addEventListener("close",()=>{if(!(!u||!p.contains(i))){if(a&&yi(o).localName!=="dialog"&&a(e,r,Math.max(0,c-Date.now()))){u=!1,i.remove();return}l()}},{once:!0})},u=!0;return l(),setTimeout(()=>{u=!1,i.remove()},t),i}async function Oa(o,e){try{return await o.defaultView?.navigator.clipboard.writeText(e),!0}catch{let r=o.createElement("textarea");r.value=e,r.setAttribute("readonly",""),r.style.position="fixed",r.style.opacity="0",o.body.append(r),r.select();let t=!1;try{t=o.execCommand("copy")}catch{t=!1}return r.remove(),t}}function uo(o,e,r=4e3){try{Pi(o.topo,e,void 0,r)}catch{}}async function Di(o,e){let r=await Oa(o.doc,e);uo(o,r?"Copiado.":"N\xE3o foi poss\xEDvel copiar.",1800)}var wi={publico:"olho",restrito:"cadeado",sigiloso:"cadeado"},Si={publico:"P\xFAblico",restrito:"Restrito",sigiloso:"Sigiloso"};function ko(o){if(o&&typeof o=="object"){let e=o,r=typeof e.message=="string"&&e.message?e.message:"N\xE3o foi poss\xEDvel concluir.",t=typeof e.detalhe=="string"&&e.detalhe&&e.codigo==="SEI_VALIDACAO"?` ${e.detalhe}`:"";return`${r}${t}`.trim()}return typeof o=="string"&&o?o:"N\xE3o foi poss\xEDvel concluir."}function te(o){let e=o&&typeof o=="object"?o.codigo:void 0;return e==="SEI_SESSAO_EXPIRADA"?"Sua sess\xE3o do SEI expirou. Entre de novo e atualize a p\xE1gina.":e==="SEI_VERSAO_NAO_SUPORTADA"||e==="SEI_RESPOSTA_INESPERADA"?"O SEI respondeu uma tela inesperada (a sess\xE3o pode ter expirado).":e==="SEI_REDE"?"Sem conex\xE3o com o SEI.":ko(o)}function Po(o){return o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim()}var Ii=new Set;var Du=null;function wu(o){let e=o.closest?.("dialog[open]");if(e)return e;let r=o.getRootNode?.(),t=o.ownerDocument;return r&&r!==t&&r.host?r:t.body??t.documentElement}function Mi(o,e){let r=o;try{r?.CustomEvent&&r.dispatchEvent(new r.CustomEvent("spro-popover",{detail:{fundo:e}}))}catch{}}function rt(o,e,r){let t=o.ownerDocument,a=t.defaultView;wu(o).append(e);let n=!0,i=()=>{if(!n)return;let m=o.getBoundingClientRect?.();if(!m)return;let f=a?.innerHeight??0,h=a?.innerWidth??0,b=Math.min(r.largura??Math.max(m.width,r.larguraMinima??0),Math.max(180,h-16)),g=r.alinharDireita?m.right-b:m.left,E=Math.max(8,Math.min(g,h-b-8)),x=r.alturaMaxima??360,C=r.distancia??4;e.style.maxHeight="none";let O=Math.min(e.scrollHeight||x,x),S=f-m.bottom-8,I=m.top-8,z=Du?.()??!1,Q=!z&&S<Math.min(O,200)&&I>S;e.style.left=`${E}px`,e.style.width=`${b}px`,e.style.maxHeight=`${z?x:Math.max(140,Math.min(x,Q?I:S>140?S:x))}px`,e.classList.toggle("spro-flutuante-cima",Q),Q?(e.style.top="",e.style.bottom=`${f-m.top+C}px`):(e.style.bottom="",e.style.top=`${m.bottom+C}px`),Mi(a,Q?0:Math.ceil(m.bottom+C+O+12))},s=m=>{let f=m.composedPath?.()??[],h=m.target,b=g=>f.includes(g)||!!h&&!!g.contains?.(h);b(e)||b(o)||r.aoFechar()},c=()=>{o.isConnected?i():r.aoFechar()},l=m=>{m.target instanceof Node&&e.contains(m.target)||c()},u=()=>r.aoFechar();t.addEventListener("pointerdown",s,!0),a?.addEventListener("scroll",l,!0),a?.addEventListener("resize",c),a?.addEventListener("blur",u);let p={ancora:o,fechar:()=>r.aoFechar()};return Ii.add(p),i(),{posicionar:i,fechar(){n&&(n=!1,Ii.delete(p),t.removeEventListener("pointerdown",s,!0),a?.removeEventListener("scroll",l,!0),a?.removeEventListener("resize",c),a?.removeEventListener("blur",u),e.remove(),Mi(a,0))}}}function Ci(o,e){let r=Po(e);if(!r)return[...o];let t=r.split(" "),a=[];return o.forEach((n,i)=>{let s=Po(n.rotulo),c=Po(n.complemento??""),l=`${s} ${c} ${Po(n.descricao??"")}`;if(!t.every(p=>l.includes(p)))return;let u=s.startsWith(r)?0:`${s} ${c}`.split(" ").some(p=>p.startsWith(t[0]))?1:2;a.push({o:n,nota:u,i})}),a.sort((n,i)=>n.nota-i.nota||n.i-i.i).map(n=>n.o)}function Oi(o,e){let r=o.normalize("NFC"),t=Po(e).split(" ").filter(Boolean);if(!t.length)return[{texto:r,marcado:!1}];let a=[...r],n="",i=[];a.forEach((l,u)=>{let p=l.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();for(let m of p)n+=m,i.push(u)});let s=new Array(a.length).fill(!1);for(let l of t){let u=n.indexOf(l);if(!(u<0))for(let p=u;p<u+l.length;p++)s[i[p]]=!0}let c=[];return a.forEach((l,u)=>{let p=c[c.length-1];p&&p.marcado===s[u]?p.texto+=l:c.push({texto:l,marcado:s[u]})}),c}var Su=0;function Li(o){let e=`spro-combo-${++Su}`,r=()=>typeof o.opcoes=="function"?o.opcoes():o.opcoes,t=new Map,a=A=>r().find($=>$.valor===A)??t.get(A),n=[...o.valor??[]],i=null,s="",c=0,l=[],u=null,p=o.vazio??"Escolher\u2026",m={tipo:"pronto"},f=0,h=d("button",{type:"button",class:`spro-combo${o.classe?` ${o.classe}`:""}`,role:"combobox","aria-haspopup":"listbox","aria-expanded":"false","aria-label":o.rotulo,title:o.rotulo}),b=()=>o.aoMudar?.([...n]);function g(){let A=[];o.icone&&A.push(W(o.icone,15));let $=n.map(V=>a(V)).filter(V=>!!V),R=d("span",{class:"spro-combo-texto"});if(!$.length)R.classList.add("spro-combo-vazio"),R.append(p);else{let V=$[0];V.marca&&R.append(V.marca()),V.cor&&R.append(d("span",{class:"spro-combo-cor",style:`background:${V.cor}`})),R.append(d("span",{class:"spro-combo-rotulo"},V.rotulo)),V.complemento&&R.append(d("span",{class:"spro-combo-compl"},V.complemento)),$.length>1&&R.append(d("span",{class:"spro-combo-mais"},`+${$.length-1}`))}A.push(R,W("chevron",14)),h.setAttribute("aria-busy",m.tipo==="carregando"?"true":"false"),h.classList.toggle("spro-combo-erro",m.tipo==="erro"),h.classList.toggle("spro-combo-ativo",o.multiplo===!0&&$.length>0),h.replaceChildren(...A)}let E=()=>o.busca??(r().length>7||!!o.multiplo||!!o.criar);function x(A){if(o.multiplo){n=n.includes(A.valor)?n.filter(R=>R!==A.valor):[...n,A.valor],b(),g(),I();return}let $=n.length!==1||n[0]!==A.valor;n=[A.valor],g(),Y(!0),$&&b()}async function C(){if(!o.criar)return;let A=s.trim();if(!A)return;let $=await o.criar(A);if($){if(t.set($.valor,$),s="",i){let R=i.querySelector(".spro-combo-busca");R&&(R.value="")}o.multiplo&&n.includes($.valor)?I():x($)}}function O(A,$){let R=n.includes(A.valor),V=d("span",{class:"spro-combo-op-rotulo"});for(let B of Oi(A.rotulo,s))V.append(B.marcado?d("mark",{},B.texto):B.texto);let J=A.complemento?d("span",{class:"spro-combo-op-compl"}):null;if(J&&A.complemento)for(let B of Oi(A.complemento,s))J.append(B.marcado?d("mark",{},B.texto):B.texto);let X=d("li",{role:"option",id:`${e}-op-${$}`,class:`spro-combo-op${$===c?" spro-combo-op-ativa":""}`,"data-valor":A.valor,"aria-selected":R?"true":"false"},o.multiplo?d("span",{class:"spro-combo-caixa","aria-hidden":"true"},R?W("check",12):null):null,A.marca?A.marca():null,A.cor?d("span",{class:"spro-combo-cor",style:`background:${A.cor}`}):null,A.icone?W(A.icone,15):null,d("span",{class:"spro-combo-op-textos"},J?d("span",{class:"spro-combo-op-linha"},V,J):V,A.descricao?d("span",{class:"spro-combo-op-desc"},A.descricao):null),A.contagem!==void 0?d("span",{class:"spro-combo-conta"},String(A.contagem)):null,!o.multiplo&&R?d("span",{class:"spro-combo-marca"},W("check",14)):null);return X.addEventListener("pointerdown",B=>B.preventDefault()),X.addEventListener("click",()=>{c=$,x(A)}),X.addEventListener("pointermove",()=>{c!==$&&(c=$,S())}),X}function S(){if(!i)return;let A=[...i.querySelectorAll('[role="option"]')];A.forEach((J,X)=>{J.classList.toggle("spro-combo-op-ativa",X===c)});let $=A[c],V=i.querySelector(".spro-combo-busca")??i.querySelector('[role="listbox"]');$?(V?.setAttribute("aria-activedescendant",$.id),$.scrollIntoView?.({block:"nearest"})):V?.removeAttribute("aria-activedescendant")}function I(){if(!i)return;let A=Ci(r(),s);f=A.length,l=o.limite!==void 0&&A.length>o.limite?A.slice(0,o.limite):A,m.tipo!=="pronto"&&(l=[]),c>=l.length&&(c=Math.max(0,l.length-1));let $=i.querySelector('[role="listbox"]');$.setAttribute("aria-busy",m.tipo==="carregando"?"true":"false");let R=i.querySelector(".spro-combo-extras");if(R.replaceChildren(),m.tipo==="carregando")$.replaceChildren(...[62,84,48,74].map(B=>d("li",{role:"presentation",class:"spro-combo-esqueleto","aria-hidden":"true"},d("span",{style:`width:${B}%`})))),R.append(d("p",{class:"spro-combo-nada",role:"status"},"Carregando\u2026"));else if(m.tipo==="erro"){$.replaceChildren();let B=m.tentar;if(R.append(d("p",{class:"spro-combo-nada spro-combo-falha",role:"alert"},m.mensagem)),B){let P=d("button",{type:"button",class:"spro-combo-criar spro-combo-de-novo"},W("atualizar",14),d("span",{},"Tentar de novo"));P.addEventListener("pointerdown",D=>D.preventDefault()),P.addEventListener("click",B),R.append(P)}}else{$.replaceChildren(...l.map(O));let B=s.trim();l.length||R.append(d("p",{class:"spro-combo-nada"},B?"Nada encontrado.":"Nenhuma op\xE7\xE3o."));let P=l.length?o.resumo?.(l.length,f,r().length):void 0;P&&R.append(d("p",{class:"spro-combo-resumo",role:"status"},P)),l.length<f&&R.append(d("p",{class:"spro-combo-resumo",role:"status"},`Mostrando ${l.length} de ${f}. Digite para refinar.`))}let V=s.trim(),J=r().some(B=>Po(B.rotulo)===Po(V));if(o.criar&&V&&!J&&m.tipo==="pronto"){let B=d("button",{type:"button",class:"spro-combo-criar"},W("mais",14),d("span",{},o.rotuloCriar?o.rotuloCriar(V):`Criar \u201C${V}\u201D`));B.addEventListener("pointerdown",P=>P.preventDefault()),B.addEventListener("click",()=>void C()),R.append(B)}let X=i.querySelector(".spro-combo-rodape");if(X){let B=l.filter(q=>!n.includes(q.valor)),P=d("button",{type:"button",class:"spro-combo-acao",disabled:!V||!B.length},`Marcar os filtrados${V&&B.length?` (${B.length})`:""}`);P.addEventListener("click",()=>{n=[...n,...B.map(q=>q.valor)],b(),g(),I()});let D=d("button",{type:"button",class:"spro-combo-acao spro-combo-limpar",disabled:!n.length},"Limpar");D.addEventListener("click",()=>{n=[],b(),g(),I()}),X.replaceChildren(d("span",{class:"spro-combo-total"},n.length?`${n.length} marcado${n.length>1?"s":""}`:""),P,D)}S()}let z=()=>u?.posicionar();function Q(A){let $=l.length,R=A.target,V=i?[...i.querySelectorAll(".spro-combo-rodape button:not(:disabled), .spro-combo-de-novo")]:[],J=!!R?.closest?.(".spro-combo-rodape, .spro-combo-criar");if(A.key==="Tab"){let B=V.indexOf(R);if(!A.shiftKey&&B<V.length-1)V[B+1]?.focus();else if(A.shiftKey&&B>=0)B>0?V[B-1]?.focus():(i?.querySelector(".spro-combo-busca")??i?.querySelector('[role="listbox"]'))?.focus();else{Y(!0);return}A.preventDefault(),A.stopPropagation();return}if(J&&A.key!=="Escape")return;let X=!i?.querySelector(".spro-combo-busca");if(X&&A.key===" "){let B=l[c];B&&x(B),A.preventDefault(),A.stopPropagation();return}if(X&&A.key.length===1&&!A.ctrlKey&&!A.metaKey&&!A.altKey){let B=Po(A.key),D=[...l.keys()].map(q=>(c+1+q)%Math.max(1,$)).find(q=>Po(l[q]?.rotulo??"").startsWith(B));D!==void 0&&(c=D,S()),A.preventDefault(),A.stopPropagation();return}switch(A.key){case"ArrowDown":c=$?(c+1)%$:0,S();break;case"ArrowUp":c=$?(c-1+$)%$:0,S();break;case"Home":if(A.target?.classList?.contains("spro-combo-busca")&&s)return;c=0,S();break;case"End":if(A.target?.classList?.contains("spro-combo-busca")&&s)return;c=Math.max(0,$-1),S();break;case"Enter":{let B=l[c];B?x(B):C();break}case"Escape":Y(!0);break;case"Backspace":if(!o.multiplo||s||!n.length)return;n=n.slice(0,-1),b(),g(),I();break;default:return}A.preventDefault(),A.stopPropagation()}function Z(A=""){if(i)return;s=A,c=A?0:(()=>{let J=Ci(r(),s).findIndex(X=>X.valor===n[n.length-1]);return J<0?0:J})();let R=E()?d("input",{type:"text",class:"spro-combo-busca",placeholder:o.dicaBusca??(o.criar?"Buscar ou criar\u2026":"Buscar\u2026"),"aria-label":`Filtrar ${o.rotulo.toLowerCase()}`,"aria-controls":`${e}-lista`,"aria-autocomplete":"list",autocomplete:"off",spellcheck:"false",value:A}):null;if(R&&(R.value=A,R.addEventListener("input",()=>{s=R.value,c=0,I(),z()})),i=d("div",{class:`spro-combo-pop${o.multiplo?" spro-combo-pop-multi":""}`},R?d("div",{class:"spro-combo-cabeca"},W("busca",15),R):null,d("ul",{role:"listbox",id:`${e}-lista`,class:"spro-combo-lista",tabindex:R?void 0:"-1","aria-label":o.rotulo,"aria-multiselectable":o.multiplo?"true":void 0}),d("div",{class:"spro-combo-extras"}),o.multiplo?d("div",{class:"spro-combo-rodape"}):null),i.addEventListener("keydown",Q),u=rt(h,i,{larguraMinima:o.larguraLista??220,alturaMaxima:360,aoFechar:()=>Y(!1)}),h.setAttribute("aria-expanded","true"),h.setAttribute("aria-controls",`${e}-lista`),h.classList.add("spro-combo-aberto"),I(),z(),!i)return;(R??i.querySelector('[role="listbox"]'))?.focus?.({preventScroll:!0}),R&&A&&R.setSelectionRange?.(A.length,A.length)}function Y(A=!1){i&&(u?.fechar(),u=null,i=null,s="",h.setAttribute("aria-expanded","false"),h.removeAttribute("aria-controls"),h.classList.remove("spro-combo-aberto"),A&&h.focus?.({preventScroll:!0}))}return h.addEventListener("click",()=>i?Y(!0):Z()),h.addEventListener("keydown",A=>{i||(A.key==="ArrowDown"||A.key==="ArrowUp"?(A.preventDefault(),Z()):A.key.length===1&&A.key!==" "&&!A.ctrlKey&&!A.metaKey&&!A.altKey&&E()&&(A.preventDefault(),Z(A.key)))}),g(),{el:h,valor:()=>[...n],definir(A,$=!1){n=[...A],g(),I(),$&&b()},atualizar(){g(),I()},definirVazio(A){p=A,g()},definirEstado(A){m=A,g(),I(),z()},abrir:Z,fechar:()=>Y(!1)}}function ki(o){let e=o.documentElement?.getAttribute("data-spro-tema");return e==="claro"||e==="escuro"?e:null}function La(o){let e=o.defaultView;for(let r of[".infraCorBarraSistema","#divInfraBarraSistema","#divInfraBarraSistemaE"]){let t=o.querySelector(r);if(t)try{let a=Mu(e?.getComputedStyle?.(t).backgroundColor??"");if(a)return a}catch{}}}function Iu(o){let e=/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(o);if(!e)return"#1f2328";let[r,t,a]=[e[1],e[2],e[3]].map(n=>Number.parseInt(n??"0",16));return(r*299+t*587+a*114)/1e3>140?"#1f2328":"#ffffff"}function Mu(o){let e=o.trim().toLowerCase(),r=null,t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/.exec(e);t&&(r=[t[1],t[2],t[3]].map(p=>Number.parseInt(p??"0",16)));let a=/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+%?))?\s*\)$/.exec(e);if(a){if((a[4]===void 0?1:a[4].endsWith("%")?Number.parseFloat(a[4])/100:Number.parseFloat(a[4]))<.9)return null;r=[a[1],a[2],a[3]].map(m=>Number(m))}if(!r||r.some(p=>!Number.isFinite(p)||p<0||p>255))return null;let[n,i,s]=r,c=Math.max(n,i,s),l=Math.min(n,i,s);if(c===0||(c-l)/c<.25)return null;let u=[n,i,s];for(let p=0;p<12&&Iu(Ti(u))!=="#ffffff";p++)u=u.map(m=>Math.round(m*.88));return Ti(u)}function Ti(o){return`#${o.map(e=>e.toString(16).padStart(2,"0")).join("")}`}var Ni="spro-processo-estilo",Ta="";function _i(o){Ta=o}function Do(o){if(!Ta||o.getElementById(Ni))return;let e=o.createElement("style");e.id=Ni,e.textContent=Ta,(o.head??o.documentElement).append(e)}function wo(o){let e=ki(o);return e?e==="escuro":o.body?.classList.contains("dark-mode")??!1}function Xo(o,e){let r=o.defaultView?.MutationObserver??globalThis.MutationObserver;if(typeof r!="function")return()=>{};let t=new r(e);return o.documentElement&&t.observe(o.documentElement,{attributes:!0,attributeFilter:["data-spro-tema"]}),o.body&&t.observe(o.body,{attributes:!0,attributeFilter:["class"]}),()=>t.disconnect()}function ao(o,e){Do(o.topo);let r=d("dialog",{class:"spro-dialogo spro-p-dialogo","aria-label":e.titulo});wo(o.doc)&&r.setAttribute("data-tema","escuro"),r.style.width=`min(${e.largura??480}px, calc(100vw - 24px))`;let t=!1,a=d("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar (Esc)"},W("fechar",16)),n=d("div",{class:"spro-p-erro",role:"alert",hidden:!0}),i=d("div",{class:"spro-dialogo-corpo"},n,...e.conteudo);r.append(d("header",{},d("span",{class:"spro-dialogo-icone","aria-hidden":"true"},W(e.icone,18)),d("h2",{},e.titulo),a),i);let s=()=>{!t&&r.open&&r.close()};return a.addEventListener("click",s),r.addEventListener("cancel",c=>{t&&c.preventDefault()}),r.addEventListener("close",()=>{r.remove(),e.aoFechar?.()}),o.topo.body.append(r),r.showModal(),r.querySelector(".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=checkbox]), textarea, select, button[role=combobox])")?.focus({preventScroll:!0}),{el:r,corpo:i,fechar:s,erro(c){n.textContent=c,n.hidden=!c},async gravar(c,l=[]){this.erro(""),t=!0,a.disabled=!0;for(let u of l)u.disabled=!0;r.setAttribute("aria-busy","true");try{let u=await c();return t=!1,r.close(),u&&uo(o,u.aplicado?u.resumo:u.resumo||"Nada a alterar."),!0}catch(u){t=!1,a.disabled=!1;for(let p of l)p.disabled=!1;return r.removeAttribute("aria-busy"),this.erro(ko(u)),!1}}}}function tt(o,...e){o.replaceChildren(...e.filter(r=>r!=null&&r!==!1))}function No(o,e,r){return d("label",{class:"spro-p-campo"},d("span",{class:"spro-p-campo-rotulo"},o),e,r?d("span",{class:"spro-p-campo-dica"},r):null)}function So(...o){return d("div",{class:"spro-dialogo-rodape"},...o)}function Oo(o,e){return d("button",{type:"button",class:"spro-botao primario",onclick:e},o)}function le(o,e,r){let t=d("input",{type:"checkbox",class:"spro-p-interruptor"});return t.checked=e,t.addEventListener("change",()=>r(t.checked)),{el:d("label",{class:"spro-p-opcao"},t,d("span",{},o)),input:t}}function ae(o){let e=o.opcoes??[],r=typeof o.valor=="string"?o.valor:"",t=()=>r||e.some(l=>l.valor==="")?[r]:[],a=Li({rotulo:o.rotulo,opcoes:()=>e,valor:t(),vazio:o.carregar&&!o.adiar?"Carregando\u2026":o.vazio,busca:o.busca??!0,...o.limite!==void 0?{limite:o.limite}:{},...o.resumo?{resumo:o.resumo}:{},...o.dicaBusca?{dicaBusca:o.dicaBusca}:{},classe:"spro-p-combo",larguraLista:260,aoMudar:l=>{r=l[0]??"",o.aoMudar?.(r)}}),n=o.carregar,i=null,s=()=>(i||(i=c()),i);async function c(){if(n){a.definirVazio("Carregando\u2026"),a.definirEstado({tipo:"carregando"});try{e=await n(),typeof o.valor=="function"&&(r=o.valor(e)??r),a.definir(t()),a.definirVazio(o.vazio),a.definirEstado({tipo:"pronto"})}catch(l){a.definirVazio("N\xE3o foi poss\xEDvel carregar"),a.definirEstado({tipo:"erro",mensagem:ko(l),tentar:()=>void c()})}}}return{el:a.el,combo:a,valor:()=>r,definir(l){r=l,a.definir(t())},opcoes:()=>e,pronto:o.adiar?Promise.resolve():s(),carregarAgora:s}}function de(o,e,r){return new Promise(t=>{let a=!1,n=d("button",{type:"button",class:"spro-botao primario perigo"},r),i=d("button",{type:"button",class:"spro-botao"},"Cancelar"),s=ao(o,{titulo:"Confirmar",icone:"alerta",largura:400,conteudo:[d("p",{class:"spro-p-pergunta"},e),So(i,n)],aoFechar:()=>t(a)});i.addEventListener("click",()=>s.fechar()),n.addEventListener("click",()=>{a=!0,s.fechar()})})}var _o={gerado:["Processo p\xFAblico gerado","Processo restrito gerado","Processo sigiloso gerado"],recebido:"Processo recebido na unidade",remetidoPrefixo:"Processo remetido pela unidade",reabertura:"Reabertura do processo na unidade",conclusao:"Conclus\xE3o do processo na unidade",documentoGerado:"Gerado documento",documentoAssinado:"Assinado Documento"},Cu=120*1e3;function Ho(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}var ue=(o,e)=>o.startsWith(Ho(e));function at(o){let e=/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{1,2}):(\d{2})/.exec(o.trim());return e?`${e[3]}-${e[2]}-${e[1]}T${e[4].padStart(2,"0")}:${e[5]}:00`:""}function $i(o){if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(o))return null;let e=new Date(`${o.length===16?`${o}:00`:o}Z`);return Number.isNaN(e.getTime())?null:e}function ve(o){return new Date(Date.UTC(o.getFullYear(),o.getMonth(),o.getDate(),o.getHours(),o.getMinutes(),o.getSeconds()))}function Ou(o){let e=[];return o.forEach((r,t)=>{let a=$i(r.dataISO||at(r.data));a&&e.push({a:r,t:a,i:t,d:Ho(r.descricao)})}),e.sort((r,t)=>r.t.getTime()-t.t.getTime()||t.i-r.i)}function zi(o,e){return Ho(o)===Ho(e)}function qi(o,e,r){return zi(o.unidade,e)?!o.unidadeNome||!r||Ho(o.unidadeNome)===Ho(r):!1}function mr(o,e,r){let t=o.filter(i=>zi(i.unidade,e));if(new Set(t.map(i=>i.unidadeNome?Ho(i.unidadeNome):"").filter(Boolean)).size<=1||!r)return t;let n=t.filter(i=>qi(i,e,r));return n.length?n:t}function Lu(o,e){let r=n=>n.remetido?.getTime()??e,t=(n,i)=>n.recebido.getTime()<r(i)&&i.recebido.getTime()<r(n),a=new Map;for(let n of o)a.set(Ho(n.unidade),[...a.get(Ho(n.unidade))??[],n]);for(let[n,i]of a){let s=i.some(c=>i.some(l=>c.unidadeNome&&l.unidadeNome&&Ho(c.unidadeNome)!==Ho(l.unidadeNome)&&t(c,l)));for(let c of i)c.chave=s&&c.unidadeNome?`${n}|${Ho(c.unidadeNome)}`:n}}function Ri(o){return(o.unidadeCitada||o.descricao.replace(new RegExp(`^${_o.remetidoPrefixo}`,"i"),"")).trim()}function Tu(o){let e=o.nrSei?o.descricao.indexOf(o.nrSei):-1;return(e>=0?o.descricao.slice(e):o.descricao).trim()}function Hi(o,e){let r=Ou(o),t=[],a=[],n=[],i=[],s=(f,h)=>mr(a,f,h)[0],c=(f,h)=>{let b=mr(n,f,h)[0];return b?n.indexOf(b):-1},l=(f,h)=>{let{a:b}=f;if(a.some(x=>qi(x,b.unidade,b.unidadeNome)))return;let g={unidade:b.unidade,...b.unidadeNome?{unidadeNome:b.unidadeNome}:{},chave:"",recebido:f.t,remetido:null,emCurso:!0,duracaoMs:0,inicio:h,fim:null,destinos:[],documentos:[],assinaturas:[],usuarioRecebeu:b.usuario,...b.usuarioNome?{usuarioRecebeuNome:b.usuarioNome}:{}},E=c(b.unidade,b.unidadeNome);if(E>=0){let[x]=n.splice(E,1);g.chegouEm=x.em,g.origem=x.origem}a.push(g),t.push(g)},u=(f,h,b)=>{f.remetido=h.t,f.fim=b,f.usuarioEnviou=h.a.usuario,h.a.usuarioNome&&(f.usuarioEnviouNome=h.a.usuarioNome),a.splice(a.indexOf(f),1)},p=f=>{let{a:h}=f;if(s(h.unidade,h.unidadeNome))return;let b=c(h.unidade,h.unidadeNome),g={em:f.t,unidade:h.unidade,...h.unidadeNome?{unidadeNome:h.unidadeNome}:{},origem:Ri(h),usuario:h.usuario,...h.usuarioNome?{usuarioNome:h.usuarioNome}:{}};b>=0?n[b]=g:n.push(g)};for(let f=0;f<r.length;){let h=f+1;for(;h<r.length&&r[h].t.getTime()===r[f].t.getTime();)h+=1;let b=r.slice(f,h);f=h;for(let g of b)ue(g.d,_o.remetidoPrefixo)&&p(g);for(let g of b)ue(g.d,_o.recebido)&&l(g,"recebido");for(let g of b){let{a:E,d:x}=g;if(_o.gerado.some(C=>ue(x,C)))l(g,"gerado");else if(ue(x,_o.reabertura))l(g,"reabertura");else if(ue(x,_o.conclusao)){let C=s(E.unidade,E.unidadeNome);C&&u(C,g,"conclusao")}else if(ue(x,_o.remetidoPrefixo)){let C=Ri(E),O=E.unidadeCitadaNome,S=s(C,O);if(S)u(S,g,"remessa"),S.destinos.push(E.unidade);else{let I=mr(t,C,O).at(-1);I?.fim==="remessa"&&I.remetido&&g.t.getTime()-I.remetido.getTime()<=Cu&&!I.destinos.includes(E.unidade)&&I.destinos.push(E.unidade)}}else ue(x,_o.documentoGerado)?i.push({ev:g,assinado:!1}):ue(x,_o.documentoAssinado)&&i.push({ev:g,assinado:!0})}}for(let f of n)t.push({unidade:f.unidade,...f.unidadeNome?{unidadeNome:f.unidadeNome}:{},chave:"",recebido:f.em,remetido:null,emCurso:!0,duracaoMs:0,inicio:"remessa",fim:null,chegouEm:f.em,origem:f.origem,destinos:[],pendenteRecebimento:!0,documentos:[],assinaturas:[],usuarioEnviou:f.usuario,...f.usuarioNome?{usuarioEnviouNome:f.usuarioNome}:{}});for(let{ev:f,assinado:h}of i){let{a:b}=f,g=mr(t.filter(C=>!C.pendenteRecebimento&&C.recebido.getTime()<=f.t.getTime()),b.unidade,b.unidadeNome),E=[...g].reverse().find(C=>C.remetido===null||f.t.getTime()<=C.remetido.getTime())??g[g.length-1];if(!E)continue;let x={...b.nrSei?{nrSei:b.nrSei}:{},...b.idDocumento?{idDocumento:b.idDocumento}:{},em:f.t,titulo:Tu(b),...b.usuario?{usuario:b.usuario}:{}};(h?E.assinaturas:E.documentos).push(x)}t.sort((f,h)=>f.recebido.getTime()-h.recebido.getTime());for(let f of o){if(!f.aberto)continue;let h=mr(t.filter(b=>!b.pendenteRecebimento),f.unidade,f.unidadeNome).at(-1);h?.fim==="remessa"&&h.remetido&&(h.enviouEm=h.remetido,h.remetido=null,h.fim=null,h.mantidoAberto=!0)}let m=ve(e).getTime();for(let f of t)f.emCurso=f.remetido===null,f.duracaoMs=Math.max(0,(f.remetido?.getTime()??m)-f.recebido.getTime());return Lu(t,m),t.sort((f,h)=>f.recebido.getTime()-h.recebido.getTime())}var Vi=o=>o.nome?`${o.numero} \xB7 ${o.nome}`:`Bloco ${o.numero}`;var fr=(o,e)=>o>0&&e-o<18e5;function ku(o){let e=/Sistema Eletr(?:\u00F4|&ocirc;|\\u00F4)nico de Informa[^"]*?Vers(?:\u00E3|&atilde;)o\s*([\d.]+)/i.exec(o);return e?e[1]:/\.(?:js|svg|css)\?(\d+\.\d+\.\d+)-/.exec(o)?.[1]??""}function Nu(o){let e=o.doc.querySelector("#lnkInfraUnidade")?.getAttribute("onclick")??"",r=/infra_unidade_atual=(\d+)/.exec(e)?.[1];if(r)return r;let t=/[?&]infra_unidade_atual=(\d+)/.exec(o.url)?.[1];return t||(o.doc.querySelector("#selInfraUnidades option[selected]")?.getAttribute("value")??"")}function gr(o){let e=o.doc,r=e.querySelector("#lnkInfraUnidade"),t=e.querySelector("#lnkUsuarioSistema")?.getAttribute("title")??"",[,a="",n="",i=""]=/^(.*?)\s*\(([^/)]+)(?:\/([^)]+))?/.exec(t)??[],s=ku(o.html);return{host:new URL(o.url).host,versao:s,maior:Number(s.split(".")[0])||0,unidade:{id:Nu(o),sigla:H(r)||H(e.querySelector("#selInfraUnidades option[selected]")),nome:r?.getAttribute("title")??""},usuario:{nome:a.trim(),login:n.trim(),orgao:i.trim()}}}var _u=3e4,nt=class{constructor(e,r=null,t){this.paginaViva=r;this.http=dr(e,t)}http;paginaBase=null;arvores=new Map;localizados=new Map;base(){let e=this.paginaViva?.();if(e&&e.html.includes("frmProtocoloPesquisaRapida"))return e;if(this.paginaBase)return this.paginaBase;if(e)return e;throw new L("SEI_NAO_ENCONTRADO","Abra uma tela do SEI (por exemplo, Controle de Processos) nesta aba.")}contexto(){return gr(this.base())}linkMenu(e){return Zn(this.base(),e)}async renovarBase(e){return this.paginaBase=await this.http.obter(this.linkMenu("procedimento_controlar"),e),this.arvores.clear(),this.localizados.clear(),this.paginaBase}async localizar(e,r){let t=e.trim();if(!t)throw new L("ARGUMENTO_INVALIDO","Informe o n\xFAmero do processo ou o n\xBA SEI do documento.");let a=this.localizados.get(t);if(a)return a;let n=eo.de(this.base(),"#frmProtocoloPesquisaRapida",this.http);n.definir({txtPesquisaRapida:t});let i=await n.enviar(r),s=so(i.url);if(s.get("acao")!=="procedimento_trabalhar")throw new L("SEI_NAO_ENCONTRADO",`Nada encontrado no SEI para "${t}", ou voc\xEA n\xE3o tem acesso a ele.`);let c=i.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!c)throw new L("SEI_VERSAO_NAO_SUPORTADA","A tela do processo n\xE3o trouxe a \xE1rvore.");let u=so(Co(c)).get("id_procedimento")??"",p=s.get("id_protocolo")??"",m={idProcedimento:u,idDocumento:p&&p!==u?p:void 0,linkArvore:Co(c),linkProcesso:i.url};return this.localizados.set(t,m),m}async arvore(e,r={}){let t=await this.localizar(e,r),a=this.arvores.get(t.idProcedimento);if(a&&!r.forcar&&Date.now()-a.quando<_u)return a.arvore;let n=await ri(this.http,t.linkArvore,r);return this.arvores.set(t.idProcedimento,{quando:Date.now(),arvore:n}),n}invalidar(e){e?this.arvores.delete(e):this.arvores.clear()}esquecer(e){this.localizados.delete(e.trim())}async ajax(e,r,t){let a=await this.http.enviar(e,r,{...t,aceitarValidacao:!0}),n=[];for(let i of a.html.matchAll(/<option[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>/g))n.push({id:Co(i[1]),texto:Co(i[2]).trim()});for(let i of a.html.matchAll(/<item\s+([^>]*)>/g)){let s=se(`<i ${i[1]}></i>`).querySelector("i");n.push({id:s?.getAttribute("id")??"",texto:s?.getAttribute("descricao")??s?.getAttribute("complemento")??""})}return n.filter(i=>i.id&&i.id!=="null")}};function Ne(o,e,r){let t=fo(o,e);if(!t)throw new L("SEI_ACAO_INDISPONIVEL",`"${r}" n\xE3o est\xE1 dispon\xEDvel no processo ${o.protocolo} (processo fechado na unidade ou sem permiss\xE3o).`);return t}async function vr(o,e,r){let t=await eo.abrir(o,Ne(e,"anotacao_registrar","Anota\xE7\xF5es"),"#frmAnotacaoCadastro",r),a=(t.valor("txaDescricao")??"").replace(/\r\n?/g,`
`).trim();return a?{texto:a,prioridade:t.valor("chkSinPrioridade")!==void 0}:null}var Bi=/\s*\[\s*"Reabertura"\s*:\s*"([^"]+)"\s*\]\s*$/;function Ui(o,e,r){let t=Bi.exec(r),a=r.replace(Bi,"").trim(),n={};return o&&(n.id=o),e&&(n.grupo=e),a&&(n.observacao=a),r&&(n.observacaoBruta=r),t&&(n.reabertura=t[1]),n}function Ru(o){let e=[...o.doc.querySelectorAll("table")].find(c=>/Grupo/i.test(H(c.querySelector("th, tr"))||c.textContent||""));if(!e)return;let r=[...e.querySelectorAll("th")].map(c=>H(c).toLowerCase()),t=r.findIndex(c=>c.startsWith("grupo")),a=r.findIndex(c=>c.startsWith("observa"));if(t<0||a<0)return;let n=[...e.querySelectorAll("tr")].find(c=>c.querySelectorAll("td").length>a);if(!n)return null;let i=[...n.querySelectorAll("td")],s=n.querySelector("input[type=checkbox]")?.getAttribute("value")??/id_acompanhamento=(\d+)/.exec(n.innerHTML??"")?.[1]??void 0;return Ui(s||void 0,H(i[t]),H(i[a]))}async function Gi(o,e,r){let t=await o.obter(Ne(e,"acompanhamento_gerenciar","Acompanhamento Especial"),{...r,aceitarValidacao:!0});if(t.doc.querySelector("#frmAcompanhamentoCadastro")){let n=eo.de(t,"#frmAcompanhamentoCadastro"),i=n.valor("hdnIdAcompanhamento");if(!i)return null;let s=n.opcoes("selGrupoAcompanhamento").find(c=>c.valor===n.valor("selGrupoAcompanhamento")&&c.valor!=="null")?.texto??"";return Ui(i,s.trim(),(n.valor("txaObservacao")??"").trim())}let a=Ru(t);if(a===void 0)throw new L("SEI_VERSAO_NAO_SUPORTADA","A tela de acompanhamento especial n\xE3o \xE9 a lista nem o formul\xE1rio esperados.",H(t.doc.querySelector("title")));return a}function $u(o){let e=/Nos\[0\]\.html\s*=\s*(['"])/.exec(o.pagina.html);return e?ur(o.pagina.html,e.index+e[0].length-1)[0]:""}function zu(o){if(!o.trim())return[];let e=se(`<div id="r">${o}</div>`).getElementById("r");if(!e)return[];let r=[],t={texto:"",ancoras:[]},a=()=>{let n=t.texto.replace(/\s+/g," ").trim();n&&r.push({texto:n,ancoras:t.ancoras}),t={texto:"",ancoras:[]}};for(let n of[...e.childNodes])if(n.nodeType===1&&n.tagName==="BR")a();else if(t.texto+=n.textContent??"",n.nodeType===1&&n.classList?.contains("ancoraSigla")){let i=n;t.ancoras.push({sigla:H(i),nome:i.getAttribute("title")??i.getAttribute("alt")??""})}return a(),r}function ji(o,e){let r=zu($u(o)),t=[];for(let i of r){if(!i.ancoras.length)continue;if(/\bcom (?:o|os) usu.rios?\b/i.test(i.texto)){t.push({texto:i.texto,unidade:i.ancoras[1]?.sigla??"",usuario:null});continue}let c=/atribu.do para/i.test(i.texto)&&i.ancoras.length>1?i.ancoras[1]:null;t.push({texto:i.texto,unidade:i.ancoras[0].sigla,usuario:c?.sigla??null,...c?.nome?{nomeUsuario:c.nome}:{}})}let a=(e??gr(o.pagina).unidade.sigla).trim().toLowerCase(),n=a?t.find(i=>i.unidade.toLowerCase()===a):t.length===1?t[0]:void 0;return{usuario:n?.usuario??null,...n?.nomeUsuario?{nomeUsuario:n.nomeUsuario}:{},unidadeAberta:!!fo(o,"procedimento_alterar"),texto:r.map(i=>i.texto).join(`
`),linhas:t}}function it(o,e){let r=new Set,t=[];for(let a of o){if(a.unidade!==e)continue;let n=/^Processo (inserido no|retirado do) bloco\D*?(\d+)/.exec(a.descricao);!n||r.has(n[2])||(r.add(n[2]),n[1]==="inserido no"&&t.push({numero:n[2],descricao:a.descricao}))}return t}function st(o){let e=t=>!!fo(o,t),r=e("procedimento_alterar");return{anotar:e("anotacao_registrar"),acompanhar:e("acompanhamento_gerenciar"),marcar:e("andamento_marcador_gerenciar"),atribuir:e("procedimento_atribuicao_cadastrar"),alterar:r,consultar:r||e("procedimento_consultar")}}async function Wi(o,e,r){let t=await o.obter(Ne(e,"andamento_marcador_gerenciar","Gerenciar Marcador"),{...r,aceitarValidacao:!0});if(t.doc.querySelector("#frmAndamentoMarcadorCadastro"))return[];let a=t.doc.querySelector("#tblMarcadores");if(!a){if(/Nenhum registro encontrado|sem marcador/i.test(t.doc.body?.textContent??"")||t.doc.querySelector("#frmGerenciarMarcador"))return[];throw new L("SEI_VERSAO_NAO_SUPORTADA","A tela de marcadores n\xE3o \xE9 a lista nem o formul\xE1rio esperados.",H(t.doc.querySelector("title")))}return[...a.querySelectorAll("tr")].filter(i=>i.querySelector("input[type=checkbox]")).map(i=>{let s=[...i.querySelectorAll("td")];return{id:i.querySelector("input[type=checkbox]")?.getAttribute("value")??"",nome:H(s[1]),texto:H(s[2]),icone:s[1]?.querySelector("img")?.getAttribute("src")??"",usuario:H(s[3]),data:H(s[4])}})}async function Qi(o,e,r){let a=(await eo.abrir(o,Ne(e,"procedimento_atribuicao_cadastrar","Atribuir Processo"),"#frmAtividadeAtribuir",{...r,aceitarValidacao:!0})).opcoes("selAtribuicao"),n=a.find(i=>i.selecionada&&i.valor!=="null")?.valor;return{opcoes:a.filter(i=>i.valor!=="null"&&i.texto).map(i=>({valor:i.valor,texto:i.texto})),...n?{atual:n}:{}}}async function Zi(o,e,r){let t=await o.obter(Ne(e,"andamento_marcador_gerenciar","Gerenciar Marcador"),{...r,aceitarValidacao:!0}),a=t;if(!t.doc.querySelector("#frmAndamentoMarcadorCadastro")){let i=lo(t.html,"andamento_marcador_cadastrar");if(!i)throw new L("SEI_VERSAO_NAO_SUPORTADA","Esta vers\xE3o do SEI n\xE3o tem a tela de marcadores esperada (4.1 ou superior).");a=await o.obter(i,{...r,aceitarValidacao:!0})}let n=a.doc.querySelector("#selMarcador");if(!n)throw new L("SEI_VERSAO_NAO_SUPORTADA","A tela de marcadores n\xE3o tem a lista de marcadores.");return[...n.querySelectorAll("option")].map(i=>({valor:i.getAttribute("value")??"",texto:H(i),icone:i.getAttribute("data-imagesrc")??void 0})).filter(i=>i.valor&&i.valor!=="null"&&i.texto).map(i=>i.icone?i:{valor:i.valor,texto:i.texto})}async function Yi(o,e,r){let t=await o.obter(Ne(e,"acompanhamento_gerenciar","Acompanhamento Especial"),{...r,aceitarValidacao:!0}),a=t;if(!t.doc.querySelector("#frmAcompanhamentoCadastro")){let c=["acompanhamento_alterar","acompanhamento_cadastrar"].map(l=>lo(t.html,l)).find(Boolean);if(!c)throw new L("SEI_VERSAO_NAO_SUPORTADA","A tela de acompanhamento especial n\xE3o tem o formul\xE1rio esperado.");a=await o.obter(c,{...r,aceitarValidacao:!0})}let i=eo.de(a,"#frmAcompanhamentoCadastro").opcoes("selGrupoAcompanhamento"),s=i.find(c=>c.selecionada&&c.valor!=="null")?.valor;return{grupos:i.filter(c=>c.valor!=="null"&&c.texto).map(c=>({valor:c.valor,texto:c.texto})),...s?{atual:s}:{}}}async function Xi(o,e,r){let t=fo(e,"procedimento_alterar")??fo(e,"procedimento_consultar");if(!t)throw new L("SEI_ACAO_INDISPONIVEL",`O SEI n\xE3o oferece a consulta do processo ${e.protocolo} para voc\xEA.`);let a=await eo.abrir(o.http,t,"#frmProcedimentoCadastro",r),n=a.opcoes("selTipoProcedimento"),i=a.opcoes("selHipoteseLegal").find(c=>c.selecionada&&c.valor!=="null")?.valor,s=n.find(c=>c.selecionada)?.valor;return{tipos:n.filter(c=>c.valor&&c.valor!=="null").map(c=>({valor:c.valor,texto:c.texto})),...s?{tipoAtual:s}:{},nivel:a.valor("rdoNivelAcesso")??"",...i?{hipoteseAtual:i}:{},interessados:a.itensLupa("selInteressadosProcedimento"),assuntos:a.itensLupa("selAssuntos"),interessadosNegados:ke(a.pagina.html,"interessado"),assuntosNegados:ke(a.pagina.html,"assunto"),pesquisarAssuntos:(c,l)=>Fi(o,a,"hdnIdAssunto","assuntos",c,l),pesquisarContatos:(c,l)=>Fi(o,a,"hdnIdInteressadoProcedimento","contatos",c,l),async hipoteses(c,l){return(await re(o,a,c,l)).map(u=>({valor:u.id,texto:u.texto}))}}}async function Fi(o,e,r,t,a,n){let i=Ea(e.pagina.html,r);if(!i)throw new L("SEI_VERSAO_NAO_SUPORTADA",`A tela de altera\xE7\xE3o do processo n\xE3o tem a pesquisa de ${t}.`);return Pa(o,i,a,n,ya(e.pagina.html,r))}var he=class extends Error{codigo="PROCESSO_SIGILOSO";constructor(){super("Processo sigiloso: o hist\xF3rico completo n\xE3o \xE9 coletado.")}};function ct(o,e,r,t,a){let n=e.map(i=>i in a?a[i]?{numero:i,nome:a[i]}:{numero:i}:{numero:i,foraDaLista:!0});o.loja.definir("blocoInterno",{estado:"pronto",dado:{unidade:o.unidade.sigla,blocos:n,completo:r,coletadoEm:t},em:o.agora().getTime()})}async function lt(o,e){let r=it(e.andamentos,o.unidade.sigla).map(t=>t.numero);ct(o,r,!0,e.coletadoEm,await o.nomesDeBlocos?.ler()??{})}async function ka(o,e){let r=await o.loja.lerGuardada("blocoInterno");return r?.blocos&&r.unidade===o.unidade.sigla&&r.coletadoEm>e&&fr(r.coletadoEm,o.agora().getTime())?r:null}async function Ki(o,e){let r=await ka(o,e.coletadoEm);r?o.loja.definir("blocoInterno",{estado:"pronto",dado:r,em:o.agora().getTime()}):await lt(o,e)}async function pe(o){if(o.sigiloso)return null;let e=await o.loja.lerHistorico();return e?{historico:e,vale:fr(e.coletadoEm,o.agora().getTime())}:null}async function Ji(o){let e=await pe(o);return e?.vale?(await Ki(o,e.historico),!0):!1}async function _e(o,e={}){if(o.sigiloso)throw new he;let r=await pe(o);if(r?.vale&&!e.forcar)return await Ki(o,r.historico),{andamentos:r.historico.andamentos,coletadoEm:r.historico.coletadoEm,origem:"cache"};let t=r?.historico,a=await o.coletarHistorico({...e.sinal?{sinal:e.sinal}:{},...e.aoProgresso?{aoProgresso:e.aoProgresso}:{},cache:t?{hash:t.hash,total:t.total,andamentos:t.andamentos}:null});if(!a.completo)throw new Error("O hist\xF3rico veio incompleto.");let n={coletadoEm:o.agora().getTime(),hash:a.hash,total:a.total,andamentos:a.andamentos};return await o.loja.guardarHistorico(n),await lt(o,n),{andamentos:a.andamentos,coletadoEm:n.coletadoEm,origem:"rede",aproveitouCache:a.aproveitouCache}}var dt=[{id:"dia",rotulo:"Dia",pxPorDia:28},{id:"semana",rotulo:"Semana",pxPorDia:9},{id:"mes",rotulo:"M\xEAs",pxPorDia:2.2}],qu=3e4,Hu=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],Vu=["janeiro","fevereiro","mar\xE7o","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],Re=o=>String(o).padStart(2,"0"),Bu=o=>dt.find(e=>e.id===o)?.pxPorDia??2.2,ut=o=>`${Re(o.getUTCDate())}/${Re(o.getUTCMonth()+1)}/${o.getUTCFullYear()}`,Io=o=>`${ut(o)} ${Re(o.getUTCHours())}:${Re(o.getUTCMinutes())}`;function jo(o){let e=Math.round(Math.max(0,o)/6e4);if(e<1)return"menos de 1 min";if(e<60)return`${e} min`;let r=Math.floor(e/60),t=e%60;if(r<24)return t?`${r} h ${t} min`:`${r} h`;let a=Math.floor(r/24),n=r%24;return a<30&&n?`${a} d ${n} h`:`${a} d`}var pt=o=>Math.round(Math.max(0,o)/864e5*10)/10,fe=o=>String(o).replace(".",","),hr=o=>o.recebido.getTime()+o.duracaoMs,me=(o,e)=>e&&o?`${e} (${o})`:e??o??"",Na=(o,e)=>e>1?`${o} ${e}x`:o;function es(o){let e=new Map,r=[...o].sort((a,n)=>a.recebido.getTime()-n.recebido.getTime());for(let a of r){let n=e.get(a.chave);n||(n={chave:a.chave,rotulo:"",sigla:a.unidade,...a.unidadeNome?{nome:a.unidadeNome}:{},passagens:[]},e.set(a.chave,n)),n.passagens.push(a)}let t=[...e.values()];for(let a of t)a.rotulo=Na(a.sigla,a.passagens.length);return t}var os=o=>Math.floor(o/864e5)*864e5;function mt(o,e,r={}){let t=Number.POSITIVE_INFINITY,a=Number.NEGATIVE_INFINITY;for(let u of o)t=Math.min(t,u.recebido.getTime()),a=Math.max(a,hr(u),...u.documentos.map(p=>p.em.getTime()));if(!Number.isFinite(t)){let u=r.agora?.getTime()??0;t=u,a=u}r.agora&&o.some(u=>u.emCurso)&&(a=Math.max(a,r.agora.getTime()));let n=os(t),i=os(a)+864e5,s=Math.max(1,(i-n)/864e5),c=r.pxPorDia??Bu(e),l=Math.min(c,qu/s);return{escala:e,pxPorDia:l,origem:n,fim:i,largura:s*l,x:u=>(u-n)/864e5*l}}function rs(o,e=1e3){for(let r of dt)if(mt(o,r.id).largura<=e)return r.id;return"mes"}function ts(o){let e=[],r=[],t=o.fim,a=(i,s,c,l)=>{let u=o.x(s);i.push({x:u,largura:Math.max(0,o.x(Math.min(c,t))-u),rotulo:l})},n=i=>new Date(i);if(o.escala==="mes")for(let i=n(o.origem).getUTCFullYear();Date.UTC(i,0,1)<t;i++)a(e,Math.max(Date.UTC(i,0,1),o.origem),Date.UTC(i+1,0,1),String(i));else{let i=n(o.origem);for(let s=i.getUTCFullYear(),c=i.getUTCMonth();Date.UTC(s,c,1)<t;){let l=Math.max(Date.UTC(s,c,1),o.origem);a(e,l,Date.UTC(s,c+1,1),`${Vu[c]} de ${s}`),c+=1,c>11&&(c=0,s+=1)}}if(o.escala==="dia")for(let i=o.origem;i<t;i+=864e5)a(r,i,i+864e5,String(n(i).getUTCDate()));else if(o.escala==="semana"){let s=(n(o.origem).getUTCDay()+6)%7;for(let c=o.origem-s*864e5;c<t;c+=7*864e5){let l=n(c);a(r,Math.max(c,o.origem),c+7*864e5,`${Re(l.getUTCDate())}/${Re(l.getUTCMonth()+1)}`)}}else{let i=n(o.origem);for(let s=i.getUTCFullYear(),c=i.getUTCMonth();Date.UTC(s,c,1)<t;)a(r,Math.max(Date.UTC(s,c,1),o.origem),Date.UTC(s,c+1,1),Hu[c]),c+=1,c>11&&(c=0,s+=1)}return{cima:e,baixo:r}}function $e(o){return o.pendenteRecebimento?"pendente":o.mantidoAberto?"mantido-aberto":o.emCurso?"em-curso":"concluida"}var ft={concluida:"Conclu\xEDda","em-curso":"Em curso",pendente:"Aguardando recebimento","mantido-aberto":"Mantido aberto"};function ze(o){return o.titulo||o.nrSei||"Documento"}var Fu=8;function _a(o){let e=[],r=$e(o);if(r==="pendente")e.push({rotulo:"Remetido em",valor:`${Io(o.recebido)}${o.usuarioEnviou?` por ${me(o.usuarioEnviou,o.usuarioEnviouNome)}`:""}`}),o.origem&&e.push({rotulo:"Veio de",valor:o.origem}),e.push({rotulo:"Situa\xE7\xE3o",valor:"A unidade ainda n\xE3o abriu o processo"});else{if(e.push({rotulo:"Recebido em",valor:`${Io(o.recebido)}${o.usuarioRecebeu?` por ${me(o.usuarioRecebeu,o.usuarioRecebeuNome)}`:""}`}),o.origem&&e.push({rotulo:"Veio de",valor:o.origem}),r==="mantido-aberto"&&o.enviouEm)e.push({rotulo:"Remetido em",valor:`${Io(o.enviouEm)}${o.usuarioEnviou?` por ${me(o.usuarioEnviou,o.usuarioEnviouNome)}`:""}, mantendo o processo aberto na unidade`});else if(o.remetido){let n=o.fim==="conclusao"?"Conclu\xEDdo em":"Remetido em";e.push({rotulo:n,valor:`${Io(o.remetido)}${o.usuarioEnviou?` por ${me(o.usuarioEnviou,o.usuarioEnviouNome)}`:""}`})}else e.push({rotulo:"Situa\xE7\xE3o",valor:"Em curso: ainda est\xE1 na unidade"});o.destinos.length&&e.push({rotulo:"Para",valor:o.destinos.join(", ")}),e.push({rotulo:"Dura\xE7\xE3o",valor:`${jo(o.duracaoMs)}${o.emCurso?" at\xE9 agora":""}`})}let t=o.documentos.map(n=>`${ze(n)} - ${Io(n.em)}${n.usuario?` - ${n.usuario}`:""}`);o.assinaturas.length&&e.push({rotulo:"Assinaturas",valor:String(o.assinaturas.length)});let a=t.slice(0,Fu);return t.length>a.length&&a.push(`e mais ${t.length-a.length}`),{titulo:o.unidadeNome?`${o.unidade} - ${o.unidadeNome}`:o.unidade,selo:ft[r],linhas:e,...t.length?{documentos:a}:{}}}function as(o,e){return{titulo:ze(o),linhas:[{rotulo:"Gerado em",valor:`${Io(o.em)}${o.usuario?` por ${o.usuario}`:""}`},{rotulo:"Unidade",valor:e.unidade}]}}function ns(o){let e=_a(o);return[`${e.titulo}: ${e.selo}`,...e.linhas.map(r=>`${r.rotulo} ${r.valor}`),o.documentos.length?`${o.documentos.length} documento(s) gerado(s)`:""].filter(Boolean).join(". ")}function gt(o){let e=new Map;for(let t of o){let a=e.get(t.chave)??{unidade:t.unidade,chave:t.chave,ms:0,n:0,emCurso:!1};a.ms+=Math.max(0,t.duracaoMs),a.n+=1,a.emCurso||=t.emCurso,e.set(t.chave,a)}let r=[...e.values()].reduce((t,a)=>t+a.ms,0);return[...e.values()].map(t=>({unidade:t.unidade,chave:t.chave,dias:pt(t.ms),ms:t.ms,percentual:r>0?Math.round(t.ms/r*1e3)/10:0,passagens:t.n,emCurso:t.emCurso})).sort((t,a)=>a.ms-t.ms||t.unidade.localeCompare(a.unidade,"pt-BR"))}function br(o){if(!o.length)return{totalMs:0,corridoMs:0,unidades:0,passagens:0};let e=Number.POSITIVE_INFINITY,r=Number.NEGATIVE_INFINITY,t=0;for(let a of o)e=Math.min(e,a.recebido.getTime()),r=Math.max(r,hr(a)),t+=Math.max(0,a.duracaoMs);return{totalMs:t,corridoMs:Math.max(0,r-e),unidades:new Set(o.map(a=>a.chave)).size,passagens:o.length}}var vt=o=>Na(o.unidade,o.passagens);function is(o,e){let r=d("div",{class:"spro-g-dica",role:"tooltip",id:e,hidden:!0});return o.append(r),{el:r,mostrar(t,a){r.replaceChildren(d("div",{class:"spro-g-dica-titulo"},t.titulo,t.selo?d("span",{class:"spro-g-dica-selo"},t.selo):null),...t.linhas.map(n=>d("div",{class:"spro-g-dica-linha"},d("span",{class:"spro-g-dica-rotulo"},n.rotulo),d("span",{},n.valor))),...t.documentos?.length?[d("div",{class:"spro-g-dica-docs"},d("span",{class:"spro-g-dica-rotulo"},"Documentos gerados"),...t.documentos.map(n=>d("div",{},n)))]:[]),r.hidden=!1,Uu(r,o,a)},ocultar(){r.hidden=!0}}}function Uu(o,e,r){try{let t=e.getBoundingClientRect(),a=r.getBoundingClientRect(),n=o.offsetWidth||300,i=o.offsetHeight||120,s=a.left-t.left+a.width/2-n/2;s=Math.max(6,Math.min(s,t.width-n-6));let c=a.top-t.top-i-8;c<4&&(c=a.bottom-t.top+8),o.style.left=`${Math.round(s)}px`,o.style.top=`${Math.round(c)}px`}catch{}}function ss(o){let e=r=>{let t=/^[=+\-@\t\r]/.test(r)?`'${r}`:r;return/[;"\n\r]/.test(t)?`"${t.replace(/"/g,'""')}"`:t};return`\uFEFF${o.map(r=>r.map(e).join(";")).join(`\r
`)}`}var Gu="http://www.w3.org/2000/svg",Ko=150,go=46,xr=50,be=8,Ar=20,ju=38,xe=6,cs=16,Wu=0;function K(o,e={},...r){let t=document.createElementNS(Gu,o);for(let[a,n]of Object.entries(e))t.setAttribute(a,String(n));for(let a of r)t.append(a);return t}var po=o=>Math.round(o*10)/10,ls=(o,e)=>o.length>e?`${o.slice(0,Math.max(1,e-1))}\u2026`:o;function ht(o,e,r={}){let t=`spro-g${++Wu}`,a=r.larguraAlvo!==void 0,n=es(o),i=mt(o,e,{...r.agora?{agora:r.agora}:{}}),s=a?mt(o,e,{pxPorDia:(r.larguraAlvo-Ko-cs)/Math.max(1,(i.fim-i.origem)/864e5),...r.agora?{agora:r.agora}:{}}):i,c=Ko+s.largura+cs,l=go+Math.max(1,n.length)*xr+8,u=K("svg",{class:`spro-g-svg${a?" estatico":""}`,viewBox:`0 0 ${po(c)} ${l}`,width:a?"100%":po(c),...a?{}:{height:l},role:"group","aria-label":`Linha do tempo do processo: ${n.length} unidade(s) e ${o.length} passagem(ns)`,"data-escala":e});u.append(K("defs",{},K("pattern",{id:`${t}-listra`,width:8,height:8,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},K("rect",{width:8,height:8,class:"listra-fundo"}),K("rect",{width:4,height:8,class:"listra-traco"})),K("pattern",{id:`${t}-pontos`,width:6,height:6,patternUnits:"userSpaceOnUse"},K("rect",{width:6,height:6,class:"pontos-fundo"}),K("circle",{cx:3,cy:3,r:1.2,class:"pontos-ponto"}))));let p=Ko,m=ts(s),f=K("g",{class:"spro-g-corpo"});n.forEach((x,C)=>{f.append(K("rect",{x:0,y:go+C*xr,width:c,height:xr,class:C%2?"raia-par":"raia-impar"}))});let h=K("g",{class:"spro-g-grade","aria-hidden":"true"});for(let x of m.baixo)h.append(K("line",{x1:po(p+x.x),x2:po(p+x.x),y1:go,y2:l,class:"grade"}));if(f.append(h),n.forEach((x,C)=>{let O=go+C*xr,S=K("g",{class:"spro-g-raia","data-raia":x.chave});for(let I of x.passagens){let z=$e(I),Q=p+s.x(I.recebido.getTime()),Z=Math.max(4,s.x(hr(I))-s.x(I.recebido.getTime())),Y=K("g",{class:`spro-g-barra ${z}`,"data-situacao":z,...a?{}:{tabindex:0,role:"img"},"aria-label":ns(I)});if(Y.append(K("rect",{x:po(Q),y:O+be,width:po(Z),height:Ar,rx:4,class:"fundo"})),z==="em-curso")Y.append(K("rect",{x:po(Q),y:O+be,width:po(Z),height:Ar,rx:4,fill:`url(#${t}-listra)`,class:"padrao"}));else if(z==="pendente")Y.append(K("rect",{x:po(Q),y:O+be,width:po(Z),height:Ar,rx:4,fill:`url(#${t}-pontos)`,class:"padrao"}));else if(z==="mantido-aberto"&&I.enviouEm){let A=p+s.x(I.enviouEm.getTime());Y.append(K("rect",{x:po(A),y:O+be,width:po(Math.max(2,Q+Z-A)),height:Ar,rx:4,fill:`url(#${t}-listra)`,class:"padrao"})),Y.append(K("line",{x1:po(A),x2:po(A),y1:O+be-3,y2:O+be+Ar+3,class:"marca-remessa"}))}if(Z>=44&&Y.append(K("text",{x:po(Q+6),y:O+be+14,class:"texto-barra"},jo(I.duracaoMs))),!a&&r.dica){let A=r.dica,$=_a(I);Y.addEventListener("pointerenter",()=>A.mostrar($,Y)),Y.addEventListener("pointerleave",()=>A.ocultar()),Y.addEventListener("focus",()=>A.mostrar($,Y)),Y.addEventListener("blur",()=>A.ocultar())}S.append(Y);for(let A of I.documentos){let $=p+s.x(A.em.getTime()),R=K("path",{d:`M${po($)} ${O+ju-xe}l${xe} ${xe}l-${xe} ${xe}l-${xe} -${xe}z`,class:"spro-g-losango",...a?{}:{tabindex:0,role:"button"},"aria-label":`Documento ${ze(A)}, ${Io(A.em)}. Abrir visualiza\xE7\xE3o r\xE1pida`});if(!a){let V=r.dica,J=as(A,I);V&&(R.addEventListener("pointerenter",()=>V.mostrar(J,R)),R.addEventListener("pointerleave",()=>V.ocultar()),R.addEventListener("focus",()=>V.mostrar(J,R)),R.addEventListener("blur",()=>V.ocultar()));let X=()=>r.aoAbrirDocumento?.(A,I);R.addEventListener("click",X),R.addEventListener("keydown",B=>{let P=B.key;(P==="Enter"||P===" ")&&(B.preventDefault(),X())})}S.append(R)}}f.append(S)}),u.append(f),r.agora&&o.some(x=>x.emCurso)&&r.agora.getTime()>=s.origem&&r.agora.getTime()<=s.fim){let x=po(p+s.x(r.agora.getTime()));u.append(K("g",{class:"spro-g-agora","aria-hidden":"true"},K("line",{x1:x,x2:x,y1:go,y2:l}),K("text",{x:Math.min(x+4,c-40),y:go+11},"Agora")))}let b=K("g",{class:"spro-g-cabecalho","aria-hidden":"true"});b.append(K("rect",{x:0,y:0,width:c,height:go,class:"cabecalho-fundo"}));for(let x of m.cima)b.append(K("line",{x1:po(p+x.x),x2:po(p+x.x),y1:0,y2:go,class:"grade-forte"})),x.largura>36&&b.append(K("text",{x:po(p+x.x+6),y:15,class:"eixo-cima"},x.rotulo));for(let x of m.baixo)x.largura>=14&&b.append(K("text",{x:po(p+x.x+x.largura/2),y:36,class:"eixo-baixo","text-anchor":"middle"},x.rotulo));b.append(K("line",{x1:0,x2:c,y1:go,y2:go,class:"grade-forte"})),u.append(b);let g=K("g",{class:"spro-g-rotulos"});g.append(K("rect",{x:0,y:go,width:Ko,height:l-go,class:"rotulos-fundo"})),n.forEach((x,C)=>{let O=go+C*xr,S=K("text",{x:10,y:O+22,class:"rotulo-raia"},ls(x.rotulo,20)),I=x.nome&&x.nome!==x.sigla?x.nome:"",z=K("g",{"aria-label":`${x.sigla}${I?`, ${I}`:""}: ${x.passagens.length} passagem(ns)`,role:"img"},S);I&&z.append(K("text",{x:10,y:O+37,class:"rotulo-nome"},ls(I,24))),g.append(z)}),g.append(K("line",{x1:Ko,x2:Ko,y1:go,y2:l,class:"grade-forte"})),u.append(g);let E=K("g",{class:"spro-g-canto","aria-hidden":"true"},K("rect",{x:0,y:0,width:Ko,height:go,class:"cabecalho-fundo"}),K("text",{x:10,y:28,class:"eixo-cima"},"Unidade"),K("line",{x1:Ko,x2:Ko,y1:0,y2:go,class:"grade-forte"}),K("line",{x1:0,x2:Ko,y1:go,y2:go,class:"grade-forte"}));return u.append(E),n.length===0&&u.append(K("text",{x:p+12,y:go+28,class:"rotulo-nome"},"Sem passagens.")),u}function ds(o,e){let r=o.querySelector(".spro-g-cabecalho"),t=o.querySelector(".spro-g-rotulos"),a=o.querySelector(".spro-g-canto"),n=()=>{let i=e.scrollLeft,s=e.scrollTop;r?.setAttribute("transform",`translate(0 ${s})`),t?.setAttribute("transform",`translate(${i} 0)`),a?.setAttribute("transform",`translate(${i} ${s})`)};return e.addEventListener("scroll",n),n(),()=>e.removeEventListener("scroll",n)}var Qu=["Unidade","Nome da unidade","Situa\xE7\xE3o","Recebido em","Enviado em","Dura\xE7\xE3o (dias)","Dura\xE7\xE3o","Recebido por","Enviado por","Veio de","Enviado para","Documentos gerados","Documentos"];function ps(o){let e=[...o].sort((t,a)=>t.recebido.getTime()-a.recebido.getTime()),r=[[...Qu]];for(let t of e){let a=t.remetido??t.enviouEm??null;r.push([t.unidade,t.unidadeNome??"",ft[$e(t)],Io(t.recebido),a?Io(a):"",fe(Math.round(t.duracaoMs/864e5*100)/100),jo(t.duracaoMs),t.pendenteRecebimento?"":me(t.usuarioRecebeu,t.usuarioRecebeuNome),me(t.usuarioEnviou,t.usuarioEnviouNome),t.origem??"",t.destinos.join(", "),String(t.documentos.length),t.documentos.map(n=>`${ze(n)} (${ut(n.em)})`).join(" | ")])}return ss(r)}function ms(o){return`historico-${o.replace(/[^0-9A-Za-z.-]+/g,"_").replace(/^_+|_+$/g,"")||"processo"}.csv`}function fs(o,e,r,t="text/csv;charset=utf-8"){let a=o.defaultView??window,n=a.URL.createObjectURL(new a.Blob([r],{type:t})),i=o.createElement("a");return i.href=n,i.download=e,i.style.display="none",o.body.append(i),i.click(),i.remove(),a.setTimeout(()=>a.URL.revokeObjectURL(n),3e4),n}var Zu="spro-g-impressao";function Yu(o,e="mes"){let r=br(o.passagens),t=gt(o.passagens),a=[...o.passagens].sort((c,l)=>c.recebido.getTime()-l.recebido.getTime()),n=d("table",{class:"spro-g-tabela"},d("thead",{},d("tr",{},...["Unidade","Situa\xE7\xE3o","Recebido em","Enviado em","Dura\xE7\xE3o","Documentos"].map(c=>d("th",{},c)))),d("tbody",{},...a.map(c=>d("tr",{},d("td",{},c.unidade),d("td",{},ft[$e(c)]),d("td",{},Io(c.recebido)),d("td",{},c.remetido??c.enviouEm?Io(c.remetido??c.enviouEm):""),d("td",{},jo(c.duracaoMs)),d("td",{},String(c.documentos.length)))))),i=d("table",{class:"spro-g-tabela"},d("thead",{},d("tr",{},...["Unidade","Dias","% do total","Passagens"].map(c=>d("th",{},c)))),d("tbody",{},...t.map(c=>d("tr",{},d("td",{},vt(c)),d("td",{},fe(c.dias)),d("td",{},`${fe(c.percentual)}%`),d("td",{},String(c.passagens)))))),s=ht(o.passagens,e,{agora:o.agora,larguraAlvo:1e3});return d("div",{class:Zu,"aria-hidden":"true"},d("h1",{},`Hist\xF3rico de tramita\xE7\xE3o - processo ${o.protocolo}`),d("p",{class:"spro-g-impressao-sub"},`${r.passagens} passagem(ns) por ${r.unidades} unidade(s); tempo corrido: ${jo(r.corridoMs)} (${fe(pt(r.corridoMs))} dias).${o.coletadoEm?` Hist\xF3rico coletado em ${Io(o.coletadoEm)}.`:""}`),d("div",{class:"spro-g-impressao-grafico"},s),d("h2",{},"Passagens"),n,d("h2",{},"Tempo por unidade"),i)}function gs(o,e,r="mes"){let t=o.defaultView??window,a=Yu(e,r);o.body.append(a),o.documentElement.setAttribute("data-spro-imprimindo","1");let n=()=>{a.remove(),o.documentElement.removeAttribute("data-spro-imprimindo"),t.removeEventListener("afterprint",n)};t.addEventListener("afterprint",n);try{t.print()}finally{t.setTimeout(n,3e4)}}var bt=o=>o<6e4?"agora h\xE1 pouco":`h\xE1 ${jo(o)}`,vs=(o,e,r)=>({andamentos:o,coletadoEm:e,passagens:Hi(o,r)}),Ku=o=>!!o&&typeof o=="object"&&o.codigo==="CANCELADO";function hs(o){let{ctx:e}=o,r=e.sigiloso?{tipo:"sigiloso"}:{tipo:"coletando",feito:0,total:0,cancelando:!1},t=o.aba??"gantt",a=o.escala??null,n=null,i=!1,s=null,c=`spro-g-visao-${Math.floor(Math.random()*1e6)}`,l=d("div",{class:"spro-g-visao"}),u=()=>{if(r.tipo==="pronto")return r.dados;if(r.tipo==="coletando"||r.tipo==="erro"||r.tipo==="cancelado")return r.anterior};async function p(D){if(i||e.sigiloso)return;let q=u();n?.abort();let M=new AbortController;n=M,r={tipo:"coletando",feito:0,total:0,cancelando:!1,...q?{anterior:q}:{}},X();try{let T=await _e(e,{sinal:M.signal,forcar:D,aoProgresso:(v,w)=>{i||n!==M||r.tipo!=="coletando"||(r={...r,feito:v,total:w},Z())}});if(i||n!==M)return;r={tipo:"pronto",dados:vs(T.andamentos,T.coletadoEm,e.agora())}}catch(T){if(i||n!==M)return;T instanceof he?r={tipo:"sigiloso"}:Ku(T)||M.signal.aborted?r={tipo:"cancelado",...q?{anterior:q}:{}}:r={tipo:"erro",mensagem:ko(T),...q?{anterior:q}:{}}}finally{n===M&&(n=null)}X()}function m(){r.tipo!=="coletando"||!n||(r={...r,cancelando:!0},X(),n.abort())}let f=d("button",{type:"button",role:"tab",id:`${c}-aba-gantt`,"aria-controls":`${c}-painel`},"Gantt"),h=d("button",{type:"button",role:"tab",id:`${c}-aba-tempo`,"aria-controls":`${c}-painel`},"Tempo por unidade"),b=d("div",{class:"spro-segmentado spro-g-abas",role:"tablist","aria-label":"Vis\xF5es do hist\xF3rico"},f,h),g=d("span",{class:"spro-g-situacao",role:"status","aria-live":"polite"}),E=d("div",{class:"spro-g-progresso"}),x=d("div",{class:"spro-g-aviso",role:"status"}),C=d("div",{class:"spro-g-painel",role:"tabpanel",id:`${c}-painel`}),O=d("button",{type:"button",class:"spro-botao"},W("atualizar",15),"Atualizar"),S=d("button",{type:"button",class:"spro-botao"},W("planilha",15),"Exportar CSV"),I=d("button",{type:"button",class:"spro-botao"},W("imprimir",15),"Imprimir"),z=d("div",{class:"spro-g-rodape"},d("span",{class:"spro-g-frescor"}),O,S,I);l.append(d("div",{class:"spro-g-topo"},b,g),E,x,C,z);let Q=(D,q=!1)=>{t=D,X(),q&&(D==="gantt"?f:h).focus()};f.addEventListener("click",()=>Q("gantt")),h.addEventListener("click",()=>Q("tempo")),b.addEventListener("keydown",D=>{let q=D.key;(q==="ArrowRight"||q==="ArrowLeft"||q==="Home"||q==="End")&&(D.preventDefault(),Q(q==="Home"?"gantt":q==="End"||t==="gantt"?"tempo":"gantt",!0))}),O.addEventListener("click",()=>void p(!0)),S.addEventListener("click",()=>{let D=u();D?.passagens.length&&(fs(e.topo,ms(e.protocolo),ps(D.passagens)),uo(e,"CSV do hist\xF3rico gerado.",2500))}),I.addEventListener("click",()=>{let D=u();D?.passagens.length&&gs(e.topo,{protocolo:e.protocolo,passagens:D.passagens,agora:ve(e.agora()),coletadoEm:ve(new Date(D.coletadoEm))})});function Z(){if(r.tipo!=="coletando")return;let{feito:D,total:q,cancelando:M}=r,T=M?"Cancelando a coleta\u2026":q>0?`Coletando o hist\xF3rico: p\xE1gina ${D} de ${q}`:"Coletando o hist\xF3rico\u2026",v=E.querySelector(".spro-g-prog-barra"),w=E.querySelector(".spro-g-prog-texto");if(w&&(w.textContent=T),v){let N=q>0?Math.round(D/q*100):0;v.setAttribute("aria-valuenow",String(N));let U=v.firstElementChild;U&&(U.style.width=q>0?`${N}%`:""),v.classList.toggle("indeterminado",q<=0)}}function Y(){if(r.tipo!=="coletando"){E.hidden=!0,E.replaceChildren();return}E.hidden=!1;let D=d("button",{type:"button",class:"spro-botao pequeno",...r.cancelando?{disabled:!0}:{}},W("cancelar",14),"Cancelar coleta");D.addEventListener("click",m),E.replaceChildren(d("div",{class:"spro-g-prog-texto","aria-live":"polite"}),d("div",{class:"spro-g-prog-barra",role:"progressbar","aria-label":"Andamento da coleta do hist\xF3rico","aria-valuemin":"0","aria-valuemax":"100"},d("span",{})),D),Z()}function A(){let D=r,q=(v,w)=>{let N=d("button",{type:"button",class:"spro-botao pequeno"},v);return N.addEventListener("click",w),N};x.className="spro-g-aviso",x.replaceChildren(),x.hidden=!0;let M=(v,w,...N)=>{x.hidden=!1,x.className=`spro-g-aviso ${v}`,x.replaceChildren(W("alerta",15),d("span",{class:"spro-g-aviso-texto"},w),...N)},T=e.agora().getTime();D.tipo==="sigiloso"?M("sigiloso","Processo sigiloso: o hist\xF3rico completo n\xE3o \xE9 coletado nem guardado pelo SEI Pro."):D.tipo==="erro"?M("erro",`N\xE3o foi poss\xEDvel coletar o hist\xF3rico. ${D.mensagem}`,q("Tentar de novo",()=>void p(!1))):D.tipo==="cancelado"?M("cancelado","Coleta cancelada.",q("Coletar de novo",()=>void p(!1))):D.tipo==="coletando"&&D.anterior&&!D.cancelando?M("desatualizado",`Mostrando o hist\xF3rico coletado ${bt(T-D.anterior.coletadoEm)} enquanto ele \xE9 atualizado.`):D.tipo==="pronto"&&T-D.dados.coletadoEm>=18e5&&M("desatualizado",`Este hist\xF3rico foi coletado ${bt(T-D.dados.coletadoEm)}.`,q("Atualizar agora",()=>void p(!0))),(D.tipo==="erro"||D.tipo==="cancelado")&&D.anterior&&M(D.tipo==="erro"?"erro":"cancelado",`${D.tipo==="erro"?`N\xE3o foi poss\xEDvel atualizar o hist\xF3rico. ${D.mensagem}`:"Atualiza\xE7\xE3o cancelada."} Mostrando o que foi coletado ${bt(T-D.anterior.coletadoEm)} (desatualizado).`,q("Tentar de novo",()=>void p(!1)))}function $(){s?.(),s=null,C.replaceChildren();let D=u();if(r.tipo==="sigiloso"){C.append(d("p",{class:"spro-g-vazio"},"Nenhum dado de tramita\xE7\xE3o \xE9 lido de processo sigiloso."));return}if(!D){C.append(d("p",{class:"spro-g-vazio"},r.tipo==="coletando"?"Coletando o hist\xF3rico do processo. Isto pode levar alguns segundos em processos grandes.":"O hist\xF3rico ainda n\xE3o foi coletado."));return}if(!D.passagens.length){C.append(d("p",{class:"spro-g-vazio"},"Este processo n\xE3o tem tramita\xE7\xE3o registrada no hist\xF3rico."));return}C.setAttribute("aria-labelledby",`${c}-aba-${t}`),C.append(t==="gantt"?R(D):V(D))}function R(D){let q=ve(e.agora());a??=rs(D.passagens,980);let M=a,T=d("div",{class:"spro-g-quadro"}),v=is(T,`${c}-dica`),w=d("div",{class:"spro-g-rolagem",tabindex:"0","aria-label":"Linha do tempo. Role para os lados e para baixo."}),N=ht(D.passagens,M,{agora:q,dica:v,aoAbrirDocumento:(F,j)=>o.abrirDocumento(F,j)});w.append(N),T.prepend(w),s=ds(N,w),w.addEventListener("scroll",()=>v.ocultar());let U=d("div",{class:"spro-segmentado",role:"group","aria-label":"Escala de tempo"});for(let F of dt){let j=d("button",{type:"button","aria-pressed":String(F.id===M),"data-escala":F.id},F.rotulo);j.addEventListener("click",()=>{if(a===F.id)return;let co=w.scrollWidth>0?w.scrollLeft/w.scrollWidth:0;a=F.id,X();let ro=C.querySelector(".spro-g-rolagem");ro&&(ro.scrollLeft=co*ro.scrollWidth)}),U.append(j)}let y=d("button",{type:"button",class:"spro-botao pequeno"},"Ir para o mais recente");y.addEventListener("click",()=>{w.scrollLeft=w.scrollWidth});let k=d("ul",{class:"spro-g-legenda","aria-label":"Legenda"},...[["concluida","Passagem conclu\xEDda"],["em-curso","Em curso"],["pendente","Aguardando recebimento"],["mantido-aberto","Remetido, mantido aberto"]].map(([F,j])=>d("li",{},d("span",{class:`spro-g-amostra ${F}`,"aria-hidden":"true"}),j)),d("li",{},d("span",{class:"spro-g-amostra losango","aria-hidden":"true"}),"Documento gerado"));return d("div",{class:"spro-g-gantt"},d("div",{class:"spro-g-ferramentas"},U,y,k),T)}function V(D){let q=gt(D.passagens),M=br(D.passagens),T=Math.max(1,...q.map(v=>v.percentual));return d("div",{class:"spro-g-tempo"},d("p",{class:"spro-g-resumo"},`${M.passagens} passagem(ns) por ${M.unidades} unidade(s). Tempo corrido do processo: ${jo(M.corridoMs)}.`),d("table",{class:"spro-g-tabela"},d("caption",{class:"spro-g-legenda-tabela"},"Tempo que o processo ficou em cada unidade, do maior para o menor"),d("thead",{},d("tr",{},d("th",{scope:"col"},"Unidade"),d("th",{scope:"col"},"Dias"),d("th",{scope:"col"},"% do total"),d("th",{scope:"col"},"Passagens"),d("th",{scope:"col","aria-hidden":"true"},""))),d("tbody",{},...q.map(v=>{let w=d("span",{class:`spro-g-barra-pct${v.emCurso?" em-curso":""}`});return w.style.width=`${Math.max(1,Math.round(v.percentual/T*100))}%`,d("tr",{},d("th",{scope:"row"},vt(v),v.emCurso?d("span",{class:"spro-g-selo-curso"},"em curso"):null),d("td",{class:"num"},fe(v.dias)),d("td",{class:"num"},`${fe(v.percentual)}%`),d("td",{class:"num"},String(v.passagens)),d("td",{class:"barra","aria-hidden":"true"},w))}))),d("p",{class:"spro-g-nota"},"Passagem em curso conta at\xE9 agora. Passagens simult\xE2neas (remessa para v\xE1rias unidades) contam cada uma na sua unidade; o percentual \xE9 sobre a soma do tempo de todas as passagens."))}function J(){let D=u(),q=r.tipo==="coletando",M=!D?.passagens.length;O.disabled=q||r.tipo==="sigiloso",S.disabled=M,I.disabled=M;let T=z.querySelector(".spro-g-frescor");T&&(T.textContent=D?`Coletado em ${Io(ve(new Date(D.coletadoEm)))} (${bt(e.agora().getTime()-D.coletadoEm)})`:"")}function X(){f.setAttribute("aria-selected",String(t==="gantt")),h.setAttribute("aria-selected",String(t==="tempo")),f.setAttribute("tabindex",t==="gantt"?"0":"-1"),h.setAttribute("tabindex",t==="tempo"?"0":"-1");let D=u();g.textContent=D?.passagens.length?`${D.passagens.length} passagem(ns)`:"",Y(),A(),$(),J()}X();let B=setInterval(()=>{i||J()},3e4);B.unref?.();let P=(async()=>{if(e.sigiloso)return;let D=await pe(e);i||(D&&!D.vale&&(r={tipo:"coletando",feito:0,total:0,cancelando:!1,anterior:vs(D.historico.andamentos,D.historico.coletadoEm,e.agora())},X()),await p(!1))})();return{el:l,estado:()=>r,destruir(){i=!0,clearInterval(B),n?.abort(),s?.()},pronta:P}}function Ju(o,e){let r=a=>a.find(n=>e.idDocumento&&n.id===e.idDocumento||e.nrSei&&n.numero===e.nrSei)??null,t=r(o.arv.documentos);return t||(o.documentos.lerDoIframe(o.doc),r(o.documentos.todos()))}function bs(o,e){let r=e.nrSei??e.titulo,t=Ju(o,e);if(!t)return uo(o,`O documento ${r} n\xE3o est\xE1 na \xE1rvore (foi exclu\xEDdo ou est\xE1 numa pasta fechada). Abra a pasta e tente de novo.`,6e3),!1;if(!t.src)return uo(o,`O documento ${r} n\xE3o tem conte\xFAdo para visualizar${t.cancelado?" (est\xE1 cancelado)":""}.`,5e3),!1;let a=d("iframe",{class:"spro-g-documento",src:t.src,"aria-label":`Conte\xFAdo do documento ${t.numero}`});return ao(o,{titulo:`${t.titulo} (${t.numero})`,icone:"documento",largura:960,conteudo:[a]}).el.classList.add("spro-g-dialogo-doc"),!0}var xs="spro-g-dialogo";function As(o,e={}){let r=o.topo.querySelector(`dialog.${xs}`);if(r)return r.querySelector("[role=tab][aria-selected=true]")?.focus(),null;let t=hs({ctx:o,abrirDocumento:n=>void bs(o,n),...e}),a=ao(o,{titulo:`Hist\xF3rico de tramita\xE7\xE3o - ${o.protocolo}`,icone:"gantt",largura:1180,conteudo:[t.el],aoFechar:()=>t.destruir()});return a.el.classList.add(xs),{...t,fechar:a.fechar}}function Es(o,e){let r=()=>{e().then(t=>{if(!t){uo({topo:o},"N\xE3o foi poss\xEDvel abrir o hist\xF3rico: a \xE1rvore do processo n\xE3o chegou.",5e3);return}As(t)}).catch(t=>console.warn("[SEI Pro] Gantt do processo:",t))};return o.addEventListener(Gr,r),()=>o.removeEventListener(Gr,r)}async function Ra(o,e){if(o.chaves){let t=(await o.chaves()).filter(a=>a.startsWith(e));return t.length?o.obter(t):{}}let r=await o.obter(null);return Object.fromEntries(Object.entries(r).filter(([t])=>t.startsWith(e)))}var Ps=0,Ds=o=>!!o&&typeof o=="object"&&typeof o.em=="number"&&!!o.fatias&&typeof o.fatias=="object",Er=class{constructor(e,r,t){this.area=e;this.escopo=r;this.id=t}get chave(){return wa(this.escopo,this.id)}async ler(){try{let e=(await this.area.obter(this.chave))[this.chave];return Ds(e)?e:null}catch{return null}}async gravar(e){if(!Sa(this.escopo))return!1;try{if(JSON.stringify(e).length>65536)return!1;await this.area.gravar({[this.chave]:e})}catch{return!1}return Ps+=1,await ip(this.area,Ps%25===0),!0}};async function ip(o,e=!1){try{if(o.chaves&&!e&&(await o.chaves()).filter(s=>s.startsWith(et)).length<=200)return 0;let r=await Ra(o,et),t=Object.entries(r).filter(([,i])=>Ds(i)).map(([i,s])=>({k:i,em:s.em,bytes:JSON.stringify(s).length})).sort((i,s)=>s.em-i.em),a=[],n=0;t.forEach((i,s)=>{n+=i.bytes,(s>=200||n>2097152)&&a.push(i.k)});for(let i of Object.keys(r))t.some(s=>s.k===i)||a.push(i);return a.length&&await o.remover(a),a.length}catch{return 0}}var ws=o=>!!o&&typeof o=="object"&&typeof o.coletadoEm=="number"&&typeof o.hash=="string"&&typeof o.total=="number"&&Array.isArray(o.andamentos),yr=class{constructor(e,r,t,a=Date.now){this.area=e;this.escopo=r;this.id=t;this.agora=a}get chave(){return Ma(this.escopo,this.id)}async ler(){try{let e=(await this.area.obter(this.chave))[this.chave];return ws(e)?e:null}catch{return null}}async gravar(e){if(!Sa(this.escopo))return!1;try{if(JSON.stringify(e).length>921600)return!1;await this.area.gravar({[this.chave]:e})}catch{return!1}return await sp(this.area,this.agora()),!0}};async function sp(o,e){try{let r=await Ra(o,Ia),t=Object.entries(r).filter(([,n])=>ws(n)).map(([n,i])=>({k:n,em:i.coletadoEm})).sort((n,i)=>i.em-n.em),a=new Set;t.forEach((n,i)=>{(i>=12||e-n.em>864e5)&&a.add(n.k)});for(let n of Object.keys(r))t.some(i=>i.k===n)||a.add(n);return a.size&&await o.remover([...a]),a.size}catch{return 0}}var dp=o=>o instanceof Error?o.message:typeof o=="string"?o:"Falha ao carregar.",qe=class{sigiloso;agora;esperar;repo;repoHistorico;historico;fatias=new Map;ouvintes=new Set;emAndamento=new Map;cache=null;espelho={em:0,fatias:{}};fila=Promise.resolve();gravando=Promise.resolve();constructor(e,r,t,a={}){this.agora=a.agora??Date.now,this.repo=new Er(e,r,t),this.repoHistorico=new yr(e,r,t,this.agora),this.esperar=a.esperar??(n=>new Promise(i=>setTimeout(i,n))),this.sigiloso=a.sigiloso??!1}ler(e){return this.fatias.get(e)??{estado:"carregando",em:0}}renotificar(e){for(let r of[...this.ouvintes])try{r(e)}catch{}}async lerGuardada(e){let r=this.ler(e).dado;return r!==void 0||this.sigiloso?r:(await this.carregarCache())?.fatias[e]?.dado}definir(e,r){if(this.fatias.set(e,r),this.renotificar(e),r.estado==="pronto"&&r.dado!==void 0){let t=r.dado;this.gravando=this.gravando.then(()=>this.guardar(e,t,r.em)).catch(()=>{})}}aoMudar(e){return this.ouvintes.add(e),()=>this.ouvintes.delete(e)}carregar(e,r,t={}){let a=this.emAndamento.get(e);if(a)return a;let n=this.executar(e,r,Math.max(1,t.tentativas??2)).then(()=>this.gravando).finally(()=>this.emAndamento.delete(e));return this.emAndamento.set(e,n),n}enfileirar(e){let r=this.fila.then(e,e);return this.fila=r.catch(()=>{}),r}async executar(e,r,t){let a=this.ler(e),n={dado:a.dado,em:a.em};if(n.dado===void 0&&!this.sigiloso){let s=(await this.carregarCache())?.fatias[e];s&&(n={dado:s.dado,em:s.em})}n.dado!==void 0?this.definir(e,{estado:"desatualizado",dado:n.dado,em:n.em}):this.definir(e,{estado:"carregando",em:this.agora()});let i;for(let s=0;s<t;s++){s>0&&await this.esperar(400*s);try{let c=await r();this.definir(e,{estado:"pronto",dado:c,em:this.agora()});return}catch(c){i=c}}this.definir(e,{estado:"erro",dado:n.dado,erro:dp(i),em:this.agora()})}async lerHistorico(){return this.sigiloso?null:(this.historico===void 0&&(this.historico=await this.repoHistorico.ler()),this.historico)}async guardarHistorico(e){this.sigiloso||(this.historico=e,await this.repoHistorico.gravar(e))}carregarCache(){return this.cache??=this.repo.ler().then(e=>(e&&(this.espelho=e),e)),this.cache}async guardar(e,r,t){this.sigiloso||(await this.carregarCache(),!this.sigiloso&&(this.espelho={em:t,fatias:{...this.espelho.fatias,[e]:{dado:r,em:t}}},await this.repo.gravar(this.espelho)))}};var $a=["responsaveis","bloco_interno","marcador","acompanhamento_especial","descricao","tipo_procedimento","nivel_acesso","interessados","assuntos","observacoes"],up={anotacoes:"Anota\xE7\xF5es",responsaveis:"Atribui\xE7\xE3o",bloco_interno:"Bloco Interno",marcador:"Marcador",acompanhamento_especial:"Acompanhamento Especial",tipo_procedimento:"Tipo de Procedimento",nivel_acesso:"N\xEDvel de Acesso",interessados:"Interessados",assuntos:"Assuntos",observacoes:"Observa\xE7\xF5es"},za=["Anota\xE7\xF5es","Marcador","Acompanhamento Especial","Tipo de Procedimento","Assuntos","Interessados","Atribui\xE7\xE3o","N\xEDvel de Acesso","Observa\xE7\xF5es"];function Pr(o){let e=new Set(o?.length?o:za),r=new Set(["descricao"]);for(let[t,a]of Object.entries(up))e.has(a)&&r.add(t);return r}var Ss=new Set(["descricao","interessados","assuntos","observacoes","bloco_interno"]),qa={anotacoes:["anotacao"],responsaveis:["atribuicao"],bloco_interno:["blocoInterno"],marcador:["marcador"],acompanhamento_especial:["acompanhamento"],descricao:["dadosProcesso"],tipo_procedimento:["dadosProcesso"],nivel_acesso:["dadosProcesso"],interessados:["dadosProcesso"],assuntos:["dadosProcesso"],observacoes:["dadosProcesso"]};var Ha={nota:["M3.5 2h17A1.5 1.5 0 0 1 22 3.5V14l-8 8H3.5A1.5 1.5 0 0 1 2 20.5v-17A1.5 1.5 0 0 1 3.5 2z","M22 13.4H13.4V22H14l8-8z","M21 15h-6v6z"],usuarioGravata:["M12 1.6a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2z","M7.4 12.2C4.7 13.1 3 15.4 3 18.4v2.1c0 .8.7 1.5 1.5 1.5h15c.8 0 1.5-.7 1.5-1.5v-2.1c0-3-1.7-5.3-4.4-6.2L12 17.6z","M11 13.3h2l.7 1.7-1.3 6.2-.4.4-.4-.4-1.3-6.2z"],etiquetas:["M2 3.7C2 2.8 2.8 2 3.7 2h6.1c.5 0 .9.2 1.3.5l9.4 9.4c.7.7.7 1.8 0 2.5l-5.6 5.6c-.7.7-1.8.7-2.5 0L2.5 10.6C2.2 10.2 2 9.8 2 9.3z","M7.1 5.2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8z","M13.6 2h2.2c.5 0 .9.2 1.3.5l5.1 5.1c.7.7.7 1.8 0 2.5l-5.3 5.3-1.6-1.6 4.7-4.7c.3-.3.3-.8 0-1.1z"],tag:["M3 4.5A1.5 1.5 0 0 1 4.5 3h6.6c.4 0 .8.2 1.1.4l8.4 8.4c.6.6.6 1.5 0 2.1l-6.6 6.6c-.6.6-1.5.6-2.1 0L3.4 12.1c-.3-.3-.4-.7-.4-1.1z","M7.8 6.1a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4z"],olho:["M12 4.2C6.6 4.2 2.4 8 .9 12c1.5 4 5.7 7.8 11.1 7.8s9.6-3.8 11.1-7.8C21.6 8 17.4 4.2 12 4.2z","M12 6.9a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2z","M12 9.6a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8z"],livro:["M6 2h13.5c.8 0 1.5.7 1.5 1.5V17c0 .6-.3 1.1-.8 1.3v2.4c.5.2.8.7.8 1.3 0 .8-.7 1.5-1.5 1.5H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z","M8 5.8h9v2.6H8z","M6 18.3h12.7V20.6H6A1.15 1.15 0 0 1 6 18.3z"],favorito:["M5.5 2h13c.8 0 1.5.7 1.5 1.5V22.3l-8-5.6-8 5.6V3.5C4 2.7 4.7 2 5.5 2z"],usuarios:["M9 3.4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z","M2 20.4c0-3.8 2.8-6.4 7-6.4s7 2.6 7 6.4v.2c0 .8-.6 1.4-1.4 1.4H3.4C2.6 22 2 21.4 2 20.6z","M17.2 4.6a3.3 3.3 0 1 1 0 6.6c-.4 0-.8-.1-1.2-.2a5.6 5.6 0 0 0 0-5.6c.4-.5.7-.8 1.2-.8z","M17.6 13.2c2.4.5 4.4 2.4 4.4 5.4v2c0 .8-.6 1.4-1.4 1.4h-2.7c.3-.4.5-.9.5-1.4v-.2c0-2.4-.8-4.4-2.1-5.8.4-.5.8-1 1.3-1.4z"],balaoPontos:["M12 2.4c-5.8 0-10.5 3.8-10.5 8.6 0 2.2 1 4.2 2.8 5.7-.2 1.5-.8 2.8-1.7 3.9-.3.3 0 .8.4.8 2.2 0 4.1-.9 5.4-1.8.9.2 1.7.3 2.6.3 5.8 0 10.5-3.9 10.5-8.9S17.8 2.4 12 2.4z","M7.4 9.7a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z","M12 9.7a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z","M16.6 9.7a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"],balao:["M4 2.5h16A2.5 2.5 0 0 1 22.5 5v10.5a2.5 2.5 0 0 1-2.5 2.5h-6.2l-5.1 4v-4H4a2.5 2.5 0 0 1-2.5-2.5V5A2.5 2.5 0 0 1 4 2.5z"],caixa:["M5.4 3h13.2c.6 0 1.2.4 1.4 1l2 7.2V19c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2v-7.8l2-7.2c.2-.6.8-1 1.4-1z","M5.4 6.2 4.2 11.2H8.8l1 2.6h4.4l1-2.6h4.6L18.6 6.2z"],globo:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M7.6 4.8 11 4.2l1.3 2.4-1.8 1.9.5 2.4-3 1-2.4-1.4-.1-2.9z","M12.8 13.6l2.8-.7 2.6 2.2-1 4-2.6 2.8-1.4-1.4.7-3.7z"],cadeado:["M5 10h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 22H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 10z","M7.5 10V7a4.5 4.5 0 0 1 9 0v3h-2.4V7a2.1 2.1 0 0 0-4.2 0v3z","M12 13.7a1.7 1.7 0 0 1 .8 3.2l.4 2.6h-2.4l.4-2.6a1.7 1.7 0 0 1 .8-3.2z"],semUsuario:["M12 1.6a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2z","M7.4 12.2C4.7 13.1 3 15.4 3 18.4v2.1c0 .8.7 1.5 1.5 1.5h15c.8 0 1.5-.7 1.5-1.5v-2.1c0-3-1.7-5.3-4.4-6.2-1.2 1.2-2.8 1.8-4.6 1.8s-3.4-.6-4.6-1.8z","M2.6 4.4 4 3l17.5 17.5-1.4 1.4z"],lapis:["M3 17.3V21h3.7L18.6 9.1l-3.7-3.7z","M21.5 6.2a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.7 3.7z"],lixeira:["M6 21c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V8H6z","M19 4h-3.5l-1-1h-5l-1 1H5v2h14z"],mais:["M10.5 3h3v7.5H21v3h-7.5V21h-3v-7.5H3v-3h7.5z"],alerta:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M10.6 6.5h2.8v7.3h-2.8z","M10.6 15.6h2.8v2.8h-2.8z"],chevron:["M3.5 8.2 5.4 6.3 12 12.9l6.6-6.6 1.9 1.9L12 16.7z"],disquete:["M17 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7z","M12 12.6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z","M5.5 5h8v4h-8z"],checkQuadro:["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z","M10.4 16.9 6.2 12.7l1.4-1.4 2.8 2.8 6-6 1.4 1.4z"],calendarioMais:["M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2z","M11 10.5h2v2.5h2.5v2H13v2.5h-2V15H8.5v-2H11z"],fechar:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M8.2 9.6 9.6 8.2 12 10.6l2.4-2.4 1.4 1.4-2.4 2.4 2.4 2.4-1.4 1.4-2.4-2.4-2.4 2.4-1.4-1.4 2.4-2.4z"],lupa:["M10.5 2a8.5 8.5 0 0 1 6.7 13.7l5.4 5.4-2.1 2.1-5.4-5.4A8.5 8.5 0 1 1 10.5 2z","M10.5 5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z"],cima:["M12 3.5 4.5 11h5v9.5h5V11h5z"],baixo:["M12 20.5 4.5 13h5V3.5h5V13h5z"]};function bo(o,e=16,r=document){let t="http://www.w3.org/2000/svg",a=r.createElementNS(t,"svg"),n={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"currentColor",stroke:"none","aria-hidden":"true",focusable:"false",class:"spro-glifo spro-icone"};for(let[s,c]of Object.entries(n))a.setAttribute(s,c);let i=r.createElementNS(t,"path");return i.setAttribute("d",Ha[o].join("")),i.setAttribute("fill-rule","evenodd"),a.append(i),a}function He(o){return d("button",{type:"button",class:`spro-p-acao${o.perigo?" perigo":""}${o.ativa?" ativa":""}`,"aria-label":o.rotulo,"aria-pressed":o.ativa===void 0?void 0:String(o.ativa),onclick:e=>{e.preventDefault(),e.stopPropagation(),o.aoClicar()}},bo(o.icone,16))}function pp(o,e){let r=o.ownerDocument,t=e.map(a=>typeof a=="string"?r.createTextNode(a):a);for(t.forEach((a,n)=>{let i=o.childNodes[n];i!==a&&(i&&i.nodeType===3&&a.nodeType===3&&i.textContent===a.textContent||o.insertBefore(a,i??null))});o.childNodes.length>t.length;)o.lastChild?.remove()}function Is(o){let e=d("div",{class:"spro-p-acoes"}),r=d("div",{class:"spro-p-corpo",id:`spro-p-corpo-${o.tipo}`,role:"region","aria-label":o.titulo}),t=bo("chevron",16),a=d("button",{type:"button",class:"spro-p-alternar","aria-controls":r.id,"aria-label":`Recolher ou expandir ${o.titulo}`},t),n=d("span",{class:"spro-p-icone","aria-hidden":"true"},bo(o.icone,16)),i=d("section",{class:"spro-p-painel","data-spro-painel":o.tipo,"data-estado":"carregando"},d("header",{},d("div",{class:"spro-p-titulo"},n,d("h3",{},o.titulo)),e,a),r),s=l=>{i.toggleAttribute("data-recolhido",!l),a.setAttribute("aria-expanded",String(l)),r.hidden=!l};s(o.aberto),a.addEventListener("click",()=>{let l=i.hasAttribute("data-recolhido");s(l),o.aoAlternar(l)});let c=o.icone;return{el:i,definirAberto:s,atualizar(l,u){i.setAttribute("data-estado",l),u.icone&&u.icone!==c&&(c=u.icone,n.replaceChildren(bo(u.icone,16))),e.replaceChildren(...(u.acoes??[]).map(He)),pp(r,u.corpo.filter(p=>p!=null&&p!==!1))}}}var mp="configViewFlashPanelArvorePro",xt="optionsPro";function At(o,e){try{let r=o.getItem(e);return r?JSON.parse(r):null}catch{return null}}function Dr(o){let e=At(o,mp);if(!Array.isArray(e)||!e.length)return null;let r=e.map(t=>Array.isArray(t)?t[0]:t).filter(t=>typeof t=="string");return r.length?r:null}function Ve(o){let e=At(o,xt);return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}function Be(o,e){let r=Ve(o)[e];if(r!=null)return r;let t=At(o,e);if(t!==null)return t;try{let a=o.getItem(e);return a==="enabled"||a==="disabled"?a:void 0}catch{return}}function Cs(o,e,r){let t=Ve(o);t[e]=r,o.setItem(xt,JSON.stringify(t));try{o.removeItem?.(e)}catch{}}function Ae(o){return Be(o,"optionsFlashMenu_panelinfo")!=="disabled"}function Os(o,e){return Ve(o)[`panelDadosArvorePro_${e}`]!=="hide"}function Ls(o,e,r){try{let t=Ve(o);t[`panelDadosArvorePro_${e}`]=r?"visible":"hide",o.setItem(xt,JSON.stringify(t))}catch{}}function Fe(o,e){let r=At(o,e);if(!Array.isArray(r)||!r.length)return null;let t=r.map(a=>Array.isArray(a)?a[0]:a).filter(a=>typeof a=="string");return t.length?t:null}function wr(o,e){return Be(o,`optionsFlashMenu_${e}`)!=="disabled"}var Ms=o=>o===!0||o==="true";function Ts(o){let e=Ve(o);return{tramitadoNaUnidade:Ms(e.panelDadosArvoreInteressados_tramiteUnidade),mesmaNatureza:Ms(e.panelDadosArvoreInteressados_mesmaNatureza)}}function ks(o,e){try{let r=Ve(o);r.panelDadosArvoreInteressados_tramiteUnidade=e.tramitadoNaUnidade,r.panelDadosArvoreInteressados_mesmaNatureza=e.mesmaNatureza,o.setItem(xt,JSON.stringify(r))}catch{}}var fp=/[\u0300-\u036f]/g,yt=o=>o.normalize("NFD").replace(fp,"");var Sr=o=>String(o).padStart(2,"0"),Et=/(\d{1,2})\/(\d{1,2})\/(\d{4})/,Ns=/(\d{1,2}):(\d{2})/;function Ir(o){let e=(o??"").replace(/\\r\\n/g,`
`).replace(/\r\n?/g,`
`).trim(),r=yt(e),t=r.length===e.length?r:e,a=Et.exec(t);if(!a)return{prazo:null,texto:e};let n=Ns.exec(t.slice(a.index+a[0].length))??Ns.exec(t),i=/(^|\s)ate\s+\d{1,2}\/\d{1,2}\/\d{4}/i.test(t),s=`${a[3]}-${Sr(Number(a[2]))}-${Sr(Number(a[1]))}`,c=n?`${Sr(Number(n[1]))}:${n[2]}`:"23:59",l=/(?:ate\s+)?\d{1,2}\/\d{1,2}\/\d{4}(?:\s+\d{1,2}:\d{2})?/i.exec(t),u=l?`${e.slice(0,l.index)} ${e.slice(l.index+l[0].length)}`.replace(/[ \t]{2,}/g," ").trim():e;return{prazo:{data:s,hora:c,vencimento:i},texto:u}}function Rs(o){let e=o.texto.trim();if(!o.prazo)return e;let[r,t,a]=o.prazo.data.split("-"),n=`${o.prazo.vencimento?"Ate ":""}${a}/${t}/${r} ${o.prazo.hora||"23:59"}`;return e?`${n}
${e}`:n}var gp=864e5;function Ue(o,e){let[r,t,a]=o.data.split("-").map(Number),[n,i]=o.hora.split(":").map(Number),s=new Date(r??1970,(t??1)-1,a??1,n??23,i??59),c=new Date(e.getFullYear(),e.getMonth(),e.getDate()),l=new Date(s.getFullYear(),s.getMonth(),s.getDate()),u=Math.round((l.getTime()-c.getTime())/gp);return u===0?{rotulo:s.getTime()<e.getTime()&&o.vencimento?"venceu hoje":"hoje",nivel:s.getTime()<e.getTime()&&o.vencimento?"vencido":"atencao"}:u>0?{rotulo:u===1?"amanh\xE3":`em ${u} dias`,nivel:u<=2?"atencao":"ok"}:{rotulo:u===-1?"ontem":`h\xE1 ${-u} dias`,nivel:o.vencimento?"vencido":"atencao"}}function Pt(o){let[e,r,t]=o.data.split("-");return`${t}/${r}/${e}`}function $s(o){let e=/infraArvoreAcao\("CONTROLEPRAZO","[^"]*","[^"]*","(?:[^"\\]|\\.)*",(?:null|"(?:[^"\\]|\\.)*"),"((?:[^"\\]|\\.)*)"/.exec(o);if(!e?.[1])return null;let r=/(\d{2}\/\d{2}\/\d{4})\s*\(([^)]*)\)/.exec(e[1].replace(/\\n/g," "));if(!r?.[1]||r[2]===void 0)return null;let t=r[2].toLowerCase(),a=t.startsWith("atrasado")?"vencido":t.startsWith("conclu")?"concluido":"ok";return{data:r[1],estado:r[2],nivel:a}}var Ee=500,zs=/^\s*\[( |x|X)\]\s?/;function Dt(o){return o.replace(/\r\n?/g,`
`).split(`
`).map(e=>{let r=zs.exec(e);return r?{texto:e.slice(r[0].length),marca:r[1]===" "?"aberto":"feito"}:{texto:e,marca:null}})}function qs(o){return o.map(e=>e.marca===null?e.texto:`${e.marca==="feito"?"[X]":"[ ]"} ${e.texto}`).join(`
`)}function Hs(o,e){let r=Dt(o),t=r[e];return!t||t.marca===null?o:(t.marca=t.marca==="aberto"?"feito":"aberto",qs(r))}function Vs(o,e,r){let t=Dt(o),a=t.slice(e,r+1),n=a.length>0&&a.every(i=>i.marca!==null);for(let i of a)i.marca=n?null:i.marca??"aberto";return qs(t)}function wt(o,e){let r=0,t=Math.min(Math.max(e,0),o.length);for(let a=0;a<t;a++)o[a]===`
`&&(r+=1);return r}function Ge(o,e){let r=0;for(let t=0;t<o.length;t++){if(r===e)return t;o[t]===`
`&&(r+=1)}return o.length}function Bs(o,e,r,t){let a=o.replace(/\r\n?/g,`
`).split(`
`);if(e<0||r>=a.length||e>r||(t===-1?e===0:r===a.length-1))return null;let n=a.slice(e,r+1);if(t===-1){let s=a[e-1];return a.splice(e-1,n.length+1,...n,s),{texto:a.join(`
`),de:e-1,ate:r-1}}let i=a[r+1];return a.splice(e,n.length+1,i,...n),{texto:a.join(`
`),de:e+1,ate:r+1}}function Fs(o,e){let r=Ge(o,wt(o,e)),t=o.indexOf(`
`,r),a=t===-1?o.length:t,n=o.slice(r,a),i=zs.exec(n);if(!i||e<r+i[0].length)return null;if(n.slice(i[0].length).trim()===""&&e>=a)return{texto:`${o.slice(0,r)}${o.slice(a)}`,pos:r};let c=o.slice(0,e),l=o.slice(e);return{texto:`${c}
[ ] ${l.replace(/^[ \t]+/,"")}`,pos:c.length+5}}function vp(o){let e=Et.exec(yt(o));return e?`${Sr(Number(e[1]))}/${Sr(Number(e[2]))}/${e[3]}`:null}function Us(o,e){let[r,t,a]=e.split("-"),n=`${a}/${t}/${r}`;return Et.test(o)?o.replace(Et,n):o.trim()?`${o.replace(/\s+$/,"")} ${n}`:n}function Mr(o){let e=vp(o);if(!e)return null;let[r,t,a]=e.split("/");return`${a}-${t}-${r}`}function Vo(o,e){return o.toLowerCase().includes(`(${e.toLowerCase()})`)}function Gs(o,e){return Vo(o,e)?o.replace(new RegExp(`\\(${e}\\)`,"ig"),"").replace(/\s{2,}/g," ").trim():`${o} (${e})`.trim()}function _s(o){return o.replace(/\r\n?/g,`
`).split(`
`).filter(e=>e.trim().charAt(0)!=="#").map(e=>e.trim()).filter(Boolean).join(" ")}function js(o,e,r){return[{unidade:e,observacao:_s(o)},...r.map(a=>({unidade:a.unidade,observacao:_s(a.observacao)}))].filter(a=>a.observacao)}function Ws(o){let e=/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/.exec(o);return e?`${e[3]}/${e[2]}/${e[1]} ${e[4]}:${e[5]}`:""}function Qs(o){let e=/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/.exec(o);return e?`${e[3]}-${e[2]}-${e[1]}T${e[4]??"00"}:${e[5]??"00"}`:""}function Zs(o,e){let r=o.trim();return e?`${r} ["Reabertura": "${e}"]`.trim().slice(0,500):r}function Ys(o,e){let r=/\s*\(atribu.do para [^)]*\)/i;return e===null?o.replace(r,""):r.test(o)?o.replace(r,` (atribu\xEDdo para ${e})`):o.replace(/(\.?)\s*$/,` (atribu\xEDdo para ${e})$1`)}function Xs(o){return o.includes("(")?o.split("(").map(e=>e.trim().replace(/\)\s*$/,"").replace(")","").trim()).filter(Boolean):[o.trim()]}function hp(o=2){return d("div",{class:"spro-p-esqueleto","aria-busy":"true","aria-label":"Carregando"},...Array.from({length:o},(e,r)=>d("span",{class:"spro-p-barra",style:r===o-1&&o>1?"width:62%":void 0})))}function Ks(o,e){return d("div",{class:"spro-p-erro",role:"alert"},d("span",{class:"spro-p-erro-texto"},W("alerta",13),o||"N\xE3o foi poss\xEDvel carregar."),d("button",{type:"button",class:"spro-p-link",onclick:e},"Tentar de novo"))}function ye(o,...e){return d("div",{class:"spro-p-vazio"},o,...e)}function Wo(o){return d("div",{class:"spro-p-nota"},o)}function Jo(o,e,r,t=2){if(o.dado===void 0)return o.estado==="erro"?[Ks(o.erro??"",e)]:[hp(t)];let a=r(o.dado);return o.estado==="erro"?[...a,Ks(o.erro?`N\xE3o foi poss\xEDvel atualizar: ${o.erro}`:"N\xE3o foi poss\xEDvel atualizar.",e)]:a}var bp={amarelo:"#fff200",amarelo_claro:"#dde134",amarelo_ouro:"#f7b431",azul:"#4285f4",azul_ceu:"#009df2",azul_marinho:"#002d9e",azul_riviera:"#205d8c",bege:"#f8d396",branco:"#ffffff",bronze:"#a56738",champagne:"#e0a076",ciano:"#00ffff",cinza:"#c0c0c0",cinza_escuro:"#527b79",laranja:"#ff5f00",lilas:"#c892d8",marrom:"#61280a",ouro:"#a7790b",prata:"#81979d",preto:"#000000",rosa:"#ff1cae",rosa_claro:"#ffa7dc",roxo:"#68339b",tijolo:"#c35107",verde:"#00ff00",verde_abacate:"#00a884",verde_agua:"#00c4ba",verde_amazonas:"#007725",verde_escuro:"#004225",verde_turquesa:"#00858a",vermelho:"#ff4545",vinho:"#633039"},Js="#9aa3ac";function xp(o){let e=/marcador_([a-z_]+)\.(?:svg|png)/i.exec(o??"");return e?.[1]?e[1].toLowerCase():null}var oc=o=>{let e=o.length===4?`#${[...o.slice(1)].map(r=>r+r).join("")}`:o;return[1,3,5].map(r=>Number.parseInt(e.slice(r,r+2),16))};function Ap(o){let[e,r,t]=oc(o).map(a=>{let n=a/255;return n<=.03928?n/12.92:((n+.055)/1.055)**2.4});return .2126*e+.7152*r+.0722*t}var Ep=o=>`#${o.map(e=>Math.round(e).toString(16).padStart(2,"0")).join("")}`;function yp(o,e){return Ep(oc(o).map(r=>r+(255-r)*e))}function Pp(o){let e=xp(o),r=e?bp[e]:void 0;if(!r)return{nome:e,claro:Js,escuro:Js};if(e==="preto")return{nome:e,claro:r,escuro:"#d5d9de"};let t=r;for(let a=.2;Ap(t)<.17&&a<=.8;a+=.1)t=yp(r,a);return{nome:e,claro:r,escuro:t}}function je(o,e=16,r=document){let t=Pp(o),a=bo("tag",e,r);return a.setAttribute("class","spro-glifo spro-icone spro-tag"),a.setAttribute("style",`--spro-tag:${t.claro};--spro-tag-escuro:${t.escuro}`),t.nome&&a.setAttribute("data-cor",t.nome),a}function Va(o){let[e="",...r]=o.split(" - ");return r.length?{login:e.trim(),nome:r.join(" - ").trim()}:{login:o.trim(),nome:""}}function ec(o){return o.map(e=>{let{login:r,nome:t}=Va(e.texto);return t?{valor:e.valor,rotulo:r,complemento:t}:{valor:e.valor,rotulo:r}})}function rc(o,e=document){return o.map(r=>({valor:r.valor,rotulo:r.texto,marca:()=>je(r.icone,16,e)}))}function Cr(o){return o.map(e=>({valor:e.valor,rotulo:e.texto}))}function tc(o,e,r){let t=d("div",{class:"spro-p-modal-lugar"}),a=ao(o,{titulo:e?"Editar acompanhamento especial":"Acompanhamento especial",icone:"olho",largura:520,conteudo:[t]});Dp(o,a,t,e,r)}function Dp(o,e,r,t,a){let n,i=ae({rotulo:"Grupo",vazio:"(sem grupo)",dicaBusca:"Buscar grupo\u2026",carregar:async()=>{let f=await o.op.opcoesAcompanhamento();return n=f.atual,[{valor:"",rotulo:"(sem grupo)"},...Cr(f.grupos)]},valor:()=>n}),s=d("textarea",{class:"spro-campo",rows:"3",maxlength:"450",placeholder:"Observa\xE7\xE3o"});s.value=t?t.observacao??"":a.slice(0,450);let c=o.reaberturaProgramada||!!t?.reabertura,l=le("Reabertura programada",!!t?.reabertura,f=>u.hidden=!f),u=d("input",{type:"datetime-local",class:"spro-campo","aria-label":"Data e hora da reabertura",hidden:!t?.reabertura});u.value=t?.reabertura?Qs(t.reabertura):"";let p=Oo("Salvar",()=>void m()),m=async()=>{if(c&&l.input.checked&&!u.value){e.erro("Informe a data da reabertura.");return}let f=Zs(s.value,c&&l.input.checked?Ws(u.value):null);await e.gravar(()=>o.op.acompanhar({grupo:i.valor(),observacao:f}),[p])&&o.recarregar("acompanhamento")};tt(r,c?l.el:null,c?d("div",{class:"spro-p-grade"},u):null,No("Grupo",i.el),No("Observa\xE7\xE3o",s),So(p))}var mo=(o,e)=>o.loja.ler(e);function Mo(o,e,r="",...t){return d("button",{type:"button",class:`spro-p-copiavel${r?` ${r}`:""}`,"aria-label":`Copiar: ${e}`,onclick:()=>void Di(o,e)},e,...t)}function We(o,e){return Wo(o==="consultas"?`${e}: as consultas adicionais est\xE3o desativadas nas op\xE7\xF5es do SEI Pro.`:`${e} n\xE3o est\xE1 dispon\xEDvel: o processo n\xE3o est\xE1 aberto na sua unidade.`)}var vo=(...o)=>d("div",{class:"spro-p-linha"},...o);function wp(o,e){let r=/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/.exec(o),t=r?Ue({data:`${r[3]}-${r[2]}-${r[1]}`,hora:`${r[4]??"00"}:${r[5]??"00"}`,vencimento:!1},e):null;return d("span",{class:`spro-p-chip ${t?.nivel==="vencido"?"atencao":t?.nivel??"ok"}`},W("relogio",11),`Reabertura: ${o}${t?` \xB7 ${t.rotulo}`:""}`)}var ac={tipo:"acompanhamento_especial",titulo:"Acompanhamento Especial",icone:"olho",desenhar(o){let e=mo(o,"acompanhamento"),r=mo(o,"dadosProcesso").dado,t=r?.disponivel?r.valor.especificacao:"",a=e.dado?.disponivel?e.dado.valor:null,n=!!e.dado?.disponivel&&!o.sigiloso;return{estado:e.estado,desenho:{acoes:n?[{icone:a?"lapis":"mais",rotulo:a?"Editar acompanhamento especial":"Incluir acompanhamento especial",aoClicar:()=>tc(o,a,t)}]:[],corpo:Jo(e,()=>o.recarregar("acompanhamento"),i=>{if(!i.disponivel)return[We(i.motivo,"O acompanhamento especial")];if(!i.valor)return[ye("Sem acompanhamento especial.")];let{observacao:s,grupo:c,reabertura:l}=i.valor;return[vo(Mo(o,s?`${s}${c?` (${c})`:""}`:c??"Acompanhado")),l?vo(wp(l,o.agora())):null]})}}}};var Bo=o=>o.replace(/\r\n?/g,`
`).trim(),nc=(o,e)=>(o===null||Bo(o.texto)==="")&&(e===null||Bo(e.texto)==="")?!0:o!==null&&e!==null&&Bo(o.texto)===Bo(e.texto)&&o.prioridade===e.prioridade;function ic(o,e){let r=o.doc,t=e.confirmar??((_,G)=>de(o,_,G)),a=e.ambiente??{focoEmOutroQuadro:()=>{let _=o.topo.activeElement,G=r.defaultView?.frameElement??null;return!!_&&_.tagName==="IFRAME"&&_!==G&&_.getClientRects().length>0},ativo:()=>r.activeElement},n=e.inicial&&Bo(e.inicial.texto)?e.inicial:null,i=n?.prioridade??!1,s="editando",c=!1,l=!1,u=0,p=0,m=_=>Date.now()-_<1500,f=!1,h,b,g=d("textarea",{class:"spro-p-post-it-texto",rows:"4",maxlength:String(Ee),"aria-label":"Anota\xE7\xE3o",placeholder:"Escreva a anota\xE7\xE3o"});g.value=n?.texto??"";let E=d("span",{class:"spro-p-contador"}),x=d("span",{class:"spro-p-post-it-situacao",role:"status","aria-live":"polite"}),C=d("span",{class:"spro-p-post-it-aviso-texto"}),O=d("button",{type:"button",class:"spro-p-link spro-p-post-it-tentar"},"Tentar de novo"),S=d("div",{class:"spro-p-post-it-aviso erro",role:"alert",hidden:!0},C,O),I=d("button",{type:"button",class:"spro-p-link spro-p-post-it-tentar"},"Usar a vers\xE3o do SEI"),z=d("div",{class:"spro-p-post-it-aviso desatualizado",role:"status",hidden:!0},d("span",{class:"spro-p-post-it-aviso-texto"},"Esta anota\xE7\xE3o mudou no SEI enquanto voc\xEA editava. Se salvar, a sua vers\xE3o substitui a do SEI."),I),Q=(_,G,oo,xo="")=>d("button",{type:"button",class:`spro-p-post-it-botao${oo?"":" so-icone"}${xo?` ${xo}`:""}`,"aria-label":_},bo(G,16),oo?d("span",{class:"spro-p-post-it-botao-texto"},oo):null),Z=Q("Salvar anota\xE7\xE3o","disquete","Salvar","primario"),Y=Q("Prioridade","alerta","Prioridade","prioridade");Y.setAttribute("aria-pressed",String(i));let A=Q("Transformar as linhas selecionadas em checklist","checkQuadro","Checklist"),$=Q("Subir as linhas selecionadas","cima",null),R=Q("Descer as linhas selecionadas","baixo",null),V=d("input",{type:"date",class:"spro-p-post-it-data","aria-label":"Data para inserir na anota\xE7\xE3o"});V.value=Mr(g.value)??"";let J=Q("Remover anota\xE7\xE3o","lixeira",null,"perigo"),X=Q("Descartar altera\xE7\xF5es (Esc)","fechar",null),B=d("div",{class:"spro-p-post-it-barra",role:"toolbar","aria-label":"Ferramentas da anota\xE7\xE3o"},Z,Y,A,$,R,d("span",{class:"spro-p-post-it-data-rotulo"},bo("calendarioMais",16),V),d("span",{class:"spro-p-post-it-espaco"}),n?J:null,X),P=d("div",{class:"spro-p-post-it spro-p-post-it-edicao","data-estado":"editando"},g,d("div",{class:"spro-p-post-it-rodape"},E,x),z,S,B),D=()=>{let _=Bo(g.value);return _!==Bo(n?.texto??"")?!0:_===""?!1:i!==(n?.prioridade??!1)},q=()=>{let _=Ee-g.value.length;E.textContent=_<=0?"Voc\xEA atingiu o n\xFAmero m\xE1ximo de caracteres.":`${_} caracteres restantes`},M=()=>{g.style.height="auto";let _=g.scrollHeight;_&&(g.style.height=`${_}px`)},T=()=>{q(),M()},v=(_,G="")=>{s=_,P.setAttribute("data-estado",_);let oo=_==="salvando";g.readOnly=oo;for(let xo of[Z,A,$,R,J,X,Y])xo.disabled=oo;V.disabled=oo,oo?P.setAttribute("aria-busy","true"):P.removeAttribute("aria-busy"),x.textContent=oo?"Salvando\u2026":"",S.hidden=_!=="erro",C.textContent=_==="erro"?G:""},w=()=>{clearTimeout(h),r.removeEventListener("pointerdown",no,!0),r.defaultView?.removeEventListener("blur",$o)},N=_=>{f||(f=!0,w(),e.aoEncerrar(_))},U=()=>({ini:g.selectionStart??g.value.length,fim:g.selectionEnd??g.value.length}),y=(_,G=_)=>{try{g.setSelectionRange(_,G)}catch{g.selectionStart=_,g.selectionEnd=G}},k=()=>{let{ini:_,fim:G}=U(),oo=wt(g.value,_),xo=wt(g.value,G),To=G>_&&Ge(g.value,xo)===G&&xo>oo?xo-1:xo;return{de:oo,ate:To}},F=async()=>{if(f||s==="salvando")return;let _=Bo(g.value).slice(0,Ee);if(!D()&&s!=="erro"){N({gravou:!1});return}if(_===""){if(!n){N({gravou:!1});return}c=!0;let oo=await t("Tem certeza que deseja remover esta anota\xE7\xE3o?","Remover");if(c=!1,!oo){g.focus();return}}let G=_===""?!1:i;v("salvando");try{await o.op.anotar({texto:_,prioridade:G})}catch(oo){v("erro",ko(oo)),g.focus();return}v("editando"),n=_===""?null:{texto:_,prioridade:G},N({gravou:!0,valor:n})},j=async()=>{if(!(f||s==="salvando")){if(D()){c=!0;let _=await t("Descartar as altera\xE7\xF5es desta anota\xE7\xE3o?","Descartar");if(c=!1,!_){g.focus();return}}N({gravou:!1})}},co=async()=>{if(f||s==="salvando"||!n)return;c=!0;let _=await t("Tem certeza que deseja remover esta anota\xE7\xE3o?","Remover");if(c=!1,!_){g.focus();return}v("salvando");try{await o.op.anotar({texto:"",prioridade:!1})}catch(G){v("erro",ko(G));return}v("editando"),n=null,N({gravou:!0,valor:null})},ro=()=>{clearTimeout(h),h=setTimeout(()=>{if(f||c||l||s!=="editando")return;let _=a.ativo();if(_&&P.contains(_))return;let G=m(p)&&a.focoEmOutroQuadro();if(!(!m(u)&&!G)){if(!D()){N({gravou:!1});return}Bo(g.value)===""&&n||F()}},e.esperaSaidaMs??150)};g.addEventListener("input",()=>{T(),s==="erro"&&(S.hidden=!1)}),g.addEventListener("keydown",_=>{let G=_;if(G.key==="Escape"){G.preventDefault(),G.stopPropagation(),j();return}if(G.key==="Enter"&&(G.ctrlKey||G.metaKey)){G.preventDefault(),F();return}if(G.key==="Enter"&&!G.shiftKey&&!G.altKey&&!G.isComposing){let{ini:oo,fim:xo}=U();if(oo!==xo)return;let To=Fs(g.value,oo);if(!To||To.texto.length>Ee)return;G.preventDefault(),g.value=To.texto,y(To.pos),T();return}G.altKey&&(G.key==="ArrowUp"||G.key==="ArrowDown")&&(G.preventDefault(),io(G.key==="ArrowUp"?-1:1))});let io=_=>{let{ini:G,fim:oo}=U(),{de:xo,ate:To}=k(),zo=Bs(g.value,xo,To,_);if(!zo)return;let Rr=G-Ge(g.value,xo);g.value=zo.texto;let ga=Ge(zo.texto,zo.de);if(G===oo){let Wd=(zo.texto.split(`
`)[zo.de]??"").length;y(ga+Math.min(Rr,Wd))}else y(ga,Math.max(Ge(zo.texto,zo.ate+1)-1,ga));T(),g.focus()};Z.addEventListener("click",()=>void F()),X.addEventListener("click",()=>void j()),J.addEventListener("click",()=>void co()),$.addEventListener("click",()=>io(-1)),R.addEventListener("click",()=>io(1)),Y.addEventListener("click",()=>{i=!i,Y.setAttribute("aria-pressed",String(i)),P.classList.toggle("prioridade",i)}),P.classList.toggle("prioridade",i),A.addEventListener("click",()=>{let{de:_,ate:G}=k();g.value=Vs(g.value,_,G).slice(0,Ee),T(),g.focus()}),V.addEventListener("change",()=>{V.value&&(g.value=Us(g.value,V.value).slice(0,Ee),T())}),O.addEventListener("click",()=>void F()),I.addEventListener("click",()=>{let _=b??null;n=_&&Bo(_.texto)?_:null,g.value=n?.texto??"",i=n?.prioridade??!1,Y.setAttribute("aria-pressed",String(i)),P.classList.toggle("prioridade",i),V.value=Mr(g.value)??"",b=void 0,z.hidden=!0,P.removeAttribute("data-desatualizado"),T(),g.focus()}),P.addEventListener("pointerdown",()=>{l=!0,setTimeout(()=>{l=!1},600)});for(let _ of["pointerup","pointercancel","click"])P.addEventListener(_,()=>{l=!1});let no=_=>{P.contains(_.target)||(u=Date.now())},$o=()=>{p=Date.now(),ro()};return r.addEventListener("pointerdown",no,!0),r.defaultView?.addEventListener("blur",$o),P.addEventListener("keydown",_=>{_.key==="Tab"&&(u=Date.now())}),P.addEventListener("focusout",_=>{let G=_.relatedTarget;G&&P.contains(G)||ro()}),q(),v("editando"),M(),{el:P,texto:()=>g.value,prioridade:()=>i,sujo:D,fatiaMudou(_){if(f)return;let G=Bo(g.value)?{texto:Bo(g.value),prioridade:i}:null,oo=!nc(_,n)&&!nc(_,G);b=oo?_:void 0,z.hidden=!oo,P.toggleAttribute("data-desatualizado",oo)},focar(){g.focus(),y(g.value.length),M()},saiuDoFoco:ro,salvar:F,descartar:j,destruir(){f=!0,w()}}}async function Ba(o,e){try{await e()}catch(r){uo(o,r instanceof Error?r.message:"N\xE3o foi poss\xEDvel gravar a anota\xE7\xE3o.",7e3)}o.recarregar("anotacao")}var Or=new WeakMap;function Sp(o,e){Or.get(o)?.destruir(),Or.delete(o),e.gravou?(o.loja.definir("anotacao",{estado:"pronto",dado:{disponivel:!0,valor:e.valor},em:o.agora().getTime()}),o.recarregar("anotacao")):o.loja.renotificar("anotacao")}function St(o,e){let r=Or.get(o);if(r){r.focar();return}let t=ic(o,{inicial:e,aoEncerrar:a=>Sp(o,a)});Or.set(o,t),o.loja.renotificar("anotacao"),t.focar()}var Ip="label.item, input, a, button, textarea",sc={tipo:"anotacoes",titulo:"Anota\xE7\xF5es",icone:"nota",desenhar(o){let e=mo(o,"anotacao");if(e.dado&&!e.dado.disponivel&&e.dado.motivo==="acao")return null;let r=e.dado?.disponivel?e.dado:null,t=r?.valor??null,a=Or.get(o);return a?(a.fatiaMudou(t),{estado:e.estado,desenho:{acoes:[],corpo:[a.el]}}):{estado:e.estado,desenho:{acoes:r?t?[{icone:"alerta",rotulo:t.prioridade?"Tirar a prioridade":"Marcar como prioridade",ativa:t.prioridade,aoClicar:()=>void Ba(o,()=>o.op.alternarPrioridadeDaAnotacao())},{icone:"lapis",rotulo:"Editar anota\xE7\xE3o",aoClicar:()=>St(o,t)},{icone:"lixeira",rotulo:"Remover anota\xE7\xE3o",perigo:!0,aoClicar:()=>void de(o,"Tem certeza que deseja remover esta anota\xE7\xE3o?","Remover").then(n=>{n&&Ba(o,()=>o.op.anotar({texto:"",prioridade:!1}))})}]:[{icone:"mais",rotulo:"Adicionar anota\xE7\xE3o",aoClicar:()=>St(o,null)}]:[],corpo:Jo(e,()=>o.recarregar("anotacao"),n=>{if(!n.disponivel)return[We(n.motivo,"As anota\xE7\xF5es")];if(!n.valor)return[d("div",{class:"spro-p-vazio"},"Sem anota\xE7\xE3o."," ",d("button",{type:"button",class:"spro-p-link",onclick:()=>St(o,null)},"Adicionar anota\xE7\xE3o"))];let i=n.valor,{texto:s,prioridade:c}=i,l=Mr(s),u=l?Ue({data:l,hora:"23:59",vencimento:!0},o.agora()):null,p=Dt(s).map((m,f)=>m.marca===null?d("div",{class:"spro-p-nota-linha"},m.texto||" "):d("label",{class:`spro-p-nota-linha item${m.marca==="feito"?" feito":""}`},d("input",{type:"checkbox",checked:m.marca==="feito",onchange:()=>void Ba(o,()=>o.op.alternarItemDaAnotacao(f))}),d("span",{},m.texto)));return[d("div",{class:`spro-p-post-it editavel${c?" prioridade":""}`,onclick:m=>{m.target?.closest(Ip)||St(o,i)}},c?d("span",{class:"spro-p-chip vencido"},bo("alerta",12),"prioridade"):null,...p,l&&u?d("span",{class:`spro-p-chip ${u.nivel}`},bo("calendarioMais",12),`${Pt({data:l,hora:"23:59",vencimento:!0})} \xB7 ${u.rotulo}`):null)]})}}}};function cc(o,e,r){let t,a=ae({rotulo:"Usu\xE1rio da unidade",vazio:"Escolher um usu\xE1rio\u2026",dicaBusca:"Buscar por login ou nome\u2026",limite:150,resumo:(l,u,p)=>u===p?`${p} usu\xE1rios na unidade`:`${u} de ${p} usu\xE1rios`,carregar:async()=>{let{opcoes:l,atual:u}=await o.op.opcoesAtribuicao(),p=e.usuario?l.find(m=>Va(m.texto).login.toLowerCase()===e.usuario?.toLowerCase())?.valor:void 0;return t=u??p,ec(l)},valor:()=>t}),n=Oo("Salvar",()=>void s(a.valor(),n,i)),i=d("button",{type:"button",class:"spro-botao perigo spro-esquerda"},"Remover atribui\xE7\xE3o"),s=async(l,...u)=>{if(l===""){c.erro("Escolha um usu\xE1rio.");return}let p=l===null?void 0:a.opcoes().find(f=>f.valor===l);await c.gravar(()=>o.op.atribuir(l),u)&&r(l===null?{usuario:null}:{usuario:p?.rotulo??"",nome:p?.complemento??""})};i.addEventListener("click",()=>void s(null,n,i));let c=ao(o,{titulo:"Atribui\xE7\xE3o do processo",icone:"pessoa",conteudo:[d("div",{class:"spro-p-modal-lugar"},No("Atribuir para",a.el,e.usuario?`Hoje: ${e.usuario}`:void 0),So(e.usuario?i:null,n))]})}var lc={tipo:"responsaveis",titulo:"Atribui\xE7\xE3o",icone:"usuarioGravata",desenhar(o){let e=mo(o,"atribuicao"),r=o.unidade.sigla.toLowerCase();return{estado:e.estado,desenho:{corpo:Jo(e,()=>o.recarregar("atribuicao"),t=>t.linhas.length?t.linhas.map(a=>{let n=!a.usuario&&!o.sigiloso,i=t.editavel&&a.unidade.toLowerCase()===r;return vo(Mo(o,a.texto),n?d("span",{class:"spro-p-chip aviso"},"n\xE3o atribu\xEDdo"):null,i?He({icone:"lapis",rotulo:"Editar atribui\xE7\xE3o",aoClicar:()=>cc(o,a,s=>{let c=o.loja.ler("atribuicao");if(!c.dado)return;let l=c.dado.linhas.map(u=>u===a?{...u,usuario:s.usuario,nomeUsuario:s.nome,texto:Ys(u.texto,s.usuario)}:u);o.loja.definir("atribuicao",{estado:"pronto",em:o.agora().getTime(),dado:{...c.dado,linhas:l,usuario:s.usuario}})})}):null)}):[Wo(t.texto||"Processo sem andamento aberto.")],1)}}}};var dc={tipo:"bloco_interno",titulo:"Bloco Interno",icone:"livro",desenhar(o){let e=mo(o,"blocoInterno").dado,r=d("span",{class:"spro-p-nota",hidden:!0},"N\xE3o foi poss\xEDvel carregar o hist\xF3rico do processo."),t=(u,p)=>Cp(o,r,u,p);if(!e?.blocos||e.unidade!==o.unidade.sigla||!fr(e.coletadoEm,o.agora().getTime()))return{estado:"pronto",desenho:{corpo:[d("div",{class:"spro-p-linha"},t("Carregar do hist\xF3rico",{}),r)]}};let a=new Date(e.coletadoEm).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),n=e.blocos.filter(u=>!u.foraDaLista),i=e.blocos.filter(u=>u.foraDaLista).map(u=>u.numero),s=n.map(u=>vo(Mo(o,Vi(u))));e.blocos.length?n.length||s.push(vo(Wo("Nenhum bloco interno confirmado."))):s.push(vo(Wo("Nenhum bloco localizado."))),i.length&&s.push(vo(Wo(Mp(i))));let c=e.completo?[t("Atualizar",{todos:!0,atualizar:!0})]:[t("Atualizar",{atualizar:!0}),t("Ver todos",{todos:!0})],l=`${e.completo?"":"bloco mais recente \xB7 "}consultado \xE0s ${a}`;return{estado:"pronto",desenho:{corpo:[...s,vo(Wo(l)),d("div",{class:"spro-p-linha"},...c,r)]}}}};function Mp(o){let e=o.length>1;return`Tamb\xE9m consta ${e?`nos blocos ${o.slice(0,-1).join(", ")} e ${o.at(-1)}`:`no bloco ${o[0]}`}, ${e?"n\xE3o confirmados como blocos internos":"n\xE3o confirmado como bloco interno"}: ${e?"podem":"pode"} ser de reuni\xE3o, conclu\xEDdo${e?"s":""} ou estar fora do filtro da lista.`}function Cp(o,e,r,t){let a=d("button",{type:"button",class:"spro-p-link discreto"},r);return a.addEventListener("click",()=>{a.disabled||(a.disabled=!0,e.hidden=!0,a.textContent="Carregando\u2026",o.aoPedirBlocoInterno({...t,aoProgresso:(n,i)=>{a.textContent=`Carregando\u2026 p\xE1gina ${n} de ${i}`}}).then(n=>{a.disabled=!1,a.textContent=r,e.hidden=n}))}),a}var It=class extends Error{constructor(r,t){super(t);this.codigo=r;this.name="ErroRpc"}};function Op(o,e){let r=e.replace(/\D/g,""),t=r?o.querySelector(`tr[id="P${r}"] a[href*="procedimento_trabalhar"]`):null;if(t)return{tipo:"linha",link:t};let a=o.querySelector("#frmProtocoloPesquisaRapida"),n=o.querySelector("#txtPesquisaRapida");return a&&n?{tipo:"pesquisa",form:a,campo:n}:null}function uc(o,e,r,t){let a=Op(o,e);if(!a)throw new It("SEM_PESQUISA","Esta tela do SEI n\xE3o tem a pesquisa r\xE1pida para abrir o processo.");if(a.tipo==="linha")return t?o.defaultView?.open(a.link.href,"_blank","noopener"):a.link.click(),"linha";let n=a.form.getAttribute("target");a.campo.value=r,t&&a.form.setAttribute("target","_blank");try{typeof a.form.requestSubmit=="function"?a.form.requestSubmit():a.form.submit()}finally{n===null?a.form.removeAttribute("target"):a.form.setAttribute("target",n)}return"pesquisa"}var pc=Object.freeze({carregando:!1,erro:null,processos:[],total:null,completa:!1,vazia:!1}),mc=o=>o.idProcedimento??o.protocolo,Mt=class{constructor(e,r,t=a=>a instanceof Error?a.message:"N\xE3o foi poss\xEDvel pesquisar."){this.buscar=e;this.aoMudar=r;this.mensagemDeErro=t}estado={...pc};versao=0;controle=null;atual(){return this.estado}iniciar(){this.controle?.abort();let e=++this.versao;this.publicar({...pc,carregando:!0}),this.carregar(0,e,[])}mais(){let e=this.estado;if(e.carregando||e.completa||e.total===null)return;let r=++this.versao;this.controle?.abort(),this.publicar({...e,carregando:!0,erro:null}),this.carregar(e.processos.length,r,e.processos)}repetir(){this.estado.total===null||!this.estado.processos.length?this.iniciar():this.mais()}parar(){this.controle?.abort(),this.versao+=1}publicar(e){this.estado=e,this.aoMudar(e)}async carregar(e,r,t){let a=new AbortController;this.controle=a;try{let n=await this.buscar(e,a.signal);if(r!==this.versao)return;let i=new Set(t.map(mc)),s=[...t,...n.processos.filter(c=>!i.has(mc(c)))];this.publicar({carregando:!1,erro:null,processos:s,total:n.total,completa:s.length>=n.total||n.processos.length===0,vazia:s.length===0})}catch(n){if(r!==this.versao||a.signal.aborted)return;this.publicar({...this.estado,carregando:!1,erro:this.mensagemDeErro(n)})}}};var Lp=o=>o===1?"1 processo":`${o} processos`;function Tp(o,e){let r=d("button",{type:"button",class:"spro-p-link spro-p-proc-num","aria-label":`Abrir o processo ${o.protocolo}`},W("pasta",14),o.protocolo);r.addEventListener("click",i=>e(o,i.ctrlKey||i.metaKey)),r.addEventListener("auxclick",i=>{i.button===1&&e(o,!0)});let t=o.unidade?o.unidadeNome&&o.unidadeNome!==o.unidade?`${o.unidade} (${o.unidadeNome})`:o.unidade:"",a=o.usuario?o.usuarioNome&&o.usuarioNome!==o.usuario?`${o.usuarioNome} (${o.usuario})`:o.usuario:"",n=[t,a,o.data].filter(Boolean);return d("li",{class:"spro-p-processo"},d("div",{class:"spro-p-processo-topo"},r,o.tipoProcesso?d("span",{class:"spro-p-chip"},o.tipoProcesso):null),n.length?d("div",{class:"spro-p-processo-meta"},...n.map(i=>d("span",{},i))):null)}function fc(o,e){let r=Ts(o.armazenamento),t=le("Tramitados na unidade",r.tramitadoNaUnidade,()=>h()),a=le(e.tipoNome?`De mesmo tipo (${e.tipoNome})`:"De mesmo tipo",r.mesmaNatureza,()=>h());a.input.disabled=!e.tipo;let n=d("div",{class:"spro-p-nota",role:"status","aria-live":"polite"}),i=d("ul",{class:"spro-p-lista-processos","aria-label":`Processos de ${e.nome}`}),s=d("div",{class:"spro-p-processos-rodape"}),c=d("div",{class:"spro-p-modal-lugar"},n,i,s),l=ao(o,{titulo:"Processos do interessado",icone:"pessoa",largura:640,conteudo:[d("p",{class:"spro-p-interessado-nome"},e.nome),d("div",{class:"spro-p-ferramentas",role:"group","aria-label":"Filtros da pesquisa"},t.el,a.el),c]});l.el.classList.add("spro-p-dialogo-processos");let u=e.id,p=async()=>{if(u)return u;let g=await o.op.formularioDoProcesso(),E=g.interessados.find(x=>x.texto===e.nome)??g.interessados.find(x=>x.texto.startsWith(e.nome));if(!E)throw new Error("N\xE3o achei este interessado no cadastro do processo.");return u=E.id,E.id},m=(g,E)=>{try{uc(o.topo,g.idProcedimento??"",g.protocolo,E),E||l.fechar()}catch(x){uo(o,x instanceof Error?x.message:"N\xE3o foi poss\xEDvel abrir o processo.",6e3)}},f=new Mt(async(g,E)=>o.op.processosDoInteressado({interessadoId:await p(),inicio:g,tramitadoNaUnidade:t.input.checked,...a.input.checked&&e.tipo?{tipoProcesso:e.tipo}:{}},E),g=>b(g),te),h=()=>{ks(o.armazenamento,{tramitadoNaUnidade:t.input.checked,mesmaNatureza:a.input.checked}),f.iniciar()};function b(g){if(c.setAttribute("aria-busy",String(g.carregando)),i.replaceChildren(...g.processos.map(E=>Tp(E,m))),s.replaceChildren(),g.carregando&&!g.processos.length){n.textContent="Pesquisando os processos do interessado\u2026",i.append(d("li",{class:"spro-p-esqueleto","aria-hidden":"true"},d("span",{class:"spro-p-barra"}),d("span",{class:"spro-p-barra",style:"width:62%"})));return}if(g.erro&&!g.processos.length){n.replaceChildren();let E=d("button",{type:"button",class:"spro-p-link"},"Tentar de novo");E.addEventListener("click",()=>f.repetir()),s.append(d("div",{class:"spro-p-erro",role:"alert"},W("alerta",13),` ${g.erro} `,E));return}if(g.vazia){n.textContent="Nenhum processo encontrado. A pesquisa s\xF3 traz os que voc\xEA pode ver.";return}if(n.textContent=g.total===null?"":`${g.processos.length} de ${Lp(g.total)}.`,g.erro){let E=d("button",{type:"button",class:"spro-p-link"},"Tentar de novo");E.addEventListener("click",()=>f.repetir()),s.append(d("div",{class:"spro-p-erro",role:"alert"},W("alerta",13),` ${g.erro} `,E))}else if(!g.completa){let E=d("button",{type:"button",class:"spro-botao"},g.carregando?"Carregando\u2026":`Mais resultados (${(g.total??0)-g.processos.length} restantes)`);E.disabled=g.carregando,E.addEventListener("click",()=>f.mais()),s.append(E)}}l.el.addEventListener("close",()=>f.parar()),f.iniciar()}var Ct=class{constructor(e,r=new Map){this.negados=r;this.atuais=[...e]}atuais;novos=[];retirados=new Set;linhas(){let e=r=>{let t=this.negados.get(r);return t===void 0?{}:{negadoPor:t}};return[...this.atuais.map(r=>({item:r,estado:this.retirados.has(r.id)?"retirado":"atual",...e(r.id)})),...this.novos.map(r=>({item:r,estado:"novo"}))]}tem(e){return this.novos.some(r=>r.id===e)||this.atuais.some(r=>r.id===e)&&!this.retirados.has(e)}adicionar(e){return this.tem(e.id)?!1:this.atuais.some(r=>r.id===e.id)?(this.retirados.delete(e.id),!0):(this.novos.push({id:e.id,texto:e.texto}),!0)}alternarRetirada(e){return!this.atuais.some(r=>r.id===e)||this.negados.has(e)?!1:(this.retirados.has(e)?this.retirados.delete(e):this.retirados.add(e),!0)}removerNovo(e){let r=this.novos.findIndex(t=>t.id===e);return r<0?!1:(this.novos.splice(r,1),!0)}resultado(){return[...this.atuais.filter(e=>!this.retirados.has(e.id)),...this.novos]}mudou(){return this.retirados.size>0||this.novos.length>0}contagem(){return{atuais:this.atuais.length-this.retirados.size,retirados:this.retirados.size,novos:this.novos.length}}};var gc=o=>o.replace(/\s+/g," ").trim(),Ot=class{constructor(e){this.o=e;this.minimo=e.minimo??3,this.esperaMs=e.esperaMs??350}versao=0;controle=null;minimo;esperaMs;digitou(e){let r=gc(e),t=this.cancelar();if(!r)return this.o.aoMudar({tipo:"ocioso"});if(r.length<this.minimo)return this.o.aoMudar({tipo:"curto",falta:this.minimo-r.length});(this.o.esperar??(n=>new Promise(i=>setTimeout(i,n))))(this.esperaMs).then(()=>{t===this.versao&&this.executar(r,t)})}agora(e){let r=gc(e),t=this.cancelar();if(r.length<this.minimo)return this.o.aoMudar(r?{tipo:"curto",falta:this.minimo-r.length}:{tipo:"ocioso"});this.executar(r,t)}repetir(e){this.agora(e)}parar(){this.cancelar()}cancelar(){return this.controle?.abort(),this.controle=null,++this.versao}async executar(e,r){let t=new AbortController;this.controle=t,this.o.aoMudar({tipo:"pesquisando",termo:e});try{let a=await this.o.pesquisar(e,t.signal);if(r!==this.versao)return;this.o.aoMudar(a.length?{tipo:"resultado",termo:e,itens:a}:{tipo:"vazio",termo:e})}catch(a){if(r!==this.versao||t.signal.aborted)return;this.o.aoMudar({tipo:"erro",termo:e,mensagem:this.o.mensagemDeErro?.(a)??(a instanceof Error?a.message:"N\xE3o foi poss\xEDvel pesquisar.")})}}};var kp=o=>{let e=[];return o.novos&&e.push(`${o.novos} a acrescentar`),o.retirados&&e.push(`${o.retirados} a retirar`),e.join(", ")};function Fa(o,e){let r=d("div",{class:"spro-p-modal-lugar"},d("p",{class:"spro-p-nota"},`Carregando ${e.nomePlural} do processo\u2026`)),t=ao(o,{titulo:e.titulo,icone:e.icone,largura:560,conteudo:[r]}),a=i=>{let s=new Ct(i.atuais,i.negados),c=d("h3",{class:"spro-p-lupa-titulo"}),l=d("ul",{class:"spro-p-lista-modal","aria-label":`${e.nomePlural} no processo`}),u=d("input",{type:"search",class:"spro-campo",autocomplete:"off","aria-label":`Pesquisar ${e.nome} para adicionar`,"aria-controls":"spro-p-lupa-resultados",placeholder:"Pesquisar\u2026"}),p=d("div",{class:"spro-p-nota spro-p-lupa-estado",role:"status","aria-live":"polite"}),m=d("ul",{class:"spro-p-lista-modal spro-p-resultados",id:"spro-p-lupa-resultados","aria-label":"Resultados da pesquisa"}),f=d("span",{class:"spro-p-nota spro-p-lupa-situacao","aria-live":"polite"}),h=Oo("Salvar",()=>void O()),b={tipo:"ocioso"},g=()=>{let S=s.linhas(),I=s.contagem();c.textContent=`No processo (${I.atuais+I.novos})`,l.replaceChildren(...S.length?S.map(z=>{let Q;if(z.negadoPor)Q=d("span",{class:"spro-p-chip"},`Acrescentado por ${z.negadoPor}`);else{let Z=d("button",z.estado==="novo"?{type:"button",class:"spro-p-acao perigo","aria-label":`Desfazer a inclus\xE3o de ${z.item.texto}`}:{type:"button",class:"spro-p-acao perigo","aria-pressed":String(z.estado==="retirado"),"aria-label":`${z.estado==="retirado"?"Manter":"Retirar"} ${z.item.texto}`},z.estado==="novo"?"Desfazer":z.estado==="retirado"?"Manter":"Retirar");Z.addEventListener("click",()=>{z.estado==="novo"?s.removerNovo(z.item.id):s.alternarRetirada(z.item.id),x()}),Q=Z}return d("li",{class:"spro-p-linha-modal","data-estado":z.estado},z.estado==="novo"?d("span",{class:"spro-p-chip ok"},"Novo"):null,d("span",{class:"spro-p-texto-modal"},z.item.texto),Q)}):[d("li",{class:"spro-p-vazio"},`O processo n\xE3o tem ${e.nomePlural}.`)]),h.disabled=!s.mudou(),f.textContent=kp(I)},E=S=>{if(b=S,m.replaceChildren(),m.removeAttribute("aria-busy"),S.tipo==="ocioso")p.textContent=e.dica;else if(S.tipo==="curto")p.textContent=`Digite mais ${S.falta===1?"1 letra":`${S.falta} letras`} para pesquisar.`;else if(S.tipo==="pesquisando")p.textContent="Pesquisando\u2026",m.setAttribute("aria-busy","true");else if(S.tipo==="vazio")p.textContent=`Nenhum resultado para \u201C${S.termo}\u201D.`;else if(S.tipo==="erro"){let I=d("button",{type:"button",class:"spro-p-link"},"Tentar de novo");I.addEventListener("click",()=>C.repetir(u.value)),p.replaceChildren(W("alerta",13),` ${S.mensagem} `,I)}else{p.textContent=S.itens.length===1?"1 resultado.":`${S.itens.length} resultados.`;for(let I of S.itens){let z=s.tem(I.id),Q=d("button",{type:"button",class:"spro-p-acao","aria-label":z?`${I.texto} (j\xE1 est\xE1 no processo)`:`Adicionar ${I.texto}`},z?"No processo":"Adicionar");Q.disabled=z,Q.addEventListener("click",()=>{s.adicionar(I)&&(x(),E(b),m.querySelector("button:not([disabled])")?.focus())}),m.append(d("li",{class:"spro-p-linha-modal"},d("span",{class:"spro-p-texto-modal"},I.texto),Q))}return}},x=()=>g(),C=new Ot({pesquisar:i.pesquisar,aoMudar:E,mensagemDeErro:te,...e.esperaMs!==void 0?{esperaMs:e.esperaMs}:{}});u.addEventListener("input",()=>C.digitou(u.value)),u.addEventListener("keydown",S=>{if(S.key==="Enter")S.preventDefault(),C.agora(u.value);else if(S.key==="ArrowDown"){let I=m.querySelector("button:not([disabled])");I&&(S.preventDefault(),I.focus())}}),m.addEventListener("keydown",S=>{if(S.key!=="ArrowDown"&&S.key!=="ArrowUp")return;let I=[...m.querySelectorAll("button:not([disabled])")],z=I.indexOf(S.target);z<0||(S.preventDefault(),S.key==="ArrowDown"?I[Math.min(z+1,I.length-1)]?.focus():z===0?u.focus():I[z-1]?.focus())}),t.el.addEventListener("close",()=>C.parar());let O=async()=>{let S=s.resultado();if(e.obrigatorio&&!S.length){t.erro(e.obrigatorio);return}await t.gravar(()=>e.gravar(S),[h])&&e.depois()};r.replaceChildren(c,l,d("div",{class:"spro-p-lupa-busca"},d("label",{class:"spro-p-campo"},d("span",{class:"spro-p-campo-rotulo"},`Adicionar ${e.nome}`),u),p,m),So(f,h)),g(),E({tipo:"ocioso"}),u.focus({preventScroll:!0})},n=()=>{r.replaceChildren(d("p",{class:"spro-p-nota"},`Carregando ${e.nomePlural} do processo\u2026`)),e.carregar().then(i=>{t.el.isConnected&&a(i)}).catch(i=>{if(!t.el.isConnected)return;let s=d("button",{type:"button",class:"spro-p-link"},"Tentar de novo");s.addEventListener("click",n),r.replaceChildren(d("div",{class:"spro-p-erro",role:"alert"},W("alerta",13),` ${te(i)} `,s))})};n()}async function Np(o,e,r,t){try{let a=await o.op.formularioDoProcesso();e.el.isConnected&&await t(a)}catch(a){e.erro(a instanceof Error?a.message:"N\xE3o foi poss\xEDvel carregar o formul\xE1rio do processo."),r.replaceChildren()}}var _p=o=>d("div",{class:"spro-p-modal-lugar"},d("p",{class:"spro-p-nota"},o));function Lt(o,e){let r=d("input",{type:"text",class:"spro-campo",maxlength:"100","aria-label":"Especifica\xE7\xE3o"});r.value=e.especificacao;let t=Oo("Salvar",()=>void n()),a=ao(o,{titulo:"Editar especifica\xE7\xE3o do processo",icone:"documento",conteudo:[No("Especifica\xE7\xE3o",r),So(t)]});r.addEventListener("keydown",i=>{i.key==="Enter"&&(i.preventDefault(),n())});let n=async()=>{await a.gravar(()=>o.op.alterarProcesso({especificacao:r.value.trim()}),[t])&&o.recarregar("dadosProcesso")}}function Tt(o,e){let r,t=ae({rotulo:"Tipo de processo",vazio:"Escolher o tipo\u2026",dicaBusca:"Buscar tipo de processo\u2026",limite:150,resumo:(i,s,c)=>s===c?`${c} tipos`:`${s} de ${c} tipos`,carregar:async()=>{let i=await o.op.formularioDoProcesso();return r=i.tipoAtual??i.tipos.find(s=>s.texto===e)?.valor,Cr(i.tipos)},valor:()=>r}),a=Oo("Salvar",async()=>{if(!t.valor()){n.erro("Escolha um tipo.");return}await n.gravar(()=>o.op.alterarProcesso({tipo:t.valor()}),[a])&&o.recarregar("dadosProcesso")}),n=ao(o,{titulo:"Editar tipo de processo",icone:"pasta",conteudo:[d("div",{class:"spro-p-modal-lugar"},No("Tipo de processo",t.el),So(a))]})}function kt(o){let e=_p("Carregando o formul\xE1rio do processo\u2026"),r=ao(o,{titulo:"Editar n\xEDvel de acesso",icone:"cadeado",conteudo:[e]});Np(o,r,e,t=>{let a=t.nivel==="1"?"restrito":"publico",n=["publico","restrito"].map(u=>d("button",{type:"button",role:"radio","aria-checked":String(u===a),"data-nivel":u},u==="publico"?"P\xFAblico":"Restrito")),i=d("div",{class:"spro-segmentado",role:"radiogroup","aria-label":"N\xEDvel de acesso"},...n),s=ae({rotulo:"Hip\xF3tese legal",vazio:"Escolher a hip\xF3tese legal\u2026",dicaBusca:"Buscar hip\xF3tese legal\u2026",limite:150,adiar:!0,carregar:async()=>Cr(await t.hipoteses("1")),valor:t.hipoteseAtual}),c=d("div",{class:"spro-p-modal-lugar",hidden:a!=="restrito"},No("Hip\xF3tese legal",s.el));for(let u of n)u.addEventListener("click",()=>{a=u.getAttribute("data-nivel")==="restrito"?"restrito":"publico";for(let p of n)p.setAttribute("aria-checked",String(p===u));c.hidden=a!=="restrito",a==="restrito"&&s.carregarAgora()});a==="restrito"&&s.carregarAgora();let l=Oo("Salvar",async()=>{if(a==="restrito"&&!s.valor()){r.erro("Escolha a hip\xF3tese legal.");return}await r.gravar(()=>o.op.alterarProcesso(a==="restrito"?{nivel:a,hipotese:s.valor()}:{nivel:a}),[l])&&o.recarregar("dadosProcesso")});e.replaceChildren(i,c,So(l))})}function Nt(o,e){let r=d("textarea",{class:"spro-campo",rows:"5",maxlength:"1000","aria-label":"Observa\xE7\xF5es desta unidade"});r.value=e.observacoes;let t=Oo("Salvar",()=>void n()),a=ao(o,{titulo:"Observa\xE7\xF5es desta unidade",icone:"nota",conteudo:[No("Observa\xE7\xF5es",r,"Linhas que come\xE7am com # s\xE3o etiquetas e n\xE3o aparecem no painel."),So(t)]}),n=async()=>{await a.gravar(()=>o.op.alterarProcesso({observacoes:r.value.trim()}),[t])&&o.recarregar("dadosProcesso")}}var vc=(o,e)=>async()=>{let r=await o.op.formularioDoProcesso();return e==="assuntos"?{atuais:r.assuntos,negados:r.assuntosNegados,pesquisar:(t,a)=>r.pesquisarAssuntos(t,a)}:{atuais:r.interessados,negados:r.interessadosNegados,pesquisar:(t,a)=>r.pesquisarContatos(t,a)}};function _t(o){Fa(o,{titulo:"Interessados do processo",icone:"pessoa",nome:"interessado",nomePlural:"interessados",dica:"Digite o nome do contato para pesquisar.",carregar:vc(o,"interessados"),gravar:e=>o.op.alterarProcesso({interessados:e}),depois:()=>o.recarregar("dadosProcesso")})}function Rt(o){Fa(o,{titulo:"Assuntos do processo",icone:"etiqueta",nome:"assunto",nomePlural:"assuntos",dica:"Digite o c\xF3digo ou parte da descri\xE7\xE3o do assunto.",carregar:vc(o,"assuntos"),gravar:e=>o.op.alterarProcesso({assuntos:e}),depois:()=>o.recarregar("dadosProcesso"),obrigatorio:"O processo precisa ter ao menos um assunto."})}var ge=o=>{let e=mo(o,"dadosProcesso").dado;return e?.disponivel?e.valor:null},Qe=o=>!o.sigiloso&&!!ge(o)?.editavel;async function $t(o,e){let r=ge(o);if(!r)return;let t=!Vo(r.especificacao,e);try{let a=await o.op.alterarProcesso({especificacao:Gs(r.especificacao,e).slice(0,100)});uo(o,a.aplicado?e==="URGENTE"?t?"Marca de urg\xEAncia adicionada.":"Marca de urg\xEAncia removida.":t?"Marca de trancamento adicionada.":"Marca de trancamento removida.":a.resumo)}catch(a){uo(o,ko(a),7e3)}o.recarregar("dadosProcesso")}function zt(o,e,r=2){let t=mo(o,"dadosProcesso");return Jo(t,()=>o.recarregar("dadosProcesso"),a=>a.disponivel?e(a):[We(a.motivo,"Este dado")],r)}var hc={tipo:"descricao",titulo:"Especifica\xE7\xE3o",icone:"balaoPontos",desenhar(o){let e=mo(o,"dadosProcesso"),r=ge(o),t=[];return r&&Qe(o)&&(t.push({icone:"alerta",rotulo:Vo(r.especificacao,"URGENTE")?"Remover a marca de urg\xEAncia":"Marcar como urgente",ativa:Vo(r.especificacao,"URGENTE"),aoClicar:()=>void $t(o,"URGENTE")}),o.usaTrancado&&t.push({icone:"cadeado",rotulo:Vo(r.especificacao,"TRANCADO")?"Remover o trancamento":"Trancar para peticionamento intercorrente",ativa:Vo(r.especificacao,"TRANCADO"),aoClicar:()=>void $t(o,"TRANCADO")}),t.push({icone:"lapis",rotulo:"Editar especifica\xE7\xE3o",aoClicar:()=>Lt(o,{especificacao:r.especificacao,observacoes:r.observacoes,nivel:r.nivel})})),{estado:e.estado,desenho:{acoes:t,corpo:zt(o,a=>[vo(Mo(o,a.valor.especificacao||"(sem especifica\xE7\xE3o)",`${Vo(a.valor.especificacao,"URGENTE")?"urgente":""} ${Vo(a.valor.especificacao,"TRANCADO")?"trancado":""}`.trim()))])}}}},bc={tipo:"tipo_procedimento",titulo:"Tipo de Processo",icone:"caixa",desenhar(o){let e=ge(o),r=e?.tipo||o.arv.tipo;return{estado:"pronto",desenho:{acoes:e&&Qe(o)?[{icone:"lapis",rotulo:"Editar tipo de processo",aoClicar:()=>Tt(o,r)}]:[],corpo:[vo(Mo(o,r||"(n\xE3o informado)"))]}}}},xc={tipo:"nivel_acesso",titulo:"N\xEDvel de Acesso",icone:"globo",desenhar(o){let e=ge(o),r=e?.nivel??o.arv.nivel,t=e?e.hipotese:o.arv.hipotese,a=r==="restrito"?`Restrito${t?`: ${t}`:""}`:r==="sigiloso"?"Sigiloso":Si.publico;return{estado:"pronto",desenho:{icone:r==="restrito"?"cadeado":r==="sigiloso"?"semUsuario":"globo",acoes:e&&Qe(o)&&r!=="sigiloso"?[{icone:"lapis",rotulo:"Editar n\xEDvel de acesso",aoClicar:()=>kt(o)}]:[],corpo:[vo(d("span",{class:`spro-p-nivel ${r}`,"aria-hidden":"true"},W(wi[r],13)),Mo(o,a))]}}}},Ac={tipo:"interessados",titulo:"Interessados",icone:"usuarios",desenhar(o){return{estado:mo(o,"dadosProcesso").estado,desenho:{acoes:ge(o)&&Qe(o)?[{icone:"lapis",rotulo:"Editar interessados",aoClicar:()=>_t(o)}]:[],corpo:zt(o,r=>r.valor.interessados.length?r.valor.interessados.map((t,a)=>{let n=r.valor.interessadosItens?.[a],i=n&&n.texto===t?n.id:void 0;return d("div",{class:"spro-p-linha interessado"},...Xs(t).map(s=>Mo(o,s)),d("button",{type:"button",class:"spro-p-acao spro-p-proc-do-interessado","aria-label":`Processos de ${t}`,onclick:()=>fc(o,{nome:t,...i?{id:i}:{},...r.valor.idTipo?{tipo:r.valor.idTipo}:{},...r.valor.tipo?{tipoNome:r.valor.tipo}:{}})},bo("lupa",16)))}):[ye("Sem interessados.")])}}}},Ec={tipo:"assuntos",titulo:"Assuntos",icone:"favorito",desenhar(o){return{estado:mo(o,"dadosProcesso").estado,desenho:{acoes:ge(o)&&Qe(o)?[{icone:"lapis",rotulo:"Editar assuntos",aoClicar:()=>Rt(o)}]:[],corpo:zt(o,r=>r.valor.assuntos.length?r.valor.assuntos.map(t=>vo(Mo(o,t))):[ye("Sem assuntos.")])}}}},yc={tipo:"observacoes",titulo:"Observa\xE7\xF5es",icone:"balao",desenhar(o){let e=mo(o,"dadosProcesso"),r=ge(o);return{estado:e.estado,desenho:{acoes:r&&Qe(o)?[{icone:"lapis",rotulo:"Editar observa\xE7\xF5es desta unidade",aoClicar:()=>Nt(o,{especificacao:r.especificacao,observacoes:r.observacoes,nivel:r.nivel})}]:[],corpo:zt(o,t=>{let a=js(t.valor.observacoes,o.unidade.sigla,t.valor.observacoesOutras??[]);return a.length?a.map(n=>vo(Mo(o,`${n.unidade}: ${n.observacao}`))):[Wo("Sem observa\xE7\xF5es.")]})}}}};var Rp=o=>`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`;function Ze(o,e){let r=d("div",{class:"spro-p-modal-lugar"}),t=ao(o,{titulo:e?"Editar marcador":"Adicionar marcador",icone:"etiqueta",largura:520,conteudo:[r]});$p(o,t,r,e)}function $p(o,e,r,t){let a=t?Ir(t.texto):{prazo:null,texto:""},n=[],i=ae({rotulo:"Marcador",vazio:"Escolher um marcador\u2026",dicaBusca:"Buscar marcador\u2026",limite:150,carregar:async()=>(n=await o.op.opcoesMarcador(),rc(n,o.topo)),valor:()=>t?n.find(b=>b.texto===t.nome)?.valor:void 0}),s=le("Controlar prazo",!!a.prazo,b=>p.hidden=!b),c=le("Controlar vencimento (\u201CAt\xE9\u201D)",!!a.prazo?.vencimento,()=>{}),l=d("input",{type:"date",class:"spro-campo","aria-label":"Data do prazo"});l.value=a.prazo?.data??Rp(o.agora());let u=d("input",{type:"time",class:"spro-campo","aria-label":"Hora do prazo"});u.value=a.prazo?.hora??"23:59";let p=d("div",{class:"spro-p-grade",hidden:!a.prazo},c.el,d("div",{class:"spro-p-par"},l,u)),m=d("textarea",{class:"spro-campo",rows:"3",maxlength:"200",placeholder:"Texto do marcador (opcional)"});m.value=a.texto;let f=Oo("Salvar",()=>void h()),h=async()=>{let b=n.find(x=>x.valor===i.valor());if(!b){e.erro("Escolha um marcador.");return}if(s.input.checked&&!l.value){e.erro("Informe a data do prazo.");return}let g=Rs({prazo:s.input.checked?{data:l.value,hora:u.value||"23:59",vencimento:c.input.checked}:null,texto:m.value}),E=await e.gravar(async()=>(t&&b.texto!==t.nome&&await o.op.desmarcar(t.nome),o.op.marcar({marcador:b.texto,texto:g})),[f]);return o.recarregar("marcador"),E};tt(r,No("Marcador",i.el),t?d("p",{class:"spro-p-nota spro-p-nota-marcador"},je(t.icone,13,o.topo),` Atual: ${t.nome}. Escolher outro troca o marcador.`):null,s.el,p,No("Texto",m),So(f))}function zp(o,e){let{prazo:r}=Ir(e);if(!r)return null;let t=Ue(r,o.agora());return d("span",{class:`spro-p-chip ${t.nivel}`},W("relogio",11),`${r.vencimento?"at\xE9 ":""}${Pt(r)} \xB7 ${t.rotulo}`)}async function qp(o,e){if(await de(o,`Remover o marcador \u201C${e.nome}\u201D deste processo?`,"Remover")){try{let r=await o.op.desmarcar(e.nome);uo(o,r.resumo)}catch(r){uo(o,r instanceof Error?r.message:"N\xE3o foi poss\xEDvel remover o marcador.",7e3)}o.recarregar("marcador")}}function Hp(o,e,r){let{texto:t}=Ir(e.texto),a=Mo(o,e.nome,"forte");return a.prepend(je(e.icone,15,o.doc)),vo(d("div",{class:"spro-p-marcador"},a,zp(o,e.texto),t?Mo(o,t,"suave"):null),r&&e.id?d("span",{class:"spro-p-acoes-linha"},He({icone:"lapis",rotulo:`Editar o marcador ${e.nome}`,aoClicar:()=>Ze(o,e)}),He({icone:"lixeira",rotulo:`Remover o marcador ${e.nome}`,perigo:!0,aoClicar:()=>void qp(o,e)})):null)}var Pc={tipo:"marcador",titulo:"Marcador",icone:"etiquetas",desenhar(o){let e=mo(o,"marcador"),r=$s(o.arv.pagina.html);return{estado:e.estado,desenho:{acoes:e.dado?.editavel?[{icone:"mais",rotulo:"Adicionar marcador",aoClicar:()=>Ze(o)}]:[],corpo:[...Jo(e,()=>o.recarregar("marcador"),t=>t.itens.length?t.itens.map(a=>Hp(o,a,t.editavel)):[ye("Sem marcador.")]),r?d("div",{class:"spro-p-prazo-nativo"},d("span",{class:`spro-p-chip ${r.nivel==="concluido"?"ok":r.nivel}`},W("relogio",11),`Prazo do SEI: ${r.data} (${r.estado})`)):null]}}}};var Dc=[sc,lc,dc,Pc,ac,hc,bc,xc,Ac,Ec,yc];var wc=1e4;function Ye(o){if(!o.getElementById("frmArvore"))return null;try{return xa(qo(o))}catch{return null}}function ne(o,e=wc){return new Promise(r=>{let t=Ye(o);if(t)return r(t);let n=o.defaultView?.MutationObserver??globalThis.MutationObserver,i=!1,s=m=>{i||(i=!0,l?.disconnect(),clearTimeout(p),clearInterval(u),r(m))},c=()=>{let m=Ye(o);m&&s(m)},l=typeof n=="function"&&o.documentElement?new n(c):null;l?.observe(o.documentElement,{childList:!0,subtree:!0});let u=setInterval(c,250),p=setTimeout(()=>s(null),e)})}var Ic="data-spro-processo-raiz";function Vp(o){for(let e of o.querySelectorAll(`[${Ic}], [data-spro-slot="atividades"]`))e.remove()}function Mc(o){return Dc.filter(e=>o.habilitados.has(e.tipo)&&!(o.sigiloso&&Ss.has(e.tipo)))}function Cc(o){let e=new Set;for(let r of Mc(o))for(let t of qa[r.tipo])e.add(t);return o.sigiloso&&e.delete("dadosProcesso"),[...e]}function Sc(o){let e=o.doc;Do(e),Vp(e);let r=e.getElementById("frmArvore")??e.body,t=wo(e),a=(x="")=>d("div",{class:`spro-p-raiz ${x}`.trim(),[Ic]:"1",...t?{"data-tema":"escuro"}:{}}),n=a(),i=a("anotacoes"),s=d("div",{"data-spro-slot":"atividades",class:"spro-p-slot"}),c=e.getElementById("divConsultarAndamento");c?c.after(i):r.prepend(i);let l=e.getElementById("divRelacionados");l?l.before(s):i.after(s),r.append(n);let u=new Map,p=Mc(o),m=x=>$a.indexOf(x);for(let x of p){let C=Is({tipo:x.tipo,titulo:x.titulo,icone:x.icone,aberto:Os(o.armazenamento,x.tipo),aoAlternar:O=>Ls(o.armazenamento,x.tipo,O)});u.set(x.tipo,{def:x,casca:C})}for(let x of[...$a].sort((C,O)=>m(C)-m(O))){let C=u.get(x);C&&n.append(C.casca.el)}let f=u.get("anotacoes");f&&i.append(f.casca.el);let h=x=>{let C=u.get(x);if(!C)return;let O;try{O=C.def.desenhar(o)}catch(S){console.warn(`[SEI Pro] painel ${x}:`,S),O=null}C.casca.el.hidden=O===null,O&&C.casca.atualizar(O.estado,O.desenho)},b=x=>{if(x)h(x);else for(let C of u.keys())h(C)},g=o.loja.aoMudar(x=>{for(let[C,O]of u)qa[O.def.tipo].includes(x)&&h(C)});b();let E=Xo(e,()=>{let x=wo(e);for(let C of[n,i])x?C.setAttribute("data-tema","escuro"):C.removeAttribute("data-tema")});return{raiz:n,redesenhar:b,desmontar(){g(),E(),n.remove(),i.remove(),s.remove()}}}function Oc(o,e,r={}){let t=Sc(o),a=!1,n=o.doc.defaultView,i=r.Observador??n?.MutationObserver??globalThis.MutationObserver,s=()=>{a=!1,!t.raiz.isConnected&&(t.desmontar(),t=Sc(o),e?.(t))},c=typeof i=="function"&&o.doc.body?new i(()=>{a||t.raiz.isConnected||(a=!0,setTimeout(s,30))}):null;return c?.observe(o.doc.body,{childList:!0,subtree:!0}),{atual:()=>t,parar(){c?.disconnect(),t.desmontar()}}}function Bp(){let o=globalThis,e=o.wrappedJSObject??o.window?.wrappedJSObject,r=o.exportFunction;return!e||typeof r!="function"?null:{pagina:e,exportFunction:t=>r(t,e)}}function Fp(o,e){if(!e.pagina.Object)return o;let r=new e.pagina.Object;for(let[t,a]of Object.entries(o))a!==void 0&&(r[t]=a);return r}function Lc(o,e,r,t,a=Bp()){if(!a)return r?o.request(e,r,t):o.request(e,t);let n=null,{pagina:i,exportFunction:s}=a,c=s(u=>new i.Promise(s(p=>{t(u).then(m=>{n={ok:!0,valor:m},p()},m=>{n={ok:!1,erro:m},p()})}))),l=r?o.request(e,Fp(r,a),c):o.request(e,c);return Promise.resolve(l).then(()=>{let u=n;if(!u)throw new Error("trava: o gerente de travas soltou sem rodar a fun\xE7\xE3o");if(u.ok)return u.valor;throw u.erro})}var Up="seipro-historico-sessao",Ua="seiProHistoricoRestauro",Gp=600*1e3,Tc;function Ga(){if(Tc!==void 0)return Tc;try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function Nc(o,e,r=Date.now()){try{let t={host:o,tipo:e.tipo,pagina:e.pagina,em:r};Ga()?.setItem(Ua,JSON.stringify(t))}catch{}}function qt(){try{Ga()?.removeItem(Ua)}catch{}}function ja(o,e=Date.now()){try{let r=Ga()?.getItem(Ua);if(!r)return null;let t=JSON.parse(r);return t.host!==o||typeof t.tipo!="string"||typeof t.pagina!="string"||typeof t.em!="number"||e-t.em>Gp?null:{tipo:t.tipo,pagina:t.pagina}}catch{return null}}var kc=Promise.resolve();function _c(o,e){let r=typeof navigator<"u"?navigator.locks:void 0;if(r?.request)return Lc(r,Up,e?{signal:e}:null,()=>o()).catch(n=>{throw ee(n)});let t=kc.then(()=>{if(e?.aborted)throw ee(new DOMException("cancelado","AbortError"));return o()});return kc=t.catch(()=>{}),t}var jp={resumido:"R",completo:"P",total:"T"};var Wp=2e3;function Rc(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase()}function Qp(o){let e=[...o.querySelectorAll("td")],r=H(e[0]),t=e[1]?.querySelector("a")?.getAttribute("title")??"",a=e[2]?.querySelector("a")?.getAttribute("title")??"",n=H(e[3]),i={data:r,unidade:H(e[1]),...t?{unidadeNome:t}:{},usuario:H(e[2]),descricao:n},s=at(r);s&&(i.dataISO=s),a&&(i.usuarioNome=a),o.classList.contains("andamentoAberto")&&(i.aberto=!0);let c=e[3]?.querySelector("a.ancoraHistoricoProcesso");if(c){let l=H(c);/^\d+$/.test(l)&&(i.nrSei=l);let u=so(c.getAttribute("href")??"").get("id_documento");u&&(i.idDocumento=u)}if(Rc(n).startsWith(Rc(_o.remetidoPrefixo))){let l=e[3]?.querySelector("a.ancoraSigla"),u=H(l);u&&(i.unidadeCitada=u);let p=l?.getAttribute("title")??"";p&&(i.unidadeCitadaNome=p)}return i}function Wa(o){let e=o.doc.querySelector("#tblHistorico"),r=Number(/\((\d+)\s+registro/.exec(H(e?.querySelector("caption")))?.[1]??0);return{itens:[...e?.querySelectorAll("tr")??[]].filter(a=>a.querySelector("td")).map(Qp),total:r}}function Zp(o){if(o.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let e=fo(o,"procedimento_consultar_historico")??lo(o.pagina.html,"procedimento_consultar_historico");if(!e)throw new L("SEI_ACAO_INDISPONIVEL","O hist\xF3rico deste processo n\xE3o est\xE1 dispon\xEDvel.");return e}function Xe(o,e){return o.doc.querySelector(`#frmProcedimentoHistorico input[name="${e}"]`)?.getAttribute("value")??""}function Ht(o){let e=/\((\d+)\s+registros?\s*-\s*\d+\s+a\s+(\d+)\)/.exec(H(o.doc.querySelector("#tblHistorico caption")));if(e)return Number(e[2])<Number(e[1]);if([...o.doc.querySelectorAll("#lnkInfraProximaPaginaSuperior, #lnkInfraProximaPaginaInferior")].some(a=>!a.classList.contains("disabled")&&a.getAttribute("aria-disabled")!=="true"))return!0;let t=[...o.doc.querySelectorAll("#selInfraPaginacaoSuperior option")];return t.length>0&&!t[t.length-1].hasAttribute("selected")}function $c(o){return[o.dataISO||o.data,o.unidade,o.usuario,o.descricao].join("|")}function Yp(o,e,r,t){if(!o||!e||!r||o.hash!==e||!o.andamentos.length||o.andamentos.length!==o.total||!t.length)return null;let a=r-o.total;if(a<0)return null;let n=Math.min(10,o.andamentos.length);for(let i=0;i<=a&&i+n<=t.length;i+=1){let s=!0;for(let c=0;c<n;c+=1)if($c(t[i+c])!==$c(o.andamentos[c])){s=!1;break}if(s)return[...t.slice(0,i),...o.andamentos]}return null}async function Xp(o,e,r){try{r.sinal?.throwIfAborted();let t=await o.http.obter(e,{sinal:r.sinal}),a=await Kp(o,t,r);return a||await _c(()=>Jp(o,e,r),r.sinal)}catch(t){throw ee(t)}}async function Kp(o,e,r){if(!e.doc.querySelector("#frmProcedimentoHistorico")||!e.doc.querySelector("#tblHistorico")||(Xe(e,"hdnTipoHistorico")||"R")!==r.tipo||(Xe(e,"hdnInfraPaginaAtual")||"0")!=="0"||ja(o.http.base.host))return null;let{itens:t,total:a}=Wa(e);return Ht(e)&&t.length<r.limite&&!await r.pararQuando?.(t)?null:(r.aoProgresso?.(1,1),{andamentos:t,total:a||t.length,hash:Xe(e,"hdnInfraHashCriterios"),completo:a?t.length>=a:!Ht(e),aproveitouCache:!1})}async function zc(o,e,r){await eo.de(e,"#frmProcedimentoHistorico",o.http).definir({hdnTipoHistorico:r.tipo,hdnInfraPaginaAtual:r.pagina}).enviar()}async function Jp(o,e,r){let t=o.http.base.host,a=await o.http.obter(e,{sinal:r.sinal});if(!a.doc.querySelector("#frmProcedimentoHistorico"))throw new L("SEI_VERSAO_NAO_SUPORTADA","A tela do SEI n\xE3o \xE9 a do hist\xF3rico do processo.",H(a.doc.querySelector("title")));let n=ja(t);if(n){try{await zc(o,a,n),qt()}catch{}a=await o.http.obter(e,{sinal:r.sinal})}let i={tipo:Xe(a,"hdnTipoHistorico")||"R",pagina:Xe(a,"hdnInfraPaginaAtual")||"0"},s=i,c=!1,l=async(u,p)=>{c||(Nc(t,i),c=!0);let m={tipo:r.tipo,pagina:String(p)},f=await eo.de(u,"#frmProcedimentoHistorico",o.http).definir({hdnTipoHistorico:m.tipo,hdnInfraPaginaAtual:m.pagina}).enviar({sinal:r.sinal});return s=m,f};try{let u=i.tipo===r.tipo&&i.pagina==="0"?a:await l(a,0);if(!u.doc.querySelector("#tblHistorico"))throw new L("SEI_RESPOSTA_INESPERADA","O SEI n\xE3o devolveu a tabela de andamentos.",H(u.doc.querySelector("title")));let p=Wa(u),m=Xe(u,"hdnInfraHashCriterios"),f=p.total,h=f?Math.min(f,r.limite):r.limite,b=Yp(r.cache,m,f,p.itens);if(b)return r.aoProgresso?.(1,1),{andamentos:b,total:f,hash:m,completo:!0,aproveitouCache:!0};let g=[...p.itens],E=p.itens.length,x=u.doc.querySelectorAll("#selInfraPaginacaoSuperior option").length,C=x>0?x:f>E&&E>0?Math.ceil(f/E):1;r.aoProgresso?.(1,C);for(let S=1;g.length<h&&Ht(u)&&S<Wp&&!await r.pararQuando?.(g);S+=1){u=await l(u,S);let I=Wa(u);if(!I.itens.length)break;g.push(...I.itens),r.aoProgresso?.(S+1,Math.max(C,S+1))}let O=f?g.length>=f:!Ht(u);return{andamentos:g,total:f||g.length,hash:m,completo:O,aproveitouCache:!1}}finally{if(c)if(s.tipo!==i.tipo||s.pagina!==i.pagina)try{await zc(o,a,i),qt()}catch{}else qt()}}var Pe=new Map;function om(o,e){return`${o.http.base.host}|${so(e).get("id_procedimento")??e}`}function em(o,e,r={}){if(r.sinal?.aborted)return Promise.reject(new L("CANCELADO","Opera\xE7\xE3o cancelada."));let t=om(o,e),a=r.pararQuando&&!Pe.has(t)?`${t}|parcial`:t,n=Pe.get(a);if(!n){let s=new AbortController,c=new Set,l={promessa:void 0,controle:s,interessados:0,progresso:c,ultimo:null};l.promessa=Xp(o,e,{tipo:jp.completo,limite:r.limite??Number.POSITIVE_INFINITY,sinal:s.signal,cache:r.cache,pararQuando:r.pararQuando,aoProgresso:(u,p)=>{l.ultimo=[u,p];for(let m of c)m(u,p)}}).finally(()=>{Pe.get(a)===l&&Pe.delete(a)}),l.promessa.catch(()=>{}),Pe.set(a,l),n=l}let i=n;return i.interessados+=1,r.aoProgresso&&(i.progresso.add(r.aoProgresso),i.ultimo&&r.aoProgresso(i.ultimo[0],i.ultimo[1])),new Promise((s,c)=>{let l=!1,u=()=>{l=!0,r.aoProgresso&&i.progresso.delete(r.aoProgresso),r.sinal?.removeEventListener("abort",p)},p=()=>{if(l)return;u(),i.interessados-=1;let m=new L("CANCELADO","Opera\xE7\xE3o cancelada.");if(i.interessados>0){c(m);return}Pe.get(a)===i&&Pe.delete(a),i.controle.abort(),i.promessa.then(()=>c(m),()=>c(m))};r.sinal?.addEventListener("abort",p,{once:!0}),i.promessa.then(m=>{l||(u(),s(m))},m=>{l||(u(),c(ee(m)))})})}function qc(o,e,r={}){return em(o,Zp(e),r)}var Fo=class{porId=new Map;constructor(e){for(let r of e)this.porId.set(r.id,r)}obter(e){return this.porId.get(e)??null}todos(){return[...this.porId.values()]}somar(e){this.porId.has(e.id)||this.porId.set(e.id,e)}tamanho(){return this.porId.size}somarDaPasta(e){if(!e?.includes("infraArvoreNo"))return 0;let r=0;try{for(let t of Hr({html:e}))this.porId.set(t.id,t),r+=1}catch{}return r}lerDoIframe(e){try{let t=e.getElementById("ifrPasta")?.contentDocument;return t?this.somarDaPasta(rm(t)):0}catch{return 0}}acompanharPastas(e,r){let t=e.getElementById("ifrPasta");if(!t)return()=>{};let a=()=>{this.lerDoIframe(e)>0&&r?.()};return t.addEventListener("load",a),()=>t.removeEventListener("load",a)}};function Lo(o,e){if(!o?.startsWith(e))return null;let r=o.slice(e.length);return/^\d+(?:-\d+)?$/.test(r)?r:null}function rm(o){let e=[],r=t=>{for(let a of Array.from(t.childNodes))a.nodeType===8?e.push(a.data):a.nodeType===1&&r(a)};return r(o),e.join(`
`)}async function Vc(o,e,r){let t=await o.arvore(e,{sinal:r});if(t.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");return t}function Bc(o,e,r){let t=fo(o,e);if(!t)throw new L("SEI_ACAO_INDISPONIVEL",`"${r}" n\xE3o est\xE1 dispon\xEDvel no processo ${o.protocolo} (processo fechado na unidade ou sem permiss\xE3o).`);return t}var Fc=o=>e=>so(e.url).get("acao")!==o;async function tm(o,e,r,t){let a=await o.http.obter(Bc(e,r.acao,r.nomeAcao),{sinal:t,aceitarValidacao:!0});if(a.doc.querySelector(r.form))return eo.de(a,r.form,o.http);let n=(r.formularios??[]).map(i=>lo(a.html,i)).find(Boolean);if(!n)throw new L("SEI_VERSAO_NAO_SUPORTADA",`A tela "${r.nomeAcao}" n\xE3o tem o formul\xE1rio esperado.`);return eo.abrir(o.http,n,r.form,{sinal:t,aceitarValidacao:!0})}async function Qa(o,e,r,t){let a=await Vc(o,e,t.sinal),n=await tm(o,a,r,t.sinal),i=r.preparar(n),s={alvo:a.protocolo,mudancas:i,aplicado:!1,resumo:""};return i.length?t.aplicar?(await n.enviar({sinal:t.sinal,botao:r.botao,operacao:`${r.nomeAcao} em ${a.protocolo}`,sucesso:r.sucesso??Fc(r.acao)}),o.invalidar(a.idProcedimento),{...s,aplicado:!0,resumo:r.resumo(a.protocolo).replace(/^Vai /,"")}):{...s,resumo:r.resumo(a.protocolo)}:{...s,resumo:"Nada a alterar: j\xE1 est\xE1 assim."}}function Vt(o,e,r,t){return Qa(o,e,{acao:"anotacao_registrar",nomeAcao:"Anota\xE7\xF5es",form:"#frmAnotacaoCadastro",botao:"sbmRegistrarAnotacao",preparar:a=>{let n=r.texto.slice(0,500),i=yo("Anota\xE7\xE3o",a.valor("txaDescricao"),n),s=a.valor("chkSinPrioridade")?"sim":"n\xE3o",c=n?r.prioridade===void 0?s:r.prioridade?"sim":"n\xE3o":"n\xE3o";return a.definir({txaDescricao:n,chkSinPrioridade:c==="sim"?"on":null}),[...i,...yo("Prioridade",s,c)]},resumo:a=>r.texto?`Anota\xE7\xE3o definida em ${a}.`:`Anota\xE7\xE3o removida de ${a}.`},t)}function Uc(o,e,r,t){return Qa(o,e,{acao:"procedimento_atribuicao_cadastrar",nomeAcao:"Atribuir Processo",form:"#frmAtividadeAtribuir",botao:"sbmSalvar",preparar:a=>{let n=a.opcoes("selAtribuicao").find(l=>l.valor===a.valor("selAtribuicao")&&l.valor!=="null")?.texto??"";if(r===null)return a.definir({selAtribuicao:"null"}),[{campo:"Atribui\xE7\xE3o",antes:n||"(atribui\xE7\xE3o atual)",depois:"(nenhuma)"}];let i=Eo(r),s=a.opcoes("selAtribuicao").filter(l=>l.valor!=="null"),c=s.find(l=>l.valor===r)??s.find(l=>Eo(l.texto.split(" - ")[0])===i)??s.find(l=>Eo(l.texto.split(" - ").slice(1).join(" - "))===i)??(s.filter(l=>Eo(l.texto).includes(i)).length===1?s.find(l=>Eo(l.texto).includes(i)):void 0);if(!c)throw new L("ARGUMENTO_INVALIDO",`Usu\xE1rio "${r}" n\xE3o encontrado (ou amb\xEDguo) na unidade.`,s.map(l=>l.texto).join(" | "));return a.definir({selAtribuicao:c.valor}),yo("Atribui\xE7\xE3o",n,c.texto)},resumo:a=>r?`Processo ${a} atribu\xEDdo.`:`Atribui\xE7\xE3o removida de ${a}.`},t)}function Gc(o,e,r,t){return Qa(o,e,{acao:"acompanhamento_gerenciar",nomeAcao:"Acompanhamento Especial",form:"#frmAcompanhamentoCadastro",formularios:["acompanhamento_alterar","acompanhamento_cadastrar"],botao:"sbmCadastrarAcompanhamento",sucesso:a=>!a.doc.querySelector("#frmAcompanhamentoCadastro"),preparar:a=>{let n=[],i=!a.valor("hdnIdAcompanhamento");if(r.grupo!==void 0){let s=a.opcoes("selGrupoAcompanhamento").find(l=>l.valor===a.valor("selGrupoAcompanhamento")&&l.valor!=="null")?.texto??"",c=r.grupo?a.escolher("selGrupoAcompanhamento",r.grupo):(a.definir({selGrupoAcompanhamento:"null"}),{texto:""});n.push(...yo("Grupo",s,c.texto))}return r.observacao!==void 0&&(n.push(...yo("Observa\xE7\xE3o",a.valor("txaObservacao"),r.observacao)),a.definir({txaObservacao:r.observacao.slice(0,500)})),i&&n.unshift({campo:"Acompanhamento especial",antes:"",depois:"incluir"}),n},resumo:a=>`Acompanhamento especial registrado em ${a}.`},t)}async function am(o,e,r){let t=Bc(e,"andamento_marcador_gerenciar","Gerenciar Marcador");return o.http.obter(t,{sinal:r,aceitarValidacao:!0})}function Hc(o){return[...o.doc.querySelectorAll("#tblMarcadores tr")].filter(r=>r.querySelector("input[type=checkbox]")).map(r=>{let t=[...r.querySelectorAll("td")];return{id:r.querySelector("input[type=checkbox]")?.getAttribute("value")??"",marcador:H(t[1]),texto:H(t[2]),usuario:H(t[3]),data:H(t[4])}})}async function Za(o,e,r,t){let a=await Vc(o,e,t.sinal),n=await am(o,a,t.sinal),i=Hc(n),s=Eo(r.marcador),c=i.find(m=>Eo(m.marcador)===s),l={alvo:a.protocolo,mudancas:[],aplicado:!1,resumo:""};if(r.remover){if(!c)return{...l,resumo:`O processo ${a.protocolo} n\xE3o tem o marcador "${r.marcador}".`};if(l.mudancas=[{campo:"Marcador",antes:`${c.marcador}${c.texto?`: ${c.texto}`:""}`,depois:""}],!t.aplicar)return{...l,resumo:`Vai remover o marcador "${c.marcador}" de ${a.protocolo}.`};let m=lo(n.html,"andamento_marcador_remover");if(!m)throw new L("SEI_ACAO_INDISPONIVEL","A tela de marcadores n\xE3o oferece remo\xE7\xE3o.");let f=eo.de(n,"#frmGerenciarMarcador",o.http);f.definir({hdnInfraItemId:c.id,hdnInfraItensSelecionados:c.id});let h=await o.http.enviar(m,f.pares(),{sinal:t.sinal,aceitarValidacao:!0});if(Hc(h).some(b=>b.id===c.id))throw new L("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o removeu o marcador "${c.marcador}".`);return o.invalidar(a.idProcedimento),{...l,aplicado:!0,resumo:`Marcador "${c.marcador}" removido de ${a.protocolo}.`}}let u;if(n.doc.querySelector("#frmAndamentoMarcadorCadastro"))u=eo.de(n,"#frmAndamentoMarcadorCadastro",o.http);else{let m=lo(n.html,"andamento_marcador_cadastrar");if(!m)throw new L("SEI_VERSAO_NAO_SUPORTADA","Esta vers\xE3o do SEI n\xE3o tem a tela de marcadores esperada (4.1 ou superior).");u=await eo.abrir(o.http,m,"#frmAndamentoMarcadorCadastro",{sinal:t.sinal})}let p=u.escolher("selMarcador",r.marcador);return u.definir({hdnIdMarcador:p.valor,txaTexto:(r.texto??c?.texto??"").slice(0,250)}),l.mudancas=c?yo(`Texto do marcador ${p.texto}`,c.texto,r.texto):[{campo:"Marcador",antes:"",depois:`${p.texto}${r.texto?`: ${r.texto}`:""}`}],l.mudancas.length?t.aplicar?(await u.enviar({sinal:t.sinal,botao:"sbmSalvar",operacao:`o marcador em ${a.protocolo}`,sucesso:Fc("andamento_marcador_cadastrar")}),o.invalidar(a.idProcedimento),{...l,aplicado:!0,resumo:`Marcador "${p.texto}" aplicado em ${a.protocolo}.`}):{...l,resumo:`Vai marcar ${a.protocolo} com "${p.texto}".`}:{...l,resumo:"Nada a alterar: o marcador j\xE1 est\xE1 assim."}}function nm(o){let e=H(o.doc.querySelector(".pesquisaBarra")),r=Number((/de\s+([\d.]+)\s*$/.exec(e)??/([\d.]+)\s+resultados?\s*$/i.exec(e)??[])[1]?.replace(/\./g,"")??0),t=[];for(let a of o.doc.querySelectorAll("table.pesquisaResultado tr.pesquisaTituloRegistro")){let n=a.querySelector("td.pesquisaTituloEsquerda"),i=[...n?.querySelectorAll("a.protocoloNormal")??[]].find(g=>(g.getAttribute("href")??"").includes("procedimento_trabalhar")),s=a.querySelector("td.pesquisaTituloDireita a"),c=a.nextElementSibling,l=c?.nextElementSibling,u=g=>H([...l?.querySelectorAll("td.pesquisaMetatag")??[]].find(E=>H(E).startsWith(g))).replace(/^[^:]+:\s*/,""),p=s?.getAttribute("title")??"",m=g=>[...l?.querySelectorAll("td.pesquisaMetatag")??[]].find(E=>H(E).startsWith(g))?.querySelector("a"),f=m("Unidade"),h=m("Usu"),b=so(i?.getAttribute("href")??"").get("id_procedimento")??void 0;t.push({protocolo:H(i),...b?{idProcedimento:b}:{},tipoProcesso:i?.getAttribute("title")??H(n?.querySelector("span")).replace(/\s*N\u00BA\s*$/,""),...s?{documento:{numero:H(s),tipo:p}}:{},trecho:H(c?.querySelector("td.pesquisaSnippet")).replace(/\s*\.\.\.\s*$/,""),unidade:u("Unidade"),...f?.getAttribute("title")?{unidadeNome:f.getAttribute("title")}:{},usuario:u("Usu"),...h?.getAttribute("title")?{usuarioNome:h.getAttribute("title")}:{},data:u("Inclus")||u("Data")})}return{itens:t,total:r||t.length}}async function jc(o,e,r){if(!e.interessadoId)throw new L("ARGUMENTO_INVALIDO","Informe o interessado.");let t=Math.max(0,Math.floor(e.inicio??0)),a=await eo.abrir(o.http,o.linkMenu("protocolo_pesquisar"),"#frmPesquisaProtocolo",{sinal:r});a.definir({rdoPesquisarEm:"P",hdnIdContato:e.interessadoId,chkSinTramitacao:e.tramitadoNaUnidade?"S":null,hdnInicio:String(t)}),e.tipoProcesso&&a.escolher("selTipoProcedimentoPesquisa",e.tipoProcesso);let n=await a.enviar({sinal:r,botao:"sbmPesquisar",aceitarValidacao:!0}),i=so(n.url).get("acao");if(i==="procedimento_trabalhar"){let l=H(n.doc.querySelector("title")).replace(/^SEI\s*-\s*/,""),u=so(n.url).get("id_procedimento")??void 0;return{total:1,inicio:0,processos:[{protocolo:l,...u?{idProcedimento:u}:{},tipoProcesso:"",trecho:"",unidade:"",usuario:"",data:""}]}}if(i!=="protocolo_pesquisar")throw new L("SEI_RESPOSTA_INESPERADA","A pesquisa do SEI n\xE3o respondeu como esperado.");let{itens:s,total:c}=nm(n);return{total:s.length?c:0,inicio:t,processos:s}}function Bt(o,e){let r=o.valor(e);return o.opcoes(e).find(t=>t.valor===r&&r!=="null")?.texto??""}async function Qc(o,e,r){let t=fo(e,"procedimento_alterar"),a=t??fo(e,"procedimento_consultar");if(!a)throw new L("SEI_ACAO_INDISPONIVEL",`O SEI n\xE3o oferece a consulta do processo ${e.protocolo} para voc\xEA.`);return{form:await eo.abrir(o,a,"#frmProcedimentoCadastro",r),editavel:!!t}}function Ke(o){return o.map(e=>e.texto).filter(Boolean)}var im={0:"publico",1:"restrito",2:"sigiloso"};async function Zc(o,e,r,t){let{form:a,editavel:n}=await Qc(o,e,r),i=sm(a,e,n);try{t?.(a)}catch{}return i}function sm(o,e,r){let t=im[o.valor("rdoNivelAcesso")??""]??e.nivel,a=t==="publico"?void 0:Bt(o,"selHipoteseLegal").trim()||e.hipotese,n=(o.valor("hdnIdTipoProcedimento")??"").trim(),i=(o.valor("hdnDtaGeracao")??o.valor("txtDtaGeracaoExibir")??"").trim();return{nivel:t,...a?{hipotese:a}:{},tipo:Bt(o,"selTipoProcedimento")||e.tipo,...n?{idTipo:n}:{},especificacao:o.valor("txtDescricao")??"",assuntos:Ke(o.itensLupa("selAssuntos")),interessados:Ke(o.itensLupa("selInteressadosProcedimento")),assuntosItens:o.itensLupa("selAssuntos"),interessadosItens:o.itensLupa("selInteressadosProcedimento"),observacoes:o.valor("txaObservacoes")??"",observacoesOutras:cm(o),editavel:r,...i?{autuacao:i}:{}}}function cm(o){let e=[];for(let r of o.pagina.doc.querySelectorAll("#divObservacoesOutras tbody tr")){let t=[...r.querySelectorAll("td")],a=H(t[0]);a&&e.push({unidade:a,observacao:H(t[1])})}return e}function Wc(o,e,r,t){let a=new Set(e.map(n=>n.id));for(let n of o){let i=r.get(n.id);if(i!==void 0&&!a.has(n.id))throw new L("ARGUMENTO_INVALIDO",`${t} "${n.texto}" n\xE3o pode ser removido porque foi adicionado pela unidade ${i}.`)}}async function Yc(o,e,r,t){let a=await o.arvore(e,{sinal:t.sinal});if(a.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let{form:n,editavel:i}=await Qc(o.http,a,{sinal:t.sinal});if(!i)throw new L("SEI_ACAO_INDISPONIVEL",`O processo ${a.protocolo} n\xE3o est\xE1 aberto na sua unidade.`);let s=[];if(r.especificacao!==void 0&&(s.push(...yo("Especifica\xE7\xE3o",n.valor("txtDescricao"),r.especificacao)),n.definir({txtDescricao:r.especificacao.slice(0,100)})),r.tipo!==void 0){let l=Bt(n,"selTipoProcedimento"),u=n.escolher("selTipoProcedimento",r.tipo);n.definir({hdnIdTipoProcedimento:u.valor}),s.push(...yo("Tipo",l,u.texto))}if(r.nivel!==void 0){let l=Te[n.valor("rdoNivelAcesso")??""]??"";n.definir({rdoNivelAcesso:Le[r.nivel]}),s.push(...yo("N\xEDvel de acesso",l,Te[Le[r.nivel]])),r.nivel==="publico"&&n.definir({selHipoteseLegal:"null"})}if(r.hipotese!==void 0){let l=Bt(n,"selHipoteseLegal"),u=n.valor("rdoNivelAcesso")||Le.restrito,p=Oe(await re(o,n,u,t.sinal),r.hipotese,"Hip\xF3tese legal");n.definir({selHipoteseLegal:p.id}),s.push(...yo("Hip\xF3tese legal",l,p.texto))}if(n.valor("rdoNivelAcesso")==="1"&&(n.valor("selHipoteseLegal")??"null")==="null")throw new L("ARGUMENTO_INVALIDO","Processo restrito exige hip\xF3tese legal. Informe a hip\xF3tese.");if(r.observacoes!==void 0&&(s.push(...yo("Observa\xE7\xF5es da unidade",n.valor("txaObservacoes"),r.observacoes)),n.definir({txaObservacoes:r.observacoes})),r.interessados!==void 0){let l=n.itensLupa("selInteressadosProcedimento");Wc(l,r.interessados,ke(n.pagina.html,"interessado"),"Interessado"),s.push(...yo("Interessados",Ke(l).join("; "),Ke(r.interessados).join("; "))),n.definirLupa("selInteressadosProcedimento",r.interessados)}if(r.assuntos!==void 0){if(!r.assuntos.length)throw new L("ARGUMENTO_INVALIDO","Informe os assuntos: o processo precisa ter ao menos um.");let l=n.itensLupa("selAssuntos");Wc(l,r.assuntos,ke(n.pagina.html,"assunto"),"Assunto"),s.push(...yo("Assuntos",Ke(l).join("; "),Ke(r.assuntos).join("; "))),n.definirLupa("selAssuntos",r.assuntos)}let c={alvo:a.protocolo,mudancas:s,aplicado:!1,resumo:""};return s.length?t.aplicar?(n.definir({hdnFlagProcedimentoCadastro:"2"}),await n.enviar({sinal:t.sinal,operacao:`a altera\xE7\xE3o do processo ${a.protocolo}`,sucesso:l=>so(l.url).get("acao")!=="procedimento_alterar"}),o.invalidar(a.idProcedimento),{...c,aplicado:!0,resumo:`Processo ${a.protocolo} alterado.`}):{...c,resumo:`${s.length} campo(s) a alterar.`}:{...c,resumo:"Nada a alterar: os valores j\xE1 s\xE3o esses."}}function Xc(o,e,r){let t=e.protocolo,a=n=>r.enfileirar(()=>n({aplicar:!0}));return{atribuir:n=>a(i=>Uc(o,t,n,i)),anotar:n=>a(i=>Vt(o,t,n,i)),alternarItemDaAnotacao:n=>a(async i=>{let s=await vr(o.http,e);return Vt(o,t,{texto:Hs(s?.texto??"",n),prioridade:s?.prioridade??!1},i)}),alternarPrioridadeDaAnotacao:()=>a(async n=>{let i=await vr(o.http,e);return i?Vt(o,t,{texto:i.texto,prioridade:!i.prioridade},n):{alvo:t,mudancas:[],aplicado:!1,resumo:"N\xE3o h\xE1 anota\xE7\xE3o."}}),acompanhar:n=>a(i=>Gc(o,t,n,i)),marcar:n=>a(i=>Za(o,t,n,i)),desmarcar:n=>a(i=>Za(o,t,{marcador:n,remover:!0},i)),alterarProcesso:n=>a(i=>Yc(o,t,n,i)),opcoesAtribuicao:()=>Qi(o.http,e),opcoesMarcador:()=>Zi(o.http,e),opcoesAcompanhamento:()=>Yi(o.http,e),formularioDoProcesso:()=>Xi(o,e),processosDoInteressado:(n,i)=>jc(o,n,i)}}async function Kc(o,e={}){if(o.sigiloso)throw new he;let r=e.aoProgresso?{aoProgresso:e.aoProgresso}:{},t=await pe(o),a=o.unidade.sigla,n=lm(o.nomesDeBlocos),i=s=>it(s,a).map(c=>c.numero);if(t?.vale&&!e.atualizar&&!await ka(o,t.historico.coletadoEm))await lt(o,t.historico);else if(e.todos)await _e(o,{forcar:!0,...r});else{let s=t?.historico;await n.ler();let c=await o.coletarHistorico({...r,cache:s?{hash:s.hash,total:s.total,andamentos:s.andamentos}:null,pararQuando:async m=>{let f=i(m);return f.some(n.conhece)?!0:f.length?(await n.consultar(),f.some(n.conhece)):!1}}),l=i(c.andamentos),u=l.findIndex(n.conhece),p=o.agora().getTime();if(c.completo)await o.loja.guardarHistorico({coletadoEm:p,hash:c.hash,total:c.total,andamentos:c.andamentos});else if(u<0)throw new Error("O hist\xF3rico veio incompleto.");ct(o,c.completo?l:l.slice(0,u+1),c.completo,p,n.nomes())}await dm(o,n)}function lm(o){let e={},r=null;return{ler:async()=>{e={...await o.ler(),...e}},nomes:()=>e,conhece:a=>a in e,consultar(){return r??=o.consultar().then(a=>{e={...e,...a}},()=>{}),r}}}async function dm(o,e){let r=o.loja.ler("blocoInterno").dado;if(!r?.blocos.some(a=>a.foraDaLista))return;await e.consultar(),await e.ler();let t=o.loja.ler("blocoInterno").dado??r;ct(o,t.blocos.map(a=>a.numero),t.completo,t.coletadoEm,e.nomes())}var De=class extends nt{constructor(r,t,a){super(r,a);this.daTela=t}async arvore(){return this.daTela()}async localizar(r,t){let a=this.daTela(),n=r.trim(),i=n.replace(/\D/g,"");if(n===a.protocolo)return{idProcedimento:a.idProcedimento,linkArvore:a.linkProcesso};let s=i?a.documentos.find(c=>c.numero.replace(/\D/g,"")===i):void 0;return s?{idProcedimento:a.idProcedimento,idDocumento:s.id,linkArvore:a.linkProcesso}:super.localizar(r,t)}};function Ft(o,e){return`${o}|${e}`}function Je(o){let e=gr(qo(o));return{host:e.host,login:e.usuario.login.toLowerCase(),unidade:{id:e.unidade.id,sigla:e.unidade.sigla}}}function Jc(o){let e=new De(o.doc.location?.href??"https://sei.invalido/sei/controlador.php",()=>o.arv,()=>qo(o.topo)),r=new Fo(o.arv.documentos);r.lerDoIframe(o.doc),r.acompanharPastas(o.doc);let t={doc:o.doc,topo:o.topo,arv:o.arv,documentos:r,idProcedimento:o.arv.idProcedimento,protocolo:o.arv.protocolo,host:o.host,login:o.login,unidade:o.unidade,sigiloso:o.arv.nivel==="sigiloso",acoes:st(o.arv),loja:o.loja,habilitados:o.habilitados,armazenamento:o.armazenamento,consultasDesativadas:o.consultasDesativadas,reaberturaProgramada:o.reaberturaProgramada,usaTrancado:o.usaTrancado,agora:o.agora??(()=>new Date),op:o.op??Xc(e,o.arv,o.loja),recarregar:o.recarregar,coletarHistorico:o.coletarHistorico??(a=>qc(e,o.arv,a)),nomesDeBlocos:di({area:o.areaBlocos,chave:Ur(o.host,o.unidade.id),listar:()=>ni(e,"interno")}),aoPedirBlocoInterno:async()=>!1};return t.aoPedirBlocoInterno=o.aoPedirBlocoInterno??(async a=>{try{return await Kc(t,a),!0}catch{return!1}}),t}var we="data-spro-pasta",Ut="data-spro-pastas-fila",um=500,pm=15e3,Ya=60,mm=3,fm=3e4,gm=300,vm=/^anchor(PASTA\d+)$/;function hm(o,e){let r=e.replace("PASTA",""),t=o.getElementById(`spanAGUARDE${r}`);return t?t.textContent??"":null}function oe(o,e){if(!o.getElementById(`anchor${e}`))return"ausente";let r=o.getElementById(`div${e}`);if(!r)return"pendente";if(r.querySelector('a[id^="anchor"]:not([id*="AGUARDE"])'))return"carregada";let t=hm(o,e);if(t===null)return r.children.length>0?"carregada":"pendente";let a=Po(t);return a.startsWith("nenhum protocolo")?"carregada":a.startsWith("erro")||a.startsWith("nao foi possivel")?"falhou":"pendente"}function Gt(o,e){let r=o.getElementById(`div${e}`);return r?.style.display==="block"?!0:r?.style.display==="none"?!1:/minus/.test(o.getElementById(`join${e}`)?.getAttribute("src")??"")}function Se(o){let e=[];for(let r of o.querySelectorAll('a[id^="anchorPASTA"]')){let t=vm.exec(r.id);t&&e.push(t[1])}return e}function bm(o,e){return(o.getElementById(`span${e}`)?.textContent??"").trim()||e.replace("PASTA","")}function xm(o){try{return!!o.getElementById("ifrPasta")?.contentDocument?.querySelector('#pwdSenha, input[name="pwdSenha"], #txtUsuario, #frmLogin')}catch{return!1}}function ol(o,e){let r=o.getElementById(`ancjoin${e}`)??o.getElementById(`anchor${e}`);return r?(r.addEventListener("click",t=>t.preventDefault(),{once:!0,capture:!0}),r.click(),!0):!1}var jt=o=>new Promise(e=>setTimeout(e,o));function or(o,e={}){let r=e.intervaloMs??um,t=e.prazoPastaMs??pm,a=e.teto??Ya,n=e.falhasSeguidas??mm,i=e.Observador??o.defaultView?.MutationObserver??globalThis.MutationObserver,s=e.sessaoExpirada??xm,c=`${Date.now().toString(36)}${Math.random().toString(36).slice(2,8)}`,l="ociosa",u,p=null,m=0,f=0,h=!1,b=new Set,g=new Set,E=new Set,x=!1,C=!1,O=new Set,S=new Set,I=()=>Se(o).filter(y=>{let k=oe(o,y);return(k==="pendente"||k==="falhou")&&!b.has(y)}),z=()=>{let y=I().filter(k=>k!==p).length;return{fase:l,atual:p,nomeAtual:p?bm(o,p):"",feitas:m,total:m+(p?1:0)+y,restantes:y+(p?1:0),falhas:[...b],motivo:u}},Q=(y,k)=>{let F=o.getElementById(`anchor${y}`);F&&(k===null?F.removeAttribute(we):F.getAttribute(we)!==k&&F.setAttribute(we,k))},Z=()=>{let y=z();for(let k of[...O])try{k(y)}catch{}},Y=o.documentElement,A=()=>Y.setAttribute(Ut,`${c}:${Date.now()}`),$=()=>{(Y.getAttribute(Ut)??"").startsWith(`${c}:`)&&Y.removeAttribute(Ut)},R=()=>{let y=Y.getAttribute(Ut);if(!y||y.startsWith(`${c}:`))return!1;let k=Number(y.split(":")[1]);return Number.isFinite(k)&&Date.now()-k<fm},V=y=>{if(C||l==="ociosa")return;let k=y.target;if(!k?.closest)return;let F=k.closest('a[id^="ancjoinPASTA"], a[id^="anchorPASTA"], div[id^="divPASTA"]');if(!F)return;let j=/(PASTA\d+)$/.exec(F.id);j&&E.add(j[1])};o.addEventListener("click",V,!0);let J=async y=>{o.hidden&&(l="pausada",Z(),await new Promise(k=>{let F=()=>{(!o.hidden||h||y!==f)&&(o.removeEventListener("visibilitychange",F),clearInterval(j),k())},j=setInterval(F,1e3);o.addEventListener("visibilitychange",F)}),y===f&&!h&&(l="carregando",Z()))},X=()=>e.abrirCarregadas===!1?[]:Se(o).filter(y=>{if(E.has(y)||Gt(o,y))return!1;let k=o.getElementById(`div${y}`);return oe(o,y)==="carregada"&&!!k?.querySelector('a[id^="anchor"]:not([id*="AGUARDE"])')}),B=()=>Se(o).some(y=>oe(o,y)==="pendente"&&Gt(o,y)&&!S.has(y)),P=async y=>{let k=Date.now()+t;for(;B()&&Date.now()<k&&y===f&&!h;)await jt(100)},D=y=>new Promise(k=>{let F=!1,j=null,co,ro,io=$o=>{F||(F=!0,j?.disconnect(),clearInterval(co),clearTimeout(ro),k($o))},no=()=>{if(h)io("cancelada");else{let $o=oe(o,y);$o==="carregada"?io("ok"):$o==="falhou"?io("falhou"):$o==="ausente"&&io("sumiu")}};if(typeof i=="function"){j=new i(no);let $o=o.getElementById("divArvore")??o.body??Y;j.observe($o,{childList:!0,subtree:!0,characterData:!0})}co=setInterval(no,gm),ro=setTimeout(()=>io("tempo"),t),no()}),q=(y,k)=>{let F=o.activeElement,j=o.defaultView,co=j?.scrollX??0,ro=j?.scrollY??0;C=!0;let io=!0;try{for(let no=0;no<k&&io;no+=1)io=ol(o,y)}finally{C=!1}if(F&&o.activeElement!==F&&F.isConnected)try{F.focus({preventScroll:!0})}catch{}return j&&typeof j.scrollTo=="function"&&(j.scrollX!==co||j.scrollY!==ro)&&j.scrollTo(co,ro),io},M=async y=>{if(e.abrir)return S.add(y),await e.abrir(o,y),!0;let k=Gt(o,y);S.add(y);let F=q(y,k?2:1);return k||g.add(y),F},T=()=>{for(let y of[...g])if(g.delete(y),!(E.has(y)||!Gt(o,y)||o.getElementById(`div${y}`)?.querySelector(".infraArvoreNoSelecionado"))&&oe(o,y)!=="pendente"){C=!0;try{ol(o,y)}finally{C=!1}}},v=()=>{for(let y of o.querySelectorAll(`[${we}]`))y.removeAttribute(we)},w=async y=>{let k=0,F=0;l="carregando",u=void 0,Z();try{for(;;){if(y!==f||h||(await J(y),y!==f||h))return;for(let no of X())q(no,1)&&g.add(no);let j=I()[0];if(!j){l="concluida";return}if(m>=a){l="teto";return}let co=F?r-(Date.now()-F):0;if(co>0&&await jt(co),y!==f||h)return;if(R()){l="interrompida",u="ocupada";return}if(await P(y),y!==f||h)return;if(!I().includes(j)){await jt(10);continue}p=j,A(),Q(j,"carregando"),Z();let io=await M(j).catch(()=>!1)?await D(j):"falhou";if(Q(j,null),p=null,y!==f||h){x&&(x=!1,T()),Z();return}if(F=Date.now(),io==="ok")k=0,m+=1;else if(io==="sumiu")await jt(Math.min(r,200));else{if(m+=1,b.add(j),Q(j,"falhou"),k+=1,s(o)){l="interrompida",u="sessao";return}if(k>=n){l="interrompida",u="falhas";return}}Z()}}finally{y===f&&(p=null,$(),(l==="carregando"||l==="pausada")&&(l="concluida"),x&&(x=!1,T()),Z())}},N=()=>{if(!h&&!(l==="carregando"||l==="pausada")&&!(!I().length&&!X().length)){if(R()){l="interrompida",u="ocupada",Z();return}f+=1,m=0,A(),w(f)}};return{iniciar(){l==="parada"||l==="teto"||l==="interrompida"||N()},parar(){l!=="carregando"&&l!=="pausada"||(f+=1,l="parada",$(),Z())},continuar(){b=new Set,U(),l="ociosa",N()},tentarDeNovo(){b=new Set,U(),l="ociosa",N()},encerrar(y){f+=1;let k=p!==null;l="ociosa",u=void 0,m=0,b=new Set,v(),y?k?x=!0:T():g.clear(),E.clear(),$(),Z()},estado:z,pendentes:I,aoMudar(y){return O.add(y),()=>O.delete(y)},destruir(){h=!0,f+=1,o.removeEventListener("click",V,!0),v(),$(),O.clear()}};function U(){for(let y of o.querySelectorAll(`[${we}="falhou"]`))y.removeAttribute(we)}}var Lr=Object.freeze({texto:"",naoAssinados:!1,externos:!1,cancelados:!1});function er(o){return Po(o.texto)!==""||o.naoAssinados||o.externos||o.cancelados}function Am(o){return!o.cancelado&&(o.formato==="interno"||o.formato==="circular")}function Em(o){return o.externo&&o.formato!=="circular"}function Xa(o,e){if(!Am(o)||o.assinado)return!1;let r=(e?.unidade??"").trim().toUpperCase(),t=(o.unidadeGeradora??"").trim().toUpperCase();return!(r&&t&&r!==t)}function ym(o){let e=Po(o);return e?e.split(" "):[]}function Pm(o){return Po(`${o.titulo} ${o.numero}`)}function Dm(o,e,r){if((e.naoAssinados||e.externos||e.cancelados)&&!(e.naoAssinados&&Xa(o,r)||e.externos&&Em(o)||e.cancelados&&o.cancelado))return!1;let a=ym(e.texto);if(a.length){let n=Pm(o);if(!a.every(i=>n.includes(i)))return!1}return!0}function el(o,e,r){let t=new Set;for(let a of o.documentos)Dm(a,e,r)&&(t.add(a.id),a.pasta&&t.add(a.pasta));return t}var rr="data-spro-f-oculto";function rl(o){return o.tagName==="SPAN"&&!o.className&&o.childElementCount===1&&o.firstElementChild?.tagName==="BR"}function tl(o){let e=[o];for(let r=o.previousElementSibling;r&&r.tagName!=="DIV"&&!rl(r);r=r.previousElementSibling)e.unshift(r);for(let r=o.nextElementSibling;r&&r.tagName!=="DIV"&&(e.push(r),!rl(r));r=r.nextElementSibling);return e}function wm(o){let e=/^(.*?)\s*\((\d{5,})\)\s*$/.exec(o);return e?{titulo:e[1],numero:e[2]}:{titulo:o,numero:""}}function Wt(o,e){let r=o.getElementById(`anchor${e}`);if(!r)return null;let t=o.getElementById(`icon${e}`)?.getAttribute("src")??o.getElementById(`anchorImg${e}`)?.querySelector("img")?.getAttribute("src")??"";if(!/documento_|formulario|download_anexo/.test(t))return null;let{titulo:a,numero:n}=wm((o.getElementById(`span${e}`)?.textContent??r.textContent??"").replace(/\s+/g," ").trim()),i=(/documento_([a-z0-9]+)\.svg/.exec(t)?.[1]??"interno").replace("cancelado","interno"),s=o.getElementById(`anchorUG${e}`)?.textContent?.trim();return{id:e,numero:n,titulo:a,pasta:al(r),externo:!/documento_interno|documento_cancelado|formulario|email/.test(t),formato:i,nivel:"publico",assinado:!!o.getElementById(`anchorA${e}`),assinaturas:[],cancelado:/documento_cancelado/.test(t),unidadeGeradora:s||void 0,link:"",src:"",acoes:[],botoes:[]}}function al(o){let e=o.closest('div[id^="divPASTA"]');return e?e.id.slice(3):null}function nl(o,e,r,t,a){let n=o.getElementById("divArvore"),i={visiveis:0,total:0,pastasFechadas:0,pastas:0};if(!n)return i;let s=new Map(e.map(h=>[h.id,h])),c=[],l=new Set;for(let h of n.querySelectorAll('a[id^="anchor"]')){let b=Lo(h.id,"anchor");if(!b||b===r)continue;let g=s.get(b)??Wt(o,b);if(!g)continue;let E=al(h);c.push({id:b,ancora:h,doc:E===g.pasta?g:{...g,pasta:E}}),E&&l.add(E)}let u=c.map(h=>h.doc),p=er(t),m=el({documentos:u},t,a),f=new Set;if(p){for(let h of c)if(!m.has(h.id))for(let b of tl(h.ancora))f.add(b)}for(let h of n.querySelectorAll('a[id^="anchorPASTA"]')){if(!/^anchorPASTA\d+$/.test(h.id))continue;let b=h.id.slice(6);if(i.pastas+=1,!l.has(b)&&oe(o,b)!=="carregada"){i.pastasFechadas+=1;continue}if(p&&!m.has(b)){for(let E of tl(h))f.add(E);let g=o.getElementById(`div${b}`);g&&f.add(g)}}for(let h of Array.from(n.querySelectorAll(`[${rr}]`)))f.has(h)||h.removeAttribute(rr);for(let h of f)h.hasAttribute(rr)||h.setAttribute(rr,"1");return i.total=u.length,i.visiveis=u.filter(h=>m.has(h.id)).length,i}function il(o){for(let e of Array.from(o.querySelectorAll(`[${rr}]`)))e.removeAttribute(rr)}var sl=20,Sm=2,Im=1e3,Qt=o=>typeof o=="number"&&Number.isInteger(o)&&o>=Sm&&o<=Im;function Mm(o,e){try{let r=Number(o.getItem(ot(e)));return Qt(r)?r:null}catch{return null}}function Cm(o){try{let e=o.getItem("optionsPro"),r=e?JSON.parse(e):null,t=Number(r?.sumDocsPasta);return Qt(t)?t:null}catch{return null}}function Om(o){let e=new Map;for(let a of o)!a.carregada||a.ultima||!Qt(a.nos)||e.set(a.nos,(e.get(a.nos)??0)+1);let r=null,t=0;for(let[a,n]of e)(n>t||n===t&&r!==null&&a>r)&&(r=a,t=n);return r}function Lm(o,e,r){if(!Qt(r)||typeof o.setItem!="function")return!1;try{return String(o.getItem(ot(e)))===String(r)?!1:(o.setItem(ot(e),String(r)),!0)}catch{return!1}}function cl(o,e,r){let t=Om(o);if(t!==null)return Lm(e,r,t),{valor:t,origem:"medido"};let a=Mm(e,r);if(a!==null)return{valor:a,origem:"aprendido"};let n=Cm(e);return n!==null?{valor:n,origem:"legado"}:{valor:sl,origem:"padrao"}}function ll(o){try{let e=[...o.pagina.html.matchAll(/infraArvoreNo\("PASTA","(PASTA\d+)"/g)].map(t=>t[1]),r=new Set(o.documentos.map(t=>t.pasta).filter(Boolean));return e.filter(t=>!r.has(t))}catch{return[]}}function dl(o,e){return o.filter(r=>Xa(r,{unidade:e})).map(r=>({id:r.id,numero:r.numero,titulo:r.titulo}))}function ul(o){let e=new Map;for(let r of o)!r.nrSei||!r.descricao.startsWith(_o.documentoGerado)||e.set(r.nrSei,r.data.slice(0,10));return e}function pl(o,e){return e?o.map(r=>{let t=e.get(r.numero);return t?{...r,data:t}:r}):[...o]}var ml="spro-na-nao-assinados";function Tm(o){let e=o.getElementById("divInfraBarraLocalizacao");if(e)return{pai:e,antes:null};let r=o.getElementById("frmAtividadeListar");return r?.parentElement?{pai:r.parentElement,antes:r}:null}function km(o,e){let r=o.getElementById(`anchor${e}`);return r?(r.click(),r.scrollIntoView?.({block:"center"}),!0):!1}function Nm(o,e){let r=new Fo(e.documentos);r.lerDoIframe(o);for(let t of o.querySelectorAll("#divArvore a[id^='anchor']")){let a=Lo(t.id,"anchor");if(!a||r.obter(a))continue;let n=Wt(o,a);n&&r.somar(n)}return r.todos()}function fl(o){let e=Tm(o.doc);if(!e||o.doc.getElementById(ml))return null;Do(o.doc);let r=d("div",{id:ml,class:"spro-na",role:"status","aria-live":"polite"});wo(o.doc)&&r.setAttribute("data-tema","escuro"),e.pai.insertBefore(r,e.antes);let t=!1,a=!1,n=!0,i=()=>d("strong",{},o.unidade),s=(m,f,h,...b)=>{r.className=`spro-na ${m}`,r.replaceChildren(d("span",{class:"spro-na-icone","aria-hidden":"true"},W(f,15)),d("span",{},...h),...b)},c=(m,f)=>{let h=d("button",{type:"button",class:"spro-p-link"},m);return h.addEventListener("click",f),h},l=async(m,f)=>{if(a)return;a=!0;let h=or(m,{...o.opcoesFila,abrirCarregadas:!1,...o.abrirPasta?{abrir:(g,E)=>o.abrirPasta?.(g,E)}:{}}),b=c("Parar",()=>h.parar());h.aoMudar(g=>{if(g.fase!=="carregando"&&g.fase!=="pausada")return;let E=g.nomeAtual?`: ${g.nomeAtual}`:"";s("falha","atualizar",[`Carregando as pastas da \xE1rvore (${Math.min(g.feitas+1,Math.max(g.total,1))} de ${Math.max(g.total,1)}${E})...`],b)});try{s("falha","atualizar",["Carregando as pastas da \xE1rvore..."],b),h.iniciar(),await new Promise(g=>{let E=()=>{let C=h.estado().fase;C==="carregando"||C==="pausada"||(x(),g())},x=h.aoMudar(E);E()})}finally{h.destruir(),a=!1}n=!0,p()},u=(m,f,h)=>{if(t)return;t=!0;let b=d("ul",{class:"spro-p-lista-modal spro-na-lista","aria-label":"Documentos n\xE3o assinados"}),g=C=>b.replaceChildren(...C.map(O=>{let S=d("button",{type:"button",class:"spro-p-link","aria-label":`Selecionar na \xE1rvore: ${O.titulo} (${O.numero})`},W("documento",14),`${O.titulo} (${O.numero})`);return S.addEventListener("click",()=>{x.fechar(),km(f,O.id)}),d("li",{class:"spro-p-linha-modal"},S,O.data?d("span",{class:"spro-na-data"},O.data):null)}));g(m);let E=c("Verificar pastas",()=>{x.fechar(),l(f,h)}),x=ao({topo:o.topo,doc:o.doc},{titulo:"Documentos pendentes de assinatura",icone:"caneta",largura:700,conteudo:[d("p",{class:"spro-p-nota"},m.length===1?`Existe 1 documento n\xE3o assinado na unidade ${o.unidade}.`:`Existem ${m.length} documentos n\xE3o assinados na unidade ${o.unidade}.`),b,h.length>0?d("p",{class:"spro-p-nota"},`${h.length===1?"1 pasta fechada n\xE3o foi verificada":`${h.length} pastas fechadas n\xE3o foram verificadas`}: o SEI s\xF3 traz os documentos de uma pasta quando ela \xE9 aberta. `,E):null],aoFechar:()=>{t=!1}});o.datas().then(C=>{C&&x.el.isConnected&&g(pl(m,C))})},p=()=>{if(a)return;let m=o.quadroDaArvore(),f=m?o.lerArvore(m):null;if(!m||!f){s("falha","alerta",["N\xE3o foi poss\xEDvel verificar os documentos n\xE3o assinados na unidade ",i()],c("Tentar de novo",p));return}let h=Nm(m,f),b=dl(h,o.unidade),g=ll({pagina:f.pagina,documentos:h}),E=g.length===1?"1 pasta fechada ainda n\xE3o foi verificada":`${g.length} pastas fechadas ainda n\xE3o foram verificadas`,x=g.length?c("Verificar pastas",()=>void l(m,g)):null;if(!b.length){x?s("falha","alerta",["Nenhum documento n\xE3o assinado na unidade ",i(),` na \xE1rvore aberta; ${E}`],x):s("ok","check",["Todos os documentos foram assinados na unidade ",i()]);return}s("pendente","alerta",["Existem documentos n\xE3o assinados na unidade ",i()],c("Detalhes",()=>u(b,m,g)),...x?[x]:[]),n&&u(b,m,g),n=!1};return p(),{verificar:p,remover:()=>r.remove()}}function Ka(o){return o!==o.top&&/[?&]acao=procedimento_enviar(&|$)/.test(o.location.search)}function gl(o){try{return o.getElementById("ifrArvore")?.contentDocument??null}catch{return null}}async function vl(o=document){if(!o.getElementById("frmAtividadeListar"))return null;let{dataValues:e}=await chrome.storage.sync.get("dataValues");if(!Ao(e,vi))return null;let r=ce(),t=gl(r),a=t?Ye(t)??await ne(t,5e3):null,n=Je(r);return fl({doc:o,topo:r,quadroDaArvore:()=>gl(r),lerArvore:i=>Ye(i),unidade:n.unidade.sigla,datas:async()=>{if(!a||a.nivel==="sigiloso"||!n.login)return null;let i=new qe(Ce(chrome.storage.local,"local"),Ft(n.host,n.login),a.idProcedimento),s=await pe({loja:i,agora:()=>new Date,sigiloso:!1});return s?.vale?ul(s.historico.andamentos):null}})}var _m=[["preto","#000000"],["branco","#fbfbfe"],["cinza","#c0c0c0"],["vermelho","#ed1c24"],["amarelo","#fff201"],["verde","#0aff00"],["azul","#4285f4"],["rosa","#ff1cae"],["roxo","#68329b"],["ciano","#09ffff"]],Rm=["branco","amarelo"],$m=/#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z])/i,hl="data-spro-cor";function zm(o){let e=o.split(/[?#]/)[0]??"";return e.slice(e.lastIndexOf("/")+1).toLowerCase()}function qm(o,e){let r=o.getAttribute("onmouseover");if(r){let t=qr(r,"infraTooltipMostrar")[0]?.[1];return typeof t=="string"?t:""}return e.getAttribute("title")??o.getAttribute("title")??""}function Hm(o){let e=o.querySelector("img"),r=zm(e?.getAttribute("src")??"");if(!e||!r)return null;let t=null;for(let[a,n]of _m)r.includes(a)&&(t=n);return t=$m.exec(qm(o,e))?.[0]??t,t?{cor:t,sombra:Rm.some(a=>r.includes(a))}:null}function bl(o){for(let e of o.querySelectorAll('a[href*="andamento_marcador_gerenciar"]')){let r=Hm(e);r&&((e.getAttribute(hl)!==r.cor||e.getAttribute("data-color")!=="true")&&(e.style.color=r.cor,e.setAttribute("data-color","true"),e.setAttribute(hl,r.cor)),r.sombra?e.getAttribute("data-shadow")!=="true"&&e.setAttribute("data-shadow","true"):e.hasAttribute("data-shadow")&&e.removeAttribute("data-shadow"))}}var El='img[id*="iconA"], img[id*="iconCD"], img[id*="iconNA"]',xl="data-spro-dica",Vm="spro-dica",Ie=6;function yl(o){let e=o.getAttribute("title");return e&&(o.setAttribute(xl,e),o.removeAttribute("title")),o.getAttribute(xl)}function Bm(o){for(let e of o.querySelectorAll(El))e.getAttribute("title")&&yl(e)}function Fm(o,e){let r=e.ownerDocument.defaultView,t=typeof e.getBoundingClientRect=="function"?e.getBoundingClientRect():null;if(!t)return;let a=t.left,n=t.bottom+Ie,i=o.offsetWidth||0,s=o.offsetHeight||0;r&&r.innerWidth>0&&a+i>r.innerWidth-Ie&&(a=Math.max(Ie,r.innerWidth-i-Ie)),r&&r.innerHeight>0&&n+s>r.innerHeight-Ie&&(n=Math.max(Ie,t.top-s-Ie)),o.style.left=`${Math.round(a)}px`,o.style.top=`${Math.round(n)}px`}function Al(o){let e=o.target;return typeof e?.matches=="function"&&e.matches(El)?e:null}function Pl(o){Do(o),Bm(o);let e=null,r=null,t=()=>{e?.remove(),e=null,r=null},a=()=>{r&&!r.isConnected&&t()},n=c=>{let l=Al(c);if(!l)return;let u=yl(l);if(t(),!u)return;let p=o.createElement("div");p.className=Vm,p.setAttribute("role","tooltip"),p.style.position="fixed",p.textContent=u,(o.body??o.documentElement).append(p),Fm(p,l),e=p,r=l},i=c=>{Al(c)?t():a()},s=o.defaultView;return o.addEventListener("mouseenter",n,!0),o.addEventListener("mouseleave",i,!0),o.addEventListener("scroll",t,!0),s?.addEventListener("pagehide",t),o.addEventListener("mousemove",a,!0),()=>{o.removeEventListener("mouseenter",n,!0),o.removeEventListener("mouseleave",i,!0),o.removeEventListener("scroll",t,!0),s?.removeEventListener("pagehide",t),o.removeEventListener("mousemove",a,!0),t()}}var Um=80,Gm=150;function jm(o){try{return new URL(o.location?.href??"").searchParams.get("id_procedimento")}catch{return null}}function tr(o){let e=jm(o),r=[];for(let t of o.querySelectorAll('a[id^="anchor"]:not([id^="anchorImg"])')){let a=Lo(t.id,"anchor");!a||a===e||!o.getElementById(`anchorImg${a}`)||o.getElementById(`div${a}`)||r.push(t)}return r}function Dl(o,e,r={}){let t=o.defaultView,a=r.Observador===void 0?t?.MutationObserver??globalThis.MutationObserver:r.Observador,n=o.querySelector("#divArvore")??o.body,i=typeof a=="function"&&n?new a(()=>u(Gm)):null,s,c=!1,l=()=>{if(clearTimeout(s),s=void 0,!c){i?.disconnect();for(let m of e)try{m(o)}catch(f){console.warn("[SEI Pro] decora\xE7\xE3o da \xE1rvore:",f)}i&&n&&i.observe(n,{childList:!0,subtree:!0})}};function u(m){clearTimeout(s),s=setTimeout(l,m)}Do(o),l();let p=new Fo([]).acompanharPastas(o,()=>u(Um));return()=>{c=!0,clearTimeout(s),i?.disconnect(),p()}}var wl=new WeakMap;function Wm(o){let e=wl.get(o);if(!e){let r=[];try{r=Hr(qo(o))}catch{}e={docs:new Fo(r),pastaLida:null},wl.set(o,e)}return e}function Qm(o,e){try{let r=o.getElementById("ifrPasta")?.contentDocument??null;if(!r||r===e.pastaLida)return;e.pastaLida=r,e.docs.lerDoIframe(o)}catch{}}var Zm=/(?:\((\d{5,})\)|(?:^|\s)(\d{5,}))\s*$/;function Ym(o){let e=Zm.exec(o.replace(/\s+/g," ").trim());return e?e[1]??e[2]:null}function ar(o,e){let r=Wm(o),t=r.docs.obter(e);if(t?.numero||(Qm(o,r),t=r.docs.obter(e)),t?.numero)return t.numero;let a=o.getElementById(`span${e}`)?.textContent??o.getElementById(`anchor${e}`)?.textContent??"";return Ym(a)}var Ja="breackline_doc",Xm="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAASCAYAAAAzI3woAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyVpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ4IDc5LjE2NDAzNiwgMjAxOS8wOC8xMy0wMTowNjo1NyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjAgKE1hY2ludG9zaCkiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6MkIxNDk0NTBFQzFCMTFFQkFERjBGQzQ1Qjk0MkFCNUEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6MkIxNDk0NTFFQzFCMTFFQkFERjBGQzQ1Qjk0MkFCNUEiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDoxRkIyMEY3NUVDMUExMUVCQURGMEZDNDVCOTQyQUI1QSIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDoxRkIyMEY3NkVDMUExMUVCQURGMEZDNDVCOTQyQUI1QSIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PpIKuNMAAABISURBVHjaYvj//z8DLtzQ0PAfnzwxmFQzGEHEYAJM+CQbGxspdi2pZoyG0GgIjYbQaAiNhtBAhRCx9MgLIVLBaAgNuRACCDAA4Zq1PU3G1rcAAAAASUVORK5CYII=";function Km(o){let r=(o.querySelector('#divArvore img[src*="infra_js/arvore"]')?.getAttribute("src")??"").split(/[?#]/)[0]??"",t=r.lastIndexOf("/");return t>=0?r.slice(0,t+1):null}function Jm(o){for(let e=o.nextElementSibling;e&&e.tagName!=="DIV";e=e.nextElementSibling){if(e.classList.contains(Ja))return e;if(e.tagName==="SPAN"&&!e.className&&e.childElementCount===1&&e.firstElementChild?.tagName==="BR"||e.id.startsWith("anchorImg")||e.classList.contains("infraArvoreNo"))return null}return null}function of(o){return o.closest('div[id^="divPASTA"]')?.id.slice(3)??null}function ef(o,e,r,t){let a=(i,s)=>{let c=o.createElement("img");return c.setAttribute("src",i),c.setAttribute("align","absbottom"),s&&(c.className=s),c},n=o.createElement("span");if(n.className=Ja,n.append(o.createElement("br")),r.comPastas&&r.naUltimaPasta){let i=o.createElement("span");i.className="spro-dl-recuo",n.append(i)}if(e&&r.comPastas&&!r.ultimo&&!r.naUltimaPasta&&n.append(a(`${e}line.gif`)),r.fimDeRamo?e&&n.append(a(`${e}joinbottom.gif`,"spro-dl-fim")):n.append(a(Xm)),t){let i=o.createElement("span");i.className="spro-dl-num",i.textContent=t,n.append(i)}return n}function Sl(o){let e=tr(o),r=Km(o),t=Se(o),a=t[t.length-1]??null,n=new Map;for(let s of e)n.set(s.parentElement,s);let i=new Set;e.forEach((s,c)=>{let l=s.id.slice(6),u=c===e.length-1,p={comPastas:t.length>0,naUltimaPasta:a!==null&&of(s)===a,fimDeRamo:u||n.get(s.parentElement)===s,ultimo:u},m=ef(o,r,p,ar(o,l)??""),f=Jm(s);f?.isEqualNode(m)?i.add(f):(f?f.replaceWith(m):s.after(m),i.add(m))});for(let s of o.querySelectorAll(`span.${Ja}`))i.has(s)||s.remove()}var Zt="naoAssinadoPro",nr="data-spro-title-original",rf=/documento_(interno|circular)/;function tf(o,e){return o.getElementById(`icon${e}`)?.getAttribute("src")??o.getElementById(`anchorImg${e}`)?.querySelector("img")?.getAttribute("src")??""}function Yt(o,e,r){r===null?o.hasAttribute(e)&&o.removeAttribute(e):o.getAttribute(e)!==r&&o.setAttribute(e,r)}function af(o,e,r){o.hasAttribute(nr)||o.setAttribute(nr,o.getAttribute("title")??"");let t=o.getAttribute(nr)??"",a=`Pendente de assinatura na unidade ${e}`;Yt(o,"title",t?`${t} \u2014 ${a}`:a),o.classList.contains(Zt)||o.classList.add(Zt),Yt(o,"data-tema",r?"escuro":null)}function nf(o){o.classList.remove(Zt),o.hasAttribute(nr)&&(Yt(o,"title",o.getAttribute(nr)||null),o.removeAttribute(nr)),Yt(o,"data-tema",null)}function on(o,e){let r=e.trim(),t=new Set;if(r)for(let n of o.querySelectorAll('#divArvore a[id^="anchorUG"]')){if((n.textContent??"").trim().toUpperCase()!==r.toUpperCase())continue;let i=n.id.slice(8);if(o.getElementById(`anchorA${i}`)||!rf.test(tf(o,i)))continue;let s=o.getElementById(`anchor${i}`);s&&t.add(s)}for(let n of o.querySelectorAll(`a.${Zt}`))t.has(n)||nf(n);let a=wo(o);for(let n of t)af(n,r,a)}function Il(o){return e=>on(e,o())}var en="spro-num-doc",rn="data-spro-num",sf=/^divPASTA(\d+)$/,cf=/^anchor\d+(?:-\d+)?$/;function lf(o){let e=o.closest('div[id^="divPASTA"]'),r=e?sf.exec(e.id):null;return r?Number(r[1]):null}function df(o,e){let r=new Map,t=new Set;for(let a of tr(o)){let n=o.getElementById(`anchorImg${a.id.slice(6)}`);if(!n)continue;let i=lf(n),s=r.get(i)??0;r.set(i,s+1);let c=String(i===null?s+1:(i-1)*e+s+1),l=n.previousElementSibling;l?.classList.contains(en)?l.getAttribute(rn)!==c&&l.setAttribute(rn,c):(l=o.createElement("span"),l.className=en,l.setAttribute(rn,c),n.before(l)),t.add(l)}for(let a of o.querySelectorAll(`span.${en}`))t.has(a)||a.remove()}function uf(o){let e=Se(o).filter(t=>!o.getElementById(`anchor${t}`)?.closest('div[id^="divPASTA"]')),r=e[e.length-1];return e.map(t=>{let a=oe(o,t)==="carregada",n=o.getElementById(`div${t}`),i=a&&n?[...n.querySelectorAll("a.infraArvoreNo")].filter(s=>cf.test(s.id)&&s.closest('div[id^="divPASTA"]')===n).length:0;return{carregada:a,nos:i,ultima:t===r}})}function pf(o,e,r){return cl(uf(o),e,r).valor}function Ml(o,e){return r=>df(r,pf(r,o,e))}function mf(o,e,r){if(o.sigiloso)return!1;if(e==="marcador"){let i=mo(o,"marcador").dado;if(!i?.editavel)return!1;if(!r)return Ze(o),!0;let s=i.itens.find(c=>c.nome===r);return s?.id?(Ze(o,s),!0):!1}let t=mo(o,"dadosProcesso").dado,a=t?.disponivel?t.valor:null;if(!a?.editavel)return!1;let n={especificacao:a.especificacao,observacoes:a.observacoes,nivel:a.nivel};switch(e){case"especificacao":return Lt(o,n),!0;case"tipo":return Tt(o,a.tipo||o.arv.tipo),!0;case"nivel":return a.nivel==="sigiloso"?!1:(kt(o),!0);case"assuntos":return Rt(o),!0;case"interessados":return _t(o),!0;case"observacoes":return Nt(o,n),!0}}function Cl(o,e){let r=hi.map(t=>{let a=()=>{e().then(n=>{let i=o.documentElement?.getAttribute(Jr);o.documentElement?.removeAttribute(Jr),n&&mf(n,t,i)}).catch(n=>console.warn("[SEI Pro] edi\xE7\xE3o pela capa:",n))};return o.addEventListener(`${Kr}${t}`,a),()=>o.removeEventListener(`${Kr}${t}`,a)});return()=>{for(let t of r)t()}}var Xt="seipro.enviar.unidadesArroba";function ff(o){let e=new Set,r=[];for(let t of Array.from(o.querySelectorAll("span.interessadoSeiPro[data-id]"))){let a=(t.getAttribute("data-id")??"").trim();!a||e.has(a)||(e.add(a),r.push({id:a,descricao:(t.textContent??"").trim()}))}return r}function Ol(o){try{return o.defaultView?.sessionStorage??null}catch{return null}}function gf(o){let e=o.includes("?")?o.slice(o.indexOf("?")+1):o;return new URLSearchParams(e).get("id_procedimento")??""}function vf(o){try{return o.getElementById("ifrArvoreHtml")?.contentDocument??null}catch{return null}}function Ll(o){let e=r=>{let a=r.target?.closest?.('a[href*="acao=procedimento_enviar"]');if(!a)return;let n=Ol(o);if(!n)return;let i=vf(o),s=i?ff(i):[];try{if(!s.length){n.removeItem(Xt);return}let c={idProcedimento:gf(a.getAttribute("href")??""),unidades:s,em:Date.now()};n.setItem(Xt,JSON.stringify(c))}catch{}};return o.addEventListener("click",e,!0),()=>o.removeEventListener("click",e,!0)}function hf(o){if(!o)return null;try{let e=JSON.parse(o);if(typeof e.idProcedimento!="string"||typeof e.em!="number"||!Array.isArray(e.unidades))return null;let r=e.unidades.filter(t=>!!t&&typeof t.id=="string"&&typeof t.descricao=="string");return{idProcedimento:e.idProcedimento,unidades:r,em:e.em}}catch{return null}}function Tl(o,e,r=Date.now()){let t=Ol(o);if(!t)return!1;let a=null;try{a=t.getItem(Xt),t.removeItem(Xt)}catch{return!1}let n=hf(a);if(!n||!n.unidades.length||!e||n.idProcedimento!==e||r-n.em>=12e4||r<n.em)return!1;let i=o.getElementById("hdnUnidades"),s=o.getElementById("selUnidades");if(!i||!s||i.value!=="")return!1;for(let c of n.unidades){let l=o.createElement("option");l.value=c.id,l.textContent=c.descricao,l.selected=!0,s.appendChild(l)}return i.value=n.unidades.map(c=>`${c.id}\xB1${c.descricao}`).join("\xA5"),!0}function kl(o){return new URLSearchParams(o.location.search).get("id_procedimento")??""}var bf=90,Nl=120,xf=4e3,_l=[{chave:"naoAssinados",rotulo:"N\xE3o assinados",ajuda:"Mostrar s\xF3 os documentos do editor da sua unidade que ainda n\xE3o foram assinados"},{chave:"externos",rotulo:"Externos",ajuda:"Mostrar s\xF3 os documentos externos (anexos)"},{chave:"cancelados",rotulo:"Cancelados",ajuda:"Mostrar s\xF3 os documentos cancelados"}];function Af(o,e,r=!1){if(!e)return{principal:""};let t=o.total===1?"documento":"documentos";return o.visiveis===0?{principal:r?`Nenhum documento at\xE9 agora (${o.total} na \xE1rvore).`:`Nenhum documento encontrado (${o.total} na \xE1rvore).`}:{principal:`${o.visiveis} de ${o.total} ${t}`}}var ir=(o,e,r)=>`${o} ${o===1?e:r}`;function Ef(o,e,r){if(!e)return null;let t=o.total>0?Math.min(100,Math.round(o.feitas/o.total*100)):null,a=o.falhas.length,n={id:"tentar",rotulo:"Tentar de novo",aria:"Tentar de novo carregar as pastas que falharam"},i={id:"continuar",rotulo:"Continuar",aria:"Continuar a carregar as pastas fechadas"};switch(o.fase){case"carregando":return o.total===0?null:{texto:`Carregando pastas ${Math.min(o.feitas+1,Math.max(o.total,1))} de ${Math.max(o.total,1)}${o.nomeAtual?`: ${o.nomeAtual}`:""}`,acao:{id:"parar",rotulo:"Parar",aria:"Parar de carregar as pastas"},progresso:t,tom:"carregando"};case"pausada":return{texto:`Em pausa: a aba est\xE1 oculta (${o.feitas} de ${o.total} pastas)`,acao:{id:"parar",rotulo:"Parar",aria:"Parar de carregar as pastas"},progresso:t,tom:"carregando"};case"parada":return{texto:`Parou: ${ir(o.restantes,"pasta ainda fechada","pastas ainda fechadas")}.`,acao:i,progresso:null,tom:"aviso"};case"teto":return{texto:`Limite de ${r.teto} pastas por vez: ${ir(o.restantes,"pasta ainda fechada","pastas ainda fechadas")}.`,acao:i,progresso:null,tom:"aviso"};case"interrompida":return o.motivo==="sessao"?{texto:"A sess\xE3o do SEI expirou: entre de novo e atualize a p\xE1gina.",acao:null,progresso:null,tom:"aviso"}:o.motivo==="ocupada"?{texto:"Outra carga de pastas est\xE1 em andamento neste quadro.",acao:n,progresso:null,tom:"aviso"}:{texto:`${ir(a,"pasta n\xE3o carregou","pastas n\xE3o carregaram")}; ${ir(o.restantes,"ainda fechada","ainda fechadas")}.`,acao:n,progresso:null,tom:"aviso"};case"concluida":return a>0?{texto:`${ir(a,"pasta n\xE3o carregou","pastas n\xE3o carregaram")}.`,acao:n,progresso:null,tom:"aviso"}:o.feitas>0&&r.mostrarConcluida?{texto:"Todas as pastas carregadas",acao:null,progresso:100,tom:"ok"}:null;default:return r.pastasFechadas>0?{texto:`${ir(r.pastasFechadas,"pasta ainda fechada","pastas ainda fechadas")}.`,acao:i,progresso:null,tom:"aviso"}:null}}var tn="Filtrar documentos";function yf(o){let e="http://www.w3.org/2000/svg",r=o.createElementNS(e,"svg");for(let[a,n]of Object.entries({viewBox:"0 0 24 24",width:"18",height:"18",fill:"currentColor","aria-hidden":"true",focusable:"false"}))r.setAttribute(a,n);let t=o.createElementNS(e,"path");return t.setAttribute("fill-rule","evenodd"),t.setAttribute("d","M10.5 3a7.5 7.5 0 0 1 5.96 12.05l4.74 4.74-1.41 1.41-4.74-4.74A7.5 7.5 0 1 1 10.5 3zm0 2.2a5.3 5.3 0 1 0 0 10.6 5.3 5.3 0 0 0 0-10.6z"),r.append(t),r}function Pf(o){let e=o.createElement("button");return e.type="button",e.className="spro-f-lupa-btn",e.setAttribute("aria-label",tn),e.setAttribute("aria-pressed","false"),e.append(yf(o)),e}var Df=".spro-fav-estrela, .spro-fav-abrir, .spro-prj-ic, .iconFavoritePro";function wf(o,e){let r=[...o.children].filter(n=>n!==e),t=r.find(n=>n.matches(".spro-fav-estrela, .iconFavoritePro"));if(t)return t;let a=r.filter(n=>n.matches(Df));return a.length?a[a.length-1]??null:r.find(n=>n.matches('a.infraArvoreNo, a[target="ifrVisualizacao"], a[target="ifrConteudoVisualizacao"]'))??null}function Sf(){let o=d("input",{type:"search",class:"spro-f-busca",placeholder:"Filtrar documentos","aria-label":"Filtrar documentos da \xE1rvore por nome ou n\xFAmero SEI",autocomplete:"off",spellcheck:"false"}),e=d("button",{type:"button",class:"spro-f-limpar","aria-label":"Limpar filtro",hidden:!0},W("fechar",12)),r=new Map;for(let u of _l)r.set(u.chave,d("button",{type:"button",class:"spro-f-chip","data-chip":u.chave,"aria-pressed":"false","aria-label":`${u.rotulo}. ${u.ajuda}`},u.rotulo));let t=d("span",{class:"spro-f-status-texto"}),a=d("span",{class:"spro-f-fila-texto"}),n=d("button",{type:"button",class:"spro-f-fila-acao",hidden:!0}),i=d("div",{class:"spro-f-prog-enchimento"}),s=d("div",{class:"spro-f-prog",role:"progressbar","aria-label":"Progresso do carregamento das pastas","aria-valuemin":"0","aria-valuemax":"100",hidden:!0},i),c=d("div",{class:"spro-f-fila",hidden:!0},d("div",{class:"spro-f-fila-linha"},a,n),s);return{raiz:d("div",{class:"spro-f-barra",role:"search","aria-label":"Filtro da \xE1rvore do processo","data-spro-processo-filtro":"1"},d("div",{class:"spro-f-linha"},d("span",{class:"spro-f-lupa","aria-hidden":"true"},W("busca",13)),o,e),d("div",{class:"spro-f-chips",role:"group","aria-label":"Mostrar s\xF3"},...r.values()),d("div",{class:"spro-f-status",role:"status","aria-live":"polite",hidden:!0},t,c)),busca:o,limpar:e,chips:r,status:t,fila:{raiz:c,texto:a,acao:n,barra:s,enchimento:i}}}function Rl(o,e={}){let r=o.doc,t=r.getElementById("divArvore");if(!t?.parentElement)return null;Do(r);let a=Sf(),n=Pf(r);for(let P of r.querySelectorAll(".spro-f-lupa-btn"))P.remove();let i=!1,s={...Lr},c={visiveis:0,total:0,pastasFechadas:0,pastas:0},l,u,p=!1,m=e.fila===void 0?or(r,e.opcoesFila):e.fila,f=e.opcoesFila?.teto??Ya,h=!1,b,g=()=>{let P=r.getElementById("divArvore");P?.parentElement&&(a.raiz.parentElement!==P.parentElement||a.raiz.nextElementSibling!==P)&&P.parentElement.insertBefore(a.raiz,P)},E={el:null,obs:null},x=()=>{let P=r.getElementById("topmenu");if(!P)return n.isConnected;E.el!==P&&typeof V=="function"&&(E.obs?.disconnect(),E.el=P,E.obs=new V(()=>{p||(x(),S())}),E.obs.observe(P,{childList:!0}));let D=wf(P,n);return D?(n.parentElement===P&&n.previousElementSibling===D||D.after(n),!0):n.isConnected},C=()=>{for(let P of[a.raiz,n])wo(r)?P.setAttribute("data-tema","escuro"):P.removeAttribute("data-tema")},O=P=>{let D=a.fila;if(D.raiz.hidden=!P,!P){D.raiz.removeAttribute("data-tom");return}D.raiz.setAttribute("data-tom",P.tom),D.texto.textContent!==P.texto&&(D.texto.textContent=P.texto),D.acao.hidden=!P.acao,P.acao&&(D.acao.textContent!==P.acao.rotulo&&(D.acao.textContent=P.acao.rotulo),D.acao.setAttribute("aria-label",P.acao.aria),D.acao.setAttribute("data-acao",P.acao.id)),D.barra.hidden=P.progresso===null,P.progresso!==null&&(D.barra.setAttribute("aria-valuenow",String(P.progresso)),D.enchimento.style.width=`${P.progresso}%`)},S=()=>{let P=er(s);for(let w of _l)a.chips.get(w.chave)?.setAttribute("aria-pressed",s[w.chave]?"true":"false");a.busca.value!==s.texto&&(a.busca.value=s.texto),a.limpar.hidden=!P;let D=m?.estado(),q=D?Ef(D,P,{pastasFechadas:c.pastasFechadas,teto:f,mostrarConcluida:h}):null,{principal:M}=Af(c,P,D?.fase==="carregando"||D?.fase==="pausada");a.status.textContent!==M&&(a.status.textContent=M),O(q),a.status.parentElement.hidden=!P,a.raiz.toggleAttribute("data-ativo",P);let T=c.total===0&&c.pastas===0&&!P;a.raiz.hidden=T||!i&&n.isConnected,n.hidden=T,n.setAttribute("aria-pressed",i?"true":"false");let v=P&&!i;n.toggleAttribute("data-ativo",v),n.setAttribute("aria-label",v?`${tn} (filtro ativo)`:tn)},I=()=>(c=nl(r,o.documentos.todos(),o.idProcedimento,s,{unidade:o.unidade.sigla}),S(),c),z=0,Q=()=>{if(p)return;g(),x();let P=Date.now();P-z>=Nl&&(z=P,I()),clearTimeout(u),u=setTimeout(()=>{p||(z=Date.now(),g(),x(),I())},Nl)},Z=()=>{!m||p||(er(s)?m.iniciar():m.encerrar(!0))},Y=P=>{s={...s,...P},I(),Z()};a.busca.addEventListener("input",()=>{s={...s,texto:a.busca.value},clearTimeout(l),l=setTimeout(()=>{p||(I(),Z())},bf)}),a.raiz.addEventListener("keydown",P=>{P.key==="Escape"&&(P.preventDefault(),P.stopPropagation(),er(s)&&P.target===a.busca?A():R(!0))}),n.addEventListener("click",()=>{i?R():$()});for(let[P,D]of a.chips)D.addEventListener("click",()=>Y({[P]:!s[P]}));let A=()=>{clearTimeout(l),s={...Lr},m?.encerrar(!0),I(),a.busca.focus()};a.limpar.addEventListener("click",A);let $=()=>{if(i){a.busca.focus();return}i=!0,S(),a.busca.focus()},R=(P=!1)=>{if(!i)return;clearTimeout(l);let D=P||a.raiz.contains(r.activeElement);s={...Lr},i=!1,m?.encerrar(!0),I(),D&&n.focus()},V=e.Observador??r.defaultView?.MutationObserver??globalThis.MutationObserver,J=r.getElementById("frmArvore")??t.parentElement,X=typeof V=="function"?new V(P=>{a.raiz.isConnected&&P.every(q=>a.raiz.contains(q.target)||q.addedNodes.length+q.removedNodes.length>0&&[...q.addedNodes,...q.removedNodes].every(M=>M===a.raiz))||Q()}):null;X?.observe(J,{childList:!0,subtree:!0});let B=Xo(r,C);return m?.aoMudar(P=>{p||(P.fase==="concluida"&&P.falhas.length===0&&P.feitas>0&&!h?(h=!0,clearTimeout(b),b=setTimeout(()=>{h=!1,p||S()},e.esperaConcluidaMs??xf)):P.fase!=="concluida"&&(h=!1),S(),P.fase==="carregando"&&I())}),a.fila.acao.addEventListener("click",()=>{let P=a.fila.acao.getAttribute("data-acao");P==="parar"?m?.parar():P==="continuar"?m?.continuar():P==="tentar"&&m?.tentarDeNovo()}),g(),x(),C(),I(),{estado:()=>({...s}),aberta:()=>i,abrir:$,fechar:R,lupa:()=>n,definir:Y,limpar:()=>{clearTimeout(l),s={...Lr},m?.encerrar(!0),I()},reaplicar:I,barra:()=>a.raiz,destruir:()=>{p=!0,clearTimeout(l),clearTimeout(u),clearTimeout(b),m?.encerrar(!0),m?.destruir(),X?.disconnect(),E.obs?.disconnect(),n.remove(),B(),il(r),a.raiz.remove()}}}var $l={direitos:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M16.59 8.79A5.6 5.6 0 1 0 16.59 15.21L14.78 13.95A3.4 3.4 0 1 1 14.78 10.05z"],letraC:["M19.28 6.11A9.5 9.5 0 1 0 19.28 17.89L16.21 15.54A5.5 5.5 0 1 1 16.21 8.46z"],link:["M9.01 21.49L12.69 17.81A4.6 4.6 0 0 0 6.19 11.31L2.51 14.99A4.6 4.6 0 0 0 9.01 21.49z","M7.46 19.94L11.14 16.26A2.4 2.4 0 0 0 7.74 12.86L4.06 16.54A2.4 2.4 0 0 0 7.46 19.94z","M17.81 12.69L21.49 9.01A4.6 4.6 0 0 0 14.99 2.51L11.31 6.19A4.6 4.6 0 0 0 17.81 12.69z","M16.26 11.14L19.94 7.46A2.4 2.4 0 0 0 16.54 4.06L12.86 7.74A2.4 2.4 0 0 0 16.26 11.14z","M10.62 15.15L15.15 10.62A1.25 1.25 0 0 0 13.38 8.85L8.85 13.38A1.25 1.25 0 0 0 10.62 15.15z"],subir:["M12 2.5 5.5 9h4.3v7h4.4V9h4.3z","M3 15.5h3v3.5h12v-3.5h3V22H3z"],baixar:["M12 17.5 5.5 11h4.3V3h4.4v8h4.3z","M3 15.5h3v3.5h12v-3.5h3V22H3z"],engrenagem:["M19.84 9.6L22.34 10.18L22.34 13.82L19.84 14.4L19.24 15.85L20.6 18.02L18.02 20.6L15.85 19.24L14.4 19.84L13.82 22.34L10.18 22.34L9.6 19.84L8.15 19.24L5.98 20.6L3.4 18.02L4.76 15.85L4.16 14.4L1.66 13.82L1.66 10.18L4.16 9.6L4.76 8.15L3.4 5.98L5.98 3.4L8.15 4.76L9.6 4.16L10.18 1.66L13.82 1.66L14.4 4.16L15.85 4.76L18.02 3.4L20.6 5.98L19.24 8.15z","M8.4 12a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0z"],documentoTexto:["M6 2h8.5l5.5 5.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z","M14 3.6v4.4h4.4z","M7.6 12h8.8v1.7H7.6z","M7.6 15.6h8.8v1.7H7.6z"],documentoAssinado:["M6 2h8.5l5.5 5.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z","M14 3.6v4.4h4.4z","M8.2 16.2l1.3-1.3 1.6 1.6 3.4-3.4 1.3 1.3-4.7 4.7z"],sincronizar:["M4.48 9.26A8 8 0 0 1 18.3 7.07L16.1 8.8A5.2 5.2 0 0 0 7.11 10.22zM14.22 9.92L19.44 11.76L20.46 6.32z","M19.52 14.74A8 8 0 0 1 5.7 16.93L7.9 15.2A5.2 5.2 0 0 0 16.89 13.78zM9.78 14.08L4.56 12.24L3.54 17.68z"],compartilhar:["M5.5 4H12v2.4H6.4v11.2h11.2V13H20v6a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19V5.5A1.5 1.5 0 0 1 5.5 4z","M14.5 2.5H21.5V9.5L18.9 6.9 12.9 12.9 11.1 11.1 17.1 5.1z"],copia:["M9 7h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z","M4 2h10a2 2 0 0 1 2 2v1.5h-2.2V4.2H4.2v10H5.5v2.3H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"],relacionar:["M3 12L3 8.5L6.5 5L14 5L14 2L21 6.5L14 11L14 8L7.5 8L6 9.5L6 12z","M21 12L21 15.5L17.5 19L10 19L10 22L3 17.5L10 13L10 16L16.5 16L18 14.5L18 12z"],pausa:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M8.4 7.5h2.5v9H8.4z","M13.1 7.5h2.5v9h-2.5z"],clipe:["M11.78 20.23L18.98 11.65A5.2 5.2 0 0 0 11.02 4.97L3.82 13.55A5.2 5.2 0 0 0 11.78 20.23z","M10.33 19.01L17.53 10.43A3.3 3.3 0 0 0 12.47 6.19L5.27 14.77A3.3 3.3 0 0 0 10.33 19.01z"],pdf:["M6 2h8.5l5.5 5.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z","M14 3.6v4.4h4.4z","M7.2 13h9.6v5H7.2z"],zip:["M6 2h8.5l5.5 5.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z","M10.2 3.2h1.8v1.8h-1.8z","M12 5h1.8v1.8H12z","M10.2 6.8h1.8v1.8h-1.8z","M12 8.6h1.8v1.8H12z","M10.2 10.4h1.8v1.8h-1.8z","M10 13.6h4V19h-4z"],bandeira:["M4.5 2.5h2V22h-2z","M6.5 4C9.5 2.4 12 5.4 15.5 4.4c1.6-.5 2.7-1 4-1.6v10c-1.3.7-2.4 1.2-4 1.7-3.5 1-6-2-9-.5z"],pasta:["M2.5 5.5a2 2 0 0 1 2-2h4.6l2 2.4h8.4a2 2 0 0 1 2 2v10.2a2 2 0 0 1-2 2H4.5a2 2 0 0 1-2-2z"],pastaAberta:["M2.5 5.5a2 2 0 0 1 2-2h4.6l2 2.4h7.4a2 2 0 0 1 2 2V10H7.2a2 2 0 0 0-1.9 1.4L2.5 19.6z","M5.9 11.9a1 1 0 0 1 .95-.7H22a.8.8 0 0 1 .76 1.05l-2.3 7.2a1.8 1.8 0 0 1-1.7 1.25H3.6z"],joia:["M2 10.5h4.4V21H2z","M8 10.5l3.4-7.2c.3-.7 1-1.1 1.7-1.1 1.3 0 2.2 1.2 1.9 2.4L14 9h5.5a2.5 2.5 0 0 1 2.4 3.1l-1.7 6.6a2.5 2.5 0 0 1-2.4 1.8H8z"],envelope:["M3 9.4 12 3l9 6.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M7.4 11.4h9.2v1.7H7.4z","M7.4 14.9h6v1.7h-6z"],camadas:["M12 2 2 7.5 12 13l10-5.5z","M3.6 11.2 2 12l10 5.5 10-5.5-1.6-.8L12 15.4z","M3.6 15.7 2 16.5 12 22l10-5.5-1.6-.8L12 19.9z"],ordenar:["M6.2 3h2.4v13H11.4l-4 4.6-4-4.6h2.8z","M13 4h4.2v2.3H13z","M13 9h7v2.3h-7z","M13 14h9.2v2.3H13z","M13 19h4v2.3h-4z"],encaminhar:["M14 4 22 11l-8 7v-4C8.8 14 5 16 2.6 20 3.2 13.4 6.9 9.2 14 8.4z"],imprimir:["M7 2h10v5H7z","M5 8.5h14a3 3 0 0 1 3 3V17h-4v-3H6v3H2v-5.5a3 3 0 0 1 3-3z","M7.5 15.5h9V22h-9z","M9.4 17.6h5.2V19H9.4z","M9.4 19.9h5.2v1.3H9.4z"],janelas:["M8 3h11.5A1.5 1.5 0 0 1 21 4.5V15a1.5 1.5 0 0 1-1.5 1.5H18V14.4h.8V7.2H9.2v1.2H7V4.5A1.5 1.5 0 0 1 8.5 3z","M3.5 8.5H15A1.5 1.5 0 0 1 16.5 10v9.5A1.5 1.5 0 0 1 15 21H3.5A1.5 1.5 0 0 1 2 19.5V10a1.5 1.5 0 0 1 1.5-1.5z","M4.2 12h9.6v6.6H4.2z"],proibido:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z","M5.56 7.12 7.12 5.56 18.44 16.88 16.88 18.44z"],ramificacao:["M6 2.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z","M6 16.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z","M18 2.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z","M5 7.6h2v8.8H5z","M17 7.6h2V9a4.2 4.2 0 0 1-4.2 4.2H11a2.6 2.6 0 0 0-2.6 2.6v.6H6.4v-.6A4.6 4.6 0 0 1 11 11.2h3.8A2.2 2.2 0 0 0 17 9z"],circulo:["M17.1 3.17A10.2 10.2 0 1 1 8.51 2.42L9.4 4.86A7.6 7.6 0 1 0 15.8 5.42z"],caneta:["M15.6 2.4 21.6 8.4 10.8 19.2 3.6 20.4l1.2-7.2z","M14.6 8.6a1.7 1.7 0 1 0 2.4 2.4 1.7 1.7 0 0 0-2.4-2.4z"],estrela:["M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8l-6.3 3.7 1.7-7.3L2 9.5l7.1-.6z"],arroba:["M20.6 18.02A10.5 10.5 0 1 1 22.5 12L20.2 12A8.2 8.2 0 1 0 18.72 16.7z","M7.6 12a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0z","M9.8 12a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0z","M15.6 8.4h2.4v8.4h-2.4z"],pastaSeta:["M2.5 5.5a2 2 0 0 1 2-2h4.6l2 2.4h8.4a2 2 0 0 1 2 2v10.2a2 2 0 0 1-2 2H4.5a2 2 0 0 1-2-2z","M7 11.2h5.6V9.2l4.2 3.3-4.2 3.3v-2H7z"],megafone:["M3 9.2h4.2L16.4 4v16l-9.2-5.2H3z","M5 15.6h3l1.2 5H6.4z","M18.4 8.6l2.8-1.6.9 1.5-2.8 1.6z","M18.6 11.2h3.4v1.8h-3.4z","M18.4 15.2l2.8 1.6-.9 1.5-2.8-1.6z"],linkExterno:["M5.5 4H11v2.4H6.4v11.2h11.2V13H20v6a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19V5.5A1.5 1.5 0 0 1 5.5 4z","M14 2.5h7.5V10L18.7 7.2 11.9 14 10.1 12.2 16.9 5.4z"],cursor:["M5 2l14 10.5-6.2 1 3.7 7-2.8 1.5-3.7-7L5 20z"],circuloSeta:["M22.5 12A10.5 10.5 0 1 1 22.5 11.98L20.3 11.99A8.3 8.3 0 1 0 20.3 12z","M7.11 10.22A5.2 5.2 0 0 1 17.2 12L15 12A3 3 0 0 0 9.18 10.97z"],arvore:["M9 2h6v5H9z","M2 16h6v5H2z","M16 16h6v5h-6z","M11 7h2v3.5h6V16h-2v-3.5H7V16H5v-5.5h6z"],informacao:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M10.7 10.5h2.6V18h-2.6z","M10.6 6h2.8v2.6h-2.8z"]},zl="http://www.w3.org/2000/svg";function If(o){return o in $l?$l[o]:Ha[o]}function Me(o,e=16,r=document){let t=r.createElementNS(zl,"svg"),a={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"currentColor",stroke:"none","aria-hidden":"true",focusable:"false",class:"spro-glifo spro-icone"};for(let[i,s]of Object.entries(a))t.setAttribute(i,s);let n=r.createElementNS(zl,"path");return n.setAttribute("d",If(o).join("")),n.setAttribute("fill-rule","evenodd"),t.append(n),t}var an="data-spro-nativo",nn="spro-nat-icone",Mf="spro-nat-pasta",Jt=16,Cf=[".sp.gov.br",".antt.gov.br"],Of="SEI Pro";function sn(o,e,r){return Uo(o,"disablequery")?!0:r!==Of||!Cf.some(t=>e.includes(t))?!1:Ao(o,"disablequery")||Uo(o,"disablequery")}function oa(o,e){return o.setAttribute("class",`${o.getAttribute("class")??""} ${e}`.trim()),o}function Kt(o){return o.hasAttribute(an)?!1:(o.setAttribute(an,"1"),!0)}function Lf(o){if(!o)return"";let e=qr(o,"infraTooltipMostrar")[0]?.[0];return typeof e!="string"||!e.trim()?"":(se(`<!DOCTYPE html><html><head></head><body>${e}</body></html>`).body?.textContent??"").replace(/\s+/g," ").trim()}function Tf(o){let e=o.getElementById("divConsultarAndamento");if(e&&Kt(e)){let a=e.querySelector("a");if(a){for(let n of a.querySelectorAll("img"))n.remove();a.prepend(oa(bo("lupa",Jt,o),nn))}}let r=o.getElementById("divRelacionados");r&&Kt(r)&&r.querySelector("label")?.prepend(oa(Me("relacionar",Jt,o),nn));let t=o.getElementById("divRelacionadosParciais");t&&Kt(t);for(let a of o.querySelectorAll(".divRelacionadosParcial a")){if(!Kt(a))continue;let n=a.classList.contains("protocoloFechado"),i=oa(Me(n?"pasta":"pastaAberta",Jt,o),Mf);i.setAttribute("data-spro-pasta",n?"fechada":"aberta"),a.prepend(i);let s=Lf(a.getAttribute("onmouseover"));s&&a.append(o.createTextNode(` (${s})`))}r&&!(r.textContent??"").trim()&&(r.style.display="none")}var kf="Abra as op\xE7\xF5es do SEI Pro para ativar as consultas adicionais";function ql(o,e){return async()=>await o("disablequery",!1)?(e(),!0):!1}function Nf(o,e){let r=o.getElementById("frmArvore");if(!r||o.getElementById("divConsultaExtras"))return;let t=o.createElement("a");t.setAttribute("href","#"),t.setAttribute("role","button"),t.setAttribute("title","Clique para ativar as consultas adicionais"),t.append(oa(bo("cadeado",Jt,o),nn),o.createTextNode("\xA0Bloqueada consultas adicionais"));let a=!1;t.addEventListener("click",i=>{if(i.preventDefault(),a)return;a=!0,t.setAttribute("aria-busy","true");let s=()=>{a=!1,t.removeAttribute("aria-busy")};e().then(c=>{c===!1&&(s(),t.setAttribute("title",kf))}).catch(c=>{s(),console.warn("[SEI Pro] ativar as consultas adicionais:",c)})});let n=o.createElement("div");n.id="divConsultaExtras",n.setAttribute(an,"1"),n.append(t),r.append(n)}function Hl(o,e){if(!Ao(e.dataValues,"infoarvore")||!Ae(e.armazenamento))return{estilo:!1,aviso:!1};Do(o),Tf(o);let r=sn(e.dataValues,e.host,e.namespace);return r&&Nf(o,e.aoAtivar),{estilo:!0,aviso:r}}var _f=720*60*1e3,Rf=300,$f=20,zf=300,cn=new Set;async function Vl(){let{listasSei:o}=await chrome.storage.local.get({listasSei:{}});return o&&typeof o=="object"?{...o}:{}}function qf(o,e){let r=o?.atualizadoEm;return typeof r=="number"&&e-r<_f}async function Hf(o,e,r,t){if(!cn.has(r)){cn.add(r);try{if(qf((await Vl())[r],t))return;let a=await Promise.allSettled([re(o,e,"1"),re(o,e,"2")]),n=[];if(a.forEach((s,c)=>{if(s.status!=="fulfilled")return;let l=c===1?2:1;for(let u of s.value){let p=String(u.id??"").trim(),m=String(u.texto??"").trim();p&&m&&n.length<Rf&&n.push({id:p.slice(0,$f),nome:m.slice(0,zf),nivel:l})}}),!n.length)return;let i=await Vl();i[r]={hipoteses:n,atualizadoEm:t},await chrome.storage.local.set({listasSei:i})}finally{cn.delete(r)}}}function Bl(o){if(sn(o.dataValues,o.host,o.namespace))return;let e=o.agora??Date.now;return r=>{Hf(o.sei,r,o.host,e()).catch(()=>{})}}function Vf(o){return o.marcadores.map(e=>{let[r="",...t]=e.split(" \u2014 ");return{id:"",nome:r.trim(),texto:t.join(" \u2014 ").trim(),icone:"",usuario:"",data:""}})}function Bf(o){return async()=>{try{return await o()}catch(e){throw new Error(te(e))}}}function Fl(o){let e=Ff(o);return Object.fromEntries(Object.entries(e).map(([r,t])=>[r,Bf(t)]))}function Ff(o){let e=st(o.arv),r={disponivel:!1,motivo:"consultas"},t={disponivel:!1,motivo:"acao"};return{dadosProcesso:async()=>o.consultasDesativadas?r:e.consultar?{disponivel:!0,valor:await Zc(o.http,o.arv,void 0,o.aoLerFormulario)}:t,anotacao:async()=>o.consultasDesativadas?r:e.anotar?{disponivel:!0,valor:await vr(o.http,o.arv)}:t,marcador:async()=>o.consultasDesativadas||!e.marcar?{itens:Vf(o.arv),editavel:!1}:{itens:await Wi(o.http,o.arv),editavel:!0},acompanhamento:async()=>o.consultasDesativadas?r:e.acompanhar?{disponivel:!0,valor:await Gi(o.http,o.arv)}:t,atribuicao:async()=>({...ji(o.arv,o.unidadeSigla),editavel:e.atribuir&&o.arv.nivel!=="sigiloso"}),blocoInterno:async()=>o.loja.ler("blocoInterno").dado??{unidade:o.unidadeSigla,blocos:[],completo:!1,coletadoEm:0}}}function ln(o){return o!==o.top&&/[?&]acao=procedimento_visualizar(&|$)/.test(o.location.search)}function Ul(o){o.documentElement?.setAttribute(ui,"1")}function Gl(o){o.documentElement?.setAttribute(pi,"1")}function jl(o){o.documentElement?.setAttribute(fi,"1")}function ea(o){return o===o.top&&/[?&]acao=procedimento_trabalhar(&|$)/.test(o.location.search)}function Wl(o){if(ea(o))return!0;try{return o.document?.documentElement?.hasAttribute(Da)??!1}catch{return!1}}function Ql(o){o.documentElement?.setAttribute(mi,"1")}function Zl(o){o.documentElement?.setAttribute(Da,"1"),o.documentElement?.setAttribute(gi,"1")}function Tr(o){try{for(let e=o;e!==e.top;e=e.parent)if(e.frameElement?.id==="frmCheckerProcessoPro")return!0}catch{}return!1}function Yl(o,e){let r=()=>e.querySelector("#divInfraSidebarMenu ul#infraMenu")?(o.body&&!o.body.classList.contains("newSEI")&&o.body.classList.add("newSEI"),!0):!1;!r()&&e!==o&&e.readyState==="loading"&&e.addEventListener("DOMContentLoaded",r,{once:!0})}var ra=["Copiar","Abrir","Acoes"],kr={Copiar:"Copiar",Abrir:"Abrir",Acoes:"A\xE7\xF5es"},Ro={tipo:"local"},to=(...o)=>({tipo:"acao",acoes:o}),ie=(...o)=>({tipo:"funcao",funcoes:o}),sr=[{id:"copiar-numero",nome:"Copiar n\xFAmero SEI",rotulo:"Copiar n\xFAmero SEI",grupo:"Copiar",icone:"copiar",origem:Ro,modo:"copy"},{id:"copiar-nome",nome:"Copiar nome do documento",rotulo:"Copiar nome do documento",grupo:"Copiar",icone:"documento",origem:Ro,modo:"name"},{id:"copiar-link",nome:"Copiar link do documento",rotulo:"Copiar link do documento",grupo:"Copiar",icone:"link",origem:Ro,modo:"link"},{id:"copiar-numero-link",nome:"Copiar n\xFAmero com link",rotulo:"Copiar n\xFAmero com link",grupo:"Copiar",icone:"link",origem:Ro,modo:"numberlink"},{id:"copiar-nome-link",nome:"Copiar nome com link",rotulo:"Copiar nome com link",grupo:"Copiar",icone:"link",origem:Ro,modo:"namelink"},{id:"duplicar",nome:"Duplicar documento",rotulo:"Duplicar documento",grupo:"Acoes",icone:"duplicar",origem:Ro,modo:"clone"},{id:"copiar-para",nome:"Copiar para...",rotulo:"Copiar para outro processo",grupo:"Acoes",icone:"saida",origem:Ro,modo:"copyto"},{id:"imprimir-web",nome:"Imprimir Web",rotulo:"Imprimir Web",grupo:"Abrir",icone:"imprimir",origem:to("documento_imprimir_web")},{id:"nova-aba",nome:"Visualizar em nova aba",rotulo:"Visualizar em nova aba",grupo:"Abrir",icone:"novaAba",origem:{tipo:"conteudo"},modo:"view"},{id:"baixar",nome:"Baixar documento",rotulo:"Baixar documento",grupo:"Abrir",icone:"baixar",origem:{tipo:"conteudo"}},{id:"consultar",nome:"Consultar documento",rotulo:"Consultar documento",grupo:"Abrir",icone:"olho",origem:to("documento_alterar","documento_alterar_recebido","documento_consultar","documento_consultar_recebido")},{id:"versoes",nome:"Vers\xF5es do documento",rotulo:"Vers\xF5es do documento",grupo:"Abrir",icone:"historico",origem:to("documento_versao_listar")},{id:"bloco",nome:"Incluir em bloco",rotulo:"Incluir em bloco",grupo:"Acoes",icone:"camadas",origem:to("bloco_escolher")},{id:"cancelar",nome:"Cancelar documento",rotulo:"Cancelar documento",grupo:"Acoes",icone:"cancelar",origem:to("documento_cancelar")},{id:"circular",nome:"Gerar circular",rotulo:"Gerar circular",grupo:"Acoes",icone:"atualizar",origem:to("documento_gerar_circular")},{id:"assinatura-externa",nome:"Assinatura externa",rotulo:"Assinatura externa",grupo:"Acoes",icone:"caneta",origem:to("assinatura_externa_gerenciar")},{id:"excluir",nome:"Excluir documento",rotulo:"Excluir documento",grupo:"Acoes",icone:"lixeira",origem:ie("excluirDocumento")},{id:"editar",nome:"Editar documento",rotulo:"Editar documento",grupo:"Acoes",icone:"lapis",origem:ie("editarConteudo")},{id:"assinar",nome:"Assinar documento",rotulo:"Assinar documento",grupo:"Acoes",icone:"caneta",origem:ie("assinarDocumento")},{id:"favorito",nome:"Adicionar aos favoritos",rotulo:"Adicionar aos favoritos",grupo:"Acoes",icone:"estrela",origem:to("protocolo_modelo_gerenciar","protocolo_modelo_cadastrar")},{id:"ciencia",nome:"Ci\xEAncia",rotulo:"Ci\xEAncia",grupo:"Acoes",icone:"check",origem:ie("cienciaDocumento")},{id:"email",nome:"Enviar por e-mail",rotulo:"Enviar por e-mail",grupo:"Acoes",icone:"email",origem:ie("enviarEmailDocumento","encaminharEmail")},{id:"mover",nome:"Mover p/ outro processo",rotulo:"Mover p/ outro processo",grupo:"Acoes",icone:"mover",origem:to("documento_mover")},{id:"intimacao",nome:"Intima\xE7\xE3o eletr\xF4nica",rotulo:"Intima\xE7\xE3o eletr\xF4nica",grupo:"Acoes",icone:"sino",origem:to("md_pet_intimacao_cadastrar")}],ta=[{id:"p-copiar-numero",nome:"Copiar n\xFAmero do processo",rotulo:"Copiar n\xFAmero do processo",grupo:"Copiar",icone:"copiar",origem:Ro},{id:"p-copiar-so-numero",nome:"Copiar somente o n\xFAmero",rotulo:"Copiar somente o n\xFAmero",grupo:"Copiar",icone:"teclado",origem:Ro},{id:"p-copiar-link",nome:"Copiar link do processo",rotulo:"Copiar link do processo",grupo:"Copiar",icone:"link",origem:Ro},{id:"p-upload",nome:"Enviar Documento Externo",rotulo:"Enviar Documento Externo",grupo:"Acoes",icone:"subir",origem:Ro},{id:"p-lote",nome:"A\xE7\xF5es em Lote",rotulo:"A\xE7\xF5es em Lote",grupo:"Acoes",icone:"ajustes",origem:Ro},{id:"p-urgencia",nome:"Adicionar ou Remover Urg\xEAncia",rotulo:"Adicionar/Remover Urg\xEAncia",grupo:"Acoes",icone:"alerta",origem:Ro},{id:"p-incluir-doc",nome:"Incluir Documento",rotulo:"Incluir Novo Documento",grupo:"Acoes",icone:"mais",origem:to("documento_escolher_tipo")},{id:"p-alterar",nome:"Consultar/Alterar Processo",rotulo:"Consultar/Alterar Processo",grupo:"Abrir",icone:"lapis",origem:to("procedimento_alterar","procedimento_consultar")},{id:"p-relacionado",nome:"Iniciar Processo Relacionado",rotulo:"Iniciar Proc. Relacionado",grupo:"Acoes",icone:"atualizar",origem:to("procedimento_escolher_tipo_relacionado")},{id:"p-acompanhamento",nome:"Acompanhamento Especial",rotulo:"Acompanhamento Especial",grupo:"Abrir",icone:"olho",origem:to("acompanhamento_gerenciar")},{id:"p-enviar",nome:"Enviar Processo",rotulo:"Enviar Processo",grupo:"Acoes",icone:"saida",origem:to("procedimento_enviar")},{id:"p-andamento",nome:"Atualizar Andamento",rotulo:"Atualizar Andamento",grupo:"Acoes",icone:"atualizar",origem:to("procedimento_atualizar_andamento")},{id:"p-atribuir",nome:"Atribuir Processo",rotulo:"Atribuir Processo",grupo:"Acoes",icone:"pessoa",origem:to("procedimento_atribuicao_cadastrar")},{id:"p-duplicar",nome:"Duplicar Processo",rotulo:"Duplicar Processo",grupo:"Acoes",icone:"duplicar",origem:to("procedimento_duplicar")},{id:"p-relacionamentos",nome:"Relacionamentos do Processo",rotulo:"Relacionamentos do Processo",grupo:"Abrir",icone:"camadas",origem:to("procedimento_relacionar")},{id:"p-acesso-externo",nome:"Gerenciar Disponibiliza\xE7\xF5es de Acesso Externo",rotulo:"Gerenciar Acesso Externo",grupo:"Abrir",icone:"pessoa",origem:to("acesso_externo_gerenciar")},{id:"p-anotacoes",nome:"Anota\xE7\xF5es",rotulo:"Anota\xE7\xF5es",grupo:"Abrir",icone:"nota",origem:to("anotacao_registrar")},{id:"p-sobrestar",nome:"Sobrestar Processo",rotulo:"Sobrestar Processo",grupo:"Acoes",icone:"relogio",origem:to("procedimento_sobrestar")},{id:"p-anexar",nome:"Anexar Processo",rotulo:"Anexar Processo",grupo:"Acoes",icone:"alca",origem:to("procedimento_anexar")},{id:"p-pdf",nome:"Gerar Arquivo PDF do Processo",rotulo:"Gerar Arquivo PDF",grupo:"Abrir",icone:"baixar",origem:to("procedimento_gerar_pdf")},{id:"p-zip",nome:"Gerar Arquivo ZIP do Processo",rotulo:"Gerar Arquivo ZIP",grupo:"Abrir",icone:"baixar",origem:to("procedimento_gerar_zip")},{id:"p-ponto-controle",nome:"Gerenciar Ponto de Controle",rotulo:"Gerenciar Ponto de Controle",grupo:"Abrir",icone:"calendario",origem:to("ponto_controle_gerenciar","controle_prazo_definir")},{id:"p-marcador",nome:"Gerenciar Marcador",rotulo:"Gerenciar Marcador",grupo:"Abrir",icone:"etiqueta",origem:to("andamento_marcador_gerenciar")},{id:"p-concluir",nome:"Concluir Processo",rotulo:"Concluir/Reabrir Processo",grupo:"Acoes",icone:"check",origem:to("procedimento_concluir")},{id:"p-ciencia",nome:"Ci\xEAncia",rotulo:"Ci\xEAncia",grupo:"Acoes",icone:"check",origem:ie("cienciaProcesso")},{id:"p-correspondencia",nome:"Enviar Correspond\xEAncia Eletr\xF4nica",rotulo:"Enviar Correspond\xEAncia",grupo:"Acoes",icone:"email",origem:ie("enviarEmailProcedimento")},{id:"p-bloco",nome:"Incluir em Bloco",rotulo:"Incluir em Bloco",grupo:"Acoes",icone:"camadas",origem:ie("incluirEmBloco")},{id:"p-reabrir",nome:"Reabrir Processo",rotulo:"Concluir/Reabrir Processo",grupo:"Acoes",icone:"restaurar",origem:ie("reabrirProcesso")},{id:"p-ordenar",nome:"Ordenar \xC1rvore do Processo",rotulo:"Ordenar \xC1rvore",grupo:"Acoes",icone:"ordenar",origem:to("arvore_ordenar")}],Qo="Ativar menu ao clicar",aa=["Copiar n\xFAmero SEI","Copiar nome do documento","Copiar link do documento","Duplicar documento","Copiar para..."],na=["Copiar n\xFAmero do processo","Copiar link do processo","Enviar Documento Externo","A\xE7\xF5es em Lote","Atribuir Processo","Adicionar ou Remover Urg\xEAncia"],ia=["Copiar n\xFAmero SEI","Copiar link do documento","Duplicar documento"],Uf={"Add/Remover Urg\xEAncia":"Adicionar ou Remover Urg\xEAncia","A\xE7\xF5es em lote":"A\xE7\xF5es em Lote"},dn=o=>Uf[o]??o;function Nr(o,e){let r=dn(e);return o.find(t=>t.nome===r)}var CE=sr.filter(o=>o.modo).map(o=>o.nome);var un="configViewFlashMenuPro",pn="configViewFlashDocMenuPro",mn="configViewFlashDocArvorePro",fn="configViewFlashPanelArvorePro",Gf=[["Copiar n\xFAmero do processo","direitos"],["Copiar somente o n\xFAmero","letraC"],["Copiar link do processo","link"],["Enviar Documento Externo","subir","Precisa da op\xE7\xE3o de envio de documentos externos"],["A\xE7\xF5es em Lote","engrenagem","Precisa da op\xE7\xE3o A\xE7\xF5es em lote"],["Adicionar ou Remover Urg\xEAncia","alerta","P\xF5e ou tira o (URGENTE) da especifica\xE7\xE3o"],["Incluir Documento","documentoTexto"],["Consultar/Alterar Processo","documentoAssinado"],["Iniciar Processo Relacionado","sincronizar"],["Acompanhamento Especial","olho"],["Enviar Processo","compartilhar"],["Atualizar Andamento","globo"],["Atribuir Processo","usuarios"],["Duplicar Processo","copia"],["Relacionamentos do Processo","relacionar"],["Gerenciar Disponibiliza\xE7\xF5es de Acesso Externo","usuarioGravata"],["Anota\xE7\xF5es","nota"],["Sobrestar Processo","pausa"],["Anexar Processo","clipe"],["Gerar Arquivo PDF do Processo","pdf"],["Gerar Arquivo ZIP do Processo","zip"],["Gerenciar Ponto de Controle","bandeira"],["Gerenciar Marcador","etiquetas"],["Concluir Processo","pastaAberta"],["Ci\xEAncia","joia"],["Enviar Correspond\xEAncia Eletr\xF4nica","envelope"],["Incluir em Bloco","camadas"],["Reabrir Processo","pastaAberta"],["Ordenar \xC1rvore do Processo","ordenar"]],jf=[["Copiar n\xFAmero SEI","direitos"],["Copiar nome do documento","documentoTexto"],["Copiar link do documento","link"],["Duplicar documento","copia"],["Copiar para...","encaminhar","Abre a janela de copiar para outro processo"],["Imprimir Web","imprimir"],["Visualizar em nova aba","janelas"],["Baixar documento","baixar"],["Consultar documento","usuarios"],["Incluir em bloco","livro"],["Cancelar documento","proibido"],["Vers\xF5es do documento","ramificacao"],["Gerar circular","circulo"],["Assinatura externa","documentoAssinado"],["Excluir documento","lixeira"],["Editar documento","lapis"],["Assinar documento","caneta"],["Adicionar aos favoritos","estrela"],["Ci\xEAncia","joia"],["Enviar por e-mail","arroba"],["Mover p/ outro processo","pastaSeta"],["Intima\xE7\xE3o eletr\xF4nica","megafone"],["Copiar n\xFAmero com link","circuloSeta"],["Copiar nome com link","linkExterno"]],Wf=[["Copiar n\xFAmero SEI","direitos"],["Copiar nome do documento","documentoTexto"],["Copiar link do documento","link"],["Duplicar documento","copia"],["Copiar para...","encaminhar","Copiar documento para outro processo"],["Copiar n\xFAmero com link","circuloSeta"],["Copiar nome com link","linkExterno"],["Visualizar em nova aba","janelas"]],Qf=[["Anota\xE7\xF5es","nota","Notas do processo, logo abaixo de Consultar Andamento"],["Atribui\xE7\xE3o","usuarioGravata","Quem est\xE1 com o processo na unidade"],["Tipo de Procedimento","caixa","O tipo do processo"],["Marcador","etiquetas","Os marcadores do processo na unidade"],["N\xEDvel de Acesso","cadeado","P\xFAblico, restrito ou sigiloso"],["Interessados","usuarios","Quem \xE9 interessado no processo"],["Assuntos","favorito","Os assuntos do processo"],["Observa\xE7\xF5es","balao","As observa\xE7\xF5es da unidade"],["Bloco Interno","livro","Os blocos internos que incluem o processo"],["Acompanhamento Especial","olho","O acompanhamento especial do processo"]];function sa(o,e){return o.map(([r,t,a])=>{let n=e==="processo"?Nr(ta,r):e==="documento"?Nr(sr,r):void 0;return{nome:r,glifo:t,...a?{dica:a}:{},...n?{grupo:kr[n.grupo]}:{}}})}var Zo=[{id:"processo",rotulo:"Processo",glifo:"pastaAberta",titulo:"Menu r\xE1pido do processo",descricao:"O menu que abre no n\xFAmero do processo, no alto da \xE1rvore.",chave:un,bloco:"menuproc",rotuloGeral:"Menu r\xE1pido do processo",itens:sa(Gf,"processo"),padrao:na,ordenavel:!0},{id:"documentos",rotulo:"Documentos",glifo:"documentoTexto",titulo:"Menu r\xE1pido dos documentos",descricao:"O menu que abre no \xEDcone de cada documento. O que depende do SEI s\xF3 aparece quando ele oferece a a\xE7\xE3o para o documento.",chave:pn,bloco:"menudoc",rotuloGeral:"Menu r\xE1pido dos documentos",itens:sa(jf,"documento"),padrao:aa,ordenavel:!0},{id:"arvore",rotulo:"\xC1rvore",glifo:"arvore",titulo:"\xCDcones r\xE1pidos na \xE1rvore",descricao:"Os \xEDcones que ficam ao lado do nome de cada documento, na ordem escolhida.",chave:mn,bloco:"iconstree",rotuloGeral:"\xCDcones r\xE1pidos na \xE1rvore",itens:sa(Wf,null),padrao:ia,ordenavel:!0},{id:"painel",rotulo:"Painel",glifo:"informacao",titulo:"Painel de Informa\xE7\xF5es na \xE1rvore",descricao:"Os pain\xE9is que aparecem abaixo da \xE1rvore do processo.",chave:fn,bloco:"panelinfo",rotuloGeral:"Painel de Informa\xE7\xF5es na \xE1rvore",itens:sa(Qf,null),padrao:za,ordenavel:!1}];var gn={nome:Qo,glifo:"cursor",dica:"Abre o menu ao clicar no \xEDcone do documento, em vez de ao passar o mouse"};var vn=new Set;function Zf(o){return vn.add(o),()=>void vn.delete(o)}function ca(o){for(let e of[...vn])try{e(o)}catch(r){console.warn("[SEI Pro] personaliza\xE7\xE3o:",r)}}var Yf={[un]:"processo",[pn]:"documentos",[mn]:"arvore",[fn]:"painel"};function Xf(o){let e=r=>{let t=r.key;if(t===null||t==="optionsPro")return ca("todas");let a=Yf[t];a&&ca(a)};return o.addEventListener("storage",e),()=>o.removeEventListener("storage",e)}function Xl(o,e){let r=Zo.find(a=>a.id===e);if(!r)return"";let t=null;try{t=o.getItem(r.chave)}catch{t=null}return`${t??""}|${String(Be(o,`optionsFlashMenu_${r.bloco}`)??"")}`}function la(o,e,r){let t=new Map(Zo.map(s=>[s.id,Xl(o,s.id)])),n=Zf(s=>{for(let c of Zo){if(s!=="todas"&&s!==c.id)continue;let l=Xl(o,c.id);l!==t.get(c.id)&&(t.set(c.id,l),r(c.id))}}),i=e?Xf(e):()=>{};return()=>{n(),i()}}function Kl(o){return o.includes(" ")?o.split(" ").pop()??"":""}function cr(o){let e=Kl(o.trim());return e.includes("(")?e.replace(")","").replace("(","").trim():e}function Jl(o){let e=o.trim(),r=Kl(e);return r&&e.split(" ").includes(r)?e.replace(r,"").trim():e}function od(o){return o==="citacaodoc_2"?"SEI ":o==="citacaodoc_5"?"Doc. SEI n\xBA ":o==="citacaodoc_3"||o==="citacaodoc_4"?"":"SEI n\xBA "}var Kf=o=>o.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"),hn=o=>o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),bn=(o,e)=>`<a href="${Kf(o)}" target="_blank">${hn(e)}</a>`,ed=o=>({texto:cr(o.rotulo)});function rd(o){let e=cr(o.rotulo);return o.citacaoOpcao==="citacaodoc_4"?{texto:e}:{texto:`${Jl(o.rotulo)} (${od(o.citacaoOpcao)}${e})`}}var td=o=>({texto:o.linkDocumento});function ad(o){let e=cr(o.rotulo);return{texto:e,html:bn(o.linkDocumento,e)}}function nd(o){let e=cr(o.rotulo);if(o.citacaoOpcao==="citacaodoc_4")return{texto:e,html:bn(o.linkDocumento,e)};let r=Jl(o.rotulo),t=od(o.citacaoOpcao);return{texto:`${r} (${t}${e})`,html:`${hn(r)} (${hn(t)}${bn(o.linkDocumento,e)})`}}var id=o=>/\d/.test(o)?(o.match(/\d+/g)??[]).join(""):o;function xn(o,e,r){return`${o}?acao=procedimento_trabalhar&id_procedimento=${e}${r?`&id_documento=${r}`:""}`}function sd(o){return ra.flatMap(e=>o.filter(r=>r.grupo===e))}function An(o,e,r){let t=new Set,a=[];for(let n of e??r){if(n===Qo)continue;let i=Nr(o,n);i&&!t.has(i.id)&&(t.add(i.id),a.push(i))}return a}var cd=(o,e)=>{for(let r of e){let t=lo([...o],r);if(t)return t}return null};function ld(o,e){return e.find(r=>o?.includes(r))??null}var dd={excluirDocumento:"linkExcluirDocumento",cienciaDocumento:"linkCienciaDocumento",assinarDocumento:"linkAssinarDocumento",editarConteudo:"linkEditarConteudo",enviarEmailDocumento:"linkDocumentoEnviarEmail",encaminharEmail:"linkEncaminharEmail",cienciaProcesso:"linkCienciaProcesso",reabrirProcesso:"linkReabrirProcesso",enviarEmailProcedimento:"linkProcedimentoEnviarEmail"};function Jf(o){let e=o.rotulo.trim()||o.id;return o.dado?.externo?e:`${e}.html`}var og=new Set(["copiar-link","copiar-numero-link","copiar-nome-link"]);function eg(o,e,r){let t=r.servicos,a={rotulo:e.rotulo,citacaoOpcao:r.citacao,linkDocumento:xn(r.base,r.idProcedimento,e.id)};switch(o.id){case"copiar-numero":return{executar:()=>t.copiar(ed(a),"N\xFAmero SEI copiado.")};case"copiar-nome":return{executar:()=>t.copiar(rd(a),"Nome copiado.")};case"copiar-link":return{executar:()=>t.copiar(td(a),"Link copiado.")};case"copiar-numero-link":return{executar:()=>t.copiar(ad(a),"N\xFAmero com link copiado.")};case"copiar-nome-link":return{executar:()=>t.copiar(nd(a),"Nome com link copiado.")};case"duplicar":case"copiar-para":{let n=e.dado?.externo===!0,i=e.dado?.cancelado===!0,s=!r.podeIncluirDocumento,c=i?"cancelado":n?"s\xF3 documento do SEI":e.dado?void 0:"indispon\xEDvel";if(o.id==="copiar-para")return{desativado:!!c||void 0,dica:c,executar:()=>t.legado("copiar-para",e.id)};let l=c??(s?"processo fechado":void 0);return{desativado:!!l||void 0,dica:l,executar:async()=>{let u=e.dado?.numero||(e.rotulo.match(/(\d{5,})\)?\s*$/)?.[1]??"");if(!u)return t.avisar("N\xE3o foi poss\xEDvel achar o n\xFAmero SEI deste documento.",6e3);let p=!1;if(/minuta/i.test(e.rotulo)){let m=await t.perguntarMinuta();if(!m)return;p=m==="remover"}await t.duplicar(u,p)}}}default:return{executar:()=>{}}}}function ud(o,e,r){let t={id:o.id,nome:o.nome,grupo:o.grupo,rotulo:o.rotulo,icone:o.icone},a=r.servicos,n=e.dado,i=o.origem;if(i.tipo==="local")return!(n?.numero||cr(e.rotulo))||og.has(o.id)&&e.id.includes("-")?null:{...t,...eg(o,e,r)};if(!n)return null;if(i.tipo==="conteudo"){if(!n.src)return null;let u=n.src;return o.id==="baixar"?{...t,executar:()=>a.baixar(u,Jf(e))}:{...t,executar:()=>a.abrirEmNovaAba(u)}}if(i.tipo==="acao"){let u=cd(n.acoes,i.acoes);return u?o.id==="imprimir-web"?{...t,executar:()=>a.abrirEmNovaAba(u)}:{...t,executar:()=>a.abrirNoVisualizador(u)}:null}let s=ld(n.funcoes,i.funcoes);if(!s)return null;let c=dd[s];if(!c)return null;let l=async u=>{let p=await a.linkDaTela(n.link,c);if(!p)return a.avisar("O SEI n\xE3o devolveu o endere\xE7o desta a\xE7\xE3o. Abra o documento e use o bot\xE3o da barra.",6e3);u==="aba"?a.abrirEmNovaAba(p):a.abrirNoVisualizador(p)};switch(o.id){case"excluir":return{...t,perigo:!0,executar:async()=>{await a.confirmar(`Excluir o documento ${e.rotulo.trim()}?`,"Excluir")&&await l("visualizador")}};case"ciencia":return{...t,executar:()=>l("visualizador")};case"editar":return n.assinado||n.cancelado?null:{...t,executar:()=>l("aba")};default:return{...t,executar:()=>l("aba")}}}function pd(o,e){let r=[];for(let t of An(sr,e.selecao,aa)){let a=ud(t,o,e);a&&r.push(a)}return sd(r)}function da(o,e,r){let t=[];for(let a of An(sr,r,ia)){if(!a.modo||a.id==="duplicar"&&(o.dado?.externo!==!1||!e.podeIncluirDocumento)||a.id==="nova-aba"&&!o.dado?.src)continue;let n=ud(a,o,e);n&&!n.desativado&&t.push({...n,modo:a.modo})}return t}function md(o){let e=o.servicos,r=[],t=xn(o.base,o.idProcedimento);for(let a of An(ta,o.selecao,na)){let n={id:a.id,nome:a.nome,grupo:a.grupo,rotulo:a.rotulo,icone:a.icone},i=a.origem;if(i.tipo==="local"){switch(a.id){case"p-copiar-numero":r.push({...n,executar:()=>e.copiar({texto:o.protocolo},"N\xFAmero do processo copiado.")});break;case"p-copiar-so-numero":r.push({...n,executar:()=>e.copiar({texto:id(o.protocolo)},"N\xFAmero copiado.")});break;case"p-copiar-link":r.push({...n,executar:()=>e.copiar({texto:t},"Link do processo copiado.")});break;case"p-upload":o.uploadLigado&&r.push({...n,executar:()=>e.legado("enviar-externo")});break;case"p-lote":o.loteLigado&&r.push({...n,executar:()=>e.legado("acoes-em-lote")});break;case"p-urgencia":r.push({...n,executar:()=>e.alternarUrgencia()});break}continue}if(i.tipo==="acao"){let s=cd(o.acoesProcesso,i.acoes);s&&r.push({...n,executar:()=>e.abrirNoVisualizador(s)});continue}if(i.tipo==="funcao"){let s=ld(o.funcoesProcesso,i.funcoes);if(!s)continue;if(s==="incluirEmBloco"){r.push({...n,executar:()=>{e.clicarBotaoNativo(s)||e.avisar("Clique no n\xFAmero do processo para abri-lo e use este item de novo.",6e3)}});continue}let c=dd[s];if(!c)continue;r.push({...n,executar:async()=>{let l=await e.linkDaTela(o.linkProcesso,c);if(!l)return e.avisar("O SEI n\xE3o devolveu o endere\xE7o desta a\xE7\xE3o. Abra o processo e use o bot\xE3o da barra.",6e3);s==="enviarEmailProcedimento"?e.abrirEmNovaAba(l):e.abrirNoVisualizador(l)}})}}return sd(r)}var _r="spro-pm-icone",fd="data-spro-pm-sig",gd=["breackline_doc"],rg="spro-fav-doc";function tg(o){return(o.textContent??"").replace(/\s+/g," ").trim()}function ag(o,e){return d("span",{class:`action-doc action-${o.modo} ${_r}`,"data-id":e,"data-action":o.modo,"data-rotulo":o.rotulo,role:"button",tabindex:"-1","aria-label":o.rotulo},W(o.icone,12))}function ng(o,e,r){let t=r.map(l=>l.modo).join(","),a=[],n=null,i=!1;for(let l=o.nextElementSibling;l;l=l.nextElementSibling)if(l.classList.contains(_r))a.push(l),!n&&l.getAttribute("data-id")===e&&(i=!0);else if(gd.some(u=>l.classList.contains(u)))n=l;else{if(l.classList.contains("action-doc")||l.classList.contains(rg))continue;break}a=a.filter(l=>l.getAttribute("data-id")===e);let s=!(n&&i);if(a.length&&s&&a[0]?.getAttribute(fd)===t&&a.length===r.length)return!1;for(let l of a)l.remove();if(!r.length)return!0;let c=n??o;for(;c.nextElementSibling&&gd.some(l=>c.nextElementSibling?.classList.contains(l));)c=c.nextElementSibling;for(let l of r){let u=ag(l,e);u.setAttribute(fd,t),c.after(u),c=u}return!0}function vd(o,e,r,t,a){let n=0,i=t(),s=a();for(let c of o.querySelectorAll('a[id^="anchor"]:not([id^="anchorImg"])')){let l=Lo(c.id,"anchor");if(!l||l===e||!o.getElementById(`anchorImg${l}`))continue;let u=r(l,tg(c)),p=da(u,i,s);ng(c,l,p)&&(n+=1)}return n}function En(o){for(let e of o.querySelectorAll(`.${_r}`))e.remove()}function hd(o,e,r){let a=o.defaultView?.MutationObserver??globalThis.MutationObserver,n,i=()=>{clearTimeout(n),n=setTimeout(r,150)},s=o.querySelector("#divArvore")??o.body,c=typeof a=="function"&&s?new a(i):null;c?.observe(s,{childList:!0,subtree:!0});let l=m=>{if(m.getAttribute("aria-busy")==="true")return;let f=m.getAttribute("data-id")??"",h=m.getAttribute("data-action")??"";m.setAttribute("aria-busy","true");let b=()=>{m.removeAttribute("aria-busy"),m.classList.add("feito"),setTimeout(()=>m.classList.remove("feito"),900)};Promise.resolve(e(f,h)).catch(g=>console.warn("[SEI Pro] \xEDcone r\xE1pido:",g)).finally(b)},u=m=>{let f=m.target?.closest?.(`.${_r}`);f&&(m.preventDefault(),m.stopPropagation(),l(f))},p=m=>{if(m.key!=="Enter"&&m.key!==" ")return;let f=m.target?.closest?.(`.${_r}`);f&&(m.preventDefault(),l(f))};return o.addEventListener("click",u,!0),o.addEventListener("keydown",p,!0),()=>{c?.disconnect(),clearTimeout(n),o.removeEventListener("click",u,!0),o.removeEventListener("keydown",p,!0)}}function bd(o,e,r){let t=o.ownerDocument,a=d("div",{class:"spro-menu-pop spro-pm",role:"menu","aria-label":r.rotulo,...r.escuro?{"data-tema":"escuro"}:{}}),n=[],i=!1,s=m=>{let f=d("button",{type:"button",role:"menuitem",class:`spro-menu-item${m.perigo?" spro-menu-perigo":""}${m.desativado?" spro-pm-desativado":""}`,tabindex:"-1","data-item":m.id,...m.desativado?{"aria-disabled":"true"}:{}},d("span",{class:"spro-menu-icone","aria-hidden":"true"},W(m.icone,15)),d("span",{class:"spro-menu-rotulo"},m.rotulo),m.dica?d("span",{class:"spro-menu-dica"},m.dica):null);return f.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation(),!m.desativado&&(u(!0),r.aoEscolher(m))}),n.push(f),f};for(let m of ra){let f=e.filter(h=>h.grupo===m);f.length&&a.append(d("div",{class:"spro-pm-grupo",role:"group","aria-label":kr[m]},d("div",{class:"spro-pm-titulo","aria-hidden":"true"},kr[m]),...f.map(s)))}r.rodape?.length&&a.append(d("div",{class:"spro-menu-sep",role:"separator"}),...r.rodape.map(s));let c=m=>{if(!n.length)return;let f=(m+n.length)%n.length;for(let[h,b]of n.entries())b.setAttribute("tabindex",h===f?"0":"-1");n[f]?.focus?.({preventScroll:!0})};for(let m of n)m.addEventListener("pointermove",()=>c(n.indexOf(m)));let l=rt(o,a,{largura:r.largura??236,alturaMaxima:440,distancia:-8,aoFechar:()=>u(!1)});o.setAttribute("aria-haspopup","menu"),o.setAttribute("aria-expanded","true");function u(m){if(i)return;i=!0;let f=a.contains(t.activeElement);l.fechar(),o.setAttribute("aria-expanded","false"),t.removeEventListener("keydown",p,!0),(m||f)&&o.focus?.({preventScroll:!0}),r.aoFechar()}function p(m){if(m.key==="Escape"){m.preventDefault(),m.stopPropagation(),u(!0);return}if(!r.focar&&!a.contains(t.activeElement))return;let f=n.findIndex(h=>h.getAttribute("tabindex")==="0");switch(m.key){case"ArrowDown":c(f+1);break;case"ArrowUp":c(f-1);break;case"Home":c(0);break;case"End":c(n.length-1);break;case"Enter":case" ":n[f]?.click();break;case"Tab":u(!0);return;default:return}m.preventDefault(),m.stopPropagation()}return t.addEventListener("keydown",p,!0),r.focar&&c(0),{el:a,fechar:()=>u(!1)}}var ig="seipro-processo-menu",yn="data-spro-pm-pedido";async function sg(o,e){if(!e.html)return Oa(o,e.texto);let r=o.defaultView;try{if(r?.ClipboardItem&&r.navigator.clipboard?.write)return await r.navigator.clipboard.write([new r.ClipboardItem({"text/html":new Blob([e.html],{type:"text/html"}),"text/plain":new Blob([e.texto],{type:"text/plain"})})]),!0}catch{}let t=!1,a=n=>{n.clipboardData?.setData("text/html",e.html??""),n.clipboardData?.setData("text/plain",e.texto),n.preventDefault()};o.addEventListener("copy",a);try{t=o.execCommand("copy")}catch{t=!1}return o.removeEventListener("copy",a),t}function xd(o){let e=o.getElementById("ifrConteudoVisualizacao")??o.getElementById("ifrVisualizacao");if(!e)return[];let r=[e];try{let t=e.contentDocument?.getElementById("ifrVisualizacao");t&&t!==e&&r.push(t)}catch{}return r}function Ad(o){let{ctx:e}=o,r=e.doc,t=i=>new URL(i,r.baseURI).href,a=(i,s)=>uo(e,i,s),n=(i,s,c)=>new Promise(l=>{let u=null,p=ao(e,{titulo:i,icone:"alerta",largura:420,conteudo:[d("p",{},s),So(...c.map(m=>m.principal?Oo(m.rotulo,()=>{u=m.id,p.fechar()}):d("button",{type:"button",class:"spro-botao",onclick:()=>{u=m.id,p.fechar()}},m.rotulo)))],aoFechar:()=>l(u)})});return{async copiar(i,s){let c=await sg(r,i);a(c?s:"N\xE3o foi poss\xEDvel copiar.",1800)},abrirNoVisualizador(i){let s=xd(e.topo),c=s[s.length-1];if(!c)return a("N\xE3o achei o visualizador do SEI nesta tela.",5e3);c.setAttribute("src",t(i))},abrirEmNovaAba(i){let s=d("a",{href:t(i),target:"_blank",rel:"noopener"});r.body.append(s),s.click(),s.remove()},baixar(i,s){let c=d("a",{href:t(i),download:s});r.body.append(c),c.click(),c.remove()},async duplicar(i,s){a("Duplicando o documento...",2e4);try{await ti(o.sei,i,{aplicar:!0},{semMinuta:s}),a(`Documento ${i} duplicado. Atualizando a \xE1rvore...`,5e3),o.recarregarArvore()}catch(c){a(ko(c),8e3)}},async perguntarMinuta(){let i=await n("Duplicar documento","Deseja duplicar o documento sem a denomina\xE7\xE3o MINUTA?",[{id:"manter",rotulo:"Mantenha MINUTA"},{id:"remover",rotulo:"Remova a denomina\xE7\xE3o MINUTA",principal:!0}]);return i==="remover"||i==="manter"?i:null},async confirmar(i,s){return await n("Confirmar",i,[{id:"voltar",rotulo:"Voltar"},{id:"ok",rotulo:s,principal:!0}])==="ok"},async linkDaTela(i,s){let c=await o.http.obter(i),l=new RegExp(`var\\s+${s}\\s*=\\s*'([^']+)'`).exec(c.html);return l?(l[1]??"").replace(/&amp;/g,"&"):null},legado(i,s){r.documentElement.setAttribute(yn,`${i}|${s??""}`);let c=r.defaultView?.Event??Event;r.dispatchEvent(new c(ig)),r.documentElement.hasAttribute(yn)&&(r.documentElement.removeAttribute(yn),a("Esta fun\xE7\xE3o ainda est\xE1 carregando. Tente de novo em instantes.",5e3))},async alternarUrgencia(){if(!e.loja.ler("dadosProcesso").dado?.disponivel)return e.recarregar("dadosProcesso"),a("Carregando os dados do processo. Tente de novo em instantes.",5e3);await $t(e,"URGENTE")},clicarBotaoNativo(i){for(let s of xd(e.topo))try{let c=s.contentDocument?.querySelector(`#divArvoreAcoes a[onclick*="${i}("]`);if(c)return c.click(),!0}catch{}return!1},avisar:a}}var cg="configViewFlashMenuPro",lg="configViewFlashDocMenuPro",dg="configViewFlashDocArvorePro";function Ed(o){let{ctx:e}=o,r=e.doc,t=o.esperaAbrir??150,a=o.esperaFechar??300;Do(r);let n=new Fo(e.arv.documentos);n.lerDoIframe(r);let i=()=>({...e.arv,documentos:n.todos()}),s=o.sei??new De(r.location?.href??"https://sei.invalido/sei/controlador.php",i,()=>qo(e.topo)),c=o.servicos??Ad({ctx:e,http:o.http,sei:s,recarregarArvore:o.recarregarArvore??(()=>r.location.reload())}),l=`${r.location?.origin??""}${r.location?.pathname??""}`,u=()=>!!fo(i(),"documento_escolher_tipo"),p=M=>({selecao:M,citacao:$r(o.dataValues,"citacaodoc"),base:l,idProcedimento:e.arv.idProcedimento,protocolo:e.arv.protocolo,linkProcesso:e.arv.linkProcesso,acoesProcesso:e.arv.acoesProcesso,funcoesProcesso:e.arv.funcoesProcesso??[],podeIncluirDocumento:u(),uploadLigado:Ao(o.dataValues,"uploaddocsexternos"),loteLigado:Ao(o.dataValues,"acoesemlote"),servicos:c}),m=()=>Fe(e.armazenamento,lg),f=()=>Fe(e.armazenamento,cg),h=()=>Fe(e.armazenamento,dg),b=()=>m()?.includes(Qo)??!1,g=(M,T)=>{let v=n.obter(M);return v||(n.lerDoIframe(r),v=n.obter(M)),{id:M,rotulo:T,dado:v}},E=M=>({id:"personalizar",nome:"Personalizar Menu",grupo:"Acoes",rotulo:"Personalizar menu",icone:"ajustes",executar:()=>o.personalizar?o.personalizar(M):c.legado("personalizar")}),x=M=>{let T=M;if(!T?.closest)return null;let v=T.closest('a[id^="anchorImg"]');if(v){let N=Lo(v.id,"anchorImg");return N&&N!==e.arv.idProcedimento&&wr(e.armazenamento,"menudoc")?{tipo:"documento",ancora:v,id:N}:null}let w=T.closest(`a[id="anchor${e.arv.idProcedimento}"]`);return w&&wr(e.armazenamento,"menuproc")?{tipo:"processo",ancora:w}:null},C=M=>{if(M.tipo==="processo")return{itens:md(p(f())),rotulo:"Menu do processo"};let T=r.getElementById(`anchor${M.id}`),v=g(M.id,(T?.textContent??"").replace(/\s+/g," ").trim());return{itens:pd(v,p(m())),rotulo:"Menu do documento"}},O=null,S=null,I,z=()=>{clearTimeout(I),S&&clearTimeout(S.timer),S=null;let M=O;O=null,M?.menu.fechar()},Q=(M,T)=>{if(O?.ancora===M.ancora)return;z();let{itens:v,rotulo:w}=C(M);if(!v.length)return;let N=bd(M.ancora,v,{rotulo:w,escuro:wo(r),focar:T,rodape:[E(M.tipo==="processo"?"processo":"documentos")],aoFechar:()=>{O?.menu===N&&(O=null)},aoEscolher:U=>{Promise.resolve().then(()=>U.executar()).catch(y=>{console.warn("[SEI Pro] menu da \xE1rvore:",y),c.avisar("N\xE3o foi poss\xEDvel concluir a a\xE7\xE3o.",5e3)})}});O={menu:N,ancora:M.ancora},N.el.addEventListener("mouseenter",()=>clearTimeout(I)),N.el.addEventListener("mouseleave",()=>Z())},Z=()=>{clearTimeout(I),I=setTimeout(z,a)},Y=M=>{let T=M;return T?!!(O&&(O.ancora.contains(T)||O.menu.el.contains(T))||S?.ancora.contains(T)):!1},A=M=>{if(Y(M.target)){clearTimeout(I);return}let T=x(M.target);if(S&&(clearTimeout(S.timer),S=null),!T||T.tipo==="documento"&&b()){O&&Z();return}O&&Z(),S={ancora:T.ancora,timer:setTimeout(()=>{S=null,Q(T,!1)},t)}},$=M=>{M.relatedTarget||(S&&(clearTimeout(S.timer),S=null),O&&Z())},R=M=>{let T=x(M.target);if(T){if(T.tipo==="documento"&&b()){M.preventDefault(),M.stopImmediatePropagation(),O?.ancora===T.ancora?z():Q(T,!1);return}T.tipo==="documento"&&O?.ancora===T.ancora&&z()}},V=M=>{let T=x(M.target);!T||!(M.key==="ArrowDown"||(M.key==="Enter"||M.key===" ")&&T.tipo==="documento"&&b())||(M.preventDefault(),M.stopImmediatePropagation(),Q(T,!0))};r.addEventListener("mouseover",A),r.addEventListener("mouseout",$),r.addEventListener("click",R,!0),r.addEventListener("keydown",V,!0);let J=null,X=()=>{if(!wr(e.armazenamento,"iconstree")){En(r);return}vd(r,e.arv.idProcedimento,g,()=>p(m()),h)},B=()=>{if(!wr(e.armazenamento,"iconstree")){J?.(),J=null,En(r);return}J??=hd(r,async(M,T)=>{let v=r.getElementById(`anchor${M}`),w=g(M,(v?.textContent??"").replace(/\s+/g," ").trim());await da(w,p(m()),h()).find(U=>U.modo===T)?.executar()},X),X()};B();let P=la(e.armazenamento,r.defaultView,M=>{M!=="painel"&&(z(),B())}),D=n.acompanharPastas(r,()=>setTimeout(X,80)),q=Xo(r,()=>{O&&(wo(r)?O.menu.el.setAttribute("data-tema","escuro"):O.menu.el.removeAttribute("data-tema"))});return{documentos:n,abrir(M,T=!1){let v=Lo(M.id,"anchorImg");if(v)return Q({tipo:"documento",ancora:M,id:v},T);Q({tipo:"processo",ancora:M},T)},atual:()=>O?.menu??null,parar(){z(),r.removeEventListener("mouseover",A),r.removeEventListener("mouseout",$),r.removeEventListener("click",R,!0),r.removeEventListener("keydown",V,!0),J?.(),P(),D(),q()}}}var ug='#topmenu a[target="ifrVisualizacao"][href*="controlador.php?acao=arvore_visualizar"]';function yd(o,e,r){for(let t of o.querySelectorAll(ug)){t.classList.toggle(e,r);let a=[...t.children].find(n=>n.classList.contains(e));if(r&&!a&&t.prepend(d("div",{class:e})),!r)for(let n of[...t.children])n.classList.contains(e)&&n.remove()}}function Pd(o){if(o.sigiloso)return()=>{};let e=()=>{let t=o.loja.ler("dadosProcesso").dado;t?.disponivel&&(yd(o.doc,"urgentePro",Vo(t.valor.especificacao,"URGENTE")),o.usaTrancado&&yd(o.doc,"trancadoPro",Vo(t.valor.especificacao,"TRANCADO")))},r=o.loja.aoMudar(t=>{t==="dadosProcesso"&&e()});return e(),r}function Dd(o,e){let r=null,t=null,a=!0,n=new Set,i=()=>{if(r?.parar(),r=null,!Ae(o.armazenamento))return;o.habilitados=Pr(Dr(o.armazenamento)),r=Oc(o),t??=Pd(o);let c=new Set(Cc(o));e.comTitulo&&!o.sigiloso&&c.add("dadosProcesso");for(let l of c)n.has(l)||(n.add(l),o.recarregar(l));a&&Ji(o).catch(()=>{}),a=!1};i();let s=la(o.armazenamento,e.janela,c=>{c==="painel"&&i()});return{aplicar:i,parar(){s(),r?.parar(),r=null,t?.(),t=null}}}var Sd=o=>`optionsFlashMenu_${o.bloco}`,Pn=o=>o.id==="documentos";function ua(o,e){let t=Fe(o,e.chave)??e.padrao,a=new Set(e.itens.map(s=>s.nome)),n=[];for(let s of t){let c=dn(s);a.has(c)&&!n.includes(c)&&n.push(c)}let i=[...n.map(s=>({nome:s,ativo:!0})),...e.itens.filter(s=>!n.includes(s.nome)).map(s=>({nome:s.nome,ativo:!1}))];return{geral:Be(o,Sd(e))!=="disabled",linhas:i,aoClicar:Pn(e)&&t.includes(Qo)}}function Id(o,e){let r=e.linhas.filter(t=>t.ativo).map(t=>t.nome);return Pn(o)&&e.aoClicar?[Qo,...r]:r}function Dn(o,e,r){o.setItem(e.chave,JSON.stringify(Id(e,r).map(t=>[t])))}function wn(o,e,r){Cs(o,Sd(e),r?"enabled":"disabled")}function Md(o,e){return Id(o,{linhas:e.linhas,aoClicar:!1}).length===0&&!(Pn(o)&&e.aoClicar)}function Cd(o,e){let r=!1;if(o.removeItem)try{o.removeItem(e.chave),r=!0}catch{r=!1}return r||o.setItem(e.chave,JSON.stringify(e.padrao.map(t=>[t]))),wn(o,e,!0),ua(o,e)}var wd=o=>yt(o).toLowerCase().trim();function Sn(o,e){let r=wd(e),t=new Set;for(let a of o)(!r||wd(`${a.nome} ${a.dica??""} ${a.grupo??""}`).includes(r))&&t.add(a.nome);return t}function Od(o){return{ativos:o.filter(e=>e.ativo).length,total:o.length}}function Ld(o,e,r,t=()=>!0){let a=o.findIndex(s=>s.nome===e);if(a<0||!o[a].ativo)return[...o];let n=a+r;for(;n>=0&&n<o.length&&!(o[n].ativo&&t(o[n].nome));)n+=r;if(n<0||n>=o.length)return[...o];let i=[...o];return[i[a],i[n]]=[i[n],i[a]],i}function In(o,e,r,t=()=>!0){let a=o.findIndex(n=>n.nome===e);if(a<0||!o[a].ativo)return!1;for(let n=a+r;n>=0&&n<o.length;n+=r)if(o[n].ativo&&t(o[n].nome))return!0;return!1}function Td(o,e,r){let t=o.find(i=>i.nome===e);if(!t||e===r)return[...o];let a=o.filter(i=>i.nome!==e),n=r===null?a.length:a.findIndex(i=>i.nome===r);return a.splice(n<0?a.length:n,0,t),a}var pa=new WeakMap,pg=(o,e)=>`${o} de ${e} ativos`;function kd(o,e,r){return d("button",{type:"button",role:"switch",class:"spro-pp-switch","aria-checked":String(e),"aria-label":o,...r?{"aria-describedby":r}:{}},d("span",{class:"spro-pp-knob","aria-hidden":"true"}))}var Mn=(o,e)=>{o.setAttribute("aria-checked",String(e))};function Nd(o){let e=pa.get(o.topo);if(e?.dialogo.el.isConnected)return o.aba&&e.selecionar(o.aba),e;let r=o.armazenamento,t=o.aoMudar??(v=>ca(v)),a=o.confirmar??((v,w)=>de({topo:o.topo,doc:o.doc},v,w)),n="",i=o.aba??"processo",s,c=null,l=null,u=new Map,p=d("input",{type:"search",class:"spro-campo spro-pp-busca",placeholder:"Buscar item pelo nome","aria-label":"Buscar item pelo nome",autocomplete:"off",spellcheck:"false"}),m=d("button",{type:"button",class:"spro-botao pequeno"},"Restaurar padr\xE3o"),f=d("span",{class:"spro-pp-situacao",role:"status","aria-live":"polite"},"As mudan\xE7as s\xE3o salvas na hora."),h=d("div",{class:"spro-pp-abas",role:"tablist","aria-label":"Partes do menu r\xE1pido"}),b=d("div",{class:"spro-pp-palco"}),g=v=>{f.textContent=v},E=()=>{g("Salvo."),f.setAttribute("data-salvo",""),clearTimeout(s),s=setTimeout(()=>{f.removeAttribute("data-salvo"),g("As mudan\xE7as s\xE3o salvas na hora.")},2200)},x=ao({topo:o.topo,doc:o.doc},{titulo:"Personalizar menu r\xE1pido",icone:"ajustes",largura:660,conteudo:[d("div",{class:"spro-pp-topo"},p,m),h,b,d("div",{class:"spro-pp-rodape"},f)],aoFechar:()=>{clearTimeout(s),O(),pa.get(o.topo)?.dialogo===x&&pa.delete(o.topo)}});x.el.classList.add("spro-pp");let C=()=>{wo(o.doc)?x.el.setAttribute("data-tema","escuro"):x.el.removeAttribute("data-tema");let v=La(o.doc)??La(o.topo);v?(x.el.style.setProperty("--spro-cor-sei",v),x.el.setAttribute("data-cor-sei","")):(x.el.style.removeProperty("--spro-cor-sei"),x.el.removeAttribute("data-cor-sei"))};C();let O=Xo(o.doc,C),S=(v,w)=>{try{return w(),x.erro(""),t(v.def.id),E(),!0}catch{return x.erro("N\xE3o foi poss\xEDvel salvar a personaliza\xE7\xE3o neste navegador (armazenamento cheio ou bloqueado)."),v.estado=ua(r,v.def),P(v),!1}},I=v=>{let w=Sn(z(v.def),n);return N=>w.has(N)};function z(v){return v.id==="documentos"?[gn,...v.itens]:[...v.itens]}let Q=(v,w)=>v.itens.find(N=>N.nome===w)??{nome:w,glifo:"documentoTexto"};function Z(v,w,N,U,y){let k=`spro-pp-${v.def.id}-${N}`,F=d("span",{class:"spro-pp-nome"},w.nome),j=w.dica?d("span",{class:"spro-pp-dica",id:`${k}-dica`},w.dica):null,co=kd(w.nome,U,j?`${k}-dica`:void 0),ro=d("li",{class:"spro-pp-linha","data-nome":w.nome,"data-ativo":String(U)},y?d("span",{class:"spro-pp-alca",draggable:"true","aria-hidden":"true"},W("alca",14,o.topo)):d("span",{class:"spro-pp-alca vazio","aria-hidden":"true"}),d("span",{class:"spro-pp-glifo","aria-hidden":"true"},Me(w.glifo,16,o.topo)),d("span",{class:"spro-pp-texto"},F,j),w.grupo?d("span",{class:"spro-pp-grupo"},w.grupo):null);if(y){let io=d("button",{type:"button",class:"spro-botao-icone spro-pp-mover","data-mover":"subir","aria-label":`Subir ${w.nome}`},W("setaCima",14,o.topo)),no=d("button",{type:"button",class:"spro-botao-icone spro-pp-mover","data-mover":"descer","aria-label":`Descer ${w.nome}`},W("setaBaixo",14,o.topo));io.addEventListener("click",()=>$(v,w.nome,-1,"subir")),no.addEventListener("click",()=>$(v,w.nome,1,"descer")),ro.append(d("span",{class:"spro-pp-setas"},io,no))}else ro.append(d("span",{class:"spro-pp-setas vazio","aria-hidden":"true"}));return ro.append(co),co.addEventListener("click",()=>R(v,w.nome,ro,co)),ro.addEventListener("keydown",io=>{let no=io;!y||!no.altKey||no.key!=="ArrowUp"&&no.key!=="ArrowDown"||(no.preventDefault(),no.stopPropagation(),$(v,w.nome,no.key==="ArrowUp"?-1:1,"switch"))}),y&&Y(v,ro,w.nome),ro}function Y(v,w,N){w.querySelector(".spro-pp-alca")?.addEventListener("dragstart",U=>{let y=U;l=N,y.dataTransfer?.setData("text/plain",N),y.dataTransfer&&(y.dataTransfer.effectAllowed="move"),w.setAttribute("data-arrastando","")}),w.querySelector(".spro-pp-alca")?.addEventListener("dragend",()=>{l=null,w.removeAttribute("data-arrastando");for(let U of v.lista.querySelectorAll("[data-sobre]"))U.removeAttribute("data-sobre")}),w.addEventListener("dragover",U=>{!l||l===N||(U.preventDefault(),w.setAttribute("data-sobre",""))}),w.addEventListener("dragleave",()=>w.removeAttribute("data-sobre")),w.addEventListener("drop",U=>{U.preventDefault(),w.removeAttribute("data-sobre");let y=l;if(l=null,!y||y===N)return;let k=v.estado.linhas,F=k.findIndex(ro=>ro.nome===y),j=k.findIndex(ro=>ro.nome===N);if(F<0||j<0)return;let co=F<j?k[j+1]?.nome??null:N;A(v,Td(k,y,co),{nome:y,controle:"switch"})})}function A(v,w,N){let U=v.estado.linhas;v.estado={...v.estado,linhas:w},!w.every((y,k)=>y.nome===U[k]?.nome)&&(c=N,S(v,()=>Dn(r,v.def,v.estado))&&P(v))}function $(v,w,N,U){v.estado.geral&&A(v,Ld(v.estado.linhas,w,N,I(v)),{nome:w,controle:U})}function R(v,w,N,U){if(v.estado.geral){if(w===Qo)v.estado={...v.estado,aoClicar:!v.estado.aoClicar},Mn(U,v.estado.aoClicar),N.setAttribute("data-ativo",String(v.estado.aoClicar));else{v.estado={...v.estado,linhas:v.estado.linhas.map(k=>k.nome===w?{...k,ativo:!k.ativo}:k)};let y=v.estado.linhas.find(k=>k.nome===w)?.ativo??!1;Mn(U,y),N.setAttribute("data-ativo",String(y))}S(v,()=>Dn(r,v.def,v.estado)),B(v)}}function V(v){v.estado={...v.estado,geral:!v.estado.geral},S(v,()=>wn(r,v.def,v.estado.geral)),P(v)}async function J(){let v=u.get(i);if(!(!v||!await a(`Restaurar o padr\xE3o de \u201C${v.def.titulo}\u201D? Os itens e a ordem voltam ao padr\xE3o do SEI Pro e a fun\xE7\xE3o fica ligada.`,"Restaurar"))){try{v.estado=Cd(r,v.def),x.erro(""),t(v.def.id),E(),g("Padr\xE3o restaurado.")}catch{x.erro("N\xE3o foi poss\xEDvel salvar a personaliza\xE7\xE3o neste navegador (armazenamento cheio ou bloqueado).");return}P(v)}}function X(v){if(!v.def.ordenavel)return;let w=I(v);for(let N of v.lista.querySelectorAll("li")){let U=N.getAttribute("data-nome")??"",y=N.querySelector('button[data-mover="subir"]'),k=N.querySelector('button[data-mover="descer"]');y&&(y.disabled=!v.estado.geral||!In(v.estado.linhas,U,-1,w)),k&&(k.disabled=!v.estado.geral||!In(v.estado.linhas,U,1,w));let F=v.estado.linhas.find(co=>co.nome===U)?.ativo===!0,j=N.querySelector(".spro-pp-alca[draggable]");j&&j.setAttribute("draggable",String(F&&v.estado.geral))}}function B(v){X(v);let{ativos:w,total:N}=Od(v.estado.linhas);v.contador.textContent=pg(w,N),v.semNada.hidden=!(v.estado.geral&&Md(v.def,v.estado))}function P(v){let{def:w,estado:N}=v;Mn(v.geral,N.geral),v.painel.setAttribute("data-geral",String(N.geral)),v.lista.setAttribute("aria-disabled",String(!N.geral));let U=[];if(w.id==="documentos"){let y=Z(v,gn,0,N.aoClicar,!1);y.classList.add("spro-pp-especial"),U.push(y)}for(let[y,k]of N.linhas.entries())U.push(Z(v,Q(w,k.nome),y+1,k.ativo,w.ordenavel));v.lista.replaceChildren(...U);for(let y of v.lista.querySelectorAll("button"))y.disabled=!N.geral;if(B(v),D(v),c){let y=[...v.lista.querySelectorAll("li")].find(F=>F.getAttribute("data-nome")===c?.nome),k=y?.querySelector(c.controle==="switch"?"button[role=switch]":`button[data-mover="${c.controle}"]`);(k&&!k.disabled?k:y?.querySelector("button[role=switch]"))?.focus?.({preventScroll:!1}),c=null}}function D(v){let w=I(v),N=0;for(let y of v.lista.querySelectorAll("li")){let k=w(y.getAttribute("data-nome")??"");y.hidden=!k,k&&(N+=1)}X(v),v.vazioBusca.hidden=N>0,v.vazioBusca.textContent=`Nenhum item com \u201C${n.trim()}\u201D.`;let U=[...Sn(z(v.def),n)].length;v.contaDaAba.textContent=n.trim()?String(U):"",v.contaDaAba.hidden=!n.trim(),v.botaoAba.setAttribute("aria-label",n.trim()?`${v.def.rotulo} (${U} ${U===1?"item":"itens"} com a busca)`:v.def.rotulo)}function q(v){let w=ua(r,v),N=`spro-pp-aba-${v.id}`,U=`spro-pp-painel-${v.id}`,y=d("span",{class:"spro-pp-aba-conta",hidden:!0}),k=d("button",{type:"button",role:"tab",id:N,class:"spro-pp-aba","aria-controls":U,"aria-selected":"false",tabindex:"-1","data-aba":v.id},d("span",{class:"spro-pp-aba-glifo","aria-hidden":"true"},Me(v.glifo,15,o.topo)),d("span",{},v.rotulo),y),F=kd(v.rotuloGeral,w.geral);F.classList.add("spro-pp-geral");let j=d("span",{class:"spro-pp-contador",role:"status","aria-live":"polite"}),co=d("p",{class:"spro-pp-aviso",role:"status",hidden:!0},"Nenhum item marcado: o SEI Pro usa a lista padr\xE3o. Para esconder tudo, desligue a chave de cima."),ro=d("p",{class:"spro-pp-vazio",role:"status",hidden:!0}),io=d("ul",{class:"spro-pp-lista","aria-label":v.titulo}),no=o.avisos?.[v.id],$o=d("div",{role:"tabpanel",id:U,class:"spro-pp-painel","aria-labelledby":N,hidden:!0,"data-aba":v.id},d("div",{class:"spro-pp-cabeca"},d("span",{class:"spro-pp-cabeca-glifo","aria-hidden":"true"},Me(v.glifo,20,o.topo)),d("div",{class:"spro-pp-cabeca-texto"},d("h3",{},v.titulo),d("p",{},v.descricao)),F),no?d("p",{class:"spro-pp-aviso",role:"note"},no):null,d("div",{class:"spro-pp-resumo"},j),co,io,ro),_={def:v,estado:w,botaoAba:k,contaDaAba:y,painel:$o,geral:F,contador:j,semNada:co,vazioBusca:ro,lista:io};return F.addEventListener("click",()=>V(_)),k.addEventListener("click",()=>M(v.id,!0)),k.addEventListener("keydown",G=>{let oo=G,xo=Zo.findIndex(zo=>zo.id===v.id),To=zo=>{oo.preventDefault();let Rr=Zo[(zo+Zo.length)%Zo.length];Rr&&M(Rr.id,!0)};oo.key==="ArrowRight"?To(xo+1):oo.key==="ArrowLeft"?To(xo-1):oo.key==="Home"?To(0):oo.key==="End"&&To(Zo.length-1)}),_}function M(v,w=!1){i=v;for(let[N,U]of u){let y=N===v;U.painel.hidden=!y,U.botaoAba.setAttribute("aria-selected",String(y)),U.botaoAba.tabIndex=y?0:-1,y&&w&&U.botaoAba.focus?.({preventScroll:!0})}}for(let v of Zo){let w=q(v);u.set(v.id,w),h.append(w.botaoAba),b.append(w.painel),P(w)}M(i),p.addEventListener("input",()=>{n=p.value;for(let v of u.values())D(v)}),p.addEventListener("keydown",v=>{v.key==="Escape"&&p.value&&(v.preventDefault(),v.stopPropagation(),p.value="",p.dispatchEvent(new o.topo.defaultView.Event("input",{bubbles:!0})))}),m.addEventListener("click",()=>void J());let T={dialogo:x,selecionar:v=>M(v),fechar:()=>x.fechar()};return pa.set(o.topo,T),T}function mg(o){let e={};if(!Ao(o,"menurapido")){let r="O menu r\xE1pido est\xE1 desligado nas Op\xE7\xF5es do SEI Pro. Estas escolhas ficam salvas e passam a valer quando voc\xEA o ligar.";e.processo=r,e.documentos=r,e.arvore=r}return Ao(o,"infoarvore")||(e.painel="Os pain\xE9is da \xE1rvore est\xE3o desligados nas Op\xE7\xF5es do SEI Pro. Estas escolhas ficam salvas e passam a valer quando voc\xEA os ligar."),e}function _d(o){return e=>{o.dataValues().catch(()=>{}).then(r=>(o.abrir??Nd)({topo:o.topo(),doc:o.doc,armazenamento:o.armazenamento,...e?{aba:e}:{},avisos:mg(r)})).catch(r=>console.warn("[SEI Pro] personalizar menu:",r))}}function Rd(o,e){let r=()=>{o.documentElement?.setAttribute(xi,"1"),e()};return o.addEventListener(Ca,r),()=>o.removeEventListener(Ca,r)}function $d(o){return o==="pronto"?"pronto":o.fase==="coletando"?`coletando:${o.feito}/${o.total}`:o.fase==="erro"?`erro:${o.mensagem}`:null}function zd(o){return o==="pronto"?"pronto":o.fase==="contando"?`contando:${o.feito}/${o.total}`:o.fase==="parou"?`parou:${o.restantes}`:o.fase==="erro"?`erro:${o.mensagem}`:null}var fg=["dadosProcesso","marcador"],gg=o=>!!o&&typeof o=="object"&&o.codigo==="CANCELADO";function vg(o){return o.fase==="carregando"||o.fase==="pausada"?{fase:"contando",feito:o.feitas,total:o.total}:o.fase==="concluida"?o.falhas.length?{fase:"erro",mensagem:`${o.falhas.length===1?"1 pasta n\xE3o carregou":`${o.falhas.length} pastas n\xE3o carregaram`}.`}:"pronto":o.fase==="parada"||o.fase==="teto"?{fase:"parou",restantes:o.restantes}:o.fase==="interrompida"?o.motivo==="sessao"?{fase:"erro",mensagem:"A sess\xE3o do SEI expirou."}:o.motivo==="ocupada"?{fase:"erro",mensagem:"Outra carga de pastas est\xE1 em andamento."}:{fase:"erro",mensagem:`${o.falhas.length} pastas n\xE3o carregaram.`}:{fase:"parada"}}function qd(o,e,r={}){let t=null,a=b=>{let g=$d(b);g===null?o.documentElement?.removeAttribute(Zr):o.documentElement?.setAttribute(Zr,g)},n=()=>{e().then(b=>{if(!(!b||b.sigiloso))for(let g of fg)b.loja.ler(g).estado!=="pronto"&&b.recarregar(g)}).catch(b=>console.warn("[SEI Pro] capa do processo:",b))},i=()=>{if(t)return;let b=new AbortController;t=b,a({fase:"coletando",feito:0,total:0}),e().then(async g=>{if(!g||g.sigiloso)throw new Error("O hist\xF3rico n\xE3o est\xE1 dispon\xEDvel para este processo.");await _e(g,{sinal:b.signal,aoProgresso:(E,x)=>a({fase:"coletando",feito:E,total:x})}),a("pronto")}).catch(g=>{gg(g)||b.signal.aborted?a({fase:"parada"}):a({fase:"erro",mensagem:te(g)})}).finally(()=>{t=null})},s=()=>t?.abort(),c=null,l=null,u=!1,p=b=>{let g=zd(b);g===null?o.documentElement?.removeAttribute(pr):o.documentElement?.setAttribute(pr,g)},m=()=>{l?.(),l=null,c?.destruir(),c=null},f=()=>{if(u=!1,c){let E=c.estado().fase;if(E==="carregando"||E==="pausada")return;c.continuar();return}let b=or(o,{abrirCarregadas:!1,...r});c=b;let g=!1;l=b.aoMudar(E=>{if(g||u)return;let x=vg(E);p(x),E.fase==="concluida"&&c===b&&(g=!0,b.encerrar(!0),g=!1,x==="pronto"&&m())}),b.iniciar(),b.estado().fase==="ociosa"&&(m(),p("pronto"))},h=()=>{let b=c;b&&(b.parar(),b.encerrar(!0),u=!0,p({fase:"parou",restantes:b.pendentes().length}))};return o.addEventListener(jr,n),o.addEventListener(Wr,i),o.addEventListener(Qr,s),o.addEventListener(Yr,f),o.addEventListener(Xr,h),()=>{m(),o.documentElement?.removeAttribute(pr),o.removeEventListener(Yr,f),o.removeEventListener(Xr,h),o.removeEventListener(jr,n),o.removeEventListener(Wr,i),o.removeEventListener(Qr,s)}}function hg(o,e){let r=o.replace(/\s+/g," ").trim();return r?`${r} | SEI - Processo ${e}`:`SEI - Processo ${e}`}function Hd(o){if(o.sigiloso||o.consultasDesativadas)return()=>{};let e=()=>{let t=o.loja.ler("dadosProcesso").dado;if(!t||!t.disponivel)return;let a=hg(t.valor.especificacao,o.protocolo);o.topo.title!==a&&(o.topo.title=a)},r=o.loja.aoMudar(t=>{t==="dadosProcesso"&&e()});return e(),r}function bg(o,e,r){let t=o.lastIndexOf("/");return`${t>=0?o.slice(0,t+1):"/"}#${e}${r?`@${r}`:""}`}function Cn(o,e){let r=o.replace(/^#/,"");try{r=decodeURIComponent(r)}catch{}let t=r.indexOf("@");return(t>=0?r.slice(0,t):r)!==e?null:t>=0?r.slice(t+1).trim():""}function xg(o){try{return new URL(o.location?.href??"").searchParams.get("id_procedimento")}catch{return null}}function Bd(o){return Lo(o.id,"anchorImg")??Lo(o.id,"anchor")}function Ag(o){for(let e=o.parentElement;e;e=e.parentElement){if(e.tagName!=="DIV")continue;let r=e.getAttribute("style")??"";if(e.style?.display==="none"||/display\s*:\s*none/i.test(r))return!0}return!1}function Fd(o,e,r){return e===r?"":!o.getElementById(`anchorImg${e}`)||o.getElementById(`div${e}`)?null:ar(o,e)??""}function Vd(o,e){let r=o.querySelector(".infraArvoreNoSelecionado")?.closest("a"),t=r?Bd(r):null;return t?Fd(o,t,e)??"":""}function Eg(o,e){for(let r of tr(o)){let t=Lo(r.id,"anchor");if(t&&ar(o,t)===e)return Ag(r)?null:r}return null}var yg=["ifrConteudoVisualizacao","ifrVisualizacao"];function Ud(o,e,r){let t=xg(e),a=Cn(o.location.hash,r),n=p=>{let m=o.location.hash,f=Cn(m,r);m&&m!=="#"&&f===null||(a=p,f!==p&&o.history.replaceState({seiPro:"urlamigavel"},"",bg(o.location.pathname,r,p)))};n(Vd(e,t));let i=p=>{let m=p;if(m.button>0||m.ctrlKey||m.metaKey||m.shiftKey||m.altKey)return;let f=p.target?.closest?.("a"),h=f?Bd(f):null,b=h?Fd(e,h,t):null;b!==null&&n(b)},s=p=>{let m="";try{m=p.contentWindow?.location.href??""}catch{return}let f;try{f=new URL(m).searchParams}catch{return}let h=f.get("id_documento"),b=h?ar(e,h)??"":f.get("acao")==="arvore_visualizar"&&f.get("id_procedimento")===t?"":null;b!==null&&n(b),l(p.contentDocument)},c=[],l=p=>{if(p)for(let m of yg){let f=null;try{f=p.getElementById(m)}catch{continue}if(!f||c.some(([b])=>b===f))continue;let h=()=>s(f);f.addEventListener("load",h),c.push([f,h]);try{l(f.contentDocument)}catch{}}};l(o.document);let u=()=>{let p=Cn(o.location.hash,r);if(p===null||p===a||p===Vd(e,t))return;a=p,(p?Eg(e,p):t?e.getElementById(`anchor${t}`):null)?.click()};return e.addEventListener("click",i),o.addEventListener("popstate",u),()=>{e.removeEventListener("click",i),o.removeEventListener("popstate",u);for(let[p,m]of c)p.removeEventListener("load",m);c.length=0}}var On=null,jd=_d({doc:document,topo:ce,armazenamento:localStorage,dataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues});_i(`${Nn}
${Un}`);ea(window)&&(Ql(document),Zl(document));ln(window)&&(Ul(document),Gl(document),jl(document));function Pg(){let o=window;if(!o.__seiProProcessoPaineis&&ln(window)&&!Tr(window)){o.__seiProProcessoPaineis=!0,Es(document,fa),Rd(document,jd),qd(document,fa),Cl(document,fa);let t=()=>{Yl(document,ce()),Mg().catch(a=>console.warn("[SEI Pro] pain\xE9is do processo:",a))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t,{once:!0}):t()}let e=window;if(!e.__seiProProcessoUrlAmigavel&&ea(window)){e.__seiProProcessoUrlAmigavel=!0;let t=()=>void Dg().catch(a=>console.warn("[SEI Pro] URL amig\xE1vel:",a));document.readyState==="complete"?t():window.addEventListener("load",t,{once:!0})}if(new URLSearchParams(window.location.search).get("acao")==="bloco_interno_listar"&&!Tr(window)){let t=()=>void wg().catch(a=>console.warn("[SEI Pro] nomes dos blocos internos:",a));document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t,{once:!0}):t()}if(Ka(window)&&!Tr(window)){let t=()=>void vl().catch(n=>console.warn("[SEI Pro] aviso de n\xE3o assinados:",n));document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t,{once:!0}):t();let a=()=>{try{Tl(document,kl(window))}catch(n){console.warn("[SEI Pro] unidades do @:",n)}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",a,{once:!0}):a()}let r=window;if(!r.__seiProEnviarArroba&&window!==window.top&&!Tr(window)&&!Ka(window)){r.__seiProEnviarArroba=!0;let t=()=>{document.getElementById("ifrArvoreHtml")&&Ll(document)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",t,{once:!0}):t()}}kn(document,window).then(o=>{o||Pg()});async function Dg(){let{dataValues:o}=await chrome.storage.sync.get("dataValues");if(!Uo(o,"urlamigavel"))return;let e=document.getElementById("ifrArvore");if(!e)return;let r=()=>{},t=0,a=async()=>{let n=++t;r(),r=()=>{};let i=null;try{i=e.contentDocument}catch{}if(!i)return;let s=await ne(i);!s?.protocolo||n!==t||e.contentDocument!==i||(r=Ud(window,i,s.protocolo))};e.addEventListener("load",()=>void a()),a()}async function wg(){if(!Ae(localStorage)||!Pr(Dr(localStorage)).has("bloco_interno"))return;let{dataValues:o}=await chrome.storage.sync.get("dataValues");if(!Ao(o,"infoarvore"))return;let e=Je(ce());await li(qo(document),Ce(chrome.storage.local,"local"),Ur(e.host,e.unidade.id))}function fa(){return On??=Sg().catch(o=>{throw On=null,o}),On}async function Sg(){let{dataValues:o}=await chrome.storage.sync.get("dataValues"),e=await ne(document);if(!e)return console.warn("[SEI Pro] pain\xE9is do processo: a \xE1rvore n\xE3o chegou no prazo."),null;let r=ce(),t=Je(r),a=e.nivel==="sigiloso",n=new qe(Ce(chrome.storage.local,"local"),Ft(t.host,t.login),e.idProcedimento,{sigiloso:a}),i=dr(location.href),s=Uo(o,"disablequery"),c=Bl({sei:new De(location.href,()=>e,()=>qo(r)),host:location.host,dataValues:o,namespace:chrome.runtime.getManifest().short_name??""}),l=Fl({http:i,arv:e,loja:n,unidadeSigla:t.unidade.sigla,consultasDesativadas:s,aoLerFormulario:c});return Jc({doc:document,topo:r,arv:e,loja:n,...t,habilitados:Pr(Dr(localStorage)),areaBlocos:Ce(chrome.storage.local,"local"),armazenamento:localStorage,consultasDesativadas:s,reaberturaProgramada:Uo(o,"reaberturaprogramada"),usaTrancado:chrome.runtime.getManifest().short_name==="SEI Pro Lab",recarregar:u=>{let p=l[u];p&&n.carregar(u,p)}})}var Ig=ql(Ln,()=>location.reload()),ma="";function Gd(){if(ma)return ma;try{ma=Je(ce()).unidade.sigla.trim()}catch{}return ma}async function Mg(){if(!document.querySelector("#topmenu")&&!document.querySelector("#divArvore")&&!document.getElementById("frmArvore"))return;let{dataValues:o}=await chrome.storage.sync.get("dataValues"),e=[];Ao(o,"coresmarcadores")&&e.push(bl),Uo(o,"numerar_documentos")&&e.push(Ml(localStorage,location.host)),Uo(o,"duaslinhas")&&e.push(Sl);let r=Uo(o,"destacarnaoassinados");r&&e.push(Il(Gd)),e.length&&ne(document).then(c=>{c&&(Dl(document,e),r&&Xo(document,()=>on(document,Gd())))});let t=Ao(o,"infoarvore");t&&ne(document).then(c=>{c&&Hl(document,{dataValues:o,armazenamento:localStorage,host:location.host,namespace:chrome.runtime.getManifest().short_name??"",aoAtivar:Ig})});let a=Ao(o,"menurapido");a&&ne(document).then(c=>c&&Pl(document));let n=Ao(o,bi),i=!Uo(o,"disablequery")&&Wl(window.top);if(!t&&!a&&!n&&!i)return;let s=await fa();s&&(i&&!s.sigiloso&&(Hd(s),t&&Ae(localStorage)||s.recarregar("dadosProcesso")),t&&Dd(s,{comTitulo:i,janela:window}),a&&Ed({ctx:s,dataValues:o,http:dr(location.href),personalizar:c=>jd(c)}),n&&Rl(s))}})();
