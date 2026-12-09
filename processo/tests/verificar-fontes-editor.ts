/** Fontes de dados do editor: protocolo e unidade no cache, lista de usuários e data de recebimento (formato do legado). */
import { areaMemoria } from "@comum/armazenamento/area";
import type { Andamento } from "@nucleo/dominio/historico";
import { chaveCache } from "../src/modelo/constantes";
import type { HistoricoGuardado } from "../src/modelo/dados";
import { LojaProcesso } from "../src/modelo/loja";
import { operacoesDe } from "../src/pagina/operacoes";
import { gravarRecebimento, LIMITE_REGISTROS, registroDeRecebimento } from "../src/pagina/recebimento";
import { checar, secao } from "./util";

const sem = async () => {};
const deps = (extra: Record<string, unknown> = {}) => ({ agora: () => 1000, esperar: sem, ...extra });

function armazemFalso(inicial: Record<string, string> = {}): Pick<Storage, "getItem" | "setItem"> & { lido(k: string): unknown } {
  const m = new Map<string, string>(Object.entries(inicial));
  return {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, String(v)),
    lido: (k) => (m.has(k) ? JSON.parse(m.get(k) as string) : undefined),
  };
}

const andamento = (a: Partial<Andamento> & Pick<Andamento, "unidade" | "descricao">): Andamento =>
  ({ data: "", usuario: "x", ...a }) as Andamento;
const historico = (): HistoricoGuardado => ({ coletadoEm: 1, hash: "h", total: 0, andamentos: [] });

