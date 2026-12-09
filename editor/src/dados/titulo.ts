/**
 * Titulo do editor no SEI (igual do 3.1 ao 5.0): "SIGLA_SISTEMA/SIGLA_ORGAO - NUMERO_SEI - TIPO_DO_DOCUMENTO".
 * O numero SEI do documento e sempre so digitos; a sigla do orgao ou o tipo podem ter hifen. Porte de `getPartesTituloEditorPro`.
 */
export function partesDoTitulo(titulo: string): { nr_sei: string; nome_documento: string } | null {
  const partes = titulo.split(" - ").map((v) => v.trim());
  for (let i = 1; i < partes.length - 1; i++) {
    if (/^\d+$/.test(partes[i] as string)) return { nr_sei: partes[i] as string, nome_documento: partes.slice(i + 1).join(" - ") };
  }
  return null;
}

/** Titulo da aba no modo `editor` do legado (`updateTitlePage`). `null` quando falta a especificacao. */
export function tituloDoEditor(tituloAtual: string, especificacao: string | undefined, protocolo: string): string | null {
  if (especificacao === undefined) return null;
  const partes = partesDoTitulo(tituloAtual);
  const titulo = partes ? `${partes.nome_documento} ${partes.nr_sei}` : tituloAtual;
  return `Editor: ${titulo} - ${especificacao} | SEI - Processo ${protocolo}`;
}
