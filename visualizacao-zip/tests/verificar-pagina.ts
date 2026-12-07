/**
 * Content script sobre as fixtures reais: linkedom, `fetch` e `chrome.storage` falsos e relógio falso para as esperas.
 *
 * Fixtures (tests/fixtures): HTML salvo do Chrome de teste em 07/12/2026, sem o Módulo SEI Pro (bloqueado por CDP),
 * sem `<script>` e sem comentários, com `infra_hash` zerado. A 1ª linha guarda a URL do quadro.
 *  - sei3_*: sei3-local (SEI 3.1.7), documento externo .zip criado no processo de teste.
 *  - sei41_*: SP treinamento (SEI 4.1.5), o ZIP "Abaixo-Assinado" e um PDF do processo de teste; número do processo,
 *    unidade e usuário anonimizados.
 *  - sei5_*: sei5-local (SEI 5.0.0), documento externo .zip criado no processo de teste.
 *  - *_zip/*_pdf: quadro arvore_visualizar; *_interno: o #ifrVisualizacao interno (arvore_processar_html, SEI 4.1+),
 *    onde fica o link do anexo; *_arvore: recorte do #ifrArvore com os nós usados; *_topo: recorte da tela do processo.
 */
import assert from "node:assert/strict";
import { resolveObjectURL } from "node:buffer";
import { readFileSync } from "node:fs";
import { parseHTML } from "linkedom";
import { iniciar, MARCA } from "../src/pagina/iniciar";
import { MENSAGEM_ERRO, montarPainelZip } from "../src/pagina/lista";
import { moverExcluirParaOFim } from "../src/pagina/mover-icone";
import { documentoDoAnexo, ehSei3, ehZip, linkDoAnexo } from "../src/pagina/quadro";
import { montarZip } from "./zip-de-teste";

type Teste = (nome: string, fn: () => void | Promise<void>) => Promise<void>;
type Versao = "sei3" | "sei41" | "sei5";

const bytes = (texto: string) => new TextEncoder().encode(texto);
const tique = (ms = 1) => new Promise((r) => setTimeout(r, ms));
async function ate(cond: () => boolean, rotulo: string) {
  for (let i = 0; i < 200 && !cond(); i++) await tique();
  assert.ok(cond(), `esperava: ${rotulo}`);
}

interface Pagina {
  doc: Document;
  url: string;
}
function carregar(nome: string): Pagina {
  const bruto = readFileSync(new URL(`./fixtures/${nome}.html`, import.meta.url), "utf8");
  const url = /^<!-- quadro: (\S+) -->/.exec(bruto)?.[1];
  assert.ok(url, `fixture ${nome} sem a URL do quadro`);
  const { document } = parseHTML(bruto) as unknown as { document: Document };
  return { doc: document, url };
}
function definirConteudo(ifr: Element | null, doc: Document | null) {
  assert.ok(ifr, "iframe ausente");
  Object.defineProperty(ifr, "contentDocument", { configurable: true, get: () => doc });
}

/** Relógio falso: as esperas de 9 s e 10 s só vencem quando o teste manda. */
function relogio() {
  let id = 0;
  const pendentes = new Map<number, () => void>();
  return {
    setTimeout: (fn: () => void) => {
      pendentes.set(++id, fn);
      return id;
    },
    clearTimeout: (n: number) => void pendentes.delete(n),
    vencer() {
      const fns = [...pendentes.values()];
      pendentes.clear();
      for (const fn of fns) fn();
    },
    get pendentes() {
      return pendentes.size;
    },
  };
}

