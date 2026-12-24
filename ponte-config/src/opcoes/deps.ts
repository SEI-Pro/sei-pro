/**
 * De onde vem as opcoes. No Firefox (MV2) `chrome.*` so aceita callback e a Promise vem de `browser.*`; no Chrome (MV3)
 * e no Modulo SEI Pro, de `chrome.*`. O `browser` so vale se for mesmo a API (uma biblioteca da pagina pode ter o nome).
 */
import type { DepsOpcoes } from "./iniciar";

interface Api {
  storage: {
    sync: { get(chave: string): Promise<unknown> | undefined };
    onChanged: {
      addListener(receber: (mudancas: Record<string, { newValue?: unknown }>, area: string) => void): void;
    };
  };
}

export function depsDaExtensao(globais: { chrome: unknown; browser?: unknown }): DepsOpcoes {
  const browser = globais.browser as Partial<Api> | undefined;
  const api = (browser?.storage?.sync ? browser : globais.chrome) as Api;
  return {
    lerDataValues: async () => ((await api.storage.sync.get("dataValues")) as { dataValues?: unknown }).dataValues,
    aoMudarDataValues: (receber) =>
      api.storage.onChanged.addListener((mudancas, area) => {
        if (area === "sync" && mudancas.dataValues) receber(mudancas.dataValues.newValue);
      }),
  };
}
