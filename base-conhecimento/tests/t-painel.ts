import { areaMemoria } from "@comum/armazenamento/area";
import { disparar } from "../../sei-comum/tests/util";
import { montarPagina } from "../src/painel/main";
import { CHAVE_NUMERAR } from "../src/preferencias";
import { checar, docDe, teste } from "./util";

const tique = (): Promise<void> => new Promise((r) => setTimeout(r, 0));

const montar = () => {
  const doc = docDe("<html><body><main id='app'></main></body></html>");
  const raiz = doc.getElementById("app") as HTMLElement;
  return { raiz, caixa: () => raiz.querySelector<HTMLInputElement>("input[type=checkbox]")! };
};

await teste("pagina da aba tem estrutura acessivel e numeracao desligada por padrao", () => {
  const { raiz, caixa } = montar();
  const pagina = montarPagina(raiz, areaMemoria());
  const rotulo = raiz.querySelector("label")!;

  checar("desmarcada", caixa().checked === false);
  checar("titulo unico", raiz.querySelectorAll("h1").length === 1 && raiz.querySelector("h1")?.textContent === "Base de Conhecimento");
  checar("rotulo explicito", rotulo.getAttribute("for") === caixa().id && rotulo.textContent === "Numerar pastas");
  checar("explicacao do formato", raiz.textContent?.includes("1. Pasta, 1.1 Sub-pasta, 1.1.1 Sub-sub-pasta") === true);
  checar("nota do escopo por navegador", raiz.textContent?.includes("Vale só neste navegador") === true);
  pagina.destruir();
});

await teste("marcar grava sim, desmarcar grava nao e destruir remove a pagina", async () => {
  const { raiz, caixa } = montar();
  const area = areaMemoria();
  const pagina = montarPagina(raiz, area);
  const c = caixa();

  c.checked = true;
  disparar(c, "change");
  await tique();
  checar("gravou sim", (await area.obter(CHAVE_NUMERAR))[CHAVE_NUMERAR] === "sim");

  c.checked = false;
  disparar(c, "change");
  await tique();
  checar("gravou nao", (await area.obter(CHAVE_NUMERAR))[CHAVE_NUMERAR] === "nao");

  pagina.destruir();
  checar("destruir limpa", raiz.childNodes.length === 0);
  c.checked = true;
  disparar(c, "change");
  await tique();
  checar("destruir remove o listener", (await area.obter(CHAVE_NUMERAR))[CHAVE_NUMERAR] === "nao");
});

await teste("preferencia sim abre marcada sem sobrescrever clique anterior", async () => {
  const { raiz, caixa } = montar();
  const pagina = montarPagina(raiz, areaMemoria({ [CHAVE_NUMERAR]: "sim" }));
  const c = caixa();
  c.checked = false;
  disparar(c, "change");
  await tique();
  checar("clique do usuario prevalece sobre leitura tardia", c.checked === false);
  pagina.destruir();
});
