/**
 * Documento externo: `receberDocumentoExterno` e as regras puras (tipo pelo nome, nome na árvore, `hdnAnexos`).
 *
 * Telas reais do SEI 3.1 (`sei3/`), do SEI SP Treinamento 4.1.5 (`sei41/`) e do SEI 5.0 (`sei5/`): `documento_externo_escolher`
 * (escolha do tipo) e `documento_externo_receber` (o formulário), capturadas em 09/12/2026 só com GET e com o POST de escolha.
 * SINTÉTICO: a tela de escolha filtrada nos "mais usados" sem "Externo" (a real, trocando `-1` por `-9`) e o redirecionamento
 * final (o SEI responde com a árvore; aqui só a URL final importa, que é a prova do núcleo).
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrirArvoreDoLink, conferirArquivo, escolherSerie, extensaoDe, formatarTamanhoBytes, lerTelaExterna, montarHdnAnexos, montarNomeDoDocumento, nomeParaUpload, paraLatin1, receberDocumentoExterno } from "../src/dominio/documentoExterno";
import { lerArvore } from "../src/dominio/arvore";
import { Sei } from "../src/sei";
import { codificarLatin1 } from "../src/sessao/codificacao";
import {
  codificarLatin1 as codificarFerr,
  escolherSerie as escolherFerr,
  montarHdnAnexos as hdnFerr,
  montarNomeDoDocumento as nomeFerr,
  nomeParaUpload as upFerr,
  paraLatin1 as latinFerr,
} from "../../ferramentas-pdf/src/ponte/enviarDocumento";
import { checar, fixture, lanca, secao } from "./util";

const AQUI = dirname(fileURLToPath(import.meta.url));
const bruto = (n: string) => readFileSync(join(AQUI, "fixtures", n), "utf8");
const htmlDe = (n: string) => bruto(n).replace(/^<!-- url: .*? -->\n/, "");
const urlDe = (n: string) => /^<!-- url: (.*?) -->/.exec(bruto(n))?.[1] ?? "";
const RAIZ = "https://sei.exemplo.gov.br/sei/";

const AMBIENTES = {
  sei3: { arvore: "sei3/arvore_sem_acompanhamento.html", direto: true },
  sei41: { arvore: "sei41/arvore_completa.html", direto: false },
  sei5: { arvore: "sei5/arvore_processo.html", direto: false },
} as const;
type Versao = keyof typeof AMBIENTES;

interface Chamada {
  metodo: "GET" | "POST";
  url: string;
  acao: string;
  pares: Array<[string, string]>;
}

function lerCorpo(corpo: string): Array<[string, string]> {
  const dec = (s: string) => s.replace(/\+/g, " ").replace(/%([0-9A-F]{2})/gi, (_, h: string) => String.fromCharCode(Number.parseInt(h, 16)));
  return corpo
    ? corpo.split("&").map((p) => {
        const i = p.indexOf("=");
        return [dec(p.slice(0, i)), dec(p.slice(i + 1))] as [string, string];
      })
    : [];
}
const campo = (c: Chamada | undefined, nome: string) => c?.pares.find(([n]) => n === nome)?.[1];

const resp = (url: string, html: string) => {
  const bytes = new Uint8Array([...html].map((c) => c.charCodeAt(0) & 0xff));
  return { url: new URL(url, RAIZ).href, status: 200, arrayBuffer: async () => bytes.buffer } as unknown as Response;
};

interface Opcoes {
  /** Tela de escolha filtrada nos "mais usados", sem o Externo; só aparece com `hdnFiltroSerie=T`. */
  semExternoNoFiltro?: boolean;
  /** Resposta do upload (a linha do SEI). */
  upload?: string;
  /** URL final do POST do cadastro. */
  final?: string;
  /** Troca o formulário de cadastro (variações de teste). */
  receber?: (html: string) => string;
  /** Tela de escolha sem permissão de externo. */
  semExterno?: boolean;
  /** O POST final do cadastro falha na rede (o servidor pode ter gravado). */
  falhaFinal?: boolean;
}

