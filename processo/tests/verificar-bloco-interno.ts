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
  /** A primeira página do histórico. */
  andamentos?: Andamento[];
  /** Não há páginas além da primeira. */
  completo?: boolean;
  /** As páginas seguintes, uma lista por página. */
  resto?: Andamento[][];
  /** A coleta volta incompleta sem ninguém ter pedido parada. */
  truncado?: boolean;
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
  const paginas = { n: 0 };
  const ctx: ContextoBloco = {
    loja,
    sigiloso: Boolean(o.sigiloso),
    unidade: { sigla: "TESTE" },
    agora: () => new Date(relogio.ms),
    async coletarHistorico(op) {
      chamadas.push({ pararQuando: Boolean(op.pararQuando), cache: op.cache });
      // Como o núcleo: página a página, perguntando se para enquanto há próxima.
      const resto = estado.completo ? [] : (o.resto ?? [[]]);
      const lidos = [...estado.andamentos];
      let parou = false;
      paginas.n = 1;
      for (const pagina of resto) {
        if (await op.pararQuando?.(lidos)) {
          parou = true;
          break;
        }
        lidos.push(...pagina);
        paginas.n += 1;
      }
      const completo = !parou && !o.truncado;
      return { andamentos: lidos, total: completo ? lidos.length : 300, hash: "hash-1", completo, aproveitouCache: false };
    },
    nomesDeBlocos: {
      ler: async () => o.nomes ?? {},
      async consultar() {
        consultas.n += 1;
        if (o.novos instanceof Error) throw o.novos;
        // A lista de blocos internos: por padrão os dois blocos de teste estão nela, sem descrição.
        return { ...(o.nomes ?? {}), ...(o.novos ?? { "148": "", "40": "" }) };
      },
    },
  };
  const dado = () => loja.ler<DadoBlocoInterno>("blocoInterno").dado;
  return { ctx, loja, area, relogio, chamadas, consultas, estado, dado, paginas };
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

  secao("bloco interno: so e interno o que esta na lista de blocos internos");
  const REUNIAO = ins(22020);
  {
    // O de reunião é o mais recente; o interno está na página seguinte.
    const f = falso({ andamentos: [REUNIAO], resto: [[ins(148)], [ins(7)]], novos: { "148": "CERTIDÕES 2026" } });
    await consultarBlocoInterno(f.ctx);
    const d = f.dado();
    checar("passa pelo de reuniao e para no interno", f.paginas.n === 2 && d?.completo === false, [f.paginas.n, d]);
    checar(
      "o de reuniao fica marcado, o interno com nome",
      JSON.stringify(d?.blocos) ===
        JSON.stringify([
          { numero: "22020", foraDaLista: true },
          { numero: "148", nome: "CERTIDÕES 2026" },
        ]),
      d?.blocos,
    );
    checar("uma consulta a lista por clique, e anota que conferiu", f.consultas.n === 1 && d?.listaConferida === true, f.consultas.n);
  }
  {
    // Só bloco de reunião: lê até o fim e não o apresenta como interno.
    const f = falso({ andamentos: [REUNIAO], resto: [[]], novos: {} });
    await consultarBlocoInterno(f.ctx);
    const d = f.dado();
    checar("so reuniao: le o historico inteiro", f.paginas.n === 2 && d?.completo === true, [f.paginas.n, d]);
    checar(
      "... marcado como fora da lista, uma consulta",
      d?.blocos[0]?.foraDaLista === true && d?.listaConferida === true && f.consultas.n === 1,
      d,
    );
    await restaurarBlocoInterno(f.ctx);
    checar("reabrir mantem que a lista foi conferida", f.dado()?.listaConferida === true && f.consultas.n === 1, f.dado());
  }
  {
    const f = falso({ andamentos: [ins(148)], novos: { "148": "" } });
    await consultarBlocoInterno(f.ctx);
    checar(
      "interno sem descricao e confirmado: para na 1a pagina",
      f.paginas.n === 1 && JSON.stringify(f.dado()?.blocos) === JSON.stringify([{ numero: "148" }]),
      f.dado(),
    );
  }
  {
    const f = falso({ andamentos: [ins(148)], resto: [[]], novos: new Error("sem rede") });
    const erro = await lanca(() => consultarBlocoInterno(f.ctx));
    const d = f.dado();
    checar("lista falha: le ate o fim, sem erro", erro === null && f.paginas.n === 2 && d?.completo === true, [erro, d]);
    checar(
      "... bloco nao confirmado e sem dizer que a lista foi conferida",
      d?.blocos[0]?.foraDaLista === true && !d?.listaConferida && f.consultas.n === 1,
      [d, f.consultas.n],
    );
  }
  {
    const f = falso({ andamentos: [REUNIAO], truncado: true, novos: {} });
    const erro = await lanca(() => consultarBlocoInterno(f.ctx));
    checar("incompleto sem bloco confirmado: lanca e nao publica", erro !== null && f.loja.ler("blocoInterno").estado !== "pronto");
  }

  secao("bloco interno: so se afirma o que foi lido");
  {
    const f = falso({ andamentos: [and("Processo recebido na unidade")], completo: true });
    await consultarBlocoInterno(f.ctx);
    checar("completo sem blocos", f.dado()?.blocos.length === 0 && f.dado()?.completo === true);
    checar("completo vira historico guardado", (await f.loja.lerHistorico())?.total === 1);
  }
  {
    const f = falso({ andamentos: [and("Processo recebido na unidade")], truncado: true });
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
    const f = falso({ completo: true });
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
    checar("le todos os numeros, com ou sem descricao", lidos === 2 && v["148"] === "CERTIDÕES 2026" && v["40"] === "", [lidos, v]);
    const vazia = areaMemoria();
    checar(
      "pagina sem a tabela: 0 e nada gravado",
      (await capturarNomesDaLista(paginaSintetica("<p>x</p>"), vazia, "k")) === 0 && !(await vazia.obter("k")).k,
    );
  }
}
