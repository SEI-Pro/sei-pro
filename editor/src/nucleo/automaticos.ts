import type { Editor } from "../adaptador";
import { reabilitarSalvar } from "../adaptador/ck4";
import type { Contexto } from "../recursos/tipos";
import { avisarEditor } from "../ui/avisar";
import { escaparHtml } from "../util/html";
import { contarSigilo, corpoInerte, tarjarMarcas } from "../util/sigilo";
import { adicionarBotaoTarja, INTERVALO_MS } from "./barra/montar";
import { prepararInstanciaCk4 } from "./ck4/instancias";
import { chamarGlobal } from "./compat";
import { marcarInstanciaAtual } from "./estado";

/** Espera entre aplicar o conteudo e salvar no documento automatico (o `setTimeout(..., 1500)` do legado). */
const ESPERA_AUTOMATICO_MS = 1500;

/** Botoes que salvam no CK5, que nao tem `form` (os mesmos seletores do legado): clica no primeiro que existir. */
const SELETOR_SALVAR_CK5 =
  '.cke_button__save, button[data-cke-tooltip-text*="Salvar"], button[aria-label*="Salvar"], #divInfraBarraComandosSuperior button';

type Sessao = Pick<Storage, "getItem" | "removeItem">;

/**
 * O documento da certidao: o HTML literal do legado (`setDocCertidao`). O nome do documento vem da pagina e entra
 * como TEXTO (escapado); o conteudo e o corpo do documento original, HTML do proprio fluxo da extensao, e entra como HTML.
 */
export function modeloCertidao(nomeDocumento: string, conteudoHtml: string): string {
  const nomeSeguro = escaparHtml(nomeDocumento);
  return [
    `<p class="Texto_Centralizado_Maiusculas_Negrito">CERTIDÃO</p>`,
    `<p class="Texto_Centralizado_Maiusculas_Negrito">CÓPIA DE DOCUMENTO OFICIAL COM RESTRIÇÃO LEGAL DE PARTE(S) SOB SIGILO<br><br></p>`,
    `<p class="Texto_Alinhado_Esquerda">Em observância à <a class="ancoraSei legisSeiPro" data-norma="Lei12527" data-normafull="Lei nº 12.527, de 18 de novembro de 2011" data-index="0" data-cke-saved-href="http://www.planalto.gov.br/ccivil_03/_Ato2011-2014/2011/Lei/L12527.htm" href="http://www.planalto.gov.br/ccivil_03/_Ato2011-2014/2011/Lei/L12527.htm" target="_blank" data-reflinkpro="HdNxK8xI">Lei nº 12.527, de 18 de novembro de 2011</a>, que estabelece, em seu artigo 7º, §2º, que:</p>`,
    `<p class="Citacao">Art. 7º O acesso à informação de que trata esta Lei compreende, entre outros, os direitos de obter:<br></p>`,
    `<p class="Citacao">(...)</p>`,
    `<p class="Citacao">§2º Quando não for autorizado acesso integral à informação, por ser ela parcialmente sigilosa, é assegurado o acesso à parte não sigilosa por meio de certidão, extrato ou cópia com ocultação da parte sob sigilo.</p>`,
    `<p class="Citacao">(...)</p>`,
    `<p class="Texto_Alinhado_Esquerda">Como servidor(a) público(a) em exercício, aponho minha assinatura e confiro fé pública ao documento abaixo, confirmando que esta versão se trata de cópia fiel da documentação original, havendo sido ocultadas (tarjadas) exclusivamente as informações protegidas por sigilo legal, assegurando a fidelidade da informação pública. Assim, esta versão passa a coexistir com o documento integral criado com o amparo da citada Lei.</p>`,
    `<p class="Texto_Alinhado_Esquerda"><br></p>`,
    `<table border="0" cellspacing="1" cellpadding="1" style="border-collapse:collapse;border-color: rgb(206 206 206);margin-left:auto;margin-right:auto;width:100%;">`,
    `   <tbody>`,
    `       <tr>`,
    `           <td style="background-color: rgb(238, 238, 238);">`,
    `               <p class="Texto_Centralizado" id="">Início do(a) ${nomeSeguro}</p>`,
    `           </td>`,
    `       </tr>`,
    `       <tr>`,
    `           <td contenteditable="false">`,
    `               <p class="Tabela_Texto_Alinhado_Esquerda"><br></p>`,
    `               ${conteudoHtml}`,
    `               <p class="Tabela_Texto_Alinhado_Esquerda"><br></p>`,
    `           </td>`,
    `       </tr>`,
    `       <tr>`,
    `           <td style="background-color: rgb(238, 238, 238);">`,
    `               <p class="Texto_Centralizado">Fim do(a) ${nomeSeguro}<br></p>`,
    `           </td>`,
    `       </tr>`,
    `   </tbody>`,
    `</table>`,
    `<p class="Texto_Alinhado_Esquerda"><br></p>`,
  ].join("");
}

