import { JSDOM } from "jsdom";
import { criarAdaptador } from "../../src/adaptador";
import { recurso as importarDoc, linksDiretos, wordParaSei } from "../../src/recursos/importar-doc";
import type { Contexto } from "../../src/recursos/tipos";
import { sanitizarImportado } from "../../src/util/sanitizar";
import { clicar, usarDocumento } from "../dialogo";
import { type CasoEditor, criarCk4, criarCk5, type FalsoCk4, type FalsoCk5, nosDoisEditores, ultimoInserido } from "../falsos";
import { checar, espiarSalvar, igual, instalarDom, secao, tique } from "../util";

type Fn = (...a: unknown[]) => unknown;

const analisarDe =
  (doc: Document) =>
  (html: string): Document =>
    new (doc.defaultView as unknown as { DOMParser: typeof DOMParser }).DOMParser().parseFromString(html, "text/html");

const dialogos = (doc: Document) => [...doc.querySelectorAll("dialog.spro-dialogo[open]")] as HTMLElement[];

function arquivo(nome: string, bytes: number[] | string): File {
  const dados = typeof bytes === "string" ? new TextEncoder().encode(bytes) : Uint8Array.from(bytes);
  return {
    name: nome,
    arrayBuffer: async () => dados.buffer.slice(dados.byteOffset, dados.byteOffset + dados.byteLength),
  } as unknown as File;
}

function escolher(d: HTMLElement, f: File | null): void {
  const entrada = d.querySelector("#fileInputImportHTMLDocx") as HTMLInputElement;
  Object.defineProperty(entrada, "files", { configurable: true, value: f ? [f] : [] });
}

const marcar = (d: HTMLElement, id: string, ligado: boolean) => {
  const el = d.querySelector(`#${id}`) as HTMLInputElement;
  if (ligado) el.setAttribute("checked", "checked");
  else el.removeAttribute("checked");
};

async function verificarSomenteLeitura(): Promise<void> {
  const f = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Corpo", html: "<p>fixo</p>", somenteLeitura: true }] });
  usarDocumento(f.doc);
  let pedidos = 0;
  let recusas = 0;
  const adaptador = criarAdaptador(f.win);
  adaptador.aoRecusarEscrita(() => {
    recusas += 1;
  });
  const g = importarDoc.globais({
    adaptador,
    doc: f.doc,
    win: f.win,
    base: "",
    checkOpcao: () => true,
    verifyOpcao: () => false,
    sanitizar: (html) => html,
    fetch: (async () => {
      pedidos += 1;
      return { ok: true, text: async () => "<p>x</p>" };
    }) as unknown as typeof fetch,
  }) as Record<string, Fn>;
  const feito = await g.getGoogleDocs("https://docs.google.com/document/d/A/edit");
  const html = g.loadFileImportEditor("<p>novo</p>");
  igual("importar-doc: secao somente leitura recusa sem pedir nada a rede", [feito, html, pedidos, recusas], [false, false, 0, 2]);
}

/** Recurso com a rede presa: `soltar` responde o pedido pendente. */
function comRedePresa(win: Window, doc: Document) {
  usarDocumento(doc);
  const purificador = new JSDOM("").window as unknown as Window;
  let soltar: (r: { ok: boolean; texto: string }) => void = () => {};
  const adaptador = criarAdaptador(win);
  const g = importarDoc.globais({
    adaptador,
    doc,
    win,
    base: "",
    checkOpcao: () => true,
    verifyOpcao: () => false,
    sanitizar: (html) => sanitizarImportado(html, purificador),
    fetch: (() =>
      new Promise((ok) => {
        soltar = (r) => ok({ ok: r.ok, text: async () => r.texto });
      })) as unknown as typeof fetch,
  }) as Record<string, Fn>;
  const abrir = async () => {
    g.importDocPro(null);
    const d = dialogos(doc)[0] as HTMLElement;
    (d.querySelector("#impTab_docs") as HTMLElement).click();
    (d.querySelector("#urlGDocs") as HTMLInputElement).value = "https://docs.google.com/document/d/A/edit";
    clicar(d, "Inserir");
    await tique(10);
    return d;
  };
  const botao = (d: HTMLElement) => d.querySelector(".spro-dialogo-rodape button") as HTMLButtonElement;
  const confirmacao = () => dialogos(doc).at(-1) as HTMLElement;
  return {
    g,
    adaptador,
    abrir,
    botao,
    confirmacao,
    soltar: (ok = true, texto = "<html><body><p>importado</p></body></html>") => soltar({ ok, texto }),
  };
}

