/* GERADO por telas-sei/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var xo=`/*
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
`;var ho=`/* Itens do SEI Pro no menu (menu.ts): mesma margem dos itens nativos, e o \xEDcone n\xE3o encolhe quando o texto quebra. */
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
`;function Ee(o){let e=o.head?.querySelector(":scope > meta");return!!e&&e.getAttribute("name")==="seipro-modulo"}function vo(o,e){return Ee(o)?e.SEIPRO_MODULO===void 0:!1}function j(o,e){let r=o;if(typeof o=="string"){if(!o.trim())return;try{r=JSON.parse(o)}catch{return}}return!Array.isArray(r)||r.length===0?void 0:r.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===e)?.value}function k(o,e){let r=j(o,e);return!(r===!1||r===0||r==="")}function z(o,e){let r=j(o,e);return r===!0||r===1||r==="1"}var we=[".sp.gov.br",".antt.gov.br"];function Ae(o,e){return z(o,"disablequery")?!0:we.some(r=>e.includes(r))?k(o,"disablequery"):!1}function to(o,e){let r=j(o,e);return typeof r=="string"?r.trim():""}function yo(o,e){let r=k(o,"newdocsigilo")?to(o,"newdocsigilo"):"",[t="",n=""]=r.includes("|")?r.split("|"):[];return{ordenarTabelas:k(o,"ordernartabela"),rolagemInfinita:z(o,"rolageminfinita"),removerPaginacao:z(o,"removepaginacao"),caixasInteligentes:z(o,"substituiselecao"),trocaUnidade:z(o,"trocaunidade"),coresMarcadores:k(o,"coresmarcadores"),ordenarMenu:k(o,"ordenarmenu"),menuHistorico:k(o,"historicoproc"),menuPdf:k(o,"ferramentaspdf"),menuLote:k(o,"proclote"),consultasBloqueadas:Ae(o,e),novoProcesso:{ligado:k(o,"newdocdefault"),publico:k(o,"newdocnivel"),observacoes:to(o,"newdocobs"),especificacao:to(o,"newdocespec"),sigilo:t&&n?{hipotese:t,nivel:n}:null,unidadeInteressada:k(o,"newproc_selfunidade")}}}var G="data-seipro-telas-sei";function Eo(o,e,r="estilo"){if(!e.trim()||o.querySelector(`style[${G}="${r}"]`)||!o.head)return;let t=o.createElement("style");t.setAttribute(G,r),t.textContent=e,o.head.append(t)}async function wo(o,e,r,t){if(vo(o,e))return;let n=o.documentElement;if(!n||n.hasAttribute(G))return;n.setAttribute(G,"1");let a;try{a=await r.lerDataValues()}catch{a=void 0}let s=yo(a,e.location.host);Eo(o,r.estilo);for(let i of t)try{i({doc:o,win:e,config:s,deps:r,usarBase:()=>Eo(o,r.estiloBase,"base")})}catch(c){console.warn("[SEI Pro] telas do SEI:",c)}}var Ao={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var Mo=null;function So(o){return Mo?Mo(o):new DOMParser().parseFromString(o,"text/html")}function Lo(o){return(o?.textContent??"").replace(/\s+/g," ").trim()}var Se={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function Le(o,e){let r=o[e],t="";for(e+=1;e<o.length;){let n=o[e];if(n==="\\"){let a=o[e+1];if(a==="u"&&/^[0-9a-fA-F]{4}$/.test(o.slice(e+2,e+6))){t+=String.fromCharCode(parseInt(o.slice(e+2,e+6),16)),e+=6;continue}t+=Se[a]??a,e+=2;continue}if(n===r)return[t,e+1];t+=n,e+=1}return[t,e]}function Ce(o,e){let r=[],t=e;for(;t<o.length;){let n=o[t];if(n===")")return[r,t+1];if(n===","||/\s/.test(n)){t+=1;continue}if(n==='"'||n==="'"){let[i,c]=Le(o,t);r.push(i),t=c;continue}let a=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(o.slice(t,t+32));if(a){let i=a[1];r.push(i==="null"?null:i==="true"?!0:i==="false"?!1:Number(i)),t+=i.length;continue}let s=0;for(;t<o.length;){let i=o[t];if(i==="(")s+=1;else if(i===")"){if(s===0)break;s-=1}else if(i===","&&s===0)break;t+=1}r.push(null)}return[r,t]}function Co(o,e){let r=[],t=new RegExp(`\\b${e}\\(`,"g");for(let n of o.matchAll(t)){let[a]=Ce(o,n.index+n[0].length);r.push(a)}return r}var qe=[["preto","#000000"],["branco","#fbfbfe"],["cinza","#c0c0c0"],["vermelho","#ed1c24"],["amarelo","#fff201"],["verde","#0aff00"],["azul","#4285f4"],["rosa","#ff1cae"],["roxo","#68329b"],["ciano","#09ffff"]],ke=["branco","amarelo"],qo=/#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z])/i;function De(o){let e=o.split(/[?#]/)[0]??"";return e.slice(e.lastIndexOf("/")+1).toLowerCase()}function V(o){return qo.exec(o)?.[0]??null}function ko(o){return o.replace(new RegExp(qo.source,"gi"),"").replace(/\s+/g," ").trim()}function no(o,e){let r=De(o);if(!r)return null;let t=null;for(let[n,a]of qe)r.includes(n)&&(t=a);return t=V(e)??t,t?{cor:t,sombra:ke.some(n=>r.includes(n))}:null}var Do="data-spro-cor";function Io(o,e,r){(o.getAttribute(Do)!==e||o.getAttribute("data-color")!=="true")&&(o.style.color=e,o.setAttribute("data-color","true"),o.setAttribute(Do,e)),r?o.setAttribute("data-shadow","true"):o.hasAttribute("data-shadow")&&o.removeAttribute("data-shadow")}function Te(o,e){let r=o.getAttribute("onmouseover");if(r){let t=Co(r,"infraTooltipMostrar")[0]?.[1];return typeof t=="string"?t:""}return e.getAttribute("title")??o.getAttribute("title")??""}function X(o,e){let r=o.querySelector("img");if(!r)return!1;let t=no(r.getAttribute("src")??"",e??Te(o,r));return t?(Io(o,t.cor,t.sombra),!0):!1}function Pe(o){for(let e of o.querySelectorAll('#frmMarcadorLista td:nth-child(2) a[href="#"]')){let r=e.closest("td")?.nextElementSibling?.textContent??"";X(e,r)}}function To(o,e){for(let r of o.querySelectorAll(`${e} a.dd-option, ${e} a.dd-selected`)){let t=r.querySelector(".dd-option-text, .dd-selected-text")?.textContent??"";X(r,t)}}function Ie(o){for(let e of o.querySelectorAll('#frmProcedimentoControlar #tblMarcadores img[src*="marcador_"]')){let r=e.closest("td"),t=r?.nextElementSibling?.textContent?.trim()??"",n=no(e.getAttribute("src")??"",t);if(!n)continue;let a=e.parentElement?.classList.contains("tagUserColorPro")?e.parentElement:null;if(!a){a=o.createElement("span"),a.className="tagUserColorPro",e.before(a),a.append(e),t&&!e.getAttribute("title")&&e.setAttribute("title",t);let s=r?.nextElementSibling;s&&V(t)&&(s.textContent=ko(t))}Io(a,n.cor,n.sombra)}}function Po(o){if(!!!o.querySelector("#divArvore"))for(let r of o.querySelectorAll('a[href*="andamento_marcador_gerenciar"]'))X(r);Pe(o),To(o,"#selStaIcone"),To(o,"#selMarcador"),Ie(o);for(let r of o.querySelectorAll("#btnLiberarMarcador"))X(r)}function Oe(o,e){let r=V(o);return r?o.replace(r,e):`${o} ${e}`.trim()}function He(o){let e=o.querySelector("#frmMarcadorCadastro #txtNome");if(!e||o.getElementById("sproCorMarcador"))return null;let r=V(e.value),t=o.createElement("label");t.id="lblUserColor",t.className="infraLabelOpcional",t.setAttribute("for","sproCorMarcador"),t.style.display="block",t.textContent="Cor Personalizada:";let n=o.createElement("input");n.type="color",n.id="sproCorMarcador",r&&r.length===7&&(n.value=r.toLowerCase()),n.addEventListener("input",()=>{e.value=Oe(e.value,n.value)});let a=o.createElement("div");return a.style.cssText="position:absolute;top:0;left:63%",a.append(t,n),e.after(a),n}function Oo({doc:o,config:e}){if(!e.coresMarcadores)return()=>{};He(o),Po(o);let r=!1,t=new MutationObserver(()=>{r||(r=!0,setTimeout(()=>{r=!1,Po(o)},150))});return o.querySelector("#frmMarcadorCadastro, #frmGerenciarMarcador")&&t.observe(o.body,{childList:!0,subtree:!0}),()=>t.disconnect()}var ao="optionsPro",Ho="orderMenuSEI";function io(o){return(o??"").replace(/\s+/g," ").trim()}function No(o){try{let r=JSON.parse(o.getItem(ao)??"{}")?.[Ho];if(!Array.isArray(r))return[];let t=new Set;for(let n of r){let a=typeof n=="string"?io(n):"";a&&t.add(a)}return[...t]}catch{return[]}}function Ro(o,e){let r={};try{let t=JSON.parse(o.getItem(ao)??"{}");t&&typeof t=="object"&&!Array.isArray(t)&&(r=t)}catch{r={}}r[Ho]=[...e],o.setItem(ao,JSON.stringify(r))}function _o(o,e){let r=new Set(o),t=e.filter(a=>r.has(a)),n=new Set(t);return[...t,...o.filter(a=>!n.has(a))]}var zo="http://www.w3.org/2000/svg",Ne={link:{caminho:"M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z",viewBox:"0 0 24 24"},historico:{caminho:"M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3",viewBox:"0 0 24 24"},pdf:{caminho:"M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z",viewBox:"0 0 24 24"},lote:{caminho:"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z",viewBox:"-1 -1 26 26"}};function Re(o,e){let r=[{id:"pesquisaLinkPermanentePro",rotulo:"Pesquisar Link Permanente",icone:"link"}];return o.menuHistorico&&r.push({id:"historicoProcessosPro",rotulo:"Hist\xF3rico de Processos Visitados",icone:"historico"}),o.menuPdf&&e&&r.push({id:"ferramentasPdfPro",rotulo:"Ferramentas de PDF",icone:"pdf",href:e}),o.menuLote&&r.push({id:"processosLotePro",rotulo:"Processos em Lote",icone:"lote"}),r}function _e(o){let e=o.querySelector("#divInfraSidebarMenu ul#infraMenu");if(e)return{lista:e,novo:!0};let r=o.querySelector("#divInfraAreaTelaE #main-menu");return r?{lista:r,novo:!1}:null}function ze(o,e){let{caminho:r,viewBox:t}=Ne[e],n=o.createElementNS(zo,"svg");n.setAttribute("class","iconMenuPro"),n.setAttribute("width","24"),n.setAttribute("height","24"),n.setAttribute("viewBox",t),n.setAttribute("aria-hidden","true");let a=o.createElementNS(zo,"path");return a.setAttribute("fill","currentColor"),a.setAttribute("d",r),n.append(a),n}function Be(o,e,r){if(e.lista.querySelector("#pesquisaLinkPermanentePro"))return!1;for(let t of r){let n=o.createElement("a");n.id=t.id,n.className="newLinksMenuPro",t.href&&(n.setAttribute("href",t.href),n.setAttribute("target","_blank"),n.setAttribute("rel","noopener")),e.novo&&n.append(ze(o,t.icone));let a=o.createElement("span");a.textContent=t.rotulo,n.append(a);let s=o.createElement("li");s.append(n),e.lista.append(s)}return!0}function W(o){return io(o.querySelector("a")?.textContent)}function $e(o,e){let r=[...o.children].filter(a=>a.tagName==="LI"),t=new Map;for(let a of r){let s=W(a);s&&!t.has(s)&&t.set(s,a)}let n=_o([...t.keys()],e);for(let a of n)o.append(t.get(a));for(let a of r)W(a)||o.append(a)}function Ue(o,e,r){let t=null,n=()=>[...e.children].filter(d=>d.tagName==="LI"),a=d=>{let l=d.target;for(;l&&l.parentElement!==e;)l=l.parentElement;return l&&l.tagName==="LI"?l:null},s=d=>{let l=a(d);l&&(t=l,l.classList.add("spro-menu-arrastando"),d.dataTransfer?.setData("text/plain",W(l)),d.dataTransfer&&(d.dataTransfer.effectAllowed="move"))},i=d=>{if(!t)return;let l=a(d);if(!l||l===t)return;d.preventDefault();let f=l.getBoundingClientRect();d.clientY>f.top+f.height/2?l.after(t):l.before(t)},c=d=>{t&&(d.preventDefault(),t.classList.remove("spro-menu-arrastando"),t=null,Ro(r,n().map(W).filter(Boolean)))},u=()=>{t?.classList.remove("spro-menu-arrastando"),t=null};for(let d of n())d.setAttribute("draggable","true");return e.addEventListener("dragstart",s),e.addEventListener("dragover",i),e.addEventListener("drop",c),e.addEventListener("dragend",u),()=>{e.removeEventListener("dragstart",s),e.removeEventListener("dragover",i),e.removeEventListener("drop",c),e.removeEventListener("dragend",u);for(let d of n())d.removeAttribute("draggable")}}function Ve(o,e,r){let t=o.querySelector('#divInfraBarraSistemaE img[src*="sei_logo"], #divInfraBarraSistemaPadraoE img[src*="sei_logo"]');if(!t||t.classList.contains("versionSEIPro")||!e||!r)return!1;let n=t.getAttribute("title")??"";return t.setAttribute("title",`${n} (${e}: Vers\xE3o ${r})`.trim()),t.classList.add("versionSEIPro"),!0}function Fe(){try{return chrome.runtime.getURL("html/ferramentas-pdf.html")}catch{return null}}function Bo({doc:o,config:e,deps:r}){Ve(o,r.nomeDaExtensao,r.versao);let t=_e(o);t&&(Be(o,t,Re(e,Fe())),e.ordenarMenu&&($e(t.lista,No(localStorage)),Ue(o,t.lista,localStorage)))}function h(o,e={},...r){let t=document.createElement(o);for(let[n,a]of Object.entries(e))a===void 0||a===!1||(typeof a=="function"?t.addEventListener(n.replace(/^on/,""),a):a===!0?t.setAttribute(n,""):n==="class"?t.className=a:n==="value"&&o==="textarea"?t.value=a:t.setAttribute(n,a));for(let n of r)n!=null&&n!==!1&&t.append(n);return t}var T={fill:"currentColor",stroke:"none"},$o="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",Uo={estrela:[["path",{d:$o}]],estrelaCheia:[["path",{d:$o,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...T}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...T}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...T}],["circle",{cx:"12",cy:"12",r:"1.4",...T}],["circle",{cx:"19",cy:"12",r:"1.4",...T}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...T}],["circle",{cx:"15",cy:"6",r:"1.3",...T}],["circle",{cx:"9",cy:"12",r:"1.3",...T}],["circle",{cx:"15",cy:"12",r:"1.3",...T}],["circle",{cx:"9",cy:"18",r:"1.3",...T}],["circle",{cx:"15",cy:"18",r:"1.3",...T}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},Gr=Object.keys(Uo);function P(o,e=18,r=document){let t="http://www.w3.org/2000/svg",n=r.createElementNS(t,"svg"),a={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[s,i]of Object.entries(a))n.setAttribute(s,i);for(let[s,i]of Uo[o]){let c=r.createElementNS(t,s);for(let[u,d]of Object.entries(i))c.setAttribute(u,d);n.append(c)}return n}var je=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function so(o={}){return({titulo:e,conteudo:r,icone:t,largura:n,aoFechar:a})=>{let s=h("dialog",{class:"spro-dialogo","aria-label":e});n&&(s.style.width=`min(${n}px, calc(100vw - 24px))`);let i=()=>{s.open&&s.close()};return s.append(h("header",{},t?h("span",{class:"spro-dialogo-icone","aria-hidden":"true"},P(t,18)):null,h("h2",{},e),h("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:i},P("fechar",16))),h("div",{class:"spro-dialogo-corpo"},r)),s.addEventListener("close",()=>{s.remove(),o.aoFechar?.(),a?.()}),document.body.append(s),o.aoAbrir?.(),s.showModal(),s.querySelector(je)?.focus({preventScroll:!0}),{fechar:i}}}function Vo(o){return(e,r="Confirmar",t="Cancelar")=>new Promise(n=>{let a=!1,s=null,i=h("div",{},h("p",{},e),h("div",{class:"spro-dialogo-rodape"},h("button",{type:"button",class:"spro-botao",onclick:()=>s?.fechar()},t),h("button",{type:"button",class:"spro-botao perigo",onclick:()=>{a=!0,s?.fechar()}},r)));s=o({titulo:"Confirmar",icone:"alerta",conteudo:i,aoFechar:()=>n(a)})})}function B(o,e,r,t=1e4){let n=URL.createObjectURL(new Blob([e],{type:r})),a=h("a",{href:n,download:o});document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),t).unref?.()}var Ge={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function co(o,e="texto"){let r="";for(let t of o){let n=t.codePointAt(0);if(n<=255){r+=t;continue}let a=Ge[t];if(e==="html"){r+=a===""?"":`&#${n};`;continue}if(a!==void 0){r+=a;continue}let s=t.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");r+=[...s].every(i=>i.codePointAt(0)<=255)?s:""}return r}var Xe=/[A-Za-z0-9\-_.*]/;function Fo(o){let e="";for(let r of o)r===" "?e+="+":Xe.test(r)?e+=r:e+="%"+r.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return e}function jo(o,e={}){return o.map(([r,t])=>{let n=e[r]??"texto";return`${Fo(co(r))}=${Fo(co(t??"",n))}`}).join("&")}function Go(o){let e=r=>encodeURIComponent(co(r)).replace(/%20/g,"+");return o.map(([r,t])=>`${e(r)}=${e(t??"")}`).join("&")}var Xo="application/x-www-form-urlencoded";function lo(o){let e=o instanceof Uint8Array?o:new Uint8Array(o),r=[],t=16384;for(let n=0;n<e.length;n+=t){let a=e.subarray(n,n+t),s=new Array(a.length);for(let i=0;i<a.length;i+=1)s[i]=Ao[a[i]]??a[i];r.push(String.fromCharCode(...s))}return r.join("")}var Wo="application/x-www-form-urlencoded; charset=ISO-8859-1";var A=class extends Error{codigo;detalhe;constructor(e,r,t){super(r),this.name="ErroSei",this.codigo=e,this.detalhe=t}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function J(o){if(o instanceof A)return o;if(o instanceof DOMException&&o.name==="AbortError")return new A("CANCELADO","Opera\xE7\xE3o cancelada.");let e=o instanceof Error?o.message:String(o);return new A("SEI_REDE",`Falha ao falar com o SEI: ${e}`)}function Jo(o,e,r){let t=null;return{url:o,status:e,html:r,get doc(){return t??=So(r)}}}function Yo(o,e={}){if(/\/login\.php/i.test(o.url)||/[?&]acao=(?:infra_)?sair\b/.test(o.url))throw new A("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(o.status>=500)throw new A("SEI_EXCECAO",`O SEI respondeu com erro ${o.status}.`);if(o.html.includes('id="divInfraExcecao"')){let r=o.doc.querySelector("#divInfraExcecao");if(r){let t=Lo(r);throw new A("SEI_EXCECAO",t||"O SEI exibiu uma p\xE1gina de erro.",t)}}if(!e.aceitarValidacao&&o.html.includes("txaInfraValidacao")){let r=o.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(r)throw new A("SEI_VALIDACAO",r,r)}return o}function Ko(o,e={}){let r=new URL(".",o),t=e.fetch??((...p)=>fetch(...p)),n=Math.max(1,e.concorrencia??3),a=0,s=[];async function i(p){a>=n&&await new Promise(x=>s.push(x)),a+=1;try{return await p()}finally{a-=1,s.shift()?.()}}let c=p=>new URL(p.replace(/&amp;/g,"&"),r).href;async function u(p,x,g){return i(async()=>{try{let E=await t(c(p),{credentials:"same-origin",redirect:"follow",...x,signal:g.sinal}),q=lo(await E.arrayBuffer());return Yo(Jo(E.url||c(p),E.status,q),g)}catch(E){throw J(E)}})}async function d(p,x={}){return i(async()=>{try{let g=await t(c(p),{credentials:"same-origin",redirect:"follow",signal:x.sinal}),E=new Uint8Array(await g.arrayBuffer()),q=(g.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();q==="text/html"&&Yo(Jo(g.url||c(p),g.status,lo(E)),x);let S=g.headers?.get("content-disposition")??"",w=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(S)?.[1]??/filename="?([^";]+)"?/i.exec(S)?.[1]??"");return{bytes:E,tipo:q,nome:w}}catch(g){throw J(g)}})}let l=9e5;function f(p,x,g,E){return new Promise((q,S)=>{let w=new XMLHttpRequest;w.open("POST",p,!0),w.withCredentials=!0,w.timeout=l;let H=()=>w.abort();E.sinal?.addEventListener("abort",H,{once:!0});let I=()=>E.sinal?.removeEventListener("abort",H);w.upload.addEventListener("progress",_=>{_.lengthComputable&&E.aoProgredir?.(_.loaded,_.total)}),w.addEventListener("load",()=>{I(),/login\.php/.test(w.responseURL??"")?S(new A("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI acabou durante o envio do arquivo.")):w.status>=200&&w.status<300?q(w.responseText):S(new A("SEI_REDE",`O SEI respondeu ao upload com o c\xF3digo ${w.status}.`))}),w.addEventListener("error",()=>{I(),S(new A("SEI_REDE","N\xE3o foi poss\xEDvel enviar o arquivo ao SEI."))}),w.addEventListener("timeout",()=>{I(),S(new A("SEI_REDE","O envio do arquivo demorou demais e foi interrompido."))}),w.addEventListener("abort",()=>{I(),S(new A("CANCELADO","Envio cancelado."))});let U=new FormData;U.append("filArquivo",x,g),w.send(U)})}async function v(p,x,g,E={}){if(E.sinal?.aborted)throw new A("CANCELADO","Envio cancelado.");try{return await(e.enviarArquivo??f)(c(p),x,g,E)}catch(q){throw J(q)}}return{base:r,absoluta:c,baixar:d,enviarArquivo:v,obter:(p,x={})=>u(p,{method:"GET"},x),enviar:(p,x,g={})=>u(p,g.utf8?{method:"POST",headers:{"Content-Type":Xo},body:Go(x)}:{method:"POST",headers:{"Content-Type":Wo},body:jo(x,g.modos)},g)}}var We=new RegExp("\xA0","g"),Je=new RegExp("[\u0300-\u036F]","g");function po(o){return o.replace(We," ")}function Y(o){return o.normalize("NFD").replace(Je,"")}function R(o){return po(o).replace(/\s+/g," ").trim()}var Zo="\xBA",Ye=new RegExp(`\\s*N${Zo}\\s*$`),Ke=new RegExp(`^(.*?)\\s*N${Zo}\\s*(\\S+)`);function $(o,e){if(!e)return null;try{return new URL(e,o.baseURI||o.location?.href||"http://localhost/").href}catch{return null}}function M(o){return R(o?.textContent??"")}function Ze(o){return M(o).replace(/^[^:]+:\s*/,"")}function Qe(o){let e=[];for(let r of o.querySelectorAll("#conteudo table.pesquisaResultado tr.pesquisaTituloRegistro")){let t=r.querySelector("td.pesquisaTituloEsquerda"),n=[...t?.querySelectorAll("a")??[]],a=n.find(f=>/acao=procedimento_trabalhar/.test(f.getAttribute("href")??"")&&f.classList.contains("protocoloNormal")),s=n.find(f=>/acao=documento_visualizar/.test(f.getAttribute("href")??""))??null,i=n.find(f=>/acao=documento_download_anexo/.test(f.getAttribute("href")??""))??null,c=r.nextElementSibling,d=[...c?.nextElementSibling?.querySelectorAll("td.pesquisaMetatag")??[]],l=f=>d.find(v=>M(v).startsWith(f));e.push({tr:r,protocolo:M(a),tipo:M(t?.querySelector("span")).replace(Ye,""),numeroSei:M(r.querySelector("td.pesquisaTituloDireita a"))||M(r.querySelector("td.pesquisaTituloDireita")),trecho:M(c?.querySelector("td.pesquisaSnippet")).replace(/\s*\.\.\.\s*$/,""),unidade:M(l("Unidade")?.querySelector("a")),usuario:M(l("Usu")?.querySelector("a")),data:Ze(l("Inclus")??l("Data")),linkProcesso:$(o,a?.getAttribute("href")),linkDocumento:$(o,s?.getAttribute("href")),linkAnexo:$(o,i?.getAttribute("href")),elDocumento:s,elAnexo:i})}return e}function or(o){let e=[];for(let r of o.querySelectorAll("#conteudo table.resultado")){let t=[...r.querySelectorAll("tr")].filter(p=>p.closest("table")===r),n=t[0];if(!n)continue;let a=[...n.querySelectorAll("a")],s=a.find(p=>p.classList.contains("arvore"))??a[0],i=a.find(p=>/acao=documento_visualizar/.test(p.getAttribute("href")??""))??null,c=a.find(p=>/acao=documento_download_anexo/.test(p.getAttribute("href")??""))??null,u=[...n.querySelectorAll("td")],l=[...t[2]?.querySelector("table tr")?.querySelectorAll("td")??[]],f=M(u[0]),v=Ke.exec(f);e.push({tr:n,protocolo:v?.[2]??"",tipo:v?.[1]??f,numeroSei:M(n.querySelector("td.resTituloDireita"))||M(u[1]),trecho:M(t[1]?.querySelector("td")),unidade:M(l[0]?.querySelector("a")),usuario:M(l[1]?.querySelector("a")),data:M(l[2]).replace(/^Data:\s*/,""),linkProcesso:$(o,s?.getAttribute("href")),linkDocumento:$(o,i?.getAttribute("href")),linkAnexo:$(o,c?.getAttribute("href")),elDocumento:i,elAnexo:c})}return e}function K(o){return o.querySelector("#conteudo table.pesquisaResultado")?Qe(o):or(o)}function Qo(o){return o.querySelector('input[name="rdoPesquisarEm"]:checked')?.getAttribute("value")==="P"}function oe(o){return o?["Processo","Tipo","Unidade Geradora","Usu\xE1rio","Data","Link do Processo"]:["Processo","Tipo","N\xFAmero SEI","Descri\xE7\xE3o","Unidade Geradora","Usu\xE1rio","Data","Link do Processo","Link do Documento"]}function ee(o,e){let r=o.trecho.replace(/;/g,",");return e?[o.protocolo,o.tipo,o.unidade,o.usuario,o.data,o.linkProcesso??""]:[o.protocolo,o.tipo,o.numeroSei,r,o.unidade,o.usuario,o.data,o.linkProcesso??"",o.linkDocumento??o.linkAnexo??""]}function Z(o,e){return R(o).split("").filter(t=>t.charCodeAt(0)>=32&&!'<>:"/\\|?*'.includes(t)).join("").trim().slice(0,120)||e}function re(o){let e=r=>{let t=/^[=+\-@\t\r]/.test(r)?`'${r}`:r;return/[;"\n\r]/.test(t)?`"${t.replace(/"/g,'""')}"`:t};return`\uFEFF${o.map(r=>r.map(e).join(";")).join(`\r
`)}`}function O(o){return R(o.textContent??"")}function er(o){return o.classList.contains("spro-filtro")||o.classList.contains("notCopy")||o.hasAttribute("hidden")?!1:o.style?.display!=="none"}function uo(o){let e=[...o.querySelectorAll("tr")].filter(er),r=e.find(i=>i.children.length>0&&[...i.children].every(c=>c.tagName==="TH")),t=r?[...r.children].map(O):[],n=e.filter(i=>i!==r&&[...i.children].some(c=>c.tagName==="TD")).map(i=>[...i.children].map(O)),a=Math.max(t.length,...n.map(i=>i.length),0),s=[];for(let i=0;i<a;i++)n.some(c=>(c[i]??"")!=="")&&s.push(i);return n=n.map(i=>s.map(c=>i[c]??"")),{titulos:s.map(i=>t[i]??""),linhas:n}}function Q(o){return re([o.titulos,...o.linhas])}function rr(o){return[o.titulos,...o.linhas].map(e=>e.join("	")).join(`\r
`)}var tr="border: 1px solid #b0b0b0; padding: 4px 8px; vertical-align: top; text-align: left;";function nr(o,e,r=""){let t=o.createElement("table");if(t.setAttribute("style","border-collapse: collapse; font-family: Arial, Helvetica, sans-serif; font-size: 10pt;"),r){let a=o.createElement("caption");a.setAttribute("style","text-align: left; font-weight: bold; padding: 0 0 4px 0;"),a.textContent=r,t.append(a)}let n=(a,s)=>{let i=o.createElement("tr");for(let c of a){let u=o.createElement(s);u.setAttribute("style",`${tr} font-weight: ${s==="th"?"bold":"normal"};`),u.textContent=c,i.append(u)}return i};e.titulos.some(Boolean)&&t.append(n(e.titulos,"th"));for(let a of e.linhas)t.append(n(a,"td"));return t.outerHTML}async function oo(o,e,r,t,n=""){let a=rr(e);if(r.write&&t)try{return await r.write([new t({"text/html":new Blob([nr(o,e,n)],{type:"text/html"}),"text/plain":new Blob([a],{type:"text/plain"})})]),"rico"}catch{}return await r.writeText(a),"texto"}function te(o,e,r="tabela"){let t=Y(o.querySelector(".infraBarraLocalizacao")?.textContent??"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),n=s=>String(s).padStart(2,"0"),a=`${e.getFullYear()}${n(e.getMonth()+1)}${n(e.getDate())}_${n(e.getHours())}${n(e.getMinutes())}${n(e.getSeconds())}`;return`${t||r}_SEIPro_${a}.csv`}var ar=2e3,ae="infraDocBaixado";function ne(o){let e=Qo(o);return{titulos:oe(e),linhas:K(o).map(r=>ee(r,e))}}function ir(o,e,r,t){t();let n=so(),a=h("iframe",{class:"spro-vis-quadro",src:r.href,title:r.titulo}),s=null,i=[];r.anexo||i.push(h("button",{type:"button",class:"spro-botao",onclick:()=>a.contentWindow?.print()},P("imprimir",14)," Imprimir")),i.push(h("button",{type:"button",class:"spro-botao",onclick:()=>{if(r.anexo){let u=h("a",{href:r.href,download:r.nomeArquivo});o.body.append(u),u.click(),u.remove();return}let c=a.contentDocument?.documentElement?.outerHTML;c&&B(`${r.nomeArquivo}.html`,`\uFEFF<!DOCTYPE html>${c}`,"text/html;charset=utf-8")}},P("baixar",14)," Baixar"),h("button",{type:"button",class:"spro-botao",onclick:()=>e.open(r.href,"_blank","noopener")},P("novaAba",14)," Abrir em nova aba")),s=n({titulo:r.titulo||"Visualiza\xE7\xE3o r\xE1pida",icone:"olho",largura:960,conteudo:h("div",{class:"spro-vis"},a,h("div",{class:"spro-dialogo-rodape"},...i))})}function sr(o,e,r){let t=0;for(let n of K(o)){let a=[[n.elDocumento,n.linkDocumento,!1],[n.elAnexo,n.linkAnexo,!0]];for(let[s,i,c]of a){if(!s||!i||s.nextElementSibling?.classList.contains("quickview"))continue;let u=[n.numeroSei,n.protocolo].filter(Boolean).join(" - "),d=h("a",{class:"quickview",role:"button",tabindex:"0",title:"Visualiza\xE7\xE3o r\xE1pida","aria-label":"Visualiza\xE7\xE3o r\xE1pida",onclick:l=>{l.preventDefault(),cr(n.tr),ir(o,e,{titulo:u,href:i,anexo:c,nomeArquivo:Z(u,"documento")},r)},onkeydown:l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),l.currentTarget.click())}},P("olho",14));s.after(d),t+=1}}return t}function cr(o){for(let e of o.closest("table")?.querySelectorAll("tr.infraTrAcessada")??[])e.classList.remove("infraTrAcessada");o.classList.add("infraTrAcessada")}function ie(o){return o.filter(e=>!e.tr.classList.contains(ae)&&(e.linkDocumento||e.linkAnexo))}function lr(o){return/<title[^>]*>([\s\S]*?)<\/title>/i.exec(o)?.[1]??""}async function pr(o,e){let r={baixados:0,falhas:0,parou:!1},t=!0;for(let n of ie(o)){t||await e.esperar(ar),t=!1,e.estado(n,"baixando");try{if(n.linkDocumento){let a=await e.obterHtml(n.linkDocumento);e.salvarHtml(Z(lr(a)||n.numeroSei,`documento_${n.numeroSei||r.baixados+1}`),a)}else n.linkAnexo&&e.salvarAnexo(n.linkAnexo,Z(n.elAnexo?.textContent??"",`anexo_${n.numeroSei||r.baixados+1}`));n.tr.classList.add(ae,"infraTrAcessada"),e.estado(n,"baixado"),r.baixados+=1}catch(a){if(e.estado(n,"erro"),r.falhas+=1,e.pararSe?.(a)){r.parou=!0;break}}}return r}function fo(o,e,r=1500){let t=o.querySelector(".text"),n=t?.textContent??"";t&&(t.textContent=e),setTimeout(()=>{t&&(t.textContent=n)},r)}function ur(o){let{doc:e,win:r}=o,t=e.querySelector("#conteudo .pesquisaBarra"),n=t??e.querySelector("#conteudo table.resultado")?.parentElement??null;if(!n||e.querySelector(".spro-pesquisa-ferramentas"))return;let a=(i,c,u)=>h("button",{type:"button",class:"spro-tabela-botao",onclick:d=>void u(d.currentTarget)},P(c,12),h("span",{class:"text"},i)),s=h("div",{class:"spro-pesquisa-ferramentas"},a("Baixar Lista","baixar",i=>{B(`Pesquisa_SEIPro_${fr(new Date)}.csv`,Q(ne(e)),"text/csv;charset=utf-8"),fo(i,"Lista baixada...")}),a("Copiar","copiar",async i=>{await oo(e,ne(e),navigator.clipboard,typeof ClipboardItem>"u"?void 0:ClipboardItem),fo(i,"Copiado...")}),a("Baixar Documentos","baixar",async i=>{let c=K(e),u=ie(c);if(!u.length||(o.usarBase(),!await Vo(so())(`Baixar ${u.length} documento(s) desta p\xE1gina de resultados? O SEI Pro abre um por vez, com 2 segundos entre eles, como se voc\xEA os abrisse um a um.`,"Baixar")))return;let f=Ko(r.location.href),v=await pr(c,{obterHtml:async p=>(await f.obter(p)).html,salvarHtml:(p,x)=>B(`${p}.html`,`\uFEFF${x}`,"text/html;charset=utf-8"),salvarAnexo:(p,x)=>{let g=h("a",{href:p,download:x});e.body.append(g),g.click(),g.remove()},esperar:p=>new Promise(x=>setTimeout(x,p)),estado:(p,x)=>dr(e,p,x),pararSe:p=>p?.codigo==="SEI_SESSAO_EXPIRADA"});fo(i,v.falhas?`Baixados ${v.baixados}, ${v.falhas} com erro`:`Baixados ${v.baixados}`,4e3)}));t?t.append(s):n.prepend(s)}function dr(o,e,r){let t=e.elDocumento??e.elAnexo;if(!t)return;let n=t.parentElement?.querySelector(".downloadview");n||(n=o.createElement("a"),n.className="downloadview",t.parentElement?.append(n)),n.setAttribute("data-estado",r),n.title=r==="baixando"?"Baixando documento...":r==="baixado"?"Documento baixado":"Erro ao baixar documento",n.textContent=r==="baixando"?" \u23F3":r==="baixado"?" \u2713":" \u26A0"}function fr(o){let e=r=>String(r).padStart(2,"0");return`${o.getFullYear()}${e(o.getMonth()+1)}${e(o.getDate())}_${e(o.getHours())}${e(o.getMinutes())}${e(o.getSeconds())}`}function mr(o,e){let r=o.querySelector("#conteudo table.resultado");!r||o.querySelector("#conteudo table.pesquisaResultado")||e.name!==""||e.scrollTo({top:r.getBoundingClientRect().top+e.scrollY-50})}function se(o){let{doc:e,win:r}=o;e.querySelector("#frmPesquisaProtocolo, #seiSearch")&&e.querySelector("#conteudo table.pesquisaResultado, #conteudo table.resultado")&&(ur(o),sr(e,r,o.usarBase),mr(e,r))}function F(o){return R(Y(o)).toLowerCase()}var gr=/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/;function eo(o){let e=gr.exec(o);if(!e)return Number.NaN;let[,r,t,n,a="00",s="00",i="00"]=e;return+`${n}${t}${r}${a}${s}${i}`}function mo(o){let e=po(o).trim().replace(/%$/,"").trim();return/^-?\d{1,3}(\.\d{3})*(,\d+)?$|^-?\d+(,\d+)?$/.test(e)?Number(e.replace(/\./g,"").replace(",",".")):Number.NaN}function ce(o,e){let r=e.map(t=>t.trim()).filter(Boolean);return/\bdata\b/i.test(F(o))&&r.some(t=>!Number.isNaN(eo(t)))?"data":r.length===0?"texto":r.every(t=>!Number.isNaN(eo(t)))?"data":r.every(t=>!Number.isNaN(mo(t)))?"numero":"texto"}var br=new Intl.Collator("pt-BR",{numeric:!0,sensitivity:"base"});function xr(o,e,r,t){let n=t==="asc"?1:-1;if(r==="texto"){let u=o.trim(),d=e.trim();return!u||!d?u===d?0:u?-1:1:n*br.compare(u,d)}let a=r==="data"?eo(o):mo(o),s=r==="data"?eo(e):mo(e),i=Number.isNaN(a),c=Number.isNaN(s);return i||c?i===c?0:i?1:-1:n*(a-s)}function le(o,e,r,t){return o.map((n,a)=>a).sort((n,a)=>xr(o[n]?.[e]??"",o[a]?.[e]??"",r,t)||n-a)}function pe(o){return o===null?"asc":o==="asc"?"desc":null}function ue(o,e){return e.every((r,t)=>{let n=F(r);return n===""||F(o[t]??"").includes(n)})}function de(o,e){return o.replace(/\d+/,String(e))}var go="spro-tabelas-estado";function fe(o,e){try{let t=JSON.parse(o.getItem(go)??"{}")[e];if(!t||typeof t!="object")return null;let n=t.sentido==="asc"||t.sentido==="desc"?t.sentido:null,a=typeof t.coluna=="number"&&Number.isInteger(t.coluna)&&t.coluna>=0&&n?t.coluna:null,s=Array.isArray(t.filtros)?t.filtros.map(i=>typeof i=="string"?i:""):[];return{coluna:a,sentido:a===null?null:n,filtros:s}}catch{return null}}function me(o,e,r){let t={};try{let a=JSON.parse(o.getItem(go)??"{}");a&&typeof a=="object"&&!Array.isArray(a)&&(t=a)}catch{t={}}r.coluna===null&&r.filtros.every(a=>!a)?delete t[e]:t[e]=r,o.setItem(go,JSON.stringify(t))}function ge(o,e){return o<=e?[o,e]:[e,o]}function hr(o){let e=null,r=()=>[...o.querySelectorAll('input[type="checkbox"]')].filter(n=>!n.disabled&&!n.closest("[hidden], tr[style*='display: none'], tr[style*='display:none']")),t=n=>{let a=n.target;if(!(!a||a.tagName!=="INPUT"||a.type!=="checkbox")){if(n.shiftKey&&e&&e!==a){let s=r(),i=s.indexOf(e),c=s.indexOf(a);if(i!==-1&&c!==-1){let[u,d]=ge(i,c),l=a.checked;for(let f of s.slice(u,d+1))f!==a&&f.checked!==l&&f.click()}}e=a}};return o.addEventListener("click",t),()=>o.removeEventListener("click",t)}function be({doc:o}){if(!o.querySelector("#frmPesquisaProtocolo, #seiSearch, #frmProcedimentoControlar"))return hr(o)}var vr="#divInfraAreaTabela table.infraTable, #frmEstatisticas table.infraTable",yr=".tabelaControle, #tblTipoProcedimento";function Er(o){let e=[...o.querySelectorAll("tr")].filter(i=>i.closest("table")===o),r=e.find(i=>i.children.length>0&&[...i.children].every(c=>c.tagName==="TH"));if(!r)return null;let t=e.filter(i=>i!==r&&!i.classList.contains("spro-filtro")&&[...i.children].some(c=>c.tagName==="TD"));if(t.length<2)return null;let n=r.children.length;if(!t.every(i=>i.children.length===n&&[...i.children].every(c=>!c.hasAttribute("colspan")&&!c.hasAttribute("rowspan")))||[...r.children].some(i=>i.hasAttribute("colspan")))return null;let s=t[0].parentElement;return t.some(i=>i.parentElement!==s)?null:{cabecalho:r,titulos:[...r.children],corpo:t,pai:s}}function wr(o,e,r){return!!o.querySelector("#lnkInfraCheck, input[type=checkbox]")||e.every(t=>!!t.children[r]?.querySelector("input[type=checkbox]")&&O(t.children[r])==="")}function Ar(o,e,r,t){return`${/[?&]acao=([^&]+)/.exec(e.location.search)?.[1]??e.location.pathname}#${r.id||`t${t}`}`}function Mr(o,e,r,t,n){let a=Er(r);if(!a)return()=>{};r.setAttribute("data-spro-tabela","1");let s=Ar(o,e,r,t),i=a.corpo.map(m=>[...m.children].map(O)),c=[...a.corpo],u=a.titulos.map((m,b)=>!wr(m,a.corpo,b)),d=a.titulos.map((m,b)=>ce(O(m),i.map(y=>y[b]??""))),l=a.titulos.map(()=>""),f=null,v=null,p=r.querySelector("caption"),x=p?.textContent??"",g=o.createElement("tr");g.className="spro-filtro",g.hidden=!0;let E=[];a.titulos.forEach((m,b)=>{let y=o.createElement("td");if(u[b]){let L=o.createElement("input");L.type="text",L.setAttribute("aria-label",`Filtrar ${O(m)}`),L.addEventListener("input",()=>{l[b]=L.value,S(),q()}),y.append(L),E[b]=L}g.append(y)}),a.cabecalho.after(g);let q=()=>me(n,s,{coluna:f,sentido:v,filtros:[...l]}),S=()=>{let m=c.map((D,C)=>C);f!==null&&v&&(m=le(i,f,d[f],v));let b=0,y=0;for(let D of m){let C=c[D];a.pai.append(C);let ro=ue(i[D],l);C.hidden=!ro;for(let he of C.querySelectorAll("input[type=checkbox]"))he.disabled=!ro;ro&&(b+=1,(C.classList.contains("infraTrClara")||C.classList.contains("infraTrEscura"))&&(C.classList.toggle("infraTrClara",y%2===1),C.classList.toggle("infraTrEscura",y%2===0)),y+=1)}a.cabecalho.after(g);let L=l.some(D=>F(D)!=="");p&&(p.textContent=L?de(x,b):x),a.titulos.forEach((D,C)=>{D.classList.toggle("spro-ord-asc",f===C&&v==="asc"),D.classList.toggle("spro-ord-desc",f===C&&v==="desc"),f===C&&v?D.setAttribute("aria-sort",v==="asc"?"ascending":"descending"):D.removeAttribute("aria-sort")})},w=m=>{let b=m.target,y=b.closest("th");if(!y||y.parentElement!==a.cabecalho)return;let L=a.titulos.indexOf(y);if(L<0||!u[L]||b.closest("a, button, input, select"))return;v=pe(f===L?v:null),f=v?L:null,S(),q()};a.cabecalho.addEventListener("click",w),a.titulos.forEach((m,b)=>{u[b]&&(m.classList.add("spro-ordenavel"),m.setAttribute("title","Clique para ordenar"))});let H=o.createElement("div");H.className="spro-tabela-barra";let I=(m,b)=>{let y=o.createElement("button");return y.type="button",y.className="spro-tabela-botao",y.textContent=m,y.addEventListener("click",()=>void b(y)),y},U=(m,b,y)=>{m.textContent=y,setTimeout(()=>{m.textContent=b},1500)},_=I("Pesquisar",m=>{let b=g.hidden;if(g.hidden=!b,m.classList.toggle("spro-ativo",b),b)E.find(Boolean)?.focus();else{l.fill("");for(let y of E)y&&(y.value="");S(),q()}});H.append(I("Baixar",m=>{B(te(o,new Date),Q(uo(r)),"text/csv;charset=utf-8"),U(m,"Baixar","Baixado...")}),I("Copiar",async m=>{await oo(o,uo(r),navigator.clipboard,typeof ClipboardItem>"u"?void 0:ClipboardItem,O(p??o.createElement("i"))),U(m,"Copiar","Copiado...")}),_),r.before(H);let N=fe(n,s);return N&&(N.coluna!==null&&N.coluna<a.titulos.length&&u[N.coluna]&&(f=N.coluna,v=N.sentido),N.filtros.forEach((m,b)=>{b<l.length&&E[b]&&m&&(l[b]=m,E[b].value=m)}),l.some(Boolean)&&(g.hidden=!1,_.classList.add("spro-ativo"))),S(),()=>{a.cabecalho.removeEventListener("click",w),g.remove(),H.remove();for(let m of c)m.hidden=!1,a.pai.append(m)}}function xe({doc:o,win:e,config:r}){if(!r.ordenarTabelas||o.querySelector("#frmPesquisaProtocolo, #seiSearch"))return;let n=[...o.querySelectorAll(vr)].filter(a=>!a.matches(yr)).map((a,s)=>Mr(o,e,a,s,e.localStorage));return()=>{for(let a of n)a()}}var bo=chrome.runtime.getManifest();wo(document,window,{lerDataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues,estilo:ho,estiloBase:xo,versao:bo.version,nomeDaExtensao:bo.short_name??bo.name},[Bo,Oo,xe,be,se]).catch(o=>console.warn("[SEI Pro] telas do SEI:",o));})();
