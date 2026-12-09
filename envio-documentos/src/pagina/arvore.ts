/**
 * Quadro da árvore do processo: arrastar arquivos sobre ele (ou o item "Enviar Documento Externo" do menu do processo,
 * que dispara `seipro-envio-abrir`) abre a janela de envio no documento de topo. O link "Incluir Documento" sai da
 * árvore que o quadro já tem na tela; nada é pedido ao SEI antes de o usuário confirmar o envio.
 */
import { h } from "@comum/ui/dom";
import { acaoNaArvore, lerArvore } from "@nucleo/dominio/arvore";
import { Sei } from "@nucleo/sei";
import { paginaDe } from "@nucleo/sessao/pagina";
import { enviarParaProcesso, type PedidoDeEnvio } from "../envio/executor";
import { Fila } from "../modelo/fila";
import type { ConfigEnvio } from "../modelo/opcoes";
import { garantirEstilo } from "./estilo";
import { abrirJanela } from "./janela";

export const EVENTO_ABRIR = "seipro-envio-abrir";

export interface DepsArvore {
  doc: Document;
  win: Window;
  /** Documento de topo, onde a janela abre (o quadro da árvore é estreito). */
  topo: () => Document;
  config: ConfigEnvio;
  estilo: string;
  escuro: () => boolean;
  avisar: (texto: string) => void;
  /** Recarrega só o quadro da árvore depois de um envio. */
  recarregar: () => void;
  /** Para os testes: no lugar do envio de verdade. */
  executor?: (p: PedidoDeEnvio) => ReturnType<typeof enviarParaProcesso>;
}

const BASE_PADRAO = "https://sei.invalido/sei/controlador.php";

/** Arquivos de um arrastar-e-soltar, sem as pastas (o SEI não recebe pasta). */
export function arquivosDoDrop(dt: DataTransfer | null | undefined): { arquivos: File[]; pastas: number } {
  const arquivos: File[] = [];
  let pastas = 0;
  if (!dt) return { arquivos, pastas };
  if (dt.items?.length) {
    for (const it of Array.from(dt.items)) {
      if (it.kind !== "file") continue;
      const entrada = (it as DataTransferItem & { webkitGetAsEntry?: () => { isDirectory: boolean } | null }).webkitGetAsEntry?.();
      if (entrada?.isDirectory) {
        pastas++;
        continue;
      }
      const f = it.getAsFile();
      if (f) arquivos.push(f);
    }
    return { arquivos, pastas };
  }
  return { arquivos: Array.from(dt.files ?? []), pastas };
}

function temArquivos(ev: DragEvent): boolean {
  return Array.from(ev.dataTransfer?.types ?? []).includes("Files");
}

export function ligarArvore(d: DepsArvore): void {
  const { doc, win } = d;
  let janelaAberta = false;
  let zona: HTMLElement | null = null;

  const esconder = (): void => {
    zona?.remove();
    zona = null;
  };
  const mostrar = (): void => {
    if (zona || janelaAberta) return;
    garantirEstilo(doc, d.estilo);
    zona = h("div", { class: "spro-env-zona", role: "presentation" }, "Solte aqui os arquivos para enviar ao processo");
    (doc.body ?? doc.documentElement).append(zona);
  };

  const abrir = (arquivos: File[]): void => {
    if (janelaAberta) return;
    let arvore: ReturnType<typeof lerArvore>;
    try {
      arvore = lerArvore(paginaDe(doc));
    } catch {
      d.avisar("A árvore do processo ainda não carregou. Tente de novo em instantes.");
      return;
    }
    if (!acaoNaArvore(arvore, "documento_escolher_tipo")) {
      d.avisar("Não é possível incluir documentos neste processo (sem permissão ou fechado nesta unidade).");
      return;
    }
    const topo = d.topo();
    garantirEstilo(topo, d.estilo);
    const fila = new Fila();
    fila.adicionar(arquivos);
    const sei = new Sei(doc.location?.href ?? BASE_PADRAO, () => paginaDe(topo));
    janelaAberta = true;
    abrirJanela({
      topo,
      titulo: `Enviar documentos ao processo ${arvore.protocolo}`,
      fila,
      iniciarSozinha: arquivos.length > 0 && !(d.config.ordenarAntes && arquivos.length > 1),
      escuro: d.escuro(),
      executar: async (callbacks, sinal) => [
        await (d.executor ?? enviarParaProcesso)({ sei, arvore, fila, opcoes: d.config.opcoes, callbacks, sinal }),
      ],
      aoFechar: (resultados) => {
        janelaAberta = false;
        if (resultados.some((r) => r.arquivos.some((a) => a.estado === "ok" || a.estado === "incerto"))) d.recarregar();
      },
    });
  };

  const escolher = (): void => {
    const seletor = h("input", { type: "file", multiple: true });
    seletor.addEventListener("change", () => {
      const arquivos = Array.from(seletor.files ?? []);
      if (arquivos.length > 0) abrir(arquivos);
    });
    seletor.click();
  };

  doc.addEventListener("dragenter", (ev) => {
    if (temArquivos(ev as DragEvent)) mostrar();
  });
  doc.addEventListener("dragover", (ev) => {
    // Sem isto o navegador abriria o arquivo solto no quadro.
    if (!temArquivos(ev as DragEvent)) return;
    ev.preventDefault();
    mostrar();
  });
  doc.addEventListener("dragleave", (ev) => {
    const e = ev as DragEvent;
    if (!e.relatedTarget && (e.clientX <= 0 || e.clientY <= 0 || e.clientX >= win.innerWidth || e.clientY >= win.innerHeight)) esconder();
  });
  doc.addEventListener("drop", (ev) => {
    const e = ev as DragEvent;
    if (!temArquivos(e)) return;
    e.preventDefault();
    esconder();
    const { arquivos, pastas } = arquivosDoDrop(e.dataTransfer);
    if (pastas > 0) d.avisar("O SEI não recebe pastas: elas foram ignoradas. Compacte a pasta em um arquivo ZIP, se precisar.");
    if (arquivos.length > 0) abrir(arquivos);
  });
  doc.addEventListener("keydown", (ev) => {
    if ((ev as KeyboardEvent).key === "Escape") esconder();
  });
  doc.addEventListener(EVENTO_ABRIR, escolher);
}
