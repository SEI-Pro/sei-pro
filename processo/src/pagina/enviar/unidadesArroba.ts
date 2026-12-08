/**
 * Unidades do `@` no Enviar Processo (porte de `setInteressadosSend`, `insertActionInteressadosSend` e do trecho final de
 * `getActionsOnSendProcess`). As unidades citadas com `@` no documento aberto (`span.interessadoSeiPro`) pré-preenchem o
 * destino do Enviar aberto pelo ícone da barra do documento. Zero requisição: o quadro do documento guarda as unidades em
 * `sessionStorage` (mesma origem, compartilhado entre os quadros da aba) e o quadro do Enviar as lê e apaga.
 */

export const CHAVE_UNIDADES_ARROBA = "seipro.enviar.unidadesArroba";
/** Quanto tempo, no máximo, o registro vale: o Enviar abre logo depois do clique. */
export const VALIDADE_MS = 30_000;

export type UnidadeArroba = { id: string; descricao: string };
type Registro = { idProcedimento: string; unidades: UnidadeArroba[]; em: number };

const SEPARADOR_ID = "±";
const SEPARADOR_ITEM = "¥";

/** Os `span.interessadoSeiPro[data-id]` do documento, sem repetir id; a descrição é o texto do span. */
export function lerUnidadesArroba(docDocumento: Document): UnidadeArroba[] {
  const vistos = new Set<string>();
  const saida: UnidadeArroba[] = [];
  for (const span of Array.from(docDocumento.querySelectorAll<HTMLElement>("span.interessadoSeiPro[data-id]"))) {
    const id = (span.getAttribute("data-id") ?? "").trim();
    if (!id || vistos.has(id)) continue;
    vistos.add(id);
    saida.push({ id, descricao: (span.textContent ?? "").trim() });
  }
  return saida;
}

function armazem(doc: Document): Storage | null {
  try {
    return doc.defaultView?.sessionStorage ?? null;
  } catch {
    return null;
  }
}

/** O `id_procedimento` de um link do SEI (relativo ou absoluto), ou "". */
function idDoLink(href: string): string {
  const consulta = href.includes("?") ? href.slice(href.indexOf("?") + 1) : href;
  return new URLSearchParams(consulta).get("id_procedimento") ?? "";
}

/**
 * O documento do quadro que mostra o documento aberto, achado pelo DOM no momento do clique: `#ifrArvoreHtml` (SEI 3) ou
 * `#ifrVisualizacao` (a partir do 4.1); vale o primeiro com `contentDocument` acessível.
 */
function documentoDoQuadro(doc: Document): Document | null {
  for (const id of ["ifrArvoreHtml", "ifrVisualizacao"]) {
    try {
      const d = (doc.getElementById(id) as HTMLIFrameElement | null)?.contentDocument;
      if (d) return d;
    } catch {
      // quadro de outra origem
    }
  }
  return null;
}

/**
 * Escuta, na captura, o clique no ícone do Enviar. Delegado no documento: a barra pode ser montada depois da carga e o
 * ouvinte não depende disso. Sem unidades, apaga o registro (o Enviar seguinte não herda as de um clique antigo).
 */
export function ligarCapturaArroba(doc: Document): () => void {
  const ouvinte = (e: Event) => {
    const alvo = e.target as Element | null;
    const link = alvo?.closest?.('a[href*="acao=procedimento_enviar"]');
    if (!link) return;
    const depositar = armazem(doc);
    if (!depositar) return;
    const docDocumento = documentoDoQuadro(doc);
    const unidades = docDocumento ? lerUnidadesArroba(docDocumento) : [];
    try {
      if (!unidades.length) {
        depositar.removeItem(CHAVE_UNIDADES_ARROBA);
        return;
      }
      const registro: Registro = { idProcedimento: idDoLink(link.getAttribute("href") ?? ""), unidades, em: Date.now() };
      depositar.setItem(CHAVE_UNIDADES_ARROBA, JSON.stringify(registro));
    } catch {
      // armazenamento cheio ou bloqueado: o Enviar fica sem o pré-preenchimento
    }
  };
  doc.addEventListener("click", ouvinte, true);
  return () => doc.removeEventListener("click", ouvinte, true);
}

function lerRegistro(texto: string | null): Registro | null {
  if (!texto) return null;
  try {
    const r = JSON.parse(texto) as Partial<Registro>;
    if (typeof r.idProcedimento !== "string" || typeof r.em !== "number" || !Array.isArray(r.unidades)) return null;
    const unidades = r.unidades.filter((u): u is UnidadeArroba => !!u && typeof u.id === "string" && typeof u.descricao === "string");
    return { idProcedimento: r.idProcedimento, unidades, em: r.em };
  } catch {
    return null;
  }
}

/**
 * No quadro do Enviar: lê e apaga o registro. Só aplica se for do mesmo processo, tiver menos de 30 s e o destino
 * estiver vazio. Devolve se preencheu.
 */
export function aplicarUnidadesArroba(doc: Document, idProcedimento: string, agora: number = Date.now()): boolean {
  const depositar = armazem(doc);
  if (!depositar) return false;
  let bruto: string | null = null;
  try {
    bruto = depositar.getItem(CHAVE_UNIDADES_ARROBA);
    depositar.removeItem(CHAVE_UNIDADES_ARROBA);
  } catch {
    return false;
  }
  const registro = lerRegistro(bruto);
  if (!registro || !registro.unidades.length) return false;
  if (!idProcedimento || registro.idProcedimento !== idProcedimento) return false;
  if (agora - registro.em >= VALIDADE_MS || agora < registro.em) return false;
  const oculto = doc.getElementById("hdnUnidades") as HTMLInputElement | null;
  const lista = doc.getElementById("selUnidades") as HTMLSelectElement | null;
  if (!oculto || !lista || oculto.value !== "") return false;
  for (const u of registro.unidades) {
    const opcao = doc.createElement("option");
    opcao.value = u.id;
    opcao.textContent = u.descricao;
    opcao.selected = true;
    lista.appendChild(opcao);
  }
  oculto.value = registro.unidades.map((u) => `${u.id}${SEPARADOR_ID}${u.descricao}`).join(SEPARADOR_ITEM);
  return true;
}

/** O `id_procedimento` do endereço do Enviar. */
export function idProcedimentoDoEnviar(janela: Pick<Window, "location">): string {
  return new URLSearchParams(janela.location.search).get("id_procedimento") ?? "";
}
