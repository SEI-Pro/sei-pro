/**
 * Marcas de urgência/trancado nos formulários do SEI e bloco Protocolo do Alterar Processo. As fixtures são telas reais do
 * SEI 4.1 e do 5 (`despacho_alterar`, `documento_alterar`, `p_procedimento_alterar`). O "Salvar" do processo é um botão
 * `type=button` com `onclick="confirmarDados()"` (sem evento `submit`): o teste põe um ouvinte de clique no lugar do
 * `onclick` e um ouvinte de `submit` no lugar do `onsubmit="return OnSubmitForm()"` da página. O núcleo e o reenvio são
 * injetados.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { ResultadoEscrita } from "@nucleo/dominio/escrita";
import { definirCss } from "../src/pagina/estilo";
import {
  alternarMarcaNoCampo,
  campoDaMarca,
  ligarMarcasDoDocumento,
  ligarMarcasDoProcesso,
  type OpcoesMarcasDoProcesso,
} from "../src/pagina/formularios/marcas";
import { ID_BLOCO_PROTOCOLO, mostrarProtocoloEAutuacao } from "../src/pagina/formularios/protocolo";
import { segurarEnvio } from "../src/pagina/quadro/escrita";
import { checar, instalarDom, secao, tique } from "./util";

const AQUI = dirname(fileURLToPath(import.meta.url));
const fixture = (pasta: string, arquivo: string) =>
  readFileSync(join(AQUI, "../../sei-nucleo/tests/fixtures", pasta, arquivo), "utf8").replace(/^<!-- url: .*? -->\n/, "");

const OK: ResultadoEscrita = { alvo: "1", mudancas: [], aplicado: true, resumo: "ok" };

function evento(doc: Document, tipo: string): Event {
  const Ev = (doc.defaultView as unknown as { Event: typeof Event }).Event;
  return new Ev(tipo, { bubbles: true, cancelable: true });
}

/** Um clique cancelável no botão; devolve se foi cancelado. */
function clicar(el: Element): boolean {
  const e = evento(el.ownerDocument, "click");
  el.dispatchEvent(e);
  return e.defaultPrevented;
}

function icone(doc: Document, marca: string): HTMLButtonElement {
  return doc.querySelector(`.spro-marca[data-spro-marca="${marca}"]`) as HTMLButtonElement;
}

function ocultar(el: Element | null): void {
  el?.setAttribute("style", "display:none");
}

interface Registro {
  andamentos: string[];
  reenvios: Array<string | null>;
  perguntas: Array<{ titulo: string; falhas: string[]; seguir: string }>;
  aguardes: string[];
  nativos: number;
  validacoes: number;
  opcoes: OpcoesMarcasDoProcesso;
}

function processo(o: {
  usaTrancado?: boolean;
  especificacao?: string;
  falha?: boolean;
  semArvore?: boolean;
  resposta?: boolean;
  recusarSei?: boolean;
  reenvioDoModulo?: boolean;
  idArvore?: string;
}): { doc: Document; form: HTMLFormElement; campo: HTMLInputElement; r: Registro } {
  const doc = instalarDom(fixture("sei41", "p_procedimento_alterar.html"));
  const form = doc.getElementById("frmProcedimentoCadastro") as HTMLFormElement;
  const campo = doc.getElementById("txtDescricao") as HTMLInputElement;
  if (o.especificacao !== undefined) campo.value = o.especificacao;
  const r: Registro = {
    andamentos: [],
    reenvios: [],
    perguntas: [],
    aguardes: [],
    nativos: 0,
    validacoes: 0,
    opcoes: { usaTrancado: false },
  };
  // A página: `onsubmit="return OnSubmitForm()"` (a validação) e `onclick="confirmarDados()"` (o envio nativo).
  form.addEventListener("submit", (e) => {
    r.validacoes += 1;
    if (o.recusarSei) e.preventDefault();
  });
  r.opcoes = {
    usaTrancado: o.usaTrancado ?? false,
    seiDoTopo: async () =>
      o.semArvore
        ? null
        : { sei: {} as never, arv: { protocolo: "99906.713-630.000032/2025-82", idProcedimento: o.idArvore ?? "148265" } as never },
    idDoForm: () => "148265",
    nucleo: {
      registrarAndamento: (async (_sei: unknown, _ref: string, texto: string) => {
        r.andamentos.push(texto);
        if (o.falha) throw new Error("rede caiu");
        return OK;
      }) as never,
    },
    segurar: (f, op) =>
      segurarEnvio(f, {
        ...op,
        ...(o.reenvioDoModulo
          ? {}
          : { reenviar: (_f: HTMLFormElement, b: HTMLElement | null) => void r.reenvios.push(b?.getAttribute("name") ?? null) }),
        mostrarAguarde: (t) => {
          r.aguardes.push(t);
          return () => {};
        },
        perguntar: async (titulo, falhas, seguir) => {
          r.perguntas.push({ titulo, falhas, seguir });
          return o.resposta ?? false;
        },
      }),
  };
  ligarMarcasDoProcesso(doc, r.opcoes);
  // O `onclick` da página. O linkedom não tem fase de captura (o alvo roda antes do documento): o "nativo" entra no
  // documento depois do módulo, o que reproduz a ordem do navegador (captura do módulo, depois o `onclick`).
  doc.addEventListener("click", (e) => {
    if ((e.target as Element).closest?.('[name="btnSalvar"]')) r.nativos += 1;
  });
  return { doc, form, campo, r };
}

