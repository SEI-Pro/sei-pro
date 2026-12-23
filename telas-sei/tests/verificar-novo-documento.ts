import { recursoNovoDocumento } from "../src/pagina/novoDocumento";
import { configTelas } from "../src/modelo/opcoes";
import { documento } from "./fixtures";
import { checar, secao } from "./util";

const EXTERNO = "controlador.php?acao=documento_receber&acao_origem=documento_receber&arvore=1&id_procedimento=1";
const INTERNO = "controlador.php?acao=documento_gerar&acao_origem=documento_gerar&arvore=1&id_procedimento=1";
const hoje = () => new Date(2026, 0, 5, 12);
const TUDO = { newdocdefault: true, newdocnivel: true, newdocname: "Oficio 1", newdocobs: "obs", newdocespec: "espec" };

const dv = (cfg?: Record<string, unknown>) => (cfg ? [{ configGeral: Object.entries(cfg).map(([name, value]) => ({ name, value })) }] : undefined);

function tela(action = EXTERNO) {
  const doc = documento("sei41/documento_externo_receber.html");
  doc.querySelector("#frmDocumentoCadastro")?.setAttribute("action", action);
  doc.querySelector("#txtProtocoloDocumentoTextoBase")?.setAttribute("maxlength", "7");
  return doc;
}
function rodar(doc: Document, cfg?: Record<string, unknown>) {
  const cliques: string[] = [];
  for (const id of ["optPublico", "optRestrito", "optSigiloso", "optNato", "optDigitalizado"]) {
    doc.getElementById(id)?.addEventListener("click", () => cliques.push(id));
  }
  const win = { location: { host: "x" }, setTimeout: (f: () => void) => (void f, 0), addEventListener() {} } as unknown as Window;
  recursoNovoDocumento({ doc, win, config: configTelas(dv(cfg), "x"), deps: {} as never, usarBase: () => {} }, hoje);
  return cliques;
}
const valor = (d: Document, id: string) => (d.getElementById(id) as HTMLInputElement | null)?.value ?? "";
const escolhido = (d: Document, id: string) => [...d.querySelectorAll(`#${id} option`)].filter((o) => o.hasAttribute("selected")).map((o) => o.getAttribute("value")).join();
const semMaxlength = (d: Document) => !d.getElementById("txtProtocoloDocumentoTextoBase")?.hasAttribute("maxlength");

export function verificarNovoDocumento(): void {
  secao("novo documento interno");
  const i = tela(INTERNO);
  const ci = rodar(i, TUDO);
  checar("publico, numero, observacoes e descricao", ci.join() === "optPublico" && valor(i, "txtNumero") === "Oficio 1" && valor(i, "txaObservacoes") === "obs" && valor(i, "txtDescricao") === "espec", ci.join());
  checar("interno nao mexe em formato nem data", valor(i, "txtDataElaboracao") === "");
  checar("tira o maxlength do modelo", semMaxlength(i));

  secao("novo documento externo");
  const d = tela();
  const cd = rodar(d, { ...TUDO, newdocformat: "digitalizado_2" });
  checar("digitalizado: marca e escolhe o tipo de conferencia", cd.includes("optDigitalizado") && !cd.includes("optNato") && escolhido(d, "selTipoConferencia") === "2", [cd.join(), escolhido(d, "selTipoConferencia")]);
  checar("data de hoje (newdoctoday ausente = ligada)", valor(d, "txtDataElaboracao") === "05/01/2026", valor(d, "txtDataElaboracao"));
  checar("externo tambem preenche numero, obs e descricao", valor(d, "txtNumero") === "Oficio 1" && valor(d, "txaObservacoes") === "obs" && valor(d, "txtDescricao") === "espec" && cd.includes("optPublico"));
  const n = tela();
  const cn = rodar(n, { newdocformat: "nato", newdoctoday: false });
  checar("nato e data desligada", cn.join() === "optNato" && valor(n, "txtDataElaboracao") === "", cn.join());

  secao("opcoes nunca gravadas");
  const a = tela();
  const ca = rodar(a, undefined);
  checar("sem erro: nato, data de hoje e nada de publico", ca.join() === "optNato" && valor(a, "txtDataElaboracao") === "05/01/2026" && valor(a, "txtNumero") === "", ca.join());
  const ai = tela(INTERNO);
  checar("interno sem opcoes nao marca publico", rodar(ai, undefined).length === 0);

  secao("nivel de acesso");
  const r = tela();
  r.getElementById("optRestrito")?.setAttribute("checked", "checked");
  const cr = rodar(r, { newdocnivel: true });
  checar("restrito ja marcado nao vira publico", !cr.includes("optPublico"), cr.join());
  const s = tela();
  s.getElementById("optSigiloso")?.setAttribute("checked", "checked");
  const cs = rodar(s, { newdocnivel: true, newdocsigilo: "26|1" });
  checar("padrao de sigilo nao rebaixa o sigiloso marcado", !cs.includes("optRestrito") && !cs.includes("optPublico"), cs.join());
  const g = tela();
  const hip = g.getElementById("selHipoteseLegal") as HTMLSelectElement;
  const op = g.createElement("option");
  op.setAttribute("value", "26");
  hip.append(op);
  const cg = rodar(g, { newdocsigilo: "26|1|rotulo" });
  checar("sigilo: nivel e hipotese legal", cg.includes("optRestrito") && escolhido(g, "selHipoteseLegal").includes("26"), [cg.join(), escolhido(g, "selHipoteseLegal")]);

  secao("campo preenchido nao e sobrescrito");
  const p = tela();
  for (const [id, v] of [["txtNumero", "7"], ["txtDescricao", "digitei"], ["txtDataElaboracao", "01/01/2020"]] as const) p.getElementById(id)?.setAttribute("value", v);
  (p.getElementById("txaObservacoes") as HTMLTextAreaElement).value = "minha obs";
  const sel = p.getElementById("selTipoConferencia") as HTMLSelectElement;
  for (const o of sel.querySelectorAll("option")) {
    if (o.getAttribute("value") === "4") o.setAttribute("selected", "");
    else o.removeAttribute("selected");
  }
  p.getElementById("optNato")?.setAttribute("checked", "checked");
  const cp = rodar(p, { ...TUDO, newdocformat: "digitalizado_2" });
  checar("textos e data mantidos", valor(p, "txtNumero") === "7" && valor(p, "txtDescricao") === "digitei" && valor(p, "txtDataElaboracao") === "01/01/2020" && valor(p, "txaObservacoes") === "minha obs");
  checar("formato e conferencia mantidos", !cp.includes("optDigitalizado") && escolhido(p, "selTipoConferencia") === "4", cp.join());

  secao("numero escondido, opcao desligada e outra tela");
  const h = tela();
  h.getElementById("divNumeroNomeArvore")?.setAttribute("style", "display: none;");
  rodar(h, TUDO);
  checar("numero invisivel nao e preenchido", valor(h, "txtNumero") === "");
  const off = tela();
  const co = rodar(off, { ...TUDO, newdocdefault: false });
  checar("desligada: so tira o maxlength", co.length === 0 && valor(off, "txtDescricao") === "" && semMaxlength(off));
  const o = tela("controlador.php?acao=documento_alterar_recebido&arvore=1");
  checar("alterar documento nao preenche", rodar(o, TUDO).length === 0 && valor(o, "txtDescricao") === "");
}
