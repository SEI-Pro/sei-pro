/**
 * Modo módulo (`SEIPRO_MODULO` definido): o painel e o Estúdio de Fluxo usam só
 * o serviço de IA do órgão e escondem o que é da extensão — provedor, endereço,
 * chave, crédito, câmbio, MCP, skills por endereço e rotinas.
 *
 * O painel é montado DE VERDADE (a classe do `painel/main.ts`, com o DOM do
 * linkedom e um `chrome` falso), nos dois modos: no módulo para ver o que some,
 * na extensão para ver que nada mudou.
 */

import { DOMParser } from "linkedom";
import { aplicarModoModulo, CHAVE_CONFIG, configPadrao } from "../src/painel/config";
import { fontesDoNavegador } from "../src/arquivo/retrato";
import type { Config } from "../src/painel/main";
import { cotacaoDolar } from "../src/painel/cambio";
import { baixarColecao, baixarSkillSeMudou, sincronizarSkills, type SkillUsuario } from "../src/painel/skills";
import { LINHA_DO_ORGAO, MSG_SEM_IA_NO_ORGAO } from "../src/painel/modulo";
import { iaDisponivel, opcoesDoProvedor } from "../src/estudio/campos";
import { MODELO_PADRAO, type ModeloDisponivel } from "../src/motor/provedor";
import { MSG_SESSAO_EXPIRADA } from "../src/motor/orgao";
import { checar, lanca, secao } from "./util";

const g = globalThis as unknown as Record<string, unknown>;

const MODELOS_DO_ORGAO = [
  { id: "m-a", name: "Modelo A", imagem: true, padrao: true },
  { id: "m-b", name: "Modelo B", imagem: false, auxiliar: true },
  { id: "m-c", name: "Modelo C" },
];
const LISTA: ModeloDisponivel[] = [
  { id: "m-a", nome: "Modelo A", contexto: 0, precoEntrada: 0, precoSaida: 0, imagem: true, padrao: true },
  { id: "m-b", nome: "Modelo B", contexto: 0, precoEntrada: 0, precoSaida: 0, imagem: false, auxiliar: true },
  { id: "m-c", nome: "Modelo C", contexto: 0, precoEntrada: 0, precoSaida: 0, imagem: null },
];

/** Troca globais por um momento e devolve como desfazer. */
function trocar(novos: Record<string, unknown>): () => void {
  const antes = Object.keys(novos).map((k) => [k, Object.prototype.hasOwnProperty.call(g, k), g[k]] as const);
  for (const [k, v] of Object.entries(novos)) g[k] = v;
  return () => {
    for (const [k, tinha, v] of antes) {
      if (tinha) g[k] = v;
      else delete g[k];
    }
  };
}

const NO_MODULO = { SEIPRO_MODULO: { base: "/sei/modulos/seipro/" }, location: { origin: "http://host" } };

async function noModulo<T>(fn: () => Promise<T> | T): Promise<T> {
  const desfazer = trocar(NO_MODULO);
  try {
    return await fn();
  } finally {
    desfazer();
  }
}

interface Resp {
  status?: number;
  corpo?: string;
  tipo?: string;
  redirecionada?: boolean;
}

/** `fetch` falso: anota cada chamada e responde pela rota. */
function fetchFalso(rota: (url: string) => Resp) {
  const chamadas: Array<{ url: string; corpo: Record<string, unknown> }> = [];
  const f = (async (url: string, init: RequestInit = {}) => {
    chamadas.push({ url: String(url), corpo: init.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : {} });
    const r = rota(String(url));
    const status = r.status ?? 200;
    const corpo = r.corpo ?? "{}";
    return {
      ok: status < 400,
      status,
      redirected: r.redirecionada ?? false,
      headers: { get: (k: string) => (k.toLowerCase() === "content-type" ? (r.tipo ?? "application/json") : null) },
      text: async () => corpo,
      json: async () => JSON.parse(corpo) as unknown,
      body: new ReadableStream<Uint8Array>({
        start(c) {
          c.enqueue(new TextEncoder().encode(corpo));
          c.close();
        },
      }),
    } as unknown as Response;
  }) as unknown as typeof fetch;
  return { chamadas, f };
}

