/**
 * Verificação da conversão de documentos nativos assinados do SEI para PDF.
 *
 * Testa contra os fixtures reais de SEI 3, SEI 4.1 e SEI 5 de `sei-nucleo/tests/fixtures`:
 * 1. Detecção de documentos nativos assinados vs rascunhos não assinados vs anexos.
 * 2. Extração de links assinados `procedimento_gerar_pdf` por documento e do processo.
 * 3. Fluxos de geração de PDF com rede simulada:
 *    - GET direto devolvendo HTML com `ifrDownload.src`;
 *    - GET direto devolvendo `application/pdf`;
 *    - GET devolvendo `#frmProcedimentoPdf` + POST em ISO-8859-1 + `ifrDownload.src`;
 *    - Formulário do SEI 3 (sem `rdoTipo`, com todos os documentos marcados): nada é enviado.
 * 4. Garantias de segurança: zero URLs de ação montadas à mão (`infra_hash` em toda chamada),
 *    detecção de sessão expirada (`#frmLogin` / `text/html`) e validação do cabeçalho `%PDF-`.
 */

import { readFileSync } from "node:fs";
import { DOMParser as DOMParserLinked } from "linkedom";

(globalThis as unknown as { DOMParser: unknown }).DOMParser = DOMParserLinked;

const {
  extrairAssinadosDaArvore,
  extrairLinksGerarPdf,
  extrairLinkDownloadPdf,
  montarCorpoGerarPdf,
  ehPdfValido,
  gerarPdfDocumentoNativo,
} = await import("@/ponte/gerarPdfDocumento");

let passou = 0;
let falhou = 0;

function checar(nome: string, condicao: boolean, detalhe?: string) {
  if (condicao) {
    passou += 1;
    console.log(`  ok    ${nome}`);
  } else {
    falhou += 1;
    console.log(`  FALHA ${nome}${detalhe ? ` -- ${detalhe}` : ""}`);
  }
}

function fixture(relativo: string): string {
  return readFileSync(
    new URL(`../../sei-nucleo/tests/fixtures/${relativo}`, import.meta.url),
    "utf8",
  );
}

const PDF_MINIMO = new TextEncoder().encode("%PDF-1.4\n1 0 obj\n<<>>\nendobj\n%%EOF\n");
const LINK_EXIBIR =
  "controlador.php?acao=exibir_arquivo&nome_arquivo=sei_pdf_doc.pdf&nome_download=SEI-doc.pdf&acao_origem=procedimento_gerar_pdf&infra_sistema=100000100&infra_unidade_atual=110000001&infra_hash=deadbeef1234";

/* ------------------------------------------------------------------ *
 * 1. Extração nos fixtures reais do SEI 3, SEI 4.1 e SEI 5
 * ------------------------------------------------------------------ */

console.log("\n== fixtures reais: assinaturas e links de gerar PDF ==");

{
  const html41 = fixture("sei41/arvore_completa.html");
  const assinados41 = extrairAssinadosDaArvore(html41);
  checar(
    "SEI 4.1: detecta documentos assinados (148266 e 148268)",
    assinados41.has("148266") && assinados41.has("148268") && assinados41.size === 2,
    [...assinados41].join(","),
  );
  checar(
    "SEI 4.1: rascunho não assinado (160173) fica de fora",
    !assinados41.has("160173"),
  );

  const links41 = extrairLinksGerarPdf(html41);
  checar(
    "SEI 4.1: extrai link individual assinado para 148266",
    Boolean(links41.get("148266")?.includes("id_documento=148266")) &&
      Boolean(links41.get("148266")?.includes("infra_hash=")),
    links41.get("148266") ?? "ausente",
  );
  checar(
    "SEI 4.1: o link do processo inteiro fica de fora",
    links41.size > 0 && [...links41.values()].every((l) => l.includes("id_documento=")),
  );
}

{
  const html5 = fixture("sei5/arvore_processo.html");
  const assinados5 = extrairAssinadosDaArvore(html5);
  checar(
    "SEI 5: detecta assinados 3, 16, 18 (e ignora rascunho 32)",
    assinados5.has("3") && assinados5.has("16") && assinados5.has("18") && !assinados5.has("32"),
    [...assinados5].join(","),
  );
  const links5 = extrairLinksGerarPdf(html5);
  checar(
    "SEI 5: extrai link individual assinado para documento 3",
    Boolean(links5.get("3")?.includes("id_documento=3")),
    links5.get("3") ?? "ausente",
  );
}

