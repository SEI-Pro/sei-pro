/**
 * Conversão de documento nativo assinado do SEI para PDF.
 *
 * O SEI só oferece download direto (`src`) para anexos externos. Documentos
 * criados no editor interno do SEI são HTML, mas o próprio servidor do SEI gera
 * o PDF oficial deles (incluindo a tarja de assinaturas e o QR Code de
 * verificação) pela ação `procedimento_gerar_pdf`.
 *
 * GARANTIAS DE SESSÃO E PRIVACIDADE:
 * - Zero servidores externos: toda requisição vai `same-origin` ao próprio SEI.
 * - Zero URLs de ação montadas à mão: tanto o link `procedimento_gerar_pdf`
 *   quanto o `action` do formulário e o `exibir_arquivo` final são lidos do
 *   HTML já assinados com `infra_hash`.
 * - Compatibilidade: tenta primeiro o link assinado do próprio documento
 *   (`Nos[n].acoes`, presente no SEI 4.0, 4.1 e 5.0) e cai para o link do
 *   processo (`Nos[0].acoes` com `rdoTipo=A`, que também cobre o SEI 3).
 */

import { codificarLatin1, paraLatin1 } from "@/ponte/enviarDocumento";

export interface LinksGerarPdf {
  /** Links assinados `procedimento_gerar_pdf&...&id_documento=<id>` por id de documento. */
  porDocumento: Map<string, string>;
  /** Link assinado `procedimento_gerar_pdf` do processo inteiro (sem `id_documento`). */
  doProcesso: string | null;
}

export interface PedidoGerarPdfNativo {
  idDocumento: string;
  nome: string;
  linkDocumento?: string | null;
  linkProcesso?: string | null;
}

export interface AmbienteGerarPdf {
  buscar(url: string, init?: RequestInit): Promise<Response>;
  lerTexto(resposta: Response): Promise<string>;
  lerComProgresso(
    resposta: Response,
    total: number,
    aoProgredir: (feito: number, total: number) => void,
  ): Promise<Uint8Array>;
}

export class ErroGeracaoPdf extends Error {
  constructor(
    readonly codigo: "SEI_SESSAO_EXPIRADA" | "SEI_SEM_LINK" | "SEI_PDF_NAO_GERADO",
    detalhe?: string,
  ) {
    super(detalhe ?? codigo);
    this.name = "ErroGeracaoPdf";
  }
}

/**
 * Ids de documentos que possuem marca de assinatura na árvore do processo.
 *
 * O SEI publica as assinaturas como `NosAcoes[k] = new infraArvoreAcao("ASSINATURA", "A<id>", "<id_documento>", ...)`.
 * Funciona nas versões 3, 4.1 e 5 do SEI.
 */
