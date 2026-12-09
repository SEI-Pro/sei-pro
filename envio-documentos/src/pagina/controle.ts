/**
 * Controle de Processos: o botão "Enviar documentos em processos" aparece na barra quando há processo marcado. O clique
 * abre a janela com a lista dos processos marcados (confirmação) e a escolha dos arquivos; ao enviar, cada processo abre
 * pelo link da própria linha, um por vez. Nada acontece sozinho nem ao carregar a tela. Processo que deu certo é
 * desmarcado; o que falhou continua marcado.
 */
import { h, icone } from "@comum/ui/dom";
import { Sei } from "@nucleo/sei";
import { paginaDe } from "@nucleo/sessao/pagina";
import { enviarParaProcessos, type PedidoParaProcessos, type ProcessoDoControle } from "../envio/controle";
import { Fila } from "../modelo/fila";
import type { ConfigEnvio } from "../modelo/opcoes";
import { garantirEstilo } from "./estilo";
import { abrirJanela } from "./janela";

const CAIXAS = ["#tblProcessosRecebidos", "#tblProcessosGerados", "#tblProcessosDetalhado"]
  .map((t) => `${t} tr input[type="checkbox"]`)
  .join(", ");
const LINK = 'a[href*="acao=procedimento_trabalhar"]';
const BARRA = "#divBotoesControleProcessos, #divComandos";

export interface DepsControle {
  doc: Document;
  config: ConfigEnvio;
  estilo: string;
  escuro: () => boolean;
  /** Para os testes: no lugar do envio de verdade. */
  executor?: (p: PedidoParaProcessos) => ReturnType<typeof enviarParaProcessos>;
}

const BASE_PADRAO = "https://sei.invalido/sei/controlador.php";

interface Marcado extends ProcessoDoControle {
  /** Todas as caixas do mesmo processo (ele pode estar marcado em mais de uma tabela). */
  caixas: HTMLInputElement[];
  /** Id do processo (`id_procedimento` do link ou valor da caixa). */
  id: string;
}

const MOTIVO_SIGILOSO = "processo sigiloso: o SEI Pro não o abre nem envia documentos nele";

/** Ids dos processos sigilosos que a própria tela do Controle lista (`#hdnIdSigilosos`). */
function idsSigilosos(doc: Document): Set<string> {
  const v = doc.querySelector<HTMLInputElement>("#hdnIdSigilosos")?.value ?? "";
  return new Set(
    v
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean),
  );
}

export function processosMarcados(doc: Document): Marcado[] {
  const sigilosos = idsSigilosos(doc);
  const porId = new Map<string, Marcado>();
  for (const caixa of Array.from(doc.querySelectorAll<HTMLInputElement>(CAIXAS))) {
    if (!caixa.checked) continue;
    const linha = caixa.closest("tr");
    const link = linha?.querySelector<HTMLAnchorElement>(LINK);
    const href = link?.getAttribute("href");
    if (!link || !href) continue;
    const id = /[?&]id_procedimento=(\d+)/.exec(href)?.[1] ?? caixa.value;
    const ja = porId.get(id || href);
    if (ja) {
      ja.caixas.push(caixa);
      continue;
    }
    const recusa = sigilosos.has(id) || sigilosos.has(caixa.value) ? MOTIVO_SIGILOSO : undefined;
    porId.set(id || href, {
      numero: (link.textContent ?? "").trim() || caixa.getAttribute("title") || href,
      link: href,
      caixas: [caixa],
      id,
      recusa,
    });
  }
  return [...porId.values()];
}

export function ligarControle(d: DepsControle): HTMLElement | null {
  const { doc } = d;
  const barra = doc.querySelector(BARRA);
  if (!barra || barra.querySelector(".spro-env-botao")) return null;
  const rotulo = "Enviar documentos em processos";
  const botao = h(
    "a",
    { href: "#", role: "button", class: "botaoSEI spro-env-botao", title: rotulo, "aria-label": rotulo, tabindex: "452", hidden: true },
    icone("subir", 24),
  );
  let janelaAberta = false;
  /** Processos em que o último envio ficou incerto: a confirmação seguinte avisa. */
  const incertos = new Set<string>();

  // O legado (`moveTo`) clona o formulário do Controle e remove o original logo após a carga: o botão da tela passa a ser
  // uma cópia sem listeners. Por isso tudo é por delegação no documento e o botão é sempre buscado vivo.
  const vivo = (): HTMLElement | null => doc.querySelector<HTMLElement>(".spro-env-botao");
  const atualizar = (): void => {
    const b = vivo();
    if (b) b.hidden = processosMarcados(doc).length === 0;
  };
  // Marcar um a um dispara `change`; "selecionar todos" do SEI marca por script, sem evento: o clique cobre os dois.
  for (const tipo of ["change", "click", "keyup"]) doc.addEventListener(tipo, () => setTimeout(atualizar, 0));

  doc.addEventListener(
    "click",
    (ev) => {
      const alvo = (ev.target as Element | null)?.closest?.(".spro-env-botao");
      if (!alvo) return;
      ev.preventDefault();
      // O sei.js liga a todo filho da barra um clique que le o `title` de um <img> (e registra o uso do botao no servidor): o
      // botao nao tem <img>, entao o clique nao deve chegar la.
      ev.stopPropagation();
      const marcados = processosMarcados(doc).map((m) =>
        incertos.has(m.id) ? { ...m, aviso: "o envio anterior ficou incerto: confira a árvore antes de reenviar" } : m,
      );
      if (marcados.length === 0 || janelaAberta) return;
      garantirEstilo(doc, d.estilo);
      const fila = new Fila();
      const sei = new Sei(doc.location?.href ?? BASE_PADRAO, () => paginaDe(doc));
      janelaAberta = true;
      abrirJanela({
        topo: doc,
        titulo: rotulo,
        fila,
        processos: marcados,
        iniciarSozinha: false,
        escuro: d.escuro(),
        executar: (callbacks, sinal) =>
          (d.executor ?? enviarParaProcessos)({
            sei,
            processos: marcados,
            fila,
            opcoes: d.config.opcoes,
            sinal,
            callbacks: {
              ...callbacks,
              aoTerminarProcesso: (proc, r) => {
                callbacks.aoTerminarProcesso(proc, r);
                const tudoCerto = !r.erro && r.arquivos.length > 0 && r.arquivos.every((a) => a.estado === "ok");
                const m = marcados.find((x) => x.link === proc.link);
                if (!m) return;
                if (tudoCerto) for (const c of m.caixas) c.checked = false;
                if (r.arquivos.some((x) => x.estado === "incerto")) incertos.add(m.id);
                else incertos.delete(m.id);
              },
            },
          }),
        aoFechar: () => {
          janelaAberta = false;
          atualizar();
        },
      });
    },
    true,
  );

  barra.append(botao);
  atualizar();
  return botao;
}
