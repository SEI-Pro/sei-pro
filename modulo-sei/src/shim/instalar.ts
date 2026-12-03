// Instala chrome.* / browser.* falsos na pagina, para os scripts da extensao
// rodarem como scripts comuns. So o que os content scripts alcancam.

import { type ContextoErro, criarArmazenamento, criarEvento, executar } from "./armazenamento";
import { mostrarAviso, registrarAgente } from "./background/agente";
import { ligarCarimbo } from "./background/atividade";
import { criarGaveta, registrarGaveta } from "./background/gaveta";
import { criarPermissoes } from "./background/permissoes";
import { registrarTratadores } from "./background/tratadores";
import { criarCentral } from "./ponte/central";
import { NOME_CANAL } from "./ponte/entreAbas";
import { ligarQuadro, rotulo } from "./ponte/quadro";
import type { ApiPonte, BroadcastChannelLike, Central } from "./ponte/tipos";

export { CAMPOS_SENSIVEIS, semSensiveis } from "./armazenamento";

export interface OpcoesShim {
  base: string;
  manifesto: object;
  local: Storage;
  sessao: Storage;
}

// biome-ignore lint/suspicious/noExplicitAny: alvo e window ou um fake de teste
type Qualquer = any;

const ID = "seipro-modulo";
const JANELA_OPCOES = "seiProOpcoes";

const HEX = (n: number) => n.toString(16).padStart(2, "0");

/** crypto.randomUUID so existe em contexto seguro (HTTPS); em HTTP o SEI ficaria sem ele. Define so quando falta. */
export function instalarRandomUUID(alvo: Qualquer): void {
  try {
    const c = alvo.crypto;
    if (!c || typeof c.getRandomValues !== "function" || typeof c.randomUUID === "function") return;
    const randomUUID = (): string => {
      const b: Uint8Array = c.getRandomValues(new Uint8Array(16));
      b[6] = (b[6] & 0x0f) | 0x40;
      b[8] = (b[8] & 0x3f) | 0x80;
      const h = Array.from(b, HEX).join("");
      return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
    };
    Object.defineProperty(c, "randomUUID", { value: randomUUID, configurable: true, writable: true });
  } catch {
    // crypto protegido: quem pede randomUUID falha como falharia sem o polyfill
  }
}

