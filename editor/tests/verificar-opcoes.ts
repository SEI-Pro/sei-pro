import { prefixoCitacao } from "@comum/opcoes/documento";
import { checkOpcao, limiteDoHost, valorOpcao, verifyOpcao } from "../src/opcoes";
import { checar, definirArmazem, igual, secao } from "./util";

function armazem(valor: string | null): Pick<Storage, "getItem"> {
  return { getItem: (k: string) => (k === "configBasePro" ? valor : null) };
}

export function verificarOpcoes(): void {
  secao("opcoes");
  const cfg = armazem(
    JSON.stringify([
      {
        configGeral: [
          { name: "x", value: false },
          { name: "y", value: true },
        ],
      },
    ]),
  );
  checar("checkOpcao: valor false desliga", checkOpcao("x", cfg) === false);
  checar("checkOpcao: valor true liga", checkOpcao("y", cfg) === true);
  checar("checkOpcao: ausente conta como ligada", checkOpcao("ausente", cfg) === true);
  checar("verifyOpcao: ausente conta como desligada", verifyOpcao("ausente", cfg) === false);
  checar("verifyOpcao: valor true liga", verifyOpcao("y", cfg) === true);
  checar("verifyOpcao: valor false desliga", verifyOpcao("x", cfg) === false);
  for (const [rotulo, bruto] of [
    ["vazio", ""],
    ["ausente (null)", null],
    ["JSON invalido", "{nao-json"],
  ] as const) {
    const s = armazem(bruto);
    let lancou = false;
    let c = false;
    try {
      c = checkOpcao("x", s);
    } catch {
      lancou = true;
    }
    checar(`configBasePro ${rotulo}: checkOpcao liga e nao lanca`, !lancou && c === true);
  }

  igual(
    "prefixoCitacao: as variantes de citacaodoc",
    ["citacaodoc_1", "citacaodoc_2", "citacaodoc_3", "citacaodoc_4", "citacaodoc_5", ""].map(prefixoCitacao),
    ["SEI n\u00ba ", "SEI ", "", "", "Doc. SEI n\u00ba ", "SEI n\u00ba "],
  );
  const janela = (host: string, opcoes: Record<string, unknown> = {}): Window => {
    const win = { location: { host } } as unknown as Window;
    definirArmazem(win, opcoes);
    return win;
  };
  igual(
    "valorOpcao: valor cru; ausente e falso",
    [valorOpcao({ win: janela("a", { citacaodoc: "citacaodoc_2" }) }, "citacaodoc"), !!valorOpcao({ win: janela("a") }, "citacaodoc")],
    ["citacaodoc_2", false],
  );
  const invalido = { location: { host: "sei.sp.gov.br" }, localStorage: { getItem: () => "{nao-json" } } as unknown as Window;
  const lanca = {
    location: { host: "x" },
    get localStorage(): Storage {
      throw new Error("bloqueado");
    },
  } as unknown as Window;
  igual(
    "valorOpcao: JSON invalido ou storage bloqueado viram o padrao, sem excecao",
    [valorOpcao({ win: invalido }, "citacaodoc"), valorOpcao({ win: lanca }, "citacaodoc")],
    [undefined, undefined],
  );
  const limite = (host: string, nome: string | undefined, opcoes: Record<string, unknown> = {}) =>
    limiteDoHost({ win: janela(host, opcoes), nome });
  igual(
    'limiteDoHost: "SEI Pro" bloqueia nos hosts de fabrica; "SEI Pro Lab" nao',
    ["sei.sp.gov.br", "sei.antt.gov.br", "sei.antaq.gov.br"].flatMap((h) => [limite(h, "SEI Pro"), limite(h, "SEI Pro Lab")]),
    [true, false, true, false, false, false],
  );
  igual(
    "limiteDoHost: disablequery marcada bloqueia em qualquer host; desligada libera o host de fabrica; sem nome nao bloqueia",
    [
      limite("sei.antaq.gov.br", "SEI Pro Lab", { disablequery: true }),
      limite("sei.sp.gov.br", "SEI Pro", { disablequery: false }),
      limite("sei.sp.gov.br", undefined),
      limiteDoHost({ win: invalido, nome: "SEI Pro" }),
    ],
    [true, false, false, true],
  );
}
