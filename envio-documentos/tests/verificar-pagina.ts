import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { PedidoParaProcessos } from "../src/envio/controle";
import type { PedidoDeEnvio } from "../src/envio/executor";
import { configEnvio } from "../src/modelo/opcoes";
import type { ResultadoProcesso } from "../src/modelo/resumo";
import { arquivosDoDrop, EVENTO_ABRIR, ligarArvore } from "../src/pagina/arvore";
import { ligarControle, processosMarcados } from "../src/pagina/controle";
import { fingirDialogos } from "./dialogo";
import { botao, checar, instalarDom, secao, tique } from "./util";

const FIXTURES = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "sei-nucleo", "tests", "fixtures", "sei5");
const lerFixture = (nome: string): string => readFileSync(join(FIXTURES, nome), "utf8").replace(/^<!-- url: .*? -->\n/, "");

const arquivo = (nome: string): File => new File(["x"], nome);

/** Evento de arrastar do próprio linkedom, com o `dataTransfer` falso. */
function arrastar(doc: Document, alvo: EventTarget, tipo: string, dt: unknown, extra: Record<string, unknown> = {}): { impedido: boolean } {
  const Ev = (doc.defaultView as unknown as { Event: typeof Event }).Event;
  const ev = new Ev(tipo, { bubbles: true, cancelable: true });
  Object.defineProperty(ev, "dataTransfer", { value: dt });
  for (const [k, v] of Object.entries(extra)) Object.defineProperty(ev, k, { value: v });
  alvo.dispatchEvent(ev);
  return { impedido: ev.defaultPrevented };
}

const dtArquivos = (...fs: File[]) => ({
  types: ["Files"],
  files: fs,
  items: fs.map((f) => ({ kind: "file", getAsFile: () => f, webkitGetAsEntry: () => ({ isDirectory: false }) })),
});

const resultadoOk = (protocolo: string, p: PedidoDeEnvio): ResultadoProcesso => {
  for (const i of p.fila.itens) {
    i.estado = "ok";
    i.progresso = 1;
    i.mensagem = `${i.arquivo.name} juntado.`;
    p.callbacks.aoMudar(i);
  }
  return { processo: protocolo, arquivos: p.fila.itens.map((i) => ({ nome: i.arquivo.name, estado: i.estado, mensagem: i.mensagem })) };
};

