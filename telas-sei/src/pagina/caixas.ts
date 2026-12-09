/**
 * Caixas de selecao com busca (opcao `substituiselecao`) e troca de unidade pela barra do SEI 4/5 (opcao `trocaunidade`).
 * As duas usam o seletor com busca do `sei-comum` no lugar do `chosen` do legado. A caixa original continua na tela (so
 * escondida) e e quem vale: escolher na nova marca a opcao dela e dispara o `change` nativo, que o SEI trata como sempre.
 */
import { criarCombo, type OpcaoCombo } from "@comum/ui/combobox";
import { criarHttp } from "@nucleo/sessao/http";
import { Formulario } from "@nucleo/formulario/formulario";
import { limpar } from "../modelo/texto";
import { emJanelaAuxiliar } from "../modelo/janela";
import { gravarCache, idAtual, lerCache, lerUnidades, siglaAtual, type UnidadePermitida, urlDaTroca } from "../modelo/unidades";
import type { Contexto } from "./iniciar";

const FORA = "#selStaIcone, #filterTableHome, #selectGroupTablePro, #selMarcador, #changeUnidadeSEIPro, [name='selProcedimentos']";
const MARCA_CAIXA = "data-spro-caixa";

function opcoesDe(sel: HTMLSelectElement): OpcaoCombo[] {
  return [...sel.options].map((o) => ({ valor: o.value, rotulo: limpar(o.textContent ?? "") || " " }));
}

function escondida(win: Window, sel: HTMLSelectElement): boolean {
  if (sel.hidden || sel.style.display === "none" || sel.style.visibility === "hidden") return true;
  try {
    const e = win.getComputedStyle?.(sel);
    return !!e && (e.display === "none" || e.visibility === "hidden");
  } catch {
    return false;
  }
}

/** Esta caixa deve ganhar busca? Simples, visivel, fora das excecoes do legado e fora da interface do proprio SEI Pro. */
export function elegivel(win: Window, sel: HTMLSelectElement): boolean {
  if (sel.hasAttribute("multiple") || Number(sel.getAttribute("size") ?? 1) > 1 || sel.hasAttribute(MARCA_CAIXA)) return false;
  if (sel.matches(FORA) || sel.closest("#frmDocumentoGeracaoMultiplo")) return false;
  if (sel.closest("dialog, [class^='spro-'], [class*=' spro-']")) return false;
  if (sel.options.length < 2) return false;
  return !escondida(win, sel);
}

export function substituirCaixa(doc: Document, sel: HTMLSelectElement): () => void {
  sel.setAttribute(MARCA_CAIXA, "1");
  const valorAtual = () => ([...sel.options].find((o) => o.selected) ?? sel.options[0])?.value;
  const combo = criarCombo({
    rotulo: sel.getAttribute("aria-label") || sel.getAttribute("title") || sel.getAttribute("name") || "Selecionar",
    opcoes: () => opcoesDe(sel),
    valor: valorAtual() === undefined ? [] : [valorAtual() as string],
    busca: true,
    dicaBusca: "Buscar...",
    aoMudar: (v) => {
      const valor = v[0] ?? "";
      for (const o of sel.options) o.selected = o.value === valor;
      // Tambem o atributo (o "padrao" da opcao), para quem le a caixa sem passar pela propriedade.
      for (const o of sel.options) {
        if (o.value === valor) o.setAttribute("selected", "");
        else o.removeAttribute("selected");
      }
      const Ev = (doc.defaultView as unknown as { Event: typeof Event }).Event;
      sel.dispatchEvent(new Ev("change", { bubbles: true }));
    },
  });
  combo.el.classList.add("spro-caixa-busca");
  const largura = sel.offsetWidth;
  if (largura > 40) combo.el.style.minWidth = `${largura}px`;
  combo.el.disabled = sel.disabled;
  sel.style.display = "none";
  sel.after(combo.el);
  const sincronizar = () => {
    combo.el.disabled = sel.disabled;
    combo.definir(valorAtual() === undefined ? [] : [valorAtual() as string]);
    combo.atualizar();
  };
  sel.addEventListener("change", sincronizar);
  const Obs = (doc.defaultView as unknown as { MutationObserver?: typeof MutationObserver }).MutationObserver;
  const obs = Obs ? new Obs(sincronizar) : null;
  obs?.observe(sel, { childList: true, subtree: true, attributes: true, attributeFilter: ["selected", "disabled"] });
  return () => {
    obs?.disconnect();
    sel.removeEventListener("change", sincronizar);
    combo.el.remove();
    sel.style.display = "";
    sel.removeAttribute(MARCA_CAIXA);
  };
}

export function substituirCaixas(c: Contexto): () => void {
  const { doc, win } = c;
  c.usarBase();
  const desfazer: Array<() => void> = [];
  for (const sel of doc.querySelectorAll<HTMLSelectElement>("select")) {
    if (elegivel(win, sel)) desfazer.push(substituirCaixa(doc, sel));
  }
  return () => {
    for (const f of desfazer) f();
  };
}

