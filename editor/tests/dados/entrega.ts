import type { Area, Mudancas } from "@comum/armazenamento/area";
import { parseHTML } from "linkedom";
import { chaveDoProcesso } from "../../src/dados/origem";
import { dadosDoProcesso, pedirDados, receberDados, registrarGravacao } from "../../src/pagina/dados";
import { ligarFonteDeDados } from "../../src/ponte/dados";
import type { Contexto } from "../../src/recursos/tipos";
import { checar, igual, secao } from "../util";
import { comMensagens } from "./mensagens";

const HOST = "sei.exemplo";
const doc = (html: string, titulo = ""): Document =>
  parseHTML(`<html><head><title>${titulo}</title></head><body>${html}</body></html>`).document as unknown as Document;
const pausa = (): Promise<void> => new Promise((r) => setTimeout(r, 0));

const CAB = (login: string, unidade: string): string =>
  `<a id="lnkUsuarioSistema" title="Fulano (${login}/ORG)"></a><a id="lnkInfraUnidade" onclick="infra_unidade_atual=11">${unidade}</a>`;

function arvore(id: string): Document {
  const script = `<script>Nos[0] = new infraArvoreNo("PROCESSO","${id}",null,"controlador.php?acao=procedimento_trabalhar","","P-1","Tipo Teste","","","","","","","","","");</script>`;
  return doc(`${script}<div id="divArvore"><a id="anchor${id}">P-1</a><a id="anchor5"> Despacho 12 (0000005) </a></div>`);
}

const META = {
  tipo: "T",
  idTipo: "1",
  especificacao: "Espec",
  assuntos: [],
  interessados: [],
  observacoes: "",
  observacoesOutras: [],
  editavel: true,
  nivel: "publico",
  autuacao: "",
};
const ENTRADA = { em: 1, protocolo: "P-1", unidade: "SEAD", fatias: { dadosProcesso: { dado: { disponivel: true, valor: META }, em: 1 } } };

/** Area em memoria que avisa os ouvintes ao gravar. */
function areaFalsa(itens: Record<string, unknown> = {}): Area & { leituras: number } {
  const ouvintes: Array<(m: Mudancas) => void> = [];
  const a = {
    leituras: 0,
    obter: async (c?: string | string[] | null) => {
      a.leituras += 1;
      const k = typeof c === "string" ? [c] : (c ?? Object.keys(itens));
      return Object.fromEntries(k.filter((x) => x in itens).map((x) => [x, itens[x]]));
    },
    gravar: async (novos: Record<string, unknown>) => {
      const m: Mudancas = {};
      for (const [k, v] of Object.entries(novos)) {
        m[k] = { novo: v, antigo: itens[k] };
        itens[k] = v;
      }
      for (const o of ouvintes) o(m);
    },
    remover: async () => {},
    aoMudar: (cb: (m: Mudancas) => void) => {
      ouvintes.push(cb);
      return () => {
        ouvintes.splice(ouvintes.indexOf(cb), 1);
      };
    },
  };
  return a;
}

function janela(o: { login?: string; id?: string; arvore?: boolean; usuarios?: unknown; titulo?: string } = {}) {
  const id = o.id ?? "900";
  const editor = doc(o.login === "" ? "" : CAB(o.login ?? "ana", " SEAD "), o.titulo ?? "SEI - 0000005 - Despacho");
  const topo = doc(`<iframe id="ifrArvore"></iframe>`);
  const ifr = topo.getElementById("ifrArvore") as unknown as { contentDocument?: Document | null };
  Object.defineProperty(ifr, "contentDocument", { get: () => (o.arvore === false ? null : arvore(id)) });
  const win = {
    document: editor,
    opener: { top: { document: topo } },
    location: {
      href: `https://${HOST}/sei/controlador.php?acao=editor_montar&id_procedimento=${id}&id_documento=5`,
      origin: `https://${HOST}`,
      host: HOST,
    },
    localStorage: {
      getItem: (k: string) =>
        k === "optionsPro" && o.usuarios !== undefined
          ? typeof o.usuarios === "string"
            ? o.usuarios
            : JSON.stringify({ arrayListUsersSEI: o.usuarios })
          : null,
    },
  } as unknown as Window & Record<string, unknown>;
  const bus = comMensagens(win, `https://${HOST}`);
  let minutas = 0;
  win.insertAutomaticMinutaWatermark = () => {
    minutas += 1;
  };
  const c = {
    adaptador: { waitReady: async () => {} },
    doc: editor,
    win,
    base: "",
    checkOpcao: () => true,
    verifyOpcao: () => false,
  } as unknown as Contexto;
  return { win, editor, bus, c, minutas: () => minutas };
}

