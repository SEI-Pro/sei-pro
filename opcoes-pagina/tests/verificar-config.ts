import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseHTML } from "linkedom";
import {
  aplicarConfigGeral,
  atualizarContagens,
  coletarConfigGeral,
  controleDe,
  definirEscolhasDinamicas,
  definirIdentificador,
  type ItemConfig,
  ROTULO_SEM_TIPO,
  ROTULO_TODOS_PROCESSOS,
} from "../src/config";
import { type ApiAbas, identificarNoSei, MENSAGEM, SEM_ABA_DO_SEI, SEM_TELA_DO_SEI } from "../src/identificar";
import { AVISO_SEM_HIPOTESES, hipotesesDoArmazenamento } from "../src/listas";
import { urlManual } from "../src/manual";
import { montarComplementos, montarGeral } from "../src/render";
import { checar, instalarDom, secao } from "./util";
import { ADICIONADAS, REMOVIDAS } from "./verificar-schema";

const FIXTURE = join(dirname(fileURLToPath(import.meta.url)), "fixtures", "options-legado.html");

/** O que o options.js legado (changeConfigGeral) devolveria para a pagina intocada, calculado direto do HTML legado. */
function esperadoDoLegado(): ItemConfig[] {
  const { document: d } = parseHTML(readFileSync(FIXTURE, "latin1")) as unknown as { document: Document };
  const nome = (e: Element) => e.getAttribute("data-name") as string;
  const chaves = (raiz: string) =>
    [...d.querySelectorAll(`${raiz} input[name="infraAncoraSigla"]`)].map((e) => ({ name: nome(e), value: e.hasAttribute("checked") }));
  const sobrevive = <T extends { name: string }>(i: T) => !REMOVIDAS.includes(i.name);
  const naoVazios = (sel: string) =>
    [...d.querySelectorAll(`#options-functions ${sel}`)].filter((e) => (e.getAttribute("value") ?? "") !== "");
  return [
    ...chaves("#options-functions").filter(sobrevive),
    ...chaves("#options-complements").filter(sobrevive),
    ...naoVazios('input[type="text"]').map((e) => ({ name: nome(e), value: e.getAttribute("value") as string })),
    ...naoVazios('input[type="number"]').map((e) => ({ name: nome(e), value: Number.parseInt(e.getAttribute("value") as string, 10) })),
    ...[...d.querySelectorAll("#options-functions select")]
      .map((e) => ({ name: nome(e), value: e.querySelector("option")?.getAttribute("value") ?? "" }))
      .filter((i) => i.value !== ""),
  ];
}

function montarMinimo(c: { lab: boolean; foraAntaq: boolean }): HTMLElement {
  const raiz = document.createElement("div");
  const ctx = { ...c, idle: true, homepage: "https://seipro.app" };
  raiz.append(montarGeral(ctx), montarComplementos(ctx));
  document.body.append(raiz);
  return raiz;
}

const nomes = (l: ItemConfig[]) => l.map((i) => i.name);
const valor = (l: ItemConfig[], n: string) => l.find((i) => i.name === n)?.value;

