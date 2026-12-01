import { conferirFaixaAviso, ligarPermissaoAviso } from "../src/avisoAtribuicao";
import { todasAsOpcoes } from "../src/schema";
import { checar, disparar, instalarDom, secao } from "./util";

const MSG_FAIXA = "A faixa do aviso de atribuição deve ter no máximo 10 horas, com o fim depois do início.";
const MSG_PERMISSAO = "Sem permissão para notificações, o aviso de atribuição não funciona.";
const itens = (ligado: boolean, inicio: string, fim: string) => [
  { name: "avisoatribuicao", value: ligado },
  { name: "avisoatribuicao_inicio", value: inicio },
  { name: "avisoatribuicao_fim", value: fim },
];

function montar(): { raiz: HTMLElement; chave: HTMLInputElement } {
  const doc = instalarDom();
  const raiz = doc.createElement("div");
  raiz.innerHTML = '<input type="checkbox" id="itemConfigGeral_avisoatribuicao" data-name="avisoatribuicao">';
  doc.body.append(raiz);
  return { raiz, chave: raiz.querySelector("input") as HTMLInputElement };
}
const esperar = () => new Promise((r) => setTimeout(r, 0));

export async function verificarAvisoAtribuicaoAsync(): Promise<void> {
  secao("aviso de atribuicao: permissao");
  {
    const { raiz, chave } = montar();
    const pedidos: string[][] = [];
    const avisos: string[] = [];
    let mudancas = 0;
    ligarPermissaoAviso(
      raiz,
      async (p) => (pedidos.push(p), false),
      (m) => avisos.push(m),
    );
    chave.addEventListener("change", () => {
      mudancas += 1;
    });
    chave.checked = true;
    disparar(chave, "change");
    await esperar();
    checar("pede notifications e idle", JSON.stringify(pedidos) === '[["notifications","idle"]]');
    checar("negado: desmarca", (chave.checked as boolean) === false);
    checar("negado: avisa uma vez com a mensagem", avisos.length === 1 && avisos[0] === MSG_PERMISSAO);
    checar("negado: dispara change de novo para as dependencias", mudancas >= 2);
  }
  {
    const { raiz, chave } = montar();
    const avisos: string[] = [];
    ligarPermissaoAviso(
      raiz,
      async () => true,
      (m) => avisos.push(m),
    );
    chave.checked = true;
    disparar(chave, "change");
    await esperar();
    checar("concedido: continua marcado e nao avisa", chave.checked === true && avisos.length === 0);
  }
  {
    const { raiz, chave } = montar();
    const avisos: string[] = [];
    ligarPermissaoAviso(
      raiz,
      async () => {
        throw new Error("x");
      },
      (m) => avisos.push(m),
    );
    chave.checked = true;
    disparar(chave, "change");
    await esperar();
    checar("erro ao pedir: desmarca e avisa", (chave.checked as boolean) === false && avisos.length === 1);
  }
  {
    const { raiz, chave } = montar();
    let n = 0;
    ligarPermissaoAviso(
      raiz,
      async () => {
        n += 1;
        return true;
      },
      () => {},
    );
    chave.checked = false;
    disparar(chave, "change");
    await esperar();
    checar("desmarcar nao pede permissao", n === 0);
  }
}

export function verificarAvisoAtribuicao(): void {
  secao("aviso de atribuicao: faixa e schema");
  checar("ligada 8-18: sem erro", conferirFaixaAviso(itens(true, "8", "18")) === null);
  checar("ligada 7-18: mensagem", conferirFaixaAviso(itens(true, "7", "18")) === MSG_FAIXA);
  checar("desligada 7-20: sem erro", conferirFaixaAviso(itens(false, "7", "20")) === null);
  checar("ligada sem horas gravadas: sem erro (padrao 8-18)", conferirFaixaAviso([{ name: "avisoatribuicao", value: true }]) === null);
  const o = new Map(todasAsOpcoes().map((x) => [x.nome, x]));
  const lig = o.get("avisoatribuicao");
  checar("chave desligada por padrao, com manual", lig?.tipo === "chave" && lig.padrao === false && lig.manual === "AVISOATRIBUICAO");
  const dep = (n: string) => o.get(n)?.dependencias?.[0];
  checar(
    "tres selecoes dependem da chave",
    ["avisoatribuicao_intervalo", "avisoatribuicao_inicio", "avisoatribuicao_fim"].every(
      (n) => o.get(n)?.tipo === "selecao" && dep(n)?.de === "avisoatribuicao" && dep(n)?.quando === true,
    ),
  );
  const v = (n: string) => (o.get(n)?.escolhas ?? []).map((e) => e.valor).join(",");
  checar(
    "intervalo 15,30,60 padrao 30",
    v("avisoatribuicao_intervalo") === "15,30,60" && o.get("avisoatribuicao_intervalo")?.padrao === "30",
  );
  checar(
    "inicio 6..14 padrao 8",
    v("avisoatribuicao_inicio") === "6,7,8,9,10,11,12,13,14" && o.get("avisoatribuicao_inicio")?.padrao === "8",
  );
  checar(
    "fim 10..22 padrao 18",
    v("avisoatribuicao_fim") === "10,11,12,13,14,15,16,17,18,19,20,21,22" && o.get("avisoatribuicao_fim")?.padrao === "18",
  );
}
