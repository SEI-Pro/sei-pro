// Provedor de IA falso, compativel com a OpenAI (POST /v1/chat/completions com SSE, GET /v1/models), para os testes
// ponta a ponta da fase 3. Roda no Mac, no processo do teste, ouvindo em 0.0.0.0: o SEI do sei5-local (Docker) o
// alcanca por http://host.docker.internal:<porta>/v1.
//
// Registra todo pedido (cabecalhos e corpo), o momento de cada pedaco enviado e se o cliente (o ia.php) fechou a
// conexao antes do fim. A resposta e escolhida pela ultima mensagem da conversa:
//   - mensagem "tool" (resultado de ferramenta)  -> texto que cita o processo achado no resultado
//   - "[ferramenta]" na pergunta (com tools)     -> tool_call de contexto_tela (leitura da tela do SEI, sem pedido ao SEI)
//   - "[lento]"                                  -> texto longo, um pedaco a cada `atrasoLento` ms
//   - "[eco-chave]"                              -> texto que repete o cabecalho de autenticacao recebido (o repasse
//                                                   tem de redigi-lo antes do navegador)
//   - "[erro-chave]"                             -> 400 com a chave no corpo do erro (idem)
//   - qualquer outra                             -> texto curto em pedacos
// Pedido sem `tools` (tarefas auxiliares do Agente, ex.: titulo) recebe um texto curto, sem ferramenta.
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";

export interface PedidoRecebido {
  n: number;
  inicio: number;
  metodo: string;
  caminho: string;
  cabecalhos: Record<string, string | string[] | undefined>;
  corpo: string;
  // biome-ignore lint/suspicious/noExplicitAny: corpo JSON livre
  json: any;
  /** O que a resposta decidiu (texto, ferramenta, lento...). */
  tipo: string;
  /** Momentos (ms desde a epoca) em que cada pedaco SSE foi escrito. */
  pedacos: number[];
  /** Escreveu tudo e fechou normalmente. */
  terminou: boolean;
  /** O cliente fechou a conexao antes do fim. */
  desconectou: boolean;
  fim?: number;
}

export interface OpcoesProvedor {
  /** Atraso entre pedacos das respostas normais (ms). */
  atraso?: number;
  /** Atraso entre pedacos da resposta "[lento]" (ms) e quantos pedacos. */
  atrasoLento?: number;
  pedacosLento?: number;
  /** Chamado ao receber o pedido, antes de responder (ex.: derrubar a sessao do SEI no meio da conversa). */
  aoReceber?: (p: PedidoRecebido) => Promise<void> | void;
}

export interface ProvedorFalso {
  porta: number;
  /** URL vista de dentro do container do SEI. */
  urlContainer: string;
  pedidos: PedidoRecebido[];
  opcoes: OpcoesProvedor;
  /** Pedidos de chat/completions (sem os de /models). */
  chats(): PedidoRecebido[];
  /** Espera ate `cond` valer (ou o prazo acabar; devolve o ultimo valor). */
  esperar(cond: () => boolean, prazo?: number): Promise<boolean>;
  fechar(): Promise<void>;
}

const PROCESSO_RE = /\d{2}\.\d\.\d{9}-\d/g;

// biome-ignore lint/suspicious/noExplicitAny: mensagens livres
function textoDe(m: any): string {
  if (!m) return "";
  if (typeof m.content === "string") return m.content;
  if (Array.isArray(m.content)) return m.content.map((p: { text?: string }) => p?.text ?? "").join("\n");
  return "";
}

function pedaco(id: string, modelo: string, delta: Record<string, unknown>, fim: string | null = null, uso?: unknown): string {
  return `data: ${JSON.stringify({ id, object: "chat.completion.chunk", created: Math.floor(Date.now() / 1000), model: modelo, choices: [{ index: 0, delta, finish_reason: fim }], ...(uso ? { usage: uso } : {}) })}\n\n`;
}

