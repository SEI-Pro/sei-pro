import { readFileSync } from "node:fs";
import type { Sei } from "@nucleo/sei";
import { configControle } from "../src/modelo/opcoes";
import { processosMarcados } from "../src/modelo/linhas";
import { definicoes, ligarBarra, marcarNaoLidos } from "../src/pagina/barra";
import { abrirDialogoTipo } from "../src/pagina/tipo";
import { botao, checar, disparar, escolher, instalarDom, secao, tique } from "./util";

const html = readFileSync(new URL("../../sei-nucleo/tests/fixtures/sei41/caixa.html", import.meta.url), "utf8");

function janela(doc: Document, abertas: string[], mensagens: unknown[]): Window {
  const w = Object.assign(doc.defaultView ?? ({} as Window), {
    open: (u: string) => { abertas.push(u); return null; },
  });
  (w as { top?: unknown }).top = { postMessage: (m: unknown) => mensagens.push(m) };
  return w as Window;
}

export async function verificarBarra(): Promise<void> {
  secao("definicoes");
  const tudo = definicoes(configControle(JSON.stringify([{ configGeral: [{ name: "reaberturaprogramada", value: true }] }]), "SEI Pro"));
  checar("todos os botoes na ordem do legado", tudo.map((x) => x.classe).join() === "iconAcompPro,iconReaberturaPro,iconPro_newtab,iconPrazo_new,iconPro_tipo,iconPro_ferramentaspdf,iconPro_agenteia,iconPro_estudiofluxo,iconPro_historico,iconNaoLido", tudo.map((x) => x.classe));
  const dv = JSON.stringify([{ configGeral: [{ name: "gerenciarprazos", value: false }, { name: "marcar_naolido", value: false }, { name: "ferramentaspdf", value: false }] }]);
  checar("opcoes desligadas tiram os botoes", definicoes(configControle(dv, "ANTAQ Pro")).map((x) => x.classe).join() === "iconAcompPro,iconPro_newtab,iconPro_historico");

  secao("barra");
  const doc = instalarDom(html);
  const abertas: string[] = [];
  const msgs: unknown[] = [];
  const win = janela(doc, abertas, msgs);
  const criados: string[] = [];
  let tipoAberto = 0;
  const bt = ligarBarra({
    doc, win, config: configControle(undefined, "SEI Pro"), urlExtensao: (c) => `chrome-extension://x/${c}`, sei: () => ({}) as Sei,
    reabertor: { verificar: async () => { criados.push("verificou"); return []; }, atualizar: async () => { criados.push("atualizou"); return "2026-12-09 10:00:00"; }, ultimaLeitura: () => "", checagemPeriodica: async () => {}, icones: () => 0, candidatos: () => [] },
    operacoes: { abrirTipo: () => { tipoAberto += 1; } },
  });
  const barra = doc.querySelector("#divBotoesControleProcessos")!;
  checar("botoes na barra, sem duplicar ao refazer", bt.length > 0 && barra.querySelectorAll(".spro-controle-botao").length === bt.length);
  const exige = [...barra.querySelectorAll<HTMLElement>(".iconPro_Observe")];
  checar("dependentes de marcacao escondidos", exige.length === 4 && exige.every((b) => b.hidden) && !(barra.querySelector(".iconPro_ferramentaspdf") as HTMLElement).hidden);
  checar("ferramentas de PDF e link da extensao", (barra.querySelector(".iconPro_ferramentaspdf") as HTMLAnchorElement).getAttribute("href") === "chrome-extension://x/html/ferramentas-pdf.html");

  const caixas = [...doc.querySelectorAll<HTMLInputElement>('#tblProcessosRecebidos input[type="checkbox"]')].filter((c) => c.closest("tr")?.querySelector('a[href*="procedimento_trabalhar"]'));
  caixas[1]!.checked = true;
  disparar(caixas[1]!, "change");
  await tique(10);
  checar("marcar mostra os dependentes", exige.every((b) => !b.hidden));
  const marcados = processosMarcados(doc);
  checar("um processo marcado, com href da linha", marcados.length === 1 && marcados[0]!.href.includes("id_procedimento=150098") && marcados[0]!.numero === "012.00000178/2025-23", marcados);

  const clicar = (cls: string) => disparar(barra.querySelector(`.${cls}`)!, "click");
  clicar("iconPro_newtab");
  checar("nova aba pelo href da linha", abertas.length === 1 && abertas[0]!.includes("id_procedimento=150098") && abertas[0]!.includes("infra_hash="), abertas);
  let evento = 0;
  doc.addEventListener("spro-prazos-abrir", () => { evento += 1; });
  clicar("iconPrazo_new");
  checar("prazo despacha o evento do prazos/", evento === 1 && doc.documentElement.getAttribute("data-spro-prazos-alvo") === "");
  const acomp = barra.querySelector<HTMLElement>(".iconAcompPro")!;
  checar("Atualizar acompanhamentos sempre presente e sem exigir marcacao", !!acomp && !acomp.hidden && /nunca/.test(acomp.getAttribute("title") ?? ""), acomp?.getAttribute("title"));
  clicar("iconAcompPro");
  await tique(10);
  checar("clique relê (nada automatico) e mostra a data", criados.includes("atualizou") && /2026-12-09 10:00:00/.test(acomp.getAttribute("title") ?? ""), acomp.getAttribute("title"));
  clicar("iconPro_agenteia");
  checar("agente avisa a janela de topo", JSON.stringify(msgs) === '[{"__seiProAgente":"abrir"}]', msgs);
  clicar("iconPro_tipo");
  checar("alterar tipo abre o dialogo", tipoAberto === 1);
  clicar("iconPro_historico");
  checar("historico sem o modulo nao quebra", !doc.documentElement.hasAttribute("spro-historico"));
  doc.documentElement.setAttribute("data-seipro-historico", "1");
  let hist = 0;
  doc.addEventListener("spro-historico-abrir", () => { hist += 1; });
  clicar("iconPro_historico");
  checar("historico com o modulo dispara o evento", hist === 1);

  secao("nao lido");
  const chamadas: string[] = [];
  // O linkedom nao implementa click() de caixa: o navegador a desmarca e dispara o onclick do SEI.
  caixas[1]!.click = () => { caixas[1]!.checked = false; };
  const seiFalso = { contexto: () => ({ unidade: { id: "110000834", sigla: "TESTE", nome: "Unidade de Teste" } }) } as unknown as Sei;
  const n = await marcarNaoLidos(
    { doc, win, config: configControle(undefined), urlExtensao: (c) => c, sei: () => seiFalso, reabertor: {} as never,
      operacoes: {
        registrarAndamento: async (_s, ref, txt) => { chamadas.push(`andamento ${ref} ${txt}`); return {} as never; },
        enviarProcesso: async (_s, ref, e) => { chamadas.push(`enviar ${ref} ${e.unidades.join()}${(e.destinos ?? []).map((x) => `${x.id}:${x.texto}`).join()}`); return {} as never; },
      } },
    processosMarcados(doc),
  );
  checar("andamento e envio a propria unidade pelo id da sessao (sem a busca da tela)", n === 1 && chamadas.join("|") === "andamento 012.00000178/2025-23 Processo marcado como não visualizado|enviar 012.00000178/2025-23 110000834:TESTE - Unidade de Teste", chamadas);
  {
    // sem o id da unidade atual na sessao: nao tenta (nem andamento), para no primeiro
    const tentativas: string[] = [];
    const msgs: string[] = [];
    const semId = { contexto: () => ({ unidade: { id: "", sigla: "TESTE", nome: "" } }) } as unknown as Sei;
    const falso = [1, 2].map((i) => ({ id: String(i), numero: `P${i}`, href: "", caixas: [] as HTMLInputElement[], sigiloso: false })) as never[];
    const m = await marcarNaoLidos(
      { doc, win, config: configControle(undefined), urlExtensao: (c) => c, sei: () => semId, reabertor: {} as never,
        operacoes: {
          registrarAndamento: async (_s, ref) => { tentativas.push(`andamento ${ref}`); return {} as never; },
          enviarProcesso: async () => { tentativas.push("enviar"); return {} as never; },
        } },
      falso,
      (_p, ok, msg) => { if (!ok) msgs.push(msg); },
    );
    checar("sem o id da unidade: nada feito, um aviso", m === 0 && tentativas.length === 0 && msgs.length === 1, { tentativas, msgs });
  }
  checar("linha vira nao visualizada e desmarca", doc.querySelector("tr#P150098 a[href*=\"procedimento_trabalhar\"]")!.getAttribute("class") === "processoNaoVisualizado" && !caixas[1]!.checked);

  secao("dialogo do tipo");
  const doc2 = instalarDom(html);
  const c2 = [...doc2.querySelectorAll<HTMLInputElement>('#tblProcessosRecebidos input[type="checkbox"]')].filter((c) => c.closest("tr")?.querySelector('a[href*="procedimento_trabalhar"]'));
  c2[1]!.checked = true;
  let corpo: HTMLElement | null = null;
  const alteracoes: string[] = [];
  abrirDialogoTipo({
    doc: doc2, sei: () => ({}) as Sei, processos: processosMarcados(doc2),
    abrirModal: (o) => { corpo = o.conteudo; return { fechar() {} }; },
    listar: async () => [{ id: "1", nome: "Tipo A" }, { id: "2", nome: "Tipo B" }],
    alterar: async (_s, ref, alt) => { alteracoes.push(`${ref}:${alt.tipo}`); return { aplicado: true, resumo: "", alvo: ref, mudancas: [] }; },
  });
  await tique(10);
  const sel = corpo!.querySelector("select") as HTMLSelectElement;
  checar("lista de tipos carregada", [...sel.querySelectorAll("option")].length === 3);
  escolher(sel, "Tipo B");
  const alterar = botao(corpo!, "Alterar")!;
  disparar(alterar, "click");
  await tique(10);
  checar("alterou o processo marcado", alteracoes.join() === "012.00000178/2025-23:Tipo B" && (corpo!.textContent ?? "").includes("alterado"), alteracoes);
}
