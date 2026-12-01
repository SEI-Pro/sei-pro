/**
 * A linha do cabeçalho. O SEI entrega o cabeçalho como uma linha comum de `<th>` (sem `<thead>`); o `<thead>` só
 * aparece depois, quando o tablesorter da página reorganiza a tabela. Como a coluna é montada antes disso, procurar
 * só `thead tr` deixava a coluna sem título e as colunas desalinhadas (visto no SEI 5.0.0).
 */
export function linhaDoCabecalho(tabela: Element): Element | null {
  const doThead = tabela.querySelector("thead tr");
  if (doThead?.querySelector("th")) return doThead;
  for (const tr of tabela.querySelectorAll("tr")) {
    if (tr.querySelector("th") && !tr.querySelector("td")) return tr;
  }
  return null;
}