export async function verificarFontesEditor(): Promise<void> {
  secao("fontes do editor: loja");
  {
    const area = areaMemoria();
    const loja = new LojaProcesso(area, "h|u", "900", deps({ protocolo: "50300.000001/2026-11", unidade: "SEAD" }));
    await loja.carregar("anotacao", async () => ({ texto: "oi", prioridade: false }));
    const e = (await area.obter(chaveCache("h|u", "900")))[chaveCache("h|u", "900")] as Record<string, unknown>;
    checar("loja grava protocolo e unidade na entrada", e?.protocolo === "50300.000001/2026-11" && e?.unidade === "SEAD", e);

    const area2 = areaMemoria();
    const sem2 = new LojaProcesso(area2, "h|u", "901", deps());
    await sem2.carregar("anotacao", async () => ({ texto: "oi", prioridade: false }));
    const e2 = (await area2.obter(chaveCache("h|u", "901")))[chaveCache("h|u", "901")] as Record<string, unknown>;
    checar("sem protocolo nem unidade os campos nao existem", !("protocolo" in e2) && !("unidade" in e2), e2);
  }
  {
    const chamadas: HistoricoGuardado[] = [];
    const sig = new LojaProcesso(
      areaMemoria(),
      "h|u",
      "1",
      deps({ sigiloso: true, aoGuardarHistorico: (h: HistoricoGuardado) => chamadas.push(h) }),
    );
    await sig.guardarHistorico(historico());
    checar("loja sigilosa nao chama aoGuardarHistorico", chamadas.length === 0);

    const h = historico();
    const normal = new LojaProcesso(areaMemoria(), "h|u", "2", deps({ aoGuardarHistorico: (x: HistoricoGuardado) => chamadas.push(x) }));
    await normal.guardarHistorico(h);
    checar("loja chama aoGuardarHistorico com o historico guardado", chamadas.length === 1 && chamadas[0] === h);

    const falha = new LojaProcesso(
      areaMemoria(),
      "h|u",
      "3",
      deps({
        aoGuardarHistorico: () => {
          throw new Error("x");
        },
      }),
    );
    let lancou = false;
    await falha.guardarHistorico(historico()).catch(() => {
      lancou = true;
    });
    checar("erro no aoGuardarHistorico e engolido", !lancou);
  }

  secao("fontes do editor: lista de usuarios");
  {
    const arm = armazemFalso({ optionsPro: JSON.stringify({ outra: 1 }) });
    const loja = new LojaProcesso(areaMemoria(), "h|u", "900", deps());
    const op = operacoesDe({} as never, { protocolo: "p" } as never, loja, {
      armazenamento: arm,
      lerAtribuicao: async () => ({ opcoes: [{ valor: "101", texto: "joao - João Silva" }] }),
    });
    await op.opcoesAtribuicao();
    checar(
      "opcoesAtribuicao renova arrayListUsersSEI",
      JSON.stringify(arm.lido("optionsPro")) ===
        JSON.stringify({ outra: 1, arrayListUsersSEI: [{ name: "joao - João Silva", value: "101" }] }),
      arm.lido("optionsPro"),
    );
    const arm2 = armazemFalso({ optionsPro: JSON.stringify({ outra: 1 }) });
    const op2 = operacoesDe({} as never, { protocolo: "p" } as never, loja, {
      armazenamento: arm2,
      lerAtribuicao: async () => ({ opcoes: [] }),
    });
    await op2.opcoesAtribuicao();
    checar("lista vazia nao grava", JSON.stringify(arm2.lido("optionsPro")) === JSON.stringify({ outra: 1 }), arm2.lido("optionsPro"));
  }

  secao("fontes do editor: recebimento");
  {
    const agora = new Date(2026, 10, 8, 14, 5, 9);
    const p = { idProcedimento: "900", protocolo: "50300.000001/2026-11", sigla: "SEAD", agora };
    const andamentos = [
      andamento({ unidade: "SEAD", descricao: "Processo recebido na unidade", dataISO: "2026-11-03T10:15:00", data: "03/11/2026 10:15" }),
      andamento({
        unidade: "SEAD",
        descricao: "Processo remetido pela unidade GAB",
        dataISO: "2026-10-20T08:00:00",
        data: "20/10/2026 08:00",
      }),
      andamento({ unidade: "GAB", descricao: "Processo público gerado", dataISO: "2026-10-01T09:00:00", data: "01/10/2026 09:00" }),
    ];
    const r = registroDeRecebimento(andamentos, p);
    const esperado = {
      id_procedimento: "900",
      processo: "50300.000001/2026-11",
      datahora: "2026-11-03 10:15:00",
      unidade: "SEAD",
      descricao: "Processo recebido na unidade",
      datetime: "2026-11-08 14:05:09",
      datesend: "2026-10-20 08:00:00",
      descricaosend: "Processo remetido pela unidade GAB",
      unidadesend: "GAB",
      unidadesendfull: "",
      datageracao: "2026-10-01 09:00:00",
      descricaodatageracao: "Processo público gerado",
      observacoes: "",
      acompanhamentoesp: "",
    };
    checar("recebimento: recebido na unidade", JSON.stringify(r) === JSON.stringify(esperado), r);

    const g = registroDeRecebimento(
      [andamento({ unidade: "SEAD", descricao: "Processo restrito gerado", dataISO: "2026-10-01T09:00:00" })],
      p,
    );
    checar(
      "recebimento: so gerado na unidade",
      g?.descricao === "Processo restrito gerado" &&
        g.datahora === "2026-10-01 09:00:00" &&
        g.datesend === "" &&
        g.datageracao === "2026-10-01 09:00:00",
      g,
    );
    checar(
      "recebimento: nada da unidade",
      registroDeRecebimento([andamento({ unidade: "GAB", descricao: "Processo recebido na unidade" })], p) === null,
    );
    checar("recebimento: sigla sem diferenca de caixa", registroDeRecebimento(andamentos, { ...p, sigla: "sead" })?.unidade === "SEAD");
    const s = registroDeRecebimento(
      [andamento({ unidade: "SEAD", descricao: "Processo recebido na unidade", data: "03/11/2026 10:15" })],
      p,
    );
    checar("recebimento sem dataISO usa a data do SEI", s?.datahora === "2026-11-03 10:15:00", s);

    const arm = armazemFalso({
      configDataRecebimentoPro: JSON.stringify([{ id_procedimento: "1" }, { id_procedimento: "900", datahora: "x" }]),
    });
    if (r) gravarRecebimento(arm, r);
    const lista = arm.lido("configDataRecebimentoPro") as Array<Record<string, string>>;
    checar(
      "gravarRecebimento troca o do mesmo processo e mantem os outros",
      lista.length === 2 && lista[0]?.id_procedimento === "1" && lista[1]?.datahora === "2026-11-03 10:15:00",
      lista,
    );
    const vazio = armazemFalso();
    if (r) gravarRecebimento(vazio, r);
    const cheia = armazemFalso({
      configDataRecebimentoPro: JSON.stringify(Array.from({ length: LIMITE_REGISTROS }, (_, n) => ({ id_procedimento: `x${n}`, datetime: `2026-01-01 00:00:${String(n % 60).padStart(2, "0")}` }))),
    });
    if (r) gravarRecebimento(cheia, { ...r, id_procedimento: "novo", datetime: "2026-12-01 00:00:00" });
    const podada = cheia.lido("configDataRecebimentoPro") as Array<Record<string, string>>;
    checar("gravarRecebimento passa do limite e descarta os mais antigos", podada.length === LIMITE_REGISTROS && podada.some((x) => x.id_procedimento === "novo") && !podada.some((x) => x.id_procedimento === "x0"), podada.length);
    checar("gravarRecebimento cria a lista", (vazio.lido("configDataRecebimentoPro") as unknown[]).length === 1);
  }
}