function montar(versao: Versao, o: Opcoes = {}) {
  const amb = AMBIENTES[versao];
  const escolherOriginal = htmlDe(`${versao}/documento_externo_escolher.html`);
  const escolherFiltrada = escolherOriginal.replace(/value="-1"/g, 'value="-9"').replace(/escolher\(-1\)/g, "escolher(-9)");
  const receberHtml = o.receber ? o.receber(htmlDe(`${versao}/documento_externo_receber.html`)) : htmlDe(`${versao}/documento_externo_receber.html`);
  const chamadas: Chamada[] = [];
  const uploads: Array<{ url: string; nome: string; tamanho: number }> = [];
  const fetch = (async (u: string, init?: RequestInit) => {
    const url = new URL(u, RAIZ).href;
    const acao = /[?&]acao=([^&]+)/.exec(url)?.[1] ?? "";
    const post = init?.method === "POST";
    const pares = post ? lerCorpo(String(init?.body ?? "")) : [];
    chamadas.push({ metodo: post ? "POST" : "GET", url, acao, pares });
    if (acao === "documento_escolher_tipo") {
      if (!post) return resp(url, o.semExterno ? escolherFiltrada : o.semExternoNoFiltro ? escolherFiltrada : escolherOriginal);
      const filtro = pares.find(([n]) => n === "hdnFiltroSerie")?.[1];
      const serie = pares.find(([n]) => n === "hdnIdSerie")?.[1];
      if (serie === "-1") return resp(url, receberHtml);
      if (filtro === "T") return resp(url, o.semExterno ? escolherFiltrada : escolherOriginal);
      return resp(url, escolherFiltrada);
    }
    if (acao === "documento_receber") {
      if (!post) return resp(url, receberHtml);
      if (o.falhaFinal) throw new TypeError("Failed to fetch");
      const id = /id_procedimento=(\d+)/.exec(url)?.[1] ?? "0";
      return resp(o.final ?? `controlador.php?acao=arvore_visualizar&acao_origem=documento_receber&id_procedimento=${id}&id_documento=777&infra_sistema=100000100&infra_hash=${"0".repeat(64)}`, "<html><body>arvore</body></html>");
    }
    return resp(url, "<html><body>?</body></html>");
  }) as unknown as typeof globalThis.fetch;
  const sei = new Sei(urlDe(amb.arvore) || RAIZ, null, {
    fetch,
    enviarArquivo: async (url, arquivo, nome) => {
      uploads.push({ url, nome, tamanho: arquivo.size });
      chamadas.push({ metodo: "POST", url, acao: "upload", pares: [] });
      return o.upload ?? "20261209_abc123.pdf#Relatorio.pdf#x#14#09/12/2026 10:00:00";
    },
  });
  const arvore = lerArvore(fixture(amb.arvore));
  const invalidados: string[] = [];
  Object.assign(sei, { invalidar: (id?: string) => invalidados.push(id ?? "*") });
  return { sei, arvore, chamadas, uploads, invalidados };
}

const pdf = (nome: string, conteudo = "%PDF-1.4 teste") => ({ arquivo: new Blob([conteudo], { type: "application/pdf" }), nome });

