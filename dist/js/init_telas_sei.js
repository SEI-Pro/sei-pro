/* GERADO por telas-sei/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var Ke=`/*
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
`;var Ye=`/* Itens do SEI Pro no menu (menu.ts): mesma margem dos itens nativos, e o \xEDcone n\xE3o encolhe quando o texto quebra. */
#infraMenu a.newLinksMenuPro { padding-left: 5px !important; }
#infraMenu a.newLinksMenuPro > svg.iconMenuPro { flex: none; margin-right: 5px; }
#infraMenu > li.spro-menu-arrastando { opacity: 0.5; }

/* Tabelas orden\xE1veis (tabelas.ts). */
table[data-spro-tabela] tr[hidden] { display: none !important; }
table[data-spro-tabela] th.spro-ordenavel { cursor: pointer; user-select: none; }
table[data-spro-tabela] th.spro-ord-asc::after { content: " \\25B2"; font-size: 0.75em; }
table[data-spro-tabela] th.spro-ord-desc::after { content: " \\25BC"; font-size: 0.75em; }
table[data-spro-tabela] tr.spro-filtro input[type="text"] { width: 100%; box-sizing: border-box; font-size: 0.85em; }
.spro-tabela-barra { display: flex; gap: 0; margin: 0 0 4px; }
.spro-tabela-botao {
  padding: 0.1rem 0.6rem; font-size: 9pt; cursor: pointer; border: 1px solid #c4c4c4; background: #f5f5f5; color: #444;
}
.spro-tabela-botao + .spro-tabela-botao { border-left: 0; }
.spro-tabela-botao:first-child { border-radius: 4px 0 0 4px; }
.spro-tabela-botao:last-child { border-radius: 0 4px 4px 0; }
.spro-tabela-botao.spro-ativo { background: #dce8fb; border-color: #8fb0e6; }

/* Ferramentas da Pesquisa (pesquisa.ts). */
.spro-pesquisa-ferramentas { display: inline-flex; margin: 0 8px; vertical-align: middle; }
.spro-pesquisa-ferramentas .spro-tabela-botao { display: inline-flex; align-items: center; gap: 4px; }
a.quickview { cursor: pointer; margin: 0 3px; font-size: 12px; color: #2d6cdf; }
a.quickview svg { vertical-align: -2px; }
a.downloadview { margin: 0 3px; font-size: 12px; }
a.downloadview[data-estado="erro"] { color: #c0392b; }
a.downloadview[data-estado="baixado"] { color: #1e8449; }
.spro-vis { display: flex; flex-direction: column; gap: 8px; }
.spro-vis-quadro { width: 100%; height: 70vh; border: 1px solid #c4c4c4; background: #fff; }

/* Bot\xE3o "Incluir minha unidade" em Iniciar Processo (novoProcesso.ts):
   os campos de #divInteressados usam position: absolute; sem posicionamento o bot\xE3o
   ca\xEDa em (0,0) sobrepondo o r\xF3tulo "Interessados:". */
#divInteressados .spro-incluir-unidade { position: absolute; left: 51%; top: 18%; }
.seiSlim.seiSlim_view #divInteressados .spro-incluir-unidade { position: static; margin: 4px 0; }
`;function qt(e){let o=e.head?.querySelector(":scope > meta");return!!o&&o.getAttribute("name")==="seipro-modulo"}function Ze(e,o){return qt(e)?o.SEIPRO_MODULO===void 0:!1}function se(e,o){let t=e;if(typeof e=="string"){if(!e.trim())return;try{t=JSON.parse(e)}catch{return}}return!Array.isArray(t)||t.length===0?void 0:t.map(a=>a?.configGeral).find(Array.isArray)?.find(a=>a?.name===o)?.value}function R(e,o){let t=se(e,o);return!(t===!1||t===0||t==="")}function J(e,o){let t=se(e,o);return t===!0||t===1||t==="1"}var Pt=[".sp.gov.br",".antt.gov.br"];function It(e,o){return J(e,"disablequery")?!0:Pt.some(t=>o.includes(t))?R(e,"disablequery"):!1}function X(e,o){let t=se(e,o);return typeof t=="string"?t.trim():""}function Qe(e,o){let t=R(e,"newdocsigilo")?X(e,"newdocsigilo"):"",[r="",a=""]=t.includes("|")?t.split("|"):[],n=r&&a?{hipotese:r,nivel:a}:null;return{ordenarTabelas:R(e,"ordernartabela"),rolagemInfinita:J(e,"rolageminfinita"),removerPaginacao:J(e,"removepaginacao"),caixasInteligentes:J(e,"substituiselecao"),trocaUnidade:J(e,"trocaunidade"),coresMarcadores:R(e,"coresmarcadores"),ordenarMenu:R(e,"ordenarmenu"),menuHistorico:R(e,"historicoproc"),menuPdf:R(e,"ferramentaspdf"),menuLote:R(e,"proclote"),consultasBloqueadas:It(e,o),novoProcesso:{ligado:R(e,"newdocdefault"),publico:R(e,"newdocnivel"),observacoes:X(e,"newdocobs"),especificacao:X(e,"newdocespec"),sigilo:n,unidadeInteressada:R(e,"newproc_selfunidade")},novoDocumento:{ligado:R(e,"newdocdefault"),publico:J(e,"newdocnivel"),numero:X(e,"newdocname"),observacoes:X(e,"newdocobs"),especificacao:X(e,"newdocespec"),formato:X(e,"newdocformat"),dataDeHoje:R(e,"newdoctoday"),sigilo:n}}}var le="data-seipro-telas-sei";function eo(e,o,t="estilo"){if(!o.trim()||e.querySelector(`style[${le}="${t}"]`)||!e.head)return;let r=e.createElement("style");r.setAttribute(le,t),r.textContent=o,e.head.append(r)}async function oo(e,o,t,r){if(Ze(e,o))return;let a=e.documentElement;if(!a||a.hasAttribute(le))return;a.setAttribute(le,"1");let n;try{n=await t.lerDataValues()}catch{n=void 0}let i=Qe(n,o.location.host);eo(e,t.estilo);for(let s of r)try{s({doc:e,win:o,config:i,deps:t,usarBase:()=>eo(e,t.estiloBase,"base")})}catch(l){console.warn("[SEI Pro] telas do SEI:",l)}}function U(e){return e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function h(e,o={},...t){let r=document.createElement(e);for(let[a,n]of Object.entries(o))n===void 0||n===!1||(typeof n=="function"?r.addEventListener(a.replace(/^on/,""),n):n===!0?r.setAttribute(a,""):a==="class"?r.className=n:a==="value"&&e==="textarea"?r.value=n:r.setAttribute(a,n));for(let a of t)a!=null&&a!==!1&&r.append(a);return r}var z={fill:"currentColor",stroke:"none"},to="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",ro={estrela:[["path",{d:to}]],estrelaCheia:[["path",{d:to,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...z}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...z}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...z}],["circle",{cx:"12",cy:"12",r:"1.4",...z}],["circle",{cx:"19",cy:"12",r:"1.4",...z}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...z}],["circle",{cx:"15",cy:"6",r:"1.3",...z}],["circle",{cx:"9",cy:"12",r:"1.3",...z}],["circle",{cx:"15",cy:"12",r:"1.3",...z}],["circle",{cx:"9",cy:"18",r:"1.3",...z}],["circle",{cx:"15",cy:"18",r:"1.3",...z}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},$n=Object.keys(ro);function I(e,o=18,t=document){let r="http://www.w3.org/2000/svg",a=t.createElementNS(r,"svg"),n={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,s]of Object.entries(n))a.setAttribute(i,s);for(let[i,s]of ro[e]){let l=t.createElementNS(r,i);for(let[u,m]of Object.entries(s))l.setAttribute(u,m);a.append(l)}return a}var no=new Set;var kt=null;function Ot(e){let o=e.closest?.("dialog[open]");if(o)return o;let t=e.getRootNode?.(),r=e.ownerDocument;return t&&t!==r&&t.host?t:r.body??r.documentElement}function ao(e,o){let t=e;try{t?.CustomEvent&&t.dispatchEvent(new t.CustomEvent("spro-popover",{detail:{fundo:o}}))}catch{}}function io(e,o,t){let r=e.ownerDocument,a=r.defaultView;Ot(e).append(o);let n=!0,i=()=>{if(!n)return;let f=e.getBoundingClientRect?.();if(!f)return;let v=a?.innerHeight??0,g=a?.innerWidth??0,E=Math.min(t.largura??Math.max(f.width,t.larguraMinima??0),Math.max(180,g-16)),x=t.alinharDireita?f.right-E:f.left,S=Math.max(8,Math.min(x,g-E-8)),w=t.alturaMaxima??360,C=t.distancia??4;o.style.maxHeight="none";let D=Math.min(o.scrollHeight||w,w),P=v-f.bottom-8,T=f.top-8,_=kt?.()??!1,$=!_&&P<Math.min(D,200)&&T>P;o.style.left=`${S}px`,o.style.width=`${E}px`,o.style.maxHeight=`${_?w:Math.max(140,Math.min(w,$?T:P>140?P:w))}px`,o.classList.toggle("spro-flutuante-cima",$),$?(o.style.top="",o.style.bottom=`${v-f.top+C}px`):(o.style.bottom="",o.style.top=`${f.bottom+C}px`),ao(a,$?0:Math.ceil(f.bottom+C+D+12))},s=f=>{let v=f.composedPath?.()??[],g=f.target,E=x=>v.includes(x)||!!g&&!!x.contains?.(g);E(o)||E(e)||t.aoFechar()},l=()=>{e.isConnected?i():t.aoFechar()},u=f=>{f.target instanceof Node&&o.contains(f.target)||l()},m=()=>t.aoFechar();r.addEventListener("pointerdown",s,!0),a?.addEventListener("scroll",u,!0),a?.addEventListener("resize",l),a?.addEventListener("blur",m);let p={ancora:e,fechar:()=>t.aoFechar()};return no.add(p),i(),{posicionar:i,fechar(){n&&(n=!1,no.delete(p),r.removeEventListener("pointerdown",s,!0),a?.removeEventListener("scroll",u,!0),a?.removeEventListener("resize",l),a?.removeEventListener("blur",m),o.remove(),ao(a,0))}}}function so(e,o){let t=U(o);if(!t)return[...e];let r=t.split(" "),a=[];return e.forEach((n,i)=>{let s=U(n.rotulo),l=U(n.complemento??""),u=`${s} ${l} ${U(n.descricao??"")}`;if(!r.every(p=>u.includes(p)))return;let m=s.startsWith(t)?0:`${s} ${l}`.split(" ").some(p=>p.startsWith(r[0]))?1:2;a.push({o:n,nota:m,i})}),a.sort((n,i)=>n.nota-i.nota||n.i-i.i).map(n=>n.o)}function lo(e,o){let t=e.normalize("NFC"),r=U(o).split(" ").filter(Boolean);if(!r.length)return[{texto:t,marcado:!1}];let a=[...t],n="",i=[];a.forEach((u,m)=>{let p=u.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();for(let f of p)n+=f,i.push(m)});let s=new Array(a.length).fill(!1);for(let u of r){let m=n.indexOf(u);if(!(m<0))for(let p=m;p<m+u.length;p++)s[i[p]]=!0}let l=[];return a.forEach((u,m)=>{let p=l[l.length-1];p&&p.marcado===s[m]?p.texto+=u:l.push({texto:u,marcado:s[m]})}),l}var Ht=0;function Ae(e){let o=`spro-combo-${++Ht}`,t=()=>typeof e.opcoes=="function"?e.opcoes():e.opcoes,r=new Map,a=c=>t().find(b=>b.valor===c)??r.get(c),n=[...e.valor??[]],i=null,s="",l=0,u=[],m=null,p=e.vazio??"Escolher\u2026",f={tipo:"pronto"},v=0,g=h("button",{type:"button",class:`spro-combo${e.classe?` ${e.classe}`:""}`,role:"combobox","aria-haspopup":"listbox","aria-expanded":"false","aria-label":e.rotulo,title:e.rotulo}),E=()=>e.aoMudar?.([...n]);function x(){let c=[];e.icone&&c.push(I(e.icone,15));let b=n.map(y=>a(y)).filter(y=>!!y),d=h("span",{class:"spro-combo-texto"});if(!b.length)d.classList.add("spro-combo-vazio"),d.append(p);else{let y=b[0];y.marca&&d.append(y.marca()),y.cor&&d.append(h("span",{class:"spro-combo-cor",style:`background:${y.cor}`})),d.append(h("span",{class:"spro-combo-rotulo"},y.rotulo)),y.complemento&&d.append(h("span",{class:"spro-combo-compl"},y.complemento)),b.length>1&&d.append(h("span",{class:"spro-combo-mais"},`+${b.length-1}`))}c.push(d,I("chevron",14)),g.setAttribute("aria-busy",f.tipo==="carregando"?"true":"false"),g.classList.toggle("spro-combo-erro",f.tipo==="erro"),g.classList.toggle("spro-combo-ativo",e.multiplo===!0&&b.length>0),g.replaceChildren(...c)}let S=()=>e.busca??(t().length>7||!!e.multiplo||!!e.criar);function w(c){if(e.multiplo){n=n.includes(c.valor)?n.filter(d=>d!==c.valor):[...n,c.valor],E(),x(),T();return}let b=n.length!==1||n[0]!==c.valor;n=[c.valor],x(),N(!0),b&&E()}async function C(){if(!e.criar)return;let c=s.trim();if(!c)return;let b=await e.criar(c);if(b){if(r.set(b.valor,b),s="",i){let d=i.querySelector(".spro-combo-busca");d&&(d.value="")}e.multiplo&&n.includes(b.valor)?T():w(b)}}function D(c,b){let d=n.includes(c.valor),y=h("span",{class:"spro-combo-op-rotulo"});for(let A of lo(c.rotulo,s))y.append(A.marcado?h("mark",{},A.texto):A.texto);let M=c.complemento?h("span",{class:"spro-combo-op-compl"}):null;if(M&&c.complemento)for(let A of lo(c.complemento,s))M.append(A.marcado?h("mark",{},A.texto):A.texto);let L=h("li",{role:"option",id:`${o}-op-${b}`,class:`spro-combo-op${b===l?" spro-combo-op-ativa":""}`,"data-valor":c.valor,"aria-selected":d?"true":"false"},e.multiplo?h("span",{class:"spro-combo-caixa","aria-hidden":"true"},d?I("check",12):null):null,c.marca?c.marca():null,c.cor?h("span",{class:"spro-combo-cor",style:`background:${c.cor}`}):null,c.icone?I(c.icone,15):null,h("span",{class:"spro-combo-op-textos"},M?h("span",{class:"spro-combo-op-linha"},y,M):y,c.descricao?h("span",{class:"spro-combo-op-desc"},c.descricao):null),c.contagem!==void 0?h("span",{class:"spro-combo-conta"},String(c.contagem)):null,!e.multiplo&&d?h("span",{class:"spro-combo-marca"},I("check",14)):null);return L.addEventListener("pointerdown",A=>A.preventDefault()),L.addEventListener("click",()=>{l=b,w(c)}),L.addEventListener("pointermove",()=>{l!==b&&(l=b,P())}),L}function P(){if(!i)return;let c=[...i.querySelectorAll('[role="option"]')];c.forEach((M,L)=>{M.classList.toggle("spro-combo-op-ativa",L===l)});let b=c[l],y=i.querySelector(".spro-combo-busca")??i.querySelector('[role="listbox"]');b?(y?.setAttribute("aria-activedescendant",b.id),b.scrollIntoView?.({block:"nearest"})):y?.removeAttribute("aria-activedescendant")}function T(){if(!i)return;let c=so(t(),s);v=c.length,u=e.limite!==void 0&&c.length>e.limite?c.slice(0,e.limite):c,f.tipo!=="pronto"&&(u=[]),l>=u.length&&(l=Math.max(0,u.length-1));let b=i.querySelector('[role="listbox"]');b.setAttribute("aria-busy",f.tipo==="carregando"?"true":"false");let d=i.querySelector(".spro-combo-extras");if(d.replaceChildren(),f.tipo==="carregando")b.replaceChildren(...[62,84,48,74].map(A=>h("li",{role:"presentation",class:"spro-combo-esqueleto","aria-hidden":"true"},h("span",{style:`width:${A}%`})))),d.append(h("p",{class:"spro-combo-nada",role:"status"},"Carregando\u2026"));else if(f.tipo==="erro"){b.replaceChildren();let A=f.tentar;if(d.append(h("p",{class:"spro-combo-nada spro-combo-falha",role:"alert"},f.mensagem)),A){let O=h("button",{type:"button",class:"spro-combo-criar spro-combo-de-novo"},I("atualizar",14),h("span",{},"Tentar de novo"));O.addEventListener("pointerdown",W=>W.preventDefault()),O.addEventListener("click",A),d.append(O)}}else{b.replaceChildren(...u.map(D));let A=s.trim();u.length||d.append(h("p",{class:"spro-combo-nada"},A?"Nada encontrado.":"Nenhuma op\xE7\xE3o."));let O=u.length?e.resumo?.(u.length,v,t().length):void 0;O&&d.append(h("p",{class:"spro-combo-resumo",role:"status"},O)),u.length<v&&d.append(h("p",{class:"spro-combo-resumo",role:"status"},`Mostrando ${u.length} de ${v}. Digite para refinar.`))}let y=s.trim(),M=t().some(A=>U(A.rotulo)===U(y));if(e.criar&&y&&!M&&f.tipo==="pronto"){let A=h("button",{type:"button",class:"spro-combo-criar"},I("mais",14),h("span",{},e.rotuloCriar?e.rotuloCriar(y):`Criar \u201C${y}\u201D`));A.addEventListener("pointerdown",O=>O.preventDefault()),A.addEventListener("click",()=>void C()),d.append(A)}let L=i.querySelector(".spro-combo-rodape");if(L){let A=u.filter(G=>!n.includes(G.valor)),O=h("button",{type:"button",class:"spro-combo-acao",disabled:!y||!A.length},`Marcar os filtrados${y&&A.length?` (${A.length})`:""}`);O.addEventListener("click",()=>{n=[...n,...A.map(G=>G.valor)],E(),x(),T()});let W=h("button",{type:"button",class:"spro-combo-acao spro-combo-limpar",disabled:!n.length},"Limpar");W.addEventListener("click",()=>{n=[],E(),x(),T()}),L.replaceChildren(h("span",{class:"spro-combo-total"},n.length?`${n.length} marcado${n.length>1?"s":""}`:""),O,W)}P()}let _=()=>m?.posicionar();function $(c){let b=u.length,d=c.target,y=i?[...i.querySelectorAll(".spro-combo-rodape button:not(:disabled), .spro-combo-de-novo")]:[],M=!!d?.closest?.(".spro-combo-rodape, .spro-combo-criar");if(c.key==="Tab"){let A=y.indexOf(d);if(!c.shiftKey&&A<y.length-1)y[A+1]?.focus();else if(c.shiftKey&&A>=0)A>0?y[A-1]?.focus():(i?.querySelector(".spro-combo-busca")??i?.querySelector('[role="listbox"]'))?.focus();else{N(!0);return}c.preventDefault(),c.stopPropagation();return}if(M&&c.key!=="Escape")return;let L=!i?.querySelector(".spro-combo-busca");if(L&&c.key===" "){let A=u[l];A&&w(A),c.preventDefault(),c.stopPropagation();return}if(L&&c.key.length===1&&!c.ctrlKey&&!c.metaKey&&!c.altKey){let A=U(c.key),W=[...u.keys()].map(G=>(l+1+G)%Math.max(1,b)).find(G=>U(u[G]?.rotulo??"").startsWith(A));W!==void 0&&(l=W,P()),c.preventDefault(),c.stopPropagation();return}switch(c.key){case"ArrowDown":l=b?(l+1)%b:0,P();break;case"ArrowUp":l=b?(l-1+b)%b:0,P();break;case"Home":if(c.target?.classList?.contains("spro-combo-busca")&&s)return;l=0,P();break;case"End":if(c.target?.classList?.contains("spro-combo-busca")&&s)return;l=Math.max(0,b-1),P();break;case"Enter":{let A=u[l];A?w(A):C();break}case"Escape":N(!0);break;case"Backspace":if(!e.multiplo||s||!n.length)return;n=n.slice(0,-1),E(),x(),T();break;default:return}c.preventDefault(),c.stopPropagation()}function j(c=""){if(i)return;s=c,l=c?0:(()=>{let M=so(t(),s).findIndex(L=>L.valor===n[n.length-1]);return M<0?0:M})();let d=S()?h("input",{type:"text",class:"spro-combo-busca",placeholder:e.dicaBusca??(e.criar?"Buscar ou criar\u2026":"Buscar\u2026"),"aria-label":`Filtrar ${e.rotulo.toLowerCase()}`,"aria-controls":`${o}-lista`,"aria-autocomplete":"list",autocomplete:"off",spellcheck:"false",value:c}):null;if(d&&(d.value=c,d.addEventListener("input",()=>{s=d.value,l=0,T(),_()})),i=h("div",{class:`spro-combo-pop${e.multiplo?" spro-combo-pop-multi":""}`},d?h("div",{class:"spro-combo-cabeca"},I("busca",15),d):null,h("ul",{role:"listbox",id:`${o}-lista`,class:"spro-combo-lista",tabindex:d?void 0:"-1","aria-label":e.rotulo,"aria-multiselectable":e.multiplo?"true":void 0}),h("div",{class:"spro-combo-extras"}),e.multiplo?h("div",{class:"spro-combo-rodape"}):null),i.addEventListener("keydown",$),m=io(g,i,{larguraMinima:e.larguraLista??220,alturaMaxima:360,aoFechar:()=>N(!1)}),g.setAttribute("aria-expanded","true"),g.setAttribute("aria-controls",`${o}-lista`),g.classList.add("spro-combo-aberto"),T(),_(),!i)return;(d??i.querySelector('[role="listbox"]'))?.focus?.({preventScroll:!0}),d&&c&&d.setSelectionRange?.(c.length,c.length)}function N(c=!1){i&&(m?.fechar(),m=null,i=null,s="",g.setAttribute("aria-expanded","false"),g.removeAttribute("aria-controls"),g.classList.remove("spro-combo-aberto"),c&&g.focus?.({preventScroll:!0}))}return g.addEventListener("click",()=>i?N(!0):j()),g.addEventListener("keydown",c=>{i||(c.key==="ArrowDown"||c.key==="ArrowUp"?(c.preventDefault(),j()):c.key.length===1&&c.key!==" "&&!c.ctrlKey&&!c.metaKey&&!c.altKey&&S()&&(c.preventDefault(),j(c.key)))}),x(),{el:g,valor:()=>[...n],definir(c,b=!1){n=[...c],x(),T(),b&&E()},atualizar(){x(),T()},definirVazio(c){p=c,x()},definirEstado(c){f=c,x(),T(),_()},abrir:j,fechar:()=>N(!1)}}var Nt={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function oe(e){return e.includes("&")?e.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(o,t)=>{let r=t[0]==="#"?t[1]==="x"||t[1]==="X"?parseInt(t.slice(2),16):parseInt(t.slice(1),10):Nt[t];return r===void 0||Number.isNaN(r)?o:String.fromCodePoint(r)}):e}var co={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var Rt={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function Se(e,o="texto"){let t="";for(let r of e){let a=r.codePointAt(0);if(a<=255){t+=r;continue}let n=Rt[r];if(o==="html"){t+=n===""?"":`&#${a};`;continue}if(n!==void 0){t+=n;continue}let i=r.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");t+=[...i].every(s=>s.codePointAt(0)<=255)?i:""}return t}var _t=/[A-Za-z0-9\-_.*]/;function uo(e){let o="";for(let t of e)t===" "?o+="+":_t.test(t)?o+=t:o+="%"+t.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return o}function po(e,o={}){return e.map(([t,r])=>{let a=o[t]??"texto";return`${uo(Se(t))}=${uo(Se(r??"",a))}`}).join("&")}function mo(e){let o=t=>encodeURIComponent(Se(t)).replace(/%20/g,"+");return e.map(([t,r])=>`${o(t)}=${o(r??"")}`).join("&")}var fo="application/x-www-form-urlencoded";function we(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),t=[],r=16384;for(let a=0;a<o.length;a+=r){let n=o.subarray(a,a+r),i=new Array(n.length);for(let s=0;s<n.length;s+=1)i[s]=co[n[s]]??n[s];t.push(String.fromCharCode(...i))}return t.join("")}var go="application/x-www-form-urlencoded; charset=ISO-8859-1";var bo=null;function ce(e){return bo?bo(e):new DOMParser().parseFromString(e,"text/html")}function B(e){return(e?.textContent??"").replace(/\s+/g," ").trim()}var q=class extends Error{codigo;detalhe;constructor(o,t,r){super(t),this.name="ErroSei",this.codigo=o,this.detalhe=r}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function ue(e){if(e instanceof q)return e;if(e instanceof DOMException&&e.name==="AbortError")return new q("CANCELADO","Opera\xE7\xE3o cancelada.");let o=e instanceof Error?e.message:String(e);return new q("SEI_REDE",`Falha ao falar com o SEI: ${o}`)}function ho(e,o,t){let r=null;return{url:e,status:o,html:t,get doc(){return r??=ce(t)}}}function xo(e,o={}){if(/\/login\.php/i.test(e.url)||/[?&]acao=(?:infra_)?sair\b/.test(e.url))throw new q("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(e.status>=500)throw new q("SEI_EXCECAO",`O SEI respondeu com erro ${e.status}.`);if(e.html.includes('id="divInfraExcecao"')){let t=e.doc.querySelector("#divInfraExcecao");if(t){let r=B(t);throw new q("SEI_EXCECAO",r||"O SEI exibiu uma p\xE1gina de erro.",r)}}if(!o.aceitarValidacao&&e.html.includes("txaInfraValidacao")){let t=e.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(t)throw new q("SEI_VALIDACAO",t,t)}return e}function V(e,o={}){let t=new URL(".",e),r=o.fetch??((...g)=>fetch(...g)),a=Math.max(1,o.concorrencia??3),n=0,i=[];async function s(g){n>=a&&await new Promise(E=>i.push(E)),n+=1;try{return await g()}finally{n-=1,i.shift()?.()}}let l=g=>new URL(g.replace(/&amp;/g,"&"),t).href;async function u(g,E,x){return s(async()=>{try{let S=await r(l(g),{credentials:"same-origin",redirect:"follow",...E,signal:x.sinal}),w=we(await S.arrayBuffer());return xo(ho(S.url||l(g),S.status,w),x)}catch(S){throw ue(S)}})}async function m(g,E={}){return s(async()=>{try{let x=await r(l(g),{credentials:"same-origin",redirect:"follow",signal:E.sinal}),S=new Uint8Array(await x.arrayBuffer()),w=(x.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();w==="text/html"&&xo(ho(x.url||l(g),x.status,we(S)),E);let C=x.headers?.get("content-disposition")??"",D=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(C)?.[1]??/filename="?([^";]+)"?/i.exec(C)?.[1]??"");return{bytes:S,tipo:w,nome:D}}catch(x){throw ue(x)}})}let p=9e5;function f(g,E,x,S){return new Promise((w,C)=>{let D=new XMLHttpRequest;D.open("POST",g,!0),D.withCredentials=!0,D.timeout=p;let P=()=>D.abort();S.sinal?.addEventListener("abort",P,{once:!0});let T=()=>S.sinal?.removeEventListener("abort",P);D.upload.addEventListener("progress",$=>{$.lengthComputable&&S.aoProgredir?.($.loaded,$.total)}),D.addEventListener("load",()=>{T(),/login\.php/.test(D.responseURL??"")?C(new q("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI acabou durante o envio do arquivo.")):D.status>=200&&D.status<300?w(D.responseText):C(new q("SEI_REDE",`O SEI respondeu ao upload com o c\xF3digo ${D.status}.`))}),D.addEventListener("error",()=>{T(),C(new q("SEI_REDE","N\xE3o foi poss\xEDvel enviar o arquivo ao SEI."))}),D.addEventListener("timeout",()=>{T(),C(new q("SEI_REDE","O envio do arquivo demorou demais e foi interrompido."))}),D.addEventListener("abort",()=>{T(),C(new q("CANCELADO","Envio cancelado."))});let _=new FormData;_.append("filArquivo",E,x),D.send(_)})}async function v(g,E,x,S={}){if(S.sinal?.aborted)throw new q("CANCELADO","Envio cancelado.");try{return await(o.enviarArquivo??f)(l(g),E,x,S)}catch(w){throw ue(w)}}return{base:t,absoluta:l,baixar:m,enviarArquivo:v,obter:(g,E={})=>u(g,{method:"GET"},E),enviar:(g,E,x={})=>u(g,x.utf8?{method:"POST",headers:{"Content-Type":fo},body:mo(E)}:{method:"POST",headers:{"Content-Type":go},body:po(E,x.modos)},x)}}var So="\xA5",Me="\xB1";function vo(e){return e.map(o=>`${o.id}${Me}${o.texto}`).join(So)}function $t(e){return e?e.split(So).map(o=>{let[t,...r]=o.split(Me);return{id:t,texto:r.join(Me)}}):[]}function Eo(e){let o=[];for(let t of e.matchAll(/new\s+infraLupaSelect\(\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g))o.push([t[1],t[2]]);return o}var Y=class e{constructor(o,t,r){this.http=o;this.pagina=t;this.elemento=r,this.id=r.id,this.action=(r.getAttribute("action")??"").replace(/&amp;/g,"&"),this.campos=zt(r),this.sincronizarLupas()}id;action;campos;elemento;static async abrir(o,t,r,a){let n=await o.obter(t,a);return e.de(n,r,o)}static de(o,t,r=null){let a=o.doc.querySelector(t);if(!a)throw new q("SEI_VERSAO_NAO_SUPORTADA",`A tela do SEI n\xE3o tem o formul\xE1rio esperado (${t}).`,B(o.doc.querySelector("title")));return new e(r,o,a)}pares(){return this.campos.map(o=>[o.nome,o.valor])}valor(o){return this.campos.find(t=>t.nome===o)?.valor}tem(o){return this.elemento.querySelector(`[name="${o}"]`)!==null||this.campos.some(t=>t.nome===o)}opcoes(o){let t=this.elemento.querySelector(`select[name="${o}"], select#${Ao(o)}`);return t?[...t.querySelectorAll("option")].map(r=>({valor:r.getAttribute("value")??B(r),texto:B(r),selecionada:r.hasAttribute("selected")})):[]}definir(o){for(let[t,r]of Object.entries(o)){if(r===void 0)continue;if(r===null){this.campos=this.campos.filter(n=>n.nome!==t);continue}let a=this.campos.find(n=>n.nome===t);a?a.valor=r:this.campos.push({nome:t,valor:r})}return this}escolher(o,t){let r=this.opcoes(o),a=Le(t),n=r.find(i=>i.valor===t)??r.find(i=>Le(i.texto)===a)??yo(r.filter(i=>Le(i.texto).includes(a)));if(!n)throw new q("ARGUMENTO_INVALIDO",`"${t}" n\xE3o \xE9 uma op\xE7\xE3o de ${o}.`,r.slice(0,40).map(i=>i.texto).join(" | "));return this.definir({[o]:n.valor}),n}linhas(o){return[...this.elemento.querySelectorAll(`${o} tr`)].filter(t=>t.querySelector("input[type=checkbox]"))}itensLupa(o){let t=this.hiddenDaLupa(o);return t?$t(this.valor(t)??""):[]}definirLupa(o,t){let r=this.hiddenDaLupa(o);if(!r)throw new q("SEI_VERSAO_NAO_SUPORTADA",`A lupa ${o} n\xE3o existe nesta tela.`);return this.definir({[r]:vo(t)}),this.campos=this.campos.filter(a=>a.nome!==o&&a.nome!==`${o}[]`),this}async enviar(o={}){if(!this.http)throw new q("SEI_RESPOSTA_INESPERADA","Formul\xE1rio sem transporte HTTP.");if(!this.action)throw new q("SEI_VERSAO_NAO_SUPORTADA",`O formul\xE1rio ${this.id} n\xE3o tem action.`);let t=this.pares();o.botao&&t.push(this.botaoDeEnvio(o.botao));let r=await this.http.enviar(this.action,t,o);if(o.sucesso&&!o.sucesso(r))throw new q("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o confirmou ${o.operacao??"a opera\xE7\xE3o"}.`,`${B(r.doc.querySelector("title"))} \u2014 ${r.url.replace(/infra_hash=\w+/,"infra_hash=\u2026")}`);return r}botaoDeEnvio(o){let t=this.elemento.querySelector(`[name="${o}"]`)??yo([...this.elemento.querySelectorAll('button[type="submit"][name^="sbm"], input[type="submit"][name^="sbm"]')]);return t?[t.getAttribute("name")??o,t.getAttribute("value")??B(t)??o]:[o,o]}hiddenDaLupa(o){let t=Eo(this.pagina.html).find(([r])=>r===o);return t?t[1]:null}sincronizarLupas(){for(let[o,t]of Eo(this.pagina.html)){let r=this.elemento.querySelector(`select#${Ao(o)}`);if(!r)continue;let a=[...r.querySelectorAll("option")].map(n=>({id:n.getAttribute("value")??"",texto:B(n)}));(this.valor(t)??"")||this.definir({[t]:vo(a)}),this.campos=this.campos.filter(n=>n.nome!==o&&n.nome!==`${o}[]`)}}};function zt(e){let o=[];for(let t of e.querySelectorAll("input, select, textarea")){let r=t.getAttribute("name");if(!r||t.hasAttribute("disabled"))continue;let a=t.tagName.toLowerCase();if(a==="input"){let n=(t.getAttribute("type")??"text").toLowerCase();if(["submit","button","image","reset","file"].includes(n)||(n==="checkbox"||n==="radio")&&!t.hasAttribute("checked"))continue;o.push({nome:r,valor:t.getAttribute("value")??(n==="checkbox"||n==="radio"?"on":"")})}else if(a==="textarea")o.push({nome:r,valor:t.textContent??""});else{let n=[...t.querySelectorAll("option")],i=n.filter(u=>u.hasAttribute("selected")),s=t.hasAttribute("multiple"),l=i.length?i:!s&&n.length?[n[0]]:[];for(let u of l)o.push({nome:r,valor:u.getAttribute("value")??B(u)})}}return o}function Le(e){return e.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function yo(e){return e.length===1?e[0]:void 0}function Ao(e){return e.replace(/([^\w-])/g,"\\$1")}var Ut=new RegExp("\xA0","g"),Bt=new RegExp("[\u0300-\u036F]","g");function Ce(e){return e.replace(Ut," ")}function pe(e){return e.normalize("NFD").replace(Bt,"")}function H(e){return Ce(e).replace(/\s+/g," ").trim()}function Ft(e){try{let o=String(e.name||"");return o===""?!1:/^\d+$/.test(o)?!!e.opener&&!!e.locationbar&&e.locationbar.visible===!1:!0}catch{return!1}}function K(e){try{return Ft(e.parent??e)}catch{return!1}}var wo="unidadesPermissaoSEIPro";function De(e){let o=[...e.querySelectorAll("a#lnkInfraUnidade")];for(let t of o){let r=/'([^']*infra_trocar_unidade[^']*)'/.exec(t.getAttribute("onclick")??"")?.[1];if(r)return r.replace(/&amp;/g,"&")}return null}function Te(e){let o=[...e.querySelectorAll("a#lnkInfraUnidade")].pop();return H(o?.textContent??"")}function Lo(e){let o=Te(e);if(o)return o;let t=e.querySelector("#selInfraUnidades"),r=t?[...t.querySelectorAll("option")].find(a=>a.hasAttribute("selected"))??t.querySelector("option"):null;return H(r?.textContent??"")}function Mo(e){let o=De(e)??"";return/infra_unidade_atual=(\d+)/.exec(o)?.[1]??""}function Co(e){let o=[];for(let t of e.querySelectorAll("form#frmInfraSelecaoUnidade #divInfraAreaTabela table tr")){let r=/^ID-(\d+)$/.exec(t.querySelector("td a[name]")?.getAttribute("name")??"")?.[1];if(!r)continue;let a=[...t.querySelectorAll("td")];o.push({id:r,sigla:H(a[1]?.textContent??""),descricao:H(a[2]?.textContent??""),orgao:H(a[3]?.textContent??"")})}return o}function qe(e){try{let o=JSON.parse(e.getItem(wo)??"null");return!Array.isArray(o)||!o.length?null:o.map(t=>{let r=t;return{id:String(r.id??""),sigla:String(r.sigla??""),descricao:String(r.descricao??""),orgao:String(r.orgao??"")}})}catch{return null}}function Do(e,o){try{e.setItem(wo,JSON.stringify(o))}catch{}}var Vt="#selStaIcone, #filterTableHome, #selectGroupTablePro, #selMarcador, #changeUnidadeSEIPro, [name='selProcedimentos']",Pe="data-spro-caixa";function jt(e){return[...e.options].map(o=>({valor:o.value,rotulo:H(o.textContent??"")||"\xA0"}))}function Wt(e,o){if(o.hidden||o.style.display==="none"||o.style.visibility==="hidden")return!0;try{let t=e.getComputedStyle?.(o);return!!t&&(t.display==="none"||t.visibility==="hidden")}catch{return!1}}function Gt(e,o){return o.hasAttribute("multiple")||Number(o.getAttribute("size")??1)>1||o.hasAttribute(Pe)||o.matches(Vt)||o.closest("#frmDocumentoGeracaoMultiplo")||o.closest("dialog, [class^='spro-'], [class*=' spro-']")||o.options.length<2?!1:!Wt(e,o)}function Jt(e,o){o.setAttribute(Pe,"1");let t=()=>([...o.options].find(l=>l.selected)??o.options[0])?.value,r=Ae({rotulo:o.getAttribute("aria-label")||o.getAttribute("title")||o.getAttribute("name")||"Selecionar",opcoes:()=>jt(o),valor:t()===void 0?[]:[t()],busca:!0,dicaBusca:"Buscar...",aoMudar:l=>{let u=l[0]??"";for(let p of o.options)p.selected=p.value===u;for(let p of o.options)p.value===u?p.setAttribute("selected",""):p.removeAttribute("selected");let m=e.defaultView.Event;o.dispatchEvent(new m("change",{bubbles:!0}))}});r.el.classList.add("spro-caixa-busca");let a=o.offsetWidth;a>40&&(r.el.style.minWidth=`${a}px`),r.el.disabled=o.disabled,o.style.display="none",o.after(r.el);let n=()=>{r.el.disabled=o.disabled,r.definir(t()===void 0?[]:[t()]),r.atualizar()};o.addEventListener("change",n);let i=e.defaultView.MutationObserver,s=i?new i(n):null;return s?.observe(o,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["selected","disabled"]}),()=>{s?.disconnect(),o.removeEventListener("change",n),r.el.remove(),o.style.display="",o.removeAttribute(Pe)}}function To(e){let{doc:o,win:t}=e;e.usarBase();let r=[];for(let a of o.querySelectorAll("select"))Gt(t,a)&&r.push(Jt(o,a));return()=>{for(let a of r)a()}}function qo(e){let{doc:o,win:t,config:r}=e;if(!r.caixasInteligentes||o.querySelector("#frmDocumentoGeracaoMultiplo")||K(t))return;let a=To(e),n=t.setTimeout(()=>{let i=a,s=To(e);a=()=>{i(),s()}},1500);return()=>{t.clearTimeout(n),a()}}function Xt(e){return e.orgao?`${e.sigla} (${e.orgao})`:e.sigla}function Kt(e,o){let t=V(o.location.href);return{obterTela:async r=>(await t.obter(r)).doc,trocar:async(r,a)=>(await Y.de({url:o.location.href,status:200,html:"",doc:r},"#frmInfraSelecaoUnidade, #frmProcedimentoControlar",t).definir({selInfraUnidades:a}).enviar({aceitarValidacao:!0})).url}}function Yt(e,o=Kt(e.doc,e.win),t=Zt(()=>e.win.sessionStorage)){let{doc:r,win:a}=e,n=De(r),i=[...r.querySelectorAll("a#lnkInfraUnidade")].pop()?.parentElement;if(!n||!i||r.querySelector("#changeUnidadeSEIPro"))return;e.usarBase();let s=Te(r),l=Mo(r),u=t&&qe(t)||[{id:l,sigla:s,descricao:"",orgao:""}],m=!!(t&&qe(t)),p=!1,f=()=>u.find(x=>x.sigla===s)?.id??l,v=Ae({rotulo:"Trocar unidade",opcoes:()=>u.map(x=>({valor:x.id,rotulo:Xt(x),complemento:x.descricao||void 0})),valor:[f()],busca:!0,dicaBusca:"Buscar unidade...",classe:"spro-combo-compacto",aoMudar:x=>void g(x[0]??"")});v.el.id="changeUnidadeSEIPro",v.el.style.minWidth="200px";let g=async x=>{if(!(!x||x===f()))try{v.definirEstado({tipo:"carregando"});let S=await o.obterTela(n),w=await o.trocar(S,x);a.location.href=w||a.location.href}catch(S){console.warn("[SEI Pro] troca de unidade:",S),v.definirEstado({tipo:"erro",mensagem:"N\xE3o foi poss\xEDvel trocar de unidade."}),v.definir([f()])}},E=async()=>{if(!(m||p)){p=!0,v.definirEstado({tipo:"carregando"});try{let x=await o.obterTela(n),S=Co(x);S.length&&(u=S,t&&Do(t,S),m=!0),v.definirEstado({tipo:"pronto"}),v.definir([f()]),v.atualizar()}catch{p=!1,v.definirEstado({tipo:"erro",mensagem:"N\xE3o foi poss\xEDvel ler as unidades.",tentar:()=>void E()});return}p=!1}};return v.el.addEventListener("click",()=>void E()),v.el.addEventListener("keydown",x=>{["Enter"," ","ArrowDown","ArrowUp"].includes(x.key)&&E()}),i.append(v.el),()=>v.el.remove()}function Zt(e){try{return e()}catch{return null}}function Po(e){let{doc:o,win:t,config:r}=e;if(!(!r.trocaUnidade||r.consultasBloqueadas||K(t))&&!(!o.querySelector("#divInfraBarraSistemaPadraoD")||o.querySelector("#ifrArvore")))return Yt(e)}var Qt={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function er(e,o){let t=e[o],r="";for(o+=1;o<e.length;){let a=e[o];if(a==="\\"){let n=e[o+1];if(n==="u"&&/^[0-9a-fA-F]{4}$/.test(e.slice(o+2,o+6))){r+=String.fromCharCode(parseInt(e.slice(o+2,o+6),16)),o+=6;continue}r+=Qt[n]??n,o+=2;continue}if(a===t)return[r,o+1];r+=a,o+=1}return[r,o]}function or(e,o){let t=[],r=o;for(;r<e.length;){let a=e[r];if(a===")")return[t,r+1];if(a===","||/\s/.test(a)){r+=1;continue}if(a==='"'||a==="'"){let[s,l]=er(e,r);t.push(s),r=l;continue}let n=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(e.slice(r,r+32));if(n){let s=n[1];t.push(s==="null"?null:s==="true"?!0:s==="false"?!1:Number(s)),r+=s.length;continue}let i=0;for(;r<e.length;){let s=e[r];if(s==="(")i+=1;else if(s===")"){if(i===0)break;i-=1}else if(s===","&&i===0)break;r+=1}t.push(null)}return[t,r]}function Io(e,o){let t=[],r=new RegExp(`\\b${o}\\(`,"g");for(let a of e.matchAll(r)){let[n]=or(e,a.index+a[0].length);t.push(n)}return t}var tr=[["preto","#000000"],["branco","#fbfbfe"],["cinza","#c0c0c0"],["vermelho","#ed1c24"],["amarelo","#fff201"],["verde","#0aff00"],["azul","#4285f4"],["rosa","#ff1cae"],["roxo","#68329b"],["ciano","#09ffff"]],rr=["branco","amarelo"],ko=/#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z])/i;function nr(e){let o=e.split(/[?#]/)[0]??"";return o.slice(o.lastIndexOf("/")+1).toLowerCase()}function te(e){return ko.exec(e)?.[0]??null}function Oo(e){return e.replace(new RegExp(ko.source,"gi"),"").replace(/\s+/g," ").trim()}function Ie(e,o){let t=nr(e);if(!t)return null;let r=null;for(let[a,n]of tr)t.includes(a)&&(r=n);return r=te(o)??r,r?{cor:r,sombra:rr.some(a=>t.includes(a))}:null}var Ho="data-spro-cor";function _o(e,o,t){(e.getAttribute(Ho)!==o||e.getAttribute("data-color")!=="true")&&(e.style.color=o,e.setAttribute("data-color","true"),e.setAttribute(Ho,o)),t?e.setAttribute("data-shadow","true"):e.hasAttribute("data-shadow")&&e.removeAttribute("data-shadow")}function ar(e,o){let t=e.getAttribute("onmouseover");if(t){let r=Io(t,"infraTooltipMostrar")[0]?.[1];return typeof r=="string"?r:""}return o.getAttribute("title")??e.getAttribute("title")??""}function de(e,o){let t=e.querySelector("img");if(!t)return!1;let r=Ie(t.getAttribute("src")??"",o??ar(e,t));return r?(_o(e,r.cor,r.sombra),!0):!1}function ir(e){for(let o of e.querySelectorAll('#frmMarcadorLista td:nth-child(2) a[href="#"]')){let t=o.closest("td")?.nextElementSibling?.textContent??"";de(o,t)}}function No(e,o){for(let t of e.querySelectorAll(`${o} a.dd-option, ${o} a.dd-selected`)){let r=t.querySelector(".dd-option-text, .dd-selected-text")?.textContent??"";de(t,r)}}function sr(e){for(let o of e.querySelectorAll('#frmProcedimentoControlar #tblMarcadores img[src*="marcador_"]')){let t=o.closest("td"),r=t?.nextElementSibling?.textContent?.trim()??"",a=Ie(o.getAttribute("src")??"",r);if(!a)continue;let n=o.parentElement?.classList.contains("tagUserColorPro")?o.parentElement:null;if(!n){n=e.createElement("span"),n.className="tagUserColorPro",o.before(n),n.append(o),r&&!o.getAttribute("title")&&o.setAttribute("title",r);let i=t?.nextElementSibling;i&&te(r)&&(i.textContent=Oo(r))}_o(n,a.cor,a.sombra)}}function Ro(e){if(!!!e.querySelector("#divArvore"))for(let t of e.querySelectorAll('a[href*="andamento_marcador_gerenciar"]'))de(t);ir(e),No(e,"#selStaIcone"),No(e,"#selMarcador"),sr(e);for(let t of e.querySelectorAll("#btnLiberarMarcador"))de(t)}function lr(e,o){let t=te(e);return t?e.replace(t,o):`${e} ${o}`.trim()}function cr(e){let o=e.querySelector("#frmMarcadorCadastro #txtNome");if(!o||e.getElementById("sproCorMarcador"))return null;let t=te(o.value),r=e.createElement("label");r.id="lblUserColor",r.className="infraLabelOpcional",r.setAttribute("for","sproCorMarcador"),r.style.display="block",r.textContent="Cor Personalizada:";let a=e.createElement("input");a.type="color",a.id="sproCorMarcador",t&&t.length===7&&(a.value=t.toLowerCase()),a.addEventListener("input",()=>{o.value=lr(o.value,a.value)});let n=e.createElement("div");return n.style.cssText="position:absolute;top:0;left:63%",n.append(r,a),o.after(n),a}function $o({doc:e,config:o}){if(!o.coresMarcadores)return()=>{};cr(e),Ro(e);let t=!1,r=new MutationObserver(()=>{t||(t=!0,setTimeout(()=>{t=!1,Ro(e)},150))});return e.querySelector("#frmMarcadorCadastro, #frmGerenciarMarcador")&&r.observe(e.body,{childList:!0,subtree:!0}),()=>r.disconnect()}var ur=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function re(e={}){return({titulo:o,conteudo:t,icone:r,largura:a,aoFechar:n})=>{let i=h("dialog",{class:"spro-dialogo","aria-label":o});a&&(i.style.width=`min(${a}px, calc(100vw - 24px))`);let s=()=>{i.open&&i.close()};return i.append(h("header",{},r?h("span",{class:"spro-dialogo-icone","aria-hidden":"true"},I(r,18)):null,h("h2",{},o),h("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:s},I("fechar",16))),h("div",{class:"spro-dialogo-corpo"},t)),i.addEventListener("close",()=>{i.remove(),e.aoFechar?.(),n?.()}),document.body.append(i),e.aoAbrir?.(),i.showModal(),i.querySelector(ur)?.focus({preventScroll:!0}),{fechar:s}}}function zo(e){return(o,t="Confirmar",r="Cancelar")=>new Promise(a=>{let n=!1,i=null,s=h("div",{},h("p",{},o),h("div",{class:"spro-dialogo-rodape"},h("button",{type:"button",class:"spro-botao",onclick:()=>i?.fechar()},r),h("button",{type:"button",class:"spro-botao perigo",onclick:()=>{n=!0,i?.fechar()}},t)));i=e({titulo:"Confirmar",icone:"alerta",conteudo:s,aoFechar:()=>a(n)})})}function Uo(e){return(o,t)=>{let r=null,a=h("div",{},h("p",{},o),h("div",{class:"spro-dialogo-rodape"},h("button",{type:"button",class:"spro-botao primario",onclick:()=>r?.fechar()},"OK")));r=e({titulo:t,icone:"alerta",conteudo:a,largura:400})}}function Z(e,o,t,r=1e4){let a=URL.createObjectURL(new Blob([o],{type:t})),n=h("a",{href:a,download:e});document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(a),r).unref?.()}var ke="optionsPro",Bo="orderMenuSEI";function Oe(e){return(e??"").replace(/\s+/g," ").trim()}function Fo(e){try{let t=JSON.parse(e.getItem(ke)??"{}")?.[Bo];if(!Array.isArray(t))return[];let r=new Set;for(let a of t){let n=typeof a=="string"?Oe(a):"";n&&r.add(n)}return[...r]}catch{return[]}}function Vo(e,o){let t={};try{let r=JSON.parse(e.getItem(ke)??"{}");r&&typeof r=="object"&&!Array.isArray(r)&&(t=r)}catch{t={}}t[Bo]=[...o],e.setItem(ke,JSON.stringify(t))}function jo(e,o){let t=new Set(e),r=o.filter(n=>t.has(n)),a=new Set(r);return[...r,...e.filter(n=>!a.has(n))]}var Wo="http://www.w3.org/2000/svg",pr={link:{caminho:"M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z",viewBox:"0 0 24 24"},historico:{caminho:"M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3",viewBox:"0 0 24 24"},pdf:{caminho:"M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z",viewBox:"0 0 24 24"},lote:{caminho:"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z",viewBox:"-1 -1 26 26"}},dr={evento:"spro-link-permanente-abrir",pronto:"data-seipro-link-permanente",rotulo:"a Pesquisa de Link Permanente"},mr={evento:"spro-historico-abrir",pronto:"data-seipro-historico",rotulo:"o Hist\xF3rico de Processos Visitados"},fr={evento:"spro-processos-lote-abrir",pronto:"data-seipro-processos-lote",rotulo:"os Processos em Lote"};function gr(e,o){let t=[{id:"pesquisaLinkPermanentePro",rotulo:"Pesquisar Link Permanente",icone:"link",abre:dr}];return e.menuHistorico&&t.push({id:"historicoProcessosPro",rotulo:"Hist\xF3rico de Processos Visitados",icone:"historico",abre:mr}),e.menuPdf&&o&&t.push({id:"ferramentasPdfPro",rotulo:"Ferramentas de PDF",icone:"pdf",href:o}),e.menuLote&&t.push({id:"processosLotePro",rotulo:"Processos em Lote",icone:"lote",abre:fr}),t}function br(e){let o=e.querySelector("#divInfraSidebarMenu ul#infraMenu");if(o)return{lista:o,novo:!0};let t=e.querySelector("#divInfraAreaTelaE #main-menu");return t?{lista:t,novo:!1}:null}function hr(e,o){let{caminho:t,viewBox:r}=pr[o],a=e.createElementNS(Wo,"svg");a.setAttribute("class","iconMenuPro"),a.setAttribute("width","24"),a.setAttribute("height","24"),a.setAttribute("viewBox",r),a.setAttribute("aria-hidden","true");let n=e.createElementNS(Wo,"path");return n.setAttribute("fill","currentColor"),n.setAttribute("d",t),a.append(n),a}function xr(e,o,t,r=()=>{}){if(o.lista.querySelector("#pesquisaLinkPermanentePro"))return!1;for(let a of t){let n=e.createElement("a");n.id=a.id,n.className="newLinksMenuPro",a.href&&(n.setAttribute("href",a.href),n.setAttribute("target","_blank"),n.setAttribute("rel","noopener"));let i=a.abre;i&&(n.setAttribute("href","#"),n.addEventListener("click",u=>{u.preventDefault(),vr(e,i,r)})),o.novo&&n.append(hr(e,a.icone));let s=e.createElement("span");s.textContent=a.rotulo,n.append(s);let l=e.createElement("li");l.append(n),o.lista.append(l)}return!0}function vr(e,o,t){if(!e.documentElement.hasAttribute(o.pronto))return t(`N\xE3o foi poss\xEDvel abrir ${o.rotulo} nesta tela. Recarregue a p\xE1gina (F5) e tente de novo.`),!1;let r=e.defaultView?.CustomEvent??CustomEvent;return e.dispatchEvent(new r(o.evento)),!0}function me(e){return Oe(e.querySelector("a")?.textContent)}function Er(e,o){let t=[...e.children].filter(n=>n.tagName==="LI"),r=new Map;for(let n of t){let i=me(n);i&&!r.has(i)&&r.set(i,n)}let a=jo([...r.keys()],o);for(let n of a)e.append(r.get(n));for(let n of t)me(n)||e.append(n)}function yr(e,o,t){let r=null,a=()=>[...o.children].filter(m=>m.tagName==="LI"),n=m=>{let p=m.target;for(;p&&p.parentElement!==o;)p=p.parentElement;return p&&p.tagName==="LI"?p:null},i=m=>{let p=n(m);p&&(r=p,p.classList.add("spro-menu-arrastando"),m.dataTransfer?.setData("text/plain",me(p)),m.dataTransfer&&(m.dataTransfer.effectAllowed="move"))},s=m=>{if(!r)return;let p=n(m);if(!p||p===r)return;m.preventDefault();let f=p.getBoundingClientRect();m.clientY>f.top+f.height/2?p.after(r):p.before(r)},l=m=>{r&&(m.preventDefault(),r.classList.remove("spro-menu-arrastando"),r=null,Vo(t,a().map(me).filter(Boolean)))},u=()=>{r?.classList.remove("spro-menu-arrastando"),r=null};for(let m of a())m.setAttribute("draggable","true");return o.addEventListener("dragstart",i),o.addEventListener("dragover",s),o.addEventListener("drop",l),o.addEventListener("dragend",u),()=>{o.removeEventListener("dragstart",i),o.removeEventListener("dragover",s),o.removeEventListener("drop",l),o.removeEventListener("dragend",u);for(let m of a())m.removeAttribute("draggable")}}function Ar(e,o,t){let r=e.querySelector('#divInfraBarraSistemaE img[src*="sei_logo"], #divInfraBarraSistemaPadraoE img[src*="sei_logo"]');if(!r||r.classList.contains("versionSEIPro")||!o||!t)return!1;let a=r.getAttribute("title")??"";return r.setAttribute("title",`${a} (${o}: Vers\xE3o ${t})`.trim()),r.classList.add("versionSEIPro"),!0}function Sr(){try{return chrome.runtime.getURL("html/ferramentas-pdf.html")}catch{return null}}function Go({doc:e,config:o,deps:t,usarBase:r}){Ar(e,t.nomeDaExtensao,t.versao);let a=br(e);a&&(xr(e,a,gr(o,Sr()),n=>{r(),Uo(re())(n,t.nomeDaExtensao)}),o.ordenarMenu&&(Er(a.lista,Fo(localStorage)),yr(e,a.lista,localStorage)))}var wr=/acao=procedimento_gerar(?:&amp;|&)acao_origem=procedimento_gerar/,Lr="\xB1",Mr="\xA5",Ko="spro-novoproc-unidade",Cr=250,Dr=24;function Tr(e){let o=e.querySelector("form#frmProcedimentoCadastro");return!!o&&wr.test(o.getAttribute("action")??"")}function qr(e){for(let o of e.querySelectorAll("script:not([src])")){let t=/['"](controlador_ajax\.php\?acao_ajax=contato_auto_completar[^'"]*)['"]/.exec(o.textContent??"");if(t?.[1])return oe(t[1])}return null}function Pr(e,o){for(let t of e.matchAll(/<item\s+([^>]*)>/g)){let r=ce(`<i ${t[1]}></i>`).querySelector("i"),a=oe(r?.getAttribute("descricao")??""),n=r?.getAttribute("id")??"";if(n&&n!=="null"&&a.includes(`(${o})`))return{id:n,descricao:a}}return null}function Ir(e){let o=V(e.location.href);return async(t,r)=>(await o.enviar(t,[["palavras_pesquisa",r]],{aceitarValidacao:!0,utf8:!0})).html}function kr(e,o){try{let t=JSON.parse(e?.getItem(`${Ko}:${o}`)??"null");return t?.id&&t.descricao?t:null}catch{return null}}function Q(e){e?.click()}function Jo(e,o){e&&o&&(e.value=o)}function He(e,o){for(let r of e.options)r.selected=r.value===o;for(let r of e.options)r.value===o?r.setAttribute("selected",""):r.removeAttribute("selected");let t=e.ownerDocument.defaultView.Event;e.dispatchEvent(new t("change",{bubbles:!0}))}function Ne(e){let o=[...e.options].find(t=>t.selected||t.hasAttribute("selected"));return!o||o.value===""||o.value==="null"}function fe(e,o,t={},r=0){let a=e.doc.querySelector("#selHipoteseLegal");a&&[...a.options].some(n=>n.value===o)&&([...a.options].find(i=>i.selected||i.hasAttribute("selected"))?.value!==o&&(t.pode?.(a)??!0)&&He(a,o),!t.insistir)||r<Dr&&e.win.setTimeout(()=>fe(e,o,t,r+1),Cr)}function Or(e,o){let t=e.querySelector("#hdnInteressadosProcedimento"),r=e.querySelector("#selInteressadosProcedimento");if(!t||!r||[...r.options].some(i=>i.value===o.id))return;let a=e.createElement("option");a.value=o.id,a.textContent=o.descricao,r.append(a);let n=t.value;t.value=`${n?`${n}${Mr}`:""}${o.id}${Lr}${o.descricao}`}async function Hr(e,o,t){let r=Lo(e.doc);if(!r)return!1;let a=kr(t,r);if(!a){let n=qr(e.doc);if(!n||(a=Pr(await o(n,r),r),!a))return!1;try{t?.setItem(`${Ko}:${r}`,JSON.stringify(a))}catch{}}return Or(e.doc,a),!0}function Yo(e,o=Ir(e.win),t=Rr(e.win)){let{doc:r}=e,a=e.config.novoProcesso;!a.ligado||!Tr(r)||(a.publico&&!Re(r)&&Q(r.querySelector("#optPublico")),Jo(r.querySelector("#txaObservacoes"),a.observacoes),Jo(r.querySelector("#txtDescricao"),a.especificacao),a.sigilo&&(Q(r.querySelector(`input[name="rdoNivelAcesso"][value="${a.sigilo.nivel.replace(/"/g,"")}"]`)),fe(e,a.sigilo.hipotese)),a.unidadeInteressada&&Nr(e,o,t))}function Re(e){for(let o of e.querySelectorAll('input[name="rdoNivelAcesso"]'))if((o.checked||o.hasAttribute("checked"))&&o.id!=="optPublico")return!0;return!1}var Xo="Incluir minha unidade";function Nr(e,o,t){let{doc:r}=e;if(r.querySelector(".spro-incluir-unidade"))return;let a=r.querySelector("#txtInteressadoProcedimento")??r.querySelector("#selInteressadosProcedimento");if(!a)return;let n=r.createElement("button");n.type="button",n.className="infraButton spro-incluir-unidade",n.textContent=Xo,n.title="Inclui a sua unidade entre os interessados (uma consulta ao autocompletar do SEI, como se voc\xEA a digitasse)",n.addEventListener("click",()=>{n.disabled=!0,Hr(e,o,t).then(i=>{n.textContent=i?"Unidade inclu\xEDda":"Unidade n\xE3o encontrada",i||(n.disabled=!1)}).catch(i=>{console.warn("[SEI Pro] interessado padr\xE3o:",i),n.textContent=Xo,n.disabled=!1})}),a.after(n)}function Rr(e){try{return e.sessionStorage}catch{return null}}var _r="controlador.php?acao=documento_gerar&acao_origem=documento_gerar&arvore=1",$r="controlador.php?acao=documento_receber&acao_origem=documento_receber&arvore=1";function ge(e,o){let t=e;t&&o&&!t.value&&(t.value=o)}function Qo(e,o){for(let t=o;t;t=t.parentElement)if(t.hidden||t.style?.display==="none"||e.getComputedStyle?.(t)?.display==="none")return!1;return!!o}var zr=e=>`${String(e.getDate()).padStart(2,"0")}/${String(e.getMonth()+1).padStart(2,"0")}/${e.getFullYear()}`;function Ur(e,o){let t=e.querySelector("#optNato"),r=e.querySelector("#optDigitalizado"),a=o.includes("digitalizado");if(ne(a?t:r)||(Q(a?r:t),!a))return;let n=e.querySelector("#selTipoConferencia"),i=String(Number.parseInt(o.split("_")[1]??"",10));n&&Ne(n)&&[...n.options].some(s=>s.value===i)&&He(n,i)}var ne=e=>!!e&&(e.checked||e.hasAttribute("checked"));function Br(e,o,t){let r=["#txtNumero","#txtDescricao","#txaObservacoes",...t?["#txtDataElaboracao"]:[]],a=n=>{let i=o.querySelector(n);return!!i?.value&&i.getAttribute("type")!=="hidden"&&Qo(e,i)};return r.some(a)||["#optNato","#optDigitalizado"].some(n=>ne(o.querySelector(n)))}function Fr(e){let o=!1,t='#selHipoteseLegal, input[name="rdoNivelAcesso"], label[for="optPublico"], label[for="optRestrito"], label[for="optSigiloso"]',r=a=>{let n=a.target,i=n?.closest?.(".spro-caixa-busca")?.previousElementSibling;(n?.closest?.(t)||i?.id==="selHipoteseLegal")&&(o=!0)};return e.addEventListener("pointerdown",r,!0),e.addEventListener("keydown",r,!0),()=>o}function Zo(e,o,t){let{doc:r,win:a}=e,n=e.config.novoDocumento,i=m=>r.querySelector(m),s=Br(a,r,o),l=Re(r),u=s&&[...r.querySelectorAll('input[name="rdoNivelAcesso"]')].some(ne);if(o&&(Ur(r,n.formato),n.dataDeHoje&&ge(i("#txtDataElaboracao"),zr(t()))),n.publico&&!l&&!u&&Q(i("#optPublico")),Qo(a,i("#txtNumero"))&&ge(i("#txtNumero"),n.numero),ge(i("#txaObservacoes"),n.observacoes),ge(i("#txtDescricao"),n.especificacao),n.sigilo){let{hipotese:m,nivel:p}=n.sigilo,f=r.querySelector(`input[name="rdoNivelAcesso"][value="${p.replace(/"/g,"")}"]`);if((l||u)&&!ne(f))return;let v=Fr(r);Q(f),fe(e,m,{pode:g=>!v()&&ne(f)&&(!s||Ne(g)),insistir:!0})}}function et(e,o=()=>new Date){let{doc:t,win:r}=e,a=t.querySelector("form#frmDocumentoCadastro");if(!a||(t.querySelector("#txtProtocoloDocumentoTextoBase")?.removeAttribute("maxlength"),!e.config.novoDocumento.ligado))return;let n=a.getAttribute("action")??"",i=n.includes($r);!i&&!n.includes(_r)||(t.readyState==="loading"||t.readyState==="interactive"?r.addEventListener("load",()=>Zo(e,i,o),{once:!0}):Zo(e,i,o))}function ot(e,o=e.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:o,status:200,get html(){return e.documentElement.outerHTML},doc:e}}var _e='#frmProcedimentoHistorico[action*="acao=procedimento_consultar_historico"]',tt=["#frmAcompanhamentoLista","#frmProcedimentoSobrestar","#frmBlocoLista","#frmProtocoloModeloLista","#frmTextoPadraoInternoLista","#frmContatoLista","#frmMarcadorLista","#frmContatoRelatorioTemporarios","#frmProcedimentoRelatorioSigilosos","#frmUnidadeLista","#frmAssinanteLista","#frmGrupoContatoLista","#frmGrupoUnidadeLista","#frmHipoteseLegalLista","#frmUsuarioLista",_e];function $e(e){return/infraAcaoPaginar\(\s*['"]\+['"]/.test(e)}function rt(e){return e.replace(/\s+-\s+\d+\s+a\s+\d+(?=\s*\))/,"")}function Vr(e){let o=e.querySelector("div.pesquisaPaginas .pesquisaPaginaSelecionada")??e.querySelector("div.paginas b"),t=Number.parseInt((o?.textContent??"").trim(),10);return Number.isFinite(t)&&t>0?t:null}function nt(e){let o=[...e.querySelectorAll("div.pesquisaPaginas a, div.paginas span.pequeno")],t=o[o.length-1];return!!t&&/^Pr.xima$/.test((t.textContent??"").trim())}function ze(e){let o=[...e.querySelectorAll("div.pesquisaPaginas a, div.paginas span.pequeno a, div.paginas a")],t=o[o.length-1]?.getAttribute("href")??"",r=/navegar\(\s*['"]?(\d+)/.exec(t)?.[1];if(r!==void 0)return Number.parseInt(r,10);let a=Vr(e);return a===null?null:a*10}function be(e){return[...e.querySelectorAll("tr")].filter(o=>o.closest("table")===e&&!o.classList.contains("infraTrOrdenacao")&&!o.classList.contains("spro-filtro")&&o.querySelector("th")===null&&o.querySelector("td")!==null&&o.querySelector("td.infraTdSetaOrdenacao")===null)}function ae(e){for(let o of[...e.querySelectorAll("script")])o.remove();return e.tagName==="SCRIPT"&&(e.textContent=""),e}var jr=500,at="#divInfraAreaTabela table",Wr="Desmarque a op\xE7\xE3o de carregar todas as p\xE1ginas (recarregue a tela) para usar esta sele\xE7\xE3o";function Ue(e,o,t){let r=V(o.location.href);return async a=>(await Y.de(ot(e,o.location.href),t,r).definir(a).enviar({aceitarValidacao:!0})).doc}function Gr(e){let o=e[0];if(!o)return;let t=o.classList.contains("infraTrClara");!t&&!o.classList.contains("infraTrEscura")||e.forEach((r,a)=>{let n=a%2===0===t;r.classList.toggle("infraTrClara",n),r.classList.toggle("infraTrEscura",!n)})}async function Jr(e,o,t,r={}){let a=e.querySelector(o),n=e.querySelector(at);if(!a||!n)return{paginas:0,linhas:0,parou:!1};let i=Number.parseInt(a.querySelector("#hdnInfraPaginaAtual")?.value??"0",10)||0,s=be(n),l=i+1,u=$e(e.documentElement.outerHTML)||i>0,m=[];i>0&&(m=s,s=[],l=0);let p=i>0?0:1,f=i,v=!1;for(;u&&p<jr;){if(r.parar?.()){v=!0;break}let E=await t({hdnInfraPaginaAtual:String(l)});f=l;let x=be(E.querySelector(at)??E.createElement("table"));if(!x.length)break;for(let w of m)w.remove();m=[];let S=s[s.length-1]?.parentElement??n.querySelector("tbody")??n;for(let w of x){for(let C of w.querySelectorAll("input.infraCheckbox"))C.disabled=!0,C.setAttribute("data-spro-desligada","1"),C.closest("td")?.setAttribute("title",Wr);S.append(ae(w))}s=be(n),p+=1,l+=1,u=$e(E.documentElement.outerHTML),r.aoProgredir?.({paginas:p,linhas:s.length})}if(f!==i)try{await t({hdnInfraPaginaAtual:String(i)})}catch{}Gr(s);let g=n.querySelector("caption.infraCaption");g&&(g.textContent=rt(g.textContent??""));for(let E of e.querySelectorAll(".infraAreaPaginacao"))E.style.visibility="hidden";return n.dispatchEvent(new e.defaultView.CustomEvent("spro-linhas-acrescentadas",{bubbles:!0})),{paginas:p,linhas:s.length,parou:v}}function Xr(e,o){let{doc:t,win:r}=e,a=[...t.querySelectorAll(".infraAreaPaginacao")].filter(s=>s.querySelector("a, select"));if(!a.length||t.querySelector(".spro-carregar-todas"))return;let n=!1,i=t.createElement("button");i.type="button",i.className="spro-tabela-botao spro-carregar-todas",i.textContent="Carregar todas as p\xE1ginas",i.addEventListener("click",async()=>{if(i.dataset.carregando==="1"){n=!0,i.textContent="Parando...";return}i.dataset.carregando="1",n=!1,i.textContent="Carregando... (clique para parar)";try{let s=await Jr(t,o,Ue(t,r,o),{parar:()=>n,aoProgredir:l=>{i.textContent=`Carregando... ${l.linhas} linhas (clique para parar)`}});i.textContent=s.parou?`Carregadas ${s.linhas} linhas (parou)`:`Todas carregadas: ${s.linhas} linhas`}catch(s){console.warn("[SEI Pro] carregar todas as p\xE1ginas:",s),i.textContent="N\xE3o foi poss\xEDvel carregar todas"}finally{i.dataset.carregando="0",i.disabled=!0}}),a[0].prepend(i)}function it(e){if(!e.config.removerPaginacao)return;let o=tt.find(t=>e.doc.querySelector(t));o&&(o!==_e&&K(e.win)||Xr(e,o))}var st="\xBA",Kr=new RegExp(`\\s*N${st}\\s*$`),Yr=new RegExp(`^(.*?)\\s*N${st}\\s*(\\S+)`);function ee(e,o){if(!o)return null;try{let t=new URL(e.baseURI||e.location?.href||"http://localhost/"),r=new URL(o,t);return r.protocol!=="http:"&&r.protocol!=="https:"||r.origin!==t.origin?null:r.href}catch{return null}}function k(e){return H(e?.textContent??"")}function Zr(e){return k(e).replace(/^[^:]+:\s*/,"")}function Qr(e){let o=[];for(let t of e.querySelectorAll("#conteudo table.pesquisaResultado tr.pesquisaTituloRegistro")){let r=t.querySelector("td.pesquisaTituloEsquerda"),a=[...r?.querySelectorAll("a")??[]],n=a.find(f=>/acao=procedimento_trabalhar/.test(f.getAttribute("href")??"")&&f.classList.contains("protocoloNormal")),i=a.find(f=>/acao=documento_visualizar/.test(f.getAttribute("href")??""))??null,s=a.find(f=>/acao=documento_download_anexo/.test(f.getAttribute("href")??""))??null,l=t.nextElementSibling,m=[...l?.nextElementSibling?.querySelectorAll("td.pesquisaMetatag")??[]],p=f=>m.find(v=>k(v).startsWith(f));o.push({tr:t,protocolo:k(n),tipo:k(r?.querySelector("span")).replace(Kr,""),numeroSei:k(t.querySelector("td.pesquisaTituloDireita a"))||k(t.querySelector("td.pesquisaTituloDireita")),trecho:k(l?.querySelector("td.pesquisaSnippet")).replace(/\s*\.\.\.\s*$/,""),unidade:k(p("Unidade")?.querySelector("a")),usuario:k(p("Usu")?.querySelector("a")),data:Zr(p("Inclus")??p("Data")),linkProcesso:ee(e,n?.getAttribute("href")),linkDocumento:ee(e,i?.getAttribute("href")),linkAnexo:ee(e,s?.getAttribute("href")),elDocumento:i,elAnexo:s})}return o}function en(e){let o=[];for(let t of e.querySelectorAll("#conteudo table.resultado")){let r=[...t.querySelectorAll("tr")].filter(g=>g.closest("table")===t),a=r[0];if(!a)continue;let n=[...a.querySelectorAll("a")],i=n.find(g=>g.classList.contains("arvore"))??n[0],s=n.find(g=>/acao=documento_visualizar/.test(g.getAttribute("href")??""))??null,l=n.find(g=>/acao=documento_download_anexo/.test(g.getAttribute("href")??""))??null,u=[...a.querySelectorAll("td")],p=[...r[2]?.querySelector("table tr")?.querySelectorAll("td")??[]],f=k(u[0]),v=Yr.exec(f);o.push({tr:a,protocolo:v?.[2]??"",tipo:v?.[1]??f,numeroSei:k(a.querySelector("td.resTituloDireita"))||k(u[1]),trecho:k(r[1]?.querySelector("td")),unidade:k(p[0]?.querySelector("a")),usuario:k(p[1]?.querySelector("a")),data:k(p[2]).replace(/^Data:\s*/,""),linkProcesso:ee(e,i?.getAttribute("href")),linkDocumento:ee(e,s?.getAttribute("href")),linkAnexo:ee(e,l?.getAttribute("href")),elDocumento:s,elAnexo:l})}return o}function he(e){return e.querySelector("#conteudo table.pesquisaResultado")?Qr(e):en(e)}function lt(e){return e.querySelector('input[name="rdoPesquisarEm"]:checked')?.getAttribute("value")==="P"}function ct(e){return e?["Processo","Tipo","Unidade Geradora","Usu\xE1rio","Data","Link do Processo"]:["Processo","Tipo","N\xFAmero SEI","Descri\xE7\xE3o","Unidade Geradora","Usu\xE1rio","Data","Link do Processo","Link do Documento"]}function ut(e,o){let t=e.trecho.replace(/;/g,",");return o?[e.protocolo,e.tipo,e.unidade,e.usuario,e.data,e.linkProcesso??""]:[e.protocolo,e.tipo,e.numeroSei,t,e.unidade,e.usuario,e.data,e.linkProcesso??"",e.linkDocumento??e.linkAnexo??""]}function xe(e,o){return H(e).split("").filter(r=>r.charCodeAt(0)>=32&&!'<>:"/\\|?*'.includes(r)).join("").trim().slice(0,120)||o}function pt(e){let o=t=>{let r=/^[=+\-@\t\r]/.test(t)?`'${t}`:t;return/[;"\n\r]/.test(r)?`"${r.replace(/"/g,'""')}"`:r};return`\uFEFF${e.map(t=>t.map(o).join(";")).join(`\r
`)}`}function F(e){return H(e.textContent??"")}function on(e){return e.classList.contains("spro-filtro")||e.classList.contains("notCopy")||e.hasAttribute("hidden")?!1:e.style?.display!=="none"}function Be(e){let o=[...e.querySelectorAll("tr")].filter(on),t=o.find(s=>s.children.length>0&&[...s.children].every(l=>l.tagName==="TH")),r=t?[...t.children].map(F):[],a=o.filter(s=>s!==t&&[...s.children].some(l=>l.tagName==="TD")).map(s=>[...s.children].map(F)),n=Math.max(r.length,...a.map(s=>s.length),0),i=[];for(let s=0;s<n;s++)a.some(l=>(l[s]??"")!=="")&&i.push(s);return a=a.map(s=>i.map(l=>s[l]??"")),{titulos:i.map(s=>r[s]??""),linhas:a}}function ve(e){return pt([e.titulos,...e.linhas])}function tn(e){return[e.titulos,...e.linhas].map(o=>o.join("	")).join(`\r
`)}var rn="border: 1px solid #b0b0b0; padding: 4px 8px; vertical-align: top; text-align: left;";function nn(e,o,t=""){let r=e.createElement("table");if(r.setAttribute("style","border-collapse: collapse; font-family: Arial, Helvetica, sans-serif; font-size: 10pt;"),t){let n=e.createElement("caption");n.setAttribute("style","text-align: left; font-weight: bold; padding: 0 0 4px 0;"),n.textContent=t,r.append(n)}let a=(n,i)=>{let s=e.createElement("tr");for(let l of n){let u=e.createElement(i);u.setAttribute("style",`${rn} font-weight: ${i==="th"?"bold":"normal"};`),u.textContent=l,s.append(u)}return s};o.titulos.some(Boolean)&&r.append(a(o.titulos,"th"));for(let n of o.linhas)r.append(a(n,"td"));return r.outerHTML}async function Ee(e,o,t,r,a=""){let n=tn(o);if(t.write&&r)try{return await t.write([new r({"text/html":new Blob([nn(e,o,a)],{type:"text/html"}),"text/plain":new Blob([n],{type:"text/plain"})})]),"rico"}catch{}return await t.writeText(n),"texto"}function dt(e,o,t="tabela"){let r=pe(e.querySelector(".infraBarraLocalizacao")?.textContent??"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),a=i=>String(i).padStart(2,"0"),n=`${o.getFullYear()}${a(o.getMonth()+1)}${a(o.getDate())}_${a(o.getHours())}${a(o.getMinutes())}${a(o.getSeconds())}`;return`${r||t}_SEIPro_${n}.csv`}var an=2e3,ft="infraDocBaixado";function mt(e){let o=lt(e);return{titulos:ct(o),linhas:he(e).map(t=>ut(t,o))}}function sn(e,o,t,r){r();let a=re(),n=h("iframe",{class:"spro-vis-quadro",src:t.href,title:t.titulo}),i=null,s=[];t.anexo||s.push(h("button",{type:"button",class:"spro-botao",onclick:()=>n.contentWindow?.print()},I("imprimir",14)," Imprimir")),s.push(h("button",{type:"button",class:"spro-botao",onclick:()=>{if(t.anexo){let u=h("a",{href:t.href,download:t.nomeArquivo});e.body.append(u),u.click(),u.remove();return}let l=n.contentDocument?.documentElement?.outerHTML;l&&Z(`${t.nomeArquivo}.html`,`\uFEFF<!DOCTYPE html>${l}`,"text/html;charset=utf-8")}},I("baixar",14)," Baixar"),h("button",{type:"button",class:"spro-botao",onclick:()=>o.open(t.href,"_blank","noopener")},I("novaAba",14)," Abrir em nova aba")),i=a({titulo:t.titulo||"Visualiza\xE7\xE3o r\xE1pida",icone:"olho",largura:960,conteudo:h("div",{class:"spro-vis"},n,h("div",{class:"spro-dialogo-rodape"},...s))})}function Ve(e,o,t){let r=0;for(let a of he(e)){let n=[[a.elDocumento,a.linkDocumento,!1],[a.elAnexo,a.linkAnexo,!0]];for(let[i,s,l]of n){if(!i||!s||i.nextElementSibling?.classList.contains("quickview"))continue;let u=[a.numeroSei,a.protocolo].filter(Boolean).join(" - "),m=h("a",{class:"quickview",role:"button",tabindex:"0",title:"Visualiza\xE7\xE3o r\xE1pida","aria-label":"Visualiza\xE7\xE3o r\xE1pida",onclick:p=>{p.preventDefault(),ln(a.tr),sn(e,o,{titulo:u,href:s,anexo:l,nomeArquivo:xe(u,"documento")},t)},onkeydown:p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),p.currentTarget.click())}},I("olho",14));i.after(m),r+=1}}return r}function ln(e){for(let o of e.closest("table")?.querySelectorAll("tr.infraTrAcessada")??[])o.classList.remove("infraTrAcessada");e.classList.add("infraTrAcessada")}function gt(e){return e.filter(o=>!o.tr.classList.contains(ft)&&(o.linkDocumento||o.linkAnexo))}function cn(e){return/<title[^>]*>([\s\S]*?)<\/title>/i.exec(e)?.[1]??""}async function un(e,o){let t={baixados:0,falhas:0,parou:!1},r=!0;for(let a of gt(e)){r||await o.esperar(an),r=!1,o.estado(a,"baixando");try{if(a.linkDocumento){let n=await o.obterHtml(a.linkDocumento);o.salvarHtml(xe(cn(n)||a.numeroSei,`documento_${a.numeroSei||t.baixados+1}`),n)}else a.linkAnexo&&o.salvarAnexo(a.linkAnexo,xe(a.elAnexo?.textContent??"",`anexo_${a.numeroSei||t.baixados+1}`));a.tr.classList.add(ft,"infraTrAcessada"),o.estado(a,"baixado"),t.baixados+=1}catch(n){if(o.estado(a,"erro"),t.falhas+=1,o.pararSe?.(n)){t.parou=!0;break}}}return t}function Fe(e,o,t=1500){let r=e.querySelector(".text"),a=r?.textContent??"";r&&(r.textContent=o),setTimeout(()=>{r&&(r.textContent=a)},t)}function pn(e){let{doc:o,win:t}=e,r=o.querySelector("#conteudo .pesquisaBarra"),a=o.querySelector("#conteudo table.pesquisaResultado, #conteudo table.resultado");if(!r&&!a||o.querySelector(".spro-pesquisa-ferramentas"))return;let n=(s,l,u)=>h("button",{type:"button",class:"spro-tabela-botao",onclick:m=>void u(m.currentTarget)},I(l,12),h("span",{class:"text"},s)),i=h("div",{class:"spro-pesquisa-ferramentas"},n("Baixar Lista","baixar",s=>{Z(`Pesquisa_SEIPro_${mn(new Date)}.csv`,ve(mt(o)),"text/csv;charset=utf-8"),Fe(s,"Lista baixada...")}),n("Copiar","copiar",async s=>{await Ee(o,mt(o),navigator.clipboard,typeof ClipboardItem>"u"?void 0:ClipboardItem),Fe(s,"Copiado...")}),n("Baixar Documentos","baixar",async s=>{let l=he(o),u=gt(l);if(!u.length||(e.usarBase(),!await zo(re())(`Baixar ${u.length} documento(s) desta p\xE1gina de resultados? O SEI Pro abre um por vez, com 2 segundos entre eles, como se voc\xEA os abrisse um a um.`,"Baixar")))return;let f=V(t.location.href),v=await un(l,{obterHtml:async g=>(await f.obter(g)).html,salvarHtml:(g,E)=>Z(`${g}.html`,`\uFEFF${E}`,"text/html;charset=utf-8"),salvarAnexo:(g,E)=>{let x=h("a",{href:g,download:E});o.body.append(x),x.click(),x.remove()},esperar:g=>new Promise(E=>setTimeout(E,g)),estado:(g,E)=>dn(o,g,E),pararSe:g=>g?.codigo==="SEI_SESSAO_EXPIRADA"});Fe(s,v.falhas?`Baixados ${v.baixados}, ${v.falhas} com erro`:`Baixados ${v.baixados}`,4e3)}));r?r.append(i):a?.before(i)}function dn(e,o,t){let r=o.elDocumento??o.elAnexo;if(!r)return;let a=r.parentElement?.querySelector(".downloadview");a||(a=e.createElement("a"),a.className="downloadview",r.parentElement?.append(a)),a.setAttribute("data-estado",t),a.title=t==="baixando"?"Baixando documento...":t==="baixado"?"Documento baixado":"Erro ao baixar documento",a.textContent=t==="baixando"?" \u23F3":t==="baixado"?" \u2713":" \u26A0"}function mn(e){let o=t=>String(t).padStart(2,"0");return`${e.getFullYear()}${o(e.getMonth()+1)}${o(e.getDate())}_${o(e.getHours())}${o(e.getMinutes())}${o(e.getSeconds())}`}function fn(e,o){let t=e.querySelector("#conteudo table.resultado");!t||e.querySelector("#conteudo table.pesquisaResultado")||o.name!==""||o.scrollTo({top:t.getBoundingClientRect().top+o.scrollY-50})}function bt(e){let{doc:o,win:t}=e;o.querySelector("#frmPesquisaProtocolo, #seiSearch")&&o.querySelector("#conteudo table.pesquisaResultado, #conteudo table.resultado")&&(pn(e),Ve(o,t,e.usarBase),fn(o,t))}var je="table.pesquisaResultado",gn="table.resultado",ht=120;function bn(e){return e?ae(e):null}function hn(e){return e.querySelector(je)?"div.pesquisaPaginas":"div.paginas"}async function xn(e,o,t,r){if(!nt(e))return!1;let a=ze(e);if(a===null)return!1;let n=e.querySelector(je)?je:gn,i=hn(e),s=e.querySelector(i),l=e.createElement("label");l.className="loadRemovePag",l.textContent="Carregando...",s?.append(l);try{let u=await o({hdnInicio:String(a)}),m=[...u.querySelectorAll(n)].map(ae);if(!m.length)return!1;let p=[...e.querySelectorAll(n)].pop();for(let v of m)p?.after(v),p=v;let f=bn(u.querySelector(i));return f&&s&&s.replaceWith(f),Ve(e,r,t),!0}finally{l.remove()}}function xt(e){let{doc:o,win:t,config:r}=e;if(!r.rolagemInfinita||r.consultasBloqueadas||!o.querySelector("#frmPesquisaProtocolo, #seiSearch")||K(t))return;let a=o.querySelector("#seiSearch")?"#seiSearch":"#frmPesquisaProtocolo",n=Ue(o,t,a),i=new Set,s=!1,l=async u=>{let m=u.target,p=m===o?o.documentElement:m;if(!(m===o?t.scrollY+t.innerHeight>=o.documentElement.scrollHeight-ht:p.scrollTop+p.clientHeight>=p.scrollHeight-ht)||s)return;let v=ze(o);if(!(v===null||i.has(v))){i.add(v),s=!0;try{await xn(o,n,e.usarBase,t)}catch(g){i.delete(v),console.warn("[SEI Pro] rolagem infinita:",g)}finally{s=!1}}};return o.addEventListener("scroll",l,!0),()=>o.removeEventListener("scroll",l,!0)}function ie(e){return H(pe(e)).toLowerCase()}var vn=/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/;function ye(e){let o=vn.exec(e);if(!o)return Number.NaN;let[,t,r,a,n="00",i="00",s="00"]=o;return+`${a}${r}${t}${n}${i}${s}`}function We(e){let o=Ce(e).trim().replace(/%$/,"").trim();return/^-?\d{1,3}(\.\d{3})*(,\d+)?$|^-?\d+(,\d+)?$/.test(o)?Number(o.replace(/\./g,"").replace(",",".")):Number.NaN}function Je(e,o){let t=o.map(r=>r.trim()).filter(Boolean);return/\bdata\b/i.test(ie(e))&&t.some(r=>!Number.isNaN(ye(r)))?"data":t.length===0?"texto":t.every(r=>!Number.isNaN(ye(r)))?"data":t.every(r=>!Number.isNaN(We(r)))?"numero":"texto"}var En=new Intl.Collator("pt-BR",{numeric:!0,sensitivity:"base"});function yn(e,o,t,r){let a=r==="asc"?1:-1;if(t==="texto"){let u=e.trim(),m=o.trim();return!u||!m?u===m?0:u?-1:1:a*En.compare(u,m)}let n=t==="data"?ye(e):We(e),i=t==="data"?ye(o):We(o),s=Number.isNaN(n),l=Number.isNaN(i);return s||l?s===l?0:s?1:-1:a*(n-i)}function vt(e,o,t,r){return e.map((a,n)=>n).sort((a,n)=>yn(e[a]?.[o]??"",e[n]?.[o]??"",t,r)||a-n)}function Et(e){return e===null?"asc":e==="asc"?"desc":null}function yt(e,o){return o.every((t,r)=>{let a=ie(t);return a===""||ie(e[r]??"").includes(a)})}function At(e,o){return e.replace(/\d+/,String(o))}var Ge="spro-tabelas-estado";function St(e,o){try{let r=JSON.parse(e.getItem(Ge)??"{}")[o];if(!r||typeof r!="object")return null;let a=r.sentido==="asc"||r.sentido==="desc"?r.sentido:null,n=typeof r.coluna=="number"&&Number.isInteger(r.coluna)&&r.coluna>=0&&a?r.coluna:null,i=Array.isArray(r.filtros)?r.filtros.map(s=>typeof s=="string"?s:""):[];return{coluna:n,sentido:n===null?null:a,filtros:i}}catch{return null}}function wt(e,o,t){let r={};try{let n=JSON.parse(e.getItem(Ge)??"{}");n&&typeof n=="object"&&!Array.isArray(n)&&(r=n)}catch{r={}}t.coluna===null&&t.filtros.every(n=>!n)?delete r[o]:r[o]=t,e.setItem(Ge,JSON.stringify(r))}function Lt(e,o){return e<=o?[e,o]:[o,e]}function An(e){let o=null,t=()=>[...e.querySelectorAll('input[type="checkbox"]')].filter(a=>!a.disabled&&!a.closest("[hidden], tr[style*='display: none'], tr[style*='display:none']")),r=a=>{let n=a.target;if(!(!n||n.tagName!=="INPUT"||n.type!=="checkbox")){if(a.shiftKey&&o&&o!==n){let i=t(),s=i.indexOf(o),l=i.indexOf(n);if(s!==-1&&l!==-1){let[u,m]=Lt(s,l),p=n.checked;for(let f of i.slice(u,m+1))f!==n&&f.checked!==p&&f.click()}}o=n}};return e.addEventListener("click",r),()=>e.removeEventListener("click",r)}function Mt({doc:e}){if(!e.querySelector("#frmPesquisaProtocolo, #seiSearch"))return An(e)}var Sn="#divInfraAreaTabela table.infraTable, #frmEstatisticas table.infraTable",wn=".tabelaControle, #tblTipoProcedimento";function Ln(e){let o=[...e.querySelectorAll("tr")].filter(s=>s.closest("table")===e),t=o.find(s=>s.children.length>0&&[...s.children].every(l=>l.tagName==="TH"));if(!t)return null;let r=o.filter(s=>s!==t&&!s.classList.contains("spro-filtro")&&[...s.children].some(l=>l.tagName==="TD"));if(r.length<2)return null;let a=t.children.length;if(!r.every(s=>s.children.length===a&&[...s.children].every(l=>!l.hasAttribute("colspan")&&!l.hasAttribute("rowspan")))||[...t.children].some(s=>s.hasAttribute("colspan")))return null;let i=r[0].parentElement;return r.some(s=>s.parentElement!==i)?null:{cabecalho:t,titulos:[...t.children],corpo:r,pai:i}}function Mn(e,o,t){return!!e.querySelector("#lnkInfraCheck, input[type=checkbox]")||o.every(r=>!!r.children[t]?.querySelector("input[type=checkbox]")&&F(r.children[t])==="")}function Cn(e,o,t,r){return`${/[?&]acao=([^&]+)/.exec(o.location.search)?.[1]??o.location.pathname}#${t.id||`t${r}`}`}function Dn(e,o,t,r,a){let n=Ln(t);if(!n)return()=>{};t.setAttribute("data-spro-tabela","1");let i=Cn(e,o,t,r),s=n.corpo.map(c=>[...c.children].map(F)),l=[...n.corpo],u=n.titulos.map((c,b)=>!Mn(c,n.corpo,b)),m=n.titulos.map((c,b)=>Je(F(c),s.map(d=>d[b]??""))),p=n.titulos.map(()=>""),f=null,v=null,g=t.querySelector("caption"),E=g?.textContent??"",x=e.createElement("tr");x.className="spro-filtro",x.hidden=!0;let S=[];n.titulos.forEach((c,b)=>{let d=e.createElement("td");if(u[b]){let y=e.createElement("input");y.type="text",y.setAttribute("aria-label",`Filtrar ${F(c)}`),y.addEventListener("input",()=>{p[b]=y.value,C(),w()}),d.append(y),S[b]=y}x.append(d)}),n.cabecalho.after(x);let w=()=>wt(a,i,{coluna:f,sentido:v,filtros:[...p]}),C=()=>{let c=l.map((M,L)=>L);f!==null&&v&&(c=vt(s,f,m[f],v));let b=0,d=0;for(let M of c){let L=l[M];n.pai.append(L);let A=yt(s[M],p);L.hidden=!A;for(let O of L.querySelectorAll("input[type=checkbox]"))O.disabled=!A||O.hasAttribute("data-spro-desligada");A&&(b+=1,(L.classList.contains("infraTrClara")||L.classList.contains("infraTrEscura"))&&(L.classList.toggle("infraTrClara",d%2===0),L.classList.toggle("infraTrEscura",d%2===1)),d+=1)}n.cabecalho.after(x);let y=p.some(M=>ie(M)!=="");g&&(g.textContent=y?At(E,b):E),n.titulos.forEach((M,L)=>{M.classList.toggle("spro-ord-asc",f===L&&v==="asc"),M.classList.toggle("spro-ord-desc",f===L&&v==="desc"),f===L&&v?M.setAttribute("aria-sort",v==="asc"?"ascending":"descending"):M.removeAttribute("aria-sort")})},D=c=>{let b=c.target,d=b.closest("th");if(!d||d.parentElement!==n.cabecalho)return;let y=n.titulos.indexOf(d);if(y<0||!u[y]||b.closest("a, button, input, select"))return;v=Et(f===y?v:null),f=v?y:null,C(),w()};n.cabecalho.addEventListener("click",D);let P=()=>{for(let d=l.length-1;d>=0;d--)t.contains(l[d])||(l.splice(d,1),s.splice(d,1));let c=new Set(l),b=[...t.querySelectorAll("tr")].filter(d=>d.closest("table")===t&&!c.has(d)&&d!==n.cabecalho&&!d.classList.contains("spro-filtro")&&[...d.children].some(y=>y.tagName==="TD"));for(let d of b)l.push(d),s.push([...d.children].map(F));m=n.titulos.map((d,y)=>Je(F(d),s.map(M=>M[y]??""))),E=g?.textContent??"",C()};t.addEventListener("spro-linhas-acrescentadas",P),n.titulos.forEach((c,b)=>{u[b]&&(c.classList.add("spro-ordenavel"),c.setAttribute("title","Clique para ordenar"))});let T=e.createElement("div");T.className="spro-tabela-barra";let _=(c,b)=>{let d=e.createElement("button");return d.type="button",d.className="spro-tabela-botao",d.textContent=c,d.addEventListener("click",()=>void b(d)),d},$=(c,b,d)=>{c.textContent=d,setTimeout(()=>{c.textContent=b},1500)},j=_("Pesquisar",c=>{let b=x.hidden;if(x.hidden=!b,c.classList.toggle("spro-ativo",b),b)S.find(Boolean)?.focus();else{p.fill("");for(let d of S)d&&(d.value="");C(),w()}});T.append(_("Baixar",c=>{Z(dt(e,new Date),ve(Be(t)),"text/csv;charset=utf-8"),$(c,"Baixar","Baixado...")}),_("Copiar",async c=>{await Ee(e,Be(t),navigator.clipboard,typeof ClipboardItem>"u"?void 0:ClipboardItem,F(g??e.createElement("i"))),$(c,"Copiar","Copiado...")}),j),t.before(T);let N=St(a,i);return N&&(N.coluna!==null&&N.coluna<n.titulos.length&&u[N.coluna]&&(f=N.coluna,v=N.sentido),N.filtros.forEach((c,b)=>{b<p.length&&S[b]&&c&&(p[b]=c,S[b].value=c)}),p.some(Boolean)&&(x.hidden=!1,j.classList.add("spro-ativo"))),C(),()=>{n.cabecalho.removeEventListener("click",D),t.removeEventListener("spro-linhas-acrescentadas",P),x.remove(),T.remove();for(let c of l)c.hidden=!1,n.pai.append(c)}}function Ct({doc:e,win:o,config:t}){if(!t.ordenarTabelas||e.querySelector("#frmPesquisaProtocolo, #seiSearch"))return;let a=[...e.querySelectorAll(Sn)].filter(n=>!n.matches(wn)).map((n,i)=>Dn(e,o,n,i,o.localStorage));return()=>{for(let n of a)n()}}var Xe=chrome.runtime.getManifest();oo(document,window,{lerDataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues,estilo:Ye,estiloBase:Ke,versao:Xe.version,nomeDaExtensao:Xe.short_name??Xe.name},[Go,$o,Ct,Mt,bt,xt,it,qo,Po,e=>Yo(e),e=>et(e)]).catch(e=>console.warn("[SEI Pro] telas do SEI:",e));})();
