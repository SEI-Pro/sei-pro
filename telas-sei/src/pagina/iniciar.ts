/**
 * Lógica do content script das telas do SEI (ver main.ts). Cada recurso olha a tela por conta própria e só age onde
 * ela tem o que ele precisa. Com o Módulo SEI Pro, esta cópia cede à do módulo.
 */
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { type ConfigTelas, configTelas } from "../modelo/opcoes";

export const MARCA = "data-seipro-telas-sei";

export interface Dependencias {
  lerDataValues(): Promise<unknown>;
  /** CSS próprio do pacote (pequeno; entra em toda tela onde algum recurso age). */
  estilo: string;
  /** CSS base dos módulos novos (diálogos e botões; grande: só entra quando um recurso desenha um diálogo). */
  estiloBase: string;
  versao: string;
  nomeDaExtensao: string;
}

export interface Contexto {
  /** Garante o CSS base (diálogos) neste documento. */
  usarBase(): void;
  doc: Document;
  win: Window;
  config: ConfigTelas;
  deps: Dependencias;
}

/** O CSS do pacote, num `<style>` só, no `<head>` (nunca por `innerHTML`). */
export function garantirEstilo(doc: Document, css: string, nome = "estilo"): void {
  if (!css.trim() || doc.querySelector(`style[${MARCA}="${nome}"]`) || !doc.head) return;
  const style = doc.createElement("style");
  style.setAttribute(MARCA, nome);
  style.textContent = css;
  doc.head.append(style);
}

/** Cada recurso recebe o contexto e devolve (ou não) o que desfazer. */
export type Recurso = (c: Contexto) => void | (() => void);

export async function iniciar(doc: Document, win: Window, deps: Dependencias, recursos: readonly Recurso[]): Promise<void> {
  if (extensaoDeveCeder(doc, win)) return;
  const raiz = doc.documentElement;
  if (!raiz || raiz.hasAttribute(MARCA)) return;
  raiz.setAttribute(MARCA, "1");
  let dataValues: unknown;
  try {
    dataValues = await deps.lerDataValues();
  } catch {
    dataValues = undefined; // Sem opções legíveis valem os padrões do legado.
  }
  const config = configTelas(dataValues, win.location.host);
  garantirEstilo(doc, deps.estilo);
  for (const recurso of recursos) {
    try {
      recurso({ doc, win, config, deps, usarBase: () => garantirEstilo(doc, deps.estiloBase, "base") });
    } catch (e) {
      console.warn("[SEI Pro] telas do SEI:", e);
    }
  }
}
