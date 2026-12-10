// Apoio da area "aparencia / arvore / visualizacao": arquivos pequenos gerados no teste e envio de documento externo
// pelo arrastar-e-soltar do pacote envio-documentos (o mesmo que o usuario faz sobre a arvore).
import type { Page } from "@playwright/test";
import { esperarQuadro, espera, quadro } from "./apoio";

const crcT = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (b: Buffer) => {
  let c = 0xffffffff;
  for (const x of b) c = crcT[(c ^ x) & 255]! ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

/** ZIP sem compressao (metodo 0) com os arquivos dados. */
export function criarZip(arq: Record<string, string>): Buffer {
  const partes: Buffer[] = [];
  const cd: Buffer[] = [];
  let off = 0;
  for (const [nome, txt] of Object.entries(arq)) {
    const n = Buffer.from(nome);
    const d = Buffer.from(txt);
    const c = crc32(d);
    const l = Buffer.alloc(30);
    l.writeUInt32LE(0x04034b50, 0); l.writeUInt16LE(20, 4); l.writeUInt32LE(c, 14); l.writeUInt32LE(d.length, 18); l.writeUInt32LE(d.length, 22); l.writeUInt16LE(n.length, 26);
    partes.push(l, n, d);
    const h = Buffer.alloc(46);
    h.writeUInt32LE(0x02014b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(20, 6); h.writeUInt32LE(c, 16); h.writeUInt32LE(d.length, 20); h.writeUInt32LE(d.length, 24); h.writeUInt16LE(n.length, 28); h.writeUInt32LE(off, 42);
    cd.push(h, n);
    off += 30 + n.length + d.length;
  }
  const cdb = Buffer.concat(cd);
  const e = Buffer.alloc(22);
  const q = Object.keys(arq).length;
  e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(q, 8); e.writeUInt16LE(q, 10); e.writeUInt32LE(cdb.length, 12); e.writeUInt32LE(off, 16);
  return Buffer.concat([...partes, cdb, e]);
}

export const PDF_MINIMO = Buffer.from(
  "%PDF-1.1\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 200]>>endobj\ntrailer<</Root 1 0 R/Size 4>>\n%%EOF\n",
);

export interface ArquivoTeste { nome: string; conteudo: Buffer; mime: string }

/**
 * Solta arquivos sobre a arvore (arrastar e soltar), espera o "Enviado" da janela do SEI Pro e a fecha.
 * Devolve o texto do dialogo. O processo precisa estar aberto.
 */
export async function enviarExternos(page: Page, arquivos: ArquivoTeste[]): Promise<string> {
  const arv = quadro(page, "ifrArvore")!;
  await arv.evaluate((lista) => {
    const dt = new DataTransfer();
    for (const x of lista) dt.items.add(new File([Uint8Array.from(atob(x.b64), (c) => c.charCodeAt(0))], x.nome, { type: x.mime }));
    for (const t of ["dragenter", "dragover", "drop"]) document.dispatchEvent(new DragEvent(t, { dataTransfer: dt, bubbles: true, cancelable: true }));
  }, arquivos.map((a) => ({ nome: a.nome, mime: a.mime, b64: a.conteudo.toString("base64") })));
  await page.waitForFunction(() => /Enviado|Falhou|Conferir/.test(document.querySelector("dialog.spro-env-dialogo")?.textContent ?? ""), null, { timeout: 60_000 });
  await espera(1500);
  const texto = await page.evaluate(() => document.querySelector("dialog.spro-env-dialogo")?.textContent ?? "");
  await page.evaluate(() => {
    const bs = Array.from(document.querySelectorAll<HTMLButtonElement>("dialog.spro-env-dialogo button")).filter((b) => b.textContent?.trim() === "Fechar" && !b.hidden);
    bs[0]?.click();
  });
  await espera(3000);
  return texto;
}

/** Ids e textos dos documentos da arvore (o no do processo fica fora: ele esta em #topmenu), na ordem. */
export async function itensDaArvore(page: Page): Promise<{ id: string; texto: string }[]> {
  const arv = await esperarQuadro(page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
  return arv.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLAnchorElement>("#divArvore a[id^=anchor]:not([id^=anchorImg])")).map((a) => ({ id: a.id.replace("anchor", ""), texto: (a.textContent ?? "").trim() })),
  );
}

/** Clica num item da arvore pelo id e espera a visualizacao dele. */
export async function abrirItem(page: Page, id: string): Promise<void> {
  const arv = quadro(page, "ifrArvore")!;
  await arv.evaluate((id) => (document.querySelector(`#anchor${id}`) as HTMLElement).click(), id);
  // no SEI 3 a URL do quadro pode vir criptografada (sem id_documento): vale o no selecionado da arvore
  try {
    await esperarQuadro(page, "ifrVisualizacao", new RegExp(`id_documento=${id}\\b`), 6000);
  } catch {
    await arv.waitForSelector(`#anchor${id} .infraArvoreNoSelecionado, #anchor${id}.infraArvoreNoSelecionado, .infraArvoreNoSelecionado`, { timeout: 10_000 });
  }
  await espera(3500);
}

/**
 * Cria um processo publico do tipo "Acesso a Sistemas". Nao usa criarProcesso do apoio.ts porque, com a extensao ativa, o
 * "Salvar" de Iniciar Processo do SEI 3 so submete se for clicado logo depois da carga do formulario: com 4 s ou mais
 * parado na tela, o clique deixa de enviar (nenhum POST, nenhum dialogo, OnSubmitForm() chamado a mao devolve true);
 * sem a extensao, esperar 6 s nao atrapalha (medido nesta suite). O helper clica e, se nada sair em 8 s, envia o
 * formulario como confirmarDados() faz; so refaz a tela (ate 3 vezes).
 */
export async function novoProcesso(page: Page, especificacao: string): Promise<string> {
  const { RAIZ_SEI3, irParaControle, linkDoMenu } = await import("./apoio");
  let ultimo = "";
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    await page.goto(RAIZ_SEI3);
    await irParaControle(page);
    await page.goto(await linkDoMenu(page, "Iniciar Processo"));
    const acharLink = () =>
      page.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href*='procedimento_gerar']")).find((a) => /^Acesso a Sistemas$/.test((a.textContent ?? "").trim()))?.href ?? null);
    let link = await acharLink();
    if (!link && (await page.locator("#imgExibirTiposProcedimento").count())) {
      await Promise.all([page.waitForLoadState("load"), page.click("#imgExibirTiposProcedimento")]);
      link = await acharLink();
    }
    if (!link) throw new Error("tipo de processo Acesso a Sistemas nao encontrado");
    await page.goto(link);
    await page.fill("#txtDescricao", especificacao.slice(0, 100));
    await page.evaluate(() => { const r = document.querySelector<HTMLInputElement>("#optPublico")!; if (!r.checked) r.click(); });
    await page.click("#btnSalvar");
    let foi = await page.waitForURL(/acao=procedimento_trabalhar/, { timeout: 8_000 }).then(() => true, () => false);
    if (!foi) {
      // o clique em Salvar nao enviou (ver acima); faz o que confirmarDados() faz depois de validar: marca o flag e envia
      await page.evaluate(() => { (document.getElementById("hdnFlagProcedimentoCadastro") as HTMLInputElement).value = "2"; (document.getElementById("frmProcedimentoCadastro") as HTMLFormElement).submit(); });
      foi = await page.waitForURL(/acao=procedimento_trabalhar/, { timeout: 40_000 }).then(() => true, () => false);
    }
    if (!foi) { ultimo = `tentativa ${tentativa}: o formulario nao foi enviado`; continue; }
    await (await import("./apoio")).recarregarSemModulo(page);
    const arvore = await esperarQuadro(page, "ifrArvore", /acao=(?:arvore|procedimento)_visualizar/);
    const protocolo = await arvore.evaluate(() => /\d{2}\.\d\.\d{9}-\d|\d{5}\.\d{6}\/\d{4}-\d{2}/.exec(document.body.innerText)?.[0] ?? "");
    if (!protocolo) throw new Error("protocolo do processo novo nao encontrado na arvore");
    return protocolo;
  }
  throw new Error(`processo nao criado: ${ultimo}`);
}
