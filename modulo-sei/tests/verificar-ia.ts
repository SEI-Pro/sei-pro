// Repasse de IA (php/ia.php) contra um SEI falso (php -S com tests/php/sei-falso/SEI.php) e um provedor falso
// compativel OpenAI (servidor Node, SSE em pedacos com atraso, que registra o que recebeu).
import assert from "node:assert/strict";
import { type ChildProcess, spawn } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import http from "node:http";
import net from "node:net";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CHAVE = "sk-ORGAO-SEGREDO/xyz+987";
const SEGREDO_URL = "gw-segredo-da-query-555";
const CABECALHO_ORGAO = "cabecalho-do-orgao-123";
const SIGILO = "TEXTO-SIGILOSO-DO-PROCESSO";
const VERSAO_AZURE = "2024-10-21";

// ---------- arvore do SEI falso: <tmp>/web/SEI.php + <tmp>/web/modulos/seipro/{ia.php,MdSeiProIA.php}
const tmp = mkdtempSync(join(tmpdir(), "seipro-ia-"));
const web = join(tmp, "web");
const estado = join(tmp, "estado");
const modulo = join(web, "modulos", "seipro");
mkdirSync(modulo, { recursive: true });
mkdirSync(join(estado, "sessoes"), { recursive: true });
mkdirSync(join(estado, "temp"), { recursive: true });
copyFileSync(join(RAIZ, "tests", "php", "sei-falso", "SEI.php"), join(web, "SEI.php"));
copyFileSync(join(RAIZ, "php", "MdSeiProIA.php"), join(modulo, "MdSeiProIA.php"));
if (existsSync(join(RAIZ, "php", "ia.php"))) copyFileSync(join(RAIZ, "php", "ia.php"), join(modulo, "ia.php"));
writeFileSync(join(estado, "sessoes", "sessao-ana.json"), JSON.stringify({ id: 100, sigla: "ana", unidade: 7, siglaUnidade: "UNID-A" }));

const ARQ_USO = join(estado, "uso.log");
function lerEstado(nome: string): string {
  const arq = join(estado, nome);
  return existsSync(arq) ? readFileSync(arq, "utf8") : "";
}
function limparEstado(nome: string) {
  rmSync(join(estado, nome), { force: true });
}

// ---------- provedor falso
type Modo =
  | "stream"
  | "longo"
  | "erro401"
  | "erroBinario"
  | "erroOpenRouter"
  | "ecoaChave"
  | "erroGzip"
  | "streamGzip"
  | "erro407"
  | "erro429";
/** Retry-After do 429 do provedor falso ("" = sem o cabecalho). */
let retryAfterProvedor = "";
interface Recebido {
  metodo: string;
  url: string;
  cabecalhos: http.IncomingHttpHeaders;
  corpo: string;
  chegada: number;
  fim: number;
  fechou: boolean;
}
let modo: Modo = "stream";
const recebidos: Recebido[] = [];
const PEDACO_1 = 'data: {"choices":[{"delta":{"content":"Ola"}}]}\n\n';
const PEDACO_2 =
  'data: {"choices":[{"delta":{"content":" mundo"}}]}\n\ndata: {"choices":[],"usage":{"prompt_tokens":11,"completion_tokens":22}}\n\ndata: [DONE]\n\n';
