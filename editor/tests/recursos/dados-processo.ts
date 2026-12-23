import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { definirAnalisador } from "@nucleo/sessao/dom";
import { DOMParser as DOMParserLinkedom, parseHTML } from "linkedom";
import { criarAdaptador } from "../../src/adaptador";
import { CAMPO_MENSAGEM } from "../../src/dados/mensagens";
import { receberDados } from "../../src/pagina/dados";
import { recurso as dadosProcesso, entidadesParaTexto, NOMES_RESERVADOS } from "../../src/recursos/dados-processo";
import type { Contexto } from "../../src/recursos/tipos";
import { arvoreDeContagem } from "../dados/escritas";
import { clicar, dialogoAberto, usarDocumento } from "../dialogo";
import { type CasoEditor, type FalsoCk4, type FalsoCk5, nosDoisEditores, ultimoInserido } from "../falsos";
import { checar, igual, secao } from "../util";

type Fn = (...a: unknown[]) => unknown;

const FIXTURES = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "sei-nucleo", "tests", "fixtures", "sei41");
const fixture = (n: string): string => readFileSync(join(FIXTURES, n), "latin1").replace(/^<!-- url: .*? -->\n/, "");
const RAIZ = "https://treinamento.sei.sp.gov.br/sei/";
const resposta = (url: string, html: string): Response => {
  const bytes = new Uint8Array([...html].map((ch) => ch.charCodeAt(0) & 0xff));
  return { url: new URL(url, RAIZ).href, status: 200, arrayBuffer: async () => bytes.buffer } as unknown as Response;
};

/** O SEI falso: a tela de alterar traz "obs antiga" nas observacoes; cada POST de gravacao entra em `atualizacoes`. */
function seiFalso(registro: { atualizacoes: unknown[][]; falha: boolean; atual: string }): typeof fetch {
  const base = fixture("p_procedimento_alterar.html");
  // o SEI guarda o que foi gravado: cada GET traz as observacoes de agora
  const telaAgora = (): string =>
    base.replace(/(<textarea id="txaObservacoes"[^>]*>)(<\/textarea>)/, (_t, a: string, b: string) => `${a}${escapar(registro.atual)}${b}`);
  return (async (u: string, init?: RequestInit) => {
    if (init?.method !== "POST") return resposta(u, telaAgora());
    if (registro.falha) return resposta(u, telaAgora()); // o SEI devolve o proprio formulario: nao gravou
    const gravado = new URLSearchParams(String(init.body ?? "")).get("txaObservacoes");
    registro.atual = gravado ?? "";
    registro.atualizacoes.push(["txaObservacoes", gravado]);
    return resposta("controlador.php?acao=arvore_visualizar&acao_origem=gravou", "<html><body>ok</body></html>");
  }) as unknown as typeof fetch;
}

/** Janela de origem com a arvore real do SP (de onde vem o link de alterar). */
function comOrigem(win: Window): void {
  const arv = parseHTML(fixture("arvore_completa.html")).document;
  const topo = parseHTML('<html><body><iframe id="ifrArvore"></iframe></body></html>').document;
  Object.defineProperty(topo.getElementById("ifrArvore"), "contentDocument", { get: () => arv });
  const w = win as unknown as Record<string, unknown>;
  w.opener = { top: { document: topo } };
  w.location = { href: `${RAIZ}controlador.php?acao=editor_montar`, origin: "https://treinamento.sei.sp.gov.br" };
  w.postMessage = () => {};
}
/** A sigla da unidade no cabecalho da janela do editor (o que o recurso le). */
export function comUnidade(doc: Document, sigla: string): void {
  const a = doc.createElement("a");
  a.id = "lnkInfraUnidade";
  a.textContent = sigla;
  doc.body.append(a);
}
const pausa = (ms = 20): Promise<void> => new Promise((r) => setTimeout(r, ms));

const ctxDe = (c: { win: Window; doc: Document }, fetchFn?: typeof fetch): Contexto => ({
  fetch: fetchFn,
  adaptador: criarAdaptador(c.win),
  doc: c.doc,
  win: c.win,
  base: "",
  checkOpcao: () => true,
  verifyOpcao: () => false,
});

