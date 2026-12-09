import type { Arvore } from "@nucleo/dominio/arvore";
import type { PedidoDocumentoExterno, ResultadoExterno } from "@nucleo/dominio/documentoExterno";
import type { Sei } from "@nucleo/sei";
import { ErroSei } from "@nucleo/sessao/erros";
import { enviarParaProcessos, type ProcessoDoControle } from "../src/envio/controle";
import { enviarParaProcesso } from "../src/envio/executor";
import { Fila } from "../src/modelo/fila";
import { checar, secao } from "./util";

const sei = {} as Sei;
const arvore = (protocolo: string) => ({ protocolo }) as unknown as Arvore;
const arq = (nome: string) => ({ name: nome, size: 3, lastModified: Date.UTC(2026, 0, 5) }) as unknown as File;
const ok = (nome: string): ResultadoExterno => ({
  alvo: "p",
  mudancas: [],
  aplicado: true,
  resumo: `${nome} juntado.`,
  dados: { idDocumento: "1" },
});
const callbacks = (tipo: string | null = "5") => {
  const mudancas: string[] = [];
  const perguntas: string[] = [];
  return {
    mudancas,
    perguntas,
    aoMudar: (i: { arquivo: File; estado: string }) => mudancas.push(`${i.arquivo.name}:${i.estado}`),
    perguntarTipo: async (i: { arquivo: File }) => {
      perguntas.push(i.arquivo.name);
      return tipo;
    },
    aoIniciarProcesso: () => {},
    aoTerminarProcesso: () => {},
  };
};

