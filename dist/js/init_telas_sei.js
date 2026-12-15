/* GERADO por telas-sei/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var Be=`/*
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
`;var Fe=`/* Itens do SEI Pro no menu (menu.ts): mesma margem dos itens nativos, e o \xEDcone n\xE3o encolhe quando o texto quebra. */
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
`;function yt(e){let o=e.head?.querySelector(":scope > meta");return!!o&&o.getAttribute("name")==="seipro-modulo"}function Ve(e,o){return yt(e)?o.SEIPRO_MODULO===void 0:!1}function re(e,o){let t=e;if(typeof e=="string"){if(!e.trim())return;try{t=JSON.parse(e)}catch{return}}return!Array.isArray(t)||t.length===0?void 0:t.map(a=>a?.configGeral).find(Array.isArray)?.find(a=>a?.name===o)?.value}function $(e,o){let t=re(e,o);return!(t===!1||t===0||t==="")}function X(e,o){let t=re(e,o);return t===!0||t===1||t==="1"}var Et=[".sp.gov.br",".antt.gov.br"];function At(e,o){return X(e,"disablequery")?!0:Et.some(t=>o.includes(t))?$(e,"disablequery"):!1}function be(e,o){let t=re(e,o);return typeof t=="string"?t.trim():""}function je(e,o){let t=$(e,"newdocsigilo")?be(e,"newdocsigilo"):"",[r="",a=""]=t.includes("|")?t.split("|"):[];return{ordenarTabelas:$(e,"ordernartabela"),rolagemInfinita:X(e,"rolageminfinita"),removerPaginacao:X(e,"removepaginacao"),caixasInteligentes:X(e,"substituiselecao"),trocaUnidade:X(e,"trocaunidade"),coresMarcadores:$(e,"coresmarcadores"),ordenarMenu:$(e,"ordenarmenu"),menuHistorico:$(e,"historicoproc"),menuPdf:$(e,"ferramentaspdf"),menuLote:$(e,"proclote"),consultasBloqueadas:At(e,o),novoProcesso:{ligado:$(e,"newdocdefault"),publico:$(e,"newdocnivel"),observacoes:be(e,"newdocobs"),especificacao:be(e,"newdocespec"),sigilo:r&&a?{hipotese:r,nivel:a}:null,unidadeInteressada:$(e,"newproc_selfunidade")}}}var ne="data-seipro-telas-sei";function We(e,o,t="estilo"){if(!o.trim()||e.querySelector(`style[${ne}="${t}"]`)||!e.head)return;let r=e.createElement("style");r.setAttribute(ne,t),r.textContent=o,e.head.append(r)}async function Ge(e,o,t,r){if(Ve(e,o))return;let a=e.documentElement;if(!a||a.hasAttribute(ne))return;a.setAttribute(ne,"1");let n;try{n=await t.lerDataValues()}catch{n=void 0}let i=je(n,o.location.host);We(e,t.estilo);for(let s of r)try{s({doc:e,win:o,config:i,deps:t,usarBase:()=>We(e,t.estiloBase,"base")})}catch(c){console.warn("[SEI Pro] telas do SEI:",c)}}function U(e){return e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function x(e,o={},...t){let r=document.createElement(e);for(let[a,n]of Object.entries(o))n===void 0||n===!1||(typeof n=="function"?r.addEventListener(a.replace(/^on/,""),n):n===!0?r.setAttribute(a,""):a==="class"?r.className=n:a==="value"&&e==="textarea"?r.value=n:r.setAttribute(a,n));for(let a of t)a!=null&&a!==!1&&r.append(a);return r}var z={fill:"currentColor",stroke:"none"},Je="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",Xe={estrela:[["path",{d:Je}]],estrelaCheia:[["path",{d:Je,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...z}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...z}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...z}],["circle",{cx:"12",cy:"12",r:"1.4",...z}],["circle",{cx:"19",cy:"12",r:"1.4",...z}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...z}],["circle",{cx:"15",cy:"6",r:"1.3",...z}],["circle",{cx:"9",cy:"12",r:"1.3",...z}],["circle",{cx:"15",cy:"12",r:"1.3",...z}],["circle",{cx:"9",cy:"18",r:"1.3",...z}],["circle",{cx:"15",cy:"18",r:"1.3",...z}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},wn=Object.keys(Xe);function k(e,o=18,t=document){let r="http://www.w3.org/2000/svg",a=t.createElementNS(r,"svg"),n={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,s]of Object.entries(n))a.setAttribute(i,s);for(let[i,s]of Xe[e]){let c=t.createElementNS(r,i);for(let[p,f]of Object.entries(s))c.setAttribute(p,f);a.append(c)}return a}var Ke=new Set;var St=null;function wt(e){let o=e.closest?.("dialog[open]");if(o)return o;let t=e.getRootNode?.(),r=e.ownerDocument;return t&&t!==r&&t.host?t:r.body??r.documentElement}function Ye(e,o){let t=e;try{t?.CustomEvent&&t.dispatchEvent(new t.CustomEvent("spro-popover",{detail:{fundo:o}}))}catch{}}function Ze(e,o,t){let r=e.ownerDocument,a=r.defaultView;wt(e).append(o);let n=!0,i=()=>{if(!n)return;let g=e.getBoundingClientRect?.();if(!g)return;let v=a?.innerHeight??0,m=a?.innerWidth??0,y=Math.min(t.largura??Math.max(g.width,t.larguraMinima??0),Math.max(180,m-16)),h=t.alinharDireita?g.right-y:g.left,S=Math.max(8,Math.min(h,m-y-8)),w=t.alturaMaxima??360,C=t.distancia??4;o.style.maxHeight="none";let q=Math.min(o.scrollHeight||w,w),P=v-g.bottom-8,T=g.top-8,R=St?.()??!1,_=!R&&P<Math.min(q,200)&&T>P;o.style.left=`${S}px`,o.style.width=`${y}px`,o.style.maxHeight=`${R?w:Math.max(140,Math.min(w,_?T:P>140?P:w))}px`,o.classList.toggle("spro-flutuante-cima",_),_?(o.style.top="",o.style.bottom=`${v-g.top+C}px`):(o.style.bottom="",o.style.top=`${g.bottom+C}px`),Ye(a,_?0:Math.ceil(g.bottom+C+q+12))},s=g=>{let v=g.composedPath?.()??[],m=g.target,y=h=>v.includes(h)||!!m&&!!h.contains?.(m);y(o)||y(e)||t.aoFechar()},c=()=>{e.isConnected?i():t.aoFechar()},p=g=>{g.target instanceof Node&&o.contains(g.target)||c()},f=()=>t.aoFechar();r.addEventListener("pointerdown",s,!0),a?.addEventListener("scroll",p,!0),a?.addEventListener("resize",c),a?.addEventListener("blur",f);let u={ancora:e,fechar:()=>t.aoFechar()};return Ke.add(u),i(),{posicionar:i,fechar(){n&&(n=!1,Ke.delete(u),r.removeEventListener("pointerdown",s,!0),a?.removeEventListener("scroll",p,!0),a?.removeEventListener("resize",c),a?.removeEventListener("blur",f),o.remove(),Ye(a,0))}}}function Qe(e,o){let t=U(o);if(!t)return[...e];let r=t.split(" "),a=[];return e.forEach((n,i)=>{let s=U(n.rotulo),c=U(n.complemento??""),p=`${s} ${c} ${U(n.descricao??"")}`;if(!r.every(u=>p.includes(u)))return;let f=s.startsWith(t)?0:`${s} ${c}`.split(" ").some(u=>u.startsWith(r[0]))?1:2;a.push({o:n,nota:f,i})}),a.sort((n,i)=>n.nota-i.nota||n.i-i.i).map(n=>n.o)}function eo(e,o){let t=e.normalize("NFC"),r=U(o).split(" ").filter(Boolean);if(!r.length)return[{texto:t,marcado:!1}];let a=[...t],n="",i=[];a.forEach((p,f)=>{let u=p.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();for(let g of u)n+=g,i.push(f)});let s=new Array(a.length).fill(!1);for(let p of r){let f=n.indexOf(p);if(!(f<0))for(let u=f;u<f+p.length;u++)s[i[u]]=!0}let c=[];return a.forEach((p,f)=>{let u=c[c.length-1];u&&u.marcado===s[f]?u.texto+=p:c.push({texto:p,marcado:s[f]})}),c}var Lt=0;function he(e){let o=`spro-combo-${++Lt}`,t=()=>typeof e.opcoes=="function"?e.opcoes():e.opcoes,r=new Map,a=l=>t().find(b=>b.valor===l)??r.get(l),n=[...e.valor??[]],i=null,s="",c=0,p=[],f=null,u=e.vazio??"Escolher\u2026",g={tipo:"pronto"},v=0,m=x("button",{type:"button",class:`spro-combo${e.classe?` ${e.classe}`:""}`,role:"combobox","aria-haspopup":"listbox","aria-expanded":"false","aria-label":e.rotulo,title:e.rotulo}),y=()=>e.aoMudar?.([...n]);function h(){let l=[];e.icone&&l.push(k(e.icone,15));let b=n.map(E=>a(E)).filter(E=>!!E),d=x("span",{class:"spro-combo-texto"});if(!b.length)d.classList.add("spro-combo-vazio"),d.append(u);else{let E=b[0];E.marca&&d.append(E.marca()),E.cor&&d.append(x("span",{class:"spro-combo-cor",style:`background:${E.cor}`})),d.append(x("span",{class:"spro-combo-rotulo"},E.rotulo)),E.complemento&&d.append(x("span",{class:"spro-combo-compl"},E.complemento)),b.length>1&&d.append(x("span",{class:"spro-combo-mais"},`+${b.length-1}`))}l.push(d,k("chevron",14)),m.setAttribute("aria-busy",g.tipo==="carregando"?"true":"false"),m.classList.toggle("spro-combo-erro",g.tipo==="erro"),m.classList.toggle("spro-combo-ativo",e.multiplo===!0&&b.length>0),m.replaceChildren(...l)}let S=()=>e.busca??(t().length>7||!!e.multiplo||!!e.criar);function w(l){if(e.multiplo){n=n.includes(l.valor)?n.filter(d=>d!==l.valor):[...n,l.valor],y(),h(),T();return}let b=n.length!==1||n[0]!==l.valor;n=[l.valor],h(),N(!0),b&&y()}async function C(){if(!e.criar)return;let l=s.trim();if(!l)return;let b=await e.criar(l);if(b){if(r.set(b.valor,b),s="",i){let d=i.querySelector(".spro-combo-busca");d&&(d.value="")}e.multiplo&&n.includes(b.valor)?T():w(b)}}function q(l,b){let d=n.includes(l.valor),E=x("span",{class:"spro-combo-op-rotulo"});for(let A of eo(l.rotulo,s))E.append(A.marcado?x("mark",{},A.texto):A.texto);let M=l.complemento?x("span",{class:"spro-combo-op-compl"}):null;if(M&&l.complemento)for(let A of eo(l.complemento,s))M.append(A.marcado?x("mark",{},A.texto):A.texto);let L=x("li",{role:"option",id:`${o}-op-${b}`,class:`spro-combo-op${b===c?" spro-combo-op-ativa":""}`,"data-valor":l.valor,"aria-selected":d?"true":"false"},e.multiplo?x("span",{class:"spro-combo-caixa","aria-hidden":"true"},d?k("check",12):null):null,l.marca?l.marca():null,l.cor?x("span",{class:"spro-combo-cor",style:`background:${l.cor}`}):null,l.icone?k(l.icone,15):null,x("span",{class:"spro-combo-op-textos"},M?x("span",{class:"spro-combo-op-linha"},E,M):E,l.descricao?x("span",{class:"spro-combo-op-desc"},l.descricao):null),l.contagem!==void 0?x("span",{class:"spro-combo-conta"},String(l.contagem)):null,!e.multiplo&&d?x("span",{class:"spro-combo-marca"},k("check",14)):null);return L.addEventListener("pointerdown",A=>A.preventDefault()),L.addEventListener("click",()=>{c=b,w(l)}),L.addEventListener("pointermove",()=>{c!==b&&(c=b,P())}),L}function P(){if(!i)return;let l=[...i.querySelectorAll('[role="option"]')];l.forEach((M,L)=>{M.classList.toggle("spro-combo-op-ativa",L===c)});let b=l[c],E=i.querySelector(".spro-combo-busca")??i.querySelector('[role="listbox"]');b?(E?.setAttribute("aria-activedescendant",b.id),b.scrollIntoView?.({block:"nearest"})):E?.removeAttribute("aria-activedescendant")}function T(){if(!i)return;let l=Qe(t(),s);v=l.length,p=e.limite!==void 0&&l.length>e.limite?l.slice(0,e.limite):l,g.tipo!=="pronto"&&(p=[]),c>=p.length&&(c=Math.max(0,p.length-1));let b=i.querySelector('[role="listbox"]');b.setAttribute("aria-busy",g.tipo==="carregando"?"true":"false");let d=i.querySelector(".spro-combo-extras");if(d.replaceChildren(),g.tipo==="carregando")b.replaceChildren(...[62,84,48,74].map(A=>x("li",{role:"presentation",class:"spro-combo-esqueleto","aria-hidden":"true"},x("span",{style:`width:${A}%`})))),d.append(x("p",{class:"spro-combo-nada",role:"status"},"Carregando\u2026"));else if(g.tipo==="erro"){b.replaceChildren();let A=g.tentar;if(d.append(x("p",{class:"spro-combo-nada spro-combo-falha",role:"alert"},g.mensagem)),A){let O=x("button",{type:"button",class:"spro-combo-criar spro-combo-de-novo"},k("atualizar",14),x("span",{},"Tentar de novo"));O.addEventListener("pointerdown",W=>W.preventDefault()),O.addEventListener("click",A),d.append(O)}}else{b.replaceChildren(...p.map(q));let A=s.trim();p.length||d.append(x("p",{class:"spro-combo-nada"},A?"Nada encontrado.":"Nenhuma op\xE7\xE3o."));let O=p.length?e.resumo?.(p.length,v,t().length):void 0;O&&d.append(x("p",{class:"spro-combo-resumo",role:"status"},O)),p.length<v&&d.append(x("p",{class:"spro-combo-resumo",role:"status"},`Mostrando ${p.length} de ${v}. Digite para refinar.`))}let E=s.trim(),M=t().some(A=>U(A.rotulo)===U(E));if(e.criar&&E&&!M&&g.tipo==="pronto"){let A=x("button",{type:"button",class:"spro-combo-criar"},k("mais",14),x("span",{},e.rotuloCriar?e.rotuloCriar(E):`Criar \u201C${E}\u201D`));A.addEventListener("pointerdown",O=>O.preventDefault()),A.addEventListener("click",()=>void C()),d.append(A)}let L=i.querySelector(".spro-combo-rodape");if(L){let A=p.filter(G=>!n.includes(G.valor)),O=x("button",{type:"button",class:"spro-combo-acao",disabled:!E||!A.length},`Marcar os filtrados${E&&A.length?` (${A.length})`:""}`);O.addEventListener("click",()=>{n=[...n,...A.map(G=>G.valor)],y(),h(),T()});let W=x("button",{type:"button",class:"spro-combo-acao spro-combo-limpar",disabled:!n.length},"Limpar");W.addEventListener("click",()=>{n=[],y(),h(),T()}),L.replaceChildren(x("span",{class:"spro-combo-total"},n.length?`${n.length} marcado${n.length>1?"s":""}`:""),O,W)}P()}let R=()=>f?.posicionar();function _(l){let b=p.length,d=l.target,E=i?[...i.querySelectorAll(".spro-combo-rodape button:not(:disabled), .spro-combo-de-novo")]:[],M=!!d?.closest?.(".spro-combo-rodape, .spro-combo-criar");if(l.key==="Tab"){let A=E.indexOf(d);if(!l.shiftKey&&A<E.length-1)E[A+1]?.focus();else if(l.shiftKey&&A>=0)A>0?E[A-1]?.focus():(i?.querySelector(".spro-combo-busca")??i?.querySelector('[role="listbox"]'))?.focus();else{N(!0);return}l.preventDefault(),l.stopPropagation();return}if(M&&l.key!=="Escape")return;let L=!i?.querySelector(".spro-combo-busca");if(L&&l.key===" "){let A=p[c];A&&w(A),l.preventDefault(),l.stopPropagation();return}if(L&&l.key.length===1&&!l.ctrlKey&&!l.metaKey&&!l.altKey){let A=U(l.key),W=[...p.keys()].map(G=>(c+1+G)%Math.max(1,b)).find(G=>U(p[G]?.rotulo??"").startsWith(A));W!==void 0&&(c=W,P()),l.preventDefault(),l.stopPropagation();return}switch(l.key){case"ArrowDown":c=b?(c+1)%b:0,P();break;case"ArrowUp":c=b?(c-1+b)%b:0,P();break;case"Home":if(l.target?.classList?.contains("spro-combo-busca")&&s)return;c=0,P();break;case"End":if(l.target?.classList?.contains("spro-combo-busca")&&s)return;c=Math.max(0,b-1),P();break;case"Enter":{let A=p[c];A?w(A):C();break}case"Escape":N(!0);break;case"Backspace":if(!e.multiplo||s||!n.length)return;n=n.slice(0,-1),y(),h(),T();break;default:return}l.preventDefault(),l.stopPropagation()}function j(l=""){if(i)return;s=l,c=l?0:(()=>{let M=Qe(t(),s).findIndex(L=>L.valor===n[n.length-1]);return M<0?0:M})();let d=S()?x("input",{type:"text",class:"spro-combo-busca",placeholder:e.dicaBusca??(e.criar?"Buscar ou criar\u2026":"Buscar\u2026"),"aria-label":`Filtrar ${e.rotulo.toLowerCase()}`,"aria-controls":`${o}-lista`,"aria-autocomplete":"list",autocomplete:"off",spellcheck:"false",value:l}):null;if(d&&(d.value=l,d.addEventListener("input",()=>{s=d.value,c=0,T(),R()})),i=x("div",{class:`spro-combo-pop${e.multiplo?" spro-combo-pop-multi":""}`},d?x("div",{class:"spro-combo-cabeca"},k("busca",15),d):null,x("ul",{role:"listbox",id:`${o}-lista`,class:"spro-combo-lista",tabindex:d?void 0:"-1","aria-label":e.rotulo,"aria-multiselectable":e.multiplo?"true":void 0}),x("div",{class:"spro-combo-extras"}),e.multiplo?x("div",{class:"spro-combo-rodape"}):null),i.addEventListener("keydown",_),f=Ze(m,i,{larguraMinima:e.larguraLista??220,alturaMaxima:360,aoFechar:()=>N(!1)}),m.setAttribute("aria-expanded","true"),m.setAttribute("aria-controls",`${o}-lista`),m.classList.add("spro-combo-aberto"),T(),R(),!i)return;(d??i.querySelector('[role="listbox"]'))?.focus?.({preventScroll:!0}),d&&l&&d.setSelectionRange?.(l.length,l.length)}function N(l=!1){i&&(f?.fechar(),f=null,i=null,s="",m.setAttribute("aria-expanded","false"),m.removeAttribute("aria-controls"),m.classList.remove("spro-combo-aberto"),l&&m.focus?.({preventScroll:!0}))}return m.addEventListener("click",()=>i?N(!0):j()),m.addEventListener("keydown",l=>{i||(l.key==="ArrowDown"||l.key==="ArrowUp"?(l.preventDefault(),j()):l.key.length===1&&l.key!==" "&&!l.ctrlKey&&!l.metaKey&&!l.altKey&&S()&&(l.preventDefault(),j(l.key)))}),h(),{el:m,valor:()=>[...n],definir(l,b=!1){n=[...l],h(),T(),b&&y()},atualizar(){h(),T()},definirVazio(l){u=l,h()},definirEstado(l){g=l,h(),T(),R()},abrir:j,fechar:()=>N(!1)}}var Mt={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function Q(e){return e.includes("&")?e.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(o,t)=>{let r=t[0]==="#"?t[1]==="x"||t[1]==="X"?parseInt(t.slice(2),16):parseInt(t.slice(1),10):Mt[t];return r===void 0||Number.isNaN(r)?o:String.fromCodePoint(r)}):e}var oo={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var Ct={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function xe(e,o="texto"){let t="";for(let r of e){let a=r.codePointAt(0);if(a<=255){t+=r;continue}let n=Ct[r];if(o==="html"){t+=n===""?"":`&#${a};`;continue}if(n!==void 0){t+=n;continue}let i=r.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");t+=[...i].every(s=>s.codePointAt(0)<=255)?i:""}return t}var qt=/[A-Za-z0-9\-_.*]/;function to(e){let o="";for(let t of e)t===" "?o+="+":qt.test(t)?o+=t:o+="%"+t.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return o}function ro(e,o={}){return e.map(([t,r])=>{let a=o[t]??"texto";return`${to(xe(t))}=${to(xe(r??"",a))}`}).join("&")}function no(e){let o=t=>encodeURIComponent(xe(t)).replace(/%20/g,"+");return e.map(([t,r])=>`${o(t)}=${o(r??"")}`).join("&")}var ao="application/x-www-form-urlencoded";function ve(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),t=[],r=16384;for(let a=0;a<o.length;a+=r){let n=o.subarray(a,a+r),i=new Array(n.length);for(let s=0;s<n.length;s+=1)i[s]=oo[n[s]]??n[s];t.push(String.fromCharCode(...i))}return t.join("")}var io="application/x-www-form-urlencoded; charset=ISO-8859-1";var so=null;function ae(e){return so?so(e):new DOMParser().parseFromString(e,"text/html")}function B(e){return(e?.textContent??"").replace(/\s+/g," ").trim()}var D=class extends Error{codigo;detalhe;constructor(o,t,r){super(t),this.name="ErroSei",this.codigo=o,this.detalhe=r}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function ie(e){if(e instanceof D)return e;if(e instanceof DOMException&&e.name==="AbortError")return new D("CANCELADO","Opera\xE7\xE3o cancelada.");let o=e instanceof Error?e.message:String(e);return new D("SEI_REDE",`Falha ao falar com o SEI: ${o}`)}function lo(e,o,t){let r=null;return{url:e,status:o,html:t,get doc(){return r??=ae(t)}}}function co(e,o={}){if(/\/login\.php/i.test(e.url)||/[?&]acao=(?:infra_)?sair\b/.test(e.url))throw new D("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(e.status>=500)throw new D("SEI_EXCECAO",`O SEI respondeu com erro ${e.status}.`);if(e.html.includes('id="divInfraExcecao"')){let t=e.doc.querySelector("#divInfraExcecao");if(t){let r=B(t);throw new D("SEI_EXCECAO",r||"O SEI exibiu uma p\xE1gina de erro.",r)}}if(!o.aceitarValidacao&&e.html.includes("txaInfraValidacao")){let t=e.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(t)throw new D("SEI_VALIDACAO",t,t)}return e}function V(e,o={}){let t=new URL(".",e),r=o.fetch??((...m)=>fetch(...m)),a=Math.max(1,o.concorrencia??3),n=0,i=[];async function s(m){n>=a&&await new Promise(y=>i.push(y)),n+=1;try{return await m()}finally{n-=1,i.shift()?.()}}let c=m=>new URL(m.replace(/&amp;/g,"&"),t).href;async function p(m,y,h){return s(async()=>{try{let S=await r(c(m),{credentials:"same-origin",redirect:"follow",...y,signal:h.sinal}),w=ve(await S.arrayBuffer());return co(lo(S.url||c(m),S.status,w),h)}catch(S){throw ie(S)}})}async function f(m,y={}){return s(async()=>{try{let h=await r(c(m),{credentials:"same-origin",redirect:"follow",signal:y.sinal}),S=new Uint8Array(await h.arrayBuffer()),w=(h.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();w==="text/html"&&co(lo(h.url||c(m),h.status,ve(S)),y);let C=h.headers?.get("content-disposition")??"",q=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(C)?.[1]??/filename="?([^";]+)"?/i.exec(C)?.[1]??"");return{bytes:S,tipo:w,nome:q}}catch(h){throw ie(h)}})}let u=9e5;function g(m,y,h,S){return new Promise((w,C)=>{let q=new XMLHttpRequest;q.open("POST",m,!0),q.withCredentials=!0,q.timeout=u;let P=()=>q.abort();S.sinal?.addEventListener("abort",P,{once:!0});let T=()=>S.sinal?.removeEventListener("abort",P);q.upload.addEventListener("progress",_=>{_.lengthComputable&&S.aoProgredir?.(_.loaded,_.total)}),q.addEventListener("load",()=>{T(),/login\.php/.test(q.responseURL??"")?C(new D("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI acabou durante o envio do arquivo.")):q.status>=200&&q.status<300?w(q.responseText):C(new D("SEI_REDE",`O SEI respondeu ao upload com o c\xF3digo ${q.status}.`))}),q.addEventListener("error",()=>{T(),C(new D("SEI_REDE","N\xE3o foi poss\xEDvel enviar o arquivo ao SEI."))}),q.addEventListener("timeout",()=>{T(),C(new D("SEI_REDE","O envio do arquivo demorou demais e foi interrompido."))}),q.addEventListener("abort",()=>{T(),C(new D("CANCELADO","Envio cancelado."))});let R=new FormData;R.append("filArquivo",y,h),q.send(R)})}async function v(m,y,h,S={}){if(S.sinal?.aborted)throw new D("CANCELADO","Envio cancelado.");try{return await(o.enviarArquivo??g)(c(m),y,h,S)}catch(w){throw ie(w)}}return{base:t,absoluta:c,baixar:f,enviarArquivo:v,obter:(m,y={})=>p(m,{method:"GET"},y),enviar:(m,y,h={})=>p(m,h.utf8?{method:"POST",headers:{"Content-Type":ao},body:no(y)}:{method:"POST",headers:{"Content-Type":io},body:ro(y,h.modos)},h)}}var go="\xA5",Ee="\xB1";function uo(e){return e.map(o=>`${o.id}${Ee}${o.texto}`).join(go)}function Tt(e){return e?e.split(go).map(o=>{let[t,...r]=o.split(Ee);return{id:t,texto:r.join(Ee)}}):[]}function po(e){let o=[];for(let t of e.matchAll(/new\s+infraLupaSelect\(\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g))o.push([t[1],t[2]]);return o}var K=class e{constructor(o,t,r){this.http=o;this.pagina=t;this.elemento=r,this.id=r.id,this.action=(r.getAttribute("action")??"").replace(/&amp;/g,"&"),this.campos=Dt(r),this.sincronizarLupas()}id;action;campos;elemento;static async abrir(o,t,r,a){let n=await o.obter(t,a);return e.de(n,r,o)}static de(o,t,r=null){let a=o.doc.querySelector(t);if(!a)throw new D("SEI_VERSAO_NAO_SUPORTADA",`A tela do SEI n\xE3o tem o formul\xE1rio esperado (${t}).`,B(o.doc.querySelector("title")));return new e(r,o,a)}pares(){return this.campos.map(o=>[o.nome,o.valor])}valor(o){return this.campos.find(t=>t.nome===o)?.valor}tem(o){return this.elemento.querySelector(`[name="${o}"]`)!==null||this.campos.some(t=>t.nome===o)}opcoes(o){let t=this.elemento.querySelector(`select[name="${o}"], select#${fo(o)}`);return t?[...t.querySelectorAll("option")].map(r=>({valor:r.getAttribute("value")??B(r),texto:B(r),selecionada:r.hasAttribute("selected")})):[]}definir(o){for(let[t,r]of Object.entries(o)){if(r===void 0)continue;if(r===null){this.campos=this.campos.filter(n=>n.nome!==t);continue}let a=this.campos.find(n=>n.nome===t);a?a.valor=r:this.campos.push({nome:t,valor:r})}return this}escolher(o,t){let r=this.opcoes(o),a=ye(t),n=r.find(i=>i.valor===t)??r.find(i=>ye(i.texto)===a)??mo(r.filter(i=>ye(i.texto).includes(a)));if(!n)throw new D("ARGUMENTO_INVALIDO",`"${t}" n\xE3o \xE9 uma op\xE7\xE3o de ${o}.`,r.slice(0,40).map(i=>i.texto).join(" | "));return this.definir({[o]:n.valor}),n}linhas(o){return[...this.elemento.querySelectorAll(`${o} tr`)].filter(t=>t.querySelector("input[type=checkbox]"))}itensLupa(o){let t=this.hiddenDaLupa(o);return t?Tt(this.valor(t)??""):[]}definirLupa(o,t){let r=this.hiddenDaLupa(o);if(!r)throw new D("SEI_VERSAO_NAO_SUPORTADA",`A lupa ${o} n\xE3o existe nesta tela.`);return this.definir({[r]:uo(t)}),this.campos=this.campos.filter(a=>a.nome!==o&&a.nome!==`${o}[]`),this}async enviar(o={}){if(!this.http)throw new D("SEI_RESPOSTA_INESPERADA","Formul\xE1rio sem transporte HTTP.");if(!this.action)throw new D("SEI_VERSAO_NAO_SUPORTADA",`O formul\xE1rio ${this.id} n\xE3o tem action.`);let t=this.pares();o.botao&&t.push(this.botaoDeEnvio(o.botao));let r=await this.http.enviar(this.action,t,o);if(o.sucesso&&!o.sucesso(r))throw new D("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o confirmou ${o.operacao??"a opera\xE7\xE3o"}.`,`${B(r.doc.querySelector("title"))} \u2014 ${r.url.replace(/infra_hash=\w+/,"infra_hash=\u2026")}`);return r}botaoDeEnvio(o){let t=this.elemento.querySelector(`[name="${o}"]`)??mo([...this.elemento.querySelectorAll('button[type="submit"][name^="sbm"], input[type="submit"][name^="sbm"]')]);return t?[t.getAttribute("name")??o,t.getAttribute("value")??B(t)??o]:[o,o]}hiddenDaLupa(o){let t=po(this.pagina.html).find(([r])=>r===o);return t?t[1]:null}sincronizarLupas(){for(let[o,t]of po(this.pagina.html)){let r=this.elemento.querySelector(`select#${fo(o)}`);if(!r)continue;let a=[...r.querySelectorAll("option")].map(n=>({id:n.getAttribute("value")??"",texto:B(n)}));(this.valor(t)??"")||this.definir({[t]:uo(a)}),this.campos=this.campos.filter(n=>n.nome!==o&&n.nome!==`${o}[]`)}}};function Dt(e){let o=[];for(let t of e.querySelectorAll("input, select, textarea")){let r=t.getAttribute("name");if(!r||t.hasAttribute("disabled"))continue;let a=t.tagName.toLowerCase();if(a==="input"){let n=(t.getAttribute("type")??"text").toLowerCase();if(["submit","button","image","reset","file"].includes(n)||(n==="checkbox"||n==="radio")&&!t.hasAttribute("checked"))continue;o.push({nome:r,valor:t.getAttribute("value")??(n==="checkbox"||n==="radio"?"on":"")})}else if(a==="textarea")o.push({nome:r,valor:t.textContent??""});else{let n=[...t.querySelectorAll("option")],i=n.filter(p=>p.hasAttribute("selected")),s=t.hasAttribute("multiple"),c=i.length?i:!s&&n.length?[n[0]]:[];for(let p of c)o.push({nome:r,valor:p.getAttribute("value")??B(p)})}}return o}function ye(e){return e.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function mo(e){return e.length===1?e[0]:void 0}function fo(e){return e.replace(/([^\w-])/g,"\\$1")}var Pt=new RegExp("\xA0","g"),kt=new RegExp("[\u0300-\u036F]","g");function Ae(e){return e.replace(Pt," ")}function se(e){return e.normalize("NFD").replace(kt,"")}function H(e){return Ae(e).replace(/\s+/g," ").trim()}function It(e){try{let o=String(e.name||"");return o===""?!1:/^\d+$/.test(o)?!!e.opener&&!!e.locationbar&&e.locationbar.visible===!1:!0}catch{return!1}}function J(e){try{return It(e.parent??e)}catch{return!1}}var bo="unidadesPermissaoSEIPro";function Se(e){let o=[...e.querySelectorAll("a#lnkInfraUnidade")];for(let t of o){let r=/'([^']*infra_trocar_unidade[^']*)'/.exec(t.getAttribute("onclick")??"")?.[1];if(r)return r.replace(/&amp;/g,"&")}return null}function we(e){let o=[...e.querySelectorAll("a#lnkInfraUnidade")].pop();return H(o?.textContent??"")}function ho(e){let o=we(e);if(o)return o;let t=e.querySelector("#selInfraUnidades"),r=t?[...t.querySelectorAll("option")].find(a=>a.hasAttribute("selected"))??t.querySelector("option"):null;return H(r?.textContent??"")}function xo(e){let o=Se(e)??"";return/infra_unidade_atual=(\d+)/.exec(o)?.[1]??""}function vo(e){let o=[];for(let t of e.querySelectorAll("form#frmInfraSelecaoUnidade #divInfraAreaTabela table tr")){let r=/^ID-(\d+)$/.exec(t.querySelector("td a[name]")?.getAttribute("name")??"")?.[1];if(!r)continue;let a=[...t.querySelectorAll("td")];o.push({id:r,sigla:H(a[1]?.textContent??""),descricao:H(a[2]?.textContent??""),orgao:H(a[3]?.textContent??"")})}return o}function Le(e){try{let o=JSON.parse(e.getItem(bo)??"null");return!Array.isArray(o)||!o.length?null:o.map(t=>{let r=t;return{id:String(r.id??""),sigla:String(r.sigla??""),descricao:String(r.descricao??""),orgao:String(r.orgao??"")}})}catch{return null}}function yo(e,o){try{e.setItem(bo,JSON.stringify(o))}catch{}}var Ot="#selStaIcone, #filterTableHome, #selectGroupTablePro, #selMarcador, #changeUnidadeSEIPro, [name='selProcedimentos']",Me="data-spro-caixa";function Ht(e){return[...e.options].map(o=>({valor:o.value,rotulo:H(o.textContent??"")||"\xA0"}))}function Nt(e,o){if(o.hidden||o.style.display==="none"||o.style.visibility==="hidden")return!0;try{let t=e.getComputedStyle?.(o);return!!t&&(t.display==="none"||t.visibility==="hidden")}catch{return!1}}function Rt(e,o){return o.hasAttribute("multiple")||Number(o.getAttribute("size")??1)>1||o.hasAttribute(Me)||o.matches(Ot)||o.closest("#frmDocumentoGeracaoMultiplo")||o.closest("dialog, [class^='spro-'], [class*=' spro-']")||o.options.length<2?!1:!Nt(e,o)}function _t(e,o){o.setAttribute(Me,"1");let t=()=>([...o.options].find(c=>c.selected)??o.options[0])?.value,r=he({rotulo:o.getAttribute("aria-label")||o.getAttribute("title")||o.getAttribute("name")||"Selecionar",opcoes:()=>Ht(o),valor:t()===void 0?[]:[t()],busca:!0,dicaBusca:"Buscar...",aoMudar:c=>{let p=c[0]??"";for(let u of o.options)u.selected=u.value===p;for(let u of o.options)u.value===p?u.setAttribute("selected",""):u.removeAttribute("selected");let f=e.defaultView.Event;o.dispatchEvent(new f("change",{bubbles:!0}))}});r.el.classList.add("spro-caixa-busca");let a=o.offsetWidth;a>40&&(r.el.style.minWidth=`${a}px`),r.el.disabled=o.disabled,o.style.display="none",o.after(r.el);let n=()=>{r.el.disabled=o.disabled,r.definir(t()===void 0?[]:[t()]),r.atualizar()};o.addEventListener("change",n);let i=e.defaultView.MutationObserver,s=i?new i(n):null;return s?.observe(o,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["selected","disabled"]}),()=>{s?.disconnect(),o.removeEventListener("change",n),r.el.remove(),o.style.display="",o.removeAttribute(Me)}}function Eo(e){let{doc:o,win:t}=e;e.usarBase();let r=[];for(let a of o.querySelectorAll("select"))Rt(t,a)&&r.push(_t(o,a));return()=>{for(let a of r)a()}}function Ao(e){let{doc:o,win:t,config:r}=e;if(!r.caixasInteligentes||o.querySelector("#frmDocumentoGeracaoMultiplo")||J(t))return;let a=Eo(e),n=t.setTimeout(()=>{let i=a,s=Eo(e);a=()=>{i(),s()}},1500);return()=>{t.clearTimeout(n),a()}}function $t(e){return e.orgao?`${e.sigla} (${e.orgao})`:e.sigla}function zt(e,o){let t=V(o.location.href);return{obterTela:async r=>(await t.obter(r)).doc,trocar:async(r,a)=>(await K.de({url:o.location.href,status:200,html:"",doc:r},"#frmInfraSelecaoUnidade, #frmProcedimentoControlar",t).definir({selInfraUnidades:a}).enviar({aceitarValidacao:!0})).url}}function Ut(e,o=zt(e.doc,e.win),t=Bt(()=>e.win.sessionStorage)){let{doc:r,win:a}=e,n=Se(r),i=[...r.querySelectorAll("a#lnkInfraUnidade")].pop()?.parentElement;if(!n||!i||r.querySelector("#changeUnidadeSEIPro"))return;e.usarBase();let s=we(r),c=xo(r),p=t&&Le(t)||[{id:c,sigla:s,descricao:"",orgao:""}],f=!!(t&&Le(t)),u=!1,g=()=>p.find(h=>h.sigla===s)?.id??c,v=he({rotulo:"Trocar unidade",opcoes:()=>p.map(h=>({valor:h.id,rotulo:$t(h),complemento:h.descricao||void 0})),valor:[g()],busca:!0,dicaBusca:"Buscar unidade...",classe:"spro-combo-compacto",aoMudar:h=>void m(h[0]??"")});v.el.id="changeUnidadeSEIPro",v.el.style.minWidth="200px";let m=async h=>{if(!(!h||h===g()))try{v.definirEstado({tipo:"carregando"});let S=await o.obterTela(n),w=await o.trocar(S,h);a.location.href=w||a.location.href}catch(S){console.warn("[SEI Pro] troca de unidade:",S),v.definirEstado({tipo:"erro",mensagem:"N\xE3o foi poss\xEDvel trocar de unidade."}),v.definir([g()])}},y=async()=>{if(!(f||u)){u=!0,v.definirEstado({tipo:"carregando"});try{let h=await o.obterTela(n),S=vo(h);S.length&&(p=S,t&&yo(t,S),f=!0),v.definirEstado({tipo:"pronto"}),v.definir([g()]),v.atualizar()}catch{u=!1,v.definirEstado({tipo:"erro",mensagem:"N\xE3o foi poss\xEDvel ler as unidades.",tentar:()=>void y()});return}u=!1}};return v.el.addEventListener("click",()=>void y()),v.el.addEventListener("keydown",h=>{["Enter"," ","ArrowDown","ArrowUp"].includes(h.key)&&y()}),i.append(v.el),()=>v.el.remove()}function Bt(e){try{return e()}catch{return null}}function So(e){let{doc:o,win:t,config:r}=e;if(!(!r.trocaUnidade||r.consultasBloqueadas||J(t))&&!(!o.querySelector("#divInfraBarraSistemaPadraoD")||o.querySelector("#ifrArvore")))return Ut(e)}var Ft={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function Vt(e,o){let t=e[o],r="";for(o+=1;o<e.length;){let a=e[o];if(a==="\\"){let n=e[o+1];if(n==="u"&&/^[0-9a-fA-F]{4}$/.test(e.slice(o+2,o+6))){r+=String.fromCharCode(parseInt(e.slice(o+2,o+6),16)),o+=6;continue}r+=Ft[n]??n,o+=2;continue}if(a===t)return[r,o+1];r+=a,o+=1}return[r,o]}function jt(e,o){let t=[],r=o;for(;r<e.length;){let a=e[r];if(a===")")return[t,r+1];if(a===","||/\s/.test(a)){r+=1;continue}if(a==='"'||a==="'"){let[s,c]=Vt(e,r);t.push(s),r=c;continue}let n=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(e.slice(r,r+32));if(n){let s=n[1];t.push(s==="null"?null:s==="true"?!0:s==="false"?!1:Number(s)),r+=s.length;continue}let i=0;for(;r<e.length;){let s=e[r];if(s==="(")i+=1;else if(s===")"){if(i===0)break;i-=1}else if(s===","&&i===0)break;r+=1}t.push(null)}return[t,r]}function wo(e,o){let t=[],r=new RegExp(`\\b${o}\\(`,"g");for(let a of e.matchAll(r)){let[n]=jt(e,a.index+a[0].length);t.push(n)}return t}var Wt=[["preto","#000000"],["branco","#fbfbfe"],["cinza","#c0c0c0"],["vermelho","#ed1c24"],["amarelo","#fff201"],["verde","#0aff00"],["azul","#4285f4"],["rosa","#ff1cae"],["roxo","#68329b"],["ciano","#09ffff"]],Gt=["branco","amarelo"],Lo=/#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z])/i;function Jt(e){let o=e.split(/[?#]/)[0]??"";return o.slice(o.lastIndexOf("/")+1).toLowerCase()}function ee(e){return Lo.exec(e)?.[0]??null}function Mo(e){return e.replace(new RegExp(Lo.source,"gi"),"").replace(/\s+/g," ").trim()}function Ce(e,o){let t=Jt(e);if(!t)return null;let r=null;for(let[a,n]of Wt)t.includes(a)&&(r=n);return r=ee(o)??r,r?{cor:r,sombra:Gt.some(a=>t.includes(a))}:null}var Co="data-spro-cor";function Do(e,o,t){(e.getAttribute(Co)!==o||e.getAttribute("data-color")!=="true")&&(e.style.color=o,e.setAttribute("data-color","true"),e.setAttribute(Co,o)),t?e.setAttribute("data-shadow","true"):e.hasAttribute("data-shadow")&&e.removeAttribute("data-shadow")}function Xt(e,o){let t=e.getAttribute("onmouseover");if(t){let r=wo(t,"infraTooltipMostrar")[0]?.[1];return typeof r=="string"?r:""}return o.getAttribute("title")??e.getAttribute("title")??""}function le(e,o){let t=e.querySelector("img");if(!t)return!1;let r=Ce(t.getAttribute("src")??"",o??Xt(e,t));return r?(Do(e,r.cor,r.sombra),!0):!1}function Kt(e){for(let o of e.querySelectorAll('#frmMarcadorLista td:nth-child(2) a[href="#"]')){let t=o.closest("td")?.nextElementSibling?.textContent??"";le(o,t)}}function qo(e,o){for(let t of e.querySelectorAll(`${o} a.dd-option, ${o} a.dd-selected`)){let r=t.querySelector(".dd-option-text, .dd-selected-text")?.textContent??"";le(t,r)}}function Yt(e){for(let o of e.querySelectorAll('#frmProcedimentoControlar #tblMarcadores img[src*="marcador_"]')){let t=o.closest("td"),r=t?.nextElementSibling?.textContent?.trim()??"",a=Ce(o.getAttribute("src")??"",r);if(!a)continue;let n=o.parentElement?.classList.contains("tagUserColorPro")?o.parentElement:null;if(!n){n=e.createElement("span"),n.className="tagUserColorPro",o.before(n),n.append(o),r&&!o.getAttribute("title")&&o.setAttribute("title",r);let i=t?.nextElementSibling;i&&ee(r)&&(i.textContent=Mo(r))}Do(n,a.cor,a.sombra)}}function To(e){if(!!!e.querySelector("#divArvore"))for(let t of e.querySelectorAll('a[href*="andamento_marcador_gerenciar"]'))le(t);Kt(e),qo(e,"#selStaIcone"),qo(e,"#selMarcador"),Yt(e);for(let t of e.querySelectorAll("#btnLiberarMarcador"))le(t)}function Zt(e,o){let t=ee(e);return t?e.replace(t,o):`${e} ${o}`.trim()}function Qt(e){let o=e.querySelector("#frmMarcadorCadastro #txtNome");if(!o||e.getElementById("sproCorMarcador"))return null;let t=ee(o.value),r=e.createElement("label");r.id="lblUserColor",r.className="infraLabelOpcional",r.setAttribute("for","sproCorMarcador"),r.style.display="block",r.textContent="Cor Personalizada:";let a=e.createElement("input");a.type="color",a.id="sproCorMarcador",t&&t.length===7&&(a.value=t.toLowerCase()),a.addEventListener("input",()=>{o.value=Zt(o.value,a.value)});let n=e.createElement("div");return n.style.cssText="position:absolute;top:0;left:63%",n.append(r,a),o.after(n),a}function Po({doc:e,config:o}){if(!o.coresMarcadores)return()=>{};Qt(e),To(e);let t=!1,r=new MutationObserver(()=>{t||(t=!0,setTimeout(()=>{t=!1,To(e)},150))});return e.querySelector("#frmMarcadorCadastro, #frmGerenciarMarcador")&&r.observe(e.body,{childList:!0,subtree:!0}),()=>r.disconnect()}var qe="optionsPro",ko="orderMenuSEI";function Te(e){return(e??"").replace(/\s+/g," ").trim()}function Io(e){try{let t=JSON.parse(e.getItem(qe)??"{}")?.[ko];if(!Array.isArray(t))return[];let r=new Set;for(let a of t){let n=typeof a=="string"?Te(a):"";n&&r.add(n)}return[...r]}catch{return[]}}function Oo(e,o){let t={};try{let r=JSON.parse(e.getItem(qe)??"{}");r&&typeof r=="object"&&!Array.isArray(r)&&(t=r)}catch{t={}}t[ko]=[...o],e.setItem(qe,JSON.stringify(t))}function Ho(e,o){let t=new Set(e),r=o.filter(n=>t.has(n)),a=new Set(r);return[...r,...e.filter(n=>!a.has(n))]}var No="http://www.w3.org/2000/svg",er={link:{caminho:"M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z",viewBox:"0 0 24 24"},historico:{caminho:"M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3",viewBox:"0 0 24 24"},pdf:{caminho:"M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z",viewBox:"0 0 24 24"},lote:{caminho:"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z",viewBox:"-1 -1 26 26"}},or={evento:"spro-link-permanente-abrir",pronto:"data-seipro-link-permanente",rotulo:"a Pesquisa de Link Permanente"},tr={evento:"spro-historico-abrir",pronto:"data-seipro-historico",rotulo:"o Hist\xF3rico de Processos Visitados"},rr={evento:"spro-processos-lote-abrir",pronto:"data-seipro-processos-lote",rotulo:"os Processos em Lote"};function nr(e,o){let t=[{id:"pesquisaLinkPermanentePro",rotulo:"Pesquisar Link Permanente",icone:"link",abre:or}];return e.menuHistorico&&t.push({id:"historicoProcessosPro",rotulo:"Hist\xF3rico de Processos Visitados",icone:"historico",abre:tr}),e.menuPdf&&o&&t.push({id:"ferramentasPdfPro",rotulo:"Ferramentas de PDF",icone:"pdf",href:o}),e.menuLote&&t.push({id:"processosLotePro",rotulo:"Processos em Lote",icone:"lote",abre:rr}),t}function ar(e){let o=e.querySelector("#divInfraSidebarMenu ul#infraMenu");if(o)return{lista:o,novo:!0};let t=e.querySelector("#divInfraAreaTelaE #main-menu");return t?{lista:t,novo:!1}:null}function ir(e,o){let{caminho:t,viewBox:r}=er[o],a=e.createElementNS(No,"svg");a.setAttribute("class","iconMenuPro"),a.setAttribute("width","24"),a.setAttribute("height","24"),a.setAttribute("viewBox",r),a.setAttribute("aria-hidden","true");let n=e.createElementNS(No,"path");return n.setAttribute("fill","currentColor"),n.setAttribute("d",t),a.append(n),a}function sr(e,o,t,r=()=>{}){if(o.lista.querySelector("#pesquisaLinkPermanentePro"))return!1;for(let a of t){let n=e.createElement("a");n.id=a.id,n.className="newLinksMenuPro",a.href&&(n.setAttribute("href",a.href),n.setAttribute("target","_blank"),n.setAttribute("rel","noopener"));let i=a.abre;i&&(n.setAttribute("href","#"),n.addEventListener("click",p=>{p.preventDefault(),lr(e,i,r)})),o.novo&&n.append(ir(e,a.icone));let s=e.createElement("span");s.textContent=a.rotulo,n.append(s);let c=e.createElement("li");c.append(n),o.lista.append(c)}return!0}function lr(e,o,t){if(!e.documentElement.hasAttribute(o.pronto))return t(`N\xE3o foi poss\xEDvel abrir ${o.rotulo} nesta tela. Recarregue a p\xE1gina (F5) e tente de novo.`),!1;let r=e.defaultView?.CustomEvent??CustomEvent;return e.dispatchEvent(new r(o.evento)),!0}function ce(e){return Te(e.querySelector("a")?.textContent)}function cr(e,o){let t=[...e.children].filter(n=>n.tagName==="LI"),r=new Map;for(let n of t){let i=ce(n);i&&!r.has(i)&&r.set(i,n)}let a=Ho([...r.keys()],o);for(let n of a)e.append(r.get(n));for(let n of t)ce(n)||e.append(n)}function ur(e,o,t){let r=null,a=()=>[...o.children].filter(f=>f.tagName==="LI"),n=f=>{let u=f.target;for(;u&&u.parentElement!==o;)u=u.parentElement;return u&&u.tagName==="LI"?u:null},i=f=>{let u=n(f);u&&(r=u,u.classList.add("spro-menu-arrastando"),f.dataTransfer?.setData("text/plain",ce(u)),f.dataTransfer&&(f.dataTransfer.effectAllowed="move"))},s=f=>{if(!r)return;let u=n(f);if(!u||u===r)return;f.preventDefault();let g=u.getBoundingClientRect();f.clientY>g.top+g.height/2?u.after(r):u.before(r)},c=f=>{r&&(f.preventDefault(),r.classList.remove("spro-menu-arrastando"),r=null,Oo(t,a().map(ce).filter(Boolean)))},p=()=>{r?.classList.remove("spro-menu-arrastando"),r=null};for(let f of a())f.setAttribute("draggable","true");return o.addEventListener("dragstart",i),o.addEventListener("dragover",s),o.addEventListener("drop",c),o.addEventListener("dragend",p),()=>{o.removeEventListener("dragstart",i),o.removeEventListener("dragover",s),o.removeEventListener("drop",c),o.removeEventListener("dragend",p);for(let f of a())f.removeAttribute("draggable")}}function pr(e,o,t){let r=e.querySelector('#divInfraBarraSistemaE img[src*="sei_logo"], #divInfraBarraSistemaPadraoE img[src*="sei_logo"]');if(!r||r.classList.contains("versionSEIPro")||!o||!t)return!1;let a=r.getAttribute("title")??"";return r.setAttribute("title",`${a} (${o}: Vers\xE3o ${t})`.trim()),r.classList.add("versionSEIPro"),!0}function dr(){try{return chrome.runtime.getURL("html/ferramentas-pdf.html")}catch{return null}}function Ro({doc:e,config:o,deps:t}){pr(e,t.nomeDaExtensao,t.versao);let r=ar(e);r&&(sr(e,r,nr(o,dr()),a=>{let n=e.defaultView;n?.alertaBoxPro?n.alertaBoxPro("Error","exclamation-triangle",a):console.warn(`[SEI Pro] ${a}`)}),o.ordenarMenu&&(cr(r.lista,Io(localStorage)),ur(e,r.lista,localStorage)))}var mr=/acao=procedimento_gerar(?:&amp;|&)acao_origem=procedimento_gerar/,fr="\xB1",gr="\xA5",Uo="spro-novoproc-unidade",br=250,hr=16;function xr(e){let o=e.querySelector("form#frmProcedimentoCadastro");return!!o&&mr.test(o.getAttribute("action")??"")}function vr(e){for(let o of e.querySelectorAll("script:not([src])")){let t=/['"](controlador_ajax\.php\?acao_ajax=contato_auto_completar[^'"]*)['"]/.exec(o.textContent??"");if(t?.[1])return Q(t[1])}return null}function yr(e,o){for(let t of e.matchAll(/<item\s+([^>]*)>/g)){let r=ae(`<i ${t[1]}></i>`).querySelector("i"),a=Q(r?.getAttribute("descricao")??""),n=r?.getAttribute("id")??"";if(n&&n!=="null"&&a.includes(`(${o})`))return{id:n,descricao:a}}return null}function Er(e){let o=V(e.location.href);return async(t,r)=>(await o.enviar(t,[["palavras_pesquisa",r]],{aceitarValidacao:!0,utf8:!0})).html}function Ar(e,o){try{let t=JSON.parse(e?.getItem(`${Uo}:${o}`)??"null");return t?.id&&t.descricao?t:null}catch{return null}}function _o(e){e?.click()}function $o(e,o){e&&o&&(e.value=o)}function Bo(e,o,t=0){let r=e.doc.querySelector("#selHipoteseLegal");if(r&&[...r.options].some(n=>n.value===o)&&r){for(let i of r.options)i.selected=i.value===o;for(let i of r.options)i.value===o?i.setAttribute("selected",""):i.removeAttribute("selected");let n=e.doc.defaultView.Event;r.dispatchEvent(new n("change",{bubbles:!0}));return}t<hr&&e.win.setTimeout(()=>Bo(e,o,t+1),br)}function Sr(e,o){let t=e.querySelector("#hdnInteressadosProcedimento"),r=e.querySelector("#selInteressadosProcedimento");if(!t||!r||[...r.options].some(i=>i.value===o.id))return;let a=e.createElement("option");a.value=o.id,a.textContent=o.descricao,r.append(a);let n=t.value;t.value=`${n?`${n}${gr}`:""}${o.id}${fr}${o.descricao}`}async function wr(e,o,t){let r=ho(e.doc);if(!r)return!1;let a=Ar(t,r);if(!a){let n=vr(e.doc);if(!n||(a=yr(await o(n,r),r),!a))return!1;try{t?.setItem(`${Uo}:${r}`,JSON.stringify(a))}catch{}}return Sr(e.doc,a),!0}function Fo(e,o=Er(e.win),t=Cr(e.win)){let{doc:r}=e,a=e.config.novoProcesso;!a.ligado||!xr(r)||(a.publico&&!Lr(r)&&_o(r.querySelector("#optPublico")),$o(r.querySelector("#txaObservacoes"),a.observacoes),$o(r.querySelector("#txtDescricao"),a.especificacao),a.sigilo&&(_o(r.querySelector(`input[name="rdoNivelAcesso"][value="${a.sigilo.nivel.replace(/"/g,"")}"]`)),Bo(e,a.sigilo.hipotese)),a.unidadeInteressada&&Mr(e,o,t))}function Lr(e){for(let o of e.querySelectorAll('input[name="rdoNivelAcesso"]'))if((o.checked||o.hasAttribute("checked"))&&o.id!=="optPublico")return!0;return!1}var zo="Incluir minha unidade";function Mr(e,o,t){let{doc:r}=e;if(r.querySelector(".spro-incluir-unidade"))return;let a=r.querySelector("#txtInteressadoProcedimento")??r.querySelector("#selInteressadosProcedimento");if(!a)return;let n=r.createElement("button");n.type="button",n.className="infraButton spro-incluir-unidade",n.textContent=zo,n.title="Inclui a sua unidade entre os interessados (uma consulta ao autocompletar do SEI, como se voc\xEA a digitasse)",n.addEventListener("click",()=>{n.disabled=!0,wr(e,o,t).then(i=>{n.textContent=i?"Unidade inclu\xEDda":"Unidade n\xE3o encontrada",i||(n.disabled=!1)}).catch(i=>{console.warn("[SEI Pro] interessado padr\xE3o:",i),n.textContent=zo,n.disabled=!1})}),a.after(n)}function Cr(e){try{return e.sessionStorage}catch{return null}}function Vo(e,o=e.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:o,status:200,get html(){return e.documentElement.outerHTML},doc:e}}var jo=["#frmAcompanhamentoLista","#frmProcedimentoSobrestar","#frmBlocoLista","#frmProtocoloModeloLista","#frmTextoPadraoInternoLista","#frmContatoLista","#frmMarcadorLista","#frmContatoRelatorioTemporarios","#frmProcedimentoRelatorioSigilosos","#frmUnidadeLista","#frmAssinanteLista","#frmGrupoContatoLista","#frmGrupoUnidadeLista","#frmHipoteseLegalLista","#frmUsuarioLista"];function De(e){return/infraAcaoPaginar\(\s*['"]\+['"]/.test(e)}function Wo(e){return e.replace(/\s+-\s+\d+\s+a\s+\d+(?=\s*\))/,"")}function qr(e){let o=e.querySelector("div.pesquisaPaginas .pesquisaPaginaSelecionada")??e.querySelector("div.paginas b"),t=Number.parseInt((o?.textContent??"").trim(),10);return Number.isFinite(t)&&t>0?t:null}function Go(e){let o=[...e.querySelectorAll("div.pesquisaPaginas a, div.paginas span.pequeno")],t=o[o.length-1];return!!t&&/^Pr.xima$/.test((t.textContent??"").trim())}function Pe(e){let o=[...e.querySelectorAll("div.pesquisaPaginas a, div.paginas span.pequeno a, div.paginas a")],t=o[o.length-1]?.getAttribute("href")??"",r=/navegar\(\s*['"]?(\d+)/.exec(t)?.[1];if(r!==void 0)return Number.parseInt(r,10);let a=qr(e);return a===null?null:a*10}function ue(e){return[...e.querySelectorAll("tr")].filter(o=>o.closest("table")===e&&!o.classList.contains("infraTrOrdenacao")&&!o.classList.contains("spro-filtro")&&o.querySelector("th")===null&&o.querySelector("td")!==null&&o.querySelector("td.infraTdSetaOrdenacao")===null)}function oe(e){for(let o of[...e.querySelectorAll("script")])o.remove();return e.tagName==="SCRIPT"&&(e.textContent=""),e}var Tr=500,Jo="#divInfraAreaTabela table",Dr="Desmarque a op\xE7\xE3o de carregar todas as p\xE1ginas (recarregue a tela) para usar esta sele\xE7\xE3o";function ke(e,o,t){let r=V(o.location.href);return async a=>(await K.de(Vo(e,o.location.href),t,r).definir(a).enviar({aceitarValidacao:!0})).doc}function Pr(e){let o=e[0];if(!o)return;let t=o.classList.contains("infraTrClara");!t&&!o.classList.contains("infraTrEscura")||e.forEach((r,a)=>{let n=a%2===0===t;r.classList.toggle("infraTrClara",n),r.classList.toggle("infraTrEscura",!n)})}async function kr(e,o,t,r={}){let a=e.querySelector(o),n=e.querySelector(Jo);if(!a||!n)return{paginas:0,linhas:0,parou:!1};let i=Number.parseInt(a.querySelector("#hdnInfraPaginaAtual")?.value??"0",10)||0,s=ue(n),c=i+1,p=De(e.documentElement.outerHTML)||i>0,f=[];i>0&&(f=s,s=[],c=0);let u=i>0?0:1,g=i,v=!1;for(;p&&u<Tr;){if(r.parar?.()){v=!0;break}let y=await t({hdnInfraPaginaAtual:String(c)});g=c;let h=ue(y.querySelector(Jo)??y.createElement("table"));if(!h.length)break;for(let w of f)w.remove();f=[];let S=s[s.length-1]?.parentElement??n.querySelector("tbody")??n;for(let w of h){for(let C of w.querySelectorAll("input.infraCheckbox"))C.disabled=!0,C.setAttribute("data-spro-desligada","1"),C.closest("td")?.setAttribute("title",Dr);S.append(oe(w))}s=ue(n),u+=1,c+=1,p=De(y.documentElement.outerHTML),r.aoProgredir?.({paginas:u,linhas:s.length})}if(g!==i)try{await t({hdnInfraPaginaAtual:String(i)})}catch{}Pr(s);let m=n.querySelector("caption.infraCaption");m&&(m.textContent=Wo(m.textContent??""));for(let y of e.querySelectorAll(".infraAreaPaginacao"))y.style.visibility="hidden";return n.dispatchEvent(new e.defaultView.CustomEvent("spro-linhas-acrescentadas",{bubbles:!0})),{paginas:u,linhas:s.length,parou:v}}function Ir(e,o){let{doc:t,win:r}=e,a=[...t.querySelectorAll(".infraAreaPaginacao")].filter(s=>s.querySelector("a, select"));if(!a.length||t.querySelector(".spro-carregar-todas"))return;let n=!1,i=t.createElement("button");i.type="button",i.className="spro-tabela-botao spro-carregar-todas",i.textContent="Carregar todas as p\xE1ginas",i.addEventListener("click",async()=>{if(i.dataset.carregando==="1"){n=!0,i.textContent="Parando...";return}i.dataset.carregando="1",n=!1,i.textContent="Carregando... (clique para parar)";try{let s=await kr(t,o,ke(t,r,o),{parar:()=>n,aoProgredir:c=>{i.textContent=`Carregando... ${c.linhas} linhas (clique para parar)`}});i.textContent=s.parou?`Carregadas ${s.linhas} linhas (parou)`:`Todas carregadas: ${s.linhas} linhas`}catch(s){console.warn("[SEI Pro] carregar todas as p\xE1ginas:",s),i.textContent="N\xE3o foi poss\xEDvel carregar todas"}finally{i.dataset.carregando="0",i.disabled=!0}}),a[0].prepend(i)}function Xo(e){if(!e.config.removerPaginacao)return;let o=jo.find(t=>e.doc.querySelector(t));o&&(J(e.win)||Ir(e,o))}var Or=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function Ie(e={}){return({titulo:o,conteudo:t,icone:r,largura:a,aoFechar:n})=>{let i=x("dialog",{class:"spro-dialogo","aria-label":o});a&&(i.style.width=`min(${a}px, calc(100vw - 24px))`);let s=()=>{i.open&&i.close()};return i.append(x("header",{},r?x("span",{class:"spro-dialogo-icone","aria-hidden":"true"},k(r,18)):null,x("h2",{},o),x("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:s},k("fechar",16))),x("div",{class:"spro-dialogo-corpo"},t)),i.addEventListener("close",()=>{i.remove(),e.aoFechar?.(),n?.()}),document.body.append(i),e.aoAbrir?.(),i.showModal(),i.querySelector(Or)?.focus({preventScroll:!0}),{fechar:s}}}function Ko(e){return(o,t="Confirmar",r="Cancelar")=>new Promise(a=>{let n=!1,i=null,s=x("div",{},x("p",{},o),x("div",{class:"spro-dialogo-rodape"},x("button",{type:"button",class:"spro-botao",onclick:()=>i?.fechar()},r),x("button",{type:"button",class:"spro-botao perigo",onclick:()=>{n=!0,i?.fechar()}},t)));i=e({titulo:"Confirmar",icone:"alerta",conteudo:s,aoFechar:()=>a(n)})})}function Y(e,o,t,r=1e4){let a=URL.createObjectURL(new Blob([o],{type:t})),n=x("a",{href:a,download:e});document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(a),r).unref?.()}var Yo="\xBA",Hr=new RegExp(`\\s*N${Yo}\\s*$`),Nr=new RegExp(`^(.*?)\\s*N${Yo}\\s*(\\S+)`);function Z(e,o){if(!o)return null;try{let t=new URL(e.baseURI||e.location?.href||"http://localhost/"),r=new URL(o,t);return r.protocol!=="http:"&&r.protocol!=="https:"||r.origin!==t.origin?null:r.href}catch{return null}}function I(e){return H(e?.textContent??"")}function Rr(e){return I(e).replace(/^[^:]+:\s*/,"")}function _r(e){let o=[];for(let t of e.querySelectorAll("#conteudo table.pesquisaResultado tr.pesquisaTituloRegistro")){let r=t.querySelector("td.pesquisaTituloEsquerda"),a=[...r?.querySelectorAll("a")??[]],n=a.find(g=>/acao=procedimento_trabalhar/.test(g.getAttribute("href")??"")&&g.classList.contains("protocoloNormal")),i=a.find(g=>/acao=documento_visualizar/.test(g.getAttribute("href")??""))??null,s=a.find(g=>/acao=documento_download_anexo/.test(g.getAttribute("href")??""))??null,c=t.nextElementSibling,f=[...c?.nextElementSibling?.querySelectorAll("td.pesquisaMetatag")??[]],u=g=>f.find(v=>I(v).startsWith(g));o.push({tr:t,protocolo:I(n),tipo:I(r?.querySelector("span")).replace(Hr,""),numeroSei:I(t.querySelector("td.pesquisaTituloDireita a"))||I(t.querySelector("td.pesquisaTituloDireita")),trecho:I(c?.querySelector("td.pesquisaSnippet")).replace(/\s*\.\.\.\s*$/,""),unidade:I(u("Unidade")?.querySelector("a")),usuario:I(u("Usu")?.querySelector("a")),data:Rr(u("Inclus")??u("Data")),linkProcesso:Z(e,n?.getAttribute("href")),linkDocumento:Z(e,i?.getAttribute("href")),linkAnexo:Z(e,s?.getAttribute("href")),elDocumento:i,elAnexo:s})}return o}function $r(e){let o=[];for(let t of e.querySelectorAll("#conteudo table.resultado")){let r=[...t.querySelectorAll("tr")].filter(m=>m.closest("table")===t),a=r[0];if(!a)continue;let n=[...a.querySelectorAll("a")],i=n.find(m=>m.classList.contains("arvore"))??n[0],s=n.find(m=>/acao=documento_visualizar/.test(m.getAttribute("href")??""))??null,c=n.find(m=>/acao=documento_download_anexo/.test(m.getAttribute("href")??""))??null,p=[...a.querySelectorAll("td")],u=[...r[2]?.querySelector("table tr")?.querySelectorAll("td")??[]],g=I(p[0]),v=Nr.exec(g);o.push({tr:a,protocolo:v?.[2]??"",tipo:v?.[1]??g,numeroSei:I(a.querySelector("td.resTituloDireita"))||I(p[1]),trecho:I(r[1]?.querySelector("td")),unidade:I(u[0]?.querySelector("a")),usuario:I(u[1]?.querySelector("a")),data:I(u[2]).replace(/^Data:\s*/,""),linkProcesso:Z(e,i?.getAttribute("href")),linkDocumento:Z(e,s?.getAttribute("href")),linkAnexo:Z(e,c?.getAttribute("href")),elDocumento:s,elAnexo:c})}return o}function pe(e){return e.querySelector("#conteudo table.pesquisaResultado")?_r(e):$r(e)}function Zo(e){return e.querySelector('input[name="rdoPesquisarEm"]:checked')?.getAttribute("value")==="P"}function Qo(e){return e?["Processo","Tipo","Unidade Geradora","Usu\xE1rio","Data","Link do Processo"]:["Processo","Tipo","N\xFAmero SEI","Descri\xE7\xE3o","Unidade Geradora","Usu\xE1rio","Data","Link do Processo","Link do Documento"]}function et(e,o){let t=e.trecho.replace(/;/g,",");return o?[e.protocolo,e.tipo,e.unidade,e.usuario,e.data,e.linkProcesso??""]:[e.protocolo,e.tipo,e.numeroSei,t,e.unidade,e.usuario,e.data,e.linkProcesso??"",e.linkDocumento??e.linkAnexo??""]}function de(e,o){return H(e).split("").filter(r=>r.charCodeAt(0)>=32&&!'<>:"/\\|?*'.includes(r)).join("").trim().slice(0,120)||o}function ot(e){let o=t=>{let r=/^[=+\-@\t\r]/.test(t)?`'${t}`:t;return/[;"\n\r]/.test(r)?`"${r.replace(/"/g,'""')}"`:r};return`\uFEFF${e.map(t=>t.map(o).join(";")).join(`\r
`)}`}function F(e){return H(e.textContent??"")}function zr(e){return e.classList.contains("spro-filtro")||e.classList.contains("notCopy")||e.hasAttribute("hidden")?!1:e.style?.display!=="none"}function Oe(e){let o=[...e.querySelectorAll("tr")].filter(zr),t=o.find(s=>s.children.length>0&&[...s.children].every(c=>c.tagName==="TH")),r=t?[...t.children].map(F):[],a=o.filter(s=>s!==t&&[...s.children].some(c=>c.tagName==="TD")).map(s=>[...s.children].map(F)),n=Math.max(r.length,...a.map(s=>s.length),0),i=[];for(let s=0;s<n;s++)a.some(c=>(c[s]??"")!=="")&&i.push(s);return a=a.map(s=>i.map(c=>s[c]??"")),{titulos:i.map(s=>r[s]??""),linhas:a}}function me(e){return ot([e.titulos,...e.linhas])}function Ur(e){return[e.titulos,...e.linhas].map(o=>o.join("	")).join(`\r
`)}var Br="border: 1px solid #b0b0b0; padding: 4px 8px; vertical-align: top; text-align: left;";function Fr(e,o,t=""){let r=e.createElement("table");if(r.setAttribute("style","border-collapse: collapse; font-family: Arial, Helvetica, sans-serif; font-size: 10pt;"),t){let n=e.createElement("caption");n.setAttribute("style","text-align: left; font-weight: bold; padding: 0 0 4px 0;"),n.textContent=t,r.append(n)}let a=(n,i)=>{let s=e.createElement("tr");for(let c of n){let p=e.createElement(i);p.setAttribute("style",`${Br} font-weight: ${i==="th"?"bold":"normal"};`),p.textContent=c,s.append(p)}return s};o.titulos.some(Boolean)&&r.append(a(o.titulos,"th"));for(let n of o.linhas)r.append(a(n,"td"));return r.outerHTML}async function fe(e,o,t,r,a=""){let n=Ur(o);if(t.write&&r)try{return await t.write([new r({"text/html":new Blob([Fr(e,o,a)],{type:"text/html"}),"text/plain":new Blob([n],{type:"text/plain"})})]),"rico"}catch{}return await t.writeText(n),"texto"}function tt(e,o,t="tabela"){let r=se(e.querySelector(".infraBarraLocalizacao")?.textContent??"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),a=i=>String(i).padStart(2,"0"),n=`${o.getFullYear()}${a(o.getMonth()+1)}${a(o.getDate())}_${a(o.getHours())}${a(o.getMinutes())}${a(o.getSeconds())}`;return`${r||t}_SEIPro_${n}.csv`}var Vr=2e3,nt="infraDocBaixado";function rt(e){let o=Zo(e);return{titulos:Qo(o),linhas:pe(e).map(t=>et(t,o))}}function jr(e,o,t,r){r();let a=Ie(),n=x("iframe",{class:"spro-vis-quadro",src:t.href,title:t.titulo}),i=null,s=[];t.anexo||s.push(x("button",{type:"button",class:"spro-botao",onclick:()=>n.contentWindow?.print()},k("imprimir",14)," Imprimir")),s.push(x("button",{type:"button",class:"spro-botao",onclick:()=>{if(t.anexo){let p=x("a",{href:t.href,download:t.nomeArquivo});e.body.append(p),p.click(),p.remove();return}let c=n.contentDocument?.documentElement?.outerHTML;c&&Y(`${t.nomeArquivo}.html`,`\uFEFF<!DOCTYPE html>${c}`,"text/html;charset=utf-8")}},k("baixar",14)," Baixar"),x("button",{type:"button",class:"spro-botao",onclick:()=>o.open(t.href,"_blank","noopener")},k("novaAba",14)," Abrir em nova aba")),i=a({titulo:t.titulo||"Visualiza\xE7\xE3o r\xE1pida",icone:"olho",largura:960,conteudo:x("div",{class:"spro-vis"},n,x("div",{class:"spro-dialogo-rodape"},...s))})}function Ne(e,o,t){let r=0;for(let a of pe(e)){let n=[[a.elDocumento,a.linkDocumento,!1],[a.elAnexo,a.linkAnexo,!0]];for(let[i,s,c]of n){if(!i||!s||i.nextElementSibling?.classList.contains("quickview"))continue;let p=[a.numeroSei,a.protocolo].filter(Boolean).join(" - "),f=x("a",{class:"quickview",role:"button",tabindex:"0",title:"Visualiza\xE7\xE3o r\xE1pida","aria-label":"Visualiza\xE7\xE3o r\xE1pida",onclick:u=>{u.preventDefault(),Wr(a.tr),jr(e,o,{titulo:p,href:s,anexo:c,nomeArquivo:de(p,"documento")},t)},onkeydown:u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),u.currentTarget.click())}},k("olho",14));i.after(f),r+=1}}return r}function Wr(e){for(let o of e.closest("table")?.querySelectorAll("tr.infraTrAcessada")??[])o.classList.remove("infraTrAcessada");e.classList.add("infraTrAcessada")}function at(e){return e.filter(o=>!o.tr.classList.contains(nt)&&(o.linkDocumento||o.linkAnexo))}function Gr(e){return/<title[^>]*>([\s\S]*?)<\/title>/i.exec(e)?.[1]??""}async function Jr(e,o){let t={baixados:0,falhas:0,parou:!1},r=!0;for(let a of at(e)){r||await o.esperar(Vr),r=!1,o.estado(a,"baixando");try{if(a.linkDocumento){let n=await o.obterHtml(a.linkDocumento);o.salvarHtml(de(Gr(n)||a.numeroSei,`documento_${a.numeroSei||t.baixados+1}`),n)}else a.linkAnexo&&o.salvarAnexo(a.linkAnexo,de(a.elAnexo?.textContent??"",`anexo_${a.numeroSei||t.baixados+1}`));a.tr.classList.add(nt,"infraTrAcessada"),o.estado(a,"baixado"),t.baixados+=1}catch(n){if(o.estado(a,"erro"),t.falhas+=1,o.pararSe?.(n)){t.parou=!0;break}}}return t}function He(e,o,t=1500){let r=e.querySelector(".text"),a=r?.textContent??"";r&&(r.textContent=o),setTimeout(()=>{r&&(r.textContent=a)},t)}function Xr(e){let{doc:o,win:t}=e,r=o.querySelector("#conteudo .pesquisaBarra"),a=o.querySelector("#conteudo table.pesquisaResultado, #conteudo table.resultado");if(!r&&!a||o.querySelector(".spro-pesquisa-ferramentas"))return;let n=(s,c,p)=>x("button",{type:"button",class:"spro-tabela-botao",onclick:f=>void p(f.currentTarget)},k(c,12),x("span",{class:"text"},s)),i=x("div",{class:"spro-pesquisa-ferramentas"},n("Baixar Lista","baixar",s=>{Y(`Pesquisa_SEIPro_${Yr(new Date)}.csv`,me(rt(o)),"text/csv;charset=utf-8"),He(s,"Lista baixada...")}),n("Copiar","copiar",async s=>{await fe(o,rt(o),navigator.clipboard,typeof ClipboardItem>"u"?void 0:ClipboardItem),He(s,"Copiado...")}),n("Baixar Documentos","baixar",async s=>{let c=pe(o),p=at(c);if(!p.length||(e.usarBase(),!await Ko(Ie())(`Baixar ${p.length} documento(s) desta p\xE1gina de resultados? O SEI Pro abre um por vez, com 2 segundos entre eles, como se voc\xEA os abrisse um a um.`,"Baixar")))return;let g=V(t.location.href),v=await Jr(c,{obterHtml:async m=>(await g.obter(m)).html,salvarHtml:(m,y)=>Y(`${m}.html`,`\uFEFF${y}`,"text/html;charset=utf-8"),salvarAnexo:(m,y)=>{let h=x("a",{href:m,download:y});o.body.append(h),h.click(),h.remove()},esperar:m=>new Promise(y=>setTimeout(y,m)),estado:(m,y)=>Kr(o,m,y),pararSe:m=>m?.codigo==="SEI_SESSAO_EXPIRADA"});He(s,v.falhas?`Baixados ${v.baixados}, ${v.falhas} com erro`:`Baixados ${v.baixados}`,4e3)}));r?r.append(i):a?.before(i)}function Kr(e,o,t){let r=o.elDocumento??o.elAnexo;if(!r)return;let a=r.parentElement?.querySelector(".downloadview");a||(a=e.createElement("a"),a.className="downloadview",r.parentElement?.append(a)),a.setAttribute("data-estado",t),a.title=t==="baixando"?"Baixando documento...":t==="baixado"?"Documento baixado":"Erro ao baixar documento",a.textContent=t==="baixando"?" \u23F3":t==="baixado"?" \u2713":" \u26A0"}function Yr(e){let o=t=>String(t).padStart(2,"0");return`${e.getFullYear()}${o(e.getMonth()+1)}${o(e.getDate())}_${o(e.getHours())}${o(e.getMinutes())}${o(e.getSeconds())}`}function Zr(e,o){let t=e.querySelector("#conteudo table.resultado");!t||e.querySelector("#conteudo table.pesquisaResultado")||o.name!==""||o.scrollTo({top:t.getBoundingClientRect().top+o.scrollY-50})}function it(e){let{doc:o,win:t}=e;o.querySelector("#frmPesquisaProtocolo, #seiSearch")&&o.querySelector("#conteudo table.pesquisaResultado, #conteudo table.resultado")&&(Xr(e),Ne(o,t,e.usarBase),Zr(o,t))}var Re="table.pesquisaResultado",Qr="table.resultado",st=120;function en(e){return e?oe(e):null}function on(e){return e.querySelector(Re)?"div.pesquisaPaginas":"div.paginas"}async function tn(e,o,t,r){if(!Go(e))return!1;let a=Pe(e);if(a===null)return!1;let n=e.querySelector(Re)?Re:Qr,i=on(e),s=e.querySelector(i),c=e.createElement("label");c.className="loadRemovePag",c.textContent="Carregando...",s?.append(c);try{let p=await o({hdnInicio:String(a)}),f=[...p.querySelectorAll(n)].map(oe);if(!f.length)return!1;let u=[...e.querySelectorAll(n)].pop();for(let v of f)u?.after(v),u=v;let g=en(p.querySelector(i));return g&&s&&s.replaceWith(g),Ne(e,r,t),!0}finally{c.remove()}}function lt(e){let{doc:o,win:t,config:r}=e;if(!r.rolagemInfinita||r.consultasBloqueadas||!o.querySelector("#frmPesquisaProtocolo, #seiSearch")||J(t))return;let a=o.querySelector("#seiSearch")?"#seiSearch":"#frmPesquisaProtocolo",n=ke(o,t,a),i=new Set,s=!1,c=async p=>{let f=p.target,u=f===o?o.documentElement:f;if(!(f===o?t.scrollY+t.innerHeight>=o.documentElement.scrollHeight-st:u.scrollTop+u.clientHeight>=u.scrollHeight-st)||s)return;let v=Pe(o);if(!(v===null||i.has(v))){i.add(v),s=!0;try{await tn(o,n,e.usarBase,t)}catch(m){i.delete(v),console.warn("[SEI Pro] rolagem infinita:",m)}finally{s=!1}}};return o.addEventListener("scroll",c,!0),()=>o.removeEventListener("scroll",c,!0)}function te(e){return H(se(e)).toLowerCase()}var rn=/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/;function ge(e){let o=rn.exec(e);if(!o)return Number.NaN;let[,t,r,a,n="00",i="00",s="00"]=o;return+`${a}${r}${t}${n}${i}${s}`}function _e(e){let o=Ae(e).trim().replace(/%$/,"").trim();return/^-?\d{1,3}(\.\d{3})*(,\d+)?$|^-?\d+(,\d+)?$/.test(o)?Number(o.replace(/\./g,"").replace(",",".")):Number.NaN}function ze(e,o){let t=o.map(r=>r.trim()).filter(Boolean);return/\bdata\b/i.test(te(e))&&t.some(r=>!Number.isNaN(ge(r)))?"data":t.length===0?"texto":t.every(r=>!Number.isNaN(ge(r)))?"data":t.every(r=>!Number.isNaN(_e(r)))?"numero":"texto"}var nn=new Intl.Collator("pt-BR",{numeric:!0,sensitivity:"base"});function an(e,o,t,r){let a=r==="asc"?1:-1;if(t==="texto"){let p=e.trim(),f=o.trim();return!p||!f?p===f?0:p?-1:1:a*nn.compare(p,f)}let n=t==="data"?ge(e):_e(e),i=t==="data"?ge(o):_e(o),s=Number.isNaN(n),c=Number.isNaN(i);return s||c?s===c?0:s?1:-1:a*(n-i)}function ct(e,o,t,r){return e.map((a,n)=>n).sort((a,n)=>an(e[a]?.[o]??"",e[n]?.[o]??"",t,r)||a-n)}function ut(e){return e===null?"asc":e==="asc"?"desc":null}function pt(e,o){return o.every((t,r)=>{let a=te(t);return a===""||te(e[r]??"").includes(a)})}function dt(e,o){return e.replace(/\d+/,String(o))}var $e="spro-tabelas-estado";function mt(e,o){try{let r=JSON.parse(e.getItem($e)??"{}")[o];if(!r||typeof r!="object")return null;let a=r.sentido==="asc"||r.sentido==="desc"?r.sentido:null,n=typeof r.coluna=="number"&&Number.isInteger(r.coluna)&&r.coluna>=0&&a?r.coluna:null,i=Array.isArray(r.filtros)?r.filtros.map(s=>typeof s=="string"?s:""):[];return{coluna:n,sentido:n===null?null:a,filtros:i}}catch{return null}}function ft(e,o,t){let r={};try{let n=JSON.parse(e.getItem($e)??"{}");n&&typeof n=="object"&&!Array.isArray(n)&&(r=n)}catch{r={}}t.coluna===null&&t.filtros.every(n=>!n)?delete r[o]:r[o]=t,e.setItem($e,JSON.stringify(r))}function gt(e,o){return e<=o?[e,o]:[o,e]}function sn(e){let o=null,t=()=>[...e.querySelectorAll('input[type="checkbox"]')].filter(a=>!a.disabled&&!a.closest("[hidden], tr[style*='display: none'], tr[style*='display:none']")),r=a=>{let n=a.target;if(!(!n||n.tagName!=="INPUT"||n.type!=="checkbox")){if(a.shiftKey&&o&&o!==n){let i=t(),s=i.indexOf(o),c=i.indexOf(n);if(s!==-1&&c!==-1){let[p,f]=gt(s,c),u=n.checked;for(let g of i.slice(p,f+1))g!==n&&g.checked!==u&&g.click()}}o=n}};return e.addEventListener("click",r),()=>e.removeEventListener("click",r)}function bt({doc:e}){if(!e.querySelector("#frmPesquisaProtocolo, #seiSearch"))return sn(e)}var ln="#divInfraAreaTabela table.infraTable, #frmEstatisticas table.infraTable",cn=".tabelaControle, #tblTipoProcedimento";function un(e){let o=[...e.querySelectorAll("tr")].filter(s=>s.closest("table")===e),t=o.find(s=>s.children.length>0&&[...s.children].every(c=>c.tagName==="TH"));if(!t)return null;let r=o.filter(s=>s!==t&&!s.classList.contains("spro-filtro")&&[...s.children].some(c=>c.tagName==="TD"));if(r.length<2)return null;let a=t.children.length;if(!r.every(s=>s.children.length===a&&[...s.children].every(c=>!c.hasAttribute("colspan")&&!c.hasAttribute("rowspan")))||[...t.children].some(s=>s.hasAttribute("colspan")))return null;let i=r[0].parentElement;return r.some(s=>s.parentElement!==i)?null:{cabecalho:t,titulos:[...t.children],corpo:r,pai:i}}function pn(e,o,t){return!!e.querySelector("#lnkInfraCheck, input[type=checkbox]")||o.every(r=>!!r.children[t]?.querySelector("input[type=checkbox]")&&F(r.children[t])==="")}function dn(e,o,t,r){return`${/[?&]acao=([^&]+)/.exec(o.location.search)?.[1]??o.location.pathname}#${t.id||`t${r}`}`}function mn(e,o,t,r,a){let n=un(t);if(!n)return()=>{};t.setAttribute("data-spro-tabela","1");let i=dn(e,o,t,r),s=n.corpo.map(l=>[...l.children].map(F)),c=[...n.corpo],p=n.titulos.map((l,b)=>!pn(l,n.corpo,b)),f=n.titulos.map((l,b)=>ze(F(l),s.map(d=>d[b]??""))),u=n.titulos.map(()=>""),g=null,v=null,m=t.querySelector("caption"),y=m?.textContent??"",h=e.createElement("tr");h.className="spro-filtro",h.hidden=!0;let S=[];n.titulos.forEach((l,b)=>{let d=e.createElement("td");if(p[b]){let E=e.createElement("input");E.type="text",E.setAttribute("aria-label",`Filtrar ${F(l)}`),E.addEventListener("input",()=>{u[b]=E.value,C(),w()}),d.append(E),S[b]=E}h.append(d)}),n.cabecalho.after(h);let w=()=>ft(a,i,{coluna:g,sentido:v,filtros:[...u]}),C=()=>{let l=c.map((M,L)=>L);g!==null&&v&&(l=ct(s,g,f[g],v));let b=0,d=0;for(let M of l){let L=c[M];n.pai.append(L);let A=pt(s[M],u);L.hidden=!A;for(let O of L.querySelectorAll("input[type=checkbox]"))O.disabled=!A||O.hasAttribute("data-spro-desligada");A&&(b+=1,(L.classList.contains("infraTrClara")||L.classList.contains("infraTrEscura"))&&(L.classList.toggle("infraTrClara",d%2===0),L.classList.toggle("infraTrEscura",d%2===1)),d+=1)}n.cabecalho.after(h);let E=u.some(M=>te(M)!=="");m&&(m.textContent=E?dt(y,b):y),n.titulos.forEach((M,L)=>{M.classList.toggle("spro-ord-asc",g===L&&v==="asc"),M.classList.toggle("spro-ord-desc",g===L&&v==="desc"),g===L&&v?M.setAttribute("aria-sort",v==="asc"?"ascending":"descending"):M.removeAttribute("aria-sort")})},q=l=>{let b=l.target,d=b.closest("th");if(!d||d.parentElement!==n.cabecalho)return;let E=n.titulos.indexOf(d);if(E<0||!p[E]||b.closest("a, button, input, select"))return;v=ut(g===E?v:null),g=v?E:null,C(),w()};n.cabecalho.addEventListener("click",q);let P=()=>{for(let d=c.length-1;d>=0;d--)t.contains(c[d])||(c.splice(d,1),s.splice(d,1));let l=new Set(c),b=[...t.querySelectorAll("tr")].filter(d=>d.closest("table")===t&&!l.has(d)&&d!==n.cabecalho&&!d.classList.contains("spro-filtro")&&[...d.children].some(E=>E.tagName==="TD"));for(let d of b)c.push(d),s.push([...d.children].map(F));f=n.titulos.map((d,E)=>ze(F(d),s.map(M=>M[E]??""))),y=m?.textContent??"",C()};t.addEventListener("spro-linhas-acrescentadas",P),n.titulos.forEach((l,b)=>{p[b]&&(l.classList.add("spro-ordenavel"),l.setAttribute("title","Clique para ordenar"))});let T=e.createElement("div");T.className="spro-tabela-barra";let R=(l,b)=>{let d=e.createElement("button");return d.type="button",d.className="spro-tabela-botao",d.textContent=l,d.addEventListener("click",()=>void b(d)),d},_=(l,b,d)=>{l.textContent=d,setTimeout(()=>{l.textContent=b},1500)},j=R("Pesquisar",l=>{let b=h.hidden;if(h.hidden=!b,l.classList.toggle("spro-ativo",b),b)S.find(Boolean)?.focus();else{u.fill("");for(let d of S)d&&(d.value="");C(),w()}});T.append(R("Baixar",l=>{Y(tt(e,new Date),me(Oe(t)),"text/csv;charset=utf-8"),_(l,"Baixar","Baixado...")}),R("Copiar",async l=>{await fe(e,Oe(t),navigator.clipboard,typeof ClipboardItem>"u"?void 0:ClipboardItem,F(m??e.createElement("i"))),_(l,"Copiar","Copiado...")}),j),t.before(T);let N=mt(a,i);return N&&(N.coluna!==null&&N.coluna<n.titulos.length&&p[N.coluna]&&(g=N.coluna,v=N.sentido),N.filtros.forEach((l,b)=>{b<u.length&&S[b]&&l&&(u[b]=l,S[b].value=l)}),u.some(Boolean)&&(h.hidden=!1,j.classList.add("spro-ativo"))),C(),()=>{n.cabecalho.removeEventListener("click",q),t.removeEventListener("spro-linhas-acrescentadas",P),h.remove(),T.remove();for(let l of c)l.hidden=!1,n.pai.append(l)}}function ht({doc:e,win:o,config:t}){if(!t.ordenarTabelas||e.querySelector("#frmPesquisaProtocolo, #seiSearch"))return;let a=[...e.querySelectorAll(ln)].filter(n=>!n.matches(cn)).map((n,i)=>mn(e,o,n,i,o.localStorage));return()=>{for(let n of a)n()}}var Ue=chrome.runtime.getManifest();Ge(document,window,{lerDataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues,estilo:Fe,estiloBase:Be,versao:Ue.version,nomeDaExtensao:Ue.short_name??Ue.name},[Ro,Po,ht,bt,it,lt,Xo,Ao,So,e=>Fo(e)]).catch(e=>console.warn("[SEI Pro] telas do SEI:",e));})();
