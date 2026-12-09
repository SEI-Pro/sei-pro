/**
 * Escritas do editor que falam com o SEI, no MUNDO DA PAGINA e pelo nucleo: gravar os Personalizados nas
 * "Observacoes desta unidade" e buscar as unidades do `@`. Todo link vem da arvore de origem lida na hora
 * (nada de montar link assinado a mao); sem ela, nao ha requisicao.
 */
import { type Arvore, acaoNaArvore, lerArvore } from "@nucleo/dominio/arvore";
import { alterarProcesso } from "@nucleo/dominio/processo";
import { linkAutocompletarEnvio } from "@nucleo/dominio/tramitacao";
import { Sei } from "@nucleo/sei";
import { decodificarEntidades } from "@nucleo/sessao/dom";
import { ErroSei } from "@nucleo/sessao/erros";
import { paginaDe } from "@nucleo/sessao/pagina";
import { pedirDados } from "../pagina/dados";
import { tagDaLinha } from "./converter";
import { arvoreDaOrigem } from "./origem";

export interface TagPersonalizada {
  name: string;
  value: string;
}

/** Uma mudanca nos Personalizados: a gravacao aplica operacoes ao texto lido na hora, nunca a lista inteira do dialogo. */
export type OperacaoTag = { tipo: "definir"; name: string; value: string } | { tipo: "remover"; name: string };

/** Em caso de ok, `tags` sao as tags da unidade como ficaram nas Observacoes gravadas. */
export type ResultadoGravacao = { ok: true; tags: TagPersonalizada[] } | { ok: false; mensagem: string };

const SEM_ORIGEM = "Para gravar, abra o editor a partir do processo.";

/** O `Sei` do editor: a unica arvore que ele conhece e a da janela de origem, lida na hora. */
export class SeiDaOrigem extends Sei {
  constructor(
    base: string,
    private readonly origem: () => Document | null,
    fetchFn?: typeof fetch,
  ) {
    super(base, null, fetchFn ? { fetch: fetchFn } : undefined);
  }

  override async arvore(): Promise<Arvore> {
    const doc = this.origem();
    if (!doc) throw new ErroSei("SEI_ACAO_INDISPONIVEL", SEM_ORIGEM);
    return lerArvore(paginaDe(doc));
  }
}

function seiDa(win: Window, fetchFn?: typeof fetch): SeiDaOrigem {
  const base = win.location?.href ?? "https://sei.invalido/sei/controlador.php";
  return new SeiDaOrigem(base, () => arvoreDaOrigem(win), fetchFn);
}

/**
 * Aplica as operacoes as tags de `atual` (as Observacoes lidas na hora) e devolve o texto novo e as tags que ficaram. So
 * mexe nas chaves pedidas: as demais tags e as linhas que o leitor nao reconhece como tag (`#livre`, texto) ficam como estao.
 * `definir` troca o valor no lugar (ou acrescenta depois da ultima tag; sem tags, no inicio); `remover` tira so a linha da chave.
 */
export function aplicarOperacoes(operacoes: OperacaoTag[], atual: string): { texto: string; tags: TagPersonalizada[] } {
  let linhas = atual === "" ? [] : atual.split(/\r?\n/);
  const nomeDe = (l: string): string | null => (l.startsWith("#") ? (tagDaLinha(l)?.name ?? null) : null);
  for (const op of operacoes) {
    if (op.tipo === "remover") {
      linhas = linhas.filter((l) => nomeDe(l) !== op.name);
      continue;
    }
    const nova = `#${op.name}: ${op.value}`;
    const i = linhas.findIndex((l) => nomeDe(l) === op.name);
    if (i >= 0) {
      linhas = linhas.filter((l, j) => j <= i || nomeDe(l) !== op.name); // duplicatas da mesma chave saem
      linhas[i] = nova;
    } else {
      let ultima = -1;
      linhas.forEach((l, j) => {
        if (nomeDe(l) !== null) ultima = j;
      });
      linhas.splice(ultima + 1, 0, nova);
    }
  }
  const tags: TagPersonalizada[] = [];
  for (const l of linhas) {
    const t = l.startsWith("#") ? tagDaLinha(l) : null;
    if (t) tags.push(t);
  }
  return { texto: linhas.join("\n"), tags };
}

