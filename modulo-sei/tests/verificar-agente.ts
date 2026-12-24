/** Agente de IA em janela propria: abrirJanelaDoAgente e o tratador abrirAgente da central. */
import assert from "node:assert/strict";
import { parseHTML } from "linkedom";
import { abrirJanelaDoAgente, registrarAgente } from "../src/shim/background/agente";
import { instalarShim } from "../src/shim/instalar";
import type { Tratador } from "../src/shim/ponte/tipos";
import { JanelaFalsa, type Qualquer, StorageFalso } from "./apoio-ponte";

const URL_AGENTE = "/sei/modulos/seipro/ext/html/agente.html";
const AVISO = "Permita janelas pop-up do SEI para abrir o Agente de IA.";

function janela(devolve: unknown) {
  const chamadas: unknown[][] = [];
  return {
    chamadas,
    alvo: {
      screen: { availWidth: 1920, availHeight: 1000 },
      open: (...a: unknown[]) => {
        chamadas.push(a);
        return devolve;
      },
    },
  };
}

const GEOMETRIA = "popup,width=420,height=1000,left=1500,top=0";

// janela nova (about:blank): abre em branco com nome fixo e geometria na lateral direita, navega uma vez e foca
{
  let focou = 0;
  const navegou: string[] = [];
  const j = janela({
    focus: () => void focou++,
    location: { href: "about:blank", replace: (u: string) => void navegou.push(u) },
  });
  const avisos: string[] = [];
  abrirJanelaDoAgente(j.alvo, URL_AGENTE, (t) => avisos.push(t));
  assert.deepEqual(j.chamadas, [["", "seiProAgente", GEOMETRIA]]);
  assert.deepEqual(navegou, [URL_AGENTE]);
  assert.equal(focou, 1);
  assert.deepEqual(avisos, []);
}

// janela do Agente ja aberta (mostra o agente.html): nao navega de novo (a conversa fica), so foca
{
  let focou = 0;
  const navegou: string[] = [];
  const j = janela({
    focus: () => void focou++,
    location: { href: `https://sei.gov${URL_AGENTE}`, replace: (u: string) => void navegou.push(u) },
  });
  abrirJanelaDoAgente(j.alvo, URL_AGENTE, () => {});
  abrirJanelaDoAgente(j.alvo, URL_AGENTE, () => {});
  assert.deepEqual(navegou, []);
  assert.equal(focou, 2);
}

// acesso a location lanca (outra origem): nao navega, foca e nao avisa
{
  let focou = 0;
  const navegou: string[] = [];
  const j = janela({
    focus: () => void focou++,
    get location(): never {
      navegou.push("acessou");
      throw new Error("SecurityError");
    },
  });
  const avisos: string[] = [];
  abrirJanelaDoAgente(j.alvo, URL_AGENTE, (t) => avisos.push(t));
  assert.equal(focou, 1);
  assert.deepEqual(avisos, []);
  assert.deepEqual(navegou, ["acessou"]);
}

// popup bloqueado (null): aviso
{
  const j = janela(null);
  const avisos: string[] = [];
  abrirJanelaDoAgente(j.alvo, URL_AGENTE, (t) => avisos.push(t));
  assert.deepEqual(avisos, [AVISO]);
}

// open que lanca tambem vira aviso; sem screen usa valores padrao
{
  const avisos: string[] = [];
  abrirJanelaDoAgente(
    {
      open: () => {
        throw new Error("bloqueado");
      },
    },
    URL_AGENTE,
    (t) => avisos.push(t),
  );
  assert.deepEqual(avisos, [AVISO]);
  const j = janela({ focus() {} });
  abrirJanelaDoAgente({ open: j.alvo.open }, URL_AGENTE, () => {});
  assert.match(String(j.chamadas[0][2]), /^popup,width=420,height=\d+,left=\d+,top=0$/);
}

