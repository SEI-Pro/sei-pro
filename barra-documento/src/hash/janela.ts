/**
 * Janela do código de integridade (hashcode): MD5 e SHA-256 do anexo mostrado, e "Comparar documento" com um arquivo
 * escolhido pelo usuário. O anexo é baixado só no clique (o mesmo link que o usuário usaria); nada é enviado a lugar nenhum.
 */
import type { AbrirModal } from "@comum/ui/dialogo";
import { h } from "@comum/ui/dom";
import { type Resumo, resumir } from "./resumo";

export interface DepsJanela {
  abrirModal: AbrirModal;
  /** Baixa o anexo (GET do link do próprio quadro). */
  baixar(): Promise<Uint8Array>;
  /** Nome do documento, como a árvore mostra. */
  nome: string;
}

export const TITULO_JANELA = "Visualizar Código de Integridade";

const valor = (classe: string, texto: string): HTMLElement => {
  const el = h("span", { class: `spro-hash-valor ${classe}`, tabindex: "0" }, texto);
  el.addEventListener("mouseup", () => {
    const sel = el.ownerDocument.defaultView?.getSelection();
    if (!sel) return;
    const faixa = el.ownerDocument.createRange();
    faixa.selectNodeContents(el);
    sel.removeAllRanges();
    sel.addRange(faixa);
  });
  return el;
};

function tabela(r: Resumo, sufixo = ""): HTMLElement {
  return h(
    "table",
    { class: "spro-hash-tabela" },
    h("tr", {}, h("th", { scope: "row" }, "MD5:"), h("td", {}, valor(`md5${sufixo}`, r.md5))),
    h("tr", {}, h("th", { scope: "row" }, "SHA256:"), h("td", {}, valor(`sha256${sufixo}`, r.sha256))),
  );
}

export function comparar(base: Resumo, outro: Resumo): { iguais: boolean; texto: string } {
  const iguais = base.md5 === outro.md5 && base.sha256 === outro.sha256;
  return { iguais, texto: iguais ? "Os códigos de integridade são idênticos" : "Os códigos de integridade NÃO são idênticos" };
}

function areaDeComparacao(base: Resumo): HTMLElement {
  const saida = h("div", { class: "spro-hash-saida", "aria-live": "polite" });
  const entrada = h("input", { type: "file", class: "spro-hash-arquivo", "aria-label": "Documento para comparar" });
  entrada.addEventListener("change", () => {
    const arquivo = entrada.files?.[0];
    if (!arquivo) return;
    saida.replaceChildren(h("p", {}, "Carregando dados..."));
    saida.removeAttribute("data-resultado");
    void arquivo
      .arrayBuffer()
      .then(resumir)
      .then((outro) => {
        const c = comparar(base, outro);
        saida.setAttribute("data-resultado", c.iguais ? "igual" : "diferente");
        saida.replaceChildren(h("p", { class: "spro-hash-veredito" }, c.texto), tabela(outro, "-comparado"));
      })
      .catch(() => saida.replaceChildren(h("p", {}, "Não foi possível ler o arquivo escolhido.")));
  });
  const caixa = h("div", { class: "spro-hash-comparar", hidden: true }, entrada, saida);
  return caixa;
}

export function montarResultado(nome: string, r: Resumo): HTMLElement {
  const area = areaDeComparacao(r);
  const alternar = h("button", { type: "button", class: "spro-hash-alternar", "aria-expanded": "false" }, "Comparar documento");
  alternar.addEventListener("click", () => {
    const aberto = area.hasAttribute("hidden");
    if (aberto) area.removeAttribute("hidden");
    else area.setAttribute("hidden", "");
    alternar.setAttribute("aria-expanded", String(aberto));
  });
  return h("div", { class: "spro-hash" }, h("h3", { class: "spro-hash-nome" }, nome), tabela(r), alternar, area);
}

/** Abre a janela e preenche quando o anexo chegar. Devolve a promessa do preenchimento (para os testes). */
export function abrirJanelaHash(d: DepsJanela): Promise<void> {
  const corpo = h("div", { class: "spro-hash" }, h("p", { role: "status" }, "Carregando dados..."));
  d.abrirModal({ titulo: TITULO_JANELA, conteudo: corpo, largura: 650 });
  return d
    .baixar()
    .then(resumir)
    .then((r) => corpo.replaceChildren(montarResultado(d.nome, r)))
    .catch((e) => {
      console.warn("[SEI Pro] código de integridade:", e);
      corpo.replaceChildren(h("p", { role: "alert" }, "Não foi possível baixar o documento para calcular o código de integridade."));
    });
}
