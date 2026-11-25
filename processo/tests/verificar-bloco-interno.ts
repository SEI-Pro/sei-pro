/** Consulta do Bloco Interno: parada no primeiro bloco, nome, cache e o que nunca pode virar histórico completo. */
import { areaMemoria } from "@comum/armazenamento/area";
import type { Andamento } from "@nucleo/dominio/historico";
import { paginaSintetica } from "../../sei-nucleo/tests/util";
import { type ContextoBloco, consultarBlocoInterno } from "../src/blocoInterno/consulta";
import { capturarNomesDaLista, chaveNomesDeBlocos, guardarNomes } from "../src/blocoInterno/nomes";
import { restaurarBlocoInterno } from "../src/gantt/coleta";
import { type DadoBlocoInterno, textoDoBloco } from "../src/modelo/dados";
import { LojaProcesso } from "../src/modelo/loja";
import { checar, lanca, secao, tique } from "./util";

const and = (descricao: string): Andamento => ({ data: "01/10/2026 09:00", unidade: "TESTE", usuario: "u", descricao });
const ins = (n: number) => and(`Processo inserido no bloco ${n}`);
const DOIS = [ins(148), ins(40)];
const AGORA = Date.UTC(2026, 10, 25, 12, 0);

interface Opcoes {
  area?: ReturnType<typeof areaMemoria>;
  andamentos?: Andamento[];
  completo?: boolean;
  nomes?: Record<string, string>;
  novos?: Record<string, string> | Error;
  sigiloso?: boolean;
}

function falso(o: Opcoes = {}) {
  const area = o.area ?? areaMemoria();
  const relogio = { ms: AGORA };
  const loja = new LojaProcesso(area, "h|u", "1", { agora: () => relogio.ms, sigiloso: Boolean(o.sigiloso), esperar: async () => {} });
  const chamadas: Array<{ pararQuando: boolean; cache: { hash: string } | null | undefined }> = [];
  const consultas = { n: 0 };
  const estado = { andamentos: o.andamentos ?? DOIS, completo: o.completo ?? false };
  const ctx: ContextoBloco = {
    loja,
    sigiloso: Boolean(o.sigiloso),
    unidade: { sigla: "TESTE" },
    agora: () => new Date(relogio.ms),
    async coletarHistorico(op) {
      chamadas.push({ pararQuando: Boolean(op.pararQuando), cache: op.cache });
      // Como o núcleo: sem parada pedida, lê tudo.
      const completo = op.pararQuando ? estado.completo : true;
      return {
        andamentos: estado.andamentos,
        total: completo ? estado.andamentos.length : 300,
        hash: "hash-1",
        completo,
        aproveitouCache: false,
      };
    },
    nomesDeBlocos: {
      ler: async () => o.nomes ?? {},
      async consultar() {
        consultas.n += 1;
        if (o.novos instanceof Error) throw o.novos;
        return o.novos ?? {};
      },
    },
  };
  const dado = () => loja.ler<DadoBlocoInterno>("blocoInterno").dado;
  return { ctx, loja, area, relogio, chamadas, consultas, estado, dado };
}

