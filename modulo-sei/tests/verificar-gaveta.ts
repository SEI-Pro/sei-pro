/** Gaveta no lugar do painel lateral: DOM do linkedom, sessionStorage falso e a central real para o pedido de um quadro. */
import assert from "node:assert/strict";
import { parseHTML } from "linkedom";
import { CHAVE_GAVETA, criarGaveta, ID_GAVETA, registrarGaveta } from "../src/shim/background/gaveta";
import { instalarShim } from "../src/shim/instalar";
import { criarCentral } from "../src/shim/ponte/central";
import { ligarQuadro } from "../src/shim/ponte/quadro";
import { capturarWarn, JanelaFalsa, type Qualquer, StorageFalso } from "./apoio-ponte";

function montar(o: { sessao?: Qualquer; html?: string; largura?: number } = {}) {
  const { document, window } = parseHTML(o.html ?? "<!doctype html><html><head></head><body><p>SEI</p></body></html>");
  (window as Qualquer).innerWidth = o.largura ?? 1000;
  const sessao = o.sessao ?? new StorageFalso();
  const gravadas: string[] = [];
  const g = criarGaveta({
    doc: document as Qualquer,
    sessao,
    urlPainel: (aba) => `chrome-extension://x/html/painel.html#aba=${aba}`,
    gravarAbaDoPainel: async (aba) => void gravadas.push(aba),
  });
  const gaveta = () => document.getElementById(ID_GAVETA) as Qualquer;
  const tecla = (alvo: Qualquer, key: string, impedido = false) =>
    alvo.dispatchEvent(Object.assign(new (window as Qualquer).Event("keydown"), { key, defaultPrevented: impedido }));
  return { document, window: window as Qualquer, sessao, gravadas, g, gaveta, tecla };
}

const estado = (s: Qualquer) => JSON.parse(s.getItem(CHAVE_GAVETA));
const casos: Array<[string, () => void | Promise<void>]> = [];
const caso = (nome: string, fn: () => void | Promise<void>) => void casos.push([nome, fn]);

caso("abrir cria a gaveta com o iframe da aba", () => {
  const t = montar();
  t.g.abrir("projetos");
  const gav = t.gaveta();
  assert.ok(gav);
  assert.equal(t.document.querySelectorAll(`#${ID_GAVETA}`).length, 1);
  const quadros = gav.querySelectorAll("iframe");
  assert.equal(quadros.length, 1);
  assert.equal(quadros[0].getAttribute("src"), "chrome-extension://x/html/painel.html#aba=projetos");
  assert.equal(gav.querySelector(".seipro-gaveta-titulo").textContent, "SEI Pro");
  assert.equal(gav.querySelector("button").getAttribute("aria-label"), "Fechar");
  assert.equal(t.document.documentElement.style.marginRight, "400px");
  assert.deepEqual(estado(t.sessao), { aberta: true, aba: "projetos", largura: 400 });
  assert.deepEqual(t.gravadas, ["projetos"]);
});

caso("abrir de novo troca a aba sem recriar o iframe", () => {
  const t = montar();
  t.g.abrir("favoritos");
  const quadro = t.gaveta().querySelector("iframe");
  t.g.abrir("historico");
  assert.equal(t.document.querySelectorAll(`#${ID_GAVETA}`).length, 1);
  assert.equal(t.gaveta().querySelector("iframe"), quadro);
  assert.equal(quadro.getAttribute("src"), "chrome-extension://x/html/painel.html#aba=favoritos");
  assert.deepEqual(t.gravadas, ["favoritos", "historico"]);
  assert.equal(estado(t.sessao).aba, "historico");
});

