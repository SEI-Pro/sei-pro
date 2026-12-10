/**
 * Barra de ações do Controle de Processos. Botões (mesmas classes `iconPro_*` do legado, para o CSS e para quem os procura,
 * como o aviso do Agente): os que dependem de processo marcado ficam escondidos enquanto nada está marcado (nova aba, prazo,
 * alterar tipo, não visualizado); os demais (reabertura, Ferramentas de PDF, Agente, Estúdio, Histórico) sempre aparecem.
 * Nada acontece sozinho: cada botão age por clique. A delegação é no documento, na captura, porque o `sei.js` liga a todo
 * filho da barra um clique que lê o `title` de um `<img>` e registra o uso do botão no servidor.
 */
import { h, icone, type NomeIcone } from "@comum/ui/dom";
import { mostrarAviso } from "@comum/ui/aviso";
import { registrarAndamento } from "@nucleo/dominio/acoesProcesso";
import { enviarProcesso } from "@nucleo/dominio/tramitacao";
import type { Sei } from "@nucleo/sei";
import type { ConfigControle } from "../modelo/opcoes";
import { processosMarcados, type ProcessoMarcado } from "../modelo/linhas";
import { abrirDialogoTipo } from "./tipo";
import { prelocalizar } from "./localizar";
import type { Reabertor } from "./reabertura";

const BARRAS = "#divBotoesControleProcessos.barraBotoesSEI, #divComandos.infraBarraComandos";
const BARRAS_RESERVA = "#divBotoesControleProcessos, #divComandos";
export const CLASSE = "spro-controle-botao";
const TEXTO_NAO_LIDO = "Processo marcado como não visualizado";

export interface DepsBarra {
  doc: Document;
  win: Window;
  config: ConfigControle;
  /** `chrome.runtime.getURL`. */
  urlExtensao: (caminho: string) => string;
  sei: () => Sei;
  reabertor: Reabertor;
  /** Para os testes. */
  operacoes?: {
    registrarAndamento?: typeof registrarAndamento;
    enviarProcesso?: typeof enviarProcesso;
    abrirTipo?: typeof abrirDialogoTipo;
  };
}

type Acao = "novaaba" | "prazo" | "tipo" | "naolido" | "agente" | "historico" | "reabertura" | "acompanhamentos";

interface Def {
  classe: string;
  rotulo: string;
  acao?: Acao;
  /** Só aparece com processo marcado. */
  marcado?: boolean;
  icone?: NomeIcone;
  imagem?: string;
  link?: string;
}

export function definicoes(c: ConfigControle): Def[] {
  const r: Def[] = [];
  r.push({ classe: "iconAcompPro", rotulo: "Atualizar acompanhamentos", acao: "acompanhamentos", icone: "atualizar" });
  if (c.reabertura) r.push({ classe: "iconReaberturaPro", rotulo: "Reabertura Programada de Processos", acao: "reabertura", icone: "restaurar" });
  r.push({ classe: "iconPro_newtab", rotulo: "Abrir Processos em Nova Aba", acao: "novaaba", marcado: true, icone: "saida" });
  if (c.prazos) {
    r.push({ classe: "iconPrazo_new", rotulo: "Adicionar prazo", acao: "prazo", marcado: true, icone: "relogio" });
    r.push({ classe: "iconPro_tipo", rotulo: "Alterar informações do processo", acao: "tipo", marcado: true, icone: "lapis" });
  }
  if (c.ferramentasPdf) r.push({ classe: "iconPro_ferramentaspdf", rotulo: "Ferramentas de PDF", imagem: "icons/menu/ferramentas_pdf.svg", link: "html/ferramentas-pdf.html" });
  if (c.agenteIa) r.push({ classe: "iconPro_agenteia", rotulo: "Agente de IA", acao: "agente", imagem: "icons/menu/botpro_icon.svg" });
  if (c.estudioFluxo) r.push({ classe: "iconPro_estudiofluxo", rotulo: "Estúdio de Fluxo", imagem: "icons/menu/fluxos.svg", link: "html/fluxos.html" });
  if (c.historico) r.push({ classe: "iconPro_historico", rotulo: "Histórico de Processos Visitados", acao: "historico", icone: "historico" });
  if (c.naoLido) r.push({ classe: "iconNaoLido", rotulo: "Marcar como não visualizado", acao: "naolido", marcado: true, icone: "olho" });
  return r;
}

