/**
 * A gravação das opções do SEI Pro no `storage.sync`: aviso antes de estourar o item e erro do navegador que não passa
 * calado. O recorte de credenciais antes do `localStorage` do SEI, que era conferido aqui sobre o `init.js`, agora é
 * do `ponte-config/` e é conferido lá.
 */

import { armazemSync, LIMITE_ITEM_SYNC, medirEspaco, mensagemEstouro } from "../../opcoes-pagina/src/armazenamento";
import { checar, secao } from "./util";

export async function verificarOpcoesSync(): Promise<void> {
  // Desde a pagina de opcoes nova (opcoes-pagina/, 10/10/2026), options.js e um
  // bundle gerado: as duas garantias abaixo vivem em opcoes-pagina/src/armazenamento.ts.
  secao("opcoes: aviso antes de estourar o item do sync");
  {
    checar("limite do item e o do navegador", LIMITE_ITEM_SYNC === 8192);
    checar("configuracao pequena passa", medirEspaco(JSON.stringify({ a: 1 })).estado === "ok");
    const quase = JSON.stringify("x".repeat(7000));
    checar("a 85% apenas avisa, mas deixa salvar", medirEspaco(quase).estado === "perto");
    const grande = JSON.stringify("x".repeat(9000));
    const medida = medirEspaco(grande);
    checar("acima do limite do item, NAO deixa salvar", medida.estado === "estoura");
    checar("e explica ao usuario, com o tamanho", /espaço/.test(mensagemEstouro(medida.tamanho)) && mensagemEstouro(medida.tamanho).includes("8192"));
  }

  secao("opcoes: o erro do navegador nao passa calado");
  {
    const api = (erro?: string) => ({
      runtime: erro ? { lastError: { message: erro } } : {},
      storage: {
        sync: {
          get: (_c: Record<string, unknown>, cb: (i: Record<string, unknown>) => void) => cb({}),
          set: (_i: Record<string, unknown>, cb: () => void) => cb(),
        },
      },
    });
    let motivo = "";
    try {
      await armazemSync(api("QUOTA_BYTES quota exceeded")).gravar("x");
    } catch (e) {
      motivo = (e as Error).message;
    }
    checar("com erro, a gravacao falha (quem chama para ali)", motivo !== "");
    checar("e o usuario ve o motivo", /QUOTA_BYTES/.test(motivo), motivo);
    let falhou = false;
    await armazemSync(api())
      .gravar("x")
      .catch(() => {
        falhou = true;
      });
    checar("sem erro, segue o fluxo", !falhou);
  }
}
