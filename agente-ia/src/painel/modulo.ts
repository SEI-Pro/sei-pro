/**
 * O painel e o Estúdio de Fluxo no modo módulo (`SEIPRO_MODULO` definido): a IA
 * é a do órgão, pelo repasse do servidor. O que a extensão tem e o módulo não
 * tem fica de fora — escolha de serviço, endereço, chave, crédito, câmbio,
 * conectores MCP, skills e coleções por endereço, rotinas (dependem do
 * `chrome.alarms` do background, que o módulo não tem).
 */

export const LINHA_DO_ORGAO = "Serviço de IA fornecido pelo órgão";
export const MSG_SEM_IA_NO_ORGAO = "Agente de IA não configurado pelo órgão.";
export const MSG_SEM_URL_NO_MODULO = "Buscar por endereço (GitHub) não está disponível no SEI Pro instalado no SEI.";

/**
 * `/models` do órgão recusou porque a IA não está configurada (o repasse responde
 * 404 com `codigo: "config"`). Outro 404 (página HTML do servidor web, JSON sem
 * esse código) é erro do servidor, não "IA não configurada".
 */
export function semIaNoOrgao(e: unknown): boolean {
  const x = e as { codigo?: unknown } | null;
  return x?.codigo === "config";
}