/** "Atualizar acompanhamentos" com a data da última leitura guardada (ou a informação de que não houve). */
function rotuloAcompanhamentos(d: DepsBarra): string {
  const quando = d.reabertor.ultimaLeitura();
  return `Atualizar acompanhamentos (última leitura: ${quando || "nunca"})`;
}

function montar(d: DepsBarra, def: Def): HTMLElement {
  const conteudo = def.imagem ? h("img", { class: "infraCorBarraSistema", src: d.urlExtensao(def.imagem), alt: def.rotulo }) : icone(def.icone ?? "mais", 24);
  const a = h(
    "a",
    {
      href: def.link ? d.urlExtensao(def.link) : "#",
      role: def.link ? undefined : "button",
      target: def.link ? "_blank" : undefined,
      rel: def.link ? "noopener" : undefined,
      class: `botaoSEI ${CLASSE} ${def.classe}${def.marcado ? " iconPro_Observe" : ""}`,
      title: def.acao === "acompanhamentos" ? rotuloAcompanhamentos(d) : def.rotulo,
      "aria-label": def.rotulo,
      tabindex: "451",
      "data-spro-acao": def.acao,
      hidden: def.marcado ? true : undefined,
    },
    conteudo,
  );
  return a;
}

const SEM_PROPRIA_UNIDADE =
  "o Enviar Processo deste SEI não oferece a sua própria unidade como destino (é assim no SEI 3), então não dá para marcar como não visualizado";

/** Marca como não visualizado: o andamento e o envio à própria unidade, como o legado (um processo por vez). */
export async function marcarNaoLidos(d: DepsBarra, processos: ProcessoMarcado[], aoAndar?: (p: ProcessoMarcado, ok: boolean, msg: string) => void): Promise<number> {
  const sei = d.sei();
  const andamento = d.operacoes?.registrarAndamento ?? registrarAndamento;
  const enviar = d.operacoes?.enviarProcesso ?? enviarProcesso;
  let feitos = 0;
  for (const p of processos) {
    if (p.sigiloso) {
      aoAndar?.(p, false, "processo sigiloso");
      continue;
    }
    try {
      await prelocalizar(sei, p.numero, p.href);
      await andamento(sei, p.numero, TEXTO_NAO_LIDO, { aplicar: true });
      try {
        await enviar(sei, p.numero, { unidades: [sei.contexto().unidade.sigla] }, { aplicar: true });
      } catch (e) {
        // A busca de unidades do Enviar Processo nao oferece a propria unidade (SEI 3): nenhum processo vai dar certo,
        // e antes o envio caia na unica unidade parecida (TESTE -> TESTE2). Para no primeiro.
        if ((e as { codigo?: string })?.codigo === "ARGUMENTO_INVALIDO") {
          aoAndar?.(p, false, SEM_PROPRIA_UNIDADE);
          break;
        }
        throw e;
      }
      feitos += 1;
      for (const caixa of p.caixas) {
        caixa.closest("tr")?.querySelector("a[href*='acao=procedimento_trabalhar']")?.setAttribute("class", "processoNaoVisualizado");
        if (caixa.checked) caixa.click();
      }
      aoAndar?.(p, true, "");
    } catch (e) {
      aoAndar?.(p, false, e instanceof Error ? e.message : "erro");
    }
  }
  return feitos;
}

/** Evento do documento (a janela dele fornece o construtor: o mesmo de quem escuta). */
function avisarModulo(doc: Document, nome: string): void {
  const Evento = (doc.defaultView as (Window & typeof globalThis) | null)?.CustomEvent ?? CustomEvent;
  doc.dispatchEvent(new Evento(nome));
}

function absoluto(doc: Document, href: string): string {
  try {
    return new URL(href, doc.baseURI || doc.defaultView?.location?.href).href;
  } catch {
    return href;
  }
}

