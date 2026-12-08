/**
 * Marcas de urgência e de trancado nos formulários do SEI que moram no quadro do visualizador:
 * - documento (gerar, receber, alterar): o ícone de urgência fica depois de `#txtNumero` e grava só o texto do campo;
 * - Alterar Processo da árvore: os ícones ficam depois de `#txtDescricao` (trancado só no SEI Pro Lab) e, ao salvar,
 *   mudar a urgência registra o andamento ("Adicionada/Removida marca de urgência no processo") ANTES do envio nativo.
 *
 * O "Salvar" do processo é um `<button type="button" onclick="confirmarDados()">` que valida (`OnSubmitForm`) e chama
 * `form.submit()`: não há evento `submit`. Por isso o clique é pego na captura (no documento: o botão do pé fica fora do
 * `<form>`) e, se a urgência mudou, ganha um `submit`
 * sintético: o `onsubmit="return OnSubmitForm()"` da página roda (a validação do SEI, que já avisa o usuário) e o
 * `segurarEnvio` só segura o que a validação deixou passar. Depois das escritas o botão é clicado de novo, agora livre.
 */
import { registrarAndamento } from "@nucleo/dominio/acoesProcesso";
import { alternarMarca, type MarcaEspecificacao, temMarca } from "../../modelo/texto";
import { mensagemDeErro } from "../comum";
import { garantirEstilo } from "../estilo";
import { segurarEnvio, seiDaArvoreDoTopo } from "../quadro/escrita";

const SELETOR_SALVAR = '[name="btnSalvar"]';
const CLASSE_MARCA = "spro-marca";
const CLASSE_AREA = "spro-marca-area";
const ANDAMENTO_ADICIONADA = "Adicionada marca de urgência no processo";
const ANDAMENTO_REMOVIDA = "Removida marca de urgência no processo";

/**
 * Visível como o `:visible` do jQuery do legado. Com layout (página real) vale o retângulo do elemento, que já conta o
 * `display:none` das folhas de estilo do SEI (`#txtNumero` oculto por CSS). Sem layout (testes), olha o estilo em linha e
 * o atributo `hidden` do elemento e dos ancestrais.
 */
function visivel(el: Element | null): el is HTMLInputElement {
  if (!el) return false;
  const q = el as HTMLElement;
  if (el.ownerDocument.defaultView && typeof q.getClientRects === "function") return q.getClientRects().length > 0;
  for (let n: Element | null = el; n; n = n.parentElement) {
    if (n.hasAttribute("hidden")) return false;
    const estilo = (n.getAttribute("style") ?? "").replace(/\s+/g, "").toLowerCase();
    if (/(^|;)display:none/.test(estilo) || /(^|;)visibility:hidden/.test(estilo)) return false;
  }
  return true;
}

function campoDeTexto(el: Element | null): HTMLInputElement | null {
  return el && el.tagName === "INPUT" && (el.getAttribute("type") ?? "text").toLowerCase() === "text" ? (el as HTMLInputElement) : null;
}

/**
 * O campo que a marca vai alterar. Porte de `getCampoMarcaPro`:
 * 1. o `input[type=text]` mais próximo antes do ícone, senão o último da `.infraAreaDados` (menos `#txtDinValor`);
 * 2. só vale se estiver visível (no SEI 4.1 e no 5, `#txtNumero` só aparece com numeração "Informada");
 * 3. senão, o `#txtNomeArvore` irmão, se visível; senão `null`. Nunca grava em campo oculto.
 */
export function campoDaMarca(icone: Element): HTMLInputElement | null {
  let candidato: HTMLInputElement | null = null;
  for (let n = icone.previousElementSibling; n && !candidato; n = n.previousElementSibling) candidato = campoDeTexto(n);
  if (!candidato) {
    const area = icone.closest(".infraAreaDados");
    const todos = area ? [...area.querySelectorAll("input")].filter((i) => campoDeTexto(i) && i.id !== "txtDinValor") : [];
    candidato = todos.at(-1) ?? null;
  }
  if (candidato && visivel(candidato)) return candidato;
  const nome = [...(icone.parentElement?.children ?? [])].find((c) => c.id === "txtNomeArvore");
  return nome && visivel(nome) ? (nome as HTMLInputElement) : null;
}

/** Põe ou tira `(URGENTE)`/`(TRANCADO)` do texto do campo, com a regra de `modelo/texto.ts`. */
export function alternarMarcaNoCampo(campo: HTMLInputElement, marca: MarcaEspecificacao): void {
  campo.value = alternarMarca(campo.value.trim(), marca);
}

