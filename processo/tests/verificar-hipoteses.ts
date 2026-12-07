/**
 * Hipóteses legais para a página de opções (porte de `registrarHipotesesParaOpcoesPro` + `ouvirListasSeiPro`): ao ler o
 * formulário "Consultar/Alterar Processo" que o painel já baixa, no máximo a cada 12 h por endereço do SEI, os 2 POST do
 * combo do SEI (nível 1 e 2) e a gravação em `chrome.storage.local.listasSei[host]`, no formato que
 * `opcoes-pagina/src/listas.ts` lê. O formulário é o da fixture real do SEI 4.1 (traz o link ajax assinado); o `Sei` e o
 * `chrome.storage.local` são falsos.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Formulario } from "@nucleo/formulario/formulario";
import type { Sei } from "@nucleo/sei";
import type { Pagina } from "@nucleo/sessao/http";
import { DOMParser } from "linkedom";
import { hipotesesDoArmazenamento } from "../../opcoes-pagina/src/listas";
import { atualizarHipoteses, ganchoDeHipoteses } from "../src/pagina/hipoteses";
import { checar, secao, tique } from "./util";

const AQUI = dirname(fileURLToPath(import.meta.url));
const FIXTURE = join(AQUI, "../../sei-nucleo/tests/fixtures/sei41/p_procedimento_alterar.html");
const HOST = "sei.exemplo.gov.br";
const H12 = 12 * 60 * 60 * 1000;
const AGORA = 1_800_000_000_000;

function formulario(): Formulario {
  const html = readFileSync(FIXTURE, "utf8").replace(/^<!-- url: .*? -->\n/, "");
  const doc = new DOMParser().parseFromString(html, "text/html") as unknown as Document;
  const pagina: Pagina = { url: `https://${HOST}/sei/controlador.php?acao=procedimento_alterar`, status: 200, html, doc };
  return Formulario.de(pagina, "#frmProcedimentoCadastro");
}

type Item = { id: string; texto: string };

/** `Sei` falso: só o `ajax` que `hipotesesDoFormulario` usa; registra o link e o nível pedido. */
function seiFalso(porNivel: Record<string, Item[] | Error>): { sei: Sei; chamadas: Array<{ link: string; nivel: string }> } {
  const chamadas: Array<{ link: string; nivel: string }> = [];
  const sei = {
    async ajax(link: string, campos: Array<[string, string]>): Promise<Item[]> {
      const nivel = campos.find(([k]) => k === "staNivelAcesso")?.[1] ?? "";
      chamadas.push({ link, nivel });
      await tique();
      const r = porNivel[nivel] ?? [];
      if (r instanceof Error) throw r;
      return r;
    },
  } as unknown as Sei;
  return { sei, chamadas };
}

/** `chrome.storage.local` falso (API de promessa), com contagem de gravações. */
function instalarChrome(inicial: Record<string, unknown> = {}): { dados: Record<string, unknown>; gravacoes: number } {
  const estado = { dados: structuredClone(inicial), gravacoes: 0 };
  (globalThis as { chrome?: unknown }).chrome = {
    storage: {
      local: {
        async get(chaves: Record<string, unknown>) {
          const saida: Record<string, unknown> = {};
          for (const [k, padrao] of Object.entries(chaves)) saida[k] = structuredClone(k in estado.dados ? estado.dados[k] : padrao);
          return saida;
        },
        async set(itens: Record<string, unknown>) {
          estado.gravacoes += 1;
          Object.assign(estado.dados, structuredClone(itens));
        },
      },
    },
  };
  return estado;
}

const listas = (e: { dados: Record<string, unknown> }) =>
  e.dados.listasSei as Record<string, { hipoteses: Array<{ id: string; nome: string; nivel: number }>; atualizadoEm: number }>;

/** `dataValues` como a página de opções grava: string JSON com a lista de perfis. */
const perfil = (config: Array<{ name: string; value: unknown }>) => JSON.stringify([{ configGeral: config }]);

