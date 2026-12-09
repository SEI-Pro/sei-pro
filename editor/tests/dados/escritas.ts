import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { definirAnalisador } from "@nucleo/sessao/dom";
import { DOMParser as DOMParserLinkedom, parseHTML } from "linkedom";
import {
  aplicarOperacoes,
  aquecerUnidadesEnvio,
  carregarTodasAsPastas,
  gravarPersonalizados,
  montarObservacoes,
  type OperacaoTag,
  pesquisarUnidadesEnvio,
} from "../../src/dados/escritas";
import { CAMPO_MENSAGEM } from "../../src/dados/mensagens";
import { checar, igual, secao } from "../util";

const AQUI = dirname(fileURLToPath(import.meta.url));
const FIXTURES = join(AQUI, "..", "..", "..", "sei-nucleo", "tests", "fixtures", "sei41");
export const bruto = (n: string): string => readFileSync(join(FIXTURES, n), "latin1");
const semUrl = (h: string): string => h.replace(/^<!-- url: .*? -->\n/, "");
const RAIZ = "https://treinamento.sei.sp.gov.br/sei/";

function resp(url: string, html: string): Response {
  const bytes = new Uint8Array([...html].map((c) => c.charCodeAt(0) & 0xff));
  return { url: new URL(url, RAIZ).href, status: 200, arrayBuffer: async () => bytes.buffer } as unknown as Response;
}

interface Registro {
  gets: string[];
  posts: Array<{ url: string; corpo: string }>;
}

/** fetch falso: a tela de alterar e a de enviar (GET) e as respostas dos POSTs. */
export function fetchFalso(o: { enviarFalhaNas?: number; envioSemAutocompletar?: boolean } = {}): {
  fetch: typeof fetch;
  reg: Registro;
} {
  const reg: Registro = { gets: [], posts: [] };
  let falhas = o.enviarFalhaNas ?? 0;
  const f = (async (u: string, init?: RequestInit) => {
    if (init?.method !== "POST") {
      reg.gets.push(u);
      if (/acao=procedimento_enviar&/.test(u) && falhas > 0) {
        falhas -= 1;
        throw new Error("rede");
      }
      if (/acao=procedimento_alterar&/.test(u)) return resp(u, semUrl(bruto("p_procedimento_alterar.html")));
      if (/acao=procedimento_enviar&/.test(u))
        return resp(
          u,
          o.envioSemAutocompletar ? "<html><body>sem autocompletar</body></html>" : semUrl(bruto("p_procedimento_enviar.html")),
        );
      return resp(u, "<html><body>?</body></html>");
    }
    reg.posts.push({ url: u, corpo: String(init.body ?? "") });
    if (/controlador_ajax/.test(u))
      return resp(
        u,
        '<?xml version="1.0"?><itens><item id="10" descricao="SFIS - Superintendencia"/><item id="11" descricao="GAB - Gabinete"/></itens>',
      );
    return resp("controlador.php?acao=arvore_visualizar&acao_origem=gravou", "<html><body>ok</body></html>");
  }) as unknown as typeof fetch;
  return { fetch: f, reg };
}

/** Janela do editor com a arvore de origem (a real do SP, por fixture) ou sem ela. */
function janela(opts: { arvore?: string | null }): { win: Window; mensagens: unknown[] } {
  const mensagens: unknown[] = [];
  const editor = parseHTML("<html><body></body></html>").document;
  const arv = opts.arvore ? (parseHTML(semUrl(opts.arvore)).document as unknown as Document) : null;
  const topo = parseHTML('<html><body><iframe id="ifrArvore"></iframe></body></html>').document;
  Object.defineProperty(topo.getElementById("ifrArvore"), "contentDocument", { get: () => arv });
  const win = {
    document: editor,
    opener: arv ? { top: { document: topo } } : null,
    location: { href: `${RAIZ}controlador.php?acao=editor_montar`, origin: "https://treinamento.sei.sp.gov.br" },
    postMessage: (m: unknown) => mensagens.push(m),
  };
  return { win: win as unknown as Window, mensagens };
}

/** Poe a arvore de origem (e o endereco do SEI) numa janela falsa ja existente. */
export function origemNaJanela(win: Window, arvore: string): void {
  const arv = parseHTML(semUrl(arvore)).document as unknown as Document;
  const topo = parseHTML('<html><body><iframe id="ifrArvore"></iframe></body></html>').document;
  Object.defineProperty(topo.getElementById("ifrArvore"), "contentDocument", { get: () => arv });
  const w = win as unknown as Record<string, unknown>;
  w.opener = { top: { document: topo } };
  w.location = { href: `${RAIZ}controlador.php?acao=editor_montar`, origin: "https://treinamento.sei.sp.gov.br" };
}

