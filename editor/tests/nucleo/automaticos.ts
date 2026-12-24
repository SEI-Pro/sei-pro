import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { criarAdaptador } from "../../src/adaptador";
import { alvoAutomaticoCk4, executarAutomaticos, modeloCertidao, submeter } from "../../src/nucleo/automaticos";
import { iniciarNucleo } from "../../src/nucleo/boot";
import type { Contexto } from "../../src/recursos/tipos";
import { criarCk4, criarCk5, type FalsoCk4, type FalsoCk5 } from "../falsos";
import { checar, espiarSalvar, igual, secao } from "../util";

const aqui = dirname(fileURLToPath(import.meta.url));
const LEGADO = JSON.parse(readFileSync(join(aqui, "../legado-certidao.json"), "utf8")) as {
  nome: string;
  conteudo: string;
  modelo: string;
};

type Chamada = [string, unknown[]];
type Janela = Record<string, unknown>;

const URL_CERTIDAO = "https://sei.exemplo/sei/controlador.php?acao=editor_montar&id_procedimento=1&id_documento=2#&acao_pro=set_certidao";
const URL_AUTOMATICO =
  "https://sei.exemplo/sei/controlador.php?acao=editor_montar&id_procedimento=1&id_documento=2#&acao_pro=set_automatico";
const URL_SEM_ACAO = "https://sei.exemplo/sei/controlador.php?acao=editor_montar&id_procedimento=1&id_documento=2";

/** Relogio falso na janela: `setTimeout` so enfileira; `passo()` roda o proximo (sem dormir). */
function relogio(win: Window): { passo(): boolean; pendentes(): number; intervalos: number[] } {
  const fila: Array<() => void> = [];
  const intervalos: number[] = [];
  (win as unknown as { setTimeout: unknown }).setTimeout = (fn: () => void, ms: number) => {
    fila.push(fn);
    intervalos.push(ms);
    return fila.length;
  };
  return {
    passo() {
      const fn = fila.shift();
      fn?.();
      return !!fn;
    },
    pendentes: () => fila.length,
    intervalos,
  };
}
function esvaziar(r: ReturnType<typeof relogio>, teto = 100): void {
  for (let i = 0; i < teto && r.passo(); i++);
}

/** `sessionStorage` falso, no formato do legado: valores em JSON (o `sessionStorageStorePro`). */
function sessaoCom(
  chaves: Record<string, string>,
): Pick<Storage, "getItem" | "removeItem"> & { removidas: string[]; dados: Map<string, string> } {
  const dados = new Map(Object.entries(chaves).map(([k, v]) => [k, JSON.stringify(v)]));
  const removidas: string[] = [];
  return {
    dados,
    removidas,
    getItem: (k) => dados.get(k) ?? null,
    removeItem: (k) => {
      removidas.push(k);
      dados.delete(k);
    },
  };
}
/** Com um trecho marcado: a certidao de um documento sem marca de sigilo nao e salva. */
const CERTIDAO = { dadosDocCertidao: '<p>conteudo original <span class="sigiloSEI">segredo</span></p>', nomeDocCertidao: "Ofício 1" };
const AUTOMATICO = { dadosDocAutomatico: "<p>comparado</p>", nomeDocAutomatico: "Comparação" };

function espioes(win: Window, registro: Chamada[]): void {
  const w = win as unknown as Janela;
  w.actionsMarkSigilo = (...a: unknown[]) => {
    registro.push(["actionsMarkSigilo", a]);
  };
  espiarSalvar(win, win.document, () => registro.push(["salvar", []]));
}
const contar = (r: Chamada[], nome: string) => r.filter(([n]) => n === nome).length;
const AVISO_TARJA = "Não foi possível aplicar a tarja de sigilo; a certidão não foi salva.";

function ctxDe(doc: Document, win: Window): Contexto {
  (globalThis as { document?: Document }).document = doc;
  return { adaptador: criarAdaptador(win), doc, win, base: "", checkOpcao: () => true, verifyOpcao: () => false };
}

/** Instancia CK4 falsa que conta os envios do formulario (`editor.element.$.form.submit()`). */
function formularioNaInstancia(f: FalsoCk4, nome: string, envios: string[]): void {
  (f.instancia(nome) as unknown as { element: unknown }).element = { $: { form: { submit: () => envios.push(nome) } } };
}

