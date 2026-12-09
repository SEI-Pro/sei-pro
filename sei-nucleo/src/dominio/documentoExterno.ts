/**
 * Documento externo (arquivo do usuário juntado ao processo): `receberDocumentoExterno`.
 *
 * É o que o usuário faz à mão, uma vez por arquivo: Incluir Documento, escolher "Externo", anexar o arquivo e salvar. O
 * núcleo percorre as MESMAS telas do próprio SEI, com os links que a árvore já traz assinados:
 *
 *   1. `documento_escolher_tipo` (link da barra do processo). Se a tela abriu filtrada nos "mais usados" e não oferece
 *      "Externo", pede todos os tipos (`hdnFiltroSerie=T`), como o usuário faria;
 *   2. SEI 3: âncora `documento_receber`; SEI 4.1 e 5: POST do formulário de escolha com `hdnIdSerie=-1`;
 *   3. `#frmDocumentoCadastro`: o endereço do upload, as extensões aceitas e o carimbo (usuário, unidade) saem do
 *      script da própria tela (`new infraUpload(...)`, `arrExt[n]`, `objTabelaAnexos.adicionar(...)`);
 *   4. o arquivo sobe (`Http.enviarArquivo`) e a resposta `id#nome#...` vira o `hdnAnexos`;
 *   5. o formulário é enviado com a prova de sucesso: a URL final do redirecionamento (`acao_origem=documento_receber`).
 *
 * Nenhuma URL é montada à mão: um link sem `infra_hash` deslogaria o usuário. Substitui no legado o motor do Dropzone
 * da árvore (`sendUploadArvore`, `submitUploadArvore`, `encodeUrlUploadArvore`) e o upload pelo iframe oculto do Controle.
 *
 * As regras puras (tipo pelo nome, nome na árvore, codificação) são as de `ferramentas-pdf/src/ponte/enviarDocumento.ts`,
 * que roda no mundo da página e não importa o núcleo; `tests/verificar-documento-externo.ts` confere a paridade.
 */

import { Formulario } from "../formulario/formulario";
import { parametros } from "../links/links";
import type { Sei } from "../sei";
import { decodificarEntidades, textoDe } from "../sessao/dom";
import { ErroSei } from "../sessao/erros";
import type { Http, Pagina } from "../sessao/http";
import { type Arvore, acaoNaArvore, lerArvore } from "./arvore";
import { NOME_NIVEL, type OpcoesEscrita, type ResultadoEscrita } from "./escrita";

/* ------------------------------------------------------------------ *
 * Regras puras
 * ------------------------------------------------------------------ */

export interface SerieExterna {
  nome: string;
  valor: string;
}

/** Extensão que o órgão aceita e o tamanho máximo dela (MB), como o SEI a publica em `arrExt`. */
export interface ExtensaoAceita {
  extensao: string;
  maxMb: number;
}

/** O que a tela de documento externo oferece, tirado do HTML dela. */
export interface TelaExterna {
  /** Endereço do upload (`new infraUpload('frmAnexos','<URL>')`). */
  urlUpload: string;
  /** Vazia quando a tela não publica a lista: aí quem decide é o SEI. */
  extensoes: ExtensaoAceita[];
  /** Como o SEI carimba o anexo no `hdnAnexos`. */
  usuario: string;
  unidade: string;
  /** Tipos de documento externo (`selSerie`). */
  series: SerieExterna[];
}

/**
 * Lê o que a tela traz no JavaScript embutido, por varredura de linha, como o SEI o publica:
 *
 *   - `objUpload = new infraUpload('frmAnexos','<URL>',...)` dá a URL de upload;
 *   - `arrExt[n] = {nome : "pdf", tamanho : 200}` lista as extensões (e o máximo em MB);
 *   - `objTabelaAnexos.adicionar([...,'<usuario>' ,'<unidade>'])` dá o carimbo.
 */