export function recursoCaixas(c: Contexto): void | (() => void) {
  const { doc, win, config } = c;
  if (!config.caixasInteligentes || doc.querySelector("#frmDocumentoGeracaoMultiplo") || emJanelaAuxiliar(win)) return;
  let desfazer = substituirCaixas(c);
  // Caixas que o SEI desenha depois do carregamento (listas montadas por script) entram numa segunda passada.
  const t = win.setTimeout(() => {
    const antes = desfazer;
    const mais = substituirCaixas(c);
    desfazer = () => {
      antes();
      mais();
    };
  }, 1500);
  return () => {
    win.clearTimeout(t);
    desfazer();
  };
}

// --- troca de unidade -------------------------------------------------------------------------------------------------

export interface DependenciasTroca {
  /** GET da tela de troca de unidade (a mesma que o link da barra abre). */
  obterTela(url: string): Promise<Document>;
  /** POST da escolha; devolve o endereco da tela que o SEI mostra em seguida. */
  trocar(tela: Document, id: string): Promise<string>;
}

function rotuloDaUnidade(u: UnidadePermitida): string {
  return u.orgao ? `${u.sigla} (${u.orgao})` : u.sigla;
}

export function criarTroca(doc: Document, win: Window): DependenciasTroca {
  const http = criarHttp(win.location.href);
  return {
    obterTela: async (url) => (await http.obter(url)).doc,
    trocar: async (tela, id) => {
      const form = Formulario.de({ url: win.location.href, status: 200, html: "", doc: tela }, "#frmInfraSelecaoUnidade, #frmProcedimentoControlar", http);
      const resposta = await form.definir({ selInfraUnidades: id }).enviar({ aceitarValidacao: true });
      return resposta.url;
    },
  };
}

export function montarTroca(c: Contexto, deps: DependenciasTroca = criarTroca(c.doc, c.win), cache: Storage | null = semErro(() => c.win.sessionStorage)): (() => void) | undefined {
  const { doc, win } = c;
  const url = urlDaTroca(doc);
  const destino = [...doc.querySelectorAll("a#lnkInfraUnidade")].pop()?.parentElement;
  if (!url || !destino || doc.querySelector("#changeUnidadeSEIPro")) return undefined;
  c.usarBase();
  const sigla = siglaAtual(doc);
  const id = idAtual(doc);
  let lista: UnidadePermitida[] = (cache && lerCache(cache)) || [{ id, sigla, descricao: "", orgao: "" }];
  let carregada = !!(cache && lerCache(cache));
  let carregando = false;
  const atual = () => lista.find((u) => u.sigla === sigla)?.id ?? id;
  const combo = criarCombo({
    rotulo: "Trocar unidade",
    opcoes: () => lista.map((u) => ({ valor: u.id, rotulo: rotuloDaUnidade(u), complemento: u.descricao || undefined })),
    valor: [atual()],
    busca: true,
    dicaBusca: "Buscar unidade...",
    classe: "spro-combo-compacto",
    aoMudar: (v) => void trocar(v[0] ?? ""),
  });
  combo.el.id = "changeUnidadeSEIPro";
  combo.el.style.minWidth = "200px";
  const trocar = async (novoId: string) => {
    if (!novoId || novoId === atual()) return;
    try {
      combo.definirEstado({ tipo: "carregando" });
      const tela = await deps.obterTela(url);
      const proxima = await deps.trocar(tela, novoId);
      win.location.href = proxima || win.location.href;
    } catch (e) {
      console.warn("[SEI Pro] troca de unidade:", e);
      combo.definirEstado({ tipo: "erro", mensagem: "Não foi possível trocar de unidade." });
      combo.definir([atual()]);
    }
  };
  // A lista de unidades so e pedida quando o usuario abre a caixa (uma vez por sessao; depois, do cache).
  const carregar = async () => {
    if (carregada || carregando) return;
    carregando = true;
    combo.definirEstado({ tipo: "carregando" });
    try {
      const tela = await deps.obterTela(url);
      const lidas = lerUnidades(tela);
      if (lidas.length) {
        lista = lidas;
        if (cache) gravarCache(cache, lidas);
        carregada = true;
      }
      combo.definirEstado({ tipo: "pronto" });
      combo.definir([atual()]);
      combo.atualizar();
    } catch (e) {
      carregando = false;
      combo.definirEstado({ tipo: "erro", mensagem: "Não foi possível ler as unidades.", tentar: () => void carregar() });
      return;
    }
    carregando = false;
  };
  combo.el.addEventListener("click", () => void carregar());
  combo.el.addEventListener("keydown", (ev) => {
    if (["Enter", " ", "ArrowDown", "ArrowUp"].includes((ev as KeyboardEvent).key)) void carregar();
  });
  destino.append(combo.el);
  return () => combo.el.remove();
}

function semErro<T>(f: () => T): T | null {
  try {
    return f();
  } catch {
    return null;
  }
}

export function recursoTrocaUnidade(c: Contexto): void | (() => void) {
  const { doc, win, config } = c;
  if (!config.trocaUnidade || config.consultasBloqueadas || emJanelaAuxiliar(win)) return;
  // Barra do SEI 4/5 (a do SEI 3 ja tem a propria caixa de unidades) e nao dentro dos quadros do processo.
  if (!doc.querySelector("#divInfraBarraSistemaPadraoD") || doc.querySelector("#ifrArvore")) return;
  return montarTroca(c);
}