function ck4Corpo(): FalsoCk4 {
  return criarCk4({
    secoes: [
      { nome: "txaEditor_1", titulo: "Cabeçalho", html: "<p>cab</p>", somenteLeitura: true },
      { nome: "txaEditor_2", titulo: "Processo e Interessado", html: "<p>proc</p>" },
      { nome: "txaEditor_3", titulo: "Corpo do Texto", html: "<p>corpo antigo</p>" },
    ],
  });
}

function verificarModelo(): void {
  secao("automaticos: modelo da certidao");
  igual("identico ao legado (NOME e CONTEUDO)", modeloCertidao(LEGADO.nome, LEGADO.conteudo), LEGADO.modelo);
  const m = modeloCertidao('<b>Ofício & "x"</b>', "<p>c</p>");
  checar("o nome entra escapado no inicio", m.includes("Início do(a) &lt;b&gt;Ofício &amp; &quot;x&quot;&lt;/b&gt;"), m.slice(0, 400));
  checar("... e no fim", m.includes("Fim do(a) &lt;b&gt;Ofício &amp; &quot;x&quot;&lt;/b&gt;<br>"));
  checar("o conteudo entra como HTML, sem escape", m.includes("<p>c</p>") && !m.includes("&lt;p&gt;c"));
  checar("nao sobra marcacao do nome", !m.includes("<b>Ofício"));
}

function verificarAlvo(): void {
  secao("automaticos: alvo do CK4");
  {
    const f = ck4Corpo();
    const c = ctxDe(f.doc, f.win);
    const alvo = alvoAutomaticoCk4(c);
    igual("SEI 4.1: a secao 'Corpo do Texto' (nao a primeira editavel)", (alvo?.editor as { name?: string })?.name, "txaEditor_3");
    checar("... com o documento do corpo", alvo?.doc === f.instancia("txaEditor_3").corpo.ownerDocument);
  }
  {
    const f = criarCk4({
      secoes: [
        { nome: "txaEditor_1", titulo: "Cabeçalho", html: "<p>c</p>", somenteLeitura: true },
        { nome: "txaEditor_2", titulo: "Processo e Interessado", html: "<p>a</p>" },
        { nome: "txaEditor_3", titulo: "Anexo", html: "<p>b</p>" },
      ],
    });
    const alvo = alvoAutomaticoCk4(ctxDe(f.doc, f.win));
    igual("sem 'corpo' no titulo: a primeira editavel", (alvo?.editor as { name?: string })?.name, "txaEditor_2");
  }
  {
    const f = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Cabeçalho", html: "<p>c</p>", somenteLeitura: true }] });
    igual("nenhuma editavel: null", alvoAutomaticoCk4(ctxDe(f.doc, f.win)), null);
  }
  {
    // SEI 3: o title do iframe e "Editor de Rich Text, txaEditor_N" e manda na escolha
    const f = criarCk4({
      secoes: [
        { nome: "txaEditor_10", titulo: "Corpo do Texto", html: "<p>a</p>" },
        { nome: "txaEditor_11", titulo: "Corpo do Texto", html: "<p>b</p>" },
      ],
    });
    const iframe = f.doc.createElement("iframe");
    iframe.className = "cke_wysiwyg_frame";
    iframe.setAttribute("title", "Editor de Rich Text, txaEditor_11");
    f.instancia("txaEditor_10").container.$.append(iframe);
    const alvo = alvoAutomaticoCk4(ctxDe(f.doc, f.win));
    igual("SEI 3: o title '..., txaEditor_N' escolhe a instancia N", (alvo?.editor as { name?: string })?.name, "txaEditor_11");
  }
  {
    const f = ck4Corpo();
    delete (f.win as unknown as Janela).CKEDITOR;
    igual("sem CKEDITOR: null", alvoAutomaticoCk4(ctxDe(f.doc, f.win)), null);
  }
}

