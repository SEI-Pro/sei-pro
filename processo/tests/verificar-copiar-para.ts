/**
 * "Copiar para outro processo" em TS: o `arvore` do SeiDaPagina (tela x outro processo) e o modal (validação local,
 * estado de "Copiando...", erro do núcleo, aviso com o botão que abre o link devolvido).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { type Arvore, lerArvore } from "@nucleo/dominio/arvore";
import type { copiarDocumentoPara } from "@nucleo/dominio/documento";
import { ErroSei } from "@nucleo/sessao/erros";
import { Sei } from "@nucleo/sei";
import { definirAnalisador } from "@nucleo/sessao/dom";
import { paginaDe } from "@nucleo/sessao/pagina";
import { DOMParser } from "linkedom";
import { SeiDaPagina } from "../src/pagina/contexto";
import { abrirCopiarPara } from "../src/pagina/menuDoc/copiarPara";
import { fingirDialogos } from "./dialogo";
import { botao, checar, disparar, instalarDom, secao, tique } from "./util";

const AQUI = dirname(fileURLToPath(import.meta.url));
const lerFixture = (nome: string) =>
  readFileSync(join(AQUI, "../../sei-nucleo/tests/fixtures", nome), "utf8").replace(/^<!-- url: .*? -->\n/, "");
const URL_ARVORE = "https://treinamento.sei.sp.gov.br/sei/controlador.php?acao=procedimento_visualizar&id_procedimento=148265";

const LINK = "https://treinamento.sei.sp.gov.br/sei/controlador.php?acao=procedimento_trabalhar&id_procedimento=2&infra_hash=abc";

type Copiar = typeof copiarDocumentoPara;

export async function verificarCopiarPara(): Promise<void> {
  definirAnalisador((html) => new DOMParser().parseFromString(html, "text/html") as unknown as Document);
  const arv = lerArvore(paginaDe(instalarDom(lerFixture("sei41/arvore_completa.html")), URL_ARVORE));
  const interno = arv.documentos.find((d) => d.id === "160173")!;

  secao("copiar para: SeiDaPagina.arvore (tela x outro processo)");
  {
    const outra = { ...arv, protocolo: "99999.999999/2026-99", idProcedimento: "777" } as Arvore;
    const chamadas: Array<string | undefined> = [];
    const proto = Sei.prototype as unknown as { arvore: (r: string, o?: unknown) => Promise<Arvore> };
    const original = proto.arvore;
    proto.arvore = async function (r: string) {
      chamadas.push(r);
      return outra;
    };
    try {
      const sei = new SeiDaPagina("https://treinamento.sei.sp.gov.br/sei/controlador.php", () => arv, () => null);
      checar("sem referencia: a arvore da tela", (await sei.arvore()) === arv);
      checar("o protocolo da tela: a arvore da tela", (await sei.arvore(arv.protocolo)) === arv);
      checar("um documento da tela (nº SEI): a arvore da tela", (await sei.arvore(interno.numero)) === arv);
      checar("tela: nenhuma requisicao (nada chegou ao super)", chamadas.length === 0, chamadas);
      checar("outro processo: segue o super, e devolve a arvore dele", (await sei.arvore("99999.999999/2026-99")) === outra);
      checar("o super foi chamado so com o outro processo", chamadas.join() === "99999.999999/2026-99", chamadas);
    } finally {
      proto.arvore = original;
    }
  }

  secao("copiar para: o modal");
  {
    const doc = instalarDom();
    const restaurar = fingirDialogos(doc);
    const ctx = { topo: doc, doc };
    const sei = {} as Sei;
    const PROC = "00000.000001/2026-11";
    const DESTINO = "00000.000002/2026-22";

    interface Cenario {
      chamadas: string[];
      abas: string[];
      resolver?: (v: Awaited<ReturnType<Copiar>>) => void;
    }
    const montar = async (comportamento: "ok" | "erro" | "pendente" | "sem-link") => {
      const c: Cenario = { chamadas: [], abas: [] };
      const copiar = (async (_sei, numero, destino) => {
        c.chamadas.push(`${numero}->${destino}`);
        if (comportamento === "erro") throw new ErroSei("SEI_NAO_ENCONTRADO", `Nada encontrado no SEI para "${destino}".`);
        if (comportamento === "pendente") return new Promise((r) => (c.resolver = r));
        return {
          alvo: numero,
          mudancas: [],
          aplicado: true,
          resumo: "copiado",
          dados: {
            idDocumento: "5",
            numero: "0123456",
            protocoloDestino: destino,
            ...(comportamento === "ok" ? { linkProcessoDestino: LINK } : {}),
          },
        };
      }) as Copiar;
      const p = abrirCopiarPara(
        { ctx, sei, protocoloDaTela: PROC, copiar, abrirAba: (u) => c.abas.push(u) },
        { numero: interno.numero, titulo: "Despacho <b>x</b> (0103947)" },
      );
      await p;
      const dlg = doc.querySelector("dialog.spro-dialogo") as HTMLDialogElement;
      const campo = dlg.querySelector("input") as HTMLInputElement;
      return { c, dlg, campo };
    };
    const preencherEClicar = async (campo: HTMLInputElement, dlg: HTMLElement, v: string) => {
      campo.value = v;
      disparar(campo, "input");
      botao(dlg, "Copiar")?.click();
      await tique(20);
    };

    {
      const { c, dlg, campo } = await montar("ok");
      checar("titulo do modal", dlg.querySelector("h2")?.textContent === "Copiar documento para outro processo");
      checar(
        "o titulo do documento entra como texto (sem virar marcacao)",
        (dlg.textContent ?? "").includes("Despacho <b>x</b> (0103947)") && !dlg.querySelector(".spro-dialogo-corpo b"),
      );
      checar("campo Processo de destino e botao Copiar", Boolean(campo) && Boolean(botao(dlg, "Copiar")));

      await preencherEClicar(campo, dlg, "   ");
      checar("vazio: mensagem e nenhuma copia", c.chamadas.length === 0 && /Informe o processo/.test(dlg.textContent ?? ""));
      await preencherEClicar(campo, dlg, PROC);
      checar("igual ao da tela: mensagem e nenhuma copia", c.chamadas.length === 0 && /mesmo processo/.test(dlg.textContent ?? ""));
      await preencherEClicar(campo, dlg, PROC.replace(/\D/g, ""));
      checar("igual ao da tela so pelos digitos: tambem recusa", c.chamadas.length === 0);

      await preencherEClicar(campo, dlg, DESTINO);
      checar("copia chamada com o numero do documento e o destino", c.chamadas.join() === `${interno.numero}->${DESTINO}`, c.chamadas);
      const texto = dlg.textContent ?? "";
      checar(
        "aviso de sucesso com o processo e o nº SEI",
        texto.includes(`Documento copiado para o processo ${DESTINO} (nº SEI 0123456).`),
        texto,
      );
      checar("nada abriu sozinho", c.abas.length === 0);
      const abrir = botao(dlg, "Abrir processo de destino");
      checar("botao Abrir processo de destino", Boolean(abrir));
      abrir?.click();
      checar(
        "o botao abre o link devolvido, em uma aba",
        c.abas.length === 1 && c.abas[0] === LINK,
        c.abas,
      );
      dlg.close();
    }

    {
      const { c, dlg, campo } = await montar("sem-link");
      await preencherEClicar(campo, dlg, DESTINO);
      checar(
        "sem link devolvido: o aviso aparece sem o botao",
        (dlg.textContent ?? "").includes("Documento copiado para o processo") && !botao(dlg, "Abrir processo de destino") && c.abas.length === 0,
      );
      dlg.close();
    }

    {
      const { dlg, campo } = await montar("erro");
      await preencherEClicar(campo, dlg, DESTINO);
      const b = botao(dlg, "Copiar");
      checar("erro do nucleo: mensagem no modal", /Nada encontrado no SEI/.test(dlg.textContent ?? ""), dlg.textContent);
      checar("erro do nucleo: botao reabilitado e com o rotulo de volta", Boolean(b) && !b!.disabled);
      checar("erro do nucleo: o modal segue aberto com o que foi digitado", dlg.open && campo.value === DESTINO);
      dlg.close();
    }

    {
      const { c, dlg, campo } = await montar("pendente");
      campo.value = DESTINO;
      const Ev = (doc.defaultView as unknown as { Event: typeof Event }).Event;
      const enter = () => {
        const e = new Ev("keydown", { bubbles: true, cancelable: true });
        Object.defineProperty(e, "key", { value: "Enter" });
        campo.dispatchEvent(e);
      };
      enter();
      enter();
      await tique(20);
      checar("Enter no campo copia uma so vez", c.chamadas.length === 1, c.chamadas);
      const x = botao(dlg, "Fechar (Esc)");
      checar("X desabilitado durante a copia", Boolean(x) && x!.disabled);
      const esc = new Ev("cancel", { cancelable: true });
      dlg.dispatchEvent(esc);
      checar("Esc ignorado durante a copia", esc.defaultPrevented);
      x?.click();
      checar("o modal segue aberto", dlg.open);
      const b = botao(dlg, "Copiando...");
      checar("durante a copia: botao desabilitado com 'Copiando...'", Boolean(b) && b!.disabled);
      botao(dlg, "Copiando...")?.click();
      await tique(10);
      checar("clique repetido durante a copia: uma so chamada", c.chamadas.length === 1, c.chamadas);
      c.resolver?.({ alvo: "x", mudancas: [], aplicado: true, resumo: "", dados: { idDocumento: "1", numero: "1", protocoloDestino: DESTINO } });
      await tique(10);
      checar("terminou: aviso no modal", (dlg.textContent ?? "").includes("Documento copiado para o processo"));
      checar("terminou: X liberado", !botao(dlg, "Fechar (Esc)")!.disabled);
      dlg.close();
    }
    restaurar();
  }
}
