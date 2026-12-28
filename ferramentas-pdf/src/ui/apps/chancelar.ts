/**
 * Chancelar PDF: inserir códigos em texto (como o número de um contrato) e/ou imagens de
 * carimbo/chancela diretamente sobre as páginas do documento, 100% no
 * navegador.
 *
 * Fluxo:
 * 1. O usuário abre um PDF do computador ou traz do processo aberto no SEI.
 * 2. Adiciona um ou mais textos/imagens (ou aplica um modelo favorito local),
 *    arrasta e redimensiona diretamente sobre a página visualizada e escolhe
 *    em quais páginas aplicar.
 * 3. Ao clicar em "Aplicar chancela", o processamento roda no worker de PDF
 *    (`executar({ operacao: "chancelar" })`), sem enviar nada a servidores.
 */

import type { PDFDocumentProxy, PDFDocumentLoadingTask } from "pdfjs-dist";

import {
  detectarFormatoImagem,
  hexParaRgb,
  paginasDoEscopo,
  posicaoDoAtalho,
  rgbParaHex,
  type AtalhoPosicao,
  type ElementoChancela,
  type ElementoImagem,
  type ElementoTexto,
  type EscopoPaginas,
} from "@/lib/ferramentas/chancelar";
import { executar, OperacaoCancelada, type Execucao } from "@/lib/ferramentas/clienteWorker";
import {
  bytesParaDataUrl,
  dataUrlParaBytes,
  listarModelos,
  removerModelo,
  salvarModelo,
  type ModeloChancela,
} from "@/lib/ferramentas/modelosChancela";
import type { SaidaWorker } from "@/lib/ferramentas/protocoloWorker";
import { baixarPdf } from "@/lib/ferramentas/baixar";
import { confirmarChancelaAssinado } from "@/ui/chancelar/confirmar";
import {
  criarPaginaChancela,
  type DimensaoPaginaChancela,
  type PaginaChancela,
} from "@/ui/chancelar/paginaChancelar";
import { criarPainelResultado } from "@/ui/componentes/painelResultado";
import { criarProgresso } from "@/ui/componentes/progresso";
import { criarRegiaoAnuncio, criarZonaDeArquivos } from "@/ui/componentes/zonaDeArquivos";
import { ponte } from "@/ui/contexto";
import { el, icone, repor } from "@/ui/dom";
import { enviarAoProcesso } from "@/ui/enviarAoProcesso";
import { mensagemDaPonte } from "@/ui/mensagens";
import type { FerramentaMontada } from "@/ui/moldura";

const ESCALAS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3];
const AJUSTE_MAXIMO = 2.5;
const CORES_ATALHO = [
  { hex: "#000000", rotulo: "Preto" },
  { hex: "#0b5f91", rotulo: "Azul institucional" },
  { hex: "#b3261e", rotulo: "Vermelho" },
  { hex: "#4a5568", rotulo: "Cinza escuro" },
];

const ATALHOS_POSICAO: Array<{ id: AtalhoPosicao; rotulo: string }> = [
  { id: "superiorEsquerdo", rotulo: "Sup. esq." },
  { id: "superiorCentro", rotulo: "Sup. centro" },
  { id: "superiorDireito", rotulo: "Sup. dir." },
  { id: "inferiorEsquerdo", rotulo: "Inf. esq." },
  { id: "inferiorCentro", rotulo: "Inf. centro" },
  { id: "inferiorDireito", rotulo: "Inf. dir." },
];

interface ArquivoAberto {
  nome: string;
  bytes: Uint8Array;
  senha?: string;
  temAssinatura: boolean;
}