function verificarSubmeter(): void {
  secao("automaticos: submeter");
  {
    const f = ck4Corpo();
    const envios: string[] = [];
    formularioNaInstancia(f, "txaEditor_3", envios);
    const c = ctxDe(f.doc, f.win);
    submeter(c, f.instancia("txaEditor_3"));
    igual("CK4: o formulario da instancia e enviado", envios, ["txaEditor_3"]);
    submeter(c, f.instancia("txaEditor_2")); // sem `element`: nada, sem lancar
    igual("CK4 sem formulario: nada", envios, ["txaEditor_3"]);
  }
  {
    const f = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>x</p>", principal: true }] });
    const ed = f.instancia();
    const c = ctxDe(f.doc, f.win);
    const cliques: string[] = [];
    const salvar = f.doc.createElement("button");
    salvar.setAttribute("aria-label", "Salvar");
    salvar.addEventListener("click", () => cliques.push("aria-label"));
    const barra = f.doc.createElement("div");
    barra.id = "divInfraBarraComandosSuperior";
    const outro = f.doc.createElement("button");
    outro.addEventListener("click", () => cliques.push("barra"));
    barra.append(outro);
    f.doc.body.append(barra, salvar);
    submeter(c, ed);
    // a ordem do seletor: o botao Salvar vem antes do botao da barra de comandos no documento? o primeiro do seletor, na ordem do DOM
    igual("CK5: clica um so botao (o primeiro que o seletor acha)", cliques.length, 1);
    igual("... o primeiro na ordem do documento", cliques, ["barra"]);
  }
}

