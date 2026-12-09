/**
 * Leitura da lista de acompanhamentos da unidade (`acompanhamento_listar`): o que o usuário veria folheando a tela, uma
 * requisição por página. Só roda por clique no botão de reabertura ou na checagem periódica dela (decisão 9.2). Deixa a
 * paginação da sessão do SEI na primeira página, como estava.
 */
import { Formulario } from "@nucleo/formulario/formulario";
import type { Sei } from "@nucleo/sei";
import type { Pagina } from "@nucleo/sessao/http";
import { lerItensDaPagina, unirPaginas, type ItemAcompanhamento } from "../modelo/acompanhamento";

const FORM = "#frmAcompanhamentoLista";
const MAX_PAGINAS = 200;

const pagina = (p: Pagina): number => Number.parseInt(Formulario.de(p, FORM).valor("hdnInfraPaginaAtual") ?? "0", 10) || 0;

export async function lerListaDoSei(sei: Sei, link: string, sinal?: AbortSignal): Promise<ItemAcompanhamento[]> {
  const ir = (p: Pagina, n: number): Promise<Pagina> =>
    Formulario.de(p, FORM, sei.http).definir({ hdnInfraPaginaAtual: String(n) }).enviar({ sinal, aceitarValidacao: true });
  let atual = await sei.http.obter(link, { sinal, aceitarValidacao: true });
  // O SEI guarda na sessão a última página vista: se o GET já veio adiantado, recomeça da primeira.
  if (atual.doc.querySelector("#lnkInfraPaginaAnteriorSuperior")) atual = await ir(atual, 0);
  const paginas = [lerItensDaPagina(atual.doc)];
  let n = 0;
  while (atual.doc.querySelector("#lnkInfraProximaPaginaSuperior") && n < MAX_PAGINAS) {
    n += 1;
    atual = await ir(atual, n);
    paginas.push(lerItensDaPagina(atual.doc));
  }
  if (n > 0 && pagina(atual) !== 0) await ir(atual, 0);
  return unirPaginas(paginas);
}