// ---------------------------------------------------------------- config

export async function verificarAplicarModoModulo(): Promise<void> {
  secao("modo modulo: aplicarModoModulo");
  const extensao: Config = { ...configPadrao(), servico: "openai", url: "https://x/v1", chave: "sk-1", modelo: "gpt-5", modeloAuxiliar: "gpt-5-mini" };
  checar("fora do modulo, devolve o mesmo objeto", aplicarModoModulo(extensao) === extensao);
  checar("fora do modulo, mesmo com a lista do órgão, nada muda", aplicarModoModulo(extensao, LISTA) === extensao);
  checar("fora do modulo, conteúdo igual", JSON.stringify(aplicarModoModulo(extensao)) === JSON.stringify(extensao));

  await noModulo(() => {
    const c = aplicarModoModulo(extensao);
    checar("no modulo, serviço vira orgao", c.servico === "orgao");
    checar("no modulo, endereço e chave somem", c.url === "" && c.chave === "", c);
    checar("no modulo, sem a lista, o modelo fica (a lista ainda não chegou)", c.modelo === "gpt-5");
    checar("no modulo, o resto da config fica", c.instrucoes === extensao.instrucoes && c.limites === extensao.limites && c.dias === extensao.dias);
    checar("no modulo, não altera o objeto recebido", extensao.chave === "sk-1" && extensao.servico === "openai");

    const fora = aplicarModoModulo(extensao, LISTA);
    checar("modelo fora da lista vira o padrão do órgão", fora.modelo === "m-a", fora.modelo);
    checar("auxiliar fora da lista vira o auxiliar do órgão", fora.modeloAuxiliar === "m-b", fora.modeloAuxiliar);

    const dentro = aplicarModoModulo({ ...extensao, modelo: "m-c", modeloAuxiliar: "" }, LISTA);
    checar("modelo da lista fica", dentro.modelo === "m-c");
    checar("auxiliar vazio (o mesmo da conversa) fica", dentro.modeloAuxiliar === "");

    const novo = aplicarModoModulo(configPadrao(), LISTA);
    checar("config de fábrica: modelo padrão do órgão", novo.modelo === "m-a" && configPadrao().modelo === MODELO_PADRAO);
    checar("config de fábrica: auxiliar do órgão", novo.modeloAuxiliar === "m-b");

    const semPadrao = aplicarModoModulo(extensao, [LISTA[2]]);
    checar("sem padrão marcado, o primeiro da lista", semPadrao.modelo === "m-c" && semPadrao.modeloAuxiliar === "");
  });
}

/** O backup em arquivo lê e grava a config pelo storage: no módulo, também sem chave. */
export async function verificarArquivoNoModulo(): Promise<void> {
  secao("modo modulo: backup em arquivo nunca grava chave");
  const dados: Record<string, unknown> = { [CHAVE_CONFIG]: { ...configPadrao(), chave: "sk-guardada" } };
  const desfazer = trocar({
    ...NO_MODULO,
    chrome: {
      storage: {
        local: {
          get: async (k: string | string[]) => Object.fromEntries((Array.isArray(k) ? k : [k]).filter((c) => c in dados).map((c) => [c, structuredClone(dados[c])])),
          set: async (itens: Record<string, unknown>) => void Object.assign(dados, structuredClone(itens)),
        },
      },
    },
  });
  try {
    const f = fontesDoNavegador({ todas: async () => [], gravarVarias: async () => undefined });
    const local = await f.lerRetrato();
    checar("ler: config do órgão, sem chave", local.config.servico === "orgao" && local.config.chave === "", local.config);
    await f.aplicar(local, { ...local, config: { ...local.config, servico: "openrouter", chave: "sk-do-arquivo", url: "https://z/v1", instrucoes: "nova" } });
    const gravada = dados[CHAVE_CONFIG] as Record<string, unknown>;
    checar("aplicar: grava sem chave nem endereço", gravada.chave === "" && gravada.url === "" && gravada.servico === "orgao", gravada);
    checar("aplicar: o resto do arquivo vale", gravada.instrucoes === "nova");
  } finally {
    desfazer();
  }
}