// tratador abrirAgente na central responde {ok:true}
{
  const tratadores = new Map<string, Tratador>();
  const j = janela({ focus() {} });
  registrarAgente({ tratar: (t: string, f: Tratador) => void tratadores.set(t, f) } as Qualquer, {
    janela: j.alvo,
    url: URL_AGENTE,
    aviso: () => {},
  });
  assert.deepEqual(await tratadores.get("abrirAgente")?.({ tipo: "abrirAgente" }, {} as Qualquer), { ok: true });
  assert.equal(j.chamadas.length, 1);
  assert.equal(j.chamadas[0][1], "seiProAgente");
}

// de ponta a ponta: chrome.runtime.sendMessage({tipo:"abrirAgente"}) no topo do SEI chama window.open com agente.html
{
  const BASE = "/sei/modulos/seipro/";
  const { document } = parseHTML("<!doctype html><html><head></head><body><p>SEI</p></body></html>");
  const jan = new JanelaFalsa();
  const chamadas: unknown[][] = [];
  const alvo: Qualquer = Object.assign(jan, {
    document,
    location: { href: "https://sei.gov/sei/controlador.php?acao=x", pathname: "/sei/controlador.php", origin: "https://sei.gov" },
    opener: null,
    screen: { availWidth: 1600, availHeight: 900 },
    open: (...a: unknown[]) => {
      chamadas.push(a);
      return null; // bloqueado
    },
    SEIPRO_MODULO: { versao: "9.9.9", base: BASE, carregados: [], ia: true },
  });
  instalarShim(alvo, {
    base: BASE,
    manifesto: { version: "9.9.9" },
    local: new StorageFalso() as Qualquer,
    sessao: new StorageFalso() as Qualquer,
  });
  assert.deepEqual(await alvo.chrome.runtime.sendMessage({ tipo: "abrirAgente" }), { ok: true });
  assert.deepEqual(chamadas, [["", "seiProAgente", "popup,width=420,height=900,left=1180,top=0"]]);
  // popup bloqueado: aviso no documento do topo
  const aviso = document.getElementById("seipro-modulo-aviso");
  assert.ok(aviso, "aviso no topo");
  assert.ok(String(aviso?.textContent).includes(AVISO));
  jan.disparar("pagehide", { persisted: false });
}

// o manifesto servido pelo shim nunca lista js/init_agente.js (garantia em execucao, nao so no build)
{
  const BASE = "/sei/modulos/seipro/";
  const { document } = parseHTML("<!doctype html><html><head></head><body></body></html>");
  const jan = new JanelaFalsa();
  const alvo: Qualquer = Object.assign(jan, {
    document,
    location: { href: "https://sei.gov/sei/controlador.php?acao=x", pathname: "/sei/controlador.php", origin: "https://sei.gov" },
    opener: null,
    SEIPRO_MODULO: { versao: "9.9.9", base: BASE, carregados: [], ia: true },
  });
  const manifesto = {
    version: "9.9.9",
    content_scripts: [
      { matches: ["a"], js: ["js/ponte-config.js"] },
      { matches: ["b"], js: ["js/init_agente.js"] },
      { matches: ["c"], js: ["js/x.js", "js/init_agente.js"], css: ["css/x.css"] },
    ],
  };
  instalarShim(alvo, { base: BASE, manifesto, local: new StorageFalso() as Qualquer, sessao: new StorageFalso() as Qualquer });
  const servido = alvo.chrome.runtime.getManifest();
  assert.ok(!JSON.stringify(servido).includes("init_agente.js"), "manifesto servido sem init_agente.js");
  assert.deepEqual(servido.content_scripts, [
    { matches: ["a"], js: ["js/ponte-config.js"] },
    { matches: ["c"], js: ["js/x.js"], css: ["css/x.css"] },
  ]);
  assert.equal(manifesto.content_scripts.length, 3, "o original nao muda");
  jan.disparar("pagehide", { persisted: false });
}

console.log("verificar-agente: ok");