const provedor = http.createServer((req, res) => {
  const r: Recebido = {
    metodo: req.method ?? "",
    url: req.url ?? "",
    cabecalhos: req.headers,
    corpo: "",
    chegada: Date.now(),
    fim: 0,
    fechou: false,
  };
  recebidos.push(r);
  res.on("close", () => {
    if (!res.writableFinished) r.fechou = true;
  });
  const partes: Buffer[] = [];
  req.on("data", (c: Buffer) => partes.push(c));
  req.on("end", () => {
    r.corpo = Buffer.concat(partes).toString("utf8");
    const extras = { "X-Provedor-Interno": "nao-repassar", "Set-Cookie": "provedor=1" };
    if (modo === "erro401") {
      res.writeHead(401, { "Content-Type": "application/json", ...extras });
      res.end(JSON.stringify({ error: { message: `Incorrect API key provided: ${CHAVE}. Url: /v1?key=${SEGREDO_URL}` } }));
    } else if (modo === "erro407") {
      res.writeHead(407, { "Content-Type": "text/html", "Proxy-Authenticate": 'Basic realm="proxy"', ...extras });
      res.end("<html>Proxy Authentication Required</html>");
    } else if (modo === "erro429") {
      res.writeHead(429, {
        "Content-Type": "application/json",
        ...(retryAfterProvedor ? { "Retry-After": retryAfterProvedor } : {}),
        ...extras,
      });
      res.end(JSON.stringify({ error: { message: "Rate limit reached for requests" } }));
    } else if (modo === "erroOpenRouter") {
      // Como a OpenRouter: id da organizacao no topo; a mensagem do provedor de baixo em metadata.raw.
      res.writeHead(400, { "Content-Type": "application/json", ...extras });
      res.end(
        JSON.stringify({
          error: {
            message: "Provider returned error",
            code: 400,
            metadata: { raw: JSON.stringify({ error: { message: "reasoning is not supported with tools" } }), provider_name: "Azure" },
          },
          user_id: "org_e2eOrganizacao",
        }),
      );
    } else if (modo === "erroBinario") {
      res.writeHead(400, { "Content-Type": "text/plain", ...extras });
      res.end(Buffer.concat([Buffer.from([0x66, 0xff, 0xfe, 0x20]), Buffer.from(`chave ${CHAVE} fim`)]));
    } else if (modo === "stream") {
      res.writeHead(200, { "Content-Type": "text/event-stream", ...extras });
      res.write(PEDACO_1);
      setTimeout(() => {
        r.fim = Date.now();
        res.end(PEDACO_2);
      }, 800);
    } else if (modo === "erroGzip") {
      res.writeHead(401, { "Content-Type": "application/json", "Content-Encoding": "gzip" });
      res.end(gzipSync(Buffer.from(JSON.stringify({ error: { message: `Incorrect API key provided: ${CHAVE} (gzip)` } }))));
    } else if (modo === "streamGzip") {
      res.writeHead(200, { "Content-Type": "text/event-stream", "Content-Encoding": "gzip" });
      res.end(gzipSync(Buffer.from(`data: {"choices":[{"delta":{"content":"gz ${CHAVE} fim"}}]}\n\ndata: [DONE]\n\n`)));
    } else if (modo === "ecoaChave") {
      // Provedor/gateway que ecoa a chave numa resposta de SUCESSO, partida entre dois pedacos.
      const eco =
        `data: {"choices":[{"delta":{"content":"eco ${CHAVE} fim"}}]}\n\n` +
        `data: {"choices":[{"delta":{"tool_calls":[{"function":{"arguments":"{\\"data\\":\\"${VERSAO_AZURE}\\"}"}}]}}]}\n\n`;
      const corte = eco.indexOf("SEGREDO") + 3;
      res.writeHead(200, { "Content-Type": "text/event-stream" });
      res.write(eco.slice(0, corte));
      setTimeout(() => res.end(`${eco.slice(corte)}data: [DONE]\n\n`), 150);
    } else {
      res.writeHead(200, { "Content-Type": "text/event-stream" });
      const t = setInterval(() => res.write(PEDACO_1), 100);
      const limite = setTimeout(() => res.end(), 15000);
      res.on("close", () => {
        clearInterval(t);
        clearTimeout(limite);
      });
    }
  });
});

function portaLivre(): Promise<number> {
  return new Promise((ok, falha) => {
    const s = net.createServer();
    s.once("error", falha);
    s.listen(0, "127.0.0.1", () => {
      const p = (s.address() as net.AddressInfo).port;
      s.close(() => ok(p));
    });
  });
}

async function esperar(cond: () => boolean, ms: number, oQue: string) {
  const ate = Date.now() + ms;
  while (!cond()) {
    if (Date.now() > ate) throw new Error(`tempo esgotado esperando: ${oQue}`);
    await new Promise((r) => setTimeout(r, 25));
  }
}

let php: ChildProcess | null = null;
let portaSei = 0;
let portaProvedor = 0;

function cfgPadrao(): Record<string, unknown> {
  return {
    Url: `http://127.0.0.1:${portaProvedor}/v1`,
    Chave: CHAVE,
    Modelos: { "gpt-a": { nome: "GPT A", imagem: true }, "gpt-b": { nome: "GPT B" } },
    ModeloPadrao: "gpt-a",
    Cabecalhos: { "X-Org": CABECALHO_ORGAO },
    LogUso: ARQ_USO,
  };
}
function configurar(ia: Record<string, unknown> | null, extra: Record<string, unknown> = {}) {
  writeFileSync(join(estado, "config.json"), JSON.stringify({ ...extra, MdSeiPro: ia === null ? {} : { IA: ia } }));
}