// ---------------------------------------------------------------- chamadas externas desligadas

export async function verificarSemChamadasExternasNoModulo(): Promise<void> {
  secao("modo modulo: sem câmbio e sem skills por endereço");
  const espiao = fetchFalso(() => ({ corpo: "{}" }));
  const cotacao = await noModulo(() => cotacaoDolar(espiao.f));
  checar("câmbio: nenhuma consulta no modulo", cotacao === null && espiao.chamadas.length === 0, espiao.chamadas);

  const espiao2 = fetchFalso(() => ({ corpo: "{}" }));
  const skill: SkillUsuario = { id: "s1", nome: "Despacho", slug: "despacho", descricao: "", texto: "antigo", url: "https://github.com/a/b/blob/main/x.md", sincronizar: true, atualizadaEm: 1 };
  const r = await noModulo(() => sincronizarSkills([skill], { forcar: true, buscar: espiao2.f }));
  checar("skills: sincronizar não busca nada no modulo", espiao2.chamadas.length === 0 && r.mudaram.length === 0 && r.lista[0] === skill, espiao2.chamadas);
  const e1 = await noModulo(() => lanca(() => baixarSkillSeMudou(skill.url!, undefined, espiao2.f)));
  checar("skills: baixar arquivo recusa no modulo, sem buscar", Boolean(e1) && espiao2.chamadas.length === 0);
  const e2 = await noModulo(() => lanca(() => baixarColecao("https://github.com/a/b/tree/main/pasta", espiao2.f)));
  checar("skills: baixar coleção recusa no modulo, sem buscar", Boolean(e2) && espiao2.chamadas.length === 0);

  // Fora do módulo, tudo como antes: a sincronização busca.
  const fora = fetchFalso(() => ({ corpo: "novo", tipo: "text/plain" }));
  const r2 = await sincronizarSkills([skill], { forcar: true, buscar: fora.f });
  checar("extensão: sincronizar continua buscando", fora.chamadas.length === 1 && r2.lista[0].texto === "novo");
}

// ---------------------------------------------------------------- Estúdio

export async function verificarEstudioNoModulo(): Promise<void> {
  secao("modo modulo: Estúdio de Fluxo");
  const cfg = { servico: "openrouter" as const, url: "", chave: "sk-or", modelo: "x/y", modeloAuxiliar: "", ajustes: { temperatura: 0.2 }, cache: true };
  let listou = 0;
  const modelos = async () => {
    listou++;
    return LISTA;
  };
  const ext = await opcoesDoProvedor(cfg, { modulo: false, modelos });
  checar("extensão: provedor com a config de hoje", ext.servico === "openrouter" && ext.chave === "sk-or" && ext.modelo === "x/y" && ext.cache === true && ext.ajustes?.temperatura === 0.2);
  checar("extensão: não lista modelos do órgão", listou === 0);
  checar("extensão: modelo auxiliar quando há", (await opcoesDoProvedor({ ...cfg, modeloAuxiliar: "a/b" }, { modulo: false, modelos })).modelo === "a/b");

  const mod = await opcoesDoProvedor(cfg, { modulo: true, modelos });
  checar("modulo: provedor com servico orgao", mod.servico === "orgao", mod);
  checar("modulo: sem chave e sem endereço", mod.chave === "" && (mod.url ?? "") === "");
  checar("modulo: modelo da lista do órgão (o auxiliar, trabalho mecânico)", mod.modelo === "m-b", mod.modelo);

  checar("extensão: sem chave, sem IA", !iaDisponivel({ chave: "" }, false));
  checar("extensão: com chave, com IA", iaDisponivel({ chave: "k" }, false));
  checar("modulo: sem chave, com IA (a do órgão)", iaDisponivel({ chave: "" }, true));
}

