/**
 * Certidão de Documento Oficial com Sigilo. O botão cria, no processo, um documento do tipo escolhido na opção
 * `certidaosigilo_nomedoc` (público, descrição "de Documento Oficial com Sigilo") e abre o editor com o conteúdo do documento
 * mostrado; o editor (pacote `editor/`) vê `#&acao_pro=set_certidao`, aplica a tarja de sigilo e salva.
 *
 * A criação é a `criarDocumento` do núcleo, com a árvore da tela (sem requisição para isso). O link do editor vem da resposta do
 * cadastro, capturada num `fetch` que embrulha o do núcleo.
 */
import type { Arvore } from "@nucleo/dominio/arvore";
import { criarDocumento } from "@nucleo/dominio/documento";
import { Sei } from "@nucleo/sei";
import { ErroSei } from "@nucleo/sessao/erros";
import type { Pagina } from "@nucleo/sessao/http";

export const DESCRICAO_CERTIDAO = "de Documento Oficial com Sigilo";
export const CHAVE_DADOS = "dadosDocCertidao";
export const CHAVE_NOME = "nomeDocCertidao";
export const ACAO_NO_EDITOR = "#&acao_pro=set_certidao";

/** O que o editor recebe: o corpo do documento sem o QRCode da assinatura e sem os links de alerta. */
export function conteudoDaCertidao(documento: Document): string | null {
  const corpo = documento.body?.cloneNode(true) as HTMLElement | undefined;
  if (!corpo) return null;
  for (const img of Array.from(corpo.querySelectorAll('img[alt="QRCode Assinatura"]'))) img.closest("table")?.remove();
  for (const a of Array.from(corpo.querySelectorAll('a[onclick*="alert"]'))) a.remove();
  return corpo.outerHTML;
}

export interface EditorDaResposta {
  /** Link do editor (`acao=editor_montar`), como veio. */
  url: string;
  /** Id do usuário que o SEI põe no nome da janela (`janelaEditor_<id>_...`). */
  usuario: string | null;
  /** Link para recarregar a árvore (`atualizarArvore('...')`). */
  recarregar: string | null;
}

/** Lê, da resposta do cadastro, o que o SEI escreve em JavaScript para abrir o editor e atualizar a árvore. */
export function lerEditor(html: string): EditorDaResposta | null {
  let url: string | null = null;
  let usuario: string | null = null;
  let recarregar: string | null = null;
  for (const linha of html.split("\n")) {
    if (!recarregar && linha.includes("atualizarArvore('")) recarregar = linha.split("'")[1] ?? null;
    // O texto entre aspas QUE TRAZ o link: no SEI 6 a chamada e `iniciarEditor('<id>','<link>')` e o primeiro e o id.
    if (!url) url = /'([^']*acao=editor_montar[^']*)'/.exec(linha)?.[1] ?? null;
    if (!usuario) usuario = /janelaEditor_(\d+)_/.exec(linha)?.[1] ?? null;
  }
  return url ? { url: url.replace(/&amp;/g, "&"), usuario, recarregar: recarregar?.replace(/&amp;/g, "&") ?? null } : null;
}

export interface SessaoDeDados {
  setItem(chave: string, valor: string): void;
}

/** Guarda o que o editor lê (`JSON.stringify` de texto, como o legado gravava). */
export function guardarParaEditor(sessao: SessaoDeDados, html: string, nome: string): void {
  sessao.setItem(CHAVE_DADOS, JSON.stringify(html));
  sessao.setItem(CHAVE_NOME, JSON.stringify(nome));
}

/** O `fetch` do núcleo, com a resposta do cadastro (POST que menciona o editor) guardada. */
export function fetchCapturando(base: typeof fetch, guardar: (html: string) => void): typeof fetch {
  return (async (entrada: RequestInfo | URL, init?: RequestInit) => {
    const resposta = await base(entrada, init);
    if ((init?.method ?? "GET").toUpperCase() === "POST") {
      try {
        const texto = await resposta.clone().text();
        if (texto.includes("acao=editor_montar")) guardar(texto);
      } catch {
        // A leitura é só para achar o editor: o núcleo segue com a resposta original.
      }
    }
    return resposta;
  }) as typeof fetch;
}

/** O núcleo com a árvore da tela no lugar da pesquisa + `procedimento_visualizar` (mesma ideia do `termo-abertura`). */
class SeiDaTela extends Sei {
  constructor(
    base: string,
    viva: (() => Pagina | null) | null,
    private readonly naTela: Arvore,
    fetchDoNucleo: typeof fetch,
  ) {
    super(base, viva, { fetch: fetchDoNucleo });
  }

  override async arvore(): Promise<Arvore> {
    return this.naTela;
  }
}

export interface PedidoCertidao {
  base: string;
  viva: (() => Pagina | null) | null;
  arvore: Arvore;
  tipo: string;
  fetch: typeof fetch;
}

export type ResultadoCriacao = { ok: true; editor: EditorDaResposta | null } | { ok: false; erro: string };

/** Cria o documento da certidão. O cadastro confirmado vale mesmo que a releitura da árvore da tela falhe depois. */
export async function criarCertidao(p: PedidoCertidao): Promise<ResultadoCriacao> {
  let resposta: string | null = null;
  const estado = { fase: "antes" as "antes" | "enviando" | "enviado" };
  const sei = new SeiDaTela(p.base, p.viva, p.arvore, fetchCapturando(p.fetch, (h) => (resposta = h)));
  try {
    await criarDocumento(
      sei,
      p.arvore.protocolo,
      {
        tipo: p.tipo,
        descricao: DESCRICAO_CERTIDAO,
        nivel: "publico",
        acompanharCadastro: (f) => {
          estado.fase = f.fase;
        },
      },
      { aplicar: true },
    );
  } catch (e) {
    if (estado.fase !== "enviado") return { ok: false, erro: e instanceof ErroSei ? e.message : e instanceof Error ? e.message : String(e) };
  }
  return { ok: true, editor: resposta ? lerEditor(resposta) : null };
}
