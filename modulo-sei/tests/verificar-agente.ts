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

// abre com nome fixo, geometria na lateral direita e foco
{
  let focou = 0;
  const j = janela({ focus: () => void focou++ });
  const avisos: string[] = [];
  abrirJanelaDoAgente(j.alvo, URL_AGENTE, (t) => avisos.push(t));
  assert.deepEqual(j.chamadas, [[URL_AGENTE, "seiProAgente", "popup,width=420,height=1000,left=1500,top=0"]]);
  assert.equal(focou, 1);
  assert.deepEqual(avisos, []);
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
  assert.deepEqual(chamadas, [[`${BASE}ext/html/agente.html`, "seiProAgente", "popup,width=420,height=900,left=1180,top=0"]]);
  // popup bloqueado: aviso no documento do topo
  const aviso = document.getElementById("seipro-modulo-aviso");
  assert.ok(aviso, "aviso no topo");
  assert.ok(String(aviso?.textContent).includes(AVISO));
  jan.disparar("pagehide", { persisted: false });
}

console.log("verificar-agente: ok");