// ---------------------------------------------------------------- painel montado

interface Painel {
  app: Record<string, any>;
  doc: Document;
  local: Map<string, unknown>;
  fetch: ReturnType<typeof fetchFalso>;
  alarmes: string[];
  conexoes: string[];
  ouvintes: Array<(mud: Record<string, { newValue?: unknown }>, area: string) => void>;
  desfazer: () => void;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
let ClasseApp: (new () => Record<string, any>) | null = null;

const tique = async (n = 30) => {
  for (let i = 0; i < n; i++) await new Promise((r) => setImmediate(r));
};

function area(m: Map<string, unknown>) {
  return {
    get: async (k?: string | string[] | Record<string, unknown> | null) => {
      if (k == null) return Object.fromEntries(m);
      const chaves = typeof k === "string" ? [k] : Array.isArray(k) ? k : Object.keys(k);
      const r: Record<string, unknown> = {};
      for (const c of chaves) if (m.has(c)) r[c] = structuredClone(m.get(c));
      return r;
    },
    set: async (o: Record<string, unknown>) => {
      for (const [k, v] of Object.entries(o)) m.set(k, structuredClone(v));
    },
    remove: async (k: string | string[]) => {
      for (const c of Array.isArray(k) ? k : [k]) m.delete(c);
    },
    getBytesInUse: async () => 0,
  };
}

async function montarPainel(o: { modulo: boolean; local?: Record<string, unknown>; rota: (url: string) => Resp }): Promise<Painel> {
  const doc = new DOMParser().parseFromString('<html><body><div id="app"></div></body></html>', "text/html") as unknown as Document;
  const local = new Map<string, unknown>(Object.entries(o.local ?? {}));
  const alarmes: string[] = [];
  const conexoes: string[] = [];
  const ouvintes: Painel["ouvintes"] = [];
  const espiao = fetchFalso(o.rota);
  // O linkedom não tem <dialog> modal: o bastante para o painel abrir e fechar.
  const proto = Object.getPrototypeOf(doc.createElement("dialog")) as Record<string, unknown>;
  const semModal = !("showModal" in proto);
  if (semModal) {
    proto.showModal = function (this: HTMLElement) {
      this.setAttribute("open", "");
    };
    proto.close = function (this: HTMLElement) {
      this.removeAttribute("open");
      this.dispatchEvent(new (doc.defaultView as unknown as { Event: typeof Event }).Event("close"));
    };
  }
  let segurar = !ClasseApp;
  const chrome = {
    storage: {
      local: area(local),
      sync: area(new Map()),
      session: area(new Map()),
      onChanged: { addListener: (f: Painel["ouvintes"][number]) => void ouvintes.push(f) },
    },
    runtime: {
      id: "teste",
      getURL: (p: string) => p,
      getManifest: () => ({ name: "SEI Pro", version: "0.0.0" }),
      onConnect: { addListener: () => undefined },
      connect: (i: { name: string }) => {
        conexoes.push(i.name);
        return { onMessage: { addListener: () => undefined } };
      },
    },
    // O painel que o `import` liga sozinho fica parado aqui para sempre (sem timer pendurado).
    windows: { getCurrent: () => (segurar ? new Promise(() => undefined) : Promise.resolve({ id: 1 })) },
    permissions: { contains: async () => false, request: async () => false },
    alarms: {
      getAll: async () => [],
      clear: async () => true,
      create: (nome: string) => void alarmes.push(nome),
    },
  };
  const desfazerGlobais = trocar({
    document: doc,
    window: globalThis,
    chrome,
    fetch: espiao.f,
    addEventListener: () => undefined,
    requestAnimationFrame: () => 0,
    setInterval: () => 0,
    clearInterval: () => undefined,
    HTMLDialogElement: { prototype: { closedBy: "any" } },
    ...(o.modulo ? NO_MODULO : {}),
  });
  if (!ClasseApp) {
    await import("../src/painel/main");
    ClasseApp = (g.agenteIA as { constructor: new () => Record<string, any> }).constructor;
    segurar = false;
  }
  const app = new ClasseApp();
  await app.iniciar();
  await tique();
  return {
    app,
    doc,
    local,
    fetch: espiao,
    alarmes,
    conexoes,
    ouvintes,
    desfazer: () => {
      desfazerGlobais();
      if (semModal) {
        delete proto.showModal;
        delete proto.close;
      }
    },
  };
}

const porRotulo = (raiz: ParentNode, rotulo: string) => raiz.querySelector(`[aria-label="${rotulo}"]`);
const botao = (raiz: ParentNode, texto: string) => [...raiz.querySelectorAll("button")].find((b) => b.textContent === texto) as HTMLButtonElement | undefined;
const rotulos = (raiz: ParentNode) => [...raiz.querySelectorAll("label")].map((l) => l.textContent ?? "");

const MODELOS_OK = (url: string): Resp => (url.endsWith("/ia.php/models") ? { corpo: JSON.stringify({ data: MODELOS_DO_ORGAO }) } : { status: 500, corpo: "{}" });

export async function verificarPainelNoModulo(): Promise<void> {
  secao("modo modulo: painel com IA do órgão");
  {
    const p = await montarPainel({
      modulo: true,
      // Uma config que veio de fora (arquivo de backup, outra janela) com chave e endereço.
      local: { [CHAVE_CONFIG]: { ...configPadrao(), servico: "openai", url: "https://api.x/v1", chave: "sk-velha" } },
      rota: (url) => {
        if (url.endsWith("/ia.php/chat/completions")) return { status: 200, redirecionada: true, tipo: "text/html", corpo: "<html>login</html>" };
        return MODELOS_OK(url);
      },
    });
    try {
      const cfg = p.app.config as ReturnType<typeof configPadrao>;
      checar("a config lida vira a do órgão", cfg.servico === "orgao" && cfg.chave === "" && cfg.url === "", cfg);
      checar("modelo de fora da lista vira o padrão do órgão", cfg.modelo === "m-a" && cfg.modeloAuxiliar === "m-b", cfg);
      checar("não abre a configuração obrigatória (não há chave a pedir)", !p.doc.querySelector("dialog"));
      checar("só o repasse do órgão é consultado (nada de câmbio, GitHub, OpenRouter)", p.fetch.chamadas.every((c) => c.url.includes("/sei/modulos/seipro/ia.php/")), p.fetch.chamadas.map((c) => c.url));
      checar("a lista de modelos é buscada uma vez", p.fetch.chamadas.filter((c) => c.url.endsWith("/models")).length === 1);
      checar("rotinas: nenhum alarme e nenhuma conexão com o background", p.alarmes.length === 0 && p.conexoes.length === 0, { alarmes: p.alarmes, conexoes: p.conexoes });
      checar("MCP: nenhuma ferramenta de conector para o modelo", (p.app.toolsDeConectores() as unknown[]).length === 0);
      checar("com IA do órgão, dá para enviar sem chave", (() => {
        p.app.elEntrada.value = "oi";
        p.app.estadoEnvio();
        return p.app.elEnviar.disabled === false;
      })());

      // Configuração: só o modelo; nada de serviço, endereço, chave, MCP, rotinas, câmbio, gasto.
      p.app.abrirConfig();
      await tique();
      const dlg = p.doc.querySelector("dialog")!;
      // O backup em arquivo é à parte (descreve o que o arquivo leva, inclusive de outro computador).
      const texto = [...dlg.querySelectorAll("details.grupo")]
        .filter((d) => d.querySelector("summary strong")?.textContent !== "Backup em arquivo")
        .map((d) => d.textContent ?? "")
        .join(" ");
      checar("config: sem escolha de serviço", !porRotulo(dlg, "Serviço de IA"));
      checar("config: sem endereço", !porRotulo(dlg, "Endereço do serviço") && !porRotulo(dlg, "Atalho de endereço"));
      checar("config: sem chave", !porRotulo(dlg, "Chave do serviço") && !rotulos(dlg).includes("Chave"));
      checar("config: linha do serviço do órgão", texto.includes(LINHA_DO_ORGAO));
      checar("config: sem MCP", !rotulos(dlg).includes("Conectores (MCP)"));
      checar("config: sem rotinas", !rotulos(dlg).includes("Rotinas") && !/rotina/i.test(texto));
      checar("config: sem câmbio nem gasto em reais", !texto.includes("Mostrar o gasto em reais") && !porRotulo(dlg, "Limite por conversa") && !porRotulo(dlg, "Limite por dia"));
      checar("config: sem skills por endereço", !botao(dlg, "Skills da equipe") && !texto.includes("GitHub"));
      const modelo = porRotulo(dlg, "Modelo") as HTMLSelectElement;
      const opcoes = [...modelo.querySelectorAll("option")].map((op) => op.getAttribute("value"));
      checar("config: seletor de modelo com a lista do órgão", opcoes.join(",") === "m-a,m-b,m-c", opcoes);
      checar("config: modelo escolhido é o padrão do órgão", modelo.value === "m-a", modelo.value);
      checar("config: lista vem da memória (sem nova consulta ao abrir)", p.fetch.chamadas.filter((c) => c.url.endsWith("/models")).length === 1);

      // Salvar: nada de conferir chave, e a chave nunca vai ao storage.
      const antes = p.fetch.chamadas.length;
      botao(dlg, "Salvar")!.click();
      await tique();
      const gravada = p.local.get(CHAVE_CONFIG) as Record<string, unknown>;
      checar("salvar: grava a config do órgão, sem chave nem endereço", gravada.servico === "orgao" && gravada.chave === "" && gravada.url === "" && gravada.modelo === "m-a", gravada);
      checar("salvar: nenhuma conferência de chave/crédito", p.fetch.chamadas.length === antes, p.fetch.chamadas.slice(antes).map((c) => c.url));

      // A config mudou fora do painel (sincronia, arquivo, outra janela): passa pela mesma regra.
      for (const f of p.ouvintes) f({ [CHAVE_CONFIG]: { newValue: { ...gravada, servico: "openrouter", chave: "sk-de-fora", url: "https://y/v1", modelo: "x/y" } } }, "local");
      const depois = p.app.config as ReturnType<typeof configPadrao>;
      checar("config de fora: continua do órgão, sem chave", depois.servico === "orgao" && depois.chave === "" && depois.url === "", depois);
      checar("config de fora: modelo fora da lista vira o padrão", depois.modelo === "m-a", depois.modelo);

      // Skill nova: sem o campo do GitHub.
      p.app.editarSkill(null, () => undefined);
      const dlgSkill = [...p.doc.querySelectorAll("dialog")].pop()!;
      checar("skill: sem arquivo do GitHub (as locais seguem)", !porRotulo(dlgSkill, "Arquivo .md no GitHub") && Boolean(porRotulo(dlgSkill, "Conteúdo da skill")));

      // Sessão do SEI caída: mensagem própria, sem cartão de diagnóstico de provedor.
      await p.app.enviar("Resuma o processo");
      await tique();
      const chat = p.fetch.chamadas.find((c) => c.url.endsWith("/chat/completions"));
      const nomes = ((chat?.corpo.tools as Array<{ function: { name: string } }>) ?? []).map((t) => t.function.name);
      checar("motor: pedido vai ao repasse do órgão com o modelo do órgão", chat?.corpo.model === "m-a", chat?.corpo.model);
      checar("motor: nenhuma ferramenta MCP oferecida ao modelo", nomes.length > 0 && !nomes.some((n) => n.startsWith("mcp_")), nomes.filter((n) => n.startsWith("mcp_")));
      const conversa = p.app.elConversa as HTMLElement;
      checar("sessão expirada: mensagem própria na conversa", (conversa.textContent ?? "").includes(MSG_SESSAO_EXPIRADA), conversa.textContent);
      checar("sessão expirada: sem cartão de diagnóstico", !conversa.querySelector(".erro-acoes"));
    } finally {
      p.desfazer();
    }
  }

  secao("modo modulo: órgão sem IA configurada");
  {
    const p = await montarPainel({
      modulo: true,
      rota: (url) =>
        url.endsWith("/ia.php/models") ? { status: 404, corpo: JSON.stringify({ error: { message: MSG_SEM_IA_NO_ORGAO, codigo: "config" } }) } : { status: 500 },
    });
    try {
      const conversa = p.app.elConversa as HTMLElement;
      checar("/models 404: tela 'Agente de IA não configurado pelo órgão.'", (conversa.textContent ?? "").includes(MSG_SEM_IA_NO_ORGAO), conversa.textContent);
      checar("/models 404: nada de tela de chave", !(conversa.textContent ?? "").includes("chave") && !p.doc.querySelector("dialog"));
      p.app.elEntrada.value = "oi";
      p.app.estadoEnvio();
      checar("/models 404: não dá para enviar", p.app.elEnviar.disabled === true);
    } finally {
      p.desfazer();
    }
  }

  secao("extensao: painel como hoje");
  {
    const p = await montarPainel({
      modulo: false,
      local: { [CHAVE_CONFIG]: { ...configPadrao(), chave: "sk-or-v1-abc" } },
      rota: () => ({ status: 503, corpo: "{}" }),
    });
    try {
      const cfg = p.app.config as ReturnType<typeof configPadrao>;
      checar("extensão: config lida como está", cfg.servico === "openrouter" && cfg.chave === "sk-or-v1-abc" && cfg.modelo === MODELO_PADRAO);
      checar("extensão: busca o câmbio (reais ligado)", p.fetch.chamadas.some((c) => c.url.includes("olinda.bcb.gov.br")));
      checar("extensão: conversa com o background (rotinas)", p.conexoes.includes("agente-vivo"));
      checar("extensão: ferramentas MCP oferecidas", (p.app.toolsDeConectores() as unknown[]).length > 0);
      p.app.abrirConfig();
      await tique();
      const dlg = p.doc.querySelector("dialog")!;
      checar("extensão: escolha de serviço, endereço e chave", Boolean(porRotulo(dlg, "Serviço de IA") && porRotulo(dlg, "Endereço do serviço") && porRotulo(dlg, "Chave do serviço")));
      checar("extensão: o seletor não oferece o serviço do órgão", !dlg.querySelector('option[value="orgao"]'));
      checar("extensão: MCP, rotinas e câmbio", rotulos(dlg).includes("Conectores (MCP)") && rotulos(dlg).includes("Rotinas") && (dlg.textContent ?? "").includes("Mostrar o gasto em reais"));
      checar("extensão: skills da equipe (GitHub)", Boolean(botao(dlg, "Skills da equipe")));
      checar("extensão: sem a linha do órgão", !(dlg.textContent ?? "").includes(LINHA_DO_ORGAO));
      p.app.editarSkill(null, () => undefined);
      const dlgSkill = [...p.doc.querySelectorAll("dialog")].pop()!;
      checar("extensão: skill com arquivo do GitHub", Boolean(porRotulo(dlgSkill, "Arquivo .md no GitHub")));
    } finally {
      p.desfazer();
    }
  }

  secao("extensao: sem chave abre a configuração");
  {
    const p = await montarPainel({ modulo: false, rota: () => ({ status: 503, corpo: "{}" }) });
    try {
      checar("extensão sem chave: configuração obrigatória aberta", Boolean(porRotulo(p.doc, "Chave do serviço")));
      checar("extensão sem chave: boas-vindas pedem a chave", ((p.app.elConversa as HTMLElement).textContent ?? "").includes("Configurar a chave"));
    } finally {
      p.desfazer();
    }
  }
}
