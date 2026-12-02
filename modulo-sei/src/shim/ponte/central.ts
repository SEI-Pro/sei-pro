/**
 * Central da ponte: vive no quadro de topo da aba (window.top.__seiproPonte) e liga os quadros vivos da aba.
 *
 * Portas: quem conecta fica com uma ponta de um MessageChannel e entrega a outra a central. Para cada quadro
 * app vivo (menos o que conectou) a central abre um canal proprio e entrega uma ponta ao quadro, que a
 * transfere para o proprio reino (morre com ele). A central repassa as mensagens entre a ponta de quem
 * conectou e as dos receptores, como o Chrome (a porta chega a todos; cada um recusa o que nao e seu).
 * Entre abas (entreAbas.ts), pelo BroadcastChannel `canal`: as outras abas com app de topo entram aqui como
 * quadros app; o quadro de topo desta aba e avisado ao canal ao entrar e ao sair.
 */
import { type LigacaoAbas, ligarEntreAbas, NOME_CANAL } from "./entreAbas";
import {
  type BroadcastChannelLike,
  type Central,
  clonar,
  type Envelope,
  ID_EXTENSAO,
  quadroVivo,
  type RegistroQuadro,
  type Remetente,
  type Resposta,
  type Tratador,
} from "./tipos";

export const CHAVE_ABA = "seipro-modulo/aba";
const MAIOR_ID = 2 ** 31 - 1;

export interface OpcoesCentral {
  sessao: Storage;
  windowId?: number;
  aleatorio?: () => number;
  /** Canal entre as abas; ausente = BroadcastChannel "seipro-modulo-ponte" quando existir; null = sem. */
  canal?: BroadcastChannelLike | null;
}

interface Conexao {
  de: string;
  /** Ponta da central no canal de quem conectou. */
  porta: MessagePort;
  receptores: Map<string, MessagePort>;
  /** Algum receptor tinha ouvinte (mandou mensagem ou desconectou de proposito). */
  aceita: boolean;
}

const NAO_ATENDIDA: Resposta = { atendida: false };

/** Inteiro positivo, estavel na aba enquanto o sessionStorage durar; em memoria se ele lancar. */
function idDaAba(sessao: Storage, aleatorio: () => number): number {
  try {
    const bruto = sessao.getItem(CHAVE_ABA);
    const n = Number(bruto);
    if (bruto !== null && Number.isInteger(n) && n > 0 && n <= MAIOR_ID) return n;
  } catch {
    // sessionStorage bloqueado: sorteia abaixo
  }
  return sortearId(sessao, aleatorio);
}

/** Sorteia um id (diferente de `evitar`) e o grava na sessao (em memoria se ela lancar). */
function sortearId(sessao: Storage, aleatorio: () => number, evitar?: number): number {
  let id = Math.min(MAIOR_ID, Math.floor(aleatorio() * MAIOR_ID) + 1);
  if (id === evitar) id = (id % MAIOR_ID) + 1;
  try {
    sessao.setItem(CHAVE_ABA, String(id));
  } catch {
    // fica so em memoria
  }
  return id;
}

function postar(p: MessagePort, e: Envelope): void {
  try {
    p.postMessage(e);
  } catch {
    // ponta de um quadro que ja saiu
  }
}

/** Canal padrao entre as abas (BroadcastChannel do ambiente), se houver. */
function abrirCanal(): BroadcastChannelLike | null {
  try {
    return typeof BroadcastChannel === "function" ? (new BroadcastChannel(NOME_CANAL) as unknown as BroadcastChannelLike) : null;
  } catch {
    return null;
  }
}

/** Para de ouvir e fecha a ponta (o outro lado ja saiu ou ja foi avisado). */
function soltar(p: MessagePort): void {
  p.onmessage = null;
  try {
    p.close();
  } catch {
    // ja fechada
  }
}

