import { faixaValida, lerConfigAviso } from "../src/opcoes/avisoAtribuicao";
import { checar, secao } from "./util";

const dv = (itens: Array<{ name: string; value: unknown }>) => JSON.stringify([{ configGeral: itens }]);
const pick = (c: { inicio: number; fim: number }) => ({ inicio: c.inicio, fim: c.fim });
const igual = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export function verificarAvisoAtribuicao(): void {
  secao("aviso de atribuicao: configuracao compartilhada");
  checar("sem configuracao: padroes, desligada", igual(lerConfigAviso(undefined), { ligado: false, intervaloMin: 30, inicio: 8, fim: 18 }));
  checar("opcao ausente = desligada", lerConfigAviso(dv([])).ligado === false);
  checar(
    "valores gravados sao lidos",
    igual(
      lerConfigAviso(
        dv([
          { name: "avisoatribuicao", value: true },
          { name: "avisoatribuicao_intervalo", value: "15" },
          { name: "avisoatribuicao_inicio", value: "9" },
          { name: "avisoatribuicao_fim", value: "19" },
        ]),
      ),
      { ligado: true, intervaloMin: 15, inicio: 9, fim: 19 },
    ),
  );
  checar(
    "intervalo fora da lista volta ao padrao",
    lerConfigAviso(dv([{ name: "avisoatribuicao_intervalo", value: "45" }])).intervaloMin === 30,
  );
  checar(
    "faixa > 10h e cortada em inicio + 10",
    igual(
      pick(
        lerConfigAviso(
          dv([
            { name: "avisoatribuicao_inicio", value: "7" },
            { name: "avisoatribuicao_fim", value: "20" },
          ]),
        ),
      ),
      { inicio: 7, fim: 17 },
    ),
  );
  checar(
    "fim <= inicio volta ao padrao",
    igual(
      pick(
        lerConfigAviso(
          dv([
            { name: "avisoatribuicao_inicio", value: "14" },
            { name: "avisoatribuicao_fim", value: "10" },
          ]),
        ),
      ),
      { inicio: 8, fim: 18 },
    ),
  );
  checar("faixaValida 8-18 e 9-19", faixaValida(8, 18) && faixaValida(9, 19));
  checar("faixaValida rejeita 8-19, 10-10, 8.5-12", !faixaValida(8, 19) && !faixaValida(10, 10) && !faixaValida(8.5, 12));
}