export function montar(): FerramentaMontada {
  let arquivo: ArquivoAberto | null = null;
  let arquivoPendenteSenha: { nome: string; bytes: Uint8Array } | null = null;
  let tarefaPdfJs: PDFDocumentLoadingTask | null = null;
  let docPdfJs: PDFDocumentProxy | null = null;
  let dimensoes: DimensaoPaginaChancela[] = [];
  let paginas: PaginaChancela[] = [];
  let observador: IntersectionObserver | null = null;
  let escala = 1;
  let ajustarNaLargura = true;

  let elementos: ElementoChancela[] = [];
  let selecionadoId: string | null = null;
  const urlsImagens = new Map<string, string>();
  let modelos: ModeloChancela[] = listarModelos();
  let avisoModelo: string | null = null;

  let processando = false;
  let progressoAtual = { feito: 0, total: 0 };
  let execucaoAtual: Execucao | null = null;
  let saidaPronta: SaidaWorker | null = null;
  let erroAtual: string | null = null;
  let enviando = false;
  let mensagemEnvio: string | null = null;
  let tinhaResultado = false;
  let destruirChamado = false;

  const anuncio = criarRegiaoAnuncio();
  const areaPaginas = el("div", { class: "fpdf-chancelar__paginas" });
  const painel = el("div", { class: "fpdf-chancelar__painel" });
  const barra = el("div", { class: "fpdf-tarjar__barra", hidden: true });
  const caixaSenha = el("div", { class: "fpdf-chancelar__senha", hidden: true });
  const erro = el("p", { class: "fpdf-erro", role: "alert", hidden: true });

  const inputImagem = el("input", {
    type: "file",
    accept: "image/png,image/jpeg,.png,.jpg,.jpeg",
    hidden: true,
    onchange: () => {
      const f = (inputImagem as HTMLInputElement).files?.[0];
      (inputImagem as HTMLInputElement).value = "";
      if (f) void adicionarArquivoImagem(f);
    },
  });

  const progresso = criarProgresso(() => {
    execucaoAtual?.cancelar();
    anuncio.anunciar("Cancelando...");
  });

  const areaTrabalho = el(
    "div",
    { class: "fpdf-chancelar", hidden: true },
    areaPaginas,
    painel,
  );

  const zona = criarZonaDeArquivos({
    titulo: "Solte o PDF aqui",
    apoio: "ou escolha o arquivo do seu computador",
    rotuloBotao: "Escolher PDF",
    ajuda:
      "Um documento por vez. O arquivo é editado apenas nesta máquina: nada é enviado para servidor nenhum.",
    multiplo: false,
    aoEscolher: (arquivos) => {
      if (arquivos[0]) void abrirArquivo(arquivos[0]);
    },
    aoTrazerDoSei: () => trazerDoProcesso(),
  });

  const resultado = criarPainelResultado({
    aoBaixar: () => {
      if (saidaPronta) baixarPdf(saidaPronta.bytes, saidaPronta.nome);
    },
    aoEnviarAoSei: () => enviarAoSei(),
    aoRecomecar: () => reiniciar(),
  });

  const raiz = el(
    "section",
    { class: "fpdf-ferramenta" },
    el(
      "header",
      { class: "fpdf-ferramenta__cabecalho" },
      el("h2", {}, "Carimbar e Anotar PDF"),
      el(
        "p",
        { class: "fpdf-ferramenta__descricao" },
        "Insira códigos, textos (como o número de um contrato) ou imagens de carimbo e chancela nas páginas do documento.",
      ),
    ),
    anuncio.raiz,
    inputImagem,
    zona.raiz,
    caixaSenha,
    barra,
    progresso.raiz,
    erro,
    resultado.raiz,
    areaTrabalho,
  );

  // ---- abertura do PDF ----

  async function trazerDoProcesso() {
    try {
      const docs = await ponte().listarDocumentos();
      const disponiveis = docs.filter((d) => d.baixavel || d.conversivelPdf);
      if (disponiveis.length === 0) {
        erroAtual =
          "Nenhum anexo PDF nem documento nativo assinado foi encontrado neste processo.";
        sincronizar();
        return;
      }
      const { escolherDocumentosDoProcesso } = await import(
        "@/ui/componentes/escolherDocumentos"
      );
      const escolhidos = await escolherDocumentosDoProcesso(
        disponiveis.map((d) => ({
          id: d.id,
          nome: d.nome,
          numero: d.numero,
          etiqueta: d.nativo ? "SEI assinado · gera PDF" : "Anexo PDF",
        })),
        {
          unico: true,
          descricao:
            "Estão listados os anexos PDF e os documentos nativos do SEI já assinados. Para documentos nativos, uma cópia em PDF é gerada automaticamente pelo próprio SEI.",
        },
      );
      if (!escolhidos.length) return;
      const selecionado = disponiveis.find((d) => d.id === escolhidos[0].id);
      if (selecionado?.nativo) {
        anuncio.anunciar("Gerando cópia em PDF do documento assinado no SEI...");
      }
      const trazido = await ponte().obterPdf(escolhidos[0].id);
      await abrirBytes(trazido.nome, trazido.bytes);
    } catch (e) {
      erroAtual = mensagemDaPonte(e);
      sincronizar();
    }
  }

  async function abrirArquivo(file: File) {
    await abrirBytes(file.name, new Uint8Array(await file.arrayBuffer()));
  }

  async function abrirBytes(nome: string, bytes: Uint8Array, senha?: string) {
    limparDocumento();
    erroAtual = null;
    saidaPronta = null;
    mensagemEnvio = null;
    processando = true;
    progressoAtual = { feito: 0, total: 1 };
    sincronizar();

    try {
      const { analisarPdf } = await import("@/lib/ferramentas/analisarPdf");
      const { diagnostico } = await analisarPdf(bytes, { nome, senha });

      const { carregarPdfJs, opcoesDocumento } = await import("@/lib/ferramentas/pdfjs");
      const pdfjs = await carregarPdfJs();
      tarefaPdfJs = pdfjs.getDocument(opcoesDocumento(new Uint8Array(bytes), senha));
      docPdfJs = await tarefaPdfJs.promise;

      const novasDimensoes: DimensaoPaginaChancela[] = [];
      for (let n = 1; n <= docPdfJs.numPages; n += 1) {
        const pag = await docPdfJs.getPage(n);
        const vp = pag.getViewport({ scale: 1 });
        novasDimensoes.push({ larguraExibida: vp.width, alturaExibida: vp.height });
        pag.cleanup();
      }

      if (destruirChamado) {
        fecharPdfJs();
        return;
      }

      arquivo = {
        nome,
        bytes,
        senha,
        temAssinatura: diagnostico.temAssinatura,
      };
      arquivoPendenteSenha = null;
      dimensoes = novasDimensoes;
      processando = false;
      montarPaginas();
      anuncio.anunciar(
        `Documento aberto com ${dimensoes.length} ${dimensoes.length === 1 ? "página" : "páginas"}.`,
      );
      sincronizar();
    } catch (e) {
      processando = false;
      const { ErroFerramenta, mensagemDeErro } = await import("@/lib/ferramentas/erros");
      if (
        e instanceof ErroFerramenta &&
        (e.codigo === "PDF_PROTEGIDO" || e.codigo === "SENHA_INCORRETA")
      ) {
        arquivoPendenteSenha = { nome, bytes };
        erroAtual = mensagemDeErro(e.codigo, { nome });
        sincronizar();
        return;
      }
      erroAtual =
        e instanceof ErroFerramenta
          ? mensagemDeErro(e.codigo, { nome })
          : mensagemDeErro("FALHA_INESPERADA", { nome });
      sincronizar();
    }
  }

  function fecharPdfJs() {
    docPdfJs = null;
    if (tarefaPdfJs) {
      void tarefaPdfJs.destroy();
      tarefaPdfJs = null;
    }
  }

  function limparDocumento() {
    desmontarPaginas();
    fecharPdfJs();
    for (const url of urlsImagens.values()) URL.revokeObjectURL(url);
    urlsImagens.clear();
    arquivo = null;
    dimensoes = [];
    elementos = [];
    selecionadoId = null;
    saidaPronta = null;
    mensagemEnvio = null;
    avisoModelo = null;
  }

  function reiniciar() {
    execucaoAtual?.cancelar();
    execucaoAtual = null;
    arquivoPendenteSenha = null;
    erroAtual = null;
    processando = false;
    limparDocumento();
    sincronizar();
  }

  // ---- renderização e zoom das páginas ----

  function escalaParaCaber(larguraDaPagina: number): number {
    const area = areaPaginas.clientWidth;
    if (!area || !larguraDaPagina) return 1;
    const util = area - 28;
    const bruta = util / larguraDaPagina;
    return Math.max(0.5, Math.min(AJUSTE_MAXIMO, Math.round(bruta * 20) / 20));
  }

  function montarPaginas() {
    desmontarPaginas();
    if (dimensoes.length === 0) return;

    if (ajustarNaLargura && dimensoes[0]) {
      escala = escalaParaCaber(dimensoes[0].larguraExibida);
    }

    observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          const n = Number((entrada.target as HTMLElement).dataset.pagina);
          const pag = paginas.find((p) => p.numero === n);
          if (!pag) continue;
          if (entrada.isIntersecting) pag.renderizar();
          else pag.liberar();
        }
      },
      { root: areaPaginas, rootMargin: "200px" },
    );

    paginas = dimensoes.map((dim, i) =>
      criarPaginaChancela({
        numero: i + 1,
        dimensao: dim,
        escala,
        renderizar: (numero, canvas, esc) => renderizarPagina(numero, canvas, esc),
        urlDaImagem: (id) => urlsImagens.get(id) ?? null,
        aoSelecionar: (id) => {
          selecionadoId = id;
          sincronizar();
        },
        aoMover: (id, xFrac, yFrac) => {
          atualizarElemento(id, (elAtual) => ({ ...elAtual, xFrac, yFrac }));
        },
        aoRedimensionarImagem: (id, larguraPt, alturaPt) => {
          atualizarElemento(id, (elAtual) =>
            elAtual.tipo === "imagem" ? { ...elAtual, larguraPt, alturaPt } : elAtual,
          );
        },
        aoRedimensionarTexto: (id, tamanhoFonte) => {
          atualizarElemento(id, (elAtual) =>
            elAtual.tipo === "texto" ? { ...elAtual, tamanhoFonte } : elAtual,
          );
        },
        aoRemover: (id) => removerElemento(id),
        aoFalhar: () => {
          erroAtual = `Não foi possível desenhar a página ${i + 1}.`;
          sincronizar();
        },
      }),
    );

    repor(areaPaginas, ...paginas.map((p) => p.raiz));
    ajustarAlturaDaArea();
    for (const p of paginas) observador.observe(p.raiz);
  }

  function desmontarPaginas() {
    observador?.disconnect();
    observador = null;
    for (const p of paginas) p.destruir();
    paginas = [];
  }

  function renderizarPagina(numero: number, canvas: HTMLCanvasElement, esc: number) {
    let cancelar = () => {};
    const promessa = (async () => {
      if (!docPdfJs) return;
      const pag = await docPdfJs.getPage(numero);
      const viewport = pag.getViewport({ scale: esc });
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const render = pag.render({ canvas, canvasContext: ctx, viewport });
      cancelar = () => render.cancel();
      await render.promise;
      pag.cleanup();
    })();
    return { promessa, cancelar: () => cancelar() };
  }

  function mudarZoom(passo: number) {
    ajustarNaLargura = false;
    const atual = ESCALAS.reduce((melhor, e) =>
      Math.abs(e - escala) < Math.abs(melhor - escala) ? e : melhor,
    );
    const i = ESCALAS.indexOf(atual);
    const novo = ESCALAS[Math.min(ESCALAS.length - 1, Math.max(0, i + passo))];
    if (novo === escala) return;
    escala = novo;
    for (const p of paginas) p.definirEscala(escala);
    sincronizar();
  }

  function ajustarLargura() {
    ajustarNaLargura = true;
    if (!dimensoes[0]) return;
    escala = escalaParaCaber(dimensoes[0].larguraExibida);
    for (const p of paginas) p.definirEscala(escala);
    sincronizar();
  }

  function ajustarAlturaDaArea() {
    const topo = areaPaginas.getBoundingClientRect().top;
    const disponivel = window.innerHeight - topo - 24;
    const altura = Math.max(360, Math.round(disponivel));
    areaPaginas.style.height = `${altura}px`;
    painel.style.maxHeight = `${altura}px`;
  }

  const aoRedimensionarJanela = () => {
    if (paginas.length === 0) return;
    ajustarAlturaDaArea();
    if (ajustarNaLargura && dimensoes[0]) {
      const nova = escalaParaCaber(dimensoes[0].larguraExibida);
      if (nova !== escala) {
        escala = nova;
        for (const p of paginas) p.definirEscala(escala);
        sincronizar();
      }
    }
  };
  window.addEventListener("resize", aoRedimensionarJanela);

  // ---- manipulação de elementos ----

  function elementoSelecionado(): ElementoChancela | null {
    return elementos.find((e) => e.id === selecionadoId) ?? null;
  }

  function adicionarTexto(inicial?: Partial<ElementoTexto>) {
    const id = crypto.randomUUID();
    const novo: ElementoTexto = {
      id,
      tipo: "texto",
      texto: inicial?.texto ?? "Nº ",
      tamanhoFonte: inicial?.tamanhoFonte ?? 11,
      negrito: inicial?.negrito ?? false,
      cor: inicial?.cor ?? { r: 0, g: 0, b: 0 },
      fundoBranco: inicial?.fundoBranco ?? false,
      opacidade: inicial?.opacidade ?? 1,
      rotacao: inicial?.rotacao ?? 0,
      xFrac: inicial?.xFrac ?? 0.04,
      yFrac: inicial?.yFrac ?? 0.03,
      escopo: inicial?.escopo ?? { tipo: "primeira" },
    };
    elementos = [...elementos, novo];
    selecionadoId = id;
    saidaPronta = null;
    erroAtual = null;
    sincronizar();
    // Foca o campo de texto para digitar imediatamente o número.
    const campoTexto = painel.querySelector<HTMLTextAreaElement>("#chancela-texto-valor");
    if (campoTexto) {
      campoTexto.focus();
      campoTexto.setSelectionRange(campoTexto.value.length, campoTexto.value.length);
    }
  }

  async function adicionarArquivoImagem(file: File) {
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const formato = detectarFormatoImagem(bytes);
      if (!formato) {
        erroAtual = "Escolha uma imagem no formato PNG ou JPG.";
        sincronizar();
        return;
      }
      const { largura, altura } = await medirImagem(bytes, formato);
      const larguraPadrao = Math.min(140, Math.round((dimensoes[0]?.larguraExibida ?? 595) * 0.25));
      const alturaProporcional = Math.max(12, Math.round((larguraPadrao * altura) / Math.max(1, largura)));
      inserirElementoImagem({
        nomeImagem: file.name,
        bytesImagem: bytes,
        formato,
        larguraPt: larguraPadrao,
        alturaPt: alturaProporcional,
      });
    } catch {
      erroAtual = "Não foi possível ler a imagem selecionada.";
      sincronizar();
    }
  }

  function inserirElementoImagem(dados: {
    nomeImagem: string;
    bytesImagem: Uint8Array;
    formato: "png" | "jpg";
    larguraPt: number;
    alturaPt: number;
    opacidade?: number;
    rotacao?: number;
    xFrac?: number;
    yFrac?: number;
    escopo?: EscopoPaginas;
  }) {
    const id = crypto.randomUUID();
    const copia = new Uint8Array(dados.bytesImagem);
    const mime = dados.formato === "jpg" ? "image/jpeg" : "image/png";
    const url = URL.createObjectURL(new Blob([copia], { type: mime }));
    urlsImagens.set(id, url);

    const novo: ElementoImagem = {
      id,
      tipo: "imagem",
      nomeImagem: dados.nomeImagem,
      bytesImagem: copia,
      larguraPt: dados.larguraPt,
      alturaPt: dados.alturaPt,
      opacidade: dados.opacidade ?? 1,
      rotacao: dados.rotacao ?? 0,
      xFrac: dados.xFrac ?? 0.04,
      yFrac: dados.yFrac ?? 0.03,
      escopo: dados.escopo ?? { tipo: "primeira" },
    };
    elementos = [...elementos, novo];
    selecionadoId = id;
    saidaPronta = null;
    erroAtual = null;
    sincronizar();
  }

  function medirImagem(
    bytes: Uint8Array,
    formato: "png" | "jpg",
  ): Promise<{ largura: number; altura: number }> {
    return new Promise((resolver, rejeitar) => {
      const mime = formato === "jpg" ? "image/jpeg" : "image/png";
      const copia = new Uint8Array(bytes);
      const url = URL.createObjectURL(new Blob([copia], { type: mime }));
      const img = new Image();
      img.onload = () => {
        const res = { largura: img.naturalWidth || 120, altura: img.naturalHeight || 60 };
        URL.revokeObjectURL(url);
        resolver(res);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        rejeitar(new Error("imagem inválida"));
      };
      img.src = url;
    });
  }

  function atualizarElemento(
    id: string,
    fn: (atual: ElementoChancela) => ElementoChancela,
    reconstruirPainel = true,
  ) {
    elementos = elementos.map((e) => (e.id === id ? fn(e) : e));
    saidaPronta = null;
    erroAtual = null;
    if (reconstruirPainel) {
      sincronizar();
    } else {
      sincronizarOverlays();
      montarBarra();
    }
  }

  function duplicarElemento(id: string) {
    const orig = elementos.find((e) => e.id === id);
    if (!orig) return;
    const novoId = crypto.randomUUID();
    const dx = Math.min(0.95, orig.xFrac + 0.03);
    const dy = Math.min(0.95, orig.yFrac + 0.03);
    if (orig.tipo === "texto") {
      elementos = [...elementos, { ...orig, id: novoId, xFrac: dx, yFrac: dy }];
    } else {
      const formato = detectarFormatoImagem(orig.bytesImagem) ?? "png";
      const copia = new Uint8Array(orig.bytesImagem);
      const url = URL.createObjectURL(
        new Blob([copia], { type: formato === "jpg" ? "image/jpeg" : "image/png" }),
      );
      urlsImagens.set(novoId, url);
      elementos = [
        ...elementos,
        { ...orig, id: novoId, bytesImagem: copia, xFrac: dx, yFrac: dy },
      ];
    }
    selecionadoId = novoId;
    saidaPronta = null;
    sincronizar();
  }

  function removerElemento(id: string) {
    const url = urlsImagens.get(id);
    if (url) {
      URL.revokeObjectURL(url);
      urlsImagens.delete(id);
    }
    elementos = elementos.filter((e) => e.id !== id);
    if (selecionadoId === id) {
      selecionadoId = elementos[elementos.length - 1]?.id ?? null;
    }
    saidaPronta = null;
    sincronizar();
  }

  function aplicarAtalhoPosicao(id: string, atalho: AtalhoPosicao) {
    const item = elementos.find((e) => e.id === id);
    if (!item || !dimensoes[0]) return;
    const pagRef = dimensoes[0];
    let larguraEl = 140;
    let alturaEl = 20;
    if (item.tipo === "imagem") {
      larguraEl = item.larguraPt;
      alturaEl = item.alturaPt;
    } else {
      const linhas = item.texto.split("\n");
      const maiorLinha = Math.max(1, ...linhas.map((l) => l.length));
      larguraEl = Math.min(pagRef.larguraExibida * 0.8, maiorLinha * item.tamanhoFonte * 0.56);
      alturaEl = linhas.length * item.tamanhoFonte * 1.25;
    }
    const { xFrac, yFrac } = posicaoDoAtalho(
      atalho,
      pagRef.larguraExibida,
      pagRef.alturaExibida,
      larguraEl,
      alturaEl,
    );
    atualizarElemento(id, (atual) => ({ ...atual, xFrac, yFrac }));
  }

  // ---- modelos favoritos locais ----

  function salvarComoModelo(item: ElementoChancela, nomeBruto: string) {
    const nome = nomeBruto.trim();
    if (!nome) {
      avisoModelo = "Informe um nome para salvar o modelo.";
      sincronizar();
      return;
    }
    let modelo: ModeloChancela;
    if (item.tipo === "texto") {
      modelo = {
        id: crypto.randomUUID(),
        nome,
        tipo: "texto",
        texto: item.texto,
        tamanhoFonte: item.tamanhoFonte,
        negrito: item.negrito,
        corHex: rgbParaHex(item.cor),
        fundoBranco: item.fundoBranco,
        opacidade: item.opacidade,
        rotacao: item.rotacao,
        xFrac: item.xFrac,
        yFrac: item.yFrac,
        escopo: item.escopo,
      };
    } else {
      const formato = detectarFormatoImagem(item.bytesImagem) ?? "png";
      modelo = {
        id: crypto.randomUUID(),
        nome,
        tipo: "imagem",
        nomeImagem: item.nomeImagem,
        dataUrl: bytesParaDataUrl(item.bytesImagem, formato),
        larguraPt: item.larguraPt,
        alturaPt: item.alturaPt,
        opacidade: item.opacidade,
        rotacao: item.rotacao,
        xFrac: item.xFrac,
        yFrac: item.yFrac,
        escopo: item.escopo,
      };
    }

    const res = salvarModelo(modelo);
    if (res.ok) {
      modelos = res.modelos;
      avisoModelo = `Modelo "${nome}" salvo neste navegador.`;
    } else if (res.motivo === "imagem_grande") {
      avisoModelo = "Imagem grande demais para salvar como modelo (máximo 512 KB).";
    } else if (res.motivo === "sem_espaco") {
      avisoModelo = "Sem espaço disponível no navegador para salvar mais modelos.";
    } else {
      avisoModelo = "Armazenamento local indisponível neste navegador.";
    }
    sincronizar();
  }

  function usarModelo(modelo: ModeloChancela) {
    avisoModelo = null;
    if (modelo.tipo === "texto") {
      adicionarTexto({
        texto: modelo.texto,
        tamanhoFonte: modelo.tamanhoFonte,
        negrito: modelo.negrito,
        cor: hexParaRgb(modelo.corHex),
        fundoBranco: modelo.fundoBranco,
        opacidade: modelo.opacidade,
        rotacao: modelo.rotacao,
        xFrac: modelo.xFrac,
        yFrac: modelo.yFrac,
        escopo: modelo.escopo,
      });
    } else {
      const bytes = dataUrlParaBytes(modelo.dataUrl);
      if (!bytes) {
        avisoModelo = "Não foi possível ler a imagem deste modelo.";
        sincronizar();
        return;
      }
      const formato = detectarFormatoImagem(bytes) ?? "png";
      inserirElementoImagem({
        nomeImagem: modelo.nomeImagem,
        bytesImagem: bytes,
        formato,
        larguraPt: modelo.larguraPt,
        alturaPt: modelo.alturaPt,
        opacidade: modelo.opacidade,
        rotacao: modelo.rotacao,
        xFrac: modelo.xFrac,
        yFrac: modelo.yFrac,
        escopo: modelo.escopo,
      });
    }
  }

  function excluirModelo(id: string) {
    modelos = removerModelo(id);
    avisoModelo = null;
    sincronizar();
  }

  // ---- aplicar e enviar ao SEI ----

  function validarElementos(): string | null {
    if (!arquivo) return "Escolha um PDF antes de aplicar.";
    if (elementos.length === 0) return "Adicione ao menos um texto ou imagem ao documento.";
    for (const item of elementos) {
      if (item.tipo === "texto" && !item.texto.trim()) {
        return "Preencha o texto da chancela antes de gerar o documento.";
      }
      if (item.escopo.tipo === "especificas") {
        try {
          paginasDoEscopo(item.escopo, dimensoes.length);
        } catch {
          return `Intervalo de páginas inválido ("${item.escopo.texto}"). Use formato como 1, 3-5 (entre 1 e ${dimensoes.length}).`;
        }
      }
    }
    return null;
  }

  async function aplicar() {
    const impedimento = validarElementos();
    if (impedimento) {
      erroAtual = impedimento;
      sincronizar();
      return;
    }
    if (!arquivo) return;

    if (arquivo.temAssinatura) {
      const confirmou = await confirmarChancelaAssinado(elementos.length);
      if (!confirmou) return;
    }

    erroAtual = null;
    saidaPronta = null;
    mensagemEnvio = null;
    processando = true;
    progressoAtual = { feito: 0, total: dimensoes.length };
    sincronizar();

    try {
      // Passa cópia dos bytes: `executar` transfere o buffer para o worker.
      const elementosCopia: ElementoChancela[] = elementos.map((item) =>
        item.tipo === "imagem"
          ? { ...item, bytesImagem: new Uint8Array(item.bytesImagem) }
          : { ...item },
      );

      execucaoAtual = executar({
        operacao: "chancelar",
        entradas: [
          {
            nome: arquivo.nome,
            bytes: new Uint8Array(arquivo.bytes),
            senha: arquivo.senha,
          },
        ],
        opcoes: {
          elementos: elementosCopia,
          confirmarPerdaDeAssinatura: arquivo.temAssinatura,
        },
        aoProgredir: (feito, total) => {
          progressoAtual = { feito, total };
          progresso.sincronizar({ processando: true, feito, total });
        },
      });

      const saidas = await execucaoAtual.resultado;
      execucaoAtual = null;
      processando = false;
      saidaPronta = saidas[0] ?? null;
      anuncio.anunciar("Documento pronto para baixar ou enviar ao processo.");
      sincronizar();
    } catch (e) {
      execucaoAtual = null;
      processando = false;
      if (e instanceof OperacaoCancelada) {
        anuncio.anunciar("Operação cancelada.");
        sincronizar();
        return;
      }
      const { ErroFerramenta, mensagemDeErro } = await import("@/lib/ferramentas/erros");
      erroAtual =
        e instanceof ErroFerramenta
          ? mensagemDeErro(e.codigo, { nome: arquivo.nome })
          : mensagemDeErro("FALHA_INESPERADA", { nome: arquivo.nome });
      sincronizar();
    }
  }

  async function enviarAoSei() {
    if (!saidaPronta || enviando) return;
    enviando = true;
    mensagemEnvio = null;
    erroAtual = null;
    sincronizar();
    try {
      const enviado = await enviarAoProcesso(saidaPronta);
      mensagemEnvio = `Incluído no processo (documento nº ${enviado.id}).`;
    } catch (e) {
      erroAtual = mensagemDaPonte(e);
    } finally {
      enviando = false;
      sincronizar();
    }
  }

  // ---- sincronização de tela ----

  function elementosDaPagina(numPagina: number): ElementoChancela[] {
    const total = dimensoes.length;
    return elementos.filter((item) => {
      try {
        return paginasDoEscopo(item.escopo, total).includes(numPagina);
      } catch {
        return numPagina === 1;
      }
    });
  }

  function sincronizarOverlays() {
    for (const p of paginas) {
      p.sincronizarElementos(elementosDaPagina(p.numero), selecionadoId);
    }
  }

  function sincronizar() {
    const temDoc = Boolean(arquivo && dimensoes.length > 0);

    zona.sincronizar({
      desabilitado: processando,
      podeTrazerDoSei: ponte().disponivel(),
      recolhida: temDoc,
    });

    montarCaixaSenha();
    areaTrabalho.hidden = !temDoc;
    progresso.sincronizar({ processando, ...progressoAtual });

    if (temDoc) sincronizarOverlays();
    montarBarra();
    montarPainel();

    erro.hidden = !erroAtual;
    if (erroAtual) repor(erro, icone("fas fa-exclamation-triangle"), " ", erroAtual);

    const temResultado = Boolean(saidaPronta);
    if (temResultado !== tinhaResultado) {
      tinhaResultado = temResultado;
      if (paginas.length > 0) requestAnimationFrame(() => ajustarAlturaDaArea());
    }

    resultado.sincronizar({
      saidas: saidaPronta ? [saidaPronta] : null,
      bytes: saidaPronta?.bytes.byteLength ?? 0,
      podeEnviarAoSei: ponte().disponivel(),
      enviando,
      mensagemEnvio,
    });
  }

  function montarCaixaSenha() {
    caixaSenha.hidden = !arquivoPendenteSenha;
    if (!arquivoPendenteSenha) return;
    const pendente = arquivoPendenteSenha;
    const campo = el("input", {
      type: "password",
      class: "fpdf-campo",
      placeholder: "Senha do PDF",
      "aria-label": "Senha do PDF",
    }) as HTMLInputElement;

    const abrirComSenha = () => {
      if (!campo.value) return;
      void abrirBytes(pendente.nome, pendente.bytes, campo.value);
    };

    repor(
      caixaSenha,
      el("span", {}, `Senha para "${pendente.nome}":`),
      campo,
      el(
        "button",
        { type: "button", class: "fpdf-botao fpdf-botao--primario", onclick: abrirComSenha },
        "Abrir PDF",
      ),
    );
  }

  function montarBarra() {
    const temDoc = Boolean(arquivo && dimensoes.length > 0);
    barra.hidden = !temDoc;
    if (!temDoc) return;

    repor(
      barra,
      el(
        "div",
        { class: "fpdf-tarjar__grupo" },
        el(
          "button",
          {
            type: "button",
            class: "fpdf-botao fpdf-botao--secundario",
            disabled: processando,
            onclick: () => adicionarTexto(),
          },
          icone("fas fa-font"),
          " + Texto",
        ),
        el(
          "button",
          {
            type: "button",
            class: "fpdf-botao fpdf-botao--secundario",
            disabled: processando,
            onclick: () => (inputImagem as HTMLInputElement).click(),
          },
          icone("fas fa-image"),
          " + Imagem",
        ),
      ),
      el(
        "div",
        { class: "fpdf-tarjar__grupo" },
        botaoIcone("fas fa-search-minus", "Reduzir", () => mudarZoom(-1), processando || escala <= ESCALAS[0]),
        el("span", { class: "fpdf-tarjar__zoom" }, `${Math.round(escala * 100)}%`),
        botaoIcone("fas fa-search-plus", "Ampliar", () => mudarZoom(1), processando || escala >= ESCALAS[ESCALAS.length - 1]),
        botaoIcone(
          "fas fa-arrows-alt-h",
          "Ajustar à largura",
          () => ajustarLargura(),
          processando || paginas.length === 0,
          ajustarNaLargura,
        ),
      ),
      el("span", { class: "fpdf-tarjar__espaco", estilo: { flex: "1" } }),
      el(
        "button",
        {
          type: "button",
          class: "fpdf-botao fpdf-botao--primario",
          disabled: processando || elementos.length === 0,
          onclick: () => void aplicar(),
        },
        icone("fas fa-stamp"),
        elementos.length <= 1
          ? " Aplicar no PDF"
          : ` Aplicar ${elementos.length} inserções`,
      ),
    );
  }

  function botaoIcone(
    classeIcone: string,
    titulo: string,
    aoClicar: () => void,
    desabilitado = false,
    ativo = false,
  ) {
    return el(
      "button",
      {
        type: "button",
        class: ativo
          ? "fpdf-botao fpdf-botao--secundario fpdf-botao--ativo"
          : "fpdf-botao fpdf-botao--secundario",
        title: titulo,
        "aria-label": titulo,
        "aria-pressed": ativo ? "true" : undefined,
        disabled: desabilitado,
        onclick: aoClicar,
      },
      icone(classeIcone),
    );
  }

  function montarPainel() {
    if (!arquivo) return;
    const blocos: Node[] = [];

    if (arquivo.temAssinatura) {
      blocos.push(
        el(
          "p",
          { class: "fpdf-chancelar__aviso" },
          icone("fas fa-exclamation-triangle"),
          " Este PDF tem assinatura digital embutida. Gerar a cópia chancelada invalida essa assinatura; o original continua intacto.",
        ),
      );
    }

    // 1. Lista de elementos no documento
    blocos.push(montarSecaoElementos());

    // 2. Propriedades do elemento selecionado
    const sel = elementoSelecionado();
    if (sel) blocos.push(montarSecaoPropriedades(sel));

    // 3. Modelos favoritos salvos no navegador
    blocos.push(montarSecaoModelos());

    repor(painel, ...blocos);
  }

  function montarSecaoElementos(): HTMLElement {
    const lista =
      elementos.length === 0
        ? el(
            "p",
            { class: "fpdf-chancelar__vazio" },
            "Clique em + Texto ou + Imagem na barra acima (ou escolha um modelo abaixo) e arraste sobre a folha.",
          )
        : el(
            "ul",
            { class: "fpdf-chancelar__lista" },
            ...elementos.map((item) => {
              const ativo = item.id === selecionadoId;
              const rotulo =
                item.tipo === "texto"
                  ? item.texto.trim().split("\n")[0] || "(texto vazio)"
                  : item.nomeImagem;
              return el(
                "li",
                {
                  class: ativo
                    ? "fpdf-chancelar__item fpdf-chancelar__item--ativo"
                    : "fpdf-chancelar__item",
                },
                el(
                  "button",
                  {
                    type: "button",
                    class: "fpdf-chancelar__item-texto",
                    onclick: () => {
                      selecionadoId = item.id;
                      sincronizar();
                    },
                  },
                  icone(item.tipo === "texto" ? "fas fa-font" : "fas fa-image"),
                  " ",
                  rotulo,
                ),
                el(
                  "span",
                  { class: "fpdf-chancelar__item-acoes" },
                  el(
                    "button",
                    {
                      type: "button",
                      class: "fpdf-chancelar__icone-btn",
                      title: "Duplicar",
                      "aria-label": "Duplicar elemento",
                      disabled: processando,
                      onclick: () => duplicarElemento(item.id),
                    },
                    icone("fas fa-clone"),
                  ),
                  el(
                    "button",
                    {
                      type: "button",
                      class: "fpdf-chancelar__icone-btn",
                      title: "Remover",
                      "aria-label": "Remover elemento",
                      disabled: processando,
                      onclick: () => removerElemento(item.id),
                    },
                    icone("fas fa-trash"),
                  ),
                ),
              );
            }),
          );

    return el(
      "section",
      { class: "fpdf-chancelar__secao" },
      el("h3", { class: "fpdf-chancelar__cabecalho-secao" }, `Elementos (${elementos.length})`),
      lista,
    );
  }

  function montarSecaoPropriedades(item: ElementoChancela): HTMLElement {
    const campos: Node[] = [];

    if (item.tipo === "texto") {
      const textarea = el("textarea", {
        id: "chancela-texto-valor",
        class: "fpdf-campo",
        rows: "2",
        placeholder: "Ex.: Contrato nº 12/2026",
        value: item.texto,
        disabled: processando,
        oninput: (ev: Event) => {
          const valor = (ev.target as HTMLTextAreaElement).value;
          atualizarElemento(
            item.id,
            (a) => (a.tipo === "texto" ? { ...a, texto: valor } : a),
            false,
          );
          const ativo = painel.querySelector(".fpdf-chancelar__item--ativo .fpdf-chancelar__item-texto");
          if (ativo) {
            repor(ativo, icone("fas fa-font"), " ", valor.trim().split("\n")[0] || "(texto vazio)");
          }
        },
      });
      (textarea as HTMLTextAreaElement).value = item.texto;

      const fonteInput = el("input", {
        type: "number",
        id: "chancela-fonte",
        class: "fpdf-campo",
        min: "6",
        max: "72",
        value: String(item.tamanhoFonte),
        disabled: processando,
        oninput: (ev: Event) => {
          const v = Number((ev.target as HTMLInputElement).value);
          if (v >= 6 && v <= 72) {
            atualizarElemento(
              item.id,
              (a) => (a.tipo === "texto" ? { ...a, tamanhoFonte: v } : a),
              false,
            );
          }
        },
      });

      const negritoCheck = el("input", {
        type: "checkbox",
        id: "chancela-negrito",
        checked: item.negrito,
        disabled: processando,
        onchange: (ev: Event) => {
          const checked = (ev.target as HTMLInputElement).checked;
          atualizarElemento(item.id, (a) => (a.tipo === "texto" ? { ...a, negrito: checked } : a));
        },
      });

      const fundoCheck = el("input", {
        type: "checkbox",
        id: "chancela-fundo",
        checked: Boolean(item.fundoBranco),
        disabled: processando,
        onchange: (ev: Event) => {
          const checked = (ev.target as HTMLInputElement).checked;
          atualizarElemento(item.id, (a) =>
            a.tipo === "texto" ? { ...a, fundoBranco: checked } : a,
          );
        },
      });

      const corAtualHex = rgbParaHex(item.cor);
      const corPicker = el("input", {
        type: "color",
        class: "fpdf-chancelar__cor-input",
        value: corAtualHex,
        "aria-label": "Escolher cor do texto",
        disabled: processando,
        oninput: (ev: Event) => {
          const hex = (ev.target as HTMLInputElement).value;
          atualizarElemento(
            item.id,
            (a) => (a.tipo === "texto" ? { ...a, cor: hexParaRgb(hex) } : a),
            false,
          );
        },
      });

      campos.push(
        el(
          "div",
          { class: "fpdf-chancelar__campo" },
          el("label", { for: "chancela-texto-valor" }, "Texto da chancela"),
          textarea,
        ),
        el(
          "div",
          { class: "fpdf-chancelar__linha" },
          el(
            "div",
            { class: "fpdf-chancelar__campo" },
            el("label", { for: "chancela-fonte" }, "Tamanho (pt)"),
            fonteInput,
          ),
          el(
            "div",
            { class: "fpdf-chancelar__campo" },
            el("span", {}, "Cor"),
            el(
              "div",
              { class: "fpdf-chancelar__cores" },
              ...CORES_ATALHO.map((c) =>
                el("button", {
                  type: "button",
                  class: "fpdf-chancelar__cor-atalho",
                  title: c.rotulo,
                  "aria-label": c.rotulo,
                  disabled: processando,
                  estilo: { backgroundColor: c.hex },
                  onclick: () =>
                    atualizarElemento(item.id, (a) =>
                      a.tipo === "texto" ? { ...a, cor: hexParaRgb(c.hex) } : a,
                    ),
                }),
              ),
              corPicker,
            ),
          ),
        ),
        el(
          "div",
          { class: "fpdf-opcoes__caixa" },
          negritoCheck,
          el("label", { for: "chancela-negrito" }, "Negrito"),
        ),
        el(
          "div",
          { class: "fpdf-opcoes__caixa" },
          fundoCheck,
          el("label", { for: "chancela-fundo" }, "Fundo branco atrás do texto"),
        ),
      );
    } else {
      const razao = item.alturaPt / Math.max(1, item.larguraPt);
      const larguraMax = Math.round(dimensoes[0]?.larguraExibida ?? 595);
      const rotuloLargura = el("span", {}, `${Math.round(item.larguraPt)} pt`);
      const larguraRange = el("input", {
        type: "range",
        id: "chancela-largura",
        min: "20",
        max: String(larguraMax),
        value: String(Math.round(item.larguraPt)),
        disabled: processando,
        oninput: (ev: Event) => {
          const w = Number((ev.target as HTMLInputElement).value);
          const h = Math.max(8, Math.round(w * razao));
          rotuloLargura.textContent = `${w} pt`;
          atualizarElemento(
            item.id,
            (a) => (a.tipo === "imagem" ? { ...a, larguraPt: w, alturaPt: h } : a),
            false,
          );
        },
      });
      campos.push(
        el(
          "div",
          { class: "fpdf-chancelar__campo" },
          el(
            "div",
            { class: "fpdf-chancelar__linha" },
            el("label", { for: "chancela-largura" }, "Largura da imagem"),
            rotuloLargura,
          ),
          larguraRange,
        ),
      );
    }

    // Opacidade e rotação (comuns a texto e imagem)
    const rotuloOpacidade = el("span", {}, `${Math.round(item.opacidade * 100)}%`);
    const opacidadeRange = el("input", {
      type: "range",
      id: "chancela-opacidade",
      min: "10",
      max: "100",
      value: String(Math.round(item.opacidade * 100)),
      disabled: processando,
      oninput: (ev: Event) => {
        const pct = Number((ev.target as HTMLInputElement).value);
        rotuloOpacidade.textContent = `${pct}%`;
        atualizarElemento(item.id, (a) => ({ ...a, opacidade: pct / 100 }), false);
      },
    });

    const rotacaoInput = el("input", {
      type: "number",
      id: "chancela-rotacao",
      class: "fpdf-campo",
      min: "-180",
      max: "180",
      value: String(Math.round(item.rotacao)),
      disabled: processando,
      oninput: (ev: Event) => {
        const g = Number((ev.target as HTMLInputElement).value);
        if (Number.isFinite(g) && g >= -180 && g <= 180) {
          atualizarElemento(item.id, (a) => ({ ...a, rotacao: g }), false);
        }
      },
    });

    campos.push(
      el(
        "div",
        { class: "fpdf-chancelar__campo" },
        el(
          "div",
          { class: "fpdf-chancelar__linha" },
          el("label", { for: "chancela-opacidade" }, "Opacidade"),
          rotuloOpacidade,
        ),
        opacidadeRange,
      ),
      el(
        "div",
        { class: "fpdf-chancelar__campo" },
        el("label", { for: "chancela-rotacao" }, "Rotação (graus)"),
        el(
          "div",
          { class: "fpdf-chancelar__linha" },
          rotacaoInput,
          ...[0, -45, 90].map((ang) =>
            el(
              "button",
              {
                type: "button",
                class: "fpdf-chancelar__btn-pos",
                disabled: processando,
                onclick: () => atualizarElemento(item.id, (a) => ({ ...a, rotacao: ang })),
              },
              `${ang}°`,
            ),
          ),
        ),
      ),
    );

    // Atalhos de posição
    campos.push(
      el(
        "div",
        { class: "fpdf-chancelar__campo" },
        el("span", {}, "Posição rápida (ou arraste na folha)"),
        el(
          "div",
          { class: "fpdf-chancelar__grade-pos" },
          ...ATALHOS_POSICAO.map((p) =>
            el(
              "button",
              {
                type: "button",
                class: "fpdf-chancelar__btn-pos",
                disabled: processando,
                onclick: () => aplicarAtalhoPosicao(item.id, p.id),
              },
              p.rotulo,
            ),
          ),
        ),
      ),
    );

    // Escopo de páginas
    const seletorEscopo = el(
      "select",
      {
        id: "chancela-escopo",
        class: "fpdf-campo",
        disabled: processando,
        onchange: (ev: Event) => {
          const tipo = (ev.target as HTMLSelectElement).value as EscopoPaginas["tipo"];
          const novoEscopo: EscopoPaginas =
            tipo === "especificas" ? { tipo: "especificas", texto: "1" } : { tipo };
          atualizarElemento(item.id, (a) => ({ ...a, escopo: novoEscopo }));
        },
      },
      el("option", { value: "primeira", selected: item.escopo.tipo === "primeira" }, "Primeira página"),
      el("option", { value: "todas", selected: item.escopo.tipo === "todas" }, "Todas as páginas"),
      el("option", { value: "ultima", selected: item.escopo.tipo === "ultima" }, "Última página"),
      el(
        "option",
        { value: "especificas", selected: item.escopo.tipo === "especificas" },
        "Páginas específicas",
      ),
    );

    campos.push(
      el(
        "div",
        { class: "fpdf-chancelar__campo" },
        el("label", { for: "chancela-escopo" }, "Aplicar em"),
        seletorEscopo,
      ),
    );

    if (item.escopo.tipo === "especificas") {
      const textoPaginas = el("input", {
        type: "text",
        id: "chancela-paginas-texto",
        class: "fpdf-campo",
        placeholder: `Ex.: 1, 3-${Math.max(3, dimensoes.length)}`,
        value: item.escopo.texto,
        disabled: processando,
        oninput: (ev: Event) => {
          const texto = (ev.target as HTMLInputElement).value;
          atualizarElemento(
            item.id,
            (a) => ({ ...a, escopo: { tipo: "especificas", texto } }),
            false,
          );
        },
      });
      campos.push(
        el(
          "div",
          { class: "fpdf-chancelar__campo" },
          el("label", { for: "chancela-paginas-texto" }, "Quais páginas"),
          textoPaginas,
        ),
      );
    }

    // Salvar como modelo favorito
    const sugestaoNome =
      item.tipo === "texto"
        ? item.texto.trim().split("\n")[0]?.slice(0, 28) || "Modelo de texto"
        : item.nomeImagem.replace(/\.[^.]+$/, "").slice(0, 28);
    const nomeModelo = el("input", {
      type: "text",
      class: "fpdf-campo",
      placeholder: "Nome do modelo (ex.: Número do contrato)",
      value: sugestaoNome,
      disabled: processando,
    }) as HTMLInputElement;

    campos.push(
      el(
        "div",
        { class: "fpdf-chancelar__salvar-modelo" },
        nomeModelo,
        el(
          "button",
          {
            type: "button",
            class: "fpdf-botao fpdf-botao--secundario",
            disabled: processando,
            onclick: () => salvarComoModelo(item, nomeModelo.value),
          },
          icone("fas fa-bookmark"),
          " Salvar modelo",
        ),
      ),
    );

    return el(
      "section",
      { class: "fpdf-chancelar__secao" },
      el("h3", { class: "fpdf-chancelar__cabecalho-secao" }, "Propriedades"),
      ...campos,
    );
  }

  function montarSecaoModelos(): HTMLElement {
    const itens =
      modelos.length === 0
        ? el(
            "p",
            { class: "fpdf-chancelar__vazio" },
            "Nenhum modelo salvo ainda. Configure um texto ou imagem acima e clique em Salvar modelo.",
          )
        : el(
            "ul",
            { class: "fpdf-chancelar__modelos" },
            ...modelos.map((m) =>
              el(
                "li",
                { class: "fpdf-chancelar__modelo" },
                el(
                  "button",
                  {
                    type: "button",
                    class: "fpdf-chancelar__item-texto",
                    disabled: processando,
                    title: "Inserir este modelo no PDF",
                    onclick: () => usarModelo(m),
                  },
                  icone(m.tipo === "texto" ? "fas fa-font" : "fas fa-image"),
                  " ",
                  m.nome,
                ),
                el(
                  "button",
                  {
                    type: "button",
                    class: "fpdf-chancelar__icone-btn",
                    title: "Remover modelo salvo",
                    "aria-label": `Remover modelo ${m.nome}`,
                    onclick: () => excluirModelo(m.id),
                  },
                  icone("fas fa-trash"),
                ),
              ),
            ),
          );

    return el(
      "section",
      { class: "fpdf-chancelar__secao" },
      el("h3", { class: "fpdf-chancelar__cabecalho-secao" }, "Modelos salvos"),
      avisoModelo ? el("p", { class: "fpdf-chancelar__nota" }, avisoModelo) : null,
      itens,
      el(
        "p",
        { class: "fpdf-chancelar__nota" },
        "Modelos ficam guardados apenas neste navegador. Nenhum PDF é salvo.",
      ),
    );
  }

  sincronizar();

  return {
    raiz,
    destruir() {
      destruirChamado = true;
      window.removeEventListener("resize", aoRedimensionarJanela);
      execucaoAtual?.cancelar();
      execucaoAtual = null;
      limparDocumento();
    },
  };
}
