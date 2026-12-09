import { Fila, formatarBytes } from "../src/modelo/fila";
import { configEnvio } from "../src/modelo/opcoes";
import { resumoDoProcesso, resumoGeral } from "../src/modelo/resumo";
import { checar, secao } from "./util";

const perfil = (geral: Array<{ name: string; value: unknown }>) => JSON.stringify([{ configGeral: geral }]);
const arq = (nome: string) => ({ name: nome, size: 3 }) as unknown as File;

export async function verificarModelo(): Promise<void> {
  secao("opcoes legadas");
  const padrao = configEnvio(undefined);
  checar("sem configuracao: envio ligado, ordem automatica", padrao.ligado && !padrao.ordenarAntes);
  checar("sem configuracao: nivel publico (newdocnivel liga por padrao)", padrao.opcoes.nivelPublico === true);
  checar("sem configuracao: sem tipo padrao nem digitalizado", padrao.opcoes.tipoPadrao === undefined && !padrao.opcoes.digitalizado);
  const desligado = configEnvio(perfil([{ name: "uploaddocsexternos", value: false }]));
  checar("uploaddocsexternos desligado", !desligado.ligado);
  const ordem = configEnvio(perfil([{ name: "sortbeforeupload", value: true }]));
  checar("sortbeforeupload marcado espera o botao", ordem.ordenarAntes);
  const cheio = configEnvio(
    perfil([
      { name: "newdocname", value: " Oficio " },
      { name: "newdocformat", value: "digitalizado_2" },
      { name: "newdocnivel", value: false },
      { name: "newdocsigilo", value: "13|1" },
    ]),
  );
  checar("tipo padrao aparado", cheio.opcoes.tipoPadrao === "Oficio");
  checar("digitalizado com tipo de conferencia", cheio.opcoes.digitalizado === true && cheio.opcoes.tipoConferencia === "2");
  checar(
    "sigilo: hipotese e nivel",
    cheio.opcoes.hipoteseLegal === "13" && cheio.opcoes.nivelAcesso === "1" && cheio.opcoes.nivelPublico === false,
  );
  const nato = configEnvio(perfil([{ name: "newdocformat", value: "nato" }]));
  checar("formato diferente de digitalizado", !nato.opcoes.digitalizado);

  secao("fila");
  const f = new Fila();
  const [a, b, c] = f.adicionar([arq("a.pdf"), arq("b.pdf"), arq("c.pdf")]);
  checar("ids distintos, na ordem", f.itens.map((i) => i.arquivo.name).join() === "a.pdf,b.pdf,c.pdf" && a?.id !== b?.id);
  f.mover(c!.id, -1);
  checar("sobe um", f.itens.map((i) => i.arquivo.name).join() === "a.pdf,c.pdf,b.pdf");
  f.mover(a!.id, -1);
  f.mover(b!.id, 1);
  checar("limites nao mudam a ordem", f.itens.map((i) => i.arquivo.name).join() === "a.pdf,c.pdf,b.pdf");
  f.colocarNo(b!.id, a!.id);
  checar("arrastar para a posicao do alvo", f.itens.map((i) => i.arquivo.name).join() === "b.pdf,a.pdf,c.pdf");
  f.remover(a!.id);
  checar("remover", f.tamanho === 2 && !f.item(a!.id));
  const x = f.item(b!.id)!;
  x.tipoId = "7";
  x.estado = "ok";
  const y = f.item(c!.id)!;
  y.estado = "erro";
  y.mensagem = "falhou";
  f.reiniciar();
  const estado = (i: { estado: string }) => i.estado;
  checar("reiniciar mantem os enviados e devolve os demais", estado(x) === "ok" && estado(y) === "espera" && y.mensagem === undefined);
  const inc = f.adicionar([arq("d.pdf")])[0]!;
  inc.estado = "incerto";
  f.reiniciar();
  checar("reiniciar nao devolve o incerto a espera", estado(inc) === "incerto");
  inc.estado = "ok";
  f.reiniciarTodos();
  checar("reiniciarTodos lembra o tipo", estado(x) === "espera" && x.tipoId === "7");
  checar("tamanhos", formatarBytes(12) === "12 B" && formatarBytes(2048) === "2 KB" && formatarBytes(1572864) === "1,5 MB");

  secao("resumo");
  const ok = {
    processo: "1",
    arquivos: [
      { nome: "a", estado: "ok" as const },
      { nome: "b", estado: "ok" as const },
    ],
  };
  const mista = {
    processo: "2",
    arquivos: [
      { nome: "a", estado: "ok" as const },
      { nome: "b", estado: "erro" as const },
      { nome: "c", estado: "cancelado" as const },
    ],
  };
  checar(
    "incerto no resumo manda conferir a arvore",
    resumoDoProcesso({ processo: "3", arquivos: [{ nome: "a", estado: "incerto" }] }) ===
      "0 documentos enviados de 1; 1 pode ter sido criado: confira a árvore antes de reenviar.",
    resumoDoProcesso({ processo: "3", arquivos: [{ nome: "a", estado: "incerto" }] }),
  );
  checar("processo todo certo", resumoDoProcesso(ok) === "2 documentos enviados de 2.");
  checar("processo com falha e cancelado", resumoDoProcesso(mista) === "1 documento enviado de 3; 1 falhou; 1 cancelado.");
  checar(
    "processo que nao abriu",
    resumoDoProcesso({ processo: "3", arquivos: [], erro: "sem acesso" }) === "Não foi possível enviar: sem acesso",
  );
  checar("geral de um processo e o dele", resumoGeral([ok]) === resumoDoProcesso(ok));
  checar("geral de varios", resumoGeral([ok, mista]) === "3 documentos enviados em 1 processo de 2; 1 processo ficou com pendência.");
}