const dados = (w: Window) =>
  (
    w as unknown as {
      dadosProcessoPro?: { propProcesso: { txtDescricao?: string }; listDocumentos: unknown[]; listAtribuicaoProcesso: unknown[] };
    }
  ).dadosProcessoPro;

export async function verificarEntrega(): Promise<void> {
  secao("dados: entrega (isolado -> pagina)");
  {
    const j = janela({ usuarios: [{ name: "ana - Ana Souza", value: "7" }] });
    const area = areaFalsa({ [chaveDoProcesso(HOST, "ana", "900")]: ENTRADA });
    const parar = ligarFonteDeDados(j.win, area);
    receberDados(j.c);
    await pausa();
    igual("pedir -> dados: descricao do cache", dados(j.win)?.propProcesso.txtDescricao, "Espec");
    igual("pedir -> dados: documentos da arvore de origem", dados(j.win)?.listDocumentos.length, 1);
    igual("pedir -> dados: usuarios do localStorage", dados(j.win)?.listAtribuicaoProcesso, [
      { value: "ana - Ana Souza", username: "ana", name: "Ana Souza" },
    ]);
    igual("titulo do editor acertado", j.editor.title, "Editor: Despacho 0000005 - Espec | SEI - Processo P-1");
    pedirDados(j.win);
    await pausa();
    igual("segunda entrega nao repete o prefixo do titulo", j.editor.title, "Editor: Despacho 0000005 - Espec | SEI - Processo P-1");
    parar();
    const antes = area.leituras;
    pedirDados(j.win);
    await pausa();
    igual("depois de parar, a fonte nao responde", area.leituras, antes);
  }
  {
    const j = janela({ usuarios: "isto nao e json" });
    ligarFonteDeDados(j.win, areaFalsa());
    receberDados(j.c);
    await pausa();
    igual("JSON invalido em optionsPro: lista de usuarios vazia", dados(j.win)?.listAtribuicaoProcesso, []);
  }
  {
    const j = janela();
    const chave = chaveDoProcesso(HOST, "ana", "900");
    const area = areaFalsa();
    ligarFonteDeDados(j.win, area);
    receberDados(j.c);
    await pausa();
    checar(
      "primeira abertura: so a origem, sem descricao",
      dados(j.win) !== undefined && dados(j.win)?.propProcesso.txtDescricao === undefined,
      dados(j.win),
    );
    igual("primeira abertura: o documento vem da origem", dados(j.win)?.listDocumentos.length, 1);
    await area.gravar({ [chave]: ENTRADA });
    await pausa();
    igual("gravar a entrada (aoMudar) reentrega com a descricao", dados(j.win)?.propProcesso.txtDescricao, "Espec");
    await area.gravar({ outra: 1 });
    await pausa();
    igual("mudanca de outra chave nao reentrega", j.minutas(), 1);
  }
  {
    const j = janela();
    ligarFonteDeDados(j.win, areaFalsa({ [chaveDoProcesso(HOST, "ana", "900")]: ENTRADA }));
    receberDados(j.c);
    await pausa();
    pedirDados(j.win);
    await pausa();
    igual("minuta automatica so uma vez", j.minutas(), 1);
  }
  {
    const j = janela();
    ligarFonteDeDados(j.win, areaFalsa({ [chaveDoProcesso(HOST, "ana", "900")]: ENTRADA }));
    receberDados(j.c);
    await pausa();
    const falso = {
      propProcesso: { txtDescricao: "FALSO" },
      listDocumentos: [],
      listAtribuicaoProcesso: [],
      listAndamento: {},
      seiPro: {},
    };
    j.bus.enviar({ seiProEditorDados: "dados", dados: falso }, { origin: "https://outro.exemplo" });
    j.bus.enviar({ seiProEditorDados: "dados", dados: falso }, { source: {} });
    igual("mensagem de outra origem ou de outra janela e ignorada", dados(j.win)?.propProcesso.txtDescricao, "Espec");
    const area2 = areaFalsa();
    const k = janela();
    ligarFonteDeDados(k.win, area2);
    k.bus.enviar({ seiProEditorDados: "pedir" }, { origin: "https://outro.exemplo" });
    k.bus.enviar({ seiProEditorDados: "pedir" }, { source: {} });
    await pausa();
    igual("pedido de outra origem ou de outra janela nao le o storage", area2.leituras, 0);
  }
  {
    // sobreposicao das Observacoes gravadas por este editor: o cache velho do processo/ nao as desfaz
    const j = janela();
    const chave = chaveDoProcesso(HOST, "ana", "900");
    const area = areaFalsa({ [chave]: ENTRADA });
    ligarFonteDeDados(j.win, area);
    receberDados(j.c);
    await pausa();
    const tagsDe = (): unknown => (dados(j.win)?.propProcesso as { txaTagsObservacoes?: unknown } | undefined)?.txaTagsObservacoes;
    igual("sem gravacao: sem tags (null do conversor)", tagsDe(), null);
    registrarGravacao(j.win, "SEAD", [{ name: "a", value: "1" }]);
    igual("registrar cria a entrada da unidade na hora", tagsDe(), [{ unidade: "SEAD", tags: [{ name: "a", value: "1" }] }]);
    pedirDados(j.win);
    await pausa();
    igual("reentrega com o cache velho (carimbo anterior a gravacao) nao desfaz a gravacao", tagsDe(), [
      { unidade: "SEAD", tags: [{ name: "a", value: "1" }] },
    ]);
    const novo = {
      ...ENTRADA,
      fatias: { dadosProcesso: { dado: { disponivel: true, valor: { ...META, observacoes: "#z: 9\nx" } }, em: Date.now() + 60000 } },
    };
    await area.gravar({ [chave]: novo });
    await pausa();
    igual("cache mais novo que a gravacao vale (o SEI e a fonte)", tagsDe(), [{ unidade: "SEAD", tags: [{ name: "z", value: "9" }] }]);
  }
  {
    const j = janela({ login: "" });
    const area = areaFalsa({ qualquer: 1 });
    ligarFonteDeDados(j.win, area);
    receberDados(j.c);
    await pausa();
    igual("sem login: o storage nao e lido", area.leituras, 0);
    igual("sem login: a entrega sai com a origem", dados(j.win)?.listDocumentos.length, 1);
  }
  {
    const j = janela({ arvore: false, login: "" });
    ligarFonteDeDados(j.win, areaFalsa());
    receberDados(j.c);
    await pausa();
    igual("sem login e sem arvore: nada e entregue", dados(j.win), undefined);
  }

  secao("dados: dadosDoProcesso");
  {
    const j = janela();
    receberDados(j.c);
    const p = dadosDoProcesso(j.win);
    j.bus.enviar({ seiProEditorDados: "dados", dados: { propProcesso: { txtDescricao: "X" }, listDocumentos: [] } });
    igual("resolve quando a entrega chega depois da chamada", (await p)?.propProcesso.txtDescricao, "X");
    igual("resolve de imediato se ja houve entrega", (await dadosDoProcesso(j.win, 50))?.propProcesso.txtDescricao, "X");
    const outra = janela();
    receberDados(outra.c);
    igual("da null no prazo", await dadosDoProcesso(outra.win, 50), null);
  }
}