export function instalarShim(alvo: Qualquer, opcoes: OpcoesShim): void {
  if (alvo.chrome?.runtime?.id) return;
  instalarRandomUUID(alvo);
  try {
    ligarCarimbo(alvo, opcoes.local, () => Date.now());
  } catch {
    // janela sem addEventListener
  }

  const erro: ContextoErro = { atual: undefined };
  let avisouStorage = false;
  const avisados = new Set<string>();

  const arm = criarArmazenamento({
    local: opcoes.local,
    sessao: opcoes.sessao,
    erro,
    avisar: (msg) => {
      if (avisouStorage) return;
      avisouStorage = true;
      console.warn(`seipro-modulo: ${msg}`);
    },
  });
  alvo.addEventListener?.("storage", arm.aoEventoStorage);

  const storage = { ...arm.areas, onChanged: arm.onChanged };
  const base = opcoes.base.endsWith("/") ? opcoes.base : `${opcoes.base}/`;
  if (papelDoQuadro(alvo, base) === "pagina" && !iaDoOrgao(alvo)) esconderEntradasDoAgente(alvo.document);

  const ultimoCallback = (args: unknown[]): unknown => {
    const u = args[args.length - 1];
    return typeof u === "function" ? u : undefined;
  };

  // Uma linha por chave no console: o que fica sem destino e o insumo do que ainda falta no modo modulo. Aqui, so o
  // caminho inerte (sem central): "sem destino (sem extensao)"; com a ponte, ponte/quadro.ts diz "sem receptor".
  const avisarUmaVez = (chave: string, linha: string) => {
    if (avisados.has(chave)) return;
    avisados.add(chave);
    console.warn(`seipro-modulo: ${linha}`);
  };

  // Ponte entre os quadros da aba (central no topo). Sem acesso ao topo (outra origem): inerte, como na fase 1.
  const ponte = ligarPonte(alvo, base, opcoes, erro, avisarUmaVez, storage.session);

  /** Promessa no formato do chrome.*: com callback, devolve undefined e chama-o (lastError se falhou). */
  const comCallback = <T>(p: Promise<T>, cb: unknown): Promise<T> | undefined => {
    if (typeof cb !== "function") return p;
    p.then(
      (v) => executar(erro, () => v, cb),
      (e) =>
        executar(
          erro,
          () => {
            throw e;
          },
          cb,
        ),
    );
    return undefined;
  };

  const criarPortaInerte = (nome?: string) => {
    const n = nome ?? "";
    avisarUmaVez(`connect\u0000${n}`, `runtime.connect("${n}") sem destino (sem extensao)`);
    return {
      name: n,
      sender: undefined,
      postMessage: (m: unknown) => {
        const r = rotulo(m);
        avisarUmaVez(`porta\u0000${n}\u0000${r}`, `porta "${n}" postMessage("${r}") sem destino (sem extensao)`);
      },
      disconnect: () => {},
      onMessage: criarEvento<[unknown]>(),
      onDisconnect: criarEvento<[unknown]>(),
    };
  };

  const manifesto = semAgenteNoManifesto(opcoes.manifesto);

  const runtime: Qualquer = {
    id: ID,
    getURL: (caminho: string) => `${base}ext/${String(caminho).replace(/^\/+/, "")}`,
    getManifest: () => manifesto,
    sendMessage(...args: unknown[]) {
      const cb = ultimoCallback(args.slice(1));
      if (ponte) {
        const p = ponte.sendMessage(args[0], cb as ((r: unknown) => void) | undefined);
        return cb ? undefined : p;
      }
      const msg = args[0] as { tipo?: unknown } | undefined;
      const tipo = String(msg && typeof msg === "object" && msg.tipo !== undefined ? msg.tipo : "?");
      avisarUmaVez(`mensagem\u0000${tipo}`, `runtime.sendMessage("${tipo}") sem efeito (sem extensao)`);
      return executar(erro, () => undefined, cb);
    },
    connect: (info?: { name?: string }) => (ponte ? ponte.connect(info) : criarPortaInerte(info?.name)),
    openOptionsPage(cb?: unknown) {
      try {
        // nome fixo: um segundo pedido reaproveita a aba de opcoes ja aberta (como a extensao, que foca a existente)
        alvo.open?.(runtime.getURL("html/options.html"), JANELA_OPCOES);
      } catch {
        // popup bloqueado: nada a fazer
      }
      return typeof cb === "function" ? executar(erro, () => undefined, cb) : Promise.resolve();
    },
    onMessage: ponte ? ponte.onMessage : criarEvento<unknown[]>(),
    onConnect: ponte ? ponte.onConnect : criarEvento<[unknown]>(),
  };
  Object.defineProperty(runtime, "lastError", { get: () => erro.atual, enumerable: true });

  let notificacao: Qualquer;
  try {
    notificacao = alvo.Notification;
  } catch {
    notificacao = undefined;
  }
  const permissoes = criarPermissoes(typeof notificacao === "function" ? notificacao : undefined);

  const resolver =
    <T>(valor: T) =>
    (...args: unknown[]) =>
      executar(erro, () => valor, ultimoCallback(args));

  // tabs/windows pela ponte (conexaoDaAba.ts e lateral.ts comparam a aba e a janela); o resto, stubs inertes.
  const chrome: Qualquer = {
    runtime,
    storage,
    tabs: { getCurrent: ponte ? (...args: unknown[]) => comCallback(ponte.tabsGetCurrent(), ultimoCallback(args)) : resolver(undefined) },
    windows: {
      getCurrent: ponte ? (...args: unknown[]) => comCallback(ponte.windowsGetCurrent(), ultimoCallback(args)) : resolver({ id: -1 }),
    },
    // So "idle" e "notifications" (Notification da Web, pedida no clique do usuario): ver background/permissoes.ts.
    permissions: {
      contains: (...args: unknown[]) => comCallback(permissoes.contem(args[0]), ultimoCallback(args.slice(1))),
      request: (...args: unknown[]) => comCallback(permissoes.pedir(args[0]), ultimoCallback(args.slice(1))),
    },
    alarms: { getAll: resolver([]), create: resolver(undefined), clear: resolver(true) },
    notifications: { create: resolver("") },
  };

  const existente = alvo.chrome;
  if (existente && typeof existente === "object") {
    for (const [k, v] of Object.entries(chrome)) {
      try {
        existente[k] = v;
      } catch {
        // propriedade protegida: cai na troca completa abaixo
      }
    }
    if (existente.runtime?.id !== ID) {
      Object.defineProperty(alvo, "chrome", {
        value: { ...existente, ...chrome },
        configurable: true,
        writable: true,
      });
    }
  } else {
    alvo.chrome = chrome;
  }
  alvo.browser = alvo.chrome;
  gravarNamespace(opcoes.sessao, manifesto as Manifesto, runtime.getURL("js/sei-pro.js").replace("js/sei-pro.js", ""));
}

