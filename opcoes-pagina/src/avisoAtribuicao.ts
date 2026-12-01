/**
 * Aviso de processo atribuido: pede as permissoes opcionais ao ligar a chave e confere a faixa de horario ao salvar.
 * A leitura e o aviso em si ficam no content script e no background.
 */
import { faixaValida, OPCOES_AVISO } from "@comum/opcoes/avisoAtribuicao";

const MSG_SEM_PERMISSAO = "Sem permissão para notificações, o aviso de atribuição não funciona.";
const MSG_FAIXA = "A faixa do aviso de atribuição deve ter no máximo 10 horas, com o fim depois do início.";
const PERMISSOES = ["notifications", "idle"];

/** Ao marcar a chave, pede notificacoes e ociosidade; negado ou com erro, desmarca e avisa. */
export function ligarPermissaoAviso(
  raiz: ParentNode,
  pedir: (permissoes: string[]) => Promise<boolean>,
  avisar: (msg: string) => void,
): void {
  const chave = raiz.querySelector<HTMLInputElement>(`#itemConfigGeral_${OPCOES_AVISO.ligado}`);
  if (!chave) return;
  chave.addEventListener("change", async () => {
    if (!chave.checked) return;
    let concedido = false;
    try {
      concedido = await pedir(PERMISSOES);
    } catch {
      concedido = false;
    }
    if (concedido) return;
    chave.checked = false;
    const Ev = (chave.ownerDocument.defaultView as unknown as { Event: typeof Event } | null)?.Event ?? Event;
    chave.dispatchEvent(new Ev("change", { bubbles: true }));
    avisar(MSG_SEM_PERMISSAO);
  });
}

/** Mensagem de erro se a chave esta ligada e a faixa e invalida; senao null. Sem horas gravadas valem os padroes (8h as 18h). */
export function conferirFaixaAviso(itens: Array<{ name: string; value: unknown }>): string | null {
  const valor = (nome: string) => itens.find((i) => i.name === nome)?.value;
  if (valor(OPCOES_AVISO.ligado) !== true) return null;
  const hora = (nome: string, padrao: number) => {
    const v = valor(nome);
    return v === undefined || v === "" ? padrao : Number(v);
  };
  return faixaValida(hora(OPCOES_AVISO.inicio, 8), hora(OPCOES_AVISO.fim, 18)) ? null : MSG_FAIXA;
}
