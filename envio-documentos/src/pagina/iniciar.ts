/**
 * Lógica do content script do envio de documentos (ver main.ts). Dois lugares, mesma função:
 *  - quadro da árvore do processo (`acao=procedimento_visualizar`, dentro de outro quadro): arrastar e soltar arquivos;
 *  - Controle de Processos (janela de topo com as tabelas de processos): botão "Enviar documentos em processos".
 * Age só com a opção `uploaddocsexternos` ligada. Com o Módulo SEI Pro, esta cópia cede à do módulo.
 */
import { extensaoDeveCeder } from "@comum/pagina/moduloSei";
import { seiEscuro } from "@comum/pagina/tema";
import { mostrarAviso } from "@comum/ui/aviso";
import { documentoTopo } from "@nucleo/sessao/pagina";
import { configEnvio } from "../modelo/opcoes";
import { ligarArvore } from "./arvore";
import { ligarControle } from "./controle";

export const MARCA = "data-seipro-envio-documentos";

export interface Dependencias {
  lerDataValues(): Promise<unknown>;
  /** Texto do CSS (base + próprio). */
  estilo: string;
}

export function ehQuadroDaArvore(win: Pick<Window, "location" | "top">): boolean {
  return win !== win.top && /[?&]acao=procedimento_visualizar(&|$)/.test(win.location.search);
}

export function temControle(doc: Document): boolean {
  return Boolean(doc.querySelector("#tblProcessosRecebidos, #tblProcessosGerados, #tblProcessosDetalhado"));
}

export async function iniciar(doc: Document, win: Window, deps: Dependencias): Promise<void> {
  if (extensaoDeveCeder(doc, win)) return;
  const raiz = doc.documentElement;
  if (!raiz || raiz.hasAttribute(MARCA)) return;
  const arvore = ehQuadroDaArvore(win);
  if (!arvore && !(win === win.top && temControle(doc))) return;
  raiz.setAttribute(MARCA, "1");

  let dataValues: unknown;
  try {
    dataValues = await deps.lerDataValues();
  } catch {
    dataValues = undefined; // Sem opções legíveis valem os padrões do legado.
  }
  const config = configEnvio(dataValues);
  if (!config.ligado) return;

  const topo = (): Document => {
    try {
      return documentoTopo();
    } catch {
      return doc;
    }
  };
  const escuro = (): boolean => seiEscuro(topo(), localStorage);
  if (arvore) {
    ligarArvore({
      doc,
      win,
      topo,
      config,
      estilo: deps.estilo,
      escuro,
      avisar: (texto) => {
        try {
          mostrarAviso(topo(), texto, undefined, 6000);
        } catch {
          // aviso é cortesia
        }
      },
      recarregar: () => win.location.reload(),
    });
  } else {
    ligarControle({ doc, config, estilo: deps.estilo, escuro });
  }
}
