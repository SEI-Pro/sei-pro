/** Apoio comum aos testes da ponte (verificar-ponte e verificar-ponte-abas). */

// biome-ignore lint/suspicious/noExplicitAny: fakes de teste
export type Qualquer = any;

export class StorageFalso {
  mapa = new Map<string, string>();
  get length() {
    return this.mapa.size;
  }
  key(i: number) {
    return Array.from(this.mapa.keys())[i] ?? null;
  }
  getItem(k: string) {
    return this.mapa.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    this.mapa.set(k, String(v));
  }
  removeItem(k: string) {
    this.mapa.delete(k);
  }
  clear() {
    this.mapa.clear();
  }
}

export class JanelaFalsa {
  closed = false;
  document = {};
  private ouvintes = new Map<string, Set<(e: { persisted?: boolean }) => void>>();
  addEventListener(tipo: string, fn: (e: { persisted?: boolean }) => void) {
    if (!this.ouvintes.has(tipo)) this.ouvintes.set(tipo, new Set());
    this.ouvintes.get(tipo)?.add(fn);
  }
  removeEventListener(tipo: string, fn: (e: { persisted?: boolean }) => void) {
    this.ouvintes.get(tipo)?.delete(fn);
  }
  disparar(tipo: string, e: { persisted?: boolean } = {}) {
    for (const fn of [...(this.ouvintes.get(tipo) ?? [])]) fn({ ...e });
  }
}

/**
 * Espera a condicao (as portas entregam em outra tarefa). Conta voltas, nao milissegundos: no verificar.ts os
 * outros arquivos de teste rodam no mesmo processo e podem prender o laco de eventos por mais de um segundo.
 */
export async function ate(cond: () => boolean, rotulo: string, voltas = 2000): Promise<void> {
  for (let i = 0; !cond(); i++) {
    if (i >= voltas) throw new Error(`tempo esgotado: ${rotulo}`);
    await new Promise((r) => setTimeout(r, 1));
  }
}
/** Deixa passar algumas tarefas (para afirmar que algo NAO aconteceu). */
export const folga = () => new Promise((r) => setTimeout(r, 30));

export function capturarWarn(): { avisos: string[]; restaurar: () => void } {
  const original = console.warn;
  const avisos: string[] = [];
  console.warn = (...a: unknown[]) => void avisos.push(a.join(" "));
  return {
    avisos,
    restaurar: () => {
      console.warn = original;
    },
  };
}