export async function verificarPagina(): Promise<void> {
  secao("arvore: queda de arquivos");
  const html = lerFixture("arvore_processo.html");
  const montarArvore = (config = configEnvio(undefined), opcoesHtml = html) => {
    const doc = instalarDom(opcoesHtml);
    fingirDialogos(doc);
    const avisos: string[] = [];
    const pedidos: PedidoDeEnvio[] = [];
    let recargas = 0;
    let falhar = false;
    let incerto = false;
    ligarArvore({
      doc,
      win: { innerWidth: 400, innerHeight: 600 } as unknown as Window,
      topo: () => doc,
      config,
      estilo: ".x{}",
      escuro: () => false,
      avisar: (t) => avisos.push(t),
      recarregar: () => {
        recargas++;
      },
      executor: async (p) => {
        pedidos.push({ ...p, fila: p.fila });
        if (falhar || incerto) {
          for (const i of p.fila.itens) {
            i.estado = incerto ? "incerto" : "erro";
            i.mensagem = "O SEI recusou.";
          }
          return { processo: p.arvore.protocolo, arquivos: p.fila.itens.map((i) => ({ nome: i.arquivo.name, estado: i.estado })) };
        }
        return resultadoOk(p.arvore.protocolo, p);
      },
    });
    return { doc, avisos, pedidos, recargas: () => recargas, falhar: () => (falhar = true), incerto: () => (incerto = true) };
  };
  {
    const t = montarArvore();
    const solto = arrastar(t.doc, t.doc.body, "drop", dtArquivos(arquivo("a.pdf")));
    await tique();
    const dlg = t.doc.querySelector("dialog.spro-env-dialogo");
    checar("soltar um arquivo abre a janela no topo", !!dlg && solto.impedido);
    checar("o titulo traz o protocolo da arvore", (dlg?.getAttribute("aria-label") ?? "").startsWith("Enviar documentos ao processo 26."));
    checar("sem sortbeforeupload o envio comeca sozinho", t.pedidos.length === 1 && t.pedidos[0]?.fila.itens[0]?.arquivo.name === "a.pdf");
    checar("passa as opcoes padronizadas ao executor", t.pedidos[0]?.opcoes.nivelPublico === true);
    checar("o resumo aparece na janela", (dlg?.textContent ?? "").includes("1 documento enviado de 1."));
    checar("ainda nao recarregou (janela aberta)", t.recargas() === 0);
    botao(dlg as Element, "Fechar")?.click();
    await tique();
    checar("fechar a janela depois de enviar recarrega so o quadro", t.recargas() === 1 && !t.doc.querySelector("dialog"));
  }
  {
    const t = montarArvore(configEnvio(JSON.stringify([{ configGeral: [{ name: "sortbeforeupload", value: true }] }])));
    arrastar(t.doc, t.doc.body, "drop", dtArquivos(arquivo("a.pdf"), arquivo("b.pdf")));
    await tique();
    const dlg = t.doc.querySelector("dialog.spro-env-dialogo") as Element;
    checar("com sortbeforeupload e 2 arquivos espera o botao", t.pedidos.length === 0 && !!botao(dlg, "Enviar documentos"));
    checar(
      "a lista mostra os dois arquivos na ordem",
      [...dlg.querySelectorAll(".spro-env-nome")].map((e) => e.textContent).join() === "a.pdf,b.pdf",
    );
    (dlg.querySelector('button[aria-label="Descer a.pdf"]') as HTMLElement).click();
    checar("descer troca a ordem", [...dlg.querySelectorAll(".spro-env-nome")].map((e) => e.textContent).join() === "b.pdf,a.pdf");
    (dlg.querySelector('button[aria-label="Remover b.pdf"]') as HTMLElement).click();
    checar("remover tira da fila", [...dlg.querySelectorAll(".spro-env-nome")].map((e) => e.textContent).join() === "a.pdf");
    botao(dlg, "Enviar documentos")?.click();
    await tique();
    checar(
      "o botao inicia o envio com o que sobrou",
      t.pedidos.length === 1 && t.pedidos[0]?.fila.itens.map((i) => i.arquivo.name).join() === "a.pdf",
    );
  }
  {
    const t = montarArvore(configEnvio(JSON.stringify([{ configGeral: [{ name: "sortbeforeupload", value: true }] }])));
    arrastar(t.doc, t.doc.body, "drop", dtArquivos(arquivo("so.pdf")));
    await tique();
    checar("com sortbeforeupload e 1 arquivo so, envia direto", t.pedidos.length === 1);
  }
  {
    const t = montarArvore();
    t.falhar();
    arrastar(t.doc, t.doc.body, "drop", dtArquivos(arquivo("a.pdf")));
    await tique();
    const dlg = t.doc.querySelector("dialog") as Element;
    botao(dlg, "Fechar")?.click();
    await tique();
    checar("envio que so falhou nao recarrega a arvore", t.recargas() === 0);
  }
  {
    const t = montarArvore();
    t.incerto();
    arrastar(t.doc, t.doc.body, "drop", dtArquivos(arquivo("a.pdf")));
    await tique();
    const dlg = t.doc.querySelector("dialog") as Element;
    checar(
      "item incerto aparece como Conferir, nao como Falhou",
      (dlg.textContent ?? "").includes("Conferir") && !(dlg.textContent ?? "").includes("Falhou"),
    );
    checar("o resumo manda conferir a arvore antes de reenviar", (dlg.textContent ?? "").includes("confira a árvore antes de reenviar"));
    botao(dlg, "Fechar")?.click();
    await tique();
    checar("envio incerto recarrega a arvore (o documento pode existir)", t.recargas() === 1);
  }
  {
    const t = montarArvore();
    const dt = {
      types: ["Files"],
      files: [],
      items: [{ kind: "file", getAsFile: () => null, webkitGetAsEntry: () => ({ isDirectory: true }) }],
    };
    arrastar(t.doc, t.doc.body, "drop", dt);
    await tique();
    checar(
      "pasta e ignorada com aviso e sem janela",
      t.avisos.length === 1 && t.avisos[0]?.includes("pastas") && !t.doc.querySelector("dialog"),
    );
    const texto = arrastar(t.doc, t.doc.body, "dragover", { types: ["text/plain"], files: [] });
    checar("arrastar texto nao e com a gente", !texto.impedido && !t.doc.querySelector(".spro-env-zona"));
  }
  {
    const t = montarArvore();
    arrastar(t.doc, t.doc.body, "dragenter", dtArquivos(arquivo("a.pdf")));
    checar("arrastar arquivos mostra a area de soltar", !!t.doc.querySelector(".spro-env-zona"));
    checar("a area pede para soltar", (t.doc.querySelector(".spro-env-zona")?.textContent ?? "").startsWith("Solte aqui"));
    const Ev = (t.doc.defaultView as unknown as { Event: typeof Event }).Event;
    const esc = new Ev("keydown", { bubbles: true });
    Object.defineProperty(esc, "key", { value: "Escape" });
    t.doc.dispatchEvent(esc);
    checar("Esc esconde a area", !t.doc.querySelector(".spro-env-zona"));
    arrastar(t.doc, t.doc.body, "dragenter", dtArquivos(arquivo("a.pdf")));
    arrastar(t.doc, t.doc.body, "dragleave", dtArquivos(arquivo("a.pdf")), { relatedTarget: null, clientX: -1, clientY: 10 });
    checar("sair do quadro esconde a area", !t.doc.querySelector(".spro-env-zona"));
    arrastar(t.doc, t.doc.body, "dragenter", dtArquivos(arquivo("a.pdf")));
    arrastar(t.doc, t.doc.body, "drop", dtArquivos(arquivo("a.pdf")));
    checar("soltar esconde a area", !t.doc.querySelector(".spro-env-zona"));
  }
  {
    const t = montarArvore(configEnvio(undefined), html.replaceAll("documento_escolher_tipo", "documento_outra_coisa"));
    arrastar(t.doc, t.doc.body, "drop", dtArquivos(arquivo("a.pdf")));
    await tique();
    checar(
      "sem o link de incluir documento: aviso e nada se envia",
      t.avisos[0]?.startsWith("Não é possível incluir documentos") === true && t.pedidos.length === 0 && !t.doc.querySelector("dialog"),
    );
  }
  {
    const f = arquivo("a.pdf");
    const r = arquivosDoDrop({ files: [f] } as unknown as DataTransfer);
    checar("drop sem items usa files", r.arquivos[0] === f && r.pastas === 0);
    checar("evento do menu existe", EVENTO_ABRIR === "seipro-envio-abrir");
  }

  secao("controle: botao e janela de confirmacao");
  const htmlControle = lerFixture("controle_gerados.html").replace("</body>", '<div id="divBotoesControleProcessos"></div></body>');
  const montarControle = () => {
    const doc = instalarDom(htmlControle);
    fingirDialogos(doc);
    const pedidos: PedidoParaProcessos[] = [];
    const botaoEnviar = ligarControle({
      doc,
      config: configEnvio(undefined),
      estilo: "",
      escuro: () => false,
      executor: async (p) => {
        pedidos.push(p);
        const saida: ResultadoProcesso[] = [];
        for (const [i, proc] of p.processos.entries()) {
          p.callbacks.aoIniciarProcesso(proc, i, p.processos.length);
          const falha = i === 1;
          for (const it of p.fila.itens) it.estado = falha ? "erro" : "ok";
          const r: ResultadoProcesso = falha
            ? { processo: proc.numero, arquivos: [], erro: "o SEI nao abriu o processo" }
            : { processo: proc.numero, arquivos: p.fila.itens.map((it) => ({ nome: it.arquivo.name, estado: "ok" as const })) };
          saida.push(r);
          p.callbacks.aoTerminarProcesso(proc, r);
        }
        return saida;
      },
    });
    return { doc, botaoEnviar, pedidos };
  };
  {
    const t = montarControle();
    const caixas = [...t.doc.querySelectorAll<HTMLInputElement>("#tblProcessosGerados tr input[type=checkbox]")];
    checar("a fixture tem processos para marcar", caixas.length >= 2, caixas.length);
    checar("o botao nasce escondido (nada marcado)", !!t.botaoEnviar && t.botaoEnviar.hidden && processosMarcados(t.doc).length === 0);
    checar(
      "o botao ficou na barra do Controle",
      t.botaoEnviar?.parentElement?.matches("#divBotoesControleProcessos, #divComandos") === true,
    );
    caixas[0]!.checked = true;
    caixas[1]!.checked = true;
    t.doc.body.dispatchEvent(new (t.doc.defaultView as unknown as { Event: typeof Event }).Event("click", { bubbles: true }));
    await tique();
    checar("com processo marcado o botao aparece", t.botaoEnviar?.hidden === false);
    const marcados = processosMarcados(t.doc);
    checar(
      "os marcados trazem numero e o link da linha",
      marcados.length === 2 && /acao=procedimento_trabalhar/.test(marcados[0]?.link ?? "") && /^\d/.test(marcados[0]?.numero ?? ""),
      marcados[0],
    );
    t.botaoEnviar?.click();
    const dlg = t.doc.querySelector("dialog.spro-env-dialogo") as Element;
    checar(
      "o clique abre a janela de confirmacao com os processos",
      !!dlg && marcados.every((m) => (dlg.textContent ?? "").includes(m.numero)),
    );
    checar("nada foi enviado ainda (so confirmacao)", t.pedidos.length === 0);
    checar("sem arquivos o botao de enviar fica desabilitado", (botao(dlg, "Enviar documentos") as HTMLButtonElement).disabled);
    arrastar(t.doc, dlg, "drop", dtArquivos(arquivo("a.pdf")));
    checar(
      "soltar arquivos na janela os acrescenta",
      (dlg.textContent ?? "").includes("a.pdf") && !(botao(dlg, "Enviar documentos") as HTMLButtonElement).disabled,
    );
    botao(dlg, "Enviar documentos")?.click();
    await tique();
    checar(
      "o envio usa os processos marcados e a fila",
      t.pedidos.length === 1 && t.pedidos[0]?.processos.length === 2 && t.pedidos[0]?.fila.tamanho === 1,
    );
    checar("processo que deu certo e desmarcado; o que falhou continua marcado", !caixas[0]!.checked && caixas[1]!.checked);
    checar(
      "o resumo mostra um processo certo e um com pendencia",
      (dlg.textContent ?? "").includes("1 documento enviado em 1 processo de 2; 1 processo ficou com pendência."),
    );
    botao(dlg, "Fechar")?.click();
    await tique();
    checar("fechar mantem o botao para o que sobrou", t.botaoEnviar?.hidden === false && !t.doc.querySelector("dialog"));
  }
  {
    // Sigiloso: o link nem e aberto, a confirmacao mostra o motivo e o executor recusa sem abrir nada.
    const t = montarControle();
    const caixas = [...t.doc.querySelectorAll<HTMLInputElement>("#tblProcessosGerados tr input[type=checkbox]")];
    const idSig = caixas[0]!.value;
    t.doc.querySelector<HTMLInputElement>("#hdnIdSigilosos")!.value = `999,${idSig}`;
    caixas[0]!.checked = true;
    caixas[1]!.checked = true;
    const m = processosMarcados(t.doc);
    checar(
      "o sigiloso da tela vem com a recusa e o outro sem",
      m.length === 2 && !!m[0]?.recusa && /sigiloso/.test(m[0].recusa) && !m[1]?.recusa,
      m.map((x) => x.recusa),
    );
    t.doc.body.dispatchEvent(new (t.doc.defaultView as unknown as { Event: typeof Event }).Event("click", { bubbles: true }));
    await tique();
    t.botaoEnviar?.click();
    const dlg = t.doc.querySelector("dialog.spro-env-dialogo") as Element;
    checar(
      "a confirmacao diz que o sigiloso nao sera enviado",
      (dlg.textContent ?? "").includes(`${m[0]!.numero} (não será enviado: processo sigiloso`),
      dlg.textContent,
    );
  }
  {
    // O mesmo processo marcado em duas tabelas: um envio so, e as duas caixas saem desmarcadas.
    const t = montarControle();
    const gerados = t.doc.querySelector("#tblProcessosGerados") as Element;
    const linha = gerados.querySelector("tr input[type=checkbox]")!.closest("tr") as HTMLElement;
    const copia = linha.cloneNode(true) as HTMLElement;
    copia.querySelector("input")?.setAttribute("id", "chkCopia");
    linha.parentElement?.append(copia);
    const caixas = [...gerados.querySelectorAll<HTMLInputElement>("tr input[type=checkbox]")];
    const iguais = caixas.filter((c) => c.value === caixas[0]!.value);
    for (const c of iguais) c.checked = true;
    const m = processosMarcados(t.doc);
    checar("processo repetido conta uma vez, com as duas caixas", iguais.length === 2 && m.length === 1 && m[0]?.caixas.length === 2, [
      iguais.length,
      m.length,
    ]);
    t.doc.body.dispatchEvent(new (t.doc.defaultView as unknown as { Event: typeof Event }).Event("click", { bubbles: true }));
    await tique();
    t.botaoEnviar?.click();
    const dlg = t.doc.querySelector("dialog.spro-env-dialogo") as Element;
    arrastar(t.doc, dlg, "drop", dtArquivos(arquivo("a.pdf")));
    botao(dlg, "Enviar documentos")?.click();
    await tique();
    checar(
      "o executor recebe o processo uma vez e as duas caixas ficam desmarcadas",
      t.pedidos[0]?.processos.length === 1 && iguais.every((c) => !c.checked),
    );
  }
  {
    // O legado (`moveTo`) troca o botao por um clone sem listeners; o botao da tela precisa continuar funcionando.
    const t = montarControle();
    const original = t.botaoEnviar as HTMLElement;
    const clone = original.cloneNode(true) as HTMLElement;
    original.replaceWith(clone);
    const caixas = [...t.doc.querySelectorAll<HTMLInputElement>("#tblProcessosGerados tr input[type=checkbox]")];
    caixas[0]!.checked = true;
    t.doc.body.dispatchEvent(new (t.doc.defaultView as unknown as { Event: typeof Event }).Event("click", { bubbles: true }));
    await tique();
    checar("o botao clonado pelo legado tambem aparece com processo marcado", clone.hidden === false);
    clone.click();
    checar("o clique no botao clonado abre a janela", !!t.doc.querySelector("dialog.spro-env-dialogo"));
  }
  {
    const doc = instalarDom("<html><body><table id='tblProcessosGerados'></table></body></html>");
    checar(
      "sem barra de comandos nao instala nada",
      ligarControle({ doc, config: configEnvio(undefined), estilo: "", escuro: () => false }) === null,
    );
  }
}
