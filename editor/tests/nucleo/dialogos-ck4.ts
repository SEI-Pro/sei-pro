import { criarAdaptador } from "../../src/adaptador";
import { type DialogoCk4, ligarDialogosNativosCk4, protocoloDaSelecao, textoParaLink } from "../../src/nucleo/dialogos-ck4";
import type { Contexto } from "../../src/recursos/tipos";
import { criarCk4, type FalsoCk4 } from "../falsos";
import { checar, igual, secao } from "../util";

type Janela = Record<string, unknown>;

/** Relogio falso na janela: `setTimeout` so enfileira; `passo()` roda o proximo (sem dormir). */
function relogio(win: Window): { passo(): boolean; intervalos: number[]; pendentes(): number } {
  const fila: Array<() => void> = [];
  const intervalos: number[] = [];
  (win as unknown as { setTimeout: unknown }).setTimeout = (fn: () => void, ms: number) => {
    fila.push(fn);
    intervalos.push(ms);
    return fila.length;
  };
  return {
    passo() {
      const fn = fila.shift();
      fn?.();
      return !!fn;
    },
    intervalos,
    pendentes: () => fila.length,
  };
}
function esvaziar(r: ReturnType<typeof relogio>): void {
  for (let i = 0; i < 100 && r.passo(); i++);
}

function ctxDe(f: FalsoCk4): Contexto {
  return {
    adaptador: criarAdaptador(f.win),
    doc: f.doc,
    win: f.win,
    base: "",
    checkOpcao: () => true,
    verifyOpcao: () => false,
  };
}

/** Chama `definicao[evento]` com `this` = dialogo (como o CKEditor). */
function chamar(definicao: Record<string, unknown> | undefined, evento: string, dialogo: unknown): void {
  const fn = definicao?.[evento];
  if (typeof fn !== "function") throw new Error(`sem ${evento}`);
  fn.call(dialogo);
}

interface Ouvinte {
  fn: (ev: { data: { name: string; definition: Record<string, unknown> } }) => void;
}

/** Diálogo falso: campos e botao OK (um `<button id>` no documento da pagina, para contar o clique). */
function dialogoFalso(f: FalsoCk4, editor: unknown) {
  const campos: Record<string, string> = {};
  const botao = f.doc.createElement("button");
  botao.id = "cke_ok_1";
  let cliques = 0;
  botao.addEventListener("click", () => {
    cliques += 1;
  });
  f.doc.body.append(botao);
  const raiz = f.doc.createElement("div");
  raiz.innerHTML =
    '<div class="cke_dialog_contents_body"></div><div class="cke_dialog_footer"><span class="cke_dialog_footer_buttons"></span></div>';
  f.doc.body.append(raiz);
  let fechado = 0;
  const dialogo: DialogoCk4 & Record<string, unknown> = {
    getContentElement: (aba, id) => ({
      setValue(v) {
        campos[`${aba}/${id}`] = v;
      },
    }),
    getButton: (id) => (id === "ok" ? { domId: "cke_ok_1" } : null),
    hide() {
      fechado += 1;
    },
    getParentEditor: () => editor as never,
    getElement: () => ({ $: raiz }),
  };
  return { dialogo, campos, raiz, cliques: () => cliques, fechado: () => fechado };
}

