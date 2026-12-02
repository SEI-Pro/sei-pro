/**
 * Ponte entre abas: as centrais dos topos das abas da mesma origem conversam por um BroadcastChannel.
 *
 * Como no Chrome (a porta chega a todas as paginas da extensao e cada uma recusa o que nao e seu), um connect
 * de uma aba chega tambem ao app que e o quadro de topo de outra aba (Ferramentas de PDF, opcoes, painel em
 * janela). Apps em iframe de outra aba nao recebem. Para a central, cada aba com app de topo e um quadro app a
 * mais ("aba:<instancia>"): a ponta que a central lhe entrega e espelhada no canal com um id de porta (o
 * MessagePort nao atravessa BroadcastChannel). Na aba que recebe, a ponta espelhada vai ao app de topo.
 *
 * Nada do trafego dentro da mesma aba passa pelo canal: so o anuncio de inicio (ola), a presenca de app de
 * topo, a saida da aba e as portas entre abas.
 *
 * aba.id unico entre abas: o sessionStorage e copiado ao duplicar a aba (e em window.open com opener), entao
 * duas abas podem comecar com o mesmo id. Cada central anuncia o seu no inicio; havendo colisao, a central
 * mais nova sorteia outro. Na navegacao dentro da aba a central anterior ja saiu (pagehide do topo) e nao
 * responde: a pagina nova fica com o id da aba.
 */
import { type BroadcastChannelLike, type Central, type Envelope, quadroVivo, type RegistroQuadro, type Remetente } from "./tipos";

export const NOME_CANAL = "seipro-modulo-ponte";

/**
 * Avisos no canal. `de`: instancia da central que posta; `para`: a unica que deve ler (as outras ignoram).
 * ola: inicio (ou volta do bfcache) com o id da aba; ocupado: "este id e meu, troque"; app: "meu topo e um
 * app (recebe connect)"; saiu: o topo da aba saiu (as portas com ela caem); con/a/m/x: a porta `porta` entre
 * duas abas (abertura, aceite do receptor, mensagem, desconexao), como o Envelope das MessagePort da aba.
 */
export type Aviso =
  | { k: "ola"; de: string; aba: number; desde: number }
  | { k: "ocupado"; de: string; para: string; aba: number }
  | { k: "app"; de: string; para?: string }
  | { k: "saiu"; de: string }
  | { k: "con"; de: string; para: string; porta: string; nome: string; rem: Remetente }
  | { k: "a"; de: string; para: string; porta: string }
  | { k: "m"; de: string; para: string; porta: string; d: unknown }
  | { k: "x"; de: string; para: string; porta: string; semOuvinte?: boolean };

export interface OpcoesEntreAbas {
  /** Sorteia outro id para a aba (colisao), grava-o onde a central guarda e o poe em `central.aba.id`. */
  renovarId?(): void;
  /** Momento de criacao da central (desempate da colisao: a mais antiga fica com o id). */
  desde?: number;
}

export interface LigacaoAbas {
  /** A central avisa quando o quadro de topo entra (registro) e quando sai (`undefined`). */
  topo(q: RegistroQuadro | undefined): void;
}

const MAIOR_ID = 2 ** 31 - 1;

function agora(): number {
  const p = (globalThis as { performance?: { timeOrigin?: number; now?: () => number } }).performance;
  return typeof p?.now === "function" && typeof p.timeOrigin === "number" ? p.timeOrigin + p.now() : Date.now();
}

function ehAviso(m: unknown): m is Aviso {
  return !!m && typeof m === "object" && typeof (m as Aviso).k === "string" && typeof (m as Aviso).de === "string";
}

