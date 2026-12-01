/**
 * O carregador do content script: `init_base_conhecimento.js` roda em TODO
 * frame do SEI (document_start), então fica mínimo, como os de Projetos e
 * Demandas. Ele só olha a URL: fora das três telas da Base de Conhecimento
 * (`base_conhecimento_listar`, `_pesquisar` e `_cadastrar`) não lê a opção,
 * não registra ouvinte e não importa nada. Nas três, lê a opção e, ligada,
 * importa o pacote da página (`js/base-conhecimento/pagina.js`, por `import()`
 * do endereço da extensão) e o liga. Ligar ou desligar a opção com a tela
 * aberta liga ou desfaz sem recarregar.
 */

import { type Tela, telaAtual } from "./tela";

/** O pacote da página (ESM), no `web_accessible_resources` do manifest Lab. */
export const PACOTE_PAGINA = "js/base-conhecimento/pagina.js";

/** O que o pacote da página oferece ao carregador (os tipos vêm do próprio módulo: os dois não divergem). */
export type PacotePagina = Pick<typeof import("./principal"), "ligar" | "desligar">;

export interface DepsCarregador {
  url: string;
  /** A opção das configurações (lida só nas telas da Base de Conhecimento). */
  opcaoLigada(): Promise<boolean>;
  /** Avisa as mudanças da opção (true: ligada). */
  aoMudarOpcao(cb: (ligada: boolean) => void): void;
  /** `import(chrome.runtime.getURL(caminho))`. */
  importar(caminho: string): Promise<PacotePagina>;
  /** Para onde vão as falhas de ligar/desligar depois da carga (padrão: console). */
  falha?(e: unknown): void;
}

/** Decide pela URL, lê a opção e só então importa e liga. Devolve a tela, ou null fora da Base de Conhecimento. */
export async function carregarBaseConhecimento(d: DepsCarregador): Promise<Tela | null> {
  const tela = telaAtual(d.url);
  if (!tela) return null;

  let pacote: Promise<PacotePagina> | null = null;
  const obter = (): Promise<PacotePagina> => {
    pacote ??= d.importar(PACOTE_PAGINA);
    return pacote;
  };
  let ligada = false;
  const aplicar = async (querLigada: boolean): Promise<void> => {
    if (querLigada === ligada) return;
    ligada = querLigada;
    if (querLigada) await (await obter()).ligar(tela);
    // Desligar sem o pacote carregado: não há nada montado para desfazer.
    else if (pacote) (await pacote).desligar();
  };
  const falha = d.falha ?? ((e: unknown) => console.warn("[SEI Pro] base-conhecimento:", e));
  d.aoMudarOpcao((querLigada) => void aplicar(querLigada).catch(falha));

  await aplicar(await d.opcaoLigada());
  return tela;
}