function verificarFluxo(): void {
  secao("automaticos: CK4");
  const ids = ["certidao", "automatico"] as const;
  for (const modo of ids) {
    const url = modo === "certidao" ? URL_CERTIDAO : URL_AUTOMATICO;
    const chaves = modo === "certidao" ? CERTIDAO : AUTOMATICO;
    const f = ck4Corpo();
    const reg: Chamada[] = [];
    espioes(f.win, reg);
    const envios: string[] = [];
    formularioNaInstancia(f, "txaEditor_3", envios);
    const rel = relogio(f.win);
    const c = ctxDe(f.doc, f.win);
    const sessao = sessaoCom(chaves);
    const r = executarAutomaticos(c, url, sessao);
    igual(`[${modo}] devolve o modo`, r, modo);
    const corpo = f.instancia("txaEditor_3").corpo;
    if (modo === "certidao") {
      checar(
        "[certidao] o corpo virou o modelo (nome escapado)",
        corpo.innerHTML.includes("Início do(a) Ofício 1") && corpo.innerHTML.includes("conteudo original"),
        corpo.innerHTML.slice(0, 200),
      );
      igual("[certidao] submete na hora", envios, ["txaEditor_3"]);
    } else {
      igual("[automatico] o corpo virou o conteudo", corpo.innerHTML, "<p>comparado</p>");
      igual("[automatico] ainda nao submeteu (1,5 s)", envios, []);
      checar("[automatico] o atraso e de 1500 ms", rel.intervalos.includes(1500), rel.intervalos);
      esvaziar(rel);
      igual("[automatico] submete depois do atraso", envios, ["txaEditor_3"]);
    }
    igual(
      `[${modo}] actionsMarkSigilo uma vez, na secao alvo, com 'apply'`,
      reg.filter(([n]) => n === "actionsMarkSigilo").map(([, a]) => [a[0], a[1], a[2], a[3], (a[4] as { name?: string }).name]),
      [[undefined, "apply", false, false, "txaEditor_3"]],
    );
    igual(`[${modo}] habilita o salvar uma vez`, contar(reg, "salvar"), 1);
    igual(`[${modo}] chaves removidas`, sessao.dados.size, 0);
    igual(`[${modo}] estado legado aponta para o alvo`, (f.win as unknown as Janela).idEditor, "txaEditor_3");
    esvaziar(rel);
    igual(`[${modo}] a segunda chamada devolve null`, executarAutomaticos(c, url, sessao), null);
    esvaziar(rel);
    igual(`[${modo}] ... sem segunda submissao`, [envios.length, contar(reg, "actionsMarkSigilo")], [1, 1]);
    igual(
      `[${modo}] um passo de desfazer: snapshot antes e depois`,
      f.instancia("txaEditor_3").eventosDisparados.filter((e) => e === "saveSnapshot").length >= 2,
      true,
    );
  }

  // sem as chaves, sem acao, sem alvo
  {
    const f = ck4Corpo();
    const reg: Chamada[] = [];
    espioes(f.win, reg);
    const envios: string[] = [];
    formularioNaInstancia(f, "txaEditor_3", envios);
    const rel = relogio(f.win);
    const c = ctxDe(f.doc, f.win);
    igual("sem as chaves: null", executarAutomaticos(c, URL_CERTIDAO, sessaoCom({})), null);
    igual("so o nome (sem dados): null", executarAutomaticos(c, URL_CERTIDAO, sessaoCom({ nomeDocCertidao: "x" })), null);
    const s = sessaoCom(CERTIDAO);
    igual("URL sem acao_pro: null", executarAutomaticos(c, URL_SEM_ACAO, s), null);
    igual("acao_pro de outro modo: null", executarAutomaticos(c, `${URL_SEM_ACAO}#&acao_pro=set_new_doc`, s), null);
    igual("acao 'set_automatico' sem as chaves do automatico: null", executarAutomaticos(c, URL_AUTOMATICO, s), null);
    esvaziar(rel);
    igual("nada chamado, nada removido", [reg.length, envios.length, s.removidas.length, s.dados.size], [0, 0, 0, 2]);
    const ruim = { getItem: () => "{nao e json", removeItem: () => {} };
    igual("JSON invalido: null, sem lancar", executarAutomaticos(c, URL_CERTIDAO, ruim), null);
  }
  {
    const f = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Cabeçalho", html: "<p>c</p>", somenteLeitura: true }] });
    const reg: Chamada[] = [];
    espioes(f.win, reg);
    const rel = relogio(f.win);
    const s = sessaoCom(CERTIDAO);
    const r = executarAutomaticos(ctxDe(f.doc, f.win), URL_CERTIDAO, s);
    esvaziar(rel);
    igual("sem alvo: null, nada submetido e chaves mantidas", [r, reg.length, s.removidas.length, s.dados.size], [null, 0, 0, 2]);
  }
  {
    // conteudo hostil: o nome com marcacao aparece como texto no corpo
    const f = ck4Corpo();
    espioes(f.win, []);
    formularioNaInstancia(f, "txaEditor_3", []);
    relogio(f.win);
    const s = sessaoCom({ dadosDocCertidao: "<p>c</p>", nomeDocCertidao: '<img src=x onerror="alert(1)">' });
    executarAutomaticos(ctxDe(f.doc, f.win), URL_CERTIDAO, s);
    const corpo = f.instancia("txaEditor_3").corpo;
    checar("nome hostil nao vira elemento", !corpo.querySelector("img[onerror]"), corpo.innerHTML.slice(0, 300));
    checar("... aparece como texto", (corpo.textContent ?? "").includes('<img src=x onerror="alert(1)">'));
  }
  {
    // falha ao reabilitar o Salvar nao impede a submissao
    const f = ck4Corpo();
    const reg: Chamada[] = [];
    espioes(f.win, reg);
    espiarSalvar(f.win, f.doc, () => {
      throw new Error("falhou");
    });
    const envios: string[] = [];
    formularioNaInstancia(f, "txaEditor_3", envios);
    relogio(f.win);
    const original = console.warn;
    console.warn = () => {};
    try {
      executarAutomaticos(ctxDe(f.doc, f.win), URL_CERTIDAO, sessaoCom(CERTIDAO));
    } finally {
      console.warn = original;
    }
    igual("reabilitar o Salvar lancando: ainda submete", envios, ["txaEditor_3"]);
  }
  // certidao sem tarja nao e salva: actionsMarkSigilo ausente ou lancando -> aviso, editor aberto, sem envio
  for (const cenario of ["ausente", "lanca"] as const) {
    const f = ck4Corpo();
    const reg: Chamada[] = [];
    espioes(f.win, reg);
    const w = f.win as unknown as Janela;
    if (cenario === "ausente") delete w.actionsMarkSigilo;
    else
      w.actionsMarkSigilo = () => {
        throw new Error("tarja quebrou");
      };
    const envios: string[] = [];
    formularioNaInstancia(f, "txaEditor_3", envios);
    const rel = relogio(f.win);
    const original = console.warn;
    console.warn = () => {};
    let r: unknown;
    try {
      r = executarAutomaticos(ctxDe(f.doc, f.win), URL_CERTIDAO, sessaoCom(CERTIDAO));
      esvaziar(rel);
    } finally {
      console.warn = original;
    }
    const aviso = f.doc.querySelector(".spro-aviso")?.textContent ?? "";
    igual(`[certidao] tarja ${cenario}: nao submete nem habilita o salvar`, [r, envios, contar(reg, "salvar")], ["certidao", [], 0]);
    checar(`[certidao] tarja ${cenario}: avisa o usuario`, aviso.includes(AVISO_TARJA), aviso);
  }
  {
    // documento automatico: a tarja continua opcional (sem ela, salva como antes)
    const f = ck4Corpo();
    espioes(f.win, []);
    delete (f.win as unknown as Janela).actionsMarkSigilo;
    const envios: string[] = [];
    formularioNaInstancia(f, "txaEditor_3", envios);
    const rel = relogio(f.win);
    executarAutomaticos(ctxDe(f.doc, f.win), URL_AUTOMATICO, sessaoCom(AUTOMATICO));
    esvaziar(rel);
    igual("[automatico] sem actionsMarkSigilo: ainda submete", envios, ["txaEditor_3"]);
  }
}