/** Nome da central no quadro de topo; os outros quadros da aba a procuram em window.top. */
export const NOME_CENTRAL = "__seiproPonte";

/**
 * Liga este quadro a central da aba. O topo cria a central se ainda nao houver; quadro sem acesso ao topo
 * (outra origem) ou sem central no topo fica sem ponte (undefined: stubs inertes da fase 1).
 * Papel: ver papelDoQuadro.
 */
function ligarPonte(
  alvo: Qualquer,
  base: string,
  opcoes: OpcoesShim,
  erro: ContextoErro,
  avisar: (chave: string, linha: string) => void,
  areaSessao: { set(itens: object): Promise<void> },
): ApiPonte | undefined {
  let central: Central | undefined;
  let ehTopo: boolean;
  const papel = papelDoQuadro(alvo, base);
  try {
    const topo = alvo.top ?? alvo;
    ehTopo = topo === alvo;
    central = topo[NOME_CENTRAL];
    if (!central && ehTopo) {
      central = criarCentral({ sessao: opcoes.sessao, canal: abrirCanal(alvo) });
      registrarTratadores(central, {
        local: opcoes.local,
        agora: () => Date.now(),
        notificacao: alvo.Notification,
        urlIcone: `${base}ext/icons/icon-128.png`,
        focar: () => alvo.focus?.(),
      });
      registrarAgente(central, {
        janela: alvo,
        url: `${base}ext/html/agente.html`,
        aviso: (texto) => mostrarAviso(alvo.document, texto),
      });
      // App de topo (painel.html, opcoes, Ferramentas de PDF numa aba) nao tem gaveta: seria o painel dentro do painel.
      if (papel === "pagina") ligarGaveta(alvo, base, opcoes.sessao, central, areaSessao, !abertaPeloMesmoSite(alvo));
      Object.defineProperty(alvo, NOME_CENTRAL, { value: central, configurable: true });
    }
  } catch {
    return undefined; // topo de outra origem
  }
  if (!central) return undefined;
  const url = String(alvo.location?.href ?? "");
  try {
    return ligarQuadro({ janela: alvo, central, papel, url, topo: ehTopo, erro, avisar });
  } catch {
    return undefined;
  }
}

/**
 * No modo modulo o manifesto servido nunca lista js/init_agente.js (a gaveta decide a aba "Agente" por ele; o Agente
 * abre em janela propria). Tira o arquivo de cada content_scripts[].js e descarta a entrada que fica sem js e css.
 */
const ARQUIVO_AGENTE = "js/init_agente.js";
function semAgenteNoManifesto(manifesto: object): object {
  const m = manifesto as { content_scripts?: Array<{ js?: string[]; css?: string[] }> };
  if (!Array.isArray(m?.content_scripts)) return manifesto;
  const content_scripts = m.content_scripts
    .map((bloco) => (Array.isArray(bloco.js) ? { ...bloco, js: bloco.js.filter((a) => a !== ARQUIVO_AGENTE) } : bloco))
    .filter((bloco) => (bloco.js?.length ?? 0) + (bloco.css?.length ?? 0) > 0);
  return { ...m, content_scripts };
}

/** O orgao configurou IA? O injetor PHP poe `ia` (booleano) em SEIPRO_MODULO; so true estrito conta. */
function iaDoOrgao(alvo: Qualquer): boolean {
  try {
    return alvo.SEIPRO_MODULO?.ia === true;
  } catch {
    return false;
  }
}

/**
 * Sem IA configurada pelo orgao o Agente nao existe no modo modulo (js/init_agente.js nem e injetado). As entradas
 * visiveis dele no legado -- icone da barra do processo (.iconPro_agenteia), icone da arvore (#iconAIActions) e botao
 * do editor (.getPlataformAIButtom) -- fazem postMessage ao topo que so o init_agente.js ouvia: clicar nao faria nada.
 * Esconde por CSS, sem mudar os apps. So nos quadros "pagina" (nunca em ext/html, como o agente.html) do modo modulo.
 */