const IMPORTADO = '<p class="Texto_Alinhado_Esquerda">importado</p>';
const SECOES = [
  { nome: "txaEditor_1", titulo: "Cabeçalho", html: "<p>cab</p>", somenteLeitura: true },
  { nome: "txaEditor_2", titulo: "Título", html: "<p>titulo</p>" },
  { nome: "txaEditor_3", titulo: "Corpo do Texto", html: "<p>corpo</p>" },
];

async function verificarAlvoEProgresso(): Promise<void> {
  const htmlDe = (f: FalsoCk4) => ["1", "2", "3"].map((n) => f.instancia(`txaEditor_${n}`).corpo.innerHTML);
  {
    const f = criarCk4({ secoes: SECOES });
    const t = comRedePresa(f.win, f.doc);
    const d = await t.abrir();
    checar(
      "importar-doc: confirmacao diz a secao que sera substituida (sem foco: Corpo do Texto)",
      /seção “Corpo do Texto”/.test(t.confirmacao().textContent ?? "") && /outras seções não mudam/.test(t.confirmacao().textContent ?? ""),
      t.confirmacao().textContent,
    );
    clicar(t.confirmacao(), "Substituir");
    await tique(10);
    igual(
      "importar-doc: durante a importacao o Inserir fica desabilitado",
      [t.botao(d).disabled, t.botao(d).textContent],
      [true, "Importando…"],
    );
    t.soltar(false);
    await tique(20);
    igual("importar-doc: no erro o Inserir volta", [t.botao(d).disabled, t.botao(d).textContent], [false, "Inserir"]);
    clicar(d, "Inserir");
    await tique(10);
    clicar(t.confirmacao(), "Substituir");
    await tique(10);
    t.soltar();
    await tique(30);
    igual("importar-doc: sem foco, substitui o Corpo do Texto", htmlDe(f), ["<p>cab</p>", "<p>titulo</p>", IMPORTADO]);
  }
  {
    const f = criarCk4({ secoes: SECOES });
    const t = comRedePresa(f.win, f.doc);
    f.focar("txaEditor_2");
    await t.abrir();
    checar("importar-doc: com foco, cita a secao do cursor", /seção “Título”/.test(t.confirmacao().textContent ?? ""));
    clicar(t.confirmacao(), "Substituir");
    await tique(10);
    t.soltar();
    await tique(30);
    igual("importar-doc: com foco, substitui a secao focada", htmlDe(f), ["<p>cab</p>", IMPORTADO, "<p>corpo</p>"]);
  }
  {
    // no SEI o CK4 nao traz o nome da secao: fica a de mais paragrafos
    const f = criarCk4({
      secoes: [
        { nome: "txaEditor_2", titulo: "", html: "<p>t</p>" },
        { nome: "txaEditor_3", titulo: "", html: "<p>a</p><p>b</p>" },
      ],
    });
    const t = comRedePresa(f.win, f.doc);
    await t.abrir();
    checar(
      "importar-doc: sem nome de secao, a confirmacao nao promete o documento todo",
      /texto principal/.test(t.confirmacao().textContent ?? ""),
    );
    clicar(t.confirmacao(), "Substituir");
    await tique(10);
    t.soltar();
    await tique(30);
    igual(
      "importar-doc: sem nome de secao, substitui a de mais paragrafos",
      [f.instancia("txaEditor_2").corpo.innerHTML, f.instancia("txaEditor_3").corpo.innerHTML],
      ["<p>t</p>", IMPORTADO],
    );
  }
  {
    const f = criarCk4({ secoes: SECOES });
    const t = comRedePresa(f.win, f.doc);
    const d = await t.abrir();
    clicar(t.confirmacao(), "Substituir");
    await tique(10);
    (d.closest("dialog") as HTMLDialogElement).close();
    t.soltar();
    await tique(30);
    igual("importar-doc: dialogo fechado durante a importacao: nada entra", htmlDe(f), ["<p>cab</p>", "<p>titulo</p>", "<p>corpo</p>"]);
  }
  {
    // planilha com varias abas: o Google carrega as celulas por script e sobra o esqueleto vazio
    const f = criarCk4({ secoes: SECOES });
    const t = comRedePresa(f.win, f.doc);
    const d = await t.abrir();
    clicar(t.confirmacao(), "Substituir");
    await tique(10);
    t.soltar(true, '<html><body><div id="sheets-viewport"><div id="1" style="display:none"> </div></div><p>&nbsp;</p></body></html>');
    await tique(30);
    igual("importar-doc: sem conteudo nao substitui", htmlDe(f), ["<p>cab</p>", "<p>titulo</p>", "<p>corpo</p>"]);
    checar(
      "importar-doc: sem conteudo avisa e mantem o dialogo",
      /Não há conteúdo para importar/.test(f.doc.body.textContent ?? "") && !!d.closest("dialog[open]"),
    );
    const g = t.g.loadFileImportEditor as Fn;
    igual(
      "importar-doc: tabela vazia ou so imagem contam como conteudo",
      [g("<table><tbody><tr><td></td></tr></tbody></table>"), g('<p><img src="data:image/png;base64,A"></p>')],
      [true, true],
    );
  }
  {
    const f = criarCk5({
      montarLogo: false,
      secoes: [
        { raiz: "cab", label: "Cabeçalho", html: "<p>cab</p>", somenteLeitura: true },
        { raiz: "main", label: "Corpo do Texto", html: "<p>corpo</p>", principal: true },
      ],
    });
    const inst = f.montar();
    const t = comRedePresa(f.win, f.doc);
    f.selecionar({ raiz: "cab", elemento: f.elemento("cab").querySelector("p") });
    await t.abrir();
    checar("importar-doc [CK5]: confirmacao cita o Corpo do Texto", /seção “Corpo do Texto”/.test(t.confirmacao().textContent ?? ""));
    clicar(t.confirmacao(), "Substituir");
    await tique(10);
    t.soltar();
    await tique(30);
    igual(
      "importar-doc [CK5]: cursor no Cabecalho somente leitura nao impede substituir o Corpo",
      [inst.dadosPorRaiz.main, inst.dadosPorRaiz.cab],
      [IMPORTADO, "<p>cab</p>"],
    );
  }
}