export async function verificarHipoteses(): Promise<void> {
  const anterior = (globalThis as { chrome?: unknown }).chrome;
  try {
    secao("Hipóteses legais: janela de 12 h");
    {
      const e = instalarChrome({
        listasSei: { [HOST]: { hipoteses: [{ id: "1", nome: "Antiga", nivel: 1 }], atualizadoEm: AGORA - H12 + 60_000 } },
      });
      const { sei, chamadas } = seiFalso({ "1": [{ id: "9", texto: "Nova" }] });
      await atualizarHipoteses(sei, formulario(), HOST, AGORA);
      checar("menos de 12 h: nenhuma requisição", chamadas.length === 0, chamadas);
      checar("menos de 12 h: nada gravado", e.gravacoes === 0 && listas(e)[HOST]?.hipoteses[0]?.nome === "Antiga");
    }

    secao("Hipóteses legais: leitura e gravação");
    {
      const outro = { hipoteses: [{ id: "5", nome: "Outro SEI", nivel: 1 }], atualizadoEm: 1 };
      const e = instalarChrome({ listasSei: { [HOST]: { hipoteses: [], atualizadoEm: AGORA - H12 - 1 }, "outro.gov.br": outro } });
      const { sei, chamadas } = seiFalso({
        "1": [
          { id: "34", texto: "  Sigilo comercial  " },
          { id: "35", texto: "Informação pessoal" },
        ],
        "2": [{ id: "40", texto: "Segredo de justiça" }],
      });
      await atualizarHipoteses(sei, formulario(), HOST, AGORA);
      checar("mais de 12 h: 2 requisições", chamadas.length === 2, chamadas);
      checar(
        "uma por nível (1 restrito, 2 sigiloso)",
        chamadas
          .map((c) => c.nivel)
          .sort()
          .join(",") === "1,2",
        chamadas,
      );
      checar(
        "pelo link ajax que a própria tela assinou",
        chamadas.every(
          (c) => /controlador_ajax\.php\?acao_ajax=hipotese_legal_select_nome_base_legal&/.test(c.link) && !c.link.includes("&amp;"),
        ),
        chamadas[0]?.link,
      );
      const gravado = listas(e)[HOST];
      checar(
        "grava { hipoteses: [{ id, nome, nivel }], atualizadoEm }",
        JSON.stringify(gravado) ===
          JSON.stringify({
            hipoteses: [
              { id: "34", nome: "Sigilo comercial", nivel: 1 },
              { id: "35", nome: "Informação pessoal", nivel: 1 },
              { id: "40", nome: "Segredo de justiça", nivel: 2 },
            ],
            atualizadoEm: AGORA,
          }),
        gravado,
      );
      checar("uma gravação só", e.gravacoes === 1, e.gravacoes);
      checar("o outro endereço do SEI continua", JSON.stringify(listas(e)["outro.gov.br"]) === JSON.stringify(outro));
      const escolhas = hipotesesDoArmazenamento(e.dados.listasSei);
      checar(
        "a página de opções lê o que foi gravado (listas.ts, sem mudança)",
        escolhas.length === 4 &&
          escolhas.some((x) => x.valor === "40|2|Segredo de justiça" && x.rotulo === "Segredo de justiça (Sigiloso)"),
        escolhas,
      );
    }

    secao("Hipóteses legais: sem registro anterior");
    {
      const e = instalarChrome();
      const { sei, chamadas } = seiFalso({ "1": [{ id: "1", texto: "A" }] });
      await atualizarHipoteses(sei, formulario(), HOST, AGORA);
      checar("sem listasSei: lê (2 requisições) e grava", chamadas.length === 2 && listas(e)[HOST]?.hipoteses.length === 1);
    }

    secao("Hipóteses legais: reduções do ouvirListasSeiPro");
    {
      const e = instalarChrome();
      const muitas: Item[] = Array.from({ length: 301 }, (_, i) => ({ id: String(i + 1), texto: `Hipótese ${i + 1}` }));
      const { sei } = seiFalso({ "1": muitas });
      await atualizarHipoteses(sei, formulario(), HOST, AGORA);
      checar("301 itens viram 300", listas(e)[HOST]?.hipoteses.length === 300, listas(e)[HOST]?.hipoteses.length);
      checar("os 300 primeiros, na ordem", listas(e)[HOST]?.hipoteses[299]?.id === "300");

      const e2 = instalarChrome();
      const { sei: sei2 } = seiFalso({
        "2": [
          { id: "x".repeat(25), texto: "n".repeat(310) },
          { id: "7", texto: "   " },
        ],
      });
      await atualizarHipoteses(sei2, formulario(), HOST, AGORA);
      const h = listas(e2)[HOST]?.hipoteses ?? [];
      checar(
        "id até 20 caracteres, nome até 300, nível 2",
        h.length === 1 && h[0].id.length === 20 && h[0].nome.length === 300 && h[0].nivel === 2,
        h,
      );
      checar("item sem nome é descartado", !h.some((x) => x.id === "7"));
    }

    secao("Hipóteses legais: lista vazia não grava");
    {
      const e = instalarChrome({ listasSei: { [HOST]: { hipoteses: [{ id: "1", nome: "Antiga", nivel: 1 }], atualizadoEm: 1 } } });
      const { sei, chamadas } = seiFalso({});
      await atualizarHipoteses(sei, formulario(), HOST, AGORA);
      checar("2 requisições, nada gravado", chamadas.length === 2 && e.gravacoes === 0, { chamadas, g: e.gravacoes });
      checar("o horário não é marcado (a próxima leitura tenta de novo)", listas(e)[HOST]?.atualizadoEm === 1);

      const e2 = instalarChrome();
      const { sei: sei2 } = seiFalso({ "1": new Error("rede"), "2": new Error("rede") });
      let lancou = false;
      try {
        await atualizarHipoteses(sei2, formulario(), HOST, AGORA);
      } catch {
        lancou = true;
      }
      checar("as duas falham: não lança e não grava", !lancou && e2.gravacoes === 0);

      const e3 = instalarChrome();
      const { sei: sei3 } = seiFalso({ "1": new Error("rede"), "2": [{ id: "40", texto: "Segredo" }] });
      await atualizarHipoteses(sei3, formulario(), HOST, AGORA);
      checar("uma falha e a outra responde: grava a que veio (como o legado)", listas(e3)[HOST]?.hipoteses.length === 1);
    }

    secao("Hipóteses legais: leituras simultâneas no mesmo quadro");
    {
      const e = instalarChrome();
      const { sei, chamadas } = seiFalso({ "1": [{ id: "1", texto: "A" }] });
      await Promise.all([atualizarHipoteses(sei, formulario(), HOST, AGORA), atualizarHipoteses(sei, formulario(), HOST, AGORA)]);
      checar("só 2 requisições, não 4", chamadas.length === 2, chamadas.length);
      checar("uma gravação", e.gravacoes === 1, e.gravacoes);
    }

    secao("Hipóteses legais: gancho e consultas bloqueadas");
    {
      const { sei } = seiFalso({});
      checar(
        "disablequery marcada: sem gancho",
        ganchoDeHipoteses({ sei, host: HOST, namespace: "SEI Pro", dataValues: perfil([{ name: "disablequery", value: true }]) }) ===
          undefined,
      );
      checar(
        "host com bloqueio de fábrica (SP) no namespace SEI Pro: sem gancho",
        ganchoDeHipoteses({ sei, host: "sei.sp.gov.br", namespace: "SEI Pro", dataValues: undefined }) === undefined,
      );
      checar(
        "o mesmo host com a opção gravada desligada: com gancho",
        typeof ganchoDeHipoteses({
          sei,
          host: "sei.sp.gov.br",
          namespace: "SEI Pro",
          dataValues: perfil([{ name: "disablequery", value: false }]),
        }) === "function",
      );

      const e = instalarChrome();
      const { sei: seiOk, chamadas } = seiFalso({ "1": [{ id: "1", texto: "A" }] });
      const gancho = ganchoDeHipoteses({ sei: seiOk, host: HOST, namespace: "SEI Pro", dataValues: undefined, agora: () => AGORA });
      checar("consultas livres: com gancho", typeof gancho === "function");
      const ret = gancho?.(formulario());
      checar("o gancho não devolve promessa (não segura a leitura principal)", ret === undefined);
      for (let i = 0; i < 10; i++) await tique();
      checar("o gancho dispara a atualização", chamadas.length === 2 && listas(e)[HOST]?.atualizadoEm === AGORA, {
        c: chamadas.length,
        l: e.dados,
      });

      // Falha do armazenamento: engolida (sem rejeição não tratada).
      (globalThis as { chrome?: unknown }).chrome = {
        storage: {
          local: {
            get: async () => {
              throw new Error("contexto invalidado");
            },
          },
        },
      };
      let rejeicao: unknown = null;
      const ouvir = (r: unknown) => {
        rejeicao = r;
      };
      process.on("unhandledRejection", ouvir);
      ganchoDeHipoteses({ sei: seiOk, host: "x.gov.br", namespace: "SEI Pro", dataValues: undefined })?.(formulario());
      for (let i = 0; i < 10; i++) await tique();
      process.off("unhandledRejection", ouvir);
      checar("erro do armazenamento não escapa do gancho", rejeicao === null, rejeicao);
    }
  } finally {
    (globalThis as { chrome?: unknown }).chrome = anterior;
  }
}
