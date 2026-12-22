import { api, semBrowser } from "./api";

/******************************************************************************
 * Convite para avaliar o SEI Pro na loja: o historico de versoes mostra um
 * modal quando recebe #avaliar=<loja>&versao=<versao> (assets/js/avaliacao.js
 * no site). Vai no fragmento, e nao na query, para nao chegar ao servidor.
 *
 * So convida quando a atualizacao traz novidades (muda o 1o ou o 2o numero:
 * 2.2.5 -> 2.3 sim, 2.3 -> 2.3.1 nao) e quando a extensao veio de uma loja
 * conhecida, pelo ID: o Lab, os whitelabels e a descompactada ficam de fora.
 * Quantas vezes a mesma pessoa ve o convite, quem decide e o site.
 ******************************************************************************/
const LOJAS_DE_AVALIACAO: Record<string, string> = {
  pdbbapplhjopafpgidbgceccbbmehcjj: "chrome",
  gkhfbbbminanojfklpfmloaglckmlfne: "edge",
};

function atualizacaoComNovidades(anterior: string | undefined, atual: string): boolean {
  const numeros = (v: string) => v.split(".").map((n) => Number.parseInt(n, 10) || 0);
  const a = numeros(String(anterior || ""));
  const b = numeros(String(atual || ""));
  if (b[0] !== a[0]) return b[0] > a[0];
  return (b[1] || 0) > (a[1] || 0);
}

function conviteDeAvaliacao(versaoAnterior: string | undefined): string {
  const loja = LOJAS_DE_AVALIACAO[api.runtime.id];
  const versao = api.runtime.getManifest().version;
  if (!loja || !atualizacaoComNovidades(versaoAnterior, versao)) return "";
  return `#avaliar=${loja}&versao=${versao}`;
}

export function aoInstalar(details: chrome.runtime.InstalledDetails): void {
  console.log(details.reason);

  // O onInstalled tambem dispara quando o NAVEGADOR e atualizado (chrome_update / browser_update) e
  // quando um modulo compartilhado muda: nesses casos nao ha novidade do SEI Pro para mostrar.
  if (details.reason !== "install" && details.reason !== "update") return;
  // Recarregar a extensao descompactada tambem gera "update", mas sem mudar a versao.
  if (details.reason === "update" && details.previousVersion === api.runtime.getManifest().version) return;

  // Ao instalar ou atualizar. A instalacao era deduzida da ausencia de CheckTypes, chave da extensao antiga (SPro) que
  // as configuracoes atuais nao gravam mais (elas usam storage.sync/dataValues): sem o details.reason, toda atualizacao
  // abria a pagina inicial em vez do historico de versoes.
  const abrirUrlSeiPro = (item: { CheckTypes?: string }) => {
    if (details.reason === "install") {
      api.tabs.create({ url: "https://seipro.app/" });
    } else if (item.CheckTypes === undefined || item.CheckTypes.indexOf("hidemsgupdate") === -1) {
      api.tabs.create({ url: `https://seipro.app/pages/HISTORICO.html${conviteDeAvaliacao(details.previousVersion)}` });
    }
  };

  if (semBrowser) {
    api.storage.local.get("CheckTypes", abrirUrlSeiPro);
  } else {
    (api.storage.local.get("CheckTypes") as Promise<{ CheckTypes?: string }>).then(abrirUrlSeiPro, (error) =>
      console.log(`Error: ${error}`),
    );
  }
}