export function lerTelaExterna(pagina: Pick<Pagina, "html" | "doc">): TelaExterna | null {
  let urlUpload = "";
  const extensoes: ExtensaoAceita[] = [];
  let usuario = "";
  let unidade = "";

  for (const linha of pagina.html.split("\n")) {
    if (urlUpload === "" && /new\s+infraUpload\s*\(/i.test(linha)) {
      const chamada = /new\s+infraUpload\s*\(([^)]+)\)/i.exec(linha);
      if (chamada) {
        const args = [...chamada[1].matchAll(/(['"])([^'"]*)\1/g)].map((a) => a[2]);
        const candidato = args.find((a) => a.includes("acao=documento_upload")) ?? args[1];
        if (candidato) urlUpload = decodificarEntidades(candidato);
      }
    }
    if (/arrExt\s*\[/.test(linha)) {
      const nome = /nome\s*:\s*["']([^"']+)["']/.exec(linha)?.[1] ?? linha.split('"')[1];
      const mb = Number(/tamanho\s*:\s*(\d+)/.exec(linha)?.[1] ?? 0);
      if (nome) extensoes.push({ extensao: nome.toLowerCase().replace(/^\./, ""), maxMb: mb });
    }
    if (linha.includes("objTabelaAnexos.adicionar(")) {
      // Usuário e unidade são os DOIS ÚLTIMOS elementos DE DENTRO do array, não argumentos depois dele:
      //   objTabelaAnexos.adicionar([arr['nome'],...,'FULANO' ,'COORD']);
      const achado = /['"]([^'"]*)['"]\s*,\s*['"]([^'"]*)['"]\s*\]\s*\)/.exec(linha);
      if (achado) {
        usuario = achado[1];
        unidade = achado[2];
      }
    }
  }
  if (!urlUpload) return null;

  const series = [...pagina.doc.querySelectorAll<HTMLOptionElement>("#frmDocumentoCadastro #selSerie option")]
    .map((o) => ({ nome: textoDe(o), valor: o.getAttribute("value") ?? "" }))
    .filter((o) => o.nome !== "");
  return { urlUpload, extensoes, usuario, unidade, series };
}

/** Tira acento e pontuação que o endpoint de upload recusa no nome do arquivo (`renameFile` do Dropzone). */
export function nomeParaUpload(nome: string): string {
  // `\u00B1` (o separador do `hdnAnexos`) e `\u00A5` não passam; o que sobra fora de Latin-1 (CJK, emoji) o servidor não lê.
  return semAcento(nome)
    .replace(/[&/\\#+()$~%'":*?<>{}\u00B1\u00A5]/g, "_")
    .replace(/[^\u0000-\u00FF]/g, "_");
}

function semAcento(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function normalizar(s: string): string {
  return semAcento(s.trim().toLowerCase().replace(/[_:]/g, " "));
}

/**
 * Tipo do documento, na ordem do upload da árvore: o pedido explicitamente; o tipo cujo nome começa o nome do arquivo;
 * o tipo configurado (`newdocname`); o tipo chamado exatamente "anexo" (um tipo que só CONTÉM "anexo" não vale); o único
 * tipo da lista. Fora disso devolve nulo e quem chama pergunta ao usuário: cair no primeiro tipo da lista juntava o arquivo
 * como "Abaixo-Assinado" sem aviso, e documento protocolado não se desfaz.
 */
export function escolherSerie(series: SerieExterna[], nomeArquivo: string, preferidoId?: string, preferidoNome?: string): SerieExterna | null {
  if (series.length === 0) return null;
  if (preferidoId) {
    const porId = series.find((s) => s.valor === preferidoId);
    if (porId) return porId;
  }
  const alvo = normalizar(nomeArquivo);
  const pelaNomenclatura = series.find((s) => {
    const n = normalizar(s.nome);
    return n.length > 0 && alvo.startsWith(n);
  });
  if (pelaNomenclatura) return pelaNomenclatura;
  if (preferidoNome) {
    const porNome = series.find((s) => normalizar(s.nome) === normalizar(preferidoNome));
    if (porNome) return porNome;
  }
  return series.find((s) => normalizar(s.nome) === "anexo") ?? (series.length === 1 ? series[0] : null);
}

const TROCAS_LATIN1: Record<string, string> = {
  "‐": "-", "‑": "-", "‒": "-", "–": "-", "—": "-", "―": "-", "−": "-",
  "‘": "'", "’": "'", "‚": "'", "‛": "'", "′": "'",
  "“": '"', "”": '"', "„": '"', "‟": '"', "″": '"',
  "…": "...", "•": "-", " ": " ", " ": " ", " ": " ",
  " ": " ", " ": " ", " ": " ", "​": "", "﻿": "",
  "€": "EUR", "™": "(TM)", "←": "<-", "→": "->", "≤": "<=", "≥": ">=",
};

/** Troca o que não cabe em ISO-8859-1 (travessão e aspas curvas do Word) pelo equivalente simples; acento de português fica. */
export function paraLatin1(texto: string): string {
  return texto.normalize("NFC").replace(/[\s\S]/g, (c) => {
    if (Object.prototype.hasOwnProperty.call(TROCAS_LATIN1, c)) return TROCAS_LATIN1[c];
    if (c.charCodeAt(0) < 256) return c;
    const base = semAcento(c);
    return [...base].every((b) => b.charCodeAt(0) < 256) ? base : "";
  });
}

/** Quantos caracteres do início de `nome` correspondem ao tipo (sem acento), exigindo fronteira de palavra. */
function acharPrefixoDoTipo(nome: string, nomeSerie: string): number {
  const alvo = normalizar(nomeSerie);
  if (alvo.length === 0) return 0;
  const limite = Math.min(nome.length, nomeSerie.length + 8);
  for (let i = 1; i <= limite; i += 1) {
    if (normalizar(nome.slice(0, i)) !== alvo) continue;
    const seguinte = nome.charAt(i);
    if (seguinte === "" || /[\s._-]/.test(seguinte)) return i;
  }
  return 0;
}

/** Nome que vai para a árvore: sem o tipo repetido, sem a extensão, em Latin-1 e cortado em 50 na fronteira de palavra. */
export function montarNomeDoDocumento(nomeArquivo: string, nomeSerie: string): string {
  let nome = nomeArquivo.normalize("NFC");
  const prefixo = acharPrefixoDoTipo(nome, nomeSerie);
  if (prefixo > 0) nome = nome.slice(prefixo).trim();
  const ponto = nome.lastIndexOf(".");
  if (ponto > 0) nome = nome.substring(0, ponto);
  nome = paraLatin1(nome);
  if (nome.length > 50) nome = nome.replace(/^(.{50}[^\s]*).*/, "$1");
  if (nome.length > 50) nome = nome.substring(0, 49);
  return nome.trim();
}

/** `infraFormatarTamanhoBytes` do SEI (infra_js/InfraUtil.js). */
export function formatarTamanhoBytes(bytes: number): string {
  const f = (n: number) => String(Math.round(n * 100) / 100);
  if (bytes > 1099511627776) return `${f(bytes / 1099511627776)} Tb`;
  if (bytes > 1073741824) return `${f(bytes / 1073741824)} Gb`;
  if (bytes > 1048576) return `${f(bytes / 1048576)} Mb`;
  return `${f(bytes / 1024)} Kb`;
}

const SEPARADOR_ANEXO = "±";

/**
 * `hdnAnexos` a partir da resposta do upload (`id#nome#?#tamanho#data`). As posições não são óbvias: o tamanho está em [3] e
 * a data em [4], invertidos em relação à ordem do campo. O separador é `±`; o motor de formulário o codifica em ISO-8859-1.
 */
export function montarHdnAnexos(resposta: string[], usuario: string, unidade: string): string {
  const [id, nome, , tamanho, dthora] = resposta;
  return [id, nome, dthora, tamanho, formatarTamanhoBytes(parseInt(tamanho, 10)), usuario, unidade].join(SEPARADOR_ANEXO);
}

// O id é o nome do arquivo guardado pelo SEI (hex de 32 caracteres no 5.0; `data_sufixo.ext` em outras versões). Medido ao vivo.
const ID_UPLOAD = /^[\w.-]{6,}$/;

/**
 * Confere a resposta do upload (`id#nome#?#tamanho#data`) antes de usá-la no `hdnAnexos`: a página de login ou de erro
 * (HTML com muitos `#`) também teria 5 partes.
 */
export function lerRespostaUpload(texto: string, nomeDoArquivo: string): string[] {
  const resposta = texto.trim().split("#");
  if (/<(?:html|!doctype|body|form|script)\b/i.test(texto) && /(?:login\.php|pwdSenha|txtUsuario)/i.test(texto)) {
    throw new ErroSei("SEI_SESSAO_EXPIRADA", "A sessão do SEI acabou durante o envio do arquivo.");
  }
  const [id = "", , , tamanho = "", dthora = ""] = resposta;
  if (resposta.length < 5 || !ID_UPLOAD.test(id) || !/^\d+$/.test(tamanho) || /</.test(dthora)) {
    throw new ErroSei("SEI_RESPOSTA_INESPERADA", `O SEI recusou o arquivo ${nomeDoArquivo}.`, texto.replace(/<[^>]*>/g, " ").trim().slice(0, 160));
  }
  return resposta;
}

/** Data no formato do SEI (`DD/MM/AAAA`). */
export function dataDoSei(quando: Date): string {
  const dd = String(quando.getDate()).padStart(2, "0");
  const mm = String(quando.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${quando.getFullYear()}`;
}

/** O envio deu certo? O SEI diz pela URL para onde redirecionou. */
export function envioConcluido(urlFinal: string): boolean {
  return /[?&]acao_origem=documento_receber\b/.test(urlFinal) && /[?&]acao=(?:arvore_visualizar|procedimento_visualizar)\b/.test(urlFinal);
}

/** Id do documento recém-criado, lido da URL final. */
export function idDoDocumento(urlFinal: string): string | null {
  return /[?&]id_documento=(\d+)/.exec(urlFinal)?.[1] ?? null;
}

/* ------------------------------------------------------------------ *
 * A orquestração
 * ------------------------------------------------------------------ */

/** Valores padronizados do SEI Pro para documento externo (`newdoc*` da página de opções). */
export interface OpcoesDocumentoExterno {
  /** `newdocname`: tipo usado quando o nome do arquivo não traz um. */
  tipoPadrao?: string;
  /** `newdocformat` com "digitalizado": o documento entra como digitalizado. */
  digitalizado?: boolean;
  /** Tipo de conferência (`newdocformat` = `digitalizado_<n>`). */
  tipoConferencia?: string;
  /** `newdocnivel`: força nível público. */
  nivelPublico?: boolean;
  /** `newdocsigilo` = `<hipótese>|<nível>`. */
  hipoteseLegal?: string;
  nivelAcesso?: string;
}

export interface PedidoDocumentoExterno {
  arquivo: Blob;
  /** Nome do arquivo (com extensão). */
  nome: string;
  /** Última modificação do arquivo: vira a data do documento. Sem ela, hoje. */
  dataDoArquivo?: Date;
  /** Tipo escolhido de antemão (id do `selSerie`). Só vale se estiver na lista da tela. */
  tipoId?: string;
  opcoes?: OpcoesDocumentoExterno;
  /**
   * Chamada quando o nome do arquivo não define o tipo e não há padrão: recebe os tipos da tela e devolve o id escolhido,
   * ou `null` para desistir deste arquivo. Roda ANTES de o arquivo subir (nada trafega à toa).
   */
  escolherTipo?: (series: SerieExterna[]) => Promise<string | null> | string | null;
  aoProgredir?: (feito: number, total: number) => void;
}

export interface ResultadoExterno extends ResultadoEscrita {
  /** Verdadeiro quando o usuário desistiu na escolha de tipo: nada foi enviado. */
  cancelado?: boolean;
}

/** Extensão minúscula do arquivo, sem o ponto. */
export function extensaoDe(nome: string): string {
  const i = nome.lastIndexOf(".");
  return i > 0 ? nome.slice(i + 1).toLowerCase() : "";
}

/** Recusa antes de subir o que o SEI recusaria: extensão fora da lista do órgão e arquivo acima do máximo dela. */
export function conferirArquivo(tela: TelaExterna, nome: string, bytes: number): void {
  if (tela.extensoes.length === 0) return;
  const ext = extensaoDe(nome);
  const regra = tela.extensoes.find((e) => e.extensao === ext);
  if (!regra) {
    const lista = tela.extensoes.map((e) => e.extensao).join(", ");
    throw new ErroSei("ARGUMENTO_INVALIDO", `O SEI deste órgão não aceita arquivos ${ext ? `.${ext}` : "sem extensão"} (aceitos: ${lista}).`);
  }
  if (regra.maxMb > 0 && bytes > regra.maxMb * 1024 * 1024) {
    throw new ErroSei("ARGUMENTO_INVALIDO", `O arquivo passa do tamanho máximo de ${regra.maxMb} MB para .${ext}.`);
  }
}

/** Abre a tela de documento externo do processo e a lê. Duas ou três requisições, todas por links do próprio SEI. */
async function abrirTelaExterna(sei: Sei, arv: Arvore, sinal?: AbortSignal): Promise<{ form: Formulario; tela: TelaExterna }> {
  const entrada = acaoNaArvore(arv, "documento_escolher_tipo");
  if (!entrada) {
    throw new ErroSei("SEI_ACAO_INDISPONIVEL", `Não é possível incluir documento no processo ${arv.protocolo} (fechado na unidade?).`);
  }
  let pagina = await sei.http.obter(entrada, { sinal });
  let estado = opcaoExterno(pagina, sei.http);
  // A tela pode abrir filtrada em "Mais usados" (`hdnFiltroSerie=U`). Sem "Externo" ali, pede todos antes de desistir.
  if (!estado.direto && !estado.temExterno && estado.form) {
    const filtro = estado.form.valor("hdnFiltroSerie");
    if (filtro !== undefined && filtro !== "T") {
      pagina = await estado.form.definir({ hdnFiltroSerie: "T" }).enviar({ sinal });
      estado = opcaoExterno(pagina, sei.http);
    }
  }
  let tela: Pagina;
  if (estado.direto) {
    tela = await sei.http.obter(estado.direto, { sinal });
  } else if (estado.temExterno && estado.form) {
    tela = await estado.form.definir({ hdnIdSerie: "-1" }).enviar({ sinal });
  } else {
    throw new ErroSei("SEI_ACAO_INDISPONIVEL", "Sua unidade não pode incluir documento externo neste processo.");
  }
  const form = Formulario.de(tela, "#frmDocumentoCadastro", sei.http);
  const lida = lerTelaExterna(tela);
  if (!lida) throw new ErroSei("SEI_VERSAO_NAO_SUPORTADA", "A tela de documento externo não traz o endereço de envio do arquivo.");
  if (lida.series.length === 0) throw new ErroSei("SEI_ACAO_INDISPONIVEL", "Nenhum tipo de documento externo disponível para sua unidade.");
  return { form, tela: lida };
}

function opcaoExterno(p: Pagina, http: Http): { direto: string | null; temExterno: boolean; form: Formulario | null } {
  const escopo = p.doc.querySelector("#tblSeries") ?? p.doc;
  const ancora = escopo.querySelector('a[href*="acao=documento_receber"]');
  const direto = ancora ? decodificarEntidades(ancora.getAttribute("href") ?? "") : null;
  const temExterno = escopo.querySelector('input[value="-1"], [onclick*="escolher(-1)"], [onclick*="escolher(\'-1\')"]') !== null;
  const form = p.doc.querySelector("#frmDocumentoEscolherTipo") ? Formulario.de(p, "#frmDocumentoEscolherTipo", http) : null;
  return { direto, temExterno, form };
}

/**
 * Junta um arquivo ao processo como documento externo. `arv` é a árvore do processo (a da tela, lida sem requisição, ou a
 * aberta pelo link da linha do Controle).
 *
 * Com `aplicar: false` abre as telas, resolve tipo e nome e devolve a prévia, sem subir o arquivo.
 */
export async function receberDocumentoExterno(sei: Sei, arv: Arvore, pedido: PedidoDocumentoExterno, op: OpcoesEscrita = { aplicar: true }): Promise<ResultadoExterno> {
  if (arv.nivel === "sigiloso") throw new ErroSei("SEI_SIGILOSO", "Processo sigiloso: o envio por aqui não atua nele.");
  if (!sei.http.enviarArquivo) throw new ErroSei("SEI_VERSAO_NAO_SUPORTADA", "O transporte não sabe enviar arquivos.");
  const { form, tela } = await abrirTelaExterna(sei, arv, op.sinal);
  const cfg = pedido.opcoes ?? {};
  conferirArquivo(tela, pedido.nome, pedido.arquivo.size);

  let serie = escolherSerie(tela.series, pedido.nome, pedido.tipoId, cfg.tipoPadrao);
  if (!serie) {
    const id = pedido.escolherTipo ? await pedido.escolherTipo(tela.series) : null;
    serie = id ? (tela.series.find((s) => s.valor === id) ?? null) : null;
    if (!serie) {
      return { alvo: arv.protocolo, mudancas: [], aplicado: false, cancelado: true, resumo: `${pedido.nome}: envio cancelado, tipo não definido.` };
    }
  }

  const nomeNaArvore = montarNomeDoDocumento(pedido.nome, serie.nome);
  const sigilo = cfg.hipoteseLegal !== undefined && cfg.nivelAcesso !== undefined ? [cfg.hipoteseLegal, cfg.nivelAcesso] : null;
  const nivelConfigurado = cfg.nivelPublico ? "0" : (sigilo?.[1] ?? "0");
  // Intencional: um nível já marcado na tela (padrão do órgão) vale mais que a configuração do usuário.
  const nivel = form.valor("rdoNivelAcesso") ?? nivelConfigurado;
  const data = dataDoSei(pedido.dataDoArquivo ?? new Date());
  const base: ResultadoExterno = {
    alvo: arv.protocolo,
    mudancas: [
      { campo: "Documento", antes: "", depois: `${serie.nome}${nomeNaArvore ? ` ${nomeNaArvore}` : ""}` },
      { campo: "Data do documento", antes: "", depois: data },
      { campo: "Nível de acesso", antes: "", depois: NOME_NIVEL[nivel] ?? nivel },
    ],
    aplicado: false,
    resumo: "",
  };
  if (!op.aplicar) return { ...base, resumo: `Vai juntar ${pedido.nome} ao processo ${arv.protocolo} como ${serie.nome}.` };

  const enviado = await sei.http.enviarArquivo(tela.urlUpload, pedido.arquivo, nomeParaUpload(pedido.nome), {
    sinal: op.sinal,
    aoProgredir: pedido.aoProgredir,
  });
  const resposta = lerRespostaUpload(enviado, pedido.nome);

  const hipotese = sigilo ? sigilo[0] : (form.valor("selHipoteseLegal") ?? "");
  // Nível público não leva hipótese legal (o fluxo manual não a envia).
  const hipoteseDoNivel = nivel === "0" ? "" : hipotese;
  const digitalizado = cfg.digitalizado === true;
  const conferencia = digitalizado ? (cfg.tipoConferencia ?? "") : "";
  form.definir({
    selSerie: serie.valor,
    hdnIdSerie: serie.valor,
    rdoNivelAcesso: nivel,
    hdnStaNivelAcessoLocal: nivel,
    rdoFormato: digitalizado ? "D" : "N",
    hdnFlagDocumentoCadastro: "2",
    hdnIdHipoteseLegal: hipoteseDoNivel,
    selHipoteseLegal: hipoteseDoNivel,
    selTipoConferencia: conferencia,
    hdnIdTipoConferencia: conferencia,
    txaObservacoes: "",
    txtDataElaboracao: data,
    hdnAnexos: montarHdnAnexos(resposta, tela.usuario, tela.unidade),
  });
  // O nome do arquivo é texto livre: no SEI 4 e 5 vai no "Nome na Árvore"; no SEI 3, que só tem o "Número", vai nele.
  if (form.tem("txtNomeArvore")) form.definir({ txtNomeArvore: nomeNaArvore, txtNumero: "" });
  else form.definir({ txtNumero: nomeNaArvore });

  let final: Pagina;
  try {
    final = await form.enviar({
      sinal: op.sinal,
      operacao: `a inclusão do documento externo em ${arv.protocolo}`,
      sucesso: (p) => envioConcluido(p.url),
    });
  } catch (e) {
    // O arquivo já subiu e o POST final pode ter gravado o documento mesmo sem resposta boa: a árvore em cache está velha.
    sei.invalidar(arv.idProcedimento);
    if (e instanceof ErroSei && !["SEI_SESSAO_EXPIRADA", "SEI_VALIDACAO", "SEI_EXCECAO", "CANCELADO"].includes(e.codigo)) {
      throw new ErroSei(
        "SEI_RESULTADO_INCERTO",
        `O SEI pode ter criado o documento ${pedido.nome} em ${arv.protocolo}: confira a árvore do processo antes de reenviar.`,
        e.message,
      );
    }
    throw e;
  }
  sei.invalidar(arv.idProcedimento);
  const idDocumento = idDoDocumento(final.url) ?? "";
  return { ...base, aplicado: true, resumo: `${serie.nome}${nomeNaArvore ? ` ${nomeNaArvore}` : ""} juntado ao processo ${arv.protocolo}.`, dados: { idDocumento } };
}

/**
 * Abre o processo pelo `href` da própria linha do Controle (`procedimento_trabalhar`, o que o usuário faria ao clicar) e lê
 * a árvore pelo `src` do `#ifrArvore`. Duas requisições; as pastas ficam fechadas (para incluir documento não importa).
 * Link sem assinatura é recusado antes de sair: derrubaria a sessão.
 */
export async function abrirArvoreDoLink(sei: Sei, linkProcesso: string, sinal?: AbortSignal): Promise<Arvore> {
  const p = parametros(linkProcesso);
  if (p.get("acao") !== "procedimento_trabalhar" || !/^[0-9a-f]{64,192}$/.test(p.get("infra_hash") ?? "")) {
    throw new ErroSei("ARGUMENTO_INVALIDO", "O link do processo não é um link assinado do SEI.");
  }
  const pagina = await sei.http.obter(linkProcesso, { sinal });
  const src = pagina.doc.querySelector("#ifrArvore")?.getAttribute("src");
  if (!src) throw new ErroSei("SEI_ACAO_INDISPONIVEL", "O SEI não abriu o processo (sem acesso na unidade?).");
  return lerArvore(await sei.http.obter(decodificarEntidades(src), { sinal }));
}
