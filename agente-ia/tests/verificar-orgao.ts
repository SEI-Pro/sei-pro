/**
 * Servico "orgao" do provedor (modo modulo): o Agente fala so com o repasse
 * `ia.php` do modulo SEI Pro, sem chave e sem OpenRouter. Sem rede: `fetch` falso.
 */

import { aceitaImagem, conferirChave, criarProvedor, listarModelos, mensagemDeErro, servicosOferecidos, SERVICOS } from "../src/motor/provedor";
import { baseDoOrgao, CABECALHO_ORGAO, ErroSessaoSei, modoModulo, MSG_SERVIDOR_SEI, urlDoOrgao } from "../src/motor/orgao";
import { semIaNoOrgao } from "../src/painel/modulo";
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
    checar("urlDoOrgao centraliza o caminho", urlDoOrgao("/models") === "http://host/sei/modulos/seipro/ia.php?op=models" && urlDoOrgao("/chat/completions") === "http://host/sei/modulos/seipro/ia.php?op=chat");

    // Pedido normal
    const a = espiao([]);
    const resp = await conversar(a.f);
    const c = a.chamadas[0];
    checar("chat vai ao ia.php", c.url === "http://host/sei/modulos/seipro/ia.php?op=chat", c.url);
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

    // Modelos
    const m = espiao([
      { corpo: JSON.stringify({ data: [{ id: "b", name: "Beta", imagem: false, padrao: true }, { id: "a", name: "Alfa", imagem: true, auxiliar: true }] }), tipo: "application/json" },
    ]);
    const lista = await listarModelos({ servico: "orgao", fetch: m.f });
    checar("listarModelos vai ao ia.php?op=models", m.chamadas[0].url === "http://host/sei/modulos/seipro/ia.php?op=models", m.chamadas[0].url);
    checar(
      "listarModelos sem Authorization e com credentials",
      !("Authorization" in m.chamadas[0].cabecalhos) && m.chamadas[0].cabecalhos["X-SEIPro-Agente"] === "1" && m.chamadas[0].init.credentials === "same-origin",
    );
    checar("listarModelos le id, nome e imagem", lista.length === 2 && lista[0].id === "a" && lista[0].nome === "Alfa" && lista[0].imagem === true && lista[1].imagem === false, lista);
    checar("listarModelos le padrao e auxiliar do orgao", lista[1].padrao === true && lista[0].auxiliar === true && lista[0].padrao === undefined && lista[1].auxiliar === undefined, lista);
    const corpoModelos = JSON.stringify({ data: [{ id: "b", name: "Beta", imagem: false }, { id: "a", name: "Alfa", imagem: true }] });
    const rep = () => espiao(Array.from({ length: 3 }, () => ({ corpo: corpoModelos, tipo: "application/json" })));
    const im = rep();
    checar("aceitaImagem pela lista", (await aceitaImagem({ servico: "orgao", modelo: "a", fetch: im.f })) === true);
    checar("aceitaImagem pela lista: nao", (await aceitaImagem({ servico: "orgao", modelo: "b", fetch: im.f })) === false);
    checar("aceitaImagem: desconhecido e null", (await aceitaImagem({ servico: "orgao", modelo: "z", fetch: im.f })) === null);
    checar("aceitaImagem so usou o /models do orgao", im.chamadas.length > 0 && im.chamadas.every((x) => x.url.includes("ia.php?op=models")));

    const m404 = espiao([{ status: 404, corpo: json("config", MSG_CONFIG), tipo: "application/json" }]);
    const e404 = await lanca(() => listarModelos({ servico: "orgao", fetch: m404.f }));
    checar("/models 404 config: mensagem e codigo", e404?.message === MSG_CONFIG && e404.codigo === "config", e404?.message);
    checar("semIaNoOrgao: 404 config", semIaNoOrgao(e404));
    // Outro 404 (servidor web, JSON sem codigo do repasse): erro do servidor, nunca "IA nao configurada"
    const m404h = espiao([{ status: 404, corpo: "<html><body>Not Found</body></html>", tipo: "text/html" }]);
    const e404h = await lanca(() => listarModelos({ servico: "orgao", fetch: m404h.f }));
    checar("/models 404 HTML: mensagem de servidor, sem codigo", e404h !== null && !(e404h instanceof ErroSessaoSei) && e404h.message === MSG_SERVIDOR_SEI && e404h.codigo === undefined, e404h?.message);
    checar("semIaNoOrgao: 404 HTML nao e 'sem IA'", !semIaNoOrgao(e404h));
    const m404j = espiao([{ status: 404, corpo: '{"error":{"message":"Not Found"}}', tipo: "application/json" }]);
    const e404j = await lanca(() => listarModelos({ servico: "orgao", fetch: m404j.f }));
    checar("/models 404 JSON sem codigo: mensagem de servidor", e404j?.message === MSG_SERVIDOR_SEI && !semIaNoOrgao(e404j), e404j?.message);
    const m404c = espiao([{ status: 404, corpo: json("caminho", "Caminho não encontrado."), tipo: "application/json" }]);
    const e404c = await lanca(() => listarModelos({ servico: "orgao", fetch: m404c.f }));
    checar("/models 404 'caminho' do repasse: mensagem dele, nao 'sem IA'", e404c?.message === "Caminho não encontrado." && !semIaNoOrgao(e404c), e404c?.message);
    checar("semIaNoOrgao: so o codigo vale (status 404 sozinho nao)", !semIaNoOrgao({ status: 404 }) && semIaNoOrgao({ codigo: "config" }) && !semIaNoOrgao(null));
    const msess = espiao([{ status: 200, redirecionada: true, tipo: "text/html", corpo: "<html/>" }]);
    checar("/models redirecionado -> ErroSessaoSei", (await lanca(() => listarModelos({ servico: "orgao", fetch: msess.f }))) instanceof ErroSessaoSei);

    // Erro do provedor repassado (sem codigo): mesmos textos do fluxo comum
    const cred = (status: number, corpo: string) => espiao(Array.from({ length: 5 }, () => ({ status, corpo, tipo: "application/json", retryAfter: "0" })));
    const corpoCredito = '{"error":{"message":"You exceeded your current quota","type":"insufficient_quota"}}';
    const c402 = cred(402, '{"error":{"message":"payment required"}}');
    checar("402 do provedor: sem credito", /Sem crédito/.test((await lanca(() => conversar(c402.f)))?.message ?? ""));
    checar("402 nao repete", c402.chamadas.length === 1, c402.chamadas.length);
    const c429 = cred(429, corpoCredito);
    const e429 = await lanca(() => conversar(c429.f));
    checar("429 sem credito: mesmo texto do fluxo comum, sem repetir", e429?.message === mensagemDeErro(429, corpoCredito, "orgao") && /sem crédito/.test(e429?.message ?? "") && c429.chamadas.length === 1, e429?.message);
    const corpoFerr = '{"error":{"message":"This model does not support tools with reasoning"}}';
    const c400 = cred(400, corpoFerr);
    const e400 = await lanca(() => conversar(c400.f));
    checar("400 modelo sem ferramentas: texto comum", /não aceita, neste serviço, combinar raciocínio/.test(e400?.message ?? ""), e400?.message);
    checar("401 do provedor: nao manda conferir a chave do usuario", /recusou o pedido \(401\)/.test(mensagemDeErro(401, '{"error":{"message":"bad key"}}', "orgao")));

    // Repeticao: so `lotado` e erro transitorio do provedor
    for (const [status, codigo] of [[500, "interno"], [404, "config"], [502, "provedor"], [504, "provedor"], [403, "origem"]] as const) {
      const x = cred(status, json(codigo, "m"));
      await lanca(() => conversar(x.f));
      checar(`${status} ${codigo} do repasse: uma unica chamada`, x.chamadas.length === 1, x.chamadas.length);
    }
    // 429 do provedor repassado pelo ia.php (sem codigo) com o Retry-After dele: o Agente espera esse tempo
    const p429 = espiao([{ status: 429, corpo: '{"error":{"message":"Rate limit reached"}}', tipo: "application/json", retryAfter: "1" }, {}]);
    const t429 = Date.now();
    const r429 = await conversar(p429.f);
    const espera429 = Date.now() - t429;
    checar("429 do provedor: repete honrando o Retry-After (1 s)", r429.texto === "ola" && p429.chamadas.length === 2 && espera429 >= 900 && espera429 < 1900, espera429);
    const p503 = espiao([{ status: 503, corpo: '{"error":{"message":"overloaded"}}', tipo: "application/json", retryAfter: "0" }, {}]);
    checar("5xx do provedor (sem codigo) repete", (await conversar(p503.f)).texto === "ola" && p503.chamadas.length === 2);

    // HTML: sessao so em 2xx/3xx/401/403; 5xx e erro do servidor web
    const h502 = espiao(Array.from({ length: 5 }, () => ({ status: 502, corpo: "<html><body>Bad Gateway</body></html>", tipo: "text/html" })));
    const eh = await lanca(() => conversar(h502.f));
    checar("HTML 502: nao e sessao, mensagem de servidor, sem repetir", eh !== null && !(eh instanceof ErroSessaoSei) && /servidor do SEI/.test(eh.message ?? "") && h502.chamadas.length === 1, eh?.message);
    const h403 = espiao([{ status: 403, corpo: "<html>login</html>", tipo: "text/html" }]);
    checar("HTML 403 e sessao", (await lanca(() => conversar(h403.f))) instanceof ErroSessaoSei);
    const h504m = espiao([{ status: 504, corpo: "<html>timeout</html>", tipo: "text/html" }]);
    const em = await lanca(() => listarModelos({ servico: "orgao", fetch: h504m.f }));
    checar("/models HTML 504: nao e sessao", em !== null && !(em instanceof ErroSessaoSei) && /servidor do SEI/.test(em.message ?? ""), em?.message);

    // Cache da lista de modelos
    const cm = espiao([{ corpo: JSON.stringify({ data: [{ id: "a", name: "A", imagem: true }] }), tipo: "application/json" }]);
    checar("aceitaImagem 2x: um unico /models", (await aceitaImagem({ servico: "orgao", modelo: "a", fetch: cm.f })) === true && (await aceitaImagem({ servico: "orgao", modelo: "a", fetch: cm.f })) === true && cm.chamadas.length === 1, cm.chamadas.length);
    const cf = espiao([{ status: 500, corpo: json("interno", "x"), tipo: "application/json" }, { corpo: JSON.stringify({ data: [{ id: "a", name: "A", imagem: true }] }), tipo: "application/json" }]);
    checar("falha da lista nao fica no cache", (await aceitaImagem({ servico: "orgao", modelo: "a", fetch: cf.f })) === null && (await aceitaImagem({ servico: "orgao", modelo: "a", fetch: cf.f })) === true && cf.chamadas.length === 2, cf.chamadas.length);

    // Seletor
    checar("seletor no modulo inclui orgao", servicosOferecidos(true).some(([id]) => id === "orgao"));

    // Chave
    const k = espiao([]);
    checar("conferirChave orgao: ok sem chamada", (await conferirChave({ chave: "", servico: "orgao", fetch: k.f })).ok === true && k.chamadas.length === 0);
  });

  checar("seletor fora do modulo nao oferece orgao", !servicosOferecidos(false).some(([id]) => id === "orgao") && servicosOferecidos(false).length === Object.keys(SERVICOS).length - 1);
  checar("seletor sem argumento, fora do modulo, nao oferece orgao", !servicosOferecidos().some(([id]) => id === "orgao"));

  // Fora do modulo, o servico antigo segue igual
  const o = espiao([]);
  await criarProvedor({ servico: "openrouter", chave: "k", modelo: "m", fetch: o.f }).conversar(PEDIDO, new AbortController().signal, () => {});
  const oc = o.chamadas[0];
  checar("openrouter segue igual", oc.url === "https://openrouter.ai/api/v1/chat/completions" && oc.cabecalhos.Authorization === "Bearer k" && "provider" in oc.corpo && oc.init.credentials === undefined);
}
