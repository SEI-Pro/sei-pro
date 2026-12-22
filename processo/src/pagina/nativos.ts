/**
 * Os elementos NATIVOS do SEI abaixo da árvore do processo, com o visual que o legado dava (`stylePanelArvore`):
 * - "Consultar Andamento" (`#divConsultarAndamento`): filete em cima e a lupa no lugar do `<img>` do SEI;
 * - "Processos Relacionados" (`#divRelacionados`, `#divRelacionadosParciais`): o ícone de relacionados no rótulo e, em cada
 *   processo (`.divRelacionadosParcial a`), a pasta fechada (`protocoloFechado`) ou aberta e o texto do tooltip nativo entre
 *   parênteses; o bloco sem texto fica escondido;
 * - o aviso "Bloqueada consultas adicionais" (`#divConsultaExtras`), com a regra do `checkHostLimit` do legado.
 * Os dois, como no legado, só com `infoarvore` ligada e o painel da personalização (`optionsFlashMenu_panelinfo`) não
 * desligado (`aplicarNativos`).
 *
 * Diferenças do legado, de propósito: o tooltip é só o PRIMEIRO argumento de `infraTooltipMostrar` (o legado juntava o
 * título), lido como texto puro (`textContent` de um parse inerte) e com os acentos e a pontuação (o legado os tirava); a dica
 * do aviso diz "ativar" (o legado dizia "desativar", o contrário do efeito); o clique grava a opção direto, sem iframe nem
 * `?#&acao_pro=`. O `onload` do topo não é reexecutado (`forceOnLoadBodyPage`): nada aqui muda a altura de um quadro do topo.
 */
import { opcaoLegadaLigada, opcaoLegadaMarcada } from "@comum/opcoes/legadas";
import { analisarHtml } from "@nucleo/sessao/dom";
import { chamadas } from "@nucleo/sessao/literais";
import { glifo } from "../ui/glifos";
import { glifoMenu } from "../ui/glifosMenu";
import { garantirEstilo } from "./estilo";
import { painelLigado } from "./opcoes";

/** Marca de idempotência: o elemento já foi estilizado (o boot legado roda a árvore várias vezes). */
const ATR = "data-spro-nativo";
const CLASSE_ICONE = "spro-nat-icone";
const CLASSE_PASTA = "spro-nat-pasta";
const TAMANHO = 16;

/** Hosts com as consultas adicionais bloqueadas de fábrica no namespace "SEI Pro" (`CONFIG_HOSTS_PRO`, `sei-functions-pro.js`). */
export const HOSTS_CONSULTAS_BLOQUEADAS: readonly string[] = [".sp.gov.br", ".antt.gov.br"];
const NAMESPACE_PADRAO = "SEI Pro";

/**
 * Porte puro de `checkHostLimit` (`sei-functions-pro.js`): as consultas adicionais estão bloqueadas?
 * - `disablequery` marcada (`verifyConfigValue`): sim, em qualquer host e namespace;
 * - senão, só no namespace "SEI Pro" e num host que CONTENHA um da lista (o legado usa `indexOf` em `location.host`, com a
 *   porta): `checkConfigValue || verifyConfigValue`, ou seja, sim a não ser que a opção esteja gravada como desligada;
 * - fora disso, não.
 */
export function consultasBloqueadas(dataValues: unknown, host: string, namespace: string): boolean {
  if (opcaoLegadaMarcada(dataValues, "disablequery")) return true;
  if (namespace !== NAMESPACE_PADRAO) return false;
  if (!HOSTS_CONSULTAS_BLOQUEADAS.some((h) => host.includes(h))) return false;
  return opcaoLegadaLigada(dataValues, "disablequery") || opcaoLegadaMarcada(dataValues, "disablequery");
}

function comClasse(svg: SVGSVGElement, classe: string): SVGSVGElement {
  svg.setAttribute("class", `${svg.getAttribute("class") ?? ""} ${classe}`.trim());
  return svg;
}

/** Marca o elemento; devolve false se ele já estava marcado (nada a fazer). */
function marcar(el: Element): boolean {
  if (el.hasAttribute(ATR)) return false;
  el.setAttribute(ATR, "1");
  return true;
}

/**
 * O texto do tooltip nativo (`onmouseover="return infraTooltipMostrar('texto','título')"`): o primeiro argumento, lido como
 * literal JS (sem executar nada) e depois como HTML num documento inerte, de onde sai só o texto.
 */
function textoDaDica(onmouseover: string | null): string {
  if (!onmouseover) return "";
  const primeiro = chamadas(onmouseover, "infraTooltipMostrar")[0]?.[0];
  if (typeof primeiro !== "string" || !primeiro.trim()) return "";
  const inerte = analisarHtml(`<!DOCTYPE html><html><head></head><body>${primeiro}</body></html>`);
  return (inerte.body?.textContent ?? "").replace(/\s+/g, " ").trim();
}