{
  const html3 = fixture("sei3/arvore_com_acompanhamento.html");
  const links3 = extrairLinksGerarPdf(html3);
  checar(
    "SEI 3: só há o link do processo inteiro, então nenhum documento é conversível",
    html3.includes("acao=procedimento_gerar_pdf") && links3.size === 0,
    String(links3.size),
  );
}

/* ------------------------------------------------------------------ *
 * 2. Extração de ifrDownload e montagem do POST em ISO-8859-1
 * ------------------------------------------------------------------ */

console.log("\n== ifrDownload, formulario e validacao PDF ==");

checar(
  "extrai link de document.getElementById('ifrDownload').src",
  extrairLinkDownloadPdf(
    `<script>document.getElementById('ifrDownload').src = '${LINK_EXIBIR.replace(/&/g, "&amp;")}';</script>`,
  ) === LINK_EXIBIR,
);
checar(
  "extrai link de <iframe id='ifrDownload' src='...'>",
  extrairLinkDownloadPdf(`<iframe id="ifrDownload" src="${LINK_EXIBIR}"></iframe>`) === LINK_EXIBIR,
);
checar("reconhece bytes com cabeçalho %PDF-", ehPdfValido(PDF_MINIMO));
checar(
  "recusa HTML disfarçado como PDF",
  !ehPdfValido(new TextEncoder().encode("<html><body>Erro</body></html>")),
);

{
  const formHtml = fixture("sei41/p_procedimento_gerar_pdf.html");
  const montado = montarCorpoGerarPdf(formHtml, "148266", "Autorização nº 01 — Contrato");
  checar("monta POST do #frmProcedimentoPdf real do SEI 4.1", montado !== null);
  if (montado) {
    checar(
      "action do formulário mantém infra_hash sem &amp;",
      montado.acaoForm.includes("acao=procedimento_gerar_pdf") &&
        montado.acaoForm.includes("infra_hash=") &&
        !montado.acaoForm.includes("&amp;"),
      montado.acaoForm,
    );
    checar(
      "seleciona rdoTipo=A e hdnFlagGerar=1",
      montado.corpo.includes("rdoTipo=A") && montado.corpo.includes("hdnFlagGerar=1"),
      montado.corpo,
    );
    checar(
      "hdnDocumentosApenas usa separador ± em Latin-1 (%B1) sem UTF-8 (%C2)",
      montado.corpo.includes("hdnDocumentosApenas=148266%B1") && !montado.corpo.includes("%C2"),
      montado.corpo,
    );
    checar(
      "acento e travessão vão em Latin-1 ASCII puro",
      /^[\x21-\x7E]+$/.test(montado.corpo) && montado.corpo.includes("selDocumentosApenas=148266"),
      montado.corpo,
    );
  }
}

/* ------------------------------------------------------------------ *
 * 3. Fluxos completos com rede simulada
 * ------------------------------------------------------------------ */

console.log("\n== fluxos completos de geração de PDF ==");

interface Chamada {
  url: string;
  metodo: string;
  corpo?: string;
  cabecalhos?: Record<string, string>;
}

function respostaFalsa(
  corpo: string | Uint8Array,
  contentType = "text/html; charset=iso-8859-1",
  ok = true,
): Response {
  const bytes = typeof corpo === "string" ? new TextEncoder().encode(corpo) : corpo;
  return {
    ok,
    status: ok ? 200 : 500,
    headers: {
      get: (h: string) => {
        const k = h.toLowerCase();
        if (k === "content-type") return contentType;
        if (k === "content-length") return String(bytes.byteLength);
        return null;
      },
    },
    __texto: typeof corpo === "string" ? corpo : "",
    __bytes: bytes,
  } as unknown as Response;
}

