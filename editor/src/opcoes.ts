/**
 * Opcoes do usuario lidas NA PAGINA (o bundle do editor roda no mundo da pagina, sem `chrome.*`).
 * O legado grava o perfil em `localStorage.configBasePro` (JSON de perfis com `configGeral:[{name,value}]`).
 * Duas regras, as mesmas do `sei-functions-pro.js`:
 *  - `checkOpcao`  (checkConfigValue):  opcao ausente conta como LIGADA; so `false`/0/"" desliga;
 *  - `verifyOpcao` (verifyConfigValue): opcao ausente conta como DESLIGADA; so `true`/1/"1" liga.
 */

import { consultasBloqueadas, prefixoCitacao } from "@comum/opcoes/documento";
import { opcaoLegadaLigada, opcaoLegadaMarcada, valorOpcaoLegada } from "@comum/opcoes/legadas";
import { lerOpcaoPro } from "@comum/opcoes/pro";

type Armazem = Pick<Storage, "getItem">;

/** Conteudo bruto de `configBasePro` (string JSON) ou null quando nao ha nada legivel. */
export function lerConfigBase(armazem: Armazem = localStorage): unknown {
  try {
    return armazem.getItem("configBasePro");
  } catch {
    return null;
  }
}

export function checkOpcao(nome: string, armazem: Armazem = localStorage): boolean {
  return opcaoLegadaLigada(lerConfigBase(armazem), nome);
}

export function verifyOpcao(nome: string, armazem: Armazem = localStorage): boolean {
  return opcaoLegadaMarcada(lerConfigBase(armazem), nome);
}

/** O `localStorage` da janela; armazenamento bloqueado vira vazio (o editor abre com os padroes). */
function armazemDa(win: Window): Armazem {
  try {
    return win.localStorage ?? { getItem: () => null };
  } catch {
    return { getItem: () => null };
  }
}

/** O `getConfigValue`: o valor gravado; falso (`undefined`) quando ausente ou ilegivel. */
export function valorOpcao(c: { win: Window }, nome: string): unknown {
  return valorOpcaoLegada(lerConfigBase(armazemDa(c.win)), nome);
}

/** O prefixo das referencias a documento (`getCitacaoDoc`). */
export function citacaoDoc(c: { win: Window }): string {
  return prefixoCitacao(String(valorOpcao(c, "citacaodoc") ?? ""));
}

/** A opcao `citacaodoc_4`: o titulo do documento vai junto mesmo sem numero SEI. */
export function citaPorTitulo(c: { win: Window }): boolean {
  return valorOpcao(c, "citacaodoc") === "citacaodoc_4";
}

/** O `getOptionsPro`, so leitura (sem a migracao da chave solta). */
export function opcaoPro(c: { win: Window }, nome: string): unknown {
  return lerOpcaoPro(armazemDa(c.win), nome);
}

/** SEI 4+: o menu lateral na pagina ou o `optionsPro.isNewSEI` que o SEI Pro gravou (no editor vale o segundo). */
export function seiNovo(c: { win: Window; doc: Document }): boolean {
  return !!c.doc.querySelector("#divInfraSidebarMenu ul#infraMenu") || !!opcaoPro(c, "isNewSEI");
}

/** O `checkHostLimit`: consultas adicionais bloqueadas (`nome` = `short_name` do manifest). */
export function limiteDoHost(c: { win: Window; nome?: string }): boolean {
  return consultasBloqueadas(lerConfigBase(armazemDa(c.win)), c.win.location?.host ?? "", c.nome ?? "");
}