/** Estiliza o Consultar Andamento e os Processos Relacionados. Idempotente (`data-spro-nativo="1"`). */
export function estilizarNativos(doc: Document): void {
  const andamento = doc.getElementById("divConsultarAndamento");
  if (andamento && marcar(andamento)) {
    const link = andamento.querySelector("a");
    if (link) {
      for (const img of link.querySelectorAll("img")) img.remove();
      link.prepend(comClasse(glifo("lupa", TAMANHO, doc), CLASSE_ICONE));
    }
  }

  const relacionados = doc.getElementById("divRelacionados");
  if (relacionados && marcar(relacionados)) {
    relacionados.querySelector("label")?.prepend(comClasse(glifoMenu("relacionar", TAMANHO, doc), CLASSE_ICONE));
  }

  const parciais = doc.getElementById("divRelacionadosParciais");
  if (parciais) marcar(parciais);
  for (const link of doc.querySelectorAll<HTMLAnchorElement>(".divRelacionadosParcial a")) {
    if (!marcar(link)) continue;
    const fechado = link.classList.contains("protocoloFechado");
    const pasta = comClasse(glifoMenu(fechado ? "pasta" : "pastaAberta", TAMANHO, doc), CLASSE_PASTA);
    pasta.setAttribute("data-spro-pasta", fechado ? "fechada" : "aberta");
    link.prepend(pasta);
    const dica = textoDaDica(link.getAttribute("onmouseover"));
    if (dica) link.append(doc.createTextNode(` (${dica})`));
  }

  if (relacionados && !(relacionados.textContent ?? "").trim()) relacionados.style.display = "none";
}

const DICA_SEM_PERFIL = "Abra as opções do SEI Pro para ativar as consultas adicionais";

/**
 * O clique do aviso: grava `disablequery` desligada e só então recarrega. `definir` devolve false quando não há perfil de
 * opções gravado (nada mudou): aí não recarrega (não adiantaria) e devolve false, para o aviso orientar o usuário.
 */
export function criarAtivarConsultas(
  definir: (nome: string, valor: boolean) => Promise<boolean>,
  recarregar: () => void,
): () => Promise<boolean> {
  return async () => {
    if (!(await definir("disablequery", false))) return false;
    recarregar();
    return true;
  };
}

/**
 * O aviso "Bloqueada consultas adicionais" no fim do `#frmArvore`, uma vez só. O clique chama `aoAtivar` (que grava a
 * opção e recarrega); um segundo clique enquanto ele corre não faz nada.
 */
export function mostrarAvisoConsultas(doc: Document, aoAtivar: () => Promise<boolean | void>): void {
  const form = doc.getElementById("frmArvore");
  if (!form || doc.getElementById("divConsultaExtras")) return;
  const link = doc.createElement("a");
  link.setAttribute("href", "#");
  link.setAttribute("role", "button");
  link.setAttribute("title", "Clique para ativar as consultas adicionais");
  link.append(comClasse(glifo("cadeado", TAMANHO, doc), CLASSE_ICONE), doc.createTextNode(" Bloqueada consultas adicionais"));
  let ativando = false;
  link.addEventListener("click", (e) => {
    e.preventDefault();
    if (ativando) return;
    ativando = true;
    link.setAttribute("aria-busy", "true");
    const desfazer = () => {
      ativando = false;
      link.removeAttribute("aria-busy");
    };
    aoAtivar()
      .then((ok) => {
        if (ok !== false) return;
        // Sem perfil de opções gravado não há o que ativar: o aviso fica e manda o usuário às opções.
        desfazer();
        link.setAttribute("title", DICA_SEM_PERFIL);
      })
      .catch((erro) => {
        desfazer();
        console.warn("[SEI Pro] ativar as consultas adicionais:", erro);
      });
  });
  const aviso = doc.createElement("div");
  aviso.id = "divConsultaExtras";
  aviso.setAttribute(ATR, "1");
  aviso.append(link);
  form.append(aviso);
}

export interface OpcoesNativos {
  /** `chrome.storage.sync.dataValues` (opções do legado: `infoarvore`, `disablequery`). */
  dataValues: unknown;
  /** localStorage da origem do SEI (`optionsPro.optionsFlashMenu_panelinfo`, a chave "Painel" da personalização). */
  armazenamento: Pick<Storage, "getItem" | "setItem">;
  /** `location.host` do quadro (com a porta, como o legado). */
  host: string;
  /** `chrome.runtime.getManifest().short_name`. */
  namespace: string;
  aoAtivar: () => Promise<boolean | void>;
}

/**
 * O que o `stylePanelArvore` fazia, nas condições dele: nada sem `infoarvore` (`checkConfigValue`) ou com o painel da
 * personalização desligado (`!getOptionsPro('optionsFlashMenu_panelinfo') || == 'enabled'`, lido por `painelLigado`);
 * senão o estilo dos nativos e, se as consultas estão bloqueadas, o aviso. Devolve o que foi aplicado.
 */
export function aplicarNativos(doc: Document, o: OpcoesNativos): { estilo: boolean; aviso: boolean } {
  if (!opcaoLegadaLigada(o.dataValues, "infoarvore") || !painelLigado(o.armazenamento)) return { estilo: false, aviso: false };
  garantirEstilo(doc);
  estilizarNativos(doc);
  const aviso = consultasBloqueadas(o.dataValues, o.host, o.namespace);
  if (aviso) mostrarAvisoConsultas(doc, o.aoAtivar);
  return { estilo: true, aviso };
}
