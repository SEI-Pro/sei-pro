/**
 * Valores padrao do documento novo (opcao `newdocdefault` e as `newdoc*`), nos formularios de gerar (interno) e de
 * receber (externo): porte de `setNewDocDefault`. So preenche o formulario; quem grava e o usuario. O que ja vem
 * preenchido (volta de um erro de validacao do SEI, por exemplo) fica como esta. Nenhuma requisicao.
 */
import type { Contexto } from "./iniciar";
import { clicar, esperarHipotese, nivelNaoPublicoMarcado, selecionar, semEscolha } from "./novoProcesso";

const ACAO_INTERNO = "controlador.php?acao=documento_gerar&acao_origem=documento_gerar&arvore=1";
const ACAO_EXTERNO = "controlador.php?acao=documento_receber&acao_origem=documento_receber&arvore=1";

function preencher(el: Element | null, valor: string): void {
  const campo = el as HTMLInputElement | null;
  if (campo && valor && !campo.value) campo.value = valor;
}

/** Como o `:visible` do legado, para o que o SEI esconde por `display`. */
function visivel(win: Window, el: Element | null): boolean {
  for (let no = el as HTMLElement | null; no; no = no.parentElement) {
    if (no.hidden || no.style?.display === "none" || win.getComputedStyle?.(no)?.display === "none") return false;
  }
  return !!el;
}

const dataDeHoje = (d: Date) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;

/** Nato ou digitalizado (`digitalizado_N`, N = tipo de conferencia); ausente = nato. */
function formato(doc: Document, valor: string): void {
  const nato = doc.querySelector<HTMLInputElement>("#optNato");
  const digitalizado = doc.querySelector<HTMLInputElement>("#optDigitalizado");
  const marcado = (r: HTMLInputElement | null) => !!r && (r.checked || r.hasAttribute("checked"));
  const quer = valor.includes("digitalizado");
  // Outro formato ja marcado e escolha do usuario.
  if (marcado(quer ? nato : digitalizado)) return;
  clicar(quer ? digitalizado : nato);
  if (!quer) return;
  const tipo = doc.querySelector<HTMLSelectElement>("#selTipoConferencia");
  const n = String(Number.parseInt(valor.split("_")[1] ?? "", 10));
  if (tipo && semEscolha(tipo) && [...tipo.options].some((o) => o.value === n)) selecionar(tipo, n);
}

function aplicar(c: Contexto, externo: boolean, agora: () => Date): void {
  const { doc, win } = c;
  const padrao = c.config.novoDocumento;
  const q = (s: string) => doc.querySelector(s);
  if (externo) {
    formato(doc, padrao.formato);
    if (padrao.dataDeHoje) preencher(q("#txtDataElaboracao"), dataDeHoje(agora()));
  }
  // Lido antes de qualquer clique: e o que o SEI (ou o usuario) trouxe marcado.
  const restritivo = nivelNaoPublicoMarcado(doc);
  if (padrao.publico && !restritivo) clicar(q("#optPublico"));
  if (visivel(win, q("#txtNumero"))) preencher(q("#txtNumero"), padrao.numero);
  preencher(q("#txaObservacoes"), padrao.observacoes);
  preencher(q("#txtDescricao"), padrao.especificacao);
  if (padrao.sigilo) {
    const radio = doc.querySelector<HTMLInputElement>(`input[name="rdoNivelAcesso"][value="${padrao.sigilo.nivel.replace(/"/g, "")}"]`);
    // Um nivel restritivo ja marcado nao e trocado por outro.
    if (restritivo && !(radio && (radio.checked || radio.hasAttribute("checked")))) return;
    clicar(radio);
    esperarHipotese(c, padrao.sigilo.hipotese, true);
  }
}

export function recursoNovoDocumento(c: Contexto, agora: () => Date = () => new Date()): void {
  const { doc, win } = c;
  const form = doc.querySelector("form#frmDocumentoCadastro");
  if (!form) return;
  // O campo do modelo de documento aceita o numero inteiro, com ou sem os padroes ligados.
  doc.querySelector("#txtProtocoloDocumentoTextoBase")?.removeAttribute("maxlength");
  if (!c.config.novoDocumento.ligado) return;
  const acao = form.getAttribute("action") ?? "";
  const externo = acao.includes(ACAO_EXTERNO);
  if (!externo && !acao.includes(ACAO_INTERNO)) return;
  // O `inicializar()` do SEI roda no onload e mexe nos campos: preencher so depois dele.
  if (doc.readyState === "loading" || doc.readyState === "interactive") {
    win.addEventListener("load", () => aplicar(c, externo, agora), { once: true });
  } else aplicar(c, externo, agora);
}