interface Resposta {
  status: number;
  cabecalhos: http.IncomingHttpHeaders;
  corpo: string;
  inicio: number;
  primeiro: number;
}
interface Opcoes {
  metodo?: string;
  cabecalhos?: Record<string, string>;
  corpo?: string;
  semContentLength?: boolean;
  /** ms depois do 1o pedaco em que o cliente derruba a conexao */
  abortarApos?: number;
}
function legitimos(): Record<string, string> {
  return {
    Cookie: "PHPSESSID=sessao-ana",
    "X-SEIPro-Agente": "1",
    "Sec-Fetch-Site": "same-origin",
    Origin: `http://127.0.0.1:${portaSei}`,
    "Content-Type": "application/json",
  };
}
function pedir(caminho: string, op: Opcoes = {}): Promise<Resposta> {
  return new Promise((ok, falha) => {
    const inicio = Date.now();
    const cab: Record<string, string> = { ...(op.cabecalhos ?? legitimos()) };
    if (op.corpo !== undefined && !op.semContentLength) cab["Content-Length"] = String(Buffer.byteLength(op.corpo));
    if (op.semContentLength) cab["Transfer-Encoding"] = "chunked";
    const req = http.request(
      {
        host: "127.0.0.1",
        port: portaSei,
        path: `/modulos/seipro/${caminho}`,
        method: op.metodo ?? (op.corpo ? "POST" : "GET"),
        headers: cab,
      },
      (res) => {
        const partes: Buffer[] = [];
        let primeiro = 0;
        const fim = () =>
          ok({ status: res.statusCode ?? 0, cabecalhos: res.headers, corpo: Buffer.concat(partes).toString("latin1"), inicio, primeiro });
        res.on("data", (c: Buffer) => {
          if (!primeiro) {
            primeiro = Date.now();
            if (op.abortarApos !== undefined) {
              setTimeout(() => {
                req.destroy();
                fim();
              }, op.abortarApos);
            }
          }
          partes.push(c);
        });
        res.on("end", fim);
        res.on("error", () => {});
      },
    );
    req.on("error", (e) => (op.abortarApos !== undefined ? undefined : falha(e)));
    if (op.corpo !== undefined) req.write(op.corpo);
    req.end();
  });
}
function corpoChat(extra: Record<string, unknown> = {}): string {
  return JSON.stringify({
    model: "gpt-b",
    messages: [{ role: "user", content: SIGILO }],
    tools: [{ type: "function", function: { name: "f", parameters: { type: "object", properties: {} } } }],
    stream: false,
    provider: { data_collection: "deny" },
    plugins: [],
    user: "x",
    ...extra,
  });
}
function json(r: Resposta): { error: { message: string; codigo: string } } {
  return JSON.parse(r.corpo);
}
function semSegredo(texto: string, onde: string) {
  assert.ok(!texto.includes(CHAVE), `${onde}: tem a chave`);
  assert.ok(!texto.includes("SEGREDO"), `${onde}: tem pedaco da chave`);
  assert.ok(!texto.includes(SEGREDO_URL), `${onde}: tem o segredo de ParametrosUrl`);
  assert.ok(!texto.includes(CABECALHO_ORGAO), `${onde}: tem o cabecalho do orgao`);
}
function semCabecalhosDoProvedor(r: Resposta, onde: string) {
  assert.equal(r.cabecalhos["x-provedor-interno"], undefined, `${onde}: repassou cabecalho do provedor`);
  assert.ok(!String(r.cabecalhos["set-cookie"] ?? "").includes("provedor"), `${onde}: repassou Set-Cookie do provedor`);
}

