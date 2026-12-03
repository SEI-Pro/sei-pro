// Armazenamento do shim chrome.storage: Storage do navegador + copia em memoria.

export const CAMPOS_SENSIVEIS = /^(KEY_USER|API_KEY)$|api[_-]?key|secret|(?<!de)senha|password|token(?!s)/i;

export const PREFIXO = "seipro-modulo/";

export type NomeArea = "local" | "sync" | "session";

// biome-ignore lint/suspicious/noExplicitAny: superficie dinamica do chrome.*
type Qualquer = any;

/** Copia profunda sem os campos cujo nome casa CAMPOS_SENSIVEIS (qualquer profundidade). */
export function semSensiveis(valor: unknown): unknown {
  if (Array.isArray(valor)) return valor.map(semSensiveis);
  if (typeof valor === "string") {
    // dataValues da extensao e um JSON em string: higieniza por dentro
    const t = valor.trim();
    if (t.startsWith("{") || t.startsWith("[")) {
      try {
        return JSON.stringify(semSensiveis(JSON.parse(t)));
      } catch {
        return valor;
      }
    }
    return valor;
  }
  if (valor !== null && typeof valor === "object") {
    const saida: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(valor as Record<string, unknown>)) {
      if (CAMPOS_SENSIVEIS.test(k)) continue;
      saida[k] = semSensiveis(v);
    }
    return saida;
  }
  return valor;
}

/** Copia por JSON, como o chrome.storage faz (descarta funcoes e undefined). */
function copiar<T>(valor: T): T {
  if (valor === undefined) return valor;
  return JSON.parse(JSON.stringify(valor)) as T;
}

