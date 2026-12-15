/**
 * Verificação da ferramenta Chancelar PDF (motor puro + despacho + modelos locais).
 *
 * Roda em Node sem DOM. Cobre texto multilinha/WinAnsi, imagem PNG e JPG,
 * escopos de páginas, páginas rotacionadas (0/90/180/270) com CropBox deslocado,
 * proteção de assinatura digital e persistência local de modelos.
 */

import { PDFDocument, PDFName, StandardFonts, degrees, rgb } from "@cantoo/pdf-lib";

import {
  chancelarPdf,
  converterParaEspacoPdf,
  detectarFormatoImagem,
  hexParaRgb,
  paginasDoEscopo,
  posicaoDoAtalho,
  rgbParaHex,
  type ElementoChancela,
} from "@/lib/ferramentas/chancelar";
import { despacharOperacao } from "@/lib/ferramentas/despacho";
import { ErroFerramenta } from "@/lib/ferramentas/erros";
import {
  CHAVE_MODELOS,
  LIMITE_IMAGEM_MODELO_BYTES,
  bytesParaDataUrl,
  dataUrlParaBytes,
  limparModelos,
  listarModelos,
  removerModelo,
  salvarModelo,
  type ArmazenamentoLocal,
  type ModeloTexto,
} from "@/lib/ferramentas/modelosChancela";
import type { ArquivoEntrada } from "@/types/ferramentas";

let passou = 0;
let falhou = 0;

function checar(descricao: string, condicao: boolean, detalhe = "") {
  if (condicao) {
    passou += 1;
    console.log(`  ok    ${descricao}`);
  } else {
    falhou += 1;
    console.log(` FALHA  ${descricao}${detalhe ? ` -> ${detalhe}` : ""}`);
  }
}

async function esperaErro(descricao: string, codigo: string, fn: () => Promise<unknown>) {
  try {
    await fn();
    checar(descricao, false, "nao lancou erro");
  } catch (e) {
    const c = e instanceof ErroFerramenta ? e.codigo : `(${String(e)})`;
    checar(descricao, c === codigo, `veio ${c}`);
  }
}

async function pdfDeTeste(paginas: number, rotacao = 0): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const fonte = await doc.embedFont(StandardFonts.Helvetica);
  for (let i = 0; i < paginas; i += 1) {
    const p = doc.addPage([595, 842]);
    if (rotacao) p.setRotation(degrees(rotacao));
    p.drawText(`pagina ${i + 1}`, { x: 40, y: 780, size: 12, font: fonte, color: rgb(0, 0, 0) });
  }
  return doc.save();
}

async function pdfAssinadoDeTeste(): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.addPage([595, 842]);
  // Marca estrutural que `diagnosticar()` identifica como assinatura digital (/SigFlags bit 1).
  const acro = doc.context.obj({ SigFlags: 3, Fields: [] });
  doc.catalog.set(PDFName.of("AcroForm"), doc.context.register(acro));
  return doc.save();
}

function entrada(nome: string, bytes: Uint8Array): ArquivoEntrada {
  return { id: nome, nome, tamanho: bytes.length, bytes };
}

/** JPEG 1x1 válido. */
function jpegDeTeste(): Uint8Array {
  const base64 =
    "/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0a" +
    "HBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAA" +
    "AAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==";
  return Uint8Array.from(Buffer.from(base64, "base64"));
}

/** PNG 1x1 RGBA transparente válido. */
function pngDeTeste(): Uint8Array {
  const base64 =
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
  return Uint8Array.from(Buffer.from(base64, "base64"));
}

function memoriaLocal(falharNoSet = false): ArmazenamentoLocal & { dados: Map<string, string> } {
  const dados = new Map<string, string>();
  return {
    dados,
    getItem: (k) => dados.get(k) ?? null,
    setItem: (k, v) => {
      if (falharNoSet) throw new Error("QuotaExceededError");
      dados.set(k, v);
    },
    removeItem: (k) => {
      dados.delete(k);
    },
  };
}

