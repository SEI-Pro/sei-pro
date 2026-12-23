import { criarAbrirModal, criarConfirmar } from "@comum/ui/dialogo";
import { h } from "@comum/ui/dom";
import { reabilitarSalvar } from "../adaptador/ck4";
import { substituirCampos } from "../nucleo/campos-dinamicos";
import { abrirDialogo, garantirEstiloBase } from "../ui/abrir";
import { avisarEditor } from "../ui/avisar";
import { caixa, criarAbas, formulario, grupo } from "../ui/formulario";
import { imagemParaDataUri } from "../util/imagem";
import { sanitizarImportado } from "../util/sanitizar";
import { converterGoogle } from "./google/converter";
import { imagensParaDataUri } from "./google/imagens";
import type { Contexto, Recurso } from "./tipos";

/**
 * Inserir conteudo externo (porte de `importar-doc.js`): documento HTML ou Word (.docx) de um arquivo local, Google Docs
 * (link publico) e Google Planilhas (link "Publicar na Web"). O .docx vira HTML pelo mammoth (carregado sob demanda).
 * Nada externo entra no editor sem passar por `sanitizarImportado`, o ultimo passo antes de inserir, no lugar de todo o
 * documento ou antes do paragrafo do cursor (igual no CK4 e no CK5, com um passo de desfazer). A troca das #hashtags
 * depois de importar e a do nucleo (`substituirCampos`).
 */

const MSG_VAZIO = "Não há conteúdo para importar.";
const MSG_GOOGLE = "Nenhum documento encontrado! Confira se o documento está acessível por qualquer pessoa na internet e tente novamente.";
const URL_DOCS = "https://docs.google.com/feeds/download/documents/export/Export?id=";
const URL_PLANILHA = "https://docs.google.com/spreadsheets/d/e/";

export type ModoGoogle = "docs" | "sheets";

interface Mammoth {
  convertToHtml(entrada: { arrayBuffer: ArrayBuffer }): Promise<{ value: string; messages?: unknown[] }>;
}

/** Globais da pagina que este recurso usa (todos opcionais). */
interface Monolito {
  mammoth?: Mammoth;
}

interface Opcoes {
  /** Troca o documento inteiro (e nao so insere antes do paragrafo do cursor). */
  substituir: boolean;
  /** Roda a troca das #hashtags depois de inserir. */
  trocarCampos: boolean;
  /** Le o .html como Windows-1252 (arquivos do Word com acento quebrado). */
  windows1252: boolean;
  /** O dialogo foi fechado durante a leitura: nada entra. */
  cancelado?: () => boolean;
}

function removerComentarios(no: Node): void {
  for (const filho of [...no.childNodes]) {
    if (filho.nodeType === 8) filho.parentNode?.removeChild(filho);
    else removerComentarios(filho);
  }
}

function desembrulhar(el: Element): void {
  while (el.firstChild) el.parentNode?.insertBefore(el.firstChild, el);
  el.parentNode?.removeChild(el);
}

/**
 * Limpeza do HTML que vem do Word, sobre uma STRING (vale igual no CK4 e no CK5): tira cabecalho/estilo/script, marcas do
 * Office e comentarios; `p.MsoNormal` vira classe do SEI; `<del>` vira texto riscado vermelho e `<ins>` sublinhado azul.
 */
