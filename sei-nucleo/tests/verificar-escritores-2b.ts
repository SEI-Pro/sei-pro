/**
 * Escritores do plano 2b (Árvore/Controle): remover todos os marcadores, copiar documento para outro processo
 * (e o link do processo na pesquisa rápida), e as escritas que o 2b usa e não tinham teste: remover atribuição
 * e registrar andamento.
 *
 * Telas reais do SEI SP Treinamento 4.1.5 (`sei41/`). SINTÉTICO: a listagem de marcadores sem marcador (a
 * resposta da remoção é o formulário de cadastro real), o formulário "Gerenciar Marcador" do SEI 3 (montado da
 * fonte `marcador_gerenciar.php` do SEI 3.1.7) e o processo de destino da cópia (a árvore real com os ids trocados).
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { acaoNaArvore, lerArvore } from "../src/dominio/arvore";
import { atribuirProcesso, definirAcompanhamento, registrarAndamento, removerMarcadores } from "../src/dominio/acoesProcesso";
import { listarOpcoes } from "../src/dominio/opcoes";
import { acoesDoPainel, lerAcompanhamento, linkAcompanhamento } from "../src/dominio/painelProcesso";
import { copiarDocumentoPara, duplicarDocumento } from "../src/dominio/documento";
import { alterarProcesso } from "../src/dominio/processo";
import { linkAutocompletarEnvio, resolverUnidade } from "../src/dominio/tramitacao";
import { Sei } from "../src/sei";
import { checar, fixture, lanca, secao } from "./util";

const AQUI = dirname(fileURLToPath(import.meta.url));
const bruto = (n: string) => readFileSync(join(AQUI, "fixtures", n), "utf8");
const urlDe = (n: string) => /^<!-- url: (.*?) -->/.exec(bruto(n))?.[1] ?? "";
const htmlDe = (n: string) => bruto(n).replace(/^<!-- url: .*? -->\n/, "");

const H0 = "0".repeat(64);
const RAIZ = "https://treinamento.sei.sp.gov.br/sei/";
const PREVIA = { aplicar: false } as const;
const APLICAR = { aplicar: true } as const;

interface Post {
  url: string;
  pares: Array<[string, string]>;
}

function lerCorpo(corpo: string): Array<[string, string]> {
  const dec = (s: string) => s.replace(/\+/g, " ").replace(/%([0-9A-F]{2})/gi, (_, h: string) => String.fromCharCode(Number.parseInt(h, 16)));
  return corpo
    ? corpo.split("&").map((p) => {
        const i = p.indexOf("=");
        return [dec(p.slice(0, i)), dec(p.slice(i + 1))] as [string, string];
      })
    : [];
}

const valor = (p: Post | undefined, nome: string) => p?.pares.find(([n]) => n === nome)?.[1];
const resp = (url: string, html: string) => {
  const bytes = new Uint8Array([...html].map((c) => c.charCodeAt(0) & 0xff));
  return { url: new URL(url, RAIZ).href, status: 200, arrayBuffer: async () => bytes.buffer } as unknown as Response;
};

const resposta = (u: string, r: string | [string, string] | null) => (Array.isArray(r) ? resp(r[0], r[1]) : resp(u, r ?? "<html><body>?</body></html>"));

/** Sei sobre a árvore real, com `arvore` e `localizar` fixos (as escritas da barra só precisam da árvore). */
function seiDaArvore(rota: (u: string, post: Post | null) => string | [string, string] | null, arvoreFixture = "sei41/arvore_completa.html") {
  const estado = { gets: [] as string[], posts: [] as Post[], invalidados: [] as string[] };
  const fetch = (async (u: string, init?: RequestInit) => {
    if (init?.method !== "POST") {
      estado.gets.push(u);
      return resposta(u, rota(u, null));
    }
    const post = { url: u, pares: lerCorpo(String(init.body ?? "")) };
    estado.posts.push(post);
    return resposta(u, rota(u, post));
  }) as unknown as typeof globalThis.fetch;
  const sei = new Sei(urlDe(arvoreFixture), null, { fetch });
  const arvore = lerArvore(fixture(arvoreFixture));
  Object.assign(sei, {
    arvore: async () => arvore,
    invalidar: (id?: string) => {
      estado.invalidados.push(id ?? "*");
    },
  });
  return { sei, estado };
}

/** Resposta de um gravar que deu certo: o SEI sai da tela do formulário. */
const SAIDA: [string, string] = [`controlador.php?acao=arvore_visualizar&acao_origem=gravou&infra_hash=${H0}`, "<html><body>ok</body></html>"];

const IDS_MARCADORES = ["883", "6592"];

