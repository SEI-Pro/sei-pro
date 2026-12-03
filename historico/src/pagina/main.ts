/**
 * Content script do histórico (mundo isolado, todos os frames, document_start).
 * Marca o documento de forma síncrona (o legado não carrega o código antigo) e,
 * já com o DOM, registra a visita quando o frame da árvore do processo carrega.
 * Na janela de topo, abre o modal pelo item do menu do legado e migra uma vez o
 * histórico antigo do localStorage.
 */
import { areaChrome } from "@comum/armazenamento/area";
import { aguardarDecisaoModulo } from "@comum/pagina/moduloSei";
import { lerOpcaoLegada } from "@comum/opcoes/legadas";
import { corDoTemaSei, manterTemaNoContexto, seiEscuro } from "@comum/pagina/tema";
import type { PortaRpc } from "@comum/ponte/rpc";
import { temPainelLateral } from "@favoritos/modelo/exibicao";
import { type Arvore, lerArvore } from "@nucleo/dominio/arvore";
import { consultarDaArvore } from "@nucleo/dominio/processo";
import { criarHttp } from "@nucleo/sessao/http";
import { documentoTopo, paginaDe } from "@nucleo/sessao/pagina";
import { CANAL_HISTORICO, chaveEscopo } from "../modelo/constantes";
import type { ContextoHistorico } from "../modelo/tipos";
import { lerPreferencias } from "../preferencias";
import { RepositorioHistorico } from "../repositorio";
import { capturarVisita } from "./captura";
import { contextoHistorico } from "./contexto";
import { tratadoresHistorico } from "./executor";
import { ligarPainelLateral } from "./lateral";
import { marcarAtivo } from "./marca";
import { migrarSeNecessario } from "./migrar";
import { criarControleModal, ligarAvisoSemModal } from "./modal";

marcarAtivo(document);

// Janela de topo: o modal só liga com o contexto. Sem ele (ou com o principal interrompido antes), o legado
// cede ao evento do mesmo jeito, porque o marcador existe; então o clique no item do menu mostra um aviso.
let modalLigado = false;
let avisoLigado = false;
function semModal(): void {
  if (window !== window.top || modalLigado || avisoLigado) return;
  avisoLigado = true;
  ligarAvisoSemModal(document);
}

const global = window as unknown as { __seiProHistorico?: boolean };
if (!global.__seiProHistorico) {
  global.__seiProHistorico = true;
  const iniciar = () =>
    void principal().catch((e) => {
      console.warn("[SEI Pro] histórico:", e);
      semModal();
    });
  void aguardarDecisaoModulo(document, window).then((ceder) => {
    if (ceder) return;
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar, { once: true });
    else iniciar();
  });
}

const naArvore = (doc: Document) => !!doc.querySelector("#topmenu") && !!doc.querySelector("#divArvore");

async function principal(): Promise<void> {
  const noTopo = window === window.top;
  const arvore = naArvore(document);
  if (!arvore && !noTopo) return;
  if (!(await lerOpcaoLegada("historicoproc"))) return;
  const topo = documentoTopo();
  const manifesto = chrome.runtime.getManifest();
  const temFavoritos = (manifesto.content_scripts ?? []).some((c) => c.js?.includes("js/init_favoritos.js"));
  const ctx = contextoHistorico(
    topo,
    {
      temaEscuro: seiEscuro(document, localStorage),
      favoritosAtivo: temFavoritos && (await lerOpcaoLegada("gerenciarfavoritos")),
      lateralDisponivel: temPainelLateral(manifesto),
      corTema: corDoTemaSei(topo),
    },
    topo.location?.href,
  );
  if (!ctx) {
    semModal();
    return;
  }
  manterTemaNoContexto(topo, localStorage, ctx);
  if (noTopo) ligarModal(ctx);
  const area = areaChrome(chrome.storage.local, "local");
  if (noTopo) ligarPainelLateral(ctx, area, tratadoresHistorico({ doc: document, ctx, armazenamento: localStorage }));
  const repo = new RepositorioHistorico(area, chaveEscopo(ctx.host, ctx.login));
  if (arvore) {
    let arv: Arvore | null;
    try {
      arv = lerArvore(paginaDe(document, location.href));
    } catch {
      arv = null;
    }
    if (arv?.idProcedimento) {
      const http = criarHttp(location.href);
      void capturarVisita(arv, ctx.unidade ? { id: ctx.unidade.id, sigla: ctx.unidade.sigla } : null, {
        repo,
        // historicoproc já foi conferida acima: aqui só a pausa.
        ligado: async () => (await lerPreferencias(area)).registrar,
        limite: async () => (await lerPreferencias(area)).limite,
        consultar: async (a) => {
          const m = await consultarDaArvore(http, a);
          return { tipo: m.tipo, especificacao: m.especificacao, interessados: m.interessados, assuntos: m.assuntos };
        },
        agora: () => Date.now(),
      }).catch((e) => console.warn("[SEI Pro] histórico: captura", e));
    }
  }
  if (noTopo)
    void migrarSeNecessario(repo, localStorage, { area, host: ctx.host, login: ctx.login }).catch((e) =>
      console.warn("[SEI Pro] histórico: migração", e),
    );
}

/** O item "Histórico de Processos Visitados" do menu (legado) dispara o evento; o modal é daqui. */
function ligarModal(ctx: ContextoHistorico): void {
  modalLigado = true;
  criarControleModal(document, {
    // O tema vai no endereço: o app já nasce com o esquema de cores do iframe (sem fundo opaco).
    urlApp: () => chrome.runtime.getURL(`html/historico.html#modo=modal&tema=${ctx.temaEscuro ? "escuro" : "claro"}`),
    temaEscuro: ctx.temaEscuro,
    conectar: () => chrome.runtime.connect({ name: CANAL_HISTORICO }) as unknown as PortaRpc,
    tratadores: (fechar) => tratadoresHistorico({ doc: document, ctx, armazenamento: localStorage, fechar }),
  });
}
