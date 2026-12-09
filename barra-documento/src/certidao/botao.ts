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

function recarregarArvore(win: Window, recarregar: string | null): void {
  const ifr = janelaDoProcesso(win)?.document.getElementById("ifrArvore") as HTMLIFrameElement | null;
  if (!ifr) return;
  if (recarregar) ifr.setAttribute("src", new URL(recarregar, win.location.href).href);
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
        const conteudo = documentoDoConteudo(doc, win);
        const html = conteudo ? conteudoDaCertidao(conteudo) : null;
        if (!html) return c.avisar("Não foi possível ler o documento. Aguarde ele carregar e tente de novo.");
        gerando = true;
        c.avisar("Aguarde... Gerando Certidão de Documento Oficial com Sigilo");
        const criar = d.criar ?? criarCertidao;
        void criar({ base: win.location.href, viva: null, arvore: sel.arvore, tipo: c.config.nomeCertidao, fetch: (u, i) => fetch(u, { credentials: "include", ...i }) })
          .then((r) => {
            if (!r.ok) {
              c.avisar(`Erro ao gerar o documento do tipo "${c.config.nomeCertidao}". ${r.erro}`);
              return;
            }
            c.avisar("Certidão gerada com sucesso");
            if (r.editor) {
              guardarParaEditor(win.sessionStorage, html, titulo);
              const idNovo = /[?&]id_documento=(\d+)/.exec(r.editor.url)?.[1] ?? idDoc;
              const url = new URL(r.editor.url, win.location.href).href + ACAO_NO_EDITOR;
              if (d.abrir) d.abrir(url, `janelaEditor_${r.editor.usuario || "pro"}_${idNovo}`);
              else abrirEditor(win, url, r.editor.usuario, idNovo);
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