function ck5Pronto(): { f: FalsoCk5; ed: ReturnType<FalsoCk5["instancia"]> } {
  const f = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>antigo</p>", principal: true }] });
  const ed = f.instancia();
  return { f, ed };
}

function verificarCk5(): void {
  secao("automaticos: CK5");
  for (const modo of ["certidao", "automatico"] as const) {
    const { f, ed } = ck5Pronto();
    const reg: Chamada[] = [];
    espioes(f.win, reg);
    const cliques: string[] = [];
    const salvar = f.doc.createElement("button");
    salvar.setAttribute("aria-label", "Salvar");
    salvar.addEventListener("click", () => cliques.push("salvar"));
    f.doc.body.append(salvar);
    const rel = relogio(f.win);
    const c = ctxDe(f.doc, f.win);
    const sessao = sessaoCom(modo === "certidao" ? CERTIDAO : AUTOMATICO);
    const r = executarAutomaticos(c, modo === "certidao" ? URL_CERTIDAO : URL_AUTOMATICO, sessao);
    igual(`[CK5 ${modo}] devolve o modo`, r, modo);
    const dados = ed.dadosPorRaiz.main ?? "";
    checar(
      `[CK5 ${modo}] o corpo foi trocado`,
      modo === "certidao" ? dados.includes("Início do(a) Ofício 1") : dados === "<p>comparado</p>",
      dados.slice(0, 120),
    );
    igual(`[CK5 ${modo}] fora do model.change (nao e mutacao de DOM dentro do change)`, ed.profundidade, 0);
    igual(`[CK5 ${modo}] nada submetido antes do tique`, [cliques.length, contar(reg, "actionsMarkSigilo")], [0, 0]);
    igual(`[CK5 ${modo}] chaves removidas ao aplicar`, sessao.dados.size, 0);
    igual(`[CK5 ${modo}] atraso`, rel.intervalos.includes(modo === "certidao" ? 0 : 1500), true);
    esvaziar(rel);
    igual(
      `[CK5 ${modo}] depois do tique: tarja e um clique no Salvar (o CK5 cuida do botao)`,
      [contar(reg, "actionsMarkSigilo"), contar(reg, "salvar"), cliques.length],
      [1, 0, 1],
    );
    const marca = reg.find(([n]) => n === "actionsMarkSigilo");
    igual(
      `[CK5 ${modo}] actionsMarkSigilo(null,'apply',false,false,editor)`,
      [marca?.[1][0], marca?.[1][1], marca?.[1][4] === ed],
      [null, "apply", true],
    );
    const segunda = executarAutomaticos(c, modo === "certidao" ? URL_CERTIDAO : URL_AUTOMATICO, sessao);
    esvaziar(rel);
    igual(`[CK5 ${modo}] segunda chamada: null, sem segunda submissao`, [segunda, cliques.length], [null, 1]);
  }
  for (const cenario of ["ausente", "lanca"] as const) {
    const { f } = ck5Pronto();
    const reg: Chamada[] = [];
    espioes(f.win, reg);
    const w = f.win as unknown as Janela;
    if (cenario === "ausente") delete w.actionsMarkSigilo;
    else
      w.actionsMarkSigilo = () => {
        throw new Error("tarja quebrou");
      };
    const cliques: string[] = [];
    const salvar = f.doc.createElement("button");
    salvar.setAttribute("aria-label", "Salvar");
    salvar.addEventListener("click", () => cliques.push("salvar"));
    f.doc.body.append(salvar);
    const rel = relogio(f.win);
    const original = console.warn;
    console.warn = () => {};
    try {
      executarAutomaticos(ctxDe(f.doc, f.win), URL_CERTIDAO, sessaoCom(CERTIDAO));
      esvaziar(rel);
    } finally {
      console.warn = original;
    }
    const aviso = f.doc.querySelector(".spro-aviso")?.textContent ?? "";
    igual(`[CK5 certidao] tarja ${cenario}: nenhum clique no Salvar`, [cliques.length, contar(reg, "salvar")], [0, 0]);
    checar(`[CK5 certidao] tarja ${cenario}: avisa o usuario`, aviso.includes(AVISO_TARJA), aviso);
  }
  {
    // so a chave do outro modo / sem acao: nada
    const { f } = ck5Pronto();
    const reg: Chamada[] = [];
    espioes(f.win, reg);
    const rel = relogio(f.win);
    const s = sessaoCom(CERTIDAO);
    igual("[CK5] sem acao_pro: null", executarAutomaticos(ctxDe(f.doc, f.win), URL_SEM_ACAO, s), null);
    esvaziar(rel);
    igual("[CK5] nada chamado e chaves mantidas", [reg.length, s.dados.size], [0, 2]);
  }
}