export async function verificarDocumentoExterno(): Promise<void> {
  secao("documento externo: leitura da tela (3 versoes)");
  for (const v of ["sei3", "sei41", "sei5"] as const) {
    const tela = lerTelaExterna(fixture(`${v}/documento_externo_receber.html`));
    checar(`${v}: URL de upload do proprio SEI`, !!tela && /^controlador\.php\?acao=documento_upload_anexo/.test(tela.urlUpload) && tela.urlUpload.includes("infra_hash="), tela?.urlUpload);
    checar(`${v}: extensoes com tamanho maximo em MB`, !!tela && tela.extensoes.length >= 2 && tela.extensoes.every((e) => e.maxMb > 0), tela?.extensoes.slice(0, 3));
    checar(`${v}: carimbo usuario e unidade`, tela?.unidade !== "" && tela?.usuario !== "", [tela?.usuario, tela?.unidade]);
    checar(`${v}: tipos sem a opcao vazia`, !!tela && tela.series.length > 100 && tela.series.every((s) => s.nome !== "" && s.valor !== "null"), tela?.series.length);
  }
  checar("SEI 3 aceita so pdf e zip", lerTelaExterna(fixture("sei3/documento_externo_receber.html"))?.extensoes.map((e) => e.extensao).join() === "pdf,zip");
  checar("tela sem upload devolve nulo", lerTelaExterna(fixture("sei5/documento_escolher_tipo.html".replace("documento_escolher_tipo", "controle_gerados"))) === null);

  secao("documento externo: regras puras");
  const series = lerTelaExterna(fixture("sei5/documento_externo_receber.html"))!.series;
  checar("tipo pelo inicio do nome", escolherSerie(series, "Ofício 32-2026.pdf")?.nome === "Ofício");
  checar("tipo sem acento no nome do arquivo", escolherSerie(series, "Oficio 32.pdf")?.nome === "Ofício");
  checar("sem tipo no nome, vale o Anexo", escolherSerie(series, "Captura de Tela.png")?.nome === "Anexo");
  checar("sem tipo e sem Anexo, nulo (SEI SP)", escolherSerie(lerTelaExterna(fixture("sei41/documento_externo_receber.html"))!.series, "Captura de Tela.pdf") === null);
  checar("tipo padrao configurado vence o Anexo", escolherSerie(series, "Captura.png", undefined, "Ofício")?.nome === "Ofício");
  checar("tipo pedido (id) vence tudo", escolherSerie(series, "Ofício 1.pdf", "293")?.nome === "Anexo");
  checar("nome sem o tipo repetido nem a extensao", montarNomeDoDocumento("Ofício 32-2026.pdf", "Ofício") === "32-2026");
  checar("nome sem tipo no inicio", montarNomeDoDocumento("Captura de Tela.pdf", "Anexo") === "Captura de Tela");
  checar("travessao e aspas curvas viram simples", montarNomeDoDocumento("Relatório — “final”.pdf", "Anexo") === 'Relatório - "final"');
  checar("corta em 50 na fronteira de palavra", montarNomeDoDocumento(`${"palavra ".repeat(10)}.pdf`, "Anexo").length <= 50);
  checar("nome do upload sem acento e sem caracteres do endpoint", nomeParaUpload("Relatório (v2) #1 & 50%.pdf") === "Relatorio _v2_ _1 _ 50_.pdf", nomeParaUpload("Relatório (v2) #1 & 50%.pdf"));
  checar("extensao minuscula", extensaoDe("A.PDF") === "pdf" && extensaoDe("semextensao") === "");
  checar("tamanho como a infra do SEI", formatarTamanhoBytes(14) === "0.01 Kb" && formatarTamanhoBytes(2 * 1048576 + 1) === "2 Mb" && formatarTamanhoBytes(5000) === "4.88 Kb");
  const hdn = montarHdnAnexos(["id_abc.pdf", "Relatorio.pdf", "x", "14", "09/12/2026 10:00:00"], "usuario.teste", "UNID");
  checar("hdnAnexos na ordem do SEI com o separador", hdn === "id_abc.pdf±Relatorio.pdf±09/12/2026 10:00:00±14±0.01 Kb±usuario.teste±UNID", hdn);

  secao("documento externo: paridade com as Ferramentas de PDF");
  const nomes = ["Ofício 32-2026.pdf", "Oficio 32.pdf", "Captura de Tela.pdf", "Relatório — “final”.pdf", "Anexos diversos.pdf", `${"palavra ".repeat(10)}.pdf`, "Ofício-Circular 3.pdf"];
  checar(
    "tipo pelo nome igual nas duas",
    nomes.every((n) => escolherSerie(series, n, undefined, "Ofício")?.valor === escolherFerr(series, n, undefined, "Ofício")?.valor),
  );
  checar("nome na arvore igual nas duas", nomes.every((n) => montarNomeDoDocumento(n, "Ofício") === nomeFerr(n, "Ofício") && montarNomeDoDocumento(n, "Anexo") === nomeFerr(n, "Anexo")));
  // Fora de Latin-1 (aspas curvas, CJK) e `±`/`¥` o upload do núcleo troca por `_` (a das Ferramentas de PDF segue como estava).
  checar("nome do upload igual nas duas (nomes em Latin-1)", nomes.filter((n) => !/[^\u0000-\u00FF]/.test(n)).every((n) => nomeParaUpload(n) === upFerr(n)));
  checar("latin1 igual nas duas", nomes.every((n) => paraLatin1(n) === latinFerr(n)));
  const resposta = ["20261209_abc123.pdf", "Relatorio.pdf", "x", "14336", "09/12/2026 10:00:00"];
  const deles = hdnFerr(resposta, "usuario.teste", "UNID SEI", (b) => `${Math.round((b / 1024) * 100) / 100} Kb`);
  const nosso = codificarLatin1([["hdnAnexos", montarHdnAnexos(resposta, "usuario.teste", "UNID SEI")]]);
  checar("hdnAnexos codificado igual nas duas", nosso === `hdnAnexos=${deles}`, [nosso, deles]);
  checar("texto livre codificado igual nas duas", codificarLatin1([["txtNumero", "Ofício & 50% + 1"]]) === `txtNumero=${codificarFerr(latinFerr("Ofício & 50% + 1"))}`);

  secao("documento externo: conferir o arquivo antes de subir");
  const t3 = lerTelaExterna(fixture("sei3/documento_externo_receber.html"))!;
  checar("extensao aceita passa", (await lanca(() => conferirArquivo(t3, "a.pdf", 10))) === null);
  const eExt = await lanca(() => conferirArquivo(t3, "a.docx", 10));
  checar("extensao fora da lista e recusada e a lista aparece", eExt?.codigo === "ARGUMENTO_INVALIDO" && /pdf, zip/.test(eExt.message ?? ""), eExt);
  const eTam = await lanca(() => conferirArquivo(t3, "a.pdf", 201 * 1024 * 1024));
  checar("acima do maximo do orgao e recusado", eTam?.codigo === "ARGUMENTO_INVALIDO" && /200 MB/.test(eTam.message ?? ""), eTam);
  checar("sem lista na tela, quem decide e o SEI", (await lanca(() => conferirArquivo({ ...t3, extensoes: [] }, "a.xyz", 10))) === null);

  for (const v of ["sei3", "sei41", "sei5"] as const) {
    secao(`documento externo: sequencia no ${v}`);
    const ctx = montar(v);
    const nome = "Ofício 32-2026.pdf";
    const tela = lerTelaExterna(fixture(`${v}/documento_externo_receber.html`))!;
    const nasc = new Date(2026, 10, 25, 9, 30);
    const r = await receberDocumentoExterno(ctx.sei, ctx.arvore, { ...pdf(nome), dataDoArquivo: nasc }, { aplicar: true });
    const acoes = ctx.chamadas.map((c) => `${c.metodo} ${c.acao}`);
    const esperado = AMBIENTES[v].direto
      ? ["GET documento_escolher_tipo", "GET documento_receber", "POST upload", "POST documento_receber"]
      : ["GET documento_escolher_tipo", "POST documento_escolher_tipo", "POST upload", "POST documento_receber"];
    checar(`${v}: so as requisicoes do formulario do SEI, na ordem`, JSON.stringify(acoes) === JSON.stringify(esperado), acoes);
    checar(`${v}: todas com link assinado colhido (nenhuma montada a mao)`, ctx.chamadas.every((c) => /infra_hash=[0-9a-f]{64}/.test(c.url)), ctx.chamadas.map((c) => c.url));
    const post = ctx.chamadas[ctx.chamadas.length - 1];
    const serie = lerTelaExterna(fixture(`${v}/documento_externo_receber.html`))!.series.find((s) => s.nome === "Ofício")!;
    checar(`${v}: tipo pelo nome do arquivo`, campo(post, "selSerie") === serie.valor && campo(post, "hdnIdSerie") === serie.valor, [campo(post, "selSerie"), serie.valor]);
    checar(`${v}: data da ultima modificacao`, campo(post, "txtDataElaboracao") === "25/11/2026", campo(post, "txtDataElaboracao"));
    checar(`${v}: nivel publico e formato nato-digital por padrao`, campo(post, "rdoNivelAcesso") === "0" && campo(post, "hdnStaNivelAcessoLocal") === "0" && campo(post, "rdoFormato") === "N");
    checar(`${v}: nome da arvore no campo certo`, v === "sei3" ? campo(post, "txtNumero") === "32-2026" : campo(post, "txtNomeArvore") === "32-2026" && campo(post, "txtNumero") === "", [campo(post, "txtNomeArvore"), campo(post, "txtNumero")]);
    const hdnAnexos = campo(post, "hdnAnexos") ?? "";
    checar(`${v}: hdnAnexos com o anexo, o carimbo e o separador em ISO-8859-1`, hdnAnexos.startsWith("20261209_abc123.pdf±Relatorio.pdf±09/12/2026 10:00:00±14±") && hdnAnexos.endsWith(`±${tela.usuario}±${tela.unidade}`), hdnAnexos);
    checar(`${v}: flag do cadastro e observacao`, campo(post, "hdnFlagDocumentoCadastro") === "2" && campo(post, "txaObservacoes") === "");
    checar(`${v}: upload do arquivo com o nome saneado, ao endereco da tela`, ctx.uploads.length === 1 && ctx.uploads[0].nome === "Oficio 32-2026.pdf" && /acao=documento_upload_anexo/.test(ctx.uploads[0].url), ctx.uploads);
    checar(`${v}: resultado com o id do documento e cache da arvore descartado`, r.aplicado && r.dados?.idDocumento === "777" && ctx.invalidados.includes(ctx.arvore.idProcedimento), [r.dados, ctx.invalidados]);
    checar(`${v}: resumo diz tipo, nome e processo`, /Ofício 32-2026 juntado ao processo/.test(r.resumo), r.resumo);
  }

  secao("documento externo: filtro 'mais usados' sem o Externo (SEI 5)");
  {
    const ctx = montar("sei5", { semExternoNoFiltro: true });
    await receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Anexo Teste.pdf"), { aplicar: true });
    const acoes = ctx.chamadas.map((c) => `${c.metodo} ${c.acao}${c.pares.some(([n, v]) => n === "hdnFiltroSerie" && v === "T") ? ":T" : ""}${c.pares.some(([n, v]) => n === "hdnIdSerie" && v === "-1") ? ":externo" : ""}`);
    checar("pede todos os tipos e so depois escolhe o Externo", JSON.stringify(acoes) === JSON.stringify(["GET documento_escolher_tipo", "POST documento_escolher_tipo:T", "POST documento_escolher_tipo:externo", "POST upload", "POST documento_receber"]), acoes);
  }
  {
    const ctx = montar("sei5", { semExterno: true });
    const e = await lanca(() => receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Anexo Teste.pdf"), { aplicar: true }));
    checar("sem Externo mesmo com todos os tipos: sem permissao, sem subir nada", e?.codigo === "SEI_ACAO_INDISPONIVEL" && ctx.uploads.length === 0, e);
  }

  secao("documento externo: tipo perguntado, padrao e cancelado");
  {
    const ctx = montar("sei41");
    let perguntou: string[] = [];
    const r = await receberDocumentoExterno(ctx.sei, ctx.arvore, { ...pdf("Captura de Tela.pdf"), escolherTipo: (s) => { perguntou = s.map((x) => x.nome); return s.find((x) => x.nome === "Ata")!.valor; } }, { aplicar: true });
    checar("SEI SP (sem Anexo): pergunta com a lista de tipos e envia com o escolhido", perguntou.includes("Ata") && r.aplicado && campo(ctx.chamadas[ctx.chamadas.length - 1], "selSerie") === "67", perguntou.length);
    checar("a pergunta vem ANTES do upload", ctx.chamadas.findIndex((c) => c.acao === "upload") > 1);
  }
  {
    const ctx = montar("sei41");
    const r = await receberDocumentoExterno(ctx.sei, ctx.arvore, { ...pdf("Captura de Tela.pdf"), escolherTipo: () => null }, { aplicar: true });
    checar("cancelar na pergunta: nada sobe e nada e gravado", r.cancelado === true && !r.aplicado && ctx.uploads.length === 0 && ctx.chamadas.every((c) => c.acao !== "documento_receber" || c.metodo === "GET"), r);
  }
  {
    const ctx = montar("sei41");
    const e = await receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Captura de Tela.pdf"), { aplicar: true });
    checar("sem tipo deduzivel e sem como perguntar: cancelado, sem escolher o primeiro da lista", e.cancelado === true && ctx.uploads.length === 0);
  }
  {
    const ctx = montar("sei41");
    const r = await receberDocumentoExterno(ctx.sei, ctx.arvore, { ...pdf("Captura de Tela.pdf"), opcoes: { tipoPadrao: "Atestado" } }, { aplicar: true });
    checar("tipo padrao configurado (newdocname)", r.aplicado && campo(ctx.chamadas[ctx.chamadas.length - 1], "selSerie") === "74");
  }

  secao("documento externo: valores padronizados (newdoc*)");
  {
    const ctx = montar("sei5");
    await receberDocumentoExterno(ctx.sei, ctx.arvore, { ...pdf("Anexo Laudo.pdf"), opcoes: { hipoteseLegal: "12", nivelAcesso: "1" } }, { aplicar: true });
    const post = ctx.chamadas[ctx.chamadas.length - 1];
    checar("restrito com hipotese legal configurada", campo(post, "rdoNivelAcesso") === "1" && campo(post, "hdnIdHipoteseLegal") === "12" && campo(post, "selHipoteseLegal") === "12" && campo(post, "hdnStaNivelAcessoLocal") === "1", post.pares.filter(([n]) => /Nivel|Hipotese/.test(n)));
  }
  {
    const ctx = montar("sei5");
    await receberDocumentoExterno(ctx.sei, ctx.arvore, { ...pdf("Anexo Laudo.pdf"), opcoes: { hipoteseLegal: "12", nivelAcesso: "1", nivelPublico: true } }, { aplicar: true });
    checar("newdocnivel marcado força público", campo(ctx.chamadas[ctx.chamadas.length - 1], "rdoNivelAcesso") === "0");
  }
  {
    const ctx = montar("sei5");
    await receberDocumentoExterno(ctx.sei, ctx.arvore, { ...pdf("Anexo Laudo.pdf"), opcoes: { digitalizado: true, tipoConferencia: "2" } }, { aplicar: true });
    const post = ctx.chamadas[ctx.chamadas.length - 1];
    checar("digitalizado com tipo de conferencia", campo(post, "rdoFormato") === "D" && campo(post, "selTipoConferencia") === "2" && campo(post, "hdnIdTipoConferencia") === "2");
  }

  secao("documento externo: previa e falhas");
  {
    const ctx = montar("sei5");
    const r = await receberDocumentoExterno(ctx.sei, ctx.arvore, { ...pdf("Ofício 5.pdf"), dataDoArquivo: new Date(2026, 0, 2) }, { aplicar: false });
    checar("previa abre as telas e nao sobe nem grava", !r.aplicado && ctx.uploads.length === 0 && ctx.chamadas.every((c) => c.acao !== "documento_receber"), ctx.chamadas.map((c) => c.acao));
    checar("previa diz tipo e nome, data e nivel", r.mudancas.some((m) => m.depois === "Ofício 5") && r.mudancas.some((m) => m.depois === "02/01/2026") && r.mudancas.some((m) => m.depois === "Público"), r.mudancas);
  }
  {
    const ctx = montar("sei3", { upload: "Extensão não permitida" });
    const e = await lanca(() => receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Relatório.pdf"), { aplicar: true }));
    checar("upload recusado pelo SEI vira erro com a mensagem, sem gravar", e?.codigo === "SEI_RESPOSTA_INESPERADA" && /recusou/.test(e.message ?? "") && ctx.chamadas.every((c) => c.acao !== "documento_receber" || c.metodo === "GET"), e);
  }
  {
    const ctx = montar("sei3", { final: "https://sei.exemplo.gov.br/sei/login.php?sigla_orgao_sistema=X" });
    const e = await lanca(() => receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Relatório.pdf"), { aplicar: true }));
    checar("sessao caida no POST final vira SEI_SESSAO_EXPIRADA", e?.codigo === "SEI_SESSAO_EXPIRADA", e);
  }
  {
    const ctx = montar("sei3", { final: "controlador.php?acao=documento_receber&acao_origem=documento_receber&id_procedimento=3" });
    const e = await lanca(() => receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Relatório.pdf"), { aplicar: true }));
    checar("sem a prova da URL final, nao diz que enviou nem que falhou: incerto", e?.codigo === "SEI_RESULTADO_INCERTO" && /confira a árvore/.test(e.message ?? ""), e);
    checar("incerto descarta o cache da arvore", ctx.invalidados.includes(ctx.arvore.idProcedimento), ctx.invalidados);
  }
  {
    const ctx = montar("sei5", { falhaFinal: true });
    const e = await lanca(() => receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Relatório.pdf"), { aplicar: true }));
    checar("rede cai depois do POST final: incerto e cache descartado", e?.codigo === "SEI_RESULTADO_INCERTO" && ctx.invalidados.includes(ctx.arvore.idProcedimento), [e?.codigo, ctx.invalidados]);
  }
  {
    const login = `<!DOCTYPE html><html><head><style>a{color:#fff}b{x:#fff}c{x:#fff}</style></head><body><form action="login.php"><input name="txtUsuario"><input name="pwdSenha"></form></body></html>`;
    const ctx = montar("sei5", { upload: login });
    const e = await lanca(() => receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Relatório.pdf"), { aplicar: true }));
    checar("pagina de login como resposta do upload: sessao expirada, sem POST de cadastro", e?.codigo === "SEI_SESSAO_EXPIRADA" && ctx.chamadas.every((c) => c.acao !== "documento_receber" || c.metodo === "GET"), e);
  }
  for (const [rot, upload] of [
    ["pagina de erro HTML com muitos #", "<html><body><h1>Erro</h1><div style='c:#fff'>#a#b#c#d#e</div></body></html>"],
    ["id fora do formato", "abc#Relatorio.pdf#x#14#09/12/2026 10:00:00"],
    ["id com marcacao", "<b>x</b>abcdef#Relatorio.pdf#x#14#09/12/2026 10:00:00"],
    ["tamanho nao numerico", "20261209_abc123.pdf#Relatorio.pdf#x#NaN#09/12/2026 10:00:00"],
  ] as const) {
    const ctx = montar("sei5", { upload });
    const e = await lanca(() => receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Relatório.pdf"), { aplicar: true }));
    checar(`resposta do upload recusada (${rot}), sem POST de cadastro`, e?.codigo === "SEI_RESPOSTA_INESPERADA" && ctx.chamadas.every((c) => c.acao !== "documento_receber" || c.metodo === "GET"), e);
  }
  {
    // Resposta real do SEI 5.0 (medida ao vivo): id hexadecimal, tipo MIME e um # no fim.
    const ctx = montar("sei5", { upload: "fda0a2fb997bf3f5003939211ca55a8c#Relatorio.pdf#application/pdf#14#09/12/2026 16:30:50#" });
    const r = await receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Relatório.pdf"), { aplicar: true });
    const anexos = campo(ctx.chamadas[ctx.chamadas.length - 1], "hdnAnexos") ?? "";
    checar("resposta real do SEI 5 (id hexadecimal, # final) e aceita", r.aplicado && anexos.startsWith("fda0a2fb997bf3f5003939211ca55a8c±Relatorio.pdf±09/12/2026 16:30:50±14±"), anexos);
  }
  {
    const ctx = montar("sei5");
    await receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Anexo a±b¥c 日本.pdf"), { aplicar: true });
    checar("± e ¥ e fora de Latin-1 saem do nome do upload", ctx.uploads[0]?.nome === "Anexo a_b_c __.pdf", ctx.uploads[0]?.nome);
  }
  {
    const ctx = montar("sei5");
    await receberDocumentoExterno(ctx.sei, ctx.arvore, { ...pdf("Anexo Laudo.pdf"), opcoes: { hipoteseLegal: "12", nivelAcesso: "1", nivelPublico: true } }, { aplicar: true });
    const post = ctx.chamadas[ctx.chamadas.length - 1];
    checar("nivel publico nao leva hipotese legal", campo(post, "rdoNivelAcesso") === "0" && (campo(post, "hdnIdHipoteseLegal") ?? "") === "" && (campo(post, "selHipoteseLegal") ?? "") === "", post.pares.filter(([n]) => /Hipotese/.test(n)));
  }
  {
    const ctx = montar("sei3");
    const e = await lanca(() => receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Relatório.docx"), { aplicar: true }));
    checar("extensao recusada antes de qualquer upload", e?.codigo === "ARGUMENTO_INVALIDO" && ctx.uploads.length === 0);
  }
  {
    const ctx = montar("sei3", { receber: (h) => h.replace(/new infraUpload\([^)]*\)/g, "") });
    const e = await lanca(() => receberDocumentoExterno(ctx.sei, ctx.arvore, pdf("Relatório.pdf"), { aplicar: true }));
    checar("tela sem endereco de upload: versao nao suportada", e?.codigo === "SEI_VERSAO_NAO_SUPORTADA", e);
  }
  {
    const ctx = montar("sei3");
    const arvoreSemAcao = { ...ctx.arvore, acoesProcesso: [], links: [] };
    const e = await lanca(() => receberDocumentoExterno(ctx.sei, arvoreSemAcao, pdf("Relatório.pdf"), { aplicar: true }));
    checar("processo sem a acao Incluir Documento: indisponivel, sem requisicao", e?.codigo === "SEI_ACAO_INDISPONIVEL" && ctx.chamadas.length === 0, e);
  }
  {
    const ctx = montar("sei5");
    const e = await lanca(() => receberDocumentoExterno(ctx.sei, { ...ctx.arvore, nivel: "sigiloso" }, pdf("Relatório.pdf"), { aplicar: true }));
    checar("processo sigiloso nunca", e?.codigo === "SEI_SIGILOSO" && ctx.chamadas.length === 0, e);
  }

  secao("documento externo: abrir o processo pelo link da linha do Controle");
  {
    const arvoreHtml = htmlDe("sei5/arvore_processo.html");
    const reqs: string[] = [];
    const fetch = (async (u: string) => {
      reqs.push(u);
      if (/acao=procedimento_trabalhar/.test(u)) return resp(u, `<html><body><iframe id="ifrArvore" src="controlador.php?acao=procedimento_visualizar&amp;acao_origem=procedimento_trabalhar&amp;id_procedimento=2&amp;infra_hash=${"0".repeat(64)}"></iframe></body></html>`);
      return resp(u, arvoreHtml);
    }) as unknown as typeof globalThis.fetch;
    const sei = new Sei(RAIZ, null, { fetch });
    const link = `controlador.php?acao=procedimento_trabalhar&id_procedimento=2&infra_sistema=100000100&infra_hash=${"0".repeat(64)}`;
    const arv = await abrirArvoreDoLink(sei, link);
    checar("duas requisicoes: a pagina do processo e a arvore do ifrArvore", reqs.length === 2 && /procedimento_trabalhar/.test(reqs[0]) && /procedimento_visualizar/.test(reqs[1]), reqs);
    checar("a arvore lida traz o processo e o link de incluir documento", arv.idProcedimento === "2" && arv.links.some((l) => /acao=documento_escolher_tipo/.test(l)), arv.idProcedimento);
    const sem = await lanca(() => abrirArvoreDoLink(sei, "controlador.php?acao=procedimento_trabalhar&id_procedimento=2"));
    checar("link sem assinatura e recusado antes de sair (derrubaria a sessao)", sem?.codigo === "ARGUMENTO_INVALIDO" && reqs.length === 2, sem);
    const outra = await lanca(() => abrirArvoreDoLink(sei, `controlador.php?acao=documento_excluir&infra_hash=${"0".repeat(64)}`));
    checar("link de outra acao e recusado", outra?.codigo === "ARGUMENTO_INVALIDO", outra);
  }
}
