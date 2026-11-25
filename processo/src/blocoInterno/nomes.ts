/**
 * Nomes dos blocos internos, guardados no navegador por servidor e unidade (não sincroniza: a descrição pode ter dado
 * sensível). O histórico só traz o número; o nome vem da lista de blocos internos.
 */
import type { Area } from "@comum/armazenamento/area";
import { lerBlocos } from "@nucleo/dominio/blocos";
import type { Pagina } from "@nucleo/sessao/http";

export interface NomesDeBlocos {
  /** O que já está guardado. Sem rede. */
  ler(): Promise<Record<string, string>>;
  /** Uma consulta à lista de blocos internos (só por clique); guarda e devolve tudo o que conhece. */
  consultar(): Promise<Record<string, string>>;
}

type ItemDaLista = { numero: string; descricao: string };

export const chaveNomesDeBlocos = (host: string, unidadeId: string): string => `processo-blocos/${host}|${unidadeId}`;

async function lerNomes(area: Area, chave: string): Promise<Record<string, string>> {
  try {
    const v = (await area.obter(chave))[chave];
    return v && typeof v === "object" ? (v as Record<string, string>) : {};
  } catch {
    return {};
  }
}

const comNome = (blocos: ItemDaLista[]): Record<string, string> =>
  Object.fromEntries(blocos.filter((b) => b.descricao).map((b) => [b.numero, b.descricao]));

/** Junta ao que já há; descrição vazia não apaga nome conhecido. Falha do storage é engolida. */
export async function guardarNomes(area: Area, chave: string, blocos: ItemDaLista[]): Promise<void> {
  const novos = comNome(blocos);
  if (!Object.keys(novos).length) return;
  try {
    await area.gravar({ [chave]: { ...(await lerNomes(area, chave)), ...novos } });
  } catch {
    // sem cache de nomes: o painel mostra o número
  }
}

/** Lê os nomes da lista de blocos internos que o usuário abriu (sem requisição). Devolve quantos leu. */
export async function capturarNomesDaLista(pagina: Pagina, area: Area, chave: string): Promise<number> {
  const blocos = lerBlocos(pagina, "interno").filter((b) => b.descricao);
  await guardarNomes(area, chave, blocos);
  return blocos.length;
}

/** Sem `area` (testes) nada é guardado. */
export function criarNomesDeBlocos(d: { area?: Area | undefined; chave: string; listar: () => Promise<ItemDaLista[]> }): NomesDeBlocos {
  const ler = async () => (d.area ? lerNomes(d.area, d.chave) : {});
  return {
    ler,
    async consultar() {
      const lista = await d.listar();
      if (d.area) await guardarNomes(d.area, d.chave, lista);
      return { ...(await ler()), ...comNome(lista) };
    },
  };
}
