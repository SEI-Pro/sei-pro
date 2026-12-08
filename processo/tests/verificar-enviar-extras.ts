/**
 * Extras do Enviar Processo: as caixas "Remover marcadores"/"Remover atribuição" (e "Reabrir em data certa" só no SEI 3),
 * a trava do `submit` e a ordem das escritas. A fixture é a tela real do SEI 4.1; a do SEI 3 é um trecho das fontes do
 * `sei3-local` (`procedimento_enviar.php`), sem os campos nativos de reabertura. O núcleo e o reenvio são injetados.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { ResultadoEscrita } from "@nucleo/dominio/escrita";
import { DOMParser } from "linkedom";
import type { ContextoProcesso } from "../src/pagina/contexto";
import {
  AVISO_SEM_PONTE,
  ID_REABRIR,
  ID_REMOVER_ATRIBUICAO,
  ID_REMOVER_MARCADORES,
  ligarExtrasDoEnviar,
  type OpcoesExtras,
} from "../src/pagina/enviar/extras";
import { segurarEnvio, seiDaArvoreDoTopo } from "../src/pagina/quadro/escrita";
import { ATRIBUTO_REABRIR, EVENTO_REABRIR, ligarPonteDaReabertura, pedirReabertura } from "../src/pagina/quadro/ponteReabrir";
import { fingirDialogos } from "./dialogo";
import { botao, checar, instalarDom, secao, tique } from "./util";

const AQUI = dirname(fileURLToPath(import.meta.url));
const nucleo = (arquivo: string) =>
  readFileSync(join(AQUI, "../../sei-nucleo/tests/fixtures/sei41", arquivo), "utf8").replace(/^<!-- url: .*? -->\n/, "");

/** O Enviar do SEI 3: caixa nativa `infraCheckbox` solta e nenhum campo de reabertura programada. */
const ENVIAR_SEI3 = `<html><body>
<form id="frmAtividadeListar" method="post" onsubmit="return OnSubmitForm();" action="controlador.php?acao=procedimento_enviar&id_procedimento=1">
<button type="submit" name="sbmEnviar" id="sbmEnviar" value="Enviar" class="infraButton">Enviar</button>
<input type="text" id="txtUnidade" /><select id="selUnidades"><option>a</option><option>b</option></select>
<div id="divSinRemoverAnotacoes" class="infraDivCheckbox">
  <input type="checkbox" id="chkSinRemoverAnotacoes" name="chkSinRemoverAnotacoes" class="infraCheckbox" tabindex="510" />
  <label id="lblSinRemoverAnotacoes" for="chkSinRemoverAnotacoes" class="infraLabelCheckbox">Remover anotação</label>
</div>
</form></body></html>`;

const OK: ResultadoEscrita = { alvo: "1", mudancas: [], aplicado: true, resumo: "ok" };

function enviar41(): Document {
  return instalarDom(nucleo("p_procedimento_enviar.html"));
}

function marcar(doc: Document, id: string, v = true): void {
  (doc.getElementById(id) as HTMLInputElement).checked = v;
}

/** Um `submit` cancelável, como o do navegador. Devolve se foi cancelado. */
function submeter(form: Element, submitter?: null): boolean {
  const Ev = (form.ownerDocument.defaultView as unknown as { Event: typeof Event }).Event;
  const e = new Ev("submit", { bubbles: true, cancelable: true });
  // Enter no campo de texto: o navegador manda `submitter` nulo.
  if (submitter === null) Object.defineProperty(e, "submitter", { value: null });
  form.dispatchEvent(e);
  return e.defaultPrevented;
}

interface Registro {
  ordem: string[];
  reenvios: Array<{ botao: string | null; desabilitado: boolean }>;
  perguntas: Array<{ titulo: string; falhas: string[]; seguir: string }>;
  aguardes: string[];
  opcoes: OpcoesExtras;
}

