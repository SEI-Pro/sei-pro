/**
 * Blocos vistos na lista de blocos internos (número → descrição), guardados no navegador por servidor e unidade (não
 * sincroniza: a descrição pode ter dado sensível). O histórico só traz o número: a lista dá o nome e confirma que o
 * bloco é interno, e não de reunião.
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

/** Todo número visto fica, mesmo sem descrição: é o que diz que ele é bloco interno. Vazio não apaga nome conhecido. */
function juntar(atuais: Record<string, string>, blocos: ItemDaLista[]): Record<string, string> {
  const r = { ...atuais };
  for (const b of blocos) r[b.numero] = b.descricao || r[b.numero] || "";
  return r;
}

/** Junta ao que já há. Falha do storage é engolida. */
export async function guardarNomes(area: Area, chave: string, blocos: ItemDaLista[]): Promise<void> {
  if (!blocos.length) return;
  try {
    await area.gravar({ [chave]: juntar(await lerNomes(area, chave), blocos) });
  } catch {
    // sem cache de nomes: a próxima consulta pergunta à lista de novo
  }
}

/** Lê os blocos da lista de blocos internos que o usuário abriu (sem requisição). Devolve quantos leu. */
export async function capturarNomesDaLista(pagina: Pagina, area: Area, chave: string): Promise<number> {
  const blocos = lerBlocos(pagina, "interno");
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
      return juntar(await ler(), lista);
    },
  };
}
