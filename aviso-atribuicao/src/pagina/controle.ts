import type { ConfigAviso } from "@comum/opcoes/avisoAtribuicao";
import { caixaInteira, filtroAtivoNaCaixa } from "@nucleo/dominio/caixaTela";
import { lerContexto } from "@nucleo/sei";
import { paginaDe } from "@nucleo/sessao/pagina";
import { type BaseAtribuicao, chaveBase, chaveUltimaCarga, compararBase } from "../modelo/base";
import { podeRecarregarAgora } from "../modelo/janela";
import { montarNotificacao } from "../modelo/mensagem";
import { meusNaTela } from "./leitura";

export type MensagemAviso =
  | { tipo: "avisoAtribuicao:notificar"; titulo: string; mensagem: string }
  | { tipo: "avisoAtribuicao:podeRecarregar" };

export interface DepsAviso {
  doc: Document;
  url: string;
  agora(): number;
  local: { get(k: string): Promise<unknown>; set(k: string, v: unknown): Promise<void> };
  config(): Promise<ConfigAviso>;
  enviar(msg: MensagemAviso): Promise<unknown>;
  recarregar(): void;
  oculto(): boolean;
  esperar(ms: number): Promise<void>;
  sorteio(): number;
}

/** Le a caixa ja carregada, compara com a base e avisa o background dos processos novos. Devolve os ids notificados. */
export async function aoCarregar(d: DepsAviso): Promise<string[]> {
  const cfg = await d.config();
  if (!cfg.ligado) return [];
  const ctx = lerContexto(paginaDe(d.doc, d.url));
  const login = ctx.usuario.login;
  const unidadeId = ctx.unidade.id;
  if (!login || !unidadeId) return [];

  await d.local.set(chaveUltimaCarga(ctx.host), d.agora());
  const inteira = caixaInteira(d.doc) && !filtroAtivoNaCaixa(d.doc);
  const meus = meusNaTela(d.doc, d.url, login);
  const chave = chaveBase(ctx.host, unidadeId, login);
  const base = (await d.local.get(chave)) as BaseAtribuicao | undefined;
  const r = compararBase(
    base,
    meus.map((p) => p.idProcedimento),
    inteira,
    d.agora(),
  );
  await d.local.set(chave, r.base);
  if (r.novos.length === 0) return [];
  const novos = meus.filter((p) => r.novos.includes(p.idProcedimento));
  const { titulo, mensagem } = montarNotificacao(novos);
  await d.enviar({ tipo: "avisoAtribuicao:notificar", titulo, mensagem });
  return r.novos;
}

function haSelecao(doc: Document): boolean {
  return [
    ...doc.querySelectorAll<HTMLInputElement>("#tblProcessosRecebidos input[type=checkbox], #tblProcessosGerados input[type=checkbox]"),
  ].some((c) => c.checked);
}

/** Recarrega a aba oculta do Controle se tudo permitir. Devolve se recarregou. */
export async function tentarRecarga(d: DepsAviso): Promise<boolean> {
  const cfg = await d.config();
  if (!cfg.ligado || !d.oculto() || haSelecao(d.doc)) return false;
  const chave = chaveUltimaCarga(new URL(d.url).host);
  const ultima = (await d.local.get(chave)) as number | undefined;
  if (!podeRecarregarAgora(cfg, new Date(d.agora()), ultima)) return false;
  const resp = (await d.enviar({ tipo: "avisoAtribuicao:podeRecarregar" })) as { ok?: boolean } | undefined;
  if (resp?.ok !== true) return false;
  await d.esperar(d.sorteio() * 15_000);
  if ((await d.local.get(chave)) !== ultima) return false;
  await d.local.set(chave, d.agora());
  d.recarregar();
  return true;
}
