import type { Area } from "@comum/armazenamento/area";
import { lerCache } from "../../src/dados/cache";
import { igual, secao } from "../util";

const areaCom = (itens: Record<string, unknown>): Area => ({
  obter: async (c) => {
    const k = typeof c === "string" ? [c] : (c ?? Object.keys(itens));
    return Object.fromEntries(k.filter((x) => x in itens).map((x) => [x, itens[x]]));
  },
  gravar: async () => {},
  remover: async () => {},
  aoMudar: () => () => {},
});
const valor = {
  tipo: "T",
  idTipo: "1",
  especificacao: "",
  assuntos: [],
  interessados: [],
  observacoes: "",
  observacoesOutras: [],
  editavel: true,
  nivel: "publico",
  autuacao: "",
};

export async function verificarCache(): Promise<void> {
  secao("dados: lerCache");
  const a = areaCom({
    ok: { em: 1, protocolo: "P-1", unidade: "SEAD", fatias: { dadosProcesso: { dado: { disponivel: true, valor }, em: 1 } } },
    indisp: { em: 1, protocolo: "P-2", fatias: { dadosProcesso: { dado: { disponivel: false }, em: 1 } } },
  });
  igual("com meta, protocolo e unidade", await lerCache(a, "ok"), { meta: valor, protocolo: "P-1", unidade: "SEAD", em: 1 });
  igual("indisponivel: meta nulo, com protocolo", await lerCache(a, "indisp"), { meta: null, protocolo: "P-2" });
  igual("sem a chave", await lerCache(a, "nao"), null);
  const quebra = {
    ...a,
    obter: async () => {
      throw new Error("storage");
    },
  } as Area;
  igual("storage que lanca", await lerCache(quebra, "ok"), null);
}
