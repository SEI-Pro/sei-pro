import { areaMemoria } from "@comum/armazenamento/area";
import { escoposDoContexto } from "../src/modelo/escopo";
import { alternarDocumento, instalarEstrelasDocumentos } from "../src/pagina/documentosArvore";
import { RepositorioFavoritos } from "../src/repositorio";
import { checar, instalarDom, secao, tique } from "./util";
import { CTX } from "./verificar-modelo";

export async function verificarDocumentosFavoritos(): Promise<void> {
  secao("documentos monitorados: alternar");
  const area = areaMemoria();
  let t = 1;
  const carimbo = () => ({ agora: ++t, dispositivo: "A" });
  const esc = escoposDoContexto(CTX);
  const repos = {
    unidade: new RepositorioFavoritos(area, esc.unidade!, carimbo),
    pessoal: new RepositorioFavoritos(area, esc.pessoal, carimbo),
  };
  const proc = { id: "148265", protocolo: "99906.713-630.000032/2025-82", tipo: "Contratação" };
  const d1 = { id: "160288", numero: "0104019", titulo: "Despacho 12" };
  checar(
    "documento de processo que nao e monitorado: o processo entra na unidade",
    (await alternarDocumento(repos, proc, d1)) && (await repos.unidade.contem("148265")),
  );
  checar("e o documento fica guardado", (await repos.unidade.obter("148265"))?.documentos?.[0]?.numero === "0104019");
  checar(
    "de novo: tira o documento (o processo continua)",
    !(await alternarDocumento(repos, proc, d1)) &&
      (await repos.unidade.contem("148265")) &&
      !(await repos.unidade.obter("148265"))?.documentos?.length,
  );
  await repos.pessoal.adicionar({ id: "5", protocolo: "P5" });
  await alternarDocumento(repos, { id: "5", protocolo: "P5" }, { id: "9", numero: "0000009", titulo: "Ofício" });
  checar(
    "processo na Pessoal: o documento vai para la",
    (await repos.pessoal.obter("5"))?.documentos?.length === 1 && !(await repos.unidade.contem("5")),
  );

  secao("documentos monitorados: estrelas na arvore");
  const doc = instalarDom(
    '<html><body><div id="divArvore"><a id="anchor160288">Despacho 12 (0104019)</a><a id="anchor160290">Nota (0104020)</a></div></body></html>',
  );
  const marcados = new Set<string>(["160290"]);
  const cliques: string[] = [];
  const { parar } = instalarEstrelasDocumentos(
    doc,
    [
      { id: "160288", numero: "0104019", titulo: "Despacho 12" },
      { id: "160290", numero: "0104020", titulo: "Nota" },
    ],
    {
      marcado: (id) => marcados.has(id),
      alternar: async (d) => void cliques.push(d.id),
    },
  );
  const estrelas = doc.querySelectorAll(".spro-fav-doc");
  checar("uma estrela por documento, depois do nome", estrelas.length === 2 && estrelas[0]!.previousElementSibling?.id === "anchor160288");
  checar(
    "documento monitorado ja vem marcado",
    estrelas[1]!.getAttribute("aria-pressed") === "true" && estrelas[0]!.getAttribute("aria-pressed") === "false",
  );
  (estrelas[0] as HTMLElement).click();
  await tique();
  checar("clique alterna aquele documento", cliques.join() === "160288");
  checar("nao e a estrela do processo (delegacao separada)", !estrelas[0]!.classList.contains("spro-fav-estrela"));
  parar();

  secao("documentos monitorados: convivencia com os icones do SEI Pro antigo na arvore");
  const docL = instalarDom(
    '<html><body><div id="divArvore"><a id="anchor7">Despacho 7</a><span class="action-doc action-copy"></span><span class="action-doc action-link"></span><a class="infraArvoreInformacao">GPF</a><a id="anchor8">Nota 8</a></div></body></html>',
  );
  const MO = (docL.defaultView as unknown as { MutationObserver?: typeof MutationObserver }).MutationObserver;
  const antes = (globalThis as { MutationObserver?: typeof MutationObserver }).MutationObserver;
  (globalThis as { MutationObserver?: typeof MutationObserver }).MutationObserver = MO;
  const estrelasL = instalarEstrelasDocumentos(
    docL,
    [
      { id: "7", numero: "0000007", titulo: "Despacho 7" },
      { id: "8", numero: "0000008", titulo: "Nota 8" },
    ],
    { marcado: () => false, alternar: async () => undefined },
  );
  const da = (id: string) => [...docL.querySelectorAll<HTMLElement>(".spro-fav-doc")].filter((b) => b.dataset.doc === id);
  checar(
    "com os icones do legado ja na linha, a estrela vai depois deles",
    da("7")[0]?.previousElementSibling?.classList.contains("action-link") === true,
    da("7")[0]?.previousElementSibling?.className,
  );
  // O legado insere os icones dele colados ao nome (`$(ancora).after(...)`), empurrando a estrela.
  const icone8 = docL.createElement("span");
  icone8.className = "action-doc action-copy";
  docL.getElementById("anchor8")!.after(icone8);
  await tique(250);
  checar("icones que chegam depois nao duplicam a estrela", MO === undefined || (da("7").length === 1 && da("8").length === 1), {
    sete: da("7").length,
    oito: da("8").length,
    comObservador: MO !== undefined,
  });
  estrelasL.parar();
  (globalThis as { MutationObserver?: typeof MutationObserver }).MutationObserver = antes;

  secao("documentos monitorados: convivencia com o 'Dividir em duas linhas' (span.breackline_doc)");
  {
    // A quebra do "duas linhas" (processo/) vai logo depois do nome; a estrela fica na segunda linha, depois dela e dos
    // ícones fixos, chegue a quebra antes ou depois.
    const quebra = '<span class="breackline_doc"><br><span class="spro-dl-num">0000007</span></span>';
    const icones =
      '<span class="action-doc action-copy spro-pm-icone" data-id="7"></span><span class="action-doc action-link spro-pm-icone" data-id="7"></span>';
    const linha = (depoisDoNome: string) =>
      instalarDom(
        `<html><body><div id="divArvore"><a id="anchor7">Despacho 0000007</a>${depoisDoNome}<a id="anchorUG7">TESTE</a><span><br></span></div></body></html>`,
      );
    const ordem = (d: Document) => {
      const l: string[] = [];
      for (let n = d.getElementById("anchor7")?.nextElementSibling; n && n.id !== "anchorUG7"; n = n.nextElementSibling)
        l.push(n.classList.contains("breackline_doc") ? "quebra" : n.classList.contains("spro-fav-doc") ? "estrela" : "icone");
      return l.join(",");
    };
    const instalar = (d: Document) =>
      instalarEstrelasDocumentos(d, [{ id: "7", numero: "0000007", titulo: "Despacho" }], {
        marcado: () => false,
        alternar: async () => undefined,
      });
    const soQuebra = linha(quebra);
    instalar(soQuebra).parar();
    checar("quebra ja na linha: a estrela vai depois dela", ordem(soQuebra) === "quebra,estrela", ordem(soQuebra));
    const quebraEIcones = linha(quebra + icones);
    instalar(quebraEIcones).parar();
    checar("quebra e icones: a estrela vai depois dos dois", ordem(quebraEIcones) === "quebra,icone,icone,estrela", ordem(quebraEIcones));
    const depois = linha("");
    instalar(depois).parar();
    const a7 = depois.getElementById("anchor7") as HTMLElement;
    const q = depois.createElement("span");
    q.className = "breackline_doc";
    a7.after(q);
    checar(
      "quebra que chega depois: entra antes da estrela (a estrela fica na 2a linha)",
      ordem(depois) === "quebra,estrela",
      ordem(depois),
    );
  }
}
