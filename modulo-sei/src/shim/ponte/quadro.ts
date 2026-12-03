/**
 * Lado de um quadro (documento) na ponte da aba: registra-se na central do topo e expoe a superficie que o
 * shim poe em chrome.runtime / tabs / windows. Uma porta recebida chega por uma caixa (MessageChannel deste
 * reino) com a ponta transferida, entao pertence a este documento e morre com ele.
 */
import { type ContextoErro, criarEvento } from "../armazenamento";
import {
  type ApiPonte,
  type Central,
  clonar,
  type Envelope,
  ERRO_PORTA_DESCONECTADA,
  ERRO_SEM_RECEPTOR,
  type Papel,
  type Port,
  type RegistroQuadro,
  type Remetente,
  type Resposta,
  type WindowLike,
} from "./tipos";

export interface OpcoesQuadro {
  janela: WindowLike;
  central: Central;
  papel: Papel;
  url: string;
  topo: boolean;
  /** runtime.lastError do shim (preenchido durante o onDisconnect "sem receptor" e callbacks com falha). */
  erro?: ContextoErro;
  /**
   * Uma linha por chave no console (o shim passa o seu, comum as linhas "sem destino (sem extensao)" do caminho
   * inerte). Com a ponte, quem nao acha ninguem e "sem receptor": a ponte existe, so ninguem atendeu.
   */
  avisar?: (chave: string, linha: string) => void;
}

/** Pedido RPC ({rpc, op}) ou mensagem com tipo; o resto vira "?". */
export function rotulo(m: unknown): string {
  const o = m && typeof m === "object" ? (m as { op?: unknown; tipo?: unknown }) : {};
  return String(o.op ?? o.tipo ?? "?");
}

function tipoDe(m: unknown): string {
  const t = m && typeof m === "object" ? (m as { tipo?: unknown }).tipo : undefined;
  return String(t ?? "?");
}

function avisarUmaVezNoConsole(): (chave: string, linha: string) => void {
  const vistos = new Set<string>();
  return (chave, linha) => {
    if (vistos.has(chave)) return;
    vistos.add(chave);
    console.warn(`seipro-modulo: ${linha}`);
  };
}

/** Rotulos guardados por porta enquanto nao se sabe se alguem a recebeu (insumo do aviso "sem receptor"). */
const MAX_ROTULOS = 50;