interface Ck4 {
  name?: string;
  title?: string;
  config?: { title?: string };
  container?: { $?: HTMLElement };
}

const nomeDe = (editor: Editor): string => (editor as Ck4).name ?? "";

/** Titulo da secao: o `editor.title` do CK4 ou, sem ele, o titulo da configuracao. */
function tituloDe(editor: Editor): string {
  const e = editor as Ck4;
  return e.title || e.config?.title || "";
}

/** `title` do iframe do corpo (no SEI 3: "Editor de Rich Text, txaEditor_N"); o iframe mora no container da instancia. */
function tituloDoIframe(editor: Editor): string {
  return (editor as Ck4).container?.$?.querySelector("iframe")?.getAttribute("title") ?? "";
}

/**
 * Secao CK4 que recebe o conteudo dos fluxos automaticos (o `getEditorAutomaticoPro`). SEI 3: o `title` do primeiro
 * iframe editavel traz o nome da instancia e ela e a escolhida. SEI 4.1 (secoes): a editavel cujo titulo contem
 * "corpo" (a primeira editavel pode ser "Processo e Interessado"); sem ela, a primeira editavel.
 */
export function alvoAutomaticoCk4(c: Contexto): { editor: Editor; doc: Document } | null {
  if (c.adaptador.versao !== 4) return null;
  const editaveis = c.adaptador.getAllInstances().filter((e) => !c.adaptador.somenteLeitura(e));
  const primeira = editaveis[0];
  if (!primeira) return null;
  const doAlvo = (editor: Editor): { editor: Editor; doc: Document } | null => {
    const doc = c.adaptador.getBodyContainer(editor)?.ownerDocument;
    return doc ? { editor, doc } : null;
  };
  const titulo = tituloDoIframe(primeira);
  if (titulo.includes(",")) {
    const nome = (titulo.split(",")[1] ?? "").trim();
    const porNome = c.adaptador.getAllInstances().find((e) => nomeDe(e) === nome);
    if (porNome) return doAlvo(porNome);
  }
  const corpo = editaveis.find((e) => /corpo/i.test(tituloDe(e) || tituloDoIframe(e)));
  return doAlvo(corpo ?? primeira);
}

/**
 * Salva (o `submitEditorPro`). CK5: nao ha `form`; o salvamento e o botao Salvar da barra. CK4: envia o formulario
 * da instancia.
 */
export function submeter(c: Contexto, editor: Editor): void {
  if (c.adaptador.versao === 5) {
    c.doc.querySelector<HTMLElement>(SELETOR_SALVAR_CK5)?.click();
    return;
  }
  const form = (editor as { element?: { $?: { form?: { submit?: () => void } | null } } }).element?.$?.form;
  form?.submit?.();
}

/** Falha de um passo avisa no console e nao impede os seguintes (o `trycatch` do legado). */
function tentar(nome: string, fn: () => void): void {
  try {
    fn();
  } catch (e) {
    console.warn(`[SEIPro] ${nome} falhou:`, e instanceof Error ? e.message : String(e));
  }
}

/** Valor guardado no `sessionStorage` no formato do `sessionStorageStorePro` (JSON); so texto nao vazio serve. */
function ler(sessao: Sessao, chave: string): string | null {
  try {
    const bruto = sessao.getItem(chave);
    if (bruto === null) return null;
    const valor: unknown = JSON.parse(bruto);
    return typeof valor === "string" && valor ? valor : null;
  } catch {
    return null;
  }
}