export function criarCentral(o: OpcoesCentral): Central {
  const aleatorio = o.aleatorio ?? Math.random;
  const aba = { id: idDaAba(o.sessao, aleatorio), windowId: o.windowId ?? 1 };
  const quadros = new Map<string, RegistroQuadro>();
  const conexoes = new Set<Conexao>();
  const tratadores = new Map<string, Tratador[]>();
  /** Respostas de sendMessage ainda esperadas de cada quadro: encerradas se ele sair. */
  const esperas = new Map<string, Set<() => void>>();
  /** frameId estavel por quadro (a janela de um iframe e a mesma entre navegacoes, como no Chrome). */
  const frameIds = new WeakMap<object, number>();
  let proximoFrame = 1;
  /** Quadro de topo registrado (a aba sai quando ele sai). */
  let topoAtual: RegistroQuadro | undefined;
  let abas: LigacaoAbas | undefined;

  const frameIdDe = (q: RegistroQuadro): number => {
    if (q.topo) return 0;
    let n = frameIds.get(q.janela);
    if (n === undefined) {
      n = proximoFrame++;
      frameIds.set(q.janela, n);
    }
    return n;
  };

  const remetenteDe = (q: RegistroQuadro): Remetente => ({
    tab: { id: aba.id, windowId: aba.windowId },
    frameId: frameIdDe(q),
    url: q.url,
    id: ID_EXTENSAO,
  });

  /** Nenhum receptor sobrou: avisa quem conectou (com "sem receptor" se ninguem chegou a aceitar). */
  const encerrarSemReceptores = (c: Conexao): void => {
    conexoes.delete(c);
    c.porta.onmessage = null;
    postar(c.porta, { t: "x", semReceptor: !c.aceita });
  };

  const sair = (id: string): void => {
    const saindo = quadros.get(id);
    quadros.delete(id);
    const pendentes = esperas.get(id);
    esperas.delete(id);
    for (const fim of pendentes ?? []) fim();
    for (const c of [...conexoes]) {
      if (c.de === id) {
        // quem conectou saiu: os receptores sabem
        conexoes.delete(c);
        soltar(c.porta);
        for (const r of c.receptores.values()) {
          r.onmessage = null;
          postar(r, { t: "x" });
        }
        c.receptores.clear();
      } else {
        const r = c.receptores.get(id);
        if (!r) continue;
        c.receptores.delete(id);
        soltar(r);
        if (c.receptores.size === 0) encerrarSemReceptores(c);
      }
    }
    if (saindo && saindo === topoAtual) {
      topoAtual = undefined;
      abas?.topo(undefined);
    }
  };

  /** Quadros app vivos, menos `de`. Quem morreu sem pagehide sai aqui (descoberto ao entregar). */
  const destinos = (de: string): RegistroQuadro[] => {
    const lista: RegistroQuadro[] = [];
    for (const q of [...quadros.values()]) {
      if (q.id === de || q.papel !== "app") continue;
      if (!quadroVivo(q)) {
        sair(q.id);
        continue;
      }
      lista.push(q);
    }
    return lista;
  };

  const origemViva = (de: string): RegistroQuadro | undefined => {
    const q = quadros.get(de);
    if (!q) return undefined;
    if (quadroVivo(q)) return q;
    sair(de);
    return undefined;
  };

  const viaTratador = (fn: Tratador, msg: unknown, rem: Remetente): Promise<Resposta> => {
    const falhou = (e: unknown) => {
      console.error("seipro-modulo: erro em tratador", e);
      return NAO_ATENDIDA;
    };
    try {
      const r = fn(clonar(msg), rem);
      if (r === undefined) return Promise.resolve(NAO_ATENDIDA);
      return Promise.resolve(r).then((v) => (v === undefined ? NAO_ATENDIDA : { atendida: true, resposta: v }), falhou);
    } catch (e) {
      return Promise.resolve(falhou(e));
    }
  };

  const viaQuadro = (q: RegistroQuadro, msg: unknown, rem: Remetente): Promise<Resposta> =>
    new Promise((ok) => {
      let conjunto = esperas.get(q.id);
      if (!conjunto) {
        conjunto = new Set();
        esperas.set(q.id, conjunto);
      }
      const doConjunto = conjunto;
      const fim = () => ok(NAO_ATENDIDA);
      doConjunto.add(fim);
      const terminar = (r: Resposta) => {
        doConjunto.delete(fim);
        if (doConjunto.size === 0 && esperas.get(q.id) === doConjunto) esperas.delete(q.id);
        ok(r);
      };
      try {
        Promise.resolve(q.aoMensagem(msg, rem)).then(
          (r) => terminar(r?.atendida ? { atendida: true, resposta: r.resposta } : NAO_ATENDIDA),
          () => terminar(NAO_ATENDIDA),
        );
      } catch {
        terminar(NAO_ATENDIDA);
      }
    });

  /** A primeira resposta atendida vale; nenhuma atendida = nao atendida. */
  const primeira = (tentativas: Promise<Resposta>[]): Promise<Resposta> => {
    if (tentativas.length === 0) return Promise.resolve(NAO_ATENDIDA);
    return new Promise((ok) => {
      let restantes = tentativas.length;
      for (const t of tentativas) {
        void t.then((r) => {
          if (r.atendida) ok(r);
          else if (--restantes === 0) ok(NAO_ATENDIDA);
        });
      }
    });
  };

  const central: Central = {
    aba,

    registrar(q) {
      if (quadros.has(q.id) && quadros.get(q.id) !== q) sair(q.id);
      quadros.set(q.id, q);
      if (q.topo) {
        topoAtual = q;
        abas?.topo(q);
      }
      let ativo = true;
      return () => {
        if (!ativo) return;
        ativo = false;
        if (quadros.get(q.id) === q) sair(q.id);
      };
    },

    conectar(de, nome, porta) {
      const origem = origemViva(de);
      if (!origem) {
        postar(porta, { t: "x", semReceptor: true });
        return;
      }
      const c: Conexao = { de, porta, receptores: new Map(), aceita: false };
      conexoes.add(c);
      porta.onmessage = (ev: MessageEvent) => {
        const e = ev.data as Envelope | null;
        if (e?.t === "m") {
          for (const r of c.receptores.values()) postar(r, e);
        } else if (e?.t === "x") {
          // quem conectou desconectou
          conexoes.delete(c);
          soltar(porta);
          for (const r of c.receptores.values()) {
            r.onmessage = null;
            postar(r, { t: "x" });
          }
          c.receptores.clear();
        }
      };
      const remetente = remetenteDe(origem);
      for (const q of destinos(de)) {
        const canal = new MessageChannel();
        const rele = canal.port1;
        rele.onmessage = (ev: MessageEvent) => {
          const e = ev.data as Envelope | null;
          if (e?.t === "a") {
            c.aceita = true;
          } else if (e?.t === "m") {
            postar(porta, e);
          } else if (e?.t === "x") {
            soltar(rele);
            if (c.receptores.get(q.id) !== rele) return;
            c.receptores.delete(q.id);
            if (c.receptores.size === 0 && conexoes.has(c)) encerrarSemReceptores(c);
          }
        };
        try {
          q.aoConectar(nome, canal.port2, remetente);
          c.receptores.set(q.id, rele);
        } catch {
          // quadro que nao recebe mais (saiu sem pagehide)
          soltar(rele);
          sair(q.id);
        }
      }
      if (c.receptores.size === 0 && conexoes.has(c)) encerrarSemReceptores(c);
    },

    enviar(de, msg) {
      const origem = origemViva(de);
      if (!origem) return Promise.resolve(NAO_ATENDIDA);
      const rem = remetenteDe(origem);
      const tipo = msg !== null && typeof msg === "object" ? (msg as { tipo?: unknown }).tipo : undefined;
      const tentativas: Promise<Resposta>[] = [];
      if (typeof tipo === "string") {
        for (const fn of tratadores.get(tipo) ?? []) tentativas.push(viaTratador(fn, msg, rem));
      }
      for (const q of destinos(de)) tentativas.push(viaQuadro(q, msg, remetenteDe(origem)));
      return primeira(tentativas);
    },

    tratar(tipo, fn) {
      const lista = tratadores.get(tipo) ?? [];
      lista.push(fn);
      tratadores.set(tipo, lista);
    },
  };

  const canal = o.canal === undefined ? abrirCanal() : o.canal;
  if (canal) {
    abas = ligarEntreAbas(central, canal, {
      renovarId: () => {
        aba.id = sortearId(o.sessao, aleatorio, aba.id);
      },
    });
  }
  return central;
}