export async function verificarEnvio(): Promise<void> {
  secao("executor: um processo");
  {
    const f = new Fila();
    f.adicionar([arq("a.pdf"), arq("b.pdf"), arq("c.pdf")]);
    const pedidos: PedidoDocumentoExterno[] = [];
    const cb = callbacks();
    const r = await enviarParaProcesso({
      sei,
      arvore: arvore("00000.000001/2026-01"),
      fila: f,
      opcoes: { tipoPadrao: "Oficio" },
      callbacks: cb,
      receber: async (_s, _a, pedido, op) => {
        pedidos.push(pedido);
        checar("grava de verdade (aplicar)", op.aplicar === true);
        pedido.aoProgredir?.(1, 4);
        if (pedido.nome === "b.pdf") throw new ErroSei("SEI_VALIDACAO", "O SEI recusou o arquivo b.pdf.");
        return ok(pedido.nome);
      },
    });
    checar("ordem da fila", pedidos.map((x) => x.nome).join() === "a.pdf,b.pdf,c.pdf");
    checar("um erro nao para os outros", r.arquivos.map((a) => a.estado).join() === "ok,erro,ok");
    checar("mensagem do erro vai para o item", r.arquivos[1]?.mensagem === "O SEI recusou o arquivo b.pdf.");
    checar("resultado traz o protocolo", r.processo === "00000.000001/2026-01");
    checar(
      "passa as opcoes e a data do arquivo",
      pedidos[0]?.opcoes?.tipoPadrao === "Oficio" && pedidos[0]?.dataDoArquivo?.getUTCFullYear() === 2026,
    );
    checar("avisa enviando, progresso e fim", cb.mudancas.slice(0, 3).join() === "a.pdf:enviando,a.pdf:enviando,a.pdf:ok");
    checar("progresso final do enviado e 1", f.itens[0]?.progresso === 1);
  }

  secao("executor: tipo perguntado e lembrado");
  {
    const f = new Fila();
    f.adicionar([arq("sem-tipo.pdf")]);
    const cb = callbacks("9");
    let escolhido: string | null = null;
    await enviarParaProcesso({
      sei,
      arvore: arvore("p"),
      fila: f,
      opcoes: {},
      callbacks: cb,
      receber: async (_s, _a, pedido) => {
        escolhido = (await pedido.escolherTipo?.([{ nome: "Oficio", valor: "9" }])) ?? null;
        return ok(pedido.nome);
      },
    });
    checar("pergunta ao usuario com o item", cb.perguntas.join() === "sem-tipo.pdf" && escolhido === "9");
    checar("tipo escolhido fica no item", f.itens[0]?.tipoId === "9");
  }

  secao("executor: cancelar e sessao");
  {
    const f = new Fila();
    f.adicionar([arq("a.pdf"), arq("b.pdf")]);
    const r = await enviarParaProcesso({
      sei,
      arvore: arvore("p"),
      fila: f,
      opcoes: {},
      callbacks: callbacks(),
      receber: async (_s, _a, pedido) => {
        if (pedido.nome === "a.pdf") return { ...ok("a"), aplicado: false, cancelado: true, resumo: "envio cancelado, tipo nao definido." };
        return ok(pedido.nome);
      },
    });
    checar("desistir do tipo cancela so aquele arquivo", r.arquivos.map((a) => a.estado).join() === "cancelado,ok");
  }
  {
    const f = new Fila();
    f.adicionar([arq("a.pdf"), arq("b.pdf")]);
    let chamadas = 0;
    const r = await enviarParaProcesso({
      sei,
      arvore: arvore("p"),
      fila: f,
      opcoes: {},
      callbacks: callbacks(),
      receber: async () => {
        chamadas++;
        throw new ErroSei("SEI_SESSAO_EXPIRADA", "A sessão do SEI acabou.");
      },
    });
    checar("sessao caida para a fila", chamadas === 1 && r.arquivos.map((a) => a.estado).join() === "erro,cancelado");
  }
  {
    const f = new Fila();
    f.adicionar([arq("a.pdf")]);
    const ctl = new AbortController();
    ctl.abort();
    let chamadas = 0;
    const r = await enviarParaProcesso({
      sei,
      arvore: arvore("p"),
      fila: f,
      opcoes: {},
      callbacks: callbacks(),
      sinal: ctl.signal,
      receber: async (_s, _a, pedido) => {
        chamadas++;
        return ok(pedido.nome);
      },
    });
    checar("sinal abortado nao envia nada", chamadas === 0 && r.arquivos[0]?.estado === "cancelado");
  }

  secao("executor: resultado incerto");
  {
    const f = new Fila();
    f.adicionar([arq("a.pdf"), arq("b.pdf")]);
    const r = await enviarParaProcesso({
      sei,
      arvore: arvore("p"),
      fila: f,
      opcoes: {},
      callbacks: callbacks(),
      receber: async (_s, _a, pedido) => {
        if (pedido.nome === "a.pdf")
          throw new ErroSei("SEI_RESULTADO_INCERTO", "O SEI pode ter criado o documento a.pdf: confira a árvore antes de reenviar.");
        return ok(pedido.nome);
      },
    });
    checar(
      "falha depois do POST final vira incerto, nao erro, e a fila segue",
      r.arquivos.map((a) => a.estado).join() === "incerto,ok",
      r.arquivos.map((a) => a.estado),
    );
    f.reiniciar();
    checar("reiniciar nao devolve o incerto a espera (nada de reenvio sem conferir)", f.itens[0]?.estado === "incerto");
  }

  secao("controle: varios processos");
  {
    const abertos: string[] = [];
    const f = new Fila();
    f.adicionar([arq("a.pdf")]);
    const r = await enviarParaProcessos({
      sei,
      processos: [
        { numero: "S", link: "ls", recusa: "processo sigiloso" },
        { numero: "N", link: "ln" },
      ],
      fila: f,
      opcoes: {},
      callbacks: callbacks(),
      abrir: async (_s, link) => {
        abertos.push(link);
        return arvore(link);
      },
      receber: async (_s, _a, pedido) => ok(pedido.nome),
    });
    checar(
      "processo recusado (sigiloso) nao e aberto: nenhuma requisicao",
      abertos.join() === "ln" && r[0]?.erro === "processo sigiloso" && r[1]?.arquivos[0]?.estado === "ok",
      [abertos, r[0]],
    );
  }
  {
    const procs: ProcessoDoControle[] = [
      { numero: "00000.000001/2026-01", link: "l1" },
      { numero: "00000.000002/2026-02", link: "l2" },
      { numero: "00000.000003/2026-03", link: "l3" },
    ];
    const f = new Fila();
    f.adicionar([arq("a.pdf"), arq("b.pdf")]);
    f.itens[0]!.tipoId = "7";
    const abertos: string[] = [];
    const envios: string[] = [];
    const fim: string[] = [];
    const cb = { ...callbacks(), aoTerminarProcesso: (p: ProcessoDoControle) => fim.push(p.numero) };
    const r = await enviarParaProcessos({
      sei,
      processos: procs,
      fila: f,
      opcoes: {},
      callbacks: cb,
      abrir: async (_s, link) => {
        abertos.push(link);
        if (link === "l2") throw new ErroSei("SEI_ACAO_INDISPONIVEL", "O SEI nao abriu o processo.");
        return arvore(link);
      },
      receber: async (_s, a, pedido) => {
        envios.push(`${a.protocolo}:${pedido.nome}:${pedido.tipoId ?? "-"}`);
        return ok(pedido.nome);
      },
    });
    checar("abre cada processo pelo link da linha, na ordem", abertos.join() === "l1,l2,l3");
    checar(
      "processo que nao abre fica com erro e a fila segue",
      r[1]?.erro === "O SEI nao abriu o processo." && r[2]?.arquivos.length === 2,
    );
    checar("o numero do processo e o da linha", r.map((x) => x.processo).join() === procs.map((x) => x.numero).join());
    checar("cada arquivo vai a cada processo aberto", envios.length === 4 && envios[2] === "l3:a.pdf:7");
    checar("tipo lembrado vale nos outros processos", envios[0] === "l1:a.pdf:7" && envios[2] === "l3:a.pdf:7");
    checar("avisa o fim de cada processo", fim.length === 3);
  }
  {
    const procs: ProcessoDoControle[] = [
      { numero: "1", link: "l1" },
      { numero: "2", link: "l2" },
    ];
    const f = new Fila();
    f.adicionar([arq("a.pdf")]);
    const abertos: string[] = [];
    const r = await enviarParaProcessos({
      sei,
      processos: procs,
      fila: f,
      opcoes: {},
      callbacks: callbacks(),
      abrir: async (_s, link) => {
        abertos.push(link);
        throw new ErroSei("SEI_SESSAO_EXPIRADA", "A sessão do SEI acabou.");
      },
    });
    checar(
      "sessao caida para os demais processos",
      abertos.length === 1 && r[1]?.erro === "A sessão do SEI acabou." && r[1]?.arquivos.length === 0,
    );
  }
}