/** O texto das Observacoes depois das operacoes (ver `aplicarOperacoes`). */
export function montarObservacoes(operacoes: OperacaoTag[], atual: string): string {
  return aplicarOperacoes(operacoes, atual).texto;
}

/** Grava as operacoes nas observacoes da unidade (1 GET + 1 POST, sobre o texto lido na hora) e pede nova entrega dos dados. */
export async function gravarPersonalizados(win: Window, operacoes: OperacaoTag[], fetchFn?: typeof fetch): Promise<ResultadoGravacao> {
  let tags: TagPersonalizada[] = [];
  try {
    const sei = seiDa(win, fetchFn);
    const arv = await sei.arvore();
    await alterarProcesso(
      sei,
      arv.protocolo,
      {
        observacoesDe: (a) => {
          const r = aplicarOperacoes(operacoes, a);
          tags = r.tags;
          return r.texto;
        },
      },
      { aplicar: true },
    );
  } catch (e) {
    return { ok: false, mensagem: e instanceof Error ? e.message : String(e) };
  }
  try {
    pedirDados(win);
  } catch {
    /* gravou; so a recarga dos dados falhou, e nao e erro de gravacao */
  }
  return { ok: true, tags };
}

// ---- Unidades do '@' (autocompletar da tela Enviar Processo) ----

/** O link do autocompletar, por janela: 1 GET na primeira vez (uma busca em andamento e reaproveitada), depois so o POST de cada consulta. */
const linksDoAutocompletar = new WeakMap<object, Promise<Descoberta>>();

/**
 * `link`: achou. `sem-link`: a tela de envio respondeu sem o autocompletar (fica guardado: tentar de novo so repetiria o
 * GET). `tentar-de-novo`: sem arvore de origem (nenhuma requisicao feita) ou o GET falhou (a proxima consulta tenta).
 */
type Descoberta = { link: string } | "sem-link" | "tentar-de-novo";

async function descobrirLink(win: Window, sei: SeiDaOrigem): Promise<Descoberta> {
  const doc = arvoreDaOrigem(win);
  if (!doc) return "tentar-de-novo";
  try {
    const envio = acaoNaArvore(lerArvore(paginaDe(doc)), "procedimento_enviar");
    if (!envio) return "tentar-de-novo";
    const tela = await sei.http.obter(envio);
    const achado = linkAutocompletarEnvio(tela.html);
    return achado ? { link: decodificarEntidades(achado) } : "sem-link";
  } catch {
    return "tentar-de-novo";
  }
}

async function linkDoAutocompletar(win: Window, fetchFn?: typeof fetch): Promise<{ sei: SeiDaOrigem; link: string } | null> {
  const sei = seiDa(win, fetchFn);
  let busca = linksDoAutocompletar.get(win);
  if (!busca) {
    busca = descobrirLink(win, sei);
    linksDoAutocompletar.set(win, busca);
  }
  const achado = await busca;
  if (achado === "tentar-de-novo") linksDoAutocompletar.delete(win);
  if (typeof achado === "string") return null;
  return { sei, link: achado.link };
}

/** Descobre o link do autocompletar antes da primeira consulta (1 GET), para o `@` responder logo. */
export async function aquecerUnidadesEnvio(win: Window, fetchFn?: typeof fetch): Promise<void> {
  await linkDoAutocompletar(win, fetchFn);
}

/** As unidades que casam com a consulta (1 POST). Sem origem, sem link de envio ou com erro: `[]`. */
export async function pesquisarUnidadesEnvio(
  win: Window,
  consulta: string,
  fetchFn?: typeof fetch,
): Promise<Array<{ id: string; descricao: string }>> {
  const alvo = await linkDoAutocompletar(win, fetchFn);
  if (!alvo) return [];
  try {
    const itens = await alvo.sei.ajax(alvo.link, [
      ["palavras_pesquisa", consulta],
      ["id_orgao", ""],
      ["unidade_atual", "0"],
    ]);
    return itens.map((i) => ({ id: i.id, descricao: i.texto }));
  } catch {
    return [];
  }
}