export function wordParaSei(html: string, analisar: (h: string) => Document): string {
  const doc = analisar(`<!doctype html><html><body>${html}</body></html>`);
  const corpo = doc.body;
  for (const el of corpo.querySelectorAll("link, script, style, meta")) el.parentNode?.removeChild(el);
  for (const el of corpo.querySelectorAll("o\\:p")) el.parentNode?.removeChild(el);
  for (const a of corpo.querySelectorAll("a.msocomanchor")) a.parentNode?.removeChild(a);
  for (const d of corpo.querySelectorAll('div[style="mso-element:comment-list"]')) d.parentNode?.removeChild(d);
  removerComentarios(corpo);

  for (const p of corpo.querySelectorAll("p.MsoNormal")) {
    const classe = p.getAttribute("align") === "center" ? "Texto_Centralizado" : "Texto_Justificado_Recuo_Primeira_Linha";
    p.classList.remove("MsoNormal");
    p.removeAttribute("align");
    p.removeAttribute("style");
    p.classList.add(classe);
    for (const sp of [...p.querySelectorAll("span")]) desembrulhar(sp);
    const marcar = (alvo: Element, estilo: string, tag: "s" | "u") => {
      // vazio ou so espaco (inclusive &nbsp;): some sem deixar marca
      if ((alvo.textContent ?? "").replace(/\u00a0/g, " ").trim() !== "" || alvo.querySelector("*")) {
        const envoltorio = doc.createElement("span");
        envoltorio.setAttribute("style", estilo);
        const marca = doc.createElement(tag);
        while (alvo.firstChild) marca.append(alvo.firstChild);
        envoltorio.append(marca);
        alvo.parentNode?.insertBefore(envoltorio, alvo);
        alvo.parentNode?.insertBefore(doc.createTextNode(" "), alvo);
      }
      alvo.parentNode?.removeChild(alvo);
    };
    for (const del of [...p.querySelectorAll("del")]) marcar(del, "color:#FF0000;", "s");
    for (const ins of [...p.querySelectorAll("ins")]) marcar(ins, "color:#0000FF;", "u");
  }
  for (const sec of [...corpo.querySelectorAll(".WordSection1")]) desembrulhar(sec);
  return corpo.innerHTML;
}

/** Os links do Google Docs passam por `google.com/url?q=`: voltam ao destino, abrindo em outra aba. */
export function linksDiretos(corpo: ParentNode): void {
  for (const a of corpo.querySelectorAll("a[href]")) {
    let href = a.getAttribute("href") ?? "";
    if (href.includes("https://www.google.com/url?q=")) {
      try {
        const destino = new URL(href).searchParams.get("q");
        if (destino) href = destino;
      } catch {
        // endereco torto: fica como esta
      }
    }
    a.setAttribute("href", href);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noreferrer");
  }
}

/** Ha o que inserir: texto, imagem, tabela ou linha. So caixas vazias (a planilha de varias abas) nao contam. */
function temConteudo(corpo: Element): boolean {
  return !!(corpo.textContent ?? "").replace(/\u00a0/g, " ").trim() || !!corpo.querySelector("img, table, hr");
}

