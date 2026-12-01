/**
 * O interruptor "Base de Conhecimento em pastas" das configurações
 * (`baseconhecimento` no `dataValues` do legado). É DESLIGADO por padrão: a
 * regra é a de `verifyConfigValue` (`opcaoLegadaMarcada`), a mesma do Menu
 * suspenso, do Modelo limpo e da Pesquisa rápida. Sem configuração legível, ou
 * com erro ao ler, a função fica desligada.
 */

import { opcaoLegadaMarcada } from "@comum/opcoes/legadas";

export const OPCAO = "baseconhecimento";

export async function lerOpcaoBase(sync: Pick<chrome.storage.StorageArea, "get">): Promise<boolean> {
  try {
    const itens = (await sync.get("dataValues")) as { dataValues?: unknown };
    return opcaoLegadaMarcada(itens.dataValues, OPCAO);
  } catch {
    return false;
  }
}

/** A opção depois de uma mudança no `chrome.storage.sync`; null quando a mudança não é do `dataValues`. */
export function opcaoNaMudanca(mudancas: Record<string, chrome.storage.StorageChange>, area: string): boolean | null {
  if (area !== "sync" || !("dataValues" in mudancas)) return null;
  return opcaoLegadaMarcada(mudancas.dataValues?.newValue, OPCAO);
}