export const ID_ESTILO_SEM_AGENTE = "seipro-modulo-sem-agente";
const CSS_SEM_AGENTE = ".iconPro_agenteia,#iconAIActions,.getPlataformAIButtom{display:none!important}";
function esconderEntradasDoAgente(doc: Qualquer): void {
  try {
    if (!doc || typeof doc.createElement !== "function" || doc.getElementById(ID_ESTILO_SEM_AGENTE)) return;
    const st = doc.createElement("style");
    st.id = ID_ESTILO_SEM_AGENTE;
    st.textContent = CSS_SEM_AGENTE;
    (doc.head ?? doc.documentElement)?.appendChild(st);
  } catch {
    // documento sem DOM utilizavel: os icones ficam (e o clique segue sem efeito)
  }
}

/** "app" quando o documento esta sob <base>ext/ (paginas da extensao servidas pelo modulo); senao "pagina". */
function papelDoQuadro(alvo: Qualquer, base: string): "app" | "pagina" {
  try {
    const url = String(alvo.location?.href ?? "");
    let caminhoBase = base;
    try {
      caminhoBase = new URL(base, url || undefined).pathname;
    } catch {
      // base ja e um caminho
    }
    const caminho = String(alvo.location?.pathname ?? "");
    return caminho.startsWith(`${caminhoBase.replace(/\/?$/, "/")}ext/`) ? "app" : "pagina";
  } catch {
    return "pagina";
  }
}

/**
 * Janela aberta por window.open de uma pagina do mesmo site (editor do SEI, opcoes, links sem noopener)? O Chrome
 * copia o sessionStorage do opener para ela, entao o estado da gaveta da aba do SEI chegaria junto. Opener de outra
 * origem (acesso negado) ou ausente: false.
 */
function abertaPeloMesmoSite(alvo: Qualquer): boolean {
  try {
    const op = alvo.opener;
    if (!op) return false;
    return String(op.location.origin) === String(alvo.location?.origin);
  } catch {
    return false;
  }
}

/**
 * Gaveta no lugar do painel lateral: abrirPainel (de qualquer quadro) chega aqui, no topo; remonta a cada carga
 * (`restaurar`), menos nas janelas abertas pelo proprio SEI, que herdam a sessao da aba que as abriu.
 */
function ligarGaveta(
  alvo: Qualquer,
  base: string,
  sessao: Storage,
  central: Central,
  areaSessao: { set(itens: object): Promise<void> },
  restaurar: boolean,
): void {
  const doc = alvo.document;
  if (!doc || typeof doc.createElement !== "function") return;
  const gaveta = criarGaveta({
    doc,
    sessao,
    urlPainel: (aba) => `${base}ext/html/painel.html#aba=${aba}`,
    gravarAbaDoPainel: (aba) => areaSessao.set({ painelAba: { aba, janela: central.aba.windowId, t: Date.now() } }),
  });
  registrarGaveta(central, gaveta);
  if (restaurar) gaveta.restaurar();
}

/** BroadcastChannel entre as abas, da propria janela (o do Node, nos testes com janela falsa, fica de fora). */
function abrirCanal(alvo: Qualquer): BroadcastChannelLike | null {
  try {
    const Canal = alvo.BroadcastChannel;
    return typeof Canal === "function" ? (new Canal(NOME_CANAL) as BroadcastChannelLike) : null;
  } catch {
    return null;
  }
}

interface Manifesto {
  short_name?: string;
  homepage_url?: string;
  version?: string;
  icons?: unknown;
}

/**
 * Grava na sessao o namespace que getPathExtensionPro()/setSessionNameSpace() de init_all.js gravariam.
 * Na extensao, a copia do sei-functions-pro.js do mundo da pagina e pedida pelo init_all.js depois dessa
 * gravacao; no modulo ela roda antes (ordem do manifesto) e, na 1a pagina da aba, lia URL_SPRO vazio
 * ("undefinedicons/menu/..."). Sempre regrava: nas paginas do modulo, a base certa e a do modulo.
 */
function gravarNamespace(sessao: Storage, m: Manifesto, url: string): void {
  try {
    sessao.setItem(
      m.short_name !== "SPro" ? "new_extension" : "old_extension",
      JSON.stringify({
        URL_SPRO: url,
        NAMESPACE_SPRO: m.short_name,
        URLPAGES_SPRO: m.homepage_url,
        VERSION_SPRO: m.version,
        ICON_SPRO: m.icons,
      }),
    );
  } catch {
    // sessao indisponivel ou cheia: o init_all.js tenta de novo
  }
}