export function verificarNucleoDialogosCk4(): void {
  const novo = () => {
    const f = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Corpo do Texto", html: "<p>texto</p>" }] });
    const r = relogio(f.win);
    return { f, r, c: ctxDe(f), ed: f.instancia("txaEditor_1") };
  };

  secao("nucleo/dialogos-ck4: protocoloDaSelecao");
  {
    const { f, r, c, ed } = novo();
    f.selecionar("txaEditor_1", { texto: "00123.456789/2025-11" });
    const d = dialogoFalso(f, ed);
    protocoloDaSelecao(c, ed, d.dialogo);
    igual("nada antes de 100 ms", [d.campos, d.cliques()], [{}, 0]);
    igual("espera 100 ms", r.intervalos, [100]);
    esvaziar(r);
    igual("seleciona: setValue em general/protocolo", d.campos, { "general/protocolo": "00123.456789/2025-11" });
    igual("... e clica no OK", d.cliques(), 1);
  }
  {
    const { f, r, c, ed } = novo();
    f.selecionar("txaEditor_1", { texto: "" });
    const d = dialogoFalso(f, ed);
    protocoloDaSelecao(c, ed, d.dialogo);
    esvaziar(r);
    igual("selecao vazia: nada", [d.campos, d.cliques(), r.intervalos], [{}, 0, []]);
  }

  secao("nucleo/dialogos-ck4: textoParaLink");
  {
    const { f, r, c, ed } = novo();
    f.selecionar("txaEditor_1", { texto: "https://a.b/c?x=1&y=<2>" });
    const d = dialogoFalso(f, ed);
    textoParaLink(c, ed, d.dialogo);
    igual("URL valida: fecha o dialogo", d.fechado(), 1);
    igual("URL valida: insere o link com href normalizado e texto escapado", ed.inseridos, [
      '<a href="https://a.b/c?x=1&amp;y=%3C2%3E" target="_blank">https://a.b/c?x=1&amp;y=&lt;2&gt;</a>',
    ]);
    esvaziar(r);
    igual("URL valida: o campo nao e preenchido", d.campos, {});
  }
  {
    const { f, r, c, ed } = novo();
    f.selecionar("txaEditor_1", { texto: 'javascript:alert("x")' });
    const d = dialogoFalso(f, ed);
    textoParaLink(c, ed, d.dialogo);
    esvaziar(r);
    igual(
      "javascript: nao e URL http(s): preenche o campo, nao insere",
      [ed.inseridos, d.campos, d.fechado()],
      [[], { "general/contents": 'javascript:alert("x")' }, 0],
    );
  }
  {
    const { f, r, c, ed } = novo();
    f.selecionar("txaEditor_1", { texto: "Texto comum" });
    const d = dialogoFalso(f, ed);
    textoParaLink(c, ed, d.dialogo);
    igual("selecao comum: espera 100 ms", r.intervalos, [100]);
    esvaziar(r);
    igual(
      "selecao comum: setValue em general/contents",
      [d.campos, ed.inseridos, d.fechado()],
      [{ "general/contents": "Texto comum" }, [], 0],
    );
  }
  {
    const { f, r, c, ed } = novo();
    f.selecionar("txaEditor_1", { texto: "" });
    const d = dialogoFalso(f, ed);
    textoParaLink(c, ed, d.dialogo);
    esvaziar(r);
    igual("selecao vazia: nada", [d.campos, ed.inseridos, d.fechado()], [{}, [], 0]);
  }

  secao("nucleo/dialogos-ck4: ligarDialogosNativosCk4");
  {
    const { f, r, c, ed } = novo();
    const w = f.win as unknown as Janela;
    const ouvintes: Ouvinte[] = [];
    (w.CKEDITOR as Record<string, unknown>).on = (evento: string, fn: Ouvinte["fn"]) => {
      if (evento === "dialogDefinition") ouvintes.push({ fn });
    };
    const lotes: unknown[][] = [];
    w.converterNumerosSeiEmLotePro = (...a: unknown[]) => lotes.push(a);
    ligarDialogosNativosCk4(c);
    ligarDialogosNativosCk4(c);
    igual("duas vezes: um listener de dialogDefinition", ouvintes.length, 1);

    // sem CKEDITOR.on (CK5 ou pagina sem CKEditor): nada quebra
    const f5 = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "C", html: "" }] });
    delete (f5.win as unknown as Janela).CKEDITOR;
    ligarDialogosNativosCk4(ctxDe(f5));
    checar("sem CKEDITOR: nada acontece", true);

    const definicoes: Record<string, Record<string, unknown>> = { outroDialog: {}, linkseiDialog: {}, simpleLinkDialog: {} };
    for (const [name, definition] of Object.entries(definicoes)) ouvintes[0]?.fn({ data: { name, definition } });
    igual(
      "so os dois dialogos de link ganham onShow",
      Object.keys(definicoes).map((n) => typeof definicoes[n]?.onShow),
      ["undefined", "function", "function"],
    );
    igual(
      "so o link simples ganha onOk",
      Object.keys(definicoes).map((n) => typeof definicoes[n]?.onOk),
      ["undefined", "undefined", "function"],
    );

    // linkseiDialog.onShow
    f.selecionar("txaEditor_1", { texto: "0123456" });
    const d = dialogoFalso(f, ed);
    chamar(definicoes.linkseiDialog, "onShow", d.dialogo);
    checar(
      "linkseiDialog.onShow: #idEditor = nome do editor do dialogo",
      (f.doc.getElementById("idEditor") as HTMLInputElement | null)?.value === "txaEditor_1",
    );
    esvaziar(r);
    igual("linkseiDialog.onShow: preenche o protocolo e confirma", [d.campos, d.cliques()], [{ "general/protocolo": "0123456" }, 1]);
    const atalhos = d.raiz.querySelectorAll(".linkSeiLoteAtalhoPro");
    igual("linkseiDialog.onShow: um atalho 'converter todos' no rodape", atalhos.length, 1);
    igual("... com o texto do legado", atalhos[0]?.textContent, "Converter todos os números do texto");
    checar("... antes dos botoes do rodape", d.raiz.querySelector(".cke_dialog_footer")?.firstElementChild === atalhos[0]);
    chamar(definicoes.linkseiDialog, "onShow", d.dialogo);
    esvaziar(r);
    igual("abrir de novo nao duplica o atalho", d.raiz.querySelectorAll(".linkSeiLoteAtalhoPro").length, 1);
    (atalhos[0] as HTMLElement).click();
    igual("clicar no atalho fecha o dialogo e converte todos (recurso link-sei-lote)", [d.fechado(), lotes], [1, [[null]]]);

    // simpleLinkDialog.onShow
    f.selecionar("txaEditor_1", { texto: "Meu texto" });
    const s = dialogoFalso(f, ed);
    chamar(definicoes.simpleLinkDialog, "onShow", s.dialogo);
    esvaziar(r);
    igual("simpleLinkDialog.onShow: texto selecionado vai para o campo contents", s.campos, { "general/contents": "Meu texto" });
  }

  secao("nucleo/dialogos-ck4: simpleLinkDialog.onOk");
  {
    const { f, r, c, ed } = novo();
    const w = f.win as unknown as Janela;
    const ouvintes: Ouvinte[] = [];
    (w.CKEDITOR as Record<string, unknown>).on = (_e: string, fn: Ouvinte["fn"]) => ouvintes.push({ fn });
    ligarDialogosNativosCk4(c);
    const def: Record<string, unknown> = {};
    ouvintes[0]?.fn({ data: { name: "simpleLinkDialog", definition: def } });
    const criado: Array<{ attrs: Record<string, string>; estilo: Record<string, string>; texto: string }> = [];
    const inseridos: unknown[] = [];
    const editor = {
      name: "txaEditor_1",
      document: {
        createElement: () => {
          const el = { attrs: {} as Record<string, string>, estilo: {} as Record<string, string>, texto: "" };
          criado.push(el);
          return {
            setAttribute: (n: string, v: string) => {
              el.attrs[n] = v;
            },
            setStyle: (n: string, v: string) => {
              el.estilo[n] = v;
            },
            setText: (t: string) => {
              el.texto = t;
            },
            setHtml: () => {
              throw new Error("o texto visivel nao deve ser HTML");
            },
            el,
          };
        },
      },
      insertElement: (e: unknown) => inseridos.push(e),
    };
    const caso = (dados: Record<string, unknown>) => {
      const d = dialogoFalso(f, editor);
      (d.dialogo as Record<string, unknown>).commitContent = (b: Record<string, unknown>) => Object.assign(b, dados);
      chamar(def, "onOk", d.dialogo);
    };
    caso({ url: "https://x.y/", newPage: true, style: "b", contents: "<i>x</i> & y" });
    caso({ url: "mailto:a@b.c", newPage: false, style: "u", contents: "m" });
    caso({ url: "/rel", style: "i", contents: "r" });
    caso({ url: "/n", style: "", contents: "n" });
    igual(
      "onOk: href, target e estilo negrito",
      [criado[0]?.attrs, criado[0]?.estilo],
      [{ href: "https://x.y/", target: "_blank" }, { "font-weight": "bold" }],
    );
    igual("onOk: o texto visivel entra como texto", criado[0]?.texto, "<i>x</i> & y");
    igual(
      "onOk: sem nova pagina nao ha target; sublinhado",
      [criado[1]?.attrs, criado[1]?.estilo],
      [{ href: "mailto:a@b.c" }, { "text-decoration": "underline" }],
    );
    igual("onOk: italico", criado[2]?.estilo, { "font-style": "italic" });
    igual("onOk: sem estilo", criado[3]?.estilo, {});
    igual("onOk: insere cada link no editor", inseridos.length, 4);
    igual("onOk: religa o soltar de imagens 1 s depois (4 vezes)", r.intervalos.filter((m) => m === 1000).length, 4);
    // o religar liga o arrasto no corpo da secao editavel, uma vez
    let ligacoes = 0;
    const corpo = ed.corpo as HTMLElement;
    const original = corpo.addEventListener.bind(corpo);
    corpo.addEventListener = ((t: string, ...resto: unknown[]) => {
      if (t === "drop") ligacoes += 1;
      return (original as (...a: unknown[]) => void)(t, ...resto);
    }) as typeof corpo.addEventListener;
    igual("antes de 1 s o arrasto nao e religado", ligacoes, 0);
    esvaziar(r);
    igual("depois de 1 s o arrasto foi ligado uma vez no corpo (idempotente nas 4 chamadas)", ligacoes, 1);
  }
}