function mensagem(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

export interface Evento<A extends unknown[]> {
  addListener(fn: (...args: A) => void): void;
  removeListener(fn: (...args: A) => void): void;
  hasListener(fn: (...args: A) => void): boolean;
  hasListeners(): boolean;
  /** Chama os ouvintes; devolve o que cada um devolveu (o onMessage usa o `return true`). */
  dispatch(...args: A): unknown[];
}

export function criarEvento<A extends unknown[]>(): Evento<A> {
  const ouvintes: Array<(...args: A) => unknown> = [];
  return {
    addListener(fn) {
      if (typeof fn === "function" && !ouvintes.includes(fn)) ouvintes.push(fn);
    },
    removeListener(fn) {
      const i = ouvintes.indexOf(fn);
      if (i >= 0) ouvintes.splice(i, 1);
    },
    hasListener: (fn) => ouvintes.includes(fn),
    hasListeners: () => ouvintes.length > 0,
    dispatch(...args) {
      const devolvidos: unknown[] = [];
      for (const fn of ouvintes.slice()) {
        try {
          devolvidos.push(fn(...args));
        } catch (e) {
          console.error("seipro-modulo: erro em ouvinte", e);
        }
      }
      return devolvidos;
    },
  };
}

/** runtime.lastError: so existe durante o callback. */
export interface ContextoErro {
  atual: { message: string } | undefined;
}

/**
 * Executa fn. Com callback: chama-o (lastError preenchido se fn falhou) e devolve undefined.
 * Sem callback: devolve promessa que rejeita no erro.
 */
export function executar<T>(ctx: ContextoErro, fn: () => T, callback: unknown, aoFalhar?: (e: unknown) => void): Promise<T> | undefined {
  let resultado: T | undefined;
  let erro: unknown;
  let falhou = false;
  try {
    resultado = fn();
  } catch (e) {
    falhou = true;
    erro = e;
    aoFalhar?.(e);
  }
  if (typeof callback === "function") {
    // como o Chrome: o callback roda em outra tarefa, nunca dentro da chamada
    const msg = falhou ? mensagem(erro) : undefined;
    queueMicrotask(() => {
      ctx.atual = msg === undefined ? undefined : { message: msg };
      try {
        callback(resultado);
      } catch (e) {
        console.error("seipro-modulo: erro em callback", e);
      } finally {
        ctx.atual = undefined;
      }
    });
    return undefined;
  }
  return falhou ? Promise.reject(new Error(mensagem(erro))) : Promise.resolve(resultado as T);
}

/** Storage so em memoria, usado quando localStorage/sessionStorage nao estao acessiveis. */
export function storageEmMemoria(): Storage {
  const mapa = new Map<string, string>();
  return {
    get length() {
      return mapa.size;
    },
    key: (i: number) => Array.from(mapa.keys())[i] ?? null,
    getItem: (k: string) => mapa.get(k) ?? null,
    setItem: (k: string, v: string) => void mapa.set(k, String(v)),
    removeItem: (k: string) => void mapa.delete(k),
    clear: () => mapa.clear(),
  } as Storage;
}

export interface OpcoesArmazenamento {
  local: Storage;
  sessao: Storage;
  erro: ContextoErro;
  avisar: (msg: string) => void;
}

type Mudancas = Record<string, { oldValue?: unknown; newValue?: unknown }>;

export interface ArmazenamentoCriado {
  areas: Record<NomeArea, Qualquer>;
  onChanged: Evento<[Mudancas, NomeArea]>;
  /** Trata um evento `storage` (outra aba). */
  aoEventoStorage(e: Qualquer): void;
}

export function criarArmazenamento(opcoes: OpcoesArmazenamento): ArmazenamentoCriado {
  const { local, sessao, erro, avisar } = opcoes;
  const global = criarEvento<[Mudancas, NomeArea]>();
  const nomes: NomeArea[] = ["local", "sync", "session"];
  const memoria: Record<NomeArea, Map<string, unknown>> = {
    local: new Map(),
    sync: new Map(),
    session: new Map(),
  };
  const eventos: Record<NomeArea, Evento<[Mudancas]>> = {
    local: criarEvento(),
    sync: criarEvento(),
    session: criarEvento(),
  };
  const suporte = (a: NomeArea): Storage => (a === "session" ? sessao : local);
  const prefixo = (a: NomeArea) => `${PREFIXO}${a}/`;

  function ler(a: NomeArea, chave: string): unknown {
    if (memoria[a].has(chave)) return memoria[a].get(chave);
    try {
      const bruto = suporte(a).getItem(prefixo(a) + chave);
      if (bruto === null) return undefined;
      const v = JSON.parse(bruto);
      memoria[a].set(chave, v);
      return v;
    } catch {
      return undefined;
    }
  }

  function chaves(a: NomeArea): string[] {
    const todas = new Set(memoria[a].keys());
    try {
      const s = suporte(a);
      const p = prefixo(a);
      for (let i = 0; i < s.length; i++) {
        const k = s.key(i);
        if (k?.startsWith(p)) todas.add(k.slice(p.length));
      }
    } catch {
      // Storage inacessivel: so a memoria
    }
    return Array.from(todas);
  }

  function emitir(a: NomeArea, mudancas: Mudancas) {
    if (Object.keys(mudancas).length === 0) return;
    const copia = copiar(mudancas);
    queueMicrotask(() => {
      eventos[a].dispatch(copiar(copia));
      global.dispatch(copiar(copia), a);
    });
  }

  function persistir(a: NomeArea, chave: string, valor: unknown) {
    if (CAMPOS_SENSIVEIS.test(chave)) return;
    suporte(a).setItem(prefixo(a) + chave, JSON.stringify(semSensiveis(valor)));
  }

  function listaDeChaves(k: unknown): string[] {
    return Array.isArray(k) ? k.map(String) : [String(k)];
  }

  function apagar(a: NomeArea, lista: string[]) {
    const mudancas: Mudancas = {};
    for (const k of lista) {
      const antigo = ler(a, k);
      memoria[a].delete(k);
      try {
        suporte(a).removeItem(prefixo(a) + k);
      } catch {
        // a memoria ja foi limpa
      }
      if (antigo !== undefined) mudancas[k] = { oldValue: antigo };
    }
    emitir(a, mudancas);
  }

  function criarArea(a: NomeArea) {
    return {
      get(entrada?: unknown, cb?: unknown): Promise<unknown> | undefined {
        let chavesPedidas = entrada;
        let callback = cb;
        if (typeof entrada === "function") {
          callback = entrada;
          chavesPedidas = null;
        }
        return executar(
          erro,
          () => {
            const saida: Record<string, unknown> = {};
            if (chavesPedidas === null || chavesPedidas === undefined) {
              for (const k of chaves(a)) {
                const v = ler(a, k);
                if (v !== undefined) saida[k] = copiar(v);
              }
            } else if (typeof chavesPedidas === "object" && !Array.isArray(chavesPedidas)) {
              for (const [k, padrao] of Object.entries(chavesPedidas as Record<string, unknown>)) {
                const v = ler(a, k);
                saida[k] = copiar(v === undefined ? padrao : v);
              }
            } else {
              for (const k of listaDeChaves(chavesPedidas)) {
                const v = ler(a, k);
                if (v !== undefined) saida[k] = copiar(v);
              }
            }
            return saida;
          },
          callback,
        );
      },
      set(itens: Record<string, unknown>, cb?: unknown): Promise<void> | undefined {
        let falha: unknown;
        return executar(
          erro,
          () => {
            const mudancas: Mudancas = {};
            for (const [k, bruto] of Object.entries(itens ?? {})) {
              if (bruto === undefined) continue;
              const novo = copiar(bruto);
              const antigo = ler(a, k);
              memoria[a].set(k, novo);
              mudancas[k] = antigo === undefined ? { newValue: novo } : { oldValue: antigo, newValue: novo };
              try {
                persistir(a, k, novo);
              } catch (e) {
                falha ??= e;
              }
            }
            emitir(a, mudancas);
            if (falha !== undefined) throw falha;
          },
          cb,
          () => avisar(`chrome.storage.${a}: nao foi possivel gravar no navegador (${mensagem(falha)})`),
        );
      },
      remove(entrada: unknown, cb?: unknown): Promise<void> | undefined {
        return executar(erro, () => apagar(a, listaDeChaves(entrada)), cb);
      },
      clear(cb?: unknown): Promise<void> | undefined {
        return executar(erro, () => apagar(a, chaves(a)), cb);
      },
      getBytesInUse(k?: unknown, cb?: unknown): Promise<number> | undefined {
        return executar(erro, () => 0, typeof k === "function" ? k : cb);
      },
      setAccessLevel(_o?: unknown, cb?: unknown): Promise<void> | undefined {
        return executar(erro, () => undefined, cb);
      },
      onChanged: eventos[a],
    };
  }

  const areas = {} as Record<NomeArea, Qualquer>;
  for (const a of nomes) areas[a] = criarArea(a);

  function aoEventoStorage(e: Qualquer) {
    if (!e) return;
    const k: string | null | undefined = e.key;
    if (k === null || k === undefined) {
      // clear() em outra aba: descarta a copia local
      memoria.local.clear();
      memoria.sync.clear();
      return;
    }
    const m = /^seipro-modulo\/(local|sync|session)\/(.+)$/.exec(k);
    if (!m) return;
    const a = m[1] as NomeArea;
    if (e.storageArea && e.storageArea !== suporte(a)) return;
    const chave = m[2];
    const analisar = (t: unknown) => {
      if (typeof t !== "string") return undefined;
      try {
        return JSON.parse(t);
      } catch {
        return undefined;
      }
    };
    const antigo = memoria[a].has(chave) ? memoria[a].get(chave) : analisar(e.oldValue);
    const novo = analisar(e.newValue);
    if (novo === undefined) memoria[a].delete(chave);
    else memoria[a].set(chave, novo);
    const mudanca: { oldValue?: unknown; newValue?: unknown } = {};
    if (antigo !== undefined) mudanca.oldValue = antigo;
    if (novo !== undefined) mudanca.newValue = novo;
    emitir(a, { [chave]: mudanca });
  }

  return { areas, onChanged: global, aoEventoStorage };
}