/**
 * Arvore de origem falsa para o "Carregar todos": o ouvinte do evento do `processo/` grava o `roteiro` no atributo do
 * `<html>` (um passo por tick, ou tudo na hora com `sincrono`) e o observador avisa a cada gravacao.
 */
export function arvoreDeContagem(
  roteiro: string[],
  o: { sincrono?: boolean; inicial?: string } = {},
): { doc: Document; eventos: string[]; atributos: Map<string, string>; removidos: string[] } {
  const atributos = new Map<string, string>();
  if (o.inicial !== undefined) atributos.set("data-spro-capa-contagem", o.inicial);
  const avisos = new Set<() => void>();
  const eventos: string[] = [];
  const removidos: string[] = [];
  const html = {
    getAttribute: (k: string) => atributos.get(k) ?? null,
    setAttribute: (k: string, v: string) => {
      atributos.set(k, v);
      for (const a of [...avisos]) a();
    },
    removeAttribute: (k: string) => {
      removidos.push(k);
      atributos.delete(k);
    },
  };
  class Evento {
    constructor(public type: string) {}
  }
  class Observador {
    constructor(private cb: () => void) {}
    observe(): void {
      avisos.add(this.cb);
    }
    disconnect(): void {
      avisos.delete(this.cb);
    }
  }
  const ouvintes = new Map<string, Array<() => void>>();
  const doc = {
    documentElement: html,
    defaultView: { Event: Evento, MutationObserver: Observador },
    addEventListener: (t: string, f: () => void) => ouvintes.set(t, [...(ouvintes.get(t) ?? []), f]),
    dispatchEvent: (e: Evento) => {
      eventos.push(e.type);
      for (const f of ouvintes.get(e.type) ?? []) f();
      return true;
    },
  };
  doc.addEventListener("spro-processo-capa-contar", () => {
    roteiro.forEach((passo, i) => {
      if (o.sincrono) html.setAttribute("data-spro-capa-contagem", passo);
      else setTimeout(() => html.setAttribute("data-spro-capa-contagem", passo), 5 * (i + 1));
    });
  });
  return { doc: doc as unknown as Document, eventos, atributos, removidos };
}

/** Janela do editor cuja origem tem a arvore dada (qualquer objeto com `contentDocument`). */
export function janelaComArvore(arvore: Document | null): { win: Window; mensagens: unknown[] } {
  const mensagens: unknown[] = [];
  const topo = parseHTML('<html><body><iframe id="ifrArvore"></iframe></body></html>').document;
  Object.defineProperty(topo.getElementById("ifrArvore"), "contentDocument", { get: () => arvore });
  const win = {
    document: parseHTML("<html><body></body></html>").document,
    opener: arvore ? { top: { document: topo } } : null,
    location: { href: `${RAIZ}controlador.php?acao=editor_montar`, origin: "https://treinamento.sei.sp.gov.br" },
    postMessage: (m: unknown) => mensagens.push(m),
  };
  return { win: win as unknown as Window, mensagens };
}

