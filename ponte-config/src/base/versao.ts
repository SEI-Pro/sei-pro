/**
 * A versao do SEI (`sessionStorage.versaoSei`), lida do title do logo, e o `optionsPro.isNewSEI` (menu lateral). Quem le:
 * modelo limpo, ferramentas de PDF e editor; o CSS usa as classes `newSEI`/`isSEI_5` do body. Vem na primeira volta,
 * antes dos demais content scripts, tambem na aba aberta direto num processo.
 */
import { lerOpcaoPro } from "@comum/opcoes/pro";

const LOGO = 'img[title*="Sistema Eletr\u00F4nico de Informa\u00E7\u00F5es - Vers\u00E3o"]';
/** O sufixo que telas-sei poe no title do logo ("(SEI Pro: Versao x)"): os numeros dele nao sao do SEI. */
const SUFIXO_DA_EXTENSAO = /\s*\([^()]*: Vers\u00E3o [^()]*\)\s*$/;

export function gravarVersao(doc: Document, sessao: Storage): void {
  if (sessao.getItem("versaoSei")) return;
  const titulo = doc.querySelector(LOGO)?.getAttribute("title");
  const versao = titulo
    ?.replace(SUFIXO_DA_EXTENSAO, "")
    .match(/[0-9.]/g)
    ?.join("");
  if (versao) sessao.setItem("versaoSei", versao);
}

/** `optionsPro`, sem perder as outras preferencias (JSON ilegivel ou que nao e objeto e substituido, como no legado). */
export function mudarOpcoesPro(local: Storage, mudar: (opcoes: Record<string, unknown>) => void): void {
  let atual: unknown;
  try {
    atual = JSON.parse(local.getItem("optionsPro") ?? "null");
  } catch {
    atual = null;
  }
  const opcoes = atual && typeof atual === "object" ? (atual as Record<string, unknown>) : {};
  mudar(opcoes);
  local.setItem("optionsPro", JSON.stringify(opcoes));
}

/** SEI 4+: ha o menu lateral (e grava para as telas sem menu, como o editor) ou ja esta gravado. */
export function marcarSeiNovo(doc: Document, local: Storage): boolean {
  if (doc.querySelector("#divInfraSidebarMenu ul#infraMenu")) {
    mudarOpcoesPro(local, (o) => {
      o.isNewSEI = true;
    });
    return true;
  }
  return !!lerOpcaoPro(local, "isNewSEI");
}

/** 5 ou mais, comparando o primeiro numero da versao. */
export function ehSei5(versao: string | null): boolean {
  return !!versao && /^\d+(\.\d+)*$/.test(versao) && Number(versao.split(".")[0]) >= 5;
}

export function classesDoBody(doc: Document, novo: boolean, versao: string | null): void {
  if (!novo || !doc.body) return;
  doc.body.classList.add("newSEI");
  if (ehSei5(versao)) doc.body.classList.add("isSEI_5");
}