interface Ambiente {
  quadro: Pagina;
  interno: Pagina | null;
  arvore: Pagina;
  topo: Pagina;
  win: Window;
  relogio: ReturnType<typeof relogio>;
}
/** Tela do processo montada como no navegador: topo com #ifrArvore; o quadro arvore_visualizar; no SEI 4.1+ o quadro interno. */
function ambiente(versao: Versao, tipo: "zip" | "pdf" = "zip", opcoes: { semArvore?: boolean; internoCarregado?: boolean } = {}): Ambiente {
  const topo = carregar(`${versao}_topo`);
  const arvore = carregar(`${versao}_arvore`);
  const quadro = carregar(`${versao}_${tipo}`);
  const interno = versao === "sei3" ? null : carregar(`${versao}_${tipo}_interno`);
  if (opcoes.semArvore) topo.doc.getElementById("ifrArvore")?.remove();
  else definirConteudo(topo.doc.getElementById("ifrArvore"), arvore.doc);
  if (interno) definirConteudo(quadro.doc.getElementById("ifrVisualizacao"), opcoes.internoCarregado === false ? null : interno.doc);
  const r = relogio();
  const topoWin = { document: topo.doc, location: { href: topo.url } } as unknown as Window & { parent: Window; top: Window };
  topoWin.parent = topoWin;
  topoWin.top = topoWin;
  const MO = (quadro.doc.defaultView as unknown as { MutationObserver: typeof MutationObserver }).MutationObserver;
  const win = {
    document: quadro.doc,
    location: { href: quadro.url },
    parent: topoWin,
    top: topoWin,
    MutationObserver: MO,
    setTimeout: r.setTimeout,
    clearTimeout: r.clearTimeout,
  } as unknown as Window;
  return { quadro, interno, arvore, topo, win, relogio: r };
}

const OPCOES_DESLIGADAS = JSON.stringify([
  {
    configGeral: [
      { name: "visualizarzip", value: false },
      { name: "movericone", value: false },
    ],
  },
]);

function deps(dados: Uint8Array | (() => Promise<Uint8Array>), dataValues: unknown = undefined) {
  const chamadas: string[] = [];
  let leituras = 0;
  return {
    chamadas,
    get leituras() {
      return leituras;
    },
    lerDataValues: async () => {
      leituras++;
      return dataValues;
    },
    estilo: "#divZip.seipro-zip { color: inherit; }",
    baixar: async (url: string) => {
      chamadas.push(url);
      return typeof dados === "function" ? dados() : dados;
    },
  };
}

/** Downloads disparados pelo `<a download>` temporário (o click é interceptado no protótipo do linkedom). */
function espiarDownloads(doc: Document) {
  const feitos: Array<{ nome: string; href: string; noDocumento: boolean }> = [];
  const proto = Object.getPrototypeOf(doc.createElement("a")) as { click: () => void };
  const original = proto.click;
  proto.click = function (this: HTMLAnchorElement) {
    if (this.hasAttribute("download"))
      feitos.push({
        nome: this.getAttribute("download") ?? "",
        href: this.href || this.getAttribute("href") || "",
        noDocumento: this.isConnected,
      });
    else original.call(this);
  };
  return {
    feitos,
    restaurar: () => {
      proto.click = original;
    },
  };
}
async function conteudoDoBlob(href: string): Promise<string> {
  const blob = resolveObjectURL(href);
  assert.ok(blob, "URL do blob nao resolve");
  return blob.text();
}

const docAlvo = (a: Ambiente) => a.interno?.doc ?? a.quadro.doc;
const painel = (a: Ambiente) => docAlvo(a).getElementById("divZip");
const botaoVer = (a: Ambiente) => painel(a)?.querySelector("button.seipro-zip-ver") as HTMLButtonElement | null | undefined;
const itens = (raiz: ParentNode) => [...raiz.querySelectorAll("li.seipro-zip-item")] as HTMLElement[];
const estado = (raiz: ParentNode) => raiz.querySelector(".seipro-zip-estado")?.textContent ?? "";
const excluir = (doc: Document) => doc.querySelector('#divArvoreAcoes a[onclick*="excluirDocumento("]');
const excluirNoFim = (doc: Document) => doc.getElementById("divArvoreAcoes")?.lastElementChild === excluir(doc);

const ZIP_TESTE = montarZip([
  { nome: "docs/", metodo: 0 },
  { nome: "docs/sub/", metodo: 0 },
  { nome: "docs/sub/a.txt", conteudo: bytes("ola mundo ola mundo"), metodo: 8, utf8: true },
  { nome: "b.bin", conteudo: bytes("xyz"), metodo: 0, utf8: true },
]);

