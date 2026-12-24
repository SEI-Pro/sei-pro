/* GERADO por envio-documentos/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{var go=`/*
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
`;var vo=`/* Envio de documentos: a janela usa os tokens --spro-* de sei-comum/src/ui/base.css (anexado antes deste arquivo). */
.spro-env-lista {
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
  max-height: 46vh;
  overflow: auto;
}
.spro-env-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto auto;
  align-items: center;
  gap: 4px 10px;
  padding: 8px 10px;
  background: var(--spro-fundo-2);
  border: 1px solid var(--spro-borda);
  border-radius: var(--spro-raio);
}
.spro-env-item[draggable="true"] {
  cursor: grab;
}
.spro-env-nome {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 550;
}
.spro-env-tamanho,
.spro-env-estado {
  color: var(--spro-suave);
  font-size: 12px;
  white-space: nowrap;
}
.spro-env-estado.ok {
  color: var(--spro-ok);
}
.spro-env-estado.incerto,
.spro-env-item[data-estado="incerto"] .spro-env-mensagem {
  color: var(--spro-aviso, #b45309);
}
.spro-env-item[data-estado="incerto"] .spro-env-mensagem {
  white-space: normal;
}
.spro-env-estado.erro {
  color: var(--spro-perigo);
}
.spro-env-progresso {
  grid-column: 1 / -1;
  width: 100%;
  height: 6px;
}
.spro-env-mensagem {
  grid-column: 1 / -1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--spro-suave);
  font-size: 12px;
}
.spro-env-item[data-estado="erro"] .spro-env-mensagem {
  color: var(--spro-perigo);
  white-space: normal;
}
.spro-env-acoes {
  display: inline-flex;
  gap: 2px;
}
.spro-env-aviso {
  padding: 8px 10px;
  color: var(--spro-texto);
  background: var(--spro-destaque-suave);
  border-radius: var(--spro-raio);
}
.spro-env-processos p {
  margin: 0 0 6px;
}
.spro-env-numeros {
  display: grid;
  gap: 2px;
  max-height: 22vh;
  margin: 0;
  padding: 0 0 0 18px;
  overflow: auto;
  font-family: var(--spro-mono);
  font-size: 12px;
}
.spro-env-numeros li.pendente {
  color: var(--spro-perigo);
}
.spro-env-numeros li.certo {
  color: var(--spro-ok);
}
.spro-env-pergunta {
  display: grid;
  gap: 8px;
  padding: 10px;
  border: 1px solid var(--spro-destaque);
  border-radius: var(--spro-raio);
}
.spro-env-pergunta p {
  margin: 0;
}
.spro-env-pergunta-botoes {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
.spro-env-zona {
  position: fixed;
  inset: 8px;
  z-index: 2147483000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  text-align: center;
  font: 600 15px / 1.35 var(--spro-fonte, system-ui, sans-serif);
  color: var(--spro-destaque, #1f5fbf);
  background: color-mix(in srgb, var(--spro-fundo, #fff) 88%, var(--spro-destaque, #1f5fbf));
  border: 2px dashed var(--spro-destaque, #1f5fbf);
  border-radius: 12px;
  pointer-events: none;
}
.spro-env-botao {
  cursor: pointer;
  color: #2f6fb5;
}
.spro-env-botao[hidden] {
  display: none;
}
`;function le(o){let e=o.head?.querySelector(":scope > meta");return!!e&&e.getAttribute("name")==="seipro-modulo"}function ho(o,e){return le(o)?e.SEIPRO_MODULO===void 0:!1}function pe(o){try{return!!o.getItem("darkModePro")}catch{return!1}}function de(o){let e=o.documentElement?.getAttribute("data-spro-tema");return e==="claro"||e==="escuro"?e:null}function xo(o,e){let r=de(o);return r?r==="escuro":pe(e)}function u(o,e={},...r){let t=document.createElement(o);for(let[n,a]of Object.entries(e))a===void 0||a===!1||(typeof a=="function"?t.addEventListener(n.replace(/^on/,""),a):a===!0?t.setAttribute(n,""):n==="class"?t.className=a:n==="value"&&o==="textarea"?t.value=a:t.setAttribute(n,a));for(let n of r)n!=null&&n!==!1&&t.append(n);return t}var k={fill:"currentColor",stroke:"none"},bo="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",Ao={estrela:[["path",{d:bo}]],estrelaCheia:[["path",{d:bo,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...k}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...k}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...k}],["circle",{cx:"12",cy:"12",r:"1.4",...k}],["circle",{cx:"19",cy:"12",r:"1.4",...k}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...k}],["circle",{cx:"15",cy:"6",r:"1.3",...k}],["circle",{cx:"9",cy:"12",r:"1.3",...k}],["circle",{cx:"15",cy:"12",r:"1.3",...k}],["circle",{cx:"9",cy:"18",r:"1.3",...k}],["circle",{cx:"15",cy:"18",r:"1.3",...k}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},dr=Object.keys(Ao);function I(o,e=18,r=document){let t="http://www.w3.org/2000/svg",n=r.createElementNS(t,"svg"),a={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[i,s]of Object.entries(a))n.setAttribute(i,s);for(let[i,s]of Ao[o]){let c=r.createElementNS(t,i);for(let[p,m]of Object.entries(s))c.setAttribute(p,m);n.append(c)}return n}function ue(o){return o===void 0?[]:"rotulo"in o?[o]:[...o]}function Eo(o){let e=[...o.querySelectorAll("dialog[open]")],r=!0;return e.filter(a=>{try{return a.matches(":modal")}catch{return r=!1,!1}}).at(-1)??(r?void 0:e.at(-1))??o.body??o.documentElement}function yo(o,e,r,t,n){let a=o.body??o.documentElement;for(let f of[a,...o.querySelectorAll("dialog")])for(let E of[...f.children])E.classList.contains("spro-aviso")&&E.remove();let i=u("div",{class:"spro-aviso",role:"status"},I("check",16),u("span",{},e),...ue(r).map(f=>u("button",{type:"button",onclick:()=>{i.remove(),f.fazer()}},f.rotulo)));i.setAttribute("popover","manual");let s=()=>{try{i.showPopover?.()}catch{}},c=Date.now()+t,p=()=>{let f=Eo(o);f.append(i),s(),f.localName==="dialog"&&f.addEventListener("close",()=>{if(!(!m||!f.contains(i))){if(n&&Eo(o).localName!=="dialog"&&n(e,r,Math.max(0,c-Date.now()))){m=!1,i.remove();return}p()}},{once:!0})},m=!0;return p(),setTimeout(()=>{m=!1,i.remove()},t),i}function j(o,e=o.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:e,status:200,get html(){return o.documentElement.outerHTML},doc:o}}function wo(){try{return window.top?.document??document}catch{return document}}function W(o,e){let r=o;if(typeof o=="string"){if(!o.trim())return;try{r=JSON.parse(o)}catch{return}}return!Array.isArray(r)||r.length===0?void 0:r.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===e)?.value}function K(o,e){let r=W(o,e);return!(r===!1||r===0||r==="")}function So(o,e){let r=W(o,e);return r===!0||r===1||r==="1"}function to(o,e){let r=W(o,e);return typeof r=="string"?r.trim():""}function Po(o){let e={},r=to(o,"newdocname");r&&(e.tipoPadrao=r);let t=K(o,"newdocformat")?to(o,"newdocformat"):"";t.includes("digitalizado")&&(e.digitalizado=!0,t.includes("_")&&(e.tipoConferencia=t.split("_")[1]??"")),e.nivelPublico=K(o,"newdocnivel");let n=to(o,"newdocsigilo");if(n.includes("|")){let[a="",i=""]=n.split("|");e.hipoteseLegal=a,e.nivelAcesso=i}return{ligado:K(o,"uploaddocsexternos"),ordenarAntes:So(o,"sortbeforeupload"),opcoes:e}}var d=class extends Error{codigo;detalhe;constructor(e,r,t){super(r),this.name="ErroSei",this.codigo=e,this.detalhe=t}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function Y(o){if(o instanceof d)return o;if(o instanceof DOMException&&o.name==="AbortError")return new d("CANCELADO","Opera\xE7\xE3o cancelada.");let e=o instanceof Error?o.message:String(o);return new d("SEI_REDE",`Falha ao falar com o SEI: ${e}`)}var me={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function M(o){return o.includes("&")?o.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(e,r)=>{let t=r[0]==="#"?r[1]==="x"||r[1]==="X"?parseInt(r.slice(2),16):parseInt(r.slice(1),10):me[r];return t===void 0||Number.isNaN(t)?e:String.fromCodePoint(t)}):o}var Oo={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var Do=null;function Z(o){return Do?Do(o):new DOMParser().parseFromString(o,"text/html")}function O(o){return(o?.textContent??"").replace(/\s+/g," ").trim()}var fe={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function no(o,e){let r=o[e],t="";for(e+=1;e<o.length;){let n=o[e];if(n==="\\"){let a=o[e+1];if(a==="u"&&/^[0-9a-fA-F]{4}$/.test(o.slice(e+2,e+6))){t+=String.fromCharCode(parseInt(o.slice(e+2,e+6),16)),e+=6;continue}t+=fe[a]??a,e+=2;continue}if(n===r)return[t,e+1];t+=n,e+=1}return[t,e]}function ao(o,e){let r=[],t=e;for(;t<o.length;){let n=o[t];if(n===")")return[r,t+1];if(n===","||/\s/.test(n)){t+=1;continue}if(n==='"'||n==="'"){let[s,c]=no(o,t);r.push(s),t=c;continue}let a=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(o.slice(t,t+32));if(a){let s=a[1];r.push(s==="null"?null:s==="true"?!0:s==="false"?!1:Number(s)),t+=s.length;continue}let i=0;for(;t<o.length;){let s=o[t];if(s==="(")i+=1;else if(s===")"){if(i===0)break;i-=1}else if(s===","&&i===0)break;t+=1}r.push(null)}return[r,t]}function w(o){return typeof o=="string"?M(o):o==null?"":String(o)}var ge=/controlador(?:_ajax)?\.php\?acao=[^"'\s<>\\]*?infra_hash=[0-9a-f]{64,192}/g;function R(o){let e=new Set;for(let r of o.replace(/&amp;/g,"&").matchAll(ge))e.add(r[0]);return[...e]}function q(o){let e=o.indexOf("?");return new URLSearchParams(e>=0?o.slice(e+1):"")}function G(o,e,r={}){let t=Array.isArray(o)?o:R(o);for(let n of t){let a=q(n),i=a.get("acao")??"";if(!(typeof e=="string"?i!==e:!e.test(i))&&Object.entries(r).every(([s,c])=>a.get(s)===c))return n}return null}function Mo(o,e){let r=[...o.doc.querySelectorAll("#infraMenu a[href], #main-menu a[href], .infraMenu a[href]")].map(i=>i.getAttribute("href")??"").join(`
`),t=R(r).filter(i=>q(i).get("acao")===e),a=(t.length?t:R(o.html).filter(i=>q(i).get("acao")===e)).sort((i,s)=>[...q(i).keys()].length-[...q(s).keys()].length)[0];if(!a)throw new d("SEI_ACAO_INDISPONIVEL",`O menu do SEI n\xE3o oferece "${e}" para este usu\xE1rio.`);return a}function ve(o){let e=new Map;for(let r of o.matchAll(/Nos\[(\d+)\]\s*=\s*new\s+infraArvoreNo\(/g)){let[t]=ao(o,r.index+r[0].length);e.set(Number(r[1]),{indice:Number(r[1]),args:t,props:{}})}for(let r of o.matchAll(/Nos\[(\d+)\]\.(\w+)\s*=\s*(['"])/g)){let t=e.get(Number(r[1]));if(!t)continue;let[n]=no(o,r.index+r[0].length-1);t.props[r[2]]=n}return[...e.values()].sort((r,t)=>r.indice-t.indice)}function he(o){let e=[];for(let r of o.matchAll(/new\s+infraArvoreAcao\(/g)){let[t]=ao(o,r.index+r[0].length);e.push({tipo:w(t[0]),idPai:w(t[2]),href:w(t[3]),titulo:w(t[5]),icone:w(t[6]),extra:t[8]==null?void 0:w(t[8])})}return e}function Io(o,e){let r=o.find(i=>i.tipo==="NIVEL_ACESSO"&&i.idPai===e);if(!r)return{nivel:"publico"};let[t,...n]=r.titulo.split(`
`);return{nivel:/sigilos/i.test(t)||/sigiloso/.test(r.icone)?"sigiloso":"restrito",hipotese:n.join(" ").trim()||void 0}}function ko(o){return[...new Set([...o.matchAll(/<img[^>]*\btitle="([^"]+)"/g)].map(e=>w(e[1])))]}function qo(o){return[...new Set([...o.matchAll(/onclick=\\?"([A-Za-z_]\w*)\(/g)].map(e=>e[1]))]}var xe=/\s*\(\d{5,}\)\s*$/;function be(o,e){return o.filter(r=>r.args[0]==="DOCUMENTO").map(r=>{let t=w(r.args[1]),n=w(r.args[5]),a=w(r.args[7]),i=(r.props.src??"").replace(/&amp;/g,"&"),s=e.find(f=>f.tipo==="ASSINATURA"&&f.idPai===t),{nivel:c,hipotese:p}=Io(e,t),m=(/documento_([a-z0-9]+)\.svg/.exec(a)?.[1]??"interno").replace("cancelado","interno");return{id:t,numero:w(r.args[15])||(/\((\d{5,})\)\s*$/.exec(n)?.[1]??""),titulo:n.replace(xe,""),rotulo:n,icone:a,pasta:r.args[2]&&String(r.args[2]).startsWith("PASTA")?String(r.args[2]):null,externo:/documento_download_anexo/.test(i)||!/documento_interno|documento_cancelado|formulario|email/.test(a),formato:m,nivel:c,hipotese:p,assinado:!!s,assinaturas:s?s.titulo.split(`
`).slice(1).filter(Boolean):[],cancelado:/documento_cancelado/.test(a),unidadeGeradora:e.find(f=>f.tipo==="UNIDADE_GERADORA"&&f.idPai===t)?.extra,link:w(r.args[3]).replace(/&amp;/g,"&"),src:i,acoes:R(r.props.acoes??""),botoes:ko(r.props.acoes??""),funcoes:qo(r.props.acoes??"")}})}function X(o){let e=o.html,r=ve(e),t=he(e),n=r.find(c=>c.args[0]==="PROCESSO");if(!n)throw new d("SEI_VERSAO_NAO_SUPORTADA","A \xE1rvore do processo n\xE3o tem o n\xF3 do processo.");let a=w(n.args[1]),i=Io(t,a),s=be(r,t);return{idProcedimento:a,protocolo:w(n.args[5])||w(n.args[15]),tipo:w(n.args[6]),nivel:i.nivel,hipotese:i.hipotese,marcadores:t.filter(c=>c.tipo==="MARCADOR"&&c.idPai===a).map(c=>c.titulo.replace(/^Marcador\n/,"").replace(/\n/g," \u2014 ")),documentos:s,acoesProcesso:R(n.props.acoes??""),botoesProcesso:ko(n.props.acoes??""),funcoesProcesso:qo(n.props.acoes??""),linkProcesso:w(n.args[3]).replace(/&amp;/g,"&"),sinais:t.filter(c=>c.idPai===a),links:R(e),pagina:o}}async function Lo(o,e,r){let t=await o.obter(e,r);if(!/acao=procedimento_visualizar/.test(t.url)){let n=t.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!n)throw new d("SEI_NAO_ENCONTRADO","N\xE3o foi poss\xEDvel abrir a \xE1rvore do processo.");t=await o.obter(n,r)}if(/infraArvoreNo\("PASTA"/.test(t.html)){let n=G(t.html,"procedimento_visualizar")&&R(t.html).find(a=>/abrir_pastas=1/.test(a));n&&(t=await o.obter(n,r))}return X(t)}function Q(o,e,r){if(r){let t=o.documentos.find(n=>n.id===r);return t?G(t.acoes,e):null}return G(o.acoesProcesso,e)??G(o.links,e,{id_procedimento:o.idProcedimento})}var To="\xA5",so="\xB1";function Co(o){return o.map(e=>`${e.id}${so}${e.texto}`).join(To)}function Ae(o){return o?o.split(To).map(e=>{let[r,...t]=e.split(so);return{id:r,texto:t.join(so)}}):[]}function _o(o){let e=[];for(let r of o.matchAll(/new\s+infraLupaSelect\(\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g))e.push([r[1],r[2]]);return e}var N=class o{constructor(e,r,t){this.http=e;this.pagina=r;this.elemento=t,this.id=t.id,this.action=(t.getAttribute("action")??"").replace(/&amp;/g,"&"),this.campos=Ee(t),this.sincronizarLupas()}id;action;campos;elemento;static async abrir(e,r,t,n){let a=await e.obter(r,n);return o.de(a,t,e)}static de(e,r,t=null){let n=e.doc.querySelector(r);if(!n)throw new d("SEI_VERSAO_NAO_SUPORTADA",`A tela do SEI n\xE3o tem o formul\xE1rio esperado (${r}).`,O(e.doc.querySelector("title")));return new o(t,e,n)}pares(){return this.campos.map(e=>[e.nome,e.valor])}valor(e){return this.campos.find(r=>r.nome===e)?.valor}tem(e){return this.elemento.querySelector(`[name="${e}"]`)!==null||this.campos.some(r=>r.nome===e)}opcoes(e){let r=this.elemento.querySelector(`select[name="${e}"], select#${No(e)}`);return r?[...r.querySelectorAll("option")].map(t=>({valor:t.getAttribute("value")??O(t),texto:O(t),selecionada:t.hasAttribute("selected")})):[]}definir(e){for(let[r,t]of Object.entries(e)){if(t===void 0)continue;if(t===null){this.campos=this.campos.filter(a=>a.nome!==r);continue}let n=this.campos.find(a=>a.nome===r);n?n.valor=t:this.campos.push({nome:r,valor:t})}return this}escolher(e,r){let t=this.opcoes(e),n=io(r),a=t.find(i=>i.valor===r)??t.find(i=>io(i.texto)===n)??Ro(t.filter(i=>io(i.texto).includes(n)));if(!a)throw new d("ARGUMENTO_INVALIDO",`"${r}" n\xE3o \xE9 uma op\xE7\xE3o de ${e}.`,t.slice(0,40).map(i=>i.texto).join(" | "));return this.definir({[e]:a.valor}),a}linhas(e){return[...this.elemento.querySelectorAll(`${e} tr`)].filter(r=>r.querySelector("input[type=checkbox]"))}itensLupa(e){let r=this.hiddenDaLupa(e);return r?Ae(this.valor(r)??""):[]}definirLupa(e,r){let t=this.hiddenDaLupa(e);if(!t)throw new d("SEI_VERSAO_NAO_SUPORTADA",`A lupa ${e} n\xE3o existe nesta tela.`);return this.definir({[t]:Co(r)}),this.campos=this.campos.filter(n=>n.nome!==e&&n.nome!==`${e}[]`),this}async enviar(e={}){if(!this.http)throw new d("SEI_RESPOSTA_INESPERADA","Formul\xE1rio sem transporte HTTP.");if(!this.action)throw new d("SEI_VERSAO_NAO_SUPORTADA",`O formul\xE1rio ${this.id} n\xE3o tem action.`);let r=this.pares();e.botao&&r.push(this.botaoDeEnvio(e.botao));let t=await this.http.enviar(this.action,r,e);if(e.sucesso&&!e.sucesso(t))throw new d("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o confirmou ${e.operacao??"a opera\xE7\xE3o"}.`,`${O(t.doc.querySelector("title"))} \u2014 ${t.url.replace(/infra_hash=\w+/,"infra_hash=\u2026")}`);return t}botaoDeEnvio(e){let r=this.elemento.querySelector(`[name="${e}"]`)??Ro([...this.elemento.querySelectorAll('button[type="submit"][name^="sbm"], input[type="submit"][name^="sbm"]')]);return r?[r.getAttribute("name")??e,r.getAttribute("value")??O(r)??e]:[e,e]}hiddenDaLupa(e){let r=_o(this.pagina.html).find(([t])=>t===e);return r?r[1]:null}sincronizarLupas(){for(let[e,r]of _o(this.pagina.html)){let t=this.elemento.querySelector(`select#${No(e)}`);if(!t)continue;let n=[...t.querySelectorAll("option")].map(a=>({id:a.getAttribute("value")??"",texto:O(a)}));(this.valor(r)??"")||this.definir({[r]:Co(n)}),this.campos=this.campos.filter(a=>a.nome!==e&&a.nome!==`${e}[]`)}}};function Ee(o){let e=[];for(let r of o.querySelectorAll("input, select, textarea")){let t=r.getAttribute("name");if(!t||r.hasAttribute("disabled"))continue;let n=r.tagName.toLowerCase();if(n==="input"){let a=(r.getAttribute("type")??"text").toLowerCase();if(["submit","button","image","reset","file"].includes(a)||(a==="checkbox"||a==="radio")&&!r.hasAttribute("checked"))continue;e.push({nome:t,valor:r.getAttribute("value")??(a==="checkbox"||a==="radio"?"on":"")})}else if(n==="textarea")e.push({nome:t,valor:r.textContent??""});else{let a=[...r.querySelectorAll("option")],i=a.filter(p=>p.hasAttribute("selected")),s=r.hasAttribute("multiple"),c=i.length?i:!s&&a.length?[a[0]]:[];for(let p of c)e.push({nome:t,valor:p.getAttribute("value")??O(p)})}}return e}function io(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function Ro(o){return o.length===1?o[0]:void 0}function No(o){return o.replace(/([^\w-])/g,"\\$1")}var ye={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function co(o,e="texto"){let r="";for(let t of o){let n=t.codePointAt(0);if(n<=255){r+=t;continue}let a=ye[t];if(e==="html"){r+=a===""?"":`&#${n};`;continue}if(a!==void 0){r+=a;continue}let i=t.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");r+=[...i].every(s=>s.codePointAt(0)<=255)?i:""}return r}var we=/[A-Za-z0-9\-_.*]/;function zo(o){let e="";for(let r of o)r===" "?e+="+":we.test(r)?e+=r:e+="%"+r.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return e}function $o(o,e={}){return o.map(([r,t])=>{let n=e[r]??"texto";return`${zo(co(r))}=${zo(co(t??"",n))}`}).join("&")}function Fo(o){let e=r=>encodeURIComponent(co(r)).replace(/%20/g,"+");return o.map(([r,t])=>`${e(r)}=${e(t??"")}`).join("&")}var Ho="application/x-www-form-urlencoded";function lo(o){let e=o instanceof Uint8Array?o:new Uint8Array(o),r=[],t=16384;for(let n=0;n<e.length;n+=t){let a=e.subarray(n,n+t),i=new Array(a.length);for(let s=0;s<a.length;s+=1)i[s]=Oo[a[s]]??a[s];r.push(String.fromCharCode(...i))}return r.join("")}var Uo="application/x-www-form-urlencoded; charset=ISO-8859-1";function Vo(o,e,r){let t=null;return{url:o,status:e,html:r,get doc(){return t??=Z(r)}}}function Bo(o,e={}){if(/\/login\.php/i.test(o.url)||/[?&]acao=(?:infra_)?sair\b/.test(o.url))throw new d("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(o.status>=500)throw new d("SEI_EXCECAO",`O SEI respondeu com erro ${o.status}.`);if(o.html.includes('id="divInfraExcecao"')){let r=o.doc.querySelector("#divInfraExcecao");if(r){let t=O(r);throw new d("SEI_EXCECAO",t||"O SEI exibiu uma p\xE1gina de erro.",t)}}if(!e.aceitarValidacao&&o.html.includes("txaInfraValidacao")){let r=o.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(r)throw new d("SEI_VALIDACAO",r,r)}return o}function jo(o,e={}){let r=new URL(".",o),t=e.fetch??((...g)=>fetch(...g)),n=Math.max(1,e.concorrencia??3),a=0,i=[];async function s(g){a>=n&&await new Promise(x=>i.push(x)),a+=1;try{return await g()}finally{a-=1,i.shift()?.()}}let c=g=>new URL(g.replace(/&amp;/g,"&"),r).href;async function p(g,x,h){return s(async()=>{try{let b=await t(c(g),{credentials:"same-origin",redirect:"follow",...x,signal:h.sinal}),P=lo(await b.arrayBuffer());return Bo(Vo(b.url||c(g),b.status,P),h)}catch(b){throw Y(b)}})}async function m(g,x={}){return s(async()=>{try{let h=await t(c(g),{credentials:"same-origin",redirect:"follow",signal:x.sinal}),b=new Uint8Array(await h.arrayBuffer()),P=(h.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();P==="text/html"&&Bo(Vo(h.url||c(g),h.status,lo(b)),x);let y=h.headers?.get("content-disposition")??"",v=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(y)?.[1]??/filename="?([^";]+)"?/i.exec(y)?.[1]??"");return{bytes:b,tipo:P,nome:v}}catch(h){throw Y(h)}})}let f=9e5;function E(g,x,h,b){return new Promise((P,y)=>{let v=new XMLHttpRequest;v.open("POST",g,!0),v.withCredentials=!0,v.timeout=f;let $=()=>v.abort();b.sinal?.addEventListener("abort",$,{once:!0});let A=()=>b.sinal?.removeEventListener("abort",$);v.upload.addEventListener("progress",B=>{B.lengthComputable&&b.aoProgredir?.(B.loaded,B.total)}),v.addEventListener("load",()=>{A(),/login\.php/.test(v.responseURL??"")?y(new d("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI acabou durante o envio do arquivo.")):v.status>=200&&v.status<300?P(v.responseText):y(new d("SEI_REDE",`O SEI respondeu ao upload com o c\xF3digo ${v.status}.`))}),v.addEventListener("error",()=>{A(),y(new d("SEI_REDE","N\xE3o foi poss\xEDvel enviar o arquivo ao SEI."))}),v.addEventListener("timeout",()=>{A(),y(new d("SEI_REDE","O envio do arquivo demorou demais e foi interrompido."))}),v.addEventListener("abort",()=>{A(),y(new d("CANCELADO","Envio cancelado."))});let V=new FormData;V.append("filArquivo",x,h),v.send(V)})}async function S(g,x,h,b={}){if(b.sinal?.aborted)throw new d("CANCELADO","Envio cancelado.");try{return await(e.enviarArquivo??E)(c(g),x,h,b)}catch(P){throw Y(P)}}return{base:r,absoluta:c,baixar:m,enviarArquivo:S,obter:(g,x={})=>p(g,{method:"GET"},x),enviar:(g,x,h={})=>p(g,h.utf8?{method:"POST",headers:{"Content-Type":Ho},body:Fo(x)}:{method:"POST",headers:{"Content-Type":Uo},body:$o(x,h.modos)},h)}}function Se(o){let e=/Sistema Eletr(?:\u00F4|&ocirc;|\\u00F4)nico de Informa[^"]*?Vers(?:\u00E3|&atilde;)o\s*([\d.]+)/i.exec(o);return e?e[1]:/\.(?:js|svg|css)\?(\d+\.\d+\.\d+)-/.exec(o)?.[1]??""}function Pe(o){let e=o.doc.querySelector("#lnkInfraUnidade")?.getAttribute("onclick")??"",r=/infra_unidade_atual=(\d+)/.exec(e)?.[1];if(r)return r;let t=/[?&]infra_unidade_atual=(\d+)/.exec(o.url)?.[1];return t||(o.doc.querySelector("#selInfraUnidades option[selected]")?.getAttribute("value")??"")}function Oe(o){let e=o.doc,r=e.querySelector("#lnkInfraUnidade"),t=e.querySelector("#lnkUsuarioSistema")?.getAttribute("title")??"",[,n="",a="",i=""]=/^(.*?)\s*\(([^/)]+)(?:\/([^)]+))?/.exec(t)??[],s=Se(o.html);return{host:new URL(o.url).host,versao:s,maior:Number(s.split(".")[0])||0,unidade:{id:Pe(o),sigla:O(r)||O(e.querySelector("#selInfraUnidades option[selected]")),nome:r?.getAttribute("title")??""},usuario:{nome:n.trim(),login:a.trim(),orgao:i.trim()}}}var De=3e4,H=class{constructor(e,r=null,t){this.paginaViva=r;this.http=jo(e,t)}http;paginaBase=null;arvores=new Map;localizados=new Map;base(){let e=this.paginaViva?.();if(e&&e.html.includes("frmProtocoloPesquisaRapida"))return e;if(this.paginaBase)return this.paginaBase;if(e)return e;throw new d("SEI_NAO_ENCONTRADO","Abra uma tela do SEI (por exemplo, Controle de Processos) nesta aba.")}contexto(){return Oe(this.base())}linkMenu(e){return Mo(this.base(),e)}async renovarBase(e){return this.paginaBase=await this.http.obter(this.linkMenu("procedimento_controlar"),e),this.arvores.clear(),this.localizados.clear(),this.paginaBase}async localizar(e,r){let t=e.trim();if(!t)throw new d("ARGUMENTO_INVALIDO","Informe o n\xFAmero do processo ou o n\xBA SEI do documento.");let n=this.localizados.get(t);if(n)return n;let a=N.de(this.base(),"#frmProtocoloPesquisaRapida",this.http);a.definir({txtPesquisaRapida:t});let i=await a.enviar(r);return this.guardarLocalizado(t,i)}async localizarPorLink(e,r,t){let n=e.trim(),a=this.localizados.get(n);if(a)return a;let i=q(r);if(i.get("acao")!=="procedimento_trabalhar"||!/^[0-9a-f]{64,192}$/.test(i.get("infra_hash")??""))return this.localizar(n,t);let s=await this.http.obter(r,t);return this.guardarLocalizado(n,s)}guardarLocalizado(e,r){let t=q(r.url);if(t.get("acao")!=="procedimento_trabalhar")throw new d("SEI_NAO_ENCONTRADO",`Nada encontrado no SEI para "${e}", ou voc\xEA n\xE3o tem acesso a ele.`);let n=r.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!n)throw new d("SEI_VERSAO_NAO_SUPORTADA","A tela do processo n\xE3o trouxe a \xE1rvore.");let i=q(M(n)).get("id_procedimento")??"",s=t.get("id_protocolo")??"",c={idProcedimento:i,idDocumento:s&&s!==i?s:void 0,linkArvore:M(n),linkProcesso:r.url};return this.localizados.set(e,c),c}async arvore(e,r={}){let t=await this.localizar(e,r),n=this.arvores.get(t.idProcedimento);if(n&&!r.forcar&&Date.now()-n.quando<De)return n.arvore;let a=await Lo(this.http,t.linkArvore,r);return this.arvores.set(t.idProcedimento,{quando:Date.now(),arvore:a}),a}invalidar(e){e?this.arvores.delete(e):this.arvores.clear()}esquecer(e){this.localizados.delete(e.trim())}async ajax(e,r,t){let n=await this.http.enviar(e,r,{...t,aceitarValidacao:!0}),a=[];for(let i of n.html.matchAll(/<option[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>/g))a.push({id:M(i[1]),texto:M(i[2]).trim()});for(let i of n.html.matchAll(/<item\s+([^>]*)>/g)){let s=Z(`<i ${i[1]}></i>`).querySelector("i");a.push({id:s?.getAttribute("id")??"",texto:s?.getAttribute("descricao")??s?.getAttribute("complemento")??""})}return a.filter(i=>i.id&&i.id!=="null")}};var Go={0:"P\xFAblico",1:"Restrito",2:"Sigiloso"};function Me(o){let e="",r=[],t="",n="";for(let i of o.html.split(`
`)){if(e===""&&/new\s+infraUpload\s*\(/i.test(i)){let s=/new\s+infraUpload\s*\(([^)]+)\)/i.exec(i);if(s){let c=[...s[1].matchAll(/(['"])([^'"]*)\1/g)].map(m=>m[2]),p=c.find(m=>m.includes("acao=documento_upload"))??c[1];p&&(e=M(p))}}if(/arrExt\s*\[/.test(i)){let s=/nome\s*:\s*["']([^"']+)["']/.exec(i)?.[1]??i.split('"')[1],c=Number(/tamanho\s*:\s*(\d+)/.exec(i)?.[1]??0);s&&r.push({extensao:s.toLowerCase().replace(/^\./,""),maxMb:c})}if(i.includes("objTabelaAnexos.adicionar(")){let s=/['"]([^'"]*)['"]\s*,\s*['"]([^'"]*)['"]\s*\]\s*\)/.exec(i);s&&(t=s[1],n=s[2])}}if(!e)return null;let a=[...o.doc.querySelectorAll("#frmDocumentoCadastro #selSerie option")].map(i=>({nome:O(i),valor:i.getAttribute("value")??""})).filter(i=>i.nome!=="");return{urlUpload:e,extensoes:r,usuario:t,unidade:n,series:a}}function Ie(o){return po(o).replace(/[&/\\#+()$~%'":*?<>{}\u00B1\u00A5]/g,"_").replace(/[^\u0000-\u00FF]/g,"_")}function po(o){return o.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}function T(o){return po(o.trim().toLowerCase().replace(/[_:]/g," "))}function ke(o,e,r,t){if(o.length===0)return null;if(r){let i=o.find(s=>s.valor===r);if(i)return i}let n=T(e),a=o.find(i=>{let s=T(i.nome);return s.length>0&&n.startsWith(s)});if(a)return a;if(t){let i=o.find(s=>T(s.nome)===T(t));if(i)return i}return o.find(i=>T(i.nome)==="anexo")??(o.length===1?o[0]:null)}var Xo={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\xA0":" ","\u2007":" ","\u2008":" ","\u2009":" ","\u200A":" ","\u202F":" ","\u200B":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2190":"<-","\u2192":"->","\u2264":"<=","\u2265":">="};function qe(o){return o.normalize("NFC").replace(/[\s\S]/g,e=>{if(Object.prototype.hasOwnProperty.call(Xo,e))return Xo[e];if(e.charCodeAt(0)<256)return e;let r=po(e);return[...r].every(t=>t.charCodeAt(0)<256)?r:""})}function Le(o,e){let r=T(e);if(r.length===0)return 0;let t=Math.min(o.length,e.length+8);for(let n=1;n<=t;n+=1){if(T(o.slice(0,n))!==r)continue;let a=o.charAt(n);if(a===""||/[\s._-]/.test(a))return n}return 0}function Ce(o,e){let r=o.normalize("NFC"),t=Le(r,e);t>0&&(r=r.slice(t).trim());let n=r.lastIndexOf(".");return n>0&&(r=r.substring(0,n)),r=qe(r),r.length>50&&(r=r.replace(/^(.{50}[^\s]*).*/,"$1")),r.length>50&&(r=r.substring(0,49)),r.trim()}function _e(o){let e=r=>String(Math.round(r*100)/100);return o>1099511627776?`${e(o/1099511627776)} Tb`:o>1073741824?`${e(o/1073741824)} Gb`:o>1048576?`${e(o/1048576)} Mb`:`${e(o/1024)} Kb`}var Re="\xB1";function Ne(o,e,r){let[t,n,,a,i]=o;return[t,n,i,a,_e(parseInt(a,10)),e,r].join(Re)}var Te=/^[\w.-]{6,}$/;function ze(o,e){let r=o.trim().split("#");if(/<(?:html|!doctype|body|form|script)\b/i.test(o)&&/(?:login\.php|pwdSenha|txtUsuario)/i.test(o))throw new d("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI acabou durante o envio do arquivo.");let[t="",,,n="",a=""]=r;if(r.length<5||!Te.test(t)||!/^\d+$/.test(n)||/</.test(a))throw new d("SEI_RESPOSTA_INESPERADA",`O SEI recusou o arquivo ${e}.`,o.replace(/<[^>]*>/g," ").trim().slice(0,160));return r}function $e(o){let e=String(o.getDate()).padStart(2,"0"),r=String(o.getMonth()+1).padStart(2,"0");return`${e}/${r}/${o.getFullYear()}`}function Fe(o){return/[?&]acao_origem=documento_receber\b/.test(o)&&/[?&]acao=(?:arvore_visualizar|procedimento_visualizar)\b/.test(o)}function He(o){return/[?&]id_documento=(\d+)/.exec(o)?.[1]??null}function Ue(o){let e=o.lastIndexOf(".");return e>0?o.slice(e+1).toLowerCase():""}function Ve(o,e,r){if(o.extensoes.length===0)return;let t=Ue(e),n=o.extensoes.find(a=>a.extensao===t);if(!n){let a=o.extensoes.map(i=>i.extensao).join(", ");throw new d("ARGUMENTO_INVALIDO",`O SEI deste \xF3rg\xE3o n\xE3o aceita arquivos ${t?`.${t}`:"sem extens\xE3o"} (aceitos: ${a}).`)}if(n.maxMb>0&&r>n.maxMb*1024*1024)throw new d("ARGUMENTO_INVALIDO",`O arquivo passa do tamanho m\xE1ximo de ${n.maxMb} MB para .${t}.`)}async function Be(o,e,r){let t=Q(e,"documento_escolher_tipo");if(!t)throw new d("SEI_ACAO_INDISPONIVEL",`N\xE3o \xE9 poss\xEDvel incluir documento no processo ${e.protocolo} (fechado na unidade?).`);let n=await o.http.obter(t,{sinal:r}),a=Jo(n,o.http);if(!a.direto&&!a.temExterno&&a.form){let p=a.form.valor("hdnFiltroSerie");p!==void 0&&p!=="T"&&(n=await a.form.definir({hdnFiltroSerie:"T"}).enviar({sinal:r}),a=Jo(n,o.http))}let i;if(a.direto)i=await o.http.obter(a.direto,{sinal:r});else if(a.temExterno&&a.form)i=await a.form.definir({hdnIdSerie:"-1"}).enviar({sinal:r});else throw new d("SEI_ACAO_INDISPONIVEL","Sua unidade n\xE3o pode incluir documento externo neste processo.");let s=N.de(i,"#frmDocumentoCadastro",o.http),c=Me(i);if(!c)throw new d("SEI_VERSAO_NAO_SUPORTADA","A tela de documento externo n\xE3o traz o endere\xE7o de envio do arquivo.");if(c.series.length===0)throw new d("SEI_ACAO_INDISPONIVEL","Nenhum tipo de documento externo dispon\xEDvel para sua unidade.");return{form:s,tela:c}}function Jo(o,e){let r=o.doc.querySelector("#tblSeries")??o.doc,t=r.querySelector('a[href*="acao=documento_receber"]'),n=t?M(t.getAttribute("href")??""):null,a=r.querySelector(`input[value="-1"], [onclick*="escolher(-1)"], [onclick*="escolher('-1')"]`)!==null,i=o.doc.querySelector("#frmDocumentoEscolherTipo")?N.de(o,"#frmDocumentoEscolherTipo",e):null;return{direto:n,temExterno:a,form:i}}async function Wo(o,e,r,t={aplicar:!0}){if(e.nivel==="sigiloso")throw new d("SEI_SIGILOSO","Processo sigiloso: o envio por aqui n\xE3o atua nele.");if(!o.http.enviarArquivo)throw new d("SEI_VERSAO_NAO_SUPORTADA","O transporte n\xE3o sabe enviar arquivos.");let{form:n,tela:a}=await Be(o,e,t.sinal),i=r.opcoes??{};Ve(a,r.nome,r.arquivo.size);let s=ke(a.series,r.nome,r.tipoId,i.tipoPadrao);if(!s){let A=r.escolherTipo?await r.escolherTipo(a.series):null;if(s=A?a.series.find(V=>V.valor===A)??null:null,!s)return{alvo:e.protocolo,mudancas:[],aplicado:!1,cancelado:!0,resumo:`${r.nome}: envio cancelado, tipo n\xE3o definido.`}}let c=Ce(r.nome,s.nome),p=i.hipoteseLegal!==void 0&&i.nivelAcesso!==void 0?[i.hipoteseLegal,i.nivelAcesso]:null,m=i.nivelPublico?"0":p?.[1]??"0",f=n.valor("rdoNivelAcesso")??m,E=$e(r.dataDoArquivo??new Date),S={alvo:e.protocolo,mudancas:[{campo:"Documento",antes:"",depois:`${s.nome}${c?` ${c}`:""}`},{campo:"Data do documento",antes:"",depois:E},{campo:"N\xEDvel de acesso",antes:"",depois:Go[f]??f}],aplicado:!1,resumo:""};if(!t.aplicar)return{...S,resumo:`Vai juntar ${r.nome} ao processo ${e.protocolo} como ${s.nome}.`};let g=await o.http.enviarArquivo(a.urlUpload,r.arquivo,Ie(r.nome),{sinal:t.sinal,aoProgredir:r.aoProgredir}),x=ze(g,r.nome),h=p?p[0]:n.valor("selHipoteseLegal")??"",b=f==="0"?"":h,P=i.digitalizado===!0,y=P?i.tipoConferencia??"":"";n.definir({selSerie:s.valor,hdnIdSerie:s.valor,rdoNivelAcesso:f,hdnStaNivelAcessoLocal:f,rdoFormato:P?"D":"N",hdnFlagDocumentoCadastro:"2",hdnIdHipoteseLegal:b,selHipoteseLegal:b,selTipoConferencia:y,hdnIdTipoConferencia:y,txaObservacoes:"",txtDataElaboracao:E,hdnAnexos:Ne(x,a.usuario,a.unidade)}),n.tem("txtNomeArvore")?n.definir({txtNomeArvore:c,txtNumero:""}):n.definir({txtNumero:c});let v;try{v=await n.enviar({sinal:t.sinal,operacao:`a inclus\xE3o do documento externo em ${e.protocolo}`,sucesso:A=>Fe(A.url)})}catch(A){throw o.invalidar(e.idProcedimento),A instanceof d&&!["SEI_SESSAO_EXPIRADA","SEI_VALIDACAO","SEI_EXCECAO","CANCELADO"].includes(A.codigo)?new d("SEI_RESULTADO_INCERTO",`O SEI pode ter criado o documento ${r.nome} em ${e.protocolo}: confira a \xE1rvore do processo antes de reenviar.`,A.message):A}o.invalidar(e.idProcedimento);let $=He(v.url)??"";return{...S,aplicado:!0,resumo:`${s.nome}${c?` ${c}`:""} juntado ao processo ${e.protocolo}.`,dados:{idDocumento:$}}}async function Ko(o,e,r){let t=q(e);if(t.get("acao")!=="procedimento_trabalhar"||!/^[0-9a-f]{64,192}$/.test(t.get("infra_hash")??""))throw new d("ARGUMENTO_INVALIDO","O link do processo n\xE3o \xE9 um link assinado do SEI.");let a=(await o.http.obter(e,{sinal:r})).doc.querySelector("#ifrArvore")?.getAttribute("src");if(!a)throw new d("SEI_ACAO_INDISPONIVEL","O SEI n\xE3o abriu o processo (sem acesso na unidade?).");return X(await o.http.obter(M(a),{sinal:r}))}function uo(o){return o instanceof d&&(o.codigo==="SEI_SESSAO_EXPIRADA"||o.codigo==="CANCELADO")}function je(o){return o instanceof Error&&o.message?o.message:"Falha desconhecida no envio."}async function oo(o){let e=o.receber??Wo,r=!1;for(let t of[...o.fila.itens])if(t.estado==="espera"){if(r||o.sinal?.aborted){t.estado="cancelado",t.mensagem="Envio interrompido.",o.callbacks.aoMudar(t);continue}t.estado="enviando",t.progresso=0,t.mensagem=void 0,o.callbacks.aoMudar(t);try{let n=await e(o.sei,o.arvore,{arquivo:t.arquivo,nome:t.arquivo.name,dataDoArquivo:t.arquivo.lastModified?new Date(t.arquivo.lastModified):void 0,tipoId:t.tipoId,opcoes:o.opcoes,escolherTipo:async a=>{let i=await o.callbacks.perguntarTipo(t,a);return i&&(t.tipoId=i),i},aoProgredir:(a,i)=>{t.progresso=i>0?a/i:0,o.callbacks.aoMudar(t)}},{aplicar:!0});t.estado=n.cancelado?"cancelado":"ok",t.progresso=n.cancelado?0:1,t.mensagem=n.resumo}catch(n){t.estado=n instanceof d&&n.codigo==="SEI_RESULTADO_INCERTO"?"incerto":"erro",t.mensagem=je(n),(uo(n)||o.sinal?.aborted)&&(r=!0)}o.callbacks.aoMudar(t)}return{processo:o.arvore.protocolo,arquivos:o.fila.itens.map(t=>({nome:t.arquivo.name,estado:t.estado,mensagem:t.mensagem}))}}var U=class{lista=[];proximo=1;get itens(){return this.lista}get tamanho(){return this.lista.length}adicionar(e){let r=[];for(let t of e)r.push({id:this.proximo++,arquivo:t,estado:"espera",progresso:0});return this.lista.push(...r),r}remover(e){this.lista=this.lista.filter(r=>r.id!==e)}mover(e,r){let t=this.lista.findIndex(i=>i.id===e),n=t+r;if(t<0||n<0||n>=this.lista.length)return;let[a]=this.lista.splice(t,1);a&&this.lista.splice(n,0,a)}colocarNo(e,r){let t=this.lista.findIndex(i=>i.id===e),n=this.lista.findIndex(i=>i.id===r);if(t<0||n<0||t===n)return;let[a]=this.lista.splice(t,1);a&&this.lista.splice(n,0,a)}item(e){return this.lista.find(r=>r.id===e)}reiniciar(){for(let e of this.lista)e.estado!=="ok"&&e.estado!=="incerto"&&(e.estado="espera",e.progresso=0,e.mensagem=void 0)}reiniciarTodos(){for(let e of this.lista)e.estado="espera",e.progresso=0,e.mensagem=void 0}};function Yo(o){if(o<1024)return`${o} B`;let e=["KB","MB","GB"],r=o/1024,t=0;for(;r>=1024&&t<e.length-1;)r/=1024,t++;return`${r>=100||Number.isInteger(r)?String(Math.round(r)):r.toFixed(1).replace(".",",")} ${e[t]}`}var Zo="spro-envio-estilo";function J(o,e){if(!e||o.getElementById(Zo))return;let r=o.createElement("style");r.id=Zo,r.textContent=e,(o.head??o.documentElement).append(r)}function z(o,e,r){return`${o} ${o===1?e:r}`}function Ge(o){if(o.erro)return`N\xE3o foi poss\xEDvel enviar: ${o.erro}`;let e=o.arquivos.filter(i=>i.estado==="ok").length,r=o.arquivos.filter(i=>i.estado==="erro").length,t=o.arquivos.filter(i=>i.estado==="cancelado").length,n=o.arquivos.filter(i=>i.estado==="incerto").length,a=[`${z(e,"documento enviado","documentos enviados")} de ${o.arquivos.length}`];return r&&a.push(z(r,"falhou","falharam")),t&&a.push(z(t,"cancelado","cancelados")),n&&a.push(`${z(n,"pode ter sido criado","podem ter sido criados")}: confira a \xE1rvore antes de reenviar`),`${a.join("; ")}.`}function Qo(o){let e=o.filter(a=>!a.erro&&a.arquivos.every(i=>i.estado==="ok")).length,r=o.reduce((a,i)=>a+i.arquivos.filter(s=>s.estado==="ok").length,0);if(o.length===1&&o[0])return Ge(o[0]);let t=o.length-e,n=`${z(r,"documento enviado","documentos enviados")} em ${z(e,"processo","processos")} de ${o.length}`;return t?`${n}; ${z(t,"processo ficou com pend\xEAncia","processos ficaram com pend\xEAncia")}.`:`${n}.`}var Xe={espera:"Aguardando",enviando:"Enviando",ok:"Enviado",erro:"Falhou",cancelado:"Cancelado",incerto:"Conferir"};function eo(o){let{topo:e,fila:r}=o,t="preparar",n=[],a=new AbortController,i=null,s=u("dialog",{class:"spro-dialogo spro-env-dialogo","aria-label":o.titulo});o.escuro&&s.setAttribute("data-tema","escuro"),s.style.width="min(560px, calc(100vw - 24px))";let c=u("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar (Esc)",title:"Fechar (Esc)"},I("fechar",16)),p=u("div",{class:"spro-env-aviso",role:"status","aria-live":"polite",hidden:!0}),m=u("div",{class:"spro-env-processos"}),f=u("ul",{class:"spro-env-lista"}),E=u("div",{class:"spro-env-pergunta",hidden:!0}),S=u("input",{type:"file",multiple:!0,hidden:!0}),g=u("button",{type:"button",class:"spro-botao"},I("mais",16),"Adicionar arquivos"),x=u("button",{type:"button",class:"spro-botao primario"},I("subir",16),"Enviar documentos"),h=u("button",{type:"button",class:"spro-botao",hidden:!0},"Interromper"),b=u("button",{type:"button",class:"spro-botao",hidden:!0},"Fechar"),P=u("div",{class:"spro-dialogo-rodape"},g,h,x,b),y=u("div",{class:"spro-dialogo-corpo"},p,m,f,E,S,P);s.append(u("header",{},u("span",{class:"spro-dialogo-icone","aria-hidden":"true"},I("subir",18)),u("h2",{},o.titulo),c),y);let v=l=>{p.textContent=l,p.hidden=!l};o.processos?.length?m.append(u("p",{},`${o.processos.length===1?"O processo abaixo ser\xE1 aberto":`Os ${o.processos.filter(l=>!l.recusa).length} processos sem restri\xE7\xE3o abaixo ser\xE3o abertos`}, um por vez, e os documentos ser\xE3o inclu\xEDdos em cada um:`),u("ul",{class:"spro-env-numeros"},...o.processos.map(l=>{let D=l.recusa?`n\xE3o ser\xE1 enviado: ${l.recusa}`:l.aviso;return u("li",{class:l.recusa?"pendente":void 0},D?`${l.numero} (${D})`:l.numero)}))):m.hidden=!0;let $=(l,D)=>{let C=t==="preparar",F=u("span",{class:`spro-env-estado ${l.estado}`},Je(l)),L=u("li",{class:"spro-env-item","data-estado":l.estado,draggable:C?"true":void 0,"data-id":String(l.id)},u("span",{class:"spro-env-nome",title:l.arquivo.name},l.arquivo.name),u("span",{class:"spro-env-tamanho"},Yo(l.arquivo.size)),F);return l.estado==="enviando"&&L.append(u("progress",{class:"spro-env-progresso",max:"100",value:String(Math.round(l.progresso*100))})),l.mensagem&&(l.estado==="erro"||l.estado==="ok"||l.estado==="cancelado"||l.estado==="incerto")&&L.append(u("span",{class:"spro-env-mensagem",title:l.mensagem},l.mensagem)),C&&(L.append(u("span",{class:"spro-env-acoes"},u("button",{type:"button",class:"spro-botao-icone pequeno","aria-label":`Subir ${l.arquivo.name}`,title:"Subir",disabled:D===0,onclick:()=>{r.mover(l.id,-1),A()}},I("setaCima",14)),u("button",{type:"button",class:"spro-botao-icone pequeno","aria-label":`Descer ${l.arquivo.name}`,title:"Descer",disabled:D===r.tamanho-1,onclick:()=>{r.mover(l.id,1),A()}},I("setaBaixo",14)),u("button",{type:"button",class:"spro-botao-icone pequeno","aria-label":`Remover ${l.arquivo.name}`,title:"Remover",onclick:()=>{r.remover(l.id),A()}},I("lixeira",14)))),L.addEventListener("dragstart",()=>{i=l.id}),L.addEventListener("dragover",_=>{i!==null&&_.preventDefault()}),L.addEventListener("drop",_=>{i!==null&&(_.preventDefault(),_.stopPropagation(),r.colocarNo(i,l.id),i=null,A())})),L};function A(){f.replaceChildren(...r.itens.map((D,C)=>$(D,C)));let l=t==="preparar";g.hidden=!l,x.hidden=!l,x.disabled=r.tamanho===0,h.hidden=t!=="enviando",b.hidden=t==="enviando",c.disabled=t==="enviando",t==="enviando"?s.setAttribute("aria-busy","true"):s.removeAttribute("aria-busy"),l&&v(r.tamanho===0?"Escolha os arquivos a enviar.":"")}let B={aoMudar:()=>A(),perguntarTipo:(l,D)=>new Promise(C=>{let F=u("select",{class:"spro-campo","aria-label":`Tipo do documento ${l.arquivo.name}`});for(let _ of D)F.append(u("option",{value:_.valor},_.nome));let L=_=>{E.hidden=!0,E.replaceChildren(),C(_)};E.replaceChildren(u("p",{},`Que tipo de documento \xE9 \u201C${l.arquivo.name}\u201D? O nome do arquivo n\xE3o define o tipo.`),F,u("div",{class:"spro-env-pergunta-botoes"},u("button",{type:"button",class:"spro-botao",onclick:()=>L(null)},"Pular este arquivo"),u("button",{type:"button",class:"spro-botao primario",onclick:()=>L(F.value||null)},"Usar este tipo"))),E.hidden=!1,F.focus({preventScroll:!0})}),aoIniciarProcesso:(l,D,C)=>{C>1&&v(`Processo ${D+1} de ${C}: ${l.numero}`)},aoTerminarProcesso:()=>{}};async function fo(){if(!(t!=="preparar"||r.tamanho===0)){t="enviando",r.reiniciarTodos(),A();try{n=await o.executar(B,a.signal),v(Qo(n))}catch(l){v(l instanceof Error&&l.message?l.message:"O envio falhou.")}t="pronto",E.hidden=!0,A(),o.processos?.length&&ie(),b.focus({preventScroll:!0})}}function ie(){m.hidden=!1,m.replaceChildren(u("ul",{class:"spro-env-numeros"},...n.map(l=>u("li",{class:l.erro||l.arquivos.some(D=>D.estado!=="ok")?"pendente":"certo"},`${l.processo}: ${l.erro?`n\xE3o enviado (${l.erro})`:We(l)}`))))}let ro=()=>{t!=="enviando"&&s.open&&s.close()};return c.addEventListener("click",ro),b.addEventListener("click",ro),s.addEventListener("cancel",l=>{t==="enviando"&&l.preventDefault()}),s.addEventListener("close",()=>{s.remove(),o.aoFechar(n)}),h.addEventListener("click",()=>{a.abort(),h.disabled=!0,v("Interrompendo: o arquivo em andamento termina e os demais n\xE3o s\xE3o enviados.")}),x.addEventListener("click",()=>void fo()),g.addEventListener("click",()=>S.click()),S.addEventListener("change",()=>{S.files&&r.adicionar(Array.from(S.files)),S.value="",A()}),s.addEventListener("dragover",l=>{t==="preparar"&&l.dataTransfer?.types?.includes("Files")&&l.preventDefault()}),s.addEventListener("drop",l=>{t!=="preparar"||!l.dataTransfer?.files?.length||(l.preventDefault(),r.adicionar(Array.from(l.dataTransfer.files)),A())}),A(),e.body.append(s),s.showModal(),o.iniciarSozinha&&r.tamanho>0?fo():(r.tamanho===0?g:x).focus({preventScroll:!0}),{el:s,fechar:ro}}function Je(o){return o.estado==="enviando"?`Enviando ${Math.round(o.progresso*100)}%`:Xe[o.estado]}function We(o){return`${o.arquivos.filter(r=>r.estado==="ok").length} de ${o.arquivos.length} enviado${o.arquivos.length===1?"":"s"}`}var Ke="seipro-envio-abrir",Ye="https://sei.invalido/sei/controlador.php";function Ze(o){let e=[],r=0;if(!o)return{arquivos:e,pastas:r};if(o.items?.length){for(let t of Array.from(o.items)){if(t.kind!=="file")continue;if(t.webkitGetAsEntry?.()?.isDirectory){r++;continue}let a=t.getAsFile();a&&e.push(a)}return{arquivos:e,pastas:r}}return{arquivos:Array.from(o.files??[]),pastas:r}}function mo(o){return Array.from(o.dataTransfer?.types??[]).includes("Files")}function oe(o){let{doc:e,win:r}=o,t=!1,n=null,a=()=>{n?.remove(),n=null},i=()=>{n||t||(J(e,o.estilo),n=u("div",{class:"spro-env-zona",role:"presentation"},"Solte aqui os arquivos para enviar ao processo"),(e.body??e.documentElement).append(n))},s=p=>{if(t)return;let m;try{m=X(j(e))}catch{o.avisar("A \xE1rvore do processo ainda n\xE3o carregou. Tente de novo em instantes.");return}if(!Q(m,"documento_escolher_tipo")){o.avisar("N\xE3o \xE9 poss\xEDvel incluir documentos neste processo (sem permiss\xE3o ou fechado nesta unidade).");return}let f=o.topo();J(f,o.estilo);let E=new U;E.adicionar(p);let S=new H(e.location?.href??Ye,()=>j(f));t=!0,eo({topo:f,titulo:`Enviar documentos ao processo ${m.protocolo}`,fila:E,iniciarSozinha:p.length>0&&!(o.config.ordenarAntes&&p.length>1),escuro:o.escuro(),executar:async(g,x)=>[await(o.executor??oo)({sei:S,arvore:m,fila:E,opcoes:o.config.opcoes,callbacks:g,sinal:x})],aoFechar:g=>{t=!1,g.some(x=>x.arquivos.some(h=>h.estado==="ok"||h.estado==="incerto"))&&o.recarregar()}})},c=()=>{let p=u("input",{type:"file",multiple:!0});p.addEventListener("change",()=>{let m=Array.from(p.files??[]);m.length>0&&s(m)}),p.click()};e.addEventListener("dragenter",p=>{mo(p)&&i()}),e.addEventListener("dragover",p=>{mo(p)&&(p.preventDefault(),i())}),e.addEventListener("dragleave",p=>{let m=p;!m.relatedTarget&&(m.clientX<=0||m.clientY<=0||m.clientX>=r.innerWidth||m.clientY>=r.innerHeight)&&a()}),e.addEventListener("drop",p=>{let m=p;if(!mo(m))return;m.preventDefault(),a();let{arquivos:f,pastas:E}=Ze(m.dataTransfer);E>0&&o.avisar("O SEI n\xE3o recebe pastas: elas foram ignoradas. Compacte a pasta em um arquivo ZIP, se precisar."),f.length>0&&s(f)}),e.addEventListener("keydown",p=>{p.key==="Escape"&&a()}),e.addEventListener(Ke,c)}async function ee(o){let e=o.abrir??Ko,r=[],t=null;for(let[n,a]of o.processos.entries()){o.callbacks.aoIniciarProcesso(a,n,o.processos.length);let i;if(a.recusa)i={processo:a.numero,arquivos:[],erro:a.recusa};else if(t||o.sinal?.aborted)i={processo:a.numero,arquivos:[],erro:t??"envio interrompido."};else{o.fila.reiniciarTodos();try{let s=await e(o.sei,a.link,o.sinal);i=await oo({sei:o.sei,arvore:s,fila:o.fila,opcoes:o.opcoes,callbacks:o.callbacks,sinal:o.sinal,receber:o.receber}),i={...i,processo:a.numero},i.arquivos.some(c=>c.estado==="erro"&&/sess[a\u00E3]o/i.test(c.mensagem??""))&&(t="a sess\xE3o do SEI acabou.")}catch(s){i={processo:a.numero,arquivos:[],erro:s instanceof Error?s.message:"falha ao abrir o processo."},uo(s)&&(t=i.erro??null)}}r.push(i),o.callbacks.aoTerminarProcesso(a,i)}return r}var Qe=["#tblProcessosRecebidos","#tblProcessosGerados","#tblProcessosDetalhado"].map(o=>`${o} tr input[type="checkbox"]`).join(", "),or='a[href*="acao=procedimento_trabalhar"]',er="#divBotoesControleProcessos, #divComandos",rr="https://sei.invalido/sei/controlador.php",tr="processo sigiloso: o SEI Pro n\xE3o o abre nem envia documentos nele";function nr(o){let e=o.querySelector("#hdnIdSigilosos")?.value??"";return new Set(e.split(",").map(r=>r.trim()).filter(Boolean))}function re(o){let e=nr(o),r=new Map;for(let t of Array.from(o.querySelectorAll(Qe))){if(!t.checked)continue;let a=t.closest("tr")?.querySelector(or),i=a?.getAttribute("href");if(!a||!i)continue;let s=/[?&]id_procedimento=(\d+)/.exec(i)?.[1]??t.value,c=r.get(s||i);if(c){c.caixas.push(t);continue}let p=e.has(s)||e.has(t.value)?tr:void 0;r.set(s||i,{numero:(a.textContent??"").trim()||t.getAttribute("title")||i,link:i,caixas:[t],id:s,recusa:p})}return[...r.values()]}function te(o){let{doc:e}=o,r=e.querySelector(er);if(!r||r.querySelector(".spro-env-botao"))return null;let t="Enviar documentos em processos",n=u("a",{href:"#",role:"button",class:"botaoSEI spro-env-botao",title:t,"aria-label":t,tabindex:"452",hidden:!0},I("subir",24)),a=!1,i=new Set,s=()=>e.querySelector(".spro-env-botao"),c=()=>{let p=s();p&&(p.hidden=re(e).length===0)};for(let p of["change","click","keyup"])e.addEventListener(p,()=>setTimeout(c,0));return e.addEventListener("click",p=>{if(!p.target?.closest?.(".spro-env-botao"))return;p.preventDefault(),p.stopPropagation();let f=re(e).map(g=>i.has(g.id)?{...g,aviso:"o envio anterior ficou incerto: confira a \xE1rvore antes de reenviar"}:g);if(f.length===0||a)return;J(e,o.estilo);let E=new U,S=new H(e.location?.href??rr,()=>j(e));a=!0,eo({topo:e,titulo:t,fila:E,processos:f,iniciarSozinha:!1,escuro:o.escuro(),executar:(g,x)=>(o.executor??ee)({sei:S,processos:f,fila:E,opcoes:o.config.opcoes,sinal:x,callbacks:{...g,aoTerminarProcesso:(h,b)=>{g.aoTerminarProcesso(h,b);let P=!b.erro&&b.arquivos.length>0&&b.arquivos.every(v=>v.estado==="ok"),y=f.find(v=>v.link===h.link);if(y){if(P)for(let v of y.caixas)v.checked=!1;b.arquivos.some(v=>v.estado==="incerto")?i.add(y.id):i.delete(y.id)}}}}),aoFechar:()=>{a=!1,c()}})},!0),r.append(n),c(),n}var ne="data-seipro-envio-documentos";function ar(o){return o!==o.top&&/[?&]acao=procedimento_visualizar(&|$)/.test(o.location.search)}function ir(o){return!!o.querySelector("#tblProcessosRecebidos, #tblProcessosGerados, #tblProcessosDetalhado")}async function ae(o,e,r){if(ho(o,e))return;let t=o.documentElement;if(!t||t.hasAttribute(ne))return;let n=ar(e);if(!n&&!(e===e.top&&ir(o)))return;t.setAttribute(ne,"1");let a;try{a=await r.lerDataValues()}catch{a=void 0}let i=Po(a);if(!i.ligado)return;let s=()=>{try{return wo()}catch{return o}},c=()=>xo(s(),localStorage);n?oe({doc:o,win:e,topo:s,config:i,estilo:r.estilo,escuro:c,avisar:p=>{try{yo(s(),p,void 0,6e3)}catch{}},recarregar:()=>e.location.reload()}):te({doc:o,config:i,estilo:r.estilo,escuro:c})}ae(document,window,{lerDataValues:async()=>(await chrome.storage.sync.get("dataValues")).dataValues,estilo:`${go}
${vo}`}).catch(o=>console.warn("[SEI Pro] envio de documentos:",o));})();
