/**
 * Tipos das APIs de extensão que este projeto usa.
 *
 * Declarados à mão em vez de trazer `@types/chrome`: são poucos membros, e o
 * pacote completo custaria dezenas de milhares de linhas de definição para
 * cobrir APIs que a extensão nem pede permissão para usar. Se um dia o uso
 * crescer, trocar por ele é direto.
 */

declare namespace chrome {
  /** So o tipo que `@comum/opcoes/legadas` cita; a ponte nao usa `chrome.storage`. */
  namespace storage {
    interface StorageArea {
      get(chave: string): Promise<Record<string, unknown>>;
      set(itens: Record<string, unknown>): Promise<void>;
    }
    const sync: StorageArea;
  }

  namespace runtime {
    interface Port {
      name: string;
      postMessage(mensagem: unknown): void;
      disconnect(): void;
      onMessage: {
        addListener(ouvinte: (mensagem: unknown, porta: Port) => void): void;
      };
      onDisconnect: {
        addListener(ouvinte: (porta: Port) => void): void;
      };
    }

    function connect(info?: { name?: string }): Port;
    function getURL(caminho: string): string;
    /** So os campos que esta pagina le (nome e icones do produto). */
    function getManifest(): { name?: string; short_name?: string; icons?: Record<string, string> };

    const onConnect: {
      addListener(ouvinte: (porta: Port) => void): void;
    };

    /** Presente quando a última chamada falhou. Ler limpa o estado. */
    const lastError: { message?: string } | undefined;
  }

  namespace storage {
    interface Area {
      get(chaves?: string | string[] | Record<string, unknown> | null): Promise<Record<string, unknown>>;
      set(itens: Record<string, unknown>): Promise<void>;
      remove(chaves: string | string[]): Promise<void>;
    }
    const local: Area;
    const sync: Area;

    const onChanged: {
      addListener(
        ouvinte: (
          mudancas: Record<string, { oldValue?: unknown; newValue?: unknown }>,
          area: string,
        ) => void,
      ): void;
    };
  }
}

/** O Firefox expõe a mesma superfície sob `browser`. */
declare const browser: typeof chrome | undefined;