export function extrairAssinadosDaArvore(html: string): Set<string> {
  const assinados = new Set<string>();
  const re = /new\s+infraArvoreAcao\(\s*(['"])ASSINATURA\1\s*,\s*(['"])[^'"]*\2\s*,\s*(['"])([^'"]+)\3/g;
  for (const m of html.matchAll(re)) {
    const id = m[4].trim();
    if (id) assinados.add(id);
  }
  return assinados;
}

/**
 * Extrai da árvore os links assinados (`infra_hash`) de `procedimento_gerar_pdf`.
 *
 * Separa os links individuais por documento (SEI 4/5) do link geral do processo
 * (presente também no SEI 3).
 */
export function extrairLinksGerarPdf(html: string): LinksGerarPdf {
  const porDocumento = new Map<string, string>();
  let doProcesso: string | null = null;

  const re =
    /href=(?:\\)?["']((?:https?:\/\/[^"'\\]+)?controlador\.php\?[^"'\\]*acao=procedimento_gerar_pdf[^"'\\]*)["']/gi;
  for (const m of html.matchAll(re)) {
    const url = semEntidades(m[1]).replace(/\\$/, "");
    if (!url.includes("infra_hash=")) continue;

    let params: URLSearchParams;
    try {
      params = new URL(url, "https://sei.local/sei/").searchParams;
    } catch {
      continue;
    }
    if (params.get("acao") !== "procedimento_gerar_pdf") continue;

    const idDoc = params.get("id_documento")?.trim();
    if (idDoc) {
      if (!porDocumento.has(idDoc)) porDocumento.set(idDoc, url);
    } else if (!doProcesso) {
      doProcesso = url;
    }
  }

  return { porDocumento, doProcesso };
}

/**
 * Extrai o link assinado de download (`exibir_arquivo`) devolvido após gerar o PDF.
 */
export function extrairLinkDownloadPdf(html: string): string | null {
  const porScript = /getElementById\(\s*['"]ifrDownload['"]\s*\)\.src\s*=\s*['"]([^'"]+)['"]/i.exec(html);
  if (porScript?.[1]) return semEntidades(porScript[1]);

  const porIframe = /<iframe[^>]*\bid=["']ifrDownload["'][^>]*\bsrc=["']([^"']+)["']/i.exec(html);
  if (porIframe?.[1]) return semEntidades(porIframe[1]);

  const porAcao =
    /(?:https?:\/\/[^\x22\x27\s<>]+)?controlador\.php\?[^\x22\x27\s<>]*acao=exibir_arquivo[^\x22\x27\s<>]*infra_hash=[0-9a-f]+[^\x22\x27\s<>]*/i.exec(
      html,
    );
  if (porAcao?.[0]) return semEntidades(porAcao[0]);

  return null;
}

/**
 * Monta o corpo POST em ISO-8859-1 para o formulário `#frmProcedimentoPdf`.
 *
 * Preserva todos os campos ocultos do formulário e seleciona apenas o documento
 * pedido (`rdoTipo=A`, `hdnDocumentosApenas=<id>±<nome>`, `hdnFlagGerar=1`).
 */
export function montarCorpoGerarPdf(
  html: string,
  idDocumento: string,
  nomeDocumento: string,
): { acaoForm: string; corpo: string } | null {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const form = doc.querySelector<HTMLFormElement>("#frmProcedimentoPdf");
  if (!form) return null;

  const acaoForm = semEntidades(form.getAttribute("action") ?? "");
  if (!acaoForm || !acaoForm.includes("infra_hash=")) return null;

  const campos = new Map<string, string>();
  for (const input of form.querySelectorAll<HTMLInputElement>('input[type="hidden"]')) {
    if (input.name) campos.set(input.name, input.value ?? "");
  }

  const temRadioTipo = form.querySelector('input[name="rdoTipo"]') !== null;
  if (temRadioTipo) {
    campos.set("rdoTipo", "A");
  }

  const temSelectApenas = form.querySelector('select[name="selDocumentosApenas"]') !== null;
  const hdnAtual = (campos.get("hdnDocumentosApenas") ?? "").trim();
  if (temRadioTipo || campos.has("hdnDocumentosApenas") || temSelectApenas) {
    if (!hdnAtual) {
      const rotulo = paraLatin1(nomeDocumento || idDocumento).trim() || idDocumento;
      // Separador nativo da InfraLupaSelect (`±`, U+00B1), codificado em Latin-1 como `%B1`.
      campos.set("hdnDocumentosApenas", `${idDocumento}\u00B1${rotulo}`);
    }
  }

  campos.set("hdnFlagGerar", "1");

  const partes: string[] = [];
  for (const [chave, valor] of campos.entries()) {
    partes.push(`${codificarLatin1(chave)}=${codificarLatin1(paraLatin1(valor))}`);
  }
  if (temSelectApenas) {
    partes.push(`selDocumentosApenas=${codificarLatin1(idDocumento)}`);
  }

  return { acaoForm, corpo: partes.join("&") };
}

/** Confere assinatura `%PDF-` nos primeiros bytes para não aceitar HTML disfarçado. */
export function ehPdfValido(bytes: Uint8Array): boolean {
  if (bytes.byteLength < 5) return false;
  const limite = Math.min(bytes.byteLength - 4, 1024);
  for (let i = 0; i < limite; i += 1) {
    if (
      bytes[i] === 0x25 && // %
      bytes[i + 1] === 0x50 && // P
      bytes[i + 2] === 0x44 && // D
      bytes[i + 3] === 0x46 && // F
      bytes[i + 4] === 0x2d // -
    ) {
      return true;
    }
  }
  return false;
}

/**
 * Solicita ao SEI a geração do PDF de um documento nativo assinado e baixa os bytes.
 */
export async function gerarPdfDocumentoNativo(
  pedido: PedidoGerarPdfNativo,
  amb: AmbienteGerarPdf,
  aoProgredir: (feito: number, total: number) => void = () => {},
): Promise<Uint8Array> {
  if (!pedido.linkDocumento && !pedido.linkProcesso) {
    throw new ErroGeracaoPdf("SEI_SEM_LINK", pedido.nome);
  }

  async function lerBytesPdf(resposta: Response): Promise<Uint8Array> {
    if (!resposta.ok) throw new ErroGeracaoPdf("SEI_SESSAO_EXPIRADA", String(resposta.status));
    const tipo = (resposta.headers.get("content-type") ?? "").toLowerCase();
    if (tipo.includes("text/html")) throw new ErroGeracaoPdf("SEI_SESSAO_EXPIRADA");

    const total = Number(resposta.headers.get("content-length") ?? 0);
    const bytes = await amb.lerComProgresso(resposta, total, aoProgredir);
    if (!ehPdfValido(bytes)) {
      throw new ErroGeracaoPdf("SEI_PDF_NAO_GERADO", "resposta sem cabeçalho PDF");
    }
    return bytes;
  }

  async function baixarLinkExibirArquivo(urlDownload: string): Promise<Uint8Array> {
    const resp = await amb.buscar(urlDownload, { credentials: "same-origin" });
    return lerBytesPdf(resp);
  }

  async function tentarPeloLink(urlGerar: string, forcarFormulario: boolean): Promise<Uint8Array | null> {
    const resp = await amb.buscar(urlGerar, { credentials: "same-origin" });
    if (!resp.ok) throw new ErroGeracaoPdf("SEI_SESSAO_EXPIRADA", String(resp.status));

    const tipo = (resp.headers.get("content-type") ?? "").toLowerCase();
    if (tipo.includes("application/pdf")) {
      return lerBytesPdf(resp);
    }

    const html = await amb.lerTexto(resp);
    if (ehTelaDeLogin(html)) throw new ErroGeracaoPdf("SEI_SESSAO_EXPIRADA");

    if (!forcarFormulario) {
      const linkDireto = extrairLinkDownloadPdf(html);
      if (linkDireto) return baixarLinkExibirArquivo(linkDireto);
    }

    const form = montarCorpoGerarPdf(html, pedido.idDocumento, pedido.nome);
    if (!form) return null;

    const respPost = await amb.buscar(form.acaoForm, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/x-www-form-urlencoded; charset=ISO-8859-1" },
      body: form.corpo,
    });
    if (!respPost.ok) throw new ErroGeracaoPdf("SEI_SESSAO_EXPIRADA", String(respPost.status));

    const tipoPost = (respPost.headers.get("content-type") ?? "").toLowerCase();
    if (tipoPost.includes("application/pdf")) {
      return lerBytesPdf(respPost);
    }

    const htmlPost = await amb.lerTexto(respPost);
    if (ehTelaDeLogin(htmlPost)) throw new ErroGeracaoPdf("SEI_SESSAO_EXPIRADA");

    const linkAposPost = extrairLinkDownloadPdf(htmlPost);
    if (!linkAposPost) return null;

    return baixarLinkExibirArquivo(linkAposPost);
  }

  if (pedido.linkDocumento) {
    const bytes = await tentarPeloLink(pedido.linkDocumento, false);
    if (bytes) return bytes;
  }

  if (pedido.linkProcesso) {
    const bytes = await tentarPeloLink(pedido.linkProcesso, true);
    if (bytes) return bytes;
  }

  throw new ErroGeracaoPdf("SEI_PDF_NAO_GERADO", pedido.nome);
}

function ehTelaDeLogin(html: string): boolean {
  return /id=["']frmLogin["']|sei_login/i.test(html);
}

function semEntidades(url: string): string {
  return url.replace(/&amp;/g, "&");
}