function criarAmbiente(roteador: (c: Chamada) => Response) {
  const chamadas: Chamada[] = [];
  const amb = {
    buscar: async (url: string, init?: RequestInit) => {
      const c: Chamada = {
        url,
        metodo: init?.method ?? "GET",
        corpo: typeof init?.body === "string" ? init.body : undefined,
        cabecalhos: (init?.headers as Record<string, string>) ?? undefined,
      };
      chamadas.push(c);
      return roteador(c);
    },
    lerTexto: async (r: Response) => (r as unknown as { __texto: string }).__texto,
    lerComProgresso: async (
      r: Response,
      total: number,
      aoProgredir: (feito: number, total: number) => void,
    ) => {
      const b = (r as unknown as { __bytes: Uint8Array }).__bytes;
      aoProgredir(b.byteLength, total || b.byteLength);
      return b;
    },
  };
  return { amb, chamadas };
}

const LINK_DOC =
  "controlador.php?acao=procedimento_gerar_pdf&id_procedimento=148265&id_documento=148266&infra_hash=hashdoc123";
const HTML_COM_IFR = `<html><head><script>function inicializar(){ document.getElementById('ifrDownload').src = '${LINK_EXIBIR}'; }</script></head><body><iframe id="ifrDownload"></iframe></body></html>`;

/* (a) GET direto no documento retorna HTML com ifrDownload.src */
{
  const { amb, chamadas } = criarAmbiente((c) => {
    if (c.url === LINK_DOC) return respostaFalsa(HTML_COM_IFR);
    if (c.url === LINK_EXIBIR) return respostaFalsa(PDF_MINIMO, "application/pdf");
    throw new Error(`rota inesperada: ${c.metodo} ${c.url}`);
  });
  let progressoFinal = 0;
  const bytes = await gerarPdfDocumentoNativo(
    { idDocumento: "148266", nome: "Autorização 01", linkDocumento: LINK_DOC },
    amb,
    (feito, total) => {
      progressoFinal = total > 0 ? feito / total : 0;
    },
  );
  checar("caminho (a): devolve PDF válido em 2 requisições", ehPdfValido(bytes) && chamadas.length === 2);
  checar("caminho (a): progresso reportado até 100%", progressoFinal === 1);
  checar(
    "caminho (a): toda URL chamada carrega infra_hash",
    chamadas.every((c) => c.url.includes("infra_hash=")),
  );
}

/* (b) GET direto no documento devolve application/pdf */
{
  const { amb, chamadas } = criarAmbiente((c) => {
    if (c.url === LINK_DOC) return respostaFalsa(PDF_MINIMO, "application/pdf");
    throw new Error(`rota inesperada: ${c.metodo} ${c.url}`);
  });
  const bytes = await gerarPdfDocumentoNativo(
    { idDocumento: "148266", nome: "Autorização 01", linkDocumento: LINK_DOC },
    amb,
  );
  checar("caminho (b): devolve PDF direto em 1 requisição", ehPdfValido(bytes) && chamadas.length === 1);
}

/* (c) GET no documento devolve #frmProcedimentoPdf -> POST ISO-8859-1 -> ifrDownload */
{
  const formHtml = fixture("sei41/p_procedimento_gerar_pdf.html");
  const { amb, chamadas } = criarAmbiente((c) => {
    if (c.metodo === "GET" && c.url === LINK_DOC) return respostaFalsa(formHtml);
    if (c.metodo === "POST" && c.url.includes("acao=procedimento_gerar_pdf"))
      return respostaFalsa(HTML_COM_IFR);
    if (c.url === LINK_EXIBIR) return respostaFalsa(PDF_MINIMO, "application/pdf");
    throw new Error(`rota inesperada: ${c.metodo} ${c.url}`);
  });
  const bytes = await gerarPdfDocumentoNativo(
    { idDocumento: "148266", nome: "Autorização 01", linkDocumento: LINK_DOC },
    amb,
  );
  checar(
    "caminho (c): submete formulário em ISO-8859-1 e baixa o PDF",
    ehPdfValido(bytes) &&
      chamadas.length === 3 &&
      chamadas[1].metodo === "POST" &&
      Boolean(chamadas[1].cabecalhos?.["Content-Type"]?.includes("ISO-8859-1")),
  );
  checar(
    "caminho (c): nenhuma URL sem infra_hash",
    chamadas.every((c) => c.url.includes("infra_hash=")),
  );
}

