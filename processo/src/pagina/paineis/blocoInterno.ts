import { h } from "@comum/ui/dom";
import { type DadoBlocoInterno, historicoVale, textoDoBloco } from "../../modelo/dados";
import { nota } from "../../ui/estados";
import type { ContextoProcesso } from "../contexto";
import { copiavel, type DefPainel, fatia, linha } from "./comum";

/**
 * Bloco interno não tem leitura sem custo: só sai do histórico. Nada consulta sozinho; o painel mostra a última
 * consulta enquanto vale (30 min) e, senão, o link “Carregar do histórico”. A consulta para no primeiro bloco interno em
 * que o processo está; “Ver todos” lê o histórico inteiro. Só o resultado completo pode dizer “Nenhum bloco”. O que não
 * foi visto na lista de blocos internos (reunião, concluído) aparece à parte, sem ser apresentado como interno.
 */
export const painelBlocoInterno: DefPainel = {
  tipo: "bloco_interno",
  titulo: "Bloco Interno",
  icone: "livro",
  desenhar(ctx) {
    const d = fatia<DadoBlocoInterno>(ctx, "blocoInterno").dado;
    const aviso = h("span", { class: "spro-p-nota", hidden: true }, "Não foi possível carregar o histórico do processo.");
    const link = (rotulo: string, pedido: Pedido) => botao(ctx, aviso, rotulo, pedido);
    // Cache de versão anterior (sem `blocos`) ou de outra unidade: vale como nunca consultado.
    if (!d?.blocos || d.unidade !== ctx.unidade.sigla || !historicoVale(d.coletadoEm, ctx.agora().getTime())) {
      return { estado: "pronto", desenho: { corpo: [h("div", { class: "spro-p-linha" }, link("Carregar do histórico", {}), aviso)] } };
    }
    const hora = new Date(d.coletadoEm).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    const internos = d.blocos.filter((b) => !b.foraDaLista);
    const fora = d.blocos.filter((b) => b.foraDaLista).map((b) => b.numero);
    const blocos = internos.map((b) => linha(copiavel(ctx, textoDoBloco(b))));
    if (!d.blocos.length) blocos.push(linha(nota("Nenhum bloco localizado.")));
    else if (!internos.length && d.listaConferida) blocos.push(linha(nota("Nenhum bloco interno aberto localizado.")));
    if (fora.length) blocos.push(linha(nota(avisoForaDaLista(fora, Boolean(d.listaConferida), internos.length > 0))));
    const acoes = d.completo
      ? [link("Atualizar", { todos: true, atualizar: true })]
      : [link("Atualizar", { atualizar: true }), link("Ver todos", { todos: true })];
    const quando = `${d.completo ? "" : "bloco mais recente · "}consultado às ${hora}`;
    return { estado: "pronto", desenho: { corpo: [...blocos, linha(nota(quando)), h("div", { class: "spro-p-linha" }, ...acoes, aviso)] } };
  },
};

function avisoForaDaLista(numeros: string[], conferida: boolean, temInterno: boolean): string {
  const varios = numeros.length > 1;
  const quais = varios ? `nos blocos ${numeros.slice(0, -1).join(", ")} e ${numeros.at(-1)}` : `no bloco ${numeros[0]}`;
  // Sem a conferência não se afirma que o número está fora da lista.
  const inicio = conferida || temInterno ? "Também consta" : "Consta";
  if (!conferida) return `${inicio} ${quais}, ainda não conferido${varios ? "s" : ""} na lista de blocos internos.`;
  const estar = varios ? "estão" : "está";
  return `${inicio} ${quais}, que não ${estar} na lista de blocos internos (pode ser de reunião ou concluído).`;
}

type Pedido = { todos?: boolean; atualizar?: boolean };

function botao(ctx: ContextoProcesso, aviso: HTMLElement, rotulo: string, pedido: Pedido): HTMLButtonElement {
  const b = h("button", { type: "button", class: "spro-p-link discreto" }, rotulo) as HTMLButtonElement;
  b.addEventListener("click", () => {
    if (b.disabled) return;
    b.disabled = true;
    aviso.hidden = true;
    b.textContent = "Carregando…";
    void ctx
      .aoPedirBlocoInterno({
        ...pedido,
        aoProgresso: (feito, total) => {
          b.textContent = `Carregando… página ${feito} de ${total}`;
        },
      })
      .then((ok) => {
        // Com a consulta pronta a fatia mudou e o painel já foi redesenhado; este botão só importa quando falhou.
        b.disabled = false;
        b.textContent = rotulo;
        aviso.hidden = ok;
      });
  });
  return b;
}
