import { carregarBaseConhecimento, type DepsCarregador, PACOTE_PAGINA, type PacotePagina } from "../src/pagina/carregador";
import { lerOpcaoBase, OPCAO, opcaoNaMudanca } from "../src/pagina/opcao";
import type { Tela } from "../src/pagina/tela";
import { checar, teste } from "./util";

const URL_LISTAR = "https://sei.exemplo.gov.br/sei/controlador.php?acao=base_conhecimento_listar";
const URL_PESQUISAR = "https://sei.exemplo.gov.br/sei/controlador.php?acao=base_conhecimento_pesquisar";
const URL_OUTRA = "https://sei.exemplo.gov.br/sei/controlador.php?acao=procedimento_controlar";

const perfil = (valor?: unknown) =>
  JSON.stringify([{ baseName: "Perfil" }, { configGeral: valor === undefined ? [] : [{ name: OPCAO, value: valor }] }]);
const syncCom = (dataValues: unknown) => ({ get: async () => ({ dataValues }) }) as unknown as Pick<chrome.storage.StorageArea, "get">;

function falso(o: { url: string; ligada: boolean }) {
  const log = { leuOpcao: 0, importou: [] as string[], ligou: [] as Tela[], desligou: 0 };
  let ouvinte: ((ligada: boolean) => void) | null = null;
  const pacote: PacotePagina = {
    async ligar(tela) {
      log.ligou.push(tela);
    },
    desligar() {
      log.desligou++;
    },
  };
  const d: DepsCarregador = {
    url: o.url,
    async opcaoLigada() {
      log.leuOpcao++;
      return o.ligada;
    },
    aoMudarOpcao(cb) {
      ouvinte = cb;
    },
    async importar(caminho) {
      log.importou.push(caminho);
      return pacote;
    },
  };
  return { d, log, mudar: (ligada: boolean) => ouvinte?.(ligada), temOuvinte: () => ouvinte !== null };
}

const esperar = async () => {
  for (let i = 0; i < 5; i++) await new Promise((r) => setTimeout(r, 0));
};

await teste("opcao: desligada por padrao (ausente, sem perfil, erro); so true/1 liga", async () => {
  checar("ausente", (await lerOpcaoBase(syncCom(perfil()))) === false);
  checar("sem configuracao", (await lerOpcaoBase(syncCom(undefined))) === false);
  checar("string vazia", (await lerOpcaoBase(syncCom(""))) === false);
  checar("false", (await lerOpcaoBase(syncCom(perfil(false)))) === false);
  checar("true", (await lerOpcaoBase(syncCom(perfil(true)))) === true);
  const comErro = {
    get: async () => {
      throw new Error("storage indisponivel");
    },
  } as unknown as Pick<chrome.storage.StorageArea, "get">;
  checar("erro desliga", (await lerOpcaoBase(comErro)) === false);
});

await teste("opcao: mudanca so conta no sync e no dataValues", () => {
  checar("local nao conta", opcaoNaMudanca({ dataValues: { newValue: perfil(true) } }, "local") === null);
  checar("outra chave nao conta", opcaoNaMudanca({ outra: { newValue: 1 } }, "sync") === null);
  checar("ligou", opcaoNaMudanca({ dataValues: { newValue: perfil(true) } }, "sync") === true);
  checar("apagou a configuracao: desligada", opcaoNaMudanca({ dataValues: {} }, "sync") === false);
});

await teste("fora das telas da Base de Conhecimento nao le a opcao nem importa", async () => {
  const f = falso({ url: URL_OUTRA, ligada: true });
  checar("nenhuma tela", (await carregarBaseConhecimento(f.d)) === null);
  checar("nao leu a opcao", f.log.leuOpcao === 0);
  checar("nao importou", f.log.importou.length === 0);
  checar("nem ouve mudancas", !f.temOuvinte());
});

await teste("opcao desligada: le a opcao mas nao importa o pacote (nem o atalho da pesquisa)", async () => {
  const f = falso({ url: URL_PESQUISAR, ligada: false });
  checar("tela de pesquisa", (await carregarBaseConhecimento(f.d)) === "pesquisar");
  checar("leu a opcao", f.log.leuOpcao === 1);
  checar("nao importou", f.log.importou.length === 0);
  f.mudar(false);
  await esperar();
  checar("desligar sem pacote nao importa", f.log.importou.length === 0 && f.log.desligou === 0);
});

await teste("opcao ligada: importa o pacote da pagina e liga a tela", async () => {
  const f = falso({ url: URL_LISTAR, ligada: true });
  await carregarBaseConhecimento(f.d);
  checar("importou o pacote", f.log.importou.join() === PACOTE_PAGINA);
  checar("ligou a lista", f.log.ligou.join() === "listar");
});

await teste("ligar e desligar a opcao com a tela aberta liga e desfaz sem importar de novo", async () => {
  const f = falso({ url: URL_LISTAR, ligada: false });
  await carregarBaseConhecimento(f.d);
  f.mudar(true);
  await esperar();
  checar("ligou", f.log.ligou.length === 1);
  f.mudar(true);
  await esperar();
  checar("ligar de novo nao duplica", f.log.ligou.length === 1);
  f.mudar(false);
  await esperar();
  checar("desligou", f.log.desligou === 1);
  f.mudar(true);
  await esperar();
  checar("religou", f.log.ligou.length === 2);
  checar("um import so", f.log.importou.length === 1);
});