function criarIcone(doc: Document, marca: MarcaEspecificacao, ajuda: string, classes: string): HTMLButtonElement {
  const b = doc.createElement("button");
  b.type = "button";
  b.className = `${CLASSE_MARCA} ${marca === "URGENTE" ? "spro-marca-urgente" : "spro-marca-trancado"} ${classes}`;
  b.title = ajuda;
  b.setAttribute("aria-label", ajuda);
  b.dataset.sproMarca = marca;
  // Exclusivo do SVG do núcleo de ícones: o traço usa `currentColor`.
  b.append(glifo(doc, marca));
  return b;
}

function glifo(doc: Document, marca: MarcaEspecificacao): SVGSVGElement {
  const NS = "http://www.w3.org/2000/svg";
  const svg = doc.createElementNS(NS, "svg");
  for (const [k, v] of Object.entries({
    viewBox: "0 0 24 24",
    width: "13",
    height: "13",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2.6",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true",
  }))
    svg.setAttribute(k, v);
  const caminhos =
    marca === "URGENTE"
      ? ["M12 5v8", "M12 18.5v.5"]
      : [
          "M6.5 11h11a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18.5v-6A1.5 1.5 0 0 1 6.5 11z",
          "M8.5 11V8a3.5 3.5 0 0 1 7 0v3",
        ];
  for (const d of caminhos) {
    const p = doc.createElementNS(NS, "path");
    p.setAttribute("d", d);
    svg.append(p);
  }
  return svg;
}

function aoClicarNoIcone(icone: HTMLButtonElement, marca: MarcaEspecificacao): void {
  icone.addEventListener("click", (e) => {
    e.preventDefault();
    const campo = campoDaMarca(icone);
    if (!campo) return;
    alternarMarcaNoCampo(campo, marca);
    icone.setAttribute("aria-pressed", String(temMarca(campo.value, marca)));
  });
}

/**
 * Formulário de documento (gerar, receber, alterar): o ícone de urgência depois de `#txtNumero`. Só grava o texto do
 * campo (o andamento de documento do legado nunca rodava). Sem opção: a ajuda de URGENTE diz que não há.
 */
export function ligarMarcasDoDocumento(doc: Document): void {
  const form = doc.getElementById("frmDocumentoCadastro");
  const numero = doc.getElementById("txtNumero");
  if (!form || !numero || !form.querySelector("label#lblPublico")) return;
  if (form.querySelector(`.${CLASSE_MARCA}`)) return;
  garantirEstilo(doc);
  // No SEI 5.0.6 o "Nome na Árvore" fica ao lado do Número: alargar o Número o esconderia embaixo dele.
  if (!doc.getElementById("txtNomeArvore")) numero.classList.add("spro-marca-campo-largo");
  numero.closest(".infraAreaDados")?.classList.add(CLASSE_AREA);
  const icone = criarIcone(doc, "URGENTE", "Adicionar/remover marca de Urgência", "spro-marca-doc");
  aoClicarNoIcone(icone, "URGENTE");
  numero.after(icone);
}

export interface OpcoesMarcasDoProcesso {
  /** Só o SEI Pro Lab tem a marca de trancado. */
  usaTrancado: boolean;
  /** Para teste: devolve o núcleo ancorado na árvore do topo. */
  seiDoTopo?: typeof seiDaArvoreDoTopo;
  /** Para teste: o `segurarEnvio` (para injetar o reenvio e os avisos). */
  segurar?: typeof segurarEnvio;
  /** Para teste: o id do processo do formulário. */
  idDoForm?: () => string;
  /** Para teste: o andamento do núcleo. */
  nucleo?: { registrarAndamento: typeof registrarAndamento };
}

function acaoDoForm(form: Element): URLSearchParams {
  const action = form.getAttribute("action") ?? "";
  return new URLSearchParams(action.includes("?") ? action.slice(action.indexOf("?") + 1) : "");
}

/** O id do processo do formulário: o `id_procedimento` do endereço, senão o `#hdnIdProcedimento`. */
function idDoProcessoDoForm(form: Element): string {
  return acaoDoForm(form).get("id_procedimento") ?? form.querySelector<HTMLInputElement>("#hdnIdProcedimento")?.value ?? "";
}

/** O Alterar Processo da árvore (e não o Consultar nem o Gerar). */
export function ehAlterarProcessoDaArvore(form: Element): boolean {
  const p = acaoDoForm(form);
  return p.get("acao") === "procedimento_alterar" && p.get("arvore") === "1";
}

