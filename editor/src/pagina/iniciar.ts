import type { Falha } from "../recursos/instalar";
import type { Contexto } from "../recursos/tipos";

/** O que roda quando o editor fica pronto: os `iniciar` dos recursos e, depois, o nucleo. */
export interface PassosDoEditorPronto {
  recursos(): Falha[];
  nucleo(): void;
}

/**
 * Espera o editor (`waitReady`) e roda os passos. Cada etapa tem o seu `catch`: so a espera esgotada vira "editor nao
 * detectado"; uma excecao dentro do nucleo e registrada como falha do nucleo (antes caia no mesmo `catch` e se passava
 * por editor ausente).
 */
export function iniciarQuandoPronto(c: Contexto, passos: PassosDoEditorPronto, espera = 20000): Promise<void> {
  return c.adaptador.waitReady(espera).then(
    () => {
      try {
        for (const f of passos.recursos()) console.warn(`[SEIPro] recurso ${f.id} falhou ao iniciar:`, f.erro);
      } catch (e) {
        console.warn("[SEIPro] recursos falharam ao iniciar:", e);
      }
      try {
        passos.nucleo();
      } catch (e) {
        console.warn("[SEIPro] nucleo falhou ao iniciar:", e);
      }
    },
    (e) => console.warn("[SEIPro] editor nao detectado:", e),
  );
}
