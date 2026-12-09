/**
 * "Alterar informações do processo" (tipo de processo) em lote: a lista de tipos vem do formulário de alteração de um dos
 * processos marcados (`listarOpcoes`) e cada processo é alterado, um por vez, pelo `alterarProcesso` do núcleo. Tudo por clique.
 */
import { type AbrirModal, criarAbrirModal } from "@comum/ui/dialogo";
import { h, icone } from "@comum/ui/dom";
import { alterarProcesso } from "@nucleo/dominio/processo";
import { listarOpcoes, type OpcaoSei } from "@nucleo/dominio/opcoes";
import type { Sei } from "@nucleo/sei";
import type { ProcessoMarcado } from "../modelo/linhas";
import { prelocalizar } from "./localizar";

export interface DepsTipo {
  doc: Document;
  sei: () => Sei;
  processos: ProcessoMarcado[];
  abrirModal?: AbrirModal;
  listar?: typeof listarOpcoes;
  alterar?: typeof alterarProcesso;
}

export function abrirDialogoTipo(d: DepsTipo): void {
  const alvo = d.processos.filter((p) => !p.sigiloso);
  const seletor = h("select", { class: "spro-tipo-select", "aria-label": "Tipo de processo" }, h("option", { value: "" }, "Carregando lista…"));
  const estados = new Map<string, HTMLElement>();
  const lista = h(
    "ul",
    { class: "spro-tipo-lista" },
    ...alvo.map((p) => {
      const estado = h("span", {});
      estados.set(p.id, estado);
      return h("li", {}, `${p.numero} `, estado);
    }),
  );
  const aviso = h("p", { class: "spro-reab-aviso", hidden: true });
  const alterar = h("button", { type: "button", class: "spro-botao primario", disabled: true }, icone("lapis", 16), "Alterar");
  const corpo = h(
    "div",
    {},
    h("p", {}, alvo.length === 1 ? "O tipo do processo marcado será alterado." : `O tipo dos ${alvo.length} processos marcados será alterado.`),
    seletor,
    lista,
    aviso,
    h("div", { class: "spro-dialogo-rodape" }, alterar),
  );
  (d.abrirModal ?? criarAbrirModal())({ titulo: "Alterar informações do processo", conteudo: corpo, icone: "lapis", largura: 620 });

  void (async () => {
    try {
      await prelocalizar(d.sei(), alvo[0]!.numero, alvo[0]!.href);
      const tipos: OpcaoSei[] = await (d.listar ?? listarOpcoes)(d.sei(), "tipos_processo", alvo[0]!.numero);
      seletor.replaceChildren(h("option", { value: "" }, "Escolha o tipo…"), ...tipos.map((t) => h("option", { value: t.nome }, t.nome)));
      alterar.disabled = false;
    } catch (e) {
      seletor.replaceChildren(h("option", { value: "" }, `Não foi possível ler os tipos: ${e instanceof Error ? e.message : "erro"}`));
    }
  })();

  alterar.addEventListener("click", () => {
    const tipo = seletor.value;
    if (!tipo) return;
    void (async () => {
      alterar.disabled = true;
      let feitos = 0;
      for (const p of alvo) {
        const estado = estados.get(p.id)!;
        estado.textContent = "alterando…";
        try {
          await prelocalizar(d.sei(), p.numero, p.href);
          const r = await (d.alterar ?? alterarProcesso)(d.sei(), p.numero, { tipo }, { aplicar: true });
          estado.textContent = r.aplicado ? "alterado" : r.resumo;
          if (r.aplicado) feitos += 1;
        } catch (e) {
          estado.textContent = `não alterado: ${e instanceof Error ? e.message : "erro"}`;
        }
      }
      aviso.hidden = false;
      aviso.textContent = feitos ? `${feitos} processo(s) alterado(s). Atualize a tela para ver o novo tipo.` : "Nenhum processo foi alterado.";
      alterar.replaceWith(h("button", { type: "button", class: "spro-botao primario", onclick: () => d.doc.defaultView?.location.reload() }, "Atualizar a tela"));
    })();
  });
}