/** `acao_pro` do hash da URL do editor (`...#&acao_pro=set_certidao`); aceita tambem no `?` como o legado. */
function acaoPro(url: string): string | null {
  const [antes = "", hash = ""] = url.split(/#(.*)/s);
  const partes = [...hash.split("&"), ...(antes.split("?")[1] ?? "").split("&")];
  for (const p of partes) {
    const [k, v = ""] = p.split("=");
    if (k === "acao_pro") {
      try {
        return decodeURIComponent(v);
      } catch {
        return v;
      }
    }
  }
  return null;
}

/** Aviso da certidao que nao recebeu a tarja (texto novo, sem equivalente no legado). */
export const MSG_TARJA_FALHOU = "Não foi possível aplicar a tarja de sigilo; a certidão não foi salva.";

/** Aviso da certidao de um documento sem nada marcado nem tarjado (texto novo, sem equivalente no legado). */
export const MSG_SEM_MARCA =
  "Nenhum trecho com marca de sigilo foi encontrado no documento; a certidão não foi salva. Marque os trechos sigilosos, aplique a tarja e salve.";

/**
 * O conteudo da certidao ja tarjado, ANTES de entrar no editor: cada `span.sigiloSEI` vira a tarja, sem guardar o texto
 * original (nem o `data-text` de tarja antiga) e sem o link em volta. O sigilo nao pode depender do editor: o CK5 descarta o que o schema dele
 * nao conhece, e a tarja aplicada la dentro nao acharia a marca. `ocultos` conta as tarjas do resultado; null se nao deu
 * para processar (nada entra no editor).
 */
export function tarjarConteudoDaCertidao(doc: Document, conteudoHtml: string): { html: string; ocultos: number } | null {
  try {
    const corpo = corpoInerte(doc, conteudoHtml);
    tarjarMarcas(corpo, { guardarOriginal: false });
    for (const tarja of corpo.querySelectorAll("[data-text]")) tarja.removeAttribute("data-text");
    const depois = contarSigilo(corpo);
    return depois.marcas === 0 ? { html: corpo.innerHTML, ocultos: depois.tarjas } : null;
  } catch {
    return null;
  }
}

/** A certidao nao salva: registra o motivo, avisa e deixa o editor aberto. */
function recusarCertidao(c: Contexto, motivo: string, mensagem = MSG_TARJA_FALHOU): false {
  console.warn("[SEIPro] certidao nao salva:", motivo);
  avisarEditor(c.doc, mensagem);
  return false;
}

/**
 * Tarja obrigatoria da certidao: a certidao existe para ocultar o trecho sigiloso, e salvar sem a tarja deixaria o texto
 * nas versoes do documento. So devolve true (pode salvar) se: havia o que ocultar (`ocultos`), o `actionsMarkSigilo` rodou
 * (recurso sigilo presente, sem lancar) e o HTML que o SEI gravaria nao tem marca em claro, tarja com o texto original nem link em volta de tarja.
 */
function tarjarCertidao(c: Contexto, editor: Editor, primeiroArg: null | undefined, ocultos: number): boolean {
  if (ocultos === 0) return recusarCertidao(c, "o documento nao tem marca de sigilo", MSG_SEM_MARCA);
  const fn = (c.win as unknown as Record<string, unknown>).actionsMarkSigilo;
  try {
    if (typeof fn !== "function") throw new Error("actionsMarkSigilo ausente");
    fn.call(c.win, primeiroArg, "apply", false, false, editor);
    const gravado = contarSigilo(corpoInerte(c.doc, c.adaptador.getData(editor)));
    if (gravado.marcas > 0) throw new Error("ficou marca de sigilo sem tarja");
    if (gravado.comOriginal > 0) throw new Error("a tarja ainda carrega o texto original");
    if (gravado.links > 0) throw new Error("ficou o link em volta da tarja");
    return true;
  } catch (e) {
    return recusarCertidao(c, `a tarja falhou: ${e instanceof Error ? e.message : String(e)}`);
  }
}

/**
 * Tarja, salvar habilitado e envio: o fim comum dos fluxos. Na certidao a tarja e obrigatoria (sem ela nada e salvo e o
 * editor fica aberto); no documento automatico cada passo e isolado e a falha de um nao impede o envio.
 */
function tarjarESalvar(c: Contexto, editor: Editor, modo: "certidao" | "automatico", ocultos = 0): void {
  const primeiroArg = c.adaptador.versao === 5 ? null : undefined;
  if (modo === "certidao") {
    if (!tarjarCertidao(c, editor, primeiroArg, ocultos)) return;
  } else tentar("actionsMarkSigilo", () => chamarGlobal(c, "actionsMarkSigilo", primeiroArg, "apply", false, false, editor));
  tentar("reabilitarSalvar", () => reabilitarSalvar(c));
  tentar("submeter", () => submeter(c, editor));
}

const NOME_DA_CHAVE = {
  certidao: { acao: "set_certidao", dados: "dadosDocCertidao", nome: "nomeDocCertidao" },
  automatico: { acao: "set_automatico", dados: "dadosDocAutomatico", nome: "nomeDocAutomatico" },
} as const;

/**
 * Certidao e documento automatico: quando a URL do editor traz `acao_pro=set_certidao`/`set_automatico` e o
 * `sessionStorage` tem os dados (gravados pela pagina do processo), poe o conteudo no corpo, aplica a tarja de sigilo,
 * habilita o salvar e salva (certidao sem tarja nao e salva: avisa e deixa o editor aberto). As chaves saem do `sessionStorage` so depois de aplicado (sem alvo, ficam), e por isso
 * uma segunda chamada nao aplica nem salva de novo. Devolve o modo aplicado ou null.
 */
export function executarAutomaticos(c: Contexto, url: string, sessao: Sessao): "certidao" | "automatico" | null {
  const acao = acaoPro(url);
  const modo = acao === NOME_DA_CHAVE.certidao.acao ? "certidao" : acao === NOME_DA_CHAVE.automatico.acao ? "automatico" : null;
  if (!modo) return null;
  const chaves = NOME_DA_CHAVE[modo];
  const dados = ler(sessao, chaves.dados);
  const nome = ler(sessao, chaves.nome);
  if (!dados || !nome) return null;
  const limpar = () => {
    sessao.removeItem(chaves.dados);
    sessao.removeItem(chaves.nome);
  };
  // certidao: a tarja entra antes do editor; sem conseguir tarjar, o conteudo nem chega a ele
  const tarjado = modo === "certidao" ? tarjarConteudoDaCertidao(c.doc, dados) : null;
  if (modo === "certidao" && !tarjado) {
    limpar();
    recusarCertidao(c, "nao foi possivel tarjar o conteudo antes de aplicar");
    return modo;
  }
  const ocultos = tarjado?.ocultos ?? 0;
  const html = tarjado ? modeloCertidao(nome, tarjado.html) : dados;
  adicionarBotaoTarja(c);

  if (c.adaptador.versao === 5) {
    const editor = c.adaptador.getInstance();
    if (!editor) return null;
    c.adaptador.focus(editor);
    // fora de `withEdit`: o CK5 proibe mutar o DOM dentro do `model.change`
    c.adaptador.transformBodyHtml(editor, () => html);
    limpar();
    c.win.setTimeout(() => tarjarESalvar(c, editor, modo, ocultos), modo === "certidao" ? 0 : ESPERA_AUTOMATICO_MS);
    return modo;
  }

  for (const e of c.adaptador.getAllInstances()) prepararInstanciaCk4(c, e);
  const alvo = alvoAutomaticoCk4(c);
  if (!alvo) return null;
  const { editor } = alvo;
  marcarInstanciaAtual(c, editor);
  c.adaptador.withEdit(editor, () => c.adaptador.transformBodyHtml(editor, () => html));
  limpar();
  if (modo === "certidao") tarjarESalvar(c, editor, modo, ocultos);
  else {
    // a tarja entra ja; o salvar espera o editor assentar (o legado esperava 1,5 s)
    tentar("actionsMarkSigilo", () => chamarGlobal(c, "actionsMarkSigilo", undefined, "apply", false, false, editor));
    c.win.setTimeout(() => {
      tentar("reabilitarSalvar", () => reabilitarSalvar(c));
      tentar("submeter", () => submeter(c, editor));
    }, ESPERA_AUTOMATICO_MS);
  }
  return modo;
}

/** Novas tentativas (a cada `INTERVALO_MS`) enquanto as secoes CK4 carregam: ~20 s, o prazo do `waitReady` do boot. */
const TENTATIVAS_DO_ALVO = 40;

/**
 * `executarAutomaticos` quando a secao alvo puder receber o conteudo. O boot comeca com a PRIMEIRA instancia pronta: no
 * CK4 com varias secoes (SEI 4.1) a do Corpo pode nao ter documento ainda, e a escrita se perderia em silencio. Espera
 * todas (o titulo delas decide o alvo); no fim do prazo basta o alvo, e sem ele nada e gravado e as chaves ficam.
 */
export function executarAutomaticosQuandoPronto(c: Contexto, url: string, sessao: Sessao, tentativas = TENTATIVAS_DO_ALVO): void {
  const pronta = (editor: Editor) => (editor as { status?: string }).status === "ready" && !!c.adaptador.getBodyContainer(editor);
  if (c.adaptador.versao === 4 && acaoPro(url) && !c.adaptador.getAllInstances().every(pronta)) {
    if (tentativas > 0) {
      c.win.setTimeout(() => executarAutomaticosQuandoPronto(c, url, sessao, tentativas - 1), INTERVALO_MS);
      return;
    }
    const alvo = alvoAutomaticoCk4(c);
    if (!alvo || !pronta(alvo.editor)) {
      console.warn("[SEIPro] documento automatico nao aplicado: a secao do corpo nao ficou pronta");
      return;
    }
  }
  tentar("executarAutomaticos", () => void executarAutomaticos(c, url, sessao));
}
