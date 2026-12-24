/**
 * Reexecuta o script `modalLink` do proprio SEI (o que ja esta no `<head>`), como o `sei-pro.js` fazia, nas mesmas telas:
 * as dos blocos do manifest que o carregavam, fora do editor. Nas demais nao, para nao haver requisicao a mais.
 */
import { ehEditor } from "../editor";

const TELAS = [
  "procedimento_trabalhar",
  "procedimento_controlar",
  "rel_bloco_protocolo_listar",
  "bloco_interno_listar",
  "procedimento_sobrestado_listar",
  "contato_listar",
  "bloco_reuniao_listar",
  "bloco_assinatura_listar",
  "acompanhamento_listar",
  "texto_padrao_interno_alterar",
  "texto_padrao_interno_cadastrar",
  "secao_modelo_alterar",
];

export function recarregarModalLink(win: Window & { jQuery?: { getScript?: (src: string) => unknown } }): void {
  if (!/controlador[^/]*\.php$/.test(win.location.pathname)) return;
  if (!TELAS.some((t) => win.location.search.startsWith(`?acao=${t}`))) return;
  if (ehEditor(win.document)) return;
  const src = win.document.querySelector('head script[src*="modalLink"]')?.getAttribute("src");
  if (src) win.jQuery?.getScript?.(src);
}