export async function verificarEscritas(): Promise<void> {
  definirAnalisador((html) => new DOMParserLinkedom().parseFromString(html, "text/html") as unknown as Document);
  try {
    secao("escritas do editor: montarObservacoes");
    const def = (name: string, value: string): OperacaoTag => ({ tipo: "definir", name, value });
    const rem = (name: string): OperacaoTag => ({ tipo: "remover", name });
    igual(
      "definir chave nova entra depois da ultima tag, antes do texto",
      montarObservacoes([def("prazo", "10"), def("fase", "2")], "#velho: 1\nTexto A\nTexto B"),
      "#velho: 1\n#prazo: 10\n#fase: 2\nTexto A\nTexto B",
    );
    igual("sem tags na unidade, a nova abre o texto", montarObservacoes([def("a", "1")], "Texto"), "#a: 1\nTexto");
    igual("atual vazio: so a tag, sem linha em branco", montarObservacoes([def("a", "1")], ""), "#a: 1");
    igual(
      "definir de chave que existe troca no lugar e mantem a ordem",
      montarObservacoes([def("b", "9")], "#a: 1\n#b: 2\n#c: 3\nTxt"),
      "#a: 1\n#b: 9\n#c: 3\nTxt",
    );
    igual(
      "linhas # sem ':' sao texto do usuario e sobrevivem",
      montarObservacoes([def("a", "1")], "#livre\n#velho: 1\n#123 verificar"),
      "#livre\n#velho: 1\n#a: 1\n#123 verificar",
    );
    igual(
      "remover so tira a chave pedida e preserva tags que o dialogo nao conhecia",
      montarObservacoes([rem("y")], "#x: 1\n#y: 2\n#livre\nTxt"),
      "#x: 1\n#livre\nTxt",
    );
    igual("remover a unica tag", montarObservacoes([rem("a")], "#a: 1"), "");
    igual("remover chave que nao existe nao muda nada", montarObservacoes([rem("z")], "#a: 1\nTxt"), "#a: 1\nTxt");
    igual(
      "troca de nome (remover + definir) na mesma operacao",
      montarObservacoes([rem("a"), def("b", "1")], "#a: 1\n#c: 3\nTxt"),
      "#c: 3\n#b: 1\nTxt",
    );
    igual("aplicarOperacoes devolve as tags que ficaram", aplicarOperacoes([def("b", "2")], "#a: 1\nTxt").tags, [
      { name: "a", value: "1" },
      { name: "b", value: "2" },
    ]);

    secao("escritas do editor: gravarPersonalizados");
    {
      const { win, mensagens } = janela({ arvore: null });
      const { fetch, reg } = fetchFalso();
      const r = await gravarPersonalizados(win, [def("a", "1")], fetch);
      igual("sem origem: mensagem do brief", r, { ok: false, mensagem: "Para gravar, abra o editor a partir do processo." });
      checar("sem origem: nenhuma requisicao e nenhum pedido de dados", reg.gets.length + reg.posts.length === 0 && mensagens.length === 0);
    }
    {
      const { win, mensagens } = janela({ arvore: bruto("arvore_completa.html") });
      const { fetch, reg } = fetchFalso();
      const r = await gravarPersonalizados(win, [def("prazo", "10")], fetch);
      igual("com origem: ok, com as tags que ficaram", r, { ok: true, tags: [{ name: "prazo", value: "10" }] });
      checar("com origem: 1 GET + 1 POST", reg.gets.length === 1 && reg.posts.length === 1, reg);
      checar(
        "o POST leva as observacoes montadas",
        new URLSearchParams(reg.posts[0]?.corpo ?? "").get("txaObservacoes")?.startsWith("#prazo: 10") === true,
        reg.posts[0]?.corpo,
      );
      checar(
        "pede nova entrega dos dados",
        mensagens.some((m) => (m as Record<string, unknown>)[CAMPO_MENSAGEM] === "pedir"),
        mensagens,
      );
    }
    {
      const { win } = janela({ arvore: bruto("arvore_completa.html") });
      const { fetch, reg } = fetchFalso();
      const r = await gravarPersonalizados(win, [rem("velho"), def("novo", "1")], fetch);
      checar("editar com troca de nome faz um POST so (e um GET)", r.ok && reg.posts.length === 1 && reg.gets.length === 1, reg);
    }

    secao("escritas do editor: carregarTodasAsPastas");
    const pediu = (ms: unknown[]): boolean => ms.some((m) => (m as Record<string, unknown>)[CAMPO_MENSAGEM] === "pedir");
    {
      const a = arvoreDeContagem(["contando:1/2", "contando:2/2", "pronto"]);
      const { win, mensagens } = janelaComArvore(a.doc);
      const progresso: Array<[number, number]> = [];
      const r = await carregarTodasAsPastas(win, (f, t) => progresso.push([f, t]));
      igual("carregar todos: pronto", r, "pronto");
      igual("carregar todos: progresso (1,2) e (2,2)", progresso, [
        [1, 2],
        [2, 2],
      ]);
      igual("carregar todos: 1 evento, o do processo/", a.eventos, ["spro-processo-capa-contar"]);
      checar("carregar todos: pede nova entrega dos dados", pediu(mensagens), mensagens);
    }
    {
      const a = arvoreDeContagem(["pronto"], { sincrono: true });
      const { win, mensagens } = janelaComArvore(a.doc);
      igual("carregar todos: pronto sincrono (nada a carregar) nao se perde", await carregarTodasAsPastas(win), "pronto");
      checar("... e pede os dados", pediu(mensagens));
    }
    {
      const a = arvoreDeContagem(["contando:1/2"], { inicial: "pronto" });
      const { win } = janelaComArvore(a.doc);
      igual(
        "carregar todos: valor antigo 'pronto' e ignorado (sem resposta, erro)",
        await carregarTodasAsPastas(win, undefined, 40),
        "erro",
      );
    }
    {
      const a = arvoreDeContagem(["contando:2/3", "pronto"], { inicial: "contando:1/3" });
      const { win } = janelaComArvore(a.doc);
      const progresso: Array<[number, number]> = [];
      const r = await carregarTodasAsPastas(win, (f, t) => progresso.push([f, t]));
      igual("carregar todos: contagem em andamento, resultado pronto", r, "pronto");
      igual("... o atributo nao foi removido", a.removidos, []);
      igual("... e o progresso e so o da proxima escrita", progresso, [[2, 3]]);
    }
    {
      const a = arvoreDeContagem(["contando:1/3", "parou:2"], { inicial: "pronto" });
      const { win } = janelaComArvore(a.doc);
      igual("carregar todos: parou", await carregarTodasAsPastas(win), "parou");
    }
    {
      const a = arvoreDeContagem(["erro:2 pastas nao carregaram."]);
      const { win, mensagens } = janelaComArvore(a.doc);
      igual("carregar todos: erro do processo/", await carregarTodasAsPastas(win), "erro");
      checar("... e mesmo assim pede os dados", pediu(mensagens));
    }
    {
      const { win, mensagens } = janelaComArvore(null);
      igual("carregar todos: sem arvore", await carregarTodasAsPastas(win), "sem-arvore");
      checar("... sem evento e sem pedido de dados", mensagens.length === 0);
    }
    {
      const a = arvoreDeContagem([]);
      const { win, mensagens } = janelaComArvore(a.doc);
      const r = await carregarTodasAsPastas(win, undefined, 50);
      igual("carregar todos: ninguem responde, erro no prazo", r, "erro");
      checar("... e pede os dados", pediu(mensagens));
    }

    {
      const a = arvoreDeContagem([]);
      (a.doc as unknown as { dispatchEvent: () => never }).dispatchEvent = () => {
        throw new Error("arvore descartada");
      };
      const { win, mensagens } = janelaComArvore(a.doc);
      igual("carregar todos: dispatch que lanca resolve 'erro' (sem rejeitar)", await carregarTodasAsPastas(win, undefined, 5000), "erro");
      checar("... e pede os dados", pediu(mensagens));
    }

    secao("escritas do editor: unidades do @");
    {
      const { win } = janela({ arvore: bruto("arvore_completa.html") });
      const { fetch, reg } = fetchFalso();
      const a = await pesquisarUnidadesEnvio(win, "sfis", fetch);
      igual("itens do XML viram {id, descricao}", a, [
        { id: "10", descricao: "SFIS - Superintendencia" },
        { id: "11", descricao: "GAB - Gabinete" },
      ]);
      checar(
        "1a consulta: 1 GET de procedimento_enviar e 1 POST",
        reg.gets.length === 1 && /acao=procedimento_enviar&/.test(reg.gets[0] ?? "") && reg.posts.length === 1,
        reg,
      );
      checar("o POST leva palavras_pesquisa", /palavras_pesquisa=sfis/.test(reg.posts[0]?.corpo ?? ""), reg.posts[0]?.corpo);
      await pesquisarUnidadesEnvio(win, "gab", fetch);
      checar("2a consulta: so mais 1 POST", reg.gets.length === 1 && reg.posts.length === 2, reg);
    }
    {
      const { win } = janela({ arvore: bruto("arvore_completa.html") });
      const { fetch, reg } = fetchFalso();
      await aquecerUnidadesEnvio(win, fetch);
      checar("aquecer: so o GET", reg.gets.length === 1 && reg.posts.length === 0, reg);
      await pesquisarUnidadesEnvio(win, "sf", fetch);
      checar("depois do aquecimento, a consulta e so o POST", reg.gets.length === 1 && reg.posts.length === 1, reg);
    }
    {
      const { win } = janela({ arvore: bruto("arvore_completa.html") });
      const { fetch, reg } = fetchFalso({ enviarFalhaNas: 1 });
      igual("GET que falha: [] na 1a consulta", await pesquisarUnidadesEnvio(win, "sf", fetch), []);
      const b = await pesquisarUnidadesEnvio(win, "sf", fetch);
      checar("a 2a consulta tenta de novo e acha", b.length === 2 && reg.gets.length === 2 && reg.posts.length === 1, { b, reg });
    }
    {
      const { win } = janela({ arvore: bruto("arvore_completa.html") });
      const { fetch, reg } = fetchFalso({ envioSemAutocompletar: true });
      igual("tela de envio sem autocompletar: []", await pesquisarUnidadesEnvio(win, "sf", fetch), []);
      igual("tela de envio sem autocompletar: [] de novo", await pesquisarUnidadesEnvio(win, "sg", fetch), []);
      checar("tela de envio sem autocompletar: o GET nao se repete a cada consulta", reg.gets.length === 1 && reg.posts.length === 0, reg);
    }
    {
      const { win } = janela({ arvore: null });
      const { fetch, reg } = fetchFalso();
      igual("sem origem: []", await pesquisarUnidadesEnvio(win, "sf", fetch), []);
      checar("sem origem: 0 requisicoes", reg.gets.length + reg.posts.length === 0);
      const sem = janela({ arvore: bruto("arvore_completa.html").replace(/procedimento_enviar/g, "procedimento_xx") });
      const f2 = fetchFalso();
      igual("sem link de envio na arvore: []", await pesquisarUnidadesEnvio(sem.win, "sf", f2.fetch), []);
      checar("sem link de envio: 0 requisicoes", f2.reg.gets.length + f2.reg.posts.length === 0);
    }
  } finally {
    definirAnalisador(null);
  }
}
