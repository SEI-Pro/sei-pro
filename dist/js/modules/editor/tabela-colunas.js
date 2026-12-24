/* GERADO por tabela-colunas/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var nt=`/*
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
`;function l(e,o={},...t){let a=document.createElement(e);for(let[r,n]of Object.entries(o))n===void 0||n===!1||(typeof n=="function"?a.addEventListener(r.replace(/^on/,""),n):n===!0?a.setAttribute(r,""):r==="class"?a.className=n:r==="value"&&e==="textarea"?a.value=n:a.setAttribute(r,n));for(let r of t)r!=null&&r!==!1&&a.append(r);return a}var O={fill:"currentColor",stroke:"none"},st="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",it={estrela:[["path",{d:st}]],estrelaCheia:[["path",{d:st,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...O}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...O}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...O}],["circle",{cx:"12",cy:"12",r:"1.4",...O}],["circle",{cx:"19",cy:"12",r:"1.4",...O}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...O}],["circle",{cx:"15",cy:"6",r:"1.3",...O}],["circle",{cx:"9",cy:"12",r:"1.3",...O}],["circle",{cx:"15",cy:"12",r:"1.3",...O}],["circle",{cx:"9",cy:"18",r:"1.3",...O}],["circle",{cx:"15",cy:"18",r:"1.3",...O}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},Xa=Object.keys(it);function lo(e,o=18,t=document){let a="http://www.w3.org/2000/svg",r=t.createElementNS(a,"svg"),n={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[s,i]of Object.entries(n))r.setAttribute(s,i);for(let[s,i]of it[e]){let c=t.createElementNS(a,s);for(let[d,u]of Object.entries(i))c.setAttribute(d,u);r.append(c)}return r}var Ir=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function lt(e={}){return({titulo:o,conteudo:t,icone:a,largura:r,aoFechar:n})=>{let s=l("dialog",{class:"spro-dialogo","aria-label":o});r&&(s.style.width=`min(${r}px, calc(100vw - 24px))`);let i=()=>{s.open&&s.close()};return s.append(l("header",{},a?l("span",{class:"spro-dialogo-icone","aria-hidden":"true"},lo(a,18)):null,l("h2",{},o),l("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:i},lo("fechar",16))),l("div",{class:"spro-dialogo-corpo"},t)),s.addEventListener("close",()=>{s.remove(),e.aoFechar?.(),n?.()}),document.body.append(s),e.aoAbrir?.(),s.showModal(),s.querySelector(Ir)?.focus({preventScroll:!0}),{fechar:i}}}function ct(e){return(o,t)=>{let a=null,r=l("div",{},l("p",{},o),l("div",{class:"spro-dialogo-rodape"},l("button",{type:"button",class:"spro-botao primario",onclick:()=>a?.fechar()},"OK")));a=e({titulo:t,icone:"alerta",conteudo:r,largura:400})}}var Re="Tabela com colunas em %";function dt(e,o,t){if(!e.querySelector('style[data-seipro-tabela-colunas="base"]')){let a=e.createElement("style");a.setAttribute("data-seipro-tabela-colunas","base"),a.textContent=t,(e.head??e.documentElement).append(a)}ct(lt())(o,Re)}var ut="#e5e5e5 !important",pt="#ffffff !important",co=new Set([ut,pt]),uo={"infra-doc-tabela__zcb":{cinzaComCabecalho:!1,cinzaSemCabecalho:!1,pintaTh:!0},"infra-doc-tabela__elegante":{cinzaComCabecalho:!0,cinzaSemCabecalho:!1,pintaTh:!1},"infra-doc-tabela__zcbplepcsf":{cinzaComCabecalho:!0,cinzaSemCabecalho:!1,pintaTh:!1},"infra-doc-tabela__zcbeplcfp":{cinzaComCabecalho:!1,cinzaSemCabecalho:!0,pintaTh:!1},"infra-doc-tabela__zcfcbplpccfp":{cinzaComCabecalho:!1,cinzaSemCabecalho:!0,pintaTh:!1},"infra-doc-tabela__zcbeplcfc":{cinzaComCabecalho:!1,cinzaSemCabecalho:!0,pintaTh:!1},"infra-doc-tabela__zcfcbplepccfc":{cinzaComCabecalho:!1,cinzaSemCabecalho:!0,pintaTh:!1}};function U(e){let o=e.map(()=>[]);return e.map((t,a)=>{let r=0;return t.map(n=>{for(;o[a][r];)r++;let s=r,i=Math.max(1,n.rowspan||1),c=Math.max(1,n.colspan||1);for(let d=a;d<Math.min(e.length,a+i);d++)for(let u=r;u<r+c;u++)o[d][u]=!0;return r+=c,s})})}function De(e,o){let t=U(e),a=-1;return e.map((r,n)=>n<o?-1:((t[n].includes(0)||n===o)&&a++,a))}function mt(e,o,t,a){let r=uo[o];if(!r)return null;let n=De(e,t),s=n.filter(d=>d>=0);if(new Set(s).size===s.length)return null;let i=U(e),c=t>0?r.cinzaComCabecalho:r.cinzaSemCabecalho;return e.map((d,u)=>d.map((h,g)=>{let y=n[u];return y<0||!r.pintaTh&&i[u][g]<a?null:y%2===0===c?ut:pt}))}var po=["superior","inferior","esquerda","direita","horizontal","vertical"],Oe=e=>({superior:e,inferior:e,esquerda:e,direita:e,horizontal:e,vertical:e}),R={todas:Oe(!0),externas:{...Oe(!0),horizontal:!1,vertical:!1},internas:{...Oe(!1),horizontal:!0,vertical:!0},nenhuma:Oe(!1)},bt=[.5,.75,1,1.5,2.25,3],Ne=2.25;function _e(e){let o=/^#[0-9a-f]{6}$/i.test(e.cor)?e.cor.toLowerCase():"#000000",t=Math.min(6,Math.max(.25,Number.isFinite(e.larguraPt)?e.larguraPt:1));return{estilo:e.estilo,cor:o,larguraPt:e.estilo==="double"?Math.max(Ne,t):t}}function Ie(){return{onde:"tabela",ligadas:{...R.todas},traco:{estilo:"solid",larguraPt:1,cor:"#000000"}}}function ae(e){let o=U(e);return e.map((t,a)=>t.map((r,n)=>({r0:a,c0:o[a][n],r1:Math.min(e.length-1,a+Math.max(1,r.rowspan||1)-1),c1:o[a][n]+Math.max(1,r.colspan||1)-1})))}function Be(e,o){let t=o?.length?o.map(([a,r])=>e[a]?.[r]).filter(Boolean):e.flat();return t.length?{r0:Math.min(...t.map(a=>a.r0)),c0:Math.min(...t.map(a=>a.c0)),r1:Math.max(...t.map(a=>a.r1)),c1:Math.max(...t.map(a=>a.c1))}:null}var je=["top","right","bottom","left"],ft=(e,o,t,a)=>e<=a&&t<=o;function $e(e,o,t){return e.map(a=>a.map(r=>{if(r.r0>=o.r0&&r.r1<=o.r1&&r.c0>=o.c0&&r.c1<=o.c1)return{top:r.r0===o.r0?t.superior:t.horizontal,bottom:r.r1===o.r1?t.inferior:t.horizontal,left:r.c0===o.c0?t.esquerda:t.vertical,right:r.c1===o.c1?t.direita:t.vertical};let s={},i=ft(r.c0,r.c1,o.c0,o.c1),c=ft(r.r0,r.r1,o.r0,o.r1);return i&&r.r1===o.r0-1&&(s.bottom=t.superior),i&&r.r0===o.r1+1&&(s.top=t.inferior),c&&r.c1===o.c0-1&&(s.right=t.esquerda),c&&r.c0===o.c1+1&&(s.left=t.direita),s}))}function ht(e,o){let a={...typeof e=="string"?{top:e,right:e,bottom:e,left:e}:e&&typeof e=="object"?{...e}:{},...o},r=je.map(n=>a[n]);if(!r.every(n=>n===void 0))return r.every(n=>n!==void 0&&n===r[0])?r[0]:a}function gt(e,o){let t=_e(o),a={},r={},n={};for(let s of je){let i=e[s];i!==void 0&&(a[s]=i?t.estilo:"none",r[s]=t.cor,n[s]=`${t.larguraPt}pt`)}return{estilo:a,cor:r,largura:n}}function mo(e){let o=_e(e);return`${o.larguraPt}pt ${o.estilo} ${o.cor}`}var bo="celulaBloqueadaPro",ho="contenteditable",ve=["htmlTdAttributes","htmlThAttributes"],Br='C\xE9lula bloqueada: o conte\xFAdo n\xE3o pode ser alterado. Para editar, clique nela com o bot\xE3o direito e escolha "Desbloquear c\xE9lula".';function go(e){let o=e?.classes;return o?Array.isArray(o)?o.map(String):typeof o=="string"?o.split(/\s+/).filter(Boolean):Object.keys(o):[]}function Mt(e){let o=e?.attributes;return!o||typeof o!="object"?!1:Object.keys(o).some(t=>t.toLowerCase()===ho&&String(o[t]).trim().toLowerCase()==="false")}var xo=e=>Mt(e)||go(e).includes(bo),vo=e=>!!e?.is?.("element","tableCell");function _(e){return vo(e)&&ve.some(o=>xo(e.getAttribute(o)))}function ge(e){for(let o=e;o;o=o.parent)if(_(o))return!0;return!1}function jr(e,o){for(let a of ve)if(o.hasAttribute?.(a))return a;let t="td";try{t=e.editing.mapper.toViewElement(o)?.name??"td"}catch{}try{let r=(e.plugins?.has?.("GeneralHtmlSupport")?e.plugins.get("GeneralHtmlSupport"):null)?.getGhsAttributeNameForElement?.(t);if(typeof r=="string"&&r)return r}catch{}return t==="th"?"htmlThAttributes":"htmlTdAttributes"}function xt(e,o,t,a){let r=o.getAttribute(t),n=go(r).includes(bo);if(a?Mt(r)&&!n:!xo(r))return;let s={...r??{}},i={};for(let[d,u]of Object.entries(r?.attributes??{}))d.toLowerCase()!==ho&&(i[d]=u);a&&(i[ho]="false"),Object.keys(i).length?s.attributes=i:delete s.attributes;let c=go(r).filter(d=>d!==bo);c.length?s.classes=c:delete s.classes,Object.keys(s).length?e.setAttribute(t,s,o):e.removeAttribute(t,o)}function $r(e,o,t){let a=o.filter(n=>vo(n)&&n.root?.rootName!=="$graveyard");if(!a.length)return"nada";if(a.some(n=>At(e,n.root?.rootName)))return"somente-leitura";let r=new Map;if(t){try{globalThis.SeiProGhs?.liberar?.(e)}catch{}for(let n of a){let s=jr(e,n);if(!e.model.schema.checkAttribute(n,s))return console.warn("[SEIPro/tabela-colunas] bloqueio de c\xE9lula: o schema n\xE3o aceita",s,"na c\xE9lula"),"sem-ghs";r.set(n,s)}}return e.model.change(n=>{for(let s of a)if(t)xt(n,s,r.get(s),!0);else for(let i of ve)s.hasAttribute(i)&&xt(n,s,i,!1)}),"ok"}function At(e,o){if(!o||e.isReadOnly)return!0;try{return!!e.editing.view.document.getRoot(o)?.isReadOnly}catch{return!1}}function wt(e,o){let t=o??e.model.document.selection;try{if(t.is?.("documentSelection")||t.is?.("selection"))return Array.from(t.getRanges());if(t.is?.("range"))return[t];if(t.is?.("position"))return[e.model.createRange(t)];if(t.is?.("node")||t.is?.("element"))return[e.model.createRangeOn(t)]}catch{}return[]}function Qr(e){if(ge(e.start?.parent)||ge(e.end?.parent))return!0;if(e.isCollapsed)return!1;for(let{item:o}of e.getWalker({ignoreElementEnd:!0}))if(_(o))return!0;return!1}function Qe(e,o){try{return wt(e,o).some(Qr)}catch{return!1}}function vt(e,o){return Array.from(e?.getChildren?.()??e?.children??[]).filter(t=>t?.name===o)}function ne(e){try{let o=e.plugins.get("TableUtils"),t=e.model.document.selection,a=o.getSelectionAffectedTableCells?.(t)??o.getSelectedTableCells?.(t)??[];return Array.from(a)}catch{return[]}}function Fe(e){let o=vt(e,"tableRow").map(a=>vt(a,"tableCell")),t=ae(o.map(a=>a.map(r=>({rowspan:Number(r.getAttribute("rowspan")??1)||1,colspan:Number(r.getAttribute("colspan")??1)||1}))));return o.flatMap((a,r)=>a.map((n,s)=>({cel:n,cx:t[r][s]})))}var fo=(e,o)=>e.r0<=o.r1&&o.r0<=e.r1&&e.c0<=o.c1&&o.c0<=e.c1,Eo=e=>e?.findAncestor?.("table")??e?.parent?.parent;function Fr(e,o,t,a){let r=/^removeTableRow$/.test(o),n=/^removeTableColumn$/.test(o),s=/^setTable(Row|Column)Header$/.exec(o);if(!r&&!n&&!s)return[];let i=ne(e),c=Eo(i[0]);if(!c)return[];let d=Fe(c),u=d.filter(v=>i.includes(v.cel)).map(v=>v.cx);if(!u.length)return[];let h=r||s?.[1]==="Row",g=v=>h?v.r0:v.c0,y=v=>h?v.r1:v.c1;if(s){if(a?.forceValue!==void 0&&a.forceValue===t?.value)return[];let v=t?.value?Math.min(...u.map(g)):Math.max(...u.map(g))+1;return v?d.filter(P=>g(P.cx)<v&&y(P.cx)>=v).map(P=>P.cel):[]}let C=Math.min(...u.map(g)),S=Math.max(...u.map(y));return d.filter(v=>g(v.cx)<=S&&y(v.cx)>=C).map(v=>v.cel)}function Hr(e,o,t,a){if(/^mergeTableCell(Up|Down|Left|Right)$/.test(o))return[...ne(e),t?.value].filter(Boolean);if(/^(removeTable|ordenarTabela.*)$/.test(o)){let r=Eo(ne(e)[0]);return r?Fe(r).map(n=>n.cel):[]}return Fr(e,o,t,a)}function Ur(e,o){try{if(e.plugins?.has?.("TableClipboard")){let a=e.plugins.get("TableClipboard").getTableIfOnlyTableInContent?.(o,e.model);if(a!==void 0)return a}}catch{}if(o?.is?.("element","table"))return o;let t=Array.from(o?.getChildren?.()??[]);return t.length===1&&t[0]?.is?.("element","table")?t[0]:null}function Vr(e,o,t){try{if(t&&!t.is?.("documentSelection"))return!1;let a=Ur(e,o);if(!a)return!1;let r=ne(e),n=Eo(r[0]);if(!n)return!1;let s=Fe(n),i=s.filter(d=>r.includes(d.cel)).map(d=>d.cx);if(!i.length)return!1;let c={r0:Math.min(...i.map(d=>d.r0)),c0:Math.min(...i.map(d=>d.c0)),r1:Math.max(...i.map(d=>d.r1)),c1:Math.max(...i.map(d=>d.c1))};if(i.length===1){let d=Fe(a).map(u=>u.cx);return c.r1=c.r0+Math.max(1,...d.map(u=>u.r1+1))-1,c.c1=c.c0+Math.max(1,...d.map(u=>u.c1+1))-1,s.some(u=>fo(u.cx,c)&&_(u.cel))}for(let d=!0;d;){d=!1;for(let{cx:u}of s){if(!fo(u,c))continue;let h=Math.min(c.r0,u.r0),g=Math.min(c.c0,u.c0),y=Math.max(c.r1,u.r1),C=Math.max(c.c1,u.c1);(h!==c.r0||g!==c.c0||y!==c.r1||C!==c.c1)&&(Object.assign(c,{r0:h,c0:g,r1:y,c1:C}),d=!0)}}return s.some(d=>fo(d.cx,c)&&_(d.cel))}catch{return!1}}var Wr=/^(undo|redo|replace|replaceAll|resizeColumnWidths|resizeTableWidth|temaTabela|insertTableRow(Above|Below)|insertTableColumn(Left|Right)|table(BorderStyle|BorderColor|BorderWidth|BackgroundColor|Width|Height|Alignment))$/,Gr=/salvar|save|assina|imprim|print|visualiz|ampliac|zoom|acessib|atalho|leitor|coment|fullscreen/i;function Zr(e,o){return o?.affectsData===!1||Wr.test(e)||Gr.test(e)}var Et=new WeakSet,xe="seiProCelulaBloqueada",Xr=e=>ve.some(o=>xo(e?.getAttribute?.(o)));function Kr(e){let o=e?.editing?.downcastDispatcher;if(typeof o?.on=="function"){for(let t of ve)o.on(`attribute:${t}:tableCell`,(a,r,n)=>{try{let s=n.mapper.toViewElement(r.item);if(!s)return;if(Xr(r.item)){n.writer.addClass(xe,s);return}n.writer.removeClass(xe,s),n.writer.setAttribute("contenteditable",s.isReadOnly?"false":"true",s)}catch(s){console.warn("[SEIPro/tabela-colunas] bloqueio de c\xE9lula: vista",s)}},{priority:"low"});Jr(e)}}function Jr(e){if(!(typeof e?.model?.document?.getRoots!="function"||typeof e?.editing?.view?.change!="function"))try{let o=[];for(let t of Array.from(e.model.document.getRoots()))for(let a of e.model.createRangeIn(t).getItems())_(a)&&o.push(a);if(!o.length)return;e.editing.view.change(t=>{for(let a of o){let r=e.editing.mapper.toViewElement(a);r&&t.addClass(xe,r)}})}catch(o){console.warn("[SEIPro/tabela-colunas] bloqueio de c\xE9lula: marcar a tela",o)}}function Yr(e){let o=e?.position;return o?.is?.("position")?o:void 0}function ea(e,o){let t=e?.editing?.view?.document;typeof t?.on=="function"&&t.on("clipboardInput",(a,r)=>{try{if(r?.method!=="drop"||!e.plugins?.has?.("DragDrop"))return;let n=e.plugins.get("DragDrop"),s=n?._draggedRange;if(!s)return;let i=r.dataTransfer?.getData?.("application/ckeditor5-dragging-uid");if(n._draggingUid&&i!==n._draggingUid)return;let c=typeof s.toRange=="function"?s.toRange():s;if(!Qe(e,c))return;o(a);try{n._finalizeDragging?.(!1)}catch{}}catch{}},{priority:"highest"})}function Tt(e,o){if(!e?.model||Et.has(e))return;Et.add(e),Kr(e);let t=a=>{a.stop(),o(Br)};try{let a=Array.from(e.commands?.names?.()??[]);for(let r of a){let n=e.commands.get(r);Zr(r,n)||n?.on?.("execute",(s,i)=>{try{let c=i?.[0];(Hr(e,r,n,c).some(_)||Qe(e,Yr(c)))&&t(s)}catch{}},{priority:"highest"})}}catch(a){console.warn("[SEIPro/tabela-colunas] bloqueio de c\xE9lula: comandos",a)}e.model.on("insertContent",(a,r)=>{let n=r?.[1];if(!Qe(e,n??void 0)&&!Vr(e,r?.[0],n??void 0))return;let s=wt(e,n??void 0)[0]?.start;s&&(a.return=e.model.createRange(s)),t(a)},{priority:"highest"}),e.model.on("deleteContent",(a,r)=>{Qe(e,r?.[0]??void 0)&&t(a)},{priority:"highest"}),ea(e,t)}function kt(e,o){let a=(o&&(o.nodeType===1?o:o.parentElement))?.closest?.("td, th");if(!a)return null;try{let r=e.editing.view.domConverter.mapDomToView(a),n=r?e.editing.mapper.toModelElement(r):null;return vo(n)?n:null}catch{return null}}var Lt=new WeakMap,oa=3e3;function St(e,o,t=Date.now()){if(o?.button!==2)return!1;let a=kt(e,o.target??null);if(!a)return!1;let r=ne(e);return r.length<2||!r.includes(a)?!1:(Lt.set(e,{celulas:r,quando:t}),!0)}function ta(e,o,t=Date.now()){let a=kt(e,o);if(!a)return[];let r=ne(e);if(r.length>1&&r.includes(a))return r;let n=Lt.get(e);if(n&&t-n.quando<oa&&n.celulas.includes(a)){let s=n.celulas.filter(i=>i.root?.rootName!=="$graveyard");if(s.length>1)return s}return[a]}var Ct=(e,o)=>o===1?`${e} c\xE9lula`:`${e} ${o} c\xE9lulas`;function Pt(e,o,t){let a=ta(e,o);if(!a.length)return[];if(a.some(c=>At(e,c.root?.rootName)))return[];let r=a.filter(_),n=a.filter(c=>!_(c)),s=(c,d)=>()=>{let u=$r(e,c,d);u==="somente-leitura"?t("Esta parte do documento n\xE3o pode ser editada."):u==="sem-ghs"&&t("N\xE3o foi poss\xEDvel bloquear: o editor deste SEI n\xE3o aceita a marca na c\xE9lula.")},i=[];return n.length&&i.push({label:Ct("Bloquear",n.length),action:s(n,!0)}),r.length&&i.push({label:Ct("Desbloquear",r.length),action:s(r,!1)}),i}var ra="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512'%3E%3Cpath fill='%23747474' d='M400 224h-24v-72C376 68.2 307.8 0 224 0S72 68.2 72 152v72H48c-26.5 0-48 21.5-48 48v192c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V272c0-26.5-21.5-48-48-48zm-104 0H152v-72c0-39.7 32.3-72 72-72s72 32.3 72 72v72z'/%3E%3C/svg%3E",yt=[`td.${xe}`,`th.${xe}`].map(e=>`.ck-editor__editable ${e}`),aa=[`${yt.join(", ")} {`,"  position: relative; outline: 1px dashed rgba(116,116,116,.7); outline-offset: -3px; cursor: not-allowed; }",`${yt.map(e=>`${e}::after`).join(", ")} {`,'  content: ""; position: absolute; top: 3px; right: 4px; width: 9px; height: 10px; opacity: .7;',`  background: url("${ra}") no-repeat center / contain; pointer-events: none; }`].join(`
`);function zt(e){if(e.getElementById("seiProCelulaBloqueadaCss"))return;let o=e.createElement("style");o.id="seiProCelulaBloqueadaCss",o.textContent=aa,(e.head??e.documentElement).append(o)}function qt(e,o=Date.now){let t=-1/0;return a=>{let r=o();if(r-t<3e3)return;t=r,e.getElementById("seiProAvisoBloqueio")?.remove();let n=e.createElement("div");n.id="seiProAvisoBloqueio",n.setAttribute("role","status"),n.textContent=a,n.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;max-width:520px;padding:10px 16px;border-radius:6px;background:#333;color:#fff;font:13px sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.3);",e.body?.append(n),setTimeout(()=>n.remove(),4500)}}var W="#ffffff",V=e=>({estilo:"solid",larguraPt:.75,cor:e}),na={"infra-doc-tabela__zcb":{cabecalhoCor:"#e5e5e5",listras:!0,bordas:{ligadas:{...R.todas},traco:V("#000000")}},"infra-doc-tabela__elegante":{cabecalhoCor:"",listras:!0,bordas:{ligadas:{...R.nenhuma,superior:!0,inferior:!0,horizontal:!0},traco:V("#000000")}},"infra-doc-tabela__zcbplepcsf":{cabecalhoCor:"",listras:!0,bordas:{ligadas:{...R.todas},traco:V("#000000")}},"infra-doc-tabela__zcbeplcfp":{cabecalhoCor:"#000000",listras:!0,bordas:{ligadas:{...R.todas},traco:V("#999999")}},"infra-doc-tabela__zcfcbplpccfp":{cabecalhoCor:"#000000",listras:!0,bordas:{ligadas:{...R.todas},traco:V("#999999")}},"infra-doc-tabela__zcbeplcfc":{cabecalhoCor:"#999999",listras:!0,bordas:{ligadas:{...R.todas},traco:V("#000000")}},"infra-doc-tabela__zcfcbplepccfc":{cabecalhoCor:"#999999",listras:!0,bordas:{ligadas:{...R.todas},traco:V("#000000")}},"infra-doc-tabela__academico":{cabecalhoCor:"",listras:!1,bordas:{ligadas:{...R.nenhuma,superior:!0,inferior:!0},traco:{estilo:"solid",larguraPt:1.5,cor:"#000000"}}}},sa="#e5e5e5";function Rt(e,o={},t=!0){let a=na[e],r=uo[e],n={cabecalhoCor:a?a.cabecalhoCor:"#e5e5e5",listrasCor:!a||a.listras?sa:"",primeiroListrado:r?t?r.cinzaComCabecalho:r.cinzaSemCabecalho:!1,colunaCabecalho:!!o.coluna},s={...Ie(),...a?{ligadas:{...a.bordas.ligadas},traco:{...a.bordas.traco}}:{}};return{p:n,bordas:s}}function Ee(e){return/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():""}function Co(e){let o=Ee(e);if(!o)return"";let t=a=>Number.parseInt(o.slice(a,a+2),16);return`rgb(${t(1)},${t(3)},${t(5)})`}var Dt=/^rgb\((\d{1,3}),(\d{1,3}),(\d{1,3})\)$/;function se(e){return typeof e=="string"&&Dt.test(e)}function yo(e){let o=Dt.exec(e);return o?`#${[o[1],o[2],o[3]].map(t=>Math.min(255,Number(t)).toString(16).padStart(2,"0")).join("")}`:""}function He(e){let o=Ee(e);if(!o)return!1;let t=r=>{let n=Number.parseInt(o.slice(r,r+2),16)/255;return n<=.03928?n/12.92:((n+.055)/1.055)**2.4};return .2126*t(1)+.7152*t(3)+.0722*t(5)<.4}function ie(e,o,t,a){let r=De(e,o),n=U(e),s=Ee(a.cabecalhoCor)||null,i=Co(a.listrasCor),c=Co(W);return e.map((d,u)=>d.map((h,g)=>r[u]<0||n[u][g]<t?{fundo:s,cabecalho:!0}:i?{fundo:r[u]%2===0===a.primeiroListrado?i:c,cabecalho:!1}:{fundo:null,cabecalho:!1}))}function Mo(e,o,t,a){let r=De(e,t),n=U(e),s=Co(W),i="",c,d;if(e.forEach((h,g)=>h.forEach((y,C)=>{let S=o[g]?.[C];r[g]<0||n[g][C]<a||!se(S)||(S===s?d??=r[g]%2:(i||=S,c??=r[g]%2))})),!i)return null;let u=c??(d===void 0?0:1-d);return{listrasCor:yo(i),primeiroListrado:u===0}}var ia={left:"esquerda",start:"esquerda",center:"centro",right:"direita",end:"direita",justify:"justificado"};function la(e){let o=/^\s*([\d.]+)\s*(pt|px)?\s*$/i.exec(e);if(!o)return;let t=Number.parseFloat(o[1]);if(Number.isFinite(t))return(o[2]??"pt").toLowerCase()==="px"?Math.round(t*.75*10)/10:t}function Ot(e){let o=Array.isArray(e)?e.filter(a=>typeof a=="string").join(`
`):typeof e=="string"?e:"",t=new Map;for(let a of o.matchAll(/(?:^|[\s,}])(?:p)?\.([A-Za-z][\w-]*)\s*\{([^}]*)\}/g)){let r=t.get(a[1])??{},n=/font-size\s*:\s*([^;]+)/i.exec(a[2]),s=/text-align\s*:\s*([a-z-]+)/i.exec(a[2]),i=n?la(n[1]):void 0,c=s?ia[s[1].toLowerCase()]:void 0;t.set(a[1],{tamanhoPt:i??r.tamanhoPt,alinhamento:c??r.alinhamento})}return t}function ca(e){let o=/_(\d{1,2})(?:pt)?(?:_|$)/i.exec(e),t=o?Number.parseInt(o[1],10):11,a=/Centraliz/i.test(e)?"centro":/Direita/i.test(e)?"direita":/Justific/i.test(e)?"justificado":"esquerda";return{tamanhoPt:t,alinhamento:a}}function Nt(e,o){return e.map(t=>{let a=ca(t),r=o?.get(t)??{};return{nome:t,tamanhoPt:r.tamanhoPt??a.tamanhoPt,alinhamento:r.alinhamento??a.alinhamento}})}function Ue(e,o,t){let a=e.filter(r=>r.tamanhoPt===o&&r.alinhamento===t).map(r=>r.nome);return a.sort((r,n)=>+!/^Tabela_Texto_/i.test(r)-+!/^Tabela_Texto_/i.test(n)||r.length-n.length||r.localeCompare(n)),a[0]}function Ce(e){return[...new Set(e.map(o=>o.tamanhoPt))].sort((o,t)=>o-t)}function Ao(e,o){let t=["esquerda","centro","direita","justificado"],a=new Set(e.filter(r=>r.tamanhoPt===o).map(r=>r.alinhamento));return t.filter(r=>a.has(r))}function Ve(e){if(!e.length)return;if(Ce(e).includes(11))return 11;let t=new Map;for(let a of e)t.set(a.tamanhoPt,(t.get(a.tamanhoPt)??0)+1);return[...t.entries()].sort((a,r)=>r[1]-a[1]||a[0]-r[0])[0][0]}function _t(e,o){let t=`${e.toLocaleString("pt-BR")} pt`;return o===void 0||e===o?o===void 0?t:`${t} (padr\xE3o)`:e<o?`${t} (menor)`:`${t} (maior)`}var It={esquerda:"Esquerda",centro:"Centralizado",direita:"Direita",justificado:"Justificado"};function wo(e,o){return e.find(t=>t.nome===o)}function Bt(e,o,t){let a=Ue(e,o,"centro");if(a)return a;let r=Ce(e.filter(s=>s.alinhamento==="centro"));if(!r.length)return t;let n=r.reduce((s,i)=>Math.abs(i-o)<Math.abs(s-o)?i:s);return Ue(e,n,"centro")??t}function G(e){return Math.round(e*100)/100}function ce(e,o){if(!e.length)return[];let t=e.map(G),a=t.reduce((n,s)=>n+s,0),r=G(100-a);if(r!==0){let n=o!==void 0&&o>=0&&o<t.length?o:0;if(o===void 0)for(let s=1;s<t.length;s++)t[s]>t[n]&&(n=s);t[n]=G(t[n]+r)}return t}function Q(e){return e<1?[]:ce(Array.from({length:e},()=>100/e))}function le(e){let o=e.length;if(!o)return[];let t=e.filter(s=>typeof s=="number"&&Number.isFinite(s)&&s>0);if(!t.length)return Q(o);let a=t.reduce((s,i)=>s+i,0)/t.length,r=e.map(s=>typeof s=="number"&&Number.isFinite(s)&&s>0?s:a),n=r.reduce((s,i)=>s+i,0);return ce(r.map(s=>s/n*100))}function We(e){if(!e)return;let o=/^\s*(-?[\d.]+)\s*%\s*$/.exec(e);if(!o)return;let t=Number.parseFloat(o[1]);return Number.isFinite(t)?t:void 0}function da(e){if(!e)return;let o=/^\s*([\d.]+)\s*(px)?\s*$/i.exec(e);if(!o)return;let t=Number.parseFloat(o[1]);return Number.isFinite(t)?t:void 0}function jt(e){let o=e.map(We);return o.some(t=>t!==void 0)?le(o):le(e.map(da))}function $t(e){return ce(e).map(o=>`${o}%`)}function Ge(e){let o=525*Math.min(100,Math.max(1,e))/100;return G(Math.min(100,30/o*100))}function To(e){let o=525*Math.min(100,Math.max(1,e))/100;return Math.max(1,Math.floor(o/30+1e-9))}function Qt(e,o){return e<1?0:Math.min(Ge(o),G(100/e))}function ko(e,o){let t=e.length;if(!t)return[];if(o*t>=100)return Q(t);let a=le(e),r=0;for(let n=0;n<t;n++)a[n]<o&&(r+=o-a[n],a[n]=o);for(;r>1e-9;){let n=a.map((c,d)=>[c-o,d]).filter(([c])=>c>1e-9);if(!n.length)break;let s=n.reduce((c,[d])=>c+d,0),i=Math.min(r,s);for(let[c,d]of n)a[d]-=i*c/s;r-=i}return ce(a)}function Ft(e,o,t,a){let r=e.length;if(o<0||o>=r)return e.slice();if(r===1)return[100];let n=e.slice(),s=100-a*(r-1),i=Math.min(s,Math.max(a,Number.isFinite(t)?t:n[o])),c=i-n[o];n[o]=i;let d=[...Array.from({length:r-o-1},(u,h)=>o+1+h),...Array.from({length:o},(u,h)=>o-1-h)];if(c>0)for(let u of d){if(c<=1e-9)break;let h=Math.min(c,Math.max(0,n[u]-a));n[u]-=h,c-=h}else c<0&&(n[d[0]]-=c);return ce(n,d[0])}function Ht(e,o,t,a){if(o<0||o>=e.length-1)return e.slice();let r=e.slice(),n=r[o]+r[o+1],s=Math.min(n-a,Math.max(a,r[o]+t));return n-a<a?r:(r[o]=G(s),r[o+1]=n-r[o],ce(r,o+1))}function de(e){return Number.isFinite(e)?G(Math.min(100,Math.max(10,e))):100}function Ut(e){return le(e)}var Zt=50,Xt=500;function Lo(e,o={}){if(e)return{...e,larguras:e.larguras.slice(),limpar:!e.jaTratada&&e.sujeira>0,bordas:null};let t=3;return{existe:!1,linhas:3,colunas:t,larguraTabela:100,larguras:Q(t),tema:o.temaPadrao??"",cabecalho:!0,estiloCelulas:"",estiloCabecalho:"",limpar:!1,bordas:null,personalizado:null,posicao:"centro"}}function Kt(e,o){let a=Ce(e).includes(o.tamanhoPt)?o.tamanhoPt:Ve(e)??o.tamanhoPt,r=Ao(e,a),n=r.includes(o.alinhamento)?o.alinhamento:r[0]??o.alinhamento;return{...o,tamanhoPt:a,alinhamento:n}}function ua(e,o){let t=Ve(e)??11,a=o.existe?wo(e,o.estiloCelulas):void 0,r=o.existe?wo(e,o.estiloCabecalho):void 0;return Kt(e,{alterar:!o.existe&&e.length>0,tamanhoPt:a?.tamanhoPt??t,alinhamento:a?.alinhamento??"esquerda",cabecalhoCentralizado:o.existe?r?.alinhamento==="centro":!0})}function Vt(e,o,t){if(!o.alterar)return{estiloCelulas:"",estiloCabecalho:""};let a=Ue(e,o.tamanhoPt,o.alinhamento)??"",r=t&&o.cabecalhoCentralizado?Bt(e,o.tamanhoPt,a):a;return{estiloCelulas:a,estiloCabecalho:r}}function Jt(e,o,t,a){let r=Math.round(e);return Number.isFinite(r)?Math.min(t,Math.max(o,r)):a}function ye(e){return Qt(e.colunas,e.larguraTabela)}function pa(e,o){let t=Jt(o,1,Zt,e.colunas);return t===e.colunas?e:{...e,colunas:t,larguras:Q(t)}}function ma(e,o){return{...e,linhas:Jt(o,1,Xt,e.linhas)}}function fa(e,o){let t=de(o),a={...e,larguraTabela:t};return{...a,larguras:ko(e.larguras,ye(a))}}function ba(e,o,t){return{...e,larguras:Ft(e.larguras,o,t,ye(e))}}function Wt(e,o,t,a,r=.5){let n=Math.round((e[t]+a)/r)*r;return{...o,larguras:Ht(e,t,n-e[t],ye(o))}}function ha(e){return{...e,larguras:ko(Q(e.colunas),ye(e))}}function ga(e){let o=To(e.larguraTabela);if(e.colunas<=o)return"";let t=To(100),a=e.larguraTabela<100&&e.colunas<=t?" Aumente a largura da tabela":" Reduza as colunas";return`Com ${e.colunas} colunas a tabela n\xE3o cabe na p\xE1gina impressa: em ${ue(e.larguraTabela)}% cabem at\xE9 ${o}.${a} ou use a p\xE1gina em paisagem.`}function ue(e){return e.toLocaleString("pt-BR",{maximumFractionDigits:2})}var Gt="spro-tabela-colunas-css",xa=`
.spro-tc{font:13px/1.4 Arial,sans-serif;color:#333}
.spro-tc fieldset{border:1px solid #ddd;border-radius:6px;margin:0 0 10px;padding:8px 10px}
.spro-tc legend{font-weight:bold;padding:0 4px}
.spro-tc label{margin-right:12px}
.spro-tc input[type=number]{width:64px;padding:3px 5px;border:1px solid #bbb;border-radius:4px;background:#f7f7f7}
.spro-tc .spro-tc-ajuda{color:#666;font-size:12px;margin:4px 0 0}
.spro-tc .spro-tc-aviso{color:#a12;font-size:12px;margin:6px 0 0}
.spro-tc .spro-tc-aviso:empty{display:none}
.spro-tc-barra{position:relative;display:flex;height:34px;border:1px solid #888;border-radius:4px;margin:8px 0 6px;user-select:none;background:#fff}
.spro-tc-seg{flex:none;display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap;font-size:11px;color:#333;box-sizing:border-box}
.spro-tc-seg:nth-child(odd){background:#eef3f8}
.spro-tc-div{position:absolute;top:-4px;bottom:-4px;width:12px;margin-left:-6px;cursor:col-resize;z-index:2;outline:none}
.spro-tc-div::after{content:"";position:absolute;left:5px;top:0;bottom:0;width:2px;background:#1f5fa8;border-radius:1px}
.spro-tc-div:hover::after,.spro-tc-div:focus::after{background:#e3006b;width:3px;left:4px}
.spro-tc-campos{display:flex;flex-wrap:wrap;gap:6px 10px}
.spro-tc-campos label{margin:0;display:flex;align-items:center;gap:4px;font-size:12px;color:#555}
.spro-tc-campos input[type=number]{width:58px}
.spro-tc-temas{display:flex;flex-wrap:wrap;gap:8px}
.spro-tc-tema{border:2px solid transparent;border-radius:6px;padding:4px;background:#fff;cursor:pointer;line-height:0}
.spro-tc-tema[aria-pressed=true]{border-color:#1f5fa8;background:#eef3f8}
.spro-tc-tema table.table{position:relative;z-index:0;width:72px!important;height:52px!important;margin:0!important;table-layout:fixed;border-collapse:collapse;font-size:5px;line-height:5px}
.spro-tc-tema table.table td,.spro-tc-tema table.table th{min-width:0!important;padding:0!important;height:10px}
.spro-tc-tema .spro-tc-sem{display:flex;width:72px;height:52px;align-items:center;justify-content:center;font-size:11px;line-height:1.2;color:#555;border:1px dashed #999}
.spro-tc-linha{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0}
.spro-tc-linha>span:first-child{min-width:82px;color:#555}
.spro-tc-opcao{border:1px solid #bbb;border-radius:4px;background:#fff;padding:3px 9px;cursor:pointer;font:12px Arial,sans-serif;color:#333}
.spro-tc-opcao[aria-pressed=true]{border-color:#1f5fa8;background:#1f5fa8;color:#fff}
.spro-tc-opcao:disabled{opacity:.4;cursor:not-allowed}
.spro-tc-previa{border:1px solid #888;border-collapse:collapse;width:100%;table-layout:fixed;margin:8px 0 2px;font-family:Arial,sans-serif}
.spro-tc-previa td,.spro-tc-previa th{border:1px solid #888;padding:2px 4px;font-weight:normal}
.spro-tc-previa th{background:#f2f2f2;font-weight:bold}
.spro-tc-off{opacity:.45;pointer-events:none}
.spro-tc-previa-tema{border-collapse:collapse;width:100%;table-layout:fixed;margin:8px 0 2px;font:12px Arial,sans-serif}
.spro-tc-previa-tema td,.spro-tc-previa-tema th{padding:3px 6px;font-weight:normal;text-align:left;vertical-align:middle}
.spro-tc-limpeza{margin:0 0 8px;padding:6px 10px;border:1px solid #e0c97a;border-radius:6px;background:#fffbea}
.spro-tc-limpeza .spro-tc-ajuda{cursor:help}
.spro-tc-abas{display:flex;gap:2px;border-bottom:1px solid #bbb;margin:0 0 10px}
.spro-tc-aba{border:1px solid transparent;border-bottom:0;border-radius:6px 6px 0 0;background:transparent;padding:6px 14px;margin-bottom:-1px;cursor:pointer;font:13px Arial,sans-serif;color:#555}
.spro-tc-aba:hover{background:#f2f2f2}
.spro-tc-aba[aria-selected=true]{border-color:#bbb;background:#fff;color:#1f5fa8;font-weight:bold}
.spro-tc-aba:focus-visible{outline:2px solid #1f5fa8;outline-offset:-2px}
.spro-tc-painel{min-height:240px}
.spro-tc-painel:focus{outline:none}
.spro-tc-painel[hidden]{display:none}
.spro-tc-bordas{display:flex;gap:14px;align-items:flex-start}
.spro-tc-grade{position:relative;flex:none;width:132px;height:92px;margin:6px 0}
.spro-tc-fundo{position:absolute;left:8px;right:8px;top:8px;bottom:8px;background:repeating-linear-gradient(#f3f3f3 0 3px,#fff 3px 9px)}
.spro-tc-aresta{position:absolute;margin:0;padding:0;border:0;background:transparent;cursor:pointer;left:8px;right:8px;height:16px}
.spro-tc-aresta:hover,.spro-tc-aresta:focus{background:#e3006b22;outline:none}
.spro-tc-aresta.spro-tc-v{top:8px;bottom:8px;width:16px;height:auto}
.spro-tc-aresta-superior{top:0}
.spro-tc-aresta-inferior{bottom:0}
.spro-tc-aresta-horizontal{top:38px}
.spro-tc-aresta-esquerda{left:0;right:auto}
.spro-tc-aresta-direita{right:0;left:auto}
.spro-tc-aresta-vertical{left:58px;right:auto}
.spro-tc-traco{position:absolute;left:0;right:0;top:7px;height:0}
.spro-tc-v .spro-tc-traco{top:0;bottom:0;left:7px;right:auto;width:0;height:auto}
.spro-tc-cor{width:22px;height:22px;padding:0}
.spro-tc-cor[aria-pressed=true]{outline:2px solid #1f5fa8;outline-offset:1px}
.spro-tc input[type=color]{width:30px;height:24px;padding:0;border:1px solid #bbb;border-radius:4px;background:#fff;cursor:pointer}
`;function va(e){if(e.getElementById(Gt))return;let o=e.createElement("style");o.id=Gt,o.textContent=xa,e.head.append(o)}function Ea(e){if(!e)return l("span",{class:"spro-tc-sem"},"Sem tema");let o=e.cabecalhos??{},t=r=>l("tr",{},...[0,1,2,3].map(n=>r||o.coluna&&n===0?l("th",{},"\xA0"):l("td",{},"\xA0"))),a=l("tbody",{},...[1,2,3,4].map(()=>t(!1)));return l("table",{class:`table infra-doc-tabela ${e.classeCss}`},o.linha?l("thead",{},t(!0)):null,a)}function Yt(e,o,t,a){va(e);let r=o,n=l("input",{type:"number",min:"1",max:String(Xt),value:String(r.linhas)}),s=l("input",{type:"number",min:"1",max:String(Zt),value:String(r.colunas)}),i=l("input",{type:"number",min:"10",max:"100",step:"1",value:String(r.larguraTabela)}),c=l("div",{class:"spro-tc-barra","aria-label":"Larguras das colunas"}),d=l("div",{class:"spro-tc-campos"}),u=l("p",{class:"spro-tc-ajuda"}),h=l("p",{class:"spro-tc-aviso",role:"status"}),g=l("div",{class:"spro-tc-temas ck ck-content infra-doc",role:"group","aria-label":"Tema da tabela"}),y=l("input",{type:"checkbox",id:"spro-tc-cab"});y.checked=r.cabecalho;let C=ua(t.estilos,r),S=()=>({...r,...Vt(t.estilos,C,r.cabecalho),bordas:F&&(!r.tema||T)?{...M,ligadas:{...M.ligadas}}:null,personalizado:T?{...T}:null,posicao:t.posicao?r.posicao||"centro":""}),v=()=>a?.(S()),P=l("input",{type:"checkbox",id:"spro-tc-alterar"});P.checked=C.alterar;let k=l("input",{type:"checkbox",id:"spro-tc-cab-centro"});k.checked=C.cabecalhoCentralizado;let N=l("div",{class:"spro-tc-linha",role:"group","aria-label":"Tamanho da letra"}),I=l("div",{class:"spro-tc-linha",role:"group","aria-label":"Alinhamento"}),B=l("table",{class:"spro-tc-previa"}),Y=l("p",{class:"spro-tc-ajuda"}),j=l("div",{},N,I,l("label",{for:"spro-tc-cab-centro"},k," Cabe\xE7alho centralizado"),B,Y);function D(p,f,m,b,x){let E=l("button",{type:"button",class:"spro-tc-opcao","aria-pressed":String(f),disabled:!m,title:x});return E.textContent=p,E.addEventListener("click",b),E}let me=l("div",{class:"spro-tc-linha",role:"group","aria-label":"Posi\xE7\xE3o na p\xE1gina"}),Ye=l("p",{class:"spro-tc-ajuda"}),Lr=[["esquerda","Esquerda"],["centro","Centralizada"],["direita","Direita"]];function eo(){let p=r.posicao||"centro";me.replaceChildren(l("span",{},"Posi\xE7\xE3o"),...Lr.map(([m,b])=>D(b,p===m,!0,()=>{r={...r,posicao:m},eo(),v()})));let f=[];r.larguraTabela>=100&&f.push("Com 100% a tabela ocupa a linha toda: a posi\xE7\xE3o s\xF3 aparece com largura menor."),t.posicaoFlutua&&p!=="centro"&&f.push("Neste editor, \xE0 esquerda ou \xE0 direita o texto de fora corre ao lado da tabela."),Ye.textContent=f.join(" "),Ye.hidden=!f.length}function Ae(p){C=Kt(t.estilos,{...C,...p}),we(),v()}function we(){let p=Ve(t.estilos);N.replaceChildren(l("span",{},"Tamanho"),...Ce(t.estilos).map(w=>D(_t(w,p),w===C.tamanhoPt,!0,()=>Ae({tamanhoPt:w}))));let f=Ao(t.estilos,C.tamanhoPt),m=["esquerda","centro","direita","justificado"].filter(w=>t.estilos.some(no=>no.alinhamento===w));I.replaceChildren(l("span",{},"Alinhamento"),...m.map(w=>D(It[w],w===C.alinhamento,f.includes(w),()=>Ae({alinhamento:w}),f.includes(w)?void 0:`N\xE3o h\xE1 estilo de ${ue(C.tamanhoPt)} pt com esse alinhamento`)));let{estiloCelulas:b,estiloCabecalho:x}=Vt(t.estilos,{...C,alterar:!0},r.cabecalho),E=t.estilos.find(w=>w.nome===b),A=t.estilos.find(w=>w.nome===x)??E,L=w=>w?`font-size:${w.tamanhoPt}pt;text-align:${{esquerda:"left",centro:"center",direita:"right",justificado:"justify"}[w.alinhamento]}`:"",te=l("tbody",{},l("tr",{},l("td",{style:L(E)},"Texto da c\xE9lula"),l("td",{style:L(E)},"1.234,56")));if(r.cabecalho){let w=l("thead",{},l("tr",{},l("th",{style:L(A)},"T\xEDtulo"),l("th",{style:L(A)},"Valor")));B.replaceChildren(w,te)}else B.replaceChildren(te);Y.textContent=b?`Estilo do SEI: ${b}${r.cabecalho&&x!==b?`; cabe\xE7alho: ${x}`:""}.`:"",k.disabled=!r.cabecalho,j.classList.toggle("spro-tc-off",!C.alterar)}P.addEventListener("change",()=>Ae({alterar:P.checked})),k.addEventListener("change",()=>Ae({cabecalhoCentralizado:k.checked}));let Te=l("input",{type:"checkbox",id:"spro-tc-limpar"});Te.checked=r.limpar,Te.addEventListener("change",()=>{r={...r,limpar:Te.checked},v()});let M={...Ie(),onde:(t.selecionadas??0)>1?"selecao":"tabela"},F=!t.existe,fe=l("input",{type:"checkbox",id:"spro-tc-bordas"}),No=l("div",{class:"spro-tc-grade",role:"group","aria-label":"Clique nas linhas para ligar ou desligar cada borda"}),_o=l("div",{class:"spro-tc-linha",role:"group","aria-label":"Onde desenhar"}),Io=l("div",{class:"spro-tc-linha",role:"group","aria-label":"Bordas prontas"}),Bo=l("div",{class:"spro-tc-linha",role:"group","aria-label":"Estilo da linha"}),jo=l("div",{class:"spro-tc-linha",role:"group","aria-label":"Espessura"}),$o=l("div",{class:"spro-tc-linha",role:"group","aria-label":"Cor"}),Qo=l("p",{class:"spro-tc-ajuda"}),Fo=l("div",{},_o,Io,l("div",{class:"spro-tc-bordas"},No,l("div",{},Bo,jo,$o))),Ho={superior:"Borda superior",inferior:"Borda inferior",esquerda:"Borda esquerda",direita:"Borda direita",horizontal:"Bordas horizontais internas",vertical:"Bordas verticais internas"},Sr=[["solid","Cont\xEDnua"],["dashed","Tracejada"],["dotted","Pontilhada"],["double","Dupla"]],Pr=[["#000000","Preto"],["#595959","Cinza escuro"],["#a6a6a6","Cinza claro"],["#1f4e79","Azul escuro"]],ke=l("input",{type:"color",value:M.traco.cor,title:"Outra cor","aria-label":"Outra cor"});ke.addEventListener("input",()=>$({traco:{...M.traco,cor:ke.value}})),fe.addEventListener("change",()=>{F=fe.checked,he(),to(),v()});let T=o.personalizado?{...o.personalizado}:null,Le=l("input",{type:"checkbox",id:"spro-tc-pers"}),Uo=l("div",{class:"spro-tc-linha",role:"group","aria-label":"Cor do cabe\xE7alho"}),Vo=l("div",{class:"spro-tc-linha",role:"group","aria-label":"Cor das listras"}),be=l("input",{type:"checkbox",id:"spro-tc-fase"}),Se=l("input",{type:"checkbox",id:"spro-tc-colcab"}),oo=l("table",{class:"spro-tc-previa-tema"}),Wo=l("div",{},Uo,Vo,l("p",{},l("label",{for:"spro-tc-fase"},be," Listra come\xE7a na 1\xAA linha do corpo")," ",l("label",{for:"spro-tc-colcab"},Se," 1\xAA coluna como cabe\xE7alho")),oo),zr=[["","Sem cor"],["#e5e5e5","Cinza claro"],["#999999","Cinza"],["#000000","Preto"],["#1f4e79","Azul escuro"],["#dbe5f1","Azul claro"],["#375623","Verde escuro"],["#e2efda","Verde claro"],["#fff2cc","Amarelo claro"]],qr=[["","Sem listras"],["#f2f2f2","Cinza bem claro"],["#e5e5e5","Cinza claro"],["#dbe5f1","Azul claro"],["#e2efda","Verde claro"],["#fff2cc","Amarelo claro"],["#fbe4d5","Laranja claro"]],Pe=l("input",{type:"color",title:"Outra cor","aria-label":"Outra cor do cabe\xE7alho"}),ze=l("input",{type:"color",title:"Outra cor","aria-label":"Outra cor das listras"});Pe.addEventListener("input",()=>ee({cabecalhoCor:Pe.value})),ze.addEventListener("input",()=>ee({listrasCor:ze.value})),be.addEventListener("change",()=>ee({primeiroListrado:be.checked})),Se.addEventListener("change",()=>ee({colunaCabecalho:Se.checked}));function Go(){let p=t.temas.find(b=>b.classeCss===r.tema),{p:f,bordas:m}=Rt(r.tema,p?.cabecalhos??{},r.cabecalho);T=f,M={...m,onde:M.onde},F=!0}Le.addEventListener("change",()=>{Le.checked?Go():(T=null,r.tema&&(F=!1)),qe(),he(),v()});function ee(p){T&&(T={...T,...p},qe(),v())}function Zo(p,f,m,b){let x=D(p?"":f,m,!0,b,f);return x.setAttribute("aria-label",f),p&&(x.classList.add("spro-tc-cor"),x.style.background=p),x}function to(){if(!T){oo.replaceChildren();return}let p=r.cabecalho?1:0,f={rowspan:1,colspan:1},m=[...p?[[f,f,f]]:[],[f,f,f],[{rowspan:2,colspan:1},f,f],[f,f]],b=[...p?[["T\xEDtulo","Valor","Data"]]:[],["Item 1","10","01/01"],["Grupo","20","02/01"],["30","03/01"]],x=ie(m,p,T.colunaCabecalho?1:0,T),E=ae(m),A=Be(E),L=F&&A?$e(E,A,M.ligadas):null,te=mo(M.traco),w=He(T.cabecalhoCor);oo.replaceChildren(...m.map((no,so)=>l("tr",{},...no.map((tt,io)=>{let re=x[so][io],rt=re.fundo?se(re.fundo)?yo(re.fundo):re.fundo:"",Nr=[rt?`background:${rt}`:"",re.cabecalho&&w?"color:#fff":"",...["top","right","bottom","left"].map(at=>L?`border-${at}:${L[so][io][at]?te:"none"}`:"")].filter(Boolean).join(";");return l(re.cabecalho?"th":"td",{style:Nr,rowspan:tt.rowspan>1?String(tt.rowspan):void 0},b[so]?.[io]??"")}))))}function qe(){if(Le.checked=!!T,Wo.hidden=!T,!T)return;let p=T.cabecalhoCor,f=T.listrasCor;Uo.replaceChildren(l("span",{},"Cabe\xE7alho"),...zr.map(([m,b])=>Zo(m,b,p===m,()=>ee({cabecalhoCor:m}))),Pe),Vo.replaceChildren(l("span",{},"Listras"),...qr.map(([m,b])=>Zo(m,b,f===m,()=>ee({listrasCor:m}))),ze),Pe.value=p||"#e5e5e5",ze.value=f||"#e5e5e5",be.checked=T.primeiroListrado,be.disabled=!f,Se.checked=T.colunaCabecalho,to()}function $(p){M={...M,...p,traco:_e({...M.traco,...p.traco??{}})},he(),to(),v()}function Rr(p){let f=M.ligadas[p],m=p==="esquerda"||p==="direita"||p==="vertical",b=l("span",{class:"spro-tc-traco"});b.style.setProperty(m?"border-left":"border-top",f?mo(M.traco):"1px dashed #c8c8c8");let x=l("button",{type:"button",class:`spro-tc-aresta spro-tc-aresta-${p}${m?" spro-tc-v":""}`,"aria-pressed":String(f),"aria-label":Ho[p],title:Ho[p]},b);return x.addEventListener("click",()=>$({ligadas:{...M.ligadas,[p]:!f}})),x}function he(){let p=!!r.tema&&!T;fe.checked=F&&!p,fe.disabled=p;let f=t.selecionadas??0;_o.replaceChildren(...f>1?[l("span",{},"Aplicar em"),D(`${f} c\xE9lulas selecionadas`,M.onde==="selecao",!0,()=>$({onde:"selecao"})),D("Toda a tabela",M.onde==="tabela",!0,()=>$({onde:"tabela"}))]:[]),Io.replaceChildren(l("span",{},"Prontas"),...[["todas","Todas"],["externas","Externas"],["internas","Internas"],["nenhuma","Nenhuma"]].map(([m,b])=>D(b,po.every(x=>M.ligadas[x]===R[m][x]),!0,()=>$({ligadas:{...R[m]}})))),No.replaceChildren(l("span",{class:"spro-tc-fundo"}),...po.map(Rr)),Bo.replaceChildren(l("span",{},"Linha"),...Sr.map(([m,b])=>D(b,M.traco.estilo===m,!0,()=>$({traco:{...M.traco,estilo:m}})))),jo.replaceChildren(l("span",{},"Espessura"),...bt.map(m=>{let b=M.traco.estilo!=="double"||m>=Ne;return D(`${ue(m)} pt`,M.traco.larguraPt===m,b,()=>$({traco:{...M.traco,larguraPt:m}}),b?void 0:`A linha dupla precisa de pelo menos ${ue(Ne)} pt`)})),ke.value=M.traco.cor,$o.replaceChildren(l("span",{},"Cor"),...Pr.map(([m,b])=>{let x=D("",M.traco.cor===m,!0,()=>$({traco:{...M.traco,cor:m}}),b);return x.classList.add("spro-tc-cor"),x.setAttribute("aria-label",b),x.style.background=m,x}),ke),Fo.classList.toggle("spro-tc-off",!F||p),Qo.textContent=p?'Os temas do SEI desenham as pr\xF3prias bordas. Para mudar, marque "Personalizar cores e bordas" na aba Tema (ou escolha "Sem tema").':'Clique nas linhas do quadro para ligar ou desligar cada borda. Gravadas em cada c\xE9lula, aparecem no editor, na impress\xE3o e no "Gerar PDF" do SEI (que n\xE3o mostra a grade padr\xE3o).'}let oe=(p,f)=>{r=p,Xo(f),v()};function Xo(p){let f=ye(r);if(c.querySelectorAll(".spro-tc-seg").length!==r.colunas){c.replaceChildren(...r.larguras.map(()=>l("div",{class:"spro-tc-seg"})));for(let E=0;E<r.colunas-1;E++){let A=l("div",{class:"spro-tc-div",tabindex:"0",role:"separator","aria-orientation":"vertical","aria-label":`Divis\xF3ria entre as colunas ${E+1} e ${E+2}`});Dr(A,E),c.append(A)}}let m=c.querySelectorAll(".spro-tc-seg"),b=c.querySelectorAll(".spro-tc-div"),x=0;r.larguras.forEach((E,A)=>{m[A].style.width=`${E}%`,m[A].textContent=`${ue(E)}%`,x+=E,b[A]&&(b[A].style.left=`${x}%`,b[A].setAttribute("aria-valuenow",String(E)))}),d.childElementCount!==r.colunas&&d.replaceChildren(...r.larguras.map((E,A)=>{let L=l("input",{type:"number",min:"1",max:"100",step:"0.5","data-col":String(A)});return L.addEventListener("change",()=>oe(ba(r,A,Number.parseFloat(L.value)),L)),l("label",{},`${A+1}:`,L,"%")})),d.querySelectorAll("input").forEach((E,A)=>{(E!==p||Number.parseFloat(E.value)!==r.larguras[A])&&(E.value=String(r.larguras[A]))}),u.textContent=`Soma: 100%. Menor coluna que cabe na impress\xE3o: ${ue(Ge(r.larguraTabela))}% da tabela${f<Ge(r.larguraTabela)?" (n\xE3o d\xE1 com tantas colunas)":""}.`,h.textContent=ga(r)}function Dr(p,f){p.addEventListener("pointerdown",m=>{m.preventDefault();let b=r.larguras.slice(),x=c.getBoundingClientRect().width||1,E=m.clientX;p.setPointerCapture?.(m.pointerId);let A=te=>oe(Wt(b,r,f,(te.clientX-E)/x*100)),L=()=>{p.removeEventListener("pointermove",A),p.removeEventListener("pointerup",L),p.removeEventListener("pointercancel",L)};p.addEventListener("pointermove",A),p.addEventListener("pointerup",L),p.addEventListener("pointercancel",L)}),p.addEventListener("keydown",m=>{let b=m.shiftKey?5:.5,x=m.key==="ArrowLeft"?-b:m.key==="ArrowRight"?b:0;x&&(m.preventDefault(),oe(Wt(r.larguras,r,f,x,.5)))})}function Ko(){let p=[void 0,...t.temas];g.replaceChildren(...p.map(f=>{let m=f?.classeCss??"",b=l("button",{type:"button",class:"spro-tc-tema",title:f?f.classeCss.replace(/^infra-doc-tabela__/,"Tema "):"Sem tema","aria-pressed":String(r.tema===m)},Ea(f));return b.addEventListener("click",()=>{let x=f?.cabecalhos?.linha?!0:r.cabecalho;y.checked=x,r={...r,tema:m,cabecalho:x},T&&Go(),Ko(),qe(),we(),he(),v()}),b}))}n.addEventListener("change",()=>{r=ma(r,Number.parseFloat(n.value)),n.value=String(r.linhas),v()}),s.addEventListener("change",()=>{oe(pa(r,Number.parseFloat(s.value))),s.value=String(r.colunas)}),i.addEventListener("change",()=>{oe(fa(r,Number.parseFloat(i.value))),i.value=String(r.larguraTabela),eo()}),y.addEventListener("change",()=>{r={...r,cabecalho:y.checked},we(),v()});let Jo=l("button",{type:"button",class:"spro-tc-igualar"},"Colunas iguais");Jo.addEventListener("click",()=>oe(ha(r)));let H=(p,...f)=>l("fieldset",{},l("legend",{},p),...f),ro=[{id:"colunas",rotulo:"Tamanho e colunas",conteudo:l("div",{},t.existe?l("p",{class:"spro-tc-ajuda"},`Tabela selecionada: ${r.colunas} colunas e ${r.linhas} linhas. Para incluir ou excluir colunas, use a barra de tabela do editor.`):H("Tamanho",l("label",{},"Linhas ",n),l("label",{},"Colunas ",s)),H("Largura",l("label",{},"Tabela ",i," % da largura do texto"),l("p",{class:"spro-tc-ajuda"},"100% vai de margem a margem. A largura acompanha a p\xE1gina na tela, no PDF e na impress\xE3o."),t.posicao?me:null,t.posicao?Ye:null),H("Colunas (% da tabela)",Jo,c,d,u,h))},...t.temas.length?[{id:"tema",rotulo:"Tema",conteudo:l("div",{},H("Tema do SEI",g,l("p",{class:"spro-tc-ajuda"},"Temas zebrados: quando a 1\xAA c\xE9lula da linha est\xE1 mesclada com as de baixo, todas essas linhas ficam com a mesma cor.")),H("Personalizar",l("label",{for:"spro-tc-pers"},Le," Personalizar cores e bordas"),l("p",{class:"spro-tc-ajuda"},'Parte do tema escolhido (ou do zero, sem tema). Cores e bordas ficam gravadas em cada c\xE9lula, no lugar da classe do tema: as bordas se ajustam na aba Bordas, e sai igual na tela, na impress\xE3o e no "Gerar PDF".'),Wo))}]:[],{id:"bordas",rotulo:"Bordas",conteudo:l("div",{},H("Bordas",l("label",{for:"spro-tc-bordas"},fe," Desenhar bordas"),Fo,Qo))},{id:"texto",rotulo:"Texto",conteudo:l("div",{},H("Texto das c\xE9lulas",l("label",{for:"spro-tc-cab"},y," Primeira linha como cabe\xE7alho (repete em cada p\xE1gina impressa)"),t.estilos.length?l("div",{},r.existe?l("p",{},l("label",{for:"spro-tc-alterar"},P," Alterar o texto das c\xE9lulas")):null,j):l("p",{class:"spro-tc-ajuda"},"Esta parte do documento n\xE3o tem estilos de tabela do \xF3rg\xE3o.")))}],Yo=l("div",{class:"spro-tc-abas",role:"tablist","aria-label":"Partes da tabela"}),ao=ro.map((p,f)=>{let m=l("button",{type:"button",role:"tab",id:`spro-tc-aba-${p.id}`,class:"spro-tc-aba","aria-controls":`spro-tc-painel-${p.id}`,"aria-selected":String(f===0),tabindex:f===0?"0":"-1"});return m.textContent=p.rotulo,m.addEventListener("click",()=>ot(f)),m.addEventListener("keydown",b=>{let x=ro.length,E=b.key==="ArrowRight"?(f+1)%x:b.key==="ArrowLeft"?(f-1+x)%x:b.key==="Home"?0:b.key==="End"?x-1:-1;E<0||(b.preventDefault(),ot(E),ao[E].focus())}),m});Yo.append(...ao);let et=ro.map((p,f)=>{let m=l("div",{role:"tabpanel",id:`spro-tc-painel-${p.id}`,class:"spro-tc-painel","aria-labelledby":`spro-tc-aba-${p.id}`,tabindex:"0"},p.conteudo);return m.hidden=f!==0,m});function ot(p){ao.forEach((f,m)=>{f.setAttribute("aria-selected",String(p===m)),f.setAttribute("tabindex",p===m?"0":"-1")}),et.forEach((f,m)=>{f.hidden=p!==m})}let Or=l("div",{class:"spro-tc"},t.existe?l("div",{class:"spro-tc-limpeza"},l("label",{for:"spro-tc-limpar"},Te," Limpar a formata\xE7\xE3o antes de aplicar"),l("span",{class:"spro-tc-ajuda",title:"Sai: fontes, cores, fundos, bordas, espa\xE7amentos, alturas e alinhamentos fixos, estilos e classes do HTML colado. Ficam: o texto, negrito, it\xE1lico, sublinhado, links, mesclagens e o estilo do SEI."},t.sujeira?` (${t.sujeira} ${t.sujeira===1?"item":"itens"} de formata\xE7\xE3o encontrados)`:" (nenhuma formata\xE7\xE3o extra encontrada)")):null,Yo,...et);return Xo(),Ko(),we(),he(),qe(),eo(),{raiz:Or,ler:S}}var er="http://www.w3.org/2000/svg";function Ca(e){if(e.querySelector("svg.spro-tc-icone"))return;let o=e.ownerDocument,t=o.createElementNS(er,"svg");t.setAttribute("class","ck ck-icon ck-button__icon spro-tc-icone"),t.setAttribute("viewBox","0 0 20 20"),t.setAttribute("aria-hidden","true");let a=[["rect",{x:"2",y:"2.5",width:"16",height:"11",rx:"1.5"}],["path",{d:"M2 6h16M7.5 2.5v11M12.5 2.5v11"}],["path",{d:"M3.5 17h13M5.5 15.3 3.5 17l2 1.7M14.5 15.3l2 1.7-2 1.7"}]];for(let[n,s]of a){let i=o.createElementNS(er,n);for(let[c,d]of Object.entries(s))i.setAttribute(c,d);i.setAttribute("fill","none"),i.setAttribute("stroke","currentColor"),i.setAttribute("stroke-width","1.4"),i.setAttribute("stroke-linecap","round"),i.setAttribute("stroke-linejoin","round"),t.append(i)}let r=e.querySelector("i");r?(t.classList.add(...Array.from(r.classList).filter(n=>/Color$/.test(n))),r.replaceWith(t)):e.prepend(t)}function or(e){let o=()=>{let a=e.querySelectorAll(".getTabelaColunasButtom");return a.forEach(Ca),a.length>0};if(o())return;let t=new MutationObserver(()=>{o()&&t.disconnect()});t.observe(e.documentElement,{childList:!0,subtree:!0}),setTimeout(()=>t.disconnect(),6e4)}var Z="temaTabela",Po="estilo",X="tableAlignment";function K(e,o){try{return e?.plugins?.has(o)?e.plugins.get(o):null}catch{return null}}function Ke(e){return!!(e?.model&&e.editing&&e.conversion)}function Ze(e){let o=e.model.document.selection,t=o.getSelectedElement();return t?.is?.("element","table")?t:o.getFirstPosition()?.findAncestor("table")??null}function cr(e,o){try{let t=K(e,"TableUtils"),a=e.model.document.selection,r=t?.getSelectedTableCells?.(a)??K(e,"TableSelection")?.getSelectedTableCells?.()??[];return Array.from(r).filter(n=>n?.findAncestor?.("table")===o)}catch{return[]}}function zo(e){return e.model.document.selection.getFirstPosition()?.root?.rootName}function qo(e,o){if(!o||e.isReadOnly)return!0;try{return!!e.editing.view.document.getRoot(o)?.isReadOnly}catch{return!1}}function dr(e){return!!e.commands.get("insertTable")?.isEnabled&&!qo(e,zo(e))}function ur(e){return!!e.commands.get("resizeColumnWidths")}function pr(e){if(!e.commands.get(Z))return[];let o=K(e,"TemaTabelaEditing")?.temas;return Array.isArray(o)?o.filter(t=>t&&typeof t.classeCss=="string"):[]}function mr(e,o){let t=K(e,"EstiloEditing")?.estilos??{};return Object.keys(t).filter(a=>/^Tabela_/i.test(a)&&(!o||(t[a]?.permitidoEm??[]).includes(o))).sort((a,r)=>a.localeCompare(r,"pt-BR"))}function fr(e){let o=a=>{try{return e.config?.get?.(a)}catch{return}},t=globalThis.INFRA_EDITOR_CONFIG;return o("infra.estilo.css")??o("estilo.css")??t?.infra?.estilo?.css??t?.estilo?.css}function Ro(e){return K(e,"TableUtils")}function ya(e,o){let t=Ro(e);if(typeof t?.getColumns=="function")return t.getColumns(o);let a=q(o,"tableRow")[0];return a?q(a,"tableCell").reduce((r,n)=>r+(Number(n.getAttribute("colspan")??1)||1),0):0}function Ma(e,o){let t=Ro(e);return typeof t?.getRows=="function"?t.getRows(o):q(o,"tableRow").length}function Aa(e,o){let t=Math.min(o,e.length);for(let a=0;a<t;a++)for(let r of e[a])t=Math.min(e.length,Math.max(t,a+r));return t}function tr(e,o,t,a){let r=Ro(e);if(typeof r?.setHeadingRowsCount=="function"){r.setHeadingRowsCount(o,t,a);return}let n=q(t,"tableRow").map(i=>q(i,"tableCell").map(c=>Number(c.getAttribute("rowspan")??1)||1)),s=a>0?Aa(n,a):0;s>0?o.setAttribute("headingRows",s,t):t.hasAttribute("headingRows")&&o.removeAttribute("headingRows",t)}function br(e,o){try{let t=e.editing.mapper.toViewElement(o),a=t&&e.editing.view.domConverter.mapViewToDom(t);return a?a.tagName==="TABLE"?a:a.querySelector("table"):null}catch{return null}}function wa(e,o){let t=br(e,o),a=t?.closest(".ck-editor__editable");if(!t||!a)return;let r=getComputedStyle(a),n=a.clientWidth-Number.parseFloat(r.paddingLeft||"0")-Number.parseFloat(r.paddingRight||"0"),s=t.getBoundingClientRect().width;if(!(!(n>0)||!(s>0)))return de(s/n*100)}function Ta(e,o,t){let a=br(e,o);if(a)for(let r of Array.from(a.rows)){let n=Array.from(r.cells);if(n.length===t&&n.every(s=>s.colSpan===1))return Ut(n.map(s=>s.getBoundingClientRect().width))}}function*hr(e,o){let t=e.model.createRangeOn(o);for(let{item:a}of t.getWalker({ignoreElementEnd:!0}))a?.is?.("element")&&(yield a)}function gr(e){let o=Array.from(e.getChildren?.()??e.children??[]).filter(a=>a?.name==="tableRow"),t=Math.min(o.length,Number(e.getAttribute("headingRows")??0)||0);return{cabecalho:o.slice(0,t),corpo:o.slice(t)}}function Xe(e,o){let t=[];for(let a of o)for(let r of hr(e,a))r.name==="paragraph"&&!ge(r)&&t.push(r);return t}function rr(e){let o;for(let t of e){let a=t.getAttribute(Po)??"";if(o===void 0)o=a;else if(o!==a)return""}return o??""}function Me(e){try{return!!e.commands.get(X)||!!e.model.schema.checkAttribute?.(["$root","table"],X)}catch{return!1}}function xr(e){try{return e.config?.get?.("table.tableProperties.defaultProperties.alignment")||"center"}catch{return"center"}}function vr(e){let o=String(e??"");return/left/i.test(o)?"esquerda":/right/i.test(o)?"direita":"centro"}var ar=new WeakMap;function Do(e){let o=ar.get(e);if(o!==void 0)return o;let t=!1;try{let a=e.data.processor.toView('<figure class="table" style="margin-left:0;margin-right:auto;width:50%"><table><tbody><tr><td>x</td></tr></tbody></table></figure>'),r=e.data.toModel(a);for(let{item:n}of e.model.createRangeIn(r).getWalker())if(n.is?.("element","table")){t=n.getAttribute(X)==="blockLeft";break}}catch{t=!1}return ar.set(e,t),t}function ka(e,o){return Me(e)?vr(o.getAttribute(X)??xr(e)):""}function La(e,o,t,a){if(!a||!Me(e))return;let r=xr(e);if(vr(t.getAttribute(X)??r)===a)return;let n=Do(e),s=a==="centro"?"center":a==="esquerda"?n?"blockLeft":"left":n?"blockRight":"right";s===r?o.removeAttribute(X,t):o.setAttribute(X,s,t)}function Er(e,o){let t=ya(e,o),a=Ma(e,o),r=We(o.getAttribute("tableWidth"))??wa(e,o)??100,n,s=K(e,"TableColumnResizeEditing"),i=s?.getColumnGroupElement?.(o);if(i){let u=s.getTableColumnsWidths(i)??[];u.length===t?n=jt(u):u.length&&(n=le(Array.from({length:t},(h,g)=>We(u[g]))))}n??=Ta(e,o,t)??Q(t);let{cabecalho:c,corpo:d}=gr(o);return{existe:!0,linhas:a,colunas:t,larguraTabela:de(r),larguras:n,tema:o.getAttribute(Z)??"",cabecalho:(o.getAttribute("headingRows")??0)>0,estiloCelulas:rr(Xe(e,d)),estiloCabecalho:rr(Xe(e,c)),limpar:!1,bordas:null,personalizado:wr(o),posicao:ka(e,o),sujeira:yr(e,o).length,jaTratada:Cr(o)}}function Cr(e){return e.getAttribute("htmlTableAttributes")?.styles?.["word-wrap"]==="break-word"}var Sa=["tableBorderStyle","tableBorderColor","tableBorderWidth","tableBackgroundColor","tableHeight","borderStyle","borderColor","borderWidth","backgroundColor","alignment","height"],Pa=["tableCellBorderStyle","tableCellBorderColor","tableCellBorderWidth","tableCellBackgroundColor","tableCellPadding","tableCellWidth","tableCellHeight","tableCellHorizontalAlignment","tableCellVerticalAlignment","borderStyle","borderColor","borderWidth","backgroundColor","padding","width","height","horizontalAlignment","verticalAlignment"],za=["alignment","blockIndent","lineHeight"],qa=["fontFamily","fontSize","fontColor","fontBackgroundColor","highlight"],Ra=/^image|^media/,Da=e=>/^html[A-Z]/.test(e);function yr(e,o){let t=[],a=e.model.createRangeOn(o);for(let{item:r}of a.getWalker({ignoreElementEnd:!0})){if(!r||_(r)||ge(r.parent))continue;let n=r.is?.("$textProxy")||r.is?.("$text"),s=r.name??"";if(!n&&Ra.test(s))continue;let i=n?qa:s==="table"?Sa:s==="tableCell"?Pa:s==="tableRow"?[]:za;for(let c of Array.from(r.getAttributeKeys?.()??[])){if(!i.includes(c)&&!Da(c))continue;let d=r.getAttribute(c);c===z&&typeof d=="string"&&co.has(d)||c==="htmlTableAttributes"&&Oa(d)||t.push({chave:c,alvo:n?e.model.createRangeOn(r):r})}}return t}function Oa(e){let o=Object.keys(e?.styles??{});return o.length===1&&o[0]==="word-wrap"&&!e.classes?.length&&!Object.keys(e.attributes??{}).length}function Na(e,o,t){for(let{chave:a,alvo:r}of yr(e,t))o.removeAttribute(a,r)}var _a=[["tableCellBorderStyle","tableCellBorderColor","tableCellBorderWidth"],["borderStyle","borderColor","borderWidth"]],Ia=[["tableBorderStyle"],["borderStyle"]];function nr(e,o,t){return t.find(a=>e.model.schema.checkAttribute(o,a[0]))??null}function Ba(e,o,t,a,r){let n=q(t,"tableRow").map(k=>q(k,"tableCell")),s=n[0]?.[0],i=s&&nr(e,s,_a);if(!i)return;let c=n.map(k=>k.map(N=>({rowspan:Number(N.getAttribute("rowspan")??1)||1,colspan:Number(N.getAttribute("colspan")??1)||1}))),d=ae(c),u=[];a.onde==="selecao"&&n.forEach((k,N)=>k.forEach((I,B)=>r.includes(I)&&u.push([N,B])));let h=Be(d,u.length>1?u:void 0);if(!h)return;let g=$e(d,h,a.ligadas),[y,C,S]=i;n.forEach((k,N)=>k.forEach((I,B)=>{if(!je.some(j=>g[N][B][j]!==void 0))return;let Y=gt(g[N][B],a.traco);for(let[j,D]of[[y,Y.estilo],[C,Y.cor],[S,Y.largura]]){let me=ht(I.getAttribute(j),D);me===void 0?o.removeAttribute(j,I):o.setAttribute(j,me,I)}}));let P=h.r0===0&&h.c0===0&&h.r1===d.length-1&&h.c1===Math.max(...d.flat().map(k=>k.c1))&&nr(e,t,Ia);P&&o.setAttribute(P[0],"none",t)}var sr=["width","min-width","max-width","white-space"];function So(e,o,t){for(let a of Array.from(o.getAttributeKeys())){if(!a.startsWith("html")||!a.endsWith("Attributes"))continue;let r=o.getAttribute(a);if(!r?.styles)continue;let n={...r.styles},s=!1;for(let c of t)c in n&&(delete n[c],s=!0);if(!s)continue;let i={...r,styles:n};Object.keys(n).length||delete i.styles,Object.keys(i).length?e.setAttribute(a,i,o):e.removeAttribute(a,o)}}function ja(e,o,t){for(let a of hr(e,t))a.name==="tableCell"?(a.hasAttribute("tableCellWidth")&&o.removeAttribute("tableCellWidth",a),So(o,a,sr)):a.name==="tableRow"&&So(o,a,sr);So(o,t,["min-width","max-width","white-space","table-layout"])}function $a(e,o,t){let a="htmlTableAttributes";if(!e.model.schema.checkAttribute(t,a))return;let r=t.getAttribute(a)??{};r.styles?.["word-wrap"]!=="break-word"&&o.setAttribute(a,{...r,styles:{...r.styles??{},"word-wrap":"break-word"}},t)}function ir(e,o,t,a,r){let n=K(e,"EstiloEditing")?.estilos?.[r],s=t.root?.rootName;if(!(!n||s&&!(n.permitidoEm??[]).includes(s)))for(let i of a)e.model.schema.checkAttribute(i,Po)&&o.setAttribute(Po,r,i)}function Qa(e,o,t,a){let{cabecalho:r,corpo:n}=gr(t);a.estiloCelulas&&ir(e,o,t,Xe(e,n),a.estiloCelulas);let s=a.estiloCabecalho||a.estiloCelulas;s&&ir(e,o,t,Xe(e,r),s)}function Fa(e,o,t,a){let r=t.getAttribute("headingRows")??0;a&&r<1?tr(e,o,t,1):!a&&r>0&&tr(e,o,t,0)}var z="tableCellBackgroundColor";function q(e,o){return Array.from(e.getChildren?.()??e.children??[]).filter(t=>t?.name===o)}function Je(e){return e.map(o=>o.map(t=>({rowspan:Number(t.getAttribute("rowspan")??1)||1,colspan:Number(t.getAttribute("colspan")??1)||1})))}function Mr(e,o,t){let a=q(t,"tableRow").map(g=>q(g,"tableCell"));if(!a.length||!e.model.schema.checkAttribute(a[0][0]??t,z))return!1;let r=Je(a),n=t.getAttribute(Z)??"",s=Number(t.getAttribute("headingRows")??0)||0,i=Number(t.getAttribute("headingColumns")??0)||0,c=mt(r,n,s,i),d=n?null:Mo(r,a.map(g=>g.map(y=>y.getAttribute(z))),s,i),u=d?ie(r,s,i,{cabecalhoCor:"",...d}):null,h=!1;return a.forEach((g,y)=>g.forEach((C,S)=>{let v=C.getAttribute(z);if(u){let k=u[y][S];if(k.cabecalho||!k.fundo||v!==void 0&&!se(v)||v===k.fundo)return;o.setAttribute(z,k.fundo,C),h=!0;return}let P=c?.[y]?.[S]??null;P?v!==P&&(o.setAttribute(z,P,C),h=!0):typeof v=="string"&&co.has(v)&&(o.removeAttribute(z,C),h=!0)})),h}var pe="fontColor";function Ar(e,o){let t=[];for(let{item:a}of e.model.createRangeIn(o).getWalker({ignoreElementEnd:!0}))(a?.is?.("$textProxy")||a?.is?.("$text"))&&t.push({item:a,faixa:e.model.createRangeOn(a)});return t}function Ha(e,o,t,a){a.colunaCabecalho?(Number(t.getAttribute("headingColumns")??0)||0)<1&&o.setAttribute("headingColumns",1,t):t.hasAttribute("headingColumns")&&o.removeAttribute("headingColumns",t);let r=q(t,"tableRow").map(c=>q(c,"tableCell"));if(!r.length)return;let n=ie(Je(r),Number(t.getAttribute("headingRows")??0)||0,a.colunaCabecalho?1:0,a),s=He(a.cabecalhoCor),i=e.model.schema.checkAttribute(r[0][0],z);r.forEach((c,d)=>c.forEach((u,h)=>{let{fundo:g,cabecalho:y}=n[d][h];i&&(g?o.setAttribute(z,g,u):u.hasAttribute(z)&&o.removeAttribute(z,u));for(let{item:C,faixa:S}of Ar(e,u))y&&s?C.getAttribute(pe)!==W&&o.setAttribute(pe,W,S):C.getAttribute(pe)===W&&o.removeAttribute(pe,S)}))}function Ua(e,o,t){let a=q(t,"tableRow").map(n=>q(n,"tableCell"));if(!a.length)return;let r=ie(Je(a),Number(t.getAttribute("headingRows")??0)||0,Number(t.getAttribute("headingColumns")??0)||0,{cabecalhoCor:"",listrasCor:"",primeiroListrado:!1});a.forEach((n,s)=>n.forEach((i,c)=>{let d=i.getAttribute(z);if(d!==void 0&&(se(d)||r[s][c].cabecalho)&&o.removeAttribute(z,i),!!r[s][c].cabecalho)for(let{item:u,faixa:h}of Ar(e,i))u.getAttribute(pe)===W&&o.removeAttribute(pe,h)}))}function wr(e){if(e.getAttribute(Z))return null;let o=q(e,"tableRow").map(i=>q(i,"tableCell"));if(!o.length)return null;let t=Number(e.getAttribute("headingRows")??0)||0,a=Number(e.getAttribute("headingColumns")??0)||0,r=Mo(Je(o),o.map(i=>i.map(c=>c.getAttribute(z))),t,a),n=t>0?o[0][0]?.getAttribute(z):void 0,s=typeof n=="string"?Ee(n):"";return!r&&!(s&&Cr(e))?null:{cabecalhoCor:s,listrasCor:r?.listrasCor??"",primeiroListrado:r?.primeiroListrado??!1,colunaCabecalho:a>0}}var lr=new WeakSet;function Oo(e){if(!Ke(e)||lr.has(e))return;lr.add(e);let o=!1,t=0;e.model.document.on?.("change",()=>{t=0}),e.model.document.registerPostFixer(a=>{if(t>=3)return!1;try{let r=new Set;for(let s of e.model.document.differ.getChanges()){let i=s.type==="attribute"?s.range?.start:s.position;if(!i||i.root?.rootName==="$graveyard")continue;let c=s.type==="remove"?null:i.nodeAfter;c?.is?.("element","table")&&r.add(c);let d=i.findAncestor?.("table");d&&r.add(d)}let n=!1;for(let s of r)s.root?.rootName!=="$graveyard"&&Mr(e,a,s)&&(n=!0);return n&&t++,n}catch(r){return o||console.warn("[SEIPro/tabela-colunas] zebra pela 1a coluna",r),o=!0,!1}})}function Tr(e,o,t,a=[]){if(o&&o.root?.rootName==="$graveyard")return null;let r=o;return e.model.change(n=>{if(r)Ze(e)!==r&&n.setSelection(r,"on");else if(e.execute("insertTable",{rows:t.linhas,columns:t.colunas}),r=Ze(e),!r)return;t.limpar&&o&&Na(e,n,r),!t.personalizado&&wr(r)&&Ua(e,n,r);let s=t.personalizado?"":t.tema,i=r.getAttribute(Z)??"";s!==i&&e.commands.get(Z)&&e.execute(Z,s||void 0),Fa(e,n,r,t.cabecalho),ja(e,n,r),$a(e,n,r),e.execute("resizeColumnWidths",{table:r,tableWidth:`${de(t.larguraTabela)}%`,columnWidths:$t(t.larguras)}),La(e,n,r,t.posicao),t.bordas&&!s&&Ba(e,n,r,t.bordas,a),t.personalizado&&Ha(e,n,r,t.personalizado),Qa(e,n,r,t),Mr(e,n,r)}),r}function J(e){dt(document,e,nt)}function Va(e){let o=window.SeiProEditorAdapter,t=o?.getInstance(e);if(!o||!t||!Ke(t)){J("Esta ferramenta funciona no editor do SEI 5.");return}if(Oo(t),!ur(t)){J("O editor deste SEI n\xE3o tem o redimensionamento de colunas habilitado.");return}let a=Ze(t),r=zo(t);if(a){if(qo(t,a.root?.rootName)){J("Esta parte do documento n\xE3o pode ser editada.");return}}else if(!dr(t)){J("Clique no texto do documento, no lugar onde a tabela deve entrar, ou dentro da tabela que deseja ajustar.");return}let n,s,i,c,d;try{n=Nt(mr(t,a?.root?.rootName??r),Ot(fr(t))),s=pr(t),i=a?Er(t,a):void 0,c=i?Lo(i):Lo(void 0,{temaPadrao:s[0]?.classeCss??""}),d=a?cr(t,a):[]}catch(h){console.error("[SEIPro/tabela-colunas]",h),J("N\xE3o foi poss\xEDvel ler a tabela neste editor. Detalhes no console do navegador.");return}let u;o.openDialog({id:"dialogTabelaColunasPro",title:a?`${Re}: ajustar tabela`:`${Re}: nova tabela`,html:"",width:680,onOpen:h=>{let g=Yt(document,c,{temas:s,estilos:n,existe:!!a,sujeira:i?.sujeira,selecionadas:d.length,posicao:Me(t),posicaoFlutua:Me(t)&&!Do(t)});u=g.ler,h[0].append(g.raiz)},buttons:[{text:a?"Aplicar":"Inserir tabela",primary:!0,click:h=>{let g=u?.();if(g){try{if(!Tr(t,a,g,d)){J("N\xE3o foi poss\xEDvel inserir a tabela neste ponto do documento.");return}}catch(y){console.error("[SEIPro/tabela-colunas]",y),J("N\xE3o foi poss\xEDvel aplicar as larguras. Detalhes no console do navegador.");return}try{h.dialog("close")}catch{}try{t.editing.view.focus()}catch{}}}},{text:"Cancelar",click:h=>{try{h.dialog("close")}catch{}}}]})}var kr=new WeakSet;function Wa(e,o){if(!Ke(o))return;let t=qt(e);Tt(o,t),zt(e);let a=window.SeiProEditorAdapter;kr.has(o)||typeof a?.addContextMenu!="function"||(kr.add(o),e.addEventListener("mousedown",r=>{St(o,r)&&r.preventDefault()},!0),a.addContextMenu(o,r=>Pt(o,r,t)))}function Ga(e){let o=()=>{for(let r of Array.from(e.querySelectorAll(".ck-editor__editable"))){let n=r.ckeditorInstance;if(n){try{Oo(n)}catch(s){console.warn("[SEIPro/tabela-colunas] zebra pela 1a coluna",s)}try{Wa(e,n)}catch(s){console.warn("[SEIPro/tabela-colunas] bloqueio de c\xE9lula",s)}}}};o();let t=!1,a=new MutationObserver(()=>{t||(t=!0,setTimeout(()=>{t=!1,o()},300))});a.observe(e.documentElement,{childList:!0,subtree:!0}),setTimeout(()=>a.disconnect(),6e4)}window.getTabelaColunasButtom=Va;window.SeiProEditorAdapter?.registerFeature?.({id:"tabela-colunas"});or(document);Ga(document);})();
