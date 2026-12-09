/**
 * Botões do canto do documento (`a.openNewTab`): "Abrir documento em nova aba", "Baixar documento (HTML)", "Baixar documento
 * (DOCX)" e, com a opção `exportargoogledocs`, "Exportar para Google Docs". Mesma marcação do legado (o Estilo Avançado os
 * reconhece por `a.openNewTab` e os agrupa). Aparecem quando o documento mostrado tem, na árvore, o link `documento_visualizar`
 * (documento gerado no SEI); o HTML sai do próprio quadro do documento, sem requisição.
 *
 * DOCX e Google Docs rodam no mundo da página (ver `ponte.ts`): as bibliotecas só são carregadas no clique (a do Google Docs,
 * que precisa do gesto do usuário, é carregada logo que o botão aparece).
 */
import { criarAbrirModal, criarConfirmar } from "@comum/ui/dialogo";
import { MARCA_BOTAO } from "../pagina/botoes";
import type { Contexto } from "../pagina/iniciar";
import type { NivelAcesso } from "@nucleo/dominio/arvore";
import { documentoDoConteudo, lerSelecionado, quadroDoConteudo, type Selecionado } from "../pagina/quadro";
import { prefixoCitacao } from "../modelo/opcoes";
import { baixarHtml, nomeDoArquivo } from "./html";
import { BIBLIOTECAS, carregarBibliotecas, LIB_EXPORTAR, pedir } from "./ponte";

const CLASSE = "openNewTab";
const ESTILO_BASE = "margin: 10px 5px;padding: 5px;background-color: #eaeaea;color: #666;text-decoration: none;position: absolute;user-select: none;";
const COR_ICONE = "color:#4285f4";

export const TEXTO_NAO_LEU = "Não foi possível ler o documento. Aguarde ele carregar e tente de novo.";
export const TEXTO_SEM_BIBLIOTECA = "Não foi possível carregar o módulo de exportação do SEI Pro. Recarregue a página e tente de novo.";
export const TEXTO_SIGILOSO = "Documento sigiloso não pode ser exportado para o Google Docs: o conteúdo sairia do SEI.";
export const TEXTO_RESTRITO =
  "Este documento tem acesso restrito. Ao exportar, o conteúdo sai do SEI: vai para a área de transferência e para um documento novo no Google Docs da sua conta. Deseja continuar?";

export interface DepsExportar {
  /** Para os testes: troca o diálogo de confirmação. */
  confirmar?: (texto: string, rotuloOk: string) => Promise<boolean>;
}

export function nivelParaExportar(s: Selecionado): NivelAcesso {
  if (s.arvore.nivel === "sigiloso") return "sigiloso";
  return s.doc?.nivel ?? "publico";
}

function icone(doc: Document, classe: string): HTMLElement {
  const i = doc.createElement("i");
  i.className = classe;
  i.setAttribute("style", COR_ICONE);
  i.setAttribute("aria-hidden", "true");
  return i;
}

interface Acao {
  dica: string;
  classe: string;
  raio: string;
  ao: (i: HTMLElement) => void;
}

function botaoDeAcao(doc: Document, a: Acao, direita: number, idDoc: string): HTMLAnchorElement {
  const link = doc.createElement("a");
  link.className = CLASSE;
  link.setAttribute(MARCA_BOTAO, "");
  link.setAttribute("data-id_protocolo", idDoc);
  link.setAttribute("data-spro-tip", a.dica);
  link.setAttribute("role", "button");
  link.setAttribute("tabindex", "0");
  link.setAttribute("aria-label", a.dica);
  link.setAttribute("style", `${ESTILO_BASE}border-radius: ${a.raio};right: ${direita}px;cursor:pointer;`);
  const i = icone(doc, a.classe);
  link.append(i);
  const acionar = (): void => a.ao(i);
  link.addEventListener("click", (ev) => {
    ev.preventDefault();
    acionar();
  });
  link.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      acionar();
    }
  });
  return link;
}

