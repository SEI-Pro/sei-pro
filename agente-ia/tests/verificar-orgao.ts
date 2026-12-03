/**
 * Servico "orgao" do provedor (modo modulo): o Agente fala so com o repasse
 * `ia.php` do modulo SEI Pro, sem chave e sem OpenRouter. Sem rede: `fetch` falso.
 */

import { aceitaImagem, conferirChave, criarProvedor, listarModelos, mensagemDeErro, SERVICOS } from "../src/motor/provedor";
import { baseDoOrgao, CABECALHO_ORGAO, ErroSessaoSei, modoModulo, urlDoOrgao } from "../src/motor/orgao";
import type { PedidoLLM } from "../src/motor/tipos";
import { checar, secao, lanca } from "./util";

const PEDIDO: PedidoLLM = { mensagens: [{ role: "user", content: "oi" }], tools: [] };
const SSE_OK = 'data: {"choices":[{"delta":{"content":"ola"},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n';
const MSG_LOTADO = "Muitas consultas ao mesmo tempo; tente de novo em instantes.";
const MSG_CONFIG = "Agente de IA não configurado pelo órgão.";

interface Resp {
  status?: number;
  corpo?: string;
  tipo?: string;
  redirecionada?: boolean;
  retryAfter?: string;
}

function espiao(respostas: Resp[]) {
  const chamadas: Array<{ url: string; init: RequestInit; cabecalhos: Record<string, string>; corpo: Record<string, unknown> }> = [];
  const f = (async (url: string, init: RequestInit = {}) => {
    chamadas.push({
      url: String(url),
      init,
      cabecalhos: (init.headers ?? {}) as Record<string, string>,
      corpo: init.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : {},
    });
    const r = respostas.shift() ?? {};
    const status = r.status ?? 200;
    const corpo = r.corpo ?? SSE_OK;
    const cab = new Map<string, string>([["content-type", r.tipo ?? "text/event-stream"]]);
    if (r.retryAfter) cab.set("retry-after", r.retryAfter);
    return {
      ok: status < 400,
      status,
      redirected: r.redirecionada ?? false,
      headers: { get: (k: string) => cab.get(k.toLowerCase()) ?? null },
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

const g = globalThis as unknown as Record<string, unknown>;

/** Simula a pagina do modulo: `SEIPRO_MODULO` e `location` definidos. */
async function noModulo<T>(fn: () => Promise<T>): Promise<T> {
  const antes = { m: g.SEIPRO_MODULO, l: g.location };
  g.SEIPRO_MODULO = { base: "/sei/modulos/seipro/" };
  g.location = { origin: "http://host" };
  try {
    return await fn();
  } finally {
    if (antes.m === undefined) delete g.SEIPRO_MODULO;
    else g.SEIPRO_MODULO = antes.m;
    if (antes.l === undefined) delete g.location;
    else g.location = antes.l;
  }
}

const conversar = (f: typeof fetch) => criarProvedor({ servico: "orgao", chave: "", modelo: "m1", fetch: f }).conversar(PEDIDO, new AbortController().signal, () => {});
const json = (codigo: string, message: string) => JSON.stringify({ error: { message, codigo } });

export async function verificarOrgao(): Promise<void> {
  secao("Servico orgao (modo modulo)");

  checar("fora do modulo, modoModulo e falso", !modoModulo({}));
  checar("com SEIPRO_MODULO, modoModulo e verdadeiro", modoModulo({ SEIPRO_MODULO: { base: "/x/" } }));
  checar(
    "baseDoOrgao: origem + base + ia.php",
    baseDoOrgao({ SEIPRO_MODULO: { base: "/sei/modulos/seipro/" }, location: { origin: "http://host" } }) === "http://host/sei/modulos/seipro/ia.php",
  );
  checar("CABECALHO_ORGAO", CABECALHO_ORGAO["X-SEIPro-Agente"] === "1");
  checar("sem painelChave nem url fixa", !SERVICOS.orgao.painelChave && SERVICOS.orgao.url === "");

  await noModulo(async () => {
    checar("urlDoOrgao centraliza o caminho", urlDoOrgao("/models") === "http://host/sei/modulos/seipro/ia.php/models");

    // Pedido normal
    const a = espiao([]);
    const resp = await conversar(a.f);
    const c = a.chamadas[0];
    checar("chat vai ao ia.php", c.url === "http://host/sei/modulos/seipro/ia.php/chat/completions", c.url);
    checar("sem Authorization", !Object.keys(c.cabecalhos).some((k) => k.toLowerCase() === "authorization"), c.cabecalhos);
    checar("com X-SEIPro-Agente", c.cabecalhos["X-SEIPro-Agente"] === "1", c.cabecalhos);
    checar("credentials same-origin", c.init.credentials === "same-origin", String(c.init.credentials));
    checar("sem campos do OpenRouter", !("provider" in c.corpo) && !("usage" in c.corpo) && !("parallel_tool_calls" in c.corpo), Object.keys(c.corpo));
    checar("sem HTTP-Referer", !("HTTP-Referer" in c.cabecalhos), c.cabecalhos);
    checar("streaming lido normalmente", resp.texto === "ola", resp);

    // Sessao
    const r1 = espiao([{ status: 200, redirecionada: true, corpo: "<html>login</html>", tipo: "text/html" }]);
    checar("resposta redirecionada -> ErroSessaoSei", (await lanca(() => conversar(r1.f))) instanceof ErroSessaoSei);
    const r2 = espiao([{ status: 200, corpo: "<html>login</html>", tipo: "text/html; charset=iso-8859-1" }]);
    checar("HTML -> ErroSessaoSei", (await lanca(() => conversar(r2.f))) instanceof ErroSessaoSei);
    const r3 = espiao([{ status: 401, corpo: json("sessao", "x"), tipo: "application/json" }]);
    const e3 = await lanca(() => conversar(r3.f));
    checar("401 sessao -> ErroSessaoSei com a mensagem", e3 instanceof ErroSessaoSei && /sessão do SEI expirou/.test(e3.message ?? ""), e3?.message);
    const r4 = espiao([{ status: 401, corpo: '{"error":{"message":"Incorrect API key"}}', tipo: "application/json" }]);
    const e4 = await lanca(() => conversar(r4.f));
    checar("401 do provedor (sem codigo) NAO e sessao", e4 !== null && !(e4 instanceof ErroSessaoSei) && !/chave nas configura/.test(e4.message ?? ""), e4?.message);

    // Codigos do ia.php: a mensagem em pt-BR e repassada
    for (const [status, codigo, msg] of [
      [403, "origem", "Pedido recusado: origem não permitida."],
      [400, "modelo", "Modelo não permitido pelo órgão."],
      [413, "tamanho", "Pedido grande demais."],
      [404, "config", MSG_CONFIG],
      [502, "provedor", "Não foi possível falar com o serviço de IA do órgão."],
    ] as const) {
      const x = espiao(Array.from({ length: 5 }, () => ({ status, corpo: json(codigo, msg), tipo: "application/json", retryAfter: "0" })));
      const e = await lanca(() => conversar(x.f));
      checar(`${status} ${codigo}: mostra a mensagem do servidor`, e?.message === msg, e?.message);
    }

    // 429 lotado: repete pelo Retry-After e, esgotadas as tentativas, mostra o texto
    const lot = { status: 429, corpo: json("lotado", MSG_LOTADO), tipo: "application/json", retryAfter: "0" };
    const l = espiao([lot, {}]);
    const rl = await conversar(l.f);
    checar("429 lotado repete e conclui", l.chamadas.length === 2 && rl.texto === "ola", l.chamadas.length);
    const l2 = espiao([lot, lot, lot, lot, lot]);
    const el = await lanca(() => conversar(l2.f));
    checar("429 lotado: texto proprio", el?.message === MSG_LOTADO, el?.message);
    checar("mensagemDeErro orgao 429 sem corpo JSON", mensagemDeErro(429, "", "orgao") === MSG_LOTADO);

    // Modelos
    const m = espiao([
      { corpo: JSON.stringify({ data: [{ id: "b", name: "Beta", imagem: false, padrao: true }, { id: "a", name: "Alfa", imagem: true, auxiliar: true }] }), tipo: "application/json" },
    ]);
    const lista = await listarModelos({ servico: "orgao", fetch: m.f });
    checar("listarModelos vai ao ia.php/models", m.chamadas[0].url === "http://host/sei/modulos/seipro/ia.php/models", m.chamadas[0].url);
    checar(
      "listarModelos sem Authorization e com credentials",
      !("Authorization" in m.chamadas[0].cabecalhos) && m.chamadas[0].cabecalhos["X-SEIPro-Agente"] === "1" && m.chamadas[0].init.credentials === "same-origin",
    );
    checar("listarModelos le id, nome e imagem", lista.length === 2 && lista[0].id === "a" && lista[0].nome === "Alfa" && lista[0].imagem === true && lista[1].imagem === false, lista);
    const corpoModelos = JSON.stringify({ data: [{ id: "b", name: "Beta", imagem: false }, { id: "a", name: "Alfa", imagem: true }] });
    const rep = () => espiao(Array.from({ length: 3 }, () => ({ corpo: corpoModelos, tipo: "application/json" })));
    const im = rep();
    checar("aceitaImagem pela lista", (await aceitaImagem({ servico: "orgao", modelo: "a", fetch: im.f })) === true);
    checar("aceitaImagem pela lista: nao", (await aceitaImagem({ servico: "orgao", modelo: "b", fetch: im.f })) === false);
    checar("aceitaImagem: desconhecido e null", (await aceitaImagem({ servico: "orgao", modelo: "z", fetch: im.f })) === null);
    checar("aceitaImagem so usou o /models do orgao", im.chamadas.length > 0 && im.chamadas.every((x) => x.url.includes("ia.php/models")));

    const m404 = espiao([{ status: 404, corpo: json("config", MSG_CONFIG), tipo: "application/json" }]);
    const e404 = await lanca(() => listarModelos({ servico: "orgao", fetch: m404.f }));
    checar("/models 404 config: mensagem e codigo", e404?.message === MSG_CONFIG && e404.codigo === "config", e404?.message);
    const msess = espiao([{ status: 200, redirecionada: true, tipo: "text/html", corpo: "<html/>" }]);
    checar("/models redirecionado -> ErroSessaoSei", (await lanca(() => listarModelos({ servico: "orgao", fetch: msess.f }))) instanceof ErroSessaoSei);

    // Chave
    const k = espiao([]);
    checar("conferirChave orgao: ok sem chamada", (await conferirChave({ chave: "", servico: "orgao", fetch: k.f })).ok === true && k.chamadas.length === 0);
  });

  // Fora do modulo, o servico antigo segue igual
  const o = espiao([]);
  await criarProvedor({ servico: "openrouter", chave: "k", modelo: "m", fetch: o.f }).conversar(PEDIDO, new AbortController().signal, () => {});
  const oc = o.chamadas[0];
  checar("openrouter segue igual", oc.url === "https://openrouter.ai/api/v1/chat/completions" && oc.cabecalhos.Authorization === "Bearer k" && "provider" in oc.corpo && oc.init.credentials === undefined);
}
