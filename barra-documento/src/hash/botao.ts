/**
 * Botão "Visualizar Código de Integridade (Hashcode)": só em documento externo (o anexo tem link de download). O link do
 * anexo vem do DOM do quadro; o SEI 4.1+ monta o quadro interno depois, por isso a espera (até 6 s, uma só por quadro).
 */
import { criarAbrirModal } from "@comum/ui/dialogo";
import { criarBotao, MARCA_BOTAO } from "../pagina/botoes";
import type { Contexto } from "../pagina/iniciar";
import { type Anexo, ehDownloadDeAnexo, enderecoDoAnexo, esperarAnexo, noSelecionado, documentoDaArvore } from "../pagina/quadro";
import { abrirJanelaHash, type DepsJanela } from "./janela";

export const ID_BOTAO = "iconIntegrityPro";
const ESPERA = "data-spro-hash-espera";
export const TITULO = "Visualizar Código de Integridade (Hashcode)";

export interface DepsHash {
  /** Baixa o link do anexo (só no clique). */
  baixar(url: string): Promise<Uint8Array>;
  /** Para os testes: troca a janela. */
  abrir?: (d: DepsJanela) => Promise<void>;
}

function instalar(c: Contexto, anexo: Anexo, d: DepsHash): void {
  if (c.doc.getElementById(ID_BOTAO) || !ehDownloadDeAnexo(anexo.link)) return;
  const endereco = enderecoDoAnexo(anexo, c.win);
  if (!endereco) return;
  const botao = criarBotao(c, {
    id: ID_BOTAO,
    titulo: TITULO,
    imagem: "icons/menu/hashcode.svg",
    ao: () => {
      c.usarBase();
      const nome = (noSelecionado(documentoDaArvore(c.win))?.textContent ?? "").trim();
      const abrir = d.abrir ?? abrirJanelaHash;
      void abrir({ abrirModal: criarAbrirModal(), baixar: () => d.baixar(endereco), nome });
    },
  });
  botao.setAttribute(MARCA_BOTAO, "");
  c.barra.append(botao);
}

/** Recurso da barra: põe o botão quando o link do anexo aparece. */
export function recursoIntegridade(d: DepsHash): (c: Contexto) => void {
  return (c) => {
    if (c.doc.getElementById(ID_BOTAO) || c.doc.documentElement.hasAttribute(ESPERA)) return;
    c.doc.documentElement.setAttribute(ESPERA, "1");
    void esperarAnexo(c.doc, c.win).then((anexo) => {
      c.doc.documentElement.removeAttribute(ESPERA);
      if (anexo) instalar(c, anexo, d);
    });
  };
}