export async function verificarImportarDoc(): Promise<void> {
  secao("recurso importar-doc");
  await verificarSomenteLeitura();
  await verificarAlvoEProgresso();

  // ---- limpeza Word -> SEI (sobre string) ----
  const doc = instalarDom();
  const word = wordParaSei(
    [
      '<style>p{}</style><meta charset="x"><script>x</script><!-- c -->',
      '<div class="WordSection1">',
      '<p class="MsoNormal" align="center" style="x"><span>Titulo</span><o:p></o:p></p>',
      '<p class="MsoNormal"><span>a</span><del>velho</del> <ins>novo</ins><del>&nbsp;</del></p>',
      '<a class="msocomanchor">c</a><div style="mso-element:comment-list">lista</div>',
      "</div>",
    ].join(""),
    analisarDe(doc),
  );
  checar(
    "wordParaSei: tira estilo, meta, script, comentarios, ancoras e lista de comentarios do Word",
    !/<style|<meta|<script|<!--|msocomanchor|comment-list|o:p/.test(word),
    word,
  );
  checar("wordParaSei: desembrulha .WordSection1", !word.includes("WordSection1"), word);
  checar(
    "wordParaSei: MsoNormal centralizado vira Texto_Centralizado, sem align/style/spans",
    /<p class="Texto_Centralizado">Titulo<\/p>/.test(word),
    word,
  );
  checar(
    "wordParaSei: MsoNormal comum vira Texto_Justificado_Recuo_Primeira_Linha",
    word.includes('class="Texto_Justificado_Recuo_Primeira_Linha"'),
    word,
  );
  checar(
    "wordParaSei: <del> vira riscado vermelho e <ins> sublinhado azul; vazios somem",
    word.includes('<span style="color:#FF0000;"><s>velho</s></span>') &&
      word.includes('<span style="color:#0000FF;"><u>novo</u></span>') &&
      !word.includes("<del") &&
      !word.includes("<ins"),
    word,
  );

  const google = analisarDe(doc)(
    '<html><body><a href="https://www.google.com/url?q=https%3A%2F%2Fexemplo.gov.br%2Fx&sa=D">link</a><a href="https://ok.gov.br/">ok</a><a name="x">a</a></body></html>',
  ).body;
  linksDiretos(google);
  checar(
    "linksDiretos: o redirecionamento do Google vira o link direto, com target e rel; ancora sem href fica",
    google.innerHTML.includes('href="https://exemplo.gov.br/x"') &&
      google.innerHTML.includes('target="_blank"') &&
      google.innerHTML.includes('rel="noreferrer"') &&
      google.innerHTML.includes('href="https://ok.gov.br/"') &&
      google.innerHTML.includes('<a name="x">a</a>'),
    google.innerHTML,
  );

  await nosDoisEditores("importar-doc", async (c: CasoEditor) => {
    usarDocumento(c.doc);
    const v = `[CK${c.versao}]`;
    const w = c.win as unknown as Record<string, unknown>;
    const registro = { urls: [] as string[], substituicoes: 0 };
    let respostaGoogle: { ok: boolean; texto: string } = {
      ok: true,
      texto: '<html><body><script>x</script><p onclick="alert(1)">da planilha</p><iframe></iframe></body></html>',
    };
    w.mammoth = { convertToHtml: async () => ({ value: '<p class="MsoNormal">do docx</p>' }) };
    // a troca das #hashtags e a do nucleo (`substituirCampos`): conta as vezes que ela le os campos do documento
    w.dadosProcessoPro = { propProcesso: {}, listDocumentos: [] };
    const salvar = espiarSalvar(c.win, c.doc);
    const purificador = new JSDOM("").window as unknown as Window;
    const adaptador = criarAdaptador(c.win);
    const lerCorpo = adaptador.findInBody.bind(adaptador);
    adaptador.findInBody = ((editor: object, seletor: string) => {
      if (seletor === "p") registro.substituicoes += 1;
      return lerCorpo(editor, seletor);
    }) as typeof adaptador.findInBody;
    const ctx: Contexto = {
      adaptador,
      doc: c.doc,
      win: c.win,
      base: "",
      checkOpcao: () => true,
      verifyOpcao: () => false,
      sanitizar: (html) => sanitizarImportado(html, purificador),
      imagemParaDataUri: async () => "data:image/png;base64,GOOGLE",
      fetch: (async (url: string) => {
        registro.urls.push(url);
        return { ok: respostaGoogle.ok, text: async () => respostaGoogle.texto };
      }) as unknown as typeof fetch,
    };
    const g = importarDoc.globais(ctx) as Record<string, Fn>;
    igual(`importar-doc ${v}: globais do contrato`, Object.keys(g).sort(), [
      "converterDocxParaHtml",
      "getGoogleDocs",
      "getGoogleSheets",
      "handleFileImport",
      "importDocPro",
      "importGoogleByUrl",
      "loadFileImportEditor",
      "loadFileImportHTML",
      "wordToSEI",
    ]);
    const ed = ctx.adaptador.getInstance(null) as object;
    const dados = () => ctx.adaptador.getData(ed);
    const inserido = () => ultimoInserido(c) ?? "";
    const aviso = () => c.doc.body.textContent ?? "";
    const limparAvisos = () => {
      for (const a of c.doc.body.querySelectorAll(".spro-aviso")) a.remove();
    };

    // ---- dialogo ----
    g.importDocPro(null);
    const d = dialogos(c.doc)[0] as HTMLElement;
    checar(
      `importar-doc ${v}: abre com 3 abas e sem Cancelar`,
      !!d &&
        d.querySelectorAll('[role="tab"]').length === 3 &&
        ![...d.querySelectorAll("button")].some((b) => /cancelar/i.test(b.textContent ?? "")),
    );
    igual(`importar-doc ${v}: titulo`, d.querySelector("h2")?.textContent, "Inserir conteúdo externo");

    clicar(d, "Inserir");
    checar(`importar-doc ${v}: sem arquivo avisa e nao fecha`, /Escolha um arquivo/.test(aviso()) && dialogos(c.doc).length === 1);
    limparAvisos();
    escolher(d, arquivo("nota.txt", "x"));
    clicar(d, "Inserir");
    await tique(10);
    checar(
      `importar-doc ${v}: extensao nao suportada avisa e nao pede confirmacao`,
      /Formato não suportado/.test(aviso()) && dialogos(c.doc).length === 1,
    );
    limparAvisos();

    // ---- .html substituindo tudo: confirma antes ----
    escolher(d, arquivo("pagina.html", "<p>novo texto</p>"));
    clicar(d, "Inserir");
    await tique(10);
    let confirmacao = dialogos(c.doc).at(-1) as HTMLElement;
    checar(
      `importar-doc ${v}: substituir tudo pede confirmacao (Substituir / Voltar)`,
      dialogos(c.doc).length === 2 && /Substituir todo o conteúdo/.test(confirmacao.textContent ?? ""),
    );
    clicar(confirmacao, "Voltar");
    await tique(10);
    checar(
      `importar-doc ${v}: Voltar nao altera o documento e mantem o dialogo`,
      !dados().includes("novo texto") && dialogos(c.doc).length === 1,
    );
    clicar(d, "Inserir");
    await tique(10);
    confirmacao = dialogos(c.doc).at(-1) as HTMLElement;
    clicar(confirmacao, "Substituir");
    await tique(700);
    checar(
      `importar-doc ${v}: Substituir troca o documento, fecha o dialogo e habilita Salvar`,
      dados().includes("novo texto") &&
        !dados().includes("<p>texto</p>") &&
        dialogos(c.doc).length === 0 &&
        (c.versao !== 4 || salvar.vezes() >= 1),
      dados(),
    );
    igual(`importar-doc ${v}: com "substituir campos" marcado troca os campos (nucleo)`, registro.substituicoes, 1);

    // ---- .docx substituindo tudo: confirma e o documento sai limpo (Word -> SEI) ----
    g.importDocPro(null);
    const dw = dialogos(c.doc)[0] as HTMLElement;
    marcar(dw, "replaceTags", false);
    escolher(dw, arquivo("modelo.docx", "x"));
    clicar(dw, "Inserir");
    await tique(10);
    clicar(dialogos(c.doc).at(-1) as HTMLElement, "Substituir");
    await tique(50);
    checar(
      `importar-doc ${v}: .docx substituindo tudo entra limpo pelo Word->SEI`,
      dados().includes("do docx") && dados().includes("Texto_Justificado_Recuo_Primeira_Linha") && !dados().includes("MsoNormal"),
      dados(),
    );

    // ---- .docx sem substituir: entra antes do paragrafo do cursor, ja limpo ----
    g.importDocPro(null);
    const d2 = dialogos(c.doc)[0] as HTMLElement;
    marcar(d2, "replaceText", false);
    marcar(d2, "replaceTags", false);
    escolher(d2, arquivo("modelo.docx", "x"));
    clicar(d2, "Inserir");
    await tique(50);
    checar(
      `importar-doc ${v}: .docx passa pelo conversor e entra antes do cursor, sem confirmar`,
      inserido().includes("do docx") && dialogos(c.doc).length === 0,
      inserido(),
    );
    igual(`importar-doc ${v}: sem a opcao, nao troca campos`, registro.substituicoes, 1);

    // ---- codificacao ----
    const bytes = [0x3c, 0x70, 0x3e, 0xe9, 0x3c, 0x2f, 0x70, 0x3e];
    for (const [corrigir, esperado] of [
      [true, "é"],
      [false, "�"],
    ] as const) {
      g.importDocPro(null);
      const dc = dialogos(c.doc)[0] as HTMLElement;
      marcar(dc, "replaceText", false);
      marcar(dc, "replaceTags", false);
      marcar(dc, "importWord", corrigir);
      escolher(dc, arquivo("antigo.html", bytes));
      clicar(dc, "Inserir");
      await tique(50);
      checar(
        `importar-doc ${v}: .html ${corrigir ? "com" : "sem"} "corrigir codificacao" le ${corrigir ? "como Windows-1252" : "como UTF-8"}`,
        inserido().includes(esperado),
        inserido(),
      );
    }

    // ---- Google ----
    g.importDocPro(null);
    const dg = dialogos(c.doc)[0] as HTMLElement;
    (dg.querySelector("#imp" + "Tab_docs") as HTMLElement).click();
    clicar(dg, "Inserir");
    checar(`importar-doc ${v}: Google Docs sem endereco avisa`, /Informe o endereço do Google Docs/.test(aviso()));
    limparAvisos();
    const urlDocs = dg.querySelector("#urlGDocs") as HTMLInputElement;
    urlDocs.value = "https://exemplo.gov.br/nada";
    clicar(dg, "Inserir");
    await tique(10);
    checar(
      `importar-doc ${v}: endereco do Google Docs invalido avisa`,
      /Endereço do documento inválido/.test(aviso()) && registro.urls.length === 0,
    );
    limparAvisos();
    urlDocs.value = "https://docs.google.com/document/d/ABC123/edit";
    marcar(dg, "replaceTextDocs", false);
    clicar(dg, "Inserir");
    await tique(50);
    const urlEsperada = "https://docs.google.com/feeds/download/documents/export/Export?id=ABC123&exportFormat=html";
    igual(`importar-doc ${v}: busca o HTML exportado, nos dois editores`, registro.urls.at(-1), urlEsperada);
    checar(
      `importar-doc ${v}: insere antes do cursor ja sanitizado`,
      inserido().includes("da planilha") && !/<script|onclick|<iframe/.test(inserido()),
      inserido(),
    );
    checar(`importar-doc ${v}: Google concluido fecha o dialogo`, dialogos(c.doc).length === 0);
    checar(
      `importar-doc ${v}: o paragrafo do Google entra com a classe do SEI`,
      inserido().includes("Texto_Alinhado_Esquerda"),
      inserido(),
    );

    // "Substituir todo o documento" (marcado por padrao): confirma; "Voltar" deixa tudo como estava
    const abrirDocs = async () => {
      g.importDocPro(null);
      const dx = dialogos(c.doc)[0] as HTMLElement;
      (dx.querySelector("#impTab_docs") as HTMLElement).click();
      (dx.querySelector("#urlGDocs") as HTMLInputElement).value = "https://docs.google.com/document/d/ABC123/edit";
      clicar(dx, "Inserir");
      await tique(20);
      return dx;
    };
    respostaGoogle = {
      ok: true,
      texto: '<html><body><p>doc do google</p><p><span><img src="https://lh3.google.com/a.png"></span></p></body></html>',
    };
    let antes = dados();
    const pedidosAntes = registro.urls.length;
    await abrirDocs();
    clicar(dialogos(c.doc).at(-1) as HTMLElement, "Voltar");
    await tique(20);
    checar(
      `importar-doc ${v}: Voltar no Google Docs nao pede nada nem altera o documento`,
      dados() === antes && registro.urls.length === pedidosAntes && dialogos(c.doc).length === 1,
    );
    clicar(dialogos(c.doc)[0] as HTMLElement, "Fechar");
    await abrirDocs();
    // o desfazer: no CK4 um passo (snapshot antes e depois); no CK5 o `data.set` desfazivel
    const passos = () => (c.versao === 4 ? (c.ed as FalsoCk4).instancia("txaEditor_1").snapshots : 0);
    const passosAntes = passos();
    const gravacoes: unknown[] = [];
    if (c.versao === 5) {
      const inst = (c.ed as FalsoCk5).instancia();
      const original = inst.data.set;
      inst.data.set = ((valor: string | Record<string, string>, opcoes?: unknown) => {
        gravacoes.push(opcoes);
        original(valor);
      }) as typeof inst.data.set;
    }
    clicar(dialogos(c.doc).at(-1) as HTMLElement, "Substituir");
    await tique(50);
    if (c.versao === 4) igual(`importar-doc ${v}: substituir vira um passo de desfazer`, passos() - passosAntes, 2);
    else igual(`importar-doc ${v}: substituir e desfazivel`, gravacoes[0], { batchType: { isUndoable: true } });
    checar(
      `importar-doc ${v}: Substituir troca o documento pelo do Google e fecha`,
      dados().includes("doc do google") && !dados().includes("do docx") && dialogos(c.doc).length === 0,
      dados(),
    );
    checar(
      `importar-doc ${v}: a imagem do Google entra em base64`,
      dados().includes("data:image/png;base64,GOOGLE") && !dados().includes("lh3.google.com"),
      dados(),
    );
    // falha de rede com "substituir" confirmado: o documento fica intacto
    respostaGoogle = { ok: false, texto: "" };
    antes = dados();
    await abrirDocs();
    clicar(dialogos(c.doc).at(-1) as HTMLElement, "Substituir");
    await tique(50);
    checar(
      `importar-doc ${v}: falha de rede nao altera o documento e mantem o dialogo`,
      dados() === antes && dialogos(c.doc).length === 1 && /Nenhum documento encontrado/.test(aviso()),
    );
    clicar(dialogos(c.doc)[0] as HTMLElement, "Fechar");
    limparAvisos();
    respostaGoogle = { ok: true, texto: "<html><body><p>da planilha</p></body></html>" };
    if (c.versao === 5) {
      // planilha publicada
      g.importDocPro(null);
      const dp = dialogos(c.doc)[0] as HTMLElement;
      (dp.querySelector("#impTab_sheets") as HTMLElement).click();
      (dp.querySelector("#urlGSheets") as HTMLInputElement).value =
        "https://docs.google.com/spreadsheets/d/e/2PACX-abc/pubhtml?widget=true";
      marcar(dp, "replaceTextSheets", false);
      clicar(dp, "Inserir");
      await tique(50);
      igual(
        `importar-doc ${v}: planilha usa o endereco publicado (/e/<id>/pubhtml)`,
        registro.urls.at(-1),
        "https://docs.google.com/spreadsheets/d/e/2PACX-abc/pubhtml",
      );
      // falha de rede / resposta vazia
      respostaGoogle = { ok: false, texto: "" };
      g.importDocPro(null);
      const df = dialogos(c.doc)[0] as HTMLElement;
      (df.querySelector("#impTab_docs") as HTMLElement).click();
      (df.querySelector("#urlGDocs") as HTMLInputElement).value = "https://docs.google.com/document/d/ZZZ/edit";
      marcar(df, "replaceTextDocs", false);
      limparAvisos();
      clicar(df, "Inserir");
      await tique(50);
      checar(
        `importar-doc ${v}: resposta vazia avisa e mantem o dialogo aberto`,
        /Nenhum documento encontrado/.test(aviso()) && dialogos(c.doc).length === 1,
      );
    }
  });
}