export function ligarBarra(d: DepsBarra): HTMLElement[] {
  const { doc } = d;
  let barras = Array.from(doc.querySelectorAll<HTMLElement>(BARRAS));
  if (!barras.length) barras = Array.from(doc.querySelectorAll<HTMLElement>(BARRAS_RESERVA));
  const defs = definicoes(d.config);
  const criados: HTMLElement[] = [];
  for (const barra of barras) {
    for (const velho of Array.from(barra.querySelectorAll(`.${CLASSE}`))) velho.remove();
    for (const def of defs) {
      const b = montar(d, def);
      barra.append(b);
      criados.push(b);
    }
  }

  const atualizar = (): void => {
    const tem = processosMarcados(doc).length > 0;
    for (const b of Array.from(doc.querySelectorAll<HTMLElement>(`.${CLASSE}.iconPro_Observe`))) b.hidden = !tem;
  };
  for (const tipo of ["change", "click", "keyup"]) doc.addEventListener(tipo, () => setTimeout(atualizar, 0));
  atualizar();

  const avisar = (texto: string): void => {
    try {
      mostrarAviso(doc, texto, undefined, 6000);
    } catch {
      // aviso é cortesia
    }
  };

  doc.addEventListener(
    "click",
    (ev) => {
      const alvo = (ev.target as Element | null)?.closest?.<HTMLElement>(`.${CLASSE}`);
      if (!alvo) return;
      const acao = alvo.getAttribute("data-spro-acao") as Acao | null;
      ev.stopPropagation();
      if (!acao) return; // links (Ferramentas de PDF, Estúdio): seguem o href
      ev.preventDefault();
      const marcados = processosMarcados(doc);
      switch (acao) {
        case "novaaba":
          for (const p of marcados) d.win.open(absoluto(doc, p.href), "_blank");
          break;
        case "prazo":
          doc.documentElement.setAttribute("data-spro-prazos-alvo", "");
          avisarModulo(doc, "spro-prazos-abrir");
          break;
        case "tipo":
          if (marcados.length) (d.operacoes?.abrirTipo ?? abrirDialogoTipo)({ doc, sei: d.sei, processos: marcados });
          break;
        case "agente":
          d.win.top?.postMessage({ __seiProAgente: "abrir" }, "*");
          break;
        case "historico":
          if (doc.documentElement.hasAttribute("data-seipro-historico")) avisarModulo(doc, "spro-historico-abrir");
          else avisar("O histórico de processos visitados não está disponível nesta instalação.");
          break;
        case "acompanhamentos":
          alvo.setAttribute("aria-busy", "true");
          void d.reabertor
            .atualizar()
            .then((quando) => {
              alvo.setAttribute("title", `Atualizar acompanhamentos (última leitura: ${quando})`);
              avisar("Acompanhamentos atualizados.");
            })
            .catch((e) => avisar(`Não foi possível ler os acompanhamentos: ${e instanceof Error ? e.message : "erro"}`))
            .finally(() => alvo.removeAttribute("aria-busy"));
          break;
        case "reabertura":
          alvo.setAttribute("aria-busy", "true");
          void d.reabertor
            .verificar(true)
            .catch((e) => avisar(`Não foi possível ler os acompanhamentos: ${e instanceof Error ? e.message : "erro"}`))
            .finally(() => alvo.removeAttribute("aria-busy"));
          break;
        case "naolido": {
          if (!marcados.length) break;
          alvo.setAttribute("aria-busy", "true");
          const falhas: string[] = [];
          void marcarNaoLidos(d, marcados, (p, ok, msg) => {
            if (!ok) falhas.push(`${p.numero}: ${msg}`);
          })
            .then((n) => avisar(falhas.length ? `${n} marcado(s); falhou: ${falhas.join("; ")}` : `${n} processo(s) marcado(s) como não visualizado(s).`))
            .finally(() => {
              alvo.removeAttribute("aria-busy");
              atualizar();
            });
          break;
        }
      }
    },
    true,
  );
  return criados;
}