function garantirFonteDeIcones(c: Contexto): void {
  if (c.doc.querySelector("link[data-spro-fonte-icones]")) return;
  const link = c.doc.createElement("link");
  link.rel = "stylesheet";
  link.href = c.url("css/fontawesome.pro.min.css");
  link.setAttribute("data-spro-fonte-icones", "");
  (c.doc.head ?? c.doc.documentElement).append(link);
}

const piscar = (i: HTMLElement, volta: string): void => {
  i.className = "fas fa-thumbs-up";
  setTimeout(() => {
    i.className = volta;
  }, 1000);
};

/** Endereço absoluto do conteúdo, só http(s) e da origem do quadro. */
export function enderecoDoConteudo(src: string, win: Window): string | null {
  try {
    const base = new URL(win.location.href);
    const u = new URL(src, base);
    return /^https?:$/.test(u.protocol) && u.origin === base.origin ? u.href : null;
  } catch {
    return null;
  }
}

export function recursoExportar(d: DepsExportar = {}): (c: Contexto) => void {
  return (c) => {
    const { doc, win, barra } = c;
    if (doc.querySelector(`a.${CLASSE}[${MARCA_BOTAO}]`)) return;
    const sel = lerSelecionado(win);
    const d1 = sel?.doc;
    if (!sel || !d1 || !d1.src.includes("documento_visualizar")) return;
    const endereco = enderecoDoConteudo(d1.src, win);
    if (!endereco) return;
    const googleDocs = c.config.googleDocs && nivelParaExportar(sel) !== "sigiloso";
    const direita = googleDocs ? [84, 62, 41, 20] : [60, 40, 20];
    const prefixo = prefixoCitacao(c.config.citacao);
    const nomeArquivo = (): string => nomeDoArquivo(prefixo, d1.titulo, d1.numero);
    const alvoId = quadroDoConteudo(doc, win)?.id;

    const confirmar =
      d.confirmar ??
      ((texto: string, rotulo: string) => {
        c.usarBase();
        return criarConfirmar(criarAbrirModal())(texto, rotulo);
      });

    // 1. Abrir em nova aba: um link comum (o botão do meio e o "copiar endereço" também funcionam).
    const nova = doc.createElement("a");
    nova.className = CLASSE;
    nova.setAttribute(MARCA_BOTAO, "");
    nova.setAttribute("style", `${ESTILO_BASE}border-radius: 5px 0 0 5px;right: ${direita[0]}px;`);
    nova.href = endereco;
    nova.target = "_blank";
    nova.rel = "noopener";
    nova.addEventListener("click", (ev) => {
      ev.preventDefault();
      win.open(nova.href, "_blank", "noopener");
    });
    nova.append(icone(doc, "fas fa-external-link-square-alt"), doc.createTextNode(" Abrir documento em nova aba"));

    const conteudo = (): Document | null => {
      const alvo = documentoDoConteudo(doc, win);
      return alvo?.body ? alvo : null;
    };

    // 2. HTML
    const html = botaoDeAcao(
      doc,
      {
        dica: "Baixar documento (HTML)",
        classe: "fas fa-download",
        raio: "0",
        ao: (i) => {
          const alvo = conteudo();
          if (!alvo) return c.avisar(TEXTO_NAO_LEU);
          baixarHtml(doc, alvo, nomeArquivo());
          piscar(i, "fas fa-download");
        },
      },
      direita[1]!,
      d1.id,
    );

    // 3. DOCX (no mundo da página)
    const docx = botaoDeAcao(
      doc,
      {
        dica: "Baixar documento (DOCX)",
        classe: "fas fa-file-word",
        raio: googleDocs ? "0" : "0 5px 5px 0",
        ao: (i) => {
          const original = "fas fa-file-word";
          if (!conteudo()) return c.avisar(TEXTO_NAO_LEU);
          i.className = "fas fa-spinner fa-spin";
          void carregarBibliotecas(doc, c.url, BIBLIOTECAS.docx)
            .then(() => pedir(doc, win, { acao: "docx", alvo: alvoId, nome: nomeArquivo() }))
            .then((r) => {
              if (r.ok) return piscar(i, original);
              i.className = original;
              c.avisar(r.erro === "sem-documento" ? TEXTO_NAO_LEU : r.erro === "sem-biblioteca" ? TEXTO_SEM_BIBLIOTECA : "Não foi possível gerar o arquivo DOCX.");
            })
            .catch(() => {
              i.className = original;
              c.avisar(TEXTO_SEM_BIBLIOTECA);
            });
        },
      },
      direita[2]!,
      d1.id,
    );

    const botoes: HTMLElement[] = [nova, html, docx];

    // 4. Google Docs (o conteúdo sai do SEI: opção desligada de fábrica, nunca em sigiloso, confirmação em restrito)
    if (googleDocs) {
      const original = "fab fa-google-drive";
      const abrirDoGoogle = async (): Promise<void> => {
        const r = await pedir(doc, win, { acao: "gdocs-abrir" });
        if (!r.ok) c.avisar("O navegador bloqueou a abertura do Google Docs. Permita pop-ups para o SEI ou abra docs.new.");
      };
      const executar = (i: HTMLElement): void => {
        if (!conteudo()) return c.avisar(TEXTO_NAO_LEU);
        i.className = "fas fa-spinner fa-spin";
        // Sem await antes do pedido: a cópia para a área de transferência precisa do gesto do clique.
        void pedir(doc, win, { acao: "gdocs", alvo: alvoId, nivel: nivelParaExportar(sel) })
          .then(async (r) => {
            i.className = original;
            if (!r.ok) return c.avisar(r.erro === "sem-documento" ? TEXTO_NAO_LEU : "Erro ao preparar o documento para o Google Docs.");
            if (r.copiado && r.aberto) return c.avisar("Documento copiado com formatação! Pressione Ctrl+V na aba do Google Docs.");
            if (r.copiado) {
              if (await confirmar("Documento copiado com formatação, mas o navegador bloqueou a abertura do Google Docs. Clique em Abrir o Google Docs e cole com Ctrl+V.", "Abrir o Google Docs"))
                void abrirDoGoogle();
              return;
            }
            if (await confirmar("O documento está pronto para o Google Docs. Clique em Copiar e abrir o Google Docs e, na nova aba, cole com Ctrl+V.", "Copiar e abrir o Google Docs")) {
              const copia = await pedir(doc, win, { acao: "gdocs-copiar" });
              if (!copia.ok) c.avisar("Não foi possível copiar o documento para a área de transferência. Use o botão Baixar documento (DOCX) e abra o arquivo no Google Docs.");
            }
          })
          .catch(() => {
            i.className = original;
            c.avisar("Erro ao preparar o documento para o Google Docs.");
          });
      };
      const gdocs = botaoDeAcao(
        doc,
        {
          dica: "Exportar para Google Docs",
          classe: original,
          raio: "0 5px 5px 0",
          ao: (i) => {
            const nivel = nivelParaExportar(sel);
            if (nivel === "sigiloso") return c.avisar(TEXTO_SIGILOSO);
            const pronto = doc.documentElement.hasAttribute("data-spro-exportar-pronto");
            const rodar = (): void => {
              if (nivel === "restrito") void confirmar(TEXTO_RESTRITO, "Exportar").then((ok) => ok && executar(i));
              else executar(i);
            };
            if (pronto) return rodar();
            i.className = "fas fa-spinner fa-spin";
            void carregarBibliotecas(doc, c.url, [LIB_EXPORTAR]).then(
              () => {
                i.className = original;
                rodar();
              },
              () => {
                i.className = original;
                c.avisar(TEXTO_SEM_BIBLIOTECA);
              },
            );
          },
        },
        direita[3]!,
        d1.id,
      );
      botoes.push(gdocs);
      // Pré-carrega: no clique a biblioteca já precisa estar pronta para a cópia acontecer dentro do gesto.
      void carregarBibliotecas(doc, c.url, [LIB_EXPORTAR]).catch(() => {});
    }

    garantirFonteDeIcones(c);
    barra.after(...botoes);
  };
}