async function testes() {
  // ---------- sem login: 401 sem tocar no provedor
  configurar(cfgPadrao());
  const semCookie = legitimos();
  delete semCookie.Cookie;
  let r = await pedir("ia.php/chat/completions", { corpo: corpoChat(), cabecalhos: semCookie });
  assert.equal(r.status, 401, `sem login: ${r.status} ${r.corpo}`);
  assert.equal(json(r).error.codigo, "sessao");
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat(), cabecalhos: { ...legitimos(), Cookie: "PHPSESSID=nao-existe" } });
  assert.equal(r.status, 401, "sessao desconhecida: 401");
  r = await pedir("ia.php/models", { cabecalhos: semCookie });
  assert.equal(r.status, 401, "models sem login: 401");
  assert.equal(recebidos.length, 0, "sem login: o provedor nao pode receber nada");

  // ---------- origem
  const semAgente = legitimos();
  delete semAgente["X-SEIPro-Agente"];
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat(), cabecalhos: semAgente });
  assert.equal(r.status, 403, "sem X-SEIPro-Agente: 403");
  assert.equal(json(r).error.codigo, "origem");
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat(), cabecalhos: { ...legitimos(), "X-SEIPro-Agente": "0" } });
  assert.equal(r.status, 403, "X-SEIPro-Agente diferente de 1: 403");
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat(), cabecalhos: { ...legitimos(), "Sec-Fetch-Site": "cross-site" } });
  assert.equal(r.status, 403, "Sec-Fetch-Site cross-site: 403");
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat(), cabecalhos: { ...legitimos(), "Sec-Fetch-Site": "same-site" } });
  assert.equal(r.status, 403, "Sec-Fetch-Site same-site: 403");
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat(), cabecalhos: { ...legitimos(), Origin: "https://mal.example" } });
  assert.equal(r.status, 403, "Origin de outro site: 403");
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat(), cabecalhos: { ...legitimos(), Origin: "null" } });
  assert.equal(r.status, 403, "Origin null: 403");
  r = await pedir("ia.php/models", { cabecalhos: { ...legitimos(), Origin: `http://127.0.0.1:${portaSei + 1}` } });
  assert.equal(r.status, 403, "Origin com outra porta: 403");
  // Proxy reverso que reescreve o Host (nginx proxy_pass) e nao manda X-Forwarded-Host: vale a origem da URL do SEI
  configurar(cfgPadrao(), { SEI: { URL: "https://sei.orgao.gov.br/sei" } });
  const atrasDoProxy = { ...legitimos(), Host: "backend-interno:8080" };
  r = await pedir("ia.php/models", { cabecalhos: { ...atrasDoProxy, Origin: "https://sei.orgao.gov.br" } });
  assert.equal(r.status, 200, `Host reescrito, Origin = URL do SEI: ${r.status} ${r.corpo}`);
  r = await pedir("ia.php/models", { cabecalhos: { ...atrasDoProxy, Origin: "https://sei.orgao.gov.br:443" } });
  assert.equal(r.status, 200, "Origin = URL do SEI com a porta padrao explicita");
  r = await pedir("ia.php/models", { cabecalhos: { ...atrasDoProxy, Origin: "https://mal.example" } });
  assert.equal(r.status, 403, "Host reescrito, Origin de outro site: 403");
  r = await pedir("ia.php/models", { cabecalhos: { ...atrasDoProxy, Origin: "http://sei.orgao.gov.br" } });
  assert.equal(r.status, 403, "Origin com esquema diferente do da URL do SEI: 403");
  r = await pedir("ia.php/models", { cabecalhos: { ...atrasDoProxy, Origin: "https://sei.orgao.gov.br:8443" } });
  assert.equal(r.status, 403, "Origin com porta diferente da URL do SEI: 403");
  r = await pedir("ia.php/models", { cabecalhos: { ...atrasDoProxy, Origin: "https://sei.orgao.gov.br", "Sec-Fetch-Site": "cross-site" } });
  assert.equal(r.status, 403, "URL do SEI nao afrouxa o Sec-Fetch-Site");
  const semAgente2 = { ...atrasDoProxy, Origin: "https://sei.orgao.gov.br" } as Record<string, string>;
  delete semAgente2["X-SEIPro-Agente"];
  r = await pedir("ia.php/models", { cabecalhos: semAgente2 });
  assert.equal(r.status, 403, "URL do SEI nao dispensa o X-SEIPro-Agente");
  configurar(cfgPadrao());
  assert.equal(recebidos.length, 0, "origem recusada: o provedor nao pode receber nada");

  // ---------- config, caminhos e metodos
  configurar(null);
  r = await pedir("ia.php/models");
  assert.equal(r.status, 404, "sem IA: 404");
  assert.equal(json(r).error.codigo, "config");
  configurar(cfgPadrao());
  r = await pedir("ia.php/models");
  assert.equal(r.status, 200, `models: ${r.status} ${r.corpo}`);
  assert.match(String(r.cabecalhos["content-type"]), /application\/json/);
  const modelos = JSON.parse(r.corpo);
  assert.deepEqual(
    modelos.data.map((m: { id: string }) => m.id),
    ["gpt-a", "gpt-b"],
  );
  assert.ok(!r.corpo.includes("127.0.0.1") && !r.corpo.includes("Url") && !r.corpo.includes("Chave"), "models sem Url/Chave");
  semSegredo(r.corpo + JSON.stringify(r.cabecalhos), "models");
  r = await pedir("ia.php?op=models");
  assert.equal(r.status, 200, "models por ?op=models");
  r = await pedir("ia.php/models", { metodo: "POST", corpo: "{}" });
  assert.equal(r.status, 405, "POST em models: 405");
  r = await pedir("ia.php/chat/completions");
  assert.equal(r.status, 405, "GET em chat: 405");
  r = await pedir("ia.php/embeddings", { corpo: "{}" });
  assert.equal(r.status, 404, "caminho fora da lista: 404");
  r = await pedir("ia.php/chat/completions/../../x", { corpo: "{}" });
  assert.equal(r.status, 404, "caminho com ..: 404");
  r = await pedir("ia.php", { corpo: "{}" });
  assert.equal(r.status, 404, "sem caminho nem op: 404");
  r = await pedir("ia.php/chat/completions", { corpo: "nao e json" });
  assert.equal(r.status, 400, "corpo nao JSON: 400");
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat({ model: "proibido" }) });
  assert.equal(r.status, 400, "modelo fora da lista: 400");
  assert.equal(json(r).error.codigo, "modelo");
  assert.equal(recebidos.length, 0, "recusas antes do repasse: o provedor nao recebeu nada");

  // ---------- chat em streaming
  limparEstado("sessao.log");
  limparEstado("uso.log");
  modo = "stream";
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 200, `chat: ${r.status} ${r.corpo}`);
  assert.equal(recebidos.length, 1, "chat: uma chamada ao provedor");
  const p = recebidos[0];
  assert.ok(r.primeiro > 0 && r.primeiro < p.fim, `1o pedaco (${r.primeiro}) antes do provedor terminar (${p.fim})`);
  assert.ok(r.primeiro - r.inicio < 700, `1o pedaco demorou ${r.primeiro - r.inicio} ms`);
  assert.equal(r.corpo, PEDACO_1 + PEDACO_2, "corpo SSE repassado sem alteracao");
  assert.match(String(r.cabecalhos["content-type"]), /^text\/event-stream/);
  assert.match(String(r.cabecalhos["cache-control"]), /no-cache/);
  assert.equal(r.cabecalhos["x-accel-buffering"], "no");
  semCabecalhosDoProvedor(r, "chat");
  semSegredo(r.corpo + JSON.stringify(r.cabecalhos), "chat");
  assert.equal(p.metodo, "POST");
  assert.equal(p.url, "/v1/chat/completions");
  assert.equal(p.cabecalhos.authorization, `Bearer ${CHAVE}`);
  assert.equal(p.cabecalhos["x-org"], CABECALHO_ORGAO, "Cabecalhos do orgao");
  assert.equal(p.cabecalhos.cookie, undefined, "cookie do SEI nao vai ao provedor");
  assert.equal(p.cabecalhos["x-seipro-agente"], undefined, "cabecalho do navegador nao vai ao provedor");
  assert.equal(p.cabecalhos.origin, undefined, "Origin do navegador nao vai ao provedor");
  const enviado = JSON.parse(p.corpo);
  assert.deepEqual(Object.keys(enviado).sort(), ["messages", "model", "stream", "stream_options", "tools"]);
  assert.equal(enviado.model, "gpt-b");
  assert.equal(enviado.stream, true);
  assert.deepEqual(enviado.stream_options, { include_usage: true });
  assert.ok(p.corpo.includes('"properties":{}'), `objeto vazio continua objeto: ${p.corpo}`);
  // sessao liberada antes de abrir a conexao com o provedor; e nunca gravada
  const fechamentos = lerEstado("sessao.log")
    .split("\n")
    .filter((l) => l.startsWith("close "))
    .map((l) => Number(l.slice(6)));
  assert.ok(fechamentos.length > 0 && fechamentos[0] <= p.chegada, `sessao fechada (${fechamentos[0]}) antes do provedor (${p.chegada})`);
  assert.ok(!lerEstado("sessao.log").includes("write"), "o ia.php nao grava a sessao do SEI");
  // registro de uso: uma linha, sem conteudo nem chave
  const uso = lerEstado("uso.log");
  assert.equal(uso.split("\n").filter(Boolean).length, 1, `uma linha de uso: ${uso}`);
  const col = uso.trimEnd().split("\t");
  assert.equal(col.length, 8, `8 colunas: ${uso}`);
  assert.deepEqual([col[1], col[2], col[3], col[4], col[5], col[7]], ["ana", "UNID-A", "gpt-b", "11", "22", "200"]);
  assert.ok(!uso.includes(SIGILO), "uso sem conteudo");
  semSegredo(uso, "uso");

  // ---------- api-key + ParametrosUrl
  configurar({ ...cfgPadrao(), Autenticacao: "api-key", ParametrosUrl: { "api-version": "2024-10-21", key: SEGREDO_URL } });
  recebidos.length = 0;
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 200, "api-key: 200");
  assert.equal(recebidos[0].cabecalhos["api-key"], CHAVE, "cabecalho api-key");
  assert.equal(recebidos[0].cabecalhos.authorization, undefined, "api-key: sem Authorization");
  assert.equal(recebidos[0].url, `/v1/chat/completions?api-version=2024-10-21&key=${SEGREDO_URL}`, "ParametrosUrl na query");

  // ---------- chave ecoada numa resposta de sucesso, partida entre pedacos: tambem sai redigida
  modo = "ecoaChave";
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 200, "eco: 200");
  semSegredo(r.corpo, "streaming com a chave ecoada");
  assert.ok(Buffer.from(r.corpo, "latin1").toString("utf8").includes("eco [chave do órgão] fim"), `eco redigido: ${r.corpo}`);
  assert.ok(r.corpo.endsWith("data: [DONE]\n\n"), "eco: fluxo completo");
  // Azure: api-version (nao sigiloso) igual a uma data num argumento de ferramenta passa intacto no fluxo
  assert.ok(r.corpo.includes(`{\\"data\\":\\"${VERSAO_AZURE}\\"}`), `argumento de ferramenta alterado: ${r.corpo}`);

  // ---------- provedor comprimido: pedimos identity; se comprimir assim mesmo, o cURL descomprime antes da redacao
  modo = "erroGzip";
  recebidos.length = 0;
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(recebidos[0].cabecalhos["accept-encoding"], "identity", "pedido ao provedor com Accept-Encoding: identity");
  assert.equal(r.status, 401, `erro gzip: ${r.status}`);
  assert.ok(r.corpo.includes("Incorrect API key provided") && r.corpo.includes("(gzip)"), `erro gzip descomprimido: ${r.corpo}`);
  assert.equal(r.cabecalhos["content-encoding"], undefined, "erro gzip: sem Content-Encoding");
  semSegredo(r.corpo, "erro gzip");
  modo = "streamGzip";
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 200, "stream gzip: 200");
  assert.ok(Buffer.from(r.corpo, "latin1").toString("utf8").includes("gz [chave do \u00f3rg\u00e3o] fim"), `stream gzip: ${r.corpo}`);
  assert.equal(r.cabecalhos["content-encoding"], undefined, "stream gzip: sem Content-Encoding");
  semSegredo(r.corpo, "stream gzip");

  // ---------- erro do provedor: mesmo status, corpo sem a chave, sem cabecalhos do provedor
  modo = "erro401";
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 401, `erro 401 do provedor: ${r.status}`);
  assert.ok(r.corpo.includes("Incorrect API key provided"), "texto do erro repassado");
  assert.ok(Buffer.from(r.corpo, "latin1").toString("utf8").includes("[chave do órgão]"), "marca no lugar da chave");
  semSegredo(r.corpo + JSON.stringify(r.cabecalhos), "erro 401");
  semCabecalhosDoProvedor(r, "erro 401");
  modo = "erroBinario";
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 400, "erro com corpo UTF-8 invalido: mesmo status");
  assert.ok(r.corpo.includes("fim"), `erro com UTF-8 invalido ainda tem corpo: ${r.corpo}`);
  semSegredo(r.corpo, "erro binario");
  semCabecalhosDoProvedor(r, "erro binario");
  // do erro JSON do provedor so vai a mensagem (e code): nada do id da organizacao, do metadata, do provider_name
  modo = "erroOpenRouter";
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 400, "erro OpenRouter: mesmo status");
  assert.match(String(r.cabecalhos["content-type"]), /^application\/json/);
  assert.deepEqual(
    JSON.parse(r.corpo),
    { error: { message: "Provider returned error: reasoning is not supported with tools", code: 400 } },
    `erro OpenRouter enxuto: ${r.corpo}`,
  );
  semCabecalhosDoProvedor(r, "erro OpenRouter");

  // ---------- provedor fora do ar: 502, sem detalhes de rede
  configurar({ ...cfgPadrao(), Url: `http://127.0.0.1:${await portaLivre()}/v1` });
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 502, `provedor fora do ar: ${r.status} ${r.corpo}`);
  assert.ok(!r.corpo.includes("127.0.0.1"), "502 sem endereco do provedor");

  // ---------- tamanho: Content-Length e corpo sem Content-Length (chunked)
  configurar({ ...cfgPadrao(), TamanhoMaximo: 1 });
  recebidos.length = 0;
  const grande = corpoChat({ messages: [{ role: "user", content: "x".repeat(1_200_000) }] });
  r = await pedir("ia.php/chat/completions", { corpo: grande });
  assert.equal(r.status, 413, `corpo grande: ${r.status}`);
  assert.equal(json(r).error.codigo, "tamanho");
  r = await pedir("ia.php/chat/completions", { corpo: grande, semContentLength: true });
  assert.equal(r.status, 413, `corpo grande sem Content-Length: ${r.status}`);
  // sem Content-Length e muito maior que a memoria do PHP (memory_limit=32M no php -S): so a leitura limitada salva
  r = await pedir("ia.php/chat/completions", { corpo: "x".repeat(48 * 1048576), semContentLength: true });
  assert.equal(r.status, 413, `corpo enorme sem Content-Length (leitura limitada): ${r.status}`);
  assert.equal(recebidos.length, 0, "413: o provedor nao recebeu nada");

  // ---------- simultaneas: a 3a do mesmo usuario e 429; desconexao fecha o provedor e devolve a vaga
  configurar(cfgPadrao());
  limparEstado("uso.log");
  modo = "longo";
  const r1 = pedir("ia.php/chat/completions", { corpo: corpoChat(), abortarApos: 1200 });
  const r2 = pedir("ia.php/chat/completions", { corpo: corpoChat(), abortarApos: 1200 });
  await esperar(() => recebidos.length === 2, 5000, "duas chamadas no provedor");
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 429, `3a simultanea: ${r.status} ${r.corpo}`);
  assert.equal(r.cabecalhos["retry-after"], "5");
  assert.equal(json(r).error.codigo, "lotado");
  assert.equal(recebidos.length, 2, "429: o provedor nao recebeu a 3a");
  const [a1, a2] = await Promise.all([r1, r2]);
  assert.equal(a1.status, 200);
  assert.equal(a2.status, 200);
  await esperar(() => recebidos.every((x) => x.fechou), 5000, "o provedor ver a conexao fechada apos a desconexao do navegador");
  // as duas vagas voltaram
  await esperar(() => lerEstado("uso.log").split("\n").filter(Boolean).length >= 2, 5000, "registro das desconectadas");
  const b1 = pedir("ia.php/chat/completions", { corpo: corpoChat(), abortarApos: 100 });
  const b2 = pedir("ia.php/chat/completions", { corpo: corpoChat(), abortarApos: 100 });
  const [c1, c2] = await Promise.all([b1, b2]);
  assert.deepEqual([c1.status, c2.status], [200, 200], "vagas devolvidas apos a desconexao");
  await esperar(() => recebidos.every((x) => x.fechou), 5000, "provedor fechado (2a rodada)");
  assert.ok(lerEstado("uso.log").includes("\t499\n"), `desconexao registrada como 499: ${lerEstado("uso.log")}`);

  // ---------- versao do SEI: antes do 5.0 a IA fica indisponivel (404 config) e a sessao nem e tocada
  recebidos.length = 0;
  for (const versaoSei of ["4.1.5", "4.0.0", ""]) {
    configurar(cfgPadrao(), { versaoSei });
    limparEstado("getinstance.log");
    r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
    assert.equal(r.status, 404, `SEI "${versaoSei}": chat ${r.status} ${r.corpo}`);
    assert.equal(json(r).error.codigo, "config", `SEI "${versaoSei}": codigo config`);
    r = await pedir("ia.php?op=models");
    assert.equal(r.status, 404, `SEI "${versaoSei}": models ${r.status}`);
    assert.equal(json(r).error.codigo, "config");
    assert.equal(lerEstado("getinstance.log"), "", `SEI "${versaoSei}": SessaoSEI::getInstance nao pode ser chamada`);
  }
  assert.equal(recebidos.length, 0, "SEI anterior ao 5: o provedor nao recebeu nada");
  configurar(cfgPadrao(), { versaoSei: "5.1.0" });
  r = await pedir("ia.php?op=models");
  assert.equal(r.status, 200, `SEI 5.1.0: models ${r.status}`);

  // ---------- SessaoSEI sem a API conferida: 500 interno com uma linha no LogSEI (nao 401 "sessao")
  configurar(cfgPadrao(), { sessaoSemMetodo: true });
  limparEstado("logsei.log");
  recebidos.length = 0;
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 500, `sessao sem metodo: ${r.status} ${r.corpo}`);
  assert.equal(json(r).error.codigo, "interno");
  const logApi = lerEstado("logsei.log").split("\n").filter(Boolean);
  assert.equal(logApi.length, 1, `uma linha no LogSEI: ${logApi.join(" | ")}`);
  assert.match(logApi[0], /isBolUsuarioLogado/);
  assert.equal(recebidos.length, 0, "sessao sem metodo: o provedor nao recebeu nada");

  // ---------- metade solta de par UTF-16 (emoji cortado no historico): vai ao provedor como U+FFFD, sem 400
  configurar(cfgPadrao());
  modo = "stream";
  recebidos.length = 0;
  const alta = String.fromCharCode(0xd83d);
  const corpoSolto = corpoChat({
    messages: [
      { role: "user", content: `antes ${alta}` },
      { role: "assistant", content: "ok" },
    ],
  });
  assert.ok(corpoSolto.includes("\\ud83d"), "o JSON do navegador leva o escape da metade solta");
  r = await pedir("ia.php?op=chat", { corpo: corpoSolto }); // forma ?op= (a que o Agente usa)
  assert.equal(r.status, 200, `metade solta: ${r.status} ${r.corpo}`);
  assert.equal(recebidos.length, 1, "metade solta: repassado ao provedor");
  assert.equal(JSON.parse(recebidos[0].corpo).messages[0].content, `antes ${String.fromCharCode(0xfffd)}`, "metade solta vira U+FFFD");

  // ---------- 407 (proxy de saida pedindo autenticacao): 502 provedor, nunca 407 ao navegador
  modo = "erro407";
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 502, `407: ${r.status} ${r.corpo}`);
  assert.equal(json(r).error.codigo, "provedor");
  assert.match(json(r).error.message, /proxy de saída do SEI recusou a conexão \(autenticação exigida\)/);
  assert.equal(r.cabecalhos["proxy-authenticate"], undefined, "407: sem Proxy-Authenticate");

  // ---------- 429 do provedor: so o Retry-After (validado) acompanha o erro
  modo = "erro429";
  retryAfterProvedor = "7";
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 429, `429 do provedor: ${r.status}`);
  assert.equal(r.cabecalhos["retry-after"], "7", "Retry-After do provedor repassado");
  assert.ok(r.corpo.includes("Rate limit"), `corpo do 429: ${r.corpo}`);
  semCabecalhosDoProvedor(r, "429 do provedor");
  retryAfterProvedor = "Wed, 21 Oct 2015 07:28:00 GMT";
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.cabecalhos["retry-after"], "Wed, 21 Oct 2015 07:28:00 GMT", "Retry-After em data HTTP repassado");
  retryAfterProvedor = "logo mais";
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 429);
  assert.equal(r.cabecalhos["retry-after"], undefined, "Retry-After invalido nao passa");
  retryAfterProvedor = "";

  // ---------- LogUso que nao pode ser gravado: resposta normal, no maximo uma linha no LogSEI
  configurar({ ...cfgPadrao(), LogUso: join(estado, "nao-existe", "uso.log") });
  limparEstado("logsei.log");
  limparEstado("temp/seipro-ia-loguso.marca");
  modo = "stream";
  for (let i = 0; i < 2; i += 1) {
    r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
    assert.equal(r.status, 200, `LogUso sem gravar (${i + 1}): ${r.status} ${r.corpo}`);
    assert.equal(r.corpo, PEDACO_1 + PEDACO_2, "LogUso sem gravar: fluxo completo");
  }
  const logUso = lerEstado("logsei.log").split("\n").filter(Boolean);
  assert.equal(logUso.length, 1, `LogUso sem gravar: uma linha no LogSEI em duas chamadas: ${logUso.join(" | ")}`);
  assert.match(logUso[0], /registro de uso/);
  semSegredo(lerEstado("logsei.log"), "LogSEI do LogUso");
  limparEstado("logsei.log");

  // ---------- excecao: 500 curto, sem pilha, sem chave, sem caminho; nem no LogSEI
  configurar(cfgPadrao(), { lancar: true });
  r = await pedir("ia.php/chat/completions", { corpo: corpoChat() });
  assert.equal(r.status, 500, `excecao: ${r.status} ${r.corpo}`);
  assert.equal(json(r).error.codigo, "interno");
  semSegredo(r.corpo, "500");
  for (const proibido of ["#0", ".php", "Exception", "Stack", "LIXO", "falha lendo"]) {
    assert.ok(!r.corpo.includes(proibido), `500 com "${proibido}": ${r.corpo}`);
  }
  assert.ok(lerEstado("logsei.log").length > 0, "excecao registrada no LogSEI");
  semSegredo(lerEstado("logsei.log"), "LogSEI");

  // ---------- nada do que valida/desloga/redireciona no SEI real foi chamado
  assert.equal(lerEstado("proibido.log"), "", "o ia.php chamou algo que pode deslogar/redirecionar");
}

