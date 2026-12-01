// Instala chrome.* / browser.* falsos na pagina, para os scripts da extensao
// rodarem como scripts comuns. So o que os content scripts alcancam.
import { type ContextoErro, criarArmazenamento, criarEvento, executar } from "./armazenamento";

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

export function instalarShim(alvo: Qualquer, opcoes: OpcoesShim): void {
  if (alvo.chrome?.runtime?.id) return;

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

  const ultimoCallback = (args: unknown[]): unknown => {
    const u = args[args.length - 1];
    return typeof u === "function" ? u : undefined;
  };

  // Uma linha por mensagem sem destino (chave unica): e o insumo da fase 2 (o que precisa de background).
  const avisarUmaVez = (chave: string, texto: string) => {
    if (avisados.has(chave)) return;
    avisados.add(chave);
    console.warn(`seipro-modulo: ${texto} sem destino (sem extensao)`);
  };
  // Pedido RPC ({rpc, op}) ou mensagem com tipo; o resto vira "?".
  const rotulo = (m: unknown): string => {
    const o = m && typeof m === "object" ? (m as { op?: unknown; tipo?: unknown }) : {};
    return String(o.op ?? o.tipo ?? "?");
  };

  const criarPorta = (nome?: string) => {
    const n = nome ?? "";
    avisarUmaVez(`connect\u0000${n}`, `runtime.connect("${n}")`);
    return {
      name: n,
      sender: undefined,
      postMessage: (m: unknown) => {
        const r = rotulo(m);
        avisarUmaVez(`porta\u0000${n}\u0000${r}`, `porta "${n}" postMessage("${r}")`);
      },
      disconnect: () => {},
      onMessage: criarEvento<[unknown]>(),
      onDisconnect: criarEvento<[unknown]>(),
    };
  };

  const runtime: Qualquer = {
    id: ID,
    getURL: (caminho: string) => `${base}ext/${String(caminho).replace(/^\/+/, "")}`,
    getManifest: () => opcoes.manifesto,
    sendMessage(...args: unknown[]) {
      const msg = args[0] as { tipo?: unknown } | undefined;
      const tipo = String(msg && typeof msg === "object" && msg.tipo !== undefined ? msg.tipo : "?");
      if (!avisados.has(tipo)) {
        avisados.add(tipo);
        console.warn(`seipro-modulo: runtime.sendMessage("${tipo}") sem efeito (sem extensao)`);
      }
      return executar(erro, () => undefined, ultimoCallback(args.slice(1)));
    },
    connect: (info?: { name?: string }) => criarPorta(info?.name),
    openOptionsPage: (cb?: unknown) =>
      typeof cb === "function"
        ? executar(erro, () => undefined, cb)
        : Promise.reject(new Error("openOptionsPage indisponivel sem a extensao")),
    onMessage: criarEvento<unknown[]>(),
    onConnect: criarEvento<[unknown]>(),
  };
  Object.defineProperty(runtime, "lastError", { get: () => erro.atual, enumerable: true });

  const resolver =
    <T>(valor: T) =>
    (...args: unknown[]) =>
      executar(erro, () => valor, ultimoCallback(args));

  // Stubs inertes: o painel do agente e as janelas laterais os consultam.
  const chrome: Qualquer = {
    runtime,
    storage,
    tabs: { getCurrent: resolver(undefined) },
    windows: { getCurrent: resolver({ id: -1 }) },
    permissions: { contains: resolver(false), request: resolver(false) },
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
  gravarNamespace(opcoes.sessao, opcoes.manifesto as Manifesto, runtime.getURL("js/sei-pro.js").replace("js/sei-pro.js", ""));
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
