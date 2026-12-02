// Tipos da ponte entre os quadros de uma aba (runtime.connect / sendMessage do shim).
import type { Evento } from "../armazenamento";

export type { Evento };

/** "app": pagina da extensao servida em <base>ext/; "pagina": pagina do SEI (o "content script"). */
export type Papel = "pagina" | "app";

/** O `sender` do Chrome, no que os apps leem. `id` = "seipro-modulo". */
export interface Remetente {
  tab: { id: number; windowId: number };
  frameId: number;
  url: string;
  id: string;
}

/**
 * Tratador de `sendMessage` na central (casado por `msg.tipo`). Devolver `undefined` (ou uma promessa que
 * resolve `undefined`) = "nao e comigo".
 */
export type Tratador = (msg: unknown, remetente: Remetente) => unknown | Promise<unknown>;

/** O que a ponte usa da janela de um quadro. */
export interface WindowLike {
  closed?: boolean;
  document?: unknown;
  addEventListener(tipo: string, fn: (e: { persisted?: boolean }) => void): void;
}

export interface Resposta {
  atendida: boolean;
  resposta?: unknown;
}

/** Um quadro vivo da aba, como a central o ve. Chamado da central (outro reino): copia o que recebe. */
export interface RegistroQuadro {
  id: string;
  papel: Papel;
  url: string;
  topo: boolean;
  janela: WindowLike;
  /** Recebe a ponta da porta do lado receptor; deve transferi-la para o proprio reino (postMessage com [porta]). */
  aoConectar(nome: string, porta: MessagePort, remetente: Remetente): void;
  aoMensagem(msg: unknown, remetente: Remetente): Promise<Resposta>;
  /** O documento registrado ainda e o do quadro? Ausente: vale `janela.closed`. */
  vivo?(): boolean;
}

/** O quadro ainda esta la? Janela fechada, documento trocado ou verificacao que lanca = nao. */
export function quadroVivo(q: RegistroQuadro): boolean {
  try {
    if (q.janela.closed === true) return false;
    return q.vivo ? q.vivo() !== false : true;
  } catch {
    return false;
  }
}

export interface Central {
  aba: { id: number; windowId: number };
  /** Devolve a funcao que cancela o registro (as portas do quadro caem). */
  registrar(q: RegistroQuadro): () => void;
  /** `porta`: a ponta da central; o quadro `de` fica com a outra. */
  conectar(de: string, nome: string, porta: MessagePort): void;
  enviar(de: string, msg: unknown): Promise<Resposta>;
  tratar(tipo: string, fn: Tratador): void;
}

/** O que a ponte usa de um BroadcastChannel (o dos topos das abas da mesma origem). */
export interface BroadcastChannelLike {
  postMessage(m: unknown): void;
  onmessage: ((ev: { data: unknown }) => void) | null;
  close(): void;
}

/** Formato de `chrome.runtime.Port`. */
export interface Port {
  name: string;
  sender?: Remetente;
  postMessage(msg: unknown): void;
  disconnect(): void;
  onMessage: Evento<[unknown, Port]>;
  onDisconnect: Evento<[Port]>;
}

export interface ApiPonte {
  connect(info?: { name?: string }): Port;
  onConnect: Evento<[Port]>;
  sendMessage(msg: unknown, cb?: (r: unknown) => void): Promise<unknown>;
  onMessage: Evento<[unknown, Remetente, (r: unknown) => void]>;
  tabsGetCurrent(): Promise<{ id: number; windowId: number } | undefined>;
  windowsGetCurrent(): Promise<{ id: number }>;
}

/**
 * Envelope nas MessagePort da ponte: "m" = mensagem do app; "a" = o receptor tinha ouvinte de onConnect (so
 * do receptor para a central); "x" = desconexao. `semReceptor` na desconexao que a central manda a quem
 * conectou quando nenhum quadro app aceitou; `semOuvinte` quando o quadro receptor nao tinha ouvinte.
 */
export type Envelope = { t: "m"; d: unknown } | { t: "a" } | { t: "x"; semReceptor?: boolean; semOuvinte?: boolean };

/**
 * Copia estruturada no reino de QUEM CHAMA (cada quadro tem a sua copia do shim): o que vem de outro quadro
 * passa a ser objeto deste reino e nao muda se o outro lado mexer no original. Lanca se nao for clonavel.
 */
export function clonar<T>(valor: T): T {
  if (valor === undefined) return valor;
  return typeof structuredClone === "function" ? structuredClone(valor) : (JSON.parse(JSON.stringify(valor)) as T);
}

export const ID_EXTENSAO = "seipro-modulo";
export const ERRO_SEM_RECEPTOR = "Could not establish connection. Receiving end does not exist.";
export const ERRO_PORTA_DESCONECTADA = "Attempting to use a disconnected port object";
