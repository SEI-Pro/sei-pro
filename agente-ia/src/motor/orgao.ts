/**
 * Serviço "orgao": o Agente fala com a IA só pelo repasse do módulo SEI
 * (`ia.php`), na mesma origem do SEI. Sem chave no navegador: quem autentica é
 * a sessão do SEI, e a chave do órgão fica no servidor.
 *
 * Modo módulo = `SEIPRO_MODULO` definido (o shim do módulo o define em toda
 * página do pacote, inclusive a do Agente).
 */

/** O pouco que se lê da janela; aceita um objeto simulado nos testes. */
interface JanelaDoModulo {
  SEIPRO_MODULO?: { base?: string };
  location?: { origin?: string };
}

const JANELA = (): JanelaDoModulo => globalThis as JanelaDoModulo;

export function modoModulo(w: JanelaDoModulo = JANELA()): boolean {
  return typeof w.SEIPRO_MODULO !== "undefined";
}

/** `http://host/sei/modulos/seipro/ia.php`: a `base` do módulo é um caminho que termina em `/`. */
export function baseDoOrgao(w: JanelaDoModulo = JANELA()): string {
  return `${w.location?.origin ?? ""}${w.SEIPRO_MODULO?.base ?? "/"}ia.php`;
}

/**
 * Endereço de cada operação do repasse. É o único lugar que monta essa URL: se o
 * Apache do órgão não entregar `PATH_INFO`, a troca para `ia.php?op=chat` e
 * `ia.php?op=models` é aqui.
 */
export function urlDoOrgao(caminho: "/chat/completions" | "/models", w: JanelaDoModulo = JANELA()): string {
  return `${baseDoOrgao(w)}${caminho}`;
}

/** Marca o pedido como do Agente (o repasse recusa o que não traz isto). */
export const CABECALHO_ORGAO: Record<string, string> = { "X-SEIPro-Agente": "1" };

export const MSG_SESSAO_EXPIRADA = "Sua sessão do SEI expirou; recarregue a página.";
export const MSG_LOTADO = "Muitas consultas ao mesmo tempo; tente de novo em instantes.";

/** A sessão do SEI caiu (login pedido): o painel deve mandar recarregar a página. */
export class ErroSessaoSei extends Error {
  constructor(mensagem = MSG_SESSAO_EXPIRADA) {
    super(mensagem);
    this.name = "ErroSessaoSei";
  }
}

/** Resposta que não veio do repasse: redirecionada ou HTML (tela de login do SEI). */
export function respostaDeLogin(r: { redirected?: boolean; headers?: { get?: (k: string) => string | null } }): boolean {
  return r.redirected === true || /text\/html/i.test(r.headers?.get?.("content-type") ?? "");
}

/** `{error:{message,codigo}}` do repasse; `null` quando o corpo não é dele (erro do provedor). */
export function erroDoRepasse(corpo: string): { message: string; codigo: string } | null {
  try {
    const e = (JSON.parse(corpo) as { error?: { message?: unknown; codigo?: unknown } }).error;
    if (e && typeof e.codigo === "string" && typeof e.message === "string") return { message: e.message, codigo: e.codigo };
  } catch {
    /* não é JSON */
  }
  return null;
}