function pararPhp() {
  if (php?.pid && php.exitCode === null) {
    try {
      process.kill(-php.pid, "SIGKILL");
    } catch {
      // ja saiu
    }
  }
  php?.stdout?.destroy();
  php?.stderr?.destroy();
  php?.unref();
}

let saidaPhp = "";
try {
  portaProvedor = await new Promise<number>((ok) =>
    provedor.listen(0, "127.0.0.1", () => ok((provedor.address() as net.AddressInfo).port)),
  );
  portaSei = await portaLivre();
  // display_errors=1 de proposito: o ia.php tem de desliga-lo sozinho.
  php = spawn(
    "php",
    ["-d", "display_errors=1", "-d", "memory_limit=32M", "-d", "post_max_size=0", "-S", `127.0.0.1:${portaSei}`, "-t", web],
    {
      cwd: web,
      env: { ...process.env, PHP_CLI_SERVER_WORKERS: "8" },
      stdio: ["ignore", "pipe", "pipe"],
      // Grupo de processos proprio: os workers do php -S nao morrem com o SIGTERM so do pai.
      detached: true,
    },
  );
  process.on("exit", pararPhp);
  php.stdout?.on("data", (c: Buffer) => {
    saidaPhp += c.toString();
  });
  php.stderr?.on("data", (c: Buffer) => {
    saidaPhp += c.toString();
  });
  await esperar(() => saidaPhp.includes("started") || saidaPhp.includes("Development Server"), 5000, "php -S subir");
  await testes();
  console.log("OK: repasse de IA (ia.php)");
} catch (e) {
  if (saidaPhp) console.error(`--- saida do php -S ---\n${saidaPhp.split("\n").slice(-30).join("\n")}`);
  throw e;
} finally {
  pararPhp();
  provedor.closeAllConnections();
  provedor.close();
  rmSync(tmp, { recursive: true, force: true });
}
