import type { Editor } from "../adaptador/tipos";
import { type Rede, resolverSiglas, URL_LEGIS_API } from "../util/legis-api";
import { textoDosAlertas } from "../util/legistica/alertas";
import { enumerarNorma } from "../util/legistica/enumerar";
import { aplicarNormas, atualizarReferenciasInternas, siglasExternas } from "../util/legistica/referencias";
import type { Contexto, Recurso } from "./tipos";

/**
 * Modo "Enumerar norma" (porte de `sei-legis.js`, legado apagado em 07/12/2026): com o botao ligado, cada secao
 * editavel do CK4 e enumerada (Anexo, Titulo, Capitulo, Secao, Subsecao, Art., §, incisos, alineas e itens), as
 * referencias "#art2" viram links para o dispositivo e as "@Lei8666" sao resolvidas pela API de legislacao do SEI Pro.
 * Cada Enter reenumera a secao (depois do CK4 criar o paragrafo novo). O motor (`util/legistica/`) so mexe no que muda,
 * por DOM.
 *
 * Estado ligado/desligado: as classes `cke_button_on`/`cke_button_off` dos `.getLegisButtom` da pagina, como no
 * legado (ligado = algum com `cke_button_on`: o botao do CK5 nasce sem classe nenhuma). Desligar poe
 * `contenteditable="true"` em todo `.legis`, para o usuario poder editar a numeracao a mao.
 *
 * Diferencas do legado: so o CK4 (no CK5 `initLegis` so alterna o botao; o modo nunca funcionou la); secao somente
 * leitura (cabecalho) nao e enumerada; o alerta e atendido por delegacao no corpo (o legado ligava ouvintes em cada
 * span, perdidos a cada reescrita) e so com o modo ligado; o ouvinte do Enter e um por corpo (o legado religava a
 * cada clique no botao) e o corpo recriado (setData, Codigo-Fonte) e religado no `contentDom`.
 */

interface Estado {
  corposLigados: WeakSet<HTMLElement>;
  edsVigiados: WeakSet<object>;
}

const estados = new WeakMap<Document, Estado>();

function estadoDe(doc: Document): Estado {
  let e = estados.get(doc);
  if (!e) {
    e = { corposLigados: new WeakSet(), edsVigiados: new WeakSet() };
    estados.set(doc, e);
  }
  return e;
}

const ehElemento = (alvo: EventTarget | null): alvo is Element => !!alvo && typeof (alvo as Element).closest === "function";
const TEXTO_IGNORAR = "dois cliques para ignorar alerta";

