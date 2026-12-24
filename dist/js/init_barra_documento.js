/* GERADO por barra-documento/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var To=`/*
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
`;var _o=`/* Barra da visualiza\xE7\xE3o: s\xF3 o que os bot\xF5es do pacote precisam al\xE9m do CSS do SEI e do Estilo Avan\xE7ado. */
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
`;function h(e,o={},...r){let t=document.createElement(e);for(let[n,a]of Object.entries(o))a===void 0||a===!1||(typeof a=="function"?t.addEventListener(n.replace(/^on/,""),a):a===!0?t.setAttribute(n,""):n==="class"?t.className=a:n==="value"&&e==="textarea"?t.value=a:t.setAttribute(n,a));for(let n of r)n!=null&&n!==!1&&t.append(n);return t}var L={fill:"currentColor",stroke:"none"},qo="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",Uo={estrela:[["path",{d:qo}]],estrelaCheia:[["path",{d:qo,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...L}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...L}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...L}],["circle",{cx:"12",cy:"12",r:"1.4",...L}],["circle",{cx:"19",cy:"12",r:"1.4",...L}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...L}],["circle",{cx:"15",cy:"6",r:"1.3",...L}],["circle",{cx:"9",cy:"12",r:"1.3",...L}],["circle",{cx:"15",cy:"12",r:"1.3",...L}],["circle",{cx:"9",cy:"18",r:"1.3",...L}],["circle",{cx:"15",cy:"18",r:"1.3",...L}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},jt=Object.keys(Uo);function z(e,o=18,r=document){let t="http://www.w3.org/2000/svg",n=r.createElementNS(t,"svg"),a={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,s]of Object.entries(a))n.setAttribute(i,s);for(let[i,s]of Uo[e]){let c=r.createElementNS(t,i);for(let[l,p]of Object.entries(s))c.setAttribute(l,p);n.append(c)}return n}var Er=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function Q(e={}){return({titulo:o,conteudo:r,icone:t,largura:n,aoFechar:a})=>{let i=h("dialog",{class:"spro-dialogo","aria-label":o});n&&(i.style.width=`min(${n}px, calc(100vw - 24px))`);let s=()=>{i.open&&i.close()};return i.append(h("header",{},t?h("span",{class:"spro-dialogo-icone","aria-hidden":"true"},z(t,18)):null,h("h2",{},o),h("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:s},z("fechar",16))),h("div",{class:"spro-dialogo-corpo"},r)),i.addEventListener("close",()=>{i.remove(),e.aoFechar?.(),a?.()}),document.body.append(i),e.aoAbrir?.(),i.showModal(),i.querySelector(Er)?.focus({preventScroll:!0}),{fechar:s}}}function Ho(e){return(o,r="Confirmar",t="Cancelar")=>new Promise(n=>{let a=!1,i=null,s=h("div",{},h("p",{},o),h("div",{class:"spro-dialogo-rodape"},h("button",{type:"button",class:"spro-botao",onclick:()=>i?.fechar()},t),h("button",{type:"button",class:"spro-botao perigo",onclick:()=>{a=!0,i?.fechar()}},r)));i=e({titulo:"Confirmar",icone:"alerta",conteudo:s,aoFechar:()=>n(a)})})}var zo={evento:"spro-acoes-lote-abrir",pronto:"data-seipro-acoes-lote",rotulo:"as A\xE7\xF5es em Lote"},Bo={evento:"spro-documentos-lote-abrir",pronto:"data-seipro-documentos-lote",rotulo:"os Documentos em Lote"},Fo={evento:"spro-comparador-abrir",pronto:"data-seipro-comparador",rotulo:"o Comparador de Documentos"},Vo={evento:"spro-historico-abrir",pronto:"data-seipro-historico",rotulo:"o Hist\xF3rico de Processos Visitados"};function jo(e){try{let o=e.top??e;return o.document,o}catch{return e}}function wr(e){return`N\xE3o foi poss\xEDvel abrir ${e.rotulo} nesta tela. Recarregue a p\xE1gina (F5) e tente de novo.`}function B(e,o,r){let t=jo(e);if(!t.document.documentElement.hasAttribute(o.pronto))return r(wr(o)),!1;let n=t.CustomEvent??CustomEvent;return t.document.dispatchEvent(new n(o.evento)),!0}function Go(e){let o=jo(e);o.postMessage({__seiProAgente:"abrir"},o.location.origin==="null"?"*":o.location.origin)}var m=class extends Error{codigo;detalhe;constructor(o,r,t){super(r),this.name="ErroSei",this.codigo=o,this.detalhe=t}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function Z(e){if(e instanceof m)return e;if(e instanceof DOMException&&e.name==="AbortError")return new m("CANCELADO","Opera\xE7\xE3o cancelada.");let o=e instanceof Error?e.message:String(e);return new m("SEI_REDE",`Falha ao falar com o SEI: ${o}`)}var yr={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function M(e){return e.includes("&")?e.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(o,r)=>{let t=r[0]==="#"?r[1]==="x"||r[1]==="X"?parseInt(r.slice(2),16):parseInt(r.slice(1),10):yr[r];return t===void 0||Number.isNaN(t)?o:String.fromCodePoint(t)}):e}var $o={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var Wo=null;function X(e){return Wo?Wo(e):new DOMParser().parseFromString(e,"text/html")}function y(e){return(e?.textContent??"").replace(/\s+/g," ").trim()}var Sr={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function uo(e,o){let r=e[o],t="";for(o+=1;o<e.length;){let n=e[o];if(n==="\\"){let a=e[o+1];if(a==="u"&&/^[0-9a-fA-F]{4}$/.test(e.slice(o+2,o+6))){t+=String.fromCharCode(parseInt(e.slice(o+2,o+6),16)),o+=6;continue}t+=Sr[a]??a,o+=2;continue}if(n===r)return[t,o+1];t+=n,o+=1}return[t,o]}function po(e,o){let r=[],t=o;for(;t<e.length;){let n=e[t];if(n===")")return[r,t+1];if(n===","||/\s/.test(n)){t+=1;continue}if(n==='"'||n==="'"){let[s,c]=uo(e,t);r.push(s),t=c;continue}let a=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(e.slice(t,t+32));if(a){let s=a[1];r.push(s==="null"?null:s==="true"?!0:s==="false"?!1:Number(s)),t+=s.length;continue}let i=0;for(;t<e.length;){let s=e[t];if(s==="(")i+=1;else if(s===")"){if(i===0)break;i-=1}else if(s===","&&i===0)break;t+=1}r.push(null)}return[r,t]}function w(e){return typeof e=="string"?M(e):e==null?"":String(e)}var Dr=/controlador(?:_ajax)?\.php\?acao=[^"'\s<>\\]*?infra_hash=[0-9a-f]{64,192}/g;function R(e){let o=new Set;for(let r of e.replace(/&amp;/g,"&").matchAll(Dr))o.add(r[0]);return[...o]}function O(e){let o=e.indexOf("?");return new URLSearchParams(o>=0?e.slice(o+1):"")}function U(e,o,r={}){let t=Array.isArray(e)?e:R(e);for(let n of t){let a=O(n),i=a.get("acao")??"";if(!(typeof o=="string"?i!==o:!o.test(i))&&Object.entries(r).every(([s,c])=>a.get(s)===c))return n}return null}function Jo(e,o){let r=[...e.doc.querySelectorAll("#infraMenu a[href], #main-menu a[href], .infraMenu a[href]")].map(i=>i.getAttribute("href")??"").join(`
`),t=R(r).filter(i=>O(i).get("acao")===o),a=(t.length?t:R(e.html).filter(i=>O(i).get("acao")===o)).sort((i,s)=>[...O(i).keys()].length-[...O(s).keys()].length)[0];if(!a)throw new m("SEI_ACAO_INDISPONIVEL",`O menu do SEI n\xE3o oferece "${o}" para este usu\xE1rio.`);return a}function Qo(e){let o=new Map;for(let r of e.matchAll(/Nos\[(\d+)\]\s*=\s*new\s+infraArvoreNo\(/g)){let[t]=po(e,r.index+r[0].length);o.set(Number(r[1]),{indice:Number(r[1]),args:t,props:{}})}for(let r of e.matchAll(/Nos\[(\d+)\]\.(\w+)\s*=\s*(['"])/g)){let t=o.get(Number(r[1]));if(!t)continue;let[n]=uo(e,r.index+r[0].length-1);t.props[r[2]]=n}return[...o.values()].sort((r,t)=>r.indice-t.indice)}function Zo(e){let o=[];for(let r of e.matchAll(/new\s+infraArvoreAcao\(/g)){let[t]=po(e,r.index+r[0].length);o.push({tipo:w(t[0]),idPai:w(t[2]),href:w(t[3]),titulo:w(t[5]),icone:w(t[6]),extra:t[8]==null?void 0:w(t[8])})}return o}function Xo(e,o){let r=e.find(i=>i.tipo==="NIVEL_ACESSO"&&i.idPai===o);if(!r)return{nivel:"publico"};let[t,...n]=r.titulo.split(`
`);return{nivel:/sigilos/i.test(t)||/sigiloso/.test(r.icone)?"sigiloso":"restrito",hipotese:n.join(" ").trim()||void 0}}function Yo(e){return[...new Set([...e.matchAll(/<img[^>]*\btitle="([^"]+)"/g)].map(o=>w(o[1])))]}function Ko(e){return[...new Set([...e.matchAll(/onclick=\\?"([A-Za-z_]\w*)\(/g)].map(o=>o[1]))]}var Or=/\s*\(\d{5,}\)\s*$/;function oe(e,o){return e.filter(r=>r.args[0]==="DOCUMENTO").map(r=>{let t=w(r.args[1]),n=w(r.args[5]),a=w(r.args[7]),i=(r.props.src??"").replace(/&amp;/g,"&"),s=o.find(u=>u.tipo==="ASSINATURA"&&u.idPai===t),{nivel:c,hipotese:l}=Xo(o,t),p=(/documento_([a-z0-9]+)\.svg/.exec(a)?.[1]??"interno").replace("cancelado","interno");return{id:t,numero:w(r.args[15])||(/\((\d{5,})\)\s*$/.exec(n)?.[1]??""),titulo:n.replace(Or,""),rotulo:n,icone:a,pasta:r.args[2]&&String(r.args[2]).startsWith("PASTA")?String(r.args[2]):null,externo:/documento_download_anexo/.test(i)||!/documento_interno|documento_cancelado|formulario|email/.test(a),formato:p,nivel:c,hipotese:l,assinado:!!s,assinaturas:s?s.titulo.split(`
`).slice(1).filter(Boolean):[],cancelado:/documento_cancelado/.test(a),unidadeGeradora:o.find(u=>u.tipo==="UNIDADE_GERADORA"&&u.idPai===t)?.extra,link:w(r.args[3]).replace(/&amp;/g,"&"),src:i,acoes:R(r.props.acoes??""),botoes:Yo(r.props.acoes??""),funcoes:Ko(r.props.acoes??"")}})}function ee(e){return oe(Qo(e.html),Zo(e.html))}function mo(e){let o=e.html,r=Qo(o),t=Zo(o),n=r.find(c=>c.args[0]==="PROCESSO");if(!n)throw new m("SEI_VERSAO_NAO_SUPORTADA","A \xE1rvore do processo n\xE3o tem o n\xF3 do processo.");let a=w(n.args[1]),i=Xo(t,a),s=oe(r,t);return{idProcedimento:a,protocolo:w(n.args[5])||w(n.args[15]),tipo:w(n.args[6]),nivel:i.nivel,hipotese:i.hipotese,marcadores:t.filter(c=>c.tipo==="MARCADOR"&&c.idPai===a).map(c=>c.titulo.replace(/^Marcador\n/,"").replace(/\n/g," \u2014 ")),documentos:s,acoesProcesso:R(n.props.acoes??""),botoesProcesso:Yo(n.props.acoes??""),funcoesProcesso:Ko(n.props.acoes??""),linkProcesso:w(n.args[3]).replace(/&amp;/g,"&"),sinais:t.filter(c=>c.idPai===a),links:R(o),pagina:e}}async function re(e,o,r){let t=await e.obter(o,r);if(!/acao=procedimento_visualizar/.test(t.url)){let n=t.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!n)throw new m("SEI_NAO_ENCONTRADO","N\xE3o foi poss\xEDvel abrir a \xE1rvore do processo.");t=await e.obter(n,r)}if(/infraArvoreNo\("PASTA"/.test(t.html)){let n=U(t.html,"procedimento_visualizar")&&R(t.html).find(a=>/abrir_pastas=1/.test(a));n&&(t=await e.obter(n,r))}return mo(t)}function Y(e,o,r){if(r){let t=e.documentos.find(n=>n.id===r);return t?U(t.acoes,o):null}return U(e.acoesProcesso,o)??U(e.links,o,{id_procedimento:e.idProcedimento})}function te(e,o=e.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:o,status:200,get html(){return e.documentElement.outerHTML},doc:e}}function Ir(e){let o=[],r=t=>{for(let n of Array.from(t.childNodes))n.nodeType===8?o.push(n.data):n.nodeType===1&&r(n)};return r(e),o.join(`
`)}function ne(e){try{let o=e.getElementById("ifrPasta")?.contentDocument,r=o?Ir(o):"";return r.includes("infraArvoreNo")?ee({html:r}):[]}catch{return[]}}var Lr="#divArvoreInformacao a.ancoraVisualizacaoArvore, #divInformacao a.ancoraArvoreDownload",Mr=4,ce="#divArvoreAcoes";function K(e){let o=e;for(let r=0;r<=Mr;r++)try{if(o.document.getElementById("ifrArvore"))return o;if(!o.parent||o.parent===o)return null;o=o.parent}catch{return null}return null}function go(e){try{return K(e)?.document.getElementById("ifrArvore")?.contentDocument??null}catch{return null}}function Cr(e){try{let o=e.top;return o?!o.document.querySelector("#divInfraSidebarMenu ul#infraMenu"):!1}catch{return!1}}function ae(e,o){if(!e)return null;try{return new URL(e,"http://sei.invalido/").searchParams.get(o)}catch{return null}}var ie=e=>e&&/^\d+$/.test(e)?e:null;function ho(e){return e?.querySelector(".infraArvoreNoSelecionado")?.closest("a")??null}function Pr(e,o){return ie(ae(ho(o)?.getAttribute("href"),"id_documento"))??ie(ae(e.location?.href,"id_documento"))}function _(e){let o=go(e);if(!o)return null;try{let r=mo(te(o)),t=Pr(e,o),n=t?r.documentos.find(a=>a.id===t)??null:null;return t&&!n&&(n=ne(o).find(a=>a.id===t)??null),{docArvore:o,arvore:r,id:t,doc:n}}catch{return null}}function fo(e){return e.querySelector(Lr)}function Nr(e){if(fo(e))return e;try{let o=e.getElementById("ifrVisualizacao")?.contentDocument;if(o&&fo(o))return o}catch{}return null}function F(e,o){let r=Cr(o)?["ifrArvoreHtml","ifrVisualizacao"]:["ifrVisualizacao","ifrArvoreHtml"];for(let t of r){let n=e.getElementById(t);if(n)return n}return null}function oo(e,o){try{let r=F(e,o)?.contentDocument??null,t=r?.getElementById("ifrArvoreHtml")?.contentDocument??null;return t?.body?t:r}catch{return null}}function se(e){let o=Nr(e),r=o?fo(o):null;return o&&r?{doc:o,link:r}:null}var le=e=>(e.getAttribute("href")??"").includes("acao=documento_download_anexo");function eo(e,o,r=6e3){let t=se(e);return t?Promise.resolve(t):new Promise(n=>{let a=o.MutationObserver??MutationObserver,i=e.getElementById("ifrVisualizacao"),s=!1,c=v=>{s||(s=!0,p.disconnect(),i?.removeEventListener("load",l),o.clearTimeout(u),n(v))},l=()=>{let v=se(e);v&&c(v)},p=new a(l);p.observe(e.body??e.documentElement,{childList:!0,subtree:!0}),i?.addEventListener("load",l);let u=o.setTimeout(()=>c(null),r)})}function ro(e,o){try{let r=e.doc.defaultView?.location?.href,t=new URL(e.link.getAttribute("href")??"",r&&r!=="about:blank"?r:o.location.href);return t.origin===new URL(o.location.href).origin?t.href:null}catch{return null}}var k="data-spro-barra";function Rr(){return`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#0b5f91" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><!--spro-historico--><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 4v4.5H8"/><path d="M12 7.5V12l3 1.8"/></svg>')}`}function ue(e,o){let r=[];return e.acoesLote&&r.push({id:"iconBatchActions",titulo:"A\xE7\xF5es em Lote",imagem:"icons/menu/acao_lote.svg",ao:()=>B(o.win,zo,o.avisar)}),e.documentosLote&&r.push({id:"iconBatchDocs",titulo:"Iniciar Documentos em Lote",imagem:"icons/menu/doc_lote.svg",ao:()=>B(o.win,Bo,o.avisar)}),e.comparar&&r.push({id:"iconCompareDocs",titulo:"Iniciar Comparador de Documentos",imagem:"icons/menu/compare_doc.svg",ao:()=>B(o.win,Fo,o.avisar)}),e.ferramentasPdf&&r.push({id:"iconFerramentasPdf",titulo:"Ferramentas de PDF",imagem:"icons/menu/ferramentas_pdf.svg",link:"html/ferramentas-pdf.html"}),e.agenteIa&&r.push({id:"iconAIActions",titulo:"Agente de IA",imagem:"icons/menu/botpro_icon.svg",ao:()=>Go(o.win)}),e.estudioFluxo&&r.push({id:"iconEstudioFluxo",titulo:"Est\xFAdio de Fluxo",imagem:"icons/menu/fluxos.svg",link:"html/fluxos.html"}),e.historico&&r.push({id:"iconHistoricoProcessos",titulo:"Hist\xF3rico de Processos Visitados",imagem:Rr(),ao:()=>B(o.win,Vo,o.avisar)}),r}function V(e,o){let{doc:r}=e,t=r.createElement("a");t.id=o.id,t.className="botaoSEI",t.setAttribute(k,""),t.setAttribute("data-spro-tip",o.titulo),t.setAttribute("tabindex","452"),o.link?(t.href=e.url(o.link),t.target="_blank",t.rel="noopener",t.addEventListener("click",a=>{a.preventDefault(),e.win.open(t.href,"_blank","noopener")})):(t.href="#",t.addEventListener("click",a=>{a.preventDefault(),o.ao?.()}));let n=r.createElement("img");return n.className="infraCorBarraSistema",n.setAttribute("tabindex","452"),n.src=o.imagem.startsWith("data:")?o.imagem:e.url(o.imagem),n.alt=o.titulo,n.title=o.titulo,t.append(n),t}function de(e,o,r){let t=0;for(let n of r)e.ownerDocument.getElementById(n.id)||(e.append(V(o,n)),t+=1);return t}function pe(e,o,r=9e3){let t=()=>{let a=e.querySelector(ce);return a?.querySelector('a[href*="controlador.php?acao="]')?a:null},n=t();return n?Promise.resolve(n):new Promise(a=>{let i=o.MutationObserver??MutationObserver,s=!1,c=u=>{s||(s=!0,l.disconnect(),o.clearTimeout(p),a(u))},l=new i(()=>{let u=t();u&&c(u)});l.observe(e.documentElement,{childList:!0,subtree:!0});let p=o.setTimeout(()=>c(null),r)})}function me(e,o,r){let t=o.MutationObserver??MutationObserver,n=!1,a=new t(()=>{n||(n=!0,queueMicrotask(()=>{n=!1,r()}))});return a.observe(e,{childList:!0}),()=>a.disconnect()}function j(e,o){let r=e;if(typeof e=="string"){if(!e.trim())return;try{r=JSON.parse(e)}catch{return}}return!Array.isArray(r)||r.length===0?void 0:r.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===o)?.value}function C(e,o){let r=j(e,o);return!(r===!1||r===0||r==="")}function G(e,o){let r=j(e,o);return r===!0||r===1||r==="1"}var fe=[".sp.gov.br",".antt.gov.br"];function xo(e,o,r="SEI Pro"){return G(e,"disablequery")?!0:r!=="SEI Pro"||!fe.some(t=>o.includes(t))?!1:C(e,"disablequery")}function vo(e){return e==="citacaodoc_2"?"SEI ":e==="citacaodoc_5"?"Doc. SEI n\xBA ":e==="citacaodoc_3"||e==="citacaodoc_4"?"":"SEI n\xBA "}var kr=["ANTAQ Pro","ANTT Pro"],Tr="Certid\xE3o";function ge(e,o,r="SEI Pro"){let t=i=>!kr.includes(r)&&C(e,i),n=!xo(e,o,r),a=j(e,"certidaosigilo_nomedoc");return{acoesLote:n&&C(e,"acoesemlote"),documentosLote:n&&C(e,"documentosemlote"),comparar:C(e,"comparardocumentos"),ferramentasPdf:C(e,"ferramentaspdf"),agenteIa:t("ferramentasia"),estudioFluxo:t("estudiofluxo"),historico:C(e,"historicoproc"),certidao:C(e,"certidaosigilo"),nomeCertidao:typeof a=="string"&&a.trim()?a.trim():Tr,googleDocs:G(e,"exportargoogledocs"),linhaNumerada:G(e,"linhanumerada"),citacao:String(j(e,"citacaodoc")??"")}}var _r='<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">';function qr(e){return _r+e.documentElement.outerHTML}function Ur(e,o,r){let t=URL.createObjectURL(o),n=e.createElement("a");n.href=t,n.download=r,e.body.appendChild(n),n.click(),n.remove(),URL.revokeObjectURL(t)}function he(e,o,r){Ur(e,new Blob(["\uFEFF",qr(o)]),`${r}.html`)}function xe(e,o,r){let t=o.trim()||"documento";return r?`${t} (${e}${r})`:t}var Hr="spro-exportar",bo="spro-exportar-fim",zr="data-spro-exportar-pedido",Br="data-spro-exportar-resposta",Fr="js/lib/buffer.min.js",Vr="js/lib/html-to-docx.browser.js",$="js/lib/sei-pro-exportar-doc.js",be={docx:[Fr,Vr,$],gdocs:[$]},jr="data-spro-lib",ve=new WeakMap;function Gr(e,o){let r=ve.get(e);r||ve.set(e,r=new Map);let t=r.get(o);if(t)return t;let n=new Promise((a,i)=>{let s=e.createElement("script");s.src=o,s.async=!1,s.setAttribute(jr,o),s.addEventListener("load",()=>a(),{once:!0}),s.addEventListener("error",()=>i(new Error(`falha ao carregar ${o}`)),{once:!0}),(e.head??e.documentElement).append(s)});return n.catch(()=>r.delete(o)),r.set(o,n),n}async function to(e,o,r){for(let t of r)await Gr(e,o(t))}var $r=0;function W(e,o,r,t=12e4){let n=e.documentElement,a=`${Date.now()}-${++$r}`,i=o.CustomEvent??CustomEvent;return new Promise(s=>{let c,l=()=>{let p=null;try{p=JSON.parse(n.getAttribute(Br)??"null")}catch{p=null}!p||p.id!==a||(e.removeEventListener(bo,l),c&&clearTimeout(c),s(p))};e.addEventListener(bo,l),c=setTimeout(()=>{e.removeEventListener(bo,l),s({id:a,ok:!1,erro:"tempo"})},t),n.setAttribute(zr,JSON.stringify({id:a,...r})),e.dispatchEvent(new i(Hr))})}var yo="openNewTab",Ee="margin: 10px 5px;padding: 5px;background-color: #eaeaea;color: #666;text-decoration: none;position: absolute;user-select: none;",Wr="color:#4285f4",J="N\xE3o foi poss\xEDvel ler o documento. Aguarde ele carregar e tente de novo.",Ao="N\xE3o foi poss\xEDvel carregar o m\xF3dulo de exporta\xE7\xE3o do SEI Pro. Recarregue a p\xE1gina e tente de novo.",Jr="Documento sigiloso n\xE3o pode ser exportado para o Google Docs: o conte\xFAdo sairia do SEI.",Qr="Este documento tem acesso restrito. Ao exportar, o conte\xFAdo sai do SEI: vai para a \xE1rea de transfer\xEAncia e para um documento novo no Google Docs da sua conta. Deseja continuar?";function Eo(e){return e.arvore.nivel==="sigiloso"?"sigiloso":e.doc?.nivel??"publico"}function we(e,o){let r=e.createElement("i");return r.className=o,r.setAttribute("style",Wr),r.setAttribute("aria-hidden","true"),r}function wo(e,o,r,t){let n=e.createElement("a");n.className=yo,n.setAttribute(k,""),n.setAttribute("data-id_protocolo",t),n.setAttribute("data-spro-tip",o.dica),n.setAttribute("role","button"),n.setAttribute("tabindex","0"),n.setAttribute("aria-label",o.dica),n.setAttribute("style",`${Ee}border-radius: ${o.raio};right: ${r}px;cursor:pointer;`);let a=we(e,o.classe);n.append(a);let i=()=>o.ao(a);return n.addEventListener("click",s=>{s.preventDefault(),i()}),n.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),i())}),n}function Zr(e){if(e.doc.querySelector("link[data-spro-fonte-icones]"))return;let o=e.doc.createElement("link");o.rel="stylesheet",o.href=e.url("css/fontawesome.pro.min.css"),o.setAttribute("data-spro-fonte-icones",""),(e.doc.head??e.doc.documentElement).append(o)}var Ae=(e,o)=>{e.className="fas fa-thumbs-up",setTimeout(()=>{e.className=o},1e3)};function Xr(e,o){try{let r=new URL(o.location.href),t=new URL(e,r);return/^https?:$/.test(t.protocol)&&t.origin===r.origin?t.href:null}catch{return null}}function ye(e={}){return o=>{let{doc:r,win:t,barra:n}=o;if(r.querySelector(`a.${yo}[${k}]`))return;let a=_(t),i=a?.doc;if(!a||!i||!i.src.includes("documento_visualizar"))return;let s=Xr(i.src,t);if(!s)return;let c=o.config.googleDocs&&Eo(a)!=="sigiloso",l=c?[84,62,41,20]:[60,40,20],p=vo(o.config.citacao),u=()=>xe(p,i.titulo,i.numero),v=F(r,t)?.id,f=e.confirmar??((b,E)=>(o.usarBase(),Ho(Q())(b,E))),d=r.createElement("a");d.className=yo,d.setAttribute(k,""),d.setAttribute("style",`${Ee}border-radius: 5px 0 0 5px;right: ${l[0]}px;`),d.href=s,d.target="_blank",d.rel="noopener",d.addEventListener("click",b=>{b.preventDefault(),t.open(d.href,"_blank","noopener")}),d.append(we(r,"fas fa-external-link-square-alt"),r.createTextNode(" Abrir documento em nova aba"));let g=()=>{let b=oo(r,t);return b?.body?b:null},x=wo(r,{dica:"Baixar documento (HTML)",classe:"fas fa-download",raio:"0",ao:b=>{let E=g();if(!E)return o.avisar(J);he(r,E,u()),Ae(b,"fas fa-download")}},l[1],i.id),A=wo(r,{dica:"Baixar documento (DOCX)",classe:"fas fa-file-word",raio:c?"0":"0 5px 5px 0",ao:b=>{let E="fas fa-file-word";if(!g())return o.avisar(J);b.className="fas fa-spinner fa-spin",to(r,o.url,be.docx).then(()=>W(r,t,{acao:"docx",alvo:v,nome:u()})).then(N=>{if(N.ok)return Ae(b,E);b.className=E,o.avisar(N.erro==="sem-documento"?J:N.erro==="sem-biblioteca"?Ao:"N\xE3o foi poss\xEDvel gerar o arquivo DOCX.")}).catch(()=>{b.className=E,o.avisar(Ao)})}},l[2],i.id),S=[d,x,A];if(c){let b="fab fa-google-drive",E=async()=>{(await W(r,t,{acao:"gdocs-abrir"})).ok||o.avisar("O navegador bloqueou a abertura do Google Docs. Permita pop-ups para o SEI ou abra docs.new.")},N=D=>{if(!g())return o.avisar(J);D.className="fas fa-spinner fa-spin",W(r,t,{acao:"gdocs",alvo:v,nivel:Eo(a)}).then(async I=>{if(D.className=b,!I.ok)return o.avisar(I.erro==="sem-documento"?J:"Erro ao preparar o documento para o Google Docs.");if(I.copiado&&I.aberto)return o.avisar("Documento copiado com formata\xE7\xE3o! Pressione Ctrl+V na aba do Google Docs.");if(I.copiado){await f("Documento copiado com formata\xE7\xE3o, mas o navegador bloqueou a abertura do Google Docs. Clique em Abrir o Google Docs e cole com Ctrl+V.","Abrir o Google Docs")&&E();return}await f("O documento est\xE1 pronto para o Google Docs. Clique em Copiar e abrir o Google Docs e, na nova aba, cole com Ctrl+V.","Copiar e abrir o Google Docs")&&((await W(r,t,{acao:"gdocs-copiar"})).ok||o.avisar("N\xE3o foi poss\xEDvel copiar o documento para a \xE1rea de transfer\xEAncia. Use o bot\xE3o Baixar documento (DOCX) e abra o arquivo no Google Docs."))}).catch(()=>{D.className=b,o.avisar("Erro ao preparar o documento para o Google Docs.")})},q=wo(r,{dica:"Exportar para Google Docs",classe:b,raio:"0 5px 5px 0",ao:D=>{let I=Eo(a);if(I==="sigiloso")return o.avisar(Jr);let Ro=r.documentElement.hasAttribute("data-spro-exportar-pronto"),ko=()=>{I==="restrito"?f(Qr,"Exportar").then(vr=>vr&&N(D)):N(D)};if(Ro)return ko();D.className="fas fa-spinner fa-spin",to(r,o.url,[$]).then(()=>{D.className=b,ko()},()=>{D.className=b,o.avisar(Ao)})}},l[3],i.id);S.push(q),to(r,o.url,[$]).catch(()=>{})}Zr(o),n.after(...S)}}function Se(e,o,r){let t=(o??"").trim(),n=(r??"").trim();return r===void 0||t===n?[]:[{campo:e,antes:t,depois:n}]}var So={publico:"0",restrito:"1"},no={0:"P\xFAblico",1:"Restrito",2:"Sigiloso"};function De(e){let o=/<label\b[^>]*\bid=["']lblHipoteseLegal["'][^>]*>/i.exec(e.pagina.html)?.[0];return o?/\bclass=["'][^"']*\binfraLabelObrigatorio\b/i.test(o):!0}async function Oe(e,o,r,t){let n=/controlador_ajax\.php\?acao_ajax=hipotese_legal_select[^'"]*/.exec(o.pagina.html)?.[0];return n?e.ajax(M(n),[["primeiroItemValor","null"],["primeiroItemDescricao"," "],["valorItemSelecionado",""],["staNivelAcesso",r]],{sinal:t}):o.opcoes("selHipoteseLegal").filter(a=>a.valor!=="null").map(a=>({id:a.valor,texto:a.texto}))}var Ce="\xA5",Do="\xB1";function Ie(e){return e.map(o=>`${o.id}${Do}${o.texto}`).join(Ce)}function Yr(e){return e?e.split(Ce).map(o=>{let[r,...t]=o.split(Do);return{id:r,texto:t.join(Do)}}):[]}function Le(e){let o=[];for(let r of e.matchAll(/new\s+infraLupaSelect\(\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g))o.push([r[1],r[2]]);return o}var T=class e{constructor(o,r,t){this.http=o;this.pagina=r;this.elemento=t,this.id=t.id,this.action=(t.getAttribute("action")??"").replace(/&amp;/g,"&"),this.campos=Kr(t),this.sincronizarLupas()}id;action;campos;elemento;static async abrir(o,r,t,n){let a=await o.obter(r,n);return e.de(a,t,o)}static de(o,r,t=null){let n=o.doc.querySelector(r);if(!n)throw new m("SEI_VERSAO_NAO_SUPORTADA",`A tela do SEI n\xE3o tem o formul\xE1rio esperado (${r}).`,y(o.doc.querySelector("title")));return new e(t,o,n)}pares(){return this.campos.map(o=>[o.nome,o.valor])}valor(o){return this.campos.find(r=>r.nome===o)?.valor}tem(o){return this.elemento.querySelector(`[name="${o}"]`)!==null||this.campos.some(r=>r.nome===o)}opcoes(o){let r=this.elemento.querySelector(`select[name="${o}"], select#${Me(o)}`);return r?[...r.querySelectorAll("option")].map(t=>({valor:t.getAttribute("value")??y(t),texto:y(t),selecionada:t.hasAttribute("selected")})):[]}definir(o){for(let[r,t]of Object.entries(o)){if(t===void 0)continue;if(t===null){this.campos=this.campos.filter(a=>a.nome!==r);continue}let n=this.campos.find(a=>a.nome===r);n?n.valor=t:this.campos.push({nome:r,valor:t})}return this}escolher(o,r){let t=this.opcoes(o),n=H(r),a=t.find(i=>i.valor===r)??t.find(i=>H(i.texto)===n)??Oo(t.filter(i=>H(i.texto).includes(n)));if(!a)throw new m("ARGUMENTO_INVALIDO",`"${r}" n\xE3o \xE9 uma op\xE7\xE3o de ${o}.`,t.slice(0,40).map(i=>i.texto).join(" | "));return this.definir({[o]:a.valor}),a}linhas(o){return[...this.elemento.querySelectorAll(`${o} tr`)].filter(r=>r.querySelector("input[type=checkbox]"))}itensLupa(o){let r=this.hiddenDaLupa(o);return r?Yr(this.valor(r)??""):[]}definirLupa(o,r){let t=this.hiddenDaLupa(o);if(!t)throw new m("SEI_VERSAO_NAO_SUPORTADA",`A lupa ${o} n\xE3o existe nesta tela.`);return this.definir({[t]:Ie(r)}),this.campos=this.campos.filter(n=>n.nome!==o&&n.nome!==`${o}[]`),this}async enviar(o={}){if(!this.http)throw new m("SEI_RESPOSTA_INESPERADA","Formul\xE1rio sem transporte HTTP.");if(!this.action)throw new m("SEI_VERSAO_NAO_SUPORTADA",`O formul\xE1rio ${this.id} n\xE3o tem action.`);let r=this.pares();o.botao&&r.push(this.botaoDeEnvio(o.botao));let t=await this.http.enviar(this.action,r,o);if(o.sucesso&&!o.sucesso(t))throw new m("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o confirmou ${o.operacao??"a opera\xE7\xE3o"}.`,`${y(t.doc.querySelector("title"))} \u2014 ${t.url.replace(/infra_hash=\w+/,"infra_hash=\u2026")}`);return t}botaoDeEnvio(o){let r=this.elemento.querySelector(`[name="${o}"]`)??Oo([...this.elemento.querySelectorAll('button[type="submit"][name^="sbm"], input[type="submit"][name^="sbm"]')]);return r?[r.getAttribute("name")??o,r.getAttribute("value")??y(r)??o]:[o,o]}hiddenDaLupa(o){let r=Le(this.pagina.html).find(([t])=>t===o);return r?r[1]:null}sincronizarLupas(){for(let[o,r]of Le(this.pagina.html)){let t=this.elemento.querySelector(`select#${Me(o)}`);if(!t)continue;let n=[...t.querySelectorAll("option")].map(a=>({id:a.getAttribute("value")??"",texto:y(a)}));(this.valor(r)??"")||this.definir({[r]:Ie(n)}),this.campos=this.campos.filter(a=>a.nome!==o&&a.nome!==`${o}[]`)}}};function Kr(e){let o=[];for(let r of e.querySelectorAll("input, select, textarea")){let t=r.getAttribute("name");if(!t||r.hasAttribute("disabled"))continue;let n=r.tagName.toLowerCase();if(n==="input"){let a=(r.getAttribute("type")??"text").toLowerCase();if(["submit","button","image","reset","file"].includes(a)||(a==="checkbox"||a==="radio")&&!r.hasAttribute("checked"))continue;o.push({nome:t,valor:r.getAttribute("value")??(a==="checkbox"||a==="radio"?"on":"")})}else if(n==="textarea")o.push({nome:t,valor:r.textContent??""});else{let a=[...r.querySelectorAll("option")],i=a.filter(l=>l.hasAttribute("selected")),s=r.hasAttribute("multiple"),c=i.length?i:!s&&a.length?[a[0]]:[];for(let l of c)o.push({nome:t,valor:l.getAttribute("value")??y(l)})}}return o}function H(e){return e.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function ao(e,o,r){let t=H(o),n=e.find(a=>a.id===o)??e.find(a=>H(a.texto)===t)??Oo(e.filter(a=>H(a.texto).includes(t)));if(!n)throw new m("ARGUMENTO_INVALIDO",`${r} "${o}" n\xE3o encontrado(a) ou amb\xEDguo(a).`,e.slice(0,40).map(a=>a.texto).join(" | "));return n}function Oo(e){return e.length===1?e[0]:void 0}function Me(e){return e.replace(/([^\w-])/g,"\\$1")}var ot={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function io(e,o="texto"){let r="";for(let t of e){let n=t.codePointAt(0);if(n<=255){r+=t;continue}let a=ot[t];if(o==="html"){r+=a===""?"":`&#${n};`;continue}if(a!==void 0){r+=a;continue}let i=t.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");r+=[...i].every(s=>s.codePointAt(0)<=255)?i:""}return r}var et=/[A-Za-z0-9\-_.*]/;function Pe(e){let o="";for(let r of e)r===" "?o+="+":et.test(r)?o+=r:o+="%"+r.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return o}function Ne(e,o={}){return e.map(([r,t])=>{let n=o[r]??"texto";return`${Pe(io(r))}=${Pe(io(t??"",n))}`}).join("&")}function Re(e){let o=r=>encodeURIComponent(io(r)).replace(/%20/g,"+");return e.map(([r,t])=>`${o(r)}=${o(t??"")}`).join("&")}var ke="application/x-www-form-urlencoded";function Io(e){let o=e instanceof Uint8Array?e:new Uint8Array(e),r=[],t=16384;for(let n=0;n<o.length;n+=t){let a=o.subarray(n,n+t),i=new Array(a.length);for(let s=0;s<a.length;s+=1)i[s]=$o[a[s]]??a[s];r.push(String.fromCharCode(...i))}return r.join("")}var Te="application/x-www-form-urlencoded; charset=ISO-8859-1";async function rt(e,o,r,t){let n=[],a=o.valor("rdoNivelAcesso")??o.valor("hdnStaNivelAcessoLocal")??"",i=r.nivel?So[r.nivel]:a;if(r.nivel&&(n.push(...Se("N\xEDvel de acesso",no[a]??"",no[i])),o.definir({rdoNivelAcesso:i,hdnStaNivelAcessoLocal:i})),i==="0")o.definir({selHipoteseLegal:"null",hdnIdHipoteseLegal:""});else if(!r.hipotese&&(r.hipotese!==void 0||r.nivel==="restrito"&&i!==a)&&!De(o))o.definir({selHipoteseLegal:"null",hdnIdHipoteseLegal:""});else if(r.hipotese!==void 0||r.nivel==="restrito"&&i!==a){if(!r.hipotese)throw new m("ARGUMENTO_INVALIDO","Documento restrito exige hip\xF3tese legal. Informe a hip\xF3tese.");let s=await Oe(e,o,i,t),c=ao(s,r.hipotese,"Hip\xF3tese legal");n.push({campo:"Hip\xF3tese legal",antes:"",depois:c.texto}),o.definir({selHipoteseLegal:c.id,hdnIdHipoteseLegal:c.id})}return n}async function tt(e,o,r){let t=Y(o,"documento_escolher_tipo");if(!t)throw new m("SEI_ACAO_INDISPONIVEL",`N\xE3o \xE9 poss\xEDvel incluir documento no processo ${o.protocolo} (fechado na unidade?).`);let n=await T.abrir(e.http,t,"#frmDocumentoEscolherTipo",{sinal:r});if(n.tem("hdnFiltroSerie")&&n.valor("hdnFiltroSerie")!=="T"){let a=await n.definir({hdnFiltroSerie:"T"}).enviar({sinal:r});n=T.de(a,"#frmDocumentoEscolherTipo",e.http)}return n}function nt(e){let o=new Map;for(let r of e.doc.querySelectorAll("[onclick*='escolher(']")){let t=/escolher\((-?\d+)\)/.exec(r.getAttribute("onclick")??"")?.[1];t&&!o.has(t)&&o.set(t,y(r))}for(let r of e.doc.querySelectorAll("a[href*='id_serie=']")){let t=O(r.getAttribute("href")??"").get("id_serie");t&&!o.has(t)&&o.set(t,y(r))}return[...o].filter(([,r])=>r).map(([r,t])=>({id:r,nome:t}))}async function _e(e,o,r,t,n=!1,a){if(o.nivel==="sigiloso")throw new m("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let i=await tt(e,o,t),s=nt(i.pagina).filter(l=>l.id!=="-1");a?.(s);let c=s.map(l=>({id:l.id,texto:l.nome}));if(n){let l=c.find(p=>p.id===r);if(!l)throw new m("SEI_ACAO_INDISPONIVEL",`O tipo (id ${r}) n\xE3o est\xE1 dispon\xEDvel nesta unidade.`);return{escolha:i,tipo:l}}return{escolha:i,tipo:ao(c,r,"Tipo de documento")}}function at(e,o){if([...e.doc.querySelectorAll("[onclick*='escolher(']")].some(r=>(r.getAttribute("onclick")??"").includes(`escolher(${o})`)))return null;for(let r of e.doc.querySelectorAll("a[href*='id_serie=']")){let t=r.getAttribute("href")??"",n=O(t);if(n.get("acao")==="documento_gerar"&&n.get("id_serie")===o)return t}return null}async function it(e,o,r,t,n,a,i){let s=at(t.pagina,n.id),c=s?await T.abrir(e.http,s,"#frmDocumentoCadastro",{sinal:i}):T.de(await t.definir({hdnIdSerie:n.id}).enviar({sinal:i}),"#frmDocumentoCadastro",e.http),l=c.pagina.doc.querySelector("#lblNumero"),p=l!==null&&!/infraLabelOpcional/.test(l.getAttribute("class")??"");if(c.definir({txtDescricao:(a.descricao??"").slice(0,250),txtNumero:a.numero??(p?a.numeroSeExigido:void 0)??c.valor("txtNumero")??"",txtNomeArvore:a.nomeArvore??c.valor("txtNomeArvore")??"",rdoTextoInicial:"N"}),a.documentoModelo&&c.definir({rdoTextoInicial:"D",txtProtocoloDocumentoTextoBase:a.documentoModelo}),a.textoPadraoId){let g=a.textoPadraoId;if(c.pagina.doc.querySelector("#frmDocumentoCadastro select[name='selTextoPadrao'], #frmDocumentoCadastro select#selTextoPadrao")&&!c.opcoes("selTextoPadrao").some(A=>A.valor===g&&A.valor!=="null"))throw new m("SEI_ACAO_INDISPONIVEL",`O texto padr\xE3o (id ${g}) n\xE3o est\xE1 dispon\xEDvel nesta unidade.`);c.definir({rdoTextoInicial:"T",selTextoPadrao:g,hdnIdTextoPadrao:g})}else if(a.textoPadrao){let g=c.opcoes("selTextoPadrao").filter(A=>A.valor!=="null").map(A=>({id:A.valor,texto:A.texto})),x=ao(g,a.textoPadrao,"Texto padr\xE3o");c.definir({rdoTextoInicial:"T",selTextoPadrao:x.id,hdnIdTextoPadrao:x.id})}a.interessados?.length?c.definirLupa("selInteressados",a.interessados):a.interessados&&c.itensLupa("selInteressados").length&&c.definirLupa("selInteressados",[]),a.assuntos?.length&&c.definirLupa("selAssuntos",a.assuntos),a.observacao&&c.definir({txaObservacoes:a.observacao.slice(0,1e3)}),await rt(e,c,{nivel:a.nivel??"publico",hipotese:a.hipotese},i),c.definir({hdnFlagDocumentoCadastro:"2"}),a.acompanharCadastro?.({fase:"enviando"});let u=await c.enviar({sinal:i,operacao:`a cria\xE7\xE3o do documento em ${r.protocolo}`,sucesso:g=>/acao_origem=documento_(?:gerar|cadastrar)/.test(g.url)||/editor_montar/.test(g.html)}),v=O(u.url).get("id_documento")??/id_documento=(\d+)/.exec(u.html)?.[1]??"";a.acompanharCadastro?.({fase:"enviado",idDocumento:v,idProcedimento:r.idProcedimento}),e.invalidar(r.idProcedimento);let d=(await e.arvore(o,{forcar:!0,sinal:i})).documentos.find(g=>g.id===v);return{idDocumento:v,numero:d?.numero??"",titulo:d?.titulo??""}}async function qe(e,o,r,t){let n=await e.arvore(o,{sinal:t.sinal}),{escolha:a,tipo:i}=r.tipoId?await _e(e,n,r.tipoId,t.sinal,!0,r.conferirTipos):await _e(e,n,r.tipo,t.sinal,!1,r.conferirTipos),s=[{campo:"Documento",antes:"",depois:`${i.texto}${r.numero?` ${r.numero}`:""}${r.nomeArvore?` ${r.nomeArvore}`:""}`}];r.descricao&&s.push({campo:"Descri\xE7\xE3o",antes:"",depois:r.descricao});let c=r.nivel??"publico";if(s.push({campo:"N\xEDvel de acesso",antes:"",depois:no[So[c]]}),c==="restrito"&&!r.hipotese)throw new m("ARGUMENTO_INVALIDO","Documento restrito exige hip\xF3tese legal.");let l={alvo:n.protocolo,mudancas:s,aplicado:!1,resumo:""};if(!t.aplicar)return{...l,resumo:`Vai criar ${i.texto} no processo ${n.protocolo}.`};let{idDocumento:p,numero:u}=await it(e,o,n,a,i,{...r,nivel:c},t.sinal);return{...l,aplicado:!0,resumo:`${i.texto} ${u} criado no processo ${n.protocolo}.`,dados:{idDocumento:p,numero:u}}}function Ue(e,o,r){let t=null;return{url:e,status:o,html:r,get doc(){return t??=X(r)}}}function He(e,o={}){if(/\/login\.php/i.test(e.url)||/[?&]acao=(?:infra_)?sair\b/.test(e.url))throw new m("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(e.status>=500)throw new m("SEI_EXCECAO",`O SEI respondeu com erro ${e.status}.`);if(e.html.includes('id="divInfraExcecao"')){let r=e.doc.querySelector("#divInfraExcecao");if(r){let t=y(r);throw new m("SEI_EXCECAO",t||"O SEI exibiu uma p\xE1gina de erro.",t)}}if(!o.aceitarValidacao&&e.html.includes("txaInfraValidacao")){let r=e.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(r)throw new m("SEI_VALIDACAO",r,r)}return e}function ze(e,o={}){let r=new URL(".",e),t=o.fetch??((...d)=>fetch(...d)),n=Math.max(1,o.concorrencia??3),a=0,i=[];async function s(d){a>=n&&await new Promise(g=>i.push(g)),a+=1;try{return await d()}finally{a-=1,i.shift()?.()}}let c=d=>new URL(d.replace(/&amp;/g,"&"),r).href;async function l(d,g,x){return s(async()=>{try{let A=await t(c(d),{credentials:"same-origin",redirect:"follow",...g,signal:x.sinal}),S=Io(await A.arrayBuffer());return He(Ue(A.url||c(d),A.status,S),x)}catch(A){throw Z(A)}})}async function p(d,g={}){return s(async()=>{try{let x=await t(c(d),{credentials:"same-origin",redirect:"follow",signal:g.sinal}),A=new Uint8Array(await x.arrayBuffer()),S=(x.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();S==="text/html"&&He(Ue(x.url||c(d),x.status,Io(A)),g);let b=x.headers?.get("content-disposition")??"",E=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(b)?.[1]??/filename="?([^";]+)"?/i.exec(b)?.[1]??"");return{bytes:A,tipo:S,nome:E}}catch(x){throw Z(x)}})}let u=9e5;function v(d,g,x,A){return new Promise((S,b)=>{let E=new XMLHttpRequest;E.open("POST",d,!0),E.withCredentials=!0,E.timeout=u;let N=()=>E.abort();A.sinal?.addEventListener("abort",N,{once:!0});let q=()=>A.sinal?.removeEventListener("abort",N);E.upload.addEventListener("progress",I=>{I.lengthComputable&&A.aoProgredir?.(I.loaded,I.total)}),E.addEventListener("load",()=>{q(),/login\.php/.test(E.responseURL??"")?b(new m("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI acabou durante o envio do arquivo.")):E.status>=200&&E.status<300?S(E.responseText):b(new m("SEI_REDE",`O SEI respondeu ao upload com o c\xF3digo ${E.status}.`))}),E.addEventListener("error",()=>{q(),b(new m("SEI_REDE","N\xE3o foi poss\xEDvel enviar o arquivo ao SEI."))}),E.addEventListener("timeout",()=>{q(),b(new m("SEI_REDE","O envio do arquivo demorou demais e foi interrompido."))}),E.addEventListener("abort",()=>{q(),b(new m("CANCELADO","Envio cancelado."))});let D=new FormData;D.append("filArquivo",g,x),E.send(D)})}async function f(d,g,x,A={}){if(A.sinal?.aborted)throw new m("CANCELADO","Envio cancelado.");try{return await(o.enviarArquivo??v)(c(d),g,x,A)}catch(S){throw Z(S)}}return{base:r,absoluta:c,baixar:p,enviarArquivo:f,obter:(d,g={})=>l(d,{method:"GET"},g),enviar:(d,g,x={})=>l(d,x.utf8?{method:"POST",headers:{"Content-Type":ke},body:Re(g)}:{method:"POST",headers:{"Content-Type":Te},body:Ne(g,x.modos)},x)}}function st(e){let o=/Sistema Eletr(?:\u00F4|&ocirc;|\\u00F4)nico de Informa[^"]*?Vers(?:\u00E3|&atilde;)o\s*([\d.]+)/i.exec(e);return o?o[1]:/\.(?:js|svg|css)\?(\d+\.\d+\.\d+)-/.exec(e)?.[1]??""}function ct(e){let o=e.doc.querySelector("#lnkInfraUnidade")?.getAttribute("onclick")??"",r=/infra_unidade_atual=(\d+)/.exec(o)?.[1];if(r)return r;let t=/[?&]infra_unidade_atual=(\d+)/.exec(e.url)?.[1];return t||(e.doc.querySelector("#selInfraUnidades option[selected]")?.getAttribute("value")??"")}function lt(e){let o=e.doc,r=o.querySelector("#lnkInfraUnidade"),t=o.querySelector("#lnkUsuarioSistema")?.getAttribute("title")??"",[,n="",a="",i=""]=/^(.*?)\s*\(([^/)]+)(?:\/([^)]+))?/.exec(t)??[],s=st(e.html);return{host:new URL(e.url).host,versao:s,maior:Number(s.split(".")[0])||0,unidade:{id:ct(e),sigla:y(r)||y(o.querySelector("#selInfraUnidades option[selected]")),nome:r?.getAttribute("title")??""},usuario:{nome:n.trim(),login:a.trim(),orgao:i.trim()}}}var ut=3e4,so=class{constructor(o,r=null,t){this.paginaViva=r;this.http=ze(o,t)}http;paginaBase=null;arvores=new Map;localizados=new Map;base(){let o=this.paginaViva?.();if(o&&o.html.includes("frmProtocoloPesquisaRapida"))return o;if(this.paginaBase)return this.paginaBase;if(o)return o;throw new m("SEI_NAO_ENCONTRADO","Abra uma tela do SEI (por exemplo, Controle de Processos) nesta aba.")}contexto(){return lt(this.base())}linkMenu(o){return Jo(this.base(),o)}async renovarBase(o){return this.paginaBase=await this.http.obter(this.linkMenu("procedimento_controlar"),o),this.arvores.clear(),this.localizados.clear(),this.paginaBase}async localizar(o,r){let t=o.trim();if(!t)throw new m("ARGUMENTO_INVALIDO","Informe o n\xFAmero do processo ou o n\xBA SEI do documento.");let n=this.localizados.get(t);if(n)return n;let a=T.de(this.base(),"#frmProtocoloPesquisaRapida",this.http);a.definir({txtPesquisaRapida:t});let i=await a.enviar(r);return this.guardarLocalizado(t,i)}async localizarPorLink(o,r,t){let n=o.trim(),a=this.localizados.get(n);if(a)return a;let i=O(r);if(i.get("acao")!=="procedimento_trabalhar"||!/^[0-9a-f]{64,192}$/.test(i.get("infra_hash")??""))return this.localizar(n,t);let s=await this.http.obter(r,t);return this.guardarLocalizado(n,s)}guardarLocalizado(o,r){let t=O(r.url);if(t.get("acao")!=="procedimento_trabalhar")throw new m("SEI_NAO_ENCONTRADO",`Nada encontrado no SEI para "${o}", ou voc\xEA n\xE3o tem acesso a ele.`);let n=r.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!n)throw new m("SEI_VERSAO_NAO_SUPORTADA","A tela do processo n\xE3o trouxe a \xE1rvore.");let i=O(M(n)).get("id_procedimento")??"",s=t.get("id_protocolo")??"",c={idProcedimento:i,idDocumento:s&&s!==i?s:void 0,linkArvore:M(n),linkProcesso:r.url};return this.localizados.set(o,c),c}async arvore(o,r={}){let t=await this.localizar(o,r),n=this.arvores.get(t.idProcedimento);if(n&&!r.forcar&&Date.now()-n.quando<ut)return n.arvore;let a=await re(this.http,t.linkArvore,r);return this.arvores.set(t.idProcedimento,{quando:Date.now(),arvore:a}),a}invalidar(o){o?this.arvores.delete(o):this.arvores.clear()}esquecer(o){this.localizados.delete(o.trim())}async ajax(o,r,t){let n=await this.http.enviar(o,r,{...t,aceitarValidacao:!0}),a=[];for(let i of n.html.matchAll(/<option[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>/g))a.push({id:M(i[1]),texto:M(i[2]).trim()});for(let i of n.html.matchAll(/<item\s+([^>]*)>/g)){let s=X(`<i ${i[1]}></i>`).querySelector("i");a.push({id:s?.getAttribute("id")??"",texto:s?.getAttribute("descricao")??s?.getAttribute("complemento")??""})}return a.filter(i=>i.id&&i.id!=="null")}};var dt="de Documento Oficial com Sigilo",pt="dadosDocCertidao",mt="nomeDocCertidao",Mo="#&acao_pro=set_certidao";function Be(e){let o=e.body?.cloneNode(!0);if(!o)return null;for(let r of Array.from(o.querySelectorAll('img[alt="QRCode Assinatura"]')))r.closest("table")?.remove();for(let r of Array.from(o.querySelectorAll('a[onclick*="alert"]')))r.remove();return o.outerHTML}function ft(e){let o=null,r=null,t=null;for(let n of e.split(`
`))!t&&n.includes("atualizarArvore('")&&(t=n.split("'")[1]??null),o||(o=/'([^']*acao=editor_montar[^']*)'/.exec(n)?.[1]??null),r||(r=/janelaEditor_(\d+)_/.exec(n)?.[1]??null);return o?{url:o.replace(/&amp;/g,"&"),usuario:r,recarregar:t?.replace(/&amp;/g,"&")??null}:null}function Fe(e,o,r){e.setItem(pt,JSON.stringify(o)),e.setItem(mt,JSON.stringify(r))}function gt(e,o){return(async(r,t)=>{let n=await e(r,t);if((t?.method??"GET").toUpperCase()==="POST")try{let a=await n.clone().text();a.includes("acao=editor_montar")&&o(a)}catch{}return n})}var Lo=class extends so{constructor(r,t,n,a){super(r,t,{fetch:a});this.naTela=n}async arvore(){return this.naTela}};async function Ve(e){let o=null,r={fase:"antes"},t=new Lo(e.base,e.viva,e.arvore,gt(e.fetch,n=>o=n));try{await qe(t,e.arvore.protocolo,{tipo:e.tipo,descricao:dt,nivel:"publico",acompanharCadastro:n=>{r.fase=n.fase}},{aplicar:!0})}catch(n){if(r.fase!=="enviado")return{ok:!1,erro:n instanceof m||n instanceof Error?n.message:String(n)}}return{ok:!0,editor:o?ft(o):null}}var je="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAxNpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTQ4IDc5LjE2NDAzNiwgMjAxOS8wOC8xMy0wMTowNjo1NyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6RUQ3ODhDOEI5OUQyMTFFQzhDNkZBNEM3ODE5MUQ3RkQiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6RUQ3ODhDOEE5OUQyMTFFQzhDNkZBNEM3ODE5MUQ3RkQiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDIwMjAgTWFjaW50b3NoIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9IjVEODg1QzYyOTVGOENCN0Y5QzcxMzg0RUE0NzVCNTVEIiBzdFJlZjpkb2N1bWVudElEPSI1RDg4NUM2Mjk1RjhDQjdGOUM3MTM4NEVBNDc1QjU1RCIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/Pr+rRM0AAAs8SURBVHjatFh7cFTVHf7OvXd37z6S7CaY94uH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";var Ge="iconDocCertidao",ht="Gerar Certid\xE3o de Documento Oficial com Sigilo";function $e(e){let o=e.doc;return!!(o&&!o.externo&&o.formato==="interno"&&o.assinado&&Y(e.arvore,"documento_escolher_tipo"))}function xt(e,o,r,t){let n=K(e)??e,a=`janelaEditor_${r||"pro"}_${t}`,i=n.open("",a,"location=0,status=0,resizable=1,scrollbars=1");i&&(i.location.href==="about:blank"&&(i.location.href=o),i.focus())}function We(e,o){try{let r=new URL(o.location.href),t=new URL(e,r);return/^https?:$/.test(t.protocol)&&t.origin===r.origin?t.href:null}catch{return null}}function vt(e,o){let r=K(e)?.document.getElementById("ifrArvore");if(!r)return;let t=o?We(o,e):null;t?r.setAttribute("src",t):r.contentWindow?.location.reload()}function Je(e={}){return o=>{let{doc:r,win:t,barra:n}=o;if(!o.config.certidao||r.getElementById(Ge))return;let a=_(t);if(!a||!$e(a))return;let i=a.doc.id,s=a.doc.numero?`${a.doc.titulo} (${a.doc.numero})`:a.doc.titulo,c=!1,l=V(o,{id:Ge,titulo:ht,imagem:je,ao:()=>{if(c)return;let p=_(t);if(!p||!$e(p)||p.doc?.id!==i)return o.avisar("N\xE3o foi poss\xEDvel ler a \xE1rvore do processo. Aguarde e tente de novo.");let u=oo(r,t),v=u?Be(u):null;if(!v)return o.avisar("N\xE3o foi poss\xEDvel ler o documento. Aguarde ele carregar e tente de novo.");c=!0,o.avisar("Aguarde... Gerando Certid\xE3o de Documento Oficial com Sigilo"),(e.criar??Ve)({base:t.location.href,viva:null,arvore:p.arvore,tipo:o.config.nomeCertidao,fetch:(d,g)=>fetch(d,{credentials:"include",...g})}).then(d=>{if(!d.ok){o.avisar(`Erro ao gerar o documento do tipo "${o.config.nomeCertidao}". ${d.erro}`);return}if(o.avisar("Certid\xE3o gerada com sucesso"),d.editor){Fe(t.sessionStorage,v,s);let g=/[?&]id_documento=(\d+)/.exec(d.editor.url)?.[1]??i,x=We(d.editor.url,t);x?e.abrir?e.abrir(x+Mo,`janelaEditor_${d.editor.usuario||"pro"}_${g}`):xt(t,x+Mo,d.editor.usuario,g):o.avisar("A certid\xE3o foi criada, mas o link do editor n\xE3o \xE9 do SEI. Abra o documento pela \xE1rvore.")}vt(t,d.editor?.recarregar??null)}).catch(d=>o.avisar(`Erro ao gerar o documento do tipo "${o.config.nomeCertidao}". ${d instanceof Error?d.message:""}`)).finally(()=>{c=!1})}});l.setAttribute(k,""),n.append(l)}}var Qe="linhaNumerada",Ze="seipro-linha-numerada",bt=`html{counter-reset:seipro_counter}
.linhaNumerada{position:relative;top:0;margin-left:40px !important;line-height:initial !important}
.linhaNumerada:after{counter-increment:seipro_counter !important;content:counter(seipro_counter) ".";position:absolute;top:0;left:-38px;color:#ccc;font-family:monospace;font-size:.8em;margin:0 !important;text-indent:0}
td .linhaNumerada,td .linhaNumerada:after{counter-increment:none !important;content:none !important}`;function Xe(e){let o=0;if(!e.getElementById(Ze)){let r=e.createElement("style");r.id=Ze,r.textContent=bt,(e.head??e.documentElement).append(r)}for(let r of Array.from(e.querySelectorAll("p")))!(r.textContent??"").trim()||r.classList.contains(Qe)||(r.classList.add(Qe),o++);return o}function At(e,o){let r=e.getElementById("ifrArvoreHtml");if(!r)return!/acao=documento_visualizar/.test(e.location?.href??"")||!e.body?!1:(Xe(e),!0);let t=()=>{try{let n=r.contentDocument;n?.body&&Xe(n)}catch{}};return t(),r.hasAttribute("data-spro-linha")||(r.setAttribute("data-spro-linha",""),r.addEventListener("load",t)),!0}function Ye(e){return o=>{if(o.config.linhaNumerada)for(let r of[o.doc,...e(o.doc)])At(r,o.win)}}var Ke="divVideo",co="zoomInPro",or="data-spro-zoom",Et="Seu navegador n\xE3o suporta reproduzir v\xEDdeos. Baixe o arquivo para visualiz\xE1-lo.";function lo(e,o=3){let r=[];if(o<=0)return r;for(let t of Array.from(e.querySelectorAll("iframe")))try{let n=t.contentDocument;n&&r.push(n,...lo(n,o-1))}catch{}return r}function wt(e){e.classList.contains(co)?(e.classList.remove(co),e.style.width="",e.style.cursor="zoom-out"):(e.classList.add(co),e.style.width="100%",e.style.cursor="zoom-in")}function yt(e){for(let o of lo(e)){let r=o.querySelector("img");if(r)return r}return null}function St(e){e.hasAttribute(or)||(e.setAttribute(or,""),e.classList.add(co),e.style.width="100%",e.style.cursor="zoom-in",e.addEventListener("click",()=>wt(e)))}function Dt(e,o,r=9e3,t=500){return new Promise(n=>{let a=r,i=()=>{let s=o();if(s)return n(s);if(a-=t,a<=0)return n(null);e.setTimeout(i,t)};i()})}function Ot(e,o,r){let t=e.getElementById(Ke);if(t?.querySelector("source")?.getAttribute("src")===r&&t.previousElementSibling===o)return;t?.remove();let n=e.createElement("div");n.id=Ke,n.setAttribute("style","width:100%;margin-top: 10px;display: inline-block;clear: both;background: #505050;height: inherit;");let a=e.createElement("video");a.setAttribute("width","100%"),a.setAttribute("height","100%"),a.setAttribute("controls",""),a.setAttribute("loop",""),a.muted=!0,a.setAttribute("muted",""),a.setAttribute("autoplay","");let i=e.createElement("source");i.setAttribute("src",r),a.append(i,e.createTextNode(Et)),a.addEventListener("loadedmetadata",()=>{a.currentTime=0}),n.append(a),o.after(n)}function er(){return e=>{let{doc:o,win:r}=e,n=_(r)?.doc?.formato??"";/video/.test(n)?eo(o,r,9e3).then(a=>{if(!a)return;let i=ro(a,r),s=a.link.closest("#divArvoreInformacao, #divInformacao");i&&s&&Ot(a.doc,s,i)}):/imagem/.test(n)&&Dt(r,()=>yt(o)??F(o,r)?.contentDocument?.querySelector("img")??null).then(a=>{a&&St(a)})}}var It=(e,o)=>(e<<o|e>>>32-o)>>>0,P=(e,o)=>(e>>>o|e<<32-o)>>>0;function*rr(e,o){let r=e.length,t=Math.floor(r/64);for(let l=0;l<t;l++)yield new DataView(e.buffer,e.byteOffset+l*64,64);let n=r-t*64,a=new Uint8Array(n+9>64?128:64);a.set(e.subarray(t*64)),a[n]=128;let i=new DataView(a.buffer),s=r<<3>>>0,c=Math.floor(r/536870912);o?(i.setUint32(a.length-8,s,!0),i.setUint32(a.length-4,c,!0)):(i.setUint32(a.length-8,c,!1),i.setUint32(a.length-4,s,!1));for(let l=0;l<a.length;l+=64)yield new DataView(a.buffer,l,64)}var tr=(e,o)=>{let r=new DataView(new ArrayBuffer(e.length*4));return e.forEach((t,n)=>r.setUint32(n*4,t>>>0,o)),[...new Uint8Array(r.buffer)].map(t=>t.toString(16).padStart(2,"0")).join("")},Lt=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21],Mt=Array.from({length:64},(e,o)=>Math.floor(Math.abs(Math.sin(o+1))*2**32)>>>0);function nr(e){let o=1732584193,r=4023233417,t=2562383102,n=271733878,a=new Uint32Array(16);for(let i of rr(e,!0)){for(let u=0;u<16;u++)a[u]=i.getUint32(u*4,!0);let s=o,c=r,l=t,p=n;for(let u=0;u<64;u++){let v,f;u<16?(v=c&l|~c&p,f=u):u<32?(v=p&c|~p&l,f=(5*u+1)%16):u<48?(v=c^l^p,f=(3*u+5)%16):(v=l^(c|~p),f=7*u%16),v=v+s+Mt[u]+a[f]>>>0,s=p,p=l,l=c,c=c+It(v,Lt[(u>>4)*4+u%4])>>>0}o=o+s>>>0,r=r+c>>>0,t=t+l>>>0,n=n+p>>>0}return tr([o,r,t,n],!0)}var Ct=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298];function ar(e){let o=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],r=new Uint32Array(64);for(let t of rr(e,!1)){for(let f=0;f<16;f++)r[f]=t.getUint32(f*4,!1);for(let f=16;f<64;f++){let d=r[f-15],g=r[f-2],x=P(d,7)^P(d,18)^d>>>3,A=P(g,17)^P(g,19)^g>>>10;r[f]=r[f-16]+x+r[f-7]+A>>>0}let[n,a,i,s,c,l,p,u]=o;for(let f=0;f<64;f++){let d=P(c,6)^P(c,11)^P(c,25),g=c&l^~c&p,x=u+d+g+Ct[f]+r[f]>>>0,A=P(n,2)^P(n,13)^P(n,22),S=n&a^n&i^a&i,b=A+S>>>0;u=p,p=l,l=c,c=s+x>>>0,s=i,i=a,a=n,n=x+b>>>0}let v=[n,a,i,s,c,l,p,u];for(let f=0;f<8;f++)o[f]=o[f]+v[f]>>>0}return tr(o,!1)}async function Pt(e){let o=globalThis.crypto?.subtle;if(o)try{let r=new Uint8Array(e.byteLength);r.set(e);let t=await o.digest("SHA-256",r.buffer);return[...new Uint8Array(t)].map(n=>n.toString(16).padStart(2,"0")).join("")}catch{}return ar(e)}async function Co(e){let o=e instanceof Uint8Array?e:new Uint8Array(e);return{md5:nr(o),sha256:await Pt(o)}}var Nt="Visualizar C\xF3digo de Integridade",ir=(e,o)=>{let r=h("span",{class:`spro-hash-valor ${e}`,tabindex:"0"},o);return r.addEventListener("mouseup",()=>{let t=r.ownerDocument.defaultView?.getSelection();if(!t)return;let n=r.ownerDocument.createRange();n.selectNodeContents(r),t.removeAllRanges(),t.addRange(n)}),r};function sr(e,o=""){return h("table",{class:"spro-hash-tabela"},h("tr",{},h("th",{scope:"row"},"MD5:"),h("td",{},ir(`md5${o}`,e.md5))),h("tr",{},h("th",{scope:"row"},"SHA256:"),h("td",{},ir(`sha256${o}`,e.sha256))))}function Rt(e,o){let r=e.md5===o.md5&&e.sha256===o.sha256;return{iguais:r,texto:r?"Os c\xF3digos de integridade s\xE3o id\xEAnticos":"Os c\xF3digos de integridade N\xC3O s\xE3o id\xEAnticos"}}function kt(e){let o=h("div",{class:"spro-hash-saida","aria-live":"polite"}),r=h("input",{type:"file",class:"spro-hash-arquivo","aria-label":"Documento para comparar"});return r.addEventListener("change",()=>{let n=r.files?.[0];n&&(o.replaceChildren(h("p",{},"Carregando dados...")),o.removeAttribute("data-resultado"),n.arrayBuffer().then(Co).then(a=>{let i=Rt(e,a);o.setAttribute("data-resultado",i.iguais?"igual":"diferente"),o.replaceChildren(h("p",{class:"spro-hash-veredito"},i.texto),sr(a,"-comparado"))}).catch(()=>o.replaceChildren(h("p",{},"N\xE3o foi poss\xEDvel ler o arquivo escolhido."))))}),h("div",{class:"spro-hash-comparar",hidden:!0},r,o)}function Tt(e,o){let r=kt(o),t=h("button",{type:"button",class:"spro-hash-alternar","aria-expanded":"false"},"Comparar documento");return t.addEventListener("click",()=>{let n=r.hasAttribute("hidden");n?r.removeAttribute("hidden"):r.setAttribute("hidden",""),t.setAttribute("aria-expanded",String(n))}),h("div",{class:"spro-hash"},h("h3",{class:"spro-hash-nome"},e),sr(o),t,r)}function cr(e){let o=h("div",{class:"spro-hash"},h("p",{role:"status"},"Carregando dados..."));return e.abrirModal({titulo:Nt,conteudo:o,largura:650}),e.baixar().then(Co).then(r=>o.replaceChildren(Tt(e.nome,r))).catch(r=>{console.warn("[SEI Pro] c\xF3digo de integridade:",r),o.replaceChildren(h("p",{role:"alert"},"N\xE3o foi poss\xEDvel baixar o documento para calcular o c\xF3digo de integridade."))})}var No="iconIntegrityPro",Po="data-spro-hash-espera",_t="Visualizar C\xF3digo de Integridade (Hashcode)";function qt(e,o,r){if(e.doc.getElementById(No)||!le(o.link))return;let t=ro(o,e.win);if(!t)return;let n=V(e,{id:No,titulo:_t,imagem:"icons/menu/hashcode.svg",ao:()=>{e.usarBase();let a=(ho(go(e.win))?.textContent??"").trim();(r.abrir??cr)({abrirModal:Q(),baixar:()=>r.baixar(t),nome:a})}});n.setAttribute(k,""),e.barra.append(n)}function lr(e){return o=>{o.doc.getElementById(No)||o.doc.documentElement.hasAttribute(Po)||(o.doc.documentElement.setAttribute(Po,"1"),eo(o.doc,o.win).then(r=>{o.doc.documentElement.removeAttribute(Po),r&&qt(o,r,e)}))}}function Ut(e){let o=e.head?.querySelector(":scope > meta");return!!o&&o.getAttribute("name")==="seipro-modulo"}function ur(e,o){return Ut(e)?o.SEIPRO_MODULO===void 0:!1}function Ht(e){return e===void 0?[]:"rotulo"in e?[e]:[...e]}var dr=null;function mr(e,o,r=7e3){dr?.(e,o,r)||zt(document,e,o,r,dr)}function pr(e){let o=[...e.querySelectorAll("dialog[open]")],r=!0;return o.filter(a=>{try{return a.matches(":modal")}catch{return r=!1,!1}}).at(-1)??(r?void 0:o.at(-1))??e.body??e.documentElement}function zt(e,o,r,t,n){let a=e.body??e.documentElement;for(let u of[a,...e.querySelectorAll("dialog")])for(let v of[...u.children])v.classList.contains("spro-aviso")&&v.remove();let i=h("div",{class:"spro-aviso",role:"status"},z("check",16),h("span",{},o),...Ht(r).map(u=>h("button",{type:"button",onclick:()=>{i.remove(),u.fazer()}},u.rotulo)));i.setAttribute("popover","manual");let s=()=>{try{i.showPopover?.()}catch{}},c=Date.now()+t,l=()=>{let u=pr(e);u.append(i),s(),u.localName==="dialog"&&u.addEventListener("close",()=>{if(!(!p||!u.contains(i))){if(n&&pr(e).localName!=="dialog"&&n(o,r,Math.max(0,c-Date.now()))){p=!1,i.remove();return}l()}},{once:!0})},p=!0;return l(),setTimeout(()=>{p=!1,i.remove()},t),i}var fr="data-seipro-barra-documento",gr="seipro-barra-documento-estilo";function hr(e,o,r){if(!r?.trim()||e.getElementById(o))return;let t=e.createElement("style");t.id=o,t.textContent=r,(e.head??e.documentElement).append(t)}async function xr(e,o,r,t=[]){if(ur(e,o))return;let n=e.documentElement;if(!n||n.hasAttribute(fr))return;n.setAttribute(fr,"1");let a;try{a=await r.lerDataValues()}catch{a=void 0}let i=ge(a,o.location.host,r.produto),s=await pe(e,o);if(!s)return;hr(e,gr,r.estilo);let c=()=>hr(e,`${gr}-base`,r.estiloBase),l=f=>{if(r.avisar)return r.avisar(f);c(),mr(f)},p={doc:e,win:o,url:r.url,avisar:l},u={...p,config:i,barra:s,deps:r,usarBase:c},v=()=>{de(s,p,ue(i,p));for(let f of t)try{f(u)}catch(d){console.warn("[SEI Pro] barra do documento:",d)}};v(),me(s,o,v)}async function Bt(e){let o=await fetch(e,{credentials:"include"});if(!o.ok)throw new Error(`HTTP ${o.status}`);return new Uint8Array(await o.arrayBuffer())}xr(document,window,{lerDataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues,url:e=>chrome.runtime.getURL(e),produto:chrome.runtime.getManifest().short_name??"",estilo:_o,estiloBase:To},[lr({baixar:Bt}),ye(),er(),Ye(lo),Je()]).catch(e=>console.warn("[SEI Pro] barra do documento:",e));})();
