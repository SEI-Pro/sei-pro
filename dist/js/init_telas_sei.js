/* GERADO por telas-sei/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var Te=`/*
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
`;var ke=`/* Itens do SEI Pro no menu (menu.ts): mesma margem dos itens nativos, e o \xEDcone n\xE3o encolhe quando o texto quebra. */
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
`;function jo(e){let o=e.head?.querySelector(":scope > meta");return!!o&&o.getAttribute("name")==="seipro-modulo"}function Ie(e,o){return jo(e)?o.SEIPRO_MODULO===void 0:!1}function G(e,o){let r=e;if(typeof e=="string"){if(!e.trim())return;try{r=JSON.parse(e)}catch{return}}return!Array.isArray(r)||r.length===0?void 0:r.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===o)?.value}function P(e,o){let r=G(e,o);return!(r===!1||r===0||r==="")}function $(e,o){let r=G(e,o);return r===!0||r===1||r==="1"}var Go=[".sp.gov.br",".antt.gov.br"];function Wo(e,o){return $(e,"disablequery")?!0:Go.some(r=>o.includes(r))?P(e,"disablequery"):!1}function le(e,o){let r=G(e,o);return typeof r=="string"?r.trim():""}function Oe(e,o){let r=P(e,"newdocsigilo")?le(e,"newdocsigilo"):"",[t="",n=""]=r.includes("|")?r.split("|"):[];return{ordenarTabelas:P(e,"ordernartabela"),rolagemInfinita:$(e,"rolageminfinita"),removerPaginacao:$(e,"removepaginacao"),caixasInteligentes:$(e,"substituiselecao"),trocaUnidade:$(e,"trocaunidade"),coresMarcadores:P(e,"coresmarcadores"),ordenarMenu:P(e,"ordenarmenu"),menuHistorico:P(e,"historicoproc"),menuPdf:P(e,"ferramentaspdf"),menuLote:P(e,"proclote"),consultasBloqueadas:Wo(e,o),novoProcesso:{ligado:P(e,"newdocdefault"),publico:P(e,"newdocnivel"),observacoes:le(e,"newdocobs"),especificacao:le(e,"newdocespec"),sigilo:t&&n?{hipotese:t,nivel:n}:null,unidadeInteressada:P(e,"newproc_selfunidade")}}}var W="data-seipro-telas-sei";function He(e,o,r="estilo"){if(!o.trim()||e.querySelector(`style[${W}="${r}"]`)||!e.head)return;let t=e.createElement("style");t.setAttribute(W,r),t.textContent=o,e.head.append(t)}async function Ne(e,o,r,t){if(Ie(e,o))return;let n=e.documentElement;if(!n||n.hasAttribute(W))return;n.setAttribute(W,"1");let a;try{a=await r.lerDataValues()}catch{a=void 0}let s=Oe(a,o.location.host);He(e,r.estilo);for(let i of t)try{i({doc:e,win:o,config:s,deps:r,usarBase:()=>He(e,r.estiloBase,"base")})}catch(l){console.warn("[SEI Pro] telas do SEI:",l)}}var Re={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var _e=null;function ze(e){return _e?_e(e):new DOMParser().parseFromString(e,"text/html")}function k(e){return(e?.textContent??"").replace(/\s+/g," ").trim()}var Jo={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function Yo(e,o){let r=e[o],t="";for(o+=1;o<e.length;){let n=e[o];if(n==="\\"){let a=e[o+1];if(a==="u"&&/^[0-9a-fA-F]{4}$/.test(e.slice(o+2,o+6))){t+=String.fromCharCode(parseInt(e.slice(o+2,o+6),16)),o+=6;continue}t+=Jo[a]??a,o+=2;continue}if(n===r)return[t,o+1];t+=n,o+=1}return[t,o]}function Ko(e,o){let r=[],t=o;for(;t<e.length;){let n=e[t];if(n===")")return[r,t+1];if(n===","||/\s/.test(n)){t+=1;continue}if(n==='"'||n==="'"){let[i,l]=Yo(e,t);r.push(i),t=l;continue}let a=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(e.slice(t,t+32));if(a){let i=a[1];r.push(i==="null"?null:i==="true"?!0:i==="false"?!1:Number(i)),t+=i.length;continue}let s=0;for(;t<e.length;){let i=e[t];if(i==="(")s+=1;else if(i===")"){if(s===0)break;s-=1}else if(i===","&&s===0)break;t+=1}r.push(null)}return[r,t]}function $e(e,o){let r=[],t=new RegExp(`\\b${o}\\(`,"g");for(let n of e.matchAll(t)){let[a]=Ko(e,n.index+n[0].length);r.push(a)}return r}var Zo=[["preto","#000000"],["branco","#fbfbfe"],["cinza","#c0c0c0"],["vermelho","#ed1c24"],["amarelo","#fff201"],["verde","#0aff00"],["azul","#4285f4"],["rosa","#ff1cae"],["roxo","#68329b"],["ciano","#09ffff"]],Qo=["branco","amarelo"],Be=/#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z])/i;function er(e){let o=e.split(/[?#]/)[0]??"";return o.slice(o.lastIndexOf("/")+1).toLowerCase()}function V(e){return Be.exec(e)?.[0]??null}function Ue(e){return e.replace(new RegExp(Be.source,"gi"),"").replace(/\s+/g," ").trim()}function ce(e,o){let r=er(e);if(!r)return null;let t=null;for(let[n,a]of Zo)r.includes(n)&&(t=a);return t=V(o)??t,t?{cor:t,sombra:Qo.some(n=>r.includes(n))}:null}var Fe="data-spro-cor";function Ge(e,o,r){(e.getAttribute(Fe)!==o||e.getAttribute("data-color")!=="true")&&(e.style.color=o,e.setAttribute("data-color","true"),e.setAttribute(Fe,o)),r?e.setAttribute("data-shadow","true"):e.hasAttribute("data-shadow")&&e.removeAttribute("data-shadow")}function or(e,o){let r=e.getAttribute("onmouseover");if(r){let t=$e(r,"infraTooltipMostrar")[0]?.[1];return typeof t=="string"?t:""}return o.getAttribute("title")??e.getAttribute("title")??""}function X(e,o){let r=e.querySelector("img");if(!r)return!1;let t=ce(r.getAttribute("src")??"",o??or(e,r));return t?(Ge(e,t.cor,t.sombra),!0):!1}function rr(e){for(let o of e.querySelectorAll('#frmMarcadorLista td:nth-child(2) a[href="#"]')){let r=o.closest("td")?.nextElementSibling?.textContent??"";X(o,r)}}function Ve(e,o){for(let r of e.querySelectorAll(`${o} a.dd-option, ${o} a.dd-selected`)){let t=r.querySelector(".dd-option-text, .dd-selected-text")?.textContent??"";X(r,t)}}function tr(e){for(let o of e.querySelectorAll('#frmProcedimentoControlar #tblMarcadores img[src*="marcador_"]')){let r=o.closest("td"),t=r?.nextElementSibling?.textContent?.trim()??"",n=ce(o.getAttribute("src")??"",t);if(!n)continue;let a=o.parentElement?.classList.contains("tagUserColorPro")?o.parentElement:null;if(!a){a=e.createElement("span"),a.className="tagUserColorPro",o.before(a),a.append(o),t&&!o.getAttribute("title")&&o.setAttribute("title",t);let s=r?.nextElementSibling;s&&V(t)&&(s.textContent=Ue(t))}Ge(a,n.cor,n.sombra)}}function je(e){if(!!!e.querySelector("#divArvore"))for(let r of e.querySelectorAll('a[href*="andamento_marcador_gerenciar"]'))X(r);rr(e),Ve(e,"#selStaIcone"),Ve(e,"#selMarcador"),tr(e);for(let r of e.querySelectorAll("#btnLiberarMarcador"))X(r)}function nr(e,o){let r=V(e);return r?e.replace(r,o):`${e} ${o}`.trim()}function ar(e){let o=e.querySelector("#frmMarcadorCadastro #txtNome");if(!o||e.getElementById("sproCorMarcador"))return null;let r=V(o.value),t=e.createElement("label");t.id="lblUserColor",t.className="infraLabelOpcional",t.setAttribute("for","sproCorMarcador"),t.style.display="block",t.textContent="Cor Personalizada:";let n=e.createElement("input");n.type="color",n.id="sproCorMarcador",r&&r.length===7&&(n.value=r.toLowerCase()),n.addEventListener("input",()=>{o.value=nr(o.value,n.value)});let a=e.createElement("div");return a.style.cssText="position:absolute;top:0;left:63%",a.append(t,n),o.after(a),n}function We({doc:e,config:o}){if(!o.coresMarcadores)return()=>{};ar(e),je(e);let r=!1,t=new MutationObserver(()=>{r||(r=!0,setTimeout(()=>{r=!1,je(e)},150))});return e.querySelector("#frmMarcadorCadastro, #frmGerenciarMarcador")&&t.observe(e.body,{childList:!0,subtree:!0}),()=>t.disconnect()}var ue="optionsPro",Xe="orderMenuSEI";function pe(e){return(e??"").replace(/\s+/g," ").trim()}function Je(e){try{let r=JSON.parse(e.getItem(ue)??"{}")?.[Xe];if(!Array.isArray(r))return[];let t=new Set;for(let n of r){let a=typeof n=="string"?pe(n):"";a&&t.add(a)}return[...t]}catch{return[]}}function Ye(e,o){let r={};try{let t=JSON.parse(e.getItem(ue)??"{}");t&&typeof t=="object"&&!Array.isArray(t)&&(r=t)}catch{r={}}r[Xe]=[...o],e.setItem(ue,JSON.stringify(r))}function Ke(e,o){let r=new Set(e),t=o.filter(a=>r.has(a)),n=new Set(t);return[...t,...e.filter(a=>!n.has(a))]}var Ze="http://www.w3.org/2000/svg",ir={link:{caminho:"M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z",viewBox:"0 0 24 24"},historico:{caminho:"M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3",viewBox:"0 0 24 24"},pdf:{caminho:"M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z",viewBox:"0 0 24 24"},lote:{caminho:"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z",viewBox:"-1 -1 26 26"}};function sr(e,o){let r=[{id:"pesquisaLinkPermanentePro",rotulo:"Pesquisar Link Permanente",icone:"link"}];return e.menuHistorico&&r.push({id:"historicoProcessosPro",rotulo:"Hist\xF3rico de Processos Visitados",icone:"historico"}),e.menuPdf&&o&&r.push({id:"ferramentasPdfPro",rotulo:"Ferramentas de PDF",icone:"pdf",href:o}),e.menuLote&&r.push({id:"processosLotePro",rotulo:"Processos em Lote",icone:"lote"}),r}function lr(e){let o=e.querySelector("#divInfraSidebarMenu ul#infraMenu");if(o)return{lista:o,novo:!0};let r=e.querySelector("#divInfraAreaTelaE #main-menu");return r?{lista:r,novo:!1}:null}function cr(e,o){let{caminho:r,viewBox:t}=ir[o],n=e.createElementNS(Ze,"svg");n.setAttribute("class","iconMenuPro"),n.setAttribute("width","24"),n.setAttribute("height","24"),n.setAttribute("viewBox",t),n.setAttribute("aria-hidden","true");let a=e.createElementNS(Ze,"path");return a.setAttribute("fill","currentColor"),a.setAttribute("d",r),n.append(a),n}function ur(e,o,r){if(o.lista.querySelector("#pesquisaLinkPermanentePro"))return!1;for(let t of r){let n=e.createElement("a");n.id=t.id,n.className="newLinksMenuPro",t.href&&(n.setAttribute("href",t.href),n.setAttribute("target","_blank"),n.setAttribute("rel","noopener")),o.novo&&n.append(cr(e,t.icone));let a=e.createElement("span");a.textContent=t.rotulo,n.append(a);let s=e.createElement("li");s.append(n),o.lista.append(s)}return!0}function J(e){return pe(e.querySelector("a")?.textContent)}function pr(e,o){let r=[...e.children].filter(a=>a.tagName==="LI"),t=new Map;for(let a of r){let s=J(a);s&&!t.has(s)&&t.set(s,a)}let n=Ke([...t.keys()],o);for(let a of n)e.append(t.get(a));for(let a of r)J(a)||e.append(a)}function dr(e,o,r){let t=null,n=()=>[...o.children].filter(d=>d.tagName==="LI"),a=d=>{let c=d.target;for(;c&&c.parentElement!==o;)c=c.parentElement;return c&&c.tagName==="LI"?c:null},s=d=>{let c=a(d);c&&(t=c,c.classList.add("spro-menu-arrastando"),d.dataTransfer?.setData("text/plain",J(c)),d.dataTransfer&&(d.dataTransfer.effectAllowed="move"))},i=d=>{if(!t)return;let c=a(d);if(!c||c===t)return;d.preventDefault();let m=c.getBoundingClientRect();d.clientY>m.top+m.height/2?c.after(t):c.before(t)},l=d=>{t&&(d.preventDefault(),t.classList.remove("spro-menu-arrastando"),t=null,Ye(r,n().map(J).filter(Boolean)))},p=()=>{t?.classList.remove("spro-menu-arrastando"),t=null};for(let d of n())d.setAttribute("draggable","true");return o.addEventListener("dragstart",s),o.addEventListener("dragover",i),o.addEventListener("drop",l),o.addEventListener("dragend",p),()=>{o.removeEventListener("dragstart",s),o.removeEventListener("dragover",i),o.removeEventListener("drop",l),o.removeEventListener("dragend",p);for(let d of n())d.removeAttribute("draggable")}}function mr(e,o,r){let t=e.querySelector('#divInfraBarraSistemaE img[src*="sei_logo"], #divInfraBarraSistemaPadraoE img[src*="sei_logo"]');if(!t||t.classList.contains("versionSEIPro")||!o||!r)return!1;let n=t.getAttribute("title")??"";return t.setAttribute("title",`${n} (${o}: Vers\xE3o ${r})`.trim()),t.classList.add("versionSEIPro"),!0}function fr(){try{return chrome.runtime.getURL("html/ferramentas-pdf.html")}catch{return null}}function Qe({doc:e,config:o,deps:r}){mr(e,r.nomeDaExtensao,r.versao);let t=lr(e);t&&(ur(e,t,sr(o,fr())),o.ordenarMenu&&(pr(t.lista,Je(localStorage)),dr(e,t.lista,localStorage)))}function eo(e,o=e.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:o,status:200,get html(){return e.documentElement.outerHTML},doc:e}}var gr={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function de(e,o="texto"){let r="";for(let t of e){let n=t.codePointAt(0);if(n<=255){r+=t;continue}let a=gr[t];if(o==="html"){r+=a===""?"":`&#${n};`;continue}if(a!==void 0){r+=a;continue}let s=t.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");r+=[...s].every(i=>i.codePointAt(0)<=255)?s:""}return r}var br=/[A-Za-z0-9\-_.*]/;function oo(e){let o="";for(let r of e)r===" "?o+="+":br.test(r)?o+=r:o+="%"+r.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return o}function ro(e,o={}){return e.map(([r,t])=>{let n=o[r]??"texto";return`${oo(de(r))}=${oo(de(t??"",n))}`}).join("&")}function to(e){let o=r=>encodeURIComponent(de(r)).replace(/%20/g,"+");return e.map(([r,t])=>`${o(r)}=${o(t??"")}`).join("&")}var no="application/x-www-form-urlencoded";function me(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),r=[],t=16384;for(let n=0;n<o.length;n+=t){let a=o.subarray(n,n+t),s=new Array(a.length);for(let i=0;i<a.length;i+=1)s[i]=Re[a[i]]??a[i];r.push(String.fromCharCode(...s))}return r.join("")}var ao="application/x-www-form-urlencoded; charset=ISO-8859-1";var A=class extends Error{codigo;detalhe;constructor(o,r,t){super(r),this.name="ErroSei",this.codigo=o,this.detalhe=t}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function Y(e){if(e instanceof A)return e;if(e instanceof DOMException&&e.name==="AbortError")return new A("CANCELADO","Opera\xE7\xE3o cancelada.");let o=e instanceof Error?e.message:String(e);return new A("SEI_REDE",`Falha ao falar com o SEI: ${o}`)}function io(e,o,r){let t=null;return{url:e,status:o,html:r,get doc(){return t??=ze(r)}}}function so(e,o={}){if(/\/login\.php/i.test(e.url)||/[?&]acao=(?:infra_)?sair\b/.test(e.url))throw new A("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(e.status>=500)throw new A("SEI_EXCECAO",`O SEI respondeu com erro ${e.status}.`);if(e.html.includes('id="divInfraExcecao"')){let r=e.doc.querySelector("#divInfraExcecao");if(r){let t=k(r);throw new A("SEI_EXCECAO",t||"O SEI exibiu uma p\xE1gina de erro.",t)}}if(!o.aceitarValidacao&&e.html.includes("txaInfraValidacao")){let r=e.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(r)throw new A("SEI_VALIDACAO",r,r)}return e}function K(e,o={}){let r=new URL(".",e),t=o.fetch??((...u)=>fetch(...u)),n=Math.max(1,o.concorrencia??3),a=0,s=[];async function i(u){a>=n&&await new Promise(h=>s.push(h)),a+=1;try{return await u()}finally{a-=1,s.shift()?.()}}let l=u=>new URL(u.replace(/&amp;/g,"&"),r).href;async function p(u,h,x){return i(async()=>{try{let E=await t(l(u),{credentials:"same-origin",redirect:"follow",...h,signal:x.sinal}),M=me(await E.arrayBuffer());return so(io(E.url||l(u),E.status,M),x)}catch(E){throw Y(E)}})}async function d(u,h={}){return i(async()=>{try{let x=await t(l(u),{credentials:"same-origin",redirect:"follow",signal:h.sinal}),E=new Uint8Array(await x.arrayBuffer()),M=(x.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();M==="text/html"&&so(io(x.url||l(u),x.status,me(E)),h);let C=x.headers?.get("content-disposition")??"",S=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(C)?.[1]??/filename="?([^";]+)"?/i.exec(C)?.[1]??"");return{bytes:E,tipo:M,nome:S}}catch(x){throw Y(x)}})}let c=9e5;function m(u,h,x,E){return new Promise((M,C)=>{let S=new XMLHttpRequest;S.open("POST",u,!0),S.withCredentials=!0,S.timeout=c;let F=()=>S.abort();E.sinal?.addEventListener("abort",F,{once:!0});let O=()=>E.sinal?.removeEventListener("abort",F);S.upload.addEventListener("progress",z=>{z.lengthComputable&&E.aoProgredir?.(z.loaded,z.total)}),S.addEventListener("load",()=>{O(),/login\.php/.test(S.responseURL??"")?C(new A("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI acabou durante o envio do arquivo.")):S.status>=200&&S.status<300?M(S.responseText):C(new A("SEI_REDE",`O SEI respondeu ao upload com o c\xF3digo ${S.status}.`))}),S.addEventListener("error",()=>{O(),C(new A("SEI_REDE","N\xE3o foi poss\xEDvel enviar o arquivo ao SEI."))}),S.addEventListener("timeout",()=>{O(),C(new A("SEI_REDE","O envio do arquivo demorou demais e foi interrompido."))}),S.addEventListener("abort",()=>{O(),C(new A("CANCELADO","Envio cancelado."))});let _=new FormData;_.append("filArquivo",h,x),S.send(_)})}async function f(u,h,x,E={}){if(E.sinal?.aborted)throw new A("CANCELADO","Envio cancelado.");try{return await(o.enviarArquivo??m)(l(u),h,x,E)}catch(M){throw Y(M)}}return{base:r,absoluta:l,baixar:d,enviarArquivo:f,obter:(u,h={})=>p(u,{method:"GET"},h),enviar:(u,h,x={})=>p(u,x.utf8?{method:"POST",headers:{"Content-Type":no},body:to(h)}:{method:"POST",headers:{"Content-Type":ao},body:ro(h,x.modos)},x)}}var mo="\xA5",ge="\xB1";function lo(e){return e.map(o=>`${o.id}${ge}${o.texto}`).join(mo)}function xr(e){return e?e.split(mo).map(o=>{let[r,...t]=o.split(ge);return{id:r,texto:t.join(ge)}}):[]}function co(e){let o=[];for(let r of e.matchAll(/new\s+infraLupaSelect\(\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g))o.push([r[1],r[2]]);return o}var Z=class e{constructor(o,r,t){this.http=o;this.pagina=r;this.elemento=t,this.id=t.id,this.action=(t.getAttribute("action")??"").replace(/&amp;/g,"&"),this.campos=hr(t),this.sincronizarLupas()}id;action;campos;elemento;static async abrir(o,r,t,n){let a=await o.obter(r,n);return e.de(a,t,o)}static de(o,r,t=null){let n=o.doc.querySelector(r);if(!n)throw new A("SEI_VERSAO_NAO_SUPORTADA",`A tela do SEI n\xE3o tem o formul\xE1rio esperado (${r}).`,k(o.doc.querySelector("title")));return new e(t,o,n)}pares(){return this.campos.map(o=>[o.nome,o.valor])}valor(o){return this.campos.find(r=>r.nome===o)?.valor}tem(o){return this.elemento.querySelector(`[name="${o}"]`)!==null||this.campos.some(r=>r.nome===o)}opcoes(o){let r=this.elemento.querySelector(`select[name="${o}"], select#${po(o)}`);return r?[...r.querySelectorAll("option")].map(t=>({valor:t.getAttribute("value")??k(t),texto:k(t),selecionada:t.hasAttribute("selected")})):[]}definir(o){for(let[r,t]of Object.entries(o)){if(t===void 0)continue;if(t===null){this.campos=this.campos.filter(a=>a.nome!==r);continue}let n=this.campos.find(a=>a.nome===r);n?n.valor=t:this.campos.push({nome:r,valor:t})}return this}escolher(o,r){let t=this.opcoes(o),n=fe(r),a=t.find(s=>s.valor===r)??t.find(s=>fe(s.texto)===n)??uo(t.filter(s=>fe(s.texto).includes(n)));if(!a)throw new A("ARGUMENTO_INVALIDO",`"${r}" n\xE3o \xE9 uma op\xE7\xE3o de ${o}.`,t.slice(0,40).map(s=>s.texto).join(" | "));return this.definir({[o]:a.valor}),a}linhas(o){return[...this.elemento.querySelectorAll(`${o} tr`)].filter(r=>r.querySelector("input[type=checkbox]"))}itensLupa(o){let r=this.hiddenDaLupa(o);return r?xr(this.valor(r)??""):[]}definirLupa(o,r){let t=this.hiddenDaLupa(o);if(!t)throw new A("SEI_VERSAO_NAO_SUPORTADA",`A lupa ${o} n\xE3o existe nesta tela.`);return this.definir({[t]:lo(r)}),this.campos=this.campos.filter(n=>n.nome!==o&&n.nome!==`${o}[]`),this}async enviar(o={}){if(!this.http)throw new A("SEI_RESPOSTA_INESPERADA","Formul\xE1rio sem transporte HTTP.");if(!this.action)throw new A("SEI_VERSAO_NAO_SUPORTADA",`O formul\xE1rio ${this.id} n\xE3o tem action.`);let r=this.pares();o.botao&&r.push(this.botaoDeEnvio(o.botao));let t=await this.http.enviar(this.action,r,o);if(o.sucesso&&!o.sucesso(t))throw new A("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o confirmou ${o.operacao??"a opera\xE7\xE3o"}.`,`${k(t.doc.querySelector("title"))} \u2014 ${t.url.replace(/infra_hash=\w+/,"infra_hash=\u2026")}`);return t}botaoDeEnvio(o){let r=this.elemento.querySelector(`[name="${o}"]`)??uo([...this.elemento.querySelectorAll('button[type="submit"][name^="sbm"], input[type="submit"][name^="sbm"]')]);return r?[r.getAttribute("name")??o,r.getAttribute("value")??k(r)??o]:[o,o]}hiddenDaLupa(o){let r=co(this.pagina.html).find(([t])=>t===o);return r?r[1]:null}sincronizarLupas(){for(let[o,r]of co(this.pagina.html)){let t=this.elemento.querySelector(`select#${po(o)}`);if(!t)continue;let n=[...t.querySelectorAll("option")].map(a=>({id:a.getAttribute("value")??"",texto:k(a)}));(this.valor(r)??"")||this.definir({[r]:lo(n)}),this.campos=this.campos.filter(a=>a.nome!==o&&a.nome!==`${o}[]`)}}};function hr(e){let o=[];for(let r of e.querySelectorAll("input, select, textarea")){let t=r.getAttribute("name");if(!t||r.hasAttribute("disabled"))continue;let n=r.tagName.toLowerCase();if(n==="input"){let a=(r.getAttribute("type")??"text").toLowerCase();if(["submit","button","image","reset","file"].includes(a)||(a==="checkbox"||a==="radio")&&!r.hasAttribute("checked"))continue;o.push({nome:t,valor:r.getAttribute("value")??(a==="checkbox"||a==="radio"?"on":"")})}else if(n==="textarea")o.push({nome:t,valor:r.textContent??""});else{let a=[...r.querySelectorAll("option")],s=a.filter(p=>p.hasAttribute("selected")),i=r.hasAttribute("multiple"),l=s.length?s:!i&&a.length?[a[0]]:[];for(let p of l)o.push({nome:t,valor:p.getAttribute("value")??k(p)})}}return o}function fe(e){return e.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function uo(e){return e.length===1?e[0]:void 0}function po(e){return e.replace(/([^\w-])/g,"\\$1")}function vr(e){try{let o=String(e.name||"");return o===""?!1:/^\d+$/.test(o)?!!e.opener&&!!e.locationbar&&e.locationbar.visible===!1:!0}catch{return!1}}function Q(e){try{return vr(e.parent??e)}catch{return!1}}var fo=["#frmAcompanhamentoLista","#frmProcedimentoSobrestar","#frmBlocoLista","#frmProtocoloModeloLista","#frmTextoPadraoInternoLista","#frmContatoLista","#frmMarcadorLista","#frmContatoRelatorioTemporarios","#frmProcedimentoRelatorioSigilosos","#frmUnidadeLista","#frmAssinanteLista","#frmGrupoContatoLista","#frmGrupoUnidadeLista","#frmHipoteseLegalLista","#frmUsuarioLista"];function be(e){return/infraAcaoPaginar\(\s*['"]\+['"]/.test(e)}function go(e){return e.replace(/\s+-\s+\d+\s+a\s+\d+(?=\s*\))/,"")}function yr(e){let o=e.querySelector("div.pesquisaPaginas .pesquisaPaginaSelecionada")??e.querySelector("div.paginas b"),r=Number.parseInt((o?.textContent??"").trim(),10);return Number.isFinite(r)&&r>0?r:null}function bo(e){let o=[...e.querySelectorAll("div.pesquisaPaginas a, div.paginas span.pequeno")],r=o[o.length-1];return!!r&&/^Pr.xima$/.test((r.textContent??"").trim())}function xe(e){let o=[...e.querySelectorAll("div.pesquisaPaginas a, div.paginas span.pequeno a, div.paginas a")],r=o[o.length-1]?.getAttribute("href")??"",t=/navegar\(\s*['"]?(\d+)/.exec(r)?.[1];if(t!==void 0)return Number.parseInt(t,10);let n=yr(e);return n===null?null:n*10}function ee(e){return[...e.querySelectorAll("tr")].filter(o=>o.closest("table")===e&&!o.classList.contains("infraTrOrdenacao")&&!o.classList.contains("spro-filtro")&&o.querySelector("th")===null&&o.querySelector("td")!==null&&o.querySelector("td.infraTdSetaOrdenacao")===null)}var Er=500,xo="#divInfraAreaTabela table",Ar="Desmarque a op\xE7\xE3o de carregar todas as p\xE1ginas (recarregue a tela) para usar esta sele\xE7\xE3o";function he(e,o,r){let t=K(o.location.href);return async n=>(await Z.de(eo(e,o.location.href),r,t).definir(n).enviar({aceitarValidacao:!0})).doc}function Sr(e){let o=e[0];if(!o)return;let r=o.classList.contains("infraTrClara");!r&&!o.classList.contains("infraTrEscura")||e.forEach((t,n)=>{let a=n%2===0===r;t.classList.toggle("infraTrClara",a),t.classList.toggle("infraTrEscura",!a)})}async function wr(e,o,r,t={}){let n=e.querySelector(o),a=e.querySelector(xo);if(!n||!a)return{paginas:0,linhas:0,parou:!1};let s=Number.parseInt(n.querySelector("#hdnInfraPaginaAtual")?.value??"0",10)||0,i=ee(a),l=s+1,p=be(e.documentElement.outerHTML)||s>0;if(s>0){for(let u of i)u.remove();i=[],l=0}let d=s>0?0:1,c=s,m=!1;for(;p&&d<Er;){if(t.parar?.()){m=!0;break}let u=await r({hdnInfraPaginaAtual:String(l)});c=l;let h=ee(u.querySelector(xo)??u.createElement("table"));if(!h.length)break;let x=i[i.length-1]?.parentElement??a.querySelector("tbody")??a;for(let E of h){for(let M of E.querySelectorAll("input.infraCheckbox"))M.disabled=!0,M.setAttribute("data-spro-desligada","1"),M.closest("td")?.setAttribute("title",Ar);x.append(E)}i=ee(a),d+=1,l+=1,p=be(u.documentElement.outerHTML),t.aoProgredir?.({paginas:d,linhas:i.length})}if(c!==s)try{await r({hdnInfraPaginaAtual:String(s)})}catch{}Sr(i);let f=a.querySelector("caption.infraCaption");f&&(f.textContent=go(f.textContent??""));for(let u of e.querySelectorAll(".infraAreaPaginacao"))u.style.visibility="hidden";return a.dispatchEvent(new e.defaultView.CustomEvent("spro-linhas-acrescentadas",{bubbles:!0})),{paginas:d,linhas:i.length,parou:m}}function Mr(e,o){let{doc:r,win:t}=e,n=[...r.querySelectorAll(".infraAreaPaginacao")].filter(i=>i.querySelector("a, select"));if(!n.length||r.querySelector(".spro-carregar-todas"))return;let a=!1,s=r.createElement("button");s.type="button",s.className="spro-tabela-botao spro-carregar-todas",s.textContent="Carregar todas as p\xE1ginas",s.addEventListener("click",async()=>{if(s.dataset.carregando==="1"){a=!0,s.textContent="Parando...";return}s.dataset.carregando="1",a=!1,s.textContent="Carregando... (clique para parar)";try{let i=await wr(r,o,he(r,t,o),{parar:()=>a,aoProgredir:l=>{s.textContent=`Carregando... ${l.linhas} linhas (clique para parar)`}});s.textContent=i.parou?`Carregadas ${i.linhas} linhas (parou)`:`Todas carregadas: ${i.linhas} linhas`}catch(i){console.warn("[SEI Pro] carregar todas as p\xE1ginas:",i),s.textContent="N\xE3o foi poss\xEDvel carregar todas"}finally{s.dataset.carregando="0",s.disabled=!0}}),n[0].prepend(s)}function ho(e){let o=fo.find(r=>e.doc.querySelector(r));o&&(Q(e.win)||Mr(e,o))}function y(e,o={},...r){let t=document.createElement(e);for(let[n,a]of Object.entries(o))a===void 0||a===!1||(typeof a=="function"?t.addEventListener(n.replace(/^on/,""),a):a===!0?t.setAttribute(n,""):n==="class"?t.className=a:n==="value"&&e==="textarea"?t.value=a:t.setAttribute(n,a));for(let n of r)n!=null&&n!==!1&&t.append(n);return t}var T={fill:"currentColor",stroke:"none"},vo="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",yo={estrela:[["path",{d:vo}]],estrelaCheia:[["path",{d:vo,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...T}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...T}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...T}],["circle",{cx:"12",cy:"12",r:"1.4",...T}],["circle",{cx:"19",cy:"12",r:"1.4",...T}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...T}],["circle",{cx:"15",cy:"6",r:"1.3",...T}],["circle",{cx:"9",cy:"12",r:"1.3",...T}],["circle",{cx:"15",cy:"12",r:"1.3",...T}],["circle",{cx:"9",cy:"18",r:"1.3",...T}],["circle",{cx:"15",cy:"18",r:"1.3",...T}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},Gt=Object.keys(yo);function H(e,o=18,r=document){let t="http://www.w3.org/2000/svg",n=r.createElementNS(t,"svg"),a={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[s,i]of Object.entries(a))n.setAttribute(s,i);for(let[s,i]of yo[e]){let l=r.createElementNS(t,s);for(let[p,d]of Object.entries(i))l.setAttribute(p,d);n.append(l)}return n}var Lr=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function ve(e={}){return({titulo:o,conteudo:r,icone:t,largura:n,aoFechar:a})=>{let s=y("dialog",{class:"spro-dialogo","aria-label":o});n&&(s.style.width=`min(${n}px, calc(100vw - 24px))`);let i=()=>{s.open&&s.close()};return s.append(y("header",{},t?y("span",{class:"spro-dialogo-icone","aria-hidden":"true"},H(t,18)):null,y("h2",{},o),y("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:i},H("fechar",16))),y("div",{class:"spro-dialogo-corpo"},r)),s.addEventListener("close",()=>{s.remove(),e.aoFechar?.(),a?.()}),document.body.append(s),e.aoAbrir?.(),s.showModal(),s.querySelector(Lr)?.focus({preventScroll:!0}),{fechar:i}}}function Eo(e){return(o,r="Confirmar",t="Cancelar")=>new Promise(n=>{let a=!1,s=null,i=y("div",{},y("p",{},o),y("div",{class:"spro-dialogo-rodape"},y("button",{type:"button",class:"spro-botao",onclick:()=>s?.fechar()},t),y("button",{type:"button",class:"spro-botao perigo",onclick:()=>{a=!0,s?.fechar()}},r)));s=e({titulo:"Confirmar",icone:"alerta",conteudo:i,aoFechar:()=>n(a)})})}function B(e,o,r,t=1e4){let n=URL.createObjectURL(new Blob([o],{type:r})),a=y("a",{href:n,download:e});document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),t).unref?.()}var Cr=new RegExp("\xA0","g"),qr=new RegExp("[\u0300-\u036F]","g");function ye(e){return e.replace(Cr," ")}function oe(e){return e.normalize("NFD").replace(qr,"")}function R(e){return ye(e).replace(/\s+/g," ").trim()}var Ao="\xBA",Dr=new RegExp(`\\s*N${Ao}\\s*$`),Pr=new RegExp(`^(.*?)\\s*N${Ao}\\s*(\\S+)`);function U(e,o){if(!o)return null;try{return new URL(o,e.baseURI||e.location?.href||"http://localhost/").href}catch{return null}}function L(e){return R(e?.textContent??"")}function Tr(e){return L(e).replace(/^[^:]+:\s*/,"")}function kr(e){let o=[];for(let r of e.querySelectorAll("#conteudo table.pesquisaResultado tr.pesquisaTituloRegistro")){let t=r.querySelector("td.pesquisaTituloEsquerda"),n=[...t?.querySelectorAll("a")??[]],a=n.find(m=>/acao=procedimento_trabalhar/.test(m.getAttribute("href")??"")&&m.classList.contains("protocoloNormal")),s=n.find(m=>/acao=documento_visualizar/.test(m.getAttribute("href")??""))??null,i=n.find(m=>/acao=documento_download_anexo/.test(m.getAttribute("href")??""))??null,l=r.nextElementSibling,d=[...l?.nextElementSibling?.querySelectorAll("td.pesquisaMetatag")??[]],c=m=>d.find(f=>L(f).startsWith(m));o.push({tr:r,protocolo:L(a),tipo:L(t?.querySelector("span")).replace(Dr,""),numeroSei:L(r.querySelector("td.pesquisaTituloDireita a"))||L(r.querySelector("td.pesquisaTituloDireita")),trecho:L(l?.querySelector("td.pesquisaSnippet")).replace(/\s*\.\.\.\s*$/,""),unidade:L(c("Unidade")?.querySelector("a")),usuario:L(c("Usu")?.querySelector("a")),data:Tr(c("Inclus")??c("Data")),linkProcesso:U(e,a?.getAttribute("href")),linkDocumento:U(e,s?.getAttribute("href")),linkAnexo:U(e,i?.getAttribute("href")),elDocumento:s,elAnexo:i})}return o}function Ir(e){let o=[];for(let r of e.querySelectorAll("#conteudo table.resultado")){let t=[...r.querySelectorAll("tr")].filter(u=>u.closest("table")===r),n=t[0];if(!n)continue;let a=[...n.querySelectorAll("a")],s=a.find(u=>u.classList.contains("arvore"))??a[0],i=a.find(u=>/acao=documento_visualizar/.test(u.getAttribute("href")??""))??null,l=a.find(u=>/acao=documento_download_anexo/.test(u.getAttribute("href")??""))??null,p=[...n.querySelectorAll("td")],c=[...t[2]?.querySelector("table tr")?.querySelectorAll("td")??[]],m=L(p[0]),f=Pr.exec(m);o.push({tr:n,protocolo:f?.[2]??"",tipo:f?.[1]??m,numeroSei:L(n.querySelector("td.resTituloDireita"))||L(p[1]),trecho:L(t[1]?.querySelector("td")),unidade:L(c[0]?.querySelector("a")),usuario:L(c[1]?.querySelector("a")),data:L(c[2]).replace(/^Data:\s*/,""),linkProcesso:U(e,s?.getAttribute("href")),linkDocumento:U(e,i?.getAttribute("href")),linkAnexo:U(e,l?.getAttribute("href")),elDocumento:i,elAnexo:l})}return o}function re(e){return e.querySelector("#conteudo table.pesquisaResultado")?kr(e):Ir(e)}function So(e){return e.querySelector('input[name="rdoPesquisarEm"]:checked')?.getAttribute("value")==="P"}function wo(e){return e?["Processo","Tipo","Unidade Geradora","Usu\xE1rio","Data","Link do Processo"]:["Processo","Tipo","N\xFAmero SEI","Descri\xE7\xE3o","Unidade Geradora","Usu\xE1rio","Data","Link do Processo","Link do Documento"]}function Mo(e,o){let r=e.trecho.replace(/;/g,",");return o?[e.protocolo,e.tipo,e.unidade,e.usuario,e.data,e.linkProcesso??""]:[e.protocolo,e.tipo,e.numeroSei,r,e.unidade,e.usuario,e.data,e.linkProcesso??"",e.linkDocumento??e.linkAnexo??""]}function te(e,o){return R(e).split("").filter(t=>t.charCodeAt(0)>=32&&!'<>:"/\\|?*'.includes(t)).join("").trim().slice(0,120)||o}function Lo(e){let o=r=>{let t=/^[=+\-@\t\r]/.test(r)?`'${r}`:r;return/[;"\n\r]/.test(t)?`"${t.replace(/"/g,'""')}"`:t};return`\uFEFF${e.map(r=>r.map(o).join(";")).join(`\r
`)}`}function I(e){return R(e.textContent??"")}function Or(e){return e.classList.contains("spro-filtro")||e.classList.contains("notCopy")||e.hasAttribute("hidden")?!1:e.style?.display!=="none"}function Ee(e){let o=[...e.querySelectorAll("tr")].filter(Or),r=o.find(i=>i.children.length>0&&[...i.children].every(l=>l.tagName==="TH")),t=r?[...r.children].map(I):[],n=o.filter(i=>i!==r&&[...i.children].some(l=>l.tagName==="TD")).map(i=>[...i.children].map(I)),a=Math.max(t.length,...n.map(i=>i.length),0),s=[];for(let i=0;i<a;i++)n.some(l=>(l[i]??"")!=="")&&s.push(i);return n=n.map(i=>s.map(l=>i[l]??"")),{titulos:s.map(i=>t[i]??""),linhas:n}}function ne(e){return Lo([e.titulos,...e.linhas])}function Hr(e){return[e.titulos,...e.linhas].map(o=>o.join("	")).join(`\r
`)}var Nr="border: 1px solid #b0b0b0; padding: 4px 8px; vertical-align: top; text-align: left;";function Rr(e,o,r=""){let t=e.createElement("table");if(t.setAttribute("style","border-collapse: collapse; font-family: Arial, Helvetica, sans-serif; font-size: 10pt;"),r){let a=e.createElement("caption");a.setAttribute("style","text-align: left; font-weight: bold; padding: 0 0 4px 0;"),a.textContent=r,t.append(a)}let n=(a,s)=>{let i=e.createElement("tr");for(let l of a){let p=e.createElement(s);p.setAttribute("style",`${Nr} font-weight: ${s==="th"?"bold":"normal"};`),p.textContent=l,i.append(p)}return i};o.titulos.some(Boolean)&&t.append(n(o.titulos,"th"));for(let a of o.linhas)t.append(n(a,"td"));return t.outerHTML}async function ae(e,o,r,t,n=""){let a=Hr(o);if(r.write&&t)try{return await r.write([new t({"text/html":new Blob([Rr(e,o,n)],{type:"text/html"}),"text/plain":new Blob([a],{type:"text/plain"})})]),"rico"}catch{}return await r.writeText(a),"texto"}function Co(e,o,r="tabela"){let t=oe(e.querySelector(".infraBarraLocalizacao")?.textContent??"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),n=s=>String(s).padStart(2,"0"),a=`${o.getFullYear()}${n(o.getMonth()+1)}${n(o.getDate())}_${n(o.getHours())}${n(o.getMinutes())}${n(o.getSeconds())}`;return`${t||r}_SEIPro_${a}.csv`}var _r=2e3,Do="infraDocBaixado";function qo(e){let o=So(e);return{titulos:wo(o),linhas:re(e).map(r=>Mo(r,o))}}function zr(e,o,r,t){t();let n=ve(),a=y("iframe",{class:"spro-vis-quadro",src:r.href,title:r.titulo}),s=null,i=[];r.anexo||i.push(y("button",{type:"button",class:"spro-botao",onclick:()=>a.contentWindow?.print()},H("imprimir",14)," Imprimir")),i.push(y("button",{type:"button",class:"spro-botao",onclick:()=>{if(r.anexo){let p=y("a",{href:r.href,download:r.nomeArquivo});e.body.append(p),p.click(),p.remove();return}let l=a.contentDocument?.documentElement?.outerHTML;l&&B(`${r.nomeArquivo}.html`,`\uFEFF<!DOCTYPE html>${l}`,"text/html;charset=utf-8")}},H("baixar",14)," Baixar"),y("button",{type:"button",class:"spro-botao",onclick:()=>o.open(r.href,"_blank","noopener")},H("novaAba",14)," Abrir em nova aba")),s=n({titulo:r.titulo||"Visualiza\xE7\xE3o r\xE1pida",icone:"olho",largura:960,conteudo:y("div",{class:"spro-vis"},a,y("div",{class:"spro-dialogo-rodape"},...i))})}function Se(e,o,r){let t=0;for(let n of re(e)){let a=[[n.elDocumento,n.linkDocumento,!1],[n.elAnexo,n.linkAnexo,!0]];for(let[s,i,l]of a){if(!s||!i||s.nextElementSibling?.classList.contains("quickview"))continue;let p=[n.numeroSei,n.protocolo].filter(Boolean).join(" - "),d=y("a",{class:"quickview",role:"button",tabindex:"0",title:"Visualiza\xE7\xE3o r\xE1pida","aria-label":"Visualiza\xE7\xE3o r\xE1pida",onclick:c=>{c.preventDefault(),$r(n.tr),zr(e,o,{titulo:p,href:i,anexo:l,nomeArquivo:te(p,"documento")},r)},onkeydown:c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),c.currentTarget.click())}},H("olho",14));s.after(d),t+=1}}return t}function $r(e){for(let o of e.closest("table")?.querySelectorAll("tr.infraTrAcessada")??[])o.classList.remove("infraTrAcessada");e.classList.add("infraTrAcessada")}function Po(e){return e.filter(o=>!o.tr.classList.contains(Do)&&(o.linkDocumento||o.linkAnexo))}function Br(e){return/<title[^>]*>([\s\S]*?)<\/title>/i.exec(e)?.[1]??""}async function Ur(e,o){let r={baixados:0,falhas:0,parou:!1},t=!0;for(let n of Po(e)){t||await o.esperar(_r),t=!1,o.estado(n,"baixando");try{if(n.linkDocumento){let a=await o.obterHtml(n.linkDocumento);o.salvarHtml(te(Br(a)||n.numeroSei,`documento_${n.numeroSei||r.baixados+1}`),a)}else n.linkAnexo&&o.salvarAnexo(n.linkAnexo,te(n.elAnexo?.textContent??"",`anexo_${n.numeroSei||r.baixados+1}`));n.tr.classList.add(Do,"infraTrAcessada"),o.estado(n,"baixado"),r.baixados+=1}catch(a){if(o.estado(n,"erro"),r.falhas+=1,o.pararSe?.(a)){r.parou=!0;break}}}return r}function Ae(e,o,r=1500){let t=e.querySelector(".text"),n=t?.textContent??"";t&&(t.textContent=o),setTimeout(()=>{t&&(t.textContent=n)},r)}function Fr(e){let{doc:o,win:r}=e,t=o.querySelector("#conteudo .pesquisaBarra"),n=t??o.querySelector("#conteudo table.resultado")?.parentElement??null;if(!n||o.querySelector(".spro-pesquisa-ferramentas"))return;let a=(i,l,p)=>y("button",{type:"button",class:"spro-tabela-botao",onclick:d=>void p(d.currentTarget)},H(l,12),y("span",{class:"text"},i)),s=y("div",{class:"spro-pesquisa-ferramentas"},a("Baixar Lista","baixar",i=>{B(`Pesquisa_SEIPro_${jr(new Date)}.csv`,ne(qo(o)),"text/csv;charset=utf-8"),Ae(i,"Lista baixada...")}),a("Copiar","copiar",async i=>{await ae(o,qo(o),navigator.clipboard,typeof ClipboardItem>"u"?void 0:ClipboardItem),Ae(i,"Copiado...")}),a("Baixar Documentos","baixar",async i=>{let l=re(o),p=Po(l);if(!p.length||(e.usarBase(),!await Eo(ve())(`Baixar ${p.length} documento(s) desta p\xE1gina de resultados? O SEI Pro abre um por vez, com 2 segundos entre eles, como se voc\xEA os abrisse um a um.`,"Baixar")))return;let m=K(r.location.href),f=await Ur(l,{obterHtml:async u=>(await m.obter(u)).html,salvarHtml:(u,h)=>B(`${u}.html`,`\uFEFF${h}`,"text/html;charset=utf-8"),salvarAnexo:(u,h)=>{let x=y("a",{href:u,download:h});o.body.append(x),x.click(),x.remove()},esperar:u=>new Promise(h=>setTimeout(h,u)),estado:(u,h)=>Vr(o,u,h),pararSe:u=>u?.codigo==="SEI_SESSAO_EXPIRADA"});Ae(i,f.falhas?`Baixados ${f.baixados}, ${f.falhas} com erro`:`Baixados ${f.baixados}`,4e3)}));t?t.append(s):n.prepend(s)}function Vr(e,o,r){let t=o.elDocumento??o.elAnexo;if(!t)return;let n=t.parentElement?.querySelector(".downloadview");n||(n=e.createElement("a"),n.className="downloadview",t.parentElement?.append(n)),n.setAttribute("data-estado",r),n.title=r==="baixando"?"Baixando documento...":r==="baixado"?"Documento baixado":"Erro ao baixar documento",n.textContent=r==="baixando"?" \u23F3":r==="baixado"?" \u2713":" \u26A0"}function jr(e){let o=r=>String(r).padStart(2,"0");return`${e.getFullYear()}${o(e.getMonth()+1)}${o(e.getDate())}_${o(e.getHours())}${o(e.getMinutes())}${o(e.getSeconds())}`}function Gr(e,o){let r=e.querySelector("#conteudo table.resultado");!r||e.querySelector("#conteudo table.pesquisaResultado")||o.name!==""||o.scrollTo({top:r.getBoundingClientRect().top+o.scrollY-50})}function To(e){let{doc:o,win:r}=e;o.querySelector("#frmPesquisaProtocolo, #seiSearch")&&o.querySelector("#conteudo table.pesquisaResultado, #conteudo table.resultado")&&(Fr(e),Se(o,r,e.usarBase),Gr(o,r))}var we="table.pesquisaResultado",Wr="table.resultado",ko=120;function Xr(e){return e.querySelector(we)?"div.pesquisaPaginas":"div.paginas"}async function Jr(e,o,r,t){if(!bo(e))return!1;let n=xe(e);if(n===null)return!1;let a=e.querySelector(we)?we:Wr,s=Xr(e),i=e.querySelector(s),l=e.createElement("label");l.className="loadRemovePag",l.textContent="Carregando...",i?.append(l);try{let p=await o({hdnInicio:String(n)}),d=[...p.querySelectorAll(a)];if(!d.length)return!1;let c=[...e.querySelectorAll(a)].pop();for(let f of d)c?.after(f),c=f;let m=p.querySelector(s);return m&&i&&i.replaceWith(m),Se(e,t,r),!0}finally{l.remove()}}function Io(e){let{doc:o,win:r,config:t}=e;if(!t.rolagemInfinita||t.consultasBloqueadas||!o.querySelector("#frmPesquisaProtocolo, #seiSearch")||Q(r))return;let n=o.querySelector("#seiSearch")?"#seiSearch":"#frmPesquisaProtocolo",a=he(o,r,n),s=new Set,i=!1,l=async p=>{let d=p.target,c=d===o?o.documentElement:d;if(!(d===o?r.scrollY+r.innerHeight>=o.documentElement.scrollHeight-ko:c.scrollTop+c.clientHeight>=c.scrollHeight-ko)||i)return;let f=xe(o);if(!(f===null||s.has(f))){s.add(f),i=!0;try{await Jr(o,a,e.usarBase,r)}catch(u){console.warn("[SEI Pro] rolagem infinita:",u)}finally{i=!1}}};return o.addEventListener("scroll",l,!0),()=>o.removeEventListener("scroll",l,!0)}function j(e){return R(oe(e)).toLowerCase()}var Yr=/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/;function ie(e){let o=Yr.exec(e);if(!o)return Number.NaN;let[,r,t,n,a="00",s="00",i="00"]=o;return+`${n}${t}${r}${a}${s}${i}`}function Me(e){let o=ye(e).trim().replace(/%$/,"").trim();return/^-?\d{1,3}(\.\d{3})*(,\d+)?$|^-?\d+(,\d+)?$/.test(o)?Number(o.replace(/\./g,"").replace(",",".")):Number.NaN}function Ce(e,o){let r=o.map(t=>t.trim()).filter(Boolean);return/\bdata\b/i.test(j(e))&&r.some(t=>!Number.isNaN(ie(t)))?"data":r.length===0?"texto":r.every(t=>!Number.isNaN(ie(t)))?"data":r.every(t=>!Number.isNaN(Me(t)))?"numero":"texto"}var Kr=new Intl.Collator("pt-BR",{numeric:!0,sensitivity:"base"});function Zr(e,o,r,t){let n=t==="asc"?1:-1;if(r==="texto"){let p=e.trim(),d=o.trim();return!p||!d?p===d?0:p?-1:1:n*Kr.compare(p,d)}let a=r==="data"?ie(e):Me(e),s=r==="data"?ie(o):Me(o),i=Number.isNaN(a),l=Number.isNaN(s);return i||l?i===l?0:i?1:-1:n*(a-s)}function Oo(e,o,r,t){return e.map((n,a)=>a).sort((n,a)=>Zr(e[n]?.[o]??"",e[a]?.[o]??"",r,t)||n-a)}function Ho(e){return e===null?"asc":e==="asc"?"desc":null}function No(e,o){return o.every((r,t)=>{let n=j(r);return n===""||j(e[t]??"").includes(n)})}function Ro(e,o){return e.replace(/\d+/,String(o))}var Le="spro-tabelas-estado";function _o(e,o){try{let t=JSON.parse(e.getItem(Le)??"{}")[o];if(!t||typeof t!="object")return null;let n=t.sentido==="asc"||t.sentido==="desc"?t.sentido:null,a=typeof t.coluna=="number"&&Number.isInteger(t.coluna)&&t.coluna>=0&&n?t.coluna:null,s=Array.isArray(t.filtros)?t.filtros.map(i=>typeof i=="string"?i:""):[];return{coluna:a,sentido:a===null?null:n,filtros:s}}catch{return null}}function zo(e,o,r){let t={};try{let a=JSON.parse(e.getItem(Le)??"{}");a&&typeof a=="object"&&!Array.isArray(a)&&(t=a)}catch{t={}}r.coluna===null&&r.filtros.every(a=>!a)?delete t[o]:t[o]=r,e.setItem(Le,JSON.stringify(t))}function $o(e,o){return e<=o?[e,o]:[o,e]}function Qr(e){let o=null,r=()=>[...e.querySelectorAll('input[type="checkbox"]')].filter(n=>!n.disabled&&!n.closest("[hidden], tr[style*='display: none'], tr[style*='display:none']")),t=n=>{let a=n.target;if(!(!a||a.tagName!=="INPUT"||a.type!=="checkbox")){if(n.shiftKey&&o&&o!==a){let s=r(),i=s.indexOf(o),l=s.indexOf(a);if(i!==-1&&l!==-1){let[p,d]=$o(i,l),c=a.checked;for(let m of s.slice(p,d+1))m!==a&&m.checked!==c&&m.click()}}o=a}};return e.addEventListener("click",t),()=>e.removeEventListener("click",t)}function Bo({doc:e}){if(!e.querySelector("#frmPesquisaProtocolo, #seiSearch, #frmProcedimentoControlar"))return Qr(e)}var et="#divInfraAreaTabela table.infraTable, #frmEstatisticas table.infraTable",ot=".tabelaControle, #tblTipoProcedimento";function rt(e){let o=[...e.querySelectorAll("tr")].filter(i=>i.closest("table")===e),r=o.find(i=>i.children.length>0&&[...i.children].every(l=>l.tagName==="TH"));if(!r)return null;let t=o.filter(i=>i!==r&&!i.classList.contains("spro-filtro")&&[...i.children].some(l=>l.tagName==="TD"));if(t.length<2)return null;let n=r.children.length;if(!t.every(i=>i.children.length===n&&[...i.children].every(l=>!l.hasAttribute("colspan")&&!l.hasAttribute("rowspan")))||[...r.children].some(i=>i.hasAttribute("colspan")))return null;let s=t[0].parentElement;return t.some(i=>i.parentElement!==s)?null:{cabecalho:r,titulos:[...r.children],corpo:t,pai:s}}function tt(e,o,r){return!!e.querySelector("#lnkInfraCheck, input[type=checkbox]")||o.every(t=>!!t.children[r]?.querySelector("input[type=checkbox]")&&I(t.children[r])==="")}function nt(e,o,r,t){return`${/[?&]acao=([^&]+)/.exec(o.location.search)?.[1]??o.location.pathname}#${r.id||`t${t}`}`}function at(e,o,r,t,n){let a=rt(r);if(!a)return()=>{};r.setAttribute("data-spro-tabela","1");let s=nt(e,o,r,t),i=a.corpo.map(g=>[...g.children].map(I)),l=[...a.corpo],p=a.titulos.map((g,v)=>!tt(g,a.corpo,v)),d=a.titulos.map((g,v)=>Ce(I(g),i.map(b=>b[v]??""))),c=a.titulos.map(()=>""),m=null,f=null,u=r.querySelector("caption"),h=u?.textContent??"",x=e.createElement("tr");x.className="spro-filtro",x.hidden=!0;let E=[];a.titulos.forEach((g,v)=>{let b=e.createElement("td");if(p[v]){let w=e.createElement("input");w.type="text",w.setAttribute("aria-label",`Filtrar ${I(g)}`),w.addEventListener("input",()=>{c[v]=w.value,C(),M()}),b.append(w),E[v]=w}x.append(b)}),a.cabecalho.after(x);let M=()=>zo(n,s,{coluna:m,sentido:f,filtros:[...c]}),C=()=>{let g=l.map((q,D)=>D);m!==null&&f&&(g=Oo(i,m,d[m],f));let v=0,b=0;for(let q of g){let D=l[q];a.pai.append(D);let se=No(i[q],c);D.hidden=!se;for(let Pe of D.querySelectorAll("input[type=checkbox]"))Pe.disabled=!se||Pe.hasAttribute("data-spro-desligada");se&&(v+=1,(D.classList.contains("infraTrClara")||D.classList.contains("infraTrEscura"))&&(D.classList.toggle("infraTrClara",b%2===0),D.classList.toggle("infraTrEscura",b%2===1)),b+=1)}a.cabecalho.after(x);let w=c.some(q=>j(q)!=="");u&&(u.textContent=w?Ro(h,v):h),a.titulos.forEach((q,D)=>{q.classList.toggle("spro-ord-asc",m===D&&f==="asc"),q.classList.toggle("spro-ord-desc",m===D&&f==="desc"),m===D&&f?q.setAttribute("aria-sort",f==="asc"?"ascending":"descending"):q.removeAttribute("aria-sort")})},S=g=>{let v=g.target,b=v.closest("th");if(!b||b.parentElement!==a.cabecalho)return;let w=a.titulos.indexOf(b);if(w<0||!p[w]||v.closest("a, button, input, select"))return;f=Ho(m===w?f:null),m=f?w:null,C(),M()};a.cabecalho.addEventListener("click",S);let F=()=>{let g=new Set(l),v=[...r.querySelectorAll("tr")].filter(b=>b.closest("table")===r&&!g.has(b)&&b!==a.cabecalho&&!b.classList.contains("spro-filtro")&&[...b.children].some(w=>w.tagName==="TD"));for(let b of v)l.push(b),i.push([...b.children].map(I));d=a.titulos.map((b,w)=>Ce(I(b),i.map(q=>q[w]??""))),h=u?.textContent??"",C()};r.addEventListener("spro-linhas-acrescentadas",F),a.titulos.forEach((g,v)=>{p[v]&&(g.classList.add("spro-ordenavel"),g.setAttribute("title","Clique para ordenar"))});let O=e.createElement("div");O.className="spro-tabela-barra";let _=(g,v)=>{let b=e.createElement("button");return b.type="button",b.className="spro-tabela-botao",b.textContent=g,b.addEventListener("click",()=>void v(b)),b},z=(g,v,b)=>{g.textContent=b,setTimeout(()=>{g.textContent=v},1500)},De=_("Pesquisar",g=>{let v=x.hidden;if(x.hidden=!v,g.classList.toggle("spro-ativo",v),v)E.find(Boolean)?.focus();else{c.fill("");for(let b of E)b&&(b.value="");C(),M()}});O.append(_("Baixar",g=>{B(Co(e,new Date),ne(Ee(r)),"text/csv;charset=utf-8"),z(g,"Baixar","Baixado...")}),_("Copiar",async g=>{await ae(e,Ee(r),navigator.clipboard,typeof ClipboardItem>"u"?void 0:ClipboardItem,I(u??e.createElement("i"))),z(g,"Copiar","Copiado...")}),De),r.before(O);let N=_o(n,s);return N&&(N.coluna!==null&&N.coluna<a.titulos.length&&p[N.coluna]&&(m=N.coluna,f=N.sentido),N.filtros.forEach((g,v)=>{v<c.length&&E[v]&&g&&(c[v]=g,E[v].value=g)}),c.some(Boolean)&&(x.hidden=!1,De.classList.add("spro-ativo"))),C(),()=>{a.cabecalho.removeEventListener("click",S),r.removeEventListener("spro-linhas-acrescentadas",F),x.remove(),O.remove();for(let g of l)g.hidden=!1,a.pai.append(g)}}function Uo({doc:e,win:o,config:r}){if(!r.ordenarTabelas||e.querySelector("#frmPesquisaProtocolo, #seiSearch"))return;let n=[...e.querySelectorAll(et)].filter(a=>!a.matches(ot)).map((a,s)=>at(e,o,a,s,o.localStorage));return()=>{for(let a of n)a()}}var qe=chrome.runtime.getManifest();Ne(document,window,{lerDataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues,estilo:ke,estiloBase:Te,versao:qe.version,nomeDaExtensao:qe.short_name??qe.name},[Qe,We,Uo,Bo,To,Io,ho]).catch(e=>console.warn("[SEI Pro] telas do SEI:",e));})();
