import { parseHTML } from "linkedom";
import { chaveCache } from "../../../processo/src/modelo/constantes";
import { escopoDoUsuario } from "../../../processo/src/pagina/contexto";
import { arvoreDaOrigem, chaveDoProcesso, documentosDaArvoreViva, lerOrigem, siglaDaJanela, usuarioDaJanela } from "../../src/dados/origem";
import { checar, igual, secao } from "../util";

const doc = (html: string): Document => parseHTML(`<html><body>${html}</body></html>`).document as unknown as Document;

/** Script da árvore do SEI com o nó do processo (o que `lerArvore` lê) e a árvore em DOM, como o quadro a mostra. */
function quadroDaArvore(id: string, extra = "", nivelPastas = ""): Document {
  const script = `<script>Nos[0] = new infraArvoreNo("PROCESSO","${id}",null,"controlador.php?acao=procedimento_trabalhar","","50300.000001/2026-11","Tipo Teste","","","","","","","","","");</script>`;
  return doc(
    `${script}<div id="divArvore"><a id="anchor${id}">50300.000001/2026-11</a>` +
      `<a id="anchor5"> Despacho 12 (0000005) </a>` +
      `<a id="anchorPASTA1"></a><div id="divPASTA1"><a id="anchor6">Ofício 0000006</a><a id="anchorAGUARDE1"></a></div>${nivelPastas}${extra}</div>`,
  );
}

function janela(opts: { arvore?: Document | null; cabecalhoTopo?: string; cabecalhoEditor?: string; lanca?: boolean }): Window {
  const editor = doc(opts.cabecalhoEditor ?? "");
  const topo = doc(`${opts.cabecalhoTopo ?? ""}<iframe id="ifrArvore"></iframe>`);
  const ifr = topo.getElementById("ifrArvore") as unknown as { contentDocument?: Document | null };
  Object.defineProperty(ifr, "contentDocument", { get: () => opts.arvore ?? null });
  const opener = opts.lanca
    ? new Proxy(
        {},
        {
          get: () => {
            throw new Error("origem cruzada");
          },
        },
      )
    : opts.arvore === undefined && opts.cabecalhoTopo === undefined
      ? null
      : { top: { document: topo } };
  return { document: editor, opener } as unknown as Window;
}

const CAB = (login: string, unidade: string): string =>
  `<a id="lnkUsuarioSistema" title="Fulano (${login}/ORG)"></a><a id="lnkInfraUnidade" onclick="infra_unidade_atual=11">${unidade}</a>`;

export function verificarOrigem(): void {
  secao("dados: origem (arvore viva) e cache");
  const arv = quadroDaArvore("900");
  igual("documentos da arvore viva", documentosDaArvoreViva(arv, "900"), [
    { id_protocolo: "5", nr_sei: "0000005", documento: "Despacho 12" },
    { id_protocolo: "6", nr_sei: "0000006", documento: "Ofício" },
  ]);
  const lido = lerOrigem(janela({ arvore: arv }), "900");
  checar(
    "lerOrigem le id, protocolo e tipo",
    lido?.idProcedimento === "900" && lido.protocolo === "50300.000001/2026-11" && lido.tipo === "Tipo Teste",
    lido,
  );
  checar("lista parcial: sem pasta pendente e falso", lido?.listaParcial === false, lido);
  const pend = quadroDaArvore(
    "900",
    "",
    '<a id="anchorPASTA2"></a><div id="divPASTA2"><a id="anchorAGUARDE2"></a><span id="spanAGUARDE2">Aguarde...</span></div>',
  );
  checar("lista parcial: pasta pendente", lerOrigem(janela({ arvore: pend }), "900")?.listaParcial === true);
  igual("origem de outro processo", lerOrigem(janela({ arvore: arv }), "901"), null);
  igual("sem opener", lerOrigem(janela({}), "900"), null);
  igual("opener que lanca ao acessar", lerOrigem(janela({ lanca: true }), "900"), null);
  igual("arvoreDaOrigem sem opener", arvoreDaOrigem(janela({})), null);
  checar("arvoreDaOrigem devolve o quadro", arvoreDaOrigem(janela({ arvore: arv })) === arv);

  igual(
    "usuario: cabecalho do editor primeiro",
    usuarioDaJanela(janela({ cabecalhoEditor: CAB("Ana", " SEAD "), cabecalhoTopo: CAB("outro", "X"), arvore: arv })),
    { login: "ana", unidade: "SEAD" },
  );
  igual("usuario: cai no topo da origem", usuarioDaJanela(janela({ cabecalhoTopo: CAB("Beto", "GAB"), arvore: arv })), {
    login: "beto",
    unidade: "GAB",
  });
  igual("sem login: null", usuarioDaJanela(janela({ arvore: arv })), null);
  igual("siglaDaJanela: link", siglaDaJanela(doc(CAB("x", "  SEAD "))), "SEAD");
  igual(
    "siglaDaJanela: seletor do SEI 3",
    siglaDaJanela(doc('<select id="selInfraUnidades"><option value="1">A</option><option value="2" selected>GPF </option></select>')),
    "GPF",
  );
  igual("siglaDaJanela: nada", siglaDaJanela(doc("<p></p>")), "");

  igual("chave igual a do processo/", chaveDoProcesso("h", "u", "9"), chaveCache(escopoDoUsuario("h", "u"), "9"));
}
