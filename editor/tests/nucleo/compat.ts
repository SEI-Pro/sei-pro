import { criarAdaptador } from "../../src/adaptador";
import { fachadaAdapter, instalarCompat } from "../../src/nucleo/compat";
import { marcarInstanciaAtual } from "../../src/nucleo/estado";
import { ID_NUCLEO, NUCLEO_ATIVO } from "../../src/nucleo/interruptor";
import { IDS_RECURSOS, idsComNucleo } from "../../src/recursos/ids";
import type { Contexto } from "../../src/recursos/tipos";
import { dialogoAberto, usarDocumento } from "../dialogo";
import { type CasoEditor, nosDoisEditores, primeiroP, selecionarTexto } from "../falsos";
import { checar, igual, secao } from "../util";

const BASE = "chrome-extension://abc/";
const ctxDe = (c: CasoEditor): Contexto => ({
  adaptador: criarAdaptador(c.win),
  doc: c.doc,
  win: c.win,
  base: BASE,
  checkOpcao: () => true,
  verifyOpcao: () => false,
});

const STUBS = [
  "infraTooltipMostrar",
  "infraTooltipOcultar",
  "infraAbrirJanela",
  "infraArvoreAcao",
  "infraArvoreNo",
  "infraClientHeight",
  "infraClientWidth",
  "infraFormatarTamanhoBytes",
  "infraMenuSistemaEsquema",
];

export async function verificarNucleoCompat(): Promise<void> {
  secao("nucleo: interruptor e ids");
  const portados = IDS_RECURSOS.filter((id) => id !== ID_NUCLEO);
  const com = idsComNucleo(portados);
  igual("o id do nucleo e 'nucleo'", ID_NUCLEO, "nucleo");
  igual("com o nucleo: 'nucleo' e o ultimo id", com.at(-1), "nucleo");
  igual("com o nucleo: so ele a mais", com.length, portados.length + 1);
  igual("padrao do build: o interruptor esta ligado", NUCLEO_ATIVO, true);
  igual("padrao do build: IDS_RECURSOS e a lista com o nucleo", [...IDS_RECURSOS], [...com]);

  secao("nucleo: compat");
  await nosDoisEditores("stubs infra* so onde nao existiam", (c) => {
    const w = c.win as unknown as Record<string, unknown>;
    const antes = () => "original";
    w.infraTooltipMostrar = antes;
    instalarCompat(ctxDe(c));
    igual("preexistente continua a mesma funcao", w.infraTooltipMostrar === antes, true);
    for (const n of STUBS) checar(`${n} e funcao`, typeof w[n] === "function");
  });

  await nosDoisEditores("classe seiEditor e carga unica do tabela-colunas", (c) => {
    const ctx = ctxDe(c);
    instalarCompat(ctx);
    instalarCompat(ctx);
    checar("body com seiEditor", c.doc.body.classList.contains("seiEditor"));
    const s = c.doc.querySelectorAll('script[data-seipro-editor="tabela-colunas"]');
    igual("um unico script", s.length, 1);
    igual("src do modulo", s[0]?.getAttribute("src"), `${BASE}js/modules/editor/tabela-colunas.js`);
  });

  await nosDoisEditores("fachada window.SeiProEditorAdapter", (c) => {
    const ctx = ctxDe(c);
    instalarCompat(ctx);
    const f = (c.win as unknown as { SeiProEditorAdapter: ReturnType<typeof fachadaAdapter> }).SeiProEditorAdapter;
    igual("version", f.version, c.versao);
    checar("getInstance igual ao do adaptador", f.getInstance() === ctx.adaptador.getInstance() && f.getInstance() !== null);
    igual("getAllInstances", f.getAllInstances().length, ctx.adaptador.getAllInstances().length);
    f.registerFeature({ id: "x" });
    f.registerFeature({ id: "x" });
    igual("registerFeature idempotente", f.getFeatures().length, 1);
    igual("registerFeature sem id", f.registerFeature({} as { id: string }), null);
    // uma fachada ja existente (adapter legado) nao e trocada
    const outra = { version: 99 };
    (c.win as unknown as Record<string, unknown>).SeiProEditorAdapter = outra;
    instalarCompat(ctx);
    checar("nao sobrescreve adapter existente", (c.win as unknown as Record<string, unknown>).SeiProEditorAdapter === outra);
  });

  await nosDoisEditores("openDialog e addContextMenu delegam", (c) => {
    const ctx = ctxDe(c);
    const f = fachadaAdapter(ctx);
    usarDocumento(c.doc);
    f.openDialog({ id: "dlgCompat", title: "T", html: "<p id='dentro'>oi</p>" });
    checar("dialogo aberto no documento", !!dialogoAberto(c.doc)?.querySelector("#dentro"));
    const chamadas: unknown[] = [];
    ctx.adaptador.addContextMenu = (e, cons) => chamadas.push([e, cons]);
    const ed = ctx.adaptador.getInstance() as object;
    const cons = () => [];
    f.addContextMenu(ed, cons);
    igual("addContextMenu repassado", chamadas.length === 1 && (chamadas[0] as unknown[])[1] === cons, true);
  });

  secao("nucleo: estado legado (oEditor/idEditor)");
  await nosDoisEditores("marcarInstanciaAtual", (c) => {
    const ctx = ctxDe(c);
    const ed = ctx.adaptador.getInstance() as object;
    const w = c.win as unknown as Record<string, unknown>;
    marcarInstanciaAtual(ctx, ed);
    marcarInstanciaAtual(ctx, ed);
    if (c.versao === 4) {
      checar("oEditor e a instancia", w.oEditor === ed);
      igual("idEditor", w.idEditor, "txaEditor_1");
      const campos = c.doc.querySelectorAll("input#idEditor");
      igual("um unico input", campos.length, 1);
      igual("valor", (campos[0] as HTMLInputElement).value, "txaEditor_1");
      igual("hidden", campos[0]?.getAttribute("type"), "hidden");
    } else {
      checar("CK5 nao faz nada", w.oEditor === undefined && w.idEditor === undefined && !c.doc.getElementById("idEditor"));
    }
  });

  secao("nucleo: adaptador.temSelecao");
  await nosDoisEditores("temSelecao", (c) => {
    const ad = criarAdaptador(c.win);
    const ed = ad.getInstance() as object;
    igual("cursor colapsado", ad.temSelecao(ed), false);
    selecionarTexto(c, primeiroP(c), "texto");
    igual("com texto selecionado", ad.temSelecao(ed), true);
  });
}
