/**
 * Onde a configuração do Agente fica no `chrome.storage.local` e o que ela tem
 * de fábrica. Fora do `main.ts` para quem só lê ou grava a configuração (a
 * sincronia por arquivo) não carregar o painel inteiro junto.
 */

import { modoModulo } from "../motor/orgao";
import { MODELO_PADRAO, type ModeloDisponivel } from "../motor/provedor";
import { SEM_LIMITE } from "./gasto";
import type { Config } from "./main";

export const CHAVE_CONFIG = "agenteIA_config";

/** A configuração de fábrica; o que está guardado vai por cima. */
export function configPadrao(): Config {
  return {
    reais: true,
    guardar: true,
    dias: 30,
    servico: "openrouter",
    url: "",
    chave: "",
    modelo: MODELO_PADRAO,
    nomes: true,
    cnpj: false,
    ajustes: {},
    instrucoes: "",
    limites: SEM_LIMITE,
    cache: true,
    memoria: true,
    modeloAuxiliar: "",
  };
}

/** O que a regra do modo módulo mexe; serve à config do painel e à do Estúdio de Fluxo. */
type ConfigDoServico = Pick<Config, "servico" | "url" | "chave" | "modelo" | "modeloAuxiliar">;

/**
 * Modo módulo (`SEIPRO_MODULO` definido): a IA é SEMPRE a do órgão, pelo
 * repasse do servidor, sem endereço nem chave no navegador. Vale para toda
 * config lida — do storage, do `sync`, do arquivo de backup, de outra janela —
 * e para a que o painel grava, então chave alguma vai ao storage no módulo.
 *
 * O modelo fica se estiver na lista do órgão (`/models`); fora dela, vira o
 * padrão do órgão (e o auxiliar, o auxiliar do órgão). Sem a lista ainda, o
 * modelo fica como está até ela chegar.
 *
 * Fora do módulo devolve o MESMO objeto: a extensão não muda em nada.
 */
export function aplicarModoModulo<C extends ConfigDoServico>(cfg: C, modelos?: readonly ModeloDisponivel[] | null, modulo: boolean = modoModulo()): C {
  if (!modulo) return cfg;
  const c: C = { ...cfg, servico: "orgao", url: "", chave: "" };
  if (!modelos?.length) return c;
  const ids = new Set(modelos.map((m) => m.id));
  const auxiliar = modelos.find((m) => m.auxiliar)?.id ?? "";
  if (!ids.has(c.modelo)) {
    const padrao = modelos.find((m) => m.padrao)?.id ?? modelos[0].id;
    return { ...c, modelo: padrao, modeloAuxiliar: ids.has(c.modeloAuxiliar) ? c.modeloAuxiliar : auxiliar };
  }
  // Auxiliar vazio = "o mesmo da conversa", escolha do usuário.
  if (c.modeloAuxiliar && !ids.has(c.modeloAuxiliar)) return { ...c, modeloAuxiliar: auxiliar };
  return c;
}
