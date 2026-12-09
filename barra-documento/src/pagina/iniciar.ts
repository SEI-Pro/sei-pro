/**
 * Lógica do content script do quadro `arvore_visualizar` (ver main.ts): monta a barra de ações da visualização. A marca
 * `data-seipro-barra-documento` vai no `<html>` de forma síncrona, antes de qualquer `await`, e impede uma segunda execução
 * no mesmo documento. Com o Módulo SEI Pro, esta cópia cede e não marca.
 */
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { avisar as avisarNaTela } from "@comum/ui/aviso";
import { type ConfigBarra, configBarra } from "../modelo/opcoes";
import { type Ambiente, definicoes, esperarBarra, instalar, vigiar } from "./botoes";

export const MARCA = "data-seipro-barra-documento";
const ID_ESTILO = "seipro-barra-documento-estilo";

export interface Dependencias {
  /** `dataValues` de `chrome.storage.sync` (lido uma vez). */
  lerDataValues(): Promise<unknown>;
  /** `chrome.runtime.getURL`. */
  url(caminho: string): string;
  /** Produto (`short_name` do manifest): o ANTAQ Pro e o ANTT Pro não têm os recursos restritos. */
  produto: string;
  /** Folha de estilo do pacote (o `estilo.css`, que o `main.ts` importa como texto). */
  estilo?: string;
  /** CSS base dos módulos novos (diálogo e aviso); só entra quando algum recurso o desenha. */
  estiloBase?: string;
  /** Aviso curto na tela (o de `sei-comum`); nos testes, um espião. */
  avisar?: (texto: string) => void;
}

export interface Contexto extends Ambiente {
  config: ConfigBarra;
  barra: Element;
  deps: Dependencias;
  /** Garante o CSS base (diálogo e aviso) neste documento. */
  usarBase(): void;
}

function garantirEstilo(doc: Document, id: string, css: string | undefined): void {
  if (!css?.trim() || doc.getElementById(id)) return;
  const estilo = doc.createElement("style");
  estilo.id = id;
  estilo.textContent = css;
  (doc.head ?? doc.documentElement).append(estilo);
}

/** Um recurso da barra: roda a cada montagem (idempotente) e devolve, se quiser, o que desfazer. */
export type Recurso = (c: Contexto) => void | (() => void);

export async function iniciar(doc: Document, win: Window, deps: Dependencias, recursos: readonly Recurso[] = []): Promise<void> {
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
  const config = configBarra(dataValues, win.location.host, deps.produto);
  const barra = await esperarBarra(doc, win);
  if (!barra) return;

  garantirEstilo(doc, ID_ESTILO, deps.estilo);
  const usarBase = () => garantirEstilo(doc, `${ID_ESTILO}-base`, deps.estiloBase);
  const avisar = (texto: string): void => {
    if (deps.avisar) return deps.avisar(texto);
    usarBase();
    avisarNaTela(texto);
  };
  const amb: Ambiente = { doc, win, url: deps.url, avisar };
  const ctx: Contexto = { ...amb, config, barra, deps, usarBase };

  const montar = (): void => {
    instalar(barra, amb, definicoes(config, amb));
    for (const recurso of recursos) {
      try {
        recurso(ctx);
      } catch (e) {
        console.warn("[SEI Pro] barra do documento:", e);
      }
    }
  };
  montar();
  vigiar(barra, win, montar);
}