function montar(o: {
  falha?: "atribuicao" | "marcadores";
  semArvore?: boolean;
  resposta?: boolean;
  reaberturaProgramada?: boolean;
  reenviarDispara?: boolean;
  idArvore?: string;
  idDoEnviar?: string;
}): Registro {
  const r: Registro = {
    ordem: [],
    reenvios: [],
    perguntas: [],
    aguardes: [],
    opcoes: { reaberturaProgramada: o.reaberturaProgramada ?? false },
  };
  r.opcoes = {
    reaberturaProgramada: o.reaberturaProgramada ?? false,
    seiDoTopo: async () =>
      o.semArvore
        ? null
        : { sei: {} as never, arv: { protocolo: "00001.000001/2026-11", idProcedimento: o.idArvore ?? "148265" } as never },
    idDoEnviar: () => o.idDoEnviar ?? "148265",
    nucleo: {
      atribuirProcesso: (async () => {
        r.ordem.push("atribuicao");
        if (o.falha === "atribuicao") throw new Error("sem acesso");
        return OK;
      }) as never,
      removerMarcadores: (async () => {
        r.ordem.push("marcadores");
        if (o.falha === "marcadores") throw new Error("rede caiu");
        return OK;
      }) as never,
    },
    reenviar: (form, b) => {
      r.reenvios.push({ botao: b?.id ?? null, desabilitado: Boolean((b as HTMLButtonElement | null)?.disabled) });
      if (o.reenviarDispara) submeter(form);
    },
    mostrarAguarde: (t) => {
      r.aguardes.push(t);
      return () => {};
    },
    perguntar: async (titulo, falhas, seguir) => {
      r.perguntas.push({ titulo, falhas, seguir });
      return o.resposta ?? false;
    },
  };
  return r;
}

