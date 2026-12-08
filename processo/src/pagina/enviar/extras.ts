/**
 * Extras da tela "Enviar Processo": "Remover marcadores" e "Remover atribuição" (escritos no SEI ANTES do envio nativo,
 * pelo núcleo) e "Reabrir processo em data certa" (só no SEI 3; o 4.1 e o 5 têm a reabertura programada nativa).
 * O quadro do Enviar navega ao enviar: por isso o `submit` é segurado e o envio nativo é refeito depois das escritas.
 * As caixas novas não têm `name`: não vão no POST do SEI.
 */
import { atribuirProcesso, removerMarcadores } from "@nucleo/dominio/acoesProcesso";
import { mostrarAviso } from "@comum/ui/aviso";
import { quadroDaArvoreDoTopo } from "../aviso/ligar";
import { mensagemDeErro } from "../comum";
import { segurarEnvio, seiDaArvoreDoTopo, topoDe } from "../quadro/escrita";
import { pedirReabertura } from "../quadro/ponteReabrir";
import { idProcedimentoDoEnviar } from "./unidadesArroba";

export interface OpcoesExtras {
  /** A opção "reaberturaprogramada" do SEI Pro. */
  reaberturaProgramada: boolean;
  /** Para teste: devolve o núcleo ancorado na árvore do topo. */
  seiDoTopo?: typeof seiDaArvoreDoTopo;
  /** Para teste: refaz o envio nativo. */
  reenviar?: Parameters<typeof segurarEnvio>[1]["reenviar"];
  /** Para teste: aviso de espera e pergunta. */
  mostrarAguarde?: Parameters<typeof segurarEnvio>[1]["mostrarAguarde"];
  perguntar?: Parameters<typeof segurarEnvio>[1]["perguntar"];
  /** Para teste: o id do processo do formulário (o padrão lê o `id_procedimento` do endereço do quadro). */
  idDoEnviar?: () => string;
  /** Para teste: o aviso ao usuário quando o quadro da árvore não atende o pedido de reabertura. */
  avisar?: (texto: string) => void;
  /** Para teste: as duas escritas do núcleo. */
  nucleo?: { atribuirProcesso: typeof atribuirProcesso; removerMarcadores: typeof removerMarcadores };
}

export const AVISO_SEM_PONTE = "Não foi possível abrir o acompanhamento especial para reabrir o processo. Use o Acompanhamento Especial do processo, na árvore.";

function avisoNoTopo(janela: Window | null): (texto: string) => void {
  return (texto) => {
    try {
      if (janela) mostrarAviso(topoDe(janela).document, texto, undefined, 8000);
    } catch {
      /* sem onde mostrar: o console já registrou */
    }
  };
}

export const ID_REMOVER_MARCADORES = "chkSinRemoverMarcadores";
export const ID_REMOVER_ATRIBUICAO = "chkSinRemoverAtribuicao";
export const ID_REABRIR = "chkSinReabrirProcesso";

/**
 * Uma caixa igual à nativa `chkSinRemoverAnotacoes` (a marcação muda com a versão: `infraCheckboxDiv`/`infraCheckboxInput`
 * no 4.1 e no 5, `infraCheckbox` solto no 3), sem `name`.
 */
function criarCaixa(doc: Document, nativa: HTMLInputElement, id: string, rotulo: string): { caixa: HTMLInputElement; el: HTMLElement } {
  const envolucro = doc.createElement("span");
  envolucro.setAttribute("style", "margin: 0 10px; display: inline-block;");
  const paiNativo = nativa.parentElement;
  let caixa: HTMLInputElement;
  if (paiNativo?.classList.contains("infraCheckboxDiv")) {
    const copia = paiNativo.cloneNode(true) as HTMLElement;
    caixa = copia.querySelector("input") as HTMLInputElement;
    for (const l of Array.from(copia.querySelectorAll("label"))) l.setAttribute("for", id);
    envolucro.append(copia);
  } else {
    caixa = doc.createElement("input");
    caixa.className = nativa.className || "infraCheckbox";
    envolucro.append(caixa);
  }
  caixa.setAttribute("type", "checkbox");
  caixa.id = id;
  caixa.removeAttribute("name");
  caixa.removeAttribute("checked");
  caixa.checked = false;
  const texto = doc.createElement("label");
  texto.id = `lbl${id.slice(3)}`;
  texto.setAttribute("for", id);
  texto.className = "infraLabelCheckbox";
  texto.textContent = rotulo;
  envolucro.append(texto);
  return { caixa, el: envolucro };
}

