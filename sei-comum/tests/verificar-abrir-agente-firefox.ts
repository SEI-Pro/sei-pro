import { ligarAbrirAgente } from "../src/ponte/abrirAgenteFirefox";
import { checar, secao } from "./util";

export function verificarAbrirAgenteFirefox(): void {
  secao("abrirAgente no Firefox (rele de fundo)");
  let ouvinte: ((msg: unknown, rem: { tab?: { id?: number; index?: number; windowId?: number } }) => void) | null = null;
  const abertas: unknown[] = [];
  ligarAbrirAgente({
    ouvirMensagens: (cb) => {
      ouvinte = cb;
    },
    abrirAba: (o) => abertas.push(o),
    urlPainel: "moz-extension://abc/html/agente.html",
  });
  const enviar = (msg: unknown, rem: { tab?: { id?: number; index?: number; windowId?: number } }) => ouvinte?.(msg, rem);
  enviar({ tipo: "abrirAgente" }, { tab: { id: 5, index: 2, windowId: 9 } });
  checar(
    "abrirAgente vindo de uma aba abre o painel numa aba ao lado dela",
    JSON.stringify(abertas) ===
      JSON.stringify([{ url: "moz-extension://abc/html/agente.html", openerTabId: 5, index: 3, windowId: 9 }]),
    abertas,
  );
  abertas.length = 0;
  enviar({ tipo: "abrirAgente" }, {});
  enviar({ tipo: "abrirPainel", aba: "historico" }, { tab: { id: 5 } });
  enviar("abrirAgente", { tab: { id: 5 } });
  enviar(null, { tab: { id: 5 } });
  checar("sem aba de origem, outro tipo ou mensagem que nao e objeto: nada abre", abertas.length === 0, abertas);
  enviar({ tipo: "abrirAgente" }, { tab: { id: 6 } });
  checar(
    "aba sem index nem janela: abre so com a url e o opener",
    JSON.stringify(abertas) === JSON.stringify([{ url: "moz-extension://abc/html/agente.html", openerTabId: 6 }]),
    abertas,
  );
}