/** Botao Salvar do CK5 falso: devolve a lista de cliques. */
function salvarCk5(f: FalsoCk5): string[] {
  const cliques: string[] = [];
  const salvar = f.doc.createElement("button");
  salvar.setAttribute("aria-label", "Salvar");
  salvar.addEventListener("click", () => cliques.push("salvar"));
  f.doc.body.append(salvar);
  return cliques;
}

/**
 * A certidao nunca e salva com o trecho sigiloso: a tarja entra no HTML ANTES de ele chegar ao editor (o CK5 pode descartar
 * o `span.sigiloSEI`, e ai a tarja do editor nao acharia o que cobrir), e sem nada tarjado, ou com marca em claro no HTML
 * que seria gravado, nada e salvo.
 */
function verificarSigiloDaCertidao(): void {
  secao("automaticos: a certidao nunca e salva com o trecho sigiloso");
  const AVISO_SEM_MARCA = "Nenhum trecho com marca de sigilo foi encontrado";
  const nome = { nomeDocCertidao: "Ofício 1" };
  const MARCADO =
    '<body class="x"><p>publico <span class="sigiloSEI">SEGREDO <b>UM</b></span> meio <span class="sigiloSEI">a <span class="sigiloSEI">SEGREDO</span> b</span> fim</p></body>';
  type Cena = { v: 4 | 5; html: () => string; enviados: () => number; aviso: () => string; win: Window };
  /** Roda a certidao no editor `v`; `tarja` e o `actionsMarkSigilo` da pagina (padrao: nao faz nada, como o editor que perdeu a marca). */
  const rodar = (v: 4 | 5, dados: string, tarja?: (corpo: HTMLElement, f: FalsoCk4 | FalsoCk5) => void): Cena => {
    const original = console.warn;
    console.warn = () => {};
    try {
      if (v === 4) {
        const f = ck4Corpo();
        espioes(f.win, []);
        const corpo = () => f.instancia("txaEditor_3").corpo;
        if (tarja) (f.win as unknown as Janela).actionsMarkSigilo = () => tarja(corpo(), f);
        const envios: string[] = [];
        formularioNaInstancia(f, "txaEditor_3", envios);
        const rel = relogio(f.win);
        executarAutomaticos(ctxDe(f.doc, f.win), URL_CERTIDAO, sessaoCom({ dadosDocCertidao: dados, ...nome }));
        esvaziar(rel);
        return {
          v,
          html: () => corpo().innerHTML,
          enviados: () => envios.length,
          aviso: () => f.doc.querySelector(".spro-aviso")?.textContent ?? "",
          win: f.win,
        };
      }
      const { f, ed } = ck5Pronto();
      espioes(f.win, []);
      if (tarja) (f.win as unknown as Janela).actionsMarkSigilo = () => tarja(null as unknown as HTMLElement, f);
      const cliques = salvarCk5(f);
      const rel = relogio(f.win);
      executarAutomaticos(ctxDe(f.doc, f.win), URL_CERTIDAO, sessaoCom({ dadosDocCertidao: dados, ...nome }));
      esvaziar(rel);
      return {
        v,
        html: () => ed.dadosPorRaiz.main ?? "",
        enviados: () => cliques.length,
        aviso: () => f.doc.querySelector(".spro-aviso")?.textContent ?? "",
        win: f.win,
      };
    } finally {
      console.warn = original;
    }
  };

  for (const v of [4, 5] as const) {
    {
      // o editor nao tarja nada (perdeu a marca): o segredo nao pode ter chegado a ele
      const c = rodar(v, MARCADO);
      const html = c.html();
      checar(`[CK${v}] o texto sigiloso nao entra no editor`, !html.includes("SEGREDO") && !html.includes("<b>UM</b>"), html.slice(-400));
      checar(`[CK${v}] o texto publico fica`, html.includes("publico") && html.includes(" meio ") && html.includes(" fim"));
      igual(
        `[CK${v}] duas tarjas (a marca aninhada some com a de fora), sem marca em claro`,
        [(html.match(/class="sigiloSEI_tarja"/g) ?? []).length, /class="sigiloSEI"/.test(html)],
        [2, false],
      );
      checar(`[CK${v}] a tarja e de 8 a 15 blocos`, /<span class="sigiloSEI_tarja">█{8,15}<\/span>/.test(html), html.slice(-400));
      checar(`[CK${v}] o texto original nao fica em atributo (sem data-text)`, !html.includes("data-text"));
      igual(`[CK${v}] salva uma vez`, c.enviados(), 1);
    }
    {
      // documento sem marca alguma: a certidao nao ocultaria nada
      const c = rodar(v, "<p>sem marca SEGREDO</p>");
      igual(`[CK${v}] sem marca de sigilo: nao salva`, c.enviados(), 0);
      checar(`[CK${v}] sem marca de sigilo: avisa`, c.aviso().includes(AVISO_SEM_MARCA), c.aviso());
      checar(`[CK${v}] sem marca de sigilo: o conteudo fica no editor para o usuario marcar`, c.html().includes("sem marca SEGREDO"));
    }
    {
      // o link em volta da tarja (nova ou antiga) repete o dado: nao entra na certidao
      for (const [nome, marca] of [
        ["marca", '<span class="sigiloSEI">SEGREDO</span>'],
        ["tarja antiga", '<span class="sigiloSEI_tarja">█████████</span>'],
      ] as const) {
        const comLink = rodar(v, `<p>x <a href="mailto:SEGREDO" data-norma="SEGREDO" name="SEGREDO" id="SEGREDO">a ${marca} b</a></p>`);
        igual(`[CK${v}] ${nome} dentro de um link: salva`, comLink.enviados(), 1);
        checar(`[CK${v}] ... sem o endereco nem a ancora`, !comLink.html().includes("SEGREDO"), comLink.html().slice(-300));
      }
      // documento ja tarjado antes: serve, e um data-text que viesse junto nao entra
      const c = rodar(v, '<p>x <span class="sigiloSEI_tarja" data-text="SEGREDO">█████████</span></p>');
      igual(`[CK${v}] documento ja tarjado: salva`, c.enviados(), 1);
      checar(`[CK${v}] ... sem o data-text da tarja antiga`, !c.html().includes("SEGREDO"), c.html().slice(-300));
    }
    {
      // o HTML que seria gravado ainda tem marca em claro: nao salva
      const c = rodar(v, MARCADO, (corpo, f) => {
        const sobra = '<p><span class="sigiloSEI">CLARO</span></p>';
        if (corpo) corpo.innerHTML += sobra;
        else (f as FalsoCk5).instancia().dadosPorRaiz.main += sobra;
      });
      igual(`[CK${v}] marca em claro no HTML a gravar: nao salva`, c.enviados(), 0);
      checar(`[CK${v}] ... e avisa`, c.aviso().includes(AVISO_TARJA), c.aviso());
    }
    {
      // o texto original numa tarja do HTML a gravar (filtro de saida falhou): nao salva
      const c = rodar(v, MARCADO, (corpo, f) => {
        const sobra = '<p><span class="sigiloSEI_tarja" data-text="CLARO">████████</span></p>';
        if (corpo) corpo.innerHTML += sobra;
        else (f as FalsoCk5).instancia().dadosPorRaiz.main += sobra;
      });
      igual(`[CK${v}] data-text numa tarja do HTML a gravar: nao salva`, c.enviados(), 0);
      checar(`[CK${v}] ... e avisa`, c.aviso().includes(AVISO_TARJA), c.aviso());
    }
    {
      // link em volta de uma tarja do HTML a gravar (filtro de saida falhou): nao salva
      const c = rodar(v, MARCADO, (corpo, f) => {
        const sobra = '<p><a href="mailto:CLARO"><span class="sigiloSEI_tarja">████████</span></a></p>';
        if (corpo) corpo.innerHTML += sobra;
        else (f as FalsoCk5).instancia().dadosPorRaiz.main += sobra;
      });
      igual(`[CK${v}] link em volta da tarja no HTML a gravar: nao salva`, c.enviados(), 0);
      checar(`[CK${v}] ... e avisa`, c.aviso().includes(AVISO_TARJA), c.aviso());
    }
  }
}