const escapar = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function verificarDadosProcesso(): Promise<void> {
  secao("recurso dados-processo");
  igual(
    "entidadesParaTexto: nomeadas, decimais e hexadecimais",
    entidadesParaTexto("A &amp; B &lt;c&gt; &#233; &#xE7; &quot;x&quot;"),
    'A & B <c> é ç "x"',
  );
  igual(
    "entidadesParaTexto: nao interpreta tags e deixa entidade desconhecida",
    entidadesParaTexto("<b>x</b> &inexistente;"),
    "<b>x</b> &inexistente;",
  );
  checar(
    "NOMES_RESERVADOS: inclui as hashtags do sistema (e as avancadas sem o numero/sinal)",
    ["processo", "hoje", "qrcode", "documento", "assunto", "interessado"].every((n) => NOMES_RESERVADOS.has(n)) &&
      !NOMES_RESERVADOS.has("gestor"),
  );

  await nosDoisEditores("dados-processo", async (c: CasoEditor) => {
    usarDocumento(c.doc);
    const v = `[CK${c.versao}]`;
    const w = c.win as unknown as Record<string, unknown>;
    const registro = { atualizacoes: [] as unknown[][], sigiloso: false, falha: false, atual: "#gestor: Ana\nobs antiga" };
    definirAnalisador((html) => new DOMParserLinkedom().parseFromString(html, "text/html") as unknown as Document);
    comOrigem(c.win);
    w.dadosProcessoPro = {
      propProcesso: {
        hdnIdProcedimento: "77",
        txtProtocoloExibir: "5030/2018",
        selInteressadosProcedimento: ["A & B"],
        txaTagsObservacoes: [{ unidade: "GPF", tags: [{ name: "gestor", value: "Ana" }] }],
        txaObservacoes: [{ unidade: "GPF", observacao: "obs antiga" }],
      },
      listDocumentos: [],
    };
    comUnidade(c.doc, "GPF");
    w.checkProcessoSigiloso = () => registro.sigiloso;
    let chamouLegado = 0;
    w.updateDadosProcesso = () => (chamouLegado += 1);
    // o corpo do documento com dois campos: um com valor e um sem
    const CORPO = "<p>Processo #processo e #semvalor</p>";
    if (c.versao === 4) {
      const corpo = (c.ed as FalsoCk4).instancia("txaEditor_1").corpo;
      corpo.replaceChildren(
        ...[...new c.win.DOMParser().parseFromString(`<!doctype html><html><body>${CORPO}</body></html>`, "text/html").body.childNodes].map(
          (n) => corpo.ownerDocument.importNode(n, true),
        ),
      );
    } else {
      const f = c.ed as FalsoCk5;
      f.instancia().dadosPorRaiz.main = CORPO;
      f.elemento("main").replaceChildren(
        ...[...new c.win.DOMParser().parseFromString(`<!doctype html><html><body>${CORPO}</body></html>`, "text/html").body.childNodes].map(
          (n) => c.doc.importNode(n, true),
        ),
      );
    }

    const g = dadosProcesso.globais(ctxDe(c, seiFalso(registro))) as Record<string, Fn>;
    igual(`dados-processo ${v}: globais do contrato`, Object.keys(g).sort(), [
      "getDadosEditor",
      "getDialogDadosEditor",
      "insertDadosEditor",
    ]);

    // chamada de boot (sem elemento): nao abre nada
    g.getDialogDadosEditor();
    checar(`dados-processo ${v}: a chamada de boot, sem elemento, nao abre dialogo`, !dialogoAberto(c.doc));

    // processo sigiloso: avisa e nao abre
    registro.sigiloso = true;
    await g.getDadosEditor(null);
    checar(
      `dados-processo ${v}: processo sigiloso avisa e nao abre`,
      !dialogoAberto(c.doc) && /sigilosos/.test(c.doc.body.textContent ?? ""),
    );
    c.doc.body.querySelector(".spro-aviso")?.remove();
    registro.sigiloso = false;

    // com os dados prontos o clique abre o dialogo
    await g.getDadosEditor(null);
    const d = dialogoAberto(c.doc) as HTMLElement;
    checar(
      `dados-processo ${v}: clique abre o dialogo com 4 abas e sem Cancelar`,
      !!d &&
        d.querySelectorAll('[role="tab"]').length === 4 &&
        ![...d.querySelectorAll("button")].some((b) => /cancelar/i.test(b.textContent ?? "")),
    );
    igual(`dados-processo ${v}: titulo`, d.querySelector("h2")?.textContent, "Dados do processo");

    // ---- aba 1 ----
    const opcoes = [...d.querySelectorAll("#listDados option")];
    const textos = opcoes.map((o) => o.textContent);
    checar(
      `dados-processo ${v}: as opcoes vem dos dados do processo (nucleo), com a entidade virando texto`,
      textos[0] === "Selecione um dado…" && textos[1] === "Processo: 5030/2018" && textos.includes("Interessado: A & B"),
      textos,
    );
    clicar(d, "Inserir");
    checar(
      `dados-processo ${v}: sem escolher nada avisa e nao fecha`,
      !!dialogoAberto(c.doc) && /Escolha o dado/.test(c.doc.body.textContent ?? ""),
    );
    c.doc.body.querySelector(".spro-aviso")?.remove();
    const link = (opcoes[1] as HTMLOptionElement).getAttribute("value") ?? "";
    (d.querySelector("#listDados") as HTMLSelectElement).value = link;
    clicar(d, "Inserir");
    const esperado =
      c.versao === 5
        ? '<a id="lnkSei77" class="ancora_sei" style="text-indent:0px;">5030/2018</a>'
        : '<span contenteditable="false" data-cke-linksei="1" style="text-indent:0px;"><a id="lnkSei77" class="ancoraSei" style="text-indent:0px;">5030/2018</a></span>';
    igual(`dados-processo ${v}: Inserir poe o valor escolhido no cursor (link no formato do editor)`, ultimoInserido(c), esperado);
    checar(`dados-processo ${v}: e fecha o dialogo`, !dialogoAberto(c.doc));

    // ---- abas 2 a 4 ----
    g.getDialogDadosEditor(null);
    const e = dialogoAberto(c.doc) as HTMLElement;
    const aba = (id: string) => e.querySelector(`#dadosTab_${id}`) as HTMLElement;
    aba("substituir").click();
    checar(
      `dados-processo ${v}: na aba Substituir o rodape (botao Inserir) some`,
      e.querySelector(".spro-dialogo-rodape")?.hasAttribute("hidden") === true,
    );
    igual(
      `dados-processo ${v}: a aba mostra quantos campos foram detectados`,
      e.querySelector("#tabReplaceTag_result")?.textContent,
      "2 campos dinâmicos detectados no documento.",
    );
    clicar(e, "Substituir campos dinâmicos");
    igual(
      `dados-processo ${v}: Substituir troca os campos e mostra o resultado com os textos do legado`,
      e.querySelector("#tabReplaceTag_result")?.textContent,
      " 1 campo dinâmico substituído com sucesso!   1 campo dinâmico não substituído.",
    );
    checar(
      `dados-processo ${v}: ... com os icones de sucesso e de alerta`,
      !!e.querySelector("#tabReplaceTag_result i.fa-check-circle") && !!e.querySelector("#tabReplaceTag_result i.fa-exclamation-triangle"),
    );
    const html =
      c.versao === 4 ? (c.ed as FalsoCk4).instancia("txaEditor_1").corpo.innerHTML : (c.ed as FalsoCk5).instancia().dadosPorRaiz.main;
    checar(
      `dados-processo ${v}: o documento ficou com o link do processo e a marca do campo sem valor`,
      /lnkSei77/.test(html ?? "") && /hashField/.test(html ?? ""),
      html,
    );

    aba("lista").click();
    const lista = e.textContent ?? "";
    checar(
      `dados-processo ${v}: a lista de referencia traz campos e avancados`,
      lista.includes("#processo") && lista.includes("#hoje-5") && lista.includes("#documento+1"),
    );

    // ---- aba 3: CRUD dos personalizados ----
    aba("personalizados").click();
    const linhas = () => [...e.querySelectorAll("#tabNewDynamicField_result .spro-linha-campo")];
    igual(
      `dados-processo ${v}: lista os campos ja salvos da unidade`,
      linhas().map((l) => l.getAttribute("data-tag")),
      ["gestor"],
    );
    const nome = e.querySelector("#dinNome") as HTMLInputElement;
    const valor = e.querySelector("#dinValor") as HTMLInputElement;
    const aviso = () => e.querySelector("#tabNewDynamicField_alert")?.textContent ?? "";

    clicar(e, "Salvar campo");
    checar(`dados-processo ${v}: nome e valor vazios avisam`, /Informe o nome e o valor/.test(aviso()) && linhas().length === 1);
    nome.value = "hoje";
    valor.value = "x";
    clicar(e, "Salvar campo");
    checar(
      `dados-processo ${v}: nome reservado e recusado`,
      /reservado/.test(aviso()) && linhas().length === 1 && registro.atualizacoes.length === 0,
    );

    nome.value = "#Prazo Respostá: lixo";
    valor.value = "30 dias";
    clicar(e, "Salvar campo");
    await pausa();
    igual(
      `dados-processo ${v}: nome normalizado (sem #, acento, espaco, maiuscula, depois dos dois pontos)`,
      linhas().map((l) => l.getAttribute("data-tag")),
      ["prazoresposta", "gestor"],
    );
    igual(
      `dados-processo ${v}: grava nas observacoes da unidade (campo novo depois das tags, antes da observacao existente)`,
      registro.atualizacoes.at(-1),
      ["txaObservacoes", "#gestor: Ana\n#prazoresposta: 30 dias\nobs antiga"],
    );
    igual(
      `dados-processo ${v}: o dado novo aparece na aba 1`,
      [...e.querySelectorAll("#listDados option")].at(-1)?.textContent,
      "Personalizado (GPF) #gestor: Ana",
    );
    checar(
      `dados-processo ${v}: campos limpos e sucesso avisado`,
      nome.value === "" && valor.value === "" && /salvo com sucesso/.test(aviso()),
    );

    nome.value = "hostil";
    valor.value = "<img src=x onerror=alert(1)>";
    clicar(e, "Salvar campo");
    await pausa();
    igual(
      `dados-processo ${v}: valor personalizado entra como texto, nunca como HTML`,
      [...e.querySelectorAll("#listDados option")].find((o) => o.textContent?.includes("#hostil"))?.getAttribute("value"),
      "&lt;img src=x onerror=alert(1)&gt;",
    );
    clicar(e, "Remover #hostil");
    await pausa();

    clicar(e, "Editar #gestor");
    igual(`dados-processo ${v}: Editar devolve nome e valor aos campos`, [nome.value, valor.value], ["gestor", "Ana"]);
    valor.value = "Beto";
    clicar(e, "Salvar campo");
    await pausa();
    igual(
      `dados-processo ${v}: salvar o mesmo nome atualiza a linha (sem duplicar)`,
      linhas().map((l) => [l.getAttribute("data-tag"), l.getAttribute("data-valor")]),
      [
        ["prazoresposta", "30 dias"],
        ["gestor", "Beto"],
      ],
    );

    clicar(e, "Remover #prazoresposta");
    await pausa();
    igual(
      `dados-processo ${v}: Remover tira a linha e regrava`,
      [linhas().length, registro.atualizacoes.at(-1)],
      [1, ["txaObservacoes", "#gestor: Beto\nobs antiga"]],
    );
    const memoria = (w.dadosProcessoPro as { propProcesso: { txaTagsObservacoes: Array<{ tags: unknown[] }> } }).propProcesso
      .txaTagsObservacoes[0]?.tags;
    igual(`dados-processo ${v}: os dados em memoria acompanham`, memoria, [{ name: "gestor", value: "Beto" }]);
    igual(`dados-processo ${v}: nao usa mais o updateDadosProcesso legado`, chamouLegado, 0);

    // a gravacao que falha mostra a mensagem no dialogo
    registro.falha = true;
    nome.value = "outro";
    valor.value = "z";
    const memoriaAntes = JSON.stringify((w.dadosProcessoPro as { propProcesso: unknown }).propProcesso);
    clicar(e, "Salvar campo");
    await pausa();
    checar(
      `dados-processo ${v}: gravacao que falha mostra a mensagem, sem "salvo com sucesso"`,
      aviso() !== "" && !/salvo com sucesso/.test(aviso()),
      aviso(),
    );
    igual(
      `dados-processo ${v}: falha da gravacao nao altera a memoria`,
      JSON.stringify((w.dadosProcessoPro as { propProcesso: unknown }).propProcesso),
      memoriaAntes,
    );
    registro.falha = false;
    (e.querySelector("button[aria-label='Fechar']") as HTMLElement).click();

    // ---- I1: a gravacao e uma operacao sobre as Observacoes de agora, nao a lista da memoria do dialogo ----
    {
      const abrirAba3 = async (): Promise<HTMLElement> => {
        await g.getDadosEditor(null);
        const d3 = dialogoAberto(c.doc) as HTMLElement;
        (d3.querySelector("#dadosTab_personalizados") as HTMLElement).click();
        return d3;
      };
      const salvarCampo = async (d3: HTMLElement, nomeC: string, valorC: string): Promise<void> => {
        (d3.querySelector("#dinNome") as HTMLInputElement).value = nomeC;
        (d3.querySelector("#dinValor") as HTMLInputElement).value = valorC;
        clicar(d3, "Salvar campo");
        await pausa();
      };
      const fechar3 = (d3: HTMLElement): void => (d3.querySelector("button[aria-label='Fechar']") as HTMLElement).click();
      const nomesDe = (d3: HTMLElement): Array<string | null> =>
        [...d3.querySelectorAll("#tabNewDynamicField_result .spro-linha-campo")].map((l) => l.getAttribute("data-tag"));
      const tagsMemoria = (): unknown =>
        (w.dadosProcessoPro as { propProcesso: { txaTagsObservacoes: unknown } }).propProcesso.txaTagsObservacoes;

      // primeiro Personalizado de uma unidade sem tags (txaTagsObservacoes null): aparece ao reabrir
      registro.atual = "obs antiga";
      w.dadosProcessoPro = {
        propProcesso: { hdnIdProcedimento: "77", txtProtocoloExibir: "5030/2018", txaTagsObservacoes: null, txaObservacoes: [] },
        listDocumentos: [],
      };
      let d3 = await abrirAba3();
      (d3.querySelector("#dinNome") as HTMLInputElement).value = "a";
      (d3.querySelector("#dinValor") as HTMLInputElement).value = "1";
      clicar(d3, "Salvar campo");
      checar(
        `dados-processo ${v}: durante a gravacao salvar e excluir ficam desabilitados`,
        d3.querySelector("#buttonNewDynamicField")?.hasAttribute("disabled") === true,
      );
      await pausa();
      checar(`dados-processo ${v}: ... e voltam depois`, d3.querySelector("#buttonNewDynamicField")?.hasAttribute("disabled") === false);
      fechar3(d3);
      d3 = await abrirAba3();
      igual(`dados-processo ${v}: primeiro Personalizado da unidade sem tags aparece ao reabrir`, nomesDe(d3), ["a"]);
      igual(`dados-processo ${v}: ... e a memoria ganhou a entrada da unidade`, tagsMemoria(), [
        { unidade: "GPF", tags: [{ name: "a", value: "1" }] },
      ]);

      // gravar #a, a reentrega traz o cache velho (sem #a), reabrir e gravar #b: o POST mantem #a e #b
      (w.dadosProcessoPro as { propProcesso: unknown }).propProcesso = {
        hdnIdProcedimento: "77",
        txtProtocoloExibir: "5030/2018",
        txaTagsObservacoes: null,
        txaObservacoes: [],
      };
      fechar3(d3);
      d3 = await abrirAba3();
      igual(`dados-processo ${v}: com a memoria velha o dialogo nao mostra #a`, nomesDe(d3), []);
      await salvarCampo(d3, "b", "2");
      igual(`dados-processo ${v}: gravar #a, reabrir com cache velho e gravar #b mantem #a nas Observacoes`, registro.atualizacoes.at(-1), [
        "txaObservacoes",
        "#a: 1\n#b: 2\nobs antiga",
      ]);
      fechar3(d3);

      // remover so tira a chave pedida e preserva tags que o dialogo nao conhecia
      registro.atual = "#x: 1\n#gestor: Ana\nobs";
      w.dadosProcessoPro = {
        propProcesso: {
          hdnIdProcedimento: "77",
          txtProtocoloExibir: "5030/2018",
          txaTagsObservacoes: [{ unidade: "GPF", tags: [{ name: "gestor", value: "Ana" }] }],
          txaObservacoes: [],
        },
        listDocumentos: [],
      };
      d3 = await abrirAba3();
      clicar(d3, "Remover #gestor");
      await pausa();
      igual(
        `dados-processo ${v}: remover so tira a chave pedida e preserva tags que o dialogo nao conhecia`,
        registro.atualizacoes.at(-1),
        ["txaObservacoes", "#x: 1\nobs"],
      );
      fechar3(d3);

      // editar com troca de nome: um POST so, o antigo sai e o novo entra
      registro.atual = "#gestor: Ana\nobs";
      w.dadosProcessoPro = {
        propProcesso: {
          hdnIdProcedimento: "77",
          txtProtocoloExibir: "5030/2018",
          txaTagsObservacoes: [{ unidade: "GPF", tags: [{ name: "gestor", value: "Ana" }] }],
          txaObservacoes: [],
        },
        listDocumentos: [],
      };
      d3 = await abrirAba3();
      const antes = registro.atualizacoes.length;
      clicar(d3, "Editar #gestor");
      await salvarCampo(d3, "responsavel", "Ana");
      igual(`dados-processo ${v}: editar com troca de nome faz um POST so`, registro.atualizacoes.length - antes, 1);
      igual(`dados-processo ${v}: ... trocando a chave antiga pela nova`, registro.atualizacoes.at(-1), [
        "txaObservacoes",
        "#responsavel: Ana\nobs",
      ]);
      igual(`dados-processo ${v}: ... e a lista do dialogo so tem a nova`, nomesDe(d3), ["responsavel"]);
      fechar3(d3);
    }
    definirAnalisador(null);

    // sem os dados prontos e sem entrega no prazo: nao abre e avisa
    w.dadosProcessoPro = {};
    await g.getDadosEditor(null, 30);
    checar(
      `dados-processo ${v}: sem os dados do processo o clique nao abre dialogo e avisa`,
      !dialogoAberto(c.doc) && /Os dados do processo não estão disponíveis nesta janela\./.test(c.doc.body.textContent ?? ""),
    );

    // ---- lista parcial e "Carregar todos" ----
    {
      const fechar = () => (dialogoAberto(c.doc)?.querySelector("button[aria-label='Fechar']") as HTMLElement | undefined)?.click();
      const base = (seiPro: unknown, interessado: string) => ({
        propProcesso: {
          hdnIdProcedimento: "77",
          txtProtocoloExibir: "5030/2018",
          selInteressadosProcedimento: [interessado],
          txaTagsObservacoes: [],
          txaObservacoes: [],
        },
        listDocumentos: [],
        ...(seiPro === undefined ? {} : { seiPro }),
      });
      const avisoOrigem = "Abra o editor a partir do processo para listar os documentos.";
      const avisoParcial = "A lista de documentos está incompleta: há pastas fechadas na árvore.";
      const abrir = async (): Promise<HTMLElement> => {
        await g.getDadosEditor(null);
        return dialogoAberto(c.doc) as HTMLElement;
      };
      const textoAviso = (d: HTMLElement) => d.querySelector(".spro-aviso-lista label")?.textContent ?? "";
      const botao = (d: HTMLElement) =>
        [...d.querySelectorAll("button")].find((b) => /Carregar todos|Carregando pastas/.test(b.textContent ?? ""));

      w.dadosProcessoPro = base({ origem: false, listaParcial: false }, "Antes");
      let d2 = await abrir();
      checar(`dados-processo ${v}: sem origem: so o aviso, sem botao`, textoAviso(d2) === avisoOrigem && !botao(d2), textoAviso(d2));
      fechar();

      w.dadosProcessoPro = base({ origem: true, listaParcial: false }, "Antes");
      d2 = await abrir();
      checar(`dados-processo ${v}: origem e lista completa: nenhum aviso`, textoAviso(d2) === "" && !botao(d2));
      fechar();

      w.dadosProcessoPro = base(undefined, "Antes");
      d2 = await abrir();
      checar(`dados-processo ${v}: entrega sem seiPro: nenhum aviso`, textoAviso(d2) === "" && !botao(d2));
      fechar();

      // origem com pastas fechadas: o botao dispara o evento e, ao fim, as opcoes sao refeitas com a nova entrega
      const arv = arvoreDeContagem(["contando:1/2", "contando:2/2", "pronto"]);
      const topo = parseHTML('<html><body><iframe id="ifrArvore"></iframe></body></html>').document;
      Object.defineProperty(topo.getElementById("ifrArvore"), "contentDocument", { get: () => arv.doc });
      w.opener = { top: { document: topo } };
      const ouvintes: Array<(ev: unknown) => void> = [];
      w.addEventListener = (t: string, f: (ev: unknown) => void) => void (t === "message" && ouvintes.push(f));
      w.removeEventListener = () => {};
      const origin = (c.win as unknown as { location: { origin: string } }).location.origin;
      const entregar = (dados: unknown) => {
        for (const f of ouvintes) f({ source: c.win, origin, data: { [CAMPO_MENSAGEM]: "dados", dados } });
      };
      let entrega = base({ origem: true, listaParcial: true }, "Antes");
      w.postMessage = (m: Record<string, unknown>) => {
        if (m[CAMPO_MENSAGEM] === "pedir") setTimeout(() => entregar(entrega), 0);
      };
      const desligar = receberDados(ctxDe(c));
      await pausa();
      d2 = await abrir();
      checar(
        `dados-processo ${v}: lista parcial: aviso e botao Carregar todos`,
        textoAviso(d2) === avisoParcial && botao(d2)?.textContent === "Carregar todos",
        textoAviso(d2),
      );
      const antes = [...d2.querySelectorAll("#listDados option")].map((o) => o.textContent);
      checar(
        `dados-processo ${v}: antes da carga so ha o interessado antigo`,
        antes.some((t) => /Interessado: Antes/.test(t ?? "")) && !antes.some((t) => /Interessado: Depois/.test(t ?? "")),
        antes,
      );
      entrega = base({ origem: true, listaParcial: false }, "Depois");
      clicar(d2, "Carregar todos");
      checar(
        `dados-processo ${v}: durante a carga o botao fica desabilitado`,
        botao(d2)?.hasAttribute("disabled") === true && /^Carregando pastas/.test(botao(d2)?.textContent ?? ""),
        botao(d2)?.textContent,
      );
      await pausa(8);
      checar(
        `dados-processo ${v}: durante a carga o texto mostra o progresso (a/b)`,
        /^Carregando pastas \(\d\/2\)…$/.test(botao(d2)?.textContent ?? ""),
        botao(d2)?.textContent,
      );
      await pausa(100);
      const depois = [...d2.querySelectorAll("#listDados option")].map((o) => o.textContent);
      checar(
        `dados-processo ${v}: ao terminar as opcoes sao refeitas com os dados novos`,
        depois.some((t) => /Interessado: Depois/.test(t ?? "")),
        depois,
      );
      checar(`dados-processo ${v}: ... e o aviso e o botao saem`, textoAviso(d2) === "" && !botao(d2), textoAviso(d2));
      desligar();
      fechar();
    }
  });
}