/** Tela "Gerenciar Marcador" do SEI 3 (`marcador_gerenciar.php`): formulário com `#selMarcador`, sem listagem. */
function telaMarcadorSei3(idAtual: string): string {
  return `<html><head><title>SEI - Gerenciar Marcador</title></head><body>
<form id="frmGerenciarMarcador" method="post" action="controlador.php?acao=andamento_marcador_gerenciar&acao_origem=andamento_marcador_gerenciar&id_procedimento=148265&infra_hash=${H0}">
<button type="submit" accesskey="S" name="sbmGerenciarMarcador" value="Salvar" class="infraButton">Salvar</button>
<select id="selMarcador" name="selMarcador" class="infraSelect"><option value="null">&nbsp;</option><option value="12"${idAtual === "12" ? ' selected="selected"' : ""}>Urgente</option></select>
<textarea id="txaTexto" name="txaTexto">${idAtual ? "texto antigo" : ""}</textarea>
<input type="hidden" id="hdnIdMarcador" name="hdnIdMarcador" value="${idAtual}" />
<input type="hidden" id="hdnIdProtocolo" name="hdnIdProtocolo" value="148265" />
</form></body></html>`;
}

const ehRemover = (p: Post) => /acao=andamento_marcador_remover&/.test(p.url);

async function marcadores(): Promise<void> {
  secao("escritores 2b: remover todos os marcadores");
  const comDois = (u: string, post: Post | null) => {
    if (/acao=andamento_marcador_gerenciar&/.test(u) && !post) return htmlDe("sei41/p_andamento_marcador_gerenciar.html");
    if (post && ehRemover(post)) return htmlDe("sei41/marcador_cadastrar.html");
    return null;
  };
  {
    const { sei, estado } = seiDaArvore(comDois);
    const r = await removerMarcadores(sei, "148265", APLICAR);
    const post = estado.posts[0];
    checar("4.1: 1 GET da tela e 1 POST de remocao", estado.gets.length === 1 && estado.posts.length === 1 && ehRemover(post), { gets: estado.gets.length, posts: estado.posts.map((p) => p.url) });
    checar("4.1: o POST leva os 2 ids, separados por virgula", valor(post, "hdnInfraItensSelecionados") === IDS_MARCADORES.join(","), post?.pares);
    checar("4.1: com varios, hdnInfraItemId vai vazio (como o botao Remover da tela)", valor(post, "hdnInfraItemId") === "", post?.pares);
    checar("4.1: aplicado, 2 mudancas, arvore invalidada", r.aplicado && r.mudancas.length === 2 && estado.invalidados.includes("148265"), r);
    checar("4.1: resumo cita os 2 marcadores", /2 marcadores removidos/.test(r.resumo), r.resumo);
  }
  {
    const { sei, estado } = seiDaArvore(comDois);
    const r = await removerMarcadores(sei, "148265", PREVIA);
    checar("previa: so o GET, nada gravado", !r.aplicado && estado.gets.length === 1 && estado.posts.length === 0 && r.mudancas.length === 2, r);
  }
  {
    const { sei, estado } = seiDaArvore((u, post) => (/acao=andamento_marcador_gerenciar&/.test(u) && !post ? htmlDe("sei41/marcador_cadastrar.html") : null));
    const r = await removerMarcadores(sei, "148265", APLICAR);
    checar("sem marcador (o SEI abre o formulario de cadastro): aplicado false, 'nao tem marcador', nenhum POST", !r.aplicado && /não tem marcador/.test(r.resumo) && estado.posts.length === 0, r);
  }
  {
    // Resposta que nao e nem a listagem nem o formulario: nao prova nada.
    const { sei } = seiDaArvore((u, post) => (post ? "<html><body>erro</body></html>" : htmlDe("sei41/p_andamento_marcador_gerenciar.html")));
    const e = await lanca(() => removerMarcadores(sei, "148265", APLICAR));
    checar("resposta sem a tela de marcadores: SEI_RESPOSTA_INESPERADA", e?.codigo === "SEI_RESPOSTA_INESPERADA", e);
  }
  {
    // A listagem volta com os marcadores: o SEI nao removeu.
    const { sei } = seiDaArvore(() => htmlDe("sei41/p_andamento_marcador_gerenciar.html"));
    const e = await lanca(() => removerMarcadores(sei, "148265", APLICAR));
    checar("marcador que continua na resposta: SEI_RESPOSTA_INESPERADA", e?.codigo === "SEI_RESPOSTA_INESPERADA", e);
  }
  {
    const { sei, estado } = seiDaArvore((u, post) => (post ? [`controlador.php?acao=arvore_visualizar&acao_origem=andamento_marcador_gerenciar&infra_hash=${H0}`, "<html><body>ok</body></html>"] : telaMarcadorSei3("12")));
    const r = await removerMarcadores(sei, "148265", APLICAR);
    const post = estado.posts[0];
    checar("SEI 3: 1 GET e 1 POST no proprio formulario", estado.gets.length === 1 && estado.posts.length === 1 && /acao=andamento_marcador_gerenciar&/.test(post.url), estado.posts.map((p) => p.url));
    checar("SEI 3: o POST leva o marcador vazio", valor(post, "hdnIdMarcador") === "" && valor(post, "selMarcador") === "null" && valor(post, "txaTexto") === "", post?.pares);
    checar("SEI 3: botao sbmGerenciarMarcador vai no POST", valor(post, "sbmGerenciarMarcador") === "Salvar", post?.pares);
    checar("SEI 3: aplicado, cita o marcador", r.aplicado && r.resumo.includes("Urgente"), r);
  }
  {
    const { sei, estado } = seiDaArvore(() => telaMarcadorSei3(""));
    const r = await removerMarcadores(sei, "148265", APLICAR);
    checar("SEI 3 sem marcador: nenhum POST", !r.aplicado && estado.posts.length === 0, r);
  }
}

