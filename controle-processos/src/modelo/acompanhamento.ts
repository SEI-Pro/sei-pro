/**
 * A lista de acompanhamentos especiais da unidade (tela `acompanhamento_listar`), no mesmo formato que o legado guardava em
 * `localStorage.dadosAcompanhamentoEspProcessoPro`, e as regras sobre ela: grupo de cada processo e quais processos já
 * chegaram à data de reabertura programada. Sem rede aqui: quem lê a tela é `pagina/lista.ts`.
 */

export interface ItemAcompanhamento {
  id_protocolo: string;
  /** Link do processo como o SEI o deu na lista (assinado com a unidade, em `infra_unidade_atual`). */
  url: string;
  processo: string;
  usuario: { name: string; user: string };
  data_hora: string;
  grupo: string;
  observacoes: string;
  acoes: string[];
  /** Pares escritos entre colchetes nas observações, por exemplo `["Reabertura":"10/12/2026 08:00"]`. */
  config: Record<string, string> | false;
}

export const CHAVE_LISTA = "dadosAcompanhamentoEspProcessoPro";

const texto = (el: Element | null | undefined): string => (el?.textContent ?? "").replace(/\s+/g, " ").trim();

/** Separa as observações do que vai entre colchetes (`[...]`), como o legado: o resto vira JSON `{...}`. */
export function lerConfig(bruto: string): { observacoes: string; config: Record<string, string> | false } {
  if (!bruto.includes("[") || !bruto.includes("]")) return { observacoes: bruto, config: false };
  const pecas = bruto.match(/([^[]+(?=]))/g);
  let config: Record<string, string> | false = false;
  try {
    const obj: unknown = JSON.parse(`{${(pecas ?? []).join(",")}}`);
    if (obj && typeof obj === "object") config = obj as Record<string, string>;
  } catch {
    config = false;
  }
  return { observacoes: bruto.split("[")[0]!.trim(), config };
}

/** Uma página da lista: uma linha por acompanhamento (a coluna do processo tem o link `procedimento_trabalhar`). */
export function lerItensDaPagina(doc: ParentNode): ItemAcompanhamento[] {
  const itens: ItemAcompanhamento[] = [];
  for (const tr of Array.from(doc.querySelectorAll("#frmAcompanhamentoLista #divInfraAreaTabela table tbody tr, #frmAcompanhamentoLista table.infraTable tr"))) {
    const td = Array.from(tr.children).filter((c) => c.tagName === "TD");
    const link = td[2]?.querySelector('a[href*="procedimento_trabalhar"]');
    const url = link?.getAttribute("href")?.replace(/&amp;/g, "&") ?? "";
    const id = /[?&]id_procedimento=(\d+)/.exec(url)?.[1];
    if (!link || !id) continue;
    const { observacoes, config } = lerConfig(texto(td[6]));
    const quem = td[3]?.querySelector("a");
    itens.push({
      id_protocolo: id,
      url,
      processo: texto(link),
      usuario: { name: quem?.getAttribute("title") ?? "", user: texto(quem) },
      data_hora: texto(td[4]),
      grupo: texto(td[5]),
      observacoes,
      acoes: Array.from(td[7]?.querySelectorAll("a") ?? [])
        .map((a) => a.getAttribute("href") ?? "")
        .filter(Boolean),
      config,
    });
  }
  return itens;
}

/** Junta páginas: vale a primeira ocorrência de cada processo (um por usuário que o acompanha). */
export function unirPaginas(paginas: ItemAcompanhamento[][]): ItemAcompanhamento[] {
  const vistos = new Set<string>();
  const r: ItemAcompanhamento[] = [];
  for (const item of paginas.flat()) {
    if (vistos.has(item.id_protocolo)) continue;
    vistos.add(item.id_protocolo);
    r.push(item);
  }
  return r;
}

/** Só valem os itens da unidade atual (o link traz `infra_unidade_atual`); item sem unidade no link continua valendo. */
export function daUnidade(itens: ItemAcompanhamento[], idUnidade: string): ItemAcompanhamento[] {
  if (!idUnidade) return itens;
  return itens.filter((i) => {
    const u = /[?&]infra_unidade_atual=(\d+)/.exec(i.url)?.[1] ?? "";
    return u === "" || u === idUnidade;
  });
}

/** Grupo do processo (o primeiro acompanhamento dele que tem grupo), ou "". */
export function grupoDoProcesso(itens: ItemAcompanhamento[], idProcedimento: string): string {
  return itens.find((i) => i.id_protocolo === idProcedimento && i.grupo !== "")?.grupo ?? "";
}

export interface Reabertura {
  id_protocolo: string;
  processo: string;
  observacoes: string;
  /** "dd/mm/aaaa hh:mm" como está escrito. */
  reabertura: string;
  url: string;
}

/** "10/12/2026 08:00" (ou só a data) como `Date` local; `null` fora do formato. */
export function dataDeReabertura(texto: string): Date | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/.exec(texto.trim());
  if (!m) return null;
  const d = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), Number(m[4] ?? 0), Number(m[5] ?? 0));
  return Number.isNaN(d.getTime()) ? null : d;
}

/**
 * Os processos com `Reabertura` já vencida que não estão na lista do Controle (concluídos na unidade). `abertos` são os
 * números dos processos que a tela do Controle mostra.
 */
export function candidatosReabertura(itens: ItemAcompanhamento[], abertos: ReadonlySet<string>, agora: Date): Reabertura[] {
  const r: Reabertura[] = [];
  for (const i of itens) {
    const quando = i.config ? i.config.Reabertura : undefined;
    const data = typeof quando === "string" ? dataDeReabertura(quando) : null;
    if (!data || data > agora || abertos.has(i.processo)) continue;
    r.push({ id_protocolo: i.id_protocolo, processo: i.processo, observacoes: i.observacoes, reabertura: quando as string, url: i.url });
  }
  return r;
}
