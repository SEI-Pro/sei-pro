/**
 * Hipóteses legais do órgão para a página de opções (opção `newdocsigilo`, "Hipótese legal do documento").
 *
 * A página de opções roda isolada do SEI e não tem como pedir a lista: ela só lê `chrome.storage.local.listasSei[host]`
 * (`opcoes-pagina/src/listas.ts`). Quem grava é este módulo, ao ler o formulário "Consultar/Alterar Processo" que o painel
 * do processo já baixa (`consultarDaArvore`, gancho `aoLerFormulario`): nenhuma requisição para o formulário, só os 2 POST
 * do combo de hipóteses do próprio SEI (nível 1 = Restrito, 2 = Sigiloso), pelo link que a tela assinou, no máximo a cada
 * 12 h por endereço do SEI.
 *
 * Porte de `registrarHipotesesParaOpcoesPro` (`sei-functions-pro.js`, mundo da página, que entregava a lista por
 * `postMessage`) e do content script legado `ouvirListasSeiPro`, que a reduzia e gravava. Aqui o content script grava direto, com
 * as mesmas reduções: até 300 itens, `id` até 20 caracteres, `nome` até 300, `nivel` 1 ou 2. Lista vazia não grava nem marca
 * o horário (a próxima leitura tenta de novo). Diferença de propósito: a marca das 12 h é o `atualizadoEm` gravado (o legado
 * usava `localStorage.hipotesesOpcoesPro_ts` da origem e a marcava antes de pedir); leituras simultâneas no mesmo quadro
 * são barradas por um trinco em memória.
 */

import { hipotesesDoFormulario } from "@nucleo/dominio/escrita";
import type { Formulario } from "@nucleo/formulario/formulario";
import type { Sei } from "@nucleo/sei";
import { consultasBloqueadas } from "./nativos";

export const INTERVALO_HIPOTESES = 12 * 60 * 60 * 1000;
const MAX_ITENS = 300;
const MAX_ID = 20;
const MAX_NOME = 300;

export interface HipoteseGuardada {
  id: string;
  nome: string;
  nivel: 1 | 2;
}

interface ListaGuardada {
  hipoteses: HipoteseGuardada[];
  atualizadoEm: number;
}

/** Hosts com leitura em andamento neste quadro (o painel e o título podem pedir os metadados quase juntos). */
const emCurso = new Set<string>();

async function lerListas(): Promise<Record<string, unknown>> {
  const { listasSei } = (await chrome.storage.local.get({ listasSei: {} })) as { listasSei?: unknown };
  return listasSei && typeof listasSei === "object" ? { ...(listasSei as Record<string, unknown>) } : {};
}

function recente(registro: unknown, agora: number): boolean {
  const em = (registro as Partial<ListaGuardada> | null)?.atualizadoEm;
  return typeof em === "number" && agora - em < INTERVALO_HIPOTESES;
}

/**
 * Lê as hipóteses legais pelo formulário já baixado e grava em `chrome.storage.local.listasSei[host]`. Sai sem pedir nada
 * quando a lista do host tem menos de 12 h. Uma falha de rede num nível não descarta o outro (como o `always` do legado).
 */
export async function atualizarHipoteses(sei: Sei, form: Formulario, host: string, agora: number): Promise<void> {
  if (emCurso.has(host)) return;
  emCurso.add(host);
  try {
    if (recente((await lerListas())[host], agora)) return;
    const respostas = await Promise.allSettled([hipotesesDoFormulario(sei, form, "1"), hipotesesDoFormulario(sei, form, "2")]);
    const hipoteses: HipoteseGuardada[] = [];
    respostas.forEach((r, i) => {
      if (r.status !== "fulfilled") return;
      const nivel = i === 1 ? 2 : 1;
      for (const o of r.value) {
        const id = String(o.id ?? "").trim();
        const nome = String(o.texto ?? "").trim();
        if (id && nome && hipoteses.length < MAX_ITENS) hipoteses.push({ id: id.slice(0, MAX_ID), nome: nome.slice(0, MAX_NOME), nivel });
      }
    });
    if (!hipoteses.length) return;
    // Relê na hora de gravar: outro endereço do SEI pode ter gravado no meio tempo.
    const listas = await lerListas();
    listas[host] = { hipoteses, atualizadoEm: agora } satisfies ListaGuardada;
    await chrome.storage.local.set({ listasSei: listas });
  } finally {
    emCurso.delete(host);
  }
}

export interface DepsGancho {
  sei: Sei;
  host: string;
  /** `dataValues` do `chrome.storage.sync` (as opções do legado). */
  dataValues: unknown;
  /** `short_name` do manifesto (o bloqueio de fábrica por host só vale no "SEI Pro"). */
  namespace: string;
  agora?: () => number;
}

/**
 * O gancho para `consultarDaArvore`, ou `undefined` com as consultas adicionais bloqueadas (`consultasBloqueadas`, a regra
 * do `checkHostLimit`): o legado também não lia as hipóteses sem a consulta do processo. Dispara e esquece: não devolve a
 * promessa (a leitura principal não espera) e engole qualquer erro.
 */
export function ganchoDeHipoteses(d: DepsGancho): ((form: Formulario) => void) | undefined {
  if (consultasBloqueadas(d.dataValues, d.host, d.namespace)) return undefined;
  const agora = d.agora ?? Date.now;
  return (form) => {
    atualizarHipoteses(d.sei, form, d.host, agora()).catch(() => {
      // acessório: sem a lista, a página de opções mostra o aviso "Abra um processo no SEI para carregar a lista"
    });
  };
}