function criar(c: Contexto) {
  const A = c.adaptador;
  const estado = estadoDe(c.doc);
  const rede: Rede = (url, init) => (c.fetch ?? c.win.fetch.bind(c.win))(url, init);

  const botoes = () => Array.from(c.doc.querySelectorAll<HTMLElement>(".getLegisButtom"));
  const ligado = () => botoes().some((b) => b.classList.contains("cke_button_on"));
  const marcar = (ligar: boolean) => {
    for (const b of botoes()) {
      b.classList.toggle("cke_button_on", ligar);
      b.classList.toggle("cke_button_off", !ligar);
    }
  };

  type Editar = (ed: Editor, fn: () => void) => void;

  /**
   * Roda `acao` com um `editar` que e o `withEdit` do adaptador e, no fim, devolve o foco a instancia que o tinha
   * antes: o `withEdit` do CK4 chama `focus()` e, sem isso, ligar o modo (todas as secoes) deixaria o cursor na ultima
   * secao, e a resposta tardia da API o puxaria para a secao da norma.
   */
  function mantendoFoco(acao: (editar: Editar) => void): void {
    const foco = A.getInstance();
    let ultimo = null as Editor | null;
    acao((ed, fn) => {
      A.withEdit(ed, fn);
      ultimo = ed;
    });
    if (foco && ultimo && ultimo !== foco) A.focus(foco);
  }

  /** Enumera a secao (um passo de desfazer) e, se houver "@sigla" nao resolvida, consulta a API e aplica (outro passo). */
  function aplicar(ed: Editor, editar: Editar): void {
    if (A.somenteLeitura(ed)) return;
    const corpo = A.getBodyContainer(ed);
    if (!corpo) return;
    editar(ed, () => {
      enumerarNorma(corpo, { manterEstilo: c.verifyOpcao("estilolegistica") });
      atualizarReferenciasInternas(corpo);
    });
    const siglas = siglasExternas(corpo);
    if (!siglas.length) return;
    void resolverSiglas(rede, URL_LEGIS_API, siglas).then((normas) => {
      // a resposta tardia nao escreve em corpo trocado nem em secao que virou somente leitura
      if (A.getBodyContainer(ed) !== corpo || A.somenteLeitura(ed)) return;
      mantendoFoco((editarAgora) => editarAgora(ed, () => aplicarNormas(corpo, normas)));
    });
  }

  const balaoDe = (alerta: Element) => alerta.querySelector<HTMLElement>("span.tooltips");

  function mostrarAlerta(alerta: Element): void {
    const balao = balaoDe(alerta);
    if (!balao) return;
    const codigos = (balao.getAttribute("data-text-tip") ?? "")
      .split(",")
      .map((s) => Number.parseInt(s, 10))
      .filter((n) => Number.isFinite(n));
    const ignorar = balao.ownerDocument.createElement("span");
    ignorar.className = "ignoretext";
    ignorar.textContent = TEXTO_IGNORAR;
    balao.replaceChildren(balao.ownerDocument.createTextNode(textoDosAlertas(codigos)), ignorar);
    balao.style.removeProperty("display");
  }

  function esconderAlerta(alerta: Element): void {
    const balao = balaoDe(alerta);
    if (!balao) return;
    balao.replaceChildren();
    balao.style.display = "none";
  }

  /** Enter (depois do CK4 criar o paragrafo) e o alerta (mouse e duplo clique), por delegacao no corpo da secao. */
  function ligarCorpo(ed: Editor, corpo: HTMLElement): void {
    if (estado.corposLigados.has(corpo)) return;
    estado.corposLigados.add(corpo);
    // o corpo recriado deixa este de ser o da instancia: os ouvintes dele nao agem mais
    const atual = () => A.getBodyContainer(ed) === corpo;
    corpo.addEventListener("keydown", (ev) => {
      const tecla = ev as KeyboardEvent;
      if (tecla.key !== "Enter" && tecla.keyCode !== 13) return;
      if (!ligado() || !atual()) return;
      setTimeout(() => {
        if (ligado() && atual()) mantendoFoco((editar) => aplicar(ed, editar));
      }, 0);
    });
    const alertaDo = (ev: Event): Element | null =>
      ligado() && atual() && ehElemento(ev.target) ? ev.target.closest("span.legis.alert") : null;
    corpo.addEventListener("mouseover", (ev) => {
      const alerta = alertaDo(ev);
      if (alerta) mostrarAlerta(alerta);
    });
    corpo.addEventListener("mouseout", (ev) => {
      const alerta = alertaDo(ev);
      const para = (ev as MouseEvent).relatedTarget;
      if (alerta && !(para && ehElemento(para) && alerta.contains(para))) esconderAlerta(alerta);
    });
    corpo.addEventListener("dblclick", (ev) => {
      const alerta = alertaDo(ev);
      if (!alerta || A.somenteLeitura(ed)) return;
      A.withEdit(ed, () => {
        alerta.classList.add("ignoretip");
        alerta.classList.remove("alert");
        for (const b of Array.from(alerta.querySelectorAll("span.tooltips"))) b.remove();
      });
    });
  }

  /** Liga cada corpo de secao do CK4 (uma vez por corpo) e religa quando a instancia recria o iframe (`contentDom`). */
  function ligarCorpos(): void {
    if (A.versao !== 4) return;
    for (const ed of A.getAllInstances()) {
      const corpo = A.getBodyContainer(ed);
      if (corpo) ligarCorpo(ed, corpo);
      if (estado.edsVigiados.has(ed)) continue;
      estado.edsVigiados.add(ed);
      A.on(ed, "contentDom", () => ligarCorpos());
    }
  }

  /** Botao "Enumerar norma" da barra (catalogo: `initLegis`). */
  function initLegis(_this?: Element | null): void {
    const ligar = !ligado();
    marcar(ligar);
    if (A.versao !== 4) return;
    if (ligar) {
      ligarCorpos();
      mantendoFoco((editar) => {
        for (const ed of A.getAllInstances()) aplicar(ed, editar);
      });
      return;
    }
    mantendoFoco((editar) => {
      for (const ed of A.getAllInstances()) {
        if (A.somenteLeitura(ed)) continue;
        const travados = A.findInBody(ed, ".legis").filter((el) => el.getAttribute("contenteditable") !== "true");
        if (!travados.length) continue;
        editar(ed, () => {
          for (const el of travados) el.setAttribute("contenteditable", "true");
        });
      }
    });
  }

  return { initLegis, ligarCorpos };
}

export const recurso: Recurso = {
  id: "legistica",
  globais(c: Contexto) {
    const { initLegis } = criar(c);
    return { initLegis };
  },
  iniciar(c: Contexto) {
    criar(c).ligarCorpos();
  },
};