/**
 * Alterar Processo da árvore: os ícones depois de `#txtDescricao` e o andamento da urgência antes de salvar. Só registra
 * se a presença de `(URGENTE)` difere da que o formulário abriu (ou da última registrada): mudar e desfazer, ou mudar só
 * o trancado, não gera andamento.
 */
export function ligarMarcasDoProcesso(doc: Document, o: OpcoesMarcasDoProcesso): void {
  const form = doc.getElementById("frmProcedimentoCadastro") as HTMLFormElement | null;
  const campo = doc.getElementById("txtDescricao") as HTMLInputElement | null;
  if (!form || !campo || !ehAlterarProcessoDaArvore(form)) return;
  if (form.querySelector(`.${CLASSE_MARCA}`)) return;
  garantirEstilo(doc);
  const janela = doc.defaultView;

  const dupla = o.usaTrancado;
  campo.classList.add(dupla ? "spro-marca-campo-processo-2" : "spro-marca-campo-processo-1");
  campo.closest(".infraAreaDados")?.classList.add(CLASSE_AREA, dupla ? "spro-marca-area-2" : "spro-marca-area-1");
  const urgente = criarIcone(doc, "URGENTE", "Adicionar/remover marca de Urgência", "spro-marca-processo-1");
  aoClicarNoIcone(urgente, "URGENTE");
  campo.after(urgente);
  if (dupla) {
    const trancado = criarIcone(doc, "TRANCADO", "Adicionar/remover marca de Trancamento", "spro-marca-processo-2");
    aoClicarNoIcone(trancado, "TRANCADO");
    urgente.after(trancado);
  }

  // A urgência com que o formulário abriu; passa a ser a última registrada, para um salvar que a validação recuse
  // depois não repetir o andamento.
  let registrada = temMarca(campo.value, "URGENTE");
  const precisa = () => temMarca(campo.value, "URGENTE") !== registrada;
  const seiDoTopo = o.seiDoTopo ?? seiDaArvoreDoTopo;
  const escrever = o.nucleo ?? { registrarAndamento };
  let liberado = false;

  const segurar = o.segurar ?? segurarEnvio;
  segurar(form, {
    precisa,
    aguarde: "Registrando a marca de urgência no andamento...",
    tituloFalha: "Não foi possível registrar o andamento",
    rotuloSeguir: "Salvar mesmo assim",
    // O envio nativo é o clique no "Salvar" (`confirmarDados`); `requestSubmit` não vale para um botão `type=button`.
    reenviar: (f, botao) => {
      const alvo = botao ?? f.querySelector<HTMLElement>(SELETOR_SALVAR);
      liberado = true;
      try {
        alvo?.click();
      } finally {
        liberado = false;
      }
    },
    antes: async (sinal) => {
      if (!janela) return ["Andamento da urgência: a janela do formulário não está disponível."];
      const agora = temMarca(campo.value, "URGENTE");
      const ancora = await seiDoTopo(janela).catch(() => null);
      if (!ancora) return ["Andamento da urgência: a árvore do processo não está disponível."];
      const { sei, arv } = ancora;
      // A árvore do topo pode ser de outro processo (o usuário navegou): não escreve no que não é o do formulário.
      const idDoForm = (o.idDoForm ?? (() => idDoProcessoDoForm(form)))();
      if (idDoForm && arv.idProcedimento !== idDoForm) return ["Andamento da urgência: A árvore na tela não é deste processo."];
      try {
        await escrever.registrarAndamento(sei, arv.protocolo, agora ? ANDAMENTO_ADICIONADA : ANDAMENTO_REMOVIDA, { aplicar: true, sinal });
        registrada = agora;
      } catch (e) {
        return [`Andamento da urgência: ${mensagemDeErro(e)}`];
      }
      return [];
    },
  });

  // O clique no "Salvar": sem esse clique não há `submit` para segurar. Escuta o documento (e não o formulário) porque o
  // botão do pé da tela fica fora do `<form>`; na captura, para chegar antes do `onclick` da página.
  doc.addEventListener(
    "click",
    (e) => {
      const alvo = e.target as Element | null;
      const salvar = alvo?.closest?.(SELETOR_SALVAR) as HTMLElement | null | undefined;
      if (!salvar || liberado || e.defaultPrevented || !precisa()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const Evento = (janela as unknown as { Event?: typeof Event } | null)?.Event ?? Event;
      const envio = new Evento("submit", { bubbles: true, cancelable: true });
      // O botão clicado é o do reenvio (e o que fica desabilitado durante as escritas), como o `submitter` de um envio real.
      Object.defineProperty(envio, "submitter", { value: salvar });
      form.dispatchEvent(envio);
    },
    true,
  );
}
