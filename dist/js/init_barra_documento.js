/* GERADO por barra-documento/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var po=`/*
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
`;var lo=`/* Barra da visualiza\xE7\xE3o: s\xF3 o que os bot\xF5es do pacote precisam al\xE9m do CSS do SEI e do Estilo Avan\xE7ado. */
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
`;function m(o,e={},...r){let t=document.createElement(o);for(let[n,a]of Object.entries(e))a===void 0||a===!1||(typeof a=="function"?t.addEventListener(n.replace(/^on/,""),a):a===!0?t.setAttribute(n,""):n==="class"?t.className=a:n==="value"&&o==="textarea"?t.value=a:t.setAttribute(n,a));for(let n of r)n!=null&&n!==!1&&t.append(n);return t}var h={fill:"currentColor",stroke:"none"},uo="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",mo={estrela:[["path",{d:uo}]],estrelaCheia:[["path",{d:uo,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...h}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...h}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...h}],["circle",{cx:"12",cy:"12",r:"1.4",...h}],["circle",{cx:"19",cy:"12",r:"1.4",...h}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...h}],["circle",{cx:"15",cy:"6",r:"1.3",...h}],["circle",{cx:"9",cy:"12",r:"1.3",...h}],["circle",{cx:"15",cy:"12",r:"1.3",...h}],["circle",{cx:"9",cy:"18",r:"1.3",...h}],["circle",{cx:"15",cy:"18",r:"1.3",...h}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},Sr=Object.keys(mo);function L(o,e=18,r=document){let t="http://www.w3.org/2000/svg",n=r.createElementNS(t,"svg"),a={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,s]of Object.entries(a))n.setAttribute(i,s);for(let[i,s]of mo[o]){let c=r.createElementNS(t,i);for(let[l,d]of Object.entries(s))c.setAttribute(l,d);n.append(c)}return n}var ve=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function B(o={}){return({titulo:e,conteudo:r,icone:t,largura:n,aoFechar:a})=>{let i=m("dialog",{class:"spro-dialogo","aria-label":e});n&&(i.style.width=`min(${n}px, calc(100vw - 24px))`);let s=()=>{i.open&&i.close()};return i.append(m("header",{},t?m("span",{class:"spro-dialogo-icone","aria-hidden":"true"},L(t,18)):null,m("h2",{},e),m("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:s},L("fechar",16))),m("div",{class:"spro-dialogo-corpo"},r)),i.addEventListener("close",()=>{i.remove(),o.aoFechar?.(),a?.()}),document.body.append(i),o.aoAbrir?.(),i.showModal(),i.querySelector(ve)?.focus({preventScroll:!0}),{fechar:s}}}function fo(o){return(e,r="Confirmar",t="Cancelar")=>new Promise(n=>{let a=!1,i=null,s=m("div",{},m("p",{},e),m("div",{class:"spro-dialogo-rodape"},m("button",{type:"button",class:"spro-botao",onclick:()=>i?.fechar()},t),m("button",{type:"button",class:"spro-botao perigo",onclick:()=>{a=!0,i?.fechar()}},r)));i=o({titulo:"Confirmar",icone:"alerta",conteudo:s,aoFechar:()=>n(a)})})}var go={evento:"spro-acoes-lote-abrir",pronto:"data-seipro-acoes-lote",rotulo:"as A\xE7\xF5es em Lote"},xo={evento:"spro-documentos-lote-abrir",pronto:"data-seipro-documentos-lote",rotulo:"os Documentos em Lote"},bo={evento:"spro-comparador-abrir",pronto:"data-seipro-comparador",rotulo:"o Comparador de Documentos"},ho={evento:"spro-historico-abrir",pronto:"data-seipro-historico",rotulo:"o Hist\xF3rico de Processos Visitados"};function vo(o){try{let e=o.top??o;return e.document,e}catch{return o}}function Ae(o){return`N\xE3o foi poss\xEDvel abrir ${o.rotulo} nesta tela. Recarregue a p\xE1gina (F5) e tente de novo.`}function C(o,e,r){let t=vo(o);if(!t.document.documentElement.hasAttribute(e.pronto))return r(Ae(e)),!1;let n=t.CustomEvent??CustomEvent;return t.document.dispatchEvent(new n(e.evento)),!0}function Ao(o){let e=vo(o);e.postMessage({__seiProAgente:"abrir"},e.location.origin==="null"?"*":e.location.origin)}var I=class extends Error{codigo;detalhe;constructor(e,r,t){super(r),this.name="ErroSei",this.codigo=e,this.detalhe=t}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};var Ee={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function $(o){return o.includes("&")?o.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(e,r)=>{let t=r[0]==="#"?r[1]==="x"||r[1]==="X"?parseInt(r.slice(2),16):parseInt(r.slice(1),10):Ee[r];return t===void 0||Number.isNaN(t)?e:String.fromCodePoint(t)}):o}var we={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function X(o,e){let r=o[e],t="";for(e+=1;e<o.length;){let n=o[e];if(n==="\\"){let a=o[e+1];if(a==="u"&&/^[0-9a-fA-F]{4}$/.test(o.slice(e+2,e+6))){t+=String.fromCharCode(parseInt(o.slice(e+2,e+6),16)),e+=6;continue}t+=we[a]??a,e+=2;continue}if(n===r)return[t,e+1];t+=n,e+=1}return[t,e]}function J(o,e){let r=[],t=e;for(;t<o.length;){let n=o[t];if(n===")")return[r,t+1];if(n===","||/\s/.test(n)){t+=1;continue}if(n==='"'||n==="'"){let[s,c]=X(o,t);r.push(s),t=c;continue}let a=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(o.slice(t,t+32));if(a){let s=a[1];r.push(s==="null"?null:s==="true"?!0:s==="false"?!1:Number(s)),t+=s.length;continue}let i=0;for(;t<o.length;){let s=o[t];if(s==="(")i+=1;else if(s===")"){if(i===0)break;i-=1}else if(s===","&&i===0)break;t+=1}r.push(null)}return[r,t]}function x(o){return typeof o=="string"?$(o):o==null?"":String(o)}var ye=/controlador(?:_ajax)?\.php\?acao=[^"'\s<>\\]*?infra_hash=[0-9a-f]{64,192}/g;function z(o){let e=new Set;for(let r of o.replace(/&amp;/g,"&").matchAll(ye))e.add(r[0]);return[...e]}function Me(o){let e=new Map;for(let r of o.matchAll(/Nos\[(\d+)\]\s*=\s*new\s+infraArvoreNo\(/g)){let[t]=J(o,r.index+r[0].length);e.set(Number(r[1]),{indice:Number(r[1]),args:t,props:{}})}for(let r of o.matchAll(/Nos\[(\d+)\]\.(\w+)\s*=\s*(['"])/g)){let t=e.get(Number(r[1]));if(!t)continue;let[n]=X(o,r.index+r[0].length-1);t.props[r[2]]=n}return[...e.values()].sort((r,t)=>r.indice-t.indice)}function De(o){let e=[];for(let r of o.matchAll(/new\s+infraArvoreAcao\(/g)){let[t]=J(o,r.index+r[0].length);e.push({tipo:x(t[0]),idPai:x(t[2]),href:x(t[3]),titulo:x(t[5]),icone:x(t[6]),extra:t[8]==null?void 0:x(t[8])})}return e}function Eo(o,e){let r=o.find(i=>i.tipo==="NIVEL_ACESSO"&&i.idPai===e);if(!r)return{nivel:"publico"};let[t,...n]=r.titulo.split(`
`);return{nivel:/sigilos/i.test(t)||/sigiloso/.test(r.icone)?"sigiloso":"restrito",hipotese:n.join(" ").trim()||void 0}}function wo(o){return[...new Set([...o.matchAll(/<img[^>]*\btitle="([^"]+)"/g)].map(e=>x(e[1])))]}function yo(o){return[...new Set([...o.matchAll(/onclick=\\?"([A-Za-z_]\w*)\(/g)].map(e=>e[1]))]}var Oe=/\s*\(\d{5,}\)\s*$/;function Se(o,e){return o.filter(r=>r.args[0]==="DOCUMENTO").map(r=>{let t=x(r.args[1]),n=x(r.args[5]),a=x(r.args[7]),i=(r.props.src??"").replace(/&amp;/g,"&"),s=e.find(p=>p.tipo==="ASSINATURA"&&p.idPai===t),{nivel:c,hipotese:l}=Eo(e,t),d=(/documento_([a-z0-9]+)\.svg/.exec(a)?.[1]??"interno").replace("cancelado","interno");return{id:t,numero:x(r.args[15])||(/\((\d{5,})\)\s*$/.exec(n)?.[1]??""),titulo:n.replace(Oe,""),pasta:r.args[2]&&String(r.args[2]).startsWith("PASTA")?String(r.args[2]):null,externo:/documento_download_anexo/.test(i)||!/documento_interno|documento_cancelado|formulario|email/.test(a),formato:d,nivel:c,hipotese:l,assinado:!!s,assinaturas:s?s.titulo.split(`
`).slice(1).filter(Boolean):[],cancelado:/documento_cancelado/.test(a),unidadeGeradora:e.find(p=>p.tipo==="UNIDADE_GERADORA"&&p.idPai===t)?.extra,link:x(r.args[3]).replace(/&amp;/g,"&"),src:i,acoes:z(r.props.acoes??""),botoes:wo(r.props.acoes??""),funcoes:yo(r.props.acoes??"")}})}function Mo(o){let e=o.html,r=Me(e),t=De(e),n=r.find(c=>c.args[0]==="PROCESSO");if(!n)throw new I("SEI_VERSAO_NAO_SUPORTADA","A \xE1rvore do processo n\xE3o tem o n\xF3 do processo.");let a=x(n.args[1]),i=Eo(t,a),s=Se(r,t);return{idProcedimento:a,protocolo:x(n.args[5])||x(n.args[15]),tipo:x(n.args[6]),nivel:i.nivel,hipotese:i.hipotese,marcadores:t.filter(c=>c.tipo==="MARCADOR"&&c.idPai===a).map(c=>c.titulo.replace(/^Marcador\n/,"").replace(/\n/g," \u2014 ")),documentos:s,acoesProcesso:z(n.props.acoes??""),botoesProcesso:wo(n.props.acoes??""),funcoesProcesso:yo(n.props.acoes??""),linkProcesso:x(n.args[3]).replace(/&amp;/g,"&"),sinais:t.filter(c=>c.idPai===a),links:z(e),pagina:o}}function Do(o,e=o.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:e,status:200,get html(){return o.documentElement.outerHTML},doc:o}}var ke="#divArvoreInformacao a.ancoraVisualizacaoArvore, #divInformacao a.ancoraArvoreDownload",Le=4,Lo="#divArvoreAcoes";function Ce(o){let e=o;for(let r=0;r<=Le;r++)try{if(e.document.getElementById("ifrArvore"))return e;if(!e.parent||e.parent===e)return null;e=e.parent}catch{return null}return null}function K(o){try{return Ce(o)?.document.getElementById("ifrArvore")?.contentDocument??null}catch{return null}}function Ie(o){try{let e=o.top;return e?!e.document.querySelector("#divInfraSidebarMenu ul#infraMenu"):!1}catch{return!1}}function Oo(o,e){if(!o)return null;try{return new URL(o,"http://sei.invalido/").searchParams.get(e)}catch{return null}}var So=o=>o&&/^\d+$/.test(o)?o:null;function Y(o){return o?.querySelector(".infraArvoreNoSelecionado")?.closest("a")??null}function Pe(o,e){return So(Oo(Y(e)?.getAttribute("href"),"id_documento"))??So(Oo(o.location?.href,"id_documento"))}function H(o){let e=K(o);if(!e)return null;try{let r=Mo(Do(e)),t=Pe(o,e);return{docArvore:e,arvore:r,id:t,doc:t?r.documentos.find(n=>n.id===t)??null:null}}catch{return null}}function Z(o){return o.querySelector(ke)}function Te(o){if(Z(o))return o;try{let e=o.getElementById("ifrVisualizacao")?.contentDocument;if(e&&Z(e))return e}catch{}return null}function P(o,e){let r=Ie(e)?["ifrArvoreHtml","ifrVisualizacao"]:["ifrVisualizacao","ifrArvoreHtml"];for(let t of r){let n=o.getElementById(t);if(n)return n}return null}function Co(o,e){try{return P(o,e)?.contentDocument??null}catch{return null}}function ko(o){let e=Te(o),r=e?Z(e):null;return e&&r?{doc:e,link:r}:null}var Io=o=>(o.getAttribute("href")??"").includes("acao=documento_download_anexo");function U(o,e,r=6e3){let t=ko(o);return t?Promise.resolve(t):new Promise(n=>{let a=e.MutationObserver??MutationObserver,i=o.getElementById("ifrVisualizacao"),s=!1,c=f=>{s||(s=!0,d.disconnect(),i?.removeEventListener("load",l),e.clearTimeout(p),n(f))},l=()=>{let f=ko(o);f&&c(f)},d=new a(l);d.observe(o.body??o.documentElement,{childList:!0,subtree:!0}),i?.addEventListener("load",l);let p=e.setTimeout(()=>c(null),r)})}function j(o,e){try{let r=o.doc.defaultView?.location?.href,t=new URL(o.link.getAttribute("href")??"",r&&r!=="about:blank"?r:e.location.href);return t.origin===new URL(e.location.href).origin?t.href:null}catch{return null}}var D="data-spro-barra";function Ne(){return`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#0b5f91" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><!--spro-historico--><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 4v4.5H8"/><path d="M12 7.5V12l3 1.8"/></svg>')}`}function Po(o,e){let r=[];return o.acoesLote&&r.push({id:"iconBatchActions",titulo:"A\xE7\xF5es em Lote",imagem:"icons/menu/acao_lote.svg",ao:()=>C(e.win,go,e.avisar)}),o.documentosLote&&r.push({id:"iconBatchDocs",titulo:"Iniciar Documentos em Lote",imagem:"icons/menu/doc_lote.svg",ao:()=>C(e.win,xo,e.avisar)}),o.comparar&&r.push({id:"iconCompareDocs",titulo:"Iniciar Comparador de Documentos",imagem:"icons/menu/compare_doc.svg",ao:()=>C(e.win,bo,e.avisar)}),o.ferramentasPdf&&r.push({id:"iconFerramentasPdf",titulo:"Ferramentas de PDF",imagem:"icons/menu/ferramentas_pdf.svg",link:"html/ferramentas-pdf.html"}),o.agenteIa&&r.push({id:"iconAIActions",titulo:"Agente de IA",imagem:"icons/menu/botpro_icon.svg",ao:()=>Ao(e.win)}),o.estudioFluxo&&r.push({id:"iconEstudioFluxo",titulo:"Est\xFAdio de Fluxo",imagem:"icons/menu/fluxos.svg",link:"html/fluxos.html"}),o.historico&&r.push({id:"iconHistoricoProcessos",titulo:"Hist\xF3rico de Processos Visitados",imagem:Ne(),ao:()=>C(e.win,ho,e.avisar)}),r}function Q(o,e){let{doc:r}=o,t=r.createElement("a");t.id=e.id,t.className="botaoSEI",t.setAttribute(D,""),t.setAttribute("data-spro-tip",e.titulo),t.setAttribute("tabindex","452"),e.link?(t.href=o.url(e.link),t.target="_blank",t.rel="noopener"):(t.href="#",t.addEventListener("click",a=>{a.preventDefault(),e.ao?.()}));let n=r.createElement("img");return n.className="infraCorBarraSistema",n.setAttribute("tabindex","452"),n.src=e.imagem.startsWith("data:")?e.imagem:o.url(e.imagem),n.alt=e.titulo,n.title=e.titulo,t.append(n),t}function To(o,e,r){let t=0;for(let n of r)o.ownerDocument.getElementById(n.id)||(o.append(Q(e,n)),t+=1);return t}function No(o,e,r=9e3){let t=()=>{let a=o.querySelector(Lo);return a?.querySelector('a[href*="controlador.php?acao="]')?a:null},n=t();return n?Promise.resolve(n):new Promise(a=>{let i=e.MutationObserver??MutationObserver,s=!1,c=p=>{s||(s=!0,l.disconnect(),e.clearTimeout(d),a(p))},l=new i(()=>{let p=t();p&&c(p)});l.observe(o.documentElement,{childList:!0,subtree:!0});let d=e.setTimeout(()=>c(null),r)})}function _o(o,e,r){let t=e.MutationObserver??MutationObserver,n=!1,a=new t(()=>{n||(n=!0,queueMicrotask(()=>{n=!1,r()}))});return a.observe(o,{childList:!0}),()=>a.disconnect()}function T(o,e){let r=o;if(typeof o=="string"){if(!o.trim())return;try{r=JSON.parse(o)}catch{return}}return!Array.isArray(r)||r.length===0?void 0:r.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===e)?.value}function y(o,e){let r=T(o,e);return!(r===!1||r===0||r==="")}function V(o,e){let r=T(o,e);return r===!0||r===1||r==="1"}var _e=[".sp.gov.br",".antt.gov.br"],Re=["ANTAQ Pro","ANTT Pro"],qe="Certid\xE3o";function Be(o,e,r="SEI Pro"){return V(o,"disablequery")?!0:r!=="SEI Pro"||!_e.some(t=>e.includes(t))?!1:y(o,"disablequery")}function Ro(o,e,r="SEI Pro"){let t=i=>!Re.includes(r)&&y(o,i),n=!Be(o,e,r),a=T(o,"certidaosigilo_nomedoc");return{acoesLote:n&&y(o,"acoesemlote"),documentosLote:n&&y(o,"documentosemlote"),comparar:y(o,"comparardocumentos"),ferramentasPdf:y(o,"ferramentaspdf"),agenteIa:t("ferramentasia"),estudioFluxo:t("estudiofluxo"),historico:y(o,"historicoproc"),certidao:y(o,"certidaosigilo"),nomeCertidao:typeof a=="string"&&a.trim()?a.trim():qe,googleDocs:V(o,"exportargoogledocs"),linhaNumerada:V(o,"linhanumerada"),citacao:String(T(o,"citacaodoc")??"")}}function qo(o){return o==="citacaodoc_2"?"SEI ":o==="citacaodoc_5"?"Doc. SEI n\xBA ":o==="citacaodoc_3"||o==="citacaodoc_4"?"":"SEI n\xBA "}var ze='<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">';function He(o){return ze+o.documentElement.outerHTML}function Ue(o,e,r){let t=URL.createObjectURL(e),n=o.createElement("a");n.href=t,n.download=r,o.body.appendChild(n),n.click(),n.remove(),URL.revokeObjectURL(t)}function Bo(o,e,r){Ue(o,new Blob(["\uFEFF",He(e)]),`${r}.html`)}function zo(o,e,r){let t=e.trim()||"documento";return r?`${t} (${o}${r})`:t}var je="spro-exportar",oo="spro-exportar-fim",Ve="data-spro-exportar-pedido",Fe="data-spro-exportar-resposta",We="js/lib/buffer.min.js",Ge="js/lib/html-to-docx.browser.js",N="js/lib/sei-pro-exportar-doc.js",Uo={docx:[We,Ge,N],gdocs:[N]},$e="data-spro-lib",Ho=new WeakMap;function Xe(o,e){let r=Ho.get(o);r||Ho.set(o,r=new Map);let t=r.get(e);if(t)return t;let n=new Promise((a,i)=>{let s=o.createElement("script");s.src=e,s.async=!1,s.setAttribute($e,e),s.addEventListener("load",()=>a(),{once:!0}),s.addEventListener("error",()=>i(new Error(`falha ao carregar ${e}`)),{once:!0}),(o.head??o.documentElement).append(s)});return n.catch(()=>r.delete(e)),r.set(e,n),n}async function F(o,e,r){for(let t of r)await Xe(o,e(t))}var Je=0;function _(o,e,r,t=12e4){let n=o.documentElement,a=`${Date.now()}-${++Je}`,i=e.CustomEvent??CustomEvent;return new Promise(s=>{let c,l=()=>{let d=null;try{d=JSON.parse(n.getAttribute(Fe)??"null")}catch{d=null}!d||d.id!==a||(o.removeEventListener(oo,l),c&&clearTimeout(c),s(d))};o.addEventListener(oo,l),c=setTimeout(()=>{o.removeEventListener(oo,l),s({id:a,ok:!1,erro:"tempo"})},t),n.setAttribute(Ve,JSON.stringify({id:a,...r})),o.dispatchEvent(new i(je))})}var to="openNewTab",Fo="margin: 10px 5px;padding: 5px;background-color: #eaeaea;color: #666;text-decoration: none;position: absolute;user-select: none;",Ze="color:#4285f4",R="N\xE3o foi poss\xEDvel ler o documento. Aguarde ele carregar e tente de novo.",eo="N\xE3o foi poss\xEDvel carregar o m\xF3dulo de exporta\xE7\xE3o do SEI Pro. Recarregue a p\xE1gina e tente de novo.",Ke="Documento sigiloso n\xE3o pode ser exportado para o Google Docs: o conte\xFAdo sairia do SEI.",Ye="Este documento tem acesso restrito. Ao exportar, o conte\xFAdo sai do SEI: vai para a \xE1rea de transfer\xEAncia e para um documento novo no Google Docs da sua conta. Deseja continuar?";function jo(o){return o.arvore.nivel==="sigiloso"?"sigiloso":o.doc?.nivel??"publico"}function Wo(o,e){let r=o.createElement("i");return r.className=e,r.setAttribute("style",Ze),r.setAttribute("aria-hidden","true"),r}function ro(o,e,r,t){let n=o.createElement("a");n.className=to,n.setAttribute(D,""),n.setAttribute("data-id_protocolo",t),n.setAttribute("data-spro-tip",e.dica),n.setAttribute("role","button"),n.setAttribute("tabindex","0"),n.setAttribute("aria-label",e.dica),n.setAttribute("style",`${Fo}border-radius: ${e.raio};right: ${r}px;cursor:pointer;`);let a=Wo(o,e.classe);n.append(a);let i=()=>e.ao(a);return n.addEventListener("click",s=>{s.preventDefault(),i()}),n.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),i())}),n}function Qe(o){if(o.doc.querySelector("link[data-spro-fonte-icones]"))return;let e=o.doc.createElement("link");e.rel="stylesheet",e.href=o.url("css/fontawesome.pro.min.css"),e.setAttribute("data-spro-fonte-icones",""),(o.doc.head??o.doc.documentElement).append(e)}var Vo=(o,e)=>{o.className="fas fa-thumbs-up",setTimeout(()=>{o.className=e},1e3)};function or(o,e){try{let r=new URL(e.location.href),t=new URL(o,r);return/^https?:$/.test(t.protocol)&&t.origin===r.origin?t.href:null}catch{return null}}function Go(o={}){return e=>{let{doc:r,win:t,barra:n}=e;if(r.querySelector(`a.${to}[${D}]`))return;let a=H(t),i=a?.doc;if(!a||!i||!i.src.includes("documento_visualizar"))return;let s=or(i.src,t);if(!s)return;let c=e.config.googleDocs&&jo(a)!=="sigiloso",l=c?[84,62,41,20]:[60,40,20],d=qo(e.config.citacao),p=()=>zo(d,i.titulo,i.numero),f=P(r,t)?.id,u=o.confirmar??((g,v)=>(e.usarBase(),fo(B())(g,v))),b=r.createElement("a");b.className=to,b.setAttribute(D,""),b.setAttribute("style",`${Fo}border-radius: 5px 0 0 5px;right: ${l[0]}px;`),b.href=s,b.target="_blank",b.rel="noopener",b.append(Wo(r,"fas fa-external-link-square-alt"),r.createTextNode(" Abrir documento em nova aba"));let w=()=>{let g=Co(r,t);return g?.body?g:null},O=ro(r,{dica:"Baixar documento (HTML)",classe:"fas fa-download",raio:"0",ao:g=>{let v=w();if(!v)return e.avisar(R);Bo(r,v,p()),Vo(g,"fas fa-download")}},l[1],i.id),k=ro(r,{dica:"Baixar documento (DOCX)",classe:"fas fa-file-word",raio:c?"0":"0 5px 5px 0",ao:g=>{let v="fas fa-file-word";if(!w())return e.avisar(R);g.className="fas fa-spinner fa-spin",F(r,e.url,Uo.docx).then(()=>_(r,t,{acao:"docx",alvo:f,nome:p()})).then(S=>{if(S.ok)return Vo(g,v);g.className=v,e.avisar(S.erro==="sem-documento"?R:S.erro==="sem-biblioteca"?eo:"N\xE3o foi poss\xEDvel gerar o arquivo DOCX.")}).catch(()=>{g.className=v,e.avisar(eo)})}},l[2],i.id),q=[b,O,k];if(c){let g="fab fa-google-drive",v=async()=>{(await _(r,t,{acao:"gdocs-abrir"})).ok||e.avisar("O navegador bloqueou a abertura do Google Docs. Permita pop-ups para o SEI ou abra docs.new.")},S=A=>{if(!w())return e.avisar(R);A.className="fas fa-spinner fa-spin",_(r,t,{acao:"gdocs",alvo:f}).then(async M=>{if(A.className=g,!M.ok)return e.avisar(M.erro==="sem-documento"?R:"Erro ao preparar o documento para o Google Docs.");if(M.copiado&&M.aberto)return e.avisar("Documento copiado com formata\xE7\xE3o! Pressione Ctrl+V na aba do Google Docs.");if(M.copiado){await u("Documento copiado com formata\xE7\xE3o, mas o navegador bloqueou a abertura do Google Docs. Clique em Abrir o Google Docs e cole com Ctrl+V.","Abrir o Google Docs")&&v();return}await u("O documento est\xE1 pronto para o Google Docs. Clique em Copiar e abrir o Google Docs e, na nova aba, cole com Ctrl+V.","Copiar e abrir o Google Docs")&&((await _(r,t,{acao:"gdocs-copiar"})).ok||e.avisar("N\xE3o foi poss\xEDvel copiar o documento para a \xE1rea de transfer\xEAncia. Use o bot\xE3o Baixar documento (DOCX) e abra o arquivo no Google Docs."))}).catch(()=>{A.className=g,e.avisar("Erro ao preparar o documento para o Google Docs.")})},ge=ro(r,{dica:"Exportar para Google Docs",classe:g,raio:"0 5px 5px 0",ao:A=>{let M=jo(a);if(M==="sigiloso")return e.avisar(Ke);let so=r.documentElement.hasAttribute("data-spro-exportar-pronto"),co=()=>{M==="restrito"?u(Ye,"Exportar").then(xe=>xe&&S(A)):S(A)};if(so)return co();A.className="fas fa-spinner fa-spin",F(r,e.url,[N]).then(()=>{A.className=g,co()},()=>{A.className=g,e.avisar(eo)})}},l[3],i.id);q.push(ge),F(r,e.url,[N]).catch(()=>{})}Qe(e),n.after(...q)}}var $o="linhaNumerada",Xo="seipro-linha-numerada",er=`html{counter-reset:seipro_counter}
.linhaNumerada{position:relative;top:0;margin-left:40px !important;line-height:initial !important}
.linhaNumerada:after{counter-increment:seipro_counter !important;content:counter(seipro_counter) ".";position:absolute;top:0;left:-38px;color:#ccc;font-family:monospace;font-size:.8em;margin:0 !important;text-indent:0}
td .linhaNumerada,td .linhaNumerada:after{counter-increment:none !important;content:none !important}`;function rr(o){let e=0;if(!o.getElementById(Xo)){let r=o.createElement("style");r.id=Xo,r.textContent=er,(o.head??o.documentElement).append(r)}for(let r of Array.from(o.querySelectorAll("p")))!(r.textContent??"").trim()||r.classList.contains($o)||(r.classList.add($o),e++);return e}function tr(o,e){let r=o.getElementById("ifrArvoreHtml");if(!r)return!1;let t=()=>{try{let n=r.contentDocument;n?.body&&rr(n)}catch{}};return t(),r.addEventListener("load",t),!0}function Jo(o){return e=>{if(e.config.linhaNumerada)for(let r of[e.doc,...o(e.doc)])tr(r,e.win)}}var Zo="divVideo",W="zoomInPro",Ko="data-spro-zoom",nr="Seu navegador n\xE3o suporta reproduzir v\xEDdeos. Baixe o arquivo para visualiz\xE1-lo.";function G(o,e=3){let r=[];if(e<=0)return r;for(let t of Array.from(o.querySelectorAll("iframe")))try{let n=t.contentDocument;n&&r.push(n,...G(n,e-1))}catch{}return r}function ar(o){o.classList.contains(W)?(o.classList.remove(W),o.style.width="",o.style.cursor="zoom-out"):(o.classList.add(W),o.style.width="100%",o.style.cursor="zoom-in")}function ir(o){for(let e of G(o)){let r=e.querySelector("img");if(r)return r}return null}function sr(o){o.hasAttribute(Ko)||(o.setAttribute(Ko,""),o.classList.add(W),o.style.width="100%",o.style.cursor="zoom-in",o.addEventListener("click",()=>ar(o)))}function cr(o,e,r=9e3,t=500){return new Promise(n=>{let a=r,i=()=>{let s=e();if(s)return n(s);if(a-=t,a<=0)return n(null);o.setTimeout(i,t)};i()})}function pr(o,e,r){o.getElementById(Zo)?.remove();let t=o.createElement("div");t.id=Zo,t.setAttribute("style","width:100%;margin-top: 10px;display: inline-block;clear: both;background: #505050;height: inherit;");let n=o.createElement("video");n.setAttribute("width","100%"),n.setAttribute("height","100%"),n.setAttribute("controls",""),n.setAttribute("loop",""),n.muted=!0,n.setAttribute("muted",""),n.setAttribute("autoplay","");let a=o.createElement("source");a.setAttribute("src",r),n.append(a,o.createTextNode(nr)),n.addEventListener("loadedmetadata",()=>{n.currentTime=0}),t.append(n),e.after(t)}function Yo(){return o=>{let{doc:e,win:r}=o,n=H(r)?.doc?.formato??"";/video/.test(n)?U(e,r,9e3).then(a=>{if(!a)return;let i=j(a,r),s=a.link.closest("#divArvoreInformacao, #divInformacao");i&&s&&pr(a.doc,s,i)}):/imagem/.test(n)&&cr(r,()=>ir(e)??P(e,r)?.contentDocument?.querySelector("img")??null).then(a=>{a&&sr(a)})}}var lr=(o,e)=>(o<<e|o>>>32-e)>>>0,E=(o,e)=>(o>>>e|o<<32-e)>>>0;function*Qo(o,e){let r=o.length,t=Math.floor(r/64);for(let l=0;l<t;l++)yield new DataView(o.buffer,o.byteOffset+l*64,64);let n=r-t*64,a=new Uint8Array(n+9>64?128:64);a.set(o.subarray(t*64)),a[n]=128;let i=new DataView(a.buffer),s=r<<3>>>0,c=Math.floor(r/536870912);e?(i.setUint32(a.length-8,s,!0),i.setUint32(a.length-4,c,!0)):(i.setUint32(a.length-8,c,!1),i.setUint32(a.length-4,s,!1));for(let l=0;l<a.length;l+=64)yield new DataView(a.buffer,l,64)}var oe=(o,e)=>{let r=new DataView(new ArrayBuffer(o.length*4));return o.forEach((t,n)=>r.setUint32(n*4,t>>>0,e)),[...new Uint8Array(r.buffer)].map(t=>t.toString(16).padStart(2,"0")).join("")},dr=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21],ur=Array.from({length:64},(o,e)=>Math.floor(Math.abs(Math.sin(e+1))*2**32)>>>0);function ee(o){let e=1732584193,r=4023233417,t=2562383102,n=271733878,a=new Uint32Array(16);for(let i of Qo(o,!0)){for(let p=0;p<16;p++)a[p]=i.getUint32(p*4,!0);let s=e,c=r,l=t,d=n;for(let p=0;p<64;p++){let f,u;p<16?(f=c&l|~c&d,u=p):p<32?(f=d&c|~d&l,u=(5*p+1)%16):p<48?(f=c^l^d,u=(3*p+5)%16):(f=l^(c|~d),u=7*p%16),f=f+s+ur[p]+a[u]>>>0,s=d,d=l,l=c,c=c+lr(f,dr[(p>>4)*4+p%4])>>>0}e=e+s>>>0,r=r+c>>>0,t=t+l>>>0,n=n+d>>>0}return oe([e,r,t,n],!0)}var mr=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298];function re(o){let e=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],r=new Uint32Array(64);for(let t of Qo(o,!1)){for(let u=0;u<16;u++)r[u]=t.getUint32(u*4,!1);for(let u=16;u<64;u++){let b=r[u-15],w=r[u-2],O=E(b,7)^E(b,18)^b>>>3,k=E(w,17)^E(w,19)^w>>>10;r[u]=r[u-16]+O+r[u-7]+k>>>0}let[n,a,i,s,c,l,d,p]=e;for(let u=0;u<64;u++){let b=E(c,6)^E(c,11)^E(c,25),w=c&l^~c&d,O=p+b+w+mr[u]+r[u]>>>0,k=E(n,2)^E(n,13)^E(n,22),q=n&a^n&i^a&i,g=k+q>>>0;p=d,d=l,l=c,c=s+O>>>0,s=i,i=a,a=n,n=O+g>>>0}let f=[n,a,i,s,c,l,d,p];for(let u=0;u<8;u++)e[u]=e[u]+f[u]>>>0}return oe(e,!1)}async function fr(o){let e=globalThis.crypto?.subtle;if(e)try{let r=new Uint8Array(o.byteLength);r.set(o);let t=await e.digest("SHA-256",r.buffer);return[...new Uint8Array(t)].map(n=>n.toString(16).padStart(2,"0")).join("")}catch{}return re(o)}async function no(o){let e=o instanceof Uint8Array?o:new Uint8Array(o);return{md5:ee(e),sha256:await fr(e)}}var gr="Visualizar C\xF3digo de Integridade",te=(o,e)=>{let r=m("span",{class:`spro-hash-valor ${o}`,tabindex:"0"},e);return r.addEventListener("mouseup",()=>{let t=r.ownerDocument.defaultView?.getSelection();if(!t)return;let n=r.ownerDocument.createRange();n.selectNodeContents(r),t.removeAllRanges(),t.addRange(n)}),r};function ne(o,e=""){return m("table",{class:"spro-hash-tabela"},m("tr",{},m("th",{scope:"row"},"MD5:"),m("td",{},te(`md5${e}`,o.md5))),m("tr",{},m("th",{scope:"row"},"SHA256:"),m("td",{},te(`sha256${e}`,o.sha256))))}function xr(o,e){let r=o.md5===e.md5&&o.sha256===e.sha256;return{iguais:r,texto:r?"Os c\xF3digos de integridade s\xE3o id\xEAnticos":"Os c\xF3digos de integridade N\xC3O s\xE3o id\xEAnticos"}}function br(o){let e=m("div",{class:"spro-hash-saida","aria-live":"polite"}),r=m("input",{type:"file",class:"spro-hash-arquivo","aria-label":"Documento para comparar"});return r.addEventListener("change",()=>{let n=r.files?.[0];n&&(e.replaceChildren(m("p",{},"Carregando dados...")),e.removeAttribute("data-resultado"),n.arrayBuffer().then(no).then(a=>{let i=xr(o,a);e.setAttribute("data-resultado",i.iguais?"igual":"diferente"),e.replaceChildren(m("p",{class:"spro-hash-veredito"},i.texto),ne(a,"-comparado"))}).catch(()=>e.replaceChildren(m("p",{},"N\xE3o foi poss\xEDvel ler o arquivo escolhido."))))}),m("div",{class:"spro-hash-comparar",hidden:!0},r,e)}function hr(o,e){let r=br(e),t=m("button",{type:"button",class:"spro-hash-alternar","aria-expanded":"false"},"Comparar documento");return t.addEventListener("click",()=>{let n=r.hasAttribute("hidden");n?r.removeAttribute("hidden"):r.setAttribute("hidden",""),t.setAttribute("aria-expanded",String(n))}),m("div",{class:"spro-hash"},m("h3",{class:"spro-hash-nome"},o),ne(e),t,r)}function ae(o){let e=m("div",{class:"spro-hash"},m("p",{role:"status"},"Carregando dados..."));return o.abrirModal({titulo:gr,conteudo:e,largura:650}),o.baixar().then(no).then(r=>e.replaceChildren(hr(o.nome,r))).catch(r=>{console.warn("[SEI Pro] c\xF3digo de integridade:",r),e.replaceChildren(m("p",{role:"alert"},"N\xE3o foi poss\xEDvel baixar o documento para calcular o c\xF3digo de integridade."))})}var io="iconIntegrityPro",ao="data-spro-hash-espera",vr="Visualizar C\xF3digo de Integridade (Hashcode)";function Ar(o,e,r){if(o.doc.getElementById(io)||!Io(e.link))return;let t=j(e,o.win);if(!t)return;let n=Q(o,{id:io,titulo:vr,imagem:"icons/menu/hashcode.svg",ao:()=>{o.usarBase();let a=(Y(K(o.win))?.textContent??"").trim();(r.abrir??ae)({abrirModal:B(),baixar:()=>r.baixar(t),nome:a})}});n.setAttribute(D,""),o.barra.append(n)}function ie(o){return e=>{e.doc.getElementById(io)||e.doc.documentElement.hasAttribute(ao)||(e.doc.documentElement.setAttribute(ao,"1"),U(e.doc,e.win).then(r=>{e.doc.documentElement.removeAttribute(ao),r&&Ar(e,r,o)}))}}function Er(o){let e=o.head?.querySelector(":scope > meta");return!!e&&e.getAttribute("name")==="seipro-modulo"}function se(o,e){return Er(o)?e.SEIPRO_MODULO===void 0:!1}function wr(o){return o===void 0?[]:"rotulo"in o?[o]:[...o]}var ce=null;function le(o,e,r=7e3){ce?.(o,e,r)||yr(document,o,e,r,ce)}function pe(o){let e=[...o.querySelectorAll("dialog[open]")],r=!0;return e.filter(a=>{try{return a.matches(":modal")}catch{return r=!1,!1}}).at(-1)??(r?void 0:e.at(-1))??o.body??o.documentElement}function yr(o,e,r,t,n){let a=o.body??o.documentElement;for(let p of[a,...o.querySelectorAll("dialog")])for(let f of[...p.children])f.classList.contains("spro-aviso")&&f.remove();let i=m("div",{class:"spro-aviso",role:"status"},L("check",16),m("span",{},e),...wr(r).map(p=>m("button",{type:"button",onclick:()=>{i.remove(),p.fazer()}},p.rotulo)));i.setAttribute("popover","manual");let s=()=>{try{i.showPopover?.()}catch{}},c=Date.now()+t,l=()=>{let p=pe(o);p.append(i),s(),p.localName==="dialog"&&p.addEventListener("close",()=>{if(!(!d||!p.contains(i))){if(n&&pe(o).localName!=="dialog"&&n(e,r,Math.max(0,c-Date.now()))){d=!1,i.remove();return}l()}},{once:!0})},d=!0;return l(),setTimeout(()=>{d=!1,i.remove()},t),i}var de="data-seipro-barra-documento",ue="seipro-barra-documento-estilo";function me(o,e,r){if(!r?.trim()||o.getElementById(e))return;let t=o.createElement("style");t.id=e,t.textContent=r,(o.head??o.documentElement).append(t)}async function fe(o,e,r,t=[]){if(se(o,e))return;let n=o.documentElement;if(!n||n.hasAttribute(de))return;n.setAttribute(de,"1");let a;try{a=await r.lerDataValues()}catch{a=void 0}let i=Ro(a,e.location.host,r.produto),s=await No(o,e);if(!s)return;me(o,ue,r.estilo);let c=()=>me(o,`${ue}-base`,r.estiloBase),l=u=>{if(r.avisar)return r.avisar(u);c(),le(u)},d={doc:o,win:e,url:r.url,avisar:l},p={...d,config:i,barra:s,deps:r,usarBase:c},f=()=>{To(s,d,Po(i,d));for(let u of t)try{u(p)}catch(b){console.warn("[SEI Pro] barra do documento:",b)}};f(),_o(s,e,f)}async function Mr(o){let e=await fetch(o,{credentials:"include"});if(!e.ok)throw new Error(`HTTP ${e.status}`);return new Uint8Array(await e.arrayBuffer())}fe(document,window,{lerDataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues,url:o=>chrome.runtime.getURL(o),produto:chrome.runtime.getManifest().short_name??"",estilo:lo,estiloBase:po},[ie({baixar:Mr}),Go(),Yo(),Jo(G)]).catch(o=>console.warn("[SEI Pro] barra do documento:",o));})();
