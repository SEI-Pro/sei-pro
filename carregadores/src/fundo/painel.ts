import { api } from "./api";

/******************************************************************************
 * Painel lateral (html/painel.html, abas Favoritos | Historico | Projetos | Agente): o botao
 * Favoritos da barra do SEI (js/init_favoritos.js) pede {tipo: "abrirPainel",
 * aba}, o icone dos projetos na arvore (js/init_projetos.js) pede a aba
 * "projetos" e o item "Agente de IA" do menu (js/init_agente.js) pede "abrirAgente".
 * O clique do usuario e o gesto que o Chrome exige para sidePanel.open; por
 * isso a chamada e feita direto no listener, ANTES de qualquer await. A aba
 * pedida vai para o storage.session como {aba, janela, t}: o painel le ao abrir
 * e, se ja estiver aberto, troca de aba pelo onChanged, mas so se a janela for
 * a dele (o storage.session e um so para todas as janelas).
 ******************************************************************************/
export function gravarAbaDoPainel(aba: string, janela?: number): void {
  if (!api.storage?.session) return;
  try {
    const p = api.storage.session.set({ painelAba: { aba, janela: typeof janela === "number" ? janela : null, t: Date.now() } });
    p?.catch?.(() => {
      /* sem sessao: o painel abre na aba padrao */
    });
  } catch {
    /* idem */
  }
}

interface Mensagem {
  tipo?: string;
  aba?: string;
  id?: unknown;
  modo?: unknown;
  nome?: unknown;
  descricao?: unknown;
}

/******************************************************************************
 * Escolher arquivo de sincronia (issue #186): o Chrome nao deixa o seletor de arquivo abrir
 * em iframe de outra origem, e os apps do SEI Pro rodam em iframe na pagina do SEI. O app pede
 * {tipo: "escolherArquivoEmJanela", id, modo, nome, descricao}; aqui abrimos html/escolher-arquivo.html
 * numa janela de nivel superior, onde o seletor funciona. A janela grava o handle no IndexedDB da
 * extensao e avisa o app (sei-comum/src/sincronia/escolhaPorJanela.ts). No Firefox nao ha seletor.
 ******************************************************************************/
function abrirJanelaDeEscolha(msg: Mensagem): void {
  if (typeof chrome === "undefined" || !chrome.windows?.create) return;
  const q = new URLSearchParams({
    id: String(msg.id || ""),
    modo: String(msg.modo || ""),
    nome: String(msg.nome || ""),
    descricao: String(msg.descricao || ""),
  });
  chrome.windows.create({
    url: chrome.runtime.getURL(`html/escolher-arquivo.html?${q.toString()}`),
    type: "popup",
    width: 520,
    height: 320,
    focused: true,
  });
}

const ABAS = ["historico", "projetos", "demandas"];

export function aoReceberMensagem(msg: Mensagem | null | undefined, sender: chrome.runtime.MessageSender): undefined {
  if (msg && msg.tipo === "escolherArquivoEmJanela") {
    abrirJanelaDeEscolha(msg);
    return;
  }
  if (!msg || (msg.tipo !== "abrirAgente" && msg.tipo !== "abrirPainel") || !sender || !sender.tab) return;
  const aba =
    msg.tipo === "abrirAgente" || msg.aba === "agente" ? "agente" : ABAS.includes(msg.aba as string) ? (msg.aba as string) : "favoritos";
  if (typeof chrome !== "undefined" && chrome.sidePanel?.open) {
    chrome.sidePanel.open({ tabId: sender.tab.id! }).catch((e) => console.log(e));
  } else if (api.sidebarAction?.open) {
    api.sidebarAction.open();
  }
  gravarAbaDoPainel(aba, sender.tab.windowId);
}
