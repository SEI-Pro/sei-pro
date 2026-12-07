/**
 * Painel `#divZip`: botão "Ver arquivos do ZIP"; só no clique o pacote é baixado (nenhuma requisição antes) e a
 * lista é montada. Clique num arquivo extrai a entrada e baixa com o nome dela. Tudo por `createElement` e
 * `textContent`: nomes vêm do ZIP, que é dado de terceiros.
 */
import { extrair } from "../zip/extrair";
import { type EntradaZip, lerDiretorio } from "../zip/leitor";

export const MENSAGEM_ERRO = "Não foi possível abrir este pacote. Baixe o arquivo inteiro pelo link acima.";
const CARREGANDO = "Carregando…";

/**
 * Caracteres de controle e de formatação (`\p{Cf}`: bidi como U+202E, larguras zero, U+00AD, U+FEFF). Os bidi
 * invertem a leitura: "fatura" + U+202E + "txt.exe" apareceria como "faturaexe.txt" e baixaria como .exe.
 */
// biome-ignore lint/suspicious/noControlCharactersInRegex: tirar caracteres de controle do nome é o objetivo.
const INVISIVEIS = /[\u0000-\u001f\u007f-\u009f\p{Cf}]/gu;

const dois = (n: number) => String(n).padStart(2, "0");

/** DD/MM/AAAA HH:mm:ss, em horário local (a data DOS não tem fuso), como o legado mostrava. */
export function dataLegivel(d: Date): string {
  return `${dois(d.getDate())}/${dois(d.getMonth() + 1)}/${d.getFullYear()} ${dois(d.getHours())}:${dois(d.getMinutes())}:${dois(d.getSeconds())}`;
}

/** Mesmo formato do `infraFormatarTamanhoBytes` do SEI (o legado usava ele). */
export function tamanhoLegivel(n: number): string {
  const arred = (v: number) => Math.round(v * 100) / 100;
  if (n > 1099511627776) return `${arred(n / 1099511627776)} Tb`;
  if (n > 1073741824) return `${arred(n / 1073741824)} Gb`;
  if (n > 1048576) return `${arred(n / 1048576)} Mb`;
  return `${arred(n / 1024)} Kb`;
}

/** Nome para baixar: o último segmento do caminho (separado por `/` ou `\`), sem caracteres de controle nem de formatação. */
export function nomeParaBaixar(caminho: string): string {
  const partes = caminho.split(/[/\\]/);
  const nome = (partes[partes.length - 1] ?? "").replace(INVISIVEIS, "").trim();
  return nome || "arquivo";
}

function linhaDaEntrada(doc: Document, e: EntradaZip): { li: HTMLLIElement; botao: HTMLButtonElement | null } {
  const segmentos = e.nome.replace(/\/+$/, "").split("/");
  const nivel = Math.max(0, segmentos.length - 1);
  const rotulo = (segmentos[segmentos.length - 1] ?? "").replace(INVISIVEIS, "") + (e.pasta ? "/" : "");

  const li = doc.createElement("li");
  li.className = e.pasta ? "seipro-zip-item pasta" : "seipro-zip-item";
  for (let i = 0; i < nivel; i++) {
    const tab = doc.createElement("span");
    tab.className = i === nivel - 1 ? "tab ultima" : "tab";
    li.append(tab);
  }
  let botao: HTMLButtonElement | null = null;
  if (e.pasta) {
    const nome = doc.createElement("span");
    nome.className = "seipro-zip-nome";
    nome.textContent = rotulo;
    li.append(nome);
  } else {
    botao = doc.createElement("button");
    botao.type = "button";
    botao.className = "seipro-zip-nome";
    botao.title = "Baixar este arquivo";
    botao.textContent = rotulo;
    li.append(botao);
  }
  const data = doc.createElement("span");
  data.className = "date";
  data.textContent = dataLegivel(e.data);
  const tamanho = doc.createElement("span");
  tamanho.className = "size";
  tamanho.textContent = e.pasta ? "" : tamanhoLegivel(e.tamanho);
  li.append(data, tamanho);
  return { li, botao };
}

export function montarPainelZip(doc: Document, link: HTMLAnchorElement, baixar: (url: string) => Promise<Uint8Array>): HTMLElement {
  const painel = doc.createElement("div");
  painel.id = "divZip";
  painel.className = "seipro-zip";

  const ver = doc.createElement("button");
  ver.type = "button";
  ver.className = "seipro-zip-ver";
  ver.textContent = "Ver arquivos do ZIP";

  const estado = doc.createElement("div");
  estado.className = "seipro-zip-estado";
  estado.setAttribute("role", "status");

  const lista = doc.createElement("ul");
  lista.className = "seipro-zip-lista";

  painel.append(ver, estado, lista);

  /** Some com a resposta se o anexo saiu da tela enquanto o pacote baixava (outro documento na árvore). */
  const vivo = () => link.isConnected && painel.isConnected;
  let ocupado = false;
  let urlAnterior: string | null = null;

  async function baixarEntrada(dados: Uint8Array, e: EntradaZip): Promise<void> {
    if (ocupado) return;
    ocupado = true;
    estado.textContent = "";
    try {
      const conteudo = await extrair(dados, e);
      if (!vivo()) return;
      // `Blob` e `URL` da janela do documento do painel, nao os do mundo isolado: no Firefox o URL de blob criado
      // no content script nao serve ao `<a download>` da pagina (mesmo padrao de `processo/src/gantt/exportar.ts`).
      const janela: { URL: typeof URL; Blob: typeof Blob } = doc.defaultView ?? globalThis;
      // Um URL de blob por vez: o anterior é liberado quando outro arquivo é baixado (ou quando a página sai).
      if (urlAnterior) janela.URL.revokeObjectURL(urlAnterior);
      urlAnterior = janela.URL.createObjectURL(new janela.Blob([conteudo as BlobPart]));
      const a = doc.createElement("a");
      a.href = urlAnterior;
      a.download = nomeParaBaixar(e.nome);
      a.style.display = "none";
      (doc.body ?? doc.documentElement).append(a);
      a.click();
      a.remove();
    } catch {
      if (vivo()) estado.textContent = MENSAGEM_ERRO;
    } finally {
      ocupado = false;
    }
  }

  async function abrir(): Promise<void> {
    if (ocupado) return;
    ocupado = true;
    ver.disabled = true;
    ver.hidden = true;
    estado.textContent = CARREGANDO;
    let entradas: EntradaZip[];
    let dados: Uint8Array;
    try {
      try {
        dados = await baixar(link.href);
      } catch {
        // Erro de download (rede, HTTP, sessao, outra origem): o botao volta para tentar de novo.
        if (vivo()) {
          estado.textContent = MENSAGEM_ERRO;
          ver.hidden = false;
          ver.disabled = false;
        }
        return;
      }
      if (!vivo()) return;
      try {
        entradas = lerDiretorio(dados);
      } catch {
        // Erro de formato: baixar o mesmo pacote de novo nao ajuda, o botao fica escondido.
        estado.textContent = MENSAGEM_ERRO;
        return;
      }
    } finally {
      ocupado = false;
    }
    estado.textContent = "";
    for (const e of entradas) {
      const { li, botao } = linhaDaEntrada(doc, e);
      botao?.addEventListener("click", () => void baixarEntrada(dados, e));
      lista.append(li);
    }
  }

  ver.addEventListener("click", () => void abrir());
  return painel;
}
