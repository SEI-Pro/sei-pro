import { recursoNovoDocumento } from "../src/pagina/novoDocumento";
import { configTelas } from "../src/modelo/opcoes";
import { documento } from "./fixtures";
import { checar, disparar, secao } from "./util";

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
    // No navegador o clique marca o radio; o linkedom nao.
    doc.getElementById(id)?.addEventListener("click", () => (cliques.push(id), doc.getElementById(id)?.setAttribute("checked", "checked")));
  }
  const win = { location: { host: "x" }, setTimeout: (f: () => void) => (void f, 0), addEventListener() {} } as unknown as Window;
  recursoNovoDocumento({ doc, win, config: configTelas(dv(cfg), "x"), deps: {} as never, usarBase: () => {} }, hoje);
  return cliques;
}
const valor = (d: Document, id: string) => (d.getElementById(id) as HTMLInputElement | null)?.value ?? "";
const escolhido = (d: Document, id: string) => [...d.querySelectorAll(`#${id} option`)].filter((o) => o.hasAttribute("selected")).map((o) => o.getAttribute("value")).join();
const semMaxlength = (d: Document) => !d.getElementById("txtProtocoloDocumentoTextoBase")?.hasAttribute("maxlength");

export function verificarNovoDocumento(): void {
  hipotese();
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

/** Tela com o nivel marcavel por clique e um relogio manual para a espera da hipotese. */
function cenario(op: { nivelMarcado?: string; sugerida?: string; preenchido?: boolean; action?: string } = {}) {
  const doc = tela(op.action);
  const sel = doc.getElementById("selHipoteseLegal") as HTMLSelectElement;
  const encher = (sugerida?: string) => {
    for (const o of [...sel.querySelectorAll("option")]) o.remove();
    for (const v of ["null", "26", "30"]) {
      const o = doc.createElement("option");
      o.setAttribute("value", v);
      if (v === (sugerida ?? "null")) o.setAttribute("selected", "");
      sel.append(o);
    }
  };
  const marcar = (id: string) => {
    for (const r of doc.querySelectorAll('input[name="rdoNivelAcesso"]')) r.removeAttribute("checked");
    doc.getElementById(id)?.setAttribute("checked", "checked");
  };
  for (const id of ["optPublico", "optRestrito", "optSigiloso"]) doc.getElementById(id)?.addEventListener("click", () => marcar(id));
  if (op.nivelMarcado) marcar(op.nivelMarcado);
  if (op.preenchido) doc.getElementById("txtDataElaboracao")?.setAttribute("value", "01/01/2020");
  if (op.sugerida) encher(op.sugerida);
  const fila: Array<() => void> = [];
  let passado = 0;
  const win = { location: { host: "x" }, setTimeout: (f: () => void, ms: number) => (fila.push(f), (passado += ms)), addEventListener() {} } as unknown as Window;
  const iniciar = () => recursoNovoDocumento({ doc, win, config: configTelas(dv({ newdocsigilo: "26|1" }), "x"), deps: {} as never, usarBase: () => {} }, hoje);
  const correr = (n = 100) => {
    for (let i = 0; i < n && fila.length; i++) fila.shift()?.();
  };
  const tocar = (el: Element | null) => disparar(el as Element, "pointerdown");
  return { doc, sel, encher, marcar, iniciar, correr, tocar, tempo: () => passado, atual: () => escolhido(doc, "selHipoteseLegal") };
}

function hipotese(): void {
  secao("hipotese legal configurada");
  const a = cenario({ nivelMarcado: "optRestrito", sugerida: "30" });
  a.iniciar();
  a.correr();
  checar("vence a sugerida pelo SEI", a.atual() === "26", a.atual());
  const b = cenario();
  b.iniciar();
  b.correr(10);
  b.encher("30");
  b.correr();
  checar("opcoes que chegam depois, com sugestao", b.atual() === "26", b.atual());
  b.encher("30");
  checar("espera total de 6 s", b.tempo() === 6000, b.tempo());
  const c = cenario({ sugerida: "30" });
  c.iniciar();
  c.encher("30");
  c.correr();
  checar("lista recarregada pelo SEI depois da primeira aplicacao", c.atual() === "26", c.atual());
  const d = cenario();
  d.iniciar();
  d.tocar(d.doc.getElementById("selHipoteseLegal"));
  d.encher("30");
  d.correr();
  checar("escolha a mao nao e trocada", d.atual() === "30", d.atual());
  const e = cenario();
  e.iniciar();
  e.marcar("optSigiloso");
  e.encher("30");
  e.correr();
  checar("nivel marcado diferente do configurado: nao mexe", e.atual() === "30", e.atual());
  const f = cenario({ nivelMarcado: "optRestrito", sugerida: "30", preenchido: true });
  f.iniciar();
  f.correr();
  checar("formulario reexibido mantem a hipotese", f.atual() === "30", f.atual());
  const g = cenario({ nivelMarcado: "optPublico", preenchido: true });
  g.iniciar();
  checar("formulario reexibido nao troca o nivel", g.doc.getElementById("optPublico")?.hasAttribute("checked") === true);
  // No interno a data vem oculta e preenchida pelo SEI num formulario novo.
  for (const [atributo, valor] of [["type", "hidden"], ["style", "display: none;"]] as const) {
    const h = cenario({ action: INTERNO, nivelMarcado: "optRestrito", sugerida: "30" });
    const data = h.doc.getElementById("txtDataElaboracao");
    data?.setAttribute("value", "23/12/2026");
    data?.setAttribute(atributo, valor);
    h.iniciar();
    h.correr();
    checar(`interno com data oculta (${atributo}) e novo: a configurada vence`, h.atual() === "26", h.atual());
  }
}
