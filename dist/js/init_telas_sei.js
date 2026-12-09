/* GERADO por telas-sei/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var eo=`/*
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
`;var ro=`/* Itens do SEI Pro no menu (menu.ts): mesma margem dos itens nativos, e o \xEDcone n\xE3o encolhe quando o texto quebra. */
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
`;function Vo(o){let e=o.head?.querySelector(":scope > meta");return!!e&&e.getAttribute("name")==="seipro-modulo"}function to(o,e){return Vo(o)?e.SEIPRO_MODULO===void 0:!1}function H(o,e){let t=o;if(typeof o=="string"){if(!o.trim())return;try{t=JSON.parse(o)}catch{return}}return!Array.isArray(t)||t.length===0?void 0:t.map(a=>a?.configGeral).find(Array.isArray)?.find(a=>a?.name===e)?.value}function v(o,e){let t=H(o,e);return!(t===!1||t===0||t==="")}function L(o,e){let t=H(o,e);return t===!0||t===1||t==="1"}var Fo=[".sp.gov.br",".antt.gov.br"];function _o(o,e){return L(o,"disablequery")?!0:Fo.some(t=>e.includes(t))?v(o,"disablequery"):!1}function F(o,e){let t=H(o,e);return typeof t=="string"?t.trim():""}function no(o,e){let t=v(o,"newdocsigilo")?F(o,"newdocsigilo"):"",[r="",a=""]=t.includes("|")?t.split("|"):[];return{ordenarTabelas:v(o,"ordernartabela"),rolagemInfinita:L(o,"rolageminfinita"),removerPaginacao:L(o,"removepaginacao"),caixasInteligentes:L(o,"substituiselecao"),trocaUnidade:L(o,"trocaunidade"),coresMarcadores:v(o,"coresmarcadores"),ordenarMenu:v(o,"ordenarmenu"),menuHistorico:v(o,"historicoproc"),menuPdf:v(o,"ferramentaspdf"),menuLote:v(o,"proclote"),consultasBloqueadas:_o(o,e),novoProcesso:{ligado:v(o,"newdocdefault"),publico:v(o,"newdocnivel"),observacoes:F(o,"newdocobs"),especificacao:F(o,"newdocespec"),sigilo:r&&a?{hipotese:r,nivel:a}:null,unidadeInteressada:v(o,"newproc_selfunidade")}}}var I="data-seipro-telas-sei";function jo(o,e){if(!e.trim()||o.querySelector(`style[${I}]`)||!o.head)return;let t=o.createElement("style");t.setAttribute(I,"estilo"),t.textContent=e,o.head.append(t)}async function ao(o,e,t,r){if(to(o,e))return;let a=o.documentElement;if(!a||a.hasAttribute(I))return;a.setAttribute(I,"1");let n;try{n=await t.lerDataValues()}catch{n=void 0}let i=no(n,e.location.host);jo(o,t.estilo);for(let s of r)try{s({doc:o,win:e,config:i,deps:t})}catch(l){console.warn("[SEI Pro] telas do SEI:",l)}}var Go={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function Jo(o,e){let t=o[e],r="";for(e+=1;e<o.length;){let a=o[e];if(a==="\\"){let n=o[e+1];if(n==="u"&&/^[0-9a-fA-F]{4}$/.test(o.slice(e+2,e+6))){r+=String.fromCharCode(parseInt(o.slice(e+2,e+6),16)),e+=6;continue}r+=Go[n]??n,e+=2;continue}if(a===t)return[r,e+1];r+=a,e+=1}return[r,e]}function Wo(o,e){let t=[],r=e;for(;r<o.length;){let a=o[r];if(a===")")return[t,r+1];if(a===","||/\s/.test(a)){r+=1;continue}if(a==='"'||a==="'"){let[s,l]=Jo(o,r);t.push(s),r=l;continue}let n=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(o.slice(r,r+32));if(n){let s=n[1];t.push(s==="null"?null:s==="true"?!0:s==="false"?!1:Number(s)),r+=s.length;continue}let i=0;for(;r<o.length;){let s=o[r];if(s==="(")i+=1;else if(s===")"){if(i===0)break;i-=1}else if(s===","&&i===0)break;r+=1}t.push(null)}return[t,r]}function so(o,e){let t=[],r=new RegExp(`\\b${e}\\(`,"g");for(let a of o.matchAll(r)){let[n]=Wo(o,a.index+a[0].length);t.push(n)}return t}var Yo=[["preto","#000000"],["branco","#fbfbfe"],["cinza","#c0c0c0"],["vermelho","#ed1c24"],["amarelo","#fff201"],["verde","#0aff00"],["azul","#4285f4"],["rosa","#ff1cae"],["roxo","#68329b"],["ciano","#09ffff"]],Zo=["branco","amarelo"],io=/#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z])/i;function Ko(o){let e=o.split(/[?#]/)[0]??"";return e.slice(e.lastIndexOf("/")+1).toLowerCase()}function k(o){return io.exec(o)?.[0]??null}function lo(o){return o.replace(new RegExp(io.source,"gi"),"").replace(/\s+/g," ").trim()}function _(o,e){let t=Ko(o);if(!t)return null;let r=null;for(let[a,n]of Yo)t.includes(a)&&(r=n);return r=k(e)??r,r?{cor:r,sombra:Zo.some(a=>t.includes(a))}:null}var co="data-spro-cor";function fo(o,e,t){(o.getAttribute(co)!==e||o.getAttribute("data-color")!=="true")&&(o.style.color=e,o.setAttribute("data-color","true"),o.setAttribute(co,e)),t?o.setAttribute("data-shadow","true"):o.hasAttribute("data-shadow")&&o.removeAttribute("data-shadow")}function Xo(o,e){let t=o.getAttribute("onmouseover");if(t){let r=so(t,"infraTooltipMostrar")[0]?.[1];return typeof r=="string"?r:""}return e.getAttribute("title")??o.getAttribute("title")??""}function N(o,e){let t=o.querySelector("img");if(!t)return!1;let r=_(t.getAttribute("src")??"",e??Xo(o,t));return r?(fo(o,r.cor,r.sombra),!0):!1}function Qo(o){for(let e of o.querySelectorAll('#frmMarcadorLista td:nth-child(2) a[href="#"]')){let t=e.closest("td")?.nextElementSibling?.textContent??"";N(e,t)}}function po(o,e){for(let t of o.querySelectorAll(`${e} a.dd-option, ${e} a.dd-selected`)){let r=t.querySelector(".dd-option-text, .dd-selected-text")?.textContent??"";N(t,r)}}function oe(o){for(let e of o.querySelectorAll('#frmProcedimentoControlar #tblMarcadores img[src*="marcador_"]')){let t=e.closest("td"),r=t?.nextElementSibling?.textContent?.trim()??"",a=_(e.getAttribute("src")??"",r);if(!a)continue;let n=e.parentElement?.classList.contains("tagUserColorPro")?e.parentElement:null;if(!n){n=o.createElement("span"),n.className="tagUserColorPro",e.before(n),n.append(e),r&&!e.getAttribute("title")&&e.setAttribute("title",r);let i=t?.nextElementSibling;i&&k(r)&&(i.textContent=lo(r))}fo(n,a.cor,a.sombra)}}function uo(o){if(!!!o.querySelector("#divArvore"))for(let t of o.querySelectorAll('a[href*="andamento_marcador_gerenciar"]'))N(t);Qo(o),po(o,"#selStaIcone"),po(o,"#selMarcador"),oe(o);for(let t of o.querySelectorAll("#btnLiberarMarcador"))N(t)}function ee(o,e){let t=k(o);return t?o.replace(t,e):`${o} ${e}`.trim()}function re(o){let e=o.querySelector("#frmMarcadorCadastro #txtNome");if(!e||o.getElementById("sproCorMarcador"))return null;let t=k(e.value),r=o.createElement("label");r.id="lblUserColor",r.className="infraLabelOpcional",r.setAttribute("for","sproCorMarcador"),r.style.display="block",r.textContent="Cor Personalizada:";let a=o.createElement("input");a.type="color",a.id="sproCorMarcador",t&&t.length===7&&(a.value=t.toLowerCase()),a.addEventListener("input",()=>{e.value=ee(e.value,a.value)});let n=o.createElement("div");return n.style.cssText="position:absolute;top:0;left:63%",n.append(r,a),e.after(n),a}function mo({doc:o,config:e}){if(!e.coresMarcadores)return()=>{};re(o),uo(o);let t=!1,r=new MutationObserver(()=>{t||(t=!0,setTimeout(()=>{t=!1,uo(o)},150))});return o.querySelector("#frmMarcadorCadastro, #frmGerenciarMarcador")&&r.observe(o.body,{childList:!0,subtree:!0}),()=>r.disconnect()}var j="optionsPro",bo="orderMenuSEI";function U(o){return(o??"").replace(/\s+/g," ").trim()}function go(o){try{let t=JSON.parse(o.getItem(j)??"{}")?.[bo];if(!Array.isArray(t))return[];let r=new Set;for(let a of t){let n=typeof a=="string"?U(a):"";n&&r.add(n)}return[...r]}catch{return[]}}function xo(o,e){let t={};try{let r=JSON.parse(o.getItem(j)??"{}");r&&typeof r=="object"&&!Array.isArray(r)&&(t=r)}catch{t={}}t[bo]=[...e],o.setItem(j,JSON.stringify(t))}function ho(o,e){let t=new Set(o),r=e.filter(n=>t.has(n)),a=new Set(r);return[...r,...o.filter(n=>!a.has(n))]}var vo="http://www.w3.org/2000/svg",te={link:{caminho:"M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z",viewBox:"0 0 24 24"},historico:{caminho:"M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3",viewBox:"0 0 24 24"},pdf:{caminho:"M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z",viewBox:"0 0 24 24"},lote:{caminho:"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z",viewBox:"-1 -1 26 26"}};function ne(o,e){let t=[{id:"pesquisaLinkPermanentePro",rotulo:"Pesquisar Link Permanente",icone:"link"}];return o.menuHistorico&&t.push({id:"historicoProcessosPro",rotulo:"Hist\xF3rico de Processos Visitados",icone:"historico"}),o.menuPdf&&e&&t.push({id:"ferramentasPdfPro",rotulo:"Ferramentas de PDF",icone:"pdf",href:e}),o.menuLote&&t.push({id:"processosLotePro",rotulo:"Processos em Lote",icone:"lote"}),t}function ae(o){let e=o.querySelector("#divInfraSidebarMenu ul#infraMenu");if(e)return{lista:e,novo:!0};let t=o.querySelector("#divInfraAreaTelaE #main-menu");return t?{lista:t,novo:!1}:null}function se(o,e){let{caminho:t,viewBox:r}=te[e],a=o.createElementNS(vo,"svg");a.setAttribute("class","iconMenuPro"),a.setAttribute("width","24"),a.setAttribute("height","24"),a.setAttribute("viewBox",r),a.setAttribute("aria-hidden","true");let n=o.createElementNS(vo,"path");return n.setAttribute("fill","currentColor"),n.setAttribute("d",t),a.append(n),a}function ie(o,e,t){if(e.lista.querySelector("#pesquisaLinkPermanentePro"))return!1;for(let r of t){let a=o.createElement("a");a.id=r.id,a.className="newLinksMenuPro",r.href&&(a.setAttribute("href",r.href),a.setAttribute("target","_blank"),a.setAttribute("rel","noopener")),e.novo&&a.append(se(o,r.icone));let n=o.createElement("span");n.textContent=r.rotulo,a.append(n);let i=o.createElement("li");i.append(a),e.lista.append(i)}return!0}function P(o){return U(o.querySelector("a")?.textContent)}function le(o,e){let t=[...o.children].filter(n=>n.tagName==="LI"),r=new Map;for(let n of t){let i=P(n);i&&!r.has(i)&&r.set(i,n)}let a=ho([...r.keys()],e);for(let n of a)o.append(r.get(n));for(let n of t)P(n)||o.append(n)}function ce(o,e,t){let r=null,a=()=>[...e.children].filter(u=>u.tagName==="LI"),n=u=>{let p=u.target;for(;p&&p.parentElement!==e;)p=p.parentElement;return p&&p.tagName==="LI"?p:null},i=u=>{let p=n(u);p&&(r=p,p.classList.add("spro-menu-arrastando"),u.dataTransfer?.setData("text/plain",P(p)),u.dataTransfer&&(u.dataTransfer.effectAllowed="move"))},s=u=>{if(!r)return;let p=n(u);if(!p||p===r)return;u.preventDefault();let b=p.getBoundingClientRect();u.clientY>b.top+b.height/2?p.after(r):p.before(r)},l=u=>{r&&(u.preventDefault(),r.classList.remove("spro-menu-arrastando"),r=null,xo(t,a().map(P).filter(Boolean)))},m=()=>{r?.classList.remove("spro-menu-arrastando"),r=null};for(let u of a())u.setAttribute("draggable","true");return e.addEventListener("dragstart",i),e.addEventListener("dragover",s),e.addEventListener("drop",l),e.addEventListener("dragend",m),()=>{e.removeEventListener("dragstart",i),e.removeEventListener("dragover",s),e.removeEventListener("drop",l),e.removeEventListener("dragend",m);for(let u of a())u.removeAttribute("draggable")}}function pe(o,e,t){let r=o.querySelector('#divInfraBarraSistemaE img[src*="sei_logo"], #divInfraBarraSistemaPadraoE img[src*="sei_logo"]');if(!r||r.classList.contains("versionSEIPro")||!e||!t)return!1;let a=r.getAttribute("title")??"";return r.setAttribute("title",`${a} (${e}: Vers\xE3o ${t})`.trim()),r.classList.add("versionSEIPro"),!0}function de(){try{return chrome.runtime.getURL("html/ferramentas-pdf.html")}catch{return null}}function yo({doc:o,config:e,deps:t}){pe(o,t.nomeDaExtensao,t.versao);let r=ae(o);r&&(ie(o,r,ne(e,de())),e.ordenarMenu&&(le(r.lista,go(localStorage)),ce(o,r.lista,localStorage)))}var ue=new RegExp("\xA0","g"),fe=new RegExp("[\u0300-\u036F]","g");function G(o){return o.replace(ue," ")}function O(o){return o.normalize("NFD").replace(fe,"")}function z(o){return G(o).replace(/\s+/g," ").trim()}function S(o){return z(O(o)).toLowerCase()}var me=/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/;function R(o){let e=me.exec(o);if(!e)return Number.NaN;let[,t,r,a,n="00",i="00",s="00"]=e;return+`${a}${r}${t}${n}${i}${s}`}function J(o){let e=G(o).trim().replace(/%$/,"").trim();return/^-?\d{1,3}(\.\d{3})*(,\d+)?$|^-?\d+(,\d+)?$/.test(e)?Number(e.replace(/\./g,"").replace(",",".")):Number.NaN}function Mo(o,e){let t=e.map(r=>r.trim()).filter(Boolean);return/\bdata\b/i.test(S(o))&&t.some(r=>!Number.isNaN(R(r)))?"data":t.length===0?"texto":t.every(r=>!Number.isNaN(R(r)))?"data":t.every(r=>!Number.isNaN(J(r)))?"numero":"texto"}var be=new Intl.Collator("pt-BR",{numeric:!0,sensitivity:"base"});function ge(o,e,t,r){let a=r==="asc"?1:-1;if(t==="texto"){let m=o.trim(),u=e.trim();return!m||!u?m===u?0:m?-1:1:a*be.compare(m,u)}let n=t==="data"?R(o):J(o),i=t==="data"?R(e):J(e),s=Number.isNaN(n),l=Number.isNaN(i);return s||l?s===l?0:s?1:-1:a*(n-i)}function wo(o,e,t,r){return o.map((a,n)=>n).sort((a,n)=>ge(o[a]?.[e]??"",o[n]?.[e]??"",t,r)||a-n)}function Eo(o){return o===null?"asc":o==="asc"?"desc":null}function Co(o,e){return e.every((t,r)=>{let a=S(t);return a===""||S(o[r]??"").includes(a)})}function Lo(o,e){return o.replace(/\d+/,String(e))}var W="spro-tabelas-estado";function Ao(o,e){try{let r=JSON.parse(o.getItem(W)??"{}")[e];if(!r||typeof r!="object")return null;let a=r.sentido==="asc"||r.sentido==="desc"?r.sentido:null,n=typeof r.coluna=="number"&&Number.isInteger(r.coluna)&&r.coluna>=0&&a?r.coluna:null,i=Array.isArray(r.filtros)?r.filtros.map(s=>typeof s=="string"?s:""):[];return{coluna:n,sentido:n===null?null:a,filtros:i}}catch{return null}}function ko(o,e,t){let r={};try{let n=JSON.parse(o.getItem(W)??"{}");n&&typeof n=="object"&&!Array.isArray(n)&&(r=n)}catch{r={}}t.coluna===null&&t.filtros.every(n=>!n)?delete r[e]:r[e]=t,o.setItem(W,JSON.stringify(r))}function So(o,e){return o<=e?[o,e]:[e,o]}function xe(o){let e=null,t=()=>[...o.querySelectorAll('input[type="checkbox"]')].filter(a=>!a.disabled&&!a.closest("[hidden], tr[style*='display: none'], tr[style*='display:none']")),r=a=>{let n=a.target;if(!(!n||n.tagName!=="INPUT"||n.type!=="checkbox")){if(a.shiftKey&&e&&e!==n){let i=t(),s=i.indexOf(e),l=i.indexOf(n);if(s!==-1&&l!==-1){let[m,u]=So(s,l),p=n.checked;for(let b of i.slice(m,u+1))b!==n&&b.checked!==p&&b.click()}}e=n}};return o.addEventListener("click",r),()=>o.removeEventListener("click",r)}function To({doc:o}){if(!o.querySelector("#frmPesquisaProtocolo, #seiSearch, #frmProcedimentoControlar"))return xe(o)}function qo(o,e={},...t){let r=document.createElement(o);for(let[a,n]of Object.entries(e))n===void 0||n===!1||(typeof n=="function"?r.addEventListener(a.replace(/^on/,""),n):n===!0?r.setAttribute(a,""):a==="class"?r.className=n:a==="value"&&o==="textarea"?r.value=n:r.setAttribute(a,n));for(let a of t)a!=null&&a!==!1&&r.append(a);return r}var M={fill:"currentColor",stroke:"none"},Do="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",he={estrela:[["path",{d:Do}]],estrelaCheia:[["path",{d:Do,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...M}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...M}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...M}],["circle",{cx:"12",cy:"12",r:"1.4",...M}],["circle",{cx:"19",cy:"12",r:"1.4",...M}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...M}],["circle",{cx:"15",cy:"6",r:"1.3",...M}],["circle",{cx:"9",cy:"12",r:"1.3",...M}],["circle",{cx:"15",cy:"12",r:"1.3",...M}],["circle",{cx:"9",cy:"18",r:"1.3",...M}],["circle",{cx:"15",cy:"18",r:"1.3",...M}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},er=Object.keys(he);function Ho(o,e,t,r=1e4){let a=URL.createObjectURL(new Blob([e],{type:t})),n=qo("a",{href:a,download:o});document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(a),r).unref?.()}function Io(o){let e=t=>{let r=/^[=+\-@\t\r]/.test(t)?`'${t}`:t;return/[;"\n\r]/.test(r)?`"${r.replace(/"/g,'""')}"`:r};return`\uFEFF${o.map(t=>t.map(e).join(";")).join(`\r
`)}`}function E(o){return z(o.textContent??"")}function ve(o){return o.classList.contains("spro-filtro")||o.classList.contains("notCopy")||o.hasAttribute("hidden")?!1:o.style?.display!=="none"}function Y(o){let e=[...o.querySelectorAll("tr")].filter(ve),t=e.find(s=>s.children.length>0&&[...s.children].every(l=>l.tagName==="TH")),r=t?[...t.children].map(E):[],a=e.filter(s=>s!==t&&[...s.children].some(l=>l.tagName==="TD")).map(s=>[...s.children].map(E)),n=Math.max(r.length,...a.map(s=>s.length),0),i=[];for(let s=0;s<n;s++)a.some(l=>(l[s]??"")!=="")&&i.push(s);return a=a.map(s=>i.map(l=>s[l]??"")),{titulos:i.map(s=>r[s]??""),linhas:a}}function No(o){return Io([o.titulos,...o.linhas])}function ye(o){return[o.titulos,...o.linhas].map(e=>e.join("	")).join(`\r
`)}var Me="border: 1px solid #b0b0b0; padding: 4px 8px; vertical-align: top; text-align: left;";function we(o,e,t=""){let r=o.createElement("table");if(r.setAttribute("style","border-collapse: collapse; font-family: Arial, Helvetica, sans-serif; font-size: 10pt;"),t){let n=o.createElement("caption");n.setAttribute("style","text-align: left; font-weight: bold; padding: 0 0 4px 0;"),n.textContent=t,r.append(n)}let a=(n,i)=>{let s=o.createElement("tr");for(let l of n){let m=o.createElement(i);m.setAttribute("style",`${Me} font-weight: ${i==="th"?"bold":"normal"};`),m.textContent=l,s.append(m)}return s};e.titulos.some(Boolean)&&r.append(a(e.titulos,"th"));for(let n of e.linhas)r.append(a(n,"td"));return r.outerHTML}async function Po(o,e,t,r,a=""){let n=ye(e);if(t.write&&r)try{return await t.write([new r({"text/html":new Blob([we(o,e,a)],{type:"text/html"}),"text/plain":new Blob([n],{type:"text/plain"})})]),"rico"}catch{}return await t.writeText(n),"texto"}function Oo(o,e,t="tabela"){let r=O(o.querySelector(".infraBarraLocalizacao")?.textContent??"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),a=i=>String(i).padStart(2,"0"),n=`${e.getFullYear()}${a(e.getMonth()+1)}${a(e.getDate())}_${a(e.getHours())}${a(e.getMinutes())}${a(e.getSeconds())}`;return`${r||t}_SEIPro_${n}.csv`}var Ee="#divInfraAreaTabela table.infraTable, #frmEstatisticas table.infraTable",Ce=".tabelaControle, #tblTipoProcedimento";function Le(o){let e=[...o.querySelectorAll("tr")].filter(s=>s.closest("table")===o),t=e.find(s=>s.children.length>0&&[...s.children].every(l=>l.tagName==="TH"));if(!t)return null;let r=e.filter(s=>s!==t&&!s.classList.contains("spro-filtro")&&[...s.children].some(l=>l.tagName==="TD"));if(r.length<2)return null;let a=t.children.length;if(!r.every(s=>s.children.length===a&&[...s.children].every(l=>!l.hasAttribute("colspan")&&!l.hasAttribute("rowspan")))||[...t.children].some(s=>s.hasAttribute("colspan")))return null;let i=r[0].parentElement;return r.some(s=>s.parentElement!==i)?null:{cabecalho:t,titulos:[...t.children],corpo:r,pai:i}}function Ae(o,e,t){return!!o.querySelector("#lnkInfraCheck, input[type=checkbox]")||e.every(r=>!!r.children[t]?.querySelector("input[type=checkbox]")&&E(r.children[t])==="")}function ke(o,e,t,r){return`${/[?&]acao=([^&]+)/.exec(e.location.search)?.[1]??e.location.pathname}#${t.id||`t${r}`}`}function Se(o,e,t,r,a){let n=Le(t);if(!n)return()=>{};t.setAttribute("data-spro-tabela","1");let i=ke(o,e,t,r),s=n.corpo.map(c=>[...c.children].map(E)),l=[...n.corpo],m=n.titulos.map((c,d)=>!Ae(c,n.corpo,d)),u=n.titulos.map((c,d)=>Mo(E(c),s.map(f=>f[d]??""))),p=n.titulos.map(()=>""),b=null,h=null,T=t.querySelector("caption"),K=T?.textContent??"",w=o.createElement("tr");w.className="spro-filtro",w.hidden=!0;let A=[];n.titulos.forEach((c,d)=>{let f=o.createElement("td");if(m[d]){let g=o.createElement("input");g.type="text",g.setAttribute("aria-label",`Filtrar ${E(c)}`),g.addEventListener("input",()=>{p[d]=g.value,D(),B()}),f.append(g),A[d]=g}w.append(f)}),n.cabecalho.after(w);let B=()=>ko(a,i,{coluna:b,sentido:h,filtros:[...p]}),D=()=>{let c=l.map((y,x)=>x);b!==null&&h&&(c=wo(s,b,u[b],h));let d=0,f=0;for(let y of c){let x=l[y];n.pai.append(x);let V=Co(s[y],p);x.hidden=!V;for(let Ro of x.querySelectorAll("input[type=checkbox]"))Ro.disabled=!V;V&&(d+=1,(x.classList.contains("infraTrClara")||x.classList.contains("infraTrEscura"))&&(x.classList.toggle("infraTrClara",f%2===1),x.classList.toggle("infraTrEscura",f%2===0)),f+=1)}n.cabecalho.after(w);let g=p.some(y=>S(y)!=="");T&&(T.textContent=g?Lo(K,d):K),n.titulos.forEach((y,x)=>{y.classList.toggle("spro-ord-asc",b===x&&h==="asc"),y.classList.toggle("spro-ord-desc",b===x&&h==="desc"),b===x&&h?y.setAttribute("aria-sort",h==="asc"?"ascending":"descending"):y.removeAttribute("aria-sort")})},X=c=>{let d=c.target,f=d.closest("th");if(!f||f.parentElement!==n.cabecalho)return;let g=n.titulos.indexOf(f);if(g<0||!m[g]||d.closest("a, button, input, select"))return;h=Eo(b===g?h:null),b=h?g:null,D(),B()};n.cabecalho.addEventListener("click",X),n.titulos.forEach((c,d)=>{m[d]&&(c.classList.add("spro-ordenavel"),c.setAttribute("title","Clique para ordenar"))});let q=o.createElement("div");q.className="spro-tabela-barra";let $=(c,d)=>{let f=o.createElement("button");return f.type="button",f.className="spro-tabela-botao",f.textContent=c,f.addEventListener("click",()=>void d(f)),f},Q=(c,d,f)=>{c.textContent=f,setTimeout(()=>{c.textContent=d},1500)},oo=$("Pesquisar",c=>{let d=w.hidden;if(w.hidden=!d,c.classList.toggle("spro-ativo",d),d)A.find(Boolean)?.focus();else{p.fill("");for(let f of A)f&&(f.value="");D(),B()}});q.append($("Baixar",c=>{Ho(Oo(o,new Date),No(Y(t)),"text/csv;charset=utf-8"),Q(c,"Baixar","Baixado...")}),$("Copiar",async c=>{await Po(o,Y(t),navigator.clipboard,typeof ClipboardItem>"u"?void 0:ClipboardItem,E(T??o.createElement("i"))),Q(c,"Copiar","Copiado...")}),oo),t.before(q);let C=Ao(a,i);return C&&(C.coluna!==null&&C.coluna<n.titulos.length&&m[C.coluna]&&(b=C.coluna,h=C.sentido),C.filtros.forEach((c,d)=>{d<p.length&&A[d]&&c&&(p[d]=c,A[d].value=c)}),p.some(Boolean)&&(w.hidden=!1,oo.classList.add("spro-ativo"))),D(),()=>{n.cabecalho.removeEventListener("click",X),w.remove(),q.remove();for(let c of l)c.hidden=!1,n.pai.append(c)}}function zo({doc:o,win:e,config:t}){if(!t.ordenarTabelas||o.querySelector("#frmPesquisaProtocolo, #seiSearch"))return;let a=[...o.querySelectorAll(Ee)].filter(n=>!n.matches(Ce)).map((n,i)=>Se(o,e,n,i,e.localStorage));return()=>{for(let n of a)n()}}var Z=chrome.runtime.getManifest();ao(document,window,{lerDataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues,estilo:`${eo}
${ro}`,versao:Z.version,nomeDaExtensao:Z.short_name??Z.name},[yo,mo,zo,To]).catch(o=>console.warn("[SEI Pro] telas do SEI:",o));})();
