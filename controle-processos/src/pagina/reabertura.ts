/**
 * Reabertura programada de processos (opção `reaberturaprogramada`): os acompanhamentos especiais com
 * `["Reabertura":"dd/mm/aaaa hh:mm"]` nas observações cuja data chegou e que o Controle não mostra (concluídos na unidade)
 * são oferecidos para reabrir. A lista vem do `acompanhamento_listar`, lida por clique no botão ou na checagem periódica
 * (a cada N horas, só com a opção ligada); cada reabertura é por clique, pelo `reabrirProcesso` do núcleo.
 */
import { type AbrirModal, criarAbrirModal } from "@comum/ui/dialogo";
import { h, icone } from "@comum/ui/dom";
import { mostrarAviso } from "@comum/ui/aviso";
import { Sei } from "@nucleo/sei";
import { reabrirProcesso } from "@nucleo/dominio/processo";
import { paginaDe } from "@nucleo/sessao/pagina";
import { daUnidade, candidatosReabertura, type ItemAcompanhamento, type Reabertura } from "../modelo/acompanhamento";
import { gravarLista, gravarOpcaoPro, lerLista, lerOpcaoPro, type Armazenamento } from "../modelo/armazenamento";
import { linhasDeProcesso } from "../modelo/linhas";
import { aplicarIconesAcompanhamento } from "./acompanhamento";
import { linkSeguro, prelocalizar } from "./localizar";
import { lerListaDoSei } from "./lista";

const dois = (n: number): string => String(n).padStart(2, "0");
/** "aaaa-mm-dd hh:mm:ss" no relógio local: o formato que o legado gravava em `optionsPro`. */
export function agoraTexto(d: Date): string {
  return `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())} ${dois(d.getHours())}:${dois(d.getMinutes())}:${dois(d.getSeconds())}`;
}
function deTexto(t: unknown): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/.exec(String(t ?? ""));
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), Number(m[6])) : null;
}

/** A checagem periódica vence quando nunca houve ou passou o período (em horas) desde a última. */
export function checagemVencida(ultima: unknown, periodoHoras: number, agora: Date): boolean {
  if (periodoHoras <= 0) return false;
  const quando = deTexto(ultima);
  return !quando || agora.getTime() - quando.getTime() > periodoHoras * 3_600_000;
}

/** "Ocultar hoje": o diálogo volta a abrir sozinho depois de 24 h. */
export function ocultoAinda(oculto: unknown, agora: Date): boolean {
  const quando = deTexto(oculto);
  return !!quando && agora.getTime() < quando.getTime() + 24 * 3_600_000;
}

export interface DepsReabertura {
  doc: Document;
  armazenamento: Armazenamento;
  periodoHoras: number;
  /** Para os testes. */
  agora?: () => Date;
  criarSei?: () => Sei;
  ler?: typeof lerListaDoSei;
  reabrir?: typeof reabrirProcesso;
  abrirModal?: AbrirModal;
}

export interface Reabertor {
  /** Por clique no botão "Atualizar acompanhamentos": relê a lista, grava e refaz os ícones. Devolve a data da leitura. */
  atualizar(): Promise<string>;
  /** Data da última leitura da lista guardada ("aaaa-mm-dd hh:mm:ss"), ou "". */
  ultimaLeitura(): string;
  /** Relê a lista (1 requisição por página), grava, refaz os ícones e abre o diálogo se houver o que reabrir. */
  verificar(forcar: boolean): Promise<Reabertura[]>;
  /** A checagem periódica da abertura da tela. */
  checagemPeriodica(): Promise<void>;
  /** Os ícones a partir do que está guardado, sem requisição. */
  icones(): number;
  /** Processos a reabrir segundo a lista guardada. */
  candidatos(): Reabertura[];
}

