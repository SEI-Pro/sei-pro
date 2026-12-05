/**
 * Content script do Estilo Avançado na tela de login do SEI (sip/login.php; mundo isolado, só o quadro de cima,
 * document_start). Enxuto de propósito: nada da casca, das dicas ou do Novo Controle, só o tema.
 *
 * A primeira pintura sai do espelho no localStorage (o SIP costuma ter a mesma origem do SEI, onde o
 * init_estilo.js o grava); depois confirma pelo chrome.storage.sync e acompanha mudanças sem recarregar.
 */

import { aguardarDecisaoModulo } from "@comum/pagina/moduloSei";
import { CHAVE_TEMA, type ConfigTema, normalizarConfig } from "@comum/tema/config";
import loginCss from "../../estatico/login.css";
import { gravarCache, lerCache } from "../pagina/cache";
import { aplicarTemaLogin } from "./aplicar";

const global = window as unknown as { __seiProEstiloLogin?: boolean };

function iniciar(): void {
  if (global.__seiProEstiloLogin) return;
  global.__seiProEstiloLogin = true;

  const consulta = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null;
  let cfg: ConfigTema | null = lerCache(localStorage);
  const reaplicar = () => {
    if (cfg) aplicarTemaLogin(document, cfg, consulta?.matches ?? false, loginCss);
  };
  reaplicar();

  const receber = (valor: unknown) => {
    cfg = normalizarConfig(valor);
    gravarCache(localStorage, cfg);
    reaplicar();
  };
  chrome.storage.sync
    .get(CHAVE_TEMA)
    .then((r) => receber(r[CHAVE_TEMA]))
    .catch((e) => console.warn("[SEI Pro] estilo avancado (login):", e));
  chrome.storage.onChanged.addListener((mudancas, area) => {
    if (area === "sync" && mudancas[CHAVE_TEMA]) receber(mudancas[CHAVE_TEMA].newValue);
  });
  consulta?.addEventListener("change", reaplicar);
}

// Com o módulo SEI Pro na página, a extensão cede (mesma regra do init_estilo.js).
void aguardarDecisaoModulo(document, window).then((ceder) => {
  if (!ceder) iniciar();
});