/** O `iniciarNucleo` chama os automaticos depois dos inicializadores legados (esperam o `sei-functions-pro.js`). */
function verificarBoot(): void {
  secao("automaticos: ligados ao boot, depois dos inicializadores legados");
  const f = ck4Corpo();
  const w = f.win as unknown as Janela;
  const reg: Chamada[] = [];
  espioes(f.win, reg);
  const ordem: string[] = [];
  w.initContextMenuPro = () => ordem.push("legado");
  const envios: string[] = [];
  formularioNaInstancia(f, "txaEditor_3", envios);
  const rel = relogio(f.win);
  (f.win as unknown as { location: unknown }).location = { href: URL_CERTIDAO };
  const sessao = sessaoCom(CERTIDAO);
  (f.win as unknown as { sessionStorage: unknown }).sessionStorage = sessao;
  const c = ctxDe(f.doc, f.win);
  iniciarNucleo(c);
  esvaziar(rel);
  igual(
    "sem o sei-functions-pro: os inicializadores rodaram e a certidao foi submetida uma vez",
    [ordem, envios],
    [["legado"], ["txaEditor_3"]],
  );
  igual("... e as chaves foram removidas", sessao.dados.size, 0);
}

/** SEI 4.1: o boot roda com a primeira instancia pronta; o conteudo so entra quando a secao alvo tambem estiver. */
function verificarEsperaDaSecao(): void {
  secao("automaticos: espera a secao alvo ficar pronta (CK4 com varias secoes)");
  const cena = (naoPronta: string) => {
    const f = ck4Corpo();
    const w = f.win as unknown as Janela;
    espioes(f.win, []);
    const envios: string[] = [];
    formularioNaInstancia(f, "txaEditor_3", envios);
    const rel = relogio(f.win);
    (f.win as unknown as { location: unknown }).location = { href: URL_CERTIDAO };
    const sessao = sessaoCom(CERTIDAO);
    (w as unknown as { sessionStorage: unknown }).sessionStorage = sessao;
    f.instancia(naoPronta).status = "unloaded";
    iniciarNucleo(ctxDe(f.doc, f.win));
    return { f, rel, sessao, envios };
  };

  const tarde = cena("txaEditor_3");
  for (let i = 0; i < 5; i++) tarde.rel.passo();
  igual("alvo ainda carregando: nada enviado e as chaves ficam", [tarde.envios, tarde.sessao.dados.size], [[], 2]);
  tarde.f.instancia("txaEditor_3").status = "ready";
  esvaziar(tarde.rel);
  igual("alvo pronto: aplica e envia uma vez", [tarde.envios, tarde.sessao.dados.size], [["txaEditor_3"], 0]);
  checar("... no corpo certo", tarde.f.instancia("txaEditor_3").corpo.textContent?.includes("Início do(a)") ?? false);

  const nunca = cena("txaEditor_3");
  const original = console.warn;
  console.warn = () => {};
  try {
    esvaziar(nunca.rel);
  } finally {
    console.warn = original;
  }
  igual("alvo nunca pronto: desiste sem gravar nem apagar as chaves", [nunca.envios, nunca.sessao.dados.size], [[], 2]);

  const outra = cena("txaEditor_2");
  esvaziar(outra.rel);
  igual("so outra secao travada: aplica no fim do prazo", outra.envios, ["txaEditor_3"]);
}

export async function verificarNucleoAutomaticos(): Promise<void> {
  verificarModelo();
  verificarAlvo();
  verificarSubmeter();
  verificarFluxo();
  verificarCk5();
  verificarSigiloDaCertidao();
  verificarBoot();
  verificarEsperaDaSecao();
}
