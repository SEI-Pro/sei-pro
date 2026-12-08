/**
 * Unidades do `@` no Enviar Processo: captura no clique do ícone do Enviar (quadro do documento) e aplicação no quadro do
 * Enviar (fixture real do SEI 4.1). O `sessionStorage` é falso e compartilhado entre os dois documentos, como na aba real.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DOMParser } from "linkedom";
import {
  aplicarUnidadesArroba,
  CHAVE_UNIDADES_ARROBA,
  idProcedimentoDoEnviar,
  ligarCapturaArroba,
  lerUnidadesArroba,
} from "../src/pagina/enviar/unidadesArroba";
import { checar, disparar, instalarDom, secao } from "./util";

const AQUI = dirname(fileURLToPath(import.meta.url));
const FIXTURE = join(AQUI, "../../sei-nucleo/tests/fixtures/sei41/p_procedimento_enviar.html");
const AGORA = 1_800_000_000_000;

function armazemFalso(): Storage {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, String(v)),
    removeItem: (k: string) => void m.delete(k),
    clear: () => m.clear(),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  } as Storage;
}

function comArmazem(doc: Document, st: Storage): Document {
  (doc.defaultView as unknown as { sessionStorage: Storage }).sessionStorage = st;
  return doc;
}

const DOCUMENTO = `<html><body>
<p><span class="ancoraSei interessadoSeiPro" data-id="110000002">SP - Secretaria</span></p>
<p><span class="interessadoSeiPro" data-id="110000003">GAB - Gabinete</span></p>
<p><span class="interessadoSeiPro" data-id="110000002">SP - Secretaria</span></p>
</body></html>`;

const LINK = "controlador.php?acao=procedimento_enviar&acao_origem=arvore_visualizar&id_procedimento=148265&arvore=1&infra_hash=abc";

function quadroDoDocumento(st: Storage, conteudo = DOCUMENTO): { doc: Document; link: Element } {
  const doc = comArmazem(
    instalarDom(`<html><body><div id="barra"></div><iframe id="ifrArvoreHtml"></iframe></body></html>`),
    st,
  );
  const inner = new DOMParser().parseFromString(conteudo, "text/html") as unknown as Document;
  const ifr = doc.getElementById("ifrArvoreHtml") as HTMLIFrameElement;
  Object.defineProperty(ifr, "contentDocument", { value: inner });
  // A barra chega depois da carga: o ouvinte delegado não depende disso.
  const a = doc.createElement("a");
  a.setAttribute("href", LINK);
  const img = doc.createElement("img");
  a.appendChild(img);
  doc.getElementById("barra")?.appendChild(a);
  return { doc, link: img };
}

function enviar(st: Storage, valorInicial = ""): Document {
  const html = readFileSync(FIXTURE, "utf8").replace(/^<!-- url: .*? -->\n/, "");
  const doc = comArmazem(instalarDom(html), st);
  (doc.getElementById("hdnUnidades") as HTMLInputElement).value = valorInicial;
  return doc;
}

export async function verificarUnidadesArroba(): Promise<void> {
  secao("Unidades do @ no Enviar: leitura");
  {
    const doc = new DOMParser().parseFromString(DOCUMENTO, "text/html") as unknown as Document;
    const u = lerUnidadesArroba(doc);
    checar("sem repetir id", u.length === 2, JSON.stringify(u));
    checar("descrição é o texto do span", u[0]?.id === "110000002" && u[0]?.descricao === "SP - Secretaria" && u[1]?.descricao === "GAB - Gabinete");
    checar("documento sem spans", lerUnidadesArroba(new DOMParser().parseFromString("<p>x</p>", "text/html") as unknown as Document).length === 0);
  }

  secao("Unidades do @ no Enviar: captura no clique");
  {
    const st = armazemFalso();
    const { doc, link } = quadroDoDocumento(st);
    const desligar = ligarCapturaArroba(doc);
    disparar(link, "click");
    const reg = JSON.parse(st.getItem(CHAVE_UNIDADES_ARROBA) ?? "null") as { idProcedimento: string; unidades: unknown[]; em: number } | null;
    checar("grava a chave com o id do link", reg?.idProcedimento === "148265", JSON.stringify(reg));
    checar("grava as unidades e o instante", reg?.unidades.length === 2 && typeof reg?.em === "number");
    desligar();
    st.removeItem(CHAVE_UNIDADES_ARROBA);
    disparar(link, "click");
    checar("desligado, não grava", st.getItem(CHAVE_UNIDADES_ARROBA) === null);
  }
  {
    const st = armazemFalso();
    st.setItem(CHAVE_UNIDADES_ARROBA, "antigo");
    const { doc, link } = quadroDoDocumento(st, "<p>sem unidades</p>");
    ligarCapturaArroba(doc);
    disparar(link, "click");
    checar("sem unidades, apaga a chave", st.getItem(CHAVE_UNIDADES_ARROBA) === null);
    const outro = doc.createElement("a");
    outro.setAttribute("href", "controlador.php?acao=arvore_visualizar");
    doc.body.appendChild(outro);
    st.setItem(CHAVE_UNIDADES_ARROBA, "x");
    disparar(outro, "click");
    checar("clique em outro link não mexe", st.getItem(CHAVE_UNIDADES_ARROBA) === "x");
  }

  secao("Unidades do @ no Enviar: layout do SEI 4.1 e quadro criado depois");
  {
    // 4.1: o documento está num #ifrVisualizacao aninhado, sem #ifrArvoreHtml.
    const st = armazemFalso();
    const doc = comArmazem(instalarDom(`<html><body><div id="barra"></div><iframe id="ifrVisualizacao"></iframe></body></html>`), st);
    const desligar = ligarCapturaArroba(doc);
    const a = doc.createElement("a");
    a.setAttribute("href", LINK);
    doc.getElementById("barra")?.appendChild(a);
    const inner = new DOMParser().parseFromString(DOCUMENTO, "text/html") as unknown as Document;
    Object.defineProperty(doc.getElementById("ifrVisualizacao"), "contentDocument", { value: inner });
    disparar(a, "click");
    const reg = JSON.parse(st.getItem(CHAVE_UNIDADES_ARROBA) ?? "null") as { idProcedimento: string; unidades: unknown[] } | null;
    checar("layout 4.1: lê do #ifrVisualizacao", reg?.idProcedimento === "148265" && reg?.unidades.length === 2, JSON.stringify(reg));
    desligar();
  }
  {
    // O quadro do documento é criado depois de ligar o ouvinte (montado por script).
    const st = armazemFalso();
    const doc = comArmazem(instalarDom("<html><body></body></html>"), st);
    ligarCapturaArroba(doc);
    const ifr = doc.createElement("iframe");
    ifr.setAttribute("id", "ifrArvoreHtml");
    doc.body.appendChild(ifr);
    const inner = new DOMParser().parseFromString(DOCUMENTO, "text/html") as unknown as Document;
    Object.defineProperty(ifr, "contentDocument", { value: inner });
    const a = doc.createElement("a");
    a.setAttribute("href", LINK);
    doc.body.appendChild(a);
    disparar(a, "click");
    checar("quadro criado depois de ligar: lê as unidades", st.getItem(CHAVE_UNIDADES_ARROBA) !== null);
  }

  secao("Unidades do @ no Enviar: aplicação");
  const registro = (id: string, em: number) =>
    JSON.stringify({ idProcedimento: id, em, unidades: [{ id: "110000002", descricao: "SP - Secretaria" }, { id: "110000003", descricao: "GAB - Gabinete" }] });
  {
    const st = armazemFalso();
    st.setItem(CHAVE_UNIDADES_ARROBA, registro("148265", AGORA - 5000));
    const doc = enviar(st);
    const ok = aplicarUnidadesArroba(doc, "148265", AGORA);
    const ops = [...doc.querySelectorAll("#selUnidades option")] as HTMLOptionElement[];
    checar("aplica no Enviar da fixture", ok === true);
    checar("uma opção por unidade, marcada", ops.length === 2 && ops.every((o) => o.selected) && ops[0]?.value === "110000002" && ops[1]?.textContent === "GAB - Gabinete");
    checar(
      "hdnUnidades no formato da lupa",
      (doc.getElementById("hdnUnidades") as HTMLInputElement).value === "110000002±SP - Secretaria¥110000003±GAB - Gabinete",
    );
    checar("a chave some depois de lida", st.getItem(CHAVE_UNIDADES_ARROBA) === null);
  }
  {
    const st = armazemFalso();
    st.setItem(CHAVE_UNIDADES_ARROBA, registro("999", AGORA - 5000));
    const doc = enviar(st);
    checar("não aplica com id de outro processo", aplicarUnidadesArroba(doc, "148265", AGORA) === false && doc.querySelectorAll("#selUnidades option").length === 0);
    checar("e a chave some mesmo assim", st.getItem(CHAVE_UNIDADES_ARROBA) === null);
  }
  {
    const st = armazemFalso();
    st.setItem(CHAVE_UNIDADES_ARROBA, registro("148265", AGORA - 31_000));
    const doc = enviar(st);
    checar("não aplica com chave de 31 s", aplicarUnidadesArroba(doc, "148265", AGORA) === false && (doc.getElementById("hdnUnidades") as HTMLInputElement).value === "");
    st.setItem(CHAVE_UNIDADES_ARROBA, registro("148265", AGORA - 29_000));
    checar("aplica com 29 s", aplicarUnidadesArroba(enviar(st), "148265", AGORA) === true);
  }
  {
    const st = armazemFalso();
    st.setItem(CHAVE_UNIDADES_ARROBA, registro("148265", AGORA - 5000));
    const doc = enviar(st, "1±X");
    checar("não aplica com #hdnUnidades já preenchido", aplicarUnidadesArroba(doc, "148265", AGORA) === false && (doc.getElementById("hdnUnidades") as HTMLInputElement).value === "1±X");
  }
  {
    const st = armazemFalso();
    checar("sem chave, não aplica", aplicarUnidadesArroba(enviar(st), "148265", AGORA) === false);
    st.setItem(CHAVE_UNIDADES_ARROBA, "{lixo");
    checar("chave corrompida, não aplica nem lança", aplicarUnidadesArroba(enviar(st), "148265", AGORA) === false);
    checar("id do endereço do Enviar", idProcedimentoDoEnviar({ location: { search: "?acao=procedimento_enviar&id_procedimento=77" } as Location }) === "77");
  }
}
