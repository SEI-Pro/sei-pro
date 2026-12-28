/* GERADO por controle-processos/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var Io=`/*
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
`;var Po=`/* Controle de Processos: tokens --spro-* de sei-comum/src/ui/base.css (anexado antes deste arquivo). */
.acompanhamentoesp_icon {
  display: inline-flex;
  vertical-align: middle;
  margin-left: 4px;
  color: #2f6fb5;
}
.spro-reab-tabela {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.spro-reab-tabela th,
.spro-reab-tabela td {
  padding: 6px 8px;
  text-align: left;
  border-bottom: 1px solid var(--spro-borda);
}
.spro-reab-aviso {
  margin: 10px 0 0;
  font-weight: 600;
}
.spro-controle-botao {
  cursor: pointer;
  color: #2f6fb5;
}
.spro-controle-botao[hidden] {
  display: none;
}
`;function Ve(o){let e=o.head?.querySelector(":scope > meta");return!!e&&e.getAttribute("name")==="seipro-modulo"}function Oo(o,e){return Ve(o)?e.SEIPRO_MODULO===void 0:!1}function oo(o,e){let r=o;if(typeof o=="string"){if(!o.trim())return;try{r=JSON.parse(o)}catch{return}}return!Array.isArray(r)||r.length===0?void 0:r.map(a=>a?.configGeral).find(Array.isArray)?.find(a=>a?.name===e)?.value}function H(o,e){let r=oo(o,e);return!(r===!1||r===0||r==="")}function B(o,e){let r=oo(o,e);return r===!0||r===1||r==="1"}var Fe=["ANTAQ Pro","ANTT Pro"];function Ue(o){let e=oo(o,"reaberturaprogramada_periodo"),r=Number.parseInt(String(e??""),10);return Number.isFinite(r)?Math.abs(r):0}function Do(o,e=""){let r=t=>!Fe.includes(e)&&H(o,t);return{especificacao:B(o,"especificaprocesso"),nomesUsuarios:B(o,"nomesusuarios"),contador:H(o,"contadoricone"),reabertura:B(o,"reaberturaprogramada"),periodoReaberturaHoras:Ue(o),prazos:H(o,"gerenciarprazos"),naoLido:H(o,"marcar_naolido"),ferramentasPdf:H(o,"ferramentaspdf"),agenteIa:r("ferramentasia"),estudioFluxo:r("estudiofluxo"),historico:H(o,"historicoproc"),removerPaginacao:B(o,"removepaginacao"),lab:e==="SEI Pro Lab"}}var je={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function _(o){return o.includes("&")?o.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(e,r)=>{let t=r[0]==="#"?r[1]==="x"||r[1]==="X"?parseInt(r.slice(2),16):parseInt(r.slice(1),10):je[r];return t===void 0||Number.isNaN(t)?e:String.fromCodePoint(t)}):o}var _o={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var Lo=null;function eo(o){return Lo?Lo(o):new DOMParser().parseFromString(o,"text/html")}function w(o){return(o?.textContent??"").replace(/\s+/g," ").trim()}var Ge={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function mo(o,e){let r=o[e],t="";for(e+=1;e<o.length;){let a=o[e];if(a==="\\"){let n=o[e+1];if(n==="u"&&/^[0-9a-fA-F]{4}$/.test(o.slice(e+2,e+6))){t+=String.fromCharCode(parseInt(o.slice(e+2,e+6),16)),e+=6;continue}t+=Ge[n]??n,e+=2;continue}if(a===r)return[t,e+1];t+=a,e+=1}return[t,e]}function ro(o,e){let r=[],t=e;for(;t<o.length;){let a=o[t];if(a===")")return[r,t+1];if(a===","||/\s/.test(a)){t+=1;continue}if(a==='"'||a==="'"){let[s,c]=mo(o,t);r.push(s),t=c;continue}let n=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(o.slice(t,t+32));if(n){let s=n[1];r.push(s==="null"?null:s==="true"?!0:s==="false"?!1:Number(s)),t+=s.length;continue}let i=0;for(;t<o.length;){let s=o[t];if(s==="(")i+=1;else if(s===")"){if(i===0)break;i-=1}else if(s===","&&i===0)break;t+=1}r.push(null)}return[r,t]}function Mo(o,e){let r=[],t=new RegExp(`\\b${e}\\(`,"g");for(let a of o.matchAll(t)){let[n]=ro(o,a.index+a[0].length);r.push(n)}return r}function A(o){return typeof o=="string"?_(o):o==null?"":String(o)}var T="#tblProcessosRecebidos, #tblProcessosGerados, #tblProcessosDetalhado",No='a[href*="acao=procedimento_trabalhar"]';function Ro(o){return/[?&]id_procedimento=(\d+)/.exec(o??"")?.[1]??""}function ko(o){return!!o.querySelector(T)}function V(o){let e=[];for(let r of Array.from(o.querySelectorAll(`${T.split(", ").map(t=>`${t} tr`).join(", ")}`))){let t=r.querySelector(No);t&&e.push({tr:r,link:t,id:Ro(t.getAttribute("href"))})}return e}function Co(o){let e=Mo(o.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];return e?e.map(r=>typeof r=="string"?A(r):""):[]}function $o(o){return o.replace(/^\(N.o Visualizado\)\s*/,"")}var Be=T.split(", ").map(o=>`${o} tr input[type="checkbox"]`).join(", ");function fo(o){let e=new Set((o.querySelector("#hdnIdSigilosos")?.value??"").split(",").map(t=>t.trim()).filter(Boolean)),r=new Map;for(let t of Array.from(o.querySelectorAll(Be))){if(!t.checked)continue;let a=t.closest("tr")?.querySelector(No),n=a?.getAttribute("href")??"";if(!a||!n)continue;let i=Ro(n)||t.value,s=r.get(i);if(s){s.caixas.push(t);continue}r.set(i,{id:i,numero:(a.textContent??"").replace(/\s+/g,"").trim(),href:n.replace(/&amp;/g,"&"),caixas:[t],sigiloso:e.has(i)})}return[...r.values()]}var go="dadosAcompanhamentoEspProcessoPro",X=o=>(o?.textContent??"").replace(/\s+/g," ").trim();function Xe(o){if(!o.includes("[")||!o.includes("]"))return{observacoes:o,config:!1};let e=o.match(/([^[]+(?=]))/g),r=!1;try{let t=JSON.parse(`{${(e??[]).join(",")}}`);t&&typeof t=="object"&&(r=t)}catch{r=!1}return{observacoes:o.split("[")[0].trim(),config:r}}function ho(o){let e=[];for(let r of Array.from(o.querySelectorAll("#frmAcompanhamentoLista #divInfraAreaTabela table tbody tr, #frmAcompanhamentoLista table.infraTable tr"))){let t=Array.from(r.children).filter(l=>l.tagName==="TD"),a=t[2]?.querySelector('a[href*="procedimento_trabalhar"]'),n=a?.getAttribute("href")?.replace(/&amp;/g,"&")??"",i=/[?&]id_procedimento=(\d+)/.exec(n)?.[1];if(!a||!i)continue;let{observacoes:s,config:c}=Xe(X(t[6])),u=t[3]?.querySelector("a");e.push({id_protocolo:i,url:n,processo:X(a),usuario:{name:u?.getAttribute("title")??"",user:X(u)},data_hora:X(t[4]),grupo:X(t[5]),observacoes:s,acoes:Array.from(t[7]?.querySelectorAll("a")??[]).map(l=>l.getAttribute("href")??"").filter(Boolean),config:c})}return e}function To(o){let e=new Set,r=[];for(let t of o.flat())e.has(t.id_protocolo)||(e.add(t.id_protocolo),r.push(t));return r}function qo(o,e){return e?o.filter(r=>{let t=/[?&]infra_unidade_atual=(\d+)/.exec(r.url)?.[1]??"";return t===""||t===e}):o}function zo(o,e){return o.find(r=>r.id_protocolo===e&&r.grupo!=="")?.grupo??""}function Je(o){let e=/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/.exec(o.trim());if(!e)return null;let r=new Date(Number(e[3]),Number(e[2])-1,Number(e[1]),Number(e[4]??0),Number(e[5]??0));return Number.isNaN(r.getTime())?null:r}function Ho(o,e,r){let t=[];for(let a of o){let n=a.config?a.config.Reabertura:void 0,i=typeof n=="string"?Je(n):null;!i||i>r||e.has(a.processo)||t.push({id_protocolo:a.id_protocolo,processo:a.processo,observacoes:a.observacoes,reabertura:n,url:a.url})}return t}function J(o,e){try{let r=JSON.parse(o.getItem("optionsPro")??"null");return r&&typeof r=="object"&&!Array.isArray(r)?r[e]:void 0}catch{return}}function We(o,e){try{let r=JSON.parse(o.getItem(e)??"null");return r&&typeof r=="object"&&!Array.isArray(r)?r:{}}catch{return{}}}function z(o,e,r){try{o.setItem("optionsPro",JSON.stringify({...We(o,"optionsPro"),[e]:r}))}catch{}}function Vo(o){try{let e=JSON.parse(o.getItem(go)??"null");return Array.isArray(e)?e:null}catch{return null}}function Fo(o,e){try{o.setItem(go,JSON.stringify(e))}catch{}}var m=class extends Error{codigo;detalhe;constructor(e,r,t){super(r),this.name="ErroSei",this.codigo=e,this.detalhe=t}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function to(o){if(o instanceof m)return o;if(o instanceof DOMException&&o.name==="AbortError")return new m("CANCELADO","Opera\xE7\xE3o cancelada.");let e=o instanceof Error?o.message:String(o);return new m("SEI_REDE",`Falha ao falar com o SEI: ${e}`)}var Ke=/controlador(?:_ajax)?\.php\?acao=[^"'\s<>\\]*?infra_hash=[0-9a-f]{64,192}/g;function q(o){let e=new Set;for(let r of o.replace(/&amp;/g,"&").matchAll(Ke))e.add(r[0]);return[...e]}function y(o){let e=o.indexOf("?");return new URLSearchParams(e>=0?o.slice(e+1):"")}function L(o,e,r={}){let t=Array.isArray(o)?o:q(o);for(let a of t){let n=y(a),i=n.get("acao")??"";if(!(typeof e=="string"?i!==e:!e.test(i))&&Object.entries(r).every(([s,c])=>n.get(s)===c))return a}return null}function Uo(o,e){let r=[...o.doc.querySelectorAll("#infraMenu a[href], #main-menu a[href], .infraMenu a[href]")].map(i=>i.getAttribute("href")??"").join(`
`),t=q(r).filter(i=>y(i).get("acao")===e),n=(t.length?t:q(o.html).filter(i=>y(i).get("acao")===e)).sort((i,s)=>[...y(i).keys()].length-[...y(s).keys()].length)[0];if(!n)throw new m("SEI_ACAO_INDISPONIVEL",`O menu do SEI n\xE3o oferece "${e}" para este usu\xE1rio.`);return n}function Ye(o){let e=new Map;for(let r of o.matchAll(/Nos\[(\d+)\]\s*=\s*new\s+infraArvoreNo\(/g)){let[t]=ro(o,r.index+r[0].length);e.set(Number(r[1]),{indice:Number(r[1]),args:t,props:{}})}for(let r of o.matchAll(/Nos\[(\d+)\]\.(\w+)\s*=\s*(['"])/g)){let t=e.get(Number(r[1]));if(!t)continue;let[a]=mo(o,r.index+r[0].length-1);t.props[r[2]]=a}return[...e.values()].sort((r,t)=>r.indice-t.indice)}function Ze(o){let e=[];for(let r of o.matchAll(/new\s+infraArvoreAcao\(/g)){let[t]=ro(o,r.index+r[0].length);e.push({tipo:A(t[0]),idPai:A(t[2]),href:A(t[3]),titulo:A(t[5]),icone:A(t[6]),extra:t[8]==null?void 0:A(t[8])})}return e}function jo(o,e){let r=o.find(i=>i.tipo==="NIVEL_ACESSO"&&i.idPai===e);if(!r)return{nivel:"publico"};let[t,...a]=r.titulo.split(`
`);return{nivel:/sigilos/i.test(t)||/sigiloso/.test(r.icone)?"sigiloso":"restrito",hipotese:a.join(" ").trim()||void 0}}function Go(o){return[...new Set([...o.matchAll(/<img[^>]*\btitle="([^"]+)"/g)].map(e=>A(e[1])))]}function Bo(o){return[...new Set([...o.matchAll(/onclick=\\?"([A-Za-z_]\w*)\(/g)].map(e=>e[1]))]}var Qe=/\s*\(\d{5,}\)\s*$/;function or(o,e){return o.filter(r=>r.args[0]==="DOCUMENTO").map(r=>{let t=A(r.args[1]),a=A(r.args[5]),n=A(r.args[7]),i=(r.props.src??"").replace(/&amp;/g,"&"),s=e.find(d=>d.tipo==="ASSINATURA"&&d.idPai===t),{nivel:c,hipotese:u}=jo(e,t),l=(/documento_([a-z0-9]+)\.svg/.exec(n)?.[1]??"interno").replace("cancelado","interno");return{id:t,numero:A(r.args[15])||(/\((\d{5,})\)\s*$/.exec(a)?.[1]??""),titulo:a.replace(Qe,""),rotulo:a,icone:n,pasta:r.args[2]&&String(r.args[2]).startsWith("PASTA")?String(r.args[2]):null,externo:/documento_download_anexo/.test(i)||!/documento_interno|documento_cancelado|formulario|email/.test(n),formato:l,nivel:c,hipotese:u,assinado:!!s,assinaturas:s?s.titulo.split(`
`).slice(1).filter(Boolean):[],cancelado:/documento_cancelado/.test(n),unidadeGeradora:e.find(d=>d.tipo==="UNIDADE_GERADORA"&&d.idPai===t)?.extra,link:A(r.args[3]).replace(/&amp;/g,"&"),src:i,acoes:q(r.props.acoes??""),botoes:Go(r.props.acoes??""),funcoes:Bo(r.props.acoes??"")}})}function er(o){let e=o.html,r=Ye(e),t=Ze(e),a=r.find(c=>c.args[0]==="PROCESSO");if(!a)throw new m("SEI_VERSAO_NAO_SUPORTADA","A \xE1rvore do processo n\xE3o tem o n\xF3 do processo.");let n=A(a.args[1]),i=jo(t,n),s=or(r,t);return{idProcedimento:n,protocolo:A(a.args[5])||A(a.args[15]),tipo:A(a.args[6]),nivel:i.nivel,hipotese:i.hipotese,marcadores:t.filter(c=>c.tipo==="MARCADOR"&&c.idPai===n).map(c=>c.titulo.replace(/^Marcador\n/,"").replace(/\n/g," \u2014 ")),documentos:s,acoesProcesso:q(a.props.acoes??""),botoesProcesso:Go(a.props.acoes??""),funcoesProcesso:Bo(a.props.acoes??""),linkProcesso:A(a.args[3]).replace(/&amp;/g,"&"),sinais:t.filter(c=>c.idPai===n),links:q(e),pagina:o}}async function Xo(o,e,r){let t=await o.obter(e,r);if(!/acao=procedimento_visualizar/.test(t.url)){let a=t.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!a)throw new m("SEI_NAO_ENCONTRADO","N\xE3o foi poss\xEDvel abrir a \xE1rvore do processo.");t=await o.obter(a,r)}if(/infraArvoreNo\("PASTA"/.test(t.html)){let a=L(t.html,"procedimento_visualizar")&&q(t.html).find(n=>/abrir_pastas=1/.test(n));a&&(t=await o.obter(a,r))}return er(t)}function P(o,e,r){if(r){let t=o.documentos.find(a=>a.id===r);return t?L(t.acoes,e):null}return L(o.acoesProcesso,e)??L(o.links,e,{id_procedimento:o.idProcedimento})}function bo(o){return P(o,"acompanhamento_gerenciar")??P(o,"acompanhamento_cadastrar")}var Yo="\xA5",vo="\xB1";function Jo(o){return o.map(e=>`${e.id}${vo}${e.texto}`).join(Yo)}function rr(o){return o?o.split(Yo).map(e=>{let[r,...t]=e.split(vo);return{id:r,texto:t.join(vo)}}):[]}function Wo(o){let e=[];for(let r of o.matchAll(/new\s+infraLupaSelect\(\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g))e.push([r[1],r[2]]);return e}var S=class o{constructor(e,r,t){this.http=e;this.pagina=r;this.elemento=t,this.id=t.id,this.action=(t.getAttribute("action")??"").replace(/&amp;/g,"&"),this.campos=tr(t),this.sincronizarLupas()}id;action;campos;elemento;static async abrir(e,r,t,a){let n=await e.obter(r,a);return o.de(n,t,e)}static de(e,r,t=null){let a=e.doc.querySelector(r);if(!a)throw new m("SEI_VERSAO_NAO_SUPORTADA",`A tela do SEI n\xE3o tem o formul\xE1rio esperado (${r}).`,w(e.doc.querySelector("title")));return new o(t,e,a)}pares(){return this.campos.map(e=>[e.nome,e.valor])}valor(e){return this.campos.find(r=>r.nome===e)?.valor}tem(e){return this.elemento.querySelector(`[name="${e}"]`)!==null||this.campos.some(r=>r.nome===e)}opcoes(e){let r=this.elemento.querySelector(`select[name="${e}"], select#${Ko(e)}`);return r?[...r.querySelectorAll("option")].map(t=>({valor:t.getAttribute("value")??w(t),texto:w(t),selecionada:t.hasAttribute("selected")})):[]}definir(e){for(let[r,t]of Object.entries(e)){if(t===void 0)continue;if(t===null){this.campos=this.campos.filter(n=>n.nome!==r);continue}let a=this.campos.find(n=>n.nome===r);a?a.valor=t:this.campos.push({nome:r,valor:t})}return this}escolher(e,r){let t=this.opcoes(e),a=O(r),n=t.find(i=>i.valor===r)??t.find(i=>O(i.texto)===a)??xo(t.filter(i=>O(i.texto).includes(a)));if(!n)throw new m("ARGUMENTO_INVALIDO",`"${r}" n\xE3o \xE9 uma op\xE7\xE3o de ${e}.`,t.slice(0,40).map(i=>i.texto).join(" | "));return this.definir({[e]:n.valor}),n}linhas(e){return[...this.elemento.querySelectorAll(`${e} tr`)].filter(r=>r.querySelector("input[type=checkbox]"))}itensLupa(e){let r=this.hiddenDaLupa(e);return r?rr(this.valor(r)??""):[]}definirLupa(e,r){let t=this.hiddenDaLupa(e);if(!t)throw new m("SEI_VERSAO_NAO_SUPORTADA",`A lupa ${e} n\xE3o existe nesta tela.`);return this.definir({[t]:Jo(r)}),this.campos=this.campos.filter(a=>a.nome!==e&&a.nome!==`${e}[]`),this}async enviar(e={}){if(!this.http)throw new m("SEI_RESPOSTA_INESPERADA","Formul\xE1rio sem transporte HTTP.");if(!this.action)throw new m("SEI_VERSAO_NAO_SUPORTADA",`O formul\xE1rio ${this.id} n\xE3o tem action.`);let r=this.pares();e.botao&&r.push(this.botaoDeEnvio(e.botao));let t=await this.http.enviar(this.action,r,e);if(e.sucesso&&!e.sucesso(t))throw new m("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o confirmou ${e.operacao??"a opera\xE7\xE3o"}.`,`${w(t.doc.querySelector("title"))} \u2014 ${t.url.replace(/infra_hash=\w+/,"infra_hash=\u2026")}`);return t}botaoDeEnvio(e){let r=this.elemento.querySelector(`[name="${e}"]`)??xo([...this.elemento.querySelectorAll('button[type="submit"][name^="sbm"], input[type="submit"][name^="sbm"]')]);return r?[r.getAttribute("name")??e,r.getAttribute("value")??w(r)??e]:[e,e]}hiddenDaLupa(e){let r=Wo(this.pagina.html).find(([t])=>t===e);return r?r[1]:null}sincronizarLupas(){for(let[e,r]of Wo(this.pagina.html)){let t=this.elemento.querySelector(`select#${Ko(e)}`);if(!t)continue;let a=[...t.querySelectorAll("option")].map(n=>({id:n.getAttribute("value")??"",texto:w(n)}));(this.valor(r)??"")||this.definir({[r]:Jo(a)}),this.campos=this.campos.filter(n=>n.nome!==e&&n.nome!==`${e}[]`)}}};function tr(o){let e=[];for(let r of o.querySelectorAll("input, select, textarea")){let t=r.getAttribute("name");if(!t||r.hasAttribute("disabled"))continue;let a=r.tagName.toLowerCase();if(a==="input"){let n=(r.getAttribute("type")??"text").toLowerCase();if(["submit","button","image","reset","file"].includes(n)||(n==="checkbox"||n==="radio")&&!r.hasAttribute("checked"))continue;e.push({nome:t,valor:r.getAttribute("value")??(n==="checkbox"||n==="radio"?"on":"")})}else if(a==="textarea")e.push({nome:t,valor:r.textContent??""});else{let n=[...r.querySelectorAll("option")],i=n.filter(u=>u.hasAttribute("selected")),s=r.hasAttribute("multiple"),c=i.length?i:!s&&n.length?[n[0]]:[];for(let u of c)e.push({nome:t,valor:u.getAttribute("value")??w(u)})}}return e}function O(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function Ao(o,e,r){let t=O(e),a=o.find(n=>n.id===e)??o.find(n=>O(n.texto)===t)??xo(o.filter(n=>O(n.texto).includes(t)));if(!a)throw new m("ARGUMENTO_INVALIDO",`${r} "${e}" n\xE3o encontrado(a) ou amb\xEDguo(a).`,o.slice(0,40).map(n=>n.texto).join(" | "));return a}function xo(o){return o.length===1?o[0]:void 0}function Ko(o){return o.replace(/([^\w-])/g,"\\$1")}var ar={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function ao(o,e="texto"){let r="";for(let t of o){let a=t.codePointAt(0);if(a<=255){r+=t;continue}let n=ar[t];if(e==="html"){r+=n===""?"":`&#${a};`;continue}if(n!==void 0){r+=n;continue}let i=t.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");r+=[...i].every(s=>s.codePointAt(0)<=255)?i:""}return r}var nr=/[A-Za-z0-9\-_.*]/;function Zo(o){let e="";for(let r of o)r===" "?e+="+":nr.test(r)?e+=r:e+="%"+r.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return e}function Qo(o,e={}){return o.map(([r,t])=>{let a=e[r]??"texto";return`${Zo(ao(r))}=${Zo(ao(t??"",a))}`}).join("&")}function oe(o){let e=r=>encodeURIComponent(ao(r)).replace(/%20/g,"+");return o.map(([r,t])=>`${e(r)}=${e(t??"")}`).join("&")}var ee="application/x-www-form-urlencoded";function Eo(o){let e=o instanceof Uint8Array?o:new Uint8Array(o),r=[],t=16384;for(let a=0;a<e.length;a+=t){let n=e.subarray(a,a+t),i=new Array(n.length);for(let s=0;s<n.length;s+=1)i[s]=_o[n[s]]??n[s];r.push(String.fromCharCode(...i))}return r.join("")}var re="application/x-www-form-urlencoded; charset=ISO-8859-1";function te(o,e,r){let t=null;return{url:o,status:e,html:r,get doc(){return t??=eo(r)}}}function ae(o,e={}){if(/\/login\.php/i.test(o.url)||/[?&]acao=(?:infra_)?sair\b/.test(o.url))throw new m("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(o.status>=500)throw new m("SEI_EXCECAO",`O SEI respondeu com erro ${o.status}.`);if(o.html.includes('id="divInfraExcecao"')){let r=o.doc.querySelector("#divInfraExcecao");if(r){let t=w(r);throw new m("SEI_EXCECAO",t||"O SEI exibiu uma p\xE1gina de erro.",t)}}if(!e.aceitarValidacao&&o.html.includes("txaInfraValidacao")){let r=o.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(r)throw new m("SEI_VALIDACAO",r,r)}return o}function ne(o,e={}){let r=new URL(".",o),t=e.fetch??((...f)=>fetch(...f)),a=Math.max(1,e.concorrencia??3),n=0,i=[];async function s(f){n>=a&&await new Promise(b=>i.push(b)),n+=1;try{return await f()}finally{n-=1,i.shift()?.()}}let c=f=>new URL(f.replace(/&amp;/g,"&"),r).href;async function u(f,b,h){return s(async()=>{try{let x=await t(c(f),{credentials:"same-origin",redirect:"follow",...b,signal:h.sinal}),D=Eo(await x.arrayBuffer());return ae(te(x.url||c(f),x.status,D),h)}catch(x){throw to(x)}})}async function l(f,b={}){return s(async()=>{try{let h=await t(c(f),{credentials:"same-origin",redirect:"follow",signal:b.sinal}),x=new Uint8Array(await h.arrayBuffer()),D=(h.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();D==="text/html"&&ae(te(h.url||c(f),h.status,Eo(x)),b);let N=h.headers?.get("content-disposition")??"",E=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(N)?.[1]??/filename="?([^";]+)"?/i.exec(N)?.[1]??"");return{bytes:x,tipo:D,nome:E}}catch(h){throw to(h)}})}let d=9e5;function g(f,b,h,x){return new Promise((D,N)=>{let E=new XMLHttpRequest;E.open("POST",f,!0),E.withCredentials=!0,E.timeout=d;let Q=()=>E.abort();x.sinal?.addEventListener("abort",Q,{once:!0});let I=()=>x.sinal?.removeEventListener("abort",Q);E.upload.addEventListener("progress",R=>{R.lengthComputable&&x.aoProgredir?.(R.loaded,R.total)}),E.addEventListener("load",()=>{I(),/login\.php/.test(E.responseURL??"")?N(new m("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI acabou durante o envio do arquivo.")):E.status>=200&&E.status<300?D(E.responseText):N(new m("SEI_REDE",`O SEI respondeu ao upload com o c\xF3digo ${E.status}.`))}),E.addEventListener("error",()=>{I(),N(new m("SEI_REDE","N\xE3o foi poss\xEDvel enviar o arquivo ao SEI."))}),E.addEventListener("timeout",()=>{I(),N(new m("SEI_REDE","O envio do arquivo demorou demais e foi interrompido."))}),E.addEventListener("abort",()=>{I(),N(new m("CANCELADO","Envio cancelado."))});let $=new FormData;$.append("filArquivo",b,h),E.send($)})}async function v(f,b,h,x={}){if(x.sinal?.aborted)throw new m("CANCELADO","Envio cancelado.");try{return await(e.enviarArquivo??g)(c(f),b,h,x)}catch(D){throw to(D)}}return{base:r,absoluta:c,baixar:l,enviarArquivo:v,obter:(f,b={})=>u(f,{method:"GET"},b),enviar:(f,b,h={})=>u(f,h.utf8?{method:"POST",headers:{"Content-Type":ee},body:oe(b)}:{method:"POST",headers:{"Content-Type":re},body:Qo(b,h.modos)},h)}}function ir(o){let e=/Sistema Eletr(?:\u00F4|&ocirc;|\\u00F4)nico de Informa[^"]*?Vers(?:\u00E3|&atilde;)o\s*([\d.]+)/i.exec(o);return e?e[1]:/\.(?:js|svg|css)\?(\d+\.\d+\.\d+)-/.exec(o)?.[1]??""}function sr(o){let e=o.doc.querySelector("#lnkInfraUnidade")?.getAttribute("onclick")??"",r=/infra_unidade_atual=(\d+)/.exec(e)?.[1];if(r)return r;let t=/[?&]infra_unidade_atual=(\d+)/.exec(o.url)?.[1];return t||(o.doc.querySelector("#selInfraUnidades option[selected]")?.getAttribute("value")??"")}function cr(o){let e=o.doc,r=e.querySelector("#lnkInfraUnidade"),t=e.querySelector("#lnkUsuarioSistema")?.getAttribute("title")??"",[,a="",n="",i=""]=/^(.*?)\s*\(([^/)]+)(?:\/([^)]+))?/.exec(t)??[],s=ir(o.html);return{host:new URL(o.url).host,versao:s,maior:Number(s.split(".")[0])||0,unidade:{id:sr(o),sigla:w(r)||w(e.querySelector("#selInfraUnidades option[selected]")),nome:r?.getAttribute("title")??""},usuario:{nome:a.trim(),login:n.trim(),orgao:i.trim()}}}var lr=3e4,F=class{constructor(e,r=null,t){this.paginaViva=r;this.http=ne(e,t)}http;paginaBase=null;arvores=new Map;localizados=new Map;base(){let e=this.paginaViva?.();if(e&&e.html.includes("frmProtocoloPesquisaRapida"))return e;if(this.paginaBase)return this.paginaBase;if(e)return e;throw new m("SEI_NAO_ENCONTRADO","Abra uma tela do SEI (por exemplo, Controle de Processos) nesta aba.")}contexto(){return cr(this.base())}linkMenu(e){return Uo(this.base(),e)}async renovarBase(e){return this.paginaBase=await this.http.obter(this.linkMenu("procedimento_controlar"),e),this.arvores.clear(),this.localizados.clear(),this.paginaBase}async localizar(e,r){let t=e.trim();if(!t)throw new m("ARGUMENTO_INVALIDO","Informe o n\xFAmero do processo ou o n\xBA SEI do documento.");let a=this.localizados.get(t);if(a)return a;let n=S.de(this.base(),"#frmProtocoloPesquisaRapida",this.http);n.definir({txtPesquisaRapida:t});let i=await n.enviar(r);return this.guardarLocalizado(t,i)}async localizarPorLink(e,r,t){let a=e.trim(),n=this.localizados.get(a);if(n)return n;let i=y(r);if(i.get("acao")!=="procedimento_trabalhar"||!/^[0-9a-f]{64,192}$/.test(i.get("infra_hash")??""))return this.localizar(a,t);let s=await this.http.obter(r,t);return this.guardarLocalizado(a,s)}guardarLocalizado(e,r){let t=y(r.url);if(t.get("acao")!=="procedimento_trabalhar")throw new m("SEI_NAO_ENCONTRADO",`Nada encontrado no SEI para "${e}", ou voc\xEA n\xE3o tem acesso a ele.`);let a=r.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!a)throw new m("SEI_VERSAO_NAO_SUPORTADA","A tela do processo n\xE3o trouxe a \xE1rvore.");let i=y(_(a)).get("id_procedimento")??"",s=t.get("id_protocolo")??"",c={idProcedimento:i,idDocumento:s&&s!==i?s:void 0,linkArvore:_(a),linkProcesso:r.url};return this.localizados.set(e,c),c}async arvore(e,r={}){let t=await this.localizar(e,r),a=this.arvores.get(t.idProcedimento);if(a&&!r.forcar&&Date.now()-a.quando<lr)return a.arvore;let n=await Xo(this.http,t.linkArvore,r);return this.arvores.set(t.idProcedimento,{quando:Date.now(),arvore:n}),n}invalidar(e){e?this.arvores.delete(e):this.arvores.clear()}esquecer(e){this.localizados.delete(e.trim())}async ajax(e,r,t){let a=await this.http.enviar(e,r,{...t,aceitarValidacao:!0}),n=[];for(let i of a.html.matchAll(/<option[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>/g))n.push({id:_(i[1]),texto:_(i[2]).trim()});for(let i of a.html.matchAll(/<item\s+([^>]*)>/g)){let s=eo(`<i ${i[1]}></i>`).querySelector("i");n.push({id:s?.getAttribute("id")??"",texto:s?.getAttribute("descricao")??s?.getAttribute("complemento")??""})}return n.filter(i=>i.id&&i.id!=="null")}};function W(o,e=o.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:e,status:200,get html(){return o.documentElement.outerHTML},doc:o}}function p(o,e={},...r){let t=document.createElement(o);for(let[a,n]of Object.entries(e))n===void 0||n===!1||(typeof n=="function"?t.addEventListener(a.replace(/^on/,""),n):n===!0?t.setAttribute(a,""):a==="class"?t.className=n:a==="value"&&o==="textarea"?t.value=n:t.setAttribute(a,n));for(let a of r)a!=null&&a!==!1&&t.append(a);return t}var k={fill:"currentColor",stroke:"none"},ie="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",se={estrela:[["path",{d:ie}]],estrelaCheia:[["path",{d:ie,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...k}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...k}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...k}],["circle",{cx:"12",cy:"12",r:"1.4",...k}],["circle",{cx:"19",cy:"12",r:"1.4",...k}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...k}],["circle",{cx:"15",cy:"6",r:"1.3",...k}],["circle",{cx:"9",cy:"12",r:"1.3",...k}],["circle",{cx:"15",cy:"12",r:"1.3",...k}],["circle",{cx:"9",cy:"18",r:"1.3",...k}],["circle",{cx:"15",cy:"18",r:"1.3",...k}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},_t=Object.keys(se);function M(o,e=18,r=document){let t="http://www.w3.org/2000/svg",a=r.createElementNS(t,"svg"),n={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,s]of Object.entries(n))a.setAttribute(i,s);for(let[i,s]of se[o]){let c=r.createElementNS(t,i);for(let[u,l]of Object.entries(s))c.setAttribute(u,l);a.append(c)}return a}function ur(o){return o===void 0?[]:"rotulo"in o?[o]:[...o]}function ce(o){let e=[...o.querySelectorAll("dialog[open]")],r=!0;return e.filter(n=>{try{return n.matches(":modal")}catch{return r=!1,!1}}).at(-1)??(r?void 0:e.at(-1))??o.body??o.documentElement}function no(o,e,r,t,a){let n=o.body??o.documentElement;for(let d of[n,...o.querySelectorAll("dialog")])for(let g of[...d.children])g.classList.contains("spro-aviso")&&g.remove();let i=p("div",{class:"spro-aviso",role:"status"},M("check",16),p("span",{},e),...ur(r).map(d=>p("button",{type:"button",onclick:()=>{i.remove(),d.fazer()}},d.rotulo)));i.setAttribute("popover","manual");let s=()=>{try{i.showPopover?.()}catch{}},c=Date.now()+t,u=()=>{let d=ce(o);d.append(i),s(),d.localName==="dialog"&&d.addEventListener("close",()=>{if(!(!l||!d.contains(i))){if(a&&ce(o).localName!=="dialog"&&a(e,r,Math.max(0,c-Date.now()))){l=!1,i.remove();return}u()}},{once:!0})},l=!0;return u(),setTimeout(()=>{l=!1,i.remove()},t),i}function C(o,e,r){let t=(e??"").trim(),a=(r??"").trim();return r===void 0||t===a?[]:[{campo:o,antes:t,depois:a}]}var K={publico:"0",restrito:"1"},io={0:"P\xFAblico",1:"Restrito",2:"Sigiloso"};function So(o){let e=/<label\b[^>]*\bid=["']lblHipoteseLegal["'][^>]*>/i.exec(o.pagina.html)?.[0];return e?/\bclass=["'][^"']*\binfraLabelObrigatorio\b/i.test(e):!0}async function Y(o,e,r,t){let a=/controlador_ajax\.php\?acao_ajax=hipotese_legal_select[^'"]*/.exec(e.pagina.html)?.[0];return a?o.ajax(_(a),[["primeiroItemValor","null"],["primeiroItemDescricao"," "],["valorItemSelecionado",""],["staNivelAcesso",r]],{sinal:t}):e.opcoes("selHipoteseLegal").filter(n=>n.valor!=="null").map(n=>({id:n.valor,texto:n.texto}))}async function pr(o,e,r){let t=await o.arvore(e,{sinal:r});if(t.nivel==="sigiloso")throw new m("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");return t}function dr(o,e,r,t){let a=t?t(o):P(o,e);if(!a)throw new m("SEI_ACAO_INDISPONIVEL",`"${r}" n\xE3o est\xE1 dispon\xEDvel no processo ${o.protocolo} (processo fechado na unidade ou sem permiss\xE3o).`);return a}var mr=o=>e=>y(e.url).get("acao")!==o;async function fr(o,e,r,t){let a=await o.http.obter(dr(e,r.acao,r.nomeAcao,r.resolverLink),{sinal:t,aceitarValidacao:!0});if(a.doc.querySelector(r.form))return S.de(a,r.form,o.http);let n=(r.formularios??[]).map(i=>L(a.html,i)).find(Boolean);if(!n)throw new m("SEI_VERSAO_NAO_SUPORTADA",`A tela "${r.nomeAcao}" n\xE3o tem o formul\xE1rio esperado.`);return S.abrir(o.http,n,r.form,{sinal:t,aceitarValidacao:!0})}async function gr(o,e,r,t){let a=await pr(o,e,t.sinal),n=await fr(o,a,r,t.sinal),i=r.preparar(n),s={alvo:a.protocolo,mudancas:i,aplicado:!1,resumo:""};return i.length?t.aplicar?(await n.enviar({sinal:t.sinal,botao:r.botao,operacao:`${r.nomeAcao} em ${a.protocolo}`,sucesso:r.sucesso??mr(r.acao)}),o.invalidar(a.idProcedimento),{...s,aplicado:!0,resumo:r.resumo(a.protocolo).replace(/^Vai /,"")}):{...s,resumo:r.resumo(a.protocolo)}:{...s,resumo:"Nada a alterar: j\xE1 est\xE1 assim."}}function le(o,e,r,t){return gr(o,e,{acao:"procedimento_atualizar_andamento",nomeAcao:"Atualizar Andamento",form:"#frmAtividadeListar",botao:"sbmSalvar",preparar:a=>{if(!r.trim())throw new m("ARGUMENTO_INVALIDO","Informe o texto do andamento.");return a.definir({txaDescricao:r.slice(0,4e3)}),[{campo:"Andamento",antes:"",depois:r}]},resumo:a=>`Andamento registrado em ${a}.`},t)}function wo(o,e){let r=e==="assunto"?"arrAssuntosNegados":"arrInteressadosNegados",t=e==="assunto"?"id_assunto":"id_contato",a=new RegExp(`${r}\\[\\d+\\]\\s*=\\s*\\{\\s*${t}\\s*:\\s*['"]([^'"]*)['"]\\s*,\\s*sigla_unidade\\s*:\\s*['"]([^'"]*)['"]`,"g"),n=new Map;for(let i of o.matchAll(a))n.set(i[1],i[2]);return n}async function hr(o,e,r){let t=P(e,"documento_escolher_tipo");if(!t)throw new m("SEI_ACAO_INDISPONIVEL",`N\xE3o \xE9 poss\xEDvel incluir documento no processo ${e.protocolo} (fechado na unidade?).`);let a=await S.abrir(o.http,t,"#frmDocumentoEscolherTipo",{sinal:r});if(a.tem("hdnFiltroSerie")&&a.valor("hdnFiltroSerie")!=="T"){let n=await a.definir({hdnFiltroSerie:"T"}).enviar({sinal:r});a=S.de(n,"#frmDocumentoEscolherTipo",o.http)}return a}function br(o){let e=new Map;for(let r of o.doc.querySelectorAll("[onclick*='escolher(']")){let t=/escolher\((-?\d+)\)/.exec(r.getAttribute("onclick")??"")?.[1];t&&!e.has(t)&&e.set(t,w(r))}for(let r of o.doc.querySelectorAll("a[href*='id_serie=']")){let t=y(r.getAttribute("href")??"").get("id_serie");t&&!e.has(t)&&e.set(t,w(r))}return[...e].filter(([,r])=>r).map(([r,t])=>({id:r,nome:t}))}async function ue(o,e,r){let t=await o.arvore(e,{sinal:r});return br((await hr(o,t,r)).pagina)}async function vr(o,e,r,t){let a=d=>o.ajax(e,[["palavras_pesquisa",d],["id_orgao",""],["unidade_atual","0"]],{sinal:t}),n=await a(r);if(!n.length){let d=[...new Set(r.split(/[^\p{L}\p{N}]+/u).filter(g=>g.length>=2))].sort((g,v)=>v.length-g.length);for(let g of d)if(n=await a(g),n.length)break}let i=O(r),s=d=>O(d.split(" - ")[0]),c=n.filter(d=>s(d.texto)===i||O(d.texto)===i),u=n.length===1&&/\s/.test(r.trim())&&O(n[0].texto).includes(i)?n[0]:null,l=c.length===1?c[0]:u;if(!l)throw new m("ARGUMENTO_INVALIDO",n.length?`A unidade "${r}" \xE9 amb\xEDgua. Indique a sigla exata.`:`Nenhuma unidade encontrada para "${r}".`,n.slice(0,20).map(d=>d.texto).join(" | "));return{id:l.id,texto:l.texto}}function xr(o){return/controlador_ajax\.php\?acao_ajax=unidade_auto_completar_envio_processo[^'"]*/.exec(o)?.[0]}async function pe(o,e,r,t){if(!r.unidades?.length&&!r.destinos?.length)throw new m("ARGUMENTO_INVALIDO","Informe ao menos uma unidade de destino.");let a=await o.arvore(e,{sinal:t.sinal,forcar:!0});if(a.nivel==="sigiloso")throw new m("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let n=P(a,"procedimento_enviar");if(!n)throw new m("SEI_ACAO_INDISPONIVEL",`O processo ${a.protocolo} n\xE3o pode ser enviado pela sua unidade (fechado ou sem permiss\xE3o).`);let i=await S.abrir(o.http,n,"#frmAtividadeListar",{sinal:t.sinal}),s=[];if(r.destinos?.length)s.push(...r.destinos);else{let l=xr(i.pagina.html);if(!l)throw new m("SEI_VERSAO_NAO_SUPORTADA","A tela de envio n\xE3o tem a busca de unidades esperada.");for(let d of r.unidades)s.push(await vr(o,_(l),d,t.sinal))}let c=[{campo:"Enviar para",antes:"",depois:s.map(l=>l.texto).join("; ")}];r.manterAberto&&c.push({campo:"Manter aberto na unidade",antes:"",depois:"sim"}),r.removerAnotacao&&c.push({campo:"Remover anota\xE7\xE3o",antes:"",depois:"sim"}),r.enviarEmail&&c.push({campo:"E-mail de notifica\xE7\xE3o",antes:"",depois:"sim"}),r.retornoEm&&c.push({campo:"Retorno programado",antes:"",depois:r.retornoEm});let u={alvo:a.protocolo,mudancas:c,aplicado:!1,resumo:`Vai enviar ${a.protocolo}.`};if(!t.aplicar)return u;if(i.definirLupa("selUnidades",s),i.definir({selOrgao:i.valor("selOrgao")??"",chkSinManterAberto:r.manterAberto?"on":null,chkSinRemoverAnotacoes:r.removerAnotacao?"on":null,chkSinEnviarEmailNotificacao:r.enviarEmail?"on":null}),r.retornoEm){let l=/^\d{2}\/\d{2}\/\d{4}$/.test(r.retornoEm);i.definir(l?{rdoPrazoRetornoProgramado:"1",txtPrazoRetornoProgramado:r.retornoEm}:{rdoPrazoRetornoProgramado:"2",txtDiasRetornoProgramado:r.retornoEm.replace(/\D/g,"")})}return await i.enviar({sinal:t.sinal,botao:"sbmEnviar",operacao:`o envio de ${a.protocolo}`,sucesso:l=>y(l.url).get("acao")!=="procedimento_enviar"}),o.invalidar(a.idProcedimento),{...u,aplicado:!0,resumo:`Processo ${a.protocolo} enviado para ${s.map(l=>l.texto.split(" - ")[0]).join(", ")}.`}}var Ar=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function so(o={}){return({titulo:e,conteudo:r,icone:t,largura:a,aoFechar:n})=>{let i=p("dialog",{class:"spro-dialogo","aria-label":e});a&&(i.style.width=`min(${a}px, calc(100vw - 24px))`);let s=()=>{i.open&&i.close()};return i.append(p("header",{},t?p("span",{class:"spro-dialogo-icone","aria-hidden":"true"},M(t,18)):null,p("h2",{},e),p("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:s},M("fechar",16))),p("div",{class:"spro-dialogo-corpo"},r)),i.addEventListener("close",()=>{i.remove(),o.aoFechar?.(),n?.()}),document.body.append(i),o.aoAbrir?.(),i.showModal(),i.querySelector(Ar)?.focus({preventScroll:!0}),{fechar:s}}}function de(o,e){let r=o.valor(e);return o.opcoes(e).find(t=>t.valor===r&&r!=="null")?.texto??""}async function Er(o,e,r){let t=P(e,"procedimento_alterar"),a=t??P(e,"procedimento_consultar");if(!a)throw new m("SEI_ACAO_INDISPONIVEL",`O SEI n\xE3o oferece a consulta do processo ${e.protocolo} para voc\xEA.`);return{form:await S.abrir(o,a,"#frmProcedimentoCadastro",r),editavel:!!t}}function co(o){return o.map(e=>e.texto).filter(Boolean)}function me(o,e,r,t){let a=new Set(e.map(n=>n.id));for(let n of o){let i=r.get(n.id);if(i!==void 0&&!a.has(n.id))throw new m("ARGUMENTO_INVALIDO",`${t} "${n.texto}" n\xE3o pode ser removido porque foi adicionado pela unidade ${i}.`)}}async function fe(o,e,r,t){let a=await o.arvore(e,{sinal:t.sinal});if(a.nivel==="sigiloso")throw new m("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let{form:n,editavel:i}=await Er(o.http,a,{sinal:t.sinal});if(!i)throw new m("SEI_ACAO_INDISPONIVEL",`O processo ${a.protocolo} n\xE3o est\xE1 aberto na sua unidade.`);let s=[];if(r.especificacao!==void 0&&(s.push(...C("Especifica\xE7\xE3o",n.valor("txtDescricao"),r.especificacao)),n.definir({txtDescricao:r.especificacao.slice(0,100)})),r.tipo!==void 0){let l=de(n,"selTipoProcedimento"),d=n.escolher("selTipoProcedimento",r.tipo);n.definir({hdnIdTipoProcedimento:d.valor}),s.push(...C("Tipo",l,d.texto))}if(r.nivel!==void 0){let l=io[n.valor("rdoNivelAcesso")??""]??"";n.definir({rdoNivelAcesso:K[r.nivel]}),s.push(...C("N\xEDvel de acesso",l,io[K[r.nivel]])),r.nivel==="publico"&&n.definir({selHipoteseLegal:"null"})}if(r.hipotese!==void 0){let l=de(n,"selHipoteseLegal"),d=n.valor("rdoNivelAcesso")||K.restrito,g=Ao(await Y(o,n,d,t.sinal),r.hipotese,"Hip\xF3tese legal");n.definir({selHipoteseLegal:g.id}),s.push(...C("Hip\xF3tese legal",l,g.texto))}if(n.valor("rdoNivelAcesso")==="1"&&(n.valor("selHipoteseLegal")??"null")==="null"&&So(n))throw new m("ARGUMENTO_INVALIDO","Processo restrito exige hip\xF3tese legal. Informe a hip\xF3tese.");let c=r.observacoes??r.observacoesDe?.(n.valor("txaObservacoes")??"");if(c!==void 0&&(s.push(...C("Observa\xE7\xF5es da unidade",n.valor("txaObservacoes"),c)),n.definir({txaObservacoes:c})),r.interessados!==void 0){let l=n.itensLupa("selInteressadosProcedimento");me(l,r.interessados,wo(n.pagina.html,"interessado"),"Interessado"),s.push(...C("Interessados",co(l).join("; "),co(r.interessados).join("; "))),n.definirLupa("selInteressadosProcedimento",r.interessados)}if(r.assuntos!==void 0){if(!r.assuntos.length)throw new m("ARGUMENTO_INVALIDO","Informe os assuntos: o processo precisa ter ao menos um.");let l=n.itensLupa("selAssuntos");me(l,r.assuntos,wo(n.pagina.html,"assunto"),"Assunto"),s.push(...C("Assuntos",co(l).join("; "),co(r.assuntos).join("; "))),n.definirLupa("selAssuntos",r.assuntos)}let u={alvo:a.protocolo,mudancas:s,aplicado:!1,resumo:""};return s.length?t.aplicar?(n.definir({hdnFlagProcedimentoCadastro:"2"}),await n.enviar({sinal:t.sinal,operacao:`a altera\xE7\xE3o do processo ${a.protocolo}`,sucesso:l=>y(l.url).get("acao")!=="procedimento_alterar"}),o.invalidar(a.idProcedimento),{...u,aplicado:!0,resumo:`Processo ${a.protocolo} alterado.`}):{...u,resumo:`${s.length} campo(s) a alterar.`}:{...u,resumo:"Nada a alterar: os valores j\xE1 s\xE3o esses."}}async function ge(o,e,r){let t=await o.arvore(e,{sinal:r.sinal,forcar:!0});if(t.nivel==="sigiloso")throw new m("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let a={alvo:t.protocolo,mudancas:[],aplicado:!1,resumo:""};if(P(t,"procedimento_concluir"))return{...a,resumo:`O processo ${t.protocolo} j\xE1 est\xE1 aberto na unidade.`};let n=await o.http.obter(t.linkProcesso,{sinal:r.sinal}),i=L(n.html,"procedimento_reabrir");if(!i)throw new m("SEI_ACAO_INDISPONIVEL",`O SEI n\xE3o oferece reabrir ${t.protocolo} para a sua unidade.`);if(a.mudancas=[{campo:"Situa\xE7\xE3o na unidade",antes:"conclu\xEDdo",depois:"aberto"}],!r.aplicar)return{...a,resumo:`Vai reabrir ${t.protocolo}.`};await o.http.obter(i,{sinal:r.sinal}),o.invalidar(t.idProcedimento);let s=await o.arvore(e,{sinal:r.sinal,forcar:!0});if(!P(s,"procedimento_concluir"))throw new m("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o reabriu ${t.protocolo}.`);return{...a,aplicado:!0,resumo:`Processo ${t.protocolo} reaberto na unidade.`}}var he={tipos_processo:{acao:"procedimento_alterar",form:"#frmProcedimentoCadastro",campo:"selTipoProcedimento"},hipoteses_legais:{acao:"procedimento_alterar",form:"#frmProcedimentoCadastro",campo:"selHipoteseLegal"},usuarios:{acao:"procedimento_atribuicao_cadastrar",form:"#frmAtividadeAtribuir",campo:"selAtribuicao"},marcadores:{acao:"andamento_marcador_gerenciar",form:"#frmAndamentoMarcadorCadastro",campo:"selMarcador"},grupos_acompanhamento:{acao:"acompanhamento_gerenciar",form:"#frmAcompanhamentoCadastro",campo:"selGrupoAcompanhamento"}};async function be(o,e,r,t={}){let a;if(e==="tipos_documento")a=(await ue(o,r,t.sinal)).map(i=>({id:i.id,nome:i.nome}));else{let i=he[e];if(!i)throw new m("ARGUMENTO_INVALIDO",`Lista desconhecida: ${e}.`,Object.keys(he).concat("tipos_documento").join(" | "));let s=await o.arvore(r,{sinal:t.sinal}),c=e==="grupos_acompanhamento"?bo(s):P(s,i.acao);if(!c)throw new m("SEI_ACAO_INDISPONIVEL",`Para listar ${e} use um processo aberto na sua unidade.`);if(e==="marcadores"&&(c=L((await o.http.obter(c,{sinal:t.sinal,aceitarValidacao:!0})).html,"andamento_marcador_cadastrar"),!c))throw new m("SEI_VERSAO_NAO_SUPORTADA","Tela de marcadores n\xE3o reconhecida.");let u=await S.abrir(o.http,c,i.form,{sinal:t.sinal,aceitarValidacao:!0});a=e==="hipoteses_legais"?(await Y(o,u,"1",t.sinal)).map(l=>({id:l.id,nome:l.texto})):u.opcoes(i.campo).filter(l=>l.valor&&l.valor!=="null"&&l.texto).map(l=>({id:l.valor,nome:l.texto}))}let n=t.filtro?O(t.filtro):"";return n?a.filter(i=>O(i.nome).includes(n)):a}async function U(o,e,r){if(!(!r||typeof o.localizarPorLink!="function"))try{await o.localizarPorLink(e,r)}catch{}}function ve(o){let e=o.trim();return/^(https?:\/\/|controlador\.php\?|\/sei\/controlador\.php\?)/i.test(e)?e:"#"}function xe(o){let e=o.processos.filter(c=>!c.sigiloso),r=p("select",{class:"spro-tipo-select","aria-label":"Tipo de processo"},p("option",{value:""},"Carregando lista\u2026")),t=new Map,a=p("ul",{class:"spro-tipo-lista"},...e.map(c=>{let u=p("span",{});return t.set(c.id,u),p("li",{},`${c.numero} `,u)})),n=p("p",{class:"spro-reab-aviso",hidden:!0}),i=p("button",{type:"button",class:"spro-botao primario",disabled:!0},M("lapis",16),"Alterar"),s=p("div",{},p("p",{},e.length===1?"O tipo do processo marcado ser\xE1 alterado.":`O tipo dos ${e.length} processos marcados ser\xE1 alterado.`),r,a,n,p("div",{class:"spro-dialogo-rodape"},i));(o.abrirModal??so())({titulo:"Alterar informa\xE7\xF5es do processo",conteudo:s,icone:"lapis",largura:620}),(async()=>{try{await U(o.sei(),e[0].numero,e[0].href);let c=await(o.listar??be)(o.sei(),"tipos_processo",e[0].numero);r.replaceChildren(p("option",{value:""},"Escolha o tipo\u2026"),...c.map(u=>p("option",{value:u.nome},u.nome))),i.disabled=!1}catch(c){r.replaceChildren(p("option",{value:""},`N\xE3o foi poss\xEDvel ler os tipos: ${c instanceof Error?c.message:"erro"}`))}})(),i.addEventListener("click",()=>{let c=r.value;c&&(async()=>{i.disabled=!0;let u=0;for(let l of e){let d=t.get(l.id);d.textContent="alterando\u2026";try{await U(o.sei(),l.numero,l.href);let g=await(o.alterar??fe)(o.sei(),l.numero,{tipo:c},{aplicar:!0});d.textContent=g.aplicado?"alterado":g.resumo,g.aplicado&&(u+=1)}catch(g){d.textContent=`n\xE3o alterado: ${g instanceof Error?g.message:"erro"}`}}n.hidden=!1,n.textContent=u?`${u} processo(s) alterado(s). Atualize a tela para ver o novo tipo.`:"Nenhum processo foi alterado.",i.replaceWith(p("button",{type:"button",class:"spro-botao primario",onclick:()=>o.doc.defaultView?.location.reload()},"Atualizar a tela"))})()})}var Sr="#divBotoesControleProcessos.barraBotoesSEI, #divComandos.infraBarraComandos",wr="#divBotoesControleProcessos, #divComandos",lo="spro-controle-botao",yr="Processo marcado como n\xE3o visualizado";function Ir(o){let e=[];return e.push({classe:"iconAcompPro",rotulo:"Atualizar acompanhamentos",acao:"acompanhamentos",icone:"atualizar"}),o.reabertura&&e.push({classe:"iconReaberturaPro",rotulo:"Reabertura Programada de Processos",acao:"reabertura",icone:"restaurar"}),e.push({classe:"iconPro_newtab",rotulo:"Abrir Processos em Nova Aba",acao:"novaaba",marcado:!0,icone:"saida"}),o.prazos&&(e.push({classe:"iconPrazo_new",rotulo:"Adicionar prazo",acao:"prazo",marcado:!0,icone:"relogio"}),e.push({classe:"iconPro_tipo",rotulo:"Alterar informa\xE7\xF5es do processo",acao:"tipo",marcado:!0,icone:"lapis"})),o.ferramentasPdf&&e.push({classe:"iconPro_ferramentaspdf",rotulo:"Ferramentas de PDF",imagem:"icons/menu/ferramentas_pdf.svg",link:"html/ferramentas-pdf.html"}),o.agenteIa&&e.push({classe:"iconPro_agenteia",rotulo:"Agente de IA",acao:"agente",imagem:"icons/menu/botpro_icon.svg"}),o.estudioFluxo&&e.push({classe:"iconPro_estudiofluxo",rotulo:"Est\xFAdio de Fluxo",imagem:"icons/menu/fluxos.svg",link:"html/fluxos.html"}),o.historico&&e.push({classe:"iconPro_historico",rotulo:"Hist\xF3rico de Processos Visitados",acao:"historico",icone:"historico"}),o.naoLido&&e.push({classe:"iconNaoLido",rotulo:"Marcar como n\xE3o visualizado",acao:"naolido",marcado:!0,icone:"olho"}),e}function Pr(o){return`Atualizar acompanhamentos (\xFAltima leitura: ${o.reabertor.ultimaLeitura()||"nunca"})`}function Or(o,e){let r=e.imagem?p("img",{class:"infraCorBarraSistema",src:o.urlExtensao(e.imagem),alt:e.rotulo}):M(e.icone??"mais",24);return p("a",{href:e.link?o.urlExtensao(e.link):"#",role:e.link?void 0:"button",target:e.link?"_blank":void 0,rel:e.link?"noopener":void 0,class:`botaoSEI ${lo} ${e.classe}${e.marcado?" iconPro_Observe":""}`,title:e.acao==="acompanhamentos"?Pr(o):e.rotulo,"aria-label":e.rotulo,tabindex:"451","data-spro-acao":e.acao,hidden:e.marcado?!0:void 0},r)}var Dr="n\xE3o foi poss\xEDvel identificar a unidade atual (infra_unidade_atual) para devolver o processo a ela";async function _r(o,e,r){let t=o.sei(),a=o.operacoes?.registrarAndamento??le,n=o.operacoes?.enviarProcesso??pe,i=0,s=t.contexto().unidade,c={id:s.id,texto:s.nome?`${s.sigla} - ${s.nome}`:s.sigla};for(let u of e){if(!s.id){r?.(u,!1,Dr);break}if(u.sigiloso){r?.(u,!1,"processo sigiloso");continue}try{await U(t,u.numero,u.href),await a(t,u.numero,yr,{aplicar:!0}),await n(t,u.numero,{unidades:[],destinos:[c]},{aplicar:!0}),i+=1;for(let l of u.caixas)l.closest("tr")?.querySelector("a[href*='acao=procedimento_trabalhar']")?.setAttribute("class","processoNaoVisualizado"),l.checked&&l.click();r?.(u,!0,"")}catch(l){r?.(u,!1,l instanceof Error?l.message:"erro")}}return i}function Ae(o,e){let r=o.defaultView?.CustomEvent??CustomEvent;o.dispatchEvent(new r(e))}function Lr(o,e){try{return new URL(e,o.baseURI||o.defaultView?.location?.href).href}catch{return e}}function Ee(o){let{doc:e}=o,r=Array.from(e.querySelectorAll(Sr));r.length||(r=Array.from(e.querySelectorAll(wr)));let t=Ir(o.config),a=[];for(let s of r){for(let c of Array.from(s.querySelectorAll(`.${lo}`)))c.remove();for(let c of t){let u=Or(o,c);s.append(u),a.push(u)}}let n=()=>{let s=fo(e).length>0;for(let c of Array.from(e.querySelectorAll(`.${lo}.iconPro_Observe`)))c.hidden=!s};for(let s of["change","click","keyup"])e.addEventListener(s,()=>setTimeout(n,0));n();let i=s=>{try{no(e,s,void 0,6e3)}catch{}};return e.addEventListener("click",s=>{let c=s.target?.closest?.(`.${lo}`);if(!c)return;let u=c.getAttribute("data-spro-acao");if(s.stopPropagation(),!u)return;s.preventDefault();let l=fo(e);switch(u){case"novaaba":for(let d of l)o.win.open(Lr(e,d.href),"_blank");break;case"prazo":e.documentElement.setAttribute("data-spro-prazos-alvo",""),Ae(e,"spro-prazos-abrir");break;case"tipo":l.length&&(o.operacoes?.abrirTipo??xe)({doc:e,sei:o.sei,processos:l});break;case"agente":o.win.top?.postMessage({__seiProAgente:"abrir"},"*");break;case"historico":e.documentElement.hasAttribute("data-seipro-historico")?Ae(e,"spro-historico-abrir"):i("O hist\xF3rico de processos visitados n\xE3o est\xE1 dispon\xEDvel nesta instala\xE7\xE3o.");break;case"acompanhamentos":c.setAttribute("aria-busy","true"),o.reabertor.atualizar().then(d=>{c.setAttribute("title",`Atualizar acompanhamentos (\xFAltima leitura: ${d})`),i("Acompanhamentos atualizados.")}).catch(d=>i(`N\xE3o foi poss\xEDvel ler os acompanhamentos: ${d instanceof Error?d.message:"erro"}`)).finally(()=>c.removeAttribute("aria-busy"));break;case"reabertura":c.setAttribute("aria-busy","true"),o.reabertor.verificar(!0).catch(d=>i(`N\xE3o foi poss\xEDvel ler os acompanhamentos: ${d instanceof Error?d.message:"erro"}`)).finally(()=>c.removeAttribute("aria-busy"));break;case"naolido":{if(!l.length)break;c.setAttribute("aria-busy","true");let d=[];_r(o,l,(g,v,f)=>{v||d.push(`${g.numero}: ${f}`)}).then(g=>i(d.length?`${g} marcado(s); falhou: ${d.join("; ")}`:`${g} processo(s) marcado(s) como n\xE3o visualizado(s).`)).finally(()=>{c.removeAttribute("aria-busy"),n()});break}}},!0),a}var Se="spro-aviso-paginacao",we="data-spro-grade",Mr='select[id$="PaginacaoSuperior"] option:nth-child(2), select[id$="PaginacaoInferior"] option:nth-child(2)';function Nr(o){return!!o.querySelector(Mr)}function uo(o,e){let r=Array.from(o.querySelectorAll(`.${Se}`));if(!(e&&Nr(o)&&!o.documentElement.hasAttribute(we))){for(let n of r)n.remove();return!1}if(r.length)return!0;let a=o.querySelector(".infraAreaPaginacao");return a?(a.after(p("p",{class:Se,style:"margin:2px 0;font-size:.85em;opacity:.8"},"Para ver todas as p\xE1ginas, use o Novo Controle.")),!0):!1}function ye(o,e,r){uo(o,r);let t=e.MutationObserver;!t||!r||new t(()=>uo(o,r)).observe(o.documentElement,{attributes:!0,attributeFilter:[we]})}function Rr(o){return o.querySelectorAll("a.processoNaoVisualizado").length}var j=32,kr=(o,e)=>{let r=document.createElement("canvas");r.width=r.height=j;let t=r.getContext("2d");if(!t)return null;e&&t.drawImage(e,0,0,j,j);let a=o>99?"99+":String(o),n=a.length>2?13:a.length>1?11:9;t.beginPath(),t.arc(j-n,j-n,n,0,Math.PI*2),t.fillStyle="#d32f2f",t.fill(),t.fillStyle="#fff",t.font=`bold ${a.length>2?12:16}px sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(a,j-n,j-n+1);try{return r.toDataURL("image/png")}catch{return null}};function Cr(o,e){return new Promise(r=>{let t=o.createElement("img");t.onload=()=>r(t),t.onerror=()=>r(null),setTimeout(()=>r(null),1500),t.src=e})}async function Ie(o,e=kr){let r=Rr(o);if(r===0)return 0;let t=Array.from(o.querySelectorAll('link[rel~="icon"]'));if(t.length===0)return 0;let a=t.map(s=>s.getAttribute("data-spro-icone")??s.getAttribute("href")??""),n=a[a.length-1]?await Cr(o,a[a.length-1]):null,i=e(r,n);return i?(t.forEach((s,c)=>{s.hasAttribute("data-spro-icone")||s.setAttribute("data-spro-icone",a[c]??""),s.setAttribute("href",i),s.setAttribute("type","image/png")}),t.length):0}var Pe="spro-controle-estilo";function Oe(o,e){if(!e||o.getElementById(Pe))return;let r=o.createElement("style");r.id=Pe,r.textContent=e,(o.head??o.documentElement).append(r)}var De="acompanhamentoesp_icon";function yo(o,e){for(let t of Array.from(o.querySelectorAll(T.split(", ").map(a=>`${a} .${De}`).join(", "))))t.remove();let r=0;for(let{tr:t,id:a}of V(o)){let n=zo(e,a);if(!n)continue;let i=Array.from(t.children).filter(s=>s.tagName==="TD"&&!s.classList.contains("spro-anotacao-coluna"))[1];i&&(i.append(p("span",{class:De,role:"img",title:`Acompanhamento Especial: ${n}`,"aria-label":`Acompanhamento Especial: ${n}`,"data-spro-grupo":n},M("olho",15))),r+=1)}return r}var _e="#frmAcompanhamentoLista",$r=200,Tr=o=>Number.parseInt(S.de(o,_e).valor("hdnInfraPaginaAtual")??"0",10)||0;async function Le(o,e,r){let t=(s,c)=>S.de(s,_e,o.http).definir({hdnInfraPaginaAtual:String(c)}).enviar({sinal:r,aceitarValidacao:!0}),a=await o.http.obter(e,{sinal:r,aceitarValidacao:!0});a.doc.querySelector("#lnkInfraPaginaAnteriorSuperior")&&(a=await t(a,0));let n=[ho(a.doc)],i=0;for(;a.doc.querySelector("#lnkInfraProximaPaginaSuperior")&&i<$r;)i+=1,a=await t(a,i),n.push(ho(a.doc));return i>0&&Tr(a)!==0&&await t(a,0),To(n)}var Z=o=>String(o).padStart(2,"0");function Me(o){return`${o.getFullYear()}-${Z(o.getMonth()+1)}-${Z(o.getDate())} ${Z(o.getHours())}:${Z(o.getMinutes())}:${Z(o.getSeconds())}`}function Ne(o){let e=/^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/.exec(String(o??""));return e?new Date(Number(e[1]),Number(e[2])-1,Number(e[3]),Number(e[4]),Number(e[5]),Number(e[6])):null}function qr(o,e,r){if(e<=0)return!1;let t=Ne(o);return!t||r.getTime()-t.getTime()>e*36e5}function zr(o,e){let r=Ne(o);return!!r&&e.getTime()<r.getTime()+24*36e5}function Re(o){let e=o.agora??(()=>new Date),r=()=>(o.criarSei??(()=>new F(o.doc.location?.href??"https://sei.invalido/sei/controlador.php",()=>W(o.doc))))(),t=()=>{try{return r().contexto().unidade.id}catch{return""}},a=()=>qo(Vo(o.armazenamento)??[],t()),n=()=>new Set(V(o.doc).map(v=>(v.link.textContent??"").replace(/\s+/g,"").trim())),i=()=>!!o.doc.querySelector('select[id$="PaginacaoSuperior"] option:nth-child(2), select[id$="PaginacaoInferior"] option:nth-child(2)'),s=()=>Ho(a(),n(),e()),c=()=>String(J(o.armazenamento,"lastread_AcompEspLista")??"");async function u(){let v=r(),f=v.linkMenu("acompanhamento_listar"),b=await(o.ler??Le)(v,f);Fo(o.armazenamento,b);let h=Me(e());return z(o.armazenamento,"lastcheck_AcompEsp",h),z(o.armazenamento,"lastread_AcompEspLista",h),z(o.armazenamento,"lastread_AcompEspLista_unidade",v.contexto().unidade.id),yo(o.doc,a()),h}async function l(v){await u();let f=s();return v&&z(o.armazenamento,"hideDialogReaberturaProcesso",""),f.length&&(v||!zr(J(o.armazenamento,"hideDialogReaberturaProcesso"),e()))?g(f):v&&d("Nenhum processo dispon\xEDvel para reabertura."),f}function d(v){try{no(o.doc,v,void 0,6e3)}catch{}}function g(v){let f=new Map,b=new Map,h=v.map(I=>{let $=p("input",{type:"checkbox",checked:!0,"aria-label":`Reabrir ${I.processo}`});f.set(I.id_protocolo,$);let R=p("td",{class:"spro-reab-estado"});return b.set(I.id_protocolo,R),p("tr",{},p("td",{},$),p("td",{},p("a",{href:ve(I.url),target:"_blank",rel:"noopener"},I.processo)),p("td",{},I.observacoes),p("td",{},I.reabertura),R)}),x=p("button",{type:"button",class:"spro-botao primario"},M("restaurar",16),"Reabrir"),D=p("button",{type:"button",class:"spro-botao"},"Ocultar hoje"),N=p("p",{class:"spro-reab-aviso",hidden:!0}),E=p("div",{},...i()?[p("p",{class:"spro-reab-aviso"},"A lista do Controle tem v\xE1rias p\xE1ginas: um processo aberto em outra p\xE1gina pode aparecer aqui e n\xE3o ser reaberto (o SEI recusa).")]:[],p("p",{},"Estes acompanhamentos especiais chegaram \xE0 data de reabertura e o processo est\xE1 conclu\xEDdo na sua unidade."),p("table",{class:"spro-reab-tabela"},p("thead",{},p("tr",{},p("th",{},""),p("th",{},"Processo"),p("th",{},"Observa\xE7\xF5es"),p("th",{},"Reabertura"),p("th",{},""))),p("tbody",{},...h)),N,p("div",{class:"spro-dialogo-rodape"},D,x)),Q=(o.abrirModal??so())({titulo:"Reabertura programada de processos",conteudo:E,icone:"restaurar",largura:820});D.addEventListener("click",()=>{z(o.armazenamento,"hideDialogReaberturaProcesso",Me(e())),Q.fechar()}),x.addEventListener("click",()=>{(async()=>{x.disabled=D.disabled=!0;let I=r(),$=0;for(let R of v){if(!f.get(R.id_protocolo)?.checked)continue;let po=b.get(R.id_protocolo);po.textContent="reabrindo\u2026";try{await U(I,R.processo,R.url);let G=await(o.reabrir??ge)(I,R.processo,{aplicar:!0});po.textContent=G.aplicado?"reaberto":G.resumo,G.aplicado&&($+=1)}catch(G){po.textContent=`n\xE3o reaberto: ${G instanceof Error?G.message:"erro"}`}}N.hidden=!1,N.textContent=$?`${$} processo(s) reaberto(s). Atualize a tela para v\xEA-los no Controle.`:"Nenhum processo foi reaberto.",x.replaceWith(p("button",{type:"button",class:"spro-botao primario",onclick:()=>o.doc.defaultView?.location.reload()},"Atualizar a tela")),D.disabled=!1})()})}return{verificar:l,atualizar:u,ultimaLeitura:c,candidatos:s,icones:()=>yo(o.doc,a()),async checagemPeriodica(){if(qr(J(o.armazenamento,"lastcheck_AcompEsp"),o.periodoHoras,e())){try{r().linkMenu("acompanhamento_listar")}catch{return}await l(!1)}}}}function ke(o){for(let e of Array.from(o.querySelectorAll(`${T.split(", ").map(r=>`${r} .especifProc`).join(", ")}`)))e.remove();for(let{link:e}of V(o)){let r=$o(Co(e)[0]??"").trim();r&&e.before(p("div",{class:"especifProc"},r))}}function Hr(o){return o.replace("Atribu\xEDdo para","").trim().split(/(\s).+\s/).join("")}function Ce(o){for(let e of Array.from(o.querySelectorAll(T.split(", ").map(r=>`${r} a[href*="acao=procedimento_atribuicao_listar"]`).join(", ")))){let r=Hr(e.getAttribute("title")??"");if(r){if(!e.getAttribute("data-spro-login")){let t=(e.textContent??"").trim();t&&e.setAttribute("data-spro-login",t)}e.textContent=r}}}function $e(o,e){for(let r of Array.from(o.querySelectorAll(T.split(", ").map(t=>`${t} a div.urgentePro, ${t} a div.trancadoPro`).join(", "))))r.remove();for(let{link:r,tr:t}of V(o)){let a=r.getAttribute("onmouseover")??"";a.includes("(URGENTE)")&&(r.prepend(p("div",{class:"urgentePro"})),r.classList.add("urgentePro"),t.classList.add("urgentePro")),e&&a.includes("(TRANCADO)")&&(r.prepend(p("div",{class:"trancadoPro"})),r.classList.add("trancadoPro"))}}var Te="data-seipro-controle-processos";async function qe(o,e,r){if(Oo(o,e))return null;let t=o.documentElement;if(!t||t.hasAttribute(Te)||e!==e.top||!ko(o))return null;t.setAttribute(Te,"1"),Oe(o,r.estilo);let a;try{a=await r.lerDataValues()}catch{a=void 0}let n=Do(a,r.produto),i,s=Re({doc:o,armazenamento:e.localStorage,periodoHoras:n.reabertura?n.periodoReaberturaHoras:0,criarSei:()=>i??=new F(o.location?.href??"https://sei.invalido/sei/controlador.php",()=>W(o))}),c=o.querySelector("#lnkUsuarioSistema")?.getAttribute("title");c&&z(e.localStorage,"usuarioSistema",c);let u=()=>{n.especificacao&&ke(o),n.nomesUsuarios&&Ce(o),$e(o,n.lab),s.icones(),uo(o,n.removerPaginacao)};u(),ye(o,e,n.removerPaginacao),Ee({doc:o,win:e,config:n,urlExtensao:r.urlExtensao??(d=>d),sei:()=>i??=new F(o.location?.href??"https://sei.invalido/sei/controlador.php",()=>W(o)),reabertor:s}),n.contador&&Ie(o),n.reabertura&&s.checagemPeriodica().catch(d=>console.warn("[SEI Pro] reabertura programada:",d));let l=e.MutationObserver;if(l){let d;new l(g=>{g.some(f=>Array.from(f.addedNodes).some(b=>b.nodeName==="TR"||b.nodeName==="TBODY"))&&(clearTimeout(d),d=setTimeout(u,150))}).observe(o.body,{childList:!0,subtree:!0})}return{config:n,reaplicar:u,reabertor:s}}qe(document,window,{lerDataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues,produto:chrome.runtime.getManifest().short_name??"",urlExtensao:o=>chrome.runtime.getURL(o),estilo:`${Io}
${Po}`}).catch(o=>console.warn("[SEI Pro] controle de processos:",o));})();
