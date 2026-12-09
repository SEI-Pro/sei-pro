/**
 * Botão "Gerar Certidão de Documento Oficial com Sigilo" (`#iconDocCertidao`), com a opção `certidaosigilo` ligada.
 * Aparece quando o documento mostrado é interno, gerado no SEI e assinado, e a tela tem o link de "Incluir Documento".
 */
import { acaoNaArvore } from "@nucleo/dominio/arvore";
import type { Contexto } from "../pagina/iniciar";
import { MARCA_BOTAO, criarBotao } from "../pagina/botoes";
import { documentoDoConteudo, janelaDoProcesso, lerSelecionado, type Selecionado } from "../pagina/quadro";
import { ACAO_NO_EDITOR, conteudoDaCertidao, criarCertidao, guardarParaEditor, type ResultadoCriacao, type PedidoCertidao } from "./certidao";
import { ICONE_CERTIDAO } from "./icone";

export const ID_BOTAO = "iconDocCertidao";
export const TITULO = "Gerar Certidão de Documento Oficial com Sigilo";

export interface DepsCertidao {
  /** Troca a criação (testes). */
  criar?: (p: PedidoCertidao) => Promise<ResultadoCriacao>;
  /** Troca a abertura da janela do editor (testes). */
  abrir?: (url: string, nome: string) => void;
}

/** Documento gerado no SEI (não anexo), assinado, e com como incluir documento no processo. */
export function podeGerar(s: Selecionado): boolean {
  const d = s.doc;
  return Boolean(d && !d.externo && d.formato === "interno" && d.assinado && acaoNaArvore(s.arvore, "documento_escolher_tipo"));
}

function abrirEditor(win: Window, url: string, usuario: string | null, idDocumento: string): void {
  const topo = janelaDoProcesso(win) ?? win;
  const nome = `janelaEditor_${usuario || "pro"}_${idDocumento}`;
  const janela = topo.open("", nome, "location=0,status=0,resizable=1,scrollbars=1");
  if (!janela) return;
  if (janela.location.href === "about:blank") janela.location.href = url;
  janela.focus();
}

/** Endereço absoluto, só http(s) e da origem do quadro (os links vêm de JavaScript escrito pelo SEI na resposta). */
export function enderecoDaMesmaOrigem(link: string, win: Window): string | null {
  try {
    const base = new URL(win.location.href);
    const u = new URL(link, base);
    return /^https?:$/.test(u.protocol) && u.origin === base.origin ? u.href : null;
  } catch {
    return null;
  }
}

function recarregarArvore(win: Window, recarregar: string | null): void {
  const ifr = janelaDoProcesso(win)?.document.getElementById("ifrArvore") as HTMLIFrameElement | null;
  if (!ifr) return;
  const url = recarregar ? enderecoDaMesmaOrigem(recarregar, win) : null;
  if (url) ifr.setAttribute("src", url);
  else ifr.contentWindow?.location.reload();
}

export function recursoCertidao(d: DepsCertidao = {}): (c: Contexto) => void {
  return (c) => {
    const { doc, win, barra } = c;
    if (!c.config.certidao || doc.getElementById(ID_BOTAO)) return;
    const sel = lerSelecionado(win);
    if (!sel || !podeGerar(sel)) return;
    const idDoc = sel.doc!.id;
    // O nome que a certidão mostra é o do nó da árvore ("Tipo nº (nº SEI)"), como o legado lia.
    const titulo = sel.doc!.numero ? `${sel.doc!.titulo} (${sel.doc!.numero})` : sel.doc!.titulo;
    let gerando = false;
    const botao = criarBotao(c, {
      id: ID_BOTAO,
      titulo: TITULO,
      imagem: ICONE_CERTIDAO,
      ao: () => {
        if (gerando) return;
        // A árvore muda (a própria certidão a recarrega): o estado e os links são os de agora, não os da montagem.
        const atual = lerSelecionado(win);
        if (!atual || !podeGerar(atual) || atual.doc?.id !== idDoc) return c.avisar("Não foi possível ler a árvore do processo. Aguarde e tente de novo.");
        const conteudo = documentoDoConteudo(doc, win);
        const html = conteudo ? conteudoDaCertidao(conteudo) : null;
        if (!html) return c.avisar("Não foi possível ler o documento. Aguarde ele carregar e tente de novo.");
        gerando = true;
        c.avisar("Aguarde... Gerando Certidão de Documento Oficial com Sigilo");
        const criar = d.criar ?? criarCertidao;
        void criar({ base: win.location.href, viva: null, arvore: atual.arvore, tipo: c.config.nomeCertidao, fetch: (u, i) => fetch(u, { credentials: "include", ...i }) })
          .then((r) => {
            if (!r.ok) {
              c.avisar(`Erro ao gerar o documento do tipo "${c.config.nomeCertidao}". ${r.erro}`);
              return;
            }
            c.avisar("Certidão gerada com sucesso");
            if (r.editor) {
              guardarParaEditor(win.sessionStorage, html, titulo);
              const idNovo = /[?&]id_documento=(\d+)/.exec(r.editor.url)?.[1] ?? idDoc;
              const base = enderecoDaMesmaOrigem(r.editor.url, win);
              if (!base) c.avisar("A certidão foi criada, mas o link do editor não é do SEI. Abra o documento pela árvore.");
              else if (d.abrir) d.abrir(base + ACAO_NO_EDITOR, `janelaEditor_${r.editor.usuario || "pro"}_${idNovo}`);
              else abrirEditor(win, base + ACAO_NO_EDITOR, r.editor.usuario, idNovo);
            }
            recarregarArvore(win, r.editor?.recarregar ?? null);
          })
          .catch((e) => c.avisar(`Erro ao gerar o documento do tipo "${c.config.nomeCertidao}". ${e instanceof Error ? e.message : ""}`))
          .finally(() => {
            gerando = false;
          });
      },
    });
    botao.setAttribute(MARCA_BOTAO, "");
    barra.append(botao);
  };
}
