/**
 * "Copiar para outro processo": modal que pede o processo de destino e copia o documento pelo núcleo
 * (`copiarDocumentoPara`). No fim mostra o aviso com o botão "Abrir processo de destino", que abre em aba nova o link
 * assinado colhido da pesquisa rápida. Nada abre sozinho, o editor da cópia não é aberto e a árvore de origem não é
 * recarregada (o documento novo está em outro processo).
 */

import { h } from "@comum/ui/dom";
import { copiarDocumentoPara } from "@nucleo/dominio/documento";
import type { Sei } from "@nucleo/sei";
import { mensagemDeErro } from "../comum";
import type { ContextoProcesso } from "../contexto";
import { abrirDialogo, botaoPrimario, campo, rodape } from "../modais/comum";

export interface DepsCopiarPara {
  /** Onde o modal abre (o mesmo par `topo`/`doc` dos outros modais). */
  ctx: Pick<ContextoProcesso, "topo" | "doc">;
  sei: Sei;
  /** Protocolo do processo da tela (a origem). */
  protocoloDaTela: string;
  copiar?: typeof copiarDocumentoPara;
  abrirAba?: (url: string) => void;
}

const soDigitos = (t: string) => t.replace(/\D/g, "");

export async function abrirCopiarPara(d: DepsCopiarPara, documento: { numero: string; titulo: string }): Promise<void> {
  const copiar = d.copiar ?? copiarDocumentoPara;
  const abrirAba =
    d.abrirAba ??
    ((url: string) => {
      d.ctx.doc.defaultView?.open(url, "_blank", "noopener");
    });

  const campoDestino = h("input", {
    type: "text",
    class: "spro-campo",
    "aria-label": "Processo de destino",
    placeholder: "Número do processo (ex.: 00000.000000/2026-00)",
    autocomplete: "off",
  });
  const botaoCopiar = botaoPrimario("Copiar", () => void copiarAgora());
  const dlg = abrirDialogo(d.ctx, {
    titulo: "Copiar documento para outro processo",
    icone: "copiar",
    largura: 480,
    conteudo: [
      h("p", { class: "spro-p-campo-dica" }, documento.titulo),
      campo("Processo de destino", campoDestino),
      rodape(botaoCopiar),
    ],
  });
  let ocupado = false;

  campoDestino.addEventListener("keydown", (e) => {
    if ((e as KeyboardEvent).key === "Enter") {
      e.preventDefault();
      void copiarAgora();
    }
  });

  async function copiarAgora(): Promise<void> {
    if (ocupado) return;
    const destino = campoDestino.value.trim();
    if (!destino) return dlg.erro("Informe o processo de destino.");
    const igual = destino === d.protocoloDaTela || (soDigitos(destino) !== "" && soDigitos(destino) === soDigitos(d.protocoloDaTela));
    if (igual) return dlg.erro("Para copiar no mesmo processo, use Duplicar documento.");
    dlg.erro("");
    ocupado = true;
    dlg.travar(true);
    botaoCopiar.disabled = true;
    botaoCopiar.textContent = "Copiando...";
    try {
      const r = await copiar(d.sei, documento.numero, destino, { aplicar: true });
      const dados = (r.dados ?? {}) as { numero?: string; protocoloDestino?: string; linkProcessoDestino?: string };
      const proc = dados.protocoloDestino || destino;
      const texto = `Documento copiado para o processo ${proc}${dados.numero ? ` (nº SEI ${dados.numero})` : ""}.`;
      const link = dados.linkProcessoDestino;
      const abrir = link ? botaoPrimario("Abrir processo de destino", () => abrirAba(link)) : null;
      dlg.corpo.replaceChildren(h("p", { role: "status" }, texto), rodape(...(abrir ? [abrir] : [])));
      abrir?.focus({ preventScroll: true });
      ocupado = false;
      dlg.travar(false);
    } catch (e) {
      ocupado = false;
      dlg.travar(false);
      botaoCopiar.disabled = false;
      botaoCopiar.textContent = "Copiar";
      dlg.erro(mensagemDeErro(e));
    }
  }
}