export function criarReabertor(d: DepsReabertura): Reabertor {
  const agora = d.agora ?? (() => new Date());
  const sei = (): Sei => (d.criarSei ?? (() => new Sei(d.doc.location?.href ?? "https://sei.invalido/sei/controlador.php", () => paginaDe(d.doc))))();
  const unidade = (): string => {
    try {
      return sei().contexto().unidade.id;
    } catch {
      return "";
    }
  };
  const daTela = (): ItemAcompanhamento[] => daUnidade(lerLista(d.armazenamento) ?? [], unidade());
  const abertos = (): Set<string> => new Set(linhasDeProcesso(d.doc).map((l) => (l.link.textContent ?? "").replace(/\s+/g, "").trim()));

  const paginada = (): boolean => !!d.doc.querySelector('select[id$="PaginacaoSuperior"] option:nth-child(2), select[id$="PaginacaoInferior"] option:nth-child(2)');
  const candidatos = (): Reabertura[] => candidatosReabertura(daTela(), abertos(), agora());

  const ultimaLeitura = (): string => String(lerOpcaoPro(d.armazenamento, "lastread_AcompEspLista") ?? "");

  async function atualizar(): Promise<string> {
    const s = sei();
    const link = s.linkMenu("acompanhamento_listar");
    const itens = await (d.ler ?? lerListaDoSei)(s, link);
    gravarLista(d.armazenamento, itens);
    const t = agoraTexto(agora());
    gravarOpcaoPro(d.armazenamento, "lastcheck_AcompEsp", t);
    gravarOpcaoPro(d.armazenamento, "lastread_AcompEspLista", t);
    gravarOpcaoPro(d.armazenamento, "lastread_AcompEspLista_unidade", s.contexto().unidade.id);
    aplicarIconesAcompanhamento(d.doc, daTela());
    return t;
  }

  async function verificar(forcar: boolean): Promise<Reabertura[]> {
    await atualizar();
    const lista = candidatos();
    if (forcar) gravarOpcaoPro(d.armazenamento, "hideDialogReaberturaProcesso", "");
    if (lista.length && (forcar || !ocultoAinda(lerOpcaoPro(d.armazenamento, "hideDialogReaberturaProcesso"), agora()))) abrirDialogo(lista);
    else if (forcar) avisar("Nenhum processo disponível para reabertura.");
    return lista;
  }

  function avisar(texto: string): void {
    try {
      mostrarAviso(d.doc, texto, undefined, 6000);
    } catch {
      // aviso é cortesia
    }
  }

  function abrirDialogo(lista: Reabertura[]): void {
    const caixas = new Map<string, HTMLInputElement>();
    const estados = new Map<string, HTMLElement>();
    const linhas = lista.map((r) => {
      const caixa = h("input", { type: "checkbox", checked: true, "aria-label": `Reabrir ${r.processo}` });
      caixas.set(r.id_protocolo, caixa);
      const estado = h("td", { class: "spro-reab-estado" });
      estados.set(r.id_protocolo, estado);
      return h("tr", {}, h("td", {}, caixa), h("td", {}, h("a", { href: linkSeguro(r.url), target: "_blank", rel: "noopener" }, r.processo)), h("td", {}, r.observacoes), h("td", {}, r.reabertura), estado);
    });
    const reabrirBtn = h("button", { type: "button", class: "spro-botao primario" }, icone("restaurar", 16), "Reabrir");
    const ocultarBtn = h("button", { type: "button", class: "spro-botao" }, "Ocultar hoje");
    const aviso = h("p", { class: "spro-reab-aviso", hidden: true });
    const corpo = h(
      "div",
      {},
      ...(paginada() ? [h("p", { class: "spro-reab-aviso" }, "A lista do Controle tem várias páginas: um processo aberto em outra página pode aparecer aqui e não ser reaberto (o SEI recusa).")] : []),
      h("p", {}, "Estes acompanhamentos especiais chegaram à data de reabertura e o processo está concluído na sua unidade."),
      h(
        "table",
        { class: "spro-reab-tabela" },
        h("thead", {}, h("tr", {}, h("th", {}, ""), h("th", {}, "Processo"), h("th", {}, "Observações"), h("th", {}, "Reabertura"), h("th", {}, ""))),
        h("tbody", {}, ...linhas),
      ),
      aviso,
      h("div", { class: "spro-dialogo-rodape" }, ocultarBtn, reabrirBtn),
    );
    const janela = (d.abrirModal ?? criarAbrirModal())({ titulo: "Reabertura programada de processos", conteudo: corpo, icone: "restaurar", largura: 820 });
    ocultarBtn.addEventListener("click", () => {
      gravarOpcaoPro(d.armazenamento, "hideDialogReaberturaProcesso", agoraTexto(agora()));
      janela.fechar();
    });
    reabrirBtn.addEventListener("click", () => {
      void (async () => {
        reabrirBtn.disabled = ocultarBtn.disabled = true;
        const s = sei();
        let feitos = 0;
        for (const r of lista) {
          if (!caixas.get(r.id_protocolo)?.checked) continue;
          const celula = estados.get(r.id_protocolo)!;
          celula.textContent = "reabrindo…";
          try {
            await prelocalizar(s, r.processo, r.url);
            const res = await (d.reabrir ?? reabrirProcesso)(s, r.processo, { aplicar: true });
            celula.textContent = res.aplicado ? "reaberto" : res.resumo;
            if (res.aplicado) feitos += 1;
          } catch (e) {
            celula.textContent = `não reaberto: ${e instanceof Error ? e.message : "erro"}`;
          }
        }
        aviso.hidden = false;
        aviso.textContent = feitos ? `${feitos} processo(s) reaberto(s). Atualize a tela para vê-los no Controle.` : "Nenhum processo foi reaberto.";
        reabrirBtn.replaceWith(h("button", { type: "button", class: "spro-botao primario", onclick: () => d.doc.defaultView?.location.reload() }, "Atualizar a tela"));
        ocultarBtn.disabled = false;
      })();
    });
  }

  return {
    verificar,
    atualizar,
    ultimaLeitura,
    candidatos,
    icones: () => aplicarIconesAcompanhamento(d.doc, daTela()),
    async checagemPeriodica() {
      if (!checagemVencida(lerOpcaoPro(d.armazenamento, "lastcheck_AcompEsp"), d.periodoHoras, agora())) return;
      try {
        sei().linkMenu("acompanhamento_listar");
      } catch {
        return; // sem o item Acompanhamento Especial no menu (sem permissão) não há o que ler
      }
      await verificar(false);
    },
  };
}