/* (d) Formulário do SEI 3 (procedimento_pdf.php da 3.1.7): sem rdoTipo e com todos os documentos já marcados */
{
  const formSei3 = `<form id="frmProcedimentoPdf" method="post" action="controlador.php?acao=procedimento_gerar_pdf&amp;id_procedimento=1&amp;infra_hash=abc">
    <input type="hidden" name="hdnInfraItensSelecionados" value="17,18,19">
    <input type="hidden" id="hdnFlagGerar" name="hdnFlagGerar" value="0"></form>`;
  const { amb, chamadas } = criarAmbiente(() => respostaFalsa(formSei3));
  const erro = await gerarPdfDocumentoNativo({ idDocumento: "17", nome: "Despacho", linkDocumento: LINK_DOC }, amb).then(
    () => null,
    (e: unknown) => (e as { codigo?: string }).codigo,
  );
  checar(
    "caminho (d): formulário sem a escolha \"apenas\" não é enviado (geraria o processo inteiro)",
    erro === "SEI_PDF_NAO_GERADO" && chamadas.length === 1 && chamadas[0].metodo === "GET",
    `${erro} ${chamadas.length}`,
  );
}

/* (e) O campo já preenchido com outros documentos não vaza para o pedido */
{
  const form = fixture("sei41/p_procedimento_gerar_pdf.html").replace(
    /(<input[^>]*name="hdnDocumentosApenas"[^>]*value=")[^"]*/,
    "$199\u00B1Outro",
  );
  const montado = montarCorpoGerarPdf(form, "148266", "Autorização");
  checar(
    "caminho (e): pede só o documento escolhido, mesmo com o campo já preenchido",
    form.includes('value="99\u00B1Outro') && /hdnDocumentosApenas=148266%B1/.test(montado?.corpo ?? ""),
    montado?.corpo,
  );
}

/* ------------------------------------------------------------------ *
 * 4. Erros e proteção de sessão
 * ------------------------------------------------------------------ */

console.log("\n== proteção de sessão e falhas ==");

{
  const { amb } = criarAmbiente(() =>
    respostaFalsa(`<html><body><form id="frmLogin"></form></body></html>`),
  );
  const erro = await gerarPdfDocumentoNativo(
    { idDocumento: "148266", nome: "Doc", linkDocumento: LINK_DOC },
    amb,
  ).then(
    () => null,
    (e: unknown) => (e as { codigo?: string }).codigo,
  );
  checar("tela de login devolve SEI_SESSAO_EXPIRADA", erro === "SEI_SESSAO_EXPIRADA", String(erro));
}

{
  const { amb } = criarAmbiente((c) => {
    if (c.url === LINK_DOC) return respostaFalsa(HTML_COM_IFR);
    if (c.url === LINK_EXIBIR)
      return respostaFalsa(new TextEncoder().encode("nao eh pdf"), "application/octet-stream");
    throw new Error(`rota inesperada: ${c.url}`);
  });
  const erro = await gerarPdfDocumentoNativo(
    { idDocumento: "148266", nome: "Doc", linkDocumento: LINK_DOC },
    amb,
  ).then(
    () => null,
    (e: unknown) => (e as { codigo?: string }).codigo,
  );
  checar("bytes sem %PDF- devolvem SEI_PDF_NAO_GERADO", erro === "SEI_PDF_NAO_GERADO", String(erro));
}

{
  const { amb } = criarAmbiente(() => respostaFalsa("<html><body>sem link</body></html>"));
  const erro = await gerarPdfDocumentoNativo(
    { idDocumento: "148266", nome: "Doc", linkDocumento: null },
    amb,
  ).then(
    () => null,
    (e: unknown) => (e as { codigo?: string }).codigo,
  );
  checar("sem nenhum link devolve SEI_SEM_LINK", erro === "SEI_SEM_LINK", String(erro));
}

{
  const { amb } = criarAmbiente(() => ({ ...respostaFalsa("erro"), ok: false, status: 500 }) as unknown as Response);
  const erro = await gerarPdfDocumentoNativo({ idDocumento: "148266", nome: "Doc", linkDocumento: LINK_DOC }, amb).then(
    () => null,
    (e: unknown) => (e as { codigo?: string }).codigo,
  );
  checar("erro 500 do SEI nao e sessao expirada", erro === "SEI_PDF_NAO_GERADO", String(erro));
}

console.log(`\n${passou} conferem, ${falhou} falham\n`);
process.exit(falhou === 0 ? 0 : 1);
