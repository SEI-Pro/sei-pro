/**
 * Data de recebimento do processo na unidade, gravada em `configDataRecebimentoPro` (localStorage) no formato do legado
 * (`getDataRecebimentoPro`): a grade de controle de processos e o editor leem dali. Sem requisição: parte do histórico que
 * o `processo/` já coletou.
 */
import type { Andamento } from "@nucleo/dominio/historico";

type Armazenamento = Pick<Storage, "getItem" | "setItem">;

const CHAVE = "configDataRecebimentoPro";
const REMETIDO = "Processo remetido pela unidade";
/** A lista não cresce sem fim: passando disso, saem os registros mais antigos (pelo `datetime` da coleta). */
export const LIMITE_REGISTROS = 2000;

export interface RegistroRecebimento {
  id_procedimento: string;
  processo: string;
  datahora: string;
  unidade: string;
  descricao: string;
  datetime: string;
  datesend: string;
  descricaosend: string;
  unidadesend: string;
  unidadesendfull: string;
  datageracao: string;
  descricaodatageracao: string;
  observacoes: string;
  acompanhamentoesp: string;
}

const dois = (n: number): string => String(n).padStart(2, "0");

/** "aaaa-mm-dd hh:mm:ss" no relógio local, como o `moment().format` do legado. */
function agoraTexto(d: Date): string {
  return `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())} ${dois(d.getHours())}:${dois(d.getMinutes())}:${dois(d.getSeconds())}`;
}

/** A data do andamento como o legado a guarda ("aaaa-mm-dd hh:mm:ss"): da `dataISO`, senão da `data` "dd/mm/aaaa hh:mm". */
function dataDoAndamento(a: Andamento): string {
  if (a.dataISO) return a.dataISO.replace("T", " ").replace(/^(\S+ \d{2}:\d{2})$/, "$1:00");
  const m = /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/.exec(a.data);
  return m ? `${m[3]}-${m[2]}-${m[1]} ${m[4] ?? "00"}:${m[5] ?? "00"}:00` : "";
}

const ehGerado = (a: Andamento): boolean =>
  a.descricao.includes("Processo público gerado") || a.descricao.includes("Processo restrito gerado");

/**
 * O registro de recebimento da unidade atual, ou `null` se o histórico não tem andamento dela. `andamentos` vem do mais
 * recente ao mais antigo (a ordem do SEI): vale o primeiro de cada regra.
 */
export function registroDeRecebimento(
  andamentos: Andamento[],
  p: { idProcedimento: string; protocolo: string; sigla: string; agora: Date },
): RegistroRecebimento | null {
  const sigla = p.sigla.trim().toLowerCase();
  const daUnidade = (a: Andamento): boolean => a.unidade.trim().toLowerCase() === sigla;
  const gerado = andamentos.find(ehGerado);
  const remetido = andamentos.find((a) => daUnidade(a) && a.descricao.includes(REMETIDO));
  const base = andamentos.find(
    (a) =>
      daUnidade(a) &&
      (a.descricao === "Processo recebido na unidade" || a.descricao === "Reabertura do processo na unidade" || ehGerado(a)),
  );
  if (!base) return null;
  return {
    id_procedimento: p.idProcedimento,
    processo: p.protocolo,
    datahora: dataDoAndamento(base),
    unidade: base.unidade,
    descricao: base.descricao,
    datetime: agoraTexto(p.agora),
    datesend: remetido ? dataDoAndamento(remetido) : "",
    descricaosend: remetido?.descricao ?? "",
    unidadesend: remetido ? remetido.descricao.replace(REMETIDO, "").trim() : "",
    unidadesendfull: "",
    datageracao: gerado ? dataDoAndamento(gerado) : "",
    descricaodatageracao: gerado?.descricao ?? "",
    observacoes: "",
    acompanhamentoesp: "",
  };
}

/** Troca o registro do mesmo processo (ou acrescenta) e mantém os dos outros, como o legado. Sem localStorage, não grava. */
export function gravarRecebimento(a: Armazenamento, r: RegistroRecebimento): void {
  try {
    const bruto = a.getItem(CHAVE);
    const atual: unknown = bruto ? JSON.parse(bruto) : [];
    const lista = Array.isArray(atual) ? (atual as Array<{ id_procedimento?: string; datetime?: string }>) : [];
    const i = lista.findIndex((x) => x.id_procedimento === r.id_procedimento);
    if (i === -1) lista.push(r);
    else lista[i] = r;
    if (lista.length > LIMITE_REGISTROS) {
      const quando = (x: { datetime?: string }): string => x.datetime ?? "";
      const ordenada = lista.map((x, n) => ({ x, n })).sort((a, b) => (quando(a.x) < quando(b.x) ? 1 : quando(a.x) > quando(b.x) ? -1 : b.n - a.n));
      const ficam = new Set(ordenada.slice(0, LIMITE_REGISTROS).map((o) => o.n));
      lista.splice(0, lista.length, ...lista.filter((_, n) => ficam.has(n)));
    }
    a.setItem(CHAVE, JSON.stringify(lista));
  } catch {
    // sem localStorage ou JSON antigo corrompido: o recebimento só não é lembrado
  }
}