export async function verificarFormularios(): Promise<void> {
  secao("Formulários: o estilo do módulo entra no quadro do formulário");
  {
    definirCss(".spro-marca{position:absolute}");
    const estilo = (d: Document) => d.querySelectorAll("style#spro-processo-estilo").length;
    const d1 = instalarDom(fixture("sei41", "despacho_alterar.html"));
    checar("antes de ligar, sem estilo", estilo(d1) === 0);
    ligarMarcasDoDocumento(d1);
    checar("documento: o estilo existe depois de ligar", estilo(d1) === 1);
    const d2 = instalarDom(fixture("sei41", "p_procedimento_alterar.html"));
    ligarMarcasDoProcesso(d2, { usaTrancado: false });
    checar("processo: o estilo existe depois de ligar", estilo(d2) === 1);
    const d3 = instalarDom(fixture("sei41", "p_procedimento_alterar.html"));
    mostrarProtocoloEAutuacao(d3);
    checar("protocolo: o estilo existe depois de mostrar", estilo(d3) === 1);
    ligarMarcasDoProcesso(d3, { usaTrancado: false });
    checar("não duplica o estilo", estilo(d3) === 1);
  }

  secao("Marcas do documento: campoDaMarca");
  for (const [pasta, arquivo] of [
    ["sei41", "despacho_alterar.html"],
    ["sei5", "documento_alterar.html"],
  ] as const) {
    {
      const doc = instalarDom(fixture(pasta, arquivo));
      ligarMarcasDoDocumento(doc);
      const ic = icone(doc, "URGENTE");
      const numero = doc.getElementById("txtNumero") as HTMLInputElement;
      checar(`${pasta}: o ícone entra logo depois de #txtNumero`, Boolean(ic) && numero.nextElementSibling === ic);
      ocultar(numero);
      checar(
        `${pasta}: #txtNumero oculto: a marca vai para #txtNomeArvore`,
        campoDaMarca(ic)?.id === "txtNomeArvore",
        campoDaMarca(ic)?.id,
      );
      numero.removeAttribute("style");
      checar(`${pasta}: #txtNumero visível: ele mesmo`, campoDaMarca(ic)?.id === "txtNumero");
      ocultar(numero);
      ocultar(doc.getElementById("txtNomeArvore"));
      checar(`${pasta}: nenhum campo visível: nulo`, campoDaMarca(ic) === null);
    }
    {
      // Sem o Nome na Árvore e com o Número oculto: nulo; o #txtDinValor nunca vale.
      const doc = instalarDom(fixture(pasta, arquivo));
      ligarMarcasDoDocumento(doc);
      const ic = icone(doc, "URGENTE");
      doc.getElementById("txtNomeArvore")?.remove();
      ocultar(doc.getElementById("txtNumero"));
      doc.getElementById("txtDinValor")?.removeAttribute("style");
      checar(`${pasta}: sem Nome na Árvore, o valor monetário nunca é marcado`, campoDaMarca(ic) === null, campoDaMarca(ic)?.id);
    }
  }

  secao("Marcas do documento: o ícone alterna sem duplicar");
  {
    const doc = instalarDom(fixture("sei41", "despacho_alterar.html"));
    ligarMarcasDoDocumento(doc);
    ligarMarcasDoDocumento(doc);
    checar("ligar duas vezes não duplica o ícone", doc.querySelectorAll(".spro-marca").length === 1);
    checar("só a urgência (sem opção de trancado)", !icone(doc, "TRANCADO"));
    checar("a ajuda de URGENTE diz que não há opção", icone(doc, "URGENTE").title === "Adicionar/remover marca de Urgência");
    const ic = icone(doc, "URGENTE");
    ocultar(doc.getElementById("txtNumero"));
    const nome = doc.getElementById("txtNomeArvore") as HTMLInputElement;
    nome.value = "Minuta ";
    clicar(ic);
    checar("o clique acrescenta (URGENTE)", nome.value === "Minuta (URGENTE)", nome.value);
    clicar(ic);
    checar("o segundo clique tira, sem sobrar espaço", nome.value === "Minuta", nome.value);
    nome.value = "Minuta (urgente)";
    clicar(ic);
    checar("tira a marca em minúsculas", nome.value === "Minuta", nome.value);
    alternarMarcaNoCampo(nome, "URGENTE");
    alternarMarcaNoCampo(nome, "TRANCADO");
    checar("urgente e trancado convivem", nome.value === "Minuta (URGENTE) (TRANCADO)", nome.value);
    alternarMarcaNoCampo(nome, "URGENTE");
    checar("tirar uma deixa a outra", nome.value === "Minuta (TRANCADO)", nome.value);
  }
  {
    // Layout antigo (sem Nome na Árvore): o Número é alargado e recebe a marca.
    const doc = instalarDom(fixture("sei41", "despacho_alterar.html"));
    doc.getElementById("txtNomeArvore")?.remove();
    ligarMarcasDoDocumento(doc);
    const numero = doc.getElementById("txtNumero") as HTMLInputElement;
    checar("sem Nome na Árvore: o Número é alargado", numero.classList.contains("spro-marca-campo-largo"));
    clicar(icone(doc, "URGENTE"));
    checar("e recebe a marca", numero.value === "(URGENTE)", numero.value);
    const outro = instalarDom(fixture("sei41", "despacho_alterar.html"));
    ligarMarcasDoDocumento(outro);
    checar("com Nome na Árvore: o Número não é alargado", !outro.getElementById("txtNumero")?.classList.contains("spro-marca-campo-largo"));
    const sem = instalarDom("<html><body><form id='frmDocumentoCadastro'><input id='txtNumero'></form></body></html>");
    ligarMarcasDoDocumento(sem);
    checar("sem o rótulo Público (não é o formulário do documento): nada", sem.querySelectorAll(".spro-marca").length === 0);
  }

  secao("Marcas do processo: os ícones");
  {
    const a = processo({ usaTrancado: false });
    checar("sem o Lab: só o ícone de urgência", Boolean(icone(a.doc, "URGENTE")) && !icone(a.doc, "TRANCADO"));
    checar("o ícone vem logo depois de #txtDescricao", a.campo.nextElementSibling === icone(a.doc, "URGENTE"));
    const b = processo({ usaTrancado: true, especificacao: "CAU contrato" });
    checar(
      "no Lab: urgência e trancado, nessa ordem",
      b.campo.nextElementSibling === icone(b.doc, "URGENTE") && icone(b.doc, "URGENTE").nextElementSibling === icone(b.doc, "TRANCADO"),
    );
    clicar(icone(b.doc, "TRANCADO"));
    checar("o trancado põe (TRANCADO)", b.campo.value === "CAU contrato (TRANCADO)", b.campo.value);
    clicar(icone(b.doc, "URGENTE"));
    checar("a urgência põe (URGENTE) sem mexer no trancado", b.campo.value === "CAU contrato (TRANCADO) (URGENTE)", b.campo.value);
    clicar(icone(b.doc, "TRANCADO"));
    checar("tirar o trancado não duplica espaço", b.campo.value === "CAU contrato (URGENTE)", b.campo.value);
    ligarMarcasDoProcesso(b.doc, b.r.opcoes);
    checar("ligar duas vezes não duplica", b.doc.querySelectorAll(".spro-marca").length === 2);
    const consultar = instalarDom(
      fixture("sei41", "p_procedimento_alterar.html").replace(
        "acao=procedimento_alterar&acao_origem=procedimento_alterar",
        "acao=procedimento_consultar&acao_origem=procedimento_consultar",
      ),
    );
    ligarMarcasDoProcesso(consultar, { usaTrancado: true });
    checar("a tela de consulta (outra ação) não recebe os ícones", consultar.querySelectorAll(".spro-marca").length === 0);
    const semArvore = instalarDom(
      fixture("sei41", "p_procedimento_alterar.html").replace(
        /(acao=procedimento_alterar&acao_origem=procedimento_alterar)&arvore=1/,
        "$1",
      ),
    );
    ligarMarcasDoProcesso(semArvore, { usaTrancado: true });
    checar("sem arvore=1 também não", semArvore.querySelectorAll(".spro-marca").length === 0);
  }

  secao("Marcas do processo: salvar sem mudar a urgência");
  {
    const t = processo({ especificacao: "CAU contrato" });
    const botaoSalvar = t.form.querySelector('[name="btnSalvar"]') as HTMLElement;
    const cancelado = clicar(botaoSalvar);
    await tique(20);
    checar(
      "nada mudou: o clique segue para o envio nativo",
      !cancelado && t.r.nativos === 1 && t.r.andamentos.length === 0 && t.r.aguardes.length === 0,
    );
  }
  {
    const t = processo({ especificacao: "CAU contrato" });
    clicar(icone(t.doc, "URGENTE"));
    clicar(icone(t.doc, "URGENTE"));
    const cancelado = clicar(t.form.querySelector('[name="btnSalvar"]') as HTMLElement);
    await tique(20);
    checar("mudou e desfez: nenhum andamento", !cancelado && t.r.nativos === 1 && t.r.andamentos.length === 0 && t.r.reenvios.length === 0);
  }
  {
    const t = processo({ usaTrancado: true, especificacao: "CAU contrato" });
    clicar(icone(t.doc, "TRANCADO"));
    const cancelado = clicar(t.form.querySelector('[name="btnSalvar"]') as HTMLElement);
    await tique(20);
    checar("mudou só o trancado: nenhum andamento", !cancelado && t.r.nativos === 1 && t.r.andamentos.length === 0);
  }

  secao("Marcas do processo: salvar mudando a urgência");
  {
    const t = processo({ especificacao: "CAU contrato" });
    clicar(icone(t.doc, "URGENTE"));
    const salvar = t.form.querySelector('[name="btnSalvar"]') as HTMLButtonElement;
    const cancelado = clicar(salvar);
    checar("adicionar: o clique é segurado e o envio nativo ainda não rodou", cancelado && t.r.nativos === 0, t.r.nativos);
    checar("o aviso de espera aparece", t.r.aguardes[0] === "Registrando a marca de urgência no andamento...", t.r.aguardes);
    checar("o botão fica desabilitado durante a escrita", salvar.disabled === true);
    await tique(20);
    checar(
      "o andamento tem o texto exato do legado",
      t.r.andamentos.join("|") === "Adicionada marca de urgência no processo",
      t.r.andamentos,
    );
    checar(
      "o reenvio usa btnSalvar, já habilitado",
      t.r.reenvios.length === 1 && t.r.reenvios[0] === "btnSalvar" && salvar.disabled === false,
      t.r.reenvios,
    );
    checar("sem falha, nenhuma pergunta", t.r.perguntas.length === 0);
  }
  {
    const t = processo({ especificacao: "CAU contrato (URGENTE)" });
    clicar(icone(t.doc, "URGENTE"));
    clicar(t.form.querySelector('[name="btnSalvar"]') as HTMLElement);
    await tique(20);
    checar("remover: texto exato", t.r.andamentos.join("|") === "Removida marca de urgência no processo", t.r.andamentos);
    checar("remover: reenvia com btnSalvar", t.r.reenvios.join(",") === "btnSalvar");
  }
  {
    // O reenvio do módulo (sem injeção): o clique volta ao botão e roda o envio nativo uma vez, sem ser segurado de novo.
    const t = processo({ especificacao: "CAU contrato", reenvioDoModulo: true });
    clicar(icone(t.doc, "URGENTE"));
    clicar(t.form.querySelector('[name="btnSalvar"]') as HTMLElement);
    await tique(20);
    checar("reenvio real: o envio nativo roda uma vez, depois do andamento", t.r.andamentos.length === 1 && t.r.nativos === 1, [
      t.r.andamentos.length,
      t.r.nativos,
    ]);
    checar("e o aviso não aparece de novo", t.r.aguardes.length === 1);
    // Depois do andamento, salvar de novo (o SEI recusou a validação, por exemplo) não repete o andamento.
    clicar(t.form.querySelector('[name="btnSalvar"]') as HTMLElement);
    await tique(20);
    checar("salvar de novo sem mudar: não repete o andamento", t.r.andamentos.length === 1 && t.r.nativos === 2, [
      t.r.andamentos.length,
      t.r.nativos,
    ]);
  }
  {
    const t = processo({ especificacao: "CAU contrato", recusarSei: true });
    clicar(icone(t.doc, "URGENTE"));
    const cancelado = clicar(t.form.querySelector('[name="btnSalvar"]') as HTMLElement);
    await tique(20);
    checar(
      "o SEI recusou a validação: nenhum andamento, nenhum envio, nenhum aviso",
      cancelado &&
        t.r.validacoes === 1 &&
        t.r.andamentos.length === 0 &&
        t.r.nativos === 0 &&
        t.r.reenvios.length === 0 &&
        t.r.aguardes.length === 0,
    );
  }
  {
    // O botão do pé da tela também vale.
    const t = processo({ especificacao: "CAU contrato" });
    clicar(icone(t.doc, "URGENTE"));
    const botoes = t.form.querySelectorAll('[name="btnSalvar"]');
    const doPe = t.doc.querySelectorAll('[name="btnSalvar"]')[1] as Element;
    checar(
      "a tela tem dois botões Salvar (alto e pé), o do pé fora do formulário",
      botoes.length === 1 && t.doc.querySelectorAll('[name="btnSalvar"]').length === 2,
    );
    clicar(doPe);
    await tique(20);
    checar("o do pé também segura e registra", t.r.andamentos.length === 1 && t.r.nativos === 0);
    checar("o reenvio clica o botão do pé (o submitter)", t.r.reenvios.length === 1);
  }

  secao("Marcas do processo: falhas antes do envio");
  {
    const t = processo({ especificacao: "CAU contrato", falha: true, resposta: false });
    clicar(icone(t.doc, "URGENTE"));
    clicar(t.form.querySelector('[name="btnSalvar"]') as HTMLElement);
    await tique(20);
    const p = t.r.perguntas[0];
    checar(
      "falha: pergunta com o título, a causa e 'Salvar mesmo assim'",
      t.r.perguntas.length === 1 &&
        p?.titulo === "Não foi possível registrar o andamento" &&
        p.seguir === "Salvar mesmo assim" &&
        p.falhas[0]?.includes("rede caiu") === true,
      p,
    );
    checar(
      "Voltar: não reenvia e reabilita o botão",
      t.r.reenvios.length === 0 &&
        t.r.nativos === 0 &&
        (t.form.querySelector('[name="btnSalvar"]') as HTMLButtonElement).disabled === false,
    );
    clicar(t.form.querySelector('[name="btnSalvar"]') as HTMLElement);
    await tique(20);
    checar("depois de voltar, um novo salvar tenta de novo", t.r.perguntas.length === 2 && t.r.andamentos.length === 2);
  }
  {
    const t = processo({ especificacao: "CAU contrato", falha: true, resposta: true });
    clicar(icone(t.doc, "URGENTE"));
    clicar(t.form.querySelector('[name="btnSalvar"]') as HTMLElement);
    await tique(20);
    checar("Salvar mesmo assim: reenvia com btnSalvar", t.r.reenvios.join(",") === "btnSalvar");
  }
  {
    const t = processo({ especificacao: "CAU contrato", semArvore: true, resposta: false });
    clicar(icone(t.doc, "URGENTE"));
    clicar(t.form.querySelector('[name="btnSalvar"]') as HTMLElement);
    await tique(20);
    checar(
      "sem a árvore do topo: nada é escrito e o usuário decide",
      t.r.andamentos.length === 0 && t.r.perguntas.length === 1 && t.r.reenvios.length === 0,
      t.r.perguntas,
    );
  }
  {
    const t = processo({ especificacao: "CAU contrato", idArvore: "999", resposta: false });
    clicar(icone(t.doc, "URGENTE"));
    clicar(t.form.querySelector('[name="btnSalvar"]') as HTMLElement);
    await tique(20);
    checar(
      "árvore de outro processo: nada é escrito",
      t.r.andamentos.length === 0 && t.r.perguntas[0]?.falhas[0]?.includes("A árvore na tela não é deste processo") === true,
      t.r.perguntas,
    );
  }

  secao("Marcas do processo: clique duplo");
  {
    const t = processo({ especificacao: "CAU contrato", reenvioDoModulo: true });
    clicar(icone(t.doc, "URGENTE"));
    const botoes = t.doc.querySelectorAll('[name="btnSalvar"]');
    const a = clicar(botoes[0] as Element);
    const b = clicar(botoes[1] as Element);
    await tique(30);
    checar("os dois cliques são cancelados e rodam uma só rodada", a && b && t.r.andamentos.length === 1 && t.r.nativos === 1, [
      t.r.andamentos.length,
      t.r.nativos,
    ]);
  }

  secao("Bloco Protocolo e Data de Autuação");
  {
    const doc = instalarDom(fixture("sei41", "p_procedimento_alterar.html"));
    mostrarProtocoloEAutuacao(doc);
    mostrarProtocoloEAutuacao(doc);
    const bloco = doc.getElementById(ID_BLOCO_PROTOCOLO);
    const barra = doc.getElementById("divInfraBarraComandosSuperior");
    checar(
      "entra uma vez, logo depois da barra superior",
      doc.querySelectorAll(`#${ID_BLOCO_PROTOCOLO}`).length === 1 && barra?.nextElementSibling === bloco,
    );
    const prot = doc.getElementById("txtProtocoloExibir") as HTMLInputElement;
    const dta = doc.getElementById("txtDtaGeracaoExibir") as HTMLInputElement;
    checar("o protocolo vem de #hdnProtocoloFormatado", prot.value === "99906.713-630.000032/2025-82", prot.value);
    checar("a data vem de #hdnDtaGeracao", dta.value === "10/07/2025", dta.value);
    checar(
      "campos só de leitura e sem name (não vão no POST)",
      prot.readOnly && dta.readOnly && !prot.hasAttribute("name") && !dta.hasAttribute("name"),
    );
    checar(
      "rótulos",
      doc.getElementById("lblProtocoloExibir")?.textContent === "Protocolo:" &&
        doc.getElementById("lblDtaGeracaoExibir")?.textContent === "Data de Autuação:",
    );
    const outro = instalarDom(fixture("sei41", "p_procedimento_alterar.html"));
    const velho = outro.createElement("input");
    velho.id = "hdnProtocoloProcedimentoFormatado";
    velho.type = "hidden";
    velho.value = "NOME-ANTIGO";
    outro.getElementById("hdnProtocoloFormatado")?.after(velho);
    mostrarProtocoloEAutuacao(outro);
    checar(
      "o nome antigo do campo tem prioridade, como no legado",
      (outro.getElementById("txtProtocoloExibir") as HTMLInputElement).value === "NOME-ANTIGO",
    );
    const consultar = instalarDom(
      fixture("sei41", "p_procedimento_alterar.html").replace(
        "acao=procedimento_alterar&acao_origem=procedimento_alterar",
        "acao=procedimento_consultar&acao_origem=procedimento_consultar",
      ),
    );
    mostrarProtocoloEAutuacao(consultar);
    checar("fora do Alterar Processo da árvore: nada", !consultar.getElementById(ID_BLOCO_PROTOCOLO));
    const sem = instalarDom("<html><body></body></html>");
    mostrarProtocoloEAutuacao(sem);
    checar("sem formulário: nada", !sem.getElementById(ID_BLOCO_PROTOCOLO));
  }
}