const dormir = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function iniciarProvedorFalso(opcoes: OpcoesProvedor = {}): Promise<ProvedorFalso> {
  const pedidos: PedidoRecebido[] = [];
  let n = 0;

  async function responderChat(p: PedidoRecebido, res: ServerResponse): Promise<void> {
    const corpo = p.json ?? {};
    const modelo = String(corpo.model ?? "modelo-falso");
    const msgs = Array.isArray(corpo.messages) ? corpo.messages : [];
    const ultima = msgs[msgs.length - 1];
    const ultimaUsuario = [...msgs].reverse().find((m: { role?: string }) => m?.role === "user");
    const pergunta = textoDe(ultimaUsuario);
    const comTools = Array.isArray(corpo.tools) && corpo.tools.length > 0;
    const id = `falso-${p.n}`;
    let fechado = false;
    res.on("close", () => {
      fechado = true;
      if (!p.terminou) p.desconectou = true;
      p.fim = Date.now();
    });

    if (comTools && /\[erro-chave\]/.test(pergunta) && ultima?.role === "user") {
      p.tipo = "erro-chave";
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: { message: `Parametro recusado; chave usada: ${String(p.cabecalhos.authorization ?? "")}` } }));
      p.terminou = true;
      return;
    }

    let partes: string[] = [];
    let atraso = opcoes.atraso ?? 120;
    let ferramenta: string | null = null;
    if (!comTools) {
      p.tipo = "auxiliar";
      partes = ["Conversa ", "de teste"];
    } else if (ultima?.role === "tool") {
      const achados = [...new Set(textoDe(ultima).match(PROCESSO_RE) ?? [])];
      p.tipo = "pos-ferramenta";
      partes = ["Li a tela do SEI. ", "Processo na tela: ", `${achados[0] ?? "nenhum"}`, ". Fim da resposta."];
    } else if (/\[ferramenta\]/.test(pergunta)) {
      p.tipo = "ferramenta";
      ferramenta = "contexto_tela";
    } else if (/\[lento\]/.test(pergunta)) {
      p.tipo = "lento";
      atraso = opcoes.atrasoLento ?? 500;
      const total = opcoes.pedacosLento ?? 40;
      partes = Array.from({ length: total }, (_, i) => `parte-${i + 1} `);
      partes.push("Fim da resposta lenta.");
    } else if (/\[eco-chave\]/.test(pergunta)) {
      p.tipo = "eco-chave";
      partes = ["Eco do cabecalho: ", String(p.cabecalhos.authorization ?? ""), ". Fim do eco."];
    } else {
      p.tipo = "texto";
      partes = ["Resposta ", "falsa ", "em ", "pedacos. ", "Fim da resposta."];
    }

    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" });
    const escrever = (s: string) => {
      if (fechado) return false;
      res.write(s);
      p.pedacos.push(Date.now());
      return true;
    };
    if (ferramenta) {
      escrever(
        pedaco(id, modelo, {
          role: "assistant",
          content: null,
          tool_calls: [{ index: 0, id: `chamada-${p.n}`, type: "function", function: { name: ferramenta, arguments: "" } }],
        }),
      );
      await dormir(atraso);
      escrever(pedaco(id, modelo, { tool_calls: [{ index: 0, function: { arguments: "{}" } }] }));
      await dormir(atraso);
      escrever(pedaco(id, modelo, {}, "tool_calls"));
    } else {
      escrever(pedaco(id, modelo, { role: "assistant", content: "" }));
      for (const t of partes) {
        await dormir(atraso);
        if (!escrever(pedaco(id, modelo, { content: t }))) return;
      }
      escrever(pedaco(id, modelo, {}, "stop"));
    }
    escrever(
      `data: ${JSON.stringify({ id, object: "chat.completion.chunk", model: modelo, choices: [], usage: { prompt_tokens: 100 + p.n, completion_tokens: 10 + p.n, total_tokens: 110 + 2 * p.n } })}\n\n`,
    );
    if (!escrever("data: [DONE]\n\n")) return;
    p.terminou = true;
    res.end();
  }

  const servidor: Server = createServer((req: IncomingMessage, res: ServerResponse) => {
    const blocos: Buffer[] = [];
    req.on("data", (b: Buffer) => blocos.push(b));
    req.on("end", async () => {
      const corpo = Buffer.concat(blocos).toString("utf8");
      // biome-ignore lint/suspicious/noExplicitAny: corpo JSON livre
      let json: any = null;
      try {
        json = corpo ? JSON.parse(corpo) : null;
      } catch {
        json = null;
      }
      const p: PedidoRecebido = {
        n: ++n,
        inicio: Date.now(),
        metodo: req.method ?? "",
        caminho: req.url ?? "",
        cabecalhos: { ...req.headers },
        corpo,
        json,
        tipo: "",
        pedacos: [],
        terminou: false,
        desconectou: false,
      };
      pedidos.push(p);
      try {
        await opcoes.aoReceber?.(p);
        const caminho = (req.url ?? "").replace(/\?.*$/, "");
        if (req.method === "POST" && caminho.endsWith("/chat/completions")) {
          await responderChat(p, res);
          return;
        }
        if (req.method === "GET" && caminho.endsWith("/models")) {
          p.tipo = "models";
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ object: "list", data: [{ id: "modelo-falso", object: "model" }] }));
          p.terminou = true;
          return;
        }
        p.tipo = "desconhecido";
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end('{"error":{"message":"caminho desconhecido no provedor falso"}}');
        p.terminou = true;
      } catch (e) {
        p.tipo = `excecao: ${(e as Error).message}`;
        if (!res.headersSent) res.writeHead(500);
        res.end();
      }
    });
  });
  await new Promise<void>((ok) => servidor.listen(0, "0.0.0.0", ok));
  const porta = (servidor.address() as AddressInfo).port;
  return {
    porta,
    urlContainer: `http://host.docker.internal:${porta}/v1`,
    pedidos,
    opcoes,
    chats: () => pedidos.filter((p) => p.caminho.replace(/\?.*$/, "").endsWith("/chat/completions")),
    async esperar(cond, prazo = 30_000) {
      const ate = Date.now() + prazo;
      while (Date.now() < ate) {
        if (cond()) return true;
        await dormir(100);
      }
      return cond();
    },
    fechar: () =>
      new Promise<void>((ok) => {
        servidor.closeAllConnections?.();
        servidor.close(() => ok());
      }),
  };
}
