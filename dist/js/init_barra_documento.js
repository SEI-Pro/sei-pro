/* GERADO por barra-documento/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var I=`/*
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
`;var z=`/* Barra da visualiza\xE7\xE3o: s\xF3 o que os bot\xF5es do pacote precisam al\xE9m do CSS do SEI e do Estilo Avan\xE7ado. */
#divArvoreAcoes a[data-spro-barra] > img { cursor: pointer; }

/* Janela do c\xF3digo de integridade (hashcode). */
.spro-hash-nome { margin: 0 0 12px; font-size: 1rem; overflow-wrap: anywhere; }
.spro-hash-tabela { border-collapse: collapse; width: 100%; }
.spro-hash-tabela th { text-align: left; padding: 4px 12px 4px 0; white-space: nowrap; vertical-align: top; }
.spro-hash-valor { font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace; font-size: 0.85rem; overflow-wrap: anywhere; cursor: text; }
.spro-hash-alternar { margin: 12px 0 8px; padding: 0; border: 0; background: none; color: var(--spro-destaque, #1f5fbf); cursor: pointer; text-decoration: underline; font: inherit; }
.spro-hash-comparar { margin-top: 8px; }
.spro-hash-saida { margin-top: 8px; padding: 0 10px; border-radius: 8px; }
.spro-hash-saida[data-resultado="igual"] { background: #f8fdf7; color: #1f6e43; }
.spro-hash-saida[data-resultado="diferente"] { background: #fdf7f7; color: #a4262c; }
.spro-hash-veredito { font-weight: bold; }
`;function d(o,r={},...e){let t=document.createElement(o);for(let[a,n]of Object.entries(r))n===void 0||n===!1||(typeof n=="function"?t.addEventListener(a.replace(/^on/,""),n):n===!0?t.setAttribute(a,""):a==="class"?t.className=n:a==="value"&&o==="textarea"?t.value=n:t.setAttribute(a,n));for(let a of e)a!=null&&a!==!1&&t.append(a);return t}var b={fill:"currentColor",stroke:"none"},P="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",T={estrela:[["path",{d:P}]],estrelaCheia:[["path",{d:P,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...b}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...b}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...b}],["circle",{cx:"12",cy:"12",r:"1.4",...b}],["circle",{cx:"19",cy:"12",r:"1.4",...b}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...b}],["circle",{cx:"15",cy:"6",r:"1.3",...b}],["circle",{cx:"9",cy:"12",r:"1.3",...b}],["circle",{cx:"15",cy:"12",r:"1.3",...b}],["circle",{cx:"9",cy:"18",r:"1.3",...b}],["circle",{cx:"15",cy:"18",r:"1.3",...b}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},Ko=Object.keys(T);function w(o,r=18,e=document){let t="http://www.w3.org/2000/svg",a=e.createElementNS(t,"svg"),n={viewBox:"0 0 24 24",width:String(r),height:String(r),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,u]of Object.entries(n))a.setAttribute(i,u);for(let[i,u]of T[o]){let c=e.createElementNS(t,i);for(let[p,m]of Object.entries(u))c.setAttribute(p,m);a.append(c)}return a}var Mo=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function B(o={}){return({titulo:r,conteudo:e,icone:t,largura:a,aoFechar:n})=>{let i=d("dialog",{class:"spro-dialogo","aria-label":r});a&&(i.style.width=`min(${a}px, calc(100vw - 24px))`);let u=()=>{i.open&&i.close()};return i.append(d("header",{},t?d("span",{class:"spro-dialogo-icone","aria-hidden":"true"},w(t,18)):null,d("h2",{},r),d("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:u},w("fechar",16))),d("div",{class:"spro-dialogo-corpo"},e)),i.addEventListener("close",()=>{i.remove(),o.aoFechar?.(),n?.()}),document.body.append(i),o.aoAbrir?.(),i.showModal(),i.querySelector(Mo)?.focus({preventScroll:!0}),{fechar:u}}}var R={evento:"spro-acoes-lote-abrir",pronto:"data-seipro-acoes-lote",rotulo:"as A\xE7\xF5es em Lote"},H={evento:"spro-documentos-lote-abrir",pronto:"data-seipro-documentos-lote",rotulo:"os Documentos em Lote"},N={evento:"spro-comparador-abrir",pronto:"data-seipro-comparador",rotulo:"o Comparador de Documentos"},_={evento:"spro-historico-abrir",pronto:"data-seipro-historico",rotulo:"o Hist\xF3rico de Processos Visitados"};function U(o){try{let r=o.top??o;return r.document,r}catch{return o}}function Ao(o){return`N\xE3o foi poss\xEDvel abrir ${o.rotulo} nesta tela. Recarregue a p\xE1gina (F5) e tente de novo.`}function y(o,r,e){let t=U(o);if(!t.document.documentElement.hasAttribute(r.pronto))return e(Ao(r)),!1;let a=t.CustomEvent??CustomEvent;return t.document.dispatchEvent(new a(r.evento)),!0}function j(o){let r=U(o);r.postMessage({__seiProAgente:"abrir"},r.location.origin==="null"?"*":r.location.origin)}var Eo="#divArvoreInformacao a.ancoraVisualizacaoArvore, #divInformacao a.ancoraArvoreDownload";var W="#divArvoreAcoes";function ko(o){let r=o;for(let e=0;e<=4;e++)try{if(r.document.getElementById("ifrArvore"))return r;if(!r.parent||r.parent===r)return null;r=r.parent}catch{return null}return null}function F(o){try{return ko(o)?.document.getElementById("ifrArvore")?.contentDocument??null}catch{return null}}function $(o){return o?.querySelector(".infraArvoreNoSelecionado")?.closest("a")??null}function D(o){return o.querySelector(Eo)}function Do(o){if(D(o))return o;try{let r=o.getElementById("ifrVisualizacao")?.contentDocument;if(r&&D(r))return r}catch{}return null}function V(o){let r=Do(o),e=r?D(r):null;return r&&e?{doc:r,link:e}:null}var J=o=>(o.getAttribute("href")??"").includes("acao=documento_download_anexo");function G(o,r,e=6e3){let t=V(o);return t?Promise.resolve(t):new Promise(a=>{let n=r.MutationObserver??MutationObserver,i=o.getElementById("ifrVisualizacao"),u=!1,c=f=>{u||(u=!0,m.disconnect(),i?.removeEventListener("load",p),r.clearTimeout(s),a(f))},p=()=>{let f=V(o);f&&c(f)},m=new n(p);m.observe(o.body??o.documentElement,{childList:!0,subtree:!0}),i?.addEventListener("load",p);let s=r.setTimeout(()=>c(null),e)})}function K(o,r){try{let e=o.doc.defaultView?.location?.href,t=new URL(o.link.getAttribute("href")??"",e&&e!=="about:blank"?e:r.location.href);return t.origin===new URL(r.location.href).origin?t.href:null}catch{return null}}var S="data-spro-barra";function So(){return`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#0b5f91" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><!--spro-historico--><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 4v4.5H8"/><path d="M12 7.5V12l3 1.8"/></svg>')}`}function Q(o,r){let e=[];return o.acoesLote&&e.push({id:"iconBatchActions",titulo:"A\xE7\xF5es em Lote",imagem:"icons/menu/acao_lote.svg",ao:()=>y(r.win,R,r.avisar)}),o.documentosLote&&e.push({id:"iconBatchDocs",titulo:"Iniciar Documentos em Lote",imagem:"icons/menu/doc_lote.svg",ao:()=>y(r.win,H,r.avisar)}),o.comparar&&e.push({id:"iconCompareDocs",titulo:"Iniciar Comparador de Documentos",imagem:"icons/menu/compare_doc.svg",ao:()=>y(r.win,N,r.avisar)}),o.ferramentasPdf&&e.push({id:"iconFerramentasPdf",titulo:"Ferramentas de PDF",imagem:"icons/menu/ferramentas_pdf.svg",link:"html/ferramentas-pdf.html"}),o.agenteIa&&e.push({id:"iconAIActions",titulo:"Agente de IA",imagem:"icons/menu/botpro_icon.svg",ao:()=>j(r.win)}),o.estudioFluxo&&e.push({id:"iconEstudioFluxo",titulo:"Est\xFAdio de Fluxo",imagem:"icons/menu/fluxos.svg",link:"html/fluxos.html"}),o.historico&&e.push({id:"iconHistoricoProcessos",titulo:"Hist\xF3rico de Processos Visitados",imagem:So(),ao:()=>y(r.win,_,r.avisar)}),e}function O(o,r){let{doc:e}=o,t=e.createElement("a");t.id=r.id,t.className="botaoSEI",t.setAttribute(S,""),t.setAttribute("data-spro-tip",r.titulo),t.setAttribute("tabindex","452"),r.link?(t.href=o.url(r.link),t.target="_blank",t.rel="noopener"):(t.href="#",t.addEventListener("click",n=>{n.preventDefault(),r.ao?.()}));let a=e.createElement("img");return a.className="infraCorBarraSistema",a.setAttribute("tabindex","452"),a.src=r.imagem.startsWith("data:")?r.imagem:o.url(r.imagem),a.alt=r.titulo,a.title=r.titulo,t.append(a),t}function Y(o,r,e){let t=0;for(let a of e)o.ownerDocument.getElementById(a.id)||(o.append(O(r,a)),t+=1);return t}function X(o,r,e=9e3){let t=()=>{let n=o.querySelector(W);return n?.querySelector('a[href*="controlador.php?acao="]')?n:null},a=t();return a?Promise.resolve(a):new Promise(n=>{let i=r.MutationObserver??MutationObserver,u=!1,c=s=>{u||(u=!0,p.disconnect(),r.clearTimeout(m),n(s))},p=new i(()=>{let s=t();s&&c(s)});p.observe(o.documentElement,{childList:!0,subtree:!0});let m=r.setTimeout(()=>c(null),e)})}function Z(o,r,e){let t=r.MutationObserver??MutationObserver,a=!1,n=new t(()=>{a||(a=!0,queueMicrotask(()=>{a=!1,e()}))});return n.observe(o,{childList:!0}),()=>n.disconnect()}var Oo=(o,r)=>(o<<r|o>>>32-r)>>>0,x=(o,r)=>(o>>>r|o<<32-r)>>>0;function*oo(o,r){let e=o.length,t=Math.floor(e/64);for(let p=0;p<t;p++)yield new DataView(o.buffer,o.byteOffset+p*64,64);let a=e-t*64,n=new Uint8Array(a+9>64?128:64);n.set(o.subarray(t*64)),n[a]=128;let i=new DataView(n.buffer),u=e<<3>>>0,c=Math.floor(e/536870912);r?(i.setUint32(n.length-8,u,!0),i.setUint32(n.length-4,c,!0)):(i.setUint32(n.length-8,c,!1),i.setUint32(n.length-4,u,!1));for(let p=0;p<n.length;p+=64)yield new DataView(n.buffer,p,64)}var ro=(o,r)=>{let e=new DataView(new ArrayBuffer(o.length*4));return o.forEach((t,a)=>e.setUint32(a*4,t>>>0,r)),[...new Uint8Array(e.buffer)].map(t=>t.toString(16).padStart(2,"0")).join("")},Lo=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21],Co=Array.from({length:64},(o,r)=>Math.floor(Math.abs(Math.sin(r+1))*2**32)>>>0);function eo(o){let r=1732584193,e=4023233417,t=2562383102,a=271733878,n=new Uint32Array(16);for(let i of oo(o,!0)){for(let s=0;s<16;s++)n[s]=i.getUint32(s*4,!0);let u=r,c=e,p=t,m=a;for(let s=0;s<64;s++){let f,l;s<16?(f=c&p|~c&m,l=s):s<32?(f=m&c|~m&p,l=(5*s+1)%16):s<48?(f=c^p^m,l=(3*s+5)%16):(f=p^(c|~m),l=7*s%16),f=f+u+Co[s]+n[l]>>>0,u=m,m=p,p=c,c=c+Oo(f,Lo[(s>>4)*4+s%4])>>>0}r=r+u>>>0,e=e+c>>>0,t=t+p>>>0,a=a+m>>>0}return ro([r,e,t,a],!0)}var qo=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298];function to(o){let r=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],e=new Uint32Array(64);for(let t of oo(o,!1)){for(let l=0;l<16;l++)e[l]=t.getUint32(l*4,!1);for(let l=16;l<64;l++){let g=e[l-15],v=e[l-2],A=x(g,7)^x(g,18)^g>>>3,k=x(v,17)^x(v,19)^v>>>10;e[l]=e[l-16]+A+e[l-7]+k>>>0}let[a,n,i,u,c,p,m,s]=r;for(let l=0;l<64;l++){let g=x(c,6)^x(c,11)^x(c,25),v=c&p^~c&m,A=s+g+v+qo[l]+e[l]>>>0,k=x(a,2)^x(a,13)^x(a,22),go=a&n^a&i^n&i,vo=k+go>>>0;s=m,m=p,p=c,c=u+A>>>0,u=i,i=n,n=a,a=A+vo>>>0}let f=[a,n,i,u,c,p,m,s];for(let l=0;l<8;l++)r[l]=r[l]+f[l]>>>0}return ro(r,!1)}async function Io(o){let r=globalThis.crypto?.subtle;if(r)try{let e=new Uint8Array(o.byteLength);e.set(o);let t=await r.digest("SHA-256",e.buffer);return[...new Uint8Array(t)].map(a=>a.toString(16).padStart(2,"0")).join("")}catch{}return to(o)}async function L(o){let r=o instanceof Uint8Array?o:new Uint8Array(o);return{md5:eo(r),sha256:await Io(r)}}var zo="Visualizar C\xF3digo de Integridade",ao=(o,r)=>{let e=d("span",{class:`spro-hash-valor ${o}`,tabindex:"0"},r);return e.addEventListener("mouseup",()=>{let t=e.ownerDocument.defaultView?.getSelection();if(!t)return;let a=e.ownerDocument.createRange();a.selectNodeContents(e),t.removeAllRanges(),t.addRange(a)}),e};function no(o,r=""){return d("table",{class:"spro-hash-tabela"},d("tr",{},d("th",{scope:"row"},"MD5:"),d("td",{},ao(`md5${r}`,o.md5))),d("tr",{},d("th",{scope:"row"},"SHA256:"),d("td",{},ao(`sha256${r}`,o.sha256))))}function Po(o,r){let e=o.md5===r.md5&&o.sha256===r.sha256;return{iguais:e,texto:e?"Os c\xF3digos de integridade s\xE3o id\xEAnticos":"Os c\xF3digos de integridade N\xC3O s\xE3o id\xEAnticos"}}function To(o){let r=d("div",{class:"spro-hash-saida","aria-live":"polite"}),e=d("input",{type:"file",class:"spro-hash-arquivo","aria-label":"Documento para comparar"});return e.addEventListener("change",()=>{let a=e.files?.[0];a&&(r.replaceChildren(d("p",{},"Carregando dados...")),r.removeAttribute("data-resultado"),a.arrayBuffer().then(L).then(n=>{let i=Po(o,n);r.setAttribute("data-resultado",i.iguais?"igual":"diferente"),r.replaceChildren(d("p",{class:"spro-hash-veredito"},i.texto),no(n,"-comparado"))}).catch(()=>r.replaceChildren(d("p",{},"N\xE3o foi poss\xEDvel ler o arquivo escolhido."))))}),d("div",{class:"spro-hash-comparar",hidden:!0},e,r)}function Bo(o,r){let e=To(r),t=d("button",{type:"button",class:"spro-hash-alternar","aria-expanded":"false"},"Comparar documento");return t.addEventListener("click",()=>{let a=e.hasAttribute("hidden");a?e.removeAttribute("hidden"):e.setAttribute("hidden",""),t.setAttribute("aria-expanded",String(a))}),d("div",{class:"spro-hash"},d("h3",{class:"spro-hash-nome"},o),no(r),t,e)}function io(o){let r=d("div",{class:"spro-hash"},d("p",{role:"status"},"Carregando dados..."));return o.abrirModal({titulo:zo,conteudo:r,largura:650}),o.baixar().then(L).then(e=>r.replaceChildren(Bo(o.nome,e))).catch(e=>{console.warn("[SEI Pro] c\xF3digo de integridade:",e),r.replaceChildren(d("p",{role:"alert"},"N\xE3o foi poss\xEDvel baixar o documento para calcular o c\xF3digo de integridade."))})}var q="iconIntegrityPro",C="data-spro-hash-espera",Ro="Visualizar C\xF3digo de Integridade (Hashcode)";function Ho(o,r,e){if(o.doc.getElementById(q)||!J(r.link))return;let t=K(r,o.win);if(!t)return;let a=O(o,{id:q,titulo:Ro,imagem:"icons/menu/hashcode.svg",ao:()=>{o.usarBase();let n=($(F(o.win))?.textContent??"").trim();(e.abrir??io)({abrirModal:B(),baixar:()=>e.baixar(t),nome:n})}});a.setAttribute(S,""),o.barra.append(a)}function so(o){return r=>{r.doc.getElementById(q)||r.doc.documentElement.hasAttribute(C)||(r.doc.documentElement.setAttribute(C,"1"),G(r.doc,r.win).then(e=>{r.doc.documentElement.removeAttribute(C),e&&Ho(r,e,o)}))}}function No(o){let r=o.head?.querySelector(":scope > meta");return!!r&&r.getAttribute("name")==="seipro-modulo"}function co(o,r){return No(o)?r.SEIPRO_MODULO===void 0:!1}function _o(o){return o===void 0?[]:"rotulo"in o?[o]:[...o]}var po=null;function uo(o,r,e=7e3){po?.(o,r,e)||Uo(document,o,r,e,po)}function lo(o){let r=[...o.querySelectorAll("dialog[open]")],e=!0;return r.filter(n=>{try{return n.matches(":modal")}catch{return e=!1,!1}}).at(-1)??(e?void 0:r.at(-1))??o.body??o.documentElement}function Uo(o,r,e,t,a){let n=o.body??o.documentElement;for(let s of[n,...o.querySelectorAll("dialog")])for(let f of[...s.children])f.classList.contains("spro-aviso")&&f.remove();let i=d("div",{class:"spro-aviso",role:"status"},w("check",16),d("span",{},r),..._o(e).map(s=>d("button",{type:"button",onclick:()=>{i.remove(),s.fazer()}},s.rotulo)));i.setAttribute("popover","manual");let u=()=>{try{i.showPopover?.()}catch{}},c=Date.now()+t,p=()=>{let s=lo(o);s.append(i),u(),s.localName==="dialog"&&s.addEventListener("close",()=>{if(!(!m||!s.contains(i))){if(a&&lo(o).localName!=="dialog"&&a(r,e,Math.max(0,c-Date.now()))){m=!1,i.remove();return}p()}},{once:!0})},m=!0;return p(),setTimeout(()=>{m=!1,i.remove()},t),i}function M(o,r){let e=o;if(typeof o=="string"){if(!o.trim())return;try{e=JSON.parse(o)}catch{return}}return!Array.isArray(e)||e.length===0?void 0:e.map(a=>a?.configGeral).find(Array.isArray)?.find(a=>a?.name===r)?.value}function h(o,r){let e=M(o,r);return!(e===!1||e===0||e==="")}function E(o,r){let e=M(o,r);return e===!0||e===1||e==="1"}var jo=[".sp.gov.br",".antt.gov.br"],Vo=["ANTAQ Pro","ANTT Pro"],Wo="Certid\xE3o";function Fo(o,r,e="SEI Pro"){return E(o,"disablequery")?!0:e!=="SEI Pro"||!jo.some(t=>r.includes(t))?!1:h(o,"disablequery")}function mo(o,r,e="SEI Pro"){let t=i=>!Vo.includes(e)&&h(o,i),a=!Fo(o,r,e),n=M(o,"certidaosigilo_nomedoc");return{acoesLote:a&&h(o,"acoesemlote"),documentosLote:a&&h(o,"documentosemlote"),comparar:h(o,"comparardocumentos"),ferramentasPdf:h(o,"ferramentaspdf"),agenteIa:t("ferramentasia"),estudioFluxo:t("estudiofluxo"),historico:h(o,"historicoproc"),certidao:h(o,"certidaosigilo"),nomeCertidao:typeof n=="string"&&n.trim()?n.trim():Wo,googleDocs:E(o,"exportargoogledocs"),linhaNumerada:E(o,"linhanumerada"),citacao:String(M(o,"citacaodoc")??"")}}var fo="data-seipro-barra-documento",bo="seipro-barra-documento-estilo";function xo(o,r,e){if(!e?.trim()||o.getElementById(r))return;let t=o.createElement("style");t.id=r,t.textContent=e,(o.head??o.documentElement).append(t)}async function ho(o,r,e,t=[]){if(co(o,r))return;let a=o.documentElement;if(!a||a.hasAttribute(fo))return;a.setAttribute(fo,"1");let n;try{n=await e.lerDataValues()}catch{n=void 0}let i=mo(n,r.location.host,e.produto),u=await X(o,r);if(!u)return;xo(o,bo,e.estilo);let c=()=>xo(o,`${bo}-base`,e.estiloBase),p=l=>{if(e.avisar)return e.avisar(l);c(),uo(l)},m={doc:o,win:r,url:e.url,avisar:p},s={...m,config:i,barra:u,deps:e,usarBase:c},f=()=>{Y(u,m,Q(i,m));for(let l of t)try{l(s)}catch(g){console.warn("[SEI Pro] barra do documento:",g)}};f(),Z(u,r,f)}async function $o(o){let r=await fetch(o,{credentials:"include"});if(!r.ok)throw new Error(`HTTP ${r.status}`);return new Uint8Array(await r.arrayBuffer())}ho(document,window,{lerDataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues,url:o=>chrome.runtime.getURL(o),produto:chrome.runtime.getManifest().short_name??"",estilo:z,estiloBase:I},[so({baixar:$o})]).catch(o=>console.warn("[SEI Pro] barra do documento:",o));})();
