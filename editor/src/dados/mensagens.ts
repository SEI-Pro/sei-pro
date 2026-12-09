/** Campo das mensagens entre o lado isolado (que le o storage) e o mundo da pagina (que entrega os dados ao editor). */
export const CAMPO_MENSAGEM = "seiProEditorDados";

export type Pedido = { seiProEditorDados: "pedir" };
export type Entrega<T> = { seiProEditorDados: "dados"; dados: T };