async function main() {
  console.log("\n== chancelar: utilitarios de cor, formato e escopo ==");
  checar("hexParaRgb #0b5f91 -> rgbParaHex", rgbParaHex(hexParaRgb("#0b5f91")) === "#0b5f91");
  checar("hexParaRgb curto #f00", rgbParaHex(hexParaRgb("#f00")) === "#ff0000");
  checar("hexParaRgb invalido cai em preto", rgbParaHex(hexParaRgb("xyz")) === "#000000");
  checar("detectarFormatoImagem JPG e PNG", detectarFormatoImagem(jpegDeTeste()) === "jpg" && detectarFormatoImagem(pngDeTeste()) === "png");
  checar("detectarFormatoImagem recusa lixo", detectarFormatoImagem(new Uint8Array([1, 2, 3, 4])) === null);

  checar("escopo primeira", JSON.stringify(paginasDoEscopo({ tipo: "primeira" }, 5)) === "[1]");
  checar("escopo ultima", JSON.stringify(paginasDoEscopo({ tipo: "ultima" }, 5)) === "[5]");
  checar("escopo todas", JSON.stringify(paginasDoEscopo({ tipo: "todas" }, 3)) === "[1,2,3]");
  checar(
    "escopo especificas remove duplicadas e ordena",
    JSON.stringify(paginasDoEscopo({ tipo: "especificas", texto: "4, 1-2, 2" }, 5)) === "[1,2,4]",
  );

  const posSupEsq = posicaoDoAtalho("superiorEsquerdo", 595, 842, 120, 14, 24);
  const posInfDir = posicaoDoAtalho("inferiorDireito", 595, 842, 120, 14, 24);
  checar(
    "atalhos de posicao respeitam margens",
    posSupEsq.xFrac < 0.1 && posSupEsq.yFrac < 0.1 && posInfDir.xFrac > 0.7 && posInfDir.yFrac > 0.9,
  );

  console.log("\n== chancelar: conversao de coordenadas com rotacao e CropBox ==");
  {
    const view: readonly [number, number, number, number] = [10, 20, 605, 862];
    const p0 = converterParaEspacoPdf(view, 0, 0, 0, 0, 0, 0);
    checar(
      "giro 0: topo-esquerdo cai em (view[0], view[3]) com angulo 0",
      Math.abs(p0.x - 10) < 0.01 && Math.abs(p0.y - 862) < 0.01 && Math.abs(p0.anguloPdf) < 0.01,
      JSON.stringify(p0),
    );
    const p0Rot = converterParaEspacoPdf(view, 0, 0.5, 0.5, 0, 0, 45);
    checar(
      "giro 0 com rotacao horaria +45: angulo PDF e -45",
      Math.abs(p0Rot.anguloPdf - -45) < 0.01,
      String(p0Rot.anguloPdf),
    );
    const p90 = converterParaEspacoPdf(view, 90, 0, 0, 0, 0, 0);
    checar(
      "giro 90: angulo PDF acompanha rotacao da pagina (+90)",
      Math.abs(p90.anguloPdf - 90) < 0.01,
      String(p90.anguloPdf),
    );
    const p180 = converterParaEspacoPdf(view, 180, 0, 0, 0, 0, 0);
    checar(
      "giro 180: angulo PDF e 180",
      Math.abs(Math.abs(p180.anguloPdf) - 180) < 0.01,
      String(p180.anguloPdf),
    );
    const p270 = converterParaEspacoPdf(view, 270, 0, 0, 0, 0, 0);
    checar(
      "giro 270: angulo PDF e -90",
      Math.abs(p270.anguloPdf - -90) < 0.01,
      String(p270.anguloPdf),
    );
  }

  console.log("\n== chancelar: texto (SAIC, multilinha, WinAnsi, fundo branco) e imagens (PNG/JPG) ==");
  const pdf4 = await pdfDeTeste(4);
  const textoSaic: ElementoChancela = {
    id: "t1",
    tipo: "texto",
    texto: "Embrapa/SAIC:21000.26/0090-7\nAssessoria Jurídica − nº 123",
    tamanhoFonte: 11,
    negrito: true,
    cor: hexParaRgb("#000000"),
    fundoBranco: true,
    opacidade: 0.9,
    rotacao: 0,
    xFrac: 0.04,
    yFrac: 0.03,
    escopo: { tipo: "primeira" },
  };
  const seloPng: ElementoChancela = {
    id: "i1",
    tipo: "imagem",
    nomeImagem: "chancela.png",
    bytesImagem: pngDeTeste(),
    larguraPt: 90,
    alturaPt: 40,
    opacidade: 0.85,
    rotacao: -15,
    xFrac: 0.75,
    yFrac: 0.05,
    escopo: { tipo: "todas" },
  };
  const seloJpg: ElementoChancela = {
    id: "i2",
    tipo: "imagem",
    nomeImagem: "carimbo.jpg",
    bytesImagem: jpegDeTeste(),
    larguraPt: 60,
    alturaPt: 60,
    opacidade: 1,
    rotacao: 0,
    xFrac: 0.8,
    yFrac: 0.85,
    escopo: { tipo: "especificas", texto: "2, 4" },
  };

  let ultimoProgresso = [0, 0];
  const res = await chancelarPdf(entrada("Acordo_Confidencialidade.pdf", pdf4), {
    elementos: [textoSaic, seloPng, seloJpg],
    aoProgredir: (f, t) => {
      ultimoProgresso = [f, t];
    },
  });
  const docOut = await PDFDocument.load(res.bytes);
  checar("mantem o numero de paginas", docOut.getPageCount() === 4);
  checar("nome de saida recebe sufixo -chancelado.pdf", res.nomeArquivo === "Acordo_Confidencialidade-chancelado.pdf", res.nomeArquivo);
  checar("progresso chega ao final", ultimoProgresso[0] === 4 && ultimoProgresso[1] === 4, JSON.stringify(ultimoProgresso));
  checar("pdf cresceu com os conteudos inseridos", res.bytes.byteLength > pdf4.byteLength);

  // Documento com pagina rotacionada 90 graus
  const pdf90 = await pdfDeTeste(1, 90);
  const res90 = await chancelarPdf(entrada("paisagem.pdf", pdf90), {
    elementos: [textoSaic, { ...seloPng, escopo: { tipo: "primeira" } }],
  });
  const doc90 = await PDFDocument.load(res90.bytes);
  checar("pagina rotacionada 90 graus preserva /Rotate e abre sem erro", doc90.getPage(0).getRotation().angle === 90);

  console.log("\n== chancelar: validacoes e protecao de assinatura ==");
  await esperaErro("imagem invalida lanca TIPO_NAO_SUPORTADO", "TIPO_NAO_SUPORTADO", () =>
    chancelarPdf(entrada("a.pdf", pdf4), {
      elementos: [{ ...seloPng, bytesImagem: new Uint8Array([0, 1, 2, 3, 4]) }],
    }),
  );

  const pdfAssinado = await pdfAssinadoDeTeste();
  await esperaErro("PDF assinado sem confirmacao lanca PDF_ASSINADO", "PDF_ASSINADO", () =>
    chancelarPdf(entrada("assinado.pdf", pdfAssinado), {
      elementos: [textoSaic],
    }),
  );
  const resAssinado = await chancelarPdf(entrada("assinado.pdf", pdfAssinado), {
    elementos: [textoSaic],
    confirmarPerdaDeAssinatura: true,
  });
  checar("PDF assinado com confirmacao gera copia chancelada", (await PDFDocument.load(resAssinado.bytes)).getPageCount() === 1);

  console.log("\n== chancelar: despacho pelo contrato do worker ==");
  const saidasWorker = await despacharOperacao(
    "chancelar",
    [{ nome: "instrumento.pdf", bytes: pdf4 }],
    { elementos: [textoSaic] },
  );
  checar(
    "despacharOperacao('chancelar') devolve 1 PDF valido",
    saidasWorker.length === 1 &&
      saidasWorker[0].nome === "instrumento-chancelado.pdf" &&
      (await PDFDocument.load(saidasWorker[0].bytes)).getPageCount() === 4,
  );

  console.log("\n== chancelar: modelos favoritos locais (modelosChancela) ==");
  const arm = memoriaLocal();
  const modeloSaic: ModeloTexto = {
    id: "m1",
    nome: "SAIC Embrapa",
    tipo: "texto",
    texto: "Embrapa/SAIC:",
    tamanhoFonte: 11,
    negrito: false,
    corHex: "#000000",
    fundoBranco: false,
    opacidade: 1,
    rotacao: 0,
    xFrac: 0.04,
    yFrac: 0.03,
    escopo: { tipo: "primeira" },
  };
  const rSalvar = salvarModelo(modeloSaic, arm);
  checar("salva modelo de texto e le de volta", rSalvar.ok && listarModelos(arm).length === 1 && listarModelos(arm)[0].nome === "SAIC Embrapa");

  const dataUrlPng = bytesParaDataUrl(pngDeTeste(), "png");
  const bytesVolta = dataUrlParaBytes(dataUrlPng);
  checar("bytesParaDataUrl -> dataUrlParaBytes preserva bytes", bytesVolta !== null && bytesVolta.length === pngDeTeste().length);

  const rImg = salvarModelo(
    {
      id: "m2",
      nome: "Carimbo",
      tipo: "imagem",
      nomeImagem: "carimbo.png",
      dataUrl: dataUrlPng,
      larguraPt: 100,
      alturaPt: 40,
      opacidade: 1,
      rotacao: 0,
      xFrac: 0.1,
      yFrac: 0.1,
      escopo: { tipo: "todas" },
    },
    arm,
  );
  checar("salva modelo de imagem PNG", rImg.ok && listarModelos(arm).length === 2);

  const gigante = new Uint8Array(LIMITE_IMAGEM_MODELO_BYTES + 10);
  gigante.set([0x89, 0x50, 0x4e, 0x47]);
  const rGrande = salvarModelo(
    {
      id: "m3",
      nome: "Grande",
      tipo: "imagem",
      nomeImagem: "grande.png",
      dataUrl: bytesParaDataUrl(gigante, "png"),
      larguraPt: 100,
      alturaPt: 100,
      opacidade: 1,
      rotacao: 0,
      xFrac: 0,
      yFrac: 0,
      escopo: { tipo: "primeira" },
    },
    arm,
  );
  checar("recusa imagem acima de 512 KB como modelo", !rGrande.ok && rGrande.motivo === "imagem_grande");

  removerModelo("m1", arm);
  checar("removerModelo tira apenas o pedido", listarModelos(arm).length === 1 && listarModelos(arm)[0].id === "m2");

  limparModelos(arm);
  checar("limparModelos esvazia a chave", listarModelos(arm).length === 0 && !arm.dados.has(CHAVE_MODELOS));

  arm.dados.set(CHAVE_MODELOS, "{json quebrado");
  checar("JSON corrompido devolve lista vazia sem lancar", listarModelos(arm).length === 0);

  const armCheio = memoriaLocal(true);
  const rCheio = salvarModelo(modeloSaic, armCheio);
  checar("QuotaExceededError vira sem_espaco", !rCheio.ok && rCheio.motivo === "sem_espaco");

  console.log(`\n${passou} ok, ${falhou} falha(s)\n`);
  process.exit(falhou === 0 ? 0 : 1);
}

void main();