export function ligarEntreAbas(central: Central, canal: BroadcastChannelLike, o: OpcoesEntreAbas = {}): LigacaoAbas {
  const eu = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  const desde = o.desde ?? agora();
  const renovarId =
    o.renovarId ??
    (() => {
      central.aba.id = Math.floor(Math.random() * MAIOR_ID) + 1;
    });
  /** Falso entre a saida do topo e a volta dele (bfcache): nao responde nem entrega nada. */
  let ativo = true;
  let topo: RegistroQuadro | undefined;
  /** Abas com app de topo, cada uma registrada nesta central como um quadro app: instancia -> cancelar. */
  const remotas = new Map<string, () => void>();
  /** Portas entre abas: id -> ponta local (da central ou do app de topo) e a instancia do outro lado. */
  const portas = new Map<string, { porta: MessagePort; outra: string }>();
  let sequencia = 0;

  const postar = (m: Aviso): void => {
    try {
      canal.postMessage(m);
    } catch {
      // canal fechado
    }
  };

  const anunciar = (): void => postar({ k: "ola", de: eu, aba: central.aba.id, desde });

  /** A ponta local saiu do jogo: para de ouvir e fecha (o lado de la ja sabe). */
  const largar = (id: string): void => {
    const p = portas.get(id);
    if (!p) return;
    portas.delete(id);
    p.porta.onmessage = null;
    try {
      p.porta.close();
    } catch {
      // ja fechada
    }
  };

  /** O outro lado caiu: avisa a ponta local (quem recebe o "x" fecha o canal) e esquece a porta. */
  const derrubar = (id: string, semOuvinte?: boolean): void => {
    const p = portas.get(id);
    if (!p) return;
    portas.delete(id);
    p.porta.onmessage = null;
    try {
      p.porta.postMessage((semOuvinte ? { t: "x", semOuvinte: true } : { t: "x" }) satisfies Envelope);
    } catch {
      // ponta de um quadro que ja saiu
    }
  };

  /** Espelha no canal o que chega a ponta local. */
  const ligar = (id: string, porta: MessagePort, outra: string): void => {
    portas.set(id, { porta, outra });
    porta.onmessage = (ev: MessageEvent) => {
      const e = ev.data as Envelope | null;
      if (e?.t === "a") postar({ k: "a", de: eu, para: outra, porta: id });
      else if (e?.t === "m") postar({ k: "m", de: eu, para: outra, porta: id, d: e.d });
      else if (e?.t === "x") {
        largar(id);
        postar(e.semOuvinte ? { k: "x", de: eu, para: outra, porta: id, semOuvinte: true } : { k: "x", de: eu, para: outra, porta: id });
      }
    };
  };

  /** Aba `r` tem app de topo: vira um quadro app nesta central (recebe os connect daqui). */
  const conhecer = (r: string): void => {
    if (remotas.has(r)) return;
    const registro: RegistroQuadro = {
      id: `aba:${r}`,
      papel: "app",
      url: "",
      topo: false,
      janela: { addEventListener() {} },
      aoConectar(nome, porta, rem) {
        sequencia += 1;
        const id = `${eu}:${sequencia}`;
        ligar(id, porta, r);
        postar({ k: "con", de: eu, para: r, porta: id, nome, rem });
      },
      aoMensagem: () => Promise.resolve({ atendida: false }),
      vivo: () => ativo && remotas.has(r),
    };
    remotas.set(r, central.registrar(registro));
  };

  /** Aba `r` saiu: as portas com ela caem e ela deixa de ser receptora. */
  const esquecer = (r: string): void => {
    for (const [id, p] of [...portas]) if (p.outra === r) derrubar(id);
    const cancelar = remotas.get(r);
    remotas.delete(r);
    cancelar?.();
  };

  /** Connect vindo de outra aba: so o app que e o quadro de topo desta aba recebe. */
  const receber = (m: Extract<Aviso, { k: "con" }>): void => {
    const q = topo;
    const recusar = () => postar({ k: "x", de: eu, para: m.de, porta: m.porta, semOuvinte: true });
    if (q?.papel !== "app" || !quadroVivo(q)) {
      recusar();
      return;
    }
    const caixa = new MessageChannel();
    ligar(m.porta, caixa.port1, m.de);
    try {
      q.aoConectar(String(m.nome), caixa.port2, m.rem);
    } catch {
      largar(m.porta);
      caixa.port2.close();
      recusar();
    }
  };

  const ehMaisAntiga = (m: Extract<Aviso, { k: "ola" }>): boolean => desde < m.desde || (desde === m.desde && eu < m.de);

  canal.onmessage = (ev) => {
    const m = ev?.data;
    if (!ativo || !ehAviso(m) || m.de === eu) return;
    if ("para" in m && m.para !== undefined && m.para !== eu) return;
    switch (m.k) {
      case "ola":
        // colisao: a mais antiga avisa (a mais nova troca ao receber o "ocupado"); a mais nova que ouve o "ola" da
        // mais antiga (que voltou do bfcache depois de a copia nascer) troca por conta propria
        if (m.aba === central.aba.id) {
          if (ehMaisAntiga(m)) {
            postar({ k: "ocupado", de: eu, para: m.de, aba: m.aba });
          } else {
            renovarId();
            anunciar();
          }
        }
        if (topo?.papel === "app") postar({ k: "app", de: eu, para: m.de });
        break;
      case "ocupado":
        if (m.aba === central.aba.id) {
          renovarId();
          anunciar();
        }
        break;
      case "app":
        conhecer(m.de);
        break;
      case "saiu":
        esquecer(m.de);
        break;
      case "con":
        receber(m);
        break;
      default: {
        const p = portas.get(m.porta);
        if (!p || p.outra !== m.de) return;
        if (m.k === "a") p.porta.postMessage({ t: "a" } satisfies Envelope);
        else if (m.k === "m") p.porta.postMessage({ t: "m", d: m.d } satisfies Envelope);
        else derrubar(m.porta, m.semOuvinte);
      }
    }
  };

  anunciar();

  return {
    topo(q) {
      if (q) {
        topo = q;
        if (!ativo) {
          // volta do bfcache: as outras abas esqueceram esta; anuncia de novo (e reaprende quem tem app)
          ativo = true;
          anunciar();
        }
        if (q.papel === "app") postar({ k: "app", de: eu });
        return;
      }
      if (!ativo) return;
      topo = undefined;
      ativo = false;
      postar({ k: "saiu", de: eu });
      for (const id of [...portas.keys()]) derrubar(id);
      for (const r of [...remotas.keys()]) esquecer(r);
    },
  };
}