// ---- "Carregar todos": as pastas fechadas da arvore de origem ----

// Mesmos literais do `processo/` (`processo/src/modelo/constantes.ts`: EVENTO_CAPA_CONTAR e ATRIBUTO_CONTAGEM); o editor
// nao importa do `processo/`. O texto do atributo vem de `textoDaContagem` (`processo/src/capa/ponte.ts`).
const EVENTO_CONTAR = "spro-processo-capa-contar";
const ATRIBUTO_CONTAGEM = "data-spro-capa-contagem";

export type ResultadoCarga = "pronto" | "parou" | "erro" | "sem-arvore";

/**
 * Pede ao `processo/` (ja ligado no quadro da arvore) que abra as pastas fechadas pelo clique do proprio SEI: nenhuma
 * requisicao e da extensao. Acompanha o atributo `contando:a/b`, `parou:n`, `erro:msg` ou `pronto` do `<html>` da arvore.
 * O prazo vale para o silencio: cada progresso o renova. No fim, em qualquer resultado, pede nova entrega dos dados.
 */
export function carregarTodasAsPastas(
  win: Window,
  aoProgresso?: (feito: number, total: number) => void,
  prazoMs = 120000,
): Promise<ResultadoCarga> {
  const doc = arvoreDaOrigem(win);
  const raiz = doc?.documentElement;
  const visao = doc?.defaultView as unknown as { Event?: typeof Event; MutationObserver?: typeof MutationObserver } | null | undefined;
  if (!doc || !raiz) return Promise.resolve("sem-arvore");
  const Ev = visao?.Event;
  const Observador = visao?.MutationObserver;
  if (!Ev) return Promise.resolve("erro");

  return new Promise<ResultadoCarga>((resolver) => {
    let observador: MutationObserver | null = null;
    let relogio: ReturnType<typeof setTimeout> | null = null;
    let fim = false;
    const terminar = (r: ResultadoCarga): void => {
      if (fim) return;
      fim = true;
      observador?.disconnect();
      if (relogio) clearTimeout(relogio);
      try {
        pedirDados(win);
      } catch {
        /* so a recarga dos dados falhou; o resultado da carga continua valendo */
      }
      resolver(r);
    };
    const armar = (): void => {
      if (relogio) clearTimeout(relogio);
      relogio = setTimeout(() => terminar("erro"), prazoMs);
    };
    const ler = (): void => {
      if (fim) return;
      const v = raiz.getAttribute(ATRIBUTO_CONTAGEM);
      if (v === null) return;
      if (v === "pronto") terminar("pronto");
      else if (v.startsWith("parou:")) terminar("parou");
      else if (v.startsWith("erro:")) terminar("erro");
      else if (v.startsWith("contando:")) {
        const [feito = 0, total = 0] = v
          .slice("contando:".length)
          .split("/")
          .map((n) => Number.parseInt(n, 10) || 0);
        aoProgresso?.(feito, total);
        armar();
      }
    };

    // o valor de uma rodada anterior ("pronto", "parou:n", "erro:...") nao conta: sai antes de ligar o observador e de disparar.
    // Com uma contagem em andamento ("contando:...") nada e mexido (a capa leria "parada"); o processo/ nao escreve no
    // disparo e o observador pega a proxima escrita da fila.
    const emAndamento = (raiz.getAttribute(ATRIBUTO_CONTAGEM) ?? "").startsWith("contando:");
    if (!emAndamento) raiz.removeAttribute(ATRIBUTO_CONTAGEM);
    try {
      if (Observador) {
        observador = new Observador(ler);
        observador.observe(raiz, { attributes: true, attributeFilter: [ATRIBUTO_CONTAGEM] });
      }
    } catch {
      terminar(arvoreDaOrigem(win) ? "erro" : "sem-arvore");
      return;
    }
    armar();
    try {
      doc.dispatchEvent(new Ev(EVENTO_CONTAR));
    } catch {
      terminar(arvoreDaOrigem(win) ? "erro" : "sem-arvore"); // a arvore pode ter sido descartada no meio
      return;
    }
    if (!emAndamento) ler(); // o processo/ pode ter marcado "pronto" durante o disparo (nada a carregar)
  });
}