async function barra(): Promise<void> {
  secao("escritores 2b: remover atribuicao e registrar andamento");
  {
    const { sei, estado } = seiDaArvore((u, post) => {
      if (post) return SAIDA;
      return /acao=procedimento_atribuicao_cadastrar&/.test(u) ? htmlDe("sei41/p_procedimento_atribuicao_cadastrar.html") : null;
    });
    const r = await atribuirProcesso(sei, "148265", null, APLICAR);
    const post = estado.posts[0];
    checar("remover atribuicao: 1 GET + 1 POST", estado.gets.length === 1 && estado.posts.length === 1, { gets: estado.gets.length, posts: estado.posts.length });
    checar("remover atribuicao: selAtribuicao=null no corpo", valor(post, "selAtribuicao") === "null", post?.pares);
    checar("remover atribuicao: vai para procedimento_atribuicao_cadastrar com sbmSalvar", /acao=procedimento_atribuicao_cadastrar&/.test(post?.url ?? "") && valor(post, "sbmSalvar") === "Salvar", post);
    checar("remover atribuicao: aplicado", r.aplicado && r.mudancas[0]?.depois === "(nenhuma)", r);
  }
  {
    const { sei, estado } = seiDaArvore((u) => (/acao=procedimento_atribuicao_cadastrar&/.test(u) ? htmlDe("sei41/p_procedimento_atribuicao_cadastrar.html") : null));
    const r = await atribuirProcesso(sei, "148265", null, PREVIA);
    checar("remover atribuicao, previa: sem POST", !r.aplicado && estado.posts.length === 0, r);
  }
  {
    const { sei, estado } = seiDaArvore((u, post) => {
      if (post) return SAIDA;
      return /acao=procedimento_atualizar_andamento&/.test(u) ? htmlDe("sei41/p_procedimento_atualizar_andamento.html") : null;
    });
    const r = await registrarAndamento(sei, "148265", "Urgente: marcado pelo SEI Pro", APLICAR);
    const post = estado.posts[0];
    checar("andamento: 1 GET + 1 POST", estado.gets.length === 1 && estado.posts.length === 1, { gets: estado.gets.length, posts: estado.posts.length });
    checar("andamento: texto no txaDescricao", valor(post, "txaDescricao") === "Urgente: marcado pelo SEI Pro", post?.pares);
    checar("andamento: botao sbmSalvar no POST", valor(post, "sbmSalvar") === "Salvar", post?.pares);
    checar("andamento: aplicado", r.aplicado, r);
  }
  {
    const { sei, estado } = seiDaArvore((u) => (/acao=procedimento_atualizar_andamento&/.test(u) ? htmlDe("sei41/p_procedimento_atualizar_andamento.html") : null));
    const e = await lanca(() => registrarAndamento(sei, "148265", "  ", APLICAR));
    checar("andamento sem texto: ARGUMENTO_INVALIDO e nenhum POST", e?.codigo === "ARGUMENTO_INVALIDO" && estado.posts.length === 0, e);
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Copiar para outro processo
// ---------------------------------------------------------------------------------------------------------------

const DESTINO = "99906.000777/2026-11";
const ID_DESTINO = "150001";
const ORIGEM_ID = "148265";
const PROTOCOLO_ORIGEM = "99906.713-630.000032/2025-82";

interface OpcoesCopia {
  semTipoNoDestino?: boolean;
  /** SEI 3: o tipo e um link GET `documento_gerar&id_serie=` (sem `escolher(id)`), e a tela de escolha so se redesenha no POST. */
  sei3?: boolean;
}

function montarCopia(o: OpcoesCopia = {}) {
  const estado = { reqs: [] as string[], posts: [] as Post[] };
  // `abrir_pastas=0`: a fixture ja traz as pastas abertas; sem isso a leitura da arvore faria um GET a mais.
  const arvoreOrigem = htmlDe("sei41/arvore_completa.html").replaceAll("abrir_pastas=1", "abrir_pastas=0");
  const arvoreDestino = arvoreOrigem.replaceAll(ORIGEM_ID, ID_DESTINO).replaceAll(PROTOCOLO_ORIGEM, DESTINO);
  const trabalhar = (idProc: string, idProto: string) =>
    resp(
      `controlador.php?acao=procedimento_trabalhar&acao_origem=protocolo_pesquisa_rapida&id_procedimento=${idProc}&id_protocolo=${idProto}&infra_sistema=100000100&infra_unidade_atual=110000001&infra_hash=${"a".repeat(64)}`,
      `<html><body><iframe id="ifrArvore" src="controlador.php?acao=procedimento_visualizar&amp;acao_origem=procedimento_trabalhar&amp;id_procedimento=${idProc}&amp;infra_hash=${H0}"></iframe></body></html>`,
    );
  const telaTipos = (idProc: string) => {
    const h = htmlDe("sei41/p_documento_escolher_tipo.html").replaceAll(`id_procedimento=${ORIGEM_ID}`, `id_procedimento=${idProc}`);
    const t = o.semTipoNoDestino ? h.replace(/escolher\(5\)("[^>]*>)Despacho</, "escolher(9005)$1Despacho 2025<") : h;
    return o.sei3
      ? t.replace(/href="#" onclick="escolher\((-?\d+)\)"/g, (_, id: string) => `href="controlador.php?acao=documento_gerar&amp;acao_origem=documento_escolher_tipo&amp;acao_retorno=documento_escolher_tipo&amp;id_procedimento=${idProc}&amp;id_serie=${id}&amp;infra_hash=${H0}"`)
      : t;
  };
  /** Tela de cadastro do documento novo: o mesmo `#frmDocumentoCadastro`, apontando para `documento_cadastrar` (4.1/5) ou `documento_gerar` (SEI 3). */
  const telaCadastro = (idProc: string) =>
    htmlDe("sei41/despacho_alterar.html")
      .replace(/acao=documento_alterar&acao_origem=documento_alterar/g, o.sei3 ? "acao=documento_gerar&acao_origem=documento_gerar" : "acao=documento_cadastrar&acao_origem=documento_cadastrar")
      .replace(/(id="txtDescricao"[^>]*value=")[^"]*"/, '$1"')
      .replace(/(<select id="selInteressados"[^>]*>)[\s\S]*?<\/select>/, "$1</select>")
      .replaceAll(`id_procedimento=${ORIGEM_ID}`, `id_procedimento=${idProc}`);
  const fetch = (async (u: string, init?: RequestInit) => {
    const idUrl = /id_procedimento=(\d+)/.exec(u)?.[1] ?? "";
    if (init?.method !== "POST") {
      estado.reqs.push(`GET ${/acao=(\w+)/.exec(u)?.[1]}${idUrl ? ` ${idUrl}` : ""}`);
      if (/acao=procedimento_trabalhar&/.test(u)) return trabalhar(idUrl, idUrl);
      if (/acao=procedimento_visualizar&/.test(u)) {
        let h = idUrl === ID_DESTINO ? arvoreDestino : arvoreOrigem;
        return resp(u, h);
      }
      if (/acao=documento_alterar&/.test(u)) return resp(u, htmlDe("sei41/despacho_alterar.html"));
      if (/acao=documento_escolher_tipo&/.test(u)) return resp(u, telaTipos(idUrl));
      if (o.sei3 && /acao=documento_gerar&/.test(u)) return resp(u, telaCadastro(idUrl));
      return resp(u, "<html><body>?</body></html>");
    }
    const pares = lerCorpo(String(init.body ?? ""));
    estado.posts.push({ url: u, pares });
    const v = (n: string) => pares.find(([k]) => k === n)?.[1];
    estado.reqs.push(`POST ${/acao=(\w+)/.exec(u)?.[1]}${idUrl ? ` ${idUrl}` : ""}`);
    if (/acao=protocolo_pesquisa_rapida/.test(u)) {
      const ref = v("txtPesquisaRapida");
      if (ref === "0103947") return trabalhar(ORIGEM_ID, "160173");
      if (ref === "0103925") return trabalhar(ORIGEM_ID, "160172");
      if (ref === DESTINO) return trabalhar(ID_DESTINO, ID_DESTINO);
      if (ref === PROTOCOLO_ORIGEM) return trabalhar(ORIGEM_ID, ORIGEM_ID);
      return resp("controlador.php?acao=protocolo_pesquisa_rapida&infra_hash=0", "<html><body>Nenhum resultado</body></html>");
    }
    if (/acao=documento_escolher_tipo&/.test(u)) {
      // No SEI 3 a tela so se redesenha (o tipo e um link): sem `hdnIdSerie` no corpo, nem 4.1/5.
      if (!v("hdnIdSerie") || o.sei3) return resp(u, telaTipos(idUrl));
      // A tela de cadastro nasce do processo da escolha: o `id_procedimento` do form action acompanha o da URL.
      return resp(`controlador.php?acao=documento_cadastrar&acao_origem=documento_escolher_tipo&id_procedimento=${idUrl}&infra_hash=${H0}`, telaCadastro(idUrl));
    }
    if (/acao=documento_(?:cadastrar|gerar)&/.test(u)) {
      return resp(`controlador.php?acao=arvore_visualizar&acao_origem=documento_gerar&id_procedimento=${idUrl}&id_documento=999001&infra_hash=${H0}`, "<html><body>ok</body></html>");
    }
    return resp(u, "<html><body>?</body></html>");
  }) as unknown as typeof globalThis.fetch;
  const sei = new Sei(urlDe("sei41/trabalhar.html"), () => fixture("sei41/trabalhar.html"), { fetch });
  return { sei, estado };
}

async function copia(): Promise<void> {
  secao("escritores 2b: copiar documento para outro processo");
  {
    const { sei, estado } = montarCopia();
    // O original ja esta localizado e com a arvore em cache (e o processo da pagina em que o usuario esta).
    await sei.arvore("0103947");
    estado.reqs.length = 0;
    estado.posts.length = 0;
    const r = await copiarDocumentoPara(sei, "0103947", DESTINO, APLICAR);
    checar(
      "feliz: 8 requisicoes (as 7 do plano, mais o POST que pede todos os tipos), na ordem",
      estado.reqs.join(" | ") ===
        [
          "POST protocolo_pesquisa_rapida",
          `GET procedimento_visualizar ${ID_DESTINO}`,
          `GET documento_alterar ${ORIGEM_ID}`,
          `GET documento_escolher_tipo ${ID_DESTINO}`,
          `POST documento_escolher_tipo ${ID_DESTINO}`,
          `POST documento_escolher_tipo ${ID_DESTINO}`,
          `POST documento_cadastrar ${ID_DESTINO}`,
          `GET procedimento_visualizar ${ID_DESTINO}`,
        ].join(" | "),
      estado.reqs,
    );
    const cadastro = estado.posts.find((p) => /acao=documento_cadastrar&/.test(p.url));
    checar("feliz: o cadastro vai para o processo de DESTINO", /id_procedimento=150001/.test(cadastro?.url ?? "") && !/id_procedimento=148265/.test(cadastro?.url ?? ""), cadastro?.url);
    checar("feliz: tipo do original (hdnIdSerie 5) e texto pelo nº SEI do original", valor(estado.posts.find((p) => valor(p, "hdnIdSerie")), "hdnIdSerie") === "5" && valor(cadastro, "rdoTextoInicial") === "D" && valor(cadastro, "txtProtocoloDocumentoTextoBase") === "0103947", cadastro?.pares);
    checar("feliz: descricao e interessados copiados", valor(cadastro, "txtDescricao") === "Teste SEI Pro editor" && (valor(cadastro, "hdnInteressados") ?? "").includes("100013362"), cadastro?.pares);
    checar(
      "feliz: dados com id, protocolo e link assinado do destino",
      r.aplicado && r.dados?.idDocumento === "999001" && r.dados?.protocoloDestino === DESTINO && /acao=procedimento_trabalhar&/.test(String(r.dados?.linkProcessoDestino)) && /id_procedimento=150001/.test(String(r.dados?.linkProcessoDestino)),
      r.dados,
    );
    checar("feliz: resumo cita o processo de destino", r.resumo.includes(DESTINO), r.resumo);
  }
  {
    const { sei, estado } = montarCopia();
    await sei.arvore("0103947");
    estado.posts.length = 0;
    const r = await copiarDocumentoPara(sei, "0103947", DESTINO, PREVIA);
    checar("previa: nenhum tipo escolhido e nenhum cadastro", !estado.posts.some((p) => /acao=documento_cadastrar&/.test(p.url) || valor(p, "hdnIdSerie")), estado.posts.map((p) => p.url));
    checar("previa: descreve a copia para o destino", r.mudancas.some((m) => m.depois.includes("0103947") && m.depois.includes(DESTINO)), r.mudancas);
  }
  {
    const { sei, estado } = montarCopia();
    await sei.arvore("0103947");
    estado.posts.length = 0;
    const e = await lanca(() => copiarDocumentoPara(sei, "0103947", PROTOCOLO_ORIGEM, APLICAR));
    checar("destino = origem: recusa com a mensagem do plano", e?.codigo === "ARGUMENTO_INVALIDO" && e.message === "Para copiar no mesmo processo, use Duplicar documento.", e);
    checar("destino = origem: so a pesquisa, nenhuma outra requisicao", estado.posts.length === 1 && /protocolo_pesquisa_rapida/.test(estado.posts[0].url), estado.posts.map((p) => p.url));
  }
  {
    const { sei, estado } = montarCopia({ semTipoNoDestino: true });
    await sei.arvore("0103947");
    estado.posts.length = 0;
    const e = await lanca(() => copiarDocumentoPara(sei, "0103947", DESTINO, APLICAR));
    checar("tipo ausente no destino: SEI_ACAO_INDISPONIVEL", e?.codigo === "SEI_ACAO_INDISPONIVEL" && /não está disponível nesta unidade/.test(e.message ?? ""), e);
    checar("tipo ausente no destino: recusa antes do cadastro", !estado.posts.some((p) => /acao=documento_cadastrar&/.test(p.url) || valor(p, "hdnIdSerie")), estado.posts.map((p) => p.url));
  }
  {
    const { sei, estado } = montarCopia();
    await sei.arvore("0103947");
    estado.posts.length = 0;
    const e = await lanca(() => copiarDocumentoPara(sei, "0103947", "99906.999999/2026-00", APLICAR));
    checar("pesquisa que nao acha: SEI_NAO_ENCONTRADO", e?.codigo === "SEI_NAO_ENCONTRADO", e);
    checar("pesquisa que nao acha: so a pesquisa foi feita", estado.posts.length === 1, estado.posts.map((p) => p.url));
  }
  {
    // Documento externo (anexo): recusa antes de procurar o destino.
    const { sei, estado } = montarCopia();
    await sei.arvore("0103925");
    estado.reqs.length = 0;
    const e = await lanca(() => copiarDocumentoPara(sei, "0103925", DESTINO, APLICAR));
    checar("documento externo: SEI_ACAO_INDISPONIVEL sem procurar o destino", e?.codigo === "SEI_ACAO_INDISPONIVEL" && estado.reqs.length === 0, { e, reqs: estado.reqs });
  }
  {
    // SEI 3: o tipo e um link GET (documento_gerar&id_serie=); o POST da escolha nao leva a lugar nenhum.
    const { sei, estado } = montarCopia({ sei3: true });
    await sei.arvore("0103947");
    estado.reqs.length = 0;
    estado.posts.length = 0;
    const r = await copiarDocumentoPara(sei, "0103947", DESTINO, APLICAR);
    const cadastro = estado.posts.find((p) => /acao=documento_gerar&/.test(p.url));
    checar("SEI 3: o tipo vem do link `documento_gerar` (GET), sem POST de hdnIdSerie", estado.reqs.some((q) => q === `GET documento_gerar ${ID_DESTINO}`) && !estado.posts.some((p) => /acao=documento_escolher_tipo&/.test(p.url) && valor(p, "hdnIdSerie")), estado.reqs);
    checar("SEI 3: o cadastro vai para o processo de DESTINO", /id_procedimento=150001/.test(cadastro?.url ?? ""), cadastro?.url);
    checar("SEI 3: texto inicial = o original", valor(cadastro, "rdoTextoInicial") === "D" && valor(cadastro, "txtProtocoloDocumentoTextoBase") === "0103947", cadastro?.pares);
    checar("SEI 3: aplicado, com id do documento novo", r.aplicado && r.dados?.idDocumento === "999001", r);
  }
  {
    const { sei, estado } = montarCopia({ sei3: true, semTipoNoDestino: true });
    await sei.arvore("0103947");
    estado.posts.length = 0;
    const e = await lanca(() => copiarDocumentoPara(sei, "0103947", DESTINO, APLICAR));
    checar("SEI 3, tipo ausente no destino: SEI_ACAO_INDISPONIVEL e nada gravado", e?.codigo === "SEI_ACAO_INDISPONIVEL" && !estado.posts.some((p) => /acao=documento_(?:cadastrar|gerar)&/.test(p.url)), e);
  }
  {
    // Duplicar no mesmo processo, no SEI 3, pelo mesmo caminho.
    const { sei, estado } = montarCopia({ sei3: true });
    await sei.arvore("0103947");
    estado.posts.length = 0;
    const r = await duplicarDocumento(sei, "0103947", APLICAR);
    const cadastro = estado.posts.find((p) => /acao=documento_gerar&/.test(p.url));
    checar("SEI 3: duplicar tambem cadastra pelo link do tipo", r.aplicado && /id_procedimento=148265/.test(cadastro?.url ?? "") && valor(cadastro, "rdoTextoInicial") === "D", { r, url: cadastro?.url });
  }
  {
    const { sei, estado } = montarCopia();
    await sei.arvore("0103947");
    estado.posts.length = 0;
    const arvore = sei.arvore.bind(sei);
    Object.assign(sei, { arvore: async (ref: string, op?: object) => ({ ...(await arvore(ref, op)), ...(ref === DESTINO ? { nivel: "sigiloso" as const } : {}) }) });
    const e = await lanca(() => copiarDocumentoPara(sei, "0103947", DESTINO, APLICAR));
    checar("processo de destino sigiloso: SEI_SIGILOSO", e?.codigo === "SEI_SIGILOSO", e);
    checar("processo de destino sigiloso: nenhum POST de tipo nem de cadastro", !estado.posts.some((p) => /acao=documento_cadastrar&/.test(p.url) || /acao=documento_escolher_tipo&/.test(p.url)), estado.posts.map((p) => p.url));
  }
  {
    // As mensagens de recusa de documento externo: cada operacao fala no seu verbo.
    const { sei } = montarCopia();
    await sei.arvore("0103925");
    const copia = await lanca(() => copiarDocumentoPara(sei, "0103925", DESTINO, APLICAR));
    const dup = await lanca(() => duplicarDocumento(sei, "0103925", APLICAR));
    checar("externo: copiar diz 'pode ser copiado'", /documento gerado no SEI pode ser copiado\./.test(copia?.message ?? ""), copia?.message);
    checar("externo: duplicar continua dizendo 'pode ser duplicado'", /documento gerado no SEI pode ser duplicado\./.test(dup?.message ?? ""), dup);
  }
  secao("escritores 2b: Sei.localizar traz o link do processo");
  {
    const { sei } = montarCopia();
    const l = await sei.localizar(DESTINO);
    checar("linkProcesso = URL final assinada da pesquisa rapida", /acao=procedimento_trabalhar&/.test(l.linkProcesso ?? "") && (l.linkProcesso ?? "").includes("a".repeat(64)), l);
    checar("linkProcesso e absoluto e nao e o da arvore", (l.linkProcesso ?? "").startsWith(RAIZ) && l.linkProcesso !== l.linkArvore, l);
    const outra = montarCopia().sei;
    const porLink = await outra.localizarPorLink(DESTINO, l.linkProcesso ?? "");
    checar("localizarPorLink abre pelo link assinado e acha o mesmo processo", porLink.idProcedimento === l.idProcedimento && porLink.linkArvore === l.linkArvore, porLink);
    const semAssinatura = await montarCopia().sei.localizarPorLink(DESTINO, "controlador.php?acao=procedimento_trabalhar&id_procedimento=1");
    checar("link sem assinatura cai na pesquisa rapida", semAssinatura.idProcedimento === l.idProcedimento, semAssinatura);
  }
}

/**
 * SEI 3 (fixtures capturadas do sei3-local 3.1.x): a barra do processo n\u00E3o tem `acompanhamento_gerenciar`, s\u00F3
 * `acompanhamento_cadastrar`; o SEI redireciona esse GET para `acompanhamento_alterar` quando j\u00E1 h\u00E1 acompanhamento.
 */
async function acompanhamentoSei3(): Promise<void> {
  secao("escritores 2b: acompanhamento especial no SEI 3");
  const DESTINO_ALTERAR = `controlador.php?acao=acompanhamento_alterar&acao_origem=acompanhamento_cadastrar&acao_retorno=arvore_visualizar&id_acompanhamento=1&arvore=1&id_procedimento=16&infra_hash=${H0}`;
  const rota = (jaTem: boolean) => (u: string, post: Post | null): string | [string, string] | null => {
    if (post) return SAIDA;
    if (/acao=acompanhamento_cadastrar&/.test(u)) return jaTem ? [DESTINO_ALTERAR, htmlDe("sei3/p_acompanhamento_alterar.html")] : htmlDe("sei3/p_acompanhamento_cadastrar.html");
    return null;
  };
  const SEM = "sei3/arvore_sem_acompanhamento.html";
  const COM = "sei3/arvore_com_acompanhamento.html";
  {
    const { sei, estado } = seiDaArvore(rota(false), SEM);
    const arv = await sei.arvore("26.0.000000003-4");
    checar("SEI 3: a arvore nao tem acompanhamento_gerenciar, so acompanhamento_cadastrar", acaoNaArvore(arv, "acompanhamento_gerenciar") === null && /acao=acompanhamento_cadastrar&/.test(linkAcompanhamento(arv)), linkAcompanhamento(arv));
    checar("SEI 3: o painel automatico segue desligado (acoesDoPainel.acompanhar false), sem GET na abertura", acoesDoPainel(arv).acompanhar === false && estado.gets.length === 0, estado.gets);
    const a = await lerAcompanhamento(sei.http, arv);
    checar("SEI 3 sem acompanhamento: lerAcompanhamento devolve null com 1 GET", a === null && estado.gets.length === 1 && estado.posts.length === 0, { a, gets: estado.gets.length });
  }
  {
    const { sei, estado } = seiDaArvore(rota(true), COM);
    const arv = await sei.arvore("26.0.000000003-4");
    const a = await lerAcompanhamento(sei.http, arv);
    checar("SEI 3 com acompanhamento: le o id e a observacao do formulario de alteracao (1 GET)", a?.id === "1" && a.observacao === "Obs do teste R2" && estado.gets.length === 1, a);
  }
  {
    const { sei, estado } = seiDaArvore(rota(false), SEM);
    const r = await definirAcompanhamento(sei, "26.0.000000003-4", { observacao: "Nova observacao" }, APLICAR);
    const post = estado.posts[0];
    checar("SEI 3, novo: 1 GET + 1 POST em acompanhamento_cadastrar", estado.gets.length === 1 && estado.posts.length === 1 && /acao=acompanhamento_cadastrar&/.test(post?.url ?? ""), { gets: estado.gets, posts: estado.posts.map((p) => p.url) });
    checar("SEI 3, novo: processo, observacao e botao no corpo", valor(post, "hdnIdProcedimento") === "16" && valor(post, "hdnIdAcompanhamento") === "" && valor(post, "txaObservacao") === "Nova observacao" && valor(post, "sbmCadastrarAcompanhamento") === "Salvar", post?.pares);
    checar("SEI 3, novo: aplicado", r.aplicado && r.mudancas.some((m) => m.depois === "incluir"), r);
  }
  {
    const { sei, estado } = seiDaArvore(rota(true), COM);
    const r = await definirAcompanhamento(sei, "26.0.000000003-4", { observacao: "Outra" }, APLICAR);
    const post = estado.posts[0];
    checar("SEI 3, existente: grava em acompanhamento_alterar com o id e o botao de alterar", /acao=acompanhamento_alterar&/.test(post?.url ?? "") && valor(post, "hdnIdAcompanhamento") === "1" && valor(post, "sbmAlterarAcompanhamento") === "Salvar" && valor(post, "txaObservacao") === "Outra", post);
    checar("SEI 3, existente: 1 GET + 1 POST, nao e inclusao", estado.gets.length === 1 && estado.posts.length === 1 && r.aplicado && !r.mudancas.some((m) => m.depois === "incluir"), r);
  }
  {
    const { sei, estado } = seiDaArvore(rota(true), COM);
    const r = await definirAcompanhamento(sei, "26.0.000000003-4", { observacao: "Obs do teste R2" }, PREVIA);
    checar("SEI 3, previa ou sem mudanca: nenhum POST", !r.aplicado && estado.posts.length === 0, r);
  }
  {
    const { sei, estado } = seiDaArvore(rota(false), SEM);
    const grupos = await listarOpcoes(sei, "grupos_acompanhamento", "26.0.000000003-4");
    checar("SEI 3: listarOpcoes(grupos_acompanhamento) le o formulario pelo link da barra (1 GET)", estado.gets.length === 1 && /acao=acompanhamento_cadastrar&/.test(estado.gets[0]) && Array.isArray(grupos), { grupos, gets: estado.gets });
  }
  {
    // 4.1/5: continua pelo `acompanhamento_gerenciar` da barra.
    const { sei } = seiDaArvore(() => null);
    const arv = await sei.arvore("148265");
    checar("4.1: acoesDoPainel.acompanhar segue verdadeiro", acoesDoPainel(arv).acompanhar === true);
    checar("4.1: o link do acompanhamento segue sendo acompanhamento_gerenciar", /acao=acompanhamento_gerenciar&/.test(linkAcompanhamento(arv)), linkAcompanhamento(arv));
  }
}

async function observacoesDe(): Promise<void> {
  secao("alterarProcesso com observacoesDe");
  const valorDaFixture = "Obs lida do formul\u00E1rio";
  const tela = htmlDe("sei41/p_procedimento_alterar.html").replace(/(<textarea id="txaObservacoes"[^>]*>)(<\/textarea>)/, `$1${valorDaFixture}$2`);
  checar("a tela do teste traz o texto nas observacoes", tela.includes(`>${valorDaFixture}</textarea>`));
  const rota = (_u: string, post: Post | null) => (post ? SAIDA : tela);
  {
    const { sei, estado } = seiDaArvore(rota);
    const r = await alterarProcesso(sei, "148265", { observacoesDe: (a) => `[${a}]|novo` }, APLICAR);
    const post = estado.posts[0];
    checar("observacoesDe: o POST leva f(valor da fixture)", valor(post, "txaObservacoes") === `[${valorDaFixture}]|novo`, post?.pares.filter(([n]) => n === "txaObservacoes"));
    checar("observacoesDe: mudancas traz Observacoes da unidade", r.aplicado && r.mudancas.some((m) => m.campo === "Observa\u00E7\u00F5es da unidade"), r.mudancas);
  }
  {
    const { sei, estado } = seiDaArvore(rota);
    await alterarProcesso(sei, "148265", { observacoes: "fixo", observacoesDe: () => "ignorado" }, APLICAR);
    checar("com observacoes e observacoesDe, vale observacoes", valor(estado.posts[0], "txaObservacoes") === "fixo", estado.posts[0]?.pares);
  }
  {
    const html = '<html><script>x = "controlador_ajax.php?acao_ajax=unidade_auto_completar_envio_processo&amp;id_orgao=0&amp;infra_hash=abc";</script></html>';
    checar("linkAutocompletarEnvio acha o link e devolve com as entidades ainda codificadas", /^controlador_ajax\.php\?acao_ajax=unidade_auto_completar_envio_processo/.test(linkAutocompletarEnvio(html) ?? ""), linkAutocompletarEnvio(html));
    checar("linkAutocompletarEnvio sem o link: undefined", linkAutocompletarEnvio("<html></html>") === undefined);
  }
  {
    // SEI 3: a busca da tela de envio nao oferece a propria unidade; "TESTE" so achava "TESTE2 - ..." e o processo ia para la
    const com = (itens: Array<{ id: string; texto: string }>) => ({ ajax: async () => itens }) as unknown as Sei;
    const teste2 = [{ id: "2", texto: "TESTE2 - Unidade de Teste 2" }];
    const e = await lanca(() => resolverUnidade(com(teste2), "x", "TESTE"));
    checar("sigla sem casamento exato nao vira a unica opcao", e?.codigo === "ARGUMENTO_INVALIDO", e);
    checar("sigla exata continua valendo", (await resolverUnidade(com(teste2), "x", "TESTE2")).id === "2");
    checar("nome com espaco e resultado unico que o contem vale", (await resolverUnidade(com([{ id: "9", texto: "OUV - Ouvidoria Geral" }]), "x", "Ouvidoria Geral")).id === "9");
  }
}

export async function verificarEscritores2b(): Promise<void> {
  await observacoesDe();
  await marcadores();
  await barra();
  await copia();
  await acompanhamentoSei3();
}
