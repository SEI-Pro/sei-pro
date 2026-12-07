/**
 * Orquestrador das decorações da árvore (numeração dos documentos e, depois, duas linhas e não assinados): cada decorador
 * é uma função idempotente sobre o documento do quadro. Roda todos uma vez, de novo a cada pasta que o SEI abre depois
 * (carga do `#ifrPasta`) e a cada mudança da árvore (`MutationObserver`, com espera), sem nunca abrir pasta nem fazer
 * requisição. O observador fica desligado durante a passada: o que os próprios decoradores mudam não o redispara.
 */
import { garantirEstilo } from "../estilo";
import { DocumentosDaTela, idDoNo } from "../menuDoc/documentos";

export type Decorador = (doc: Document) => void;

/** O `onload` do SEI (processarPasta) insere os nós no mesmo evento da carga: a passada espera um pouco (como os ícones fixos). */
const ESPERA_PASTA_MS = 80;
/** Várias mudanças seguidas da árvore viram uma passada só (como `manterIcones`). */
const ESPERA_MUDANCA_MS = 150;

export interface DepsDecoracao {
  /** Para os testes: o construtor do observador; `null` liga sem observador (só a carga das pastas). */
  Observador?: typeof MutationObserver | null;
}

/** O id do processo da tela: o do endereço do quadro (`id_procedimento`). */
function idDoProcesso(doc: Document): string | null {
  try {
    return new URL(doc.location?.href ?? "").searchParams.get("id_procedimento");
  } catch {
    return null;
  }
}

/**
 * Os âncoras de NOME dos documentos, na ordem da tela, pelo mesmo critério dos ícones fixos (`colocarIcones`): id numérico,
 * ícone `anchorImg<id>` presente, sem o nó do processo (nem outro nó que tenha filhos, `div<id>`), sem pastas nem "Aguarde...".
 * Vale no SEI 3, 4 e 5 (não depende de classe posta por outro código, como o `a.clipboard` do menu legado).
 */
export function ancorasDeDocumento(doc: Document): HTMLAnchorElement[] {
  const processo = idDoProcesso(doc);
  const lista: HTMLAnchorElement[] = [];
  for (const nome of doc.querySelectorAll<HTMLAnchorElement>('a[id^="anchor"]:not([id^="anchorImg"])')) {
    const id = idDoNo(nome.id, "anchor");
    if (!id || id === processo) continue;
    if (!doc.getElementById(`anchorImg${id}`) || doc.getElementById(`div${id}`)) continue;
    lista.push(nome);
  }
  return lista;
}

/** Liga os decoradores no quadro da árvore. Devolve o desligador. */
export function ligarDecoracao(doc: Document, decoradores: Decorador[], deps: DepsDecoracao = {}): () => void {
  const janela = doc.defaultView;
  const Observador =
    deps.Observador === undefined
      ? ((janela as unknown as { MutationObserver?: typeof MutationObserver } | null)?.MutationObserver ?? globalThis.MutationObserver)
      : deps.Observador;
  const alvo = doc.querySelector("#divArvore") ?? doc.body;
  const obs = typeof Observador === "function" && alvo ? new Observador(() => agendar(ESPERA_MUDANCA_MS)) : null;
  let espera: ReturnType<typeof setTimeout> | undefined;
  let desligado = false;

  const passada = () => {
    clearTimeout(espera);
    espera = undefined;
    if (desligado) return;
    obs?.disconnect();
    for (const decorar of decoradores) {
      try {
        decorar(doc);
      } catch (e) {
        console.warn("[SEI Pro] decoração da árvore:", e);
      }
    }
    if (obs && alvo) obs.observe(alvo, { childList: true, subtree: true });
  };
  function agendar(ms: number): void {
    clearTimeout(espera);
    espera = setTimeout(passada, ms);
  }

  // O CSS das decorações vem no do pacote; sem painéis, menu nem filtro ninguém mais o põe no quadro.
  garantirEstilo(doc);
  passada();
  const pararPastas = new DocumentosDaTela([]).acompanharPastas(doc, () => agendar(ESPERA_PASTA_MS));
  return () => {
    desligado = true;
    clearTimeout(espera);
    obs?.disconnect();
    pararPastas();
  };
}
