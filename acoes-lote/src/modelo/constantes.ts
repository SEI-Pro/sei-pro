/** Canal de mensagens entre a pagina do SEI e o iframe da janela. */
export const CANAL_ACOES_LOTE = "spro-acoes-lote";
/** Evento disparado no documento do SEI para abrir a janela de Acoes em Lote (o menu da arvore e a barra do documento o disparam). */
export const EVENTO_ABRIR = "spro-acoes-lote-abrir";
/** Atributo posto no <html> pelo content script, para a barra do documento saber que o pacote esta ativo. */
export const ATRIBUTO_ATIVO = "data-seipro-acoes-lote";
/** Prefixo das chaves em chrome.storage.local: uma chave por entidade. */
export const PREFIXO_STORAGE = "acoes-lote/";
