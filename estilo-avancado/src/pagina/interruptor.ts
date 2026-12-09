/**
 * Interruptor e paleta do Estilo Avancado na barra do SEI (o `initSlimPro` do legado, agora do proprio pacote): uma chave que
 * liga e desliga o estilo e um icone de paleta que abre a janela de aparencia. Fica na barra de cima (`#divInfraBarraSistemaPadraoD`
 * no SEI 4/5, `#divInfraBarraSistemaD` no 3). O markup e o de sempre (`div[data-ref="infraAcaoBarraSistema"]`, `#changeSlimPro`),
 * que o CSS da casca (`base.css`) ja conhece; o desenho da chave vem do CSS proprio abaixo.
 */

export const SELETOR_BARRA = "#divInfraBarraSistemaPadraoD, #divInfraBarraSistemaD";
export const ID_CHAVE = "changeSlimPro";
const ESTILO_ID = "spro-interruptor-estilo";

export interface EstadoInterruptor {
  ativo(): boolean;
  alternar(): void;
  paleta(): void;
}

export interface Interruptor {
  /** Ajusta a chave e a dica ao estado atual. */
  sincronizar(): void;
  parar(): void;
}

const CSS = `
div[data-ref="infraAcaoBarraSistema"] div.spro-chave { position: relative; display: inline-block; width: 40px; transform: scale(0.7); user-select: none; -webkit-user-select: none; }
div[data-ref="infraAcaoBarraSistema"] input.spro-chave-caixa { position: absolute; opacity: 0; pointer-events: none; }
div[data-ref="infraAcaoBarraSistema"] label.spro-chave-trilho { display: block; overflow: hidden; cursor: pointer; height: 21px; padding: 0; line-height: 21px; border: 2px solid #ffffff7a; border-radius: 21px; background-color: #E8E8E8; transition: background-color 0.3s ease-in; }
div[data-ref="infraAcaoBarraSistema"] label.spro-chave-trilho::before { content: ""; display: block; width: 21px; margin: 0; background: #FFFFFF; position: absolute; top: 0; bottom: 0; right: 17px; border: 2px solid #E3E3E3; border-radius: 21px; transition: all 0.3s ease-in 0s; }
div[data-ref="infraAcaoBarraSistema"] input.spro-chave-caixa:checked + label.spro-chave-trilho { background-color: #007FFF; }
div[data-ref="infraAcaoBarraSistema"] input.spro-chave-caixa:checked + label.spro-chave-trilho::before { right: 0; border-color: #007FFF; }
div[data-ref="infraAcaoBarraSistema"] input.spro-chave-caixa:focus-visible + label.spro-chave-trilho { outline: 2px solid #fff; outline-offset: 2px; }
div[data-ref="infraAcaoBarraSistema"] > i.spro-paleta { float: right; font-size: 16pt; cursor: pointer; color: #FFFFFF; background: none; border: 0; padding: 0; }
`;

function dicaDaChave(ativo: boolean): string {
  return ativo ? "Desativar estilo avançado" : "Ativar estilo avançado";
}

/** Monta o interruptor assim que a barra existir (o script roda no inicio do documento). Sem barra (quadros), nao faz nada. */
export function iniciarInterruptor(doc: Document, estado: EstadoInterruptor): Interruptor {
  let montado: HTMLElement | null = null;
  let parou = false;

  const sincronizar = () => {
    const caixa = doc.getElementById(ID_CHAVE) as HTMLInputElement | null;
    if (!caixa) return;
    const ativo = estado.ativo();
    caixa.checked = ativo;
    const dica = dicaDaChave(ativo);
    caixa.setAttribute("aria-label", dica);
    caixa.closest("div.spro-chave")?.setAttribute("title", dica);
  };

  const montar = () => {
    if (parou || montado?.isConnected) return;
    const barra = doc.querySelector<HTMLElement>(SELETOR_BARRA);
    if (!barra) return;
    for (const antigo of doc.querySelectorAll('div[data-ref="infraAcaoBarraSistema"]')) antigo.remove();
    if (!doc.getElementById(ESTILO_ID)) {
      const estilo = doc.createElement("style");
      estilo.id = ESTILO_ID;
      estilo.textContent = CSS;
      (doc.head ?? doc.documentElement).append(estilo);
    }
    const caixa = doc.createElement("input");
    caixa.type = "checkbox";
    caixa.id = ID_CHAVE;
    caixa.name = "infraAncoraSigla";
    caixa.className = "spro-chave-caixa";
    caixa.tabIndex = 0;
    caixa.addEventListener("change", () => {
      estado.alternar();
      sincronizar();
    });
    const trilho = doc.createElement("label");
    trilho.className = "spro-chave-trilho";
    trilho.htmlFor = ID_CHAVE;
    const chave = doc.createElement("div");
    chave.className = "spro-chave";
    chave.append(caixa, trilho);
    const paleta = doc.createElement("i");
    paleta.className = "fas fa-palette brancoColor spro-paleta";
    paleta.title = "Personalizar a aparência";
    paleta.setAttribute("role", "button");
    paleta.tabIndex = 0;
    paleta.setAttribute("aria-label", "Personalizar a aparência");
    paleta.addEventListener("click", () => estado.paleta());
    paleta.addEventListener("keydown", (ev) => {
      if ((ev as KeyboardEvent).key === "Enter" || (ev as KeyboardEvent).key === " ") {
        ev.preventDefault();
        estado.paleta();
      }
    });
    const caixaGeral = doc.createElement("div");
    caixaGeral.setAttribute("data-ref", "infraAcaoBarraSistema");
    caixaGeral.setAttribute("style", "display: inline-block;float: right;margin:3px 10px 0 0");
    caixaGeral.append(chave, paleta);
    barra.append(caixaGeral);
    montado = caixaGeral;
    sincronizar();
  };

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", montar, { once: true });
  else montar();
  return {
    sincronizar,
    parar() {
      parou = true;
      montado?.remove();
      doc.getElementById(ESTILO_ID)?.remove();
    },
  };
}
