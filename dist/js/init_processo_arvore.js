/* GERADO por processo/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function Ld(o){let e={};for(let[r,a]of Object.entries(o)){let t={};a&&"newValue"in a&&(t.novo=a.newValue),a&&"oldValue"in a&&(t.antigo=a.oldValue),e[r]=t}return e}function Ie(o,e){return{obter:async(r=null)=>await o.get(r),gravar:async r=>{await o.set(r)},remover:async r=>{await o.remove(r)},chaves:typeof o.getKeys=="function"?async()=>await o.getKeys():void 0,aoMudar(r){let a=(t,n)=>{n===e&&r(Ld(t))};try{chrome.storage.onChanged.addListener(a)}catch{}return()=>{try{chrome.storage.onChanged.removeListener(a)}catch{}}}}}function _r(o,e){let r=o;if(typeof o=="string"){if(!o.trim())return;try{r=JSON.parse(o)}catch{return}}return!Array.isArray(r)||r.length===0?void 0:r.map(t=>t?.configGeral).find(Array.isArray)?.find(t=>t?.name===e)?.value}function Ao(o,e){let r=_r(o,e);return!(r===!1||r===0||r==="")}function Wo(o,e){let r=_r(o,e);return r===!0||r===1||r==="1"}function Td(o,e,r){let a=o;if(typeof o=="string"){if(!o.trim())return null;try{a=JSON.parse(o)}catch{return null}}if(!Array.isArray(a)||a.length===0)return null;let t=a.find(i=>Array.isArray(i?.configGeral));if(!t)return null;let n=t.configGeral.find(i=>i?.name===e);if(n){if(n.value===r)return null;n.value=r}else t.configGeral.push({name:e,value:r});return JSON.stringify(a)}async function yn(o,e,r=chrome.storage.sync){let a=await r.get("dataValues"),t=Td(a.dataValues,o,e);return t===null?!1:(await r.set({dataValues:t}),!0)}function kd(o){let e=o.head?.querySelector(":scope > meta");return!!e&&e.getAttribute("name")==="seipro-modulo"}function Pn(o,e){return kd(o)?e.SEIPRO_MODULO===void 0:!1}function Dn(o,e){return new Promise(r=>{let a=()=>!!o.head?.firstElementChild;if(o.readyState!=="loading"||a()){r(Pn(o,e));return}let t=null,n=()=>{t?.disconnect(),t=null,o.removeEventListener("DOMContentLoaded",n),r(Pn(o,e))},i=e.MutationObserver;i&&o.documentElement&&(t=new i(()=>{a()&&n()}),t.observe(o.documentElement,{childList:!0,subtree:!0})),o.addEventListener("DOMContentLoaded",n)})}var wn=`/*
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
`;var _d={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function Co(o){return o.includes("&")?o.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(e,r)=>{let a=r[0]==="#"?r[1]==="x"||r[1]==="X"?parseInt(r.slice(2),16):parseInt(r.slice(1),10):_d[r];return a===void 0||Number.isNaN(a)?e:String.fromCodePoint(a)}):o}var Sn={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var Rd={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function sr(o,e="texto"){let r="";for(let a of o){let t=a.codePointAt(0);if(t<=255){r+=a;continue}let n=Rd[a];if(e==="html"){r+=n===""?"":`&#${t};`;continue}if(n!==void 0){r+=n;continue}let i=a.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");r+=[...i].every(s=>s.codePointAt(0)<=255)?i:""}return r}var zd=/[A-Za-z0-9\-_.*]/;function In(o){let e="";for(let r of o)r===" "?e+="+":zd.test(r)?e+=r:e+="%"+r.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return e}function Mn(o,e={}){return o.map(([r,a])=>{let t=e[r]??"texto";return`${In(sr(r))}=${In(sr(a??"",t))}`}).join("&")}function Cn(o){let e=r=>encodeURIComponent(sr(r)).replace(/%20/g,"+");return o.map(([r,a])=>`${e(r)}=${e(a??"")}`).join("&")}var On="application/x-www-form-urlencoded";function pt(o){let e=o instanceof Uint8Array?o:new Uint8Array(o),r=[],a=16384;for(let t=0;t<e.length;t+=a){let n=e.subarray(t,t+a),i=new Array(n.length);for(let s=0;s<n.length;s+=1)i[s]=Sn[n[s]]??n[s];r.push(String.fromCharCode(...i))}return r.join("")}var Ln="application/x-www-form-urlencoded; charset=ISO-8859-1";var Tn=null;function ne(o){return Tn?Tn(o):new DOMParser().parseFromString(o,"text/html")}function H(o){return(o?.textContent??"").replace(/\s+/g," ").trim()}var L=class extends Error{codigo;detalhe;constructor(e,r,a){super(r),this.name="ErroSei",this.codigo=e,this.detalhe=a}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function oe(o){if(o instanceof L)return o;if(o instanceof DOMException&&o.name==="AbortError")return new L("CANCELADO","Opera\xE7\xE3o cancelada.");let e=o instanceof Error?o.message:String(o);return new L("SEI_REDE",`Falha ao falar com o SEI: ${e}`)}function kn(o,e,r){let a=null;return{url:o,status:e,html:r,get doc(){return a??=ne(r)}}}function Nn(o,e={}){if(/\/login\.php/i.test(o.url)||/[?&]acao=(?:infra_)?sair\b/.test(o.url))throw new L("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(o.status>=500)throw new L("SEI_EXCECAO",`O SEI respondeu com erro ${o.status}.`);if(o.html.includes('id="divInfraExcecao"')){let r=o.doc.querySelector("#divInfraExcecao");if(r){let a=H(r);throw new L("SEI_EXCECAO",a||"O SEI exibiu uma p\xE1gina de erro.",a)}}if(!e.aceitarValidacao&&o.html.includes("txaInfraValidacao")){let r=o.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(r)throw new L("SEI_VALIDACAO",r,r)}return o}function cr(o,e={}){let r=new URL(".",o),a=e.fetch??((...m)=>fetch(...m)),t=Math.max(1,e.concorrencia??3),n=0,i=[];async function s(m){n>=t&&await new Promise(u=>i.push(u)),n+=1;try{return await m()}finally{n-=1,i.shift()?.()}}let c=m=>new URL(m.replace(/&amp;/g,"&"),r).href;async function d(m,u,f){return s(async()=>{try{let h=await a(c(m),{credentials:"same-origin",redirect:"follow",...u,signal:f.sinal}),b=pt(await h.arrayBuffer());return Nn(kn(h.url||c(m),h.status,b),f)}catch(h){throw oe(h)}})}async function p(m,u={}){return s(async()=>{try{let f=await a(c(m),{credentials:"same-origin",redirect:"follow",signal:u.sinal}),h=new Uint8Array(await f.arrayBuffer()),b=(f.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();b==="text/html"&&Nn(kn(f.url||c(m),f.status,pt(h)),u);let g=f.headers?.get("content-disposition")??"",E=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(g)?.[1]??/filename="?([^";]+)"?/i.exec(g)?.[1]??"");return{bytes:h,tipo:b,nome:E}}catch(f){throw oe(f)}})}return{base:r,absoluta:c,baixar:p,obter:(m,u={})=>d(m,{method:"GET"},u),enviar:(m,u,f={})=>d(m,f.utf8?{method:"POST",headers:{"Content-Type":On},body:Cn(u)}:{method:"POST",headers:{"Content-Type":Ln},body:Mn(u,f.modos)},f)}}function ee(o,e=o.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:e,status:200,get html(){return o.documentElement.outerHTML},doc:o}}function ie(){try{return window.top?.document??document}catch{return document}}var _n=`/*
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
`;var qn="\xA5",ut="\xB1";function Rn(o){return o.map(e=>`${e.id}${ut}${e.texto}`).join(qn)}function qd(o){return o?o.split(qn).map(e=>{let[r,...a]=e.split(ut);return{id:r,texto:a.join(ut)}}):[]}function zn(o){let e=[];for(let r of o.matchAll(/new\s+infraLupaSelect\(\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g))e.push([r[1],r[2]]);return e}var eo=class o{constructor(e,r,a){this.http=e;this.pagina=r;this.elemento=a,this.id=a.id,this.action=(a.getAttribute("action")??"").replace(/&amp;/g,"&"),this.campos=Hd(a),this.sincronizarLupas()}id;action;campos;elemento;static async abrir(e,r,a,t){let n=await e.obter(r,t);return o.de(n,a,e)}static de(e,r,a=null){let t=e.doc.querySelector(r);if(!t)throw new L("SEI_VERSAO_NAO_SUPORTADA",`A tela do SEI n\xE3o tem o formul\xE1rio esperado (${r}).`,H(e.doc.querySelector("title")));return new o(a,e,t)}pares(){return this.campos.map(e=>[e.nome,e.valor])}valor(e){return this.campos.find(r=>r.nome===e)?.valor}tem(e){return this.elemento.querySelector(`[name="${e}"]`)!==null||this.campos.some(r=>r.nome===e)}opcoes(e){let r=this.elemento.querySelector(`select[name="${e}"], select#${$n(e)}`);return r?[...r.querySelectorAll("option")].map(a=>({valor:a.getAttribute("value")??H(a),texto:H(a),selecionada:a.hasAttribute("selected")})):[]}definir(e){for(let[r,a]of Object.entries(e)){if(a===void 0)continue;if(a===null){this.campos=this.campos.filter(n=>n.nome!==r);continue}let t=this.campos.find(n=>n.nome===r);t?t.valor=a:this.campos.push({nome:r,valor:a})}return this}escolher(e,r){let a=this.opcoes(e),t=Eo(r),n=a.find(i=>i.valor===r)??a.find(i=>Eo(i.texto)===t)??mt(a.filter(i=>Eo(i.texto).includes(t)));if(!n)throw new L("ARGUMENTO_INVALIDO",`"${r}" n\xE3o \xE9 uma op\xE7\xE3o de ${e}.`,a.slice(0,40).map(i=>i.texto).join(" | "));return this.definir({[e]:n.valor}),n}linhas(e){return[...this.elemento.querySelectorAll(`${e} tr`)].filter(r=>r.querySelector("input[type=checkbox]"))}itensLupa(e){let r=this.hiddenDaLupa(e);return r?qd(this.valor(r)??""):[]}definirLupa(e,r){let a=this.hiddenDaLupa(e);if(!a)throw new L("SEI_VERSAO_NAO_SUPORTADA",`A lupa ${e} n\xE3o existe nesta tela.`);return this.definir({[a]:Rn(r)}),this.campos=this.campos.filter(t=>t.nome!==e&&t.nome!==`${e}[]`),this}async enviar(e={}){if(!this.http)throw new L("SEI_RESPOSTA_INESPERADA","Formul\xE1rio sem transporte HTTP.");if(!this.action)throw new L("SEI_VERSAO_NAO_SUPORTADA",`O formul\xE1rio ${this.id} n\xE3o tem action.`);let r=this.pares();e.botao&&r.push(this.botaoDeEnvio(e.botao));let a=await this.http.enviar(this.action,r,e);if(e.sucesso&&!e.sucesso(a))throw new L("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o confirmou ${e.operacao??"a opera\xE7\xE3o"}.`,`${H(a.doc.querySelector("title"))} \u2014 ${a.url.replace(/infra_hash=\w+/,"infra_hash=\u2026")}`);return a}botaoDeEnvio(e){let r=this.elemento.querySelector(`[name="${e}"]`)??mt([...this.elemento.querySelectorAll('button[type="submit"][name^="sbm"], input[type="submit"][name^="sbm"]')]);return r?[r.getAttribute("name")??e,r.getAttribute("value")??H(r)??e]:[e,e]}hiddenDaLupa(e){let r=zn(this.pagina.html).find(([a])=>a===e);return r?r[1]:null}sincronizarLupas(){for(let[e,r]of zn(this.pagina.html)){let a=this.elemento.querySelector(`select#${$n(e)}`);if(!a)continue;let t=[...a.querySelectorAll("option")].map(n=>({id:n.getAttribute("value")??"",texto:H(n)}));(this.valor(r)??"")||this.definir({[r]:Rn(t)}),this.campos=this.campos.filter(n=>n.nome!==e&&n.nome!==`${e}[]`)}}};function Hd(o){let e=[];for(let r of o.querySelectorAll("input, select, textarea")){let a=r.getAttribute("name");if(!a||r.hasAttribute("disabled"))continue;let t=r.tagName.toLowerCase();if(t==="input"){let n=(r.getAttribute("type")??"text").toLowerCase();if(["submit","button","image","reset","file"].includes(n)||(n==="checkbox"||n==="radio")&&!r.hasAttribute("checked"))continue;e.push({nome:a,valor:r.getAttribute("value")??(n==="checkbox"||n==="radio"?"on":"")})}else if(t==="textarea")e.push({nome:a,valor:r.textContent??""});else{let n=[...r.querySelectorAll("option")],i=n.filter(d=>d.hasAttribute("selected")),s=r.hasAttribute("multiple"),c=i.length?i:!s&&n.length?[n[0]]:[];for(let d of c)e.push({nome:a,valor:d.getAttribute("value")??H(d)})}}return e}function Eo(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function Me(o,e,r){let a=Eo(e),t=o.find(n=>n.id===e)??o.find(n=>Eo(n.texto)===a)??mt(o.filter(n=>Eo(n.texto).includes(a)));if(!t)throw new L("ARGUMENTO_INVALIDO",`${r} "${e}" n\xE3o encontrado(a) ou amb\xEDguo(a).`,o.slice(0,40).map(n=>n.texto).join(" | "));return t}function mt(o){return o.length===1?o[0]:void 0}function $n(o){return o.replace(/([^\w-])/g,"\\$1")}var Bd={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function lr(o,e){let r=o[e],a="";for(e+=1;e<o.length;){let t=o[e];if(t==="\\"){let n=o[e+1];if(n==="u"&&/^[0-9a-fA-F]{4}$/.test(o.slice(e+2,e+6))){a+=String.fromCharCode(parseInt(o.slice(e+2,e+6),16)),e+=6;continue}a+=Bd[n]??n,e+=2;continue}if(t===r)return[a,e+1];a+=t,e+=1}return[a,e]}function Rr(o,e){let r=[],a=e;for(;a<o.length;){let t=o[a];if(t===")")return[r,a+1];if(t===","||/\s/.test(t)){a+=1;continue}if(t==='"'||t==="'"){let[s,c]=lr(o,a);r.push(s),a=c;continue}let n=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(o.slice(a,a+32));if(n){let s=n[1];r.push(s==="null"?null:s==="true"?!0:s==="false"?!1:Number(s)),a+=s.length;continue}let i=0;for(;a<o.length;){let s=o[a];if(s==="(")i+=1;else if(s===")"){if(i===0)break;i-=1}else if(s===","&&i===0)break;a+=1}r.push(null)}return[r,a]}function Hn(o,e){let r=[],a=new RegExp(`\\b${e}\\(`,"g");for(let t of o.matchAll(a)){let[n]=Rr(o,t.index+t[0].length);r.push(n)}return r}function ho(o){return typeof o=="string"?Co(o):o==null?"":String(o)}var Vd=/controlador(?:_ajax)?\.php\?acao=[^"'\s<>\\]*?infra_hash=[0-9a-f]{64,192}/g;function Zo(o){let e=new Set;for(let r of o.replace(/&amp;/g,"&").matchAll(Vd))e.add(r[0]);return[...e]}function so(o){let e=o.indexOf("?");return new URLSearchParams(e>=0?o.slice(e+1):"")}function lo(o,e,r={}){let a=Array.isArray(o)?o:Zo(o);for(let t of a){let n=so(t),i=n.get("acao")??"";if(!(typeof e=="string"?i!==e:!e.test(i))&&Object.entries(r).every(([s,c])=>n.get(s)===c))return t}return null}function Bn(o,e){let r=[...o.doc.querySelectorAll("#infraMenu a[href], #main-menu a[href], .infraMenu a[href]")].map(i=>i.getAttribute("href")??"").join(`
`),a=Zo(r).filter(i=>so(i).get("acao")===e),n=(a.length?a:Zo(o.html).filter(i=>so(i).get("acao")===e)).sort((i,s)=>[...so(i).keys()].length-[...so(s).keys()].length)[0];if(!n)throw new L("SEI_ACAO_INDISPONIVEL",`O menu do SEI n\xE3o oferece "${e}" para este usu\xE1rio.`);return n}function Vn(o){let e=new Map;for(let r of o.matchAll(/Nos\[(\d+)\]\s*=\s*new\s+infraArvoreNo\(/g)){let[a]=Rr(o,r.index+r[0].length);e.set(Number(r[1]),{indice:Number(r[1]),args:a,props:{}})}for(let r of o.matchAll(/Nos\[(\d+)\]\.(\w+)\s*=\s*(['"])/g)){let a=e.get(Number(r[1]));if(!a)continue;let[t]=lr(o,r.index+r[0].length-1);a.props[r[2]]=t}return[...e.values()].sort((r,a)=>r.indice-a.indice)}function Fn(o){let e=[];for(let r of o.matchAll(/new\s+infraArvoreAcao\(/g)){let[a]=Rr(o,r.index+r[0].length);e.push({tipo:ho(a[0]),idPai:ho(a[2]),href:ho(a[3]),titulo:ho(a[5]),icone:ho(a[6]),extra:a[8]==null?void 0:ho(a[8])})}return e}function Un(o,e){let r=o.find(i=>i.tipo==="NIVEL_ACESSO"&&i.idPai===e);if(!r)return{nivel:"publico"};let[a,...t]=r.titulo.split(`
`);return{nivel:/sigilos/i.test(a)||/sigiloso/.test(r.icone)?"sigiloso":"restrito",hipotese:t.join(" ").trim()||void 0}}function Gn(o){return[...new Set([...o.matchAll(/<img[^>]*\btitle="([^"]+)"/g)].map(e=>ho(e[1])))]}function jn(o){return[...new Set([...o.matchAll(/onclick=\\?"([A-Za-z_]\w*)\(/g)].map(e=>e[1]))]}var Fd=/\s*\(\d{5,}\)\s*$/;function Wn(o,e){return o.filter(r=>r.args[0]==="DOCUMENTO").map(r=>{let a=ho(r.args[1]),t=ho(r.args[5]),n=ho(r.args[7]),i=(r.props.src??"").replace(/&amp;/g,"&"),s=e.find(m=>m.tipo==="ASSINATURA"&&m.idPai===a),{nivel:c,hipotese:d}=Un(e,a),p=(/documento_([a-z0-9]+)\.svg/.exec(n)?.[1]??"interno").replace("cancelado","interno");return{id:a,numero:ho(r.args[15])||(/\((\d{5,})\)\s*$/.exec(t)?.[1]??""),titulo:t.replace(Fd,""),pasta:r.args[2]&&String(r.args[2]).startsWith("PASTA")?String(r.args[2]):null,externo:/documento_download_anexo/.test(i)||!/documento_interno|documento_cancelado|formulario|email/.test(n),formato:p,nivel:c,hipotese:d,assinado:!!s,assinaturas:s?s.titulo.split(`
`).slice(1).filter(Boolean):[],cancelado:/documento_cancelado/.test(n),unidadeGeradora:e.find(m=>m.tipo==="UNIDADE_GERADORA"&&m.idPai===a)?.extra,link:ho(r.args[3]).replace(/&amp;/g,"&"),src:i,acoes:Zo(r.props.acoes??""),botoes:Gn(r.props.acoes??""),funcoes:jn(r.props.acoes??"")}})}function Zn(o){return Wn(Vn(o.html),Fn(o.html))}function ft(o){let e=o.html,r=Vn(e),a=Fn(e),t=r.find(c=>c.args[0]==="PROCESSO");if(!t)throw new L("SEI_VERSAO_NAO_SUPORTADA","A \xE1rvore do processo n\xE3o tem o n\xF3 do processo.");let n=ho(t.args[1]),i=Un(a,n),s=Wn(r,a);return{idProcedimento:n,protocolo:ho(t.args[5])||ho(t.args[15]),tipo:ho(t.args[6]),nivel:i.nivel,hipotese:i.hipotese,marcadores:a.filter(c=>c.tipo==="MARCADOR"&&c.idPai===n).map(c=>c.titulo.replace(/^Marcador\n/,"").replace(/\n/g," \u2014 ")),documentos:s,acoesProcesso:Zo(t.props.acoes??""),botoesProcesso:Gn(t.props.acoes??""),funcoesProcesso:jn(t.props.acoes??""),linkProcesso:ho(t.args[3]).replace(/&amp;/g,"&"),sinais:a.filter(c=>c.idPai===n),links:Zo(e),pagina:o}}async function Qn(o,e,r){let a=await o.obter(e,r);if(!/acao=procedimento_visualizar/.test(a.url)){let t=a.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!t)throw new L("SEI_NAO_ENCONTRADO","N\xE3o foi poss\xEDvel abrir a \xE1rvore do processo.");a=await o.obter(t,r)}if(/infraArvoreNo\("PASTA"/.test(a.html)){let t=lo(a.html,"procedimento_visualizar")&&Zo(a.html).find(n=>/abrir_pastas=1/.test(n));t&&(a=await o.obter(t,r))}return ft(a)}function fo(o,e,r){if(r){let a=o.documentos.find(t=>t.id===r);return a?lo(a.acoes,e):null}return lo(o.acoesProcesso,e)??lo(o.links,e,{id_procedimento:o.idProcedimento})}function yo(o,e,r){let a=(e??"").trim(),t=(r??"").trim();return r===void 0||a===t?[]:[{campo:o,antes:a,depois:t}]}var Ce={publico:"0",restrito:"1"},Oe={0:"P\xFAblico",1:"Restrito",2:"Sigiloso"};async function Le(o,e,r,a){let t=/controlador_ajax\.php\?acao_ajax=hipotese_legal_select[^'"]*/.exec(e.pagina.html)?.[0];return t?o.ajax(Co(t),[["primeiroItemValor","null"],["primeiroItemDescricao"," "],["valorItemSelecionado",""],["staNivelAcesso",r]],{sinal:a}):e.opcoes("selHipoteseLegal").filter(n=>n.valor!=="null").map(n=>({id:n.valor,texto:n.texto}))}function Ud(o){let e=new Set;return o.filter(r=>!e.has(r.id)&&e.add(r.id))}function gt(o){return o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function vt(o,e){let a=new RegExp(`new\\s+infraAjaxAutoCompletar\\(\\s*['"]${gt(e)}['"]\\s*,\\s*['"][\\w-]+['"]\\s*,\\s*['"]([^'"]+)['"]`).exec(o);return a?Co(a[1]):null}function ht(o,e){let a=new RegExp(`(\\w+)\\s*=\\s*new\\s+infraAjaxAutoCompletar\\(\\s*['"]${gt(e)}['"]`).exec(o)?.[1];if(!a)return!1;let t=new RegExp(`\\b${gt(a)}\\.prepararExecucao\\s*=\\s*function\\s*\\([^)]*\\)\\s*\\{([^}]*)\\}`).exec(o)?.[1];return!!t&&/encodeURIComponent\s*\(/.test(t)}async function bt(o,e,r,a,t=!1){let n=t?encodeURIComponent(sr(r)):r,i=await o.ajax(e,[["palavras_pesquisa",n]],{sinal:a,utf8:!0});return Ud(i.map(s=>({...s,texto:Co(s.texto)})))}function Te(o,e){let r=e==="assunto"?"arrAssuntosNegados":"arrInteressadosNegados",a=e==="assunto"?"id_assunto":"id_contato",t=new RegExp(`${r}\\[\\d+\\]\\s*=\\s*\\{\\s*${a}\\s*:\\s*['"]([^'"]*)['"]\\s*,\\s*sigla_unidade\\s*:\\s*['"]([^'"]*)['"]`,"g"),n=new Map;for(let i of o.matchAll(t))n.set(i[1],i[2]);return n}async function zr(o,e,r){let a=await o.localizar(e,r),t=await o.arvore(e,r),n=e.replace(/\D/g,""),i=t.documentos.find(s=>s.id===a.idDocumento)??t.documentos.find(s=>s.numero.replace(/\D/g,"")===n);if(!i)throw new L("SEI_NAO_ENCONTRADO",`O documento ${e} n\xE3o est\xE1 na \xE1rvore do processo ${t.protocolo}.`);return{arvore:t,documento:i}}async function Gd(o,e,r,a){let t=[],n=e.valor("rdoNivelAcesso")??e.valor("hdnStaNivelAcessoLocal")??"",i=r.nivel?Ce[r.nivel]:n;if(r.nivel&&(t.push(...yo("N\xEDvel de acesso",Oe[n]??"",Oe[i])),e.definir({rdoNivelAcesso:i,hdnStaNivelAcessoLocal:i})),i==="0")e.definir({selHipoteseLegal:"null",hdnIdHipoteseLegal:""});else if(r.hipotese!==void 0||r.nivel==="restrito"&&i!==n){if(!r.hipotese)throw new L("ARGUMENTO_INVALIDO","Documento restrito exige hip\xF3tese legal. Informe a hip\xF3tese.");let s=await Le(o,e,i,a),c=Me(s,r.hipotese,"Hip\xF3tese legal");t.push({campo:"Hip\xF3tese legal",antes:"",depois:c.texto}),e.definir({selHipoteseLegal:c.id,hdnIdHipoteseLegal:c.id})}return t}async function jd(o,e,r){let a=await zr(o,e,{sinal:r});if(a.documento.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Documento sigiloso: o agente n\xE3o atua nele.");let t=a.documento.externo?"documento_alterar_recebido":"documento_alterar",n=lo(a.documento.acoes,t)??lo(a.documento.acoes,/^documento_alterar/);if(!n)throw new L("SEI_ACAO_INDISPONIVEL",`O documento ${a.documento.numero} n\xE3o pode ser alterado por voc\xEA (assinado por outra unidade, ou processo fechado).`);let i=await eo.abrir(o.http,n,"#frmDocumentoCadastro",{sinal:r});return{d:a,acao:t,form:i}}async function Wd(o,e,r){let a=fo(e,"documento_escolher_tipo");if(!a)throw new L("SEI_ACAO_INDISPONIVEL",`N\xE3o \xE9 poss\xEDvel incluir documento no processo ${e.protocolo} (fechado na unidade?).`);let t=await eo.abrir(o.http,a,"#frmDocumentoEscolherTipo",{sinal:r});if(t.tem("hdnFiltroSerie")&&t.valor("hdnFiltroSerie")!=="T"){let n=await t.definir({hdnFiltroSerie:"T"}).enviar({sinal:r});t=eo.de(n,"#frmDocumentoEscolherTipo",o.http)}return t}function Zd(o){let e=new Map;for(let r of o.doc.querySelectorAll("[onclick*='escolher(']")){let a=/escolher\((-?\d+)\)/.exec(r.getAttribute("onclick")??"")?.[1];a&&!e.has(a)&&e.set(a,H(r))}for(let r of o.doc.querySelectorAll("a[href*='id_serie=']")){let a=so(r.getAttribute("href")??"").get("id_serie");a&&!e.has(a)&&e.set(a,H(r))}return[...e].filter(([,r])=>r).map(([r,a])=>({id:r,nome:a}))}async function Qd(o,e,r,a,t=!1,n){if(e.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let i=await Wd(o,e,a),s=Zd(i.pagina).filter(d=>d.id!=="-1");n?.(s);let c=s.map(d=>({id:d.id,texto:d.nome}));if(t){let d=c.find(p=>p.id===r);if(!d)throw new L("SEI_ACAO_INDISPONIVEL",`O tipo (id ${r}) n\xE3o est\xE1 dispon\xEDvel nesta unidade.`);return{escolha:i,tipo:d}}return{escolha:i,tipo:Me(c,r,"Tipo de documento")}}async function Yd(o,e,r,a,t,n,i){let s=await a.definir({hdnIdSerie:t.id}).enviar({sinal:i}),c=eo.de(s,"#frmDocumentoCadastro",o.http),d=c.pagina.doc.querySelector("#lblNumero"),p=d!==null&&!/infraLabelOpcional/.test(d.getAttribute("class")??"");if(c.definir({txtDescricao:(n.descricao??"").slice(0,250),txtNumero:n.numero??(p?n.numeroSeExigido:void 0)??c.valor("txtNumero")??"",txtNomeArvore:n.nomeArvore??c.valor("txtNomeArvore")??"",rdoTextoInicial:"N"}),n.documentoModelo&&c.definir({rdoTextoInicial:"D",txtProtocoloDocumentoTextoBase:n.documentoModelo}),n.textoPadraoId){let b=n.textoPadraoId;if(c.pagina.doc.querySelector("#frmDocumentoCadastro select[name='selTextoPadrao'], #frmDocumentoCadastro select#selTextoPadrao")&&!c.opcoes("selTextoPadrao").some(E=>E.valor===b&&E.valor!=="null"))throw new L("SEI_ACAO_INDISPONIVEL",`O texto padr\xE3o (id ${b}) n\xE3o est\xE1 dispon\xEDvel nesta unidade.`);c.definir({rdoTextoInicial:"T",selTextoPadrao:b,hdnIdTextoPadrao:b})}else if(n.textoPadrao){let b=c.opcoes("selTextoPadrao").filter(E=>E.valor!=="null").map(E=>({id:E.valor,texto:E.texto})),g=Me(b,n.textoPadrao,"Texto padr\xE3o");c.definir({rdoTextoInicial:"T",selTextoPadrao:g.id,hdnIdTextoPadrao:g.id})}n.interessados?.length?c.definirLupa("selInteressados",n.interessados):n.interessados&&c.itensLupa("selInteressados").length&&c.definirLupa("selInteressados",[]),n.assuntos?.length&&c.definirLupa("selAssuntos",n.assuntos),n.observacao&&c.definir({txaObservacoes:n.observacao.slice(0,1e3)}),await Gd(o,c,{nivel:n.nivel??"publico",hipotese:n.hipotese},i),c.definir({hdnFlagDocumentoCadastro:"2"}),n.acompanharCadastro?.({fase:"enviando"});let m=await c.enviar({sinal:i,operacao:`a cria\xE7\xE3o do documento em ${r.protocolo}`,sucesso:b=>/acao_origem=documento_(?:gerar|cadastrar)/.test(b.url)||/editor_montar/.test(b.html)}),u=so(m.url).get("id_documento")??/id_documento=(\d+)/.exec(m.html)?.[1]??"";n.acompanharCadastro?.({fase:"enviado",idDocumento:u,idProcedimento:r.idProcedimento}),o.invalidar(r.idProcedimento);let h=(await o.arvore(e,{forcar:!0,sinal:i})).documentos.find(b=>b.id===u);return{idDocumento:u,numero:h?.numero??"",titulo:h?.titulo??""}}function Yn(o){return o.replace(/(?:\s*[-\u2013]\s*)?\bminuta\b/gi,"").replace(/\s{2,}/g," ").replace(/^[-\u2013\s]+/,"").trim()}var Xd=o=>o&&!/^\d+$/.test(o.trim())?o:void 0;async function Xn(o,e,r,a={}){let t=await zr(o,e,{sinal:r.sinal});if(t.documento.nivel==="sigiloso"||t.arvore.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Documento sigiloso: o agente n\xE3o atua nele.");if(t.documento.externo)throw new L("SEI_ACAO_INDISPONIVEL",`O documento ${t.documento.numero} \xE9 externo (anexo): s\xF3 documento gerado no SEI pode ser duplicado.`);let{d:n,form:i}=await jd(o,e,r.sinal),s=n.documento,c=i.pagina.doc.querySelector("input[name=rdoNivelAcesso][checked]")?.getAttribute("value")??i.valor("hdnStaNivelAcessoLocal")??"0";if(c==="2"||n.arvore.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Documento sigiloso: o agente n\xE3o atua nele.");let d=c==="1"?"restrito":"publico",p=d==="restrito"?(i.valor("hdnIdHipoteseLegal")||i.opcoes("selHipoteseLegal").find(x=>x.selecionada&&x.valor!=="null")?.valor)??void 0:void 0,m=i.valor("hdnIdSerie")??"";if(!m)throw new L("SEI_VERSAO_NAO_SUPORTADA",`A tela do documento ${s.numero} n\xE3o informa o tipo (hdnIdSerie).`);let{escolha:u,tipo:f}=await Qd(o,n.arvore,m,r.sinal,!0),h={alvo:s.numero,mudancas:[{campo:"Documento",antes:"",depois:`${f.texto} (c\xF3pia de ${s.numero})`}],aplicado:!1,resumo:""};if(!r.aplicar)return{...h,resumo:`Vai duplicar ${s.titulo} (${s.numero}) no processo ${n.arvore.protocolo}.`};let{idDocumento:b,numero:g,titulo:E}=await Yd(o,e,n.arvore,u,f,{tipo:f.id,descricao:a.semMinuta?Yn(i.valor("txtDescricao")??""):i.valor("txtDescricao")??"",numero:Xd(i.valor("txtNumero")),nomeArvore:i.valor("txtNomeArvore")?a.semMinuta?Yn(i.valor("txtNomeArvore")??""):i.valor("txtNomeArvore")??"":void 0,documentoModelo:s.numero,interessados:i.itensLupa("selInteressados"),assuntos:i.itensLupa("selAssuntos"),observacao:i.valor("txaObservacoes")??"",nivel:d,hipotese:p},r.sinal);return{...h,aplicado:!0,resumo:`Documento ${s.numero} duplicado: ${E||f.texto} ${g?`(${g}) `:""}no processo ${n.arvore.protocolo}.`,dados:{idDocumento:b,numero:g}}}var Kd={assinatura:"bloco_assinatura_listar",interno:"bloco_interno_listar"},Jd=o=>o.split(/[\n;/]|\s{2,}/).map(e=>e.trim()).filter(Boolean);function op(o){let e={};return[...([...o?.querySelectorAll("tr")??[]].find(a=>a.querySelector("th"))??o?.querySelector("tr"))?.querySelectorAll("th, td")??[]].forEach((a,t)=>{let n=Eo(H(a)).replace(/[^a-z0-9 ]/g,"").trim();n&&(e[n]=t)}),e}function qr(o,e){let r=o.doc.querySelector("#tblBlocos"),a=op(r),t=[];for(let n of r?.querySelectorAll("tr")??[]){let s=n.querySelector("input[type=checkbox]")?.getAttribute("value")??"";if(!s)continue;let c=[...n.querySelectorAll("td")],d=m=>a[m]===void 0?"":H(c[a[m]]).replace(/\s+/g," ").trim(),p=[...n.querySelectorAll("a")].map(m=>m.getAttribute("href")??"").find(m=>m.includes("rel_bloco_protocolo_listar"));t.push({numero:s,tipo:e,estado:d("estado"),descricao:d("descricao"),geradora:d("geradora"),disponibilizado:Jd(d("disponibilizacao")),grupo:d("grupo"),atribuido:d("atribuicao"),link:(p??"").replace(/&amp;/g,"&")})}return t}var $r=["chkSinEstadoGerado","chkSinEstadoDisponibilizado","chkSinEstadoRecebido","chkSinEstadoRetornado","chkSinEstadoConcluido"];async function Kn(o,e,r){let a=await o.http.obter(o.linkMenu(Kd[e]),{sinal:r,aceitarValidacao:!0});return{pagina:a,blocos:qr(a,e)}}async function ep(o,e,r){let a=await Kn(o,e,r),t=$r.filter(c=>a.pagina.doc.querySelector(`#${c}`)?.hasAttribute("checked"));if(!$r.filter(c=>!t.includes(c)&&a.pagina.doc.querySelector(`#${c}`)).length)return{...a,restaurar:async()=>{}};let i=c=>eo.de(a.pagina,"#frmBlocoLista",o.http).definir({...Object.fromEntries($r.map(d=>[d,c.includes(d)?"on":null])),hdnInfraItemId:"",hdnInfraItensSelecionados:""}),s=await i($r).enviar({sinal:r,botao:"sbmPesquisar",aceitarValidacao:!0});return{pagina:s,blocos:qr(s,e),restaurar:async()=>{await i(t).enviar({sinal:r,botao:"sbmPesquisar",aceitarValidacao:!0})}}}async function Jn(o,e="assinatura",r={}){let a;if(r.concluidos){let n=await ep(o,e,r.sinal);a=n.blocos,await n.restaurar()}else a=(await Kn(o,e,r.sinal)).blocos;if(!r.filtro)return a;let t=r.filtro.toLowerCase();return a.filter(n=>[n.numero,n.descricao,n.estado,n.grupo].join(" ").toLowerCase().includes(t))}var Hr=(o,e)=>`processo-blocos/${o}|${e}`;async function oi(o,e){try{let r=(await o.obter(e))[e];return r&&typeof r=="object"?r:{}}catch{return{}}}function ei(o,e){let r={...o};for(let a of e)r[a.numero]=a.descricao||r[a.numero]||"";return r}async function ri(o,e,r){if(r.length)try{await o.gravar({[e]:ei(await oi(o,e),r)})}catch{}}async function ai(o,e,r){let a=qr(o,"interno");return await ri(e,r,a),a.length}function ti(o){let e=async()=>o.area?oi(o.area,o.chave):{};return{ler:e,async consultar(){let r=await o.listar();return o.area&&await ri(o.area,o.chave,r),ei(await e(),r)}}}var ni="data-seipro-processo-paineis",ii="data-seipro-processo-menu",si="data-seipro-processo-capa",ci="data-seipro-processo-gantt",li="data-seipro-processo-titulo",di="data-seipro-processo-aviso",pi="naoassinados",Br="spro-processo-gantt-abrir",Vr="spro-processo-capa-pedir",Fr="spro-processo-capa-calcular",Ur="spro-processo-capa-cancelar",Gr="data-spro-capa-coleta",jr="spro-processo-capa-contar",Wr="spro-processo-capa-contar-parar",dr="data-spro-capa-contagem",Zr="spro-processo-capa-editar-",ui=["especificacao","tipo","nivel","assuntos","interessados","observacoes","marcador"],Qr="data-spro-capa-editar-alvo",Yr=o=>`processo/pasta-tamanho/${o}`;var mi="filtroarvore";var Xr="processo/",xt=(o,e)=>`${Xr}${o}/${e}`,At=o=>{let e=o.indexOf("|");return e>0&&e<o.length-1},Et="processo-historico/",yt=(o,e)=>`${Et}${o}/${e}`;var Pt="spro-processo-personalizar-abrir",fi="data-spro-pers-ack";function l(o,e={},...r){let a=document.createElement(o);for(let[t,n]of Object.entries(e))n===void 0||n===!1||(typeof n=="function"?a.addEventListener(t.replace(/^on/,""),n):n===!0?a.setAttribute(t,""):t==="class"?a.className=n:t==="value"&&o==="textarea"?a.value=n:a.setAttribute(t,n));for(let t of r)t!=null&&t!==!1&&a.append(t);return a}var Bo={fill:"currentColor",stroke:"none"},gi="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",vi={estrela:[["path",{d:gi}]],estrelaCheia:[["path",{d:gi,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...Bo}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...Bo}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...Bo}],["circle",{cx:"12",cy:"12",r:"1.4",...Bo}],["circle",{cx:"19",cy:"12",r:"1.4",...Bo}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...Bo}],["circle",{cx:"15",cy:"6",r:"1.3",...Bo}],["circle",{cx:"9",cy:"12",r:"1.3",...Bo}],["circle",{cx:"15",cy:"12",r:"1.3",...Bo}],["circle",{cx:"9",cy:"18",r:"1.3",...Bo}],["circle",{cx:"15",cy:"18",r:"1.3",...Bo}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},jg=Object.keys(vi);function W(o,e=18,r=document){let a="http://www.w3.org/2000/svg",t=r.createElementNS(a,"svg"),n={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,s]of Object.entries(n))t.setAttribute(i,s);for(let[i,s]of vi[o]){let c=r.createElementNS(a,i);for(let[d,p]of Object.entries(s))c.setAttribute(d,p);t.append(c)}return t}function rp(o){return o===void 0?[]:"rotulo"in o?[o]:[...o]}function hi(o){let e=[...o.querySelectorAll("dialog[open]")],r=!0;return e.filter(n=>{try{return n.matches(":modal")}catch{return r=!1,!1}}).at(-1)??(r?void 0:e.at(-1))??o.body??o.documentElement}function bi(o,e,r,a,t){let n=o.body??o.documentElement;for(let m of[n,...o.querySelectorAll("dialog")])for(let u of[...m.children])u.classList.contains("spro-aviso")&&u.remove();let i=l("div",{class:"spro-aviso",role:"status"},W("check",16),l("span",{},e),...rp(r).map(m=>l("button",{type:"button",onclick:()=>{i.remove(),m.fazer()}},m.rotulo)));i.setAttribute("popover","manual");let s=()=>{try{i.showPopover?.()}catch{}},c=Date.now()+a,d=()=>{let m=hi(o);m.append(i),s(),m.localName==="dialog"&&m.addEventListener("close",()=>{if(!(!p||!m.contains(i))){if(t&&hi(o).localName!=="dialog"&&t(e,r,Math.max(0,c-Date.now()))){p=!1,i.remove();return}d()}},{once:!0})},p=!0;return d(),setTimeout(()=>{p=!1,i.remove()},a),i}async function Dt(o,e){try{return await o.defaultView?.navigator.clipboard.writeText(e),!0}catch{let r=o.createElement("textarea");r.value=e,r.setAttribute("readonly",""),r.style.position="fixed",r.style.opacity="0",o.body.append(r),r.select();let a=!1;try{a=o.execCommand("copy")}catch{a=!1}return r.remove(),a}}function po(o,e,r=4e3){try{bi(o.topo,e,void 0,r)}catch{}}async function xi(o,e){let r=await Dt(o.doc,e);po(o,r?"Copiado.":"N\xE3o foi poss\xEDvel copiar.",1800)}var Ai={publico:"olho",restrito:"cadeado",sigiloso:"cadeado"},Ei={publico:"P\xFAblico",restrito:"Restrito",sigiloso:"Sigiloso"};function To(o){if(o&&typeof o=="object"){let e=o,r=typeof e.message=="string"&&e.message?e.message:"N\xE3o foi poss\xEDvel concluir.",a=typeof e.detalhe=="string"&&e.detalhe&&e.codigo==="SEI_VALIDACAO"?` ${e.detalhe}`:"";return`${r}${a}`.trim()}return typeof o=="string"&&o?o:"N\xE3o foi poss\xEDvel concluir."}function re(o){let e=o&&typeof o=="object"?o.codigo:void 0;return e==="SEI_SESSAO_EXPIRADA"?"Sua sess\xE3o do SEI expirou. Entre de novo e atualize a p\xE1gina.":e==="SEI_VERSAO_NAO_SUPORTADA"||e==="SEI_RESPOSTA_INESPERADA"?"O SEI respondeu uma tela inesperada (a sess\xE3o pode ter expirado).":e==="SEI_REDE"?"Sem conex\xE3o com o SEI.":To(o)}function Po(o){return o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim()}var yi=new Set;var ap=null;function tp(o){let e=o.closest?.("dialog[open]");if(e)return e;let r=o.getRootNode?.(),a=o.ownerDocument;return r&&r!==a&&r.host?r:a.body??a.documentElement}function Pi(o,e){let r=o;try{r?.CustomEvent&&r.dispatchEvent(new r.CustomEvent("spro-popover",{detail:{fundo:e}}))}catch{}}function Kr(o,e,r){let a=o.ownerDocument,t=a.defaultView;tp(o).append(e);let n=!0,i=()=>{if(!n)return;let u=o.getBoundingClientRect?.();if(!u)return;let f=t?.innerHeight??0,h=t?.innerWidth??0,b=Math.min(r.largura??Math.max(u.width,r.larguraMinima??0),Math.max(180,h-16)),g=r.alinharDireita?u.right-b:u.left,E=Math.max(8,Math.min(g,h-b-8)),x=r.alturaMaxima??360,C=r.distancia??4;e.style.maxHeight="none";let O=Math.min(e.scrollHeight||x,x),S=f-u.bottom-8,I=u.top-8,$=ap?.()??!1,Z=!$&&S<Math.min(O,200)&&I>S;e.style.left=`${E}px`,e.style.width=`${b}px`,e.style.maxHeight=`${$?x:Math.max(140,Math.min(x,Z?I:S>140?S:x))}px`,e.classList.toggle("spro-flutuante-cima",Z),Z?(e.style.top="",e.style.bottom=`${f-u.top+C}px`):(e.style.bottom="",e.style.top=`${u.bottom+C}px`),Pi(t,Z?0:Math.ceil(u.bottom+C+O+12))},s=u=>{let f=u.composedPath?.()??[],h=u.target,b=g=>f.includes(g)||!!h&&!!g.contains?.(h);b(e)||b(o)||r.aoFechar()},c=()=>{o.isConnected?i():r.aoFechar()},d=u=>{u.target instanceof Node&&e.contains(u.target)||c()},p=()=>r.aoFechar();a.addEventListener("pointerdown",s,!0),t?.addEventListener("scroll",d,!0),t?.addEventListener("resize",c),t?.addEventListener("blur",p);let m={ancora:o,fechar:()=>r.aoFechar()};return yi.add(m),i(),{posicionar:i,fechar(){n&&(n=!1,yi.delete(m),a.removeEventListener("pointerdown",s,!0),t?.removeEventListener("scroll",d,!0),t?.removeEventListener("resize",c),t?.removeEventListener("blur",p),e.remove(),Pi(t,0))}}}function Di(o,e){let r=Po(e);if(!r)return[...o];let a=r.split(" "),t=[];return o.forEach((n,i)=>{let s=Po(n.rotulo),c=Po(n.complemento??""),d=`${s} ${c} ${Po(n.descricao??"")}`;if(!a.every(m=>d.includes(m)))return;let p=s.startsWith(r)?0:`${s} ${c}`.split(" ").some(m=>m.startsWith(a[0]))?1:2;t.push({o:n,nota:p,i})}),t.sort((n,i)=>n.nota-i.nota||n.i-i.i).map(n=>n.o)}function wi(o,e){let r=o.normalize("NFC"),a=Po(e).split(" ").filter(Boolean);if(!a.length)return[{texto:r,marcado:!1}];let t=[...r],n="",i=[];t.forEach((d,p)=>{let m=d.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();for(let u of m)n+=u,i.push(p)});let s=new Array(t.length).fill(!1);for(let d of a){let p=n.indexOf(d);if(!(p<0))for(let m=p;m<p+d.length;m++)s[i[m]]=!0}let c=[];return t.forEach((d,p)=>{let m=c[c.length-1];m&&m.marcado===s[p]?m.texto+=d:c.push({texto:d,marcado:s[p]})}),c}var np=0;function Si(o){let e=`spro-combo-${++np}`,r=()=>typeof o.opcoes=="function"?o.opcoes():o.opcoes,a=new Map,t=A=>r().find(z=>z.valor===A)??a.get(A),n=[...o.valor??[]],i=null,s="",c=0,d=[],p=null,m=o.vazio??"Escolher\u2026",u={tipo:"pronto"},f=0,h=l("button",{type:"button",class:`spro-combo${o.classe?` ${o.classe}`:""}`,role:"combobox","aria-haspopup":"listbox","aria-expanded":"false","aria-label":o.rotulo,title:o.rotulo}),b=()=>o.aoMudar?.([...n]);function g(){let A=[];o.icone&&A.push(W(o.icone,15));let z=n.map(B=>t(B)).filter(B=>!!B),R=l("span",{class:"spro-combo-texto"});if(!z.length)R.classList.add("spro-combo-vazio"),R.append(m);else{let B=z[0];B.marca&&R.append(B.marca()),B.cor&&R.append(l("span",{class:"spro-combo-cor",style:`background:${B.cor}`})),R.append(l("span",{class:"spro-combo-rotulo"},B.rotulo)),B.complemento&&R.append(l("span",{class:"spro-combo-compl"},B.complemento)),z.length>1&&R.append(l("span",{class:"spro-combo-mais"},`+${z.length-1}`))}A.push(R,W("chevron",14)),h.setAttribute("aria-busy",u.tipo==="carregando"?"true":"false"),h.classList.toggle("spro-combo-erro",u.tipo==="erro"),h.classList.toggle("spro-combo-ativo",o.multiplo===!0&&z.length>0),h.replaceChildren(...A)}let E=()=>o.busca??(r().length>7||!!o.multiplo||!!o.criar);function x(A){if(o.multiplo){n=n.includes(A.valor)?n.filter(R=>R!==A.valor):[...n,A.valor],b(),g(),I();return}let z=n.length!==1||n[0]!==A.valor;n=[A.valor],g(),Y(!0),z&&b()}async function C(){if(!o.criar)return;let A=s.trim();if(!A)return;let z=await o.criar(A);if(z){if(a.set(z.valor,z),s="",i){let R=i.querySelector(".spro-combo-busca");R&&(R.value="")}o.multiplo&&n.includes(z.valor)?I():x(z)}}function O(A,z){let R=n.includes(A.valor),B=l("span",{class:"spro-combo-op-rotulo"});for(let V of wi(A.rotulo,s))B.append(V.marcado?l("mark",{},V.texto):V.texto);let J=A.complemento?l("span",{class:"spro-combo-op-compl"}):null;if(J&&A.complemento)for(let V of wi(A.complemento,s))J.append(V.marcado?l("mark",{},V.texto):V.texto);let X=l("li",{role:"option",id:`${e}-op-${z}`,class:`spro-combo-op${z===c?" spro-combo-op-ativa":""}`,"data-valor":A.valor,"aria-selected":R?"true":"false"},o.multiplo?l("span",{class:"spro-combo-caixa","aria-hidden":"true"},R?W("check",12):null):null,A.marca?A.marca():null,A.cor?l("span",{class:"spro-combo-cor",style:`background:${A.cor}`}):null,A.icone?W(A.icone,15):null,l("span",{class:"spro-combo-op-textos"},J?l("span",{class:"spro-combo-op-linha"},B,J):B,A.descricao?l("span",{class:"spro-combo-op-desc"},A.descricao):null),A.contagem!==void 0?l("span",{class:"spro-combo-conta"},String(A.contagem)):null,!o.multiplo&&R?l("span",{class:"spro-combo-marca"},W("check",14)):null);return X.addEventListener("pointerdown",V=>V.preventDefault()),X.addEventListener("click",()=>{c=z,x(A)}),X.addEventListener("pointermove",()=>{c!==z&&(c=z,S())}),X}function S(){if(!i)return;let A=[...i.querySelectorAll('[role="option"]')];A.forEach((J,X)=>{J.classList.toggle("spro-combo-op-ativa",X===c)});let z=A[c],B=i.querySelector(".spro-combo-busca")??i.querySelector('[role="listbox"]');z?(B?.setAttribute("aria-activedescendant",z.id),z.scrollIntoView?.({block:"nearest"})):B?.removeAttribute("aria-activedescendant")}function I(){if(!i)return;let A=Di(r(),s);f=A.length,d=o.limite!==void 0&&A.length>o.limite?A.slice(0,o.limite):A,u.tipo!=="pronto"&&(d=[]),c>=d.length&&(c=Math.max(0,d.length-1));let z=i.querySelector('[role="listbox"]');z.setAttribute("aria-busy",u.tipo==="carregando"?"true":"false");let R=i.querySelector(".spro-combo-extras");if(R.replaceChildren(),u.tipo==="carregando")z.replaceChildren(...[62,84,48,74].map(V=>l("li",{role:"presentation",class:"spro-combo-esqueleto","aria-hidden":"true"},l("span",{style:`width:${V}%`})))),R.append(l("p",{class:"spro-combo-nada",role:"status"},"Carregando\u2026"));else if(u.tipo==="erro"){z.replaceChildren();let V=u.tentar;if(R.append(l("p",{class:"spro-combo-nada spro-combo-falha",role:"alert"},u.mensagem)),V){let P=l("button",{type:"button",class:"spro-combo-criar spro-combo-de-novo"},W("atualizar",14),l("span",{},"Tentar de novo"));P.addEventListener("pointerdown",D=>D.preventDefault()),P.addEventListener("click",V),R.append(P)}}else{z.replaceChildren(...d.map(O));let V=s.trim();d.length||R.append(l("p",{class:"spro-combo-nada"},V?"Nada encontrado.":"Nenhuma op\xE7\xE3o."));let P=d.length?o.resumo?.(d.length,f,r().length):void 0;P&&R.append(l("p",{class:"spro-combo-resumo",role:"status"},P)),d.length<f&&R.append(l("p",{class:"spro-combo-resumo",role:"status"},`Mostrando ${d.length} de ${f}. Digite para refinar.`))}let B=s.trim(),J=r().some(V=>Po(V.rotulo)===Po(B));if(o.criar&&B&&!J&&u.tipo==="pronto"){let V=l("button",{type:"button",class:"spro-combo-criar"},W("mais",14),l("span",{},o.rotuloCriar?o.rotuloCriar(B):`Criar \u201C${B}\u201D`));V.addEventListener("pointerdown",P=>P.preventDefault()),V.addEventListener("click",()=>void C()),R.append(V)}let X=i.querySelector(".spro-combo-rodape");if(X){let V=d.filter(q=>!n.includes(q.valor)),P=l("button",{type:"button",class:"spro-combo-acao",disabled:!B||!V.length},`Marcar os filtrados${B&&V.length?` (${V.length})`:""}`);P.addEventListener("click",()=>{n=[...n,...V.map(q=>q.valor)],b(),g(),I()});let D=l("button",{type:"button",class:"spro-combo-acao spro-combo-limpar",disabled:!n.length},"Limpar");D.addEventListener("click",()=>{n=[],b(),g(),I()}),X.replaceChildren(l("span",{class:"spro-combo-total"},n.length?`${n.length} marcado${n.length>1?"s":""}`:""),P,D)}S()}let $=()=>p?.posicionar();function Z(A){let z=d.length,R=A.target,B=i?[...i.querySelectorAll(".spro-combo-rodape button:not(:disabled), .spro-combo-de-novo")]:[],J=!!R?.closest?.(".spro-combo-rodape, .spro-combo-criar");if(A.key==="Tab"){let V=B.indexOf(R);if(!A.shiftKey&&V<B.length-1)B[V+1]?.focus();else if(A.shiftKey&&V>=0)V>0?B[V-1]?.focus():(i?.querySelector(".spro-combo-busca")??i?.querySelector('[role="listbox"]'))?.focus();else{Y(!0);return}A.preventDefault(),A.stopPropagation();return}if(J&&A.key!=="Escape")return;let X=!i?.querySelector(".spro-combo-busca");if(X&&A.key===" "){let V=d[c];V&&x(V),A.preventDefault(),A.stopPropagation();return}if(X&&A.key.length===1&&!A.ctrlKey&&!A.metaKey&&!A.altKey){let V=Po(A.key),D=[...d.keys()].map(q=>(c+1+q)%Math.max(1,z)).find(q=>Po(d[q]?.rotulo??"").startsWith(V));D!==void 0&&(c=D,S()),A.preventDefault(),A.stopPropagation();return}switch(A.key){case"ArrowDown":c=z?(c+1)%z:0,S();break;case"ArrowUp":c=z?(c-1+z)%z:0,S();break;case"Home":if(A.target?.classList?.contains("spro-combo-busca")&&s)return;c=0,S();break;case"End":if(A.target?.classList?.contains("spro-combo-busca")&&s)return;c=Math.max(0,z-1),S();break;case"Enter":{let V=d[c];V?x(V):C();break}case"Escape":Y(!0);break;case"Backspace":if(!o.multiplo||s||!n.length)return;n=n.slice(0,-1),b(),g(),I();break;default:return}A.preventDefault(),A.stopPropagation()}function Q(A=""){if(i)return;s=A,c=A?0:(()=>{let J=Di(r(),s).findIndex(X=>X.valor===n[n.length-1]);return J<0?0:J})();let R=E()?l("input",{type:"text",class:"spro-combo-busca",placeholder:o.dicaBusca??(o.criar?"Buscar ou criar\u2026":"Buscar\u2026"),"aria-label":`Filtrar ${o.rotulo.toLowerCase()}`,"aria-controls":`${e}-lista`,"aria-autocomplete":"list",autocomplete:"off",spellcheck:"false",value:A}):null;if(R&&(R.value=A,R.addEventListener("input",()=>{s=R.value,c=0,I(),$()})),i=l("div",{class:`spro-combo-pop${o.multiplo?" spro-combo-pop-multi":""}`},R?l("div",{class:"spro-combo-cabeca"},W("busca",15),R):null,l("ul",{role:"listbox",id:`${e}-lista`,class:"spro-combo-lista",tabindex:R?void 0:"-1","aria-label":o.rotulo,"aria-multiselectable":o.multiplo?"true":void 0}),l("div",{class:"spro-combo-extras"}),o.multiplo?l("div",{class:"spro-combo-rodape"}):null),i.addEventListener("keydown",Z),p=Kr(h,i,{larguraMinima:o.larguraLista??220,alturaMaxima:360,aoFechar:()=>Y(!1)}),h.setAttribute("aria-expanded","true"),h.setAttribute("aria-controls",`${e}-lista`),h.classList.add("spro-combo-aberto"),I(),$(),!i)return;(R??i.querySelector('[role="listbox"]'))?.focus?.({preventScroll:!0}),R&&A&&R.setSelectionRange?.(A.length,A.length)}function Y(A=!1){i&&(p?.fechar(),p=null,i=null,s="",h.setAttribute("aria-expanded","false"),h.removeAttribute("aria-controls"),h.classList.remove("spro-combo-aberto"),A&&h.focus?.({preventScroll:!0}))}return h.addEventListener("click",()=>i?Y(!0):Q()),h.addEventListener("keydown",A=>{i||(A.key==="ArrowDown"||A.key==="ArrowUp"?(A.preventDefault(),Q()):A.key.length===1&&A.key!==" "&&!A.ctrlKey&&!A.metaKey&&!A.altKey&&E()&&(A.preventDefault(),Q(A.key)))}),g(),{el:h,valor:()=>[...n],definir(A,z=!1){n=[...A],g(),I(),z&&b()},atualizar(){g(),I()},definirVazio(A){m=A,g()},definirEstado(A){u=A,g(),I(),$()},abrir:Q,fechar:()=>Y(!1)}}function Mi(o){let e=o.documentElement?.getAttribute("data-spro-tema");return e==="claro"||e==="escuro"?e:null}function wt(o){let e=o.defaultView;for(let r of[".infraCorBarraSistema","#divInfraBarraSistema","#divInfraBarraSistemaE"]){let a=o.querySelector(r);if(a)try{let t=sp(e?.getComputedStyle?.(a).backgroundColor??"");if(t)return t}catch{}}}function ip(o){let e=/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(o);if(!e)return"#1f2328";let[r,a,t]=[e[1],e[2],e[3]].map(n=>Number.parseInt(n??"0",16));return(r*299+a*587+t*114)/1e3>140?"#1f2328":"#ffffff"}function sp(o){let e=o.trim().toLowerCase(),r=null,a=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/.exec(e);a&&(r=[a[1],a[2],a[3]].map(m=>Number.parseInt(m??"0",16)));let t=/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+%?))?\s*\)$/.exec(e);if(t){if((t[4]===void 0?1:t[4].endsWith("%")?Number.parseFloat(t[4])/100:Number.parseFloat(t[4]))<.9)return null;r=[t[1],t[2],t[3]].map(u=>Number(u))}if(!r||r.some(m=>!Number.isFinite(m)||m<0||m>255))return null;let[n,i,s]=r,c=Math.max(n,i,s),d=Math.min(n,i,s);if(c===0||(c-d)/c<.25)return null;let p=[n,i,s];for(let m=0;m<12&&ip(Ii(p))!=="#ffffff";m++)p=p.map(u=>Math.round(u*.88));return Ii(p)}function Ii(o){return`#${o.map(e=>e.toString(16).padStart(2,"0")).join("")}`}var Ci="spro-processo-estilo",St="";function Oi(o){St=o}function Do(o){if(!St||o.getElementById(Ci))return;let e=o.createElement("style");e.id=Ci,e.textContent=St,(o.head??o.documentElement).append(e)}function wo(o){let e=Mi(o);return e?e==="escuro":o.body?.classList.contains("dark-mode")??!1}function Qo(o,e){let r=o.defaultView?.MutationObserver??globalThis.MutationObserver;if(typeof r!="function")return()=>{};let a=new r(e);return o.documentElement&&a.observe(o.documentElement,{attributes:!0,attributeFilter:["data-spro-tema"]}),o.body&&a.observe(o.body,{attributes:!0,attributeFilter:["class"]}),()=>a.disconnect()}function to(o,e){Do(o.topo);let r=l("dialog",{class:"spro-dialogo spro-p-dialogo","aria-label":e.titulo});wo(o.doc)&&r.setAttribute("data-tema","escuro"),r.style.width=`min(${e.largura??480}px, calc(100vw - 24px))`;let a=!1,t=l("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar (Esc)"},W("fechar",16)),n=l("div",{class:"spro-p-erro",role:"alert",hidden:!0}),i=l("div",{class:"spro-dialogo-corpo"},n,...e.conteudo);r.append(l("header",{},l("span",{class:"spro-dialogo-icone","aria-hidden":"true"},W(e.icone,18)),l("h2",{},e.titulo),t),i);let s=()=>{!a&&r.open&&r.close()};return t.addEventListener("click",s),r.addEventListener("cancel",c=>{a&&c.preventDefault()}),r.addEventListener("close",()=>{r.remove(),e.aoFechar?.()}),o.topo.body.append(r),r.showModal(),r.querySelector(".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=checkbox]), textarea, select, button[role=combobox])")?.focus({preventScroll:!0}),{el:r,corpo:i,fechar:s,erro(c){n.textContent=c,n.hidden=!c},async gravar(c,d=[]){this.erro(""),a=!0,t.disabled=!0;for(let p of d)p.disabled=!0;r.setAttribute("aria-busy","true");try{let p=await c();return a=!1,r.close(),p&&po(o,p.aplicado?p.resumo:p.resumo||"Nada a alterar."),!0}catch(p){a=!1,t.disabled=!1;for(let m of d)m.disabled=!1;return r.removeAttribute("aria-busy"),this.erro(To(p)),!1}}}}function Jr(o,...e){o.replaceChildren(...e.filter(r=>r!=null&&r!==!1))}function ko(o,e,r){return l("label",{class:"spro-p-campo"},l("span",{class:"spro-p-campo-rotulo"},o),e,r?l("span",{class:"spro-p-campo-dica"},r):null)}function So(...o){return l("div",{class:"spro-dialogo-rodape"},...o)}function Oo(o,e){return l("button",{type:"button",class:"spro-botao primario",onclick:e},o)}function se(o,e,r){let a=l("input",{type:"checkbox",class:"spro-p-interruptor"});return a.checked=e,a.addEventListener("change",()=>r(a.checked)),{el:l("label",{class:"spro-p-opcao"},a,l("span",{},o)),input:a}}function ae(o){let e=o.opcoes??[],r=typeof o.valor=="string"?o.valor:"",a=()=>r||e.some(d=>d.valor==="")?[r]:[],t=Si({rotulo:o.rotulo,opcoes:()=>e,valor:a(),vazio:o.carregar&&!o.adiar?"Carregando\u2026":o.vazio,busca:o.busca??!0,...o.limite!==void 0?{limite:o.limite}:{},...o.resumo?{resumo:o.resumo}:{},...o.dicaBusca?{dicaBusca:o.dicaBusca}:{},classe:"spro-p-combo",larguraLista:260,aoMudar:d=>{r=d[0]??"",o.aoMudar?.(r)}}),n=o.carregar,i=null,s=()=>(i||(i=c()),i);async function c(){if(n){t.definirVazio("Carregando\u2026"),t.definirEstado({tipo:"carregando"});try{e=await n(),typeof o.valor=="function"&&(r=o.valor(e)??r),t.definir(a()),t.definirVazio(o.vazio),t.definirEstado({tipo:"pronto"})}catch(d){t.definirVazio("N\xE3o foi poss\xEDvel carregar"),t.definirEstado({tipo:"erro",mensagem:To(d),tentar:()=>void c()})}}}return{el:t.el,combo:t,valor:()=>r,definir(d){r=d,t.definir(a())},opcoes:()=>e,pronto:o.adiar?Promise.resolve():s(),carregarAgora:s}}function ce(o,e,r){return new Promise(a=>{let t=!1,n=l("button",{type:"button",class:"spro-botao primario perigo"},r),i=l("button",{type:"button",class:"spro-botao"},"Cancelar"),s=to(o,{titulo:"Confirmar",icone:"alerta",largura:400,conteudo:[l("p",{class:"spro-p-pergunta"},e),So(i,n)],aoFechar:()=>a(t)});i.addEventListener("click",()=>s.fechar()),n.addEventListener("click",()=>{t=!0,s.fechar()})})}var No={gerado:["Processo p\xFAblico gerado","Processo restrito gerado","Processo sigiloso gerado"],recebido:"Processo recebido na unidade",remetidoPrefixo:"Processo remetido pela unidade",reabertura:"Reabertura do processo na unidade",conclusao:"Conclus\xE3o do processo na unidade",documentoGerado:"Gerado documento",documentoAssinado:"Assinado Documento"},cp=120*1e3;function $o(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}var le=(o,e)=>o.startsWith($o(e));function oa(o){let e=/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{1,2}):(\d{2})/.exec(o.trim());return e?`${e[3]}-${e[2]}-${e[1]}T${e[4].padStart(2,"0")}:${e[5]}:00`:""}function Ti(o){if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(o))return null;let e=new Date(`${o.length===16?`${o}:00`:o}Z`);return Number.isNaN(e.getTime())?null:e}function ge(o){return new Date(Date.UTC(o.getFullYear(),o.getMonth(),o.getDate(),o.getHours(),o.getMinutes(),o.getSeconds()))}function lp(o){let e=[];return o.forEach((r,a)=>{let t=Ti(r.dataISO||oa(r.data));t&&e.push({a:r,t,i:a,d:$o(r.descricao)})}),e.sort((r,a)=>r.t.getTime()-a.t.getTime()||a.i-r.i)}function ki(o,e){return $o(o)===$o(e)}function Ni(o,e,r){return ki(o.unidade,e)?!o.unidadeNome||!r||$o(o.unidadeNome)===$o(r):!1}function pr(o,e,r){let a=o.filter(i=>ki(i.unidade,e));if(new Set(a.map(i=>i.unidadeNome?$o(i.unidadeNome):"").filter(Boolean)).size<=1||!r)return a;let n=a.filter(i=>Ni(i,e,r));return n.length?n:a}function dp(o,e){let r=n=>n.remetido?.getTime()??e,a=(n,i)=>n.recebido.getTime()<r(i)&&i.recebido.getTime()<r(n),t=new Map;for(let n of o)t.set($o(n.unidade),[...t.get($o(n.unidade))??[],n]);for(let[n,i]of t){let s=i.some(c=>i.some(d=>c.unidadeNome&&d.unidadeNome&&$o(c.unidadeNome)!==$o(d.unidadeNome)&&a(c,d)));for(let c of i)c.chave=s&&c.unidadeNome?`${n}|${$o(c.unidadeNome)}`:n}}function Li(o){return(o.unidadeCitada||o.descricao.replace(new RegExp(`^${No.remetidoPrefixo}`,"i"),"")).trim()}function pp(o){let e=o.nrSei?o.descricao.indexOf(o.nrSei):-1;return(e>=0?o.descricao.slice(e):o.descricao).trim()}function _i(o,e){let r=lp(o),a=[],t=[],n=[],i=[],s=(f,h)=>pr(t,f,h)[0],c=(f,h)=>{let b=pr(n,f,h)[0];return b?n.indexOf(b):-1},d=(f,h)=>{let{a:b}=f;if(t.some(x=>Ni(x,b.unidade,b.unidadeNome)))return;let g={unidade:b.unidade,...b.unidadeNome?{unidadeNome:b.unidadeNome}:{},chave:"",recebido:f.t,remetido:null,emCurso:!0,duracaoMs:0,inicio:h,fim:null,destinos:[],documentos:[],assinaturas:[],usuarioRecebeu:b.usuario,...b.usuarioNome?{usuarioRecebeuNome:b.usuarioNome}:{}},E=c(b.unidade,b.unidadeNome);if(E>=0){let[x]=n.splice(E,1);g.chegouEm=x.em,g.origem=x.origem}t.push(g),a.push(g)},p=(f,h,b)=>{f.remetido=h.t,f.fim=b,f.usuarioEnviou=h.a.usuario,h.a.usuarioNome&&(f.usuarioEnviouNome=h.a.usuarioNome),t.splice(t.indexOf(f),1)},m=f=>{let{a:h}=f;if(s(h.unidade,h.unidadeNome))return;let b=c(h.unidade,h.unidadeNome),g={em:f.t,unidade:h.unidade,...h.unidadeNome?{unidadeNome:h.unidadeNome}:{},origem:Li(h),usuario:h.usuario,...h.usuarioNome?{usuarioNome:h.usuarioNome}:{}};b>=0?n[b]=g:n.push(g)};for(let f=0;f<r.length;){let h=f+1;for(;h<r.length&&r[h].t.getTime()===r[f].t.getTime();)h+=1;let b=r.slice(f,h);f=h;for(let g of b)le(g.d,No.remetidoPrefixo)&&m(g);for(let g of b)le(g.d,No.recebido)&&d(g,"recebido");for(let g of b){let{a:E,d:x}=g;if(No.gerado.some(C=>le(x,C)))d(g,"gerado");else if(le(x,No.reabertura))d(g,"reabertura");else if(le(x,No.conclusao)){let C=s(E.unidade,E.unidadeNome);C&&p(C,g,"conclusao")}else if(le(x,No.remetidoPrefixo)){let C=Li(E),O=E.unidadeCitadaNome,S=s(C,O);if(S)p(S,g,"remessa"),S.destinos.push(E.unidade);else{let I=pr(a,C,O).at(-1);I?.fim==="remessa"&&I.remetido&&g.t.getTime()-I.remetido.getTime()<=cp&&!I.destinos.includes(E.unidade)&&I.destinos.push(E.unidade)}}else le(x,No.documentoGerado)?i.push({ev:g,assinado:!1}):le(x,No.documentoAssinado)&&i.push({ev:g,assinado:!0})}}for(let f of n)a.push({unidade:f.unidade,...f.unidadeNome?{unidadeNome:f.unidadeNome}:{},chave:"",recebido:f.em,remetido:null,emCurso:!0,duracaoMs:0,inicio:"remessa",fim:null,chegouEm:f.em,origem:f.origem,destinos:[],pendenteRecebimento:!0,documentos:[],assinaturas:[],usuarioEnviou:f.usuario,...f.usuarioNome?{usuarioEnviouNome:f.usuarioNome}:{}});for(let{ev:f,assinado:h}of i){let{a:b}=f,g=pr(a.filter(C=>!C.pendenteRecebimento&&C.recebido.getTime()<=f.t.getTime()),b.unidade,b.unidadeNome),E=[...g].reverse().find(C=>C.remetido===null||f.t.getTime()<=C.remetido.getTime())??g[g.length-1];if(!E)continue;let x={...b.nrSei?{nrSei:b.nrSei}:{},...b.idDocumento?{idDocumento:b.idDocumento}:{},em:f.t,titulo:pp(b),...b.usuario?{usuario:b.usuario}:{}};(h?E.assinaturas:E.documentos).push(x)}a.sort((f,h)=>f.recebido.getTime()-h.recebido.getTime());for(let f of o){if(!f.aberto)continue;let h=pr(a.filter(b=>!b.pendenteRecebimento),f.unidade,f.unidadeNome).at(-1);h?.fim==="remessa"&&h.remetido&&(h.enviouEm=h.remetido,h.remetido=null,h.fim=null,h.mantidoAberto=!0)}let u=ge(e).getTime();for(let f of a)f.emCurso=f.remetido===null,f.duracaoMs=Math.max(0,(f.remetido?.getTime()??u)-f.recebido.getTime());return dp(a,u),a.sort((f,h)=>f.recebido.getTime()-h.recebido.getTime())}var Ri=o=>o.nome?`${o.numero} \xB7 ${o.nome}`:`Bloco ${o.numero}`;var ur=(o,e)=>o>0&&e-o<18e5;function up(o){let e=/Sistema Eletr(?:\u00F4|&ocirc;|\\u00F4)nico de Informa[^"]*?Vers(?:\u00E3|&atilde;)o\s*([\d.]+)/i.exec(o);return e?e[1]:/\.(?:js|svg|css)\?(\d+\.\d+\.\d+)-/.exec(o)?.[1]??""}function mp(o){let e=o.doc.querySelector("#lnkInfraUnidade")?.getAttribute("onclick")??"",r=/infra_unidade_atual=(\d+)/.exec(e)?.[1];if(r)return r;let a=/[?&]infra_unidade_atual=(\d+)/.exec(o.url)?.[1];return a||(o.doc.querySelector("#selInfraUnidades option[selected]")?.getAttribute("value")??"")}function mr(o){let e=o.doc,r=e.querySelector("#lnkInfraUnidade"),a=e.querySelector("#lnkUsuarioSistema")?.getAttribute("title")??"",[,t="",n="",i=""]=/^(.*?)\s*\(([^/)]+)(?:\/([^)]+))?/.exec(a)??[],s=up(o.html);return{host:new URL(o.url).host,versao:s,maior:Number(s.split(".")[0])||0,unidade:{id:mp(o),sigla:H(r)||H(e.querySelector("#selInfraUnidades option[selected]")),nome:r?.getAttribute("title")??""},usuario:{nome:t.trim(),login:n.trim(),orgao:i.trim()}}}var fp=3e4,ea=class{constructor(e,r=null,a){this.paginaViva=r;this.http=cr(e,a)}http;paginaBase=null;arvores=new Map;localizados=new Map;base(){let e=this.paginaViva?.();if(e&&e.html.includes("frmProtocoloPesquisaRapida"))return e;if(this.paginaBase)return this.paginaBase;if(e)return e;throw new L("SEI_NAO_ENCONTRADO","Abra uma tela do SEI (por exemplo, Controle de Processos) nesta aba.")}contexto(){return mr(this.base())}linkMenu(e){return Bn(this.base(),e)}async renovarBase(e){return this.paginaBase=await this.http.obter(this.linkMenu("procedimento_controlar"),e),this.arvores.clear(),this.localizados.clear(),this.paginaBase}async localizar(e,r){let a=e.trim();if(!a)throw new L("ARGUMENTO_INVALIDO","Informe o n\xFAmero do processo ou o n\xBA SEI do documento.");let t=this.localizados.get(a);if(t)return t;let n=eo.de(this.base(),"#frmProtocoloPesquisaRapida",this.http);n.definir({txtPesquisaRapida:a});let i=await n.enviar(r),s=so(i.url);if(s.get("acao")!=="procedimento_trabalhar")throw new L("SEI_NAO_ENCONTRADO",`Nada encontrado no SEI para "${a}", ou voc\xEA n\xE3o tem acesso a ele.`);let c=i.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!c)throw new L("SEI_VERSAO_NAO_SUPORTADA","A tela do processo n\xE3o trouxe a \xE1rvore.");let p=so(Co(c)).get("id_procedimento")??"",m=s.get("id_protocolo")??"",u={idProcedimento:p,idDocumento:m&&m!==p?m:void 0,linkArvore:Co(c)};return this.localizados.set(a,u),u}async arvore(e,r={}){let a=await this.localizar(e,r),t=this.arvores.get(a.idProcedimento);if(t&&!r.forcar&&Date.now()-t.quando<fp)return t.arvore;let n=await Qn(this.http,a.linkArvore,r);return this.arvores.set(a.idProcedimento,{quando:Date.now(),arvore:n}),n}invalidar(e){e?this.arvores.delete(e):this.arvores.clear()}esquecer(e){this.localizados.delete(e.trim())}async ajax(e,r,a){let t=await this.http.enviar(e,r,{...a,aceitarValidacao:!0}),n=[];for(let i of t.html.matchAll(/<option[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>/g))n.push({id:Co(i[1]),texto:Co(i[2]).trim()});for(let i of t.html.matchAll(/<item\s+([^>]*)>/g)){let s=ne(`<i ${i[1]}></i>`).querySelector("i");n.push({id:s?.getAttribute("id")??"",texto:s?.getAttribute("descricao")??s?.getAttribute("complemento")??""})}return n.filter(i=>i.id&&i.id!=="null")}};function ke(o,e,r){let a=fo(o,e);if(!a)throw new L("SEI_ACAO_INDISPONIVEL",`"${r}" n\xE3o est\xE1 dispon\xEDvel no processo ${o.protocolo} (processo fechado na unidade ou sem permiss\xE3o).`);return a}async function fr(o,e,r){let a=await eo.abrir(o,ke(e,"anotacao_registrar","Anota\xE7\xF5es"),"#frmAnotacaoCadastro",r),t=(a.valor("txaDescricao")??"").replace(/\r\n?/g,`
`).trim();return t?{texto:t,prioridade:a.valor("chkSinPrioridade")!==void 0}:null}var zi=/\s*\[\s*"Reabertura"\s*:\s*"([^"]+)"\s*\]\s*$/;function qi(o,e,r){let a=zi.exec(r),t=r.replace(zi,"").trim(),n={};return o&&(n.id=o),e&&(n.grupo=e),t&&(n.observacao=t),r&&(n.observacaoBruta=r),a&&(n.reabertura=a[1]),n}function gp(o){let e=[...o.doc.querySelectorAll("table")].find(c=>/Grupo/i.test(H(c.querySelector("th, tr"))||c.textContent||""));if(!e)return;let r=[...e.querySelectorAll("th")].map(c=>H(c).toLowerCase()),a=r.findIndex(c=>c.startsWith("grupo")),t=r.findIndex(c=>c.startsWith("observa"));if(a<0||t<0)return;let n=[...e.querySelectorAll("tr")].find(c=>c.querySelectorAll("td").length>t);if(!n)return null;let i=[...n.querySelectorAll("td")],s=n.querySelector("input[type=checkbox]")?.getAttribute("value")??/id_acompanhamento=(\d+)/.exec(n.innerHTML??"")?.[1]??void 0;return qi(s||void 0,H(i[a]),H(i[t]))}async function Hi(o,e,r){let a=await o.obter(ke(e,"acompanhamento_gerenciar","Acompanhamento Especial"),{...r,aceitarValidacao:!0});if(a.doc.querySelector("#frmAcompanhamentoCadastro")){let n=eo.de(a,"#frmAcompanhamentoCadastro"),i=n.valor("hdnIdAcompanhamento");if(!i)return null;let s=n.opcoes("selGrupoAcompanhamento").find(c=>c.valor===n.valor("selGrupoAcompanhamento")&&c.valor!=="null")?.texto??"";return qi(i,s.trim(),(n.valor("txaObservacao")??"").trim())}let t=gp(a);if(t===void 0)throw new L("SEI_VERSAO_NAO_SUPORTADA","A tela de acompanhamento especial n\xE3o \xE9 a lista nem o formul\xE1rio esperados.",H(a.doc.querySelector("title")));return t}function vp(o){let e=/Nos\[0\]\.html\s*=\s*(['"])/.exec(o.pagina.html);return e?lr(o.pagina.html,e.index+e[0].length-1)[0]:""}function hp(o){if(!o.trim())return[];let e=ne(`<div id="r">${o}</div>`).getElementById("r");if(!e)return[];let r=[],a={texto:"",ancoras:[]},t=()=>{let n=a.texto.replace(/\s+/g," ").trim();n&&r.push({texto:n,ancoras:a.ancoras}),a={texto:"",ancoras:[]}};for(let n of[...e.childNodes])if(n.nodeType===1&&n.tagName==="BR")t();else if(a.texto+=n.textContent??"",n.nodeType===1&&n.classList?.contains("ancoraSigla")){let i=n;a.ancoras.push({sigla:H(i),nome:i.getAttribute("title")??i.getAttribute("alt")??""})}return t(),r}function Bi(o,e){let r=hp(vp(o)),a=[];for(let i of r){if(!i.ancoras.length)continue;if(/\bcom (?:o|os) usu.rios?\b/i.test(i.texto)){a.push({texto:i.texto,unidade:i.ancoras[1]?.sigla??"",usuario:null});continue}let c=/atribu.do para/i.test(i.texto)&&i.ancoras.length>1?i.ancoras[1]:null;a.push({texto:i.texto,unidade:i.ancoras[0].sigla,usuario:c?.sigla??null,...c?.nome?{nomeUsuario:c.nome}:{}})}let t=(e??mr(o.pagina).unidade.sigla).trim().toLowerCase(),n=t?a.find(i=>i.unidade.toLowerCase()===t):a.length===1?a[0]:void 0;return{usuario:n?.usuario??null,...n?.nomeUsuario?{nomeUsuario:n.nomeUsuario}:{},unidadeAberta:!!fo(o,"procedimento_alterar"),texto:r.map(i=>i.texto).join(`
`),linhas:a}}function ra(o,e){let r=new Set,a=[];for(let t of o){if(t.unidade!==e)continue;let n=/^Processo (inserido no|retirado do) bloco\D*?(\d+)/.exec(t.descricao);!n||r.has(n[2])||(r.add(n[2]),n[1]==="inserido no"&&a.push({numero:n[2],descricao:t.descricao}))}return a}function aa(o){let e=a=>!!fo(o,a),r=e("procedimento_alterar");return{anotar:e("anotacao_registrar"),acompanhar:e("acompanhamento_gerenciar"),marcar:e("andamento_marcador_gerenciar"),atribuir:e("procedimento_atribuicao_cadastrar"),alterar:r,consultar:r||e("procedimento_consultar")}}async function Vi(o,e,r){let a=await o.obter(ke(e,"andamento_marcador_gerenciar","Gerenciar Marcador"),{...r,aceitarValidacao:!0});if(a.doc.querySelector("#frmAndamentoMarcadorCadastro"))return[];let t=a.doc.querySelector("#tblMarcadores");if(!t){if(/Nenhum registro encontrado|sem marcador/i.test(a.doc.body?.textContent??"")||a.doc.querySelector("#frmGerenciarMarcador"))return[];throw new L("SEI_VERSAO_NAO_SUPORTADA","A tela de marcadores n\xE3o \xE9 a lista nem o formul\xE1rio esperados.",H(a.doc.querySelector("title")))}return[...t.querySelectorAll("tr")].filter(i=>i.querySelector("input[type=checkbox]")).map(i=>{let s=[...i.querySelectorAll("td")];return{id:i.querySelector("input[type=checkbox]")?.getAttribute("value")??"",nome:H(s[1]),texto:H(s[2]),icone:s[1]?.querySelector("img")?.getAttribute("src")??"",usuario:H(s[3]),data:H(s[4])}})}async function Fi(o,e,r){let t=(await eo.abrir(o,ke(e,"procedimento_atribuicao_cadastrar","Atribuir Processo"),"#frmAtividadeAtribuir",{...r,aceitarValidacao:!0})).opcoes("selAtribuicao"),n=t.find(i=>i.selecionada&&i.valor!=="null")?.valor;return{opcoes:t.filter(i=>i.valor!=="null"&&i.texto).map(i=>({valor:i.valor,texto:i.texto})),...n?{atual:n}:{}}}async function Ui(o,e,r){let a=await o.obter(ke(e,"andamento_marcador_gerenciar","Gerenciar Marcador"),{...r,aceitarValidacao:!0}),t=a;if(!a.doc.querySelector("#frmAndamentoMarcadorCadastro")){let i=lo(a.html,"andamento_marcador_cadastrar");if(!i)throw new L("SEI_VERSAO_NAO_SUPORTADA","Esta vers\xE3o do SEI n\xE3o tem a tela de marcadores esperada (4.1 ou superior).");t=await o.obter(i,{...r,aceitarValidacao:!0})}let n=t.doc.querySelector("#selMarcador");if(!n)throw new L("SEI_VERSAO_NAO_SUPORTADA","A tela de marcadores n\xE3o tem a lista de marcadores.");return[...n.querySelectorAll("option")].map(i=>({valor:i.getAttribute("value")??"",texto:H(i),icone:i.getAttribute("data-imagesrc")??void 0})).filter(i=>i.valor&&i.valor!=="null"&&i.texto).map(i=>i.icone?i:{valor:i.valor,texto:i.texto})}async function Gi(o,e,r){let a=await o.obter(ke(e,"acompanhamento_gerenciar","Acompanhamento Especial"),{...r,aceitarValidacao:!0}),t=a;if(!a.doc.querySelector("#frmAcompanhamentoCadastro")){let c=["acompanhamento_alterar","acompanhamento_cadastrar"].map(d=>lo(a.html,d)).find(Boolean);if(!c)throw new L("SEI_VERSAO_NAO_SUPORTADA","A tela de acompanhamento especial n\xE3o tem o formul\xE1rio esperado.");t=await o.obter(c,{...r,aceitarValidacao:!0})}let i=eo.de(t,"#frmAcompanhamentoCadastro").opcoes("selGrupoAcompanhamento"),s=i.find(c=>c.selecionada&&c.valor!=="null")?.valor;return{grupos:i.filter(c=>c.valor!=="null"&&c.texto).map(c=>({valor:c.valor,texto:c.texto})),...s?{atual:s}:{}}}async function ji(o,e,r){let a=fo(e,"procedimento_alterar")??fo(e,"procedimento_consultar");if(!a)throw new L("SEI_ACAO_INDISPONIVEL",`O SEI n\xE3o oferece a consulta do processo ${e.protocolo} para voc\xEA.`);let t=await eo.abrir(o.http,a,"#frmProcedimentoCadastro",r),n=t.opcoes("selTipoProcedimento"),i=t.opcoes("selHipoteseLegal").find(c=>c.selecionada&&c.valor!=="null")?.valor,s=n.find(c=>c.selecionada)?.valor;return{tipos:n.filter(c=>c.valor&&c.valor!=="null").map(c=>({valor:c.valor,texto:c.texto})),...s?{tipoAtual:s}:{},nivel:t.valor("rdoNivelAcesso")??"",...i?{hipoteseAtual:i}:{},interessados:t.itensLupa("selInteressadosProcedimento"),assuntos:t.itensLupa("selAssuntos"),interessadosNegados:Te(t.pagina.html,"interessado"),assuntosNegados:Te(t.pagina.html,"assunto"),pesquisarAssuntos:(c,d)=>$i(o,t,"hdnIdAssunto","assuntos",c,d),pesquisarContatos:(c,d)=>$i(o,t,"hdnIdInteressadoProcedimento","contatos",c,d),async hipoteses(c,d){return(await Le(o,t,c,d)).map(p=>({valor:p.id,texto:p.texto}))}}}async function $i(o,e,r,a,t,n){let i=vt(e.pagina.html,r);if(!i)throw new L("SEI_VERSAO_NAO_SUPORTADA",`A tela de altera\xE7\xE3o do processo n\xE3o tem a pesquisa de ${a}.`);return bt(o,i,t,n,ht(e.pagina.html,r))}var ve=class extends Error{codigo="PROCESSO_SIGILOSO";constructor(){super("Processo sigiloso: o hist\xF3rico completo n\xE3o \xE9 coletado.")}};function ta(o,e,r,a,t){let n=e.map(i=>i in t?t[i]?{numero:i,nome:t[i]}:{numero:i}:{numero:i,foraDaLista:!0});o.loja.definir("blocoInterno",{estado:"pronto",dado:{unidade:o.unidade.sigla,blocos:n,completo:r,coletadoEm:a},em:o.agora().getTime()})}async function na(o,e){let r=ra(e.andamentos,o.unidade.sigla).map(a=>a.numero);ta(o,r,!0,e.coletadoEm,await o.nomesDeBlocos?.ler()??{})}async function It(o,e){let r=await o.loja.lerGuardada("blocoInterno");return r?.blocos&&r.unidade===o.unidade.sigla&&r.coletadoEm>e&&ur(r.coletadoEm,o.agora().getTime())?r:null}async function Wi(o,e){let r=await It(o,e.coletadoEm);r?o.loja.definir("blocoInterno",{estado:"pronto",dado:r,em:o.agora().getTime()}):await na(o,e)}async function de(o){if(o.sigiloso)return null;let e=await o.loja.lerHistorico();return e?{historico:e,vale:ur(e.coletadoEm,o.agora().getTime())}:null}async function Zi(o){let e=await de(o);return e?.vale?(await Wi(o,e.historico),!0):!1}async function Ne(o,e={}){if(o.sigiloso)throw new ve;let r=await de(o);if(r?.vale&&!e.forcar)return await Wi(o,r.historico),{andamentos:r.historico.andamentos,coletadoEm:r.historico.coletadoEm,origem:"cache"};let a=r?.historico,t=await o.coletarHistorico({...e.sinal?{sinal:e.sinal}:{},...e.aoProgresso?{aoProgresso:e.aoProgresso}:{},cache:a?{hash:a.hash,total:a.total,andamentos:a.andamentos}:null});if(!t.completo)throw new Error("O hist\xF3rico veio incompleto.");let n={coletadoEm:o.agora().getTime(),hash:t.hash,total:t.total,andamentos:t.andamentos};return await o.loja.guardarHistorico(n),await na(o,n),{andamentos:t.andamentos,coletadoEm:n.coletadoEm,origem:"rede",aproveitouCache:t.aproveitouCache}}var ia=[{id:"dia",rotulo:"Dia",pxPorDia:28},{id:"semana",rotulo:"Semana",pxPorDia:9},{id:"mes",rotulo:"M\xEAs",pxPorDia:2.2}],bp=3e4,xp=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],Ap=["janeiro","fevereiro","mar\xE7o","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],_e=o=>String(o).padStart(2,"0"),Ep=o=>ia.find(e=>e.id===o)?.pxPorDia??2.2,sa=o=>`${_e(o.getUTCDate())}/${_e(o.getUTCMonth()+1)}/${o.getUTCFullYear()}`,Io=o=>`${sa(o)} ${_e(o.getUTCHours())}:${_e(o.getUTCMinutes())}`;function Vo(o){let e=Math.round(Math.max(0,o)/6e4);if(e<1)return"menos de 1 min";if(e<60)return`${e} min`;let r=Math.floor(e/60),a=e%60;if(r<24)return a?`${r} h ${a} min`:`${r} h`;let t=Math.floor(r/24),n=r%24;return t<30&&n?`${t} d ${n} h`:`${t} d`}var ca=o=>Math.round(Math.max(0,o)/864e5*10)/10,ue=o=>String(o).replace(".",","),gr=o=>o.recebido.getTime()+o.duracaoMs,pe=(o,e)=>e&&o?`${e} (${o})`:e??o??"",Mt=(o,e)=>e>1?`${o} ${e}x`:o;function Yi(o){let e=new Map,r=[...o].sort((t,n)=>t.recebido.getTime()-n.recebido.getTime());for(let t of r){let n=e.get(t.chave);n||(n={chave:t.chave,rotulo:"",sigla:t.unidade,...t.unidadeNome?{nome:t.unidadeNome}:{},passagens:[]},e.set(t.chave,n)),n.passagens.push(t)}let a=[...e.values()];for(let t of a)t.rotulo=Mt(t.sigla,t.passagens.length);return a}var Qi=o=>Math.floor(o/864e5)*864e5;function la(o,e,r={}){let a=Number.POSITIVE_INFINITY,t=Number.NEGATIVE_INFINITY;for(let p of o)a=Math.min(a,p.recebido.getTime()),t=Math.max(t,gr(p),...p.documentos.map(m=>m.em.getTime()));if(!Number.isFinite(a)){let p=r.agora?.getTime()??0;a=p,t=p}r.agora&&o.some(p=>p.emCurso)&&(t=Math.max(t,r.agora.getTime()));let n=Qi(a),i=Qi(t)+864e5,s=Math.max(1,(i-n)/864e5),c=r.pxPorDia??Ep(e),d=Math.min(c,bp/s);return{escala:e,pxPorDia:d,origem:n,fim:i,largura:s*d,x:p=>(p-n)/864e5*d}}function Xi(o,e=1e3){for(let r of ia)if(la(o,r.id).largura<=e)return r.id;return"mes"}function Ki(o){let e=[],r=[],a=o.fim,t=(i,s,c,d)=>{let p=o.x(s);i.push({x:p,largura:Math.max(0,o.x(Math.min(c,a))-p),rotulo:d})},n=i=>new Date(i);if(o.escala==="mes")for(let i=n(o.origem).getUTCFullYear();Date.UTC(i,0,1)<a;i++)t(e,Math.max(Date.UTC(i,0,1),o.origem),Date.UTC(i+1,0,1),String(i));else{let i=n(o.origem);for(let s=i.getUTCFullYear(),c=i.getUTCMonth();Date.UTC(s,c,1)<a;){let d=Math.max(Date.UTC(s,c,1),o.origem);t(e,d,Date.UTC(s,c+1,1),`${Ap[c]} de ${s}`),c+=1,c>11&&(c=0,s+=1)}}if(o.escala==="dia")for(let i=o.origem;i<a;i+=864e5)t(r,i,i+864e5,String(n(i).getUTCDate()));else if(o.escala==="semana"){let s=(n(o.origem).getUTCDay()+6)%7;for(let c=o.origem-s*864e5;c<a;c+=7*864e5){let d=n(c);t(r,Math.max(c,o.origem),c+7*864e5,`${_e(d.getUTCDate())}/${_e(d.getUTCMonth()+1)}`)}}else{let i=n(o.origem);for(let s=i.getUTCFullYear(),c=i.getUTCMonth();Date.UTC(s,c,1)<a;)t(r,Math.max(Date.UTC(s,c,1),o.origem),Date.UTC(s,c+1,1),xp[c]),c+=1,c>11&&(c=0,s+=1)}return{cima:e,baixo:r}}function Re(o){return o.pendenteRecebimento?"pendente":o.mantidoAberto?"mantido-aberto":o.emCurso?"em-curso":"concluida"}var da={concluida:"Conclu\xEDda","em-curso":"Em curso",pendente:"Aguardando recebimento","mantido-aberto":"Mantido aberto"};function ze(o){return o.titulo||o.nrSei||"Documento"}var yp=8;function Ct(o){let e=[],r=Re(o);if(r==="pendente")e.push({rotulo:"Remetido em",valor:`${Io(o.recebido)}${o.usuarioEnviou?` por ${pe(o.usuarioEnviou,o.usuarioEnviouNome)}`:""}`}),o.origem&&e.push({rotulo:"Veio de",valor:o.origem}),e.push({rotulo:"Situa\xE7\xE3o",valor:"A unidade ainda n\xE3o abriu o processo"});else{if(e.push({rotulo:"Recebido em",valor:`${Io(o.recebido)}${o.usuarioRecebeu?` por ${pe(o.usuarioRecebeu,o.usuarioRecebeuNome)}`:""}`}),o.origem&&e.push({rotulo:"Veio de",valor:o.origem}),r==="mantido-aberto"&&o.enviouEm)e.push({rotulo:"Remetido em",valor:`${Io(o.enviouEm)}${o.usuarioEnviou?` por ${pe(o.usuarioEnviou,o.usuarioEnviouNome)}`:""}, mantendo o processo aberto na unidade`});else if(o.remetido){let n=o.fim==="conclusao"?"Conclu\xEDdo em":"Remetido em";e.push({rotulo:n,valor:`${Io(o.remetido)}${o.usuarioEnviou?` por ${pe(o.usuarioEnviou,o.usuarioEnviouNome)}`:""}`})}else e.push({rotulo:"Situa\xE7\xE3o",valor:"Em curso: ainda est\xE1 na unidade"});o.destinos.length&&e.push({rotulo:"Para",valor:o.destinos.join(", ")}),e.push({rotulo:"Dura\xE7\xE3o",valor:`${Vo(o.duracaoMs)}${o.emCurso?" at\xE9 agora":""}`})}let a=o.documentos.map(n=>`${ze(n)} - ${Io(n.em)}${n.usuario?` - ${n.usuario}`:""}`);o.assinaturas.length&&e.push({rotulo:"Assinaturas",valor:String(o.assinaturas.length)});let t=a.slice(0,yp);return a.length>t.length&&t.push(`e mais ${a.length-t.length}`),{titulo:o.unidadeNome?`${o.unidade} - ${o.unidadeNome}`:o.unidade,selo:da[r],linhas:e,...a.length?{documentos:t}:{}}}function Ji(o,e){return{titulo:ze(o),linhas:[{rotulo:"Gerado em",valor:`${Io(o.em)}${o.usuario?` por ${o.usuario}`:""}`},{rotulo:"Unidade",valor:e.unidade}]}}function os(o){let e=Ct(o);return[`${e.titulo}: ${e.selo}`,...e.linhas.map(r=>`${r.rotulo} ${r.valor}`),o.documentos.length?`${o.documentos.length} documento(s) gerado(s)`:""].filter(Boolean).join(". ")}function pa(o){let e=new Map;for(let a of o){let t=e.get(a.chave)??{unidade:a.unidade,chave:a.chave,ms:0,n:0,emCurso:!1};t.ms+=Math.max(0,a.duracaoMs),t.n+=1,t.emCurso||=a.emCurso,e.set(a.chave,t)}let r=[...e.values()].reduce((a,t)=>a+t.ms,0);return[...e.values()].map(a=>({unidade:a.unidade,chave:a.chave,dias:ca(a.ms),ms:a.ms,percentual:r>0?Math.round(a.ms/r*1e3)/10:0,passagens:a.n,emCurso:a.emCurso})).sort((a,t)=>t.ms-a.ms||a.unidade.localeCompare(t.unidade,"pt-BR"))}function vr(o){if(!o.length)return{totalMs:0,corridoMs:0,unidades:0,passagens:0};let e=Number.POSITIVE_INFINITY,r=Number.NEGATIVE_INFINITY,a=0;for(let t of o)e=Math.min(e,t.recebido.getTime()),r=Math.max(r,gr(t)),a+=Math.max(0,t.duracaoMs);return{totalMs:a,corridoMs:Math.max(0,r-e),unidades:new Set(o.map(t=>t.chave)).size,passagens:o.length}}var ua=o=>Mt(o.unidade,o.passagens);function es(o,e){let r=l("div",{class:"spro-g-dica",role:"tooltip",id:e,hidden:!0});return o.append(r),{el:r,mostrar(a,t){r.replaceChildren(l("div",{class:"spro-g-dica-titulo"},a.titulo,a.selo?l("span",{class:"spro-g-dica-selo"},a.selo):null),...a.linhas.map(n=>l("div",{class:"spro-g-dica-linha"},l("span",{class:"spro-g-dica-rotulo"},n.rotulo),l("span",{},n.valor))),...a.documentos?.length?[l("div",{class:"spro-g-dica-docs"},l("span",{class:"spro-g-dica-rotulo"},"Documentos gerados"),...a.documentos.map(n=>l("div",{},n)))]:[]),r.hidden=!1,Pp(r,o,t)},ocultar(){r.hidden=!0}}}function Pp(o,e,r){try{let a=e.getBoundingClientRect(),t=r.getBoundingClientRect(),n=o.offsetWidth||300,i=o.offsetHeight||120,s=t.left-a.left+t.width/2-n/2;s=Math.max(6,Math.min(s,a.width-n-6));let c=t.top-a.top-i-8;c<4&&(c=t.bottom-a.top+8),o.style.left=`${Math.round(s)}px`,o.style.top=`${Math.round(c)}px`}catch{}}function rs(o){let e=r=>{let a=/^[=+\-@\t\r]/.test(r)?`'${r}`:r;return/[;"\n\r]/.test(a)?`"${a.replace(/"/g,'""')}"`:a};return`\uFEFF${o.map(r=>r.map(e).join(";")).join(`\r
`)}`}var Dp="http://www.w3.org/2000/svg",Yo=150,go=46,hr=50,he=8,br=20,wp=38,be=6,as=16,Sp=0;function K(o,e={},...r){let a=document.createElementNS(Dp,o);for(let[t,n]of Object.entries(e))a.setAttribute(t,String(n));for(let t of r)a.append(t);return a}var uo=o=>Math.round(o*10)/10,ts=(o,e)=>o.length>e?`${o.slice(0,Math.max(1,e-1))}\u2026`:o;function ma(o,e,r={}){let a=`spro-g${++Sp}`,t=r.larguraAlvo!==void 0,n=Yi(o),i=la(o,e,{...r.agora?{agora:r.agora}:{}}),s=t?la(o,e,{pxPorDia:(r.larguraAlvo-Yo-as)/Math.max(1,(i.fim-i.origem)/864e5),...r.agora?{agora:r.agora}:{}}):i,c=Yo+s.largura+as,d=go+Math.max(1,n.length)*hr+8,p=K("svg",{class:`spro-g-svg${t?" estatico":""}`,viewBox:`0 0 ${uo(c)} ${d}`,width:t?"100%":uo(c),...t?{}:{height:d},role:"group","aria-label":`Linha do tempo do processo: ${n.length} unidade(s) e ${o.length} passagem(ns)`,"data-escala":e});p.append(K("defs",{},K("pattern",{id:`${a}-listra`,width:8,height:8,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},K("rect",{width:8,height:8,class:"listra-fundo"}),K("rect",{width:4,height:8,class:"listra-traco"})),K("pattern",{id:`${a}-pontos`,width:6,height:6,patternUnits:"userSpaceOnUse"},K("rect",{width:6,height:6,class:"pontos-fundo"}),K("circle",{cx:3,cy:3,r:1.2,class:"pontos-ponto"}))));let m=Yo,u=Ki(s),f=K("g",{class:"spro-g-corpo"});n.forEach((x,C)=>{f.append(K("rect",{x:0,y:go+C*hr,width:c,height:hr,class:C%2?"raia-par":"raia-impar"}))});let h=K("g",{class:"spro-g-grade","aria-hidden":"true"});for(let x of u.baixo)h.append(K("line",{x1:uo(m+x.x),x2:uo(m+x.x),y1:go,y2:d,class:"grade"}));if(f.append(h),n.forEach((x,C)=>{let O=go+C*hr,S=K("g",{class:"spro-g-raia","data-raia":x.chave});for(let I of x.passagens){let $=Re(I),Z=m+s.x(I.recebido.getTime()),Q=Math.max(4,s.x(gr(I))-s.x(I.recebido.getTime())),Y=K("g",{class:`spro-g-barra ${$}`,"data-situacao":$,...t?{}:{tabindex:0,role:"img"},"aria-label":os(I)});if(Y.append(K("rect",{x:uo(Z),y:O+he,width:uo(Q),height:br,rx:4,class:"fundo"})),$==="em-curso")Y.append(K("rect",{x:uo(Z),y:O+he,width:uo(Q),height:br,rx:4,fill:`url(#${a}-listra)`,class:"padrao"}));else if($==="pendente")Y.append(K("rect",{x:uo(Z),y:O+he,width:uo(Q),height:br,rx:4,fill:`url(#${a}-pontos)`,class:"padrao"}));else if($==="mantido-aberto"&&I.enviouEm){let A=m+s.x(I.enviouEm.getTime());Y.append(K("rect",{x:uo(A),y:O+he,width:uo(Math.max(2,Z+Q-A)),height:br,rx:4,fill:`url(#${a}-listra)`,class:"padrao"})),Y.append(K("line",{x1:uo(A),x2:uo(A),y1:O+he-3,y2:O+he+br+3,class:"marca-remessa"}))}if(Q>=44&&Y.append(K("text",{x:uo(Z+6),y:O+he+14,class:"texto-barra"},Vo(I.duracaoMs))),!t&&r.dica){let A=r.dica,z=Ct(I);Y.addEventListener("pointerenter",()=>A.mostrar(z,Y)),Y.addEventListener("pointerleave",()=>A.ocultar()),Y.addEventListener("focus",()=>A.mostrar(z,Y)),Y.addEventListener("blur",()=>A.ocultar())}S.append(Y);for(let A of I.documentos){let z=m+s.x(A.em.getTime()),R=K("path",{d:`M${uo(z)} ${O+wp-be}l${be} ${be}l-${be} ${be}l-${be} -${be}z`,class:"spro-g-losango",...t?{}:{tabindex:0,role:"button"},"aria-label":`Documento ${ze(A)}, ${Io(A.em)}. Abrir visualiza\xE7\xE3o r\xE1pida`});if(!t){let B=r.dica,J=Ji(A,I);B&&(R.addEventListener("pointerenter",()=>B.mostrar(J,R)),R.addEventListener("pointerleave",()=>B.ocultar()),R.addEventListener("focus",()=>B.mostrar(J,R)),R.addEventListener("blur",()=>B.ocultar()));let X=()=>r.aoAbrirDocumento?.(A,I);R.addEventListener("click",X),R.addEventListener("keydown",V=>{let P=V.key;(P==="Enter"||P===" ")&&(V.preventDefault(),X())})}S.append(R)}}f.append(S)}),p.append(f),r.agora&&o.some(x=>x.emCurso)&&r.agora.getTime()>=s.origem&&r.agora.getTime()<=s.fim){let x=uo(m+s.x(r.agora.getTime()));p.append(K("g",{class:"spro-g-agora","aria-hidden":"true"},K("line",{x1:x,x2:x,y1:go,y2:d}),K("text",{x:Math.min(x+4,c-40),y:go+11},"Agora")))}let b=K("g",{class:"spro-g-cabecalho","aria-hidden":"true"});b.append(K("rect",{x:0,y:0,width:c,height:go,class:"cabecalho-fundo"}));for(let x of u.cima)b.append(K("line",{x1:uo(m+x.x),x2:uo(m+x.x),y1:0,y2:go,class:"grade-forte"})),x.largura>36&&b.append(K("text",{x:uo(m+x.x+6),y:15,class:"eixo-cima"},x.rotulo));for(let x of u.baixo)x.largura>=14&&b.append(K("text",{x:uo(m+x.x+x.largura/2),y:36,class:"eixo-baixo","text-anchor":"middle"},x.rotulo));b.append(K("line",{x1:0,x2:c,y1:go,y2:go,class:"grade-forte"})),p.append(b);let g=K("g",{class:"spro-g-rotulos"});g.append(K("rect",{x:0,y:go,width:Yo,height:d-go,class:"rotulos-fundo"})),n.forEach((x,C)=>{let O=go+C*hr,S=K("text",{x:10,y:O+22,class:"rotulo-raia"},ts(x.rotulo,20)),I=x.nome&&x.nome!==x.sigla?x.nome:"",$=K("g",{"aria-label":`${x.sigla}${I?`, ${I}`:""}: ${x.passagens.length} passagem(ns)`,role:"img"},S);I&&$.append(K("text",{x:10,y:O+37,class:"rotulo-nome"},ts(I,24))),g.append($)}),g.append(K("line",{x1:Yo,x2:Yo,y1:go,y2:d,class:"grade-forte"})),p.append(g);let E=K("g",{class:"spro-g-canto","aria-hidden":"true"},K("rect",{x:0,y:0,width:Yo,height:go,class:"cabecalho-fundo"}),K("text",{x:10,y:28,class:"eixo-cima"},"Unidade"),K("line",{x1:Yo,x2:Yo,y1:0,y2:go,class:"grade-forte"}),K("line",{x1:0,x2:Yo,y1:go,y2:go,class:"grade-forte"}));return p.append(E),n.length===0&&p.append(K("text",{x:m+12,y:go+28,class:"rotulo-nome"},"Sem passagens.")),p}function ns(o,e){let r=o.querySelector(".spro-g-cabecalho"),a=o.querySelector(".spro-g-rotulos"),t=o.querySelector(".spro-g-canto"),n=()=>{let i=e.scrollLeft,s=e.scrollTop;r?.setAttribute("transform",`translate(0 ${s})`),a?.setAttribute("transform",`translate(${i} 0)`),t?.setAttribute("transform",`translate(${i} ${s})`)};return e.addEventListener("scroll",n),n(),()=>e.removeEventListener("scroll",n)}var Ip=["Unidade","Nome da unidade","Situa\xE7\xE3o","Recebido em","Enviado em","Dura\xE7\xE3o (dias)","Dura\xE7\xE3o","Recebido por","Enviado por","Veio de","Enviado para","Documentos gerados","Documentos"];function ss(o){let e=[...o].sort((a,t)=>a.recebido.getTime()-t.recebido.getTime()),r=[[...Ip]];for(let a of e){let t=a.remetido??a.enviouEm??null;r.push([a.unidade,a.unidadeNome??"",da[Re(a)],Io(a.recebido),t?Io(t):"",ue(Math.round(a.duracaoMs/864e5*100)/100),Vo(a.duracaoMs),a.pendenteRecebimento?"":pe(a.usuarioRecebeu,a.usuarioRecebeuNome),pe(a.usuarioEnviou,a.usuarioEnviouNome),a.origem??"",a.destinos.join(", "),String(a.documentos.length),a.documentos.map(n=>`${ze(n)} (${sa(n.em)})`).join(" | ")])}return rs(r)}function cs(o){return`historico-${o.replace(/[^0-9A-Za-z.-]+/g,"_").replace(/^_+|_+$/g,"")||"processo"}.csv`}function ls(o,e,r,a="text/csv;charset=utf-8"){let t=o.defaultView??window,n=t.URL.createObjectURL(new t.Blob([r],{type:a})),i=o.createElement("a");return i.href=n,i.download=e,i.style.display="none",o.body.append(i),i.click(),i.remove(),t.setTimeout(()=>t.URL.revokeObjectURL(n),3e4),n}var Mp="spro-g-impressao";function Cp(o,e="mes"){let r=vr(o.passagens),a=pa(o.passagens),t=[...o.passagens].sort((c,d)=>c.recebido.getTime()-d.recebido.getTime()),n=l("table",{class:"spro-g-tabela"},l("thead",{},l("tr",{},...["Unidade","Situa\xE7\xE3o","Recebido em","Enviado em","Dura\xE7\xE3o","Documentos"].map(c=>l("th",{},c)))),l("tbody",{},...t.map(c=>l("tr",{},l("td",{},c.unidade),l("td",{},da[Re(c)]),l("td",{},Io(c.recebido)),l("td",{},c.remetido??c.enviouEm?Io(c.remetido??c.enviouEm):""),l("td",{},Vo(c.duracaoMs)),l("td",{},String(c.documentos.length)))))),i=l("table",{class:"spro-g-tabela"},l("thead",{},l("tr",{},...["Unidade","Dias","% do total","Passagens"].map(c=>l("th",{},c)))),l("tbody",{},...a.map(c=>l("tr",{},l("td",{},ua(c)),l("td",{},ue(c.dias)),l("td",{},`${ue(c.percentual)}%`),l("td",{},String(c.passagens)))))),s=ma(o.passagens,e,{agora:o.agora,larguraAlvo:1e3});return l("div",{class:Mp,"aria-hidden":"true"},l("h1",{},`Hist\xF3rico de tramita\xE7\xE3o - processo ${o.protocolo}`),l("p",{class:"spro-g-impressao-sub"},`${r.passagens} passagem(ns) por ${r.unidades} unidade(s); tempo corrido: ${Vo(r.corridoMs)} (${ue(ca(r.corridoMs))} dias).${o.coletadoEm?` Hist\xF3rico coletado em ${Io(o.coletadoEm)}.`:""}`),l("div",{class:"spro-g-impressao-grafico"},s),l("h2",{},"Passagens"),n,l("h2",{},"Tempo por unidade"),i)}function ds(o,e,r="mes"){let a=o.defaultView??window,t=Cp(e,r);o.body.append(t),o.documentElement.setAttribute("data-spro-imprimindo","1");let n=()=>{t.remove(),o.documentElement.removeAttribute("data-spro-imprimindo"),a.removeEventListener("afterprint",n)};a.addEventListener("afterprint",n);try{a.print()}finally{a.setTimeout(n,3e4)}}var fa=o=>o<6e4?"agora h\xE1 pouco":`h\xE1 ${Vo(o)}`,ps=(o,e,r)=>({andamentos:o,coletadoEm:e,passagens:_i(o,r)}),Lp=o=>!!o&&typeof o=="object"&&o.codigo==="CANCELADO";function us(o){let{ctx:e}=o,r=e.sigiloso?{tipo:"sigiloso"}:{tipo:"coletando",feito:0,total:0,cancelando:!1},a=o.aba??"gantt",t=o.escala??null,n=null,i=!1,s=null,c=`spro-g-visao-${Math.floor(Math.random()*1e6)}`,d=l("div",{class:"spro-g-visao"}),p=()=>{if(r.tipo==="pronto")return r.dados;if(r.tipo==="coletando"||r.tipo==="erro"||r.tipo==="cancelado")return r.anterior};async function m(D){if(i||e.sigiloso)return;let q=p();n?.abort();let M=new AbortController;n=M,r={tipo:"coletando",feito:0,total:0,cancelando:!1,...q?{anterior:q}:{}},X();try{let T=await Ne(e,{sinal:M.signal,forcar:D,aoProgresso:(v,w)=>{i||n!==M||r.tipo!=="coletando"||(r={...r,feito:v,total:w},Q())}});if(i||n!==M)return;r={tipo:"pronto",dados:ps(T.andamentos,T.coletadoEm,e.agora())}}catch(T){if(i||n!==M)return;T instanceof ve?r={tipo:"sigiloso"}:Lp(T)||M.signal.aborted?r={tipo:"cancelado",...q?{anterior:q}:{}}:r={tipo:"erro",mensagem:To(T),...q?{anterior:q}:{}}}finally{n===M&&(n=null)}X()}function u(){r.tipo!=="coletando"||!n||(r={...r,cancelando:!0},X(),n.abort())}let f=l("button",{type:"button",role:"tab",id:`${c}-aba-gantt`,"aria-controls":`${c}-painel`},"Gantt"),h=l("button",{type:"button",role:"tab",id:`${c}-aba-tempo`,"aria-controls":`${c}-painel`},"Tempo por unidade"),b=l("div",{class:"spro-segmentado spro-g-abas",role:"tablist","aria-label":"Vis\xF5es do hist\xF3rico"},f,h),g=l("span",{class:"spro-g-situacao",role:"status","aria-live":"polite"}),E=l("div",{class:"spro-g-progresso"}),x=l("div",{class:"spro-g-aviso",role:"status"}),C=l("div",{class:"spro-g-painel",role:"tabpanel",id:`${c}-painel`}),O=l("button",{type:"button",class:"spro-botao"},W("atualizar",15),"Atualizar"),S=l("button",{type:"button",class:"spro-botao"},W("planilha",15),"Exportar CSV"),I=l("button",{type:"button",class:"spro-botao"},W("imprimir",15),"Imprimir"),$=l("div",{class:"spro-g-rodape"},l("span",{class:"spro-g-frescor"}),O,S,I);d.append(l("div",{class:"spro-g-topo"},b,g),E,x,C,$);let Z=(D,q=!1)=>{a=D,X(),q&&(D==="gantt"?f:h).focus()};f.addEventListener("click",()=>Z("gantt")),h.addEventListener("click",()=>Z("tempo")),b.addEventListener("keydown",D=>{let q=D.key;(q==="ArrowRight"||q==="ArrowLeft"||q==="Home"||q==="End")&&(D.preventDefault(),Z(q==="Home"?"gantt":q==="End"||a==="gantt"?"tempo":"gantt",!0))}),O.addEventListener("click",()=>void m(!0)),S.addEventListener("click",()=>{let D=p();D?.passagens.length&&(ls(e.topo,cs(e.protocolo),ss(D.passagens)),po(e,"CSV do hist\xF3rico gerado.",2500))}),I.addEventListener("click",()=>{let D=p();D?.passagens.length&&ds(e.topo,{protocolo:e.protocolo,passagens:D.passagens,agora:ge(e.agora()),coletadoEm:ge(new Date(D.coletadoEm))})});function Q(){if(r.tipo!=="coletando")return;let{feito:D,total:q,cancelando:M}=r,T=M?"Cancelando a coleta\u2026":q>0?`Coletando o hist\xF3rico: p\xE1gina ${D} de ${q}`:"Coletando o hist\xF3rico\u2026",v=E.querySelector(".spro-g-prog-barra"),w=E.querySelector(".spro-g-prog-texto");if(w&&(w.textContent=T),v){let N=q>0?Math.round(D/q*100):0;v.setAttribute("aria-valuenow",String(N));let U=v.firstElementChild;U&&(U.style.width=q>0?`${N}%`:""),v.classList.toggle("indeterminado",q<=0)}}function Y(){if(r.tipo!=="coletando"){E.hidden=!0,E.replaceChildren();return}E.hidden=!1;let D=l("button",{type:"button",class:"spro-botao pequeno",...r.cancelando?{disabled:!0}:{}},W("cancelar",14),"Cancelar coleta");D.addEventListener("click",u),E.replaceChildren(l("div",{class:"spro-g-prog-texto","aria-live":"polite"}),l("div",{class:"spro-g-prog-barra",role:"progressbar","aria-label":"Andamento da coleta do hist\xF3rico","aria-valuemin":"0","aria-valuemax":"100"},l("span",{})),D),Q()}function A(){let D=r,q=(v,w)=>{let N=l("button",{type:"button",class:"spro-botao pequeno"},v);return N.addEventListener("click",w),N};x.className="spro-g-aviso",x.replaceChildren(),x.hidden=!0;let M=(v,w,...N)=>{x.hidden=!1,x.className=`spro-g-aviso ${v}`,x.replaceChildren(W("alerta",15),l("span",{class:"spro-g-aviso-texto"},w),...N)},T=e.agora().getTime();D.tipo==="sigiloso"?M("sigiloso","Processo sigiloso: o hist\xF3rico completo n\xE3o \xE9 coletado nem guardado pelo SEI Pro."):D.tipo==="erro"?M("erro",`N\xE3o foi poss\xEDvel coletar o hist\xF3rico. ${D.mensagem}`,q("Tentar de novo",()=>void m(!1))):D.tipo==="cancelado"?M("cancelado","Coleta cancelada.",q("Coletar de novo",()=>void m(!1))):D.tipo==="coletando"&&D.anterior&&!D.cancelando?M("desatualizado",`Mostrando o hist\xF3rico coletado ${fa(T-D.anterior.coletadoEm)} enquanto ele \xE9 atualizado.`):D.tipo==="pronto"&&T-D.dados.coletadoEm>=18e5&&M("desatualizado",`Este hist\xF3rico foi coletado ${fa(T-D.dados.coletadoEm)}.`,q("Atualizar agora",()=>void m(!0))),(D.tipo==="erro"||D.tipo==="cancelado")&&D.anterior&&M(D.tipo==="erro"?"erro":"cancelado",`${D.tipo==="erro"?`N\xE3o foi poss\xEDvel atualizar o hist\xF3rico. ${D.mensagem}`:"Atualiza\xE7\xE3o cancelada."} Mostrando o que foi coletado ${fa(T-D.anterior.coletadoEm)} (desatualizado).`,q("Tentar de novo",()=>void m(!1)))}function z(){s?.(),s=null,C.replaceChildren();let D=p();if(r.tipo==="sigiloso"){C.append(l("p",{class:"spro-g-vazio"},"Nenhum dado de tramita\xE7\xE3o \xE9 lido de processo sigiloso."));return}if(!D){C.append(l("p",{class:"spro-g-vazio"},r.tipo==="coletando"?"Coletando o hist\xF3rico do processo. Isto pode levar alguns segundos em processos grandes.":"O hist\xF3rico ainda n\xE3o foi coletado."));return}if(!D.passagens.length){C.append(l("p",{class:"spro-g-vazio"},"Este processo n\xE3o tem tramita\xE7\xE3o registrada no hist\xF3rico."));return}C.setAttribute("aria-labelledby",`${c}-aba-${a}`),C.append(a==="gantt"?R(D):B(D))}function R(D){let q=ge(e.agora());t??=Xi(D.passagens,980);let M=t,T=l("div",{class:"spro-g-quadro"}),v=es(T,`${c}-dica`),w=l("div",{class:"spro-g-rolagem",tabindex:"0","aria-label":"Linha do tempo. Role para os lados e para baixo."}),N=ma(D.passagens,M,{agora:q,dica:v,aoAbrirDocumento:(F,j)=>o.abrirDocumento(F,j)});w.append(N),T.prepend(w),s=ns(N,w),w.addEventListener("scroll",()=>v.ocultar());let U=l("div",{class:"spro-segmentado",role:"group","aria-label":"Escala de tempo"});for(let F of ia){let j=l("button",{type:"button","aria-pressed":String(F.id===M),"data-escala":F.id},F.rotulo);j.addEventListener("click",()=>{if(t===F.id)return;let co=w.scrollWidth>0?w.scrollLeft/w.scrollWidth:0;t=F.id,X();let ro=C.querySelector(".spro-g-rolagem");ro&&(ro.scrollLeft=co*ro.scrollWidth)}),U.append(j)}let y=l("button",{type:"button",class:"spro-botao pequeno"},"Ir para o mais recente");y.addEventListener("click",()=>{w.scrollLeft=w.scrollWidth});let k=l("ul",{class:"spro-g-legenda","aria-label":"Legenda"},...[["concluida","Passagem conclu\xEDda"],["em-curso","Em curso"],["pendente","Aguardando recebimento"],["mantido-aberto","Remetido, mantido aberto"]].map(([F,j])=>l("li",{},l("span",{class:`spro-g-amostra ${F}`,"aria-hidden":"true"}),j)),l("li",{},l("span",{class:"spro-g-amostra losango","aria-hidden":"true"}),"Documento gerado"));return l("div",{class:"spro-g-gantt"},l("div",{class:"spro-g-ferramentas"},U,y,k),T)}function B(D){let q=pa(D.passagens),M=vr(D.passagens),T=Math.max(1,...q.map(v=>v.percentual));return l("div",{class:"spro-g-tempo"},l("p",{class:"spro-g-resumo"},`${M.passagens} passagem(ns) por ${M.unidades} unidade(s). Tempo corrido do processo: ${Vo(M.corridoMs)}.`),l("table",{class:"spro-g-tabela"},l("caption",{class:"spro-g-legenda-tabela"},"Tempo que o processo ficou em cada unidade, do maior para o menor"),l("thead",{},l("tr",{},l("th",{scope:"col"},"Unidade"),l("th",{scope:"col"},"Dias"),l("th",{scope:"col"},"% do total"),l("th",{scope:"col"},"Passagens"),l("th",{scope:"col","aria-hidden":"true"},""))),l("tbody",{},...q.map(v=>{let w=l("span",{class:`spro-g-barra-pct${v.emCurso?" em-curso":""}`});return w.style.width=`${Math.max(1,Math.round(v.percentual/T*100))}%`,l("tr",{},l("th",{scope:"row"},ua(v),v.emCurso?l("span",{class:"spro-g-selo-curso"},"em curso"):null),l("td",{class:"num"},ue(v.dias)),l("td",{class:"num"},`${ue(v.percentual)}%`),l("td",{class:"num"},String(v.passagens)),l("td",{class:"barra","aria-hidden":"true"},w))}))),l("p",{class:"spro-g-nota"},"Passagem em curso conta at\xE9 agora. Passagens simult\xE2neas (remessa para v\xE1rias unidades) contam cada uma na sua unidade; o percentual \xE9 sobre a soma do tempo de todas as passagens."))}function J(){let D=p(),q=r.tipo==="coletando",M=!D?.passagens.length;O.disabled=q||r.tipo==="sigiloso",S.disabled=M,I.disabled=M;let T=$.querySelector(".spro-g-frescor");T&&(T.textContent=D?`Coletado em ${Io(ge(new Date(D.coletadoEm)))} (${fa(e.agora().getTime()-D.coletadoEm)})`:"")}function X(){f.setAttribute("aria-selected",String(a==="gantt")),h.setAttribute("aria-selected",String(a==="tempo")),f.setAttribute("tabindex",a==="gantt"?"0":"-1"),h.setAttribute("tabindex",a==="tempo"?"0":"-1");let D=p();g.textContent=D?.passagens.length?`${D.passagens.length} passagem(ns)`:"",Y(),A(),z(),J()}X();let V=setInterval(()=>{i||J()},3e4);V.unref?.();let P=(async()=>{if(e.sigiloso)return;let D=await de(e);i||(D&&!D.vale&&(r={tipo:"coletando",feito:0,total:0,cancelando:!1,anterior:ps(D.historico.andamentos,D.historico.coletadoEm,e.agora())},X()),await m(!1))})();return{el:d,estado:()=>r,destruir(){i=!0,clearInterval(V),n?.abort(),s?.()},pronta:P}}function Tp(o,e){let r=t=>t.find(n=>e.idDocumento&&n.id===e.idDocumento||e.nrSei&&n.numero===e.nrSei)??null,a=r(o.arv.documentos);return a||(o.documentos.lerDoIframe(o.doc),r(o.documentos.todos()))}function ms(o,e){let r=e.nrSei??e.titulo,a=Tp(o,e);if(!a)return po(o,`O documento ${r} n\xE3o est\xE1 na \xE1rvore (foi exclu\xEDdo ou est\xE1 numa pasta fechada). Abra a pasta e tente de novo.`,6e3),!1;if(!a.src)return po(o,`O documento ${r} n\xE3o tem conte\xFAdo para visualizar${a.cancelado?" (est\xE1 cancelado)":""}.`,5e3),!1;let t=l("iframe",{class:"spro-g-documento",src:a.src,"aria-label":`Conte\xFAdo do documento ${a.numero}`});return to(o,{titulo:`${a.titulo} (${a.numero})`,icone:"documento",largura:960,conteudo:[t]}).el.classList.add("spro-g-dialogo-doc"),!0}var fs="spro-g-dialogo";function gs(o,e={}){let r=o.topo.querySelector(`dialog.${fs}`);if(r)return r.querySelector("[role=tab][aria-selected=true]")?.focus(),null;let a=us({ctx:o,abrirDocumento:n=>void ms(o,n),...e}),t=to(o,{titulo:`Hist\xF3rico de tramita\xE7\xE3o - ${o.protocolo}`,icone:"gantt",largura:1180,conteudo:[a.el],aoFechar:()=>a.destruir()});return t.el.classList.add(fs),{...a,fechar:t.fechar}}function vs(o,e){let r=()=>{e().then(a=>{if(!a){po({topo:o},"N\xE3o foi poss\xEDvel abrir o hist\xF3rico: a \xE1rvore do processo n\xE3o chegou.",5e3);return}gs(a)}).catch(a=>console.warn("[SEI Pro] Gantt do processo:",a))};return o.addEventListener(Br,r),()=>o.removeEventListener(Br,r)}async function Ot(o,e){if(o.chaves){let a=(await o.chaves()).filter(t=>t.startsWith(e));return a.length?o.obter(a):{}}let r=await o.obter(null);return Object.fromEntries(Object.entries(r).filter(([a])=>a.startsWith(e)))}var bs=0,xs=o=>!!o&&typeof o=="object"&&typeof o.em=="number"&&!!o.fatias&&typeof o.fatias=="object",xr=class{constructor(e,r,a){this.area=e;this.escopo=r;this.id=a}get chave(){return xt(this.escopo,this.id)}async ler(){try{let e=(await this.area.obter(this.chave))[this.chave];return xs(e)?e:null}catch{return null}}async gravar(e){if(!At(this.escopo))return!1;try{if(JSON.stringify(e).length>65536)return!1;await this.area.gravar({[this.chave]:e})}catch{return!1}return bs+=1,await qp(this.area,bs%25===0),!0}};async function qp(o,e=!1){try{if(o.chaves&&!e&&(await o.chaves()).filter(s=>s.startsWith(Xr)).length<=200)return 0;let r=await Ot(o,Xr),a=Object.entries(r).filter(([,i])=>xs(i)).map(([i,s])=>({k:i,em:s.em,bytes:JSON.stringify(s).length})).sort((i,s)=>s.em-i.em),t=[],n=0;a.forEach((i,s)=>{n+=i.bytes,(s>=200||n>2097152)&&t.push(i.k)});for(let i of Object.keys(r))a.some(s=>s.k===i)||t.push(i);return t.length&&await o.remover(t),t.length}catch{return 0}}var As=o=>!!o&&typeof o=="object"&&typeof o.coletadoEm=="number"&&typeof o.hash=="string"&&typeof o.total=="number"&&Array.isArray(o.andamentos),Ar=class{constructor(e,r,a,t=Date.now){this.area=e;this.escopo=r;this.id=a;this.agora=t}get chave(){return yt(this.escopo,this.id)}async ler(){try{let e=(await this.area.obter(this.chave))[this.chave];return As(e)?e:null}catch{return null}}async gravar(e){if(!At(this.escopo))return!1;try{if(JSON.stringify(e).length>921600)return!1;await this.area.gravar({[this.chave]:e})}catch{return!1}return await Hp(this.area,this.agora()),!0}};async function Hp(o,e){try{let r=await Ot(o,Et),a=Object.entries(r).filter(([,n])=>As(n)).map(([n,i])=>({k:n,em:i.coletadoEm})).sort((n,i)=>i.em-n.em),t=new Set;a.forEach((n,i)=>{(i>=12||e-n.em>864e5)&&t.add(n.k)});for(let n of Object.keys(r))a.some(i=>i.k===n)||t.add(n);return t.size&&await o.remover([...t]),t.size}catch{return 0}}var Fp=o=>o instanceof Error?o.message:typeof o=="string"?o:"Falha ao carregar.",$e=class{sigiloso;agora;esperar;repo;repoHistorico;historico;fatias=new Map;ouvintes=new Set;emAndamento=new Map;cache=null;espelho={em:0,fatias:{}};fila=Promise.resolve();gravando=Promise.resolve();constructor(e,r,a,t={}){this.agora=t.agora??Date.now,this.repo=new xr(e,r,a),this.repoHistorico=new Ar(e,r,a,this.agora),this.esperar=t.esperar??(n=>new Promise(i=>setTimeout(i,n))),this.sigiloso=t.sigiloso??!1}ler(e){return this.fatias.get(e)??{estado:"carregando",em:0}}renotificar(e){for(let r of[...this.ouvintes])try{r(e)}catch{}}async lerGuardada(e){let r=this.ler(e).dado;return r!==void 0||this.sigiloso?r:(await this.carregarCache())?.fatias[e]?.dado}definir(e,r){if(this.fatias.set(e,r),this.renotificar(e),r.estado==="pronto"&&r.dado!==void 0){let a=r.dado;this.gravando=this.gravando.then(()=>this.guardar(e,a,r.em)).catch(()=>{})}}aoMudar(e){return this.ouvintes.add(e),()=>this.ouvintes.delete(e)}carregar(e,r,a={}){let t=this.emAndamento.get(e);if(t)return t;let n=this.executar(e,r,Math.max(1,a.tentativas??2)).then(()=>this.gravando).finally(()=>this.emAndamento.delete(e));return this.emAndamento.set(e,n),n}enfileirar(e){let r=this.fila.then(e,e);return this.fila=r.catch(()=>{}),r}async executar(e,r,a){let t=this.ler(e),n={dado:t.dado,em:t.em};if(n.dado===void 0&&!this.sigiloso){let s=(await this.carregarCache())?.fatias[e];s&&(n={dado:s.dado,em:s.em})}n.dado!==void 0?this.definir(e,{estado:"desatualizado",dado:n.dado,em:n.em}):this.definir(e,{estado:"carregando",em:this.agora()});let i;for(let s=0;s<a;s++){s>0&&await this.esperar(400*s);try{let c=await r();this.definir(e,{estado:"pronto",dado:c,em:this.agora()});return}catch(c){i=c}}this.definir(e,{estado:"erro",dado:n.dado,erro:Fp(i),em:this.agora()})}async lerHistorico(){return this.sigiloso?null:(this.historico===void 0&&(this.historico=await this.repoHistorico.ler()),this.historico)}async guardarHistorico(e){this.sigiloso||(this.historico=e,await this.repoHistorico.gravar(e))}carregarCache(){return this.cache??=this.repo.ler().then(e=>(e&&(this.espelho=e),e)),this.cache}async guardar(e,r,a){this.sigiloso||(await this.carregarCache(),!this.sigiloso&&(this.espelho={em:a,fatias:{...this.espelho.fatias,[e]:{dado:r,em:a}}},await this.repo.gravar(this.espelho)))}};var Lt=["responsaveis","bloco_interno","marcador","acompanhamento_especial","descricao","tipo_procedimento","nivel_acesso","interessados","assuntos","observacoes"],Up={anotacoes:"Anota\xE7\xF5es",responsaveis:"Atribui\xE7\xE3o",bloco_interno:"Bloco Interno",marcador:"Marcador",acompanhamento_especial:"Acompanhamento Especial",tipo_procedimento:"Tipo de Procedimento",nivel_acesso:"N\xEDvel de Acesso",interessados:"Interessados",assuntos:"Assuntos",observacoes:"Observa\xE7\xF5es"},Tt=["Anota\xE7\xF5es","Marcador","Acompanhamento Especial","Tipo de Procedimento","Assuntos","Interessados","Atribui\xE7\xE3o","N\xEDvel de Acesso","Observa\xE7\xF5es"];function Er(o){let e=new Set(o?.length?o:Tt),r=new Set(["descricao"]);for(let[a,t]of Object.entries(Up))e.has(t)&&r.add(a);return r}var Es=new Set(["descricao","interessados","assuntos","observacoes","bloco_interno"]),kt={anotacoes:["anotacao"],responsaveis:["atribuicao"],bloco_interno:["blocoInterno"],marcador:["marcador"],acompanhamento_especial:["acompanhamento"],descricao:["dadosProcesso"],tipo_procedimento:["dadosProcesso"],nivel_acesso:["dadosProcesso"],interessados:["dadosProcesso"],assuntos:["dadosProcesso"],observacoes:["dadosProcesso"]};var Nt={nota:["M3.5 2h17A1.5 1.5 0 0 1 22 3.5V14l-8 8H3.5A1.5 1.5 0 0 1 2 20.5v-17A1.5 1.5 0 0 1 3.5 2z","M22 13.4H13.4V22H14l8-8z","M21 15h-6v6z"],usuarioGravata:["M12 1.6a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2z","M7.4 12.2C4.7 13.1 3 15.4 3 18.4v2.1c0 .8.7 1.5 1.5 1.5h15c.8 0 1.5-.7 1.5-1.5v-2.1c0-3-1.7-5.3-4.4-6.2L12 17.6z","M11 13.3h2l.7 1.7-1.3 6.2-.4.4-.4-.4-1.3-6.2z"],etiquetas:["M2 3.7C2 2.8 2.8 2 3.7 2h6.1c.5 0 .9.2 1.3.5l9.4 9.4c.7.7.7 1.8 0 2.5l-5.6 5.6c-.7.7-1.8.7-2.5 0L2.5 10.6C2.2 10.2 2 9.8 2 9.3z","M7.1 5.2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8z","M13.6 2h2.2c.5 0 .9.2 1.3.5l5.1 5.1c.7.7.7 1.8 0 2.5l-5.3 5.3-1.6-1.6 4.7-4.7c.3-.3.3-.8 0-1.1z"],tag:["M3 4.5A1.5 1.5 0 0 1 4.5 3h6.6c.4 0 .8.2 1.1.4l8.4 8.4c.6.6.6 1.5 0 2.1l-6.6 6.6c-.6.6-1.5.6-2.1 0L3.4 12.1c-.3-.3-.4-.7-.4-1.1z","M7.8 6.1a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4z"],olho:["M12 4.2C6.6 4.2 2.4 8 .9 12c1.5 4 5.7 7.8 11.1 7.8s9.6-3.8 11.1-7.8C21.6 8 17.4 4.2 12 4.2z","M12 6.9a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2z","M12 9.6a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8z"],livro:["M6 2h13.5c.8 0 1.5.7 1.5 1.5V17c0 .6-.3 1.1-.8 1.3v2.4c.5.2.8.7.8 1.3 0 .8-.7 1.5-1.5 1.5H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z","M8 5.8h9v2.6H8z","M6 18.3h12.7V20.6H6A1.15 1.15 0 0 1 6 18.3z"],favorito:["M5.5 2h13c.8 0 1.5.7 1.5 1.5V22.3l-8-5.6-8 5.6V3.5C4 2.7 4.7 2 5.5 2z"],usuarios:["M9 3.4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z","M2 20.4c0-3.8 2.8-6.4 7-6.4s7 2.6 7 6.4v.2c0 .8-.6 1.4-1.4 1.4H3.4C2.6 22 2 21.4 2 20.6z","M17.2 4.6a3.3 3.3 0 1 1 0 6.6c-.4 0-.8-.1-1.2-.2a5.6 5.6 0 0 0 0-5.6c.4-.5.7-.8 1.2-.8z","M17.6 13.2c2.4.5 4.4 2.4 4.4 5.4v2c0 .8-.6 1.4-1.4 1.4h-2.7c.3-.4.5-.9.5-1.4v-.2c0-2.4-.8-4.4-2.1-5.8.4-.5.8-1 1.3-1.4z"],balaoPontos:["M12 2.4c-5.8 0-10.5 3.8-10.5 8.6 0 2.2 1 4.2 2.8 5.7-.2 1.5-.8 2.8-1.7 3.9-.3.3 0 .8.4.8 2.2 0 4.1-.9 5.4-1.8.9.2 1.7.3 2.6.3 5.8 0 10.5-3.9 10.5-8.9S17.8 2.4 12 2.4z","M7.4 9.7a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z","M12 9.7a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z","M16.6 9.7a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"],balao:["M4 2.5h16A2.5 2.5 0 0 1 22.5 5v10.5a2.5 2.5 0 0 1-2.5 2.5h-6.2l-5.1 4v-4H4a2.5 2.5 0 0 1-2.5-2.5V5A2.5 2.5 0 0 1 4 2.5z"],caixa:["M5.4 3h13.2c.6 0 1.2.4 1.4 1l2 7.2V19c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2v-7.8l2-7.2c.2-.6.8-1 1.4-1z","M5.4 6.2 4.2 11.2H8.8l1 2.6h4.4l1-2.6h4.6L18.6 6.2z"],globo:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M7.6 4.8 11 4.2l1.3 2.4-1.8 1.9.5 2.4-3 1-2.4-1.4-.1-2.9z","M12.8 13.6l2.8-.7 2.6 2.2-1 4-2.6 2.8-1.4-1.4.7-3.7z"],cadeado:["M5 10h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 22H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 10z","M7.5 10V7a4.5 4.5 0 0 1 9 0v3h-2.4V7a2.1 2.1 0 0 0-4.2 0v3z","M12 13.7a1.7 1.7 0 0 1 .8 3.2l.4 2.6h-2.4l.4-2.6a1.7 1.7 0 0 1 .8-3.2z"],semUsuario:["M12 1.6a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2z","M7.4 12.2C4.7 13.1 3 15.4 3 18.4v2.1c0 .8.7 1.5 1.5 1.5h15c.8 0 1.5-.7 1.5-1.5v-2.1c0-3-1.7-5.3-4.4-6.2-1.2 1.2-2.8 1.8-4.6 1.8s-3.4-.6-4.6-1.8z","M2.6 4.4 4 3l17.5 17.5-1.4 1.4z"],lapis:["M3 17.3V21h3.7L18.6 9.1l-3.7-3.7z","M21.5 6.2a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.7 3.7z"],lixeira:["M6 21c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V8H6z","M19 4h-3.5l-1-1h-5l-1 1H5v2h14z"],mais:["M10.5 3h3v7.5H21v3h-7.5V21h-3v-7.5H3v-3h7.5z"],alerta:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M10.6 6.5h2.8v7.3h-2.8z","M10.6 15.6h2.8v2.8h-2.8z"],chevron:["M3.5 8.2 5.4 6.3 12 12.9l6.6-6.6 1.9 1.9L12 16.7z"],disquete:["M17 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7z","M12 12.6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z","M5.5 5h8v4h-8z"],checkQuadro:["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z","M10.4 16.9 6.2 12.7l1.4-1.4 2.8 2.8 6-6 1.4 1.4z"],calendarioMais:["M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2z","M11 10.5h2v2.5h2.5v2H13v2.5h-2V15H8.5v-2H11z"],fechar:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M8.2 9.6 9.6 8.2 12 10.6l2.4-2.4 1.4 1.4-2.4 2.4 2.4 2.4-1.4 1.4-2.4-2.4-2.4 2.4-1.4-1.4 2.4-2.4z"],lupa:["M10.5 2a8.5 8.5 0 0 1 6.7 13.7l5.4 5.4-2.1 2.1-5.4-5.4A8.5 8.5 0 1 1 10.5 2z","M10.5 5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z"],cima:["M12 3.5 4.5 11h5v9.5h5V11h5z"],baixo:["M12 20.5 4.5 13h5V3.5h5V13h5z"]};function bo(o,e=16,r=document){let a="http://www.w3.org/2000/svg",t=r.createElementNS(a,"svg"),n={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"currentColor",stroke:"none","aria-hidden":"true",focusable:"false",class:"spro-glifo spro-icone"};for(let[s,c]of Object.entries(n))t.setAttribute(s,c);let i=r.createElementNS(a,"path");return i.setAttribute("d",Nt[o].join("")),i.setAttribute("fill-rule","evenodd"),t.append(i),t}function qe(o){return l("button",{type:"button",class:`spro-p-acao${o.perigo?" perigo":""}${o.ativa?" ativa":""}`,"aria-label":o.rotulo,"aria-pressed":o.ativa===void 0?void 0:String(o.ativa),onclick:e=>{e.preventDefault(),e.stopPropagation(),o.aoClicar()}},bo(o.icone,16))}function Gp(o,e){let r=o.ownerDocument,a=e.map(t=>typeof t=="string"?r.createTextNode(t):t);for(a.forEach((t,n)=>{let i=o.childNodes[n];i!==t&&(i&&i.nodeType===3&&t.nodeType===3&&i.textContent===t.textContent||o.insertBefore(t,i??null))});o.childNodes.length>a.length;)o.lastChild?.remove()}function ys(o){let e=l("div",{class:"spro-p-acoes"}),r=l("div",{class:"spro-p-corpo",id:`spro-p-corpo-${o.tipo}`,role:"region","aria-label":o.titulo}),a=bo("chevron",16),t=l("button",{type:"button",class:"spro-p-alternar","aria-controls":r.id,"aria-label":`Recolher ou expandir ${o.titulo}`},a),n=l("span",{class:"spro-p-icone","aria-hidden":"true"},bo(o.icone,16)),i=l("section",{class:"spro-p-painel","data-spro-painel":o.tipo,"data-estado":"carregando"},l("header",{},l("div",{class:"spro-p-titulo"},n,l("h3",{},o.titulo)),e,t),r),s=d=>{i.toggleAttribute("data-recolhido",!d),t.setAttribute("aria-expanded",String(d)),r.hidden=!d};s(o.aberto),t.addEventListener("click",()=>{let d=i.hasAttribute("data-recolhido");s(d),o.aoAlternar(d)});let c=o.icone;return{el:i,definirAberto:s,atualizar(d,p){i.setAttribute("data-estado",d),p.icone&&p.icone!==c&&(c=p.icone,n.replaceChildren(bo(p.icone,16))),e.replaceChildren(...(p.acoes??[]).map(qe)),Gp(r,p.corpo.filter(m=>m!=null&&m!==!1))}}}var jp="configViewFlashPanelArvorePro",ga="optionsPro";function va(o,e){try{let r=o.getItem(e);return r?JSON.parse(r):null}catch{return null}}function yr(o){let e=va(o,jp);if(!Array.isArray(e)||!e.length)return null;let r=e.map(a=>Array.isArray(a)?a[0]:a).filter(a=>typeof a=="string");return r.length?r:null}function He(o){let e=va(o,ga);return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}function Be(o,e){let r=He(o)[e];if(r!=null)return r;let a=va(o,e);if(a!==null)return a;try{let t=o.getItem(e);return t==="enabled"||t==="disabled"?t:void 0}catch{return}}function Ds(o,e,r){let a=He(o);a[e]=r,o.setItem(ga,JSON.stringify(a));try{o.removeItem?.(e)}catch{}}function xe(o){return Be(o,"optionsFlashMenu_panelinfo")!=="disabled"}function ws(o,e){return He(o)[`panelDadosArvorePro_${e}`]!=="hide"}function Ss(o,e,r){try{let a=He(o);a[`panelDadosArvorePro_${e}`]=r?"visible":"hide",o.setItem(ga,JSON.stringify(a))}catch{}}function Ve(o,e){let r=va(o,e);if(!Array.isArray(r)||!r.length)return null;let a=r.map(t=>Array.isArray(t)?t[0]:t).filter(t=>typeof t=="string");return a.length?a:null}function Pr(o,e){return Be(o,`optionsFlashMenu_${e}`)!=="disabled"}var Ps=o=>o===!0||o==="true";function Is(o){let e=He(o);return{tramitadoNaUnidade:Ps(e.panelDadosArvoreInteressados_tramiteUnidade),mesmaNatureza:Ps(e.panelDadosArvoreInteressados_mesmaNatureza)}}function Ms(o,e){try{let r=He(o);r.panelDadosArvoreInteressados_tramiteUnidade=e.tramitadoNaUnidade,r.panelDadosArvoreInteressados_mesmaNatureza=e.mesmaNatureza,o.setItem(ga,JSON.stringify(r))}catch{}}var Wp=/[\u0300-\u036f]/g,ba=o=>o.normalize("NFD").replace(Wp,"");var Dr=o=>String(o).padStart(2,"0"),ha=/(\d{1,2})\/(\d{1,2})\/(\d{4})/,Cs=/(\d{1,2}):(\d{2})/;function wr(o){let e=(o??"").replace(/\\r\\n/g,`
`).replace(/\r\n?/g,`
`).trim(),r=ba(e),a=r.length===e.length?r:e,t=ha.exec(a);if(!t)return{prazo:null,texto:e};let n=Cs.exec(a.slice(t.index+t[0].length))??Cs.exec(a),i=/(^|\s)ate\s+\d{1,2}\/\d{1,2}\/\d{4}/i.test(a),s=`${t[3]}-${Dr(Number(t[2]))}-${Dr(Number(t[1]))}`,c=n?`${Dr(Number(n[1]))}:${n[2]}`:"23:59",d=/(?:ate\s+)?\d{1,2}\/\d{1,2}\/\d{4}(?:\s+\d{1,2}:\d{2})?/i.exec(a),p=d?`${e.slice(0,d.index)} ${e.slice(d.index+d[0].length)}`.replace(/[ \t]{2,}/g," ").trim():e;return{prazo:{data:s,hora:c,vencimento:i},texto:p}}function Ls(o){let e=o.texto.trim();if(!o.prazo)return e;let[r,a,t]=o.prazo.data.split("-"),n=`${o.prazo.vencimento?"Ate ":""}${t}/${a}/${r} ${o.prazo.hora||"23:59"}`;return e?`${n}
${e}`:n}var Zp=864e5;function Fe(o,e){let[r,a,t]=o.data.split("-").map(Number),[n,i]=o.hora.split(":").map(Number),s=new Date(r??1970,(a??1)-1,t??1,n??23,i??59),c=new Date(e.getFullYear(),e.getMonth(),e.getDate()),d=new Date(s.getFullYear(),s.getMonth(),s.getDate()),p=Math.round((d.getTime()-c.getTime())/Zp);return p===0?{rotulo:s.getTime()<e.getTime()&&o.vencimento?"venceu hoje":"hoje",nivel:s.getTime()<e.getTime()&&o.vencimento?"vencido":"atencao"}:p>0?{rotulo:p===1?"amanh\xE3":`em ${p} dias`,nivel:p<=2?"atencao":"ok"}:{rotulo:p===-1?"ontem":`h\xE1 ${-p} dias`,nivel:o.vencimento?"vencido":"atencao"}}function xa(o){let[e,r,a]=o.data.split("-");return`${a}/${r}/${e}`}function Ts(o){let e=/infraArvoreAcao\("CONTROLEPRAZO","[^"]*","[^"]*","(?:[^"\\]|\\.)*",(?:null|"(?:[^"\\]|\\.)*"),"((?:[^"\\]|\\.)*)"/.exec(o);if(!e?.[1])return null;let r=/(\d{2}\/\d{2}\/\d{4})\s*\(([^)]*)\)/.exec(e[1].replace(/\\n/g," "));if(!r?.[1]||r[2]===void 0)return null;let a=r[2].toLowerCase(),t=a.startsWith("atrasado")?"vencido":a.startsWith("conclu")?"concluido":"ok";return{data:r[1],estado:r[2],nivel:t}}var Ae=500,ks=/^\s*\[( |x|X)\]\s?/;function Aa(o){return o.replace(/\r\n?/g,`
`).split(`
`).map(e=>{let r=ks.exec(e);return r?{texto:e.slice(r[0].length),marca:r[1]===" "?"aberto":"feito"}:{texto:e,marca:null}})}function Ns(o){return o.map(e=>e.marca===null?e.texto:`${e.marca==="feito"?"[X]":"[ ]"} ${e.texto}`).join(`
`)}function _s(o,e){let r=Aa(o),a=r[e];return!a||a.marca===null?o:(a.marca=a.marca==="aberto"?"feito":"aberto",Ns(r))}function Rs(o,e,r){let a=Aa(o),t=a.slice(e,r+1),n=t.length>0&&t.every(i=>i.marca!==null);for(let i of t)i.marca=n?null:i.marca??"aberto";return Ns(a)}function Ea(o,e){let r=0,a=Math.min(Math.max(e,0),o.length);for(let t=0;t<a;t++)o[t]===`
`&&(r+=1);return r}function Ue(o,e){let r=0;for(let a=0;a<o.length;a++){if(r===e)return a;o[a]===`
`&&(r+=1)}return o.length}function zs(o,e,r,a){let t=o.replace(/\r\n?/g,`
`).split(`
`);if(e<0||r>=t.length||e>r||(a===-1?e===0:r===t.length-1))return null;let n=t.slice(e,r+1);if(a===-1){let s=t[e-1];return t.splice(e-1,n.length+1,...n,s),{texto:t.join(`
`),de:e-1,ate:r-1}}let i=t[r+1];return t.splice(e,n.length+1,i,...n),{texto:t.join(`
`),de:e+1,ate:r+1}}function $s(o,e){let r=Ue(o,Ea(o,e)),a=o.indexOf(`
`,r),t=a===-1?o.length:a,n=o.slice(r,t),i=ks.exec(n);if(!i||e<r+i[0].length)return null;if(n.slice(i[0].length).trim()===""&&e>=t)return{texto:`${o.slice(0,r)}${o.slice(t)}`,pos:r};let c=o.slice(0,e),d=o.slice(e);return{texto:`${c}
[ ] ${d.replace(/^[ \t]+/,"")}`,pos:c.length+5}}function Qp(o){let e=ha.exec(ba(o));return e?`${Dr(Number(e[1]))}/${Dr(Number(e[2]))}/${e[3]}`:null}function qs(o,e){let[r,a,t]=e.split("-"),n=`${t}/${a}/${r}`;return ha.test(o)?o.replace(ha,n):o.trim()?`${o.replace(/\s+$/,"")} ${n}`:n}function Sr(o){let e=Qp(o);if(!e)return null;let[r,a,t]=e.split("/");return`${t}-${a}-${r}`}function qo(o,e){return o.toLowerCase().includes(`(${e.toLowerCase()})`)}function Hs(o,e){return qo(o,e)?o.replace(new RegExp(`\\(${e}\\)`,"ig"),"").replace(/\s{2,}/g," ").trim():`${o} (${e})`.trim()}function Os(o){return o.replace(/\r\n?/g,`
`).split(`
`).filter(e=>e.trim().charAt(0)!=="#").map(e=>e.trim()).filter(Boolean).join(" ")}function Bs(o,e,r){return[{unidade:e,observacao:Os(o)},...r.map(t=>({unidade:t.unidade,observacao:Os(t.observacao)}))].filter(t=>t.observacao)}function Vs(o){let e=/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/.exec(o);return e?`${e[3]}/${e[2]}/${e[1]} ${e[4]}:${e[5]}`:""}function Fs(o){let e=/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/.exec(o);return e?`${e[3]}-${e[2]}-${e[1]}T${e[4]??"00"}:${e[5]??"00"}`:""}function Us(o,e){let r=o.trim();return e?`${r} ["Reabertura": "${e}"]`.trim().slice(0,500):r}function Gs(o,e){let r=/\s*\(atribu.do para [^)]*\)/i;return e===null?o.replace(r,""):r.test(o)?o.replace(r,` (atribu\xEDdo para ${e})`):o.replace(/(\.?)\s*$/,` (atribu\xEDdo para ${e})$1`)}function js(o){return o.includes("(")?o.split("(").map(e=>e.trim().replace(/\)\s*$/,"").replace(")","").trim()).filter(Boolean):[o.trim()]}function Yp(o=2){return l("div",{class:"spro-p-esqueleto","aria-busy":"true","aria-label":"Carregando"},...Array.from({length:o},(e,r)=>l("span",{class:"spro-p-barra",style:r===o-1&&o>1?"width:62%":void 0})))}function Ws(o,e){return l("div",{class:"spro-p-erro",role:"alert"},l("span",{class:"spro-p-erro-texto"},W("alerta",13),o||"N\xE3o foi poss\xEDvel carregar."),l("button",{type:"button",class:"spro-p-link",onclick:e},"Tentar de novo"))}function Ee(o,...e){return l("div",{class:"spro-p-vazio"},o,...e)}function Fo(o){return l("div",{class:"spro-p-nota"},o)}function Xo(o,e,r,a=2){if(o.dado===void 0)return o.estado==="erro"?[Ws(o.erro??"",e)]:[Yp(a)];let t=r(o.dado);return o.estado==="erro"?[...t,Ws(o.erro?`N\xE3o foi poss\xEDvel atualizar: ${o.erro}`:"N\xE3o foi poss\xEDvel atualizar.",e)]:t}var Xp={amarelo:"#fff200",amarelo_claro:"#dde134",amarelo_ouro:"#f7b431",azul:"#4285f4",azul_ceu:"#009df2",azul_marinho:"#002d9e",azul_riviera:"#205d8c",bege:"#f8d396",branco:"#ffffff",bronze:"#a56738",champagne:"#e0a076",ciano:"#00ffff",cinza:"#c0c0c0",cinza_escuro:"#527b79",laranja:"#ff5f00",lilas:"#c892d8",marrom:"#61280a",ouro:"#a7790b",prata:"#81979d",preto:"#000000",rosa:"#ff1cae",rosa_claro:"#ffa7dc",roxo:"#68339b",tijolo:"#c35107",verde:"#00ff00",verde_abacate:"#00a884",verde_agua:"#00c4ba",verde_amazonas:"#007725",verde_escuro:"#004225",verde_turquesa:"#00858a",vermelho:"#ff4545",vinho:"#633039"},Zs="#9aa3ac";function Kp(o){let e=/marcador_([a-z_]+)\.(?:svg|png)/i.exec(o??"");return e?.[1]?e[1].toLowerCase():null}var Qs=o=>{let e=o.length===4?`#${[...o.slice(1)].map(r=>r+r).join("")}`:o;return[1,3,5].map(r=>Number.parseInt(e.slice(r,r+2),16))};function Jp(o){let[e,r,a]=Qs(o).map(t=>{let n=t/255;return n<=.03928?n/12.92:((n+.055)/1.055)**2.4});return .2126*e+.7152*r+.0722*a}var ou=o=>`#${o.map(e=>Math.round(e).toString(16).padStart(2,"0")).join("")}`;function eu(o,e){return ou(Qs(o).map(r=>r+(255-r)*e))}function ru(o){let e=Kp(o),r=e?Xp[e]:void 0;if(!r)return{nome:e,claro:Zs,escuro:Zs};if(e==="preto")return{nome:e,claro:r,escuro:"#d5d9de"};let a=r;for(let t=.2;Jp(a)<.17&&t<=.8;t+=.1)a=eu(r,t);return{nome:e,claro:r,escuro:a}}function Ge(o,e=16,r=document){let a=ru(o),t=bo("tag",e,r);return t.setAttribute("class","spro-glifo spro-icone spro-tag"),t.setAttribute("style",`--spro-tag:${a.claro};--spro-tag-escuro:${a.escuro}`),a.nome&&t.setAttribute("data-cor",a.nome),t}function _t(o){let[e="",...r]=o.split(" - ");return r.length?{login:e.trim(),nome:r.join(" - ").trim()}:{login:o.trim(),nome:""}}function Ys(o){return o.map(e=>{let{login:r,nome:a}=_t(e.texto);return a?{valor:e.valor,rotulo:r,complemento:a}:{valor:e.valor,rotulo:r}})}function Xs(o,e=document){return o.map(r=>({valor:r.valor,rotulo:r.texto,marca:()=>Ge(r.icone,16,e)}))}function Ir(o){return o.map(e=>({valor:e.valor,rotulo:e.texto}))}function Ks(o,e,r){let a=l("div",{class:"spro-p-modal-lugar"}),t=to(o,{titulo:e?"Editar acompanhamento especial":"Acompanhamento especial",icone:"olho",largura:520,conteudo:[a]});au(o,t,a,e,r)}function au(o,e,r,a,t){let n,i=ae({rotulo:"Grupo",vazio:"(sem grupo)",dicaBusca:"Buscar grupo\u2026",carregar:async()=>{let f=await o.op.opcoesAcompanhamento();return n=f.atual,[{valor:"",rotulo:"(sem grupo)"},...Ir(f.grupos)]},valor:()=>n}),s=l("textarea",{class:"spro-campo",rows:"3",maxlength:"450",placeholder:"Observa\xE7\xE3o"});s.value=a?a.observacao??"":t.slice(0,450);let c=o.reaberturaProgramada||!!a?.reabertura,d=se("Reabertura programada",!!a?.reabertura,f=>p.hidden=!f),p=l("input",{type:"datetime-local",class:"spro-campo","aria-label":"Data e hora da reabertura",hidden:!a?.reabertura});p.value=a?.reabertura?Fs(a.reabertura):"";let m=Oo("Salvar",()=>void u()),u=async()=>{if(c&&d.input.checked&&!p.value){e.erro("Informe a data da reabertura.");return}let f=Us(s.value,c&&d.input.checked?Vs(p.value):null);await e.gravar(()=>o.op.acompanhar({grupo:i.valor(),observacao:f}),[m])&&o.recarregar("acompanhamento")};Jr(r,c?d.el:null,c?l("div",{class:"spro-p-grade"},p):null,ko("Grupo",i.el),ko("Observa\xE7\xE3o",s),So(m))}var mo=(o,e)=>o.loja.ler(e);function Mo(o,e,r="",...a){return l("button",{type:"button",class:`spro-p-copiavel${r?` ${r}`:""}`,"aria-label":`Copiar: ${e}`,onclick:()=>void xi(o,e)},e,...a)}function je(o,e){return Fo(o==="consultas"?`${e}: as consultas adicionais est\xE3o desativadas nas op\xE7\xF5es do SEI Pro.`:`${e} n\xE3o est\xE1 dispon\xEDvel: o processo n\xE3o est\xE1 aberto na sua unidade.`)}var vo=(...o)=>l("div",{class:"spro-p-linha"},...o);function tu(o,e){let r=/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/.exec(o),a=r?Fe({data:`${r[3]}-${r[2]}-${r[1]}`,hora:`${r[4]??"00"}:${r[5]??"00"}`,vencimento:!1},e):null;return l("span",{class:`spro-p-chip ${a?.nivel==="vencido"?"atencao":a?.nivel??"ok"}`},W("relogio",11),`Reabertura: ${o}${a?` \xB7 ${a.rotulo}`:""}`)}var Js={tipo:"acompanhamento_especial",titulo:"Acompanhamento Especial",icone:"olho",desenhar(o){let e=mo(o,"acompanhamento"),r=mo(o,"dadosProcesso").dado,a=r?.disponivel?r.valor.especificacao:"",t=e.dado?.disponivel?e.dado.valor:null,n=!!e.dado?.disponivel&&!o.sigiloso;return{estado:e.estado,desenho:{acoes:n?[{icone:t?"lapis":"mais",rotulo:t?"Editar acompanhamento especial":"Incluir acompanhamento especial",aoClicar:()=>Ks(o,t,a)}]:[],corpo:Xo(e,()=>o.recarregar("acompanhamento"),i=>{if(!i.disponivel)return[je(i.motivo,"O acompanhamento especial")];if(!i.valor)return[Ee("Sem acompanhamento especial.")];let{observacao:s,grupo:c,reabertura:d}=i.valor;return[vo(Mo(o,s?`${s}${c?` (${c})`:""}`:c??"Acompanhado")),d?vo(tu(d,o.agora())):null]})}}}};var Ho=o=>o.replace(/\r\n?/g,`
`).trim(),oc=(o,e)=>(o===null||Ho(o.texto)==="")&&(e===null||Ho(e.texto)==="")?!0:o!==null&&e!==null&&Ho(o.texto)===Ho(e.texto)&&o.prioridade===e.prioridade;function ec(o,e){let r=o.doc,a=e.confirmar??((_,G)=>ce(o,_,G)),t=e.ambiente??{focoEmOutroQuadro:()=>{let _=o.topo.activeElement,G=r.defaultView?.frameElement??null;return!!_&&_.tagName==="IFRAME"&&_!==G&&_.getClientRects().length>0},ativo:()=>r.activeElement},n=e.inicial&&Ho(e.inicial.texto)?e.inicial:null,i=n?.prioridade??!1,s="editando",c=!1,d=!1,p=0,m=0,u=_=>Date.now()-_<1500,f=!1,h,b,g=l("textarea",{class:"spro-p-post-it-texto",rows:"4",maxlength:String(Ae),"aria-label":"Anota\xE7\xE3o",placeholder:"Escreva a anota\xE7\xE3o"});g.value=n?.texto??"";let E=l("span",{class:"spro-p-contador"}),x=l("span",{class:"spro-p-post-it-situacao",role:"status","aria-live":"polite"}),C=l("span",{class:"spro-p-post-it-aviso-texto"}),O=l("button",{type:"button",class:"spro-p-link spro-p-post-it-tentar"},"Tentar de novo"),S=l("div",{class:"spro-p-post-it-aviso erro",role:"alert",hidden:!0},C,O),I=l("button",{type:"button",class:"spro-p-link spro-p-post-it-tentar"},"Usar a vers\xE3o do SEI"),$=l("div",{class:"spro-p-post-it-aviso desatualizado",role:"status",hidden:!0},l("span",{class:"spro-p-post-it-aviso-texto"},"Esta anota\xE7\xE3o mudou no SEI enquanto voc\xEA editava. Se salvar, a sua vers\xE3o substitui a do SEI."),I),Z=(_,G,oo,xo="")=>l("button",{type:"button",class:`spro-p-post-it-botao${oo?"":" so-icone"}${xo?` ${xo}`:""}`,"aria-label":_},bo(G,16),oo?l("span",{class:"spro-p-post-it-botao-texto"},oo):null),Q=Z("Salvar anota\xE7\xE3o","disquete","Salvar","primario"),Y=Z("Prioridade","alerta","Prioridade","prioridade");Y.setAttribute("aria-pressed",String(i));let A=Z("Transformar as linhas selecionadas em checklist","checkQuadro","Checklist"),z=Z("Subir as linhas selecionadas","cima",null),R=Z("Descer as linhas selecionadas","baixo",null),B=l("input",{type:"date",class:"spro-p-post-it-data","aria-label":"Data para inserir na anota\xE7\xE3o"});B.value=Sr(g.value)??"";let J=Z("Remover anota\xE7\xE3o","lixeira",null,"perigo"),X=Z("Descartar altera\xE7\xF5es (Esc)","fechar",null),V=l("div",{class:"spro-p-post-it-barra",role:"toolbar","aria-label":"Ferramentas da anota\xE7\xE3o"},Q,Y,A,z,R,l("span",{class:"spro-p-post-it-data-rotulo"},bo("calendarioMais",16),B),l("span",{class:"spro-p-post-it-espaco"}),n?J:null,X),P=l("div",{class:"spro-p-post-it spro-p-post-it-edicao","data-estado":"editando"},g,l("div",{class:"spro-p-post-it-rodape"},E,x),$,S,V),D=()=>{let _=Ho(g.value);return _!==Ho(n?.texto??"")?!0:_===""?!1:i!==(n?.prioridade??!1)},q=()=>{let _=Ae-g.value.length;E.textContent=_<=0?"Voc\xEA atingiu o n\xFAmero m\xE1ximo de caracteres.":`${_} caracteres restantes`},M=()=>{g.style.height="auto";let _=g.scrollHeight;_&&(g.style.height=`${_}px`)},T=()=>{q(),M()},v=(_,G="")=>{s=_,P.setAttribute("data-estado",_);let oo=_==="salvando";g.readOnly=oo;for(let xo of[Q,A,z,R,J,X,Y])xo.disabled=oo;B.disabled=oo,oo?P.setAttribute("aria-busy","true"):P.removeAttribute("aria-busy"),x.textContent=oo?"Salvando\u2026":"",S.hidden=_!=="erro",C.textContent=_==="erro"?G:""},w=()=>{clearTimeout(h),r.removeEventListener("pointerdown",no,!0),r.defaultView?.removeEventListener("blur",Ro)},N=_=>{f||(f=!0,w(),e.aoEncerrar(_))},U=()=>({ini:g.selectionStart??g.value.length,fim:g.selectionEnd??g.value.length}),y=(_,G=_)=>{try{g.setSelectionRange(_,G)}catch{g.selectionStart=_,g.selectionEnd=G}},k=()=>{let{ini:_,fim:G}=U(),oo=Ea(g.value,_),xo=Ea(g.value,G),Lo=G>_&&Ue(g.value,xo)===G&&xo>oo?xo-1:xo;return{de:oo,ate:Lo}},F=async()=>{if(f||s==="salvando")return;let _=Ho(g.value).slice(0,Ae);if(!D()&&s!=="erro"){N({gravou:!1});return}if(_===""){if(!n){N({gravou:!1});return}c=!0;let oo=await a("Tem certeza que deseja remover esta anota\xE7\xE3o?","Remover");if(c=!1,!oo){g.focus();return}}let G=_===""?!1:i;v("salvando");try{await o.op.anotar({texto:_,prioridade:G})}catch(oo){v("erro",To(oo)),g.focus();return}v("editando"),n=_===""?null:{texto:_,prioridade:G},N({gravou:!0,valor:n})},j=async()=>{if(!(f||s==="salvando")){if(D()){c=!0;let _=await a("Descartar as altera\xE7\xF5es desta anota\xE7\xE3o?","Descartar");if(c=!1,!_){g.focus();return}}N({gravou:!1})}},co=async()=>{if(f||s==="salvando"||!n)return;c=!0;let _=await a("Tem certeza que deseja remover esta anota\xE7\xE3o?","Remover");if(c=!1,!_){g.focus();return}v("salvando");try{await o.op.anotar({texto:"",prioridade:!1})}catch(G){v("erro",To(G));return}v("editando"),n=null,N({gravou:!0,valor:null})},ro=()=>{clearTimeout(h),h=setTimeout(()=>{if(f||c||d||s!=="editando")return;let _=t.ativo();if(_&&P.contains(_))return;let G=u(m)&&t.focoEmOutroQuadro();if(!(!u(p)&&!G)){if(!D()){N({gravou:!1});return}Ho(g.value)===""&&n||F()}},e.esperaSaidaMs??150)};g.addEventListener("input",()=>{T(),s==="erro"&&(S.hidden=!1)}),g.addEventListener("keydown",_=>{let G=_;if(G.key==="Escape"){G.preventDefault(),G.stopPropagation(),j();return}if(G.key==="Enter"&&(G.ctrlKey||G.metaKey)){G.preventDefault(),F();return}if(G.key==="Enter"&&!G.shiftKey&&!G.altKey&&!G.isComposing){let{ini:oo,fim:xo}=U();if(oo!==xo)return;let Lo=$s(g.value,oo);if(!Lo||Lo.texto.length>Ae)return;G.preventDefault(),g.value=Lo.texto,y(Lo.pos),T();return}G.altKey&&(G.key==="ArrowUp"||G.key==="ArrowDown")&&(G.preventDefault(),io(G.key==="ArrowUp"?-1:1))});let io=_=>{let{ini:G,fim:oo}=U(),{de:xo,ate:Lo}=k(),zo=zs(g.value,xo,Lo,_);if(!zo)return;let Nr=G-Ue(g.value,xo);g.value=zo.texto;let dt=Ue(zo.texto,zo.de);if(G===oo){let Od=(zo.texto.split(`
`)[zo.de]??"").length;y(dt+Math.min(Nr,Od))}else y(dt,Math.max(Ue(zo.texto,zo.ate+1)-1,dt));T(),g.focus()};Q.addEventListener("click",()=>void F()),X.addEventListener("click",()=>void j()),J.addEventListener("click",()=>void co()),z.addEventListener("click",()=>io(-1)),R.addEventListener("click",()=>io(1)),Y.addEventListener("click",()=>{i=!i,Y.setAttribute("aria-pressed",String(i)),P.classList.toggle("prioridade",i)}),P.classList.toggle("prioridade",i),A.addEventListener("click",()=>{let{de:_,ate:G}=k();g.value=Rs(g.value,_,G).slice(0,Ae),T(),g.focus()}),B.addEventListener("change",()=>{B.value&&(g.value=qs(g.value,B.value).slice(0,Ae),T())}),O.addEventListener("click",()=>void F()),I.addEventListener("click",()=>{let _=b??null;n=_&&Ho(_.texto)?_:null,g.value=n?.texto??"",i=n?.prioridade??!1,Y.setAttribute("aria-pressed",String(i)),P.classList.toggle("prioridade",i),B.value=Sr(g.value)??"",b=void 0,$.hidden=!0,P.removeAttribute("data-desatualizado"),T(),g.focus()}),P.addEventListener("pointerdown",()=>{d=!0,setTimeout(()=>{d=!1},600)});for(let _ of["pointerup","pointercancel","click"])P.addEventListener(_,()=>{d=!1});let no=_=>{P.contains(_.target)||(p=Date.now())},Ro=()=>{m=Date.now(),ro()};return r.addEventListener("pointerdown",no,!0),r.defaultView?.addEventListener("blur",Ro),P.addEventListener("keydown",_=>{_.key==="Tab"&&(p=Date.now())}),P.addEventListener("focusout",_=>{let G=_.relatedTarget;G&&P.contains(G)||ro()}),q(),v("editando"),M(),{el:P,texto:()=>g.value,prioridade:()=>i,sujo:D,fatiaMudou(_){if(f)return;let G=Ho(g.value)?{texto:Ho(g.value),prioridade:i}:null,oo=!oc(_,n)&&!oc(_,G);b=oo?_:void 0,$.hidden=!oo,P.toggleAttribute("data-desatualizado",oo)},focar(){g.focus(),y(g.value.length),M()},saiuDoFoco:ro,salvar:F,descartar:j,destruir(){f=!0,w()}}}async function Rt(o,e){try{await e()}catch(r){po(o,r instanceof Error?r.message:"N\xE3o foi poss\xEDvel gravar a anota\xE7\xE3o.",7e3)}o.recarregar("anotacao")}var Mr=new WeakMap;function nu(o,e){Mr.get(o)?.destruir(),Mr.delete(o),e.gravou?(o.loja.definir("anotacao",{estado:"pronto",dado:{disponivel:!0,valor:e.valor},em:o.agora().getTime()}),o.recarregar("anotacao")):o.loja.renotificar("anotacao")}function ya(o,e){let r=Mr.get(o);if(r){r.focar();return}let a=ec(o,{inicial:e,aoEncerrar:t=>nu(o,t)});Mr.set(o,a),o.loja.renotificar("anotacao"),a.focar()}var iu="label.item, input, a, button, textarea",rc={tipo:"anotacoes",titulo:"Anota\xE7\xF5es",icone:"nota",desenhar(o){let e=mo(o,"anotacao");if(e.dado&&!e.dado.disponivel&&e.dado.motivo==="acao")return null;let r=e.dado?.disponivel?e.dado:null,a=r?.valor??null,t=Mr.get(o);return t?(t.fatiaMudou(a),{estado:e.estado,desenho:{acoes:[],corpo:[t.el]}}):{estado:e.estado,desenho:{acoes:r?a?[{icone:"alerta",rotulo:a.prioridade?"Tirar a prioridade":"Marcar como prioridade",ativa:a.prioridade,aoClicar:()=>void Rt(o,()=>o.op.alternarPrioridadeDaAnotacao())},{icone:"lapis",rotulo:"Editar anota\xE7\xE3o",aoClicar:()=>ya(o,a)},{icone:"lixeira",rotulo:"Remover anota\xE7\xE3o",perigo:!0,aoClicar:()=>void ce(o,"Tem certeza que deseja remover esta anota\xE7\xE3o?","Remover").then(n=>{n&&Rt(o,()=>o.op.anotar({texto:"",prioridade:!1}))})}]:[{icone:"mais",rotulo:"Adicionar anota\xE7\xE3o",aoClicar:()=>ya(o,null)}]:[],corpo:Xo(e,()=>o.recarregar("anotacao"),n=>{if(!n.disponivel)return[je(n.motivo,"As anota\xE7\xF5es")];if(!n.valor)return[l("div",{class:"spro-p-vazio"},"Sem anota\xE7\xE3o."," ",l("button",{type:"button",class:"spro-p-link",onclick:()=>ya(o,null)},"Adicionar anota\xE7\xE3o"))];let i=n.valor,{texto:s,prioridade:c}=i,d=Sr(s),p=d?Fe({data:d,hora:"23:59",vencimento:!0},o.agora()):null,m=Aa(s).map((u,f)=>u.marca===null?l("div",{class:"spro-p-nota-linha"},u.texto||" "):l("label",{class:`spro-p-nota-linha item${u.marca==="feito"?" feito":""}`},l("input",{type:"checkbox",checked:u.marca==="feito",onchange:()=>void Rt(o,()=>o.op.alternarItemDaAnotacao(f))}),l("span",{},u.texto)));return[l("div",{class:`spro-p-post-it editavel${c?" prioridade":""}`,onclick:u=>{u.target?.closest(iu)||ya(o,i)}},c?l("span",{class:"spro-p-chip vencido"},bo("alerta",12),"prioridade"):null,...m,d&&p?l("span",{class:`spro-p-chip ${p.nivel}`},bo("calendarioMais",12),`${xa({data:d,hora:"23:59",vencimento:!0})} \xB7 ${p.rotulo}`):null)]})}}}};function ac(o,e,r){let a,t=ae({rotulo:"Usu\xE1rio da unidade",vazio:"Escolher um usu\xE1rio\u2026",dicaBusca:"Buscar por login ou nome\u2026",limite:150,resumo:(d,p,m)=>p===m?`${m} usu\xE1rios na unidade`:`${p} de ${m} usu\xE1rios`,carregar:async()=>{let{opcoes:d,atual:p}=await o.op.opcoesAtribuicao(),m=e.usuario?d.find(u=>_t(u.texto).login.toLowerCase()===e.usuario?.toLowerCase())?.valor:void 0;return a=p??m,Ys(d)},valor:()=>a}),n=Oo("Salvar",()=>void s(t.valor(),n,i)),i=l("button",{type:"button",class:"spro-botao perigo spro-esquerda"},"Remover atribui\xE7\xE3o"),s=async(d,...p)=>{if(d===""){c.erro("Escolha um usu\xE1rio.");return}let m=d===null?void 0:t.opcoes().find(f=>f.valor===d);await c.gravar(()=>o.op.atribuir(d),p)&&r(d===null?{usuario:null}:{usuario:m?.rotulo??"",nome:m?.complemento??""})};i.addEventListener("click",()=>void s(null,n,i));let c=to(o,{titulo:"Atribui\xE7\xE3o do processo",icone:"pessoa",conteudo:[l("div",{class:"spro-p-modal-lugar"},ko("Atribuir para",t.el,e.usuario?`Hoje: ${e.usuario}`:void 0),So(e.usuario?i:null,n))]})}var tc={tipo:"responsaveis",titulo:"Atribui\xE7\xE3o",icone:"usuarioGravata",desenhar(o){let e=mo(o,"atribuicao"),r=o.unidade.sigla.toLowerCase();return{estado:e.estado,desenho:{corpo:Xo(e,()=>o.recarregar("atribuicao"),a=>a.linhas.length?a.linhas.map(t=>{let n=!t.usuario&&!o.sigiloso,i=a.editavel&&t.unidade.toLowerCase()===r;return vo(Mo(o,t.texto),n?l("span",{class:"spro-p-chip aviso"},"n\xE3o atribu\xEDdo"):null,i?qe({icone:"lapis",rotulo:"Editar atribui\xE7\xE3o",aoClicar:()=>ac(o,t,s=>{let c=o.loja.ler("atribuicao");if(!c.dado)return;let d=c.dado.linhas.map(p=>p===t?{...p,usuario:s.usuario,nomeUsuario:s.nome,texto:Gs(p.texto,s.usuario)}:p);o.loja.definir("atribuicao",{estado:"pronto",em:o.agora().getTime(),dado:{...c.dado,linhas:d,usuario:s.usuario}})})}):null)}):[Fo(a.texto||"Processo sem andamento aberto.")],1)}}}};var nc={tipo:"bloco_interno",titulo:"Bloco Interno",icone:"livro",desenhar(o){let e=mo(o,"blocoInterno").dado,r=l("span",{class:"spro-p-nota",hidden:!0},"N\xE3o foi poss\xEDvel carregar o hist\xF3rico do processo."),a=(p,m)=>cu(o,r,p,m);if(!e?.blocos||e.unidade!==o.unidade.sigla||!ur(e.coletadoEm,o.agora().getTime()))return{estado:"pronto",desenho:{corpo:[l("div",{class:"spro-p-linha"},a("Carregar do hist\xF3rico",{}),r)]}};let t=new Date(e.coletadoEm).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),n=e.blocos.filter(p=>!p.foraDaLista),i=e.blocos.filter(p=>p.foraDaLista).map(p=>p.numero),s=n.map(p=>vo(Mo(o,Ri(p))));e.blocos.length?n.length||s.push(vo(Fo("Nenhum bloco interno confirmado."))):s.push(vo(Fo("Nenhum bloco localizado."))),i.length&&s.push(vo(Fo(su(i))));let c=e.completo?[a("Atualizar",{todos:!0,atualizar:!0})]:[a("Atualizar",{atualizar:!0}),a("Ver todos",{todos:!0})],d=`${e.completo?"":"bloco mais recente \xB7 "}consultado \xE0s ${t}`;return{estado:"pronto",desenho:{corpo:[...s,vo(Fo(d)),l("div",{class:"spro-p-linha"},...c,r)]}}}};function su(o){let e=o.length>1;return`Tamb\xE9m consta ${e?`nos blocos ${o.slice(0,-1).join(", ")} e ${o.at(-1)}`:`no bloco ${o[0]}`}, ${e?"n\xE3o confirmados como blocos internos":"n\xE3o confirmado como bloco interno"}: ${e?"podem":"pode"} ser de reuni\xE3o, conclu\xEDdo${e?"s":""} ou estar fora do filtro da lista.`}function cu(o,e,r,a){let t=l("button",{type:"button",class:"spro-p-link discreto"},r);return t.addEventListener("click",()=>{t.disabled||(t.disabled=!0,e.hidden=!0,t.textContent="Carregando\u2026",o.aoPedirBlocoInterno({...a,aoProgresso:(n,i)=>{t.textContent=`Carregando\u2026 p\xE1gina ${n} de ${i}`}}).then(n=>{t.disabled=!1,t.textContent=r,e.hidden=n}))}),t}var Pa=class extends Error{constructor(r,a){super(a);this.codigo=r;this.name="ErroRpc"}};function lu(o,e){let r=e.replace(/\D/g,""),a=r?o.querySelector(`tr[id="P${r}"] a[href*="procedimento_trabalhar"]`):null;if(a)return{tipo:"linha",link:a};let t=o.querySelector("#frmProtocoloPesquisaRapida"),n=o.querySelector("#txtPesquisaRapida");return t&&n?{tipo:"pesquisa",form:t,campo:n}:null}function ic(o,e,r,a){let t=lu(o,e);if(!t)throw new Pa("SEM_PESQUISA","Esta tela do SEI n\xE3o tem a pesquisa r\xE1pida para abrir o processo.");if(t.tipo==="linha")return a?o.defaultView?.open(t.link.href,"_blank","noopener"):t.link.click(),"linha";let n=t.form.getAttribute("target");t.campo.value=r,a&&t.form.setAttribute("target","_blank");try{typeof t.form.requestSubmit=="function"?t.form.requestSubmit():t.form.submit()}finally{n===null?t.form.removeAttribute("target"):t.form.setAttribute("target",n)}return"pesquisa"}var sc=Object.freeze({carregando:!1,erro:null,processos:[],total:null,completa:!1,vazia:!1}),cc=o=>o.idProcedimento??o.protocolo,Da=class{constructor(e,r,a=t=>t instanceof Error?t.message:"N\xE3o foi poss\xEDvel pesquisar."){this.buscar=e;this.aoMudar=r;this.mensagemDeErro=a}estado={...sc};versao=0;controle=null;atual(){return this.estado}iniciar(){this.controle?.abort();let e=++this.versao;this.publicar({...sc,carregando:!0}),this.carregar(0,e,[])}mais(){let e=this.estado;if(e.carregando||e.completa||e.total===null)return;let r=++this.versao;this.controle?.abort(),this.publicar({...e,carregando:!0,erro:null}),this.carregar(e.processos.length,r,e.processos)}repetir(){this.estado.total===null||!this.estado.processos.length?this.iniciar():this.mais()}parar(){this.controle?.abort(),this.versao+=1}publicar(e){this.estado=e,this.aoMudar(e)}async carregar(e,r,a){let t=new AbortController;this.controle=t;try{let n=await this.buscar(e,t.signal);if(r!==this.versao)return;let i=new Set(a.map(cc)),s=[...a,...n.processos.filter(c=>!i.has(cc(c)))];this.publicar({carregando:!1,erro:null,processos:s,total:n.total,completa:s.length>=n.total||n.processos.length===0,vazia:s.length===0})}catch(n){if(r!==this.versao||t.signal.aborted)return;this.publicar({...this.estado,carregando:!1,erro:this.mensagemDeErro(n)})}}};var du=o=>o===1?"1 processo":`${o} processos`;function pu(o,e){let r=l("button",{type:"button",class:"spro-p-link spro-p-proc-num","aria-label":`Abrir o processo ${o.protocolo}`},W("pasta",14),o.protocolo);r.addEventListener("click",i=>e(o,i.ctrlKey||i.metaKey)),r.addEventListener("auxclick",i=>{i.button===1&&e(o,!0)});let a=o.unidade?o.unidadeNome&&o.unidadeNome!==o.unidade?`${o.unidade} (${o.unidadeNome})`:o.unidade:"",t=o.usuario?o.usuarioNome&&o.usuarioNome!==o.usuario?`${o.usuarioNome} (${o.usuario})`:o.usuario:"",n=[a,t,o.data].filter(Boolean);return l("li",{class:"spro-p-processo"},l("div",{class:"spro-p-processo-topo"},r,o.tipoProcesso?l("span",{class:"spro-p-chip"},o.tipoProcesso):null),n.length?l("div",{class:"spro-p-processo-meta"},...n.map(i=>l("span",{},i))):null)}function lc(o,e){let r=Is(o.armazenamento),a=se("Tramitados na unidade",r.tramitadoNaUnidade,()=>h()),t=se(e.tipoNome?`De mesmo tipo (${e.tipoNome})`:"De mesmo tipo",r.mesmaNatureza,()=>h());t.input.disabled=!e.tipo;let n=l("div",{class:"spro-p-nota",role:"status","aria-live":"polite"}),i=l("ul",{class:"spro-p-lista-processos","aria-label":`Processos de ${e.nome}`}),s=l("div",{class:"spro-p-processos-rodape"}),c=l("div",{class:"spro-p-modal-lugar"},n,i,s),d=to(o,{titulo:"Processos do interessado",icone:"pessoa",largura:640,conteudo:[l("p",{class:"spro-p-interessado-nome"},e.nome),l("div",{class:"spro-p-ferramentas",role:"group","aria-label":"Filtros da pesquisa"},a.el,t.el),c]});d.el.classList.add("spro-p-dialogo-processos");let p=e.id,m=async()=>{if(p)return p;let g=await o.op.formularioDoProcesso(),E=g.interessados.find(x=>x.texto===e.nome)??g.interessados.find(x=>x.texto.startsWith(e.nome));if(!E)throw new Error("N\xE3o achei este interessado no cadastro do processo.");return p=E.id,E.id},u=(g,E)=>{try{ic(o.topo,g.idProcedimento??"",g.protocolo,E),E||d.fechar()}catch(x){po(o,x instanceof Error?x.message:"N\xE3o foi poss\xEDvel abrir o processo.",6e3)}},f=new Da(async(g,E)=>o.op.processosDoInteressado({interessadoId:await m(),inicio:g,tramitadoNaUnidade:a.input.checked,...t.input.checked&&e.tipo?{tipoProcesso:e.tipo}:{}},E),g=>b(g),re),h=()=>{Ms(o.armazenamento,{tramitadoNaUnidade:a.input.checked,mesmaNatureza:t.input.checked}),f.iniciar()};function b(g){if(c.setAttribute("aria-busy",String(g.carregando)),i.replaceChildren(...g.processos.map(E=>pu(E,u))),s.replaceChildren(),g.carregando&&!g.processos.length){n.textContent="Pesquisando os processos do interessado\u2026",i.append(l("li",{class:"spro-p-esqueleto","aria-hidden":"true"},l("span",{class:"spro-p-barra"}),l("span",{class:"spro-p-barra",style:"width:62%"})));return}if(g.erro&&!g.processos.length){n.replaceChildren();let E=l("button",{type:"button",class:"spro-p-link"},"Tentar de novo");E.addEventListener("click",()=>f.repetir()),s.append(l("div",{class:"spro-p-erro",role:"alert"},W("alerta",13),` ${g.erro} `,E));return}if(g.vazia){n.textContent="Nenhum processo encontrado. A pesquisa s\xF3 traz os que voc\xEA pode ver.";return}if(n.textContent=g.total===null?"":`${g.processos.length} de ${du(g.total)}.`,g.erro){let E=l("button",{type:"button",class:"spro-p-link"},"Tentar de novo");E.addEventListener("click",()=>f.repetir()),s.append(l("div",{class:"spro-p-erro",role:"alert"},W("alerta",13),` ${g.erro} `,E))}else if(!g.completa){let E=l("button",{type:"button",class:"spro-botao"},g.carregando?"Carregando\u2026":`Mais resultados (${(g.total??0)-g.processos.length} restantes)`);E.disabled=g.carregando,E.addEventListener("click",()=>f.mais()),s.append(E)}}d.el.addEventListener("close",()=>f.parar()),f.iniciar()}var wa=class{constructor(e,r=new Map){this.negados=r;this.atuais=[...e]}atuais;novos=[];retirados=new Set;linhas(){let e=r=>{let a=this.negados.get(r);return a===void 0?{}:{negadoPor:a}};return[...this.atuais.map(r=>({item:r,estado:this.retirados.has(r.id)?"retirado":"atual",...e(r.id)})),...this.novos.map(r=>({item:r,estado:"novo"}))]}tem(e){return this.novos.some(r=>r.id===e)||this.atuais.some(r=>r.id===e)&&!this.retirados.has(e)}adicionar(e){return this.tem(e.id)?!1:this.atuais.some(r=>r.id===e.id)?(this.retirados.delete(e.id),!0):(this.novos.push({id:e.id,texto:e.texto}),!0)}alternarRetirada(e){return!this.atuais.some(r=>r.id===e)||this.negados.has(e)?!1:(this.retirados.has(e)?this.retirados.delete(e):this.retirados.add(e),!0)}removerNovo(e){let r=this.novos.findIndex(a=>a.id===e);return r<0?!1:(this.novos.splice(r,1),!0)}resultado(){return[...this.atuais.filter(e=>!this.retirados.has(e.id)),...this.novos]}mudou(){return this.retirados.size>0||this.novos.length>0}contagem(){return{atuais:this.atuais.length-this.retirados.size,retirados:this.retirados.size,novos:this.novos.length}}};var dc=o=>o.replace(/\s+/g," ").trim(),Sa=class{constructor(e){this.o=e;this.minimo=e.minimo??3,this.esperaMs=e.esperaMs??350}versao=0;controle=null;minimo;esperaMs;digitou(e){let r=dc(e),a=this.cancelar();if(!r)return this.o.aoMudar({tipo:"ocioso"});if(r.length<this.minimo)return this.o.aoMudar({tipo:"curto",falta:this.minimo-r.length});(this.o.esperar??(n=>new Promise(i=>setTimeout(i,n))))(this.esperaMs).then(()=>{a===this.versao&&this.executar(r,a)})}agora(e){let r=dc(e),a=this.cancelar();if(r.length<this.minimo)return this.o.aoMudar(r?{tipo:"curto",falta:this.minimo-r.length}:{tipo:"ocioso"});this.executar(r,a)}repetir(e){this.agora(e)}parar(){this.cancelar()}cancelar(){return this.controle?.abort(),this.controle=null,++this.versao}async executar(e,r){let a=new AbortController;this.controle=a,this.o.aoMudar({tipo:"pesquisando",termo:e});try{let t=await this.o.pesquisar(e,a.signal);if(r!==this.versao)return;this.o.aoMudar(t.length?{tipo:"resultado",termo:e,itens:t}:{tipo:"vazio",termo:e})}catch(t){if(r!==this.versao||a.signal.aborted)return;this.o.aoMudar({tipo:"erro",termo:e,mensagem:this.o.mensagemDeErro?.(t)??(t instanceof Error?t.message:"N\xE3o foi poss\xEDvel pesquisar.")})}}};var uu=o=>{let e=[];return o.novos&&e.push(`${o.novos} a acrescentar`),o.retirados&&e.push(`${o.retirados} a retirar`),e.join(", ")};function zt(o,e){let r=l("div",{class:"spro-p-modal-lugar"},l("p",{class:"spro-p-nota"},`Carregando ${e.nomePlural} do processo\u2026`)),a=to(o,{titulo:e.titulo,icone:e.icone,largura:560,conteudo:[r]}),t=i=>{let s=new wa(i.atuais,i.negados),c=l("h3",{class:"spro-p-lupa-titulo"}),d=l("ul",{class:"spro-p-lista-modal","aria-label":`${e.nomePlural} no processo`}),p=l("input",{type:"search",class:"spro-campo",autocomplete:"off","aria-label":`Pesquisar ${e.nome} para adicionar`,"aria-controls":"spro-p-lupa-resultados",placeholder:"Pesquisar\u2026"}),m=l("div",{class:"spro-p-nota spro-p-lupa-estado",role:"status","aria-live":"polite"}),u=l("ul",{class:"spro-p-lista-modal spro-p-resultados",id:"spro-p-lupa-resultados","aria-label":"Resultados da pesquisa"}),f=l("span",{class:"spro-p-nota spro-p-lupa-situacao","aria-live":"polite"}),h=Oo("Salvar",()=>void O()),b={tipo:"ocioso"},g=()=>{let S=s.linhas(),I=s.contagem();c.textContent=`No processo (${I.atuais+I.novos})`,d.replaceChildren(...S.length?S.map($=>{let Z;if($.negadoPor)Z=l("span",{class:"spro-p-chip"},`Acrescentado por ${$.negadoPor}`);else{let Q=l("button",$.estado==="novo"?{type:"button",class:"spro-p-acao perigo","aria-label":`Desfazer a inclus\xE3o de ${$.item.texto}`}:{type:"button",class:"spro-p-acao perigo","aria-pressed":String($.estado==="retirado"),"aria-label":`${$.estado==="retirado"?"Manter":"Retirar"} ${$.item.texto}`},$.estado==="novo"?"Desfazer":$.estado==="retirado"?"Manter":"Retirar");Q.addEventListener("click",()=>{$.estado==="novo"?s.removerNovo($.item.id):s.alternarRetirada($.item.id),x()}),Z=Q}return l("li",{class:"spro-p-linha-modal","data-estado":$.estado},$.estado==="novo"?l("span",{class:"spro-p-chip ok"},"Novo"):null,l("span",{class:"spro-p-texto-modal"},$.item.texto),Z)}):[l("li",{class:"spro-p-vazio"},`O processo n\xE3o tem ${e.nomePlural}.`)]),h.disabled=!s.mudou(),f.textContent=uu(I)},E=S=>{if(b=S,u.replaceChildren(),u.removeAttribute("aria-busy"),S.tipo==="ocioso")m.textContent=e.dica;else if(S.tipo==="curto")m.textContent=`Digite mais ${S.falta===1?"1 letra":`${S.falta} letras`} para pesquisar.`;else if(S.tipo==="pesquisando")m.textContent="Pesquisando\u2026",u.setAttribute("aria-busy","true");else if(S.tipo==="vazio")m.textContent=`Nenhum resultado para \u201C${S.termo}\u201D.`;else if(S.tipo==="erro"){let I=l("button",{type:"button",class:"spro-p-link"},"Tentar de novo");I.addEventListener("click",()=>C.repetir(p.value)),m.replaceChildren(W("alerta",13),` ${S.mensagem} `,I)}else{m.textContent=S.itens.length===1?"1 resultado.":`${S.itens.length} resultados.`;for(let I of S.itens){let $=s.tem(I.id),Z=l("button",{type:"button",class:"spro-p-acao","aria-label":$?`${I.texto} (j\xE1 est\xE1 no processo)`:`Adicionar ${I.texto}`},$?"No processo":"Adicionar");Z.disabled=$,Z.addEventListener("click",()=>{s.adicionar(I)&&(x(),E(b),u.querySelector("button:not([disabled])")?.focus())}),u.append(l("li",{class:"spro-p-linha-modal"},l("span",{class:"spro-p-texto-modal"},I.texto),Z))}return}},x=()=>g(),C=new Sa({pesquisar:i.pesquisar,aoMudar:E,mensagemDeErro:re,...e.esperaMs!==void 0?{esperaMs:e.esperaMs}:{}});p.addEventListener("input",()=>C.digitou(p.value)),p.addEventListener("keydown",S=>{if(S.key==="Enter")S.preventDefault(),C.agora(p.value);else if(S.key==="ArrowDown"){let I=u.querySelector("button:not([disabled])");I&&(S.preventDefault(),I.focus())}}),u.addEventListener("keydown",S=>{if(S.key!=="ArrowDown"&&S.key!=="ArrowUp")return;let I=[...u.querySelectorAll("button:not([disabled])")],$=I.indexOf(S.target);$<0||(S.preventDefault(),S.key==="ArrowDown"?I[Math.min($+1,I.length-1)]?.focus():$===0?p.focus():I[$-1]?.focus())}),a.el.addEventListener("close",()=>C.parar());let O=async()=>{let S=s.resultado();if(e.obrigatorio&&!S.length){a.erro(e.obrigatorio);return}await a.gravar(()=>e.gravar(S),[h])&&e.depois()};r.replaceChildren(c,d,l("div",{class:"spro-p-lupa-busca"},l("label",{class:"spro-p-campo"},l("span",{class:"spro-p-campo-rotulo"},`Adicionar ${e.nome}`),p),m,u),So(f,h)),g(),E({tipo:"ocioso"}),p.focus({preventScroll:!0})},n=()=>{r.replaceChildren(l("p",{class:"spro-p-nota"},`Carregando ${e.nomePlural} do processo\u2026`)),e.carregar().then(i=>{a.el.isConnected&&t(i)}).catch(i=>{if(!a.el.isConnected)return;let s=l("button",{type:"button",class:"spro-p-link"},"Tentar de novo");s.addEventListener("click",n),r.replaceChildren(l("div",{class:"spro-p-erro",role:"alert"},W("alerta",13),` ${re(i)} `,s))})};n()}async function mu(o,e,r,a){try{let t=await o.op.formularioDoProcesso();e.el.isConnected&&await a(t)}catch(t){e.erro(t instanceof Error?t.message:"N\xE3o foi poss\xEDvel carregar o formul\xE1rio do processo."),r.replaceChildren()}}var fu=o=>l("div",{class:"spro-p-modal-lugar"},l("p",{class:"spro-p-nota"},o));function Ia(o,e){let r=l("input",{type:"text",class:"spro-campo",maxlength:"100","aria-label":"Especifica\xE7\xE3o"});r.value=e.especificacao;let a=Oo("Salvar",()=>void n()),t=to(o,{titulo:"Editar especifica\xE7\xE3o do processo",icone:"documento",conteudo:[ko("Especifica\xE7\xE3o",r),So(a)]});r.addEventListener("keydown",i=>{i.key==="Enter"&&(i.preventDefault(),n())});let n=async()=>{await t.gravar(()=>o.op.alterarProcesso({especificacao:r.value.trim()}),[a])&&o.recarregar("dadosProcesso")}}function Ma(o,e){let r,a=ae({rotulo:"Tipo de processo",vazio:"Escolher o tipo\u2026",dicaBusca:"Buscar tipo de processo\u2026",limite:150,resumo:(i,s,c)=>s===c?`${c} tipos`:`${s} de ${c} tipos`,carregar:async()=>{let i=await o.op.formularioDoProcesso();return r=i.tipoAtual??i.tipos.find(s=>s.texto===e)?.valor,Ir(i.tipos)},valor:()=>r}),t=Oo("Salvar",async()=>{if(!a.valor()){n.erro("Escolha um tipo.");return}await n.gravar(()=>o.op.alterarProcesso({tipo:a.valor()}),[t])&&o.recarregar("dadosProcesso")}),n=to(o,{titulo:"Editar tipo de processo",icone:"pasta",conteudo:[l("div",{class:"spro-p-modal-lugar"},ko("Tipo de processo",a.el),So(t))]})}function Ca(o){let e=fu("Carregando o formul\xE1rio do processo\u2026"),r=to(o,{titulo:"Editar n\xEDvel de acesso",icone:"cadeado",conteudo:[e]});mu(o,r,e,a=>{let t=a.nivel==="1"?"restrito":"publico",n=["publico","restrito"].map(p=>l("button",{type:"button",role:"radio","aria-checked":String(p===t),"data-nivel":p},p==="publico"?"P\xFAblico":"Restrito")),i=l("div",{class:"spro-segmentado",role:"radiogroup","aria-label":"N\xEDvel de acesso"},...n),s=ae({rotulo:"Hip\xF3tese legal",vazio:"Escolher a hip\xF3tese legal\u2026",dicaBusca:"Buscar hip\xF3tese legal\u2026",limite:150,adiar:!0,carregar:async()=>Ir(await a.hipoteses("1")),valor:a.hipoteseAtual}),c=l("div",{class:"spro-p-modal-lugar",hidden:t!=="restrito"},ko("Hip\xF3tese legal",s.el));for(let p of n)p.addEventListener("click",()=>{t=p.getAttribute("data-nivel")==="restrito"?"restrito":"publico";for(let m of n)m.setAttribute("aria-checked",String(m===p));c.hidden=t!=="restrito",t==="restrito"&&s.carregarAgora()});t==="restrito"&&s.carregarAgora();let d=Oo("Salvar",async()=>{if(t==="restrito"&&!s.valor()){r.erro("Escolha a hip\xF3tese legal.");return}await r.gravar(()=>o.op.alterarProcesso(t==="restrito"?{nivel:t,hipotese:s.valor()}:{nivel:t}),[d])&&o.recarregar("dadosProcesso")});e.replaceChildren(i,c,So(d))})}function Oa(o,e){let r=l("textarea",{class:"spro-campo",rows:"5",maxlength:"1000","aria-label":"Observa\xE7\xF5es desta unidade"});r.value=e.observacoes;let a=Oo("Salvar",()=>void n()),t=to(o,{titulo:"Observa\xE7\xF5es desta unidade",icone:"nota",conteudo:[ko("Observa\xE7\xF5es",r,"Linhas que come\xE7am com # s\xE3o etiquetas e n\xE3o aparecem no painel."),So(a)]}),n=async()=>{await t.gravar(()=>o.op.alterarProcesso({observacoes:r.value.trim()}),[a])&&o.recarregar("dadosProcesso")}}var pc=(o,e)=>async()=>{let r=await o.op.formularioDoProcesso();return e==="assuntos"?{atuais:r.assuntos,negados:r.assuntosNegados,pesquisar:(a,t)=>r.pesquisarAssuntos(a,t)}:{atuais:r.interessados,negados:r.interessadosNegados,pesquisar:(a,t)=>r.pesquisarContatos(a,t)}};function La(o){zt(o,{titulo:"Interessados do processo",icone:"pessoa",nome:"interessado",nomePlural:"interessados",dica:"Digite o nome do contato para pesquisar.",carregar:pc(o,"interessados"),gravar:e=>o.op.alterarProcesso({interessados:e}),depois:()=>o.recarregar("dadosProcesso")})}function Ta(o){zt(o,{titulo:"Assuntos do processo",icone:"etiqueta",nome:"assunto",nomePlural:"assuntos",dica:"Digite o c\xF3digo ou parte da descri\xE7\xE3o do assunto.",carregar:pc(o,"assuntos"),gravar:e=>o.op.alterarProcesso({assuntos:e}),depois:()=>o.recarregar("dadosProcesso"),obrigatorio:"O processo precisa ter ao menos um assunto."})}var me=o=>{let e=mo(o,"dadosProcesso").dado;return e?.disponivel?e.valor:null},We=o=>!o.sigiloso&&!!me(o)?.editavel;async function ka(o,e){let r=me(o);if(!r)return;let a=!qo(r.especificacao,e);try{let t=await o.op.alterarProcesso({especificacao:Hs(r.especificacao,e).slice(0,100)});po(o,t.aplicado?e==="URGENTE"?a?"Marca de urg\xEAncia adicionada.":"Marca de urg\xEAncia removida.":a?"Marca de trancamento adicionada.":"Marca de trancamento removida.":t.resumo)}catch(t){po(o,To(t),7e3)}o.recarregar("dadosProcesso")}function Na(o,e,r=2){let a=mo(o,"dadosProcesso");return Xo(a,()=>o.recarregar("dadosProcesso"),t=>t.disponivel?e(t):[je(t.motivo,"Este dado")],r)}var uc={tipo:"descricao",titulo:"Especifica\xE7\xE3o",icone:"balaoPontos",desenhar(o){let e=mo(o,"dadosProcesso"),r=me(o),a=[];return r&&We(o)&&(a.push({icone:"alerta",rotulo:qo(r.especificacao,"URGENTE")?"Remover a marca de urg\xEAncia":"Marcar como urgente",ativa:qo(r.especificacao,"URGENTE"),aoClicar:()=>void ka(o,"URGENTE")}),o.usaTrancado&&a.push({icone:"cadeado",rotulo:qo(r.especificacao,"TRANCADO")?"Remover o trancamento":"Trancar para peticionamento intercorrente",ativa:qo(r.especificacao,"TRANCADO"),aoClicar:()=>void ka(o,"TRANCADO")}),a.push({icone:"lapis",rotulo:"Editar especifica\xE7\xE3o",aoClicar:()=>Ia(o,{especificacao:r.especificacao,observacoes:r.observacoes,nivel:r.nivel})})),{estado:e.estado,desenho:{acoes:a,corpo:Na(o,t=>[vo(Mo(o,t.valor.especificacao||"(sem especifica\xE7\xE3o)",`${qo(t.valor.especificacao,"URGENTE")?"urgente":""} ${qo(t.valor.especificacao,"TRANCADO")?"trancado":""}`.trim()))])}}}},mc={tipo:"tipo_procedimento",titulo:"Tipo de Processo",icone:"caixa",desenhar(o){let e=me(o),r=e?.tipo||o.arv.tipo;return{estado:"pronto",desenho:{acoes:e&&We(o)?[{icone:"lapis",rotulo:"Editar tipo de processo",aoClicar:()=>Ma(o,r)}]:[],corpo:[vo(Mo(o,r||"(n\xE3o informado)"))]}}}},fc={tipo:"nivel_acesso",titulo:"N\xEDvel de Acesso",icone:"globo",desenhar(o){let e=me(o),r=e?.nivel??o.arv.nivel,a=e?e.hipotese:o.arv.hipotese,t=r==="restrito"?`Restrito${a?`: ${a}`:""}`:r==="sigiloso"?"Sigiloso":Ei.publico;return{estado:"pronto",desenho:{icone:r==="restrito"?"cadeado":r==="sigiloso"?"semUsuario":"globo",acoes:e&&We(o)&&r!=="sigiloso"?[{icone:"lapis",rotulo:"Editar n\xEDvel de acesso",aoClicar:()=>Ca(o)}]:[],corpo:[vo(l("span",{class:`spro-p-nivel ${r}`,"aria-hidden":"true"},W(Ai[r],13)),Mo(o,t))]}}}},gc={tipo:"interessados",titulo:"Interessados",icone:"usuarios",desenhar(o){return{estado:mo(o,"dadosProcesso").estado,desenho:{acoes:me(o)&&We(o)?[{icone:"lapis",rotulo:"Editar interessados",aoClicar:()=>La(o)}]:[],corpo:Na(o,r=>r.valor.interessados.length?r.valor.interessados.map((a,t)=>{let n=r.valor.interessadosItens?.[t],i=n&&n.texto===a?n.id:void 0;return l("div",{class:"spro-p-linha interessado"},...js(a).map(s=>Mo(o,s)),l("button",{type:"button",class:"spro-p-acao spro-p-proc-do-interessado","aria-label":`Processos de ${a}`,onclick:()=>lc(o,{nome:a,...i?{id:i}:{},...r.valor.idTipo?{tipo:r.valor.idTipo}:{},...r.valor.tipo?{tipoNome:r.valor.tipo}:{}})},bo("lupa",16)))}):[Ee("Sem interessados.")])}}}},vc={tipo:"assuntos",titulo:"Assuntos",icone:"favorito",desenhar(o){return{estado:mo(o,"dadosProcesso").estado,desenho:{acoes:me(o)&&We(o)?[{icone:"lapis",rotulo:"Editar assuntos",aoClicar:()=>Ta(o)}]:[],corpo:Na(o,r=>r.valor.assuntos.length?r.valor.assuntos.map(a=>vo(Mo(o,a))):[Ee("Sem assuntos.")])}}}},hc={tipo:"observacoes",titulo:"Observa\xE7\xF5es",icone:"balao",desenhar(o){let e=mo(o,"dadosProcesso"),r=me(o);return{estado:e.estado,desenho:{acoes:r&&We(o)?[{icone:"lapis",rotulo:"Editar observa\xE7\xF5es desta unidade",aoClicar:()=>Oa(o,{especificacao:r.especificacao,observacoes:r.observacoes,nivel:r.nivel})}]:[],corpo:Na(o,a=>{let t=Bs(a.valor.observacoes,o.unidade.sigla,a.valor.observacoesOutras??[]);return t.length?t.map(n=>vo(Mo(o,`${n.unidade}: ${n.observacao}`))):[Fo("Sem observa\xE7\xF5es.")]})}}}};var gu=o=>`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`;function Ze(o,e){let r=l("div",{class:"spro-p-modal-lugar"}),a=to(o,{titulo:e?"Editar marcador":"Adicionar marcador",icone:"etiqueta",largura:520,conteudo:[r]});vu(o,a,r,e)}function vu(o,e,r,a){let t=a?wr(a.texto):{prazo:null,texto:""},n=[],i=ae({rotulo:"Marcador",vazio:"Escolher um marcador\u2026",dicaBusca:"Buscar marcador\u2026",limite:150,carregar:async()=>(n=await o.op.opcoesMarcador(),Xs(n,o.topo)),valor:()=>a?n.find(b=>b.texto===a.nome)?.valor:void 0}),s=se("Controlar prazo",!!t.prazo,b=>m.hidden=!b),c=se("Controlar vencimento (\u201CAt\xE9\u201D)",!!t.prazo?.vencimento,()=>{}),d=l("input",{type:"date",class:"spro-campo","aria-label":"Data do prazo"});d.value=t.prazo?.data??gu(o.agora());let p=l("input",{type:"time",class:"spro-campo","aria-label":"Hora do prazo"});p.value=t.prazo?.hora??"23:59";let m=l("div",{class:"spro-p-grade",hidden:!t.prazo},c.el,l("div",{class:"spro-p-par"},d,p)),u=l("textarea",{class:"spro-campo",rows:"3",maxlength:"200",placeholder:"Texto do marcador (opcional)"});u.value=t.texto;let f=Oo("Salvar",()=>void h()),h=async()=>{let b=n.find(x=>x.valor===i.valor());if(!b){e.erro("Escolha um marcador.");return}if(s.input.checked&&!d.value){e.erro("Informe a data do prazo.");return}let g=Ls({prazo:s.input.checked?{data:d.value,hora:p.value||"23:59",vencimento:c.input.checked}:null,texto:u.value}),E=await e.gravar(async()=>(a&&b.texto!==a.nome&&await o.op.desmarcar(a.nome),o.op.marcar({marcador:b.texto,texto:g})),[f]);return o.recarregar("marcador"),E};Jr(r,ko("Marcador",i.el),a?l("p",{class:"spro-p-nota spro-p-nota-marcador"},Ge(a.icone,13,o.topo),` Atual: ${a.nome}. Escolher outro troca o marcador.`):null,s.el,m,ko("Texto",u),So(f))}function hu(o,e){let{prazo:r}=wr(e);if(!r)return null;let a=Fe(r,o.agora());return l("span",{class:`spro-p-chip ${a.nivel}`},W("relogio",11),`${r.vencimento?"at\xE9 ":""}${xa(r)} \xB7 ${a.rotulo}`)}async function bu(o,e){if(await ce(o,`Remover o marcador \u201C${e.nome}\u201D deste processo?`,"Remover")){try{let r=await o.op.desmarcar(e.nome);po(o,r.resumo)}catch(r){po(o,r instanceof Error?r.message:"N\xE3o foi poss\xEDvel remover o marcador.",7e3)}o.recarregar("marcador")}}function xu(o,e,r){let{texto:a}=wr(e.texto),t=Mo(o,e.nome,"forte");return t.prepend(Ge(e.icone,15,o.doc)),vo(l("div",{class:"spro-p-marcador"},t,hu(o,e.texto),a?Mo(o,a,"suave"):null),r&&e.id?l("span",{class:"spro-p-acoes-linha"},qe({icone:"lapis",rotulo:`Editar o marcador ${e.nome}`,aoClicar:()=>Ze(o,e)}),qe({icone:"lixeira",rotulo:`Remover o marcador ${e.nome}`,perigo:!0,aoClicar:()=>void bu(o,e)})):null)}var bc={tipo:"marcador",titulo:"Marcador",icone:"etiquetas",desenhar(o){let e=mo(o,"marcador"),r=Ts(o.arv.pagina.html);return{estado:e.estado,desenho:{acoes:e.dado?.editavel?[{icone:"mais",rotulo:"Adicionar marcador",aoClicar:()=>Ze(o)}]:[],corpo:[...Xo(e,()=>o.recarregar("marcador"),a=>a.itens.length?a.itens.map(t=>xu(o,t,a.editavel)):[Ee("Sem marcador.")]),r?l("div",{class:"spro-p-prazo-nativo"},l("span",{class:`spro-p-chip ${r.nivel==="concluido"?"ok":r.nivel}`},W("relogio",11),`Prazo do SEI: ${r.data} (${r.estado})`)):null]}}}};var xc=[rc,tc,nc,bc,Js,uc,mc,fc,gc,vc,hc];var Ac=1e4;function Qe(o){if(!o.getElementById("frmArvore"))return null;try{return ft(ee(o))}catch{return null}}function fe(o,e=Ac){return new Promise(r=>{let a=Qe(o);if(a)return r(a);let n=o.defaultView?.MutationObserver??globalThis.MutationObserver,i=!1,s=u=>{i||(i=!0,d?.disconnect(),clearTimeout(m),clearInterval(p),r(u))},c=()=>{let u=Qe(o);u&&s(u)},d=typeof n=="function"&&o.documentElement?new n(c):null;d?.observe(o.documentElement,{childList:!0,subtree:!0});let p=setInterval(c,250),m=setTimeout(()=>s(null),e)})}var yc="data-spro-processo-raiz";function Au(o){for(let e of o.querySelectorAll(`[${yc}], [data-spro-slot="atividades"]`))e.remove()}function Pc(o){return xc.filter(e=>o.habilitados.has(e.tipo)&&!(o.sigiloso&&Es.has(e.tipo)))}function Dc(o){let e=new Set;for(let r of Pc(o))for(let a of kt[r.tipo])e.add(a);return o.sigiloso&&e.delete("dadosProcesso"),[...e]}function Ec(o){let e=o.doc;Do(e),Au(e);let r=e.getElementById("frmArvore")??e.body,a=wo(e),t=(x="")=>l("div",{class:`spro-p-raiz ${x}`.trim(),[yc]:"1",...a?{"data-tema":"escuro"}:{}}),n=t(),i=t("anotacoes"),s=l("div",{"data-spro-slot":"atividades",class:"spro-p-slot"}),c=e.getElementById("divConsultarAndamento");c?c.after(i):r.prepend(i);let d=e.getElementById("divRelacionados");d?d.before(s):i.after(s),r.append(n);let p=new Map,m=Pc(o),u=x=>Lt.indexOf(x);for(let x of m){let C=ys({tipo:x.tipo,titulo:x.titulo,icone:x.icone,aberto:ws(o.armazenamento,x.tipo),aoAlternar:O=>Ss(o.armazenamento,x.tipo,O)});p.set(x.tipo,{def:x,casca:C})}for(let x of[...Lt].sort((C,O)=>u(C)-u(O))){let C=p.get(x);C&&n.append(C.casca.el)}let f=p.get("anotacoes");f&&i.append(f.casca.el);let h=x=>{let C=p.get(x);if(!C)return;let O;try{O=C.def.desenhar(o)}catch(S){console.warn(`[SEI Pro] painel ${x}:`,S),O=null}C.casca.el.hidden=O===null,O&&C.casca.atualizar(O.estado,O.desenho)},b=x=>{if(x)h(x);else for(let C of p.keys())h(C)},g=o.loja.aoMudar(x=>{for(let[C,O]of p)kt[O.def.tipo].includes(x)&&h(C)});b();let E=Qo(e,()=>{let x=wo(e);for(let C of[n,i])x?C.setAttribute("data-tema","escuro"):C.removeAttribute("data-tema")});return{raiz:n,redesenhar:b,desmontar(){g(),E(),n.remove(),i.remove(),s.remove()}}}function wc(o,e,r={}){let a=Ec(o),t=!1,n=o.doc.defaultView,i=r.Observador??n?.MutationObserver??globalThis.MutationObserver,s=()=>{t=!1,!a.raiz.isConnected&&(a.desmontar(),a=Ec(o),e?.(a))},c=typeof i=="function"&&o.doc.body?new i(()=>{t||a.raiz.isConnected||(t=!0,setTimeout(s,30))}):null;return c?.observe(o.doc.body,{childList:!0,subtree:!0}),{atual:()=>a,parar(){c?.disconnect(),a.desmontar()}}}function Eu(){let o=globalThis,e=o.wrappedJSObject??o.window?.wrappedJSObject,r=o.exportFunction;return!e||typeof r!="function"?null:{pagina:e,exportFunction:a=>r(a,e)}}function yu(o,e){if(!e.pagina.Object)return o;let r=new e.pagina.Object;for(let[a,t]of Object.entries(o))t!==void 0&&(r[a]=t);return r}function Sc(o,e,r,a,t=Eu()){if(!t)return r?o.request(e,r,a):o.request(e,a);let n=null,{pagina:i,exportFunction:s}=t,c=s(p=>new i.Promise(s(m=>{a(p).then(u=>{n={ok:!0,valor:u},m()},u=>{n={ok:!1,erro:u},m()})}))),d=r?o.request(e,yu(r,t),c):o.request(e,c);return Promise.resolve(d).then(()=>{let p=n;if(!p)throw new Error("trava: o gerente de travas soltou sem rodar a fun\xE7\xE3o");if(p.ok)return p.valor;throw p.erro})}var Pu="seipro-historico-sessao",$t="seiProHistoricoRestauro",Du=600*1e3,Ic;function qt(){if(Ic!==void 0)return Ic;try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function Cc(o,e,r=Date.now()){try{let a={host:o,tipo:e.tipo,pagina:e.pagina,em:r};qt()?.setItem($t,JSON.stringify(a))}catch{}}function _a(){try{qt()?.removeItem($t)}catch{}}function Ht(o,e=Date.now()){try{let r=qt()?.getItem($t);if(!r)return null;let a=JSON.parse(r);return a.host!==o||typeof a.tipo!="string"||typeof a.pagina!="string"||typeof a.em!="number"||e-a.em>Du?null:{tipo:a.tipo,pagina:a.pagina}}catch{return null}}var Mc=Promise.resolve();function Oc(o,e){let r=typeof navigator<"u"?navigator.locks:void 0;if(r?.request)return Sc(r,Pu,e?{signal:e}:null,()=>o()).catch(n=>{throw oe(n)});let a=Mc.then(()=>{if(e?.aborted)throw oe(new DOMException("cancelado","AbortError"));return o()});return Mc=a.catch(()=>{}),a}var wu={resumido:"R",completo:"P",total:"T"};var Su=2e3;function Lc(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase()}function Iu(o){let e=[...o.querySelectorAll("td")],r=H(e[0]),a=e[1]?.querySelector("a")?.getAttribute("title")??"",t=e[2]?.querySelector("a")?.getAttribute("title")??"",n=H(e[3]),i={data:r,unidade:H(e[1]),...a?{unidadeNome:a}:{},usuario:H(e[2]),descricao:n},s=oa(r);s&&(i.dataISO=s),t&&(i.usuarioNome=t),o.classList.contains("andamentoAberto")&&(i.aberto=!0);let c=e[3]?.querySelector("a.ancoraHistoricoProcesso");if(c){let d=H(c);/^\d+$/.test(d)&&(i.nrSei=d);let p=so(c.getAttribute("href")??"").get("id_documento");p&&(i.idDocumento=p)}if(Lc(n).startsWith(Lc(No.remetidoPrefixo))){let d=e[3]?.querySelector("a.ancoraSigla"),p=H(d);p&&(i.unidadeCitada=p);let m=d?.getAttribute("title")??"";m&&(i.unidadeCitadaNome=m)}return i}function Bt(o){let e=o.doc.querySelector("#tblHistorico"),r=Number(/\((\d+)\s+registro/.exec(H(e?.querySelector("caption")))?.[1]??0);return{itens:[...e?.querySelectorAll("tr")??[]].filter(t=>t.querySelector("td")).map(Iu),total:r}}function Mu(o){if(o.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let e=fo(o,"procedimento_consultar_historico")??lo(o.pagina.html,"procedimento_consultar_historico");if(!e)throw new L("SEI_ACAO_INDISPONIVEL","O hist\xF3rico deste processo n\xE3o est\xE1 dispon\xEDvel.");return e}function Ye(o,e){return o.doc.querySelector(`#frmProcedimentoHistorico input[name="${e}"]`)?.getAttribute("value")??""}function Ra(o){let e=/\((\d+)\s+registros?\s*-\s*\d+\s+a\s+(\d+)\)/.exec(H(o.doc.querySelector("#tblHistorico caption")));if(e)return Number(e[2])<Number(e[1]);if([...o.doc.querySelectorAll("#lnkInfraProximaPaginaSuperior, #lnkInfraProximaPaginaInferior")].some(t=>!t.classList.contains("disabled")&&t.getAttribute("aria-disabled")!=="true"))return!0;let a=[...o.doc.querySelectorAll("#selInfraPaginacaoSuperior option")];return a.length>0&&!a[a.length-1].hasAttribute("selected")}function Tc(o){return[o.dataISO||o.data,o.unidade,o.usuario,o.descricao].join("|")}function Cu(o,e,r,a){if(!o||!e||!r||o.hash!==e||!o.andamentos.length||o.andamentos.length!==o.total||!a.length)return null;let t=r-o.total;if(t<0)return null;let n=Math.min(10,o.andamentos.length);for(let i=0;i<=t&&i+n<=a.length;i+=1){let s=!0;for(let c=0;c<n;c+=1)if(Tc(a[i+c])!==Tc(o.andamentos[c])){s=!1;break}if(s)return[...a.slice(0,i),...o.andamentos]}return null}async function Ou(o,e,r){try{r.sinal?.throwIfAborted();let a=await o.http.obter(e,{sinal:r.sinal}),t=await Lu(o,a,r);return t||await Oc(()=>Tu(o,e,r),r.sinal)}catch(a){throw oe(a)}}async function Lu(o,e,r){if(!e.doc.querySelector("#frmProcedimentoHistorico")||!e.doc.querySelector("#tblHistorico")||(Ye(e,"hdnTipoHistorico")||"R")!==r.tipo||(Ye(e,"hdnInfraPaginaAtual")||"0")!=="0"||Ht(o.http.base.host))return null;let{itens:a,total:t}=Bt(e);return Ra(e)&&a.length<r.limite&&!await r.pararQuando?.(a)?null:(r.aoProgresso?.(1,1),{andamentos:a,total:t||a.length,hash:Ye(e,"hdnInfraHashCriterios"),completo:t?a.length>=t:!Ra(e),aproveitouCache:!1})}async function kc(o,e,r){await eo.de(e,"#frmProcedimentoHistorico",o.http).definir({hdnTipoHistorico:r.tipo,hdnInfraPaginaAtual:r.pagina}).enviar()}async function Tu(o,e,r){let a=o.http.base.host,t=await o.http.obter(e,{sinal:r.sinal});if(!t.doc.querySelector("#frmProcedimentoHistorico"))throw new L("SEI_VERSAO_NAO_SUPORTADA","A tela do SEI n\xE3o \xE9 a do hist\xF3rico do processo.",H(t.doc.querySelector("title")));let n=Ht(a);if(n){try{await kc(o,t,n),_a()}catch{}t=await o.http.obter(e,{sinal:r.sinal})}let i={tipo:Ye(t,"hdnTipoHistorico")||"R",pagina:Ye(t,"hdnInfraPaginaAtual")||"0"},s=i,c=!1,d=async(p,m)=>{c||(Cc(a,i),c=!0);let u={tipo:r.tipo,pagina:String(m)},f=await eo.de(p,"#frmProcedimentoHistorico",o.http).definir({hdnTipoHistorico:u.tipo,hdnInfraPaginaAtual:u.pagina}).enviar({sinal:r.sinal});return s=u,f};try{let p=i.tipo===r.tipo&&i.pagina==="0"?t:await d(t,0);if(!p.doc.querySelector("#tblHistorico"))throw new L("SEI_RESPOSTA_INESPERADA","O SEI n\xE3o devolveu a tabela de andamentos.",H(p.doc.querySelector("title")));let m=Bt(p),u=Ye(p,"hdnInfraHashCriterios"),f=m.total,h=f?Math.min(f,r.limite):r.limite,b=Cu(r.cache,u,f,m.itens);if(b)return r.aoProgresso?.(1,1),{andamentos:b,total:f,hash:u,completo:!0,aproveitouCache:!0};let g=[...m.itens],E=m.itens.length,x=p.doc.querySelectorAll("#selInfraPaginacaoSuperior option").length,C=x>0?x:f>E&&E>0?Math.ceil(f/E):1;r.aoProgresso?.(1,C);for(let S=1;g.length<h&&Ra(p)&&S<Su&&!await r.pararQuando?.(g);S+=1){p=await d(p,S);let I=Bt(p);if(!I.itens.length)break;g.push(...I.itens),r.aoProgresso?.(S+1,Math.max(C,S+1))}let O=f?g.length>=f:!Ra(p);return{andamentos:g,total:f||g.length,hash:u,completo:O,aproveitouCache:!1}}finally{if(c)if(s.tipo!==i.tipo||s.pagina!==i.pagina)try{await kc(o,t,i),_a()}catch{}else _a()}}var ye=new Map;function ku(o,e){return`${o.http.base.host}|${so(e).get("id_procedimento")??e}`}function Nu(o,e,r={}){if(r.sinal?.aborted)return Promise.reject(new L("CANCELADO","Opera\xE7\xE3o cancelada."));let a=ku(o,e),t=r.pararQuando&&!ye.has(a)?`${a}|parcial`:a,n=ye.get(t);if(!n){let s=new AbortController,c=new Set,d={promessa:void 0,controle:s,interessados:0,progresso:c,ultimo:null};d.promessa=Ou(o,e,{tipo:wu.completo,limite:r.limite??Number.POSITIVE_INFINITY,sinal:s.signal,cache:r.cache,pararQuando:r.pararQuando,aoProgresso:(p,m)=>{d.ultimo=[p,m];for(let u of c)u(p,m)}}).finally(()=>{ye.get(t)===d&&ye.delete(t)}),d.promessa.catch(()=>{}),ye.set(t,d),n=d}let i=n;return i.interessados+=1,r.aoProgresso&&(i.progresso.add(r.aoProgresso),i.ultimo&&r.aoProgresso(i.ultimo[0],i.ultimo[1])),new Promise((s,c)=>{let d=!1,p=()=>{d=!0,r.aoProgresso&&i.progresso.delete(r.aoProgresso),r.sinal?.removeEventListener("abort",m)},m=()=>{if(d)return;p(),i.interessados-=1;let u=new L("CANCELADO","Opera\xE7\xE3o cancelada.");if(i.interessados>0){c(u);return}ye.get(t)===i&&ye.delete(t),i.controle.abort(),i.promessa.then(()=>c(u),()=>c(u))};r.sinal?.addEventListener("abort",m,{once:!0}),i.promessa.then(u=>{d||(p(),s(u))},u=>{d||(p(),c(oe(u)))})})}function Nc(o,e,r={}){return Nu(o,Mu(e),r)}var Ko=class{porId=new Map;constructor(e){for(let r of e)this.porId.set(r.id,r)}obter(e){return this.porId.get(e)??null}todos(){return[...this.porId.values()]}somar(e){this.porId.has(e.id)||this.porId.set(e.id,e)}tamanho(){return this.porId.size}somarDaPasta(e){if(!e?.includes("infraArvoreNo"))return 0;let r=0;try{for(let a of Zn({html:e}))this.porId.set(a.id,a),r+=1}catch{}return r}lerDoIframe(e){try{let a=e.getElementById("ifrPasta")?.contentDocument;return a?this.somarDaPasta(_u(a)):0}catch{return 0}}acompanharPastas(e,r){let a=e.getElementById("ifrPasta");if(!a)return()=>{};let t=()=>{this.lerDoIframe(e)>0&&r?.()};return a.addEventListener("load",t),()=>a.removeEventListener("load",t)}};function Uo(o,e){if(!o?.startsWith(e))return null;let r=o.slice(e.length);return/^\d+(?:-\d+)?$/.test(r)?r:null}function _u(o){let e=[],r=a=>{for(let t of Array.from(a.childNodes))t.nodeType===8?e.push(t.data):t.nodeType===1&&r(t)};return r(o),e.join(`
`)}async function Rc(o,e,r){let a=await o.arvore(e,{sinal:r});if(a.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");return a}function zc(o,e,r){let a=fo(o,e);if(!a)throw new L("SEI_ACAO_INDISPONIVEL",`"${r}" n\xE3o est\xE1 dispon\xEDvel no processo ${o.protocolo} (processo fechado na unidade ou sem permiss\xE3o).`);return a}var $c=o=>e=>so(e.url).get("acao")!==o;async function Ru(o,e,r,a){let t=await o.http.obter(zc(e,r.acao,r.nomeAcao),{sinal:a,aceitarValidacao:!0});if(t.doc.querySelector(r.form))return eo.de(t,r.form,o.http);let n=(r.formularios??[]).map(i=>lo(t.html,i)).find(Boolean);if(!n)throw new L("SEI_VERSAO_NAO_SUPORTADA",`A tela "${r.nomeAcao}" n\xE3o tem o formul\xE1rio esperado.`);return eo.abrir(o.http,n,r.form,{sinal:a,aceitarValidacao:!0})}async function Vt(o,e,r,a){let t=await Rc(o,e,a.sinal),n=await Ru(o,t,r,a.sinal),i=r.preparar(n),s={alvo:t.protocolo,mudancas:i,aplicado:!1,resumo:""};return i.length?a.aplicar?(await n.enviar({sinal:a.sinal,botao:r.botao,operacao:`${r.nomeAcao} em ${t.protocolo}`,sucesso:r.sucesso??$c(r.acao)}),o.invalidar(t.idProcedimento),{...s,aplicado:!0,resumo:r.resumo(t.protocolo).replace(/^Vai /,"")}):{...s,resumo:r.resumo(t.protocolo)}:{...s,resumo:"Nada a alterar: j\xE1 est\xE1 assim."}}function za(o,e,r,a){return Vt(o,e,{acao:"anotacao_registrar",nomeAcao:"Anota\xE7\xF5es",form:"#frmAnotacaoCadastro",botao:"sbmRegistrarAnotacao",preparar:t=>{let n=r.texto.slice(0,500),i=yo("Anota\xE7\xE3o",t.valor("txaDescricao"),n),s=t.valor("chkSinPrioridade")?"sim":"n\xE3o",c=n?r.prioridade===void 0?s:r.prioridade?"sim":"n\xE3o":"n\xE3o";return t.definir({txaDescricao:n,chkSinPrioridade:c==="sim"?"on":null}),[...i,...yo("Prioridade",s,c)]},resumo:t=>r.texto?`Anota\xE7\xE3o definida em ${t}.`:`Anota\xE7\xE3o removida de ${t}.`},a)}function qc(o,e,r,a){return Vt(o,e,{acao:"procedimento_atribuicao_cadastrar",nomeAcao:"Atribuir Processo",form:"#frmAtividadeAtribuir",botao:"sbmSalvar",preparar:t=>{let n=t.opcoes("selAtribuicao").find(d=>d.valor===t.valor("selAtribuicao")&&d.valor!=="null")?.texto??"";if(r===null)return t.definir({selAtribuicao:"null"}),[{campo:"Atribui\xE7\xE3o",antes:n||"(atribui\xE7\xE3o atual)",depois:"(nenhuma)"}];let i=Eo(r),s=t.opcoes("selAtribuicao").filter(d=>d.valor!=="null"),c=s.find(d=>d.valor===r)??s.find(d=>Eo(d.texto.split(" - ")[0])===i)??s.find(d=>Eo(d.texto.split(" - ").slice(1).join(" - "))===i)??(s.filter(d=>Eo(d.texto).includes(i)).length===1?s.find(d=>Eo(d.texto).includes(i)):void 0);if(!c)throw new L("ARGUMENTO_INVALIDO",`Usu\xE1rio "${r}" n\xE3o encontrado (ou amb\xEDguo) na unidade.`,s.map(d=>d.texto).join(" | "));return t.definir({selAtribuicao:c.valor}),yo("Atribui\xE7\xE3o",n,c.texto)},resumo:t=>r?`Processo ${t} atribu\xEDdo.`:`Atribui\xE7\xE3o removida de ${t}.`},a)}function Hc(o,e,r,a){return Vt(o,e,{acao:"acompanhamento_gerenciar",nomeAcao:"Acompanhamento Especial",form:"#frmAcompanhamentoCadastro",formularios:["acompanhamento_alterar","acompanhamento_cadastrar"],botao:"sbmCadastrarAcompanhamento",sucesso:t=>!t.doc.querySelector("#frmAcompanhamentoCadastro"),preparar:t=>{let n=[],i=!t.valor("hdnIdAcompanhamento");if(r.grupo!==void 0){let s=t.opcoes("selGrupoAcompanhamento").find(d=>d.valor===t.valor("selGrupoAcompanhamento")&&d.valor!=="null")?.texto??"",c=r.grupo?t.escolher("selGrupoAcompanhamento",r.grupo):(t.definir({selGrupoAcompanhamento:"null"}),{texto:""});n.push(...yo("Grupo",s,c.texto))}return r.observacao!==void 0&&(n.push(...yo("Observa\xE7\xE3o",t.valor("txaObservacao"),r.observacao)),t.definir({txaObservacao:r.observacao.slice(0,500)})),i&&n.unshift({campo:"Acompanhamento especial",antes:"",depois:"incluir"}),n},resumo:t=>`Acompanhamento especial registrado em ${t}.`},a)}async function zu(o,e,r){let a=zc(e,"andamento_marcador_gerenciar","Gerenciar Marcador");return o.http.obter(a,{sinal:r,aceitarValidacao:!0})}function _c(o){return[...o.doc.querySelectorAll("#tblMarcadores tr")].filter(r=>r.querySelector("input[type=checkbox]")).map(r=>{let a=[...r.querySelectorAll("td")];return{id:r.querySelector("input[type=checkbox]")?.getAttribute("value")??"",marcador:H(a[1]),texto:H(a[2]),usuario:H(a[3]),data:H(a[4])}})}async function Ft(o,e,r,a){let t=await Rc(o,e,a.sinal),n=await zu(o,t,a.sinal),i=_c(n),s=Eo(r.marcador),c=i.find(u=>Eo(u.marcador)===s),d={alvo:t.protocolo,mudancas:[],aplicado:!1,resumo:""};if(r.remover){if(!c)return{...d,resumo:`O processo ${t.protocolo} n\xE3o tem o marcador "${r.marcador}".`};if(d.mudancas=[{campo:"Marcador",antes:`${c.marcador}${c.texto?`: ${c.texto}`:""}`,depois:""}],!a.aplicar)return{...d,resumo:`Vai remover o marcador "${c.marcador}" de ${t.protocolo}.`};let u=lo(n.html,"andamento_marcador_remover");if(!u)throw new L("SEI_ACAO_INDISPONIVEL","A tela de marcadores n\xE3o oferece remo\xE7\xE3o.");let f=eo.de(n,"#frmGerenciarMarcador",o.http);f.definir({hdnInfraItemId:c.id,hdnInfraItensSelecionados:c.id});let h=await o.http.enviar(u,f.pares(),{sinal:a.sinal,aceitarValidacao:!0});if(_c(h).some(b=>b.id===c.id))throw new L("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o removeu o marcador "${c.marcador}".`);return o.invalidar(t.idProcedimento),{...d,aplicado:!0,resumo:`Marcador "${c.marcador}" removido de ${t.protocolo}.`}}let p;if(n.doc.querySelector("#frmAndamentoMarcadorCadastro"))p=eo.de(n,"#frmAndamentoMarcadorCadastro",o.http);else{let u=lo(n.html,"andamento_marcador_cadastrar");if(!u)throw new L("SEI_VERSAO_NAO_SUPORTADA","Esta vers\xE3o do SEI n\xE3o tem a tela de marcadores esperada (4.1 ou superior).");p=await eo.abrir(o.http,u,"#frmAndamentoMarcadorCadastro",{sinal:a.sinal})}let m=p.escolher("selMarcador",r.marcador);return p.definir({hdnIdMarcador:m.valor,txaTexto:(r.texto??c?.texto??"").slice(0,250)}),d.mudancas=c?yo(`Texto do marcador ${m.texto}`,c.texto,r.texto):[{campo:"Marcador",antes:"",depois:`${m.texto}${r.texto?`: ${r.texto}`:""}`}],d.mudancas.length?a.aplicar?(await p.enviar({sinal:a.sinal,botao:"sbmSalvar",operacao:`o marcador em ${t.protocolo}`,sucesso:$c("andamento_marcador_cadastrar")}),o.invalidar(t.idProcedimento),{...d,aplicado:!0,resumo:`Marcador "${m.texto}" aplicado em ${t.protocolo}.`}):{...d,resumo:`Vai marcar ${t.protocolo} com "${m.texto}".`}:{...d,resumo:"Nada a alterar: o marcador j\xE1 est\xE1 assim."}}function $u(o){let e=H(o.doc.querySelector(".pesquisaBarra")),r=Number((/de\s+([\d.]+)\s*$/.exec(e)??/([\d.]+)\s+resultados?\s*$/i.exec(e)??[])[1]?.replace(/\./g,"")??0),a=[];for(let t of o.doc.querySelectorAll("table.pesquisaResultado tr.pesquisaTituloRegistro")){let n=t.querySelector("td.pesquisaTituloEsquerda"),i=[...n?.querySelectorAll("a.protocoloNormal")??[]].find(g=>(g.getAttribute("href")??"").includes("procedimento_trabalhar")),s=t.querySelector("td.pesquisaTituloDireita a"),c=t.nextElementSibling,d=c?.nextElementSibling,p=g=>H([...d?.querySelectorAll("td.pesquisaMetatag")??[]].find(E=>H(E).startsWith(g))).replace(/^[^:]+:\s*/,""),m=s?.getAttribute("title")??"",u=g=>[...d?.querySelectorAll("td.pesquisaMetatag")??[]].find(E=>H(E).startsWith(g))?.querySelector("a"),f=u("Unidade"),h=u("Usu"),b=so(i?.getAttribute("href")??"").get("id_procedimento")??void 0;a.push({protocolo:H(i),...b?{idProcedimento:b}:{},tipoProcesso:i?.getAttribute("title")??H(n?.querySelector("span")).replace(/\s*N\u00BA\s*$/,""),...s?{documento:{numero:H(s),tipo:m}}:{},trecho:H(c?.querySelector("td.pesquisaSnippet")).replace(/\s*\.\.\.\s*$/,""),unidade:p("Unidade"),...f?.getAttribute("title")?{unidadeNome:f.getAttribute("title")}:{},usuario:p("Usu"),...h?.getAttribute("title")?{usuarioNome:h.getAttribute("title")}:{},data:p("Inclus")||p("Data")})}return{itens:a,total:r||a.length}}async function Bc(o,e,r){if(!e.interessadoId)throw new L("ARGUMENTO_INVALIDO","Informe o interessado.");let a=Math.max(0,Math.floor(e.inicio??0)),t=await eo.abrir(o.http,o.linkMenu("protocolo_pesquisar"),"#frmPesquisaProtocolo",{sinal:r});t.definir({rdoPesquisarEm:"P",hdnIdContato:e.interessadoId,chkSinTramitacao:e.tramitadoNaUnidade?"S":null,hdnInicio:String(a)}),e.tipoProcesso&&t.escolher("selTipoProcedimentoPesquisa",e.tipoProcesso);let n=await t.enviar({sinal:r,botao:"sbmPesquisar",aceitarValidacao:!0}),i=so(n.url).get("acao");if(i==="procedimento_trabalhar"){let d=H(n.doc.querySelector("title")).replace(/^SEI\s*-\s*/,""),p=so(n.url).get("id_procedimento")??void 0;return{total:1,inicio:0,processos:[{protocolo:d,...p?{idProcedimento:p}:{},tipoProcesso:"",trecho:"",unidade:"",usuario:"",data:""}]}}if(i!=="protocolo_pesquisar")throw new L("SEI_RESPOSTA_INESPERADA","A pesquisa do SEI n\xE3o respondeu como esperado.");let{itens:s,total:c}=$u(n);return{total:s.length?c:0,inicio:a,processos:s}}function $a(o,e){let r=o.valor(e);return o.opcoes(e).find(a=>a.valor===r&&r!=="null")?.texto??""}async function Fc(o,e,r){let a=fo(e,"procedimento_alterar"),t=a??fo(e,"procedimento_consultar");if(!t)throw new L("SEI_ACAO_INDISPONIVEL",`O SEI n\xE3o oferece a consulta do processo ${e.protocolo} para voc\xEA.`);return{form:await eo.abrir(o,t,"#frmProcedimentoCadastro",r),editavel:!!a}}function Xe(o){return o.map(e=>e.texto).filter(Boolean)}var qu={0:"publico",1:"restrito",2:"sigiloso"};async function Uc(o,e,r){let{form:a,editavel:t}=await Fc(o,e,r),n=qu[a.valor("rdoNivelAcesso")??""]??e.nivel,i=n==="publico"?void 0:$a(a,"selHipoteseLegal").trim()||e.hipotese,s=(a.valor("hdnIdTipoProcedimento")??"").trim(),c=(a.valor("hdnDtaGeracao")??a.valor("txtDtaGeracaoExibir")??"").trim();return{nivel:n,...i?{hipotese:i}:{},tipo:$a(a,"selTipoProcedimento")||e.tipo,...s?{idTipo:s}:{},especificacao:a.valor("txtDescricao")??"",assuntos:Xe(a.itensLupa("selAssuntos")),interessados:Xe(a.itensLupa("selInteressadosProcedimento")),assuntosItens:a.itensLupa("selAssuntos"),interessadosItens:a.itensLupa("selInteressadosProcedimento"),observacoes:a.valor("txaObservacoes")??"",observacoesOutras:Hu(a),editavel:t,...c?{autuacao:c}:{}}}function Hu(o){let e=[];for(let r of o.pagina.doc.querySelectorAll("#divObservacoesOutras tbody tr")){let a=[...r.querySelectorAll("td")],t=H(a[0]);t&&e.push({unidade:t,observacao:H(a[1])})}return e}function Vc(o,e,r,a){let t=new Set(e.map(n=>n.id));for(let n of o){let i=r.get(n.id);if(i!==void 0&&!t.has(n.id))throw new L("ARGUMENTO_INVALIDO",`${a} "${n.texto}" n\xE3o pode ser removido porque foi adicionado pela unidade ${i}.`)}}async function Gc(o,e,r,a){let t=await o.arvore(e,{sinal:a.sinal});if(t.nivel==="sigiloso")throw new L("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let{form:n,editavel:i}=await Fc(o.http,t,{sinal:a.sinal});if(!i)throw new L("SEI_ACAO_INDISPONIVEL",`O processo ${t.protocolo} n\xE3o est\xE1 aberto na sua unidade.`);let s=[];if(r.especificacao!==void 0&&(s.push(...yo("Especifica\xE7\xE3o",n.valor("txtDescricao"),r.especificacao)),n.definir({txtDescricao:r.especificacao.slice(0,100)})),r.tipo!==void 0){let d=$a(n,"selTipoProcedimento"),p=n.escolher("selTipoProcedimento",r.tipo);n.definir({hdnIdTipoProcedimento:p.valor}),s.push(...yo("Tipo",d,p.texto))}if(r.nivel!==void 0){let d=Oe[n.valor("rdoNivelAcesso")??""]??"";n.definir({rdoNivelAcesso:Ce[r.nivel]}),s.push(...yo("N\xEDvel de acesso",d,Oe[Ce[r.nivel]])),r.nivel==="publico"&&n.definir({selHipoteseLegal:"null"})}if(r.hipotese!==void 0){let d=$a(n,"selHipoteseLegal"),p=n.valor("rdoNivelAcesso")||Ce.restrito,m=Me(await Le(o,n,p,a.sinal),r.hipotese,"Hip\xF3tese legal");n.definir({selHipoteseLegal:m.id}),s.push(...yo("Hip\xF3tese legal",d,m.texto))}if(n.valor("rdoNivelAcesso")==="1"&&(n.valor("selHipoteseLegal")??"null")==="null")throw new L("ARGUMENTO_INVALIDO","Processo restrito exige hip\xF3tese legal. Informe a hip\xF3tese.");if(r.observacoes!==void 0&&(s.push(...yo("Observa\xE7\xF5es da unidade",n.valor("txaObservacoes"),r.observacoes)),n.definir({txaObservacoes:r.observacoes})),r.interessados!==void 0){let d=n.itensLupa("selInteressadosProcedimento");Vc(d,r.interessados,Te(n.pagina.html,"interessado"),"Interessado"),s.push(...yo("Interessados",Xe(d).join("; "),Xe(r.interessados).join("; "))),n.definirLupa("selInteressadosProcedimento",r.interessados)}if(r.assuntos!==void 0){if(!r.assuntos.length)throw new L("ARGUMENTO_INVALIDO","Informe os assuntos: o processo precisa ter ao menos um.");let d=n.itensLupa("selAssuntos");Vc(d,r.assuntos,Te(n.pagina.html,"assunto"),"Assunto"),s.push(...yo("Assuntos",Xe(d).join("; "),Xe(r.assuntos).join("; "))),n.definirLupa("selAssuntos",r.assuntos)}let c={alvo:t.protocolo,mudancas:s,aplicado:!1,resumo:""};return s.length?a.aplicar?(n.definir({hdnFlagProcedimentoCadastro:"2"}),await n.enviar({sinal:a.sinal,operacao:`a altera\xE7\xE3o do processo ${t.protocolo}`,sucesso:d=>so(d.url).get("acao")!=="procedimento_alterar"}),o.invalidar(t.idProcedimento),{...c,aplicado:!0,resumo:`Processo ${t.protocolo} alterado.`}):{...c,resumo:`${s.length} campo(s) a alterar.`}:{...c,resumo:"Nada a alterar: os valores j\xE1 s\xE3o esses."}}function jc(o,e,r){let a=e.protocolo,t=n=>r.enfileirar(()=>n({aplicar:!0}));return{atribuir:n=>t(i=>qc(o,a,n,i)),anotar:n=>t(i=>za(o,a,n,i)),alternarItemDaAnotacao:n=>t(async i=>{let s=await fr(o.http,e);return za(o,a,{texto:_s(s?.texto??"",n),prioridade:s?.prioridade??!1},i)}),alternarPrioridadeDaAnotacao:()=>t(async n=>{let i=await fr(o.http,e);return i?za(o,a,{texto:i.texto,prioridade:!i.prioridade},n):{alvo:a,mudancas:[],aplicado:!1,resumo:"N\xE3o h\xE1 anota\xE7\xE3o."}}),acompanhar:n=>t(i=>Hc(o,a,n,i)),marcar:n=>t(i=>Ft(o,a,n,i)),desmarcar:n=>t(i=>Ft(o,a,{marcador:n,remover:!0},i)),alterarProcesso:n=>t(i=>Gc(o,a,n,i)),opcoesAtribuicao:()=>Fi(o.http,e),opcoesMarcador:()=>Ui(o.http,e),opcoesAcompanhamento:()=>Gi(o.http,e),formularioDoProcesso:()=>ji(o,e),processosDoInteressado:(n,i)=>Bc(o,n,i)}}async function Wc(o,e={}){if(o.sigiloso)throw new ve;let r=e.aoProgresso?{aoProgresso:e.aoProgresso}:{},a=await de(o),t=o.unidade.sigla,n=Bu(o.nomesDeBlocos),i=s=>ra(s,t).map(c=>c.numero);if(a?.vale&&!e.atualizar&&!await It(o,a.historico.coletadoEm))await na(o,a.historico);else if(e.todos)await Ne(o,{forcar:!0,...r});else{let s=a?.historico;await n.ler();let c=await o.coletarHistorico({...r,cache:s?{hash:s.hash,total:s.total,andamentos:s.andamentos}:null,pararQuando:async u=>{let f=i(u);return f.some(n.conhece)?!0:f.length?(await n.consultar(),f.some(n.conhece)):!1}}),d=i(c.andamentos),p=d.findIndex(n.conhece),m=o.agora().getTime();if(c.completo)await o.loja.guardarHistorico({coletadoEm:m,hash:c.hash,total:c.total,andamentos:c.andamentos});else if(p<0)throw new Error("O hist\xF3rico veio incompleto.");ta(o,c.completo?d:d.slice(0,p+1),c.completo,m,n.nomes())}await Vu(o,n)}function Bu(o){let e={},r=null;return{ler:async()=>{e={...await o.ler(),...e}},nomes:()=>e,conhece:t=>t in e,consultar(){return r??=o.consultar().then(t=>{e={...e,...t}},()=>{}),r}}}async function Vu(o,e){let r=o.loja.ler("blocoInterno").dado;if(!r?.blocos.some(t=>t.foraDaLista))return;await e.consultar(),await e.ler();let a=o.loja.ler("blocoInterno").dado??r;ta(o,a.blocos.map(t=>t.numero),a.completo,a.coletadoEm,e.nomes())}var Cr=class extends ea{constructor(r,a,t){super(r,t);this.daTela=a}async arvore(){return this.daTela()}async localizar(r,a){let t=this.daTela(),n=r.trim(),i=n.replace(/\D/g,"");if(n===t.protocolo)return{idProcedimento:t.idProcedimento,linkArvore:t.linkProcesso};let s=i?t.documentos.find(c=>c.numero.replace(/\D/g,"")===i):void 0;return s?{idProcedimento:t.idProcedimento,idDocumento:s.id,linkArvore:t.linkProcesso}:super.localizar(r,a)}};function qa(o,e){return`${o}|${e}`}function Ke(o){let e=mr(ee(o));return{host:e.host,login:e.usuario.login.toLowerCase(),unidade:{id:e.unidade.id,sigla:e.unidade.sigla}}}function Zc(o){let e=new Cr(o.doc.location?.href??"https://sei.invalido/sei/controlador.php",()=>o.arv,()=>ee(o.topo)),r=new Ko(o.arv.documentos);r.lerDoIframe(o.doc),r.acompanharPastas(o.doc);let a={doc:o.doc,topo:o.topo,arv:o.arv,documentos:r,idProcedimento:o.arv.idProcedimento,protocolo:o.arv.protocolo,host:o.host,login:o.login,unidade:o.unidade,sigiloso:o.arv.nivel==="sigiloso",acoes:aa(o.arv),loja:o.loja,habilitados:o.habilitados,armazenamento:o.armazenamento,consultasDesativadas:o.consultasDesativadas,reaberturaProgramada:o.reaberturaProgramada,usaTrancado:o.usaTrancado,agora:o.agora??(()=>new Date),op:o.op??jc(e,o.arv,o.loja),recarregar:o.recarregar,coletarHistorico:o.coletarHistorico??(t=>Nc(e,o.arv,t)),nomesDeBlocos:ti({area:o.areaBlocos,chave:Hr(o.host,o.unidade.id),listar:()=>Jn(e,"interno")}),aoPedirBlocoInterno:async()=>!1};return a.aoPedirBlocoInterno=o.aoPedirBlocoInterno??(async t=>{try{return await Wc(a,t),!0}catch{return!1}}),a}var Pe="data-spro-pasta",Ha="data-spro-pastas-fila",Fu=500,Uu=15e3,Ut=60,Gu=3,ju=3e4,Wu=300,Zu=/^anchor(PASTA\d+)$/;function Qu(o,e){let r=e.replace("PASTA",""),a=o.getElementById(`spanAGUARDE${r}`);return a?a.textContent??"":null}function Jo(o,e){if(!o.getElementById(`anchor${e}`))return"ausente";let r=o.getElementById(`div${e}`);if(!r)return"pendente";if(r.querySelector('a[id^="anchor"]:not([id*="AGUARDE"])'))return"carregada";let a=Qu(o,e);if(a===null)return r.children.length>0?"carregada":"pendente";let t=Po(a);return t.startsWith("nenhum protocolo")?"carregada":t.startsWith("erro")||t.startsWith("nao foi possivel")?"falhou":"pendente"}function Ba(o,e){let r=o.getElementById(`div${e}`);return r?.style.display==="block"?!0:r?.style.display==="none"?!1:/minus/.test(o.getElementById(`join${e}`)?.getAttribute("src")??"")}function De(o){let e=[];for(let r of o.querySelectorAll('a[id^="anchorPASTA"]')){let a=Zu.exec(r.id);a&&e.push(a[1])}return e}function Yu(o,e){return(o.getElementById(`span${e}`)?.textContent??"").trim()||e.replace("PASTA","")}function Xu(o){try{return!!o.getElementById("ifrPasta")?.contentDocument?.querySelector('#pwdSenha, input[name="pwdSenha"], #txtUsuario, #frmLogin')}catch{return!1}}function Qc(o,e){let r=o.getElementById(`ancjoin${e}`)??o.getElementById(`anchor${e}`);return r?(r.addEventListener("click",a=>a.preventDefault(),{once:!0,capture:!0}),r.click(),!0):!1}var Va=o=>new Promise(e=>setTimeout(e,o));function Je(o,e={}){let r=e.intervaloMs??Fu,a=e.prazoPastaMs??Uu,t=e.teto??Ut,n=e.falhasSeguidas??Gu,i=e.Observador??o.defaultView?.MutationObserver??globalThis.MutationObserver,s=e.sessaoExpirada??Xu,c=`${Date.now().toString(36)}${Math.random().toString(36).slice(2,8)}`,d="ociosa",p,m=null,u=0,f=0,h=!1,b=new Set,g=new Set,E=new Set,x=!1,C=!1,O=new Set,S=new Set,I=()=>De(o).filter(y=>{let k=Jo(o,y);return(k==="pendente"||k==="falhou")&&!b.has(y)}),$=()=>{let y=I().filter(k=>k!==m).length;return{fase:d,atual:m,nomeAtual:m?Yu(o,m):"",feitas:u,total:u+(m?1:0)+y,restantes:y+(m?1:0),falhas:[...b],motivo:p}},Z=(y,k)=>{let F=o.getElementById(`anchor${y}`);F&&(k===null?F.removeAttribute(Pe):F.getAttribute(Pe)!==k&&F.setAttribute(Pe,k))},Q=()=>{let y=$();for(let k of[...O])try{k(y)}catch{}},Y=o.documentElement,A=()=>Y.setAttribute(Ha,`${c}:${Date.now()}`),z=()=>{(Y.getAttribute(Ha)??"").startsWith(`${c}:`)&&Y.removeAttribute(Ha)},R=()=>{let y=Y.getAttribute(Ha);if(!y||y.startsWith(`${c}:`))return!1;let k=Number(y.split(":")[1]);return Number.isFinite(k)&&Date.now()-k<ju},B=y=>{if(C||d==="ociosa")return;let k=y.target;if(!k?.closest)return;let F=k.closest('a[id^="ancjoinPASTA"], a[id^="anchorPASTA"], div[id^="divPASTA"]');if(!F)return;let j=/(PASTA\d+)$/.exec(F.id);j&&E.add(j[1])};o.addEventListener("click",B,!0);let J=async y=>{o.hidden&&(d="pausada",Q(),await new Promise(k=>{let F=()=>{(!o.hidden||h||y!==f)&&(o.removeEventListener("visibilitychange",F),clearInterval(j),k())},j=setInterval(F,1e3);o.addEventListener("visibilitychange",F)}),y===f&&!h&&(d="carregando",Q()))},X=()=>e.abrirCarregadas===!1?[]:De(o).filter(y=>{if(E.has(y)||Ba(o,y))return!1;let k=o.getElementById(`div${y}`);return Jo(o,y)==="carregada"&&!!k?.querySelector('a[id^="anchor"]:not([id*="AGUARDE"])')}),V=()=>De(o).some(y=>Jo(o,y)==="pendente"&&Ba(o,y)&&!S.has(y)),P=async y=>{let k=Date.now()+a;for(;V()&&Date.now()<k&&y===f&&!h;)await Va(100)},D=y=>new Promise(k=>{let F=!1,j=null,co,ro,io=Ro=>{F||(F=!0,j?.disconnect(),clearInterval(co),clearTimeout(ro),k(Ro))},no=()=>{if(h)io("cancelada");else{let Ro=Jo(o,y);Ro==="carregada"?io("ok"):Ro==="falhou"?io("falhou"):Ro==="ausente"&&io("sumiu")}};if(typeof i=="function"){j=new i(no);let Ro=o.getElementById("divArvore")??o.body??Y;j.observe(Ro,{childList:!0,subtree:!0,characterData:!0})}co=setInterval(no,Wu),ro=setTimeout(()=>io("tempo"),a),no()}),q=(y,k)=>{let F=o.activeElement,j=o.defaultView,co=j?.scrollX??0,ro=j?.scrollY??0;C=!0;let io=!0;try{for(let no=0;no<k&&io;no+=1)io=Qc(o,y)}finally{C=!1}if(F&&o.activeElement!==F&&F.isConnected)try{F.focus({preventScroll:!0})}catch{}return j&&typeof j.scrollTo=="function"&&(j.scrollX!==co||j.scrollY!==ro)&&j.scrollTo(co,ro),io},M=async y=>{if(e.abrir)return S.add(y),await e.abrir(o,y),!0;let k=Ba(o,y);S.add(y);let F=q(y,k?2:1);return k||g.add(y),F},T=()=>{for(let y of[...g])if(g.delete(y),!(E.has(y)||!Ba(o,y)||o.getElementById(`div${y}`)?.querySelector(".infraArvoreNoSelecionado"))&&Jo(o,y)!=="pendente"){C=!0;try{Qc(o,y)}finally{C=!1}}},v=()=>{for(let y of o.querySelectorAll(`[${Pe}]`))y.removeAttribute(Pe)},w=async y=>{let k=0,F=0;d="carregando",p=void 0,Q();try{for(;;){if(y!==f||h||(await J(y),y!==f||h))return;for(let no of X())q(no,1)&&g.add(no);let j=I()[0];if(!j){d="concluida";return}if(u>=t){d="teto";return}let co=F?r-(Date.now()-F):0;if(co>0&&await Va(co),y!==f||h)return;if(R()){d="interrompida",p="ocupada";return}if(await P(y),y!==f||h)return;if(!I().includes(j)){await Va(10);continue}m=j,A(),Z(j,"carregando"),Q();let io=await M(j).catch(()=>!1)?await D(j):"falhou";if(Z(j,null),m=null,y!==f||h){x&&(x=!1,T()),Q();return}if(F=Date.now(),io==="ok")k=0,u+=1;else if(io==="sumiu")await Va(Math.min(r,200));else{if(u+=1,b.add(j),Z(j,"falhou"),k+=1,s(o)){d="interrompida",p="sessao";return}if(k>=n){d="interrompida",p="falhas";return}}Q()}}finally{y===f&&(m=null,z(),(d==="carregando"||d==="pausada")&&(d="concluida"),x&&(x=!1,T()),Q())}},N=()=>{if(!h&&!(d==="carregando"||d==="pausada")&&!(!I().length&&!X().length)){if(R()){d="interrompida",p="ocupada",Q();return}f+=1,u=0,A(),w(f)}};return{iniciar(){d==="parada"||d==="teto"||d==="interrompida"||N()},parar(){d!=="carregando"&&d!=="pausada"||(f+=1,d="parada",z(),Q())},continuar(){b=new Set,U(),d="ociosa",N()},tentarDeNovo(){b=new Set,U(),d="ociosa",N()},encerrar(y){f+=1;let k=m!==null;d="ociosa",p=void 0,u=0,b=new Set,v(),y?k?x=!0:T():g.clear(),E.clear(),z(),Q()},estado:$,pendentes:I,aoMudar(y){return O.add(y),()=>O.delete(y)},destruir(){h=!0,f+=1,o.removeEventListener("click",B,!0),v(),z(),O.clear()}};function U(){for(let y of o.querySelectorAll(`[${Pe}="falhou"]`))y.removeAttribute(Pe)}}var Or=Object.freeze({texto:"",naoAssinados:!1,externos:!1,cancelados:!1});function or(o){return Po(o.texto)!==""||o.naoAssinados||o.externos||o.cancelados}function Ku(o){return!o.cancelado&&(o.formato==="interno"||o.formato==="circular")}function Ju(o){return o.externo&&o.formato!=="circular"}function Gt(o,e){if(!Ku(o)||o.assinado)return!1;let r=(e?.unidade??"").trim().toUpperCase(),a=(o.unidadeGeradora??"").trim().toUpperCase();return!(r&&a&&r!==a)}function om(o){let e=Po(o);return e?e.split(" "):[]}function em(o){return Po(`${o.titulo} ${o.numero}`)}function rm(o,e,r){if((e.naoAssinados||e.externos||e.cancelados)&&!(e.naoAssinados&&Gt(o,r)||e.externos&&Ju(o)||e.cancelados&&o.cancelado))return!1;let t=om(e.texto);if(t.length){let n=em(o);if(!t.every(i=>n.includes(i)))return!1}return!0}function Yc(o,e,r){let a=new Set;for(let t of o.documentos)rm(t,e,r)&&(a.add(t.id),t.pasta&&a.add(t.pasta));return a}var er="data-spro-f-oculto";function Xc(o){return o.tagName==="SPAN"&&!o.className&&o.childElementCount===1&&o.firstElementChild?.tagName==="BR"}function Kc(o){let e=[o];for(let r=o.previousElementSibling;r&&r.tagName!=="DIV"&&!Xc(r);r=r.previousElementSibling)e.unshift(r);for(let r=o.nextElementSibling;r&&r.tagName!=="DIV"&&(e.push(r),!Xc(r));r=r.nextElementSibling);return e}function am(o){let e=/^(.*?)\s*\((\d{5,})\)\s*$/.exec(o);return e?{titulo:e[1],numero:e[2]}:{titulo:o,numero:""}}function rr(o,e){let r=o.getElementById(`anchor${e}`);if(!r)return null;let a=o.getElementById(`icon${e}`)?.getAttribute("src")??o.getElementById(`anchorImg${e}`)?.querySelector("img")?.getAttribute("src")??"";if(!/documento_|formulario|download_anexo/.test(a))return null;let{titulo:t,numero:n}=am((o.getElementById(`span${e}`)?.textContent??r.textContent??"").replace(/\s+/g," ").trim()),i=(/documento_([a-z0-9]+)\.svg/.exec(a)?.[1]??"interno").replace("cancelado","interno"),s=o.getElementById(`anchorUG${e}`)?.textContent?.trim();return{id:e,numero:n,titulo:t,pasta:Jc(r),externo:!/documento_interno|documento_cancelado|formulario|email/.test(a),formato:i,nivel:"publico",assinado:!!o.getElementById(`anchorA${e}`),assinaturas:[],cancelado:/documento_cancelado/.test(a),unidadeGeradora:s||void 0,link:"",src:"",acoes:[],botoes:[]}}function Jc(o){let e=o.closest('div[id^="divPASTA"]');return e?e.id.slice(3):null}function ol(o,e,r,a,t){let n=o.getElementById("divArvore"),i={visiveis:0,total:0,pastasFechadas:0,pastas:0};if(!n)return i;let s=new Map(e.map(h=>[h.id,h])),c=[],d=new Set;for(let h of n.querySelectorAll('a[id^="anchor"]')){let b=Uo(h.id,"anchor");if(!b||b===r)continue;let g=s.get(b)??rr(o,b);if(!g)continue;let E=Jc(h);c.push({id:b,ancora:h,doc:E===g.pasta?g:{...g,pasta:E}}),E&&d.add(E)}let p=c.map(h=>h.doc),m=or(a),u=Yc({documentos:p},a,t),f=new Set;if(m){for(let h of c)if(!u.has(h.id))for(let b of Kc(h.ancora))f.add(b)}for(let h of n.querySelectorAll('a[id^="anchorPASTA"]')){if(!/^anchorPASTA\d+$/.test(h.id))continue;let b=h.id.slice(6);if(i.pastas+=1,!d.has(b)&&Jo(o,b)!=="carregada"){i.pastasFechadas+=1;continue}if(m&&!u.has(b)){for(let E of Kc(h))f.add(E);let g=o.getElementById(`div${b}`);g&&f.add(g)}}for(let h of Array.from(n.querySelectorAll(`[${er}]`)))f.has(h)||h.removeAttribute(er);for(let h of f)h.hasAttribute(er)||h.setAttribute(er,"1");return i.total=p.length,i.visiveis=p.filter(h=>u.has(h.id)).length,i}function el(o){for(let e of Array.from(o.querySelectorAll(`[${er}]`)))e.removeAttribute(er)}var rl=20,tm=2,nm=1e3,Fa=o=>typeof o=="number"&&Number.isInteger(o)&&o>=tm&&o<=nm;function im(o,e){try{let r=Number(o.getItem(Yr(e)));return Fa(r)?r:null}catch{return null}}function sm(o){try{let e=o.getItem("optionsPro"),r=e?JSON.parse(e):null,a=Number(r?.sumDocsPasta);return Fa(a)?a:null}catch{return null}}function cm(o){let e=new Map;for(let t of o)!t.carregada||t.ultima||!Fa(t.nos)||e.set(t.nos,(e.get(t.nos)??0)+1);let r=null,a=0;for(let[t,n]of e)(n>a||n===a&&r!==null&&t>r)&&(r=t,a=n);return r}function lm(o,e,r){if(!Fa(r)||typeof o.setItem!="function")return!1;try{return String(o.getItem(Yr(e)))===String(r)?!1:(o.setItem(Yr(e),String(r)),!0)}catch{return!1}}function al(o,e,r){let a=cm(o);if(a!==null)return lm(e,r,a),{valor:a,origem:"medido"};let t=im(e,r);if(t!==null)return{valor:t,origem:"aprendido"};let n=sm(e);return n!==null?{valor:n,origem:"legado"}:{valor:rl,origem:"padrao"}}function tl(o){try{let e=[...o.pagina.html.matchAll(/infraArvoreNo\("PASTA","(PASTA\d+)"/g)].map(a=>a[1]),r=new Set(o.documentos.map(a=>a.pasta).filter(Boolean));return e.filter(a=>!r.has(a))}catch{return[]}}function nl(o,e){return o.filter(r=>Gt(r,{unidade:e})).map(r=>({id:r.id,numero:r.numero,titulo:r.titulo}))}function il(o){let e=new Map;for(let r of o)!r.nrSei||!r.descricao.startsWith(No.documentoGerado)||e.set(r.nrSei,r.data.slice(0,10));return e}function sl(o,e){return e?o.map(r=>{let a=e.get(r.numero);return a?{...r,data:a}:r}):[...o]}var cl="spro-na-nao-assinados";function dm(o){let e=o.getElementById("divInfraBarraLocalizacao");if(e)return{pai:e,antes:null};let r=o.getElementById("frmAtividadeListar");return r?.parentElement?{pai:r.parentElement,antes:r}:null}function pm(o,e){let r=o.getElementById(`anchor${e}`);return r?(r.click(),r.scrollIntoView?.({block:"center"}),!0):!1}function um(o,e){let r=new Ko(e.documentos);r.lerDoIframe(o);for(let a of o.querySelectorAll("#divArvore a[id^='anchor']")){let t=Uo(a.id,"anchor");if(!t||r.obter(t))continue;let n=rr(o,t);n&&r.somar(n)}return r.todos()}function ll(o){let e=dm(o.doc);if(!e||o.doc.getElementById(cl))return null;Do(o.doc);let r=l("div",{id:cl,class:"spro-na",role:"status","aria-live":"polite"});wo(o.doc)&&r.setAttribute("data-tema","escuro"),e.pai.insertBefore(r,e.antes);let a=!1,t=!1,n=!0,i=()=>l("strong",{},o.unidade),s=(u,f,h,...b)=>{r.className=`spro-na ${u}`,r.replaceChildren(l("span",{class:"spro-na-icone","aria-hidden":"true"},W(f,15)),l("span",{},...h),...b)},c=(u,f)=>{let h=l("button",{type:"button",class:"spro-p-link"},u);return h.addEventListener("click",f),h},d=async(u,f)=>{if(t)return;t=!0;let h=Je(u,{...o.opcoesFila,abrirCarregadas:!1,...o.abrirPasta?{abrir:(g,E)=>o.abrirPasta?.(g,E)}:{}}),b=c("Parar",()=>h.parar());h.aoMudar(g=>{if(g.fase!=="carregando"&&g.fase!=="pausada")return;let E=g.nomeAtual?`: ${g.nomeAtual}`:"";s("falha","atualizar",[`Carregando as pastas da \xE1rvore (${Math.min(g.feitas+1,Math.max(g.total,1))} de ${Math.max(g.total,1)}${E})...`],b)});try{s("falha","atualizar",["Carregando as pastas da \xE1rvore..."],b),h.iniciar(),await new Promise(g=>{let E=()=>{let C=h.estado().fase;C==="carregando"||C==="pausada"||(x(),g())},x=h.aoMudar(E);E()})}finally{h.destruir(),t=!1}n=!0,m()},p=(u,f,h)=>{if(a)return;a=!0;let b=l("ul",{class:"spro-p-lista-modal spro-na-lista","aria-label":"Documentos n\xE3o assinados"}),g=C=>b.replaceChildren(...C.map(O=>{let S=l("button",{type:"button",class:"spro-p-link","aria-label":`Selecionar na \xE1rvore: ${O.titulo} (${O.numero})`},W("documento",14),`${O.titulo} (${O.numero})`);return S.addEventListener("click",()=>{x.fechar(),pm(f,O.id)}),l("li",{class:"spro-p-linha-modal"},S,O.data?l("span",{class:"spro-na-data"},O.data):null)}));g(u);let E=c("Verificar pastas",()=>{x.fechar(),d(f,h)}),x=to({topo:o.topo,doc:o.doc},{titulo:"Documentos pendentes de assinatura",icone:"caneta",largura:700,conteudo:[l("p",{class:"spro-p-nota"},u.length===1?`Existe 1 documento n\xE3o assinado na unidade ${o.unidade}.`:`Existem ${u.length} documentos n\xE3o assinados na unidade ${o.unidade}.`),b,h.length>0?l("p",{class:"spro-p-nota"},`${h.length===1?"1 pasta fechada n\xE3o foi verificada":`${h.length} pastas fechadas n\xE3o foram verificadas`}: o SEI s\xF3 traz os documentos de uma pasta quando ela \xE9 aberta. `,E):null],aoFechar:()=>{a=!1}});o.datas().then(C=>{C&&x.el.isConnected&&g(sl(u,C))})},m=()=>{if(t)return;let u=o.quadroDaArvore(),f=u?o.lerArvore(u):null;if(!u||!f){s("falha","alerta",["N\xE3o foi poss\xEDvel verificar os documentos n\xE3o assinados na unidade ",i()],c("Tentar de novo",m));return}let h=um(u,f),b=nl(h,o.unidade),g=tl({pagina:f.pagina,documentos:h}),E=g.length===1?"1 pasta fechada ainda n\xE3o foi verificada":`${g.length} pastas fechadas ainda n\xE3o foram verificadas`,x=g.length?c("Verificar pastas",()=>void d(u,g)):null;if(!b.length){x?s("falha","alerta",["Nenhum documento n\xE3o assinado na unidade ",i(),` na \xE1rvore aberta; ${E}`],x):s("ok","check",["Todos os documentos foram assinados na unidade ",i()]);return}s("pendente","alerta",["Existem documentos n\xE3o assinados na unidade ",i()],c("Detalhes",()=>p(b,u,g)),...x?[x]:[]),n&&p(b,u,g),n=!1};return m(),{verificar:m,remover:()=>r.remove()}}function pl(o){return o!==o.top&&/[?&]acao=procedimento_enviar(&|$)/.test(o.location.search)}function dl(o){try{return o.getElementById("ifrArvore")?.contentDocument??null}catch{return null}}async function ul(o=document){if(!o.getElementById("frmAtividadeListar"))return null;let{dataValues:e}=await chrome.storage.sync.get("dataValues");if(!Ao(e,pi))return null;let r=ie(),a=dl(r),t=a?Qe(a)??await fe(a,5e3):null,n=Ke(r);return ll({doc:o,topo:r,quadroDaArvore:()=>dl(r),lerArvore:i=>Qe(i),unidade:n.unidade.sigla,datas:async()=>{if(!t||t.nivel==="sigiloso"||!n.login)return null;let i=new $e(Ie(chrome.storage.local,"local"),qa(n.host,n.login),t.idProcedimento),s=await de({loja:i,agora:()=>new Date,sigiloso:!1});return s?.vale?il(s.historico.andamentos):null}})}var mm=[["preto","#000000"],["branco","#fbfbfe"],["cinza","#c0c0c0"],["vermelho","#ed1c24"],["amarelo","#fff201"],["verde","#0aff00"],["azul","#4285f4"],["rosa","#ff1cae"],["roxo","#68329b"],["ciano","#09ffff"]],fm=["branco","amarelo"],gm=/#[0-9a-f]{6}|#[0-9a-f]{3}/i,ml="data-spro-cor";function vm(o){let e=o.split(/[?#]/)[0]??"";return e.slice(e.lastIndexOf("/")+1).toLowerCase()}function hm(o,e){return e.getAttribute("title")??o.getAttribute("title")??o.getAttribute("onmouseover")??""}function bm(o){let e=o.querySelector("img"),r=vm(e?.getAttribute("src")??"");if(!e||!r)return null;let a=null;for(let[t,n]of mm)r.includes(t)&&(a=n);return a=gm.exec(hm(o,e))?.[0]??a,a?{cor:a,sombra:fm.some(t=>r.includes(t))}:null}function fl(o){for(let e of o.querySelectorAll('a[href*="andamento_marcador_gerenciar"]')){let r=bm(e);r&&((e.getAttribute(ml)!==r.cor||e.getAttribute("data-color")!=="true")&&(e.style.color=r.cor,e.setAttribute("data-color","true"),e.setAttribute(ml,r.cor)),r.sombra?e.getAttribute("data-shadow")!=="true"&&e.setAttribute("data-shadow","true"):e.hasAttribute("data-shadow")&&e.removeAttribute("data-shadow"))}}var hl='img[id*="iconA"], img[id*="iconCD"], img[id*="iconNA"]',gl="data-spro-dica",xm="spro-dica",we=6;function bl(o){let e=o.getAttribute("title");return e&&(o.setAttribute(gl,e),o.removeAttribute("title")),o.getAttribute(gl)}function Am(o){for(let e of o.querySelectorAll(hl))e.getAttribute("title")&&bl(e)}function Em(o,e){let r=e.ownerDocument.defaultView,a=typeof e.getBoundingClientRect=="function"?e.getBoundingClientRect():null;if(!a)return;let t=a.left,n=a.bottom+we,i=o.offsetWidth||0,s=o.offsetHeight||0;r&&r.innerWidth>0&&t+i>r.innerWidth-we&&(t=Math.max(we,r.innerWidth-i-we)),r&&r.innerHeight>0&&n+s>r.innerHeight-we&&(n=Math.max(we,a.top-s-we)),o.style.left=`${Math.round(t)}px`,o.style.top=`${Math.round(n)}px`}function vl(o){let e=o.target;return typeof e?.matches=="function"&&e.matches(hl)?e:null}function xl(o){Do(o),Am(o);let e=null,r=()=>{e?.remove(),e=null},a=n=>{let i=vl(n);if(!i)return;let s=bl(i);if(r(),!s)return;let c=o.createElement("div");c.className=xm,c.setAttribute("role","tooltip"),c.style.position="fixed",c.textContent=s,(o.body??o.documentElement).append(c),Em(c,i),e=c},t=n=>{vl(n)&&r()};return o.addEventListener("mouseenter",a,!0),o.addEventListener("mouseleave",t,!0),()=>{o.removeEventListener("mouseenter",a,!0),o.removeEventListener("mouseleave",t,!0),r()}}var ym=80,Pm=150;function Dm(o){try{return new URL(o.location?.href??"").searchParams.get("id_procedimento")}catch{return null}}function Ua(o){let e=Dm(o),r=[];for(let a of o.querySelectorAll('a[id^="anchor"]:not([id^="anchorImg"])')){let t=Uo(a.id,"anchor");!t||t===e||!o.getElementById(`anchorImg${t}`)||o.getElementById(`div${t}`)||r.push(a)}return r}function Al(o,e,r={}){let a=o.defaultView,t=r.Observador===void 0?a?.MutationObserver??globalThis.MutationObserver:r.Observador,n=o.querySelector("#divArvore")??o.body,i=typeof t=="function"&&n?new t(()=>p(Pm)):null,s,c=!1,d=()=>{if(clearTimeout(s),s=void 0,!c){i?.disconnect();for(let u of e)try{u(o)}catch(f){console.warn("[SEI Pro] decora\xE7\xE3o da \xE1rvore:",f)}i&&n&&i.observe(n,{childList:!0,subtree:!0})}};function p(u){clearTimeout(s),s=setTimeout(d,u)}Do(o),d();let m=new Ko([]).acompanharPastas(o,()=>p(ym));return()=>{c=!0,clearTimeout(s),i?.disconnect(),m()}}var jt="breackline_doc",wm="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAASCAYAAAAzI3woAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyVpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ4IDc5LjE2NDAzNiwgMjAxOS8wOC8xMy0wMTowNjo1NyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIxLjAgKE1hY2ludG9zaCkiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6MkIxNDk0NTBFQzFCMTFFQkFERjBGQzQ1Qjk0MkFCNUEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6MkIxNDk0NTFFQzFCMTFFQkFERjBGQzQ1Qjk0MkFCNUEiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDoxRkIyMEY3NUVDMUExMUVCQURGMEZDNDVCOTQyQUI1QSIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDoxRkIyMEY3NkVDMUExMUVCQURGMEZDNDVCOTQyQUI1QSIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PpIKuNMAAABISURBVHjaYvj//z8DLtzQ0PAfnzwxmFQzGEHEYAJM+CQbGxspdi2pZoyG0GgIjYbQaAiNhtBAhRCx9MgLIVLBaAgNuRACCDAA4Zq1PU3G1rcAAAAASUVORK5CYII=";function Sm(o){let r=(o.querySelector('#divArvore img[src*="infra_js/arvore"]')?.getAttribute("src")??"").split(/[?#]/)[0]??"",a=r.lastIndexOf("/");return a>=0?r.slice(0,a+1):null}function Im(o){for(let e=o.nextElementSibling;e&&e.tagName!=="DIV";e=e.nextElementSibling){if(e.classList.contains(jt))return e;if(e.tagName==="SPAN"&&!e.className&&e.childElementCount===1&&e.firstElementChild?.tagName==="BR"||e.id.startsWith("anchorImg")||e.classList.contains("infraArvoreNo"))return null}return null}function Mm(o){return o.closest('div[id^="divPASTA"]')?.id.slice(3)??null}function Cm(o,e,r,a){let t=(i,s)=>{let c=o.createElement("img");return c.setAttribute("src",i),c.setAttribute("align","absbottom"),s&&(c.className=s),c},n=o.createElement("span");if(n.className=jt,n.append(o.createElement("br")),r.comPastas&&r.naUltimaPasta){let i=o.createElement("span");i.className="spro-dl-recuo",n.append(i)}if(e&&r.comPastas&&!r.ultimo&&!r.naUltimaPasta&&n.append(t(`${e}line.gif`)),r.fimDeRamo?e&&n.append(t(`${e}joinbottom.gif`,"spro-dl-fim")):n.append(t(wm)),a){let i=o.createElement("span");i.className="spro-dl-num",i.textContent=a,n.append(i)}return n}function El(o){let e=Ua(o),r=Sm(o),a=De(o),t=a[a.length-1]??null,n=new Map;for(let s of e)n.set(s.parentElement,s);let i=new Set;e.forEach((s,c)=>{let d=s.id.slice(6),p=c===e.length-1,m={comPastas:a.length>0,naUltimaPasta:t!==null&&Mm(s)===t,fimDeRamo:p||n.get(s.parentElement)===s,ultimo:p},u=Cm(o,r,m,rr(o,d)?.numero??""),f=Im(s);f?.isEqualNode(u)?i.add(f):(f?f.replaceWith(u):s.after(u),i.add(u))});for(let s of o.querySelectorAll(`span.${jt}`))i.has(s)||s.remove()}var Ga="naoAssinadoPro",ar="data-spro-title-original",Om=/documento_(interno|circular)/;function Lm(o,e){return o.getElementById(`icon${e}`)?.getAttribute("src")??o.getElementById(`anchorImg${e}`)?.querySelector("img")?.getAttribute("src")??""}function ja(o,e,r){r===null?o.hasAttribute(e)&&o.removeAttribute(e):o.getAttribute(e)!==r&&o.setAttribute(e,r)}function Tm(o,e,r){o.hasAttribute(ar)||o.setAttribute(ar,o.getAttribute("title")??"");let a=o.getAttribute(ar)??"",t=`Pendente de assinatura na unidade ${e}`;ja(o,"title",a?`${a} \u2014 ${t}`:t),o.classList.contains(Ga)||o.classList.add(Ga),ja(o,"data-tema",r?"escuro":null)}function km(o){o.classList.remove(Ga),o.hasAttribute(ar)&&(ja(o,"title",o.getAttribute(ar)||null),o.removeAttribute(ar)),ja(o,"data-tema",null)}function Wt(o,e){let r=e.trim(),a=new Set;if(r)for(let n of o.querySelectorAll('#divArvore a[id^="anchorUG"]')){if((n.textContent??"").trim().toUpperCase()!==r.toUpperCase())continue;let i=n.id.slice(8);if(o.getElementById(`anchorA${i}`)||!Om.test(Lm(o,i)))continue;let s=o.getElementById(`anchor${i}`);s&&a.add(s)}for(let n of o.querySelectorAll(`a.${Ga}`))a.has(n)||km(n);let t=wo(o);for(let n of a)Tm(n,r,t)}function yl(o){return e=>Wt(e,o())}var Zt="spro-num-doc",Qt="data-spro-num",Nm=/^divPASTA(\d+)$/,_m=/^anchor\d+(?:-\d+)?$/;function Rm(o){let e=o.closest('div[id^="divPASTA"]'),r=e?Nm.exec(e.id):null;return r?Number(r[1]):null}function zm(o,e){let r=new Map,a=new Set;for(let t of Ua(o)){let n=o.getElementById(`anchorImg${t.id.slice(6)}`);if(!n)continue;let i=Rm(n),s=r.get(i)??0;r.set(i,s+1);let c=String(i===null?s+1:(i-1)*e+s+1),d=n.previousElementSibling;d?.classList.contains(Zt)?d.getAttribute(Qt)!==c&&d.setAttribute(Qt,c):(d=o.createElement("span"),d.className=Zt,d.setAttribute(Qt,c),n.before(d)),a.add(d)}for(let t of o.querySelectorAll(`span.${Zt}`))a.has(t)||t.remove()}function $m(o){let e=De(o).filter(a=>!o.getElementById(`anchor${a}`)?.closest('div[id^="divPASTA"]')),r=e[e.length-1];return e.map(a=>{let t=Jo(o,a)==="carregada",n=o.getElementById(`div${a}`),i=t&&n?[...n.querySelectorAll("a.infraArvoreNo")].filter(s=>_m.test(s.id)&&s.closest('div[id^="divPASTA"]')===n).length:0;return{carregada:t,nos:i,ultima:a===r}})}function qm(o,e,r){return al($m(o),e,r).valor}function Pl(o,e){return r=>zm(r,qm(r,o,e))}function Hm(o,e,r){if(o.sigiloso)return!1;if(e==="marcador"){let i=mo(o,"marcador").dado;if(!i?.editavel)return!1;if(!r)return Ze(o),!0;let s=i.itens.find(c=>c.nome===r);return s?.id?(Ze(o,s),!0):!1}let a=mo(o,"dadosProcesso").dado,t=a?.disponivel?a.valor:null;if(!t?.editavel)return!1;let n={especificacao:t.especificacao,observacoes:t.observacoes,nivel:t.nivel};switch(e){case"especificacao":return Ia(o,n),!0;case"tipo":return Ma(o,t.tipo||o.arv.tipo),!0;case"nivel":return t.nivel==="sigiloso"?!1:(Ca(o),!0);case"assuntos":return Ta(o),!0;case"interessados":return La(o),!0;case"observacoes":return Oa(o,n),!0}}function Dl(o,e){let r=ui.map(a=>{let t=()=>{e().then(n=>{let i=o.documentElement?.getAttribute(Qr);o.documentElement?.removeAttribute(Qr),n&&Hm(n,a,i)}).catch(n=>console.warn("[SEI Pro] edi\xE7\xE3o pela capa:",n))};return o.addEventListener(`${Zr}${a}`,t),()=>o.removeEventListener(`${Zr}${a}`,t)});return()=>{for(let a of r)a()}}var Bm=90,wl=120,Vm=4e3,Sl=[{chave:"naoAssinados",rotulo:"N\xE3o assinados",ajuda:"Mostrar s\xF3 os documentos do editor da sua unidade que ainda n\xE3o foram assinados"},{chave:"externos",rotulo:"Externos",ajuda:"Mostrar s\xF3 os documentos externos (anexos)"},{chave:"cancelados",rotulo:"Cancelados",ajuda:"Mostrar s\xF3 os documentos cancelados"}];function Fm(o,e,r=!1){if(!e)return{principal:""};let a=o.total===1?"documento":"documentos";return o.visiveis===0?{principal:r?`Nenhum documento at\xE9 agora (${o.total} na \xE1rvore).`:`Nenhum documento encontrado (${o.total} na \xE1rvore).`}:{principal:`${o.visiveis} de ${o.total} ${a}`}}var tr=(o,e,r)=>`${o} ${o===1?e:r}`;function Um(o,e,r){if(!e)return null;let a=o.total>0?Math.min(100,Math.round(o.feitas/o.total*100)):null,t=o.falhas.length,n={id:"tentar",rotulo:"Tentar de novo",aria:"Tentar de novo carregar as pastas que falharam"},i={id:"continuar",rotulo:"Continuar",aria:"Continuar a carregar as pastas fechadas"};switch(o.fase){case"carregando":return o.total===0?null:{texto:`Carregando pastas ${Math.min(o.feitas+1,Math.max(o.total,1))} de ${Math.max(o.total,1)}${o.nomeAtual?`: ${o.nomeAtual}`:""}`,acao:{id:"parar",rotulo:"Parar",aria:"Parar de carregar as pastas"},progresso:a,tom:"carregando"};case"pausada":return{texto:`Em pausa: a aba est\xE1 oculta (${o.feitas} de ${o.total} pastas)`,acao:{id:"parar",rotulo:"Parar",aria:"Parar de carregar as pastas"},progresso:a,tom:"carregando"};case"parada":return{texto:`Parou: ${tr(o.restantes,"pasta ainda fechada","pastas ainda fechadas")}.`,acao:i,progresso:null,tom:"aviso"};case"teto":return{texto:`Limite de ${r.teto} pastas por vez: ${tr(o.restantes,"pasta ainda fechada","pastas ainda fechadas")}.`,acao:i,progresso:null,tom:"aviso"};case"interrompida":return o.motivo==="sessao"?{texto:"A sess\xE3o do SEI expirou: entre de novo e atualize a p\xE1gina.",acao:null,progresso:null,tom:"aviso"}:o.motivo==="ocupada"?{texto:"Outra carga de pastas est\xE1 em andamento neste quadro.",acao:n,progresso:null,tom:"aviso"}:{texto:`${tr(t,"pasta n\xE3o carregou","pastas n\xE3o carregaram")}; ${tr(o.restantes,"ainda fechada","ainda fechadas")}.`,acao:n,progresso:null,tom:"aviso"};case"concluida":return t>0?{texto:`${tr(t,"pasta n\xE3o carregou","pastas n\xE3o carregaram")}.`,acao:n,progresso:null,tom:"aviso"}:o.feitas>0&&r.mostrarConcluida?{texto:"Todas as pastas carregadas",acao:null,progresso:100,tom:"ok"}:null;default:return r.pastasFechadas>0?{texto:`${tr(r.pastasFechadas,"pasta ainda fechada","pastas ainda fechadas")}.`,acao:i,progresso:null,tom:"aviso"}:null}}var Yt="Filtrar documentos";function Gm(o){let e="http://www.w3.org/2000/svg",r=o.createElementNS(e,"svg");for(let[t,n]of Object.entries({viewBox:"0 0 24 24",width:"18",height:"18",fill:"currentColor","aria-hidden":"true",focusable:"false"}))r.setAttribute(t,n);let a=o.createElementNS(e,"path");return a.setAttribute("fill-rule","evenodd"),a.setAttribute("d","M10.5 3a7.5 7.5 0 0 1 5.96 12.05l4.74 4.74-1.41 1.41-4.74-4.74A7.5 7.5 0 1 1 10.5 3zm0 2.2a5.3 5.3 0 1 0 0 10.6 5.3 5.3 0 0 0 0-10.6z"),r.append(a),r}function jm(o){let e=o.createElement("button");return e.type="button",e.className="spro-f-lupa-btn",e.setAttribute("aria-label",Yt),e.setAttribute("aria-pressed","false"),e.append(Gm(o)),e}var Wm=".spro-fav-estrela, .spro-fav-abrir, .spro-prj-ic, .iconFavoritePro";function Zm(o,e){let r=[...o.children].filter(n=>n!==e),a=r.find(n=>n.matches(".spro-fav-estrela, .iconFavoritePro"));if(a)return a;let t=r.filter(n=>n.matches(Wm));return t.length?t[t.length-1]??null:r.find(n=>n.matches('a.infraArvoreNo, a[target="ifrVisualizacao"], a[target="ifrConteudoVisualizacao"]'))??null}function Qm(){let o=l("input",{type:"search",class:"spro-f-busca",placeholder:"Filtrar documentos","aria-label":"Filtrar documentos da \xE1rvore por nome ou n\xFAmero SEI",autocomplete:"off",spellcheck:"false"}),e=l("button",{type:"button",class:"spro-f-limpar","aria-label":"Limpar filtro",hidden:!0},W("fechar",12)),r=new Map;for(let p of Sl)r.set(p.chave,l("button",{type:"button",class:"spro-f-chip","data-chip":p.chave,"aria-pressed":"false","aria-label":`${p.rotulo}. ${p.ajuda}`},p.rotulo));let a=l("span",{class:"spro-f-status-texto"}),t=l("span",{class:"spro-f-fila-texto"}),n=l("button",{type:"button",class:"spro-f-fila-acao",hidden:!0}),i=l("div",{class:"spro-f-prog-enchimento"}),s=l("div",{class:"spro-f-prog",role:"progressbar","aria-label":"Progresso do carregamento das pastas","aria-valuemin":"0","aria-valuemax":"100",hidden:!0},i),c=l("div",{class:"spro-f-fila",hidden:!0},l("div",{class:"spro-f-fila-linha"},t,n),s);return{raiz:l("div",{class:"spro-f-barra",role:"search","aria-label":"Filtro da \xE1rvore do processo","data-spro-processo-filtro":"1"},l("div",{class:"spro-f-linha"},l("span",{class:"spro-f-lupa","aria-hidden":"true"},W("busca",13)),o,e),l("div",{class:"spro-f-chips",role:"group","aria-label":"Mostrar s\xF3"},...r.values()),l("div",{class:"spro-f-status",role:"status","aria-live":"polite",hidden:!0},a,c)),busca:o,limpar:e,chips:r,status:a,fila:{raiz:c,texto:t,acao:n,barra:s,enchimento:i}}}function Il(o,e={}){let r=o.doc,a=r.getElementById("divArvore");if(!a?.parentElement)return null;Do(r);let t=Qm(),n=jm(r);for(let P of r.querySelectorAll(".spro-f-lupa-btn"))P.remove();let i=!1,s={...Or},c={visiveis:0,total:0,pastasFechadas:0,pastas:0},d,p,m=!1,u=e.fila===void 0?Je(r,e.opcoesFila):e.fila,f=e.opcoesFila?.teto??Ut,h=!1,b,g=()=>{let P=r.getElementById("divArvore");P?.parentElement&&(t.raiz.parentElement!==P.parentElement||t.raiz.nextElementSibling!==P)&&P.parentElement.insertBefore(t.raiz,P)},E={el:null,obs:null},x=()=>{let P=r.getElementById("topmenu");if(!P)return n.isConnected;E.el!==P&&typeof B=="function"&&(E.obs?.disconnect(),E.el=P,E.obs=new B(()=>{m||(x(),S())}),E.obs.observe(P,{childList:!0}));let D=Zm(P,n);return D?(n.parentElement===P&&n.previousElementSibling===D||D.after(n),!0):n.isConnected},C=()=>{for(let P of[t.raiz,n])wo(r)?P.setAttribute("data-tema","escuro"):P.removeAttribute("data-tema")},O=P=>{let D=t.fila;if(D.raiz.hidden=!P,!P){D.raiz.removeAttribute("data-tom");return}D.raiz.setAttribute("data-tom",P.tom),D.texto.textContent!==P.texto&&(D.texto.textContent=P.texto),D.acao.hidden=!P.acao,P.acao&&(D.acao.textContent!==P.acao.rotulo&&(D.acao.textContent=P.acao.rotulo),D.acao.setAttribute("aria-label",P.acao.aria),D.acao.setAttribute("data-acao",P.acao.id)),D.barra.hidden=P.progresso===null,P.progresso!==null&&(D.barra.setAttribute("aria-valuenow",String(P.progresso)),D.enchimento.style.width=`${P.progresso}%`)},S=()=>{let P=or(s);for(let w of Sl)t.chips.get(w.chave)?.setAttribute("aria-pressed",s[w.chave]?"true":"false");t.busca.value!==s.texto&&(t.busca.value=s.texto),t.limpar.hidden=!P;let D=u?.estado(),q=D?Um(D,P,{pastasFechadas:c.pastasFechadas,teto:f,mostrarConcluida:h}):null,{principal:M}=Fm(c,P,D?.fase==="carregando"||D?.fase==="pausada");t.status.textContent!==M&&(t.status.textContent=M),O(q),t.status.parentElement.hidden=!P,t.raiz.toggleAttribute("data-ativo",P);let T=c.total===0&&c.pastas===0&&!P;t.raiz.hidden=T||!i&&n.isConnected,n.hidden=T,n.setAttribute("aria-pressed",i?"true":"false");let v=P&&!i;n.toggleAttribute("data-ativo",v),n.setAttribute("aria-label",v?`${Yt} (filtro ativo)`:Yt)},I=()=>(c=ol(r,o.documentos.todos(),o.idProcedimento,s,{unidade:o.unidade.sigla}),S(),c),$=0,Z=()=>{if(m)return;g(),x();let P=Date.now();P-$>=wl&&($=P,I()),clearTimeout(p),p=setTimeout(()=>{m||($=Date.now(),g(),x(),I())},wl)},Q=()=>{!u||m||(or(s)?u.iniciar():u.encerrar(!0))},Y=P=>{s={...s,...P},I(),Q()};t.busca.addEventListener("input",()=>{s={...s,texto:t.busca.value},clearTimeout(d),d=setTimeout(()=>{m||(I(),Q())},Bm)}),t.raiz.addEventListener("keydown",P=>{P.key==="Escape"&&(P.preventDefault(),P.stopPropagation(),or(s)&&P.target===t.busca?A():R(!0))}),n.addEventListener("click",()=>{i?R():z()});for(let[P,D]of t.chips)D.addEventListener("click",()=>Y({[P]:!s[P]}));let A=()=>{clearTimeout(d),s={...Or},u?.encerrar(!0),I(),t.busca.focus()};t.limpar.addEventListener("click",A);let z=()=>{if(i){t.busca.focus();return}i=!0,S(),t.busca.focus()},R=(P=!1)=>{if(!i)return;clearTimeout(d);let D=P||t.raiz.contains(r.activeElement);s={...Or},i=!1,u?.encerrar(!0),I(),D&&n.focus()},B=e.Observador??r.defaultView?.MutationObserver??globalThis.MutationObserver,J=r.getElementById("frmArvore")??a.parentElement,X=typeof B=="function"?new B(P=>{t.raiz.isConnected&&P.every(q=>t.raiz.contains(q.target)||q.addedNodes.length+q.removedNodes.length>0&&[...q.addedNodes,...q.removedNodes].every(M=>M===t.raiz))||Z()}):null;X?.observe(J,{childList:!0,subtree:!0});let V=Qo(r,C);return u?.aoMudar(P=>{m||(P.fase==="concluida"&&P.falhas.length===0&&P.feitas>0&&!h?(h=!0,clearTimeout(b),b=setTimeout(()=>{h=!1,m||S()},e.esperaConcluidaMs??Vm)):P.fase!=="concluida"&&(h=!1),S(),P.fase==="carregando"&&I())}),t.fila.acao.addEventListener("click",()=>{let P=t.fila.acao.getAttribute("data-acao");P==="parar"?u?.parar():P==="continuar"?u?.continuar():P==="tentar"&&u?.tentarDeNovo()}),g(),x(),C(),I(),{estado:()=>({...s}),aberta:()=>i,abrir:z,fechar:R,lupa:()=>n,definir:Y,limpar:()=>{clearTimeout(d),s={...Or},u?.encerrar(!0),I()},reaplicar:I,barra:()=>t.raiz,destruir:()=>{m=!0,clearTimeout(d),clearTimeout(p),clearTimeout(b),u?.encerrar(!0),u?.destruir(),X?.disconnect(),E.obs?.disconnect(),n.remove(),V(),el(r),t.raiz.remove()}}}function Ym(o){return o.marcadores.map(e=>{let[r="",...a]=e.split(" \u2014 ");return{id:"",nome:r.trim(),texto:a.join(" \u2014 ").trim(),icone:"",usuario:"",data:""}})}function Xm(o){return async()=>{try{return await o()}catch(e){throw new Error(re(e))}}}function Ml(o){let e=Km(o);return Object.fromEntries(Object.entries(e).map(([r,a])=>[r,Xm(a)]))}function Km(o){let e=aa(o.arv),r={disponivel:!1,motivo:"consultas"},a={disponivel:!1,motivo:"acao"};return{dadosProcesso:async()=>o.consultasDesativadas?r:e.consultar?{disponivel:!0,valor:await Uc(o.http,o.arv)}:a,anotacao:async()=>o.consultasDesativadas?r:e.anotar?{disponivel:!0,valor:await fr(o.http,o.arv)}:a,marcador:async()=>o.consultasDesativadas||!e.marcar?{itens:Ym(o.arv),editavel:!1}:{itens:await Vi(o.http,o.arv),editavel:!0},acompanhamento:async()=>o.consultasDesativadas?r:e.acompanhar?{disponivel:!0,valor:await Hi(o.http,o.arv)}:a,atribuicao:async()=>({...Bi(o.arv,o.unidadeSigla),editavel:e.atribuir&&o.arv.nivel!=="sigiloso"}),blocoInterno:async()=>o.loja.ler("blocoInterno").dado??{unidade:o.unidadeSigla,blocos:[],completo:!1,coletadoEm:0}}}function Xt(o){return o!==o.top&&/[?&]acao=procedimento_visualizar(&|$)/.test(o.location.search)}function Cl(o){o.documentElement?.setAttribute(ni,"1")}function Ol(o){o.documentElement?.setAttribute(ii,"1")}function Ll(o){o.documentElement?.setAttribute(ci,"1")}function Kt(o){return o===o.top&&/[?&]acao=procedimento_trabalhar(&|$)/.test(o.location.search)}function Tl(o){o.documentElement?.setAttribute(si,"1")}function kl(o){o.documentElement?.setAttribute(li,"1"),o.documentElement?.setAttribute(di,"1")}function Wa(o){try{for(let e=o;e!==e.top;e=e.parent)if(e.frameElement?.id==="frmCheckerProcessoPro")return!0}catch{}return!1}function Nl(o,e){let r=()=>e.querySelector("#divInfraSidebarMenu ul#infraMenu")?(o.body&&!o.body.classList.contains("newSEI")&&o.body.classList.add("newSEI"),!0):!1;!r()&&e!==o&&e.readyState==="loading"&&e.addEventListener("DOMContentLoaded",r,{once:!0})}var Za=["Copiar","Abrir","Acoes"],Lr={Copiar:"Copiar",Abrir:"Abrir",Acoes:"A\xE7\xF5es"},_o={tipo:"local"},ao=(...o)=>({tipo:"acao",acoes:o}),te=(...o)=>({tipo:"funcao",funcoes:o}),nr=[{id:"copiar-numero",nome:"Copiar n\xFAmero SEI",rotulo:"Copiar n\xFAmero SEI",grupo:"Copiar",icone:"copiar",origem:_o,modo:"copy"},{id:"copiar-nome",nome:"Copiar nome do documento",rotulo:"Copiar nome do documento",grupo:"Copiar",icone:"documento",origem:_o,modo:"name"},{id:"copiar-link",nome:"Copiar link do documento",rotulo:"Copiar link do documento",grupo:"Copiar",icone:"link",origem:_o,modo:"link"},{id:"copiar-numero-link",nome:"Copiar n\xFAmero com link",rotulo:"Copiar n\xFAmero com link",grupo:"Copiar",icone:"link",origem:_o,modo:"numberlink"},{id:"copiar-nome-link",nome:"Copiar nome com link",rotulo:"Copiar nome com link",grupo:"Copiar",icone:"link",origem:_o,modo:"namelink"},{id:"duplicar",nome:"Duplicar documento",rotulo:"Duplicar documento",grupo:"Acoes",icone:"duplicar",origem:_o,modo:"clone"},{id:"copiar-para",nome:"Copiar para...",rotulo:"Copiar para outro processo",grupo:"Acoes",icone:"saida",origem:_o,modo:"copyto"},{id:"imprimir-web",nome:"Imprimir Web",rotulo:"Imprimir Web",grupo:"Abrir",icone:"imprimir",origem:ao("documento_imprimir_web")},{id:"nova-aba",nome:"Visualizar em nova aba",rotulo:"Visualizar em nova aba",grupo:"Abrir",icone:"novaAba",origem:{tipo:"conteudo"},modo:"view"},{id:"baixar",nome:"Baixar documento",rotulo:"Baixar documento",grupo:"Abrir",icone:"baixar",origem:{tipo:"conteudo"}},{id:"consultar",nome:"Consultar documento",rotulo:"Consultar documento",grupo:"Abrir",icone:"olho",origem:ao("documento_alterar","documento_alterar_recebido","documento_consultar","documento_consultar_recebido")},{id:"versoes",nome:"Vers\xF5es do documento",rotulo:"Vers\xF5es do documento",grupo:"Abrir",icone:"historico",origem:ao("documento_versao_listar")},{id:"bloco",nome:"Incluir em bloco",rotulo:"Incluir em bloco",grupo:"Acoes",icone:"camadas",origem:ao("bloco_escolher")},{id:"cancelar",nome:"Cancelar documento",rotulo:"Cancelar documento",grupo:"Acoes",icone:"cancelar",origem:ao("documento_cancelar")},{id:"circular",nome:"Gerar circular",rotulo:"Gerar circular",grupo:"Acoes",icone:"atualizar",origem:ao("documento_gerar_circular")},{id:"assinatura-externa",nome:"Assinatura externa",rotulo:"Assinatura externa",grupo:"Acoes",icone:"caneta",origem:ao("assinatura_externa_gerenciar")},{id:"excluir",nome:"Excluir documento",rotulo:"Excluir documento",grupo:"Acoes",icone:"lixeira",origem:te("excluirDocumento")},{id:"editar",nome:"Editar documento",rotulo:"Editar documento",grupo:"Acoes",icone:"lapis",origem:te("editarConteudo")},{id:"assinar",nome:"Assinar documento",rotulo:"Assinar documento",grupo:"Acoes",icone:"caneta",origem:te("assinarDocumento")},{id:"favorito",nome:"Adicionar aos favoritos",rotulo:"Adicionar aos favoritos",grupo:"Acoes",icone:"estrela",origem:ao("protocolo_modelo_gerenciar","protocolo_modelo_cadastrar")},{id:"ciencia",nome:"Ci\xEAncia",rotulo:"Ci\xEAncia",grupo:"Acoes",icone:"check",origem:te("cienciaDocumento")},{id:"email",nome:"Enviar por e-mail",rotulo:"Enviar por e-mail",grupo:"Acoes",icone:"email",origem:te("enviarEmailDocumento","encaminharEmail")},{id:"mover",nome:"Mover p/ outro processo",rotulo:"Mover p/ outro processo",grupo:"Acoes",icone:"mover",origem:ao("documento_mover")},{id:"intimacao",nome:"Intima\xE7\xE3o eletr\xF4nica",rotulo:"Intima\xE7\xE3o eletr\xF4nica",grupo:"Acoes",icone:"sino",origem:ao("md_pet_intimacao_cadastrar")}],Qa=[{id:"p-copiar-numero",nome:"Copiar n\xFAmero do processo",rotulo:"Copiar n\xFAmero do processo",grupo:"Copiar",icone:"copiar",origem:_o},{id:"p-copiar-so-numero",nome:"Copiar somente o n\xFAmero",rotulo:"Copiar somente o n\xFAmero",grupo:"Copiar",icone:"teclado",origem:_o},{id:"p-copiar-link",nome:"Copiar link do processo",rotulo:"Copiar link do processo",grupo:"Copiar",icone:"link",origem:_o},{id:"p-upload",nome:"Enviar Documento Externo",rotulo:"Enviar Documento Externo",grupo:"Acoes",icone:"subir",origem:_o},{id:"p-lote",nome:"A\xE7\xF5es em Lote",rotulo:"A\xE7\xF5es em Lote",grupo:"Acoes",icone:"ajustes",origem:_o},{id:"p-urgencia",nome:"Adicionar ou Remover Urg\xEAncia",rotulo:"Adicionar/Remover Urg\xEAncia",grupo:"Acoes",icone:"alerta",origem:_o},{id:"p-incluir-doc",nome:"Incluir Documento",rotulo:"Incluir Novo Documento",grupo:"Acoes",icone:"mais",origem:ao("documento_escolher_tipo")},{id:"p-alterar",nome:"Consultar/Alterar Processo",rotulo:"Consultar/Alterar Processo",grupo:"Abrir",icone:"lapis",origem:ao("procedimento_alterar","procedimento_consultar")},{id:"p-relacionado",nome:"Iniciar Processo Relacionado",rotulo:"Iniciar Proc. Relacionado",grupo:"Acoes",icone:"atualizar",origem:ao("procedimento_escolher_tipo_relacionado")},{id:"p-acompanhamento",nome:"Acompanhamento Especial",rotulo:"Acompanhamento Especial",grupo:"Abrir",icone:"olho",origem:ao("acompanhamento_gerenciar")},{id:"p-enviar",nome:"Enviar Processo",rotulo:"Enviar Processo",grupo:"Acoes",icone:"saida",origem:ao("procedimento_enviar")},{id:"p-andamento",nome:"Atualizar Andamento",rotulo:"Atualizar Andamento",grupo:"Acoes",icone:"atualizar",origem:ao("procedimento_atualizar_andamento")},{id:"p-atribuir",nome:"Atribuir Processo",rotulo:"Atribuir Processo",grupo:"Acoes",icone:"pessoa",origem:ao("procedimento_atribuicao_cadastrar")},{id:"p-duplicar",nome:"Duplicar Processo",rotulo:"Duplicar Processo",grupo:"Acoes",icone:"duplicar",origem:ao("procedimento_duplicar")},{id:"p-relacionamentos",nome:"Relacionamentos do Processo",rotulo:"Relacionamentos do Processo",grupo:"Abrir",icone:"camadas",origem:ao("procedimento_relacionar")},{id:"p-acesso-externo",nome:"Gerenciar Disponibiliza\xE7\xF5es de Acesso Externo",rotulo:"Gerenciar Acesso Externo",grupo:"Abrir",icone:"pessoa",origem:ao("acesso_externo_gerenciar")},{id:"p-anotacoes",nome:"Anota\xE7\xF5es",rotulo:"Anota\xE7\xF5es",grupo:"Abrir",icone:"nota",origem:ao("anotacao_registrar")},{id:"p-sobrestar",nome:"Sobrestar Processo",rotulo:"Sobrestar Processo",grupo:"Acoes",icone:"relogio",origem:ao("procedimento_sobrestar")},{id:"p-anexar",nome:"Anexar Processo",rotulo:"Anexar Processo",grupo:"Acoes",icone:"alca",origem:ao("procedimento_anexar")},{id:"p-pdf",nome:"Gerar Arquivo PDF do Processo",rotulo:"Gerar Arquivo PDF",grupo:"Abrir",icone:"baixar",origem:ao("procedimento_gerar_pdf")},{id:"p-zip",nome:"Gerar Arquivo ZIP do Processo",rotulo:"Gerar Arquivo ZIP",grupo:"Abrir",icone:"baixar",origem:ao("procedimento_gerar_zip")},{id:"p-ponto-controle",nome:"Gerenciar Ponto de Controle",rotulo:"Gerenciar Ponto de Controle",grupo:"Abrir",icone:"calendario",origem:ao("ponto_controle_gerenciar","controle_prazo_definir")},{id:"p-marcador",nome:"Gerenciar Marcador",rotulo:"Gerenciar Marcador",grupo:"Abrir",icone:"etiqueta",origem:ao("andamento_marcador_gerenciar")},{id:"p-concluir",nome:"Concluir Processo",rotulo:"Concluir/Reabrir Processo",grupo:"Acoes",icone:"check",origem:ao("procedimento_concluir")},{id:"p-ciencia",nome:"Ci\xEAncia",rotulo:"Ci\xEAncia",grupo:"Acoes",icone:"check",origem:te("cienciaProcesso")},{id:"p-correspondencia",nome:"Enviar Correspond\xEAncia Eletr\xF4nica",rotulo:"Enviar Correspond\xEAncia",grupo:"Acoes",icone:"email",origem:te("enviarEmailProcedimento")},{id:"p-bloco",nome:"Incluir em Bloco",rotulo:"Incluir em Bloco",grupo:"Acoes",icone:"camadas",origem:te("incluirEmBloco")},{id:"p-reabrir",nome:"Reabrir Processo",rotulo:"Concluir/Reabrir Processo",grupo:"Acoes",icone:"restaurar",origem:te("reabrirProcesso")},{id:"p-ordenar",nome:"Ordenar \xC1rvore do Processo",rotulo:"Ordenar \xC1rvore",grupo:"Acoes",icone:"ordenar",origem:ao("arvore_ordenar")}],Go="Ativar menu ao clicar",Ya=["Copiar n\xFAmero SEI","Copiar nome do documento","Copiar link do documento","Duplicar documento","Copiar para..."],Xa=["Copiar n\xFAmero do processo","Copiar link do processo","Enviar Documento Externo","A\xE7\xF5es em Lote","Atribuir Processo","Adicionar ou Remover Urg\xEAncia"],Ka=["Copiar n\xFAmero SEI","Copiar link do documento","Duplicar documento"],Jm={"Add/Remover Urg\xEAncia":"Adicionar ou Remover Urg\xEAncia","A\xE7\xF5es em lote":"A\xE7\xF5es em Lote"},Jt=o=>Jm[o]??o;function Tr(o,e){let r=Jt(e);return o.find(a=>a.nome===r)}var E1=nr.filter(o=>o.modo).map(o=>o.nome);var on="configViewFlashMenuPro",en="configViewFlashDocMenuPro",rn="configViewFlashDocArvorePro",an="configViewFlashPanelArvorePro",of=[["Copiar n\xFAmero do processo","direitos"],["Copiar somente o n\xFAmero","letraC"],["Copiar link do processo","link"],["Enviar Documento Externo","subir","Precisa da op\xE7\xE3o de envio de documentos externos"],["A\xE7\xF5es em Lote","engrenagem","Precisa da op\xE7\xE3o A\xE7\xF5es em lote"],["Adicionar ou Remover Urg\xEAncia","alerta","P\xF5e ou tira o (URGENTE) da especifica\xE7\xE3o"],["Incluir Documento","documentoTexto"],["Consultar/Alterar Processo","documentoAssinado"],["Iniciar Processo Relacionado","sincronizar"],["Acompanhamento Especial","olho"],["Enviar Processo","compartilhar"],["Atualizar Andamento","globo"],["Atribuir Processo","usuarios"],["Duplicar Processo","copia"],["Relacionamentos do Processo","relacionar"],["Gerenciar Disponibiliza\xE7\xF5es de Acesso Externo","usuarioGravata"],["Anota\xE7\xF5es","nota"],["Sobrestar Processo","pausa"],["Anexar Processo","clipe"],["Gerar Arquivo PDF do Processo","pdf"],["Gerar Arquivo ZIP do Processo","zip"],["Gerenciar Ponto de Controle","bandeira"],["Gerenciar Marcador","etiquetas"],["Concluir Processo","pastaAberta"],["Ci\xEAncia","joia"],["Enviar Correspond\xEAncia Eletr\xF4nica","envelope"],["Incluir em Bloco","camadas"],["Reabrir Processo","pastaAberta"],["Ordenar \xC1rvore do Processo","ordenar"]],ef=[["Copiar n\xFAmero SEI","direitos"],["Copiar nome do documento","documentoTexto"],["Copiar link do documento","link"],["Duplicar documento","copia"],["Copiar para...","encaminhar","Abre a janela de copiar para outro processo"],["Imprimir Web","imprimir"],["Visualizar em nova aba","janelas"],["Baixar documento","baixar"],["Consultar documento","usuarios"],["Incluir em bloco","livro"],["Cancelar documento","proibido"],["Vers\xF5es do documento","ramificacao"],["Gerar circular","circulo"],["Assinatura externa","documentoAssinado"],["Excluir documento","lixeira"],["Editar documento","lapis"],["Assinar documento","caneta"],["Adicionar aos favoritos","estrela"],["Ci\xEAncia","joia"],["Enviar por e-mail","arroba"],["Mover p/ outro processo","pastaSeta"],["Intima\xE7\xE3o eletr\xF4nica","megafone"],["Copiar n\xFAmero com link","circuloSeta"],["Copiar nome com link","linkExterno"]],rf=[["Copiar n\xFAmero SEI","direitos"],["Copiar nome do documento","documentoTexto"],["Copiar link do documento","link"],["Duplicar documento","copia"],["Copiar para...","encaminhar","Copiar documento para outro processo"],["Copiar n\xFAmero com link","circuloSeta"],["Copiar nome com link","linkExterno"],["Visualizar em nova aba","janelas"]],af=[["Anota\xE7\xF5es","nota","Notas do processo, logo abaixo de Consultar Andamento"],["Atribui\xE7\xE3o","usuarioGravata","Quem est\xE1 com o processo na unidade"],["Tipo de Procedimento","caixa","O tipo do processo"],["Marcador","etiquetas","Os marcadores do processo na unidade"],["N\xEDvel de Acesso","cadeado","P\xFAblico, restrito ou sigiloso"],["Interessados","usuarios","Quem \xE9 interessado no processo"],["Assuntos","favorito","Os assuntos do processo"],["Observa\xE7\xF5es","balao","As observa\xE7\xF5es da unidade"],["Bloco Interno","livro","Os blocos internos que incluem o processo"],["Acompanhamento Especial","olho","O acompanhamento especial do processo"]];function Ja(o,e){return o.map(([r,a,t])=>{let n=e==="processo"?Tr(Qa,r):e==="documento"?Tr(nr,r):void 0;return{nome:r,glifo:a,...t?{dica:t}:{},...n?{grupo:Lr[n.grupo]}:{}}})}var jo=[{id:"processo",rotulo:"Processo",glifo:"pastaAberta",titulo:"Menu r\xE1pido do processo",descricao:"O menu que abre no n\xFAmero do processo, no alto da \xE1rvore.",chave:on,bloco:"menuproc",rotuloGeral:"Menu r\xE1pido do processo",itens:Ja(of,"processo"),padrao:Xa,ordenavel:!0},{id:"documentos",rotulo:"Documentos",glifo:"documentoTexto",titulo:"Menu r\xE1pido dos documentos",descricao:"O menu que abre no \xEDcone de cada documento. O que depende do SEI s\xF3 aparece quando ele oferece a a\xE7\xE3o para o documento.",chave:en,bloco:"menudoc",rotuloGeral:"Menu r\xE1pido dos documentos",itens:Ja(ef,"documento"),padrao:Ya,ordenavel:!0},{id:"arvore",rotulo:"\xC1rvore",glifo:"arvore",titulo:"\xCDcones r\xE1pidos na \xE1rvore",descricao:"Os \xEDcones que ficam ao lado do nome de cada documento, na ordem escolhida.",chave:rn,bloco:"iconstree",rotuloGeral:"\xCDcones r\xE1pidos na \xE1rvore",itens:Ja(rf,null),padrao:Ka,ordenavel:!0},{id:"painel",rotulo:"Painel",glifo:"informacao",titulo:"Painel de Informa\xE7\xF5es na \xE1rvore",descricao:"Os pain\xE9is que aparecem abaixo da \xE1rvore do processo.",chave:an,bloco:"panelinfo",rotuloGeral:"Painel de Informa\xE7\xF5es na \xE1rvore",itens:Ja(af,null),padrao:Tt,ordenavel:!1}];var tn={nome:Go,glifo:"cursor",dica:"Abre o menu ao clicar no \xEDcone do documento, em vez de ao passar o mouse"};var nn=new Set;function tf(o){return nn.add(o),()=>void nn.delete(o)}function ot(o){for(let e of[...nn])try{e(o)}catch(r){console.warn("[SEI Pro] personaliza\xE7\xE3o:",r)}}var nf={[on]:"processo",[en]:"documentos",[rn]:"arvore",[an]:"painel"};function sf(o){let e=r=>{let a=r.key;if(a===null||a==="optionsPro")return ot("todas");let t=nf[a];t&&ot(t)};return o.addEventListener("storage",e),()=>o.removeEventListener("storage",e)}function _l(o,e){let r=jo.find(t=>t.id===e);if(!r)return"";let a=null;try{a=o.getItem(r.chave)}catch{a=null}return`${a??""}|${String(Be(o,`optionsFlashMenu_${r.bloco}`)??"")}`}function et(o,e,r){let a=new Map(jo.map(s=>[s.id,_l(o,s.id)])),n=tf(s=>{for(let c of jo){if(s!=="todas"&&s!==c.id)continue;let d=_l(o,c.id);d!==a.get(c.id)&&(a.set(c.id,d),r(c.id))}}),i=e?sf(e):()=>{};return()=>{n(),i()}}function Rl(o){return o.includes(" ")?o.split(" ").pop()??"":""}function ir(o){let e=Rl(o.trim());return e.includes("(")?e.replace(")","").replace("(","").trim():e}function zl(o){let e=o.trim(),r=Rl(e);return r&&e.split(" ").includes(r)?e.replace(r,"").trim():e}function $l(o){return o==="citacaodoc_2"?"SEI ":o==="citacaodoc_5"?"Doc. SEI n\xBA ":o==="citacaodoc_3"||o==="citacaodoc_4"?"":"SEI n\xBA "}var cf=o=>o.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"),sn=o=>o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),cn=(o,e)=>`<a href="${cf(o)}" target="_blank">${sn(e)}</a>`,ql=o=>({texto:ir(o.rotulo)});function Hl(o){let e=ir(o.rotulo);return o.citacaoOpcao==="citacaodoc_4"?{texto:e}:{texto:`${zl(o.rotulo)} (${$l(o.citacaoOpcao)}${e})`}}var Bl=o=>({texto:o.linkDocumento});function Vl(o){let e=ir(o.rotulo);return{texto:e,html:cn(o.linkDocumento,e)}}function Fl(o){let e=ir(o.rotulo);if(o.citacaoOpcao==="citacaodoc_4")return{texto:e,html:cn(o.linkDocumento,e)};let r=zl(o.rotulo),a=$l(o.citacaoOpcao);return{texto:`${r} (${a}${e})`,html:`${sn(r)} (${sn(a)}${cn(o.linkDocumento,e)})`}}var Ul=o=>/\d/.test(o)?(o.match(/\d+/g)??[]).join(""):o;function ln(o,e,r){return`${o}?acao=procedimento_trabalhar&id_procedimento=${e}${r?`&id_documento=${r}`:""}`}function Gl(o){return Za.flatMap(e=>o.filter(r=>r.grupo===e))}function dn(o,e,r){let a=new Set,t=[];for(let n of e??r){if(n===Go)continue;let i=Tr(o,n);i&&!a.has(i.id)&&(a.add(i.id),t.push(i))}return t}var jl=(o,e)=>{for(let r of e){let a=lo([...o],r);if(a)return a}return null};function Wl(o,e){return e.find(r=>o?.includes(r))??null}var Zl={excluirDocumento:"linkExcluirDocumento",cienciaDocumento:"linkCienciaDocumento",assinarDocumento:"linkAssinarDocumento",editarConteudo:"linkEditarConteudo",enviarEmailDocumento:"linkDocumentoEnviarEmail",encaminharEmail:"linkEncaminharEmail",cienciaProcesso:"linkCienciaProcesso",reabrirProcesso:"linkReabrirProcesso",enviarEmailProcedimento:"linkProcedimentoEnviarEmail"};function lf(o){let e=o.rotulo.trim()||o.id;return o.dado?.externo?e:`${e}.html`}var df=new Set(["copiar-link","copiar-numero-link","copiar-nome-link"]);function pf(o,e,r){let a=r.servicos,t={rotulo:e.rotulo,citacaoOpcao:r.citacao,linkDocumento:ln(r.base,r.idProcedimento,e.id)};switch(o.id){case"copiar-numero":return{executar:()=>a.copiar(ql(t),"N\xFAmero SEI copiado.")};case"copiar-nome":return{executar:()=>a.copiar(Hl(t),"Nome copiado.")};case"copiar-link":return{executar:()=>a.copiar(Bl(t),"Link copiado.")};case"copiar-numero-link":return{executar:()=>a.copiar(Vl(t),"N\xFAmero com link copiado.")};case"copiar-nome-link":return{executar:()=>a.copiar(Fl(t),"Nome com link copiado.")};case"duplicar":case"copiar-para":{let n=e.dado?.externo===!0,i=e.dado?.cancelado===!0,s=!r.podeIncluirDocumento,c=i?"cancelado":n?"s\xF3 documento do SEI":e.dado?void 0:"indispon\xEDvel";if(o.id==="copiar-para")return{desativado:!!c||void 0,dica:c,executar:()=>a.legado("copiar-para",e.id)};let d=c??(s?"processo fechado":void 0);return{desativado:!!d||void 0,dica:d,executar:async()=>{let p=e.dado?.numero||(e.rotulo.match(/(\d{5,})\)?\s*$/)?.[1]??"");if(!p)return a.avisar("N\xE3o foi poss\xEDvel achar o n\xFAmero SEI deste documento.",6e3);let m=!1;if(/minuta/i.test(e.rotulo)){let u=await a.perguntarMinuta();if(!u)return;m=u==="remover"}await a.duplicar(p,m)}}}default:return{executar:()=>{}}}}function Ql(o,e,r){let a={id:o.id,nome:o.nome,grupo:o.grupo,rotulo:o.rotulo,icone:o.icone},t=r.servicos,n=e.dado,i=o.origem;if(i.tipo==="local")return!(n?.numero||ir(e.rotulo))||df.has(o.id)&&e.id.includes("-")?null:{...a,...pf(o,e,r)};if(!n)return null;if(i.tipo==="conteudo"){if(!n.src)return null;let p=n.src;return o.id==="baixar"?{...a,executar:()=>t.baixar(p,lf(e))}:{...a,executar:()=>t.abrirEmNovaAba(p)}}if(i.tipo==="acao"){let p=jl(n.acoes,i.acoes);return p?o.id==="imprimir-web"?{...a,executar:()=>t.abrirEmNovaAba(p)}:{...a,executar:()=>t.abrirNoVisualizador(p)}:null}let s=Wl(n.funcoes,i.funcoes);if(!s)return null;let c=Zl[s];if(!c)return null;let d=async p=>{let m=await t.linkDaTela(n.link,c);if(!m)return t.avisar("O SEI n\xE3o devolveu o endere\xE7o desta a\xE7\xE3o. Abra o documento e use o bot\xE3o da barra.",6e3);p==="aba"?t.abrirEmNovaAba(m):t.abrirNoVisualizador(m)};switch(o.id){case"excluir":return{...a,perigo:!0,executar:async()=>{await t.confirmar(`Excluir o documento ${e.rotulo.trim()}?`,"Excluir")&&await d("visualizador")}};case"ciencia":return{...a,executar:()=>d("visualizador")};case"editar":return n.assinado||n.cancelado?null:{...a,executar:()=>d("aba")};default:return{...a,executar:()=>d("aba")}}}function Yl(o,e){let r=[];for(let a of dn(nr,e.selecao,Ya)){let t=Ql(a,o,e);t&&r.push(t)}return Gl(r)}function rt(o,e,r){let a=[];for(let t of dn(nr,r,Ka)){if(!t.modo||t.id==="duplicar"&&(o.dado?.externo!==!1||!e.podeIncluirDocumento)||t.id==="nova-aba"&&!o.dado?.src)continue;let n=Ql(t,o,e);n&&!n.desativado&&a.push({...n,modo:t.modo})}return a}function Xl(o){let e=o.servicos,r=[],a=ln(o.base,o.idProcedimento);for(let t of dn(Qa,o.selecao,Xa)){let n={id:t.id,nome:t.nome,grupo:t.grupo,rotulo:t.rotulo,icone:t.icone},i=t.origem;if(i.tipo==="local"){switch(t.id){case"p-copiar-numero":r.push({...n,executar:()=>e.copiar({texto:o.protocolo},"N\xFAmero do processo copiado.")});break;case"p-copiar-so-numero":r.push({...n,executar:()=>e.copiar({texto:Ul(o.protocolo)},"N\xFAmero copiado.")});break;case"p-copiar-link":r.push({...n,executar:()=>e.copiar({texto:a},"Link do processo copiado.")});break;case"p-upload":o.uploadLigado&&r.push({...n,executar:()=>e.legado("enviar-externo")});break;case"p-lote":o.loteLigado&&r.push({...n,executar:()=>e.legado("acoes-em-lote")});break;case"p-urgencia":r.push({...n,executar:()=>e.alternarUrgencia()});break}continue}if(i.tipo==="acao"){let s=jl(o.acoesProcesso,i.acoes);s&&r.push({...n,executar:()=>e.abrirNoVisualizador(s)});continue}if(i.tipo==="funcao"){let s=Wl(o.funcoesProcesso,i.funcoes);if(!s)continue;if(s==="incluirEmBloco"){r.push({...n,executar:()=>{e.clicarBotaoNativo(s)||e.avisar("Clique no n\xFAmero do processo para abri-lo e use este item de novo.",6e3)}});continue}let c=Zl[s];if(!c)continue;r.push({...n,executar:async()=>{let d=await e.linkDaTela(o.linkProcesso,c);if(!d)return e.avisar("O SEI n\xE3o devolveu o endere\xE7o desta a\xE7\xE3o. Abra o processo e use o bot\xE3o da barra.",6e3);s==="enviarEmailProcedimento"?e.abrirEmNovaAba(d):e.abrirNoVisualizador(d)}})}}return Gl(r)}var kr="spro-pm-icone",Kl="data-spro-pm-sig",Jl=["breackline_doc"];function uf(o){return(o.textContent??"").replace(/\s+/g," ").trim()}function mf(o,e){return l("span",{class:`action-doc action-${o.modo} ${kr}`,"data-id":e,"data-action":o.modo,"data-rotulo":o.rotulo,role:"button",tabindex:"-1","aria-label":o.rotulo},W(o.icone,12))}function ff(o,e,r){let a=r.map(i=>i.modo).join(","),t=[];for(let i=o.nextElementSibling;i;i=i.nextElementSibling)if(i.classList.contains(kr))t.push(i);else{if(Jl.some(s=>i.classList.contains(s))||i.classList.contains("action-doc"))continue;break}if(t=t.filter(i=>i.getAttribute("data-id")===e),t.length&&t[0]?.getAttribute(Kl)===a&&t.length===r.length)return!1;for(let i of t)i.remove();if(!r.length)return!0;let n=o;for(;n.nextElementSibling&&Jl.some(i=>n.nextElementSibling?.classList.contains(i));)n=n.nextElementSibling;for(let i of r){let s=mf(i,e);s.setAttribute(Kl,a),n.after(s),n=s}return!0}function od(o,e,r,a,t){let n=0,i=a(),s=t();for(let c of o.querySelectorAll('a[id^="anchor"]:not([id^="anchorImg"])')){let d=Uo(c.id,"anchor");if(!d||d===e||!o.getElementById(`anchorImg${d}`))continue;let p=r(d,uf(c)),m=rt(p,i,s);ff(c,d,m)&&(n+=1)}return n}function pn(o){for(let e of o.querySelectorAll(`.${kr}`))e.remove()}function ed(o,e,r){let t=o.defaultView?.MutationObserver??globalThis.MutationObserver,n,i=()=>{clearTimeout(n),n=setTimeout(r,150)},s=o.querySelector("#divArvore")??o.body,c=typeof t=="function"&&s?new t(i):null;c?.observe(s,{childList:!0,subtree:!0});let d=u=>{if(u.getAttribute("aria-busy")==="true")return;let f=u.getAttribute("data-id")??"",h=u.getAttribute("data-action")??"";u.setAttribute("aria-busy","true");let b=()=>{u.removeAttribute("aria-busy"),u.classList.add("feito"),setTimeout(()=>u.classList.remove("feito"),900)};Promise.resolve(e(f,h)).catch(g=>console.warn("[SEI Pro] \xEDcone r\xE1pido:",g)).finally(b)},p=u=>{let f=u.target?.closest?.(`.${kr}`);f&&(u.preventDefault(),u.stopPropagation(),d(f))},m=u=>{if(u.key!=="Enter"&&u.key!==" ")return;let f=u.target?.closest?.(`.${kr}`);f&&(u.preventDefault(),d(f))};return o.addEventListener("click",p,!0),o.addEventListener("keydown",m,!0),()=>{c?.disconnect(),clearTimeout(n),o.removeEventListener("click",p,!0),o.removeEventListener("keydown",m,!0)}}function rd(o,e,r){let a=o.ownerDocument,t=l("div",{class:"spro-menu-pop spro-pm",role:"menu","aria-label":r.rotulo,...r.escuro?{"data-tema":"escuro"}:{}}),n=[],i=!1,s=u=>{let f=l("button",{type:"button",role:"menuitem",class:`spro-menu-item${u.perigo?" spro-menu-perigo":""}${u.desativado?" spro-pm-desativado":""}`,tabindex:"-1","data-item":u.id,...u.desativado?{"aria-disabled":"true"}:{}},l("span",{class:"spro-menu-icone","aria-hidden":"true"},W(u.icone,15)),l("span",{class:"spro-menu-rotulo"},u.rotulo),u.dica?l("span",{class:"spro-menu-dica"},u.dica):null);return f.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation(),!u.desativado&&(p(!0),r.aoEscolher(u))}),n.push(f),f};for(let u of Za){let f=e.filter(h=>h.grupo===u);f.length&&t.append(l("div",{class:"spro-pm-grupo",role:"group","aria-label":Lr[u]},l("div",{class:"spro-pm-titulo","aria-hidden":"true"},Lr[u]),...f.map(s)))}r.rodape?.length&&t.append(l("div",{class:"spro-menu-sep",role:"separator"}),...r.rodape.map(s));let c=u=>{if(!n.length)return;let f=(u+n.length)%n.length;for(let[h,b]of n.entries())b.setAttribute("tabindex",h===f?"0":"-1");n[f]?.focus?.({preventScroll:!0})};for(let u of n)u.addEventListener("pointermove",()=>c(n.indexOf(u)));let d=Kr(o,t,{largura:r.largura??236,alturaMaxima:440,distancia:-8,aoFechar:()=>p(!1)});o.setAttribute("aria-haspopup","menu"),o.setAttribute("aria-expanded","true");function p(u){if(i)return;i=!0;let f=t.contains(a.activeElement);d.fechar(),o.setAttribute("aria-expanded","false"),a.removeEventListener("keydown",m,!0),(u||f)&&o.focus?.({preventScroll:!0}),r.aoFechar()}function m(u){if(u.key==="Escape"){u.preventDefault(),u.stopPropagation(),p(!0);return}if(!r.focar&&!t.contains(a.activeElement))return;let f=n.findIndex(h=>h.getAttribute("tabindex")==="0");switch(u.key){case"ArrowDown":c(f+1);break;case"ArrowUp":c(f-1);break;case"Home":c(0);break;case"End":c(n.length-1);break;case"Enter":case" ":n[f]?.click();break;case"Tab":p(!0);return;default:return}u.preventDefault(),u.stopPropagation()}return a.addEventListener("keydown",m,!0),r.focar&&c(0),{el:t,fechar:()=>p(!1)}}var gf="seipro-processo-menu",un="data-spro-pm-pedido";async function vf(o,e){if(!e.html)return Dt(o,e.texto);let r=o.defaultView;try{if(r?.ClipboardItem&&r.navigator.clipboard?.write)return await r.navigator.clipboard.write([new r.ClipboardItem({"text/html":new Blob([e.html],{type:"text/html"}),"text/plain":new Blob([e.texto],{type:"text/plain"})})]),!0}catch{}let a=!1,t=n=>{n.clipboardData?.setData("text/html",e.html??""),n.clipboardData?.setData("text/plain",e.texto),n.preventDefault()};o.addEventListener("copy",t);try{a=o.execCommand("copy")}catch{a=!1}return o.removeEventListener("copy",t),a}function ad(o){let e=o.getElementById("ifrConteudoVisualizacao")??o.getElementById("ifrVisualizacao");if(!e)return[];let r=[e];try{let a=e.contentDocument?.getElementById("ifrVisualizacao");a&&a!==e&&r.push(a)}catch{}return r}function td(o){let{ctx:e}=o,r=e.doc,a=i=>new URL(i,r.baseURI).href,t=(i,s)=>po(e,i,s),n=(i,s,c)=>new Promise(d=>{let p=null,m=to(e,{titulo:i,icone:"alerta",largura:420,conteudo:[l("p",{},s),So(...c.map(u=>u.principal?Oo(u.rotulo,()=>{p=u.id,m.fechar()}):l("button",{type:"button",class:"spro-botao",onclick:()=>{p=u.id,m.fechar()}},u.rotulo)))],aoFechar:()=>d(p)})});return{async copiar(i,s){let c=await vf(r,i);t(c?s:"N\xE3o foi poss\xEDvel copiar.",1800)},abrirNoVisualizador(i){let s=ad(e.topo),c=s[s.length-1];if(!c)return t("N\xE3o achei o visualizador do SEI nesta tela.",5e3);c.setAttribute("src",a(i))},abrirEmNovaAba(i){let s=l("a",{href:a(i),target:"_blank",rel:"noopener"});r.body.append(s),s.click(),s.remove()},baixar(i,s){let c=l("a",{href:a(i),download:s});r.body.append(c),c.click(),c.remove()},async duplicar(i,s){t("Duplicando o documento...",2e4);try{await Xn(o.sei,i,{aplicar:!0},{semMinuta:s}),t(`Documento ${i} duplicado. Atualizando a \xE1rvore...`,5e3),o.recarregarArvore()}catch(c){t(To(c),8e3)}},async perguntarMinuta(){let i=await n("Duplicar documento","Deseja duplicar o documento sem a denomina\xE7\xE3o MINUTA?",[{id:"manter",rotulo:"Mantenha MINUTA"},{id:"remover",rotulo:"Remova a denomina\xE7\xE3o MINUTA",principal:!0}]);return i==="remover"||i==="manter"?i:null},async confirmar(i,s){return await n("Confirmar",i,[{id:"voltar",rotulo:"Voltar"},{id:"ok",rotulo:s,principal:!0}])==="ok"},async linkDaTela(i,s){let c=await o.http.obter(i),d=new RegExp(`var\\s+${s}\\s*=\\s*'([^']+)'`).exec(c.html);return d?(d[1]??"").replace(/&amp;/g,"&"):null},legado(i,s){r.documentElement.setAttribute(un,`${i}|${s??""}`);let c=r.defaultView?.Event??Event;r.dispatchEvent(new c(gf)),r.documentElement.hasAttribute(un)&&(r.documentElement.removeAttribute(un),t("Esta fun\xE7\xE3o ainda est\xE1 carregando. Tente de novo em instantes.",5e3))},async alternarUrgencia(){if(!e.loja.ler("dadosProcesso").dado?.disponivel)return e.recarregar("dadosProcesso"),t("Carregando os dados do processo. Tente de novo em instantes.",5e3);await ka(e,"URGENTE")},clicarBotaoNativo(i){for(let s of ad(e.topo))try{let c=s.contentDocument?.querySelector(`#divArvoreAcoes a[onclick*="${i}("]`);if(c)return c.click(),!0}catch{}return!1},avisar:t}}var hf="configViewFlashMenuPro",bf="configViewFlashDocMenuPro",xf="configViewFlashDocArvorePro";function nd(o){let{ctx:e}=o,r=e.doc,a=o.esperaAbrir??150,t=o.esperaFechar??300;Do(r);let n=new Ko(e.arv.documentos);n.lerDoIframe(r);let i=()=>({...e.arv,documentos:n.todos()}),s=o.sei??new Cr(r.location?.href??"https://sei.invalido/sei/controlador.php",i,()=>ee(e.topo)),c=o.servicos??td({ctx:e,http:o.http,sei:s,recarregarArvore:o.recarregarArvore??(()=>r.location.reload())}),d=`${r.location?.origin??""}${r.location?.pathname??""}`,p=()=>!!fo(i(),"documento_escolher_tipo"),m=M=>({selecao:M,citacao:_r(o.dataValues,"citacaodoc"),base:d,idProcedimento:e.arv.idProcedimento,protocolo:e.arv.protocolo,linkProcesso:e.arv.linkProcesso,acoesProcesso:e.arv.acoesProcesso,funcoesProcesso:e.arv.funcoesProcesso??[],podeIncluirDocumento:p(),uploadLigado:Ao(o.dataValues,"uploaddocsexternos"),loteLigado:Ao(o.dataValues,"acoesemlote"),servicos:c}),u=()=>Ve(e.armazenamento,bf),f=()=>Ve(e.armazenamento,hf),h=()=>Ve(e.armazenamento,xf),b=()=>u()?.includes(Go)??!1,g=(M,T)=>{let v=n.obter(M);return v||(n.lerDoIframe(r),v=n.obter(M)),{id:M,rotulo:T,dado:v}},E=M=>({id:"personalizar",nome:"Personalizar Menu",grupo:"Acoes",rotulo:"Personalizar menu",icone:"ajustes",executar:()=>o.personalizar?o.personalizar(M):c.legado("personalizar")}),x=M=>{let T=M;if(!T?.closest)return null;let v=T.closest('a[id^="anchorImg"]');if(v){let N=Uo(v.id,"anchorImg");return N&&N!==e.arv.idProcedimento&&Pr(e.armazenamento,"menudoc")?{tipo:"documento",ancora:v,id:N}:null}let w=T.closest(`a[id="anchor${e.arv.idProcedimento}"]`);return w&&Pr(e.armazenamento,"menuproc")?{tipo:"processo",ancora:w}:null},C=M=>{if(M.tipo==="processo")return{itens:Xl(m(f())),rotulo:"Menu do processo"};let T=r.getElementById(`anchor${M.id}`),v=g(M.id,(T?.textContent??"").replace(/\s+/g," ").trim());return{itens:Yl(v,m(u())),rotulo:"Menu do documento"}},O=null,S=null,I,$=()=>{clearTimeout(I),S&&clearTimeout(S.timer),S=null;let M=O;O=null,M?.menu.fechar()},Z=(M,T)=>{if(O?.ancora===M.ancora)return;$();let{itens:v,rotulo:w}=C(M);if(!v.length)return;let N=rd(M.ancora,v,{rotulo:w,escuro:wo(r),focar:T,rodape:[E(M.tipo==="processo"?"processo":"documentos")],aoFechar:()=>{O?.menu===N&&(O=null)},aoEscolher:U=>{Promise.resolve().then(()=>U.executar()).catch(y=>{console.warn("[SEI Pro] menu da \xE1rvore:",y),c.avisar("N\xE3o foi poss\xEDvel concluir a a\xE7\xE3o.",5e3)})}});O={menu:N,ancora:M.ancora},N.el.addEventListener("mouseenter",()=>clearTimeout(I)),N.el.addEventListener("mouseleave",()=>Q())},Q=()=>{clearTimeout(I),I=setTimeout($,t)},Y=M=>{let T=M;return T?!!(O&&(O.ancora.contains(T)||O.menu.el.contains(T))||S?.ancora.contains(T)):!1},A=M=>{if(Y(M.target)){clearTimeout(I);return}let T=x(M.target);if(S&&(clearTimeout(S.timer),S=null),!T||T.tipo==="documento"&&b()){O&&Q();return}O&&Q(),S={ancora:T.ancora,timer:setTimeout(()=>{S=null,Z(T,!1)},a)}},z=M=>{M.relatedTarget||(S&&(clearTimeout(S.timer),S=null),O&&Q())},R=M=>{let T=x(M.target);if(T){if(T.tipo==="documento"&&b()){M.preventDefault(),M.stopImmediatePropagation(),O?.ancora===T.ancora?$():Z(T,!1);return}T.tipo==="documento"&&O?.ancora===T.ancora&&$()}},B=M=>{let T=x(M.target);!T||!(M.key==="ArrowDown"||(M.key==="Enter"||M.key===" ")&&T.tipo==="documento"&&b())||(M.preventDefault(),M.stopImmediatePropagation(),Z(T,!0))};r.addEventListener("mouseover",A),r.addEventListener("mouseout",z),r.addEventListener("click",R,!0),r.addEventListener("keydown",B,!0);let J=null,X=()=>{if(!Pr(e.armazenamento,"iconstree")){pn(r);return}od(r,e.arv.idProcedimento,g,()=>m(u()),h)},V=()=>{if(!Pr(e.armazenamento,"iconstree")){J?.(),J=null,pn(r);return}J??=ed(r,async(M,T)=>{let v=r.getElementById(`anchor${M}`),w=g(M,(v?.textContent??"").replace(/\s+/g," ").trim());await rt(w,m(u()),h()).find(U=>U.modo===T)?.executar()},X),X()};V();let P=et(e.armazenamento,r.defaultView,M=>{M!=="painel"&&($(),V())}),D=n.acompanharPastas(r,()=>setTimeout(X,80)),q=Qo(r,()=>{O&&(wo(r)?O.menu.el.setAttribute("data-tema","escuro"):O.menu.el.removeAttribute("data-tema"))});return{documentos:n,abrir(M,T=!1){let v=Uo(M.id,"anchorImg");if(v)return Z({tipo:"documento",ancora:M,id:v},T);Z({tipo:"processo",ancora:M},T)},atual:()=>O?.menu??null,parar(){$(),r.removeEventListener("mouseover",A),r.removeEventListener("mouseout",z),r.removeEventListener("click",R,!0),r.removeEventListener("keydown",B,!0),J?.(),P(),D(),q()}}}var id={direitos:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M16.59 8.79A5.6 5.6 0 1 0 16.59 15.21L14.78 13.95A3.4 3.4 0 1 1 14.78 10.05z"],letraC:["M19.28 6.11A9.5 9.5 0 1 0 19.28 17.89L16.21 15.54A5.5 5.5 0 1 1 16.21 8.46z"],link:["M9.01 21.49L12.69 17.81A4.6 4.6 0 0 0 6.19 11.31L2.51 14.99A4.6 4.6 0 0 0 9.01 21.49z","M7.46 19.94L11.14 16.26A2.4 2.4 0 0 0 7.74 12.86L4.06 16.54A2.4 2.4 0 0 0 7.46 19.94z","M17.81 12.69L21.49 9.01A4.6 4.6 0 0 0 14.99 2.51L11.31 6.19A4.6 4.6 0 0 0 17.81 12.69z","M16.26 11.14L19.94 7.46A2.4 2.4 0 0 0 16.54 4.06L12.86 7.74A2.4 2.4 0 0 0 16.26 11.14z","M10.62 15.15L15.15 10.62A1.25 1.25 0 0 0 13.38 8.85L8.85 13.38A1.25 1.25 0 0 0 10.62 15.15z"],subir:["M12 2.5 5.5 9h4.3v7h4.4V9h4.3z","M3 15.5h3v3.5h12v-3.5h3V22H3z"],baixar:["M12 17.5 5.5 11h4.3V3h4.4v8h4.3z","M3 15.5h3v3.5h12v-3.5h3V22H3z"],engrenagem:["M19.84 9.6L22.34 10.18L22.34 13.82L19.84 14.4L19.24 15.85L20.6 18.02L18.02 20.6L15.85 19.24L14.4 19.84L13.82 22.34L10.18 22.34L9.6 19.84L8.15 19.24L5.98 20.6L3.4 18.02L4.76 15.85L4.16 14.4L1.66 13.82L1.66 10.18L4.16 9.6L4.76 8.15L3.4 5.98L5.98 3.4L8.15 4.76L9.6 4.16L10.18 1.66L13.82 1.66L14.4 4.16L15.85 4.76L18.02 3.4L20.6 5.98L19.24 8.15z","M8.4 12a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0z"],documentoTexto:["M6 2h8.5l5.5 5.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z","M14 3.6v4.4h4.4z","M7.6 12h8.8v1.7H7.6z","M7.6 15.6h8.8v1.7H7.6z"],documentoAssinado:["M6 2h8.5l5.5 5.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z","M14 3.6v4.4h4.4z","M8.2 16.2l1.3-1.3 1.6 1.6 3.4-3.4 1.3 1.3-4.7 4.7z"],sincronizar:["M4.48 9.26A8 8 0 0 1 18.3 7.07L16.1 8.8A5.2 5.2 0 0 0 7.11 10.22zM14.22 9.92L19.44 11.76L20.46 6.32z","M19.52 14.74A8 8 0 0 1 5.7 16.93L7.9 15.2A5.2 5.2 0 0 0 16.89 13.78zM9.78 14.08L4.56 12.24L3.54 17.68z"],compartilhar:["M5.5 4H12v2.4H6.4v11.2h11.2V13H20v6a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19V5.5A1.5 1.5 0 0 1 5.5 4z","M14.5 2.5H21.5V9.5L18.9 6.9 12.9 12.9 11.1 11.1 17.1 5.1z"],copia:["M9 7h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z","M4 2h10a2 2 0 0 1 2 2v1.5h-2.2V4.2H4.2v10H5.5v2.3H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"],relacionar:["M3 12L3 8.5L6.5 5L14 5L14 2L21 6.5L14 11L14 8L7.5 8L6 9.5L6 12z","M21 12L21 15.5L17.5 19L10 19L10 22L3 17.5L10 13L10 16L16.5 16L18 14.5L18 12z"],pausa:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M8.4 7.5h2.5v9H8.4z","M13.1 7.5h2.5v9h-2.5z"],clipe:["M11.78 20.23L18.98 11.65A5.2 5.2 0 0 0 11.02 4.97L3.82 13.55A5.2 5.2 0 0 0 11.78 20.23z","M10.33 19.01L17.53 10.43A3.3 3.3 0 0 0 12.47 6.19L5.27 14.77A3.3 3.3 0 0 0 10.33 19.01z"],pdf:["M6 2h8.5l5.5 5.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z","M14 3.6v4.4h4.4z","M7.2 13h9.6v5H7.2z"],zip:["M6 2h8.5l5.5 5.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z","M10.2 3.2h1.8v1.8h-1.8z","M12 5h1.8v1.8H12z","M10.2 6.8h1.8v1.8h-1.8z","M12 8.6h1.8v1.8H12z","M10.2 10.4h1.8v1.8h-1.8z","M10 13.6h4V19h-4z"],bandeira:["M4.5 2.5h2V22h-2z","M6.5 4C9.5 2.4 12 5.4 15.5 4.4c1.6-.5 2.7-1 4-1.6v10c-1.3.7-2.4 1.2-4 1.7-3.5 1-6-2-9-.5z"],pasta:["M2.5 5.5a2 2 0 0 1 2-2h4.6l2 2.4h8.4a2 2 0 0 1 2 2v10.2a2 2 0 0 1-2 2H4.5a2 2 0 0 1-2-2z"],pastaAberta:["M2.5 5.5a2 2 0 0 1 2-2h4.6l2 2.4h7.4a2 2 0 0 1 2 2V10H7.2a2 2 0 0 0-1.9 1.4L2.5 19.6z","M5.9 11.9a1 1 0 0 1 .95-.7H22a.8.8 0 0 1 .76 1.05l-2.3 7.2a1.8 1.8 0 0 1-1.7 1.25H3.6z"],joia:["M2 10.5h4.4V21H2z","M8 10.5l3.4-7.2c.3-.7 1-1.1 1.7-1.1 1.3 0 2.2 1.2 1.9 2.4L14 9h5.5a2.5 2.5 0 0 1 2.4 3.1l-1.7 6.6a2.5 2.5 0 0 1-2.4 1.8H8z"],envelope:["M3 9.4 12 3l9 6.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M7.4 11.4h9.2v1.7H7.4z","M7.4 14.9h6v1.7h-6z"],camadas:["M12 2 2 7.5 12 13l10-5.5z","M3.6 11.2 2 12l10 5.5 10-5.5-1.6-.8L12 15.4z","M3.6 15.7 2 16.5 12 22l10-5.5-1.6-.8L12 19.9z"],ordenar:["M6.2 3h2.4v13H11.4l-4 4.6-4-4.6h2.8z","M13 4h4.2v2.3H13z","M13 9h7v2.3h-7z","M13 14h9.2v2.3H13z","M13 19h4v2.3h-4z"],encaminhar:["M14 4 22 11l-8 7v-4C8.8 14 5 16 2.6 20 3.2 13.4 6.9 9.2 14 8.4z"],imprimir:["M7 2h10v5H7z","M5 8.5h14a3 3 0 0 1 3 3V17h-4v-3H6v3H2v-5.5a3 3 0 0 1 3-3z","M7.5 15.5h9V22h-9z","M9.4 17.6h5.2V19H9.4z","M9.4 19.9h5.2v1.3H9.4z"],janelas:["M8 3h11.5A1.5 1.5 0 0 1 21 4.5V15a1.5 1.5 0 0 1-1.5 1.5H18V14.4h.8V7.2H9.2v1.2H7V4.5A1.5 1.5 0 0 1 8.5 3z","M3.5 8.5H15A1.5 1.5 0 0 1 16.5 10v9.5A1.5 1.5 0 0 1 15 21H3.5A1.5 1.5 0 0 1 2 19.5V10a1.5 1.5 0 0 1 1.5-1.5z","M4.2 12h9.6v6.6H4.2z"],proibido:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z","M5.56 7.12 7.12 5.56 18.44 16.88 16.88 18.44z"],ramificacao:["M6 2.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z","M6 16.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z","M18 2.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z","M5 7.6h2v8.8H5z","M17 7.6h2V9a4.2 4.2 0 0 1-4.2 4.2H11a2.6 2.6 0 0 0-2.6 2.6v.6H6.4v-.6A4.6 4.6 0 0 1 11 11.2h3.8A2.2 2.2 0 0 0 17 9z"],circulo:["M17.1 3.17A10.2 10.2 0 1 1 8.51 2.42L9.4 4.86A7.6 7.6 0 1 0 15.8 5.42z"],caneta:["M15.6 2.4 21.6 8.4 10.8 19.2 3.6 20.4l1.2-7.2z","M14.6 8.6a1.7 1.7 0 1 0 2.4 2.4 1.7 1.7 0 0 0-2.4-2.4z"],estrela:["M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8l-6.3 3.7 1.7-7.3L2 9.5l7.1-.6z"],arroba:["M20.6 18.02A10.5 10.5 0 1 1 22.5 12L20.2 12A8.2 8.2 0 1 0 18.72 16.7z","M7.6 12a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0z","M9.8 12a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0z","M15.6 8.4h2.4v8.4h-2.4z"],pastaSeta:["M2.5 5.5a2 2 0 0 1 2-2h4.6l2 2.4h8.4a2 2 0 0 1 2 2v10.2a2 2 0 0 1-2 2H4.5a2 2 0 0 1-2-2z","M7 11.2h5.6V9.2l4.2 3.3-4.2 3.3v-2H7z"],megafone:["M3 9.2h4.2L16.4 4v16l-9.2-5.2H3z","M5 15.6h3l1.2 5H6.4z","M18.4 8.6l2.8-1.6.9 1.5-2.8 1.6z","M18.6 11.2h3.4v1.8h-3.4z","M18.4 15.2l2.8 1.6-.9 1.5-2.8-1.6z"],linkExterno:["M5.5 4H11v2.4H6.4v11.2h11.2V13H20v6a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19V5.5A1.5 1.5 0 0 1 5.5 4z","M14 2.5h7.5V10L18.7 7.2 11.9 14 10.1 12.2 16.9 5.4z"],cursor:["M5 2l14 10.5-6.2 1 3.7 7-2.8 1.5-3.7-7L5 20z"],circuloSeta:["M22.5 12A10.5 10.5 0 1 1 22.5 11.98L20.3 11.99A8.3 8.3 0 1 0 20.3 12z","M7.11 10.22A5.2 5.2 0 0 1 17.2 12L15 12A3 3 0 0 0 9.18 10.97z"],arvore:["M9 2h6v5H9z","M2 16h6v5H2z","M16 16h6v5h-6z","M11 7h2v3.5h6V16h-2v-3.5H7V16H5v-5.5h6z"],informacao:["M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21z","M10.7 10.5h2.6V18h-2.6z","M10.6 6h2.8v2.6h-2.8z"]},sd="http://www.w3.org/2000/svg";function Af(o){return o in id?id[o]:Nt[o]}function Se(o,e=16,r=document){let a=r.createElementNS(sd,"svg"),t={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"currentColor",stroke:"none","aria-hidden":"true",focusable:"false",class:"spro-glifo spro-icone"};for(let[i,s]of Object.entries(t))a.setAttribute(i,s);let n=r.createElementNS(sd,"path");return n.setAttribute("d",Af(o).join("")),n.setAttribute("fill-rule","evenodd"),a.append(n),a}var mn="data-spro-nativo",fn="spro-nat-icone",Ef="spro-nat-pasta",tt=16,yf=[".sp.gov.br",".antt.gov.br"],Pf="SEI Pro";function Df(o,e,r){return Wo(o,"disablequery")?!0:r!==Pf||!yf.some(a=>e.includes(a))?!1:Ao(o,"disablequery")||Wo(o,"disablequery")}function nt(o,e){return o.setAttribute("class",`${o.getAttribute("class")??""} ${e}`.trim()),o}function at(o){return o.hasAttribute(mn)?!1:(o.setAttribute(mn,"1"),!0)}function wf(o){if(!o)return"";let e=Hn(o,"infraTooltipMostrar")[0]?.[0];return typeof e!="string"||!e.trim()?"":(ne(`<!DOCTYPE html><html><head></head><body>${e}</body></html>`).body?.textContent??"").replace(/\s+/g," ").trim()}function Sf(o){let e=o.getElementById("divConsultarAndamento");if(e&&at(e)){let t=e.querySelector("a");if(t){for(let n of t.querySelectorAll("img"))n.remove();t.prepend(nt(bo("lupa",tt,o),fn))}}let r=o.getElementById("divRelacionados");r&&at(r)&&r.querySelector("label")?.prepend(nt(Se("relacionar",tt,o),fn));let a=o.getElementById("divRelacionadosParciais");a&&at(a);for(let t of o.querySelectorAll(".divRelacionadosParcial a")){if(!at(t))continue;let n=t.classList.contains("protocoloFechado"),i=nt(Se(n?"pasta":"pastaAberta",tt,o),Ef);i.setAttribute("data-spro-pasta",n?"fechada":"aberta"),t.prepend(i);let s=wf(t.getAttribute("onmouseover"));s&&t.append(o.createTextNode(` (${s})`))}r&&!(r.textContent??"").trim()&&(r.style.display="none")}function If(o,e){let r=o.getElementById("frmArvore");if(!r||o.getElementById("divConsultaExtras"))return;let a=o.createElement("a");a.setAttribute("href","#"),a.setAttribute("role","button"),a.setAttribute("title","Clique para ativar as consultas adicionais"),a.append(nt(bo("cadeado",tt,o),fn),o.createTextNode("\xA0Bloqueada consultas adicionais"));let t=!1;a.addEventListener("click",i=>{i.preventDefault(),!t&&(t=!0,a.setAttribute("aria-busy","true"),e().catch(s=>{t=!1,a.removeAttribute("aria-busy"),console.warn("[SEI Pro] ativar as consultas adicionais:",s)}))});let n=o.createElement("div");n.id="divConsultaExtras",n.setAttribute(mn,"1"),n.append(a),r.append(n)}function cd(o,e){if(!Ao(e.dataValues,"infoarvore")||!xe(e.armazenamento))return{estilo:!1,aviso:!1};Do(o),Sf(o);let r=Df(e.dataValues,e.host,e.namespace);return r&&If(o,e.aoAtivar),{estilo:!0,aviso:r}}var Mf='#topmenu a[target="ifrVisualizacao"][href*="controlador.php?acao=arvore_visualizar"]';function ld(o,e,r){for(let a of o.querySelectorAll(Mf)){a.classList.toggle(e,r);let t=[...a.children].find(n=>n.classList.contains(e));if(r&&!t&&a.prepend(l("div",{class:e})),!r)for(let n of[...a.children])n.classList.contains(e)&&n.remove()}}function dd(o){if(o.sigiloso)return()=>{};let e=()=>{let a=o.loja.ler("dadosProcesso").dado;a?.disponivel&&(ld(o.doc,"urgentePro",qo(a.valor.especificacao,"URGENTE")),o.usaTrancado&&ld(o.doc,"trancadoPro",qo(a.valor.especificacao,"TRANCADO")))},r=o.loja.aoMudar(a=>{a==="dadosProcesso"&&e()});return e(),r}function pd(o,e){let r=null,a=null,t=!0,n=new Set,i=()=>{if(r?.parar(),r=null,!xe(o.armazenamento))return;o.habilitados=Er(yr(o.armazenamento)),r=wc(o),a??=dd(o);let c=new Set(Dc(o));e.comTitulo&&!o.sigiloso&&c.add("dadosProcesso");for(let d of c)n.has(d)||(n.add(d),o.recarregar(d));t&&Zi(o).catch(()=>{}),t=!1};i();let s=et(o.armazenamento,e.janela,c=>{c==="painel"&&i()});return{aplicar:i,parar(){s(),r?.parar(),r=null,a?.(),a=null}}}var md=o=>`optionsFlashMenu_${o.bloco}`,gn=o=>o.id==="documentos";function it(o,e){let a=Ve(o,e.chave)??e.padrao,t=new Set(e.itens.map(s=>s.nome)),n=[];for(let s of a){let c=Jt(s);t.has(c)&&!n.includes(c)&&n.push(c)}let i=[...n.map(s=>({nome:s,ativo:!0})),...e.itens.filter(s=>!n.includes(s.nome)).map(s=>({nome:s.nome,ativo:!1}))];return{geral:Be(o,md(e))!=="disabled",linhas:i,aoClicar:gn(e)&&a.includes(Go)}}function fd(o,e){let r=e.linhas.filter(a=>a.ativo).map(a=>a.nome);return gn(o)&&e.aoClicar?[Go,...r]:r}function vn(o,e,r){o.setItem(e.chave,JSON.stringify(fd(e,r).map(a=>[a])))}function hn(o,e,r){Ds(o,md(e),r?"enabled":"disabled")}function gd(o,e){return fd(o,{linhas:e.linhas,aoClicar:!1}).length===0&&!(gn(o)&&e.aoClicar)}function vd(o,e){let r=!1;if(o.removeItem)try{o.removeItem(e.chave),r=!0}catch{r=!1}return r||o.setItem(e.chave,JSON.stringify(e.padrao.map(a=>[a]))),hn(o,e,!0),it(o,e)}var ud=o=>ba(o).toLowerCase().trim();function bn(o,e){let r=ud(e),a=new Set;for(let t of o)(!r||ud(`${t.nome} ${t.dica??""} ${t.grupo??""}`).includes(r))&&a.add(t.nome);return a}function hd(o){return{ativos:o.filter(e=>e.ativo).length,total:o.length}}function bd(o,e,r,a=()=>!0){let t=o.findIndex(s=>s.nome===e);if(t<0||!o[t].ativo)return[...o];let n=t+r;for(;n>=0&&n<o.length&&!(o[n].ativo&&a(o[n].nome));)n+=r;if(n<0||n>=o.length)return[...o];let i=[...o];return[i[t],i[n]]=[i[n],i[t]],i}function xn(o,e,r,a=()=>!0){let t=o.findIndex(n=>n.nome===e);if(t<0||!o[t].ativo)return!1;for(let n=t+r;n>=0&&n<o.length;n+=r)if(o[n].ativo&&a(o[n].nome))return!0;return!1}function xd(o,e,r){let a=o.find(i=>i.nome===e);if(!a||e===r)return[...o];let t=o.filter(i=>i.nome!==e),n=r===null?t.length:t.findIndex(i=>i.nome===r);return t.splice(n<0?t.length:n,0,a),t}var st=new WeakMap,Cf=(o,e)=>`${o} de ${e} ativos`;function Ad(o,e,r){return l("button",{type:"button",role:"switch",class:"spro-pp-switch","aria-checked":String(e),"aria-label":o,...r?{"aria-describedby":r}:{}},l("span",{class:"spro-pp-knob","aria-hidden":"true"}))}var An=(o,e)=>{o.setAttribute("aria-checked",String(e))};function Ed(o){let e=st.get(o.topo);if(e?.dialogo.el.isConnected)return o.aba&&e.selecionar(o.aba),e;let r=o.armazenamento,a=o.aoMudar??(v=>ot(v)),t=o.confirmar??((v,w)=>ce({topo:o.topo,doc:o.doc},v,w)),n="",i=o.aba??"processo",s,c=null,d=null,p=new Map,m=l("input",{type:"search",class:"spro-campo spro-pp-busca",placeholder:"Buscar item pelo nome","aria-label":"Buscar item pelo nome",autocomplete:"off",spellcheck:"false"}),u=l("button",{type:"button",class:"spro-botao pequeno"},"Restaurar padr\xE3o"),f=l("span",{class:"spro-pp-situacao",role:"status","aria-live":"polite"},"As mudan\xE7as s\xE3o salvas na hora."),h=l("div",{class:"spro-pp-abas",role:"tablist","aria-label":"Partes do menu r\xE1pido"}),b=l("div",{class:"spro-pp-palco"}),g=v=>{f.textContent=v},E=()=>{g("Salvo."),f.setAttribute("data-salvo",""),clearTimeout(s),s=setTimeout(()=>{f.removeAttribute("data-salvo"),g("As mudan\xE7as s\xE3o salvas na hora.")},2200)},x=to({topo:o.topo,doc:o.doc},{titulo:"Personalizar menu r\xE1pido",icone:"ajustes",largura:660,conteudo:[l("div",{class:"spro-pp-topo"},m,u),h,b,l("div",{class:"spro-pp-rodape"},f)],aoFechar:()=>{clearTimeout(s),O(),st.get(o.topo)?.dialogo===x&&st.delete(o.topo)}});x.el.classList.add("spro-pp");let C=()=>{wo(o.doc)?x.el.setAttribute("data-tema","escuro"):x.el.removeAttribute("data-tema");let v=wt(o.doc)??wt(o.topo);v?(x.el.style.setProperty("--spro-cor-sei",v),x.el.setAttribute("data-cor-sei","")):(x.el.style.removeProperty("--spro-cor-sei"),x.el.removeAttribute("data-cor-sei"))};C();let O=Qo(o.doc,C),S=(v,w)=>{try{return w(),x.erro(""),a(v.def.id),E(),!0}catch{return x.erro("N\xE3o foi poss\xEDvel salvar a personaliza\xE7\xE3o neste navegador (armazenamento cheio ou bloqueado)."),v.estado=it(r,v.def),P(v),!1}},I=v=>{let w=bn($(v.def),n);return N=>w.has(N)};function $(v){return v.id==="documentos"?[tn,...v.itens]:[...v.itens]}let Z=(v,w)=>v.itens.find(N=>N.nome===w)??{nome:w,glifo:"documentoTexto"};function Q(v,w,N,U,y){let k=`spro-pp-${v.def.id}-${N}`,F=l("span",{class:"spro-pp-nome"},w.nome),j=w.dica?l("span",{class:"spro-pp-dica",id:`${k}-dica`},w.dica):null,co=Ad(w.nome,U,j?`${k}-dica`:void 0),ro=l("li",{class:"spro-pp-linha","data-nome":w.nome,"data-ativo":String(U)},y?l("span",{class:"spro-pp-alca",draggable:"true","aria-hidden":"true"},W("alca",14,o.topo)):l("span",{class:"spro-pp-alca vazio","aria-hidden":"true"}),l("span",{class:"spro-pp-glifo","aria-hidden":"true"},Se(w.glifo,16,o.topo)),l("span",{class:"spro-pp-texto"},F,j),w.grupo?l("span",{class:"spro-pp-grupo"},w.grupo):null);if(y){let io=l("button",{type:"button",class:"spro-botao-icone spro-pp-mover","data-mover":"subir","aria-label":`Subir ${w.nome}`},W("setaCima",14,o.topo)),no=l("button",{type:"button",class:"spro-botao-icone spro-pp-mover","data-mover":"descer","aria-label":`Descer ${w.nome}`},W("setaBaixo",14,o.topo));io.addEventListener("click",()=>z(v,w.nome,-1,"subir")),no.addEventListener("click",()=>z(v,w.nome,1,"descer")),ro.append(l("span",{class:"spro-pp-setas"},io,no))}else ro.append(l("span",{class:"spro-pp-setas vazio","aria-hidden":"true"}));return ro.append(co),co.addEventListener("click",()=>R(v,w.nome,ro,co)),ro.addEventListener("keydown",io=>{let no=io;!y||!no.altKey||no.key!=="ArrowUp"&&no.key!=="ArrowDown"||(no.preventDefault(),no.stopPropagation(),z(v,w.nome,no.key==="ArrowUp"?-1:1,"switch"))}),y&&Y(v,ro,w.nome),ro}function Y(v,w,N){w.querySelector(".spro-pp-alca")?.addEventListener("dragstart",U=>{let y=U;d=N,y.dataTransfer?.setData("text/plain",N),y.dataTransfer&&(y.dataTransfer.effectAllowed="move"),w.setAttribute("data-arrastando","")}),w.querySelector(".spro-pp-alca")?.addEventListener("dragend",()=>{d=null,w.removeAttribute("data-arrastando");for(let U of v.lista.querySelectorAll("[data-sobre]"))U.removeAttribute("data-sobre")}),w.addEventListener("dragover",U=>{!d||d===N||(U.preventDefault(),w.setAttribute("data-sobre",""))}),w.addEventListener("dragleave",()=>w.removeAttribute("data-sobre")),w.addEventListener("drop",U=>{U.preventDefault(),w.removeAttribute("data-sobre");let y=d;if(d=null,!y||y===N)return;let k=v.estado.linhas,F=k.findIndex(ro=>ro.nome===y),j=k.findIndex(ro=>ro.nome===N);if(F<0||j<0)return;let co=F<j?k[j+1]?.nome??null:N;A(v,xd(k,y,co),{nome:y,controle:"switch"})})}function A(v,w,N){let U=v.estado.linhas;v.estado={...v.estado,linhas:w},!w.every((y,k)=>y.nome===U[k]?.nome)&&(c=N,S(v,()=>vn(r,v.def,v.estado))&&P(v))}function z(v,w,N,U){v.estado.geral&&A(v,bd(v.estado.linhas,w,N,I(v)),{nome:w,controle:U})}function R(v,w,N,U){if(v.estado.geral){if(w===Go)v.estado={...v.estado,aoClicar:!v.estado.aoClicar},An(U,v.estado.aoClicar),N.setAttribute("data-ativo",String(v.estado.aoClicar));else{v.estado={...v.estado,linhas:v.estado.linhas.map(k=>k.nome===w?{...k,ativo:!k.ativo}:k)};let y=v.estado.linhas.find(k=>k.nome===w)?.ativo??!1;An(U,y),N.setAttribute("data-ativo",String(y))}S(v,()=>vn(r,v.def,v.estado)),V(v)}}function B(v){v.estado={...v.estado,geral:!v.estado.geral},S(v,()=>hn(r,v.def,v.estado.geral)),P(v)}async function J(){let v=p.get(i);if(!(!v||!await t(`Restaurar o padr\xE3o de \u201C${v.def.titulo}\u201D? Os itens e a ordem voltam ao padr\xE3o do SEI Pro e a fun\xE7\xE3o fica ligada.`,"Restaurar"))){try{v.estado=vd(r,v.def),x.erro(""),a(v.def.id),E(),g("Padr\xE3o restaurado.")}catch{x.erro("N\xE3o foi poss\xEDvel salvar a personaliza\xE7\xE3o neste navegador (armazenamento cheio ou bloqueado).");return}P(v)}}function X(v){if(!v.def.ordenavel)return;let w=I(v);for(let N of v.lista.querySelectorAll("li")){let U=N.getAttribute("data-nome")??"",y=N.querySelector('button[data-mover="subir"]'),k=N.querySelector('button[data-mover="descer"]');y&&(y.disabled=!v.estado.geral||!xn(v.estado.linhas,U,-1,w)),k&&(k.disabled=!v.estado.geral||!xn(v.estado.linhas,U,1,w));let F=v.estado.linhas.find(co=>co.nome===U)?.ativo===!0,j=N.querySelector(".spro-pp-alca[draggable]");j&&j.setAttribute("draggable",String(F&&v.estado.geral))}}function V(v){X(v);let{ativos:w,total:N}=hd(v.estado.linhas);v.contador.textContent=Cf(w,N),v.semNada.hidden=!(v.estado.geral&&gd(v.def,v.estado))}function P(v){let{def:w,estado:N}=v;An(v.geral,N.geral),v.painel.setAttribute("data-geral",String(N.geral)),v.lista.setAttribute("aria-disabled",String(!N.geral));let U=[];if(w.id==="documentos"){let y=Q(v,tn,0,N.aoClicar,!1);y.classList.add("spro-pp-especial"),U.push(y)}for(let[y,k]of N.linhas.entries())U.push(Q(v,Z(w,k.nome),y+1,k.ativo,w.ordenavel));v.lista.replaceChildren(...U);for(let y of v.lista.querySelectorAll("button"))y.disabled=!N.geral;if(V(v),D(v),c){let y=[...v.lista.querySelectorAll("li")].find(F=>F.getAttribute("data-nome")===c?.nome),k=y?.querySelector(c.controle==="switch"?"button[role=switch]":`button[data-mover="${c.controle}"]`);(k&&!k.disabled?k:y?.querySelector("button[role=switch]"))?.focus?.({preventScroll:!1}),c=null}}function D(v){let w=I(v),N=0;for(let y of v.lista.querySelectorAll("li")){let k=w(y.getAttribute("data-nome")??"");y.hidden=!k,k&&(N+=1)}X(v),v.vazioBusca.hidden=N>0,v.vazioBusca.textContent=`Nenhum item com \u201C${n.trim()}\u201D.`;let U=[...bn($(v.def),n)].length;v.contaDaAba.textContent=n.trim()?String(U):"",v.contaDaAba.hidden=!n.trim(),v.botaoAba.setAttribute("aria-label",n.trim()?`${v.def.rotulo} (${U} ${U===1?"item":"itens"} com a busca)`:v.def.rotulo)}function q(v){let w=it(r,v),N=`spro-pp-aba-${v.id}`,U=`spro-pp-painel-${v.id}`,y=l("span",{class:"spro-pp-aba-conta",hidden:!0}),k=l("button",{type:"button",role:"tab",id:N,class:"spro-pp-aba","aria-controls":U,"aria-selected":"false",tabindex:"-1","data-aba":v.id},l("span",{class:"spro-pp-aba-glifo","aria-hidden":"true"},Se(v.glifo,15,o.topo)),l("span",{},v.rotulo),y),F=Ad(v.rotuloGeral,w.geral);F.classList.add("spro-pp-geral");let j=l("span",{class:"spro-pp-contador",role:"status","aria-live":"polite"}),co=l("p",{class:"spro-pp-aviso",role:"status",hidden:!0},"Nenhum item marcado: o SEI Pro usa a lista padr\xE3o. Para esconder tudo, desligue a chave de cima."),ro=l("p",{class:"spro-pp-vazio",role:"status",hidden:!0}),io=l("ul",{class:"spro-pp-lista","aria-label":v.titulo}),no=o.avisos?.[v.id],Ro=l("div",{role:"tabpanel",id:U,class:"spro-pp-painel","aria-labelledby":N,hidden:!0,"data-aba":v.id},l("div",{class:"spro-pp-cabeca"},l("span",{class:"spro-pp-cabeca-glifo","aria-hidden":"true"},Se(v.glifo,20,o.topo)),l("div",{class:"spro-pp-cabeca-texto"},l("h3",{},v.titulo),l("p",{},v.descricao)),F),no?l("p",{class:"spro-pp-aviso",role:"note"},no):null,l("div",{class:"spro-pp-resumo"},j),co,io,ro),_={def:v,estado:w,botaoAba:k,contaDaAba:y,painel:Ro,geral:F,contador:j,semNada:co,vazioBusca:ro,lista:io};return F.addEventListener("click",()=>B(_)),k.addEventListener("click",()=>M(v.id,!0)),k.addEventListener("keydown",G=>{let oo=G,xo=jo.findIndex(zo=>zo.id===v.id),Lo=zo=>{oo.preventDefault();let Nr=jo[(zo+jo.length)%jo.length];Nr&&M(Nr.id,!0)};oo.key==="ArrowRight"?Lo(xo+1):oo.key==="ArrowLeft"?Lo(xo-1):oo.key==="Home"?Lo(0):oo.key==="End"&&Lo(jo.length-1)}),_}function M(v,w=!1){i=v;for(let[N,U]of p){let y=N===v;U.painel.hidden=!y,U.botaoAba.setAttribute("aria-selected",String(y)),U.botaoAba.tabIndex=y?0:-1,y&&w&&U.botaoAba.focus?.({preventScroll:!0})}}for(let v of jo){let w=q(v);p.set(v.id,w),h.append(w.botaoAba),b.append(w.painel),P(w)}M(i),m.addEventListener("input",()=>{n=m.value;for(let v of p.values())D(v)}),m.addEventListener("keydown",v=>{v.key==="Escape"&&m.value&&(v.preventDefault(),v.stopPropagation(),m.value="",m.dispatchEvent(new o.topo.defaultView.Event("input",{bubbles:!0})))}),u.addEventListener("click",()=>void J());let T={dialogo:x,selecionar:v=>M(v),fechar:()=>x.fechar()};return st.set(o.topo,T),T}function Of(o){let e={};if(!Ao(o,"menurapido")){let r="O menu r\xE1pido est\xE1 desligado nas Op\xE7\xF5es do SEI Pro. Estas escolhas ficam salvas e passam a valer quando voc\xEA o ligar.";e.processo=r,e.documentos=r,e.arvore=r}return Ao(o,"infoarvore")||(e.painel="Os pain\xE9is da \xE1rvore est\xE3o desligados nas Op\xE7\xF5es do SEI Pro. Estas escolhas ficam salvas e passam a valer quando voc\xEA os ligar."),e}function yd(o){return e=>{o.dataValues().catch(()=>{}).then(r=>(o.abrir??Ed)({topo:o.topo(),doc:o.doc,armazenamento:o.armazenamento,...e?{aba:e}:{},avisos:Of(r)})).catch(r=>console.warn("[SEI Pro] personalizar menu:",r))}}function Pd(o,e){let r=()=>{o.documentElement?.setAttribute(fi,"1"),e()};return o.addEventListener(Pt,r),()=>o.removeEventListener(Pt,r)}function Dd(o){return o==="pronto"?"pronto":o.fase==="coletando"?`coletando:${o.feito}/${o.total}`:o.fase==="erro"?`erro:${o.mensagem}`:null}function wd(o){return o==="pronto"?"pronto":o.fase==="contando"?`contando:${o.feito}/${o.total}`:o.fase==="parou"?`parou:${o.restantes}`:o.fase==="erro"?`erro:${o.mensagem}`:null}var Lf=["dadosProcesso","marcador"],Tf=o=>!!o&&typeof o=="object"&&o.codigo==="CANCELADO";function kf(o){return o.fase==="carregando"||o.fase==="pausada"?{fase:"contando",feito:o.feitas,total:o.total}:o.fase==="concluida"?o.falhas.length?{fase:"erro",mensagem:`${o.falhas.length===1?"1 pasta n\xE3o carregou":`${o.falhas.length} pastas n\xE3o carregaram`}.`}:"pronto":o.fase==="parada"||o.fase==="teto"?{fase:"parou",restantes:o.restantes}:o.fase==="interrompida"?o.motivo==="sessao"?{fase:"erro",mensagem:"A sess\xE3o do SEI expirou."}:o.motivo==="ocupada"?{fase:"erro",mensagem:"Outra carga de pastas est\xE1 em andamento."}:{fase:"erro",mensagem:`${o.falhas.length} pastas n\xE3o carregaram.`}:{fase:"parada"}}function Sd(o,e,r={}){let a=null,t=b=>{let g=Dd(b);g===null?o.documentElement?.removeAttribute(Gr):o.documentElement?.setAttribute(Gr,g)},n=()=>{e().then(b=>{if(!(!b||b.sigiloso))for(let g of Lf)b.loja.ler(g).estado!=="pronto"&&b.recarregar(g)}).catch(b=>console.warn("[SEI Pro] capa do processo:",b))},i=()=>{if(a)return;let b=new AbortController;a=b,t({fase:"coletando",feito:0,total:0}),e().then(async g=>{if(!g||g.sigiloso)throw new Error("O hist\xF3rico n\xE3o est\xE1 dispon\xEDvel para este processo.");await Ne(g,{sinal:b.signal,aoProgresso:(E,x)=>t({fase:"coletando",feito:E,total:x})}),t("pronto")}).catch(g=>{Tf(g)||b.signal.aborted?t({fase:"parada"}):t({fase:"erro",mensagem:re(g)})}).finally(()=>{a=null})},s=()=>a?.abort(),c=null,d=null,p=!1,m=b=>{let g=wd(b);g===null?o.documentElement?.removeAttribute(dr):o.documentElement?.setAttribute(dr,g)},u=()=>{d?.(),d=null,c?.destruir(),c=null},f=()=>{if(p=!1,c){let E=c.estado().fase;if(E==="carregando"||E==="pausada")return;c.continuar();return}let b=Je(o,{abrirCarregadas:!1,...r});c=b;let g=!1;d=b.aoMudar(E=>{if(g||p)return;let x=kf(E);m(x),E.fase==="concluida"&&c===b&&(g=!0,b.encerrar(!0),g=!1,x==="pronto"&&u())}),b.iniciar(),b.estado().fase==="ociosa"&&(u(),m("pronto"))},h=()=>{let b=c;b&&(b.parar(),b.encerrar(!0),p=!0,m({fase:"parou",restantes:b.pendentes().length}))};return o.addEventListener(Vr,n),o.addEventListener(Fr,i),o.addEventListener(Ur,s),o.addEventListener(jr,f),o.addEventListener(Wr,h),()=>{u(),o.documentElement?.removeAttribute(dr),o.removeEventListener(jr,f),o.removeEventListener(Wr,h),o.removeEventListener(Vr,n),o.removeEventListener(Fr,i),o.removeEventListener(Ur,s)}}function Nf(o,e){let r=o.replace(/\s+/g," ").trim();return r?`${r} | SEI - Processo ${e}`:`SEI - Processo ${e}`}function Id(o){if(o.sigiloso||o.consultasDesativadas)return()=>{};let e=()=>{let a=o.loja.ler("dadosProcesso").dado;if(!a||!a.disponivel)return;let t=Nf(a.valor.especificacao,o.protocolo);o.topo.title!==t&&(o.topo.title=t)},r=o.loja.aoMudar(a=>{a==="dadosProcesso"&&e()});return e(),r}var En=null,Cd=yd({doc:document,topo:ie,armazenamento:localStorage,dataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues});Oi(`${wn}
${_n}`);Kt(window)&&(Tl(document),kl(document));Xt(window)&&(Cl(document),Ol(document),Ll(document));function _f(){let o=window;if(!o.__seiProProcessoPaineis&&Xt(window)&&!Wa(window)){o.__seiProProcessoPaineis=!0,vs(document,lt),Pd(document,Cd),Sd(document,lt),Dl(document,lt);let e=()=>{Nl(document,ie()),qf().catch(r=>console.warn("[SEI Pro] pain\xE9is do processo:",r))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()}if(new URLSearchParams(window.location.search).get("acao")==="bloco_interno_listar"&&!Wa(window)){let e=()=>void Rf().catch(r=>console.warn("[SEI Pro] nomes dos blocos internos:",r));document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()}if(pl(window)&&!Wa(window)){let e=()=>void ul().catch(r=>console.warn("[SEI Pro] aviso de n\xE3o assinados:",r));document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e()}}Dn(document,window).then(o=>{o||_f()});async function Rf(){if(!xe(localStorage)||!Er(yr(localStorage)).has("bloco_interno"))return;let{dataValues:o}=await chrome.storage.sync.get("dataValues");if(!Ao(o,"infoarvore"))return;let e=Ke(ie());await ai(ee(document),Ie(chrome.storage.local,"local"),Hr(e.host,e.unidade.id))}function lt(){return En??=zf().catch(o=>{throw En=null,o}),En}async function zf(){let{dataValues:o}=await chrome.storage.sync.get("dataValues"),e=await fe(document);if(!e)return console.warn("[SEI Pro] pain\xE9is do processo: a \xE1rvore n\xE3o chegou no prazo."),null;let r=ie(),a=Ke(r),t=e.nivel==="sigiloso",n=new $e(Ie(chrome.storage.local,"local"),qa(a.host,a.login),e.idProcedimento,{sigiloso:t}),i=cr(location.href),s=Wo(o,"disablequery"),c=Ml({http:i,arv:e,loja:n,unidadeSigla:a.unidade.sigla,consultasDesativadas:s});return Zc({doc:document,topo:r,arv:e,loja:n,...a,habilitados:Er(yr(localStorage)),areaBlocos:Ie(chrome.storage.local,"local"),armazenamento:localStorage,consultasDesativadas:s,reaberturaProgramada:Wo(o,"reaberturaprogramada"),usaTrancado:chrome.runtime.getManifest().short_name==="SEI Pro Lab",recarregar:d=>{let p=c[d];p&&n.carregar(d,p)}})}async function $f(){await yn("disablequery",!1),location.reload()}var ct="";function Md(){if(ct)return ct;try{ct=Ke(ie()).unidade.sigla.trim()}catch{}return ct}async function qf(){if(!document.querySelector("#topmenu")&&!document.querySelector("#divArvore")&&!document.getElementById("frmArvore"))return;let{dataValues:o}=await chrome.storage.sync.get("dataValues"),e=[];Ao(o,"coresmarcadores")&&e.push(fl),Wo(o,"numerar_documentos")&&e.push(Pl(localStorage,location.host)),Wo(o,"duaslinhas")&&e.push(El);let r=Wo(o,"destacarnaoassinados");r&&e.push(yl(Md)),e.length&&fe(document).then(c=>{c&&(Al(document,e),r&&Qo(document,()=>Wt(document,Md())))});let a=Ao(o,"infoarvore");a&&fe(document).then(c=>{c&&cd(document,{dataValues:o,armazenamento:localStorage,host:location.host,namespace:chrome.runtime.getManifest().short_name??"",aoAtivar:$f})});let t=Ao(o,"menurapido");t&&fe(document).then(c=>c&&xl(document));let n=Ao(o,mi),i=!Wo(o,"disablequery")&&Kt(window.top);if(!a&&!t&&!n&&!i)return;let s=await lt();s&&(i&&!s.sigiloso&&(Id(s),a&&xe(localStorage)||s.recarregar("dadosProcesso")),a&&pd(s,{comTitulo:i,janela:window}),t&&nd({ctx:s,dataValues:o,http:cr(location.href),personalizar:c=>Cd(c)}),n&&Il(s))}})();
