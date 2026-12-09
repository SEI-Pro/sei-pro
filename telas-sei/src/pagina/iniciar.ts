/**
 * Lógica do content script das telas do SEI (ver main.ts). Cada recurso olha a tela por conta própria e só age onde
 * ela tem o que ele precisa. Com o Módulo SEI Pro, esta cópia cede à do módulo.
 */
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { type ConfigTelas, configTelas } from "../modelo/opcoes";

export const MARCA = "data-seipro-telas-sei";

export interface Dependencias {
  lerDataValues(): Promise<unknown>;
  /** Texto do CSS (base + próprio). */
  estilo: string;
  versao: string;
  nomeDaExtensao: string;
}

export interface Contexto {
  doc: Document;
  win: Window;
  config: ConfigTelas;
  deps: Dependencias;
}

/** O CSS do pacote, num `<style>` só, no `<head>` (nunca por `innerHTML`). */
export function garantirEstilo(doc: Document, css: string): void {
  if (!css.trim() || doc.querySelector(`style[${MARCA}]`) || !doc.head) return;
  const style = doc.createElement("style");
  style.setAttribute(MARCA, "estilo");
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
      recurso({ doc, win, config, deps });
    } catch (e) {
      console.warn("[SEI Pro] telas do SEI:", e);
    }
  }
}