export async function verificarBlocoInterno(): Promise<void> {
  secao("bloco interno: parada no primeiro bloco e nome");
  {
    const f = falso({ novos: { "148": "CERTIDÕES 2026" } });
    await consultarBlocoInterno(f.ctx);
    const d = f.dado();
    checar("pede parada antecipada", f.chamadas[0]?.pararQuando === true);
    checar(
      "so o mais recente, com nome, parcial",
      JSON.stringify(d?.blocos) === JSON.stringify([{ numero: "148", nome: "CERTIDÕES 2026" }]) && d?.completo === false,
      d,
    );
    checar("nome desconhecido: uma consulta a lista", f.consultas.n === 1);
    checar("leitura interrompida nao vira historico guardado", (await f.loja.lerHistorico()) === null);
  }
  {
    const f = falso({ nomes: { "148": "A" } });
    await consultarBlocoInterno(f.ctx);
    checar("nome ja conhecido: nenhuma consulta a lista", f.consultas.n === 0 && f.dado()?.blocos[0]?.nome === "A");
  }
  for (const [caso, novos] of [
    ["falha", new Error("sem rede")],
    ["sem o numero", { "9": "x" }],
  ] as const) {
    const f = falso({ novos });
    const erro = await lanca(() => consultarBlocoInterno(f.ctx));
    checar(
      `lista ${caso}: fica so o numero, sem erro`,
      erro === null && f.dado()?.blocos[0]?.numero === "148" && f.dado()?.blocos[0]?.nome === undefined,
    );
  }

  secao("bloco interno: so se afirma o que foi lido");
  {
    const f = falso({ andamentos: [and("Processo recebido na unidade")], completo: true });
    await consultarBlocoInterno(f.ctx);
    checar("completo sem blocos", f.dado()?.blocos.length === 0 && f.dado()?.completo === true);
    checar("completo vira historico guardado", (await f.loja.lerHistorico())?.total === 1);
  }
  {
    const f = falso({ andamentos: [and("Processo recebido na unidade")] });
    const erro = await lanca(() => consultarBlocoInterno(f.ctx));
    checar("incompleto sem blocos: lanca e nao publica", erro !== null && f.loja.ler("blocoInterno").estado !== "pronto");
  }
  {
    const f = falso({ completo: true });
    await consultarBlocoInterno(f.ctx);
    await consultarBlocoInterno(f.ctx);
    checar("historico valido: nao coleta de novo", f.chamadas.length === 1 && f.dado()?.blocos.length === 2);
    await consultarBlocoInterno(f.ctx, { atualizar: true });
    checar("atualizar coleta com o cache como base", f.chamadas.length === 2 && f.chamadas[1]?.cache?.hash === "hash-1");
  }
  {
    const f = falso();
    await consultarBlocoInterno(f.ctx);
    await consultarBlocoInterno(f.ctx, { todos: true });
    checar(
      "todos depois de parcial: coleta sem parada e mostra os dois",
      f.chamadas[1]?.pararQuando === false && f.dado()?.completo === true && f.dado()?.blocos.length === 2,
      f.dado(),
    );
  }
  {
    const f = falso({ sigiloso: true });
    const erro = await lanca(() => consultarBlocoInterno(f.ctx));
    checar("sigiloso: lanca sem coletar", erro !== null && f.chamadas.length === 0);
  }

  secao("bloco interno: o resultado mais novo vence o historico antigo");
  {
    const area = areaMemoria();
    const a = falso({ area, completo: true, andamentos: [ins(40)] });
    await consultarBlocoInterno(a.ctx);
    a.relogio.ms += 60_000;
    a.estado.andamentos = [ins(148), ins(40)];
    a.estado.completo = false;
    await consultarBlocoInterno(a.ctx, { atualizar: true });
    await tique(20);
    const b = falso({ area });
    b.relogio.ms = a.relogio.ms + 60_000;
    await restaurarBlocoInterno(b.ctx);
    checar("reabrir mantem a parcial mais nova", b.dado()?.blocos[0]?.numero === "148" && b.dado()?.completo === false, b.dado());
    checar("restaurar nao consulta a lista nem coleta", b.consultas.n === 0 && b.chamadas.length === 0);
    await consultarBlocoInterno(b.ctx, { todos: true });
    checar("ver todos nao usa o historico mais velho que a parcial", b.chamadas.length === 1);
  }

  secao("bloco interno: resultado de uma unidade nao vale em outra");
  {
    const a = falso();
    await consultarBlocoInterno(a.ctx);
    checar("a consulta anota a unidade", a.dado()?.unidade === "TESTE", a.dado());
    await tique(20);
    const b = falso({ area: a.area, completo: true, andamentos: [] });
    b.ctx.unidade = { sigla: "OUTRA" };
    await b.ctx.loja.carregar("blocoInterno", async () => (await b.loja.lerGuardada<DadoBlocoInterno>("blocoInterno")) as DadoBlocoInterno);
    await consultarBlocoInterno(b.ctx);
    checar(
      "na outra unidade consulta de novo e nao herda o bloco",
      b.chamadas.length === 1 && b.dado()?.unidade === "OUTRA" && b.dado()?.blocos.length === 0,
      b.dado(),
    );
  }

  secao("bloco interno: a chegada do nome nao desfaz um resultado mais novo");
  {
    const f = falso();
    let liberar: (v: Record<string, string>) => void = () => {};
    f.ctx.nomesDeBlocos.consultar = () =>
      new Promise((r) => {
        liberar = r;
      });
    const p = consultarBlocoInterno(f.ctx);
    await tique(10);
    f.loja.definir<DadoBlocoInterno>("blocoInterno", {
      estado: "pronto",
      dado: { unidade: "TESTE", blocos: [{ numero: "148" }, { numero: "40" }], completo: true, coletadoEm: AGORA + 1 },
      em: 1,
    });
    liberar({ "148": "A", "40": "B" });
    await p;
    checar(
      "fica o completo, agora com os nomes",
      f.dado()?.completo === true &&
        f
          .dado()
          ?.blocos.map((b) => b.nome)
          .join() === "A,B",
      f.dado(),
    );
  }

  secao("bloco interno: cofre de nomes");
  {
    const area = areaMemoria();
    const chave = chaveNomesDeBlocos("h", "110");
    await guardarNomes(area, chave, [{ numero: "148", descricao: "CERTIDÕES 2026" }]);
    await guardarNomes(area, chave, [
      { numero: "148", descricao: "" },
      { numero: "40", descricao: "SERVIDORES" },
    ]);
    const v = (await area.obter(chave))[chave] as Record<string, string>;
    checar("chave por servidor e unidade, fora do prefixo podado", chave === "processo-blocos/h|110");
    checar("junta e descricao vazia nao apaga", v["148"] === "CERTIDÕES 2026" && v["40"] === "SERVIDORES", v);
    checar("texto com nome", textoDoBloco({ numero: "148", nome: "CERTIDÕES 2026" }) === "148 · CERTIDÕES 2026");
    checar("texto sem nome", textoDoBloco({ numero: "148" }) === "Bloco 148");
  }

  secao("bloco interno: nomes lidos da lista que o usuario abriu");
  {
    const linha = (n: string, d: string) =>
      `<tr><td><input type="checkbox" value="${n}"/></td><td>${n}</td><td>Gerado</td><td>TESTE</td><td>${d}</td></tr>`;
    const lista = paginaSintetica(
      `<table id="tblBlocos"><tr><th></th><th>Número</th><th>Estado</th><th>Geradora</th><th>Descrição</th></tr>${linha("148", "CERTIDÕES 2026")}${linha("40", "")}</table>`,
    );
    const area = areaMemoria();
    const lidos = await capturarNomesDaLista(lista, area, "k");
    const v = (await area.obter("k")).k as Record<string, string>;
    checar("le so os que tem descricao", lidos === 1 && v["148"] === "CERTIDÕES 2026" && !("40" in v), [lidos, v]);
    const vazia = areaMemoria();
    checar(
      "pagina sem a tabela: 0 e nada gravado",
      (await capturarNomesDaLista(paginaSintetica("<p>x</p>"), vazia, "k")) === 0 && !(await vazia.obter("k")).k,
    );
  }
}
