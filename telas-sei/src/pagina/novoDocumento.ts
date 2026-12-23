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
  const quer = valor.includes("digitalizado");
  // Outro formato ja marcado e escolha do usuario.
  if (marcado(quer ? nato : digitalizado)) return;
  clicar(quer ? digitalizado : nato);
  if (!quer) return;
  const tipo = doc.querySelector<HTMLSelectElement>("#selTipoConferencia");
  const n = String(Number.parseInt(valor.split("_")[1] ?? "", 10));
  if (tipo && semEscolha(tipo) && [...tipo.options].some((o) => o.value === n)) selecionar(tipo, n);
}

const marcado = (r: HTMLInputElement | null) => !!r && (r.checked || r.hasAttribute("checked"));

/**
 * O SEI devolveu o formulario ja preenchido (volta de um erro, recarga do proprio formulario)? So conta campo que o
 * usuario (ou este preenchimento, antes) preenche e esta a vista. Nivel e hipotese nao contam, porque o SEI os sugere
 * num formulario novo; a data so conta no externo, porque o interno a traz oculta e ja preenchida.
 */
function reexibido(win: Window, doc: Document, externo: boolean): boolean {
  const campos = ["#txtNumero", "#txtDescricao", "#txaObservacoes", ...(externo ? ["#txtDataElaboracao"] : [])];
  const preenchido = (s: string) => {
    const el = doc.querySelector<HTMLInputElement>(s);
    return !!el?.value && el.getAttribute("type") !== "hidden" && visivel(win, el);
  };
  return campos.some(preenchido) || ["#optNato", "#optDigitalizado"].some((s) => marcado(doc.querySelector(s)));
}

/** Passa a valer quando o usuario mexe na hipotese ou no nivel (os cliques do script nao geram estes eventos). */
function vigiarEscolha(doc: Document): () => boolean {
  let mexeu = false;
  const alvo = '#selHipoteseLegal, input[name="rdoNivelAcesso"], label[for="optPublico"], label[for="optRestrito"], label[for="optSigiloso"]';
  const ouvir = (e: Event) => {
    const el = e.target as Element | null;
    // Com `substituiselecao`, quem o usuario usa e a caixa com busca logo depois da original.
    const combo = el?.closest?.(".spro-caixa-busca")?.previousElementSibling;
    if (el?.closest?.(alvo) || combo?.id === "selHipoteseLegal") mexeu = true;
  };
  doc.addEventListener("pointerdown", ouvir, true);
  doc.addEventListener("keydown", ouvir, true);
  return () => mexeu;
}

function aplicar(c: Contexto, externo: boolean, agora: () => Date): void {
  const { doc, win } = c;
  const padrao = c.config.novoDocumento;
  const q = (s: string) => doc.querySelector(s);
  // Lidos antes de preencher e de clicar: e o que o SEI (ou o usuario) trouxe.
  const voltou = reexibido(win, doc, externo);
  const restritivo = nivelNaoPublicoMarcado(doc);
  const nivelEscolhido = voltou && [...doc.querySelectorAll<HTMLInputElement>('input[name="rdoNivelAcesso"]')].some(marcado);
  if (externo) {
    formato(doc, padrao.formato);
    if (padrao.dataDeHoje) preencher(q("#txtDataElaboracao"), dataDeHoje(agora()));
  }
  if (padrao.publico && !restritivo && !nivelEscolhido) clicar(q("#optPublico"));
  if (visivel(win, q("#txtNumero"))) preencher(q("#txtNumero"), padrao.numero);
  preencher(q("#txaObservacoes"), padrao.observacoes);
  preencher(q("#txtDescricao"), padrao.especificacao);
  if (padrao.sigilo) {
    const { hipotese, nivel } = padrao.sigilo;
    const radio = doc.querySelector<HTMLInputElement>(`input[name="rdoNivelAcesso"][value="${nivel.replace(/"/g, "")}"]`);
    // Um nivel restritivo ja marcado nao e trocado por outro; num formulario reexibido, nenhum.
    if ((restritivo || nivelEscolhido) && !marcado(radio)) return;
    const mexeu = vigiarEscolha(doc);
    clicar(radio);
    // Como no legado, a hipotese configurada vence a sugerida pelo SEI, mas nao a escolhida a mao.
    esperarHipotese(c, hipotese, { pode: (sel) => !mexeu() && marcado(radio) && (!voltou || semEscolha(sel)), insistir: true });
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