export async function verificarConfig(): Promise<void> {
  secao("manual: URL");
  checar("slug + homepage", urlManual("https://seipro.app", "FAVORITOS") === "https://seipro.app/pages/FAVORITOS.html");
  checar("homepage com barra final", urlManual("https://seipro.app/", "PRAZOS") === "https://seipro.app/pages/PRAZOS.html");
  checar(
    "homepage do ANTAQ",
    urlManual("https://antaqgovbr.github.io/antaq-pro", "AGRUPAR") === "https://antaqgovbr.github.io/antaq-pro/pages/AGRUPAR.html",
  );
  checar(
    "URL absoluta passa direto",
    urlManual("https://seipro.app", "https://bit.ly/Guia-SEI-Pro-Atividades") === "https://bit.ly/Guia-SEI-Pro-Atividades",
  );

  secao("config: pagina intocada = o que o legado gravava");
  instalarDom();
  const raiz = montarMinimo({ lab: true, foraAntaq: true });
  const atual = coletarConfigGeral(raiz);
  const legado = esperadoDoLegado();
  const atualSemNovas = atual.filter((i) => !ADICIONADAS.includes(i.name));
  checar("mesmos itens, mesma ordem (fora as adicionadas)", JSON.stringify(atualSemNovas) === JSON.stringify(legado), {
    atual: atualSemNovas.length,
    legado: legado.length,
  });
  // 59 chaves (62 menos formularios, natjus e sincronizarprocessos) + 1 texto preenchido (certidaosigilo_nomedoc) + 3 numeros + 3 selects com valor (newdocsigilo, vazio, nao entra)
  checar("62 itens legados na pagina intocada (69 menos as 7 removidas)", atualSemNovas.length === 62, atualSemNovas.length);
  const iProj = nomes(atual).indexOf("gerenciarprojetos");
  checar(
    "gerenciardemandas gravada LIGADA (padrao novo), logo depois de gerenciarprojetos (83 itens)",
    atual.length === 83 && atual[iProj + 1]?.name === "gerenciardemandas" && atual[iProj + 1]?.value === true,
  );

  secao("config: dependencias");
  const marcar = (r: ParentNode, n: string, v: boolean) => {
    (controleDe(r, n) as HTMLInputElement).checked = v;
  };
  const oculta = (r: ParentNode, n: string) => (r.querySelector(`[data-opcao="${n}"]`) as Element).hasAttribute("data-dep-oculta");
  marcar(raiz, "reaberturaprogramada", false);
  coletarConfigGeral(raiz);
  checar("periodo escondido com a chave desligada", oculta(raiz, "reaberturaprogramada_periodo"));
  marcar(raiz, "reaberturaprogramada", true);
  coletarConfigGeral(raiz);
  checar("periodo aparece com a chave ligada", !oculta(raiz, "reaberturaprogramada_periodo"));
  marcar(raiz, "uploaddocsexternos", true);
  marcar(raiz, "sortbeforeupload", true);
  marcar(raiz, "uploaddocsexternos", false);
  const s1 = coletarConfigGeral(raiz);
  checar(
    "sortbeforeupload some e desmarca com o pai desligado",
    oculta(raiz, "sortbeforeupload") && valor(s1, "sortbeforeupload") === false,
  );
  marcar(raiz, "newdocdefault", false);
  const s2 = coletarConfigGeral(raiz);
  checar(
    "newdocdefault desligado esconde a tabela, mas os campos continuam coletados",
    oculta(raiz, "newdocname") && nomes(s2).includes("newdocformat") && valor(s2, "newdocnivel") === true,
  );

  secao("config: newdocsigilo (id|nivel|rotulo)");
  const r2 = montarMinimo({ lab: false, foraAntaq: true });
  aplicarConfigGeral(r2, [
    { name: "newdocnivel", value: false },
    { name: "newdocsigilo", value: "123|1|Informação restrita" },
  ]);
  const sel = controleDe(r2, "newdocsigilo") as HTMLSelectElement;
  checar("mostra o rotulo", ([...sel.querySelectorAll("option")].find((o) => o.selected)?.textContent ?? "") === "Informação restrita");
  checar("round-trip guarda o valor inteiro", valor(coletarConfigGeral(r2), "newdocsigilo") === "123|1|Informação restrita");
  marcar(r2, "newdocnivel", true);
  checar("nivel publico ligado limpa o sigilo", valor(coletarConfigGeral(r2), "newdocsigilo") === undefined);
  const r6 = montarMinimo({ lab: false, foraAntaq: true });
  aplicarConfigGeral(r6, [
    { name: "newdocnivel", value: false },
    { name: "newdocsigilo", value: "so-um-id" },
  ]);
  checar(
    "valor sem pipes e ignorado (como no legado): o select continua vazio",
    valor(coletarConfigGeral(r6), "newdocsigilo") === undefined,
  );

  secao("config: hipoteses legais lidas do SEI");
  const guardado = {
    "sei.exemplo.gov.br": {
      hipoteses: [
        { id: "7", nome: "Informação Pessoal", nivel: 1 },
        { id: "9", nome: "Sigilo | Fiscal", nivel: 2 },
        { id: "", nome: "sem id", nivel: 1 },
        { nome: "sem id nenhum" },
      ],
    },
  };
  const escolhas = hipotesesDoArmazenamento(guardado);
  checar(
    "converte para id|nivel|rotulo, troca o pipe do nome e descarta item sem id",
    escolhas.length === 2 && escolhas[0].valor === "7|1|Informação Pessoal" && escolhas[1].valor === "9|2|Sigilo / Fiscal",
  );
  checar("sigiloso leva o aviso no rotulo", escolhas[1].rotulo === "Sigilo / Fiscal (Sigiloso)");
  checar(
    "lixo no armazenamento vira lista vazia",
    hipotesesDoArmazenamento(null).length === 0 && hipotesesDoArmazenamento("x").length === 0,
  );
  const dois = hipotesesDoArmazenamento({ ...guardado, "outro.gov.br": { hipoteses: [{ id: "1", nome: "Outra", nivel: 1 }] } });
  checar("dois enderecos de SEI viram grupos", dois.length === 3 && dois.every((e) => !!e.grupo));

  const rVazio = montarMinimo({ lab: false, foraAntaq: true });
  definirEscolhasDinamicas(rVazio, "newdocsigilo", [], AVISO_SEM_HIPOTESES);
  const selVazio = controleDe(rVazio, "newdocsigilo") as HTMLSelectElement;
  checar("sem lista, o item vazio explica o que fazer", (selVazio.querySelector("option")?.textContent ?? "") === AVISO_SEM_HIPOTESES);
  checar("sem lista e sem escolha, nada e coletado", valor(coletarConfigGeral(rVazio), "newdocsigilo") === undefined);

  const rLista = montarMinimo({ lab: false, foraAntaq: true });
  definirEscolhasDinamicas(rLista, "newdocsigilo", escolhas, AVISO_SEM_HIPOTESES);
  const selLista = controleDe(rLista, "newdocsigilo") as HTMLSelectElement;
  checar(
    "o combo oferece as hipoteses da lista",
    [...selLista.querySelectorAll("option")].map((o) => o.value).join(",") === ",7|1|Informação Pessoal,9|2|Sigilo / Fiscal",
  );
  aplicarConfigGeral(rLista, [
    { name: "newdocnivel", value: false },
    { name: "newdocsigilo", value: "7|1|Informação Pessoal" },
  ]);
  checar(
    "o gravado seleciona a opcao da lista, sem duplicar",
    selLista.value === "7|1|Informação Pessoal" && selLista.querySelectorAll("option").length === 3,
  );
  marcar(rLista, "newdocnivel", true);
  coletarConfigGeral(rLista);
  marcar(rLista, "newdocnivel", false);
  coletarConfigGeral(rLista);
  checar(
    "esconder e mostrar de novo limpa a escolha, mas a lista continua",
    selLista.value === "" && selLista.querySelectorAll("option").length === 3,
  );
  aplicarConfigGeral(rLista, [{ name: "newdocsigilo", value: "55|1|De outro SEI" }]);
  checar(
    "gravado que a lista nao traz fica como opcao extra",
    selLista.value === "55|1|De outro SEI" && valor(coletarConfigGeral(rLista), "newdocsigilo") === "55|1|De outro SEI",
  );
  definirEscolhasDinamicas(rLista, "newdocsigilo", [], "");

  secao("config: documento de abertura (identificar tipo pelo numero)");
  const pedidos: string[] = [];
  definirIdentificador(async (alvo, numero) => {
    pedidos.push(`${alvo} ${numero}`);
    if (numero === "erro") throw new Error('Nada encontrado no SEI para "erro".');
    if (alvo === "documento") return { nome: "Termo de Abertura | Eletrônico", id: "289", host: "sei.exemplo.gov.br" };
    return { nome: numero === "1" ? "Licitação: Pregão" : "Contrato" };
  });
  const rd = montarMinimo({ lab: false, foraAntaq: true });
  aplicarConfigGeral(rd, []);
  checar("sub-opcoes escondidas com a chave desligada", oculta(rd, "docprocessonovo_tipo") && oculta(rd, "docprocessonovo_processos"));
  const sd0 = coletarConfigGeral(rd);
  checar(
    "desligada por padrao; sem tipo nada e coletado",
    valor(sd0, "docprocessonovo") === false &&
      valor(sd0, "docprocessonovo_tipo") === undefined &&
      valor(sd0, "docprocessonovo_processos") === undefined,
  );
  const caixa = (r: ParentNode, n: string) => (controleDe(r, n) as HTMLInputElement).closest(".identificar") as HTMLElement;
  const texto = (r: ParentNode, n: string, sel: string) => caixa(r, n).querySelector(sel)?.textContent ?? "";
  checar(
    "sem escolha: avisos de vazio",
    texto(rd, "docprocessonovo_tipo", ".identificar-resultado") === ROTULO_SEM_TIPO &&
      texto(rd, "docprocessonovo_processos", ".identificar-resultado") === ROTULO_TODOS_PROCESSOS,
  );
  const Ev = (rd as unknown as Node).ownerDocument?.defaultView?.Event ?? Event;
  const espera = () => new Promise((r) => setTimeout(r, 0));
  const identificarCom = async (n: string, numero: string) => {
    (caixa(rd, n).querySelector(".identificar-numero") as HTMLInputElement).value = numero;
    (caixa(rd, n).querySelector(".identificar-botao") as HTMLElement).dispatchEvent(new Ev("click", { bubbles: true }));
    await espera();
  };
  let mudou = 0;
  rd.addEventListener("change", () => mudou++);
  marcar(rd, "docprocessonovo", true);
  mudou = 0;
  await identificarCom("docprocessonovo_tipo", "");
  checar(
    "sem numero: pede o numero, sem consultar",
    pedidos.length === 0 && /nº SEI/.test(texto(rd, "docprocessonovo_tipo", ".identificar-status")),
  );
  await identificarCom("docprocessonovo_tipo", " 0001234 ");
  const sd1 = coletarConfigGeral(rd);
  checar(
    "documento identificado: grava id|nome (sem pipe no nome) e mostra o tipo",
    pedidos.at(-1) === "documento 0001234" &&
      valor(sd1, "docprocessonovo_tipo") === "289|Termo de Abertura / Eletrônico" &&
      texto(rd, "docprocessonovo_tipo", ".identificar-resultado").startsWith("Termo de Abertura / Eletrônico") &&
      mudou === 1,
    { v: valor(sd1, "docprocessonovo_tipo"), mudou },
  );
  checar(
    "status diz de qual SEI veio o tipo",
    texto(rd, "docprocessonovo_tipo", ".identificar-status") === "Identificado: Termo de Abertura / Eletrônico (no SEI sei.exemplo.gov.br)",
  );
  checar(
    "campo do numero limpo depois de identificar",
    (caixa(rd, "docprocessonovo_tipo").querySelector(".identificar-numero") as HTMLInputElement).value === "",
  );
  await identificarCom("docprocessonovo_processos", "1");
  await identificarCom("docprocessonovo_processos", "2");
  await identificarCom("docprocessonovo_processos", "1");
  checar(
    "processos: cada identificado entra uma vez na lista",
    valor(coletarConfigGeral(rd), "docprocessonovo_processos") === '["Licitação: Pregão","Contrato"]' &&
      caixa(rd, "docprocessonovo_processos").querySelectorAll(".identificar-item").length === 2,
  );
  await identificarCom("docprocessonovo_processos", "erro");
  checar(
    "erro do SEI aparece e nada muda",
    /Nada encontrado/.test(texto(rd, "docprocessonovo_processos", ".identificar-status")) &&
      valor(coletarConfigGeral(rd), "docprocessonovo_processos") === '["Licitação: Pregão","Contrato"]',
  );
  (caixa(rd, "docprocessonovo_processos").querySelector('.identificar-tirar[data-nome="Licitação: Pregão"]') as HTMLElement).dispatchEvent(
    new Ev("click", { bubbles: true }),
  );
  checar("x tira um tipo", valor(coletarConfigGeral(rd), "docprocessonovo_processos") === '["Contrato"]');
  (caixa(rd, "docprocessonovo_processos").querySelector(".identificar-tirar") as HTMLElement).dispatchEvent(
    new Ev("click", { bubbles: true }),
  );
  checar(
    "sem tipos de processo volta a todos (nada gravado)",
    valor(coletarConfigGeral(rd), "docprocessonovo_processos") === undefined &&
      texto(rd, "docprocessonovo_processos", ".identificar-resultado") === ROTULO_TODOS_PROCESSOS,
  );
  marcar(rd, "docprocessonovo_auto", false);
  coletarConfigGeral(rd);
  checar(
    "so o botao: tipos de processo escondidos, botao e tipo continuam",
    oculta(rd, "docprocessonovo_processos") && !oculta(rd, "docprocessonovo_botao") && !oculta(rd, "docprocessonovo_tipo"),
  );
  const re = montarMinimo({ lab: false, foraAntaq: true });
  aplicarConfigGeral(re, [
    { name: "docprocessonovo", value: true },
    { name: "docprocessonovo_tipo", value: "77|Tipo gravado" },
    { name: "docprocessonovo_processos", value: '["A","B"]' },
  ]);
  checar(
    "gravado volta para a tela e e coletado igual",
    texto(re, "docprocessonovo_tipo", ".identificar-resultado").startsWith("Tipo gravado") &&
      caixa(re, "docprocessonovo_processos").querySelectorAll(".identificar-item").length === 2 &&
      valor(coletarConfigGeral(re), "docprocessonovo_tipo") === "77|Tipo gravado" &&
      valor(coletarConfigGeral(re), "docprocessonovo_processos") === '["A","B"]',
  );
  definirIdentificador(null);

  secao("config: identificar no SEI por uma aba aberta");
  const abas = (respostas: Record<number, unknown>): ApiAbas & { enviados: Array<[number, unknown, unknown]> } => {
    const enviados: Array<[number, unknown, unknown]> = [];
    return {
      enviados,
      tabs: {
        query: async () => [{ id: 1 }, {}, { id: 2 }, { id: 3 }],
        sendMessage: async (id, msg, op) => {
          enviados.push([id, msg, op]);
          if (!(id in respostas)) throw new Error("Could not establish connection");
          return respostas[id];
        },
      },
    };
  };
  const a1 = abas({ 2: { outro: true }, 3: { [MENSAGEM]: true, host: "sei.b.gov.br", ok: true, nome: "Termo", id: "289" } });
  const r1 = await identificarNoSei(a1)("documento", "123");
  checar(
    "pula aba sem o SEI e resposta de outro script; so a janela de topo; diz o host",
    r1.nome === "Termo" &&
      r1.id === "289" &&
      r1.host === "sei.b.gov.br" &&
      a1.enviados.length === 3 &&
      a1.enviados.every(([, , op]) => (op as { frameId?: number }).frameId === 0) &&
      JSON.stringify(a1.enviados[0][1]) === JSON.stringify({ [MENSAGEM]: { alvo: "documento", numero: "123" } }),
  );
  const erroDe = async (f: () => Promise<unknown>) => {
    try {
      await f();
      return "";
    } catch (e) {
      return (e as Error).message;
    }
  };
  checar(
    "erro do SEI chega a pessoa",
    (await erroDe(() => identificarNoSei(abas({ 1: { [MENSAGEM]: true, ok: false, erro: "Sem acesso." } }))("processo", "9"))) ===
      "Sem acesso.",
  );
  checar("sem aba do SEI: diz o que fazer", (await erroDe(() => identificarNoSei(abas({}))("processo", "9"))) === SEM_ABA_DO_SEI);
  const semBase = { [MENSAGEM]: true, host: "sei.a.gov.br", ok: false, erro: "sem pesquisa", semBase: true };
  const a2 = abas({ 1: semBase, 3: { [MENSAGEM]: true, host: "sei.a.gov.br", ok: true, nome: "Contrato" } });
  const rSemBase = await identificarNoSei(a2)("processo", "9");
  checar("aba do SEI sem a pesquisa rapida: tenta a proxima aba", rSemBase.nome === "Contrato" && a2.enviados.length === 3, a2.enviados);
  checar(
    "so abas sem a pesquisa rapida: diz para abrir uma tela com ela",
    (await erroDe(() => identificarNoSei(abas({ 1: semBase }))("processo", "9"))) === SEM_TELA_DO_SEI,
  );
  checar(
    "erro do SEI diz de qual SEI veio",
    (await erroDe(() =>
      identificarNoSei(abas({ 1: { [MENSAGEM]: true, host: "sei.a.gov.br", ok: false, erro: "Sem acesso." } }))("processo", "9"),
    )) === "Sem acesso. (SEI sei.a.gov.br)",
  );

  secao("config: aplicar");
  const r3 = montarMinimo({ lab: false, foraAntaq: true });
  const gravado: ItemConfig[] = [
    { name: "gerenciarfavoritos", value: false },
    { name: "disablequery", value: true },
    { name: "newdocname", value: "Anexo" },
    { name: "qualidadeimagens", value: 80 },
    { name: "citacaodoc", value: "citacaodoc_3" },
    { name: "opcao_que_nao_existe_mais", value: true },
  ];
  aplicarConfigGeral(r3, gravado);
  const depois = coletarConfigGeral(r3);
  checar("liga e desliga chaves", valor(depois, "gerenciarfavoritos") === false && valor(depois, "disablequery") === true);
  checar(
    "texto, numero e selecao",
    valor(depois, "newdocname") === "Anexo" && valor(depois, "qualidadeimagens") === 80 && valor(depois, "citacaodoc") === "citacaodoc_3",
  );
  checar("nome desconhecido e ignorado", !nomes(depois).includes("opcao_que_nao_existe_mais"));
  checar("opcao ausente da config antiga fica no padrao", valor(depois, "gerenciarprazos") === true && valor(depois, "ditado") === true);
  const r4 = montarMinimo({ lab: false, foraAntaq: true });
  aplicarConfigGeral(r4, depois);
  checar("coletar -> aplicar -> coletar e estavel", JSON.stringify(coletarConfigGeral(r4)) === JSON.stringify(depois));

  secao("config: nome malformado nao derruba a pagina");
  const r7 = montarMinimo({ lab: false, foraAntaq: true });
  let lancou = false;
  try {
    aplicarConfigGeral(r7, [
      { name: 'x"]', value: true },
      { name: "disablequery", value: true },
    ]);
  } catch {
    lancou = true;
  }
  checar("nome com aspas e colchete e ignorado sem lancar", !lancou && controleDe(r7, 'x"]') === null);
  checar("o item valido seguinte ainda e aplicado", valor(coletarConfigGeral(r7), "disablequery") === true);

  secao("config: icones e contagens");
  const ico = (r: ParentNode, n: string) => (r.querySelector(`[data-opcao="${n}"] .ico`) as Element).classList;
  checar(
    "chave desligada: icone cinza",
    ico(r3, "gerenciarfavoritos").contains("desligado") && !ico(r3, "gerenciarfavoritos").contains("ligado"),
  );
  checar("chave ligada: icone azul", ico(r3, "disablequery").contains("ligado"));
  checar("texto preenchido: icone azul", ico(r3, "newdocname").contains("ligado"));
  atualizarContagens(r3);
  const cont = (r3.querySelector('[data-secao="controle"] .contagem') as Element).textContent ?? "";
  checar("contagem 'N de M ativas'", /^\d+ de \d+ ativas$/.test(cont), cont);

  secao("config: linhas escondidas por produto continuam coletadas");
  const r5 = montarMinimo({ lab: false, foraAntaq: false });
  checar(
    "ferramentasia escondida mas coletada",
    (r5.querySelector('[data-opcao="ferramentasia"]') as Element).hasAttribute("hidden") &&
      valor(coletarConfigGeral(r5), "ferramentasia") === true,
  );
  checar("opcoes removidas nao sao mais gravadas", !nomes(coletarConfigGeral(r5)).some((n) => REMOVIDAS.includes(n)));
}
