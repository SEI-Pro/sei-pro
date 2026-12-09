/** Os textos do resultado do envio, em português do Brasil (um lugar só, para a janela e os testes). */
import type { EstadoItem } from "./fila";

export interface ResultadoArquivo {
  nome: string;
  estado: EstadoItem;
  mensagem?: string;
}

export interface ResultadoProcesso {
  /** Número do processo (ou o texto que o identifica na janela). */
  processo: string;
  arquivos: ResultadoArquivo[];
  /** Falha do processo inteiro (não abriu, sem permissão): nenhum arquivo foi tentado. */
  erro?: string;
}

function plural(n: number, um: string, varios: string): string {
  return `${n} ${n === 1 ? um : varios}`;
}

export function resumoDoProcesso(r: ResultadoProcesso): string {
  if (r.erro) return `Não foi possível enviar: ${r.erro}`;
  const ok = r.arquivos.filter((a) => a.estado === "ok").length;
  const falhas = r.arquivos.filter((a) => a.estado === "erro").length;
  const cancelados = r.arquivos.filter((a) => a.estado === "cancelado").length;
  const incertos = r.arquivos.filter((a) => a.estado === "incerto").length;
  const partes = [`${plural(ok, "documento enviado", "documentos enviados")} de ${r.arquivos.length}`];
  if (falhas) partes.push(plural(falhas, "falhou", "falharam"));
  if (cancelados) partes.push(plural(cancelados, "cancelado", "cancelados"));
  if (incertos) partes.push(`${plural(incertos, "pode ter sido criado", "podem ter sido criados")}: confira a árvore antes de reenviar`);
  return `${partes.join("; ")}.`;
}

export function resumoGeral(rs: readonly ResultadoProcesso[]): string {
  const certos = rs.filter((r) => !r.erro && r.arquivos.every((a) => a.estado === "ok")).length;
  const docs = rs.reduce((n, r) => n + r.arquivos.filter((a) => a.estado === "ok").length, 0);
  if (rs.length === 1 && rs[0]) return resumoDoProcesso(rs[0]);
  const problemas = rs.length - certos;
  const base = `${plural(docs, "documento enviado", "documentos enviados")} em ${plural(certos, "processo", "processos")} de ${rs.length}`;
  return problemas ? `${base}; ${plural(problemas, "processo ficou com pendência", "processos ficaram com pendência")}.` : `${base}.`;
}