export async function verificarPagina(teste: Teste): Promise<void> {
  const rejeicoes: unknown[] = [];
  process.on("unhandledRejection", (e) => rejeicoes.push(e));

  await teste("acha o link do anexo em SEI 3, 4.1 e 5", () => {
    const sei3 = ambiente("sei3");
    assert.equal(linkDoAnexo(sei3.quadro.doc)?.className, "ancoraArvoreDownload");
    assert.equal(documentoDoAnexo(sei3.quadro.doc), sei3.quadro.doc);
    for (const v of ["sei41", "sei5"] as const) {
      const a = ambiente(v);
      assert.equal(linkDoAnexo(a.quadro.doc), null, `${v}: o quadro externo nao tem o link`);
      assert.equal(documentoDoAnexo(a.quadro.doc), a.interno?.doc, `${v}: o link fica no #ifrVisualizacao interno`);
      const link = linkDoAnexo(a.interno!.doc);
      assert.equal(link?.className, "ancoraVisualizacaoArvore");
      assert.match(link?.getAttribute("href") ?? "", /acao=documento_download_anexo/);
    }
    assert.equal(documentoDoAnexo(ambiente("sei41", "zip", { internoCarregado: false }).quadro.doc), null);
  });

  await teste("ehZip pelo ícone da árvore", () => {
    for (const v of ["sei3", "sei41", "sei5"] as const) {
      const a = ambiente(v);
      assert.equal(ehZip(a.quadro.doc, a.win), true, `${v}: ZIP`);
    }
    const pdf = ambiente("sei41", "pdf");
    assert.equal(ehZip(pdf.quadro.doc, pdf.win), false, "PDF nao");
    const sem = ambiente("sei41", "zip", { semArvore: true });
    assert.equal(ehZip(sem.quadro.doc, sem.win), false, "sem #ifrArvore nao");
    const raiz = ambiente("sei5");
    (raiz.win.location as { href: string }).href = raiz.quadro.url.replace(/&id_documento=\d+/, "");
    assert.equal(ehZip(raiz.quadro.doc, raiz.win), false, "sem id_documento nao");
  });

  await teste("ehSei3 pelo menu lateral do topo", () => {
    assert.equal(ehSei3(ambiente("sei3").win), true);
    assert.equal(ehSei3(ambiente("sei41").win), false);
    assert.equal(ehSei3(ambiente("sei5").win), false);
  });

  await teste("painel só depois do clique: nenhuma chamada de rede antes", async () => {
    for (const v of ["sei3", "sei41", "sei5"] as const) {
      const a = ambiente(v);
      const d = deps(ZIP_TESTE);
      await iniciar(a.quadro.doc, a.win, d);
      assert.ok(painel(a), `${v}: painel inserido`);
      const info = linkDoAnexo(docAlvo(a))!.closest("#divArvoreInformacao, #divInformacao")!;
      assert.equal(info.nextElementSibling, painel(a), `${v}: painel logo depois das informacoes do documento`);
      assert.equal(botaoVer(a)?.textContent, "Ver arquivos do ZIP");
      assert.ok(docAlvo(a).getElementById("seipro-visualizacao-zip-estilo"), `${v}: estilo no documento do painel`);
      assert.equal(d.chamadas.length, 0, `${v}: nenhuma requisicao antes do clique`);
      assert.equal(itens(painel(a)!).length, 0);
      botaoVer(a)!.click();
      assert.equal(estado(painel(a)!), "Carregando…");
      await ate(() => itens(painel(a)!).length === 4, `${v}: lista`);
      assert.equal(d.chamadas.length, 1);
      assert.match(d.chamadas[0], /acao=documento_download_anexo/);
      assert.equal(estado(painel(a)!), "");
    }
  });

  await teste("SEI 4.1: espera o quadro interno carregar", async () => {
    const a = ambiente("sei41", "zip", { internoCarregado: false });
    const d = deps(ZIP_TESTE);
    const fim = iniciar(a.quadro.doc, a.win, d);
    await tique(5);
    const ifr = a.quadro.doc.getElementById("ifrVisualizacao")!;
    definirConteudo(ifr, a.interno!.doc);
    ifr.dispatchEvent(new (a.quadro.doc.defaultView as unknown as typeof globalThis).Event("load"));
    await fim;
    assert.ok(painel(a), "painel inserido depois do load do quadro interno");
    assert.equal(a.relogio.pendentes, 0, "espera de 9 s desligada");

    const nunca = ambiente("sei41", "zip", { internoCarregado: false });
    const fim2 = iniciar(nunca.quadro.doc, nunca.win, deps(ZIP_TESTE));
    await tique(5);
    nunca.relogio.vencer();
    await fim2;
    assert.equal(nunca.quadro.doc.getElementById("divZip"), null, "desiste depois de 9 s");
  });

  await teste("SEI 4.1 e 5: o painel volta quando o quadro interno recarrega", async () => {
    for (const v of ["sei41", "sei5"] as const) {
      const a = ambiente(v);
      await iniciar(a.quadro.doc, a.win, deps(ZIP_TESTE));
      assert.ok(painel(a), `${v}: painel inicial`);
      const ifr = a.quadro.doc.getElementById("ifrVisualizacao")!;
      const Evento = (a.quadro.doc.defaultView as unknown as typeof globalThis).Event;
      // O SEI pode recarregar o interno (location.reload, src reatribuído): o documento novo vem sem o painel.
      const novo = carregar(`${v}_zip_interno`).doc;
      definirConteudo(ifr, novo);
      ifr.dispatchEvent(new Evento("load"));
      assert.equal(novo.querySelectorAll("#divZip").length, 1, `${v}: painel de novo no documento recarregado`);
      assert.ok(novo.getElementById("seipro-visualizacao-zip-estilo"), `${v}: estilo no documento recarregado`);
      ifr.dispatchEvent(new Evento("load"));
      assert.equal(novo.querySelectorAll("#divZip").length, 1, `${v}: um painel só`);
      const vazio = (parseHTML("<html><head></head><body><p>outro conteudo</p></body></html>") as unknown as { document: Document })
        .document;
      definirConteudo(ifr, vazio);
      ifr.dispatchEvent(new Evento("load"));
      assert.equal(vazio.getElementById("divZip"), null, `${v}: interno sem anexo fica como está`);
    }
  });

  await teste("lista com pasta indentada, data e tamanho", async () => {
    const a = ambiente("sei5");
    const link = linkDoAnexo(a.interno!.doc)!;
    const p = montarPainelZip(a.interno!.doc, link, async () => ZIP_TESTE);
    link.closest("#divArvoreInformacao")!.after(p);
    p.querySelector<HTMLButtonElement>("button.seipro-zip-ver")!.click();
    await ate(() => itens(p).length === 4, "lista");
    const linhas = itens(p).map((li) => ({
      tabs: li.querySelectorAll("span.tab").length,
      seta: li.querySelectorAll("span.tab.ultima").length === 1,
      nome: li.querySelector(".seipro-zip-nome")?.textContent,
      pasta: li.classList.contains("pasta"),
      clicavel: !!li.querySelector("button.seipro-zip-nome"),
      data: li.querySelector(".date")?.textContent,
      tamanho: li.querySelector(".size")?.textContent,
    }));
    assert.deepEqual(linhas, [
      { tabs: 0, seta: false, nome: "docs/", pasta: true, clicavel: false, data: "07/12/2026 10:20:30", tamanho: "" },
      { tabs: 1, seta: true, nome: "sub/", pasta: true, clicavel: false, data: "07/12/2026 10:20:30", tamanho: "" },
      { tabs: 2, seta: true, nome: "a.txt", pasta: false, clicavel: true, data: "07/12/2026 10:20:30", tamanho: "0.02 Kb" },
      { tabs: 0, seta: false, nome: "b.bin", pasta: false, clicavel: true, data: "07/12/2026 10:20:30", tamanho: "0 Kb" },
    ]);
  });

  await teste("nome hostil é texto", async () => {
    const a = ambiente("sei3");
    const hostil = "<img src=x onerror=alert(1)>.txt";
    const zip = montarZip([{ nome: hostil, conteudo: bytes("x"), utf8: true }]);
    const p = montarPainelZip(a.quadro.doc, linkDoAnexo(a.quadro.doc)!, async () => zip);
    a.quadro.doc.body.append(p);
    p.querySelector<HTMLButtonElement>("button.seipro-zip-ver")!.click();
    await ate(() => itens(p).length === 1, "lista");
    assert.equal(p.querySelector("img"), null);
    assert.equal(itens(p)[0].querySelector(".seipro-zip-nome")?.textContent, hostil);
  });

  await teste("clique baixa com o nome do arquivo", async () => {
    const a = ambiente("sei41");
    const doc = a.interno!.doc;
    const zip = montarZip([
      { nome: "docs/sub/a.txt", conteudo: bytes("ola mundo ola mundo"), metodo: 8, utf8: true },
      { nome: "pasta\\windows\\b.txt", conteudo: bytes("barra invertida"), utf8: true },
      { nome: "c\u0007\u001b[31m.txt", conteudo: bytes("controle"), utf8: true },
      { nome: "\u0007", conteudo: bytes("vazio"), utf8: true },
      { nome: "docs/", metodo: 0 },
    ]);
    const espiao = espiarDownloads(doc);
    try {
      const d = deps(zip);
      const p = montarPainelZip(doc, linkDoAnexo(doc)!, d.baixar);
      doc.body.append(p);
      p.querySelector<HTMLButtonElement>("button.seipro-zip-ver")!.click();
      await ate(() => itens(p).length === 5, "lista");
      const esperado = [
        ["a.txt", "ola mundo ola mundo"],
        ["b.txt", "barra invertida"],
        ["c[31m.txt", "controle"],
        ["arquivo", "vazio"],
      ];
      for (let i = 0; i < esperado.length; i++) {
        itens(p)[i].querySelector<HTMLButtonElement>("button.seipro-zip-nome")!.click();
        await ate(() => espiao.feitos.length === i + 1, `download ${i}`);
        assert.equal(espiao.feitos[i].nome, esperado[i][0]);
        assert.equal(espiao.feitos[i].noDocumento, true, "o <a download> esta no documento no clique");
        assert.equal(await conteudoDoBlob(espiao.feitos[i].href), esperado[i][1]);
      }
      assert.equal(doc.querySelectorAll("a[download]").length, 0, "o <a download> temporario sai do documento");
      itens(p)[4].click();
      await tique(5);
      assert.equal(espiao.feitos.length, esperado.length, "pasta nao baixa");
      assert.equal(d.chamadas.length, 1, "o pacote e baixado uma vez so");
    } finally {
      espiao.restaurar();
    }
  });

  await teste("caracteres bidi e de formatação saem do rótulo e do nome baixado", async () => {
    const a = ambiente("sei41");
    const doc = a.interno!.doc;
    // U+202E inverte a leitura: "fatura\u202etxt.exe" apareceria como "fatura" + "exe.txt" e baixaria como .exe.
    const zip = montarZip([
      { nome: "fatura\u202etxt.exe", conteudo: bytes("rlo"), utf8: true },
      { nome: "pasta\u2067\u200f/", metodo: 0, utf8: true },
      { nome: "pasta\u2067\u200f/no\u200bta\u00ad\ufeff.pdf\u2069", conteudo: bytes("zw"), utf8: true },
      { nome: "\u202e\u2066", conteudo: bytes("so formato"), utf8: true },
    ]);
    const espiao = espiarDownloads(doc);
    try {
      const p = montarPainelZip(doc, linkDoAnexo(doc)!, deps(zip).baixar);
      doc.body.append(p);
      p.querySelector<HTMLButtonElement>("button.seipro-zip-ver")!.click();
      await ate(() => itens(p).length === 4, "lista");
      const rotulos = itens(p).map((li) => li.querySelector(".seipro-zip-nome")?.textContent);
      assert.deepEqual(rotulos, ["faturatxt.exe", "pasta/", "nota.pdf", ""]);
      const esperado = [
        [0, "faturatxt.exe"],
        [2, "nota.pdf"],
        [3, "arquivo"],
      ] as const;
      for (const [i, nome] of esperado) {
        const antes = espiao.feitos.length;
        itens(p)[i].querySelector<HTMLButtonElement>("button.seipro-zip-nome")!.click();
        await ate(() => espiao.feitos.length === antes + 1, `download ${i}`);
        assert.equal(espiao.feitos[antes].nome, nome);
      }
    } finally {
      espiao.restaurar();
    }
  });

  await teste("estilo: no tema escuro o painel usa a cor de texto do esquema escuro", () => {
    // Ao vivo (SEI 3 + Estilo Avançado escuro) o pai do painel fica com texto preto sobre o fundo escurecido; o
    // Estilo Avançado marca o <html> do quadro com data-spro-tema="escuro" e color-scheme: dark.
    const css = readFileSync(new URL("../src/pagina/estilo.css", import.meta.url), "utf8");
    const regra = /html\[data-spro-tema="escuro"\]\s+#divZip\.seipro-zip\s*\{([^}]*)\}/.exec(css);
    assert.ok(regra, "regra do tema escuro");
    assert.match(regra[1], /(^|;|\s)color:\s*CanvasText\s*;/);
    // O SEI 3 pinta tudo de preto (`* { color: rgb(0, 0, 0) }` no infra-global-esquema.css): dentro do painel a cor
    // tem de vir do próprio painel, senão a regra acima só vale para o <div>.
    const filhos = /#divZip\.seipro-zip\s+\*\s*\{([^}]*)\}/.exec(css);
    assert.ok(filhos, "regra para os descendentes do painel");
    assert.match(filhos[1], /(^|;|\s)color:\s*inherit\s*;/);
  });

  await teste("só uma extração por vez", async () => {
    const a = ambiente("sei3");
    const doc = a.quadro.doc;
    const espiao = espiarDownloads(doc);
    try {
      const p = montarPainelZip(doc, linkDoAnexo(doc)!, async () => ZIP_TESTE);
      doc.body.append(p);
      p.querySelector<HTMLButtonElement>("button.seipro-zip-ver")!.click();
      await ate(() => itens(p).length === 4, "lista");
      const botao = itens(p)[2].querySelector<HTMLButtonElement>("button.seipro-zip-nome")!;
      botao.click();
      botao.click();
      await tique(20);
      assert.equal(espiao.feitos.length, 1);
    } finally {
      espiao.restaurar();
    }
  });

  await teste("erro de ZIP mostra a mensagem e não lança", async () => {
    const casos: Array<[string, () => Promise<Uint8Array>]> = [
      ["formato", async () => Uint8Array.from({ length: 300 }, (_, i) => (i * 37 + 11) & 0x7f)],
      ["zip64", async () => montarZip([{ nome: "x.txt", conteudo: bytes("x") }], { totalNoEocd: 0xffff })],
      ["rede", async () => Promise.reject(new TypeError("Failed to fetch"))],
    ];
    for (const [rotulo, dados] of casos) {
      const a = ambiente("sei5");
      const p = montarPainelZip(a.interno!.doc, linkDoAnexo(a.interno!.doc)!, dados);
      a.interno!.doc.body.append(p);
      p.querySelector<HTMLButtonElement>("button.seipro-zip-ver")!.click();
      await ate(() => estado(p) === MENSAGEM_ERRO, `${rotulo}: mensagem`);
      assert.equal(itens(p).length, 0, `${rotulo}: sem lista`);
    }
    assert.equal(MENSAGEM_ERRO, "Não foi possível abrir este pacote. Baixe o arquivo inteiro pelo link acima.");

    const a = ambiente("sei3");
    const doc = a.quadro.doc;
    const espiao = espiarDownloads(doc);
    try {
      const zip = montarZip([{ nome: "segredo.txt", conteudo: bytes("x"), criptografado: true, utf8: true }]);
      const p = montarPainelZip(doc, linkDoAnexo(doc)!, async () => zip);
      doc.body.append(p);
      p.querySelector<HTMLButtonElement>("button.seipro-zip-ver")!.click();
      await ate(() => itens(p).length === 1, "lista do criptografado");
      itens(p)[0].querySelector<HTMLButtonElement>("button.seipro-zip-nome")!.click();
      await ate(() => estado(p) === MENSAGEM_ERRO, "criptografado: mensagem");
      assert.equal(espiao.feitos.length, 0);
    } finally {
      espiao.restaurar();
    }
    await tique(5);
    assert.deepEqual(rejeicoes, [], "nenhuma promessa rejeitada sem tratamento");
  });

  await teste("erro de download devolve o botão para tentar de novo; erro de formato não", async () => {
    const a = ambiente("sei5");
    const doc = a.interno!.doc;
    let tentativas = 0;
    const p = montarPainelZip(doc, linkDoAnexo(doc)!, async () => {
      tentativas++;
      if (tentativas === 1) throw new TypeError("Failed to fetch");
      return ZIP_TESTE;
    });
    doc.body.append(p);
    const ver = p.querySelector<HTMLButtonElement>("button.seipro-zip-ver")!;
    ver.click();
    await ate(() => estado(p) === MENSAGEM_ERRO, "rede: mensagem");
    assert.equal(ver.hidden, false, "rede: o botao volta");
    assert.equal(ver.disabled, false, "rede: o botao volta habilitado");
    ver.click();
    await ate(() => itens(p).length === 4, "2a tentativa: lista");
    assert.equal(tentativas, 2);
    assert.equal(estado(p), "", "2a tentativa: a mensagem sai");
    assert.equal(ver.hidden, true, "com a lista, o botao some");

    const b = ambiente("sei5");
    const docB = b.interno!.doc;
    const q = montarPainelZip(docB, linkDoAnexo(docB)!, async () => Uint8Array.from({ length: 300 }, (_, i) => (i * 37 + 11) & 0x7f));
    docB.body.append(q);
    const verB = q.querySelector<HTMLButtonElement>("button.seipro-zip-ver")!;
    verB.click();
    await ate(() => estado(q) === MENSAGEM_ERRO, "formato: mensagem");
    assert.equal(verB.hidden, true, "formato: o botao continua escondido (baixar de novo nao ajuda)");
  });

  await teste("download com Blob e URL do documento do painel (Firefox: mundo isolado)", async () => {
    const a = ambiente("sei41");
    const doc = a.interno!.doc;
    const criados: Blob[] = [];
    const liberados: string[] = [];
    class BlobDoQuadro extends Blob {}
    const janela = {
      Blob: BlobDoQuadro,
      URL: {
        createObjectURL: (b: Blob) => {
          criados.push(b);
          return URL.createObjectURL(b);
        },
        revokeObjectURL: (u: string) => void liberados.push(u),
      },
    };
    Object.defineProperty(doc, "defaultView", { configurable: true, get: () => janela });
    const espiao = espiarDownloads(doc);
    try {
      const p = montarPainelZip(doc, linkDoAnexo(doc)!, async () => ZIP_TESTE);
      doc.body.append(p);
      p.querySelector<HTMLButtonElement>("button.seipro-zip-ver")!.click();
      await ate(() => itens(p).length === 4, "lista");
      itens(p)[2].querySelector<HTMLButtonElement>("button.seipro-zip-nome")!.click();
      await ate(() => espiao.feitos.length === 1, "1o download");
      itens(p)[3].querySelector<HTMLButtonElement>("button.seipro-zip-nome")!.click();
      await ate(() => espiao.feitos.length === 2, "2o download");
      assert.equal(criados.length, 2, "createObjectURL do documento do painel");
      assert.ok(
        criados.every((b) => b instanceof BlobDoQuadro),
        "Blob do documento do painel",
      );
      assert.deepEqual(liberados, [espiao.feitos[0].href], "revokeObjectURL do documento do painel");
      assert.equal(await conteudoDoBlob(espiao.feitos[1].href), "xyz");
    } finally {
      espiao.restaurar();
    }

    // Sem defaultView (documento desligado da janela): recua para os globais.
    const b = ambiente("sei3");
    const docB = b.quadro.doc;
    Object.defineProperty(docB, "defaultView", { configurable: true, get: () => null });
    const espiaoB = espiarDownloads(docB);
    try {
      const p = montarPainelZip(docB, linkDoAnexo(docB)!, async () => ZIP_TESTE);
      docB.body.append(p);
      p.querySelector<HTMLButtonElement>("button.seipro-zip-ver")!.click();
      await ate(() => itens(p).length === 4, "lista sem defaultView");
      itens(p)[3].querySelector<HTMLButtonElement>("button.seipro-zip-nome")!.click();
      await ate(() => espiaoB.feitos.length === 1, "download sem defaultView");
      assert.equal(await conteudoDoBlob(espiaoB.feitos[0].href), "xyz");
    } finally {
      espiaoB.restaurar();
    }
  });

  await teste("link do anexo de outra origem não é baixado: erro de download", async () => {
    for (const v of ["sei3", "sei5"] as const) {
      const a = ambiente(v);
      linkDoAnexo(docAlvo(a))!.setAttribute("href", "https://outro.exemplo/sei/controlador.php?acao=documento_download_anexo");
      const d = deps(ZIP_TESTE);
      await iniciar(a.quadro.doc, a.win, d);
      botaoVer(a)!.click();
      await ate(() => estado(painel(a)!) === MENSAGEM_ERRO, `${v}: mensagem`);
      assert.equal(d.chamadas.length, 0, `${v}: nenhuma requisicao para outra origem`);
      assert.equal(botaoVer(a)!.hidden, false, `${v}: erro de download devolve o botao`);
    }
    // O link relativo do SEI (mesma origem do quadro) continua indo para o baixar.
    const a = ambiente("sei41");
    const d = deps(ZIP_TESTE);
    await iniciar(a.quadro.doc, a.win, d);
    botaoVer(a)!.click();
    await ate(() => itens(painel(a)!).length === 4, "mesma origem: lista");
    assert.equal(d.chamadas.length, 1);
  });

  await teste("resposta depois de o link sair do documento é descartada", async () => {
    const a = ambiente("sei41");
    const doc = a.interno!.doc;
    let liberar: (d: Uint8Array) => void = () => {};
    const link = linkDoAnexo(doc)!;
    const p = montarPainelZip(doc, link, () => new Promise<Uint8Array>((r) => (liberar = r)));
    link.closest("#divArvoreInformacao")!.after(p);
    p.querySelector<HTMLButtonElement>("button.seipro-zip-ver")!.click();
    await tique(2);
    link.remove();
    liberar(ZIP_TESTE);
    await tique(10);
    assert.equal(itens(p).length, 0);
    assert.notEqual(estado(p), MENSAGEM_ERRO);
  });

  await teste("opções desligadas não fazem nada", async () => {
    for (const v of ["sei3", "sei41"] as const) {
      const a = ambiente(v);
      const antes = a.quadro.doc.getElementById("divArvoreAcoes")?.innerHTML;
      const d = deps(ZIP_TESTE, OPCOES_DESLIGADAS);
      await iniciar(a.quadro.doc, a.win, d);
      assert.equal(painel(a), null, `${v}: sem painel`);
      assert.equal(a.quadro.doc.getElementById("divArvoreAcoes")?.innerHTML, antes, `${v}: barra intacta`);
      assert.equal(a.quadro.doc.documentElement.hasAttribute(MARCA), true, `${v}: a marca cala o legado mesmo assim`);
      assert.equal(d.chamadas.length, 0);
    }
  });

  await teste("cede ao módulo", async () => {
    const a = ambiente("sei5");
    const meta = a.quadro.doc.createElement("meta");
    meta.setAttribute("name", "seipro-modulo");
    a.quadro.doc.head.prepend(meta);
    const d = deps(ZIP_TESTE);
    await iniciar(a.quadro.doc, a.win, d);
    assert.equal(a.quadro.doc.documentElement.hasAttribute(MARCA), false, "sem marca: o legado tambem cede ao modulo");
    assert.equal(painel(a), null);
    assert.equal(d.leituras, 0, "nem le as opcoes");
  });

  await teste("marca o documento de forma síncrona, antes de ler as opções", () => {
    const a = ambiente("sei3");
    const d = deps(ZIP_TESTE);
    void iniciar(a.quadro.doc, a.win, d);
    assert.equal(a.quadro.doc.documentElement.getAttribute(MARCA), "1");
  });

  await teste("mover ícone: só SEI 3, vai para o fim e volta para o fim quando outro ícone é anexado depois", async () => {
    const a = ambiente("sei3");
    const doc = a.quadro.doc;
    assert.equal(excluirNoFim(doc), false, "na fixture o excluir nao e o ultimo");
    await iniciar(doc, a.win, deps(ZIP_TESTE));
    assert.equal(excluirNoFim(doc), true, "foi para o fim");
    const barra = doc.getElementById("divArvoreAcoes")!;
    const novo = doc.createElement("a");
    novo.className = "botaoSEI";
    barra.append(novo);
    await ate(() => excluirNoFim(doc), "voltou para o fim");
    a.relogio.vencer();
    const tardio = doc.createElement("a");
    barra.append(tardio);
    await tique(5);
    assert.equal(barra.lastElementChild, tardio, "depois de 10 s o observador esta desligado");

    // Direto: devolve o desligador.
    const b = ambiente("sei3");
    const desligar = moverExcluirParaOFim(b.quadro.doc, b.win);
    assert.equal(excluirNoFim(b.quadro.doc), true);
    desligar();
    const outro = b.quadro.doc.createElement("a");
    b.quadro.doc.getElementById("divArvoreAcoes")!.append(outro);
    await tique(5);
    assert.equal(b.quadro.doc.getElementById("divArvoreAcoes")!.lastElementChild, outro);
    assert.equal(b.relogio.pendentes, 0, "o desligador limpa o relogio");

    for (const v of ["sei41", "sei5"] as const) {
      const c = ambiente(v, v === "sei41" ? "pdf" : "zip");
      assert.ok(excluir(c.quadro.doc), `${v}: a fixture tem o excluir`);
      await iniciar(c.quadro.doc, c.win, deps(ZIP_TESTE));
      assert.equal(excluirNoFim(c.quadro.doc), false, `${v}: no SEI 4+ nao mexe`);
    }
  });
}
