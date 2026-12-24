/**
 * Socorro da janela de senha do processo sigiloso ("Identificacao de Acesso") quando ela nao abre. Quem a abre e o
 * `inicializar()` da propria pagina, no onload. Chama-lo antes abriria duas janelas empilhadas (SEI 4.1+), e o foco nao
 * pararia no campo de senha: por isso so depois do load, so no SEI 4+ e so se nenhum modal abriu. Usa o `inicializar`,
 * o `modalLink` e o `resizable` do SEI; sem eles, desiste sem lancar.
 */
import { lerOpcaoPro } from "@comum/opcoes/pro";

type JQueryDoSei = { modalLink?: unknown; fn?: { resizable?: unknown } };
export type JanelaDoSei = Window &
  typeof globalThis & { inicializar?: () => void; arrModal?: unknown[]; jQuery?: JQueryDoSei; $?: JQueryDoSei };

const TENTATIVAS = 10;

function seiNovo(win: JanelaDoSei): boolean {
  if (win.document.querySelector("#divInfraSidebarMenu ul#infraMenu")) return true;
  try {
    return !!lerOpcaoPro(win.localStorage, "isNewSEI");
  } catch {
    return false;
  }
}

export function ehProcessoSigiloso(win: JanelaDoSei): boolean {
  const busca = new URLSearchParams(win.location.search);
  const id = busca.get("id_procedimento");
  try {
    if (id !== null && win.sessionStorage.getItem(`processo_sigiloso_${id}`) !== null) return true;
  } catch {
    // sem sessionStorage: vale o script da pagina
  }
  // O botao "Processos com Credencial de Acesso nesta Unidade" tambem passa por usuario_validar_acesso: nao e sigilo.
  return [...win.document.querySelectorAll("script:not([src])")].some((s) =>
    (s.textContent ?? "")
      .replace(/usuario_validar_acesso[^'"]*?acao_destino=procedimento_credencial_listar/g, "")
      .includes("usuario_validar_acesso"),
  );
}

function haModalAberto(win: JanelaDoSei): boolean {
  const antigo = win.document.querySelector<HTMLElement>("#divInfraSparklingModalContent");
  if (antigo && (antigo.offsetWidth || antigo.offsetHeight || antigo.getClientRects?.().length)) return true;
  if (win.arrModal?.length) return true;
  return [...win.document.querySelectorAll('iframe[name="modal-frame"], iframe.modal-frame')].some((f) =>
    /usuario_validar_acesso/.test(f.getAttribute("src") ?? ""),
  );
}

export function socorrerSenhaSigiloso(win: JanelaDoSei, restantes = TENTATIVAS): void {
  if (restantes <= 0 || !seiNovo(win) || typeof win.inicializar !== "function" || !ehProcessoSigiloso(win) || haModalAberto(win)) return;
  if (win.document.readyState !== "complete") {
    win.addEventListener("load", () => win.setTimeout(() => socorrerSenhaSigiloso(win, restantes), 1500), { once: true });
    return;
  }
  const jq = win.jQuery ?? win.$;
  if (jq?.modalLink !== undefined && jq.fn?.resizable !== undefined) win.inicializar();
  else win.setTimeout(() => socorrerSenhaSigiloso(win, restantes - 1), 500);
}