/** Injeta as caixas no Enviar Processo e liga a trava do envio. */
export async function ligarExtrasDoEnviar(doc: Document, o: OpcoesExtras): Promise<void> {
  const div = doc.getElementById("divSinRemoverAnotacoes");
  const nativa = doc.getElementById("chkSinRemoverAnotacoes") as HTMLInputElement | null;
  const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement | null;
  if (!div || !nativa) return;
  if (doc.getElementById(ID_REMOVER_MARCADORES)) return;
  const janela = doc.defaultView;

  const conteudo = doc.createElement("span");
  conteudo.id = "divSinRemoveAttributes";
  conteudo.setAttribute("style", "margin: 0 10px; display: inline-block;");
  const marcadores = criarCaixa(doc, nativa, ID_REMOVER_MARCADORES, "Remover marcadores");
  const atribuicao = criarCaixa(doc, nativa, ID_REMOVER_ATRIBUICAO, "Remover atribuição");
  conteudo.append(marcadores.el, atribuicao.el);

  // Sem os campos nativos de reabertura (SEI 3), a caixa pede ao quadro da árvore o modal do acompanhamento especial.
  if (o.reaberturaProgramada && !doc.getElementById("txtPrazoReaberturaProgramada")) {
    const reabrir = criarCaixa(doc, nativa, ID_REABRIR, "Reabrir processo em data certa");
    reabrir.caixa.addEventListener("change", () => {
      if (!reabrir.caixa.checked) return;
      const quadro = janela ? quadroDaArvoreDoTopo(topoDe(janela).document) : null;
      if (!quadro || !pedirReabertura(quadro)) {
        // Sem a ponte (o quadro da árvore não a ligou, por exemplo com todos os recursos da árvore desligados nas opções): o usuário
        // precisa saber, a caixa não pode só se desmarcar.
        console.warn("[SEI Pro] reabertura: o quadro da árvore não atendeu o pedido.");
        (o.avisar ?? avisoNoTopo(janela))(AVISO_SEM_PONTE);
      }
      // Funciona como botão: marcar de novo reabre o modal.
      reabrir.caixa.checked = false;
    });
    conteudo.append(reabrir.el);
  }
  div.append(conteudo);

  // Cosmético do legado: a lista de unidades mostra todas as opções depois de digitar.
  const txt = doc.getElementById("txtUnidade");
  const ajustar = () => {
    const sel = doc.getElementById("selUnidades");
    if (sel) sel.setAttribute("size", String(sel.querySelectorAll("option").length));
  };
  txt?.addEventListener("blur", ajustar);
  txt?.addEventListener("keypress", ajustar);

  if (!form || !janela) return;
  const seiDoTopo = o.seiDoTopo ?? seiDaArvoreDoTopo;
  const escrever = o.nucleo ?? { atribuirProcesso, removerMarcadores };
  segurarEnvio(form, {
    precisa: () => marcadores.caixa.checked || atribuicao.caixa.checked,
    aguarde: "Removendo marcadores e atribuição antes de enviar...",
    tituloFalha: "Não foi possível concluir antes do envio",
    rotuloSeguir: "Enviar mesmo assim",
    reenviar: o.reenviar,
    mostrarAguarde: o.mostrarAguarde,
    perguntar: o.perguntar,
    antes: async (sinal) => {
      const querMarcadores = marcadores.caixa.checked;
      const querAtribuicao = atribuicao.caixa.checked;
      const falhas: string[] = [];
      // O que já foi escrito: se algo falhar, o usuário precisa saber que isto não será desfeito ao voltar.
      const feitos: string[] = [];
      const ancora = await seiDoTopo(janela).catch(() => null);
      if (!ancora) {
        if (querAtribuicao) falhas.push("Remover atribuição: a árvore do processo não está disponível.");
        if (querMarcadores) falhas.push("Remover marcadores: a árvore do processo não está disponível.");
        return falhas;
      }
      const { sei, arv } = ancora;
      // A árvore do topo pode ser de outro processo (o usuário navegou): não escreve no que não é o do formulário.
      const idDoEnviar = (o.idDoEnviar ?? (() => idProcedimentoDoEnviar(janela)))();
      if (idDoEnviar && arv.idProcedimento !== idDoEnviar) {
        if (querAtribuicao) falhas.push("Remover atribuição: A árvore na tela não é deste processo.");
        if (querMarcadores) falhas.push("Remover marcadores: A árvore na tela não é deste processo.");
        return falhas;
      }
      // Primeiro a atribuição, depois os marcadores (a ordem do legado).
      if (querAtribuicao) {
        try {
          const r = await escrever.atribuirProcesso(sei, arv.protocolo, null, { aplicar: true, sinal });
          if (r.aplicado) feitos.push("A atribuição já foi removida.");
        } catch (e) {
          falhas.push(`Remover atribuição: ${mensagemDeErro(e)}`);
        }
      }
      if (querMarcadores) {
        try {
          const r = await escrever.removerMarcadores(sei, arv.protocolo, { aplicar: true, sinal });
          if (r.aplicado) feitos.push("Os marcadores já foram removidos.");
        } catch (e) {
          falhas.push(`Remover marcadores: ${mensagemDeErro(e)}`);
        }
      }
      return falhas.length ? [...falhas, ...feitos] : falhas;
    },
  });
}