caso("aba desconhecida vira favoritos", () => {
  const t = montar();
  t.g.abrir("agente");
  assert.match(t.gaveta().querySelector("iframe").getAttribute("src"), /#aba=favoritos$/);
  assert.deepEqual(t.gravadas, ["favoritos"]);
});

caso("X fecha e apaga o estado", () => {
  const t = montar();
  t.g.abrir("favoritos");
  t.gaveta().querySelector("button").click();
  assert.equal(t.gaveta(), null);
  assert.equal(t.sessao.getItem(CHAVE_GAVETA), null);
  assert.equal(t.document.documentElement.style.marginRight, "");
});

caso("Esc no documento de topo fecha e solta o ouvinte", () => {
  const t = montar();
  t.g.abrir("favoritos");
  t.tecla(t.document, "a");
  assert.ok(t.gaveta());
  t.tecla(t.document, "Escape");
  assert.equal(t.gaveta(), null);
  assert.equal(t.sessao.getItem(CHAVE_GAVETA), null);
  // ouvinte removido: reabrir e fechar de novo nao acumula nem lanca
  t.g.abrir("favoritos");
  t.tecla(t.document, "Escape");
  assert.equal(t.gaveta(), null);
});

caso("Esc no documento do iframe da gaveta fecha; ao fechar o ouvinte sai", () => {
  const t = montar();
  t.g.abrir("favoritos");
  const interno = parseHTML("<html><body></body></html>");
  let removidos = 0;
  const original = interno.document.removeEventListener.bind(interno.document);
  interno.document.removeEventListener = ((...a: Qualquer[]) => {
    removidos++;
    return (original as Qualquer)(...a);
  }) as Qualquer;
  const quadro = t.gaveta().querySelector("iframe");
  Object.defineProperty(quadro, "contentDocument", { value: interno.document, configurable: true });
  quadro.dispatchEvent(new t.window.Event("load"));
  interno.document.dispatchEvent(Object.assign(new interno.window.Event("keydown"), { key: "Escape" }));
  assert.equal(t.gaveta(), null);
  // os dois ouvintes do documento do painel: keydown (Esc) e load capturado (iframes de app criados depois)
  assert.equal(removidos, 2);
});

// O painel (painel.html) mostra cada aba num iframe proprio: o foco do usuario fica quase sempre no app (lista de
// Monitorados, Historico...), e o keydown de la nao chega ao documento do painel.
function painelComApp(t: ReturnType<typeof montar>, appJaCarregado: boolean) {
  const painel = parseHTML("<html><body><iframe></iframe></body></html>");
  const app = parseHTML("<html><body><button>x</button><dialog open><input></dialog></body></html>");
  const ifrApp = painel.document.querySelector("iframe") as Qualquer;
  if (appJaCarregado) Object.defineProperty(ifrApp, "contentDocument", { value: app.document, configurable: true });
  const quadro = t.gaveta().querySelector("iframe");
  Object.defineProperty(quadro, "contentDocument", { value: painel.document, configurable: true });
  quadro.dispatchEvent(new t.window.Event("load"));
  const carregarApp = () => {
    Object.defineProperty(ifrApp, "contentDocument", { value: app.document, configurable: true });
    // O load de iframe nao borbulha; no navegador chega ao documento pela fase de captura, que o linkedom nao tem:
    // bubbles faz o evento passar pelo documento do painel do mesmo jeito.
    ifrApp.dispatchEvent(new painel.window.Event("load", { bubbles: true }));
  };
  const esc = (alvo: Qualquer) => alvo.dispatchEvent(Object.assign(new app.window.Event("keydown", { bubbles: true }), { key: "Escape" }));
  return { app, carregarApp, esc };
}

caso("Esc no app dentro do painel (iframe aninhado, ja carregado) fecha", () => {
  const t = montar();
  t.g.abrir("favoritos");
  const p = painelComApp(t, true);
  p.esc(p.app.document.querySelector("button"));
  assert.equal(t.gaveta(), null);
});

caso("Esc no app que o painel carrega depois (troca de aba) fecha", () => {
  const t = montar();
  t.g.abrir("favoritos");
  const p = painelComApp(t, false);
  p.carregarApp();
  p.esc(p.app.document.querySelector("button"));
  assert.equal(t.gaveta(), null);
});

caso("Esc dentro de um dialogo do app fecha so o dialogo, nao a gaveta", () => {
  const t = montar();
  t.g.abrir("favoritos");
  const p = painelComApp(t, true);
  p.esc(p.app.document.querySelector("dialog input"));
  assert.ok(t.gaveta());
});

caso("restaurar remonta com aba e largura salvas", () => {
  const t1 = montar();
  t1.g.abrir("demandas");
  const t2 = montar({ sessao: t1.sessao });
  t2.g.restaurar();
  assert.ok(t2.gaveta());
  assert.match(t2.gaveta().querySelector("iframe").getAttribute("src"), /#aba=demandas$/);
  assert.equal(t2.document.documentElement.style.marginRight, "400px");
  assert.deepEqual(t2.gravadas, []);
  // sem estado: nada
  const t3 = montar();
  t3.g.restaurar();
  assert.equal(t3.gaveta(), null);
  // estado fechado ou ilegivel: nada
  const lixo = montar();
  lixo.sessao.setItem(CHAVE_GAVETA, "{nao e json");
  lixo.g.restaurar();
  assert.equal(lixo.gaveta(), null);
});

caso("restaurar espera o body existir e monta sem animacao", () => {
  const sessao = new StorageFalso();
  sessao.setItem(CHAVE_GAVETA, JSON.stringify({ aberta: true, aba: "historico", largura: 450 }));
  const t = montar({ sessao, html: "<!doctype html><html><head></head></html>" });
  Object.defineProperty(t.document, "body", { value: null, configurable: true });
  t.g.restaurar();
  assert.equal(t.gaveta(), null);
  const body = t.document.createElement("body");
  Object.defineProperty(t.document, "body", { value: body, configurable: true });
  t.document.documentElement.appendChild(body);
  t.document.dispatchEvent(new t.window.Event("DOMContentLoaded"));
  assert.ok(t.gaveta());
  assert.equal(t.gaveta().parentNode, body);
  assert.equal(t.document.documentElement.style.marginRight, "450px");
  assert.doesNotMatch(t.document.getElementById("seipro-gaveta-estilo")?.textContent ?? "", /transition|animation/);
});

caso("largura limitada a [320, 60%]", () => {
  const largo = montar({ largura: 1000 });
  largo.sessao.setItem(CHAVE_GAVETA, JSON.stringify({ aberta: true, aba: "favoritos", largura: 900 }));
  largo.g.restaurar();
  assert.equal(largo.document.documentElement.style.marginRight, "600px");
  const fino = montar({ largura: 1000 });
  fino.sessao.setItem(CHAVE_GAVETA, JSON.stringify({ aberta: true, aba: "favoritos", largura: 100 }));
  fino.g.restaurar();
  assert.equal(fino.document.documentElement.style.marginRight, "320px");
  // janela estreita: o minimo vence os 60% (400 * 0,6 = 240 < 320)
  const estreita = montar({ largura: 400 });
  estreita.g.abrir("favoritos");
  assert.equal(estreita.document.documentElement.style.marginRight, "320px");
  const minima = montar({ largura: 300 });
  minima.g.abrir("favoritos");
  assert.equal(minima.document.documentElement.style.marginRight, "320px");
});

caso("arrastar a alca captura o ponteiro, ignora o documento e grava ao soltar", () => {
  const t = montar({ largura: 1000 });
  t.g.abrir("favoritos");
  const alca = t.gaveta().querySelector(".seipro-gaveta-alca");
  const capturas: string[] = [];
  alca.setPointerCapture = (id: number) => void capturas.push(`captura:${id}`);
  alca.releasePointerCapture = (id: number) => void capturas.push(`solta:${id}`);
  const ev = (tipo: string, p: object) => Object.assign(new t.window.Event(tipo), p);
  alca.dispatchEvent(ev("pointerdown", { clientX: 600, pointerId: 3 }));
  assert.deepEqual(capturas, ["captura:3"]);
  assert.ok(t.gaveta().classList.contains("seipro-arrastando"));
  // evento no documento (sem captura) nao move: o que vale e o que chega a alca
  t.document.dispatchEvent(ev("pointermove", { clientX: 100 }));
  assert.equal(t.document.documentElement.style.marginRight, "400px");
  alca.dispatchEvent(ev("pointermove", { clientX: 500 }));
  assert.equal(t.document.documentElement.style.marginRight, "500px");
  alca.dispatchEvent(ev("pointermove", { clientX: 0 }));
  assert.equal(t.document.documentElement.style.marginRight, "600px");
  alca.dispatchEvent(ev("pointerup", {}));
  assert.deepEqual(capturas, ["captura:3", "solta:3"]);
  assert.ok(!t.gaveta().classList.contains("seipro-arrastando"));
  assert.equal(estado(t.sessao).largura, 600);
  // depois de soltar, mover nao muda mais
  alca.dispatchEvent(ev("pointermove", { clientX: 800 }));
  assert.equal(t.document.documentElement.style.marginRight, "600px");
  // pointercancel tambem encerra e grava
  alca.dispatchEvent(ev("pointerdown", { pointerId: 4 }));
  alca.dispatchEvent(ev("pointermove", { clientX: 700 }));
  alca.dispatchEvent(ev("pointercancel", {}));
  assert.ok(!t.gaveta().classList.contains("seipro-arrastando"));
  assert.equal(estado(t.sessao).largura, 320);
});

caso("redimensionar a janela reaplica os limites; fechar solta o ouvinte", () => {
  const t = montar({ largura: 1000 });
  t.g.abrir("favoritos");
  t.g.abrir("favoritos");
  t.window.innerWidth = 500; // 60% = 300 < 320: fica no minimo
  t.window.dispatchEvent(new t.window.Event("resize"));
  assert.equal(t.document.documentElement.style.marginRight, "320px");
  assert.equal(estado(t.sessao).largura, 320);
  t.g.fechar();
  t.window.innerWidth = 2000;
  t.window.dispatchEvent(new t.window.Event("resize"));
  assert.equal(t.document.documentElement.style.marginRight, "");
  assert.equal(t.sessao.getItem(CHAVE_GAVETA), null);
});

caso("Esc ja tratado (defaultPrevented) nao fecha", () => {
  const t = montar();
  t.g.abrir("favoritos");
  t.tecla(t.document, "Escape", true);
  assert.ok(t.gaveta());
  t.tecla(t.document, "Escape");
  assert.equal(t.gaveta(), null);
});

caso("pedido vindo de um quadro iframe abre no topo", async () => {
  const t = montar();
  const sessaoCentral = new StorageFalso() as Qualquer;
  const central = criarCentral({ sessao: sessaoCentral, windowId: 7, canal: null });
  registrarGaveta(central, t.g);
  const topo = new JanelaFalsa();
  const filho = new JanelaFalsa();
  const erro = { atual: undefined };
  ligarQuadro({ janela: topo, central, papel: "pagina", url: "https://sei/topo", topo: true, erro });
  const api = ligarQuadro({ janela: filho, central, papel: "pagina", url: "https://sei/filho", topo: false, erro });
  const r = await api.sendMessage({ tipo: "abrirPainel", aba: "historico" });
  assert.deepEqual(r, { ok: true });
  assert.ok(t.gaveta());
  assert.match(t.gaveta().querySelector("iframe").getAttribute("src"), /#aba=historico$/);
  assert.deepEqual(t.gravadas, ["historico"]);
  // aba fora da lista pelo mesmo caminho
  await api.sendMessage({ tipo: "abrirPainel", aba: "xyz" });
  assert.deepEqual(t.gravadas, ["historico", "favoritos"]);
  topo.disparar("pagehide", { persisted: false });
  filho.disparar("pagehide", { persisted: false });
});

caso("sessionStorage que lanca: abre sem persistir, sem excecao", () => {
  const lanca = {
    getItem() {
      throw new Error("bloqueado");
    },
    setItem() {
      throw new Error("bloqueado");
    },
    removeItem() {
      throw new Error("bloqueado");
    },
  };
  const t = montar({ sessao: lanca });
  t.g.restaurar();
  assert.equal(t.gaveta(), null);
  t.g.abrir("projetos");
  assert.ok(t.gaveta());
  t.g.fechar();
  assert.equal(t.gaveta(), null);
});

// SEI 5: a area global (#divInfraAreaGlobal) tem a classe vw-100 do Bootstrap (width: 100vw !important) e ignora a
// margem do <html>; sem ceder a largura, a gaveta cobria a direita da barra do SEI (unidade, usuario, sair) e do conteudo.
caso("aberta, a area global do SEI (vw-100) cede a largura da gaveta; fechar desfaz", () => {
  const t = montar({ html: '<!doctype html><html><head></head><body><div id="divInfraAreaGlobal" class="vw-100"></div></body></html>' });
  t.g.abrir("favoritos");
  const raiz = t.document.documentElement;
  assert.ok(raiz.classList.contains("seipro-gaveta-aberta"));
  const css = t.document.getElementById("seipro-gaveta-estilo")?.textContent ?? "";
  assert.match(css, /html\.seipro-gaveta-aberta #divInfraAreaGlobal[^{]*\{[^}]*width:auto!important/);
  assert.match(css, /html\.seipro-gaveta-aberta body>\.vw-100[^{]*\{[^}]*width:auto!important/);
  t.g.fechar();
  assert.equal(raiz.classList.contains("seipro-gaveta-aberta"), false);
});

caso("restaurar tambem marca o <html> como aberto", () => {
  const sessao = new StorageFalso();
  sessao.setItem(CHAVE_GAVETA, JSON.stringify({ aberta: true, aba: "historico", largura: 400 }));
  const t = montar({ sessao });
  t.g.restaurar();
  assert.ok(t.document.documentElement.classList.contains("seipro-gaveta-aberta"));
});

// Dialogos do legado (jQuery UI, centralizados na janela inteira) e modais do SEI ficam por cima da gaveta; a barra
// do SEI 5 (#divInfraBarraSistemaPadrao, 1000) e o menu (div.infraBotaoMenu, 1001) ficam por baixo.
caso("z-index da gaveta: acima da barra do SEI, abaixo dos dialogos do SEI Pro e dos modais", () => {
  const t = montar();
  t.g.abrir("favoritos");
  const css = t.document.getElementById("seipro-gaveta-estilo")?.textContent ?? "";
  const z = Number(/#seipro-gaveta\{[^}]*z-index:(\d+)/.exec(css)?.[1]);
  assert.ok(z > 1001, `z-index ${z} deve ficar acima da barra e do menu do SEI`);
  assert.ok(z < 1040, `z-index ${z} deve ficar abaixo dos modais do Bootstrap (1040+), de .ui-dialog (99999) e do modalLink do SEI`);
});

// Quadro de topo com o shim de verdade (instalarShim), para ver onde a gaveta e ligada e restaurada.
const BASE = "/sei/modulos/seipro/";
function topoComShim(o: { caminho?: string; opener?: unknown; gavetaSalva?: boolean; ia?: boolean } = {}) {
  const { document } = parseHTML("<!doctype html><html><head></head><body><p>SEI</p></body></html>");
  const caminho = o.caminho ?? "/sei/controlador.php";
  const janela = new JanelaFalsa();
  const alvo: Qualquer = Object.assign(janela, {
    document,
    location: { href: `https://sei.gov${caminho}?acao=x`, pathname: caminho, origin: "https://sei.gov" },
    opener: o.opener ?? null,
  });
  if (o.ia !== undefined) alvo.SEIPRO_MODULO = { versao: "9.9.9", base: BASE, carregados: [], ia: o.ia };
  const sessao = new StorageFalso();
  if (o.gavetaSalva !== false) sessao.setItem(CHAVE_GAVETA, JSON.stringify({ aberta: true, aba: "historico", largura: 400 }));
  instalarShim(alvo, { base: BASE, manifesto: { version: "9.9.9" }, local: new StorageFalso() as Qualquer, sessao: sessao as Qualquer });
  // pagehide fecha a caixa (MessageChannel) do quadro; sem isso o processo do teste nao termina
  const sair = () => janela.disparar("pagehide", { persisted: false });
  return { alvo, document, sessao, sair, gaveta: () => document.getElementById(ID_GAVETA) };
}

caso("topo pagina sem opener restaura a gaveta salva", () => {
  const t = topoComShim();
  assert.ok(t.gaveta());
  t.sair();
});

// O Chrome copia o sessionStorage do opener para a janela aberta por window.open (editor do SEI, opcoes): a gaveta
// aberta na aba do SEI reaparecia ali.
caso("topo pagina aberto por janela do mesmo site nao restaura a gaveta", async () => {
  const t = topoComShim({ opener: { location: { origin: "https://sei.gov" } } });
  assert.equal(t.gaveta(), null);
  assert.equal(estado(t.sessao).aberta, true); // a copia da sessao fica como veio
  // pedido explicito do usuario na propria janela ainda abre
  assert.deepEqual(await t.alvo.chrome.runtime.sendMessage({ tipo: "abrirPainel", aba: "favoritos" }), { ok: true });
  assert.ok(t.gaveta());
  t.sair();
});

caso("topo pagina aberto por janela de outra origem restaura", () => {
  const outra = {
    location: {
      get origin() {
        throw new Error("SecurityError");
      },
    },
  };
  const t = topoComShim({ opener: outra });
  assert.ok(t.gaveta());
  t.sair();
});

caso("topo de app (ext/html) nao liga a gaveta: nem restaura nem abre por abrirPainel", async () => {
  const t = topoComShim({ caminho: `${BASE}ext/html/painel.html` });
  assert.equal(t.gaveta(), null);
  const cap = capturarWarn();
  try {
    assert.equal(await t.alvo.chrome.runtime.sendMessage({ tipo: "abrirPainel", aba: "favoritos" }), undefined);
  } finally {
    cap.restaurar();
  }
  assert.equal(t.gaveta(), null);
  assert.equal(t.document.getElementById("seipro-gaveta-estilo"), null);
  t.sair();
});

// Sem IA do orgao o Agente nao existe no modo modulo (fase 3): as entradas visiveis dele no legado (icone da barra do processo,
// icone da arvore, botao do editor) fazem postMessage ao topo que so o init_agente.js ouvia. O shim as esconde.
const SELETORES_AGENTE = [".iconPro_agenteia", "#iconAIActions", ".getPlataformAIButtom"];
caso("modo modulo: quadro pagina esconde as entradas do Agente de IA", () => {
  const t = topoComShim({ gavetaSalva: false });
  const css = t.document.getElementById("seipro-modulo-sem-agente")?.textContent ?? "";
  for (const sel of SELETORES_AGENTE) assert.ok(css.includes(sel), `${sel} escondido`);
  assert.match(css, /\{display:none!important\}/);
  t.sair();
});

caso("modo modulo com IA do orgao: as entradas do Agente ficam visiveis", () => {
  const t = topoComShim({ gavetaSalva: false, ia: true });
  assert.equal(t.document.getElementById("seipro-modulo-sem-agente"), null);
  t.sair();
});

caso("modo modulo com ia=false ou ausente: esconde as entradas do Agente", () => {
  for (const ia of [false, undefined]) {
    const t = topoComShim({ gavetaSalva: false, ia });
    assert.ok(t.document.getElementById("seipro-modulo-sem-agente"), `ia=${ia}`);
    t.sair();
  }
});

caso("app (ext/html) e pagina com a extensao de verdade: sem o estilo do Agente", () => {
  const app = topoComShim({ caminho: `${BASE}ext/html/favoritos.html`, gavetaSalva: false });
  assert.equal(app.document.getElementById("seipro-modulo-sem-agente"), null);
  app.sair();
  // agente.html (app) nunca leva o CSS, nem sem IA
  const agente = topoComShim({ caminho: `${BASE}ext/html/agente.html`, gavetaSalva: false, ia: false });
  assert.equal(agente.document.getElementById("seipro-modulo-sem-agente"), null);
  agente.sair();
  const { document } = parseHTML("<!doctype html><html><head></head><body></body></html>");
  const comExtensao: Qualquer = { chrome: { runtime: { id: "real" } }, document, addEventListener() {} };
  instalarShim(comExtensao, { base: BASE, manifesto: {}, local: new StorageFalso() as Qualquer, sessao: new StorageFalso() as Qualquer });
  assert.equal(document.getElementById("seipro-modulo-sem-agente"), null);
});

caso("gravarAbaDoPainel que rejeita nao lanca", async () => {
  const { document } = parseHTML("<html><head></head><body></body></html>");
  const g = criarGaveta({
    doc: document as Qualquer,
    sessao: new StorageFalso() as Qualquer,
    urlPainel: (a) => a,
    gravarAbaDoPainel: () => Promise.reject(new Error("sem sessao")),
  });
  g.abrir("favoritos");
  await new Promise((r) => setTimeout(r, 5));
  assert.ok(document.getElementById(ID_GAVETA));
});

for (const [nome, fn] of casos) {
  await fn();
  console.log(`ok: ${nome}`);
}
