/**
 * Lógica do content script do Controle de Processos (ver main.ts). Só age na janela de topo da tela
 * `acao=procedimento_controlar`. Com o Módulo SEI Pro, esta cópia cede à do módulo.
 */
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { configControle, type ConfigControle } from "../modelo/opcoes";
import { temControle } from "../modelo/linhas";
import { gravarOpcaoPro } from "../modelo/armazenamento";
import { Sei } from "@nucleo/sei";
import { paginaDe } from "@nucleo/sessao/pagina";
import { ligarBarra } from "./barra";
import { acompanharAviso, avisoDePaginacao } from "./paginacao";
import { aplicarContador } from "./contador";
import { garantirEstilo } from "./estilo";
import { criarReabertor, type Reabertor } from "./reabertura";
import { aplicarEspecificacao, aplicarNomes, aplicarUrgenteTrancado } from "./marcas";

export const MARCA = "data-seipro-controle-processos";

export interface Dependencias {
  lerDataValues(): Promise<unknown>;
  /** Nome do produto (`short_name` do manifest). */
  produto: string;
  /** `chrome.runtime.getURL`. */
  urlExtensao?: (caminho: string) => string;
  /** Texto do CSS (base + próprio). */
  estilo: string;
}

export interface Controle {
  config: ConfigControle;
  /** Refaz os realces (depois de linhas novas na tabela). */
  reaplicar(): void;
  reabertor: Reabertor;
}

export async function iniciar(doc: Document, win: Window, deps: Dependencias): Promise<Controle | null> {
  if (extensaoDeveCeder(doc, win)) return null;
  const raiz = doc.documentElement;
  if (!raiz || raiz.hasAttribute(MARCA)) return null;
  if (win !== win.top || !temControle(doc)) return null;
  raiz.setAttribute(MARCA, "1");
  garantirEstilo(doc, deps.estilo);

  let dataValues: unknown;
  try {
    dataValues = await deps.lerDataValues();
  } catch {
    dataValues = undefined; // Sem opções legíveis valem os padrões do legado.
  }
  const config = configControle(dataValues, deps.produto);

  // Um `Sei` por tela: o cache de processos localizados (pelo link da linha) vale entre as chamadas de uma mesma ação.
  let seiUnico: Sei | undefined;
  const reabertor = criarReabertor({ doc, armazenamento: win.localStorage, periodoHoras: config.reabertura ? config.periodoReaberturaHoras : 0, criarSei: () => (seiUnico ??= new Sei(doc.location?.href ?? "https://sei.invalido/sei/controlador.php", () => paginaDe(doc))) });
  // O nome do usuario do sistema (title do link do topo) vai para `optionsPro.usuarioSistema`: a revisao do editor o le dali.
  const usuario = doc.querySelector("#lnkUsuarioSistema")?.getAttribute("title");
  if (usuario) gravarOpcaoPro(win.localStorage, "usuarioSistema", usuario);
  const reaplicar = (): void => {
    if (config.especificacao) aplicarEspecificacao(doc);
    if (config.nomesUsuarios) aplicarNomes(doc);
    aplicarUrgenteTrancado(doc, config.lab);
    reabertor.icones();
    avisoDePaginacao(doc, config.removerPaginacao);
  };
  reaplicar();
  acompanharAviso(doc, win, config.removerPaginacao);
  ligarBarra({
    doc,
    win,
    config,
    urlExtensao: deps.urlExtensao ?? ((c) => c),
    sei: () => (seiUnico ??= new Sei(doc.location?.href ?? "https://sei.invalido/sei/controlador.php", () => paginaDe(doc))),
    reabertor,
  });
  if (config.contador) void aplicarContador(doc);
  if (config.reabertura) void reabertor.checagemPeriodica().catch((e) => console.warn("[SEI Pro] reabertura programada:", e));

  // Linhas anexadas depois (por exemplo "Carregar todas as páginas"): refaz os realces uma vez, sem se tocar.
  const Observador = (win as Window & typeof globalThis).MutationObserver;
  if (Observador) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    new Observador((registros) => {
      const novas = registros.some((r) => Array.from(r.addedNodes).some((n) => n.nodeName === "TR" || n.nodeName === "TBODY"));
      if (!novas) return;
      clearTimeout(timer);
      timer = setTimeout(reaplicar, 150);
    }).observe(doc.body, { childList: true, subtree: true });
  }
  return { config, reaplicar, reabertor };
}
