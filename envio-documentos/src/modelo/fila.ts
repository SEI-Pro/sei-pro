/**
 * A fila de arquivos do envio: ordem, remoção, tipo lembrado por arquivo e andamento de cada um. Sem DOM e sem rede:
 * a janela só desenha o que está aqui, e o executor só atualiza o estado.
 */

export type EstadoItem = "espera" | "enviando" | "ok" | "erro" | "cancelado" | "incerto";

export interface ItemFila {
  id: number;
  arquivo: File;
  /** Tipo (id do `selSerie`) já decidido para este arquivo; vale em todos os processos da mesma fila. */
  tipoId?: string;
  estado: EstadoItem;
  /** Texto do resultado ou do erro do último envio. */
  mensagem?: string;
  /** Fração enviada (0 a 1) enquanto sobe. */
  progresso: number;
}

export class Fila {
  private lista: ItemFila[] = [];
  private proximo = 1;

  get itens(): readonly ItemFila[] {
    return this.lista;
  }

  get tamanho(): number {
    return this.lista.length;
  }

  adicionar(arquivos: Iterable<File>): ItemFila[] {
    const novos: ItemFila[] = [];
    for (const arquivo of arquivos) novos.push({ id: this.proximo++, arquivo, estado: "espera", progresso: 0 });
    this.lista.push(...novos);
    return novos;
  }

  remover(id: number): void {
    this.lista = this.lista.filter((i) => i.id !== id);
  }

  /** Move um item `delta` posições (negativo sobe). Fora dos limites, não faz nada. */
  mover(id: number, delta: number): void {
    const de = this.lista.findIndex((i) => i.id === id);
    const para = de + delta;
    if (de < 0 || para < 0 || para >= this.lista.length) return;
    const [item] = this.lista.splice(de, 1);
    if (item) this.lista.splice(para, 0, item);
  }

  /** Arrastar e soltar: põe `id` na posição que `alvo` ocupa. */
  colocarNo(id: number, alvo: number): void {
    const de = this.lista.findIndex((i) => i.id === id);
    const para = this.lista.findIndex((i) => i.id === alvo);
    if (de < 0 || para < 0 || de === para) return;
    const [item] = this.lista.splice(de, 1);
    if (item) this.lista.splice(para, 0, item);
  }

  item(id: number): ItemFila | undefined {
    return this.lista.find((i) => i.id === id);
  }

  /** Volta os que falharam ou foram cancelados para a espera (novo processo da fila ou nova tentativa). */
  reiniciar(): void {
    for (const i of this.lista) {
      // "incerto": o documento pode já existir; só o usuário, depois de conferir a árvore, decide reenviar (remove e adiciona).
      if (i.estado !== "ok" && i.estado !== "incerto") {
        i.estado = "espera";
        i.progresso = 0;
        i.mensagem = undefined;
      }
    }
  }

  /** Para o próximo processo da fila: todos voltam à espera, o tipo escolhido fica. */
  reiniciarTodos(): void {
    for (const i of this.lista) {
      i.estado = "espera";
      i.progresso = 0;
      i.mensagem = undefined;
    }
  }
}

/** "1,5 MB", "230 KB", "12 B": como o usuário lê o tamanho do arquivo. */
export function formatarBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const unidades = ["KB", "MB", "GB"];
  let valor = bytes / 1024;
  let u = 0;
  while (valor >= 1024 && u < unidades.length - 1) {
    valor /= 1024;
    u++;
  }
  const texto = valor >= 100 || Number.isInteger(valor) ? String(Math.round(valor)) : valor.toFixed(1).replace(".", ",");
  return `${texto} ${unidades[u]}`;
}