export const recurso: Recurso = {
  id: "importar-doc",
  globais(c: Contexto) {
    const A = c.adaptador;
    const w = c.win as unknown as Monolito;
    const avisar = (t: string) => avisarEditor(c.doc, t);
    const analisar = (html: string): Document =>
      new (c.win as unknown as { DOMParser: typeof DOMParser }).DOMParser().parseFromString(html, "text/html");
    const buscar = (url: string): Promise<Response> => (c.fetch ?? c.win.fetch.bind(c.win))(url);
    const sanitizar = c.sanitizar ?? ((html: string) => sanitizarImportado(html, c.win));

    /** Carrega o mammoth (.docx -> HTML) na pagina, uma vez. */
    let carregandoMammoth: Promise<void> | null = null;
    function garantirMammoth(): Promise<void> {
      if (w.mammoth) return Promise.resolve();
      carregandoMammoth ??= new Promise<void>((ok) => {
        const s = c.doc.createElement("script");
        s.src = `${c.base}js/lib/mammoth.browser.min.js`;
        s.onload = () => ok();
        s.onerror = () => ok();
        c.doc.head.append(s);
      });
      return carregandoMammoth;
    }

    const ck4 = () => c.win as unknown as { CKEDITOR?: { currentInstance?: unknown }; oEditor?: unknown };

    /**
     * A secao que recebe a importacao. CK5: sempre o editor (a troca e no Corpo do Texto). CK4: a do cursor; sem foco
     * anterior, a editavel chamada "Corpo do Texto" ou, sem nome (o SEI nao o poe na instancia), a de mais paragrafos.
     */
    function alvo(ref?: Element | null): object | null {
      const ed = A.getInstance(ref) as object | null;
      if (A.versao !== 4 || !ed) return ed;
      const w4 = ck4();
      if (ed === w4.CKEDITOR?.currentInstance || (ed === w4.oEditor && !A.somenteLeitura(ed))) return ed;
      const editaveis = (A.getAllInstances() as object[]).filter((e) => !A.somenteLeitura(e));
      if (editaveis.length < 2) return ed;
      const paragrafos = (e: object) => A.findInBody(e, "p").length;
      return (
        editaveis.find((e) => nomeDaSecao(e) === "Corpo do Texto") ?? editaveis.reduce((a, b) => (paragrafos(b) > paragrafos(a) ? b : a))
      );
    }

    /** O titulo da secao, quando o editor o tem (o padrao do CK4, "Rich Text Editor, ...", nao serve). */
    function nomeDaSecao(ed: object): string {
      if (A.versao === 5) return A.getBodyContainer(ed)?.getAttribute("aria-label") || "Corpo do Texto";
      const titulo = (ed as { config?: { title?: unknown } }).config?.title;
      return typeof titulo === "string" && !titulo.startsWith("Rich Text") ? titulo : "";
    }

    /** O que a troca de fato alcanca: com varias secoes, so uma. */
    function perguntaDeSubstituicao(ed: object): string {
      if (A.versao === 4 && A.getAllInstances().length < 2) {
        return "Substituir todo o conteúdo atual do documento pelo conteúdo importado?";
      }
      const nome = nomeDaSecao(ed);
      const comCursor = ed === ck4().CKEDITOR?.currentInstance || ed === ck4().oEditor;
      const secao = nome ? `da seção “${nome}”` : comCursor ? "da seção em que está o cursor" : "da seção do texto principal";
      return `Substituir todo o conteúdo ${secao} pelo conteúdo importado? As outras seções não mudam.`;
    }

    async function confirmarSubstituicao(ed: object): Promise<boolean> {
      garantirEstiloBase(c.doc);
      return criarConfirmar(criarAbrirModal())(perguntaDeSubstituicao(ed), "Substituir", "Voltar");
    }

    /** Secao somente leitura: avisa pelo adaptador e devolve false (o dialogo continua aberto). */
    function podeEscrever(ed: object, substituir: boolean): boolean {
      // CK5: a troca e na raiz do Corpo, esteja o cursor onde estiver
      if ((A.versao === 5 && substituir) || !A.somenteLeitura(ed)) return true;
      A.recusarEscrita();
      return false;
    }

    /** Sanitiza e poe o HTML no editor (todo o documento ou antes do paragrafo do cursor). Devolve se inseriu. */
    function loadFileImportEditor(result: string, opcoes: Pick<Opcoes, "substituir">, editor?: object, limparWord = true): boolean {
      const ed = editor ?? alvo();
      if (!ed || !podeEscrever(ed, opcoes.substituir)) return false;
      const html = sanitizar(result);
      if (!temConteudo(analisar(`<!doctype html><html><body>${html}</body></html>`).body)) {
        avisar(MSG_VAZIO);
        return false;
      }
      if (opcoes.substituir) {
        // pelo corpo, e nao pelo `setData`: no CK5 ele apaga o desfazer e no CK4 e assincrono, fora do passo de desfazer
        const trocar = () => A.transformBodyHtml(ed, () => html);
        if (A.versao === 4) A.withEdit(ed, trocar);
        else trocar();
      } else {
        A.withEdit(ed, () => {
          const p = A.getSelectionParagraph(ed);
          if (p) A.insertHtmlBefore(ed, p, html);
          else A.insertHtml(ed, html);
        });
      }
      // fora do model.change (o CK5 nao deixa mexer no DOM do editavel la dentro): espera a reconciliacao
      setTimeout(() => {
        if (limparWord) wordToSEI(ed);
        reabilitarSalvar(c);
      }, 0);
      return true;
    }

    function wordToSEI(editorOuIframe?: unknown): void {
      const candidato = editorOuIframe as { model?: unknown; name?: unknown } | null | undefined;
      const ed = candidato && (candidato.model || candidato.name) ? (candidato as object) : A.getInstance();
      if (!ed) return;
      A.transformBodyHtml(ed, (html) => wordParaSei(html, analisar));
    }

    async function lerArquivoHtml(arquivo: File, windows1252: boolean): Promise<string> {
      const bytes = await arquivo.arrayBuffer();
      return new TextDecoder(windows1252 ? "windows-1252" : "utf-8").decode(bytes);
    }

    async function converterDocxParaHtml(arquivo: File): Promise<string | null> {
      await garantirMammoth();
      if (!w.mammoth) {
        avisar("Conversor de Word não carregado. Tente novamente em instantes.");
        return null;
      }
      const r = await w.mammoth.convertToHtml({ arrayBuffer: await arquivo.arrayBuffer() });
      return r.value;
    }

    /** Importa um arquivo local: .docx pelo mammoth, .html/.htm direto. Devolve se inseriu. */
    async function handleFileImport(arquivo: File, opcoes: Opcoes, editor?: object): Promise<boolean> {
      const ext = arquivo.name.split(".").pop()?.toLowerCase() ?? "";
      if (ext !== "docx" && ext !== "html" && ext !== "htm") {
        avisar("Formato não suportado. Use um arquivo .docx ou .html");
        return false;
      }
      const ed = editor ?? alvo();
      if (!ed || !podeEscrever(ed, opcoes.substituir)) return false;
      if (opcoes.substituir && !(await confirmarSubstituicao(ed))) return false;
      try {
        const html = ext === "docx" ? await converterDocxParaHtml(arquivo) : await lerArquivoHtml(arquivo, opcoes.windows1252);
        if (html === null || opcoes.cancelado?.()) return false;
        // a limpeza do Word antes do sanitizador: ele desembrulha o `o:p`, que aqui some com o conteudo
        if (!loadFileImportEditor(wordParaSei(html, analisar), opcoes, ed)) return false;
        if (opcoes.trocarCampos) setTimeout(() => substituirCampos(c, ed), 500);
        return true;
      } catch {
        avisar("Não foi possível ler o arquivo. Confira se ele não está corrompido.");
        return false;
      }
    }

    /**
     * Google Docs/Planilhas pelo endereco publico. O HTML e tratado num documento inerte e sanitizado antes de inserir; a
     * limpeza age so no que foi importado.
     */
    async function importGoogleByUrl(
      url: string,
      modo: ModoGoogle,
      substituir: boolean,
      editor?: object,
      cancelado?: () => boolean,
    ): Promise<boolean> {
      const ed = editor ?? alvo();
      if (!ed) {
        avisar("Editor não encontrado.");
        return false;
      }
      if (!podeEscrever(ed, substituir)) return false;
      if (substituir && !(await confirmarSubstituicao(ed))) return false;
      try {
        const resposta = await buscar(url);
        const dados = resposta.ok ? await resposta.text() : "";
        if (!dados) {
          avisar(MSG_GOOGLE);
          return false;
        }
        const inerte = analisar(dados);
        converterGoogle(inerte);
        const carregar = c.imagemParaDataUri ?? ((src: string) => imagemParaDataUri(c.win as Window & typeof globalThis, src));
        await imagensParaDataUri(inerte, carregar, undefined, c.win.location?.hostname);
        linksDiretos(inerte.body);
        if (cancelado?.()) return false;
        return loadFileImportEditor(inerte.body.innerHTML, { substituir }, ed, false);
      } catch {
        avisar(MSG_GOOGLE);
        return false;
      }
    }

    function getGoogleDocs(url: string, substituir: boolean, editor?: object, cancelado?: () => boolean): Promise<boolean> {
      const m = /\/d\/(.*?)(\/|$)/.exec(url);
      if (!m) {
        avisar("Endereço do documento inválido!");
        return Promise.resolve(false);
      }
      return importGoogleByUrl(`${URL_DOCS}${m[1]}&exportFormat=html`, "docs", substituir, editor, cancelado);
    }

    function getGoogleSheets(url: string, substituir: boolean, editor?: object, cancelado?: () => boolean): Promise<boolean> {
      const m = /\/e\/(.*?)(\/|$)/.exec(url);
      if (!m) {
        avisar("Endereço da planilha inválido!");
        return Promise.resolve(false);
      }
      return importGoogleByUrl(`${URL_PLANILHA}${m[1]}/pubhtml`, "sheets", substituir, editor, cancelado);
    }

    function importDocPro(this_: Element | null): void {
      const ed = alvo(this_);
      if (!ed) return;
      void garantirMammoth();

      const arquivo = h("input", { type: "file", id: "fileInputImportHTMLDocx", accept: ".docx,.html,.htm" });
      const marcar = (id: string, texto: string, marcado: boolean) => caixa({ id, ...(marcado ? { checked: "checked" } : {}) }, texto);
      const aba1 = formulario(
        grupo("Arquivo do computador", { para: "fileInputImportHTMLDocx", dica: "Aceita Word (.docx) e HTML (.html)." }, arquivo),
        grupo(
          "Opções",
          {},
          marcar("replaceText", "Substituir todo o documento pelo conteúdo externo", true),
          marcar("replaceTags", "Substituir campos dinâmicos no documento (se disponível)", true),
          marcar("importWord", "Corrigir erros de codificação de documentos Word (acentos quebrados em .html)", false),
        ),
      );
      const urlDocs = h("input", {
        type: "text",
        id: "urlGDocs",
        placeholder: "https://docs.google.com/document/d/…",
        autocomplete: "off",
        spellcheck: "false",
      });
      const aba2 = formulario(
        grupo("Endereço do Google Docs", { para: "urlGDocs" }, urlDocs),
        marcar("replaceTextDocs", "Substituir todo o documento pelo conteúdo externo", true),
        h(
          "div",
          { class: "spro-aviso-inline" },
          h(
            "span",
            {},
            "Antes de importar, confira se o documento está acessível por qualquer pessoa na internet. ",
            h(
              "a",
              { class: "spro-link", href: "https://seipro.app/pages/INSERIRDOC.html", target: "_blank", rel: "noopener noreferrer" },
              "Veja a ajuda",
            ),
            ".",
          ),
        ),
      );
      const urlPlanilha = h("input", {
        type: "text",
        id: "urlGSheets",
        placeholder: "https://docs.google.com/spreadsheets/d/e/…",
        autocomplete: "off",
        spellcheck: "false",
      });
      const aba3 = formulario(
        grupo("Endereço do Google Planilhas (Publicar na Web)", { para: "urlGSheets" }, urlPlanilha),
        marcar("replaceTextSheets", "Substituir todo o documento pelo conteúdo externo", true),
        h(
          "div",
          { class: "spro-aviso-inline" },
          h(
            "span",
            {},
            "Antes de importar, confira se a planilha está publicada na web. O endereço publicado é diferente do endereço da planilha. ",
            h(
              "a",
              { class: "spro-link", href: "https://seipro.app/pages/INSERIRPLANILHA.html", target: "_blank", rel: "noopener noreferrer" },
              "Veja a ajuda",
            ),
            ".",
          ),
        ),
      );

      let ativa = "arquivo";
      const abas = criarAbas(
        "imp",
        [
          ["arquivo", "Word ou HTML"],
          ["docs", "Google Docs"],
          ["sheets", "Google Planilhas"],
        ],
        { arquivo: aba1, docs: aba2, sheets: aba3 },
        (id) => {
          ativa = id;
        },
      );

      const marcado = (id: string) => estaMarcado(c.doc.querySelector<HTMLInputElement>(`#${id}`));
      const inserir = h("button", { type: "button", class: "spro-botao primario" }, "Inserir");
      let fechado = false;
      const cancelado = () => fechado;
      /** A importacao da aba ativa, ou null (com o aviso) quando falta o que importar. */
      const pedido = (): (() => Promise<boolean>) | null => {
        const faltou = (t: string) => {
          avisar(t);
          return null;
        };
        if (ativa === "arquivo") {
          const f = (arquivo as HTMLInputElement).files?.[0];
          if (!f) return faltou("Escolha um arquivo .docx ou .html.");
          const opcoes = {
            substituir: marcado("replaceText"),
            trocarCampos: marcado("replaceTags"),
            windows1252: marcado("importWord"),
            cancelado,
          };
          return () => handleFileImport(f, opcoes, ed);
        }
        if (ativa === "docs") {
          const u = urlDocs.value.trim();
          if (!u) return faltou("Informe o endereço do Google Docs.");
          return () => getGoogleDocs(u, marcado("replaceTextDocs"), ed, cancelado);
        }
        const u = urlPlanilha.value.trim();
        if (!u) return faltou("Informe o endereço da planilha publicada.");
        return () => getGoogleSheets(u, marcado("replaceTextSheets"), ed, cancelado);
      };
      inserir.addEventListener("click", () => {
        const importar = inserir.disabled ? null : pedido();
        if (!importar) return;
        inserir.disabled = true;
        inserir.textContent = "Importando…";
        void importar().then(
          (feito) => {
            inserir.disabled = false;
            inserir.textContent = "Inserir";
            if (feito) dialogo.fechar();
          },
          () => {
            inserir.disabled = false;
            inserir.textContent = "Inserir";
          },
        );
      });
      const dialogo = abrirDialogo(c.doc, {
        titulo: "Inserir conteúdo externo",
        largura: 640,
        aoFechar: () => {
          fechado = true;
        },
        conteudo: h(
          "div",
          { class: "spro-form" },
          abas.barra,
          h("div", {}, ...abas.paineis),
          h("div", { class: "spro-dialogo-rodape" }, inserir),
        ),
      });
      abas.selecionar("arquivo");
      arquivo.focus({ preventScroll: true });
    }

    return {
      importDocPro,
      getGoogleDocs: (url: string, _box?: unknown, editor?: object) =>
        getGoogleDocs(url, marcadoSeExistir(c.doc, "replaceTextDocs"), editor),
      getGoogleSheets: (url: string, _box?: unknown, editor?: object) =>
        getGoogleSheets(url, marcadoSeExistir(c.doc, "replaceTextSheets"), editor),
      importGoogleByUrl: (url: string, modo: ModoGoogle, editor?: object) =>
        importGoogleByUrl(url, modo, marcadoSeExistir(c.doc, modo === "sheets" ? "replaceTextSheets" : "replaceTextDocs"), editor),
      handleFileImport: (arquivos: ArrayLike<File>, _box?: unknown, editor?: object) =>
        arquivos[0]
          ? handleFileImport(
              arquivos[0],
              {
                substituir: marcadoSeExistir(c.doc, "replaceText"),
                trocarCampos: marcadoSeExistir(c.doc, "replaceTags"),
                windows1252: marcadoSeExistir(c.doc, "importWord"),
              },
              editor,
            )
          : Promise.resolve(false),
      converterDocxParaHtml: (arquivos: ArrayLike<File>, _box?: unknown, editor?: object) =>
        arquivos[0]
          ? handleFileImport(
              arquivos[0],
              { substituir: marcadoSeExistir(c.doc, "replaceText"), trocarCampos: false, windows1252: false },
              editor,
            )
          : Promise.resolve(false),
      loadFileImportHTML: (arquivos: ArrayLike<File>, _box?: unknown, editor?: object) =>
        arquivos[0]
          ? handleFileImport(
              arquivos[0],
              {
                substituir: marcadoSeExistir(c.doc, "replaceText"),
                trocarCampos: marcadoSeExistir(c.doc, "replaceTags"),
                windows1252: marcadoSeExistir(c.doc, "importWord"),
              },
              editor,
            )
          : Promise.resolve(false),
      loadFileImportEditor: (result: string, _box?: unknown, editor?: object) =>
        loadFileImportEditor(result, { substituir: marcadoSeExistir(c.doc, "replaceText") }, editor),
      wordToSEI,
    };
  },
};

/** Checkbox marcado: a propriedade no navegador; o atributo onde a propriedade nao existe (ambientes de teste). */
function estaMarcado(el: HTMLInputElement | null): boolean {
  if (!el) return false;
  return typeof el.checked === "boolean" ? el.checked : el.hasAttribute("checked");
}

/** Compat com quem chamava sem passar opcoes: le o checkbox do dialogo (marcado por padrao quando o dialogo nao existe). */
function marcadoSeExistir(doc: Document, id: string): boolean {
  const el = doc.querySelector<HTMLInputElement>(`#${id}`);
  return el ? estaMarcado(el) : id.startsWith("replaceText");
}