export async function verificarEnviarExtras(): Promise<void> {
  secao("Extras do Enviar: caixas no SEI 4.1");
  {
    const doc = enviar41();
    const r = montar({});
    await ligarExtrasDoEnviar(doc, { ...r.opcoes, reaberturaProgramada: true });
    const m = doc.getElementById(ID_REMOVER_MARCADORES) as HTMLInputElement | null;
    const a = doc.getElementById(ID_REMOVER_ATRIBUICAO) as HTMLInputElement | null;
    const div = doc.getElementById("divSinRemoverAnotacoes");
    const nativa = doc.getElementById("chkSinRemoverAnotacoes") as HTMLInputElement;
    checar("as duas caixas entram no div da anotação", Boolean(m && a && div?.contains(m) && div.contains(a)));
    checar("com a marcação da caixa nativa", m?.className === nativa.className && a?.className === nativa.className, m?.className);
    checar("nenhuma tem name (não vai no POST)", !m?.hasAttribute("name") && !a?.hasAttribute("name"));
    checar("a nativa fica como estava", nativa.getAttribute("name") === "chkSinRemoverAnotacoes");
    checar(
      "rótulos",
      doc.querySelector('label[for="chkSinRemoverMarcadores"]')?.textContent === "Remover marcadores" &&
        doc.querySelector('label[for="chkSinRemoverAtribuicao"]')?.textContent === "Remover atribuição",
    );
    checar("a de reabrir NÃO entra no 4.1 (tem a reabertura nativa)", !doc.getElementById(ID_REABRIR));
    await ligarExtrasDoEnviar(doc, r.opcoes);
    checar("ligar duas vezes não duplica", doc.querySelectorAll(`#${ID_REMOVER_MARCADORES}`).length === 1);
  }
  {
    // 4.1 e 5 depois do infra: a caixa nativa vem dentro de `div.infraCheckboxDiv`.
    const doc = enviar41();
    const nativa = doc.getElementById("chkSinRemoverAnotacoes") as HTMLInputElement;
    const emb = doc.createElement("div");
    emb.className = "infraCheckboxDiv";
    nativa.className = "infraCheckboxInput";
    nativa.parentElement?.insertBefore(emb, nativa);
    emb.append(nativa);
    const lb = doc.createElement("label");
    lb.className = "infraCheckboxLabel";
    lb.setAttribute("for", "chkSinRemoverAnotacoes");
    emb.append(lb);
    await ligarExtrasDoEnviar(doc, montar({}).opcoes);
    const m = doc.getElementById(ID_REMOVER_MARCADORES) as HTMLInputElement;
    checar(
      "com infraCheckboxDiv, copia o envoltório",
      m.parentElement?.classList.contains("infraCheckboxDiv") === true && m.className === "infraCheckboxInput",
      m.parentElement?.className,
    );
    checar(
      "o rótulo da cópia aponta para a caixa nova",
      m.parentElement?.querySelector("label")?.getAttribute("for") === ID_REMOVER_MARCADORES,
    );
    checar("a cópia não leva name nem marca", !m.hasAttribute("name") && !m.checked);
    checar("o envoltório da nativa continua com a nativa", nativa.parentElement === emb && emb.querySelectorAll("input").length === 1);
  }

  secao("Extras do Enviar: reabrir em data certa (só SEI 3)");
  {
    const doc = instalarDom(ENVIAR_SEI3);
    const arvore = new DOMParser().parseFromString("<html><body></body></html>", "text/html") as unknown as Document;
    const ifr = doc.createElement("iframe");
    ifr.id = "ifrArvore";
    Object.defineProperty(ifr, "contentDocument", { value: arvore });
    doc.body.append(ifr);
    let pedidos = 0;
    arvore.addEventListener(EVENTO_REABRIR, () => {
      if (!arvore.documentElement.hasAttribute(ATRIBUTO_REABRIR)) return;
      arvore.documentElement.removeAttribute(ATRIBUTO_REABRIR);
      pedidos += 1;
    });
    await ligarExtrasDoEnviar(doc, { ...montar({}).opcoes, reaberturaProgramada: true });
    const reabrir = doc.getElementById(ID_REABRIR) as HTMLInputElement | null;
    checar("sem os campos nativos e com a opção ligada, a caixa entra", Boolean(reabrir));
    checar("com a marcação do SEI 3 (infraCheckbox) e sem name", reabrir?.className === "infraCheckbox" && !reabrir.hasAttribute("name"));
    checar(
      "o texto é 'Reabrir processo em data certa'",
      doc.querySelector(`label[for="${ID_REABRIR}"]`)?.textContent === "Reabrir processo em data certa",
    );
    checar("sem marcar, não pede nada", pedidos === 0);
    (reabrir as HTMLInputElement).checked = true;
    (reabrir as HTMLInputElement).dispatchEvent(
      new (doc.defaultView as unknown as { Event: typeof Event }).Event("change", { bubbles: true }),
    );
    checar("marcar dispara a ponte uma vez", pedidos === 1, pedidos);
    checar("o atributo da ponte foi consumido", !arvore.documentElement.hasAttribute(ATRIBUTO_REABRIR));
    checar("a caixa volta desmarcada (marcar de novo reabre)", (reabrir as HTMLInputElement).checked === false);

    // Sem quem atenda o pedido (quadro da árvore sem a ponte): o usuário recebe um aviso.
    const docSemPonte = instalarDom(ENVIAR_SEI3);
    const ifr2 = docSemPonte.createElement("iframe");
    ifr2.id = "ifrArvore";
    Object.defineProperty(ifr2, "contentDocument", { value: new DOMParser().parseFromString("<html><body></body></html>", "text/html") });
    docSemPonte.body.append(ifr2);
    const avisos: string[] = [];
    await ligarExtrasDoEnviar(docSemPonte, { ...montar({}).opcoes, reaberturaProgramada: true, avisar: (t) => void avisos.push(t) });
    const cx = docSemPonte.getElementById(ID_REABRIR) as HTMLInputElement;
    cx.checked = true;
    cx.dispatchEvent(new (docSemPonte.defaultView as unknown as { Event: typeof Event }).Event("change", { bubbles: true }));
    checar("sem a ponte no quadro da árvore: um aviso ao usuário", avisos.length === 1 && avisos[0] === AVISO_SEM_PONTE, avisos);
    checar("sem a ponte: a caixa volta desmarcada", !cx.checked);

    const doc2 = instalarDom(ENVIAR_SEI3);
    await ligarExtrasDoEnviar(doc2, { ...montar({}).opcoes, reaberturaProgramada: false });
    checar(
      "com a opção desligada, a de reabrir não entra",
      !doc2.getElementById(ID_REABRIR) && Boolean(doc2.getElementById(ID_REMOVER_MARCADORES)),
    );
    const txt = doc2.getElementById("txtUnidade") as HTMLElement;
    txt.dispatchEvent(new (doc2.defaultView as unknown as { Event: typeof Event }).Event("blur"));
    checar("ajusta o size de #selUnidades no blur", doc2.getElementById("selUnidades")?.getAttribute("size") === "2");
  }

  secao("Extras do Enviar: trava do submit");
  {
    const doc = enviar41();
    const r = montar({});
    await ligarExtrasDoEnviar(doc, r.opcoes);
    const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement;
    checar(
      "nada marcado: o submit passa direto",
      submeter(form) === false && r.ordem.length === 0 && r.reenvios.length === 0 && r.aguardes.length === 0,
    );
  }
  {
    const doc = enviar41();
    const r = montar({});
    const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement;
    // A validação do SEI (`OnSubmitForm`) roda antes e recusa: o `defaultPrevented` chega marcado.
    form.addEventListener("submit", (e) => e.preventDefault());
    await ligarExtrasDoEnviar(doc, r.opcoes);
    marcar(doc, ID_REMOVER_MARCADORES);
    marcar(doc, ID_REMOVER_ATRIBUICAO);
    submeter(form);
    await tique(20);
    checar("marcadas e o SEI recusou o envio: nada roda", r.ordem.length === 0 && r.reenvios.length === 0 && r.aguardes.length === 0);
  }
  {
    const doc = enviar41();
    const r = montar({});
    await ligarExtrasDoEnviar(doc, r.opcoes);
    const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement;
    marcar(doc, ID_REMOVER_MARCADORES);
    marcar(doc, ID_REMOVER_ATRIBUICAO);
    const preso = submeter(form);
    checar(
      "marcadas: o submit é segurado e o aviso aparece",
      preso && r.aguardes[0] === "Removendo marcadores e atribuição antes de enviar...",
      r.aguardes,
    );
    checar("o botão fica desabilitado durante as escritas", (doc.getElementById("sbmEnviar") as HTMLButtonElement).disabled === true);
    await tique(20);
    checar("atribuição e marcadores rodam, nessa ordem", r.ordem.join(",") === "atribuicao,marcadores", r.ordem);
    checar(
      "o reenvio usa o botão sbmEnviar, já habilitado",
      r.reenvios.length === 1 && r.reenvios[0]?.botao === "sbmEnviar" && r.reenvios[0].desabilitado === false,
      r.reenvios,
    );
    checar("sem falha, nenhuma pergunta", r.perguntas.length === 0);
  }
  {
    const doc = enviar41();
    const r = montar({});
    await ligarExtrasDoEnviar(doc, r.opcoes);
    const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement;
    marcar(doc, ID_REMOVER_ATRIBUICAO);
    submeter(form);
    await tique(20);
    checar("só a atribuição marcada: os marcadores não rodam", r.ordem.join(",") === "atribuicao" && r.reenvios.length === 1, r.ordem);
  }

  secao("Extras do Enviar: falha antes do envio");
  {
    const doc = enviar41();
    const r = montar({ falha: "atribuicao", resposta: false });
    await ligarExtrasDoEnviar(doc, r.opcoes);
    const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement;
    marcar(doc, ID_REMOVER_MARCADORES);
    marcar(doc, ID_REMOVER_ATRIBUICAO);
    submeter(form);
    await tique(20);
    const p = r.perguntas[0];
    checar("a falha de uma não impede a outra", r.ordem.join(",") === "atribuicao,marcadores", r.ordem);
    checar(
      "pergunta com título, a falha e o botão de seguir",
      r.perguntas.length === 1 &&
        p?.titulo === "Não foi possível concluir antes do envio" &&
        p.seguir === "Enviar mesmo assim" &&
        p.falhas.length === 2 &&
        p.falhas[0]?.includes("Remover atribuição") &&
        p.falhas[0]?.includes("sem acesso"),
      p,
    );
    checar(
      "Voltar: não reenvia e reabilita o botão",
      r.reenvios.length === 0 && (doc.getElementById("sbmEnviar") as HTMLButtonElement).disabled === false,
    );
    // Depois de voltar, o usuário pode tentar de novo (a trava foi solta).
    submeter(form);
    await tique(20);
    checar("depois de voltar, um novo envio roda de novo", r.perguntas.length === 2);
  }
  {
    const doc = enviar41();
    const r = montar({ falha: "marcadores", resposta: true });
    await ligarExtrasDoEnviar(doc, r.opcoes);
    const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement;
    marcar(doc, ID_REMOVER_MARCADORES);
    submeter(form);
    await tique(20);
    checar(
      "Enviar mesmo assim: reenvia com sbmEnviar",
      r.reenvios.length === 1 && r.reenvios[0]?.botao === "sbmEnviar" && r.perguntas[0]?.falhas[0]?.includes("rede caiu") === true,
      r,
    );
  }
  {
    const doc = enviar41();
    const r = montar({ semArvore: true, resposta: false });
    await ligarExtrasDoEnviar(doc, r.opcoes);
    const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement;
    marcar(doc, ID_REMOVER_MARCADORES);
    marcar(doc, ID_REMOVER_ATRIBUICAO);
    submeter(form);
    await tique(20);
    checar(
      "sem a árvore do topo: nada é escrito e o usuário decide",
      r.ordem.length === 0 && r.perguntas[0]?.falhas.length === 2 && r.reenvios.length === 0,
      r.perguntas,
    );
  }

  secao("Extras do Enviar: clique duplo e reenvio");
  {
    const doc = enviar41();
    const r = montar({ reenviarDispara: true });
    let liberar: () => void = () => {};
    const segura = new Promise<void>((res) => (liberar = res));
    const base = r.opcoes.nucleo?.atribuirProcesso;
    (r.opcoes.nucleo as { atribuirProcesso: unknown }).atribuirProcesso = async (...a: unknown[]) => {
      await segura;
      return (base as (...x: unknown[]) => Promise<ResultadoEscrita>)(...a);
    };
    await ligarExtrasDoEnviar(doc, r.opcoes);
    const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement;
    marcar(doc, ID_REMOVER_ATRIBUICAO);
    const primeiro = submeter(form);
    const segundo = submeter(form);
    checar("os dois submits são cancelados", primeiro && segundo);
    liberar();
    await tique(30);
    checar("uma só rodada de escritas e um só reenvio", r.ordem.length === 1 && r.reenvios.length === 1, [r.ordem, r.reenvios.length]);
    checar("o reenvio (que dispara submit) não é segurado de novo", r.ordem.length === 1 && r.aguardes.length === 1);
    const terceiro = submeter(form);
    checar("depois do reenvio a página navega: outro submit continua cancelado", terceiro === true);
  }

  secao("Extras do Enviar: diálogo padrão e envio recusado no reenvio");
  {
    const doc = enviar41();
    const restaurar = fingirDialogos(doc);
    const r = montar({ falha: "atribuicao" });
    delete r.opcoes.perguntar;
    await ligarExtrasDoEnviar(doc, r.opcoes);
    const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement;
    marcar(doc, ID_REMOVER_ATRIBUICAO);
    submeter(form);
    await tique(20);
    const dlg = doc.querySelector("dialog.spro-dialogo");
    checar(
      "o diálogo mostra a falha e os dois botões",
      Boolean(dlg) &&
        (dlg?.textContent ?? "").includes("sem acesso") &&
        Boolean(botao(doc.body, "Voltar")) &&
        Boolean(botao(doc.body, "Enviar mesmo assim")),
      dlg?.textContent,
    );
    botao(doc.body, "Enviar mesmo assim")?.click();
    await tique(20);
    checar("clicar em 'Enviar mesmo assim' reenvia", r.reenvios.length === 1);
    restaurar();
  }
  {
    // O reenvio recusado pela validação do SEI solta a trava: o usuário corrige e tenta de novo.
    const doc = enviar41();
    const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement;
    let rodadas = 0;
    let recusar = true;
    form.addEventListener("submit", (e) => {
      if (recusar && rodadas > 0) e.preventDefault();
    });
    segurarEnvio(form, {
      precisa: () => true,
      antes: async () => {
        rodadas += 1;
        return [];
      },
      aguarde: "x",
      tituloFalha: "t",
      rotuloSeguir: "s",
      mostrarAguarde: () => () => {},
      reenviar: (f) => void submeter(f),
    });
    submeter(form);
    await tique(20);
    recusar = false;
    submeter(form);
    await tique(20);
    checar("depois de um reenvio recusado, outro envio roda as escritas de novo", rodadas === 2, rodadas);
  }

  secao("Extras do Enviar: Enter (submitter nulo) e árvore de outro processo");
  {
    const doc = enviar41();
    const r = montar({});
    await ligarExtrasDoEnviar(doc, r.opcoes);
    const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement;
    marcar(doc, ID_REMOVER_MARCADORES);
    checar("Enter: o submit é segurado", submeter(form, null));
    await tique(20);
    checar("Enter: o reenvio usa #sbmEnviar", r.reenvios.length === 1 && r.reenvios[0]?.botao === "sbmEnviar", r.reenvios);
  }
  {
    const doc = enviar41();
    const r = montar({ idArvore: "999", idDoEnviar: "148265", resposta: false });
    await ligarExtrasDoEnviar(doc, r.opcoes);
    const form = doc.getElementById("frmAtividadeListar") as HTMLFormElement;
    marcar(doc, ID_REMOVER_MARCADORES);
    marcar(doc, ID_REMOVER_ATRIBUICAO);
    submeter(form);
    await tique(20);
    checar(
      "árvore de outro processo: nada é escrito e o usuário escolhe",
      r.ordem.length === 0 &&
        r.perguntas[0]?.falhas.length === 2 &&
        r.perguntas[0].falhas.every((f) => f.includes("A árvore na tela não é deste processo")) &&
        r.reenvios.length === 0,
      r.perguntas,
    );
  }

  secao("Ponte da reabertura e modal");
  {
    const doc = instalarDom("<html><body></body></html>");
    const restaurar = fingirDialogos(doc);
    checar(
      "sem a escuta: false e o atributo é limpo",
      pedirReabertura(doc) === false && !doc.documentElement.hasAttribute(ATRIBUTO_REABRIR),
    );
    const recarregados: string[] = [];
    let acompanhadas = 0;
    let leituras = 0;
    let falharLeitura = false;
    let acomp: unknown = { disponivel: true, valor: null };
    const ctx = {
      topo: doc,
      doc,
      sigiloso: false,
      reaberturaProgramada: false,
      agora: () => new Date(2026, 11, 7, 10, 0),
      loja: {
        ler: (n: string) => ({ dado: n === "acompanhamento" ? acomp : { disponivel: true, valor: { especificacao: "esp" } } }),
      },
      recarregar: (n: string) => void recarregados.push(n),
      op: {
        opcoesAcompanhamento: async () => ({ grupos: [], atual: undefined }),
        lerAcompanhamento: async () => {
          leituras += 1;
          if (falharLeitura) throw new Error("Sessão expirada.");
          return { id: "7", observacao: "obs existente", observacaoBruta: "obs existente" };
        },
        acompanhar: async () => {
          acompanhadas += 1;
          return OK;
        },
      },
    } as unknown as ContextoProcesso & { sigiloso: boolean };
    ligarPonteDaReabertura(ctx);
    const aviso = () => doc.querySelector(".spro-aviso")?.textContent ?? "";
    const dialogo = () => doc.querySelector("dialog.spro-dialogo");

    (ctx as { sigiloso: boolean }).sigiloso = true;
    checar("com a escuta: true", pedirReabertura(doc) === true);
    checar("sigiloso: avisa e não abre o modal", !dialogo() && /não está disponível/.test(aviso()), aviso());
    (ctx as { sigiloso: boolean }).sigiloso = false;
    doc.querySelector(".spro-aviso")?.remove();

    // SEI 3: a árvore não carrega o painel e a fatia nunca fica pronta. O modal lê o acompanhamento por conta própria.
    acomp = { disponivel: false, motivo: "x" };
    pedirReabertura(doc);
    await tique(20);
    const dSem = dialogo();
    checar(
      "fatia indisponível: faz 1 leitura pelo núcleo e abre o modal com a reabertura ligada",
      leituras === 1 && Boolean(dSem) && dSem?.querySelector<HTMLInputElement>("input.spro-p-interruptor")?.checked === true,
      [leituras, Boolean(dSem)],
    );
    checar(
      "preserva o acompanhamento existente (a observação lida vem no campo)",
      dSem?.querySelector<HTMLTextAreaElement>("textarea")?.value === "obs existente",
      dSem?.querySelector<HTMLTextAreaElement>("textarea")?.value,
    );
    checar("sem recarregar a fatia (nenhuma requisição à toa)", recarregados.length === 0, recarregados);
    (dSem as unknown as { close(): void }).close();
    doc.querySelector(".spro-aviso")?.remove();

    falharLeitura = true;
    pedirReabertura(doc);
    await tique(20);
    checar(
      "leitura falha: mostra o erro, sem modal e sem ficar preso em 'marque de novo'",
      !dialogo() && /Sessão expirada/.test(aviso()) && !/Marque de novo/.test(aviso()),
      aviso(),
    );
    falharLeitura = false;
    doc.querySelector(".spro-aviso")?.remove();

    acomp = { disponivel: true, valor: null };
    pedirReabertura(doc);
    await tique(20);
    const d = dialogo();
    const chave = d?.querySelector<HTMLInputElement>("input.spro-p-interruptor");
    const quando = d?.querySelector<HTMLInputElement>('input[type="datetime-local"]');
    checar(
      "abre o modal com a reabertura ligada e o campo da data visível",
      Boolean(d) && chave?.checked === true && quando?.hasAttribute("hidden") === false,
      [Boolean(d), chave?.checked],
    );
    botao(doc.body, "Salvar")?.click();
    await tique(20);
    checar(
      "salvar sem a data mostra 'Informe a data da reabertura.' e não grava",
      /Informe a data da reabertura/.test(d?.textContent ?? "") && acompanhadas === 0,
      d?.textContent,
    );
    restaurar();
  }

  secao("seiDaArvoreDoTopo");
  {
    const doc = instalarDom("<html><body></body></html>");
    checar("sem #ifrArvore: null", (await seiDaArvoreDoTopo(doc.defaultView as unknown as Window, 20)) === null);
    const ifr = doc.createElement("iframe");
    ifr.id = "ifrArvore";
    Object.defineProperty(ifr, "contentDocument", {
      configurable: true,
      value: new DOMParser().parseFromString("<html><body></body></html>", "text/html"),
    });
    doc.body.append(ifr);
    checar("quadro sem árvore no prazo: null", (await seiDaArvoreDoTopo(doc.defaultView as unknown as Window, 30)) === null);
    Object.defineProperty(ifr, "contentDocument", {
      configurable: true,
      value: new DOMParser().parseFromString(nucleo("arvore.html"), "text/html"),
    });
    const achado = await seiDaArvoreDoTopo(doc.defaultView as unknown as Window, 30);
    checar(
      "com a árvore do quadro: devolve o sei e a árvore, sem requisição",
      Boolean(achado?.sei) && Boolean(achado?.arv.protocolo),
      achado?.arv.protocolo,
    );
    checar(
      "o sei resolve o processo da tela sem pesquisa",
      (await achado?.sei.localizar(achado.arv.protocolo))?.idProcedimento === achado?.arv.idProcedimento,
    );
  }
}
