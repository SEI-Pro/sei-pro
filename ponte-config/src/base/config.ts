/**
 * O minimo que os scripts do mundo da pagina leem das opcoes: `configGeral` e a base de Atividades, no `localStorage`
 * do SEI. NUNCA o `dataValues` inteiro: as credenciais (Google Sheets, OpenAI, Gemini) ficariam legiveis por qualquer
 * script da pagina e sobreviveriam a desinstalacao da extensao. Os perfis seguem no `chrome.storage`.
 *
 * `configBasePro` e lido pelo editor, pelo login, pela protecao de sessao e pelas ferramentas de PDF;
 * `configBasePro_atividades` pelo importador do Projetos (o perfil "Atividades" escolhido).
 */
import { lerOpcaoPro } from "@comum/opcoes/pro";
import { mudarOpcoesPro } from "./versao";

interface Perfil {
  baseTipo?: unknown;
  conexaoTipo?: unknown;
  configGeral?: unknown;
  URL_API?: unknown;
  KEY_USER?: unknown;
  CLIENT_ID?: unknown;
}

/** A lista de perfis; qualquer outra coisa (vazio, invalido, nao-lista) vira lista vazia. */
function perfisDe(texto: unknown): Perfil[] {
  if (typeof texto !== "string" || !texto) return [];
  try {
    const lista: unknown = JSON.parse(texto);
    return Array.isArray(lista) ? lista.filter((p): p is Perfil => !!p && typeof p === "object") : [];
  } catch {
    return [];
  }
}

export function guardarConfigNaPagina(local: Storage, dataValues: unknown): void {
  const daPagina = perfisDe(dataValues).flatMap((p) => {
    if (p.configGeral !== undefined) return [{ configGeral: p.configGeral }];
    return p.baseTipo === "atividades" ? [p] : [];
  });
  local.setItem("configBasePro", JSON.stringify(daPagina));
}

function removerAtividades(local: Storage): void {
  local.removeItem("configBasePro_atividades");
  local.removeItem("configDataAtividadesPro");
  local.removeItem("configDataAtividadesProcPro");
  if (lerOpcaoPro(local, "configBaseSelectedPro_atividades") === undefined) return;
  mudarOpcoesPro(local, (o) => {
    delete o.configBaseSelectedPro_atividades;
  });
}

/** Versoes anteriores gravavam as chaves de IA no localStorage do SEI: apaga em toda carga. So apaga. */
export function apagarChavesDeIA(local: Storage): void {
  local.removeItem("configBasePro_openai");
  local.removeItem("configBasePro_gemini");
}

/** Grava o perfil de Atividades escolhido, ou apaga o que houver (sem perfil, ou numa URL com `acao_pro`). */
export function carregarAtividades(local: Storage, dataValues: unknown, busca: string): void {
  const perfis =
    new URLSearchParams(busca).get("acao_pro") === null
      ? perfisDe(dataValues).filter((p) => p.baseTipo === "atividades" && (p.conexaoTipo === "api" || p.conexaoTipo === "googleapi"))
      : [];
  const escolhido = Number(lerOpcaoPro(local, "configBaseSelectedPro_atividades")) || 0;
  const perfil = perfis[escolhido <= perfis.length ? escolhido : 0];
  if (!perfil) {
    removerAtividades(local);
    return;
  }
  local.setItem(
    "configBasePro_atividades",
    JSON.stringify({ URL_API: perfil.URL_API, KEY_USER: perfil.KEY_USER, CLIENT_ID: perfil.CLIENT_ID }),
  );
}