let sequencia = 0;
function novoId(): string {
  sequencia += 1;
  return `q${sequencia}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function ligarQuadro(o: OpcoesQuadro): ApiPonte {
  const { janela, central, papel } = o;
  const erro: ContextoErro = o.erro ?? { atual: undefined };
  const avisar = o.avisar ?? avisarUmaVezNoConsole();
  const id = novoId();
  const documento = janela.document;
  const onConnect = criarEvento<[Port]>();
  const onMessage = criarEvento<[unknown, Remetente, (r: unknown) => void]>();
  /** Portas abertas deste quadro (como fecha-las na saida). */
  const abertas = new Set<() => void>();
  let caixa: MessageChannel | undefined;

  const comErro = (mensagem: string | undefined, fn: () => void) => {
    erro.atual = mensagem === undefined ? undefined : { message: mensagem };
    try {
      fn();
    } catch (e) {
      console.error("seipro-modulo: erro em callback", e);
    } finally {
      erro.atual = undefined;
    }
  };

  function criarPorta(nome: string, porta: MessagePort, sender: Remetente | undefined, abridor: boolean): Port {
    let aberta = true;
    // So quem conectou registra o que mandou: se a porta cair "sem receptor", vira o aviso por op.
    let rotulos: Set<string> | undefined = abridor ? new Set() : undefined;
    const fecharLocal = () => {
      aberta = false;
      porta.onmessage = null;
      abertas.delete(naSaida);
    };
    // o quadro saiu: fecha a ponta deste reino sem disparar nada aqui (a central avisa o outro lado)
    const naSaida = () => {
      fecharLocal();
      porta.close();
    };
    abertas.add(naSaida);
    const api: Port = {
      name: nome,
      sender,
      postMessage(msg) {
        if (!aberta) throw new Error(ERRO_PORTA_DESCONECTADA);
        porta.postMessage({ t: "m", d: msg } satisfies Envelope); // nao clonavel lanca aqui, como no Chrome
        if (rotulos && rotulos.size < MAX_ROTULOS) rotulos.add(rotulo(msg));
      },
      disconnect() {
        if (!aberta) return;
        fecharLocal();
        // quem recebe o "x" (a central) fecha o canal
        try {
          porta.postMessage({ t: "x" } satisfies Envelope);
        } catch {
          porta.close();
        }
      },
      onMessage: criarEvento<[unknown, Port]>(),
      onDisconnect: criarEvento<[Port]>(),
    };
    porta.onmessage = (ev: MessageEvent) => {
      if (!aberta) return;
      const e = ev.data as Envelope | null;
      if (e?.t === "m") {
        rotulos = undefined;
        api.onMessage.dispatch(e.d, api);
      } else if (e?.t === "x") {
        fecharLocal();
        porta.close();
        if (e.semReceptor) {
          avisar(`connect\u0000${nome}`, `runtime.connect("${nome}") sem receptor`);
          for (const r of rotulos ?? []) {
            avisar(`porta\u0000${nome}\u0000${r}`, `porta "${nome}" postMessage("${r}") sem receptor`);
          }
        }
        comErro(e.semReceptor ? ERRO_SEM_RECEPTOR : undefined, () => api.onDisconnect.dispatch(api));
      }
    };
    return api;
  }

  function receber(dados: unknown, porta: MessagePort | undefined): void {
    if (!porta) return;
    if (!onConnect.hasListeners()) {
      // como no Chrome: quadro sem ouvinte nao conta como receptor (a central fecha o canal ao ler o "x")
      porta.postMessage({ t: "x", semOuvinte: true } satisfies Envelope);
      return;
    }
    porta.postMessage({ t: "a" } satisfies Envelope);
    const d = (dados ?? {}) as { nome?: unknown; remetente?: Remetente };
    onConnect.dispatch(criarPorta(String(d.nome ?? ""), porta, d.remetente, false));
  }

  const abrirCaixa = () => {
    if (papel !== "app" || caixa) return;
    caixa = new MessageChannel();
    caixa.port1.onmessage = (ev: MessageEvent) => receber(ev.data, ev.ports[0]);
  };

  const aoMensagem = (msg: unknown, remetente: Remetente): Promise<Resposta> => {
    if (papel !== "app" || !onMessage.hasListeners()) return Promise.resolve({ atendida: false });
    let copia: unknown;
    let rem: Remetente;
    try {
      copia = clonar(msg);
      rem = clonar(remetente);
    } catch {
      return Promise.resolve({ atendida: false });
    }
    return new Promise((ok) => {
      let encerrada = false;
      const responder = (r: unknown) => {
        if (encerrada) return;
        encerrada = true;
        let resposta: unknown;
        try {
          resposta = clonar(r);
        } catch (e) {
          console.error("seipro-modulo: resposta nao clonavel", e);
        }
        ok({ atendida: true, resposta });
      };
      const devolvidos = onMessage.dispatch(copia, rem, responder);
      // sem `return true`, o canal fecha ao fim dos ouvintes (como no Chrome)
      if (!encerrada && !devolvidos.includes(true)) {
        encerrada = true;
        ok({ atendida: false });
      }
    });
  };

  const registro: RegistroQuadro = {
    id,
    papel,
    url: o.url,
    topo: o.topo,
    janela,
    aoConectar(nome, porta, remetente) {
      if (!caixa) throw new Error("quadro fora da aba");
      caixa.port2.postMessage({ nome, remetente }, [porta]);
    },
    aoMensagem,
    vivo: () => !janela.closed && janela.document === documento,
  };

  const registrar = (): (() => void) => {
    try {
      return central.registrar(registro);
    } catch {
      return () => {};
    }
  };

  abrirCaixa();
  let cancelar = registrar();

  janela.addEventListener("pagehide", () => {
    cancelar();
    cancelar = () => {};
    for (const fechar of [...abertas]) fechar();
    if (caixa) {
      caixa.port1.onmessage = null;
      caixa.port1.close();
      caixa = undefined;
    }
  });
  // volta do bfcache: registra de novo (as portas antigas ja cairam, como no Chrome)
  janela.addEventListener("pageshow", (e: { persisted?: boolean }) => {
    if (!e?.persisted) return;
    abrirCaixa();
    cancelar = registrar();
  });

  return {
    connect(info) {
      const nome = String(info?.name ?? "");
      const canal = new MessageChannel();
      const porta = criarPorta(nome, canal.port1, undefined, true);
      try {
        central.conectar(id, nome, canal.port2);
      } catch {
        // central inacessivel: cai como "sem receptor", de forma assincrona
        canal.port2.postMessage({ t: "x", semReceptor: true } satisfies Envelope);
      }
      return porta;
    },
    onConnect,
    sendMessage(msg, cb) {
      let promessa: Promise<unknown>;
      try {
        const copia = clonar(msg);
        promessa = Promise.resolve(central.enviar(id, copia)).then((r) => {
          if (!r?.atendida) {
            const t = tipoDe(msg);
            avisar(`mensagem\u0000${t}`, `runtime.sendMessage("${t}") sem receptor`);
            return undefined;
          }
          return clonar(r.resposta);
        });
      } catch (e) {
        promessa = Promise.reject(e);
      }
      if (typeof cb !== "function") return promessa;
      return promessa.then(
        (v) => {
          comErro(undefined, () => cb(v));
          return v;
        },
        (e) => {
          comErro(e instanceof Error ? e.message : String(e), () => cb(undefined));
          return undefined;
        },
      );
    },
    onMessage,
    tabsGetCurrent: () => Promise.resolve(papel === "app" ? { id: central.aba.id, windowId: central.aba.windowId } : undefined),
    windowsGetCurrent: () => Promise.resolve({ id: central.aba.windowId }),
  };
}
