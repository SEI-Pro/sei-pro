/**
 * Lógica do content script do Controle de Processos (ver main.ts). Só age na janela de topo da tela
 * `acao=procedimento_controlar`. Com o Módulo SEI Pro, esta cópia cede à do módulo.
 */
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { configControle, type ConfigControle } from "../modelo/opcoes";
import { temControle } from "../modelo/linhas";
import { aplicarContador } from "./contador";
import { aplicarEspecificacao, aplicarNomes, aplicarUrgenteTrancado } from "./marcas";

export const MARCA = "data-seipro-controle-processos";

export interface Dependencias {
  lerDataValues(): Promise<unknown>;
  /** Nome do produto (`short_name` do manifest). */
  produto: string;
  /** Texto do CSS (base + próprio). */
  estilo: string;
}

export interface Controle {
  config: ConfigControle;
  /** Refaz os realces (depois de linhas novas na tabela). */
  reaplicar(): void;
}

export async function iniciar(doc: Document, win: Window, deps: Dependencias): Promise<Controle | null> {
  if (extensaoDeveCeder(doc, win)) return null;
  const raiz = doc.documentElement;
  if (!raiz || raiz.hasAttribute(MARCA)) return null;
  if (win !== win.top || !temControle(doc)) return null;
  raiz.setAttribute(MARCA, "1");

  let dataValues: unknown;
  try {
    dataValues = await deps.lerDataValues();
  } catch {
    dataValues = undefined; // Sem opções legíveis valem os padrões do legado.
  }
  const config = configControle(dataValues, deps.produto);

  const reaplicar = (): void => {
    if (config.especificacao) aplicarEspecificacao(doc);
    if (config.nomesUsuarios) aplicarNomes(doc);
    aplicarUrgenteTrancado(doc, config.lab);
  };
  reaplicar();
  if (config.contador) void aplicarContador(doc);

  // Linhas anexadas depois (por exemplo "Carregar todas as páginas"): refaz os realces uma vez, sem se tocar.
  const Observador = (win as Window & typeof globalThis).MutationObserver;
  if (Observador) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    new Observador((registros) => {
      const novas = registros.some((r) => Array.from(r.addedNodes).some((n) => n.nodeName === "TR" || n.nodeName === "TBODY"));
      if (!novas) return;
      clearTimeout(timer);
      timer = setTimeout(reaplicar, 150);
    }).observe(doc.body, { childList: true, subtree: true });
  }
  return { config, reaplicar };
}
