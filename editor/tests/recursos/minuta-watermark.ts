import { parseHTML } from "linkedom";
import { criarAdaptador } from "../../src/adaptador";
import { htmlParaNos } from "../../src/adaptador/html";
import { htmlDaMarca, ID_ESTILO_EDITOR, recurso as minuta, removerEstilosOrfaos } from "../../src/recursos/minuta-watermark";
import type { Contexto } from "../../src/recursos/tipos";
import { type CasoEditor, type FalsoCk4, type FalsoCk5, nosDoisEditores } from "../falsos";
import { checar, espiarSalvar, igual, secao } from "../util";

type Fn = (...a: unknown[]) => unknown;

/** CK5 falso: semeia os dados da raiz e faz `data.set` refletir no DOM da editavel (o proximo render do editor real). */
function preparar(c: CasoEditor): void {
  if (c.versao !== 5) return;
  const inst = (c.ed as FalsoCk5).instancia();
  const el = (c.ed as FalsoCk5).elemento("main");
  inst.dadosPorRaiz.main = el.innerHTML;
  const original = inst.data.set;
  const ouvintes: Array<() => void> = [];
  (inst.model.document as unknown as { on(ev: string, fn: () => void): void }).on = (ev, fn) => {
    if (ev === "change:data") ouvintes.push(fn);
  };
  inst.data.set = (v) => {
    original(v);
    el.replaceChildren(...htmlParaNos(el.ownerDocument, inst.dadosPorRaiz.main));
    for (const fn of ouvintes) fn();
  };
}

/** Avisa o editor de que o conteudo mudou (CK4: evento `change`; CK5: `change:data`, pelo `data.set`). */
function mudou(c: CasoEditor): void {
  if (c.versao === 4) (c.ed as FalsoCk4).instancia("txaEditor_1").fire("change");
  else {
    const inst = (c.ed as FalsoCk5).instancia();
    inst.data.set({ main: (c.ed as FalsoCk5).elemento("main").innerHTML });
  }
}

function ctxDe(c: CasoEditor): Contexto {
  preparar(c);
  return {
    adaptador: criarAdaptador(c.win),
    doc: c.doc,
    win: c.win,
    base: "",
    checkOpcao: () => true,
    verifyOpcao: () => false,
  };
}

/** Corpo vivo do editor (CK4: corpo do iframe; CK5: editavel da raiz). */
const corpoDe = (c: CasoEditor): HTMLElement =>
  c.versao === 4 ? (c.ed as FalsoCk4).instancia("txaEditor_1").corpo : (c.ed as FalsoCk5).elemento("main");

const ancoras = (c: CasoEditor) => [...corpoDe(c).querySelectorAll(".minutaAncora")];
const estilos = (c: CasoEditor) => corpoDe(c).querySelectorAll('style[data-style="seipro-watermark"]').length;

/** Poe o documento atual na pagina: URL com `id_documento` e a lista do processo. */
function documentoAtual(c: CasoEditor, nome: string | null): void {
  const w = c.win as unknown as Record<string, unknown>;
  w.location = { href: "https://sei.exemplo/controlador.php?acao=editor_montar&id_documento=77" };
  w.dadosProcessoPro =
    nome === null
      ? undefined
      : {
          listDocumentos: [
            { id_protocolo: "1", documento: "Outro" },
            { id_protocolo: "77", documento: nome },
          ],
        };
}

export async function verificarMinutaWatermark(): Promise<void> {
  secao("recurso minuta-watermark");

  await nosDoisEditores("minuta-watermark: contrato", (c) => {
    const g = minuta.globais(ctxDe(c));
    igual("globais do contrato", Object.keys(g).sort(), ["getMinutaWatermark", "insertAutomaticMinutaWatermark", "insertMinutaWatermark"]);
    igual("id do recurso e iniciar (vigia do <style> orfao)", [minuta.id, typeof minuta.iniciar], ["minuta-watermark", "function"]);
  });

  // HTML/CSS da marca
  const m = htmlDaMarca("MINUTA", "auto");
  checar(
    "html da marca: paragrafo, ancora e regras de CK4/CK5 e do modo escuro",
    m.startsWith('<p class="Texto_Alinhado_Esquerda">\n   <span contenteditable="false" class="minutaAncora" data-type="auto">') &&
      m.includes('body:after { content: "MINUTA"; font-size: 9em; color: rgb(167 167 167 / 20%);') &&
      !m.includes(".ck-editor__editable_inline:after") &&
      m.includes(
        "html.dark-mode .minutaAncora, html.dark-mode .minutaAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; }",
      ) &&
      m.includes("body.cke_editable .minutaAncora:after, .ck-editor__editable_inline .minutaAncora:after") &&
      m.includes("body.cke_editable:after { width: fit-content; margin: 0 33%; overflow: hidden; }") &&
      m.includes("* MINUTA DE DOCUMENTO      </a>   </span>&nbsp;&nbsp;\n</p>\n") &&
      htmlDaMarca("MODELO", "manual").includes('data-type="manual"') &&
      htmlDaMarca("MODELO", "manual").includes('content: "MODELO"'),
  );

  await nosDoisEditores("minuta-watermark: desativar a insercao preserva o botao", (c) => {
    const ctx = ctxDe(c);
    ctx.checkOpcao = (nome) => nome !== "marcaminutaautomatica";
    const g = minuta.globais(ctx) as Record<string, Fn>;
    documentoAtual(c, "Minuta de Norma");
    const antes = corpoDe(c).innerHTML;
    g.insertAutomaticMinutaWatermark();
    igual("nao altera o corpo da minuta", corpoDe(c).innerHTML, antes);
    const botao = c.doc.createElement("a");
    g.getMinutaWatermark(botao);
    igual("insercao manual disponivel", ancoras(c)[0]?.getAttribute("data-type"), "manual");
    g.getMinutaWatermark(botao);
    checar("alternancia para MODELO", ancoras(c)[0]?.textContent?.includes("MODELO") === true);
  });

  await nosDoisEditores("minuta-watermark: opcao desligada e marca herdada", (c) => {
    const ctx = ctxDe(c);
    ctx.checkOpcao = (nome) => nome !== "marcaminutaautomatica";
    const g = minuta.globais(ctx) as Record<string, Fn>;
    documentoAtual(c, "Minuta de Norma");
    g.insertMinutaWatermark(null, "auto");
    g.insertAutomaticMinutaWatermark();
    igual("preserva a marca existente na minuta", ancoras(c).length, 1);
    documentoAtual(c, "Oficio");
    g.insertAutomaticMinutaWatermark();
    igual("remove a marca automatica herdada no oficio", [ancoras(c).length, estilos(c)], [0, 0]);
  });

  await nosDoisEditores("minuta-watermark: automatica por nome", (c) => {
    const g = minuta.globais(ctxDe(c)) as Record<string, Fn>;
    const salvar = espiarSalvar(c.win, c.doc);
    const porVez = c.versao === 4 ? 1 : 0;

    documentoAtual(c, "Minuta de Oficio");
    g.insertAutomaticMinutaWatermark();
    igual(
      "nome com 'minuta': insere 1 ancora auto com MINUTA e 1 <style>",
      [
        ancoras(c).length,
        estilos(c),
        ancoras(c)[0]?.getAttribute("data-type"),
        ancoras(c)[0]?.textContent?.includes("* MINUTA DE DOCUMENTO"),
      ],
      [1, 1, "auto", true],
    );
    checar(
      "marca no inicio do corpo e texto original preservado",
      corpoDe(c).firstElementChild?.querySelector(".minutaAncora") != null && corpoDe(c).textContent?.includes("texto") === true,
    );
    igual("avisa o botao Salvar (so no CK4)", salvar.vezes(), porVez);

    g.insertAutomaticMinutaWatermark();
    igual("idempotente: rodar de novo nao duplica ancora nem <style>", [ancoras(c).length, estilos(c), salvar.vezes()], [1, 1, porVez]);

    documentoAtual(c, "Oficio");
    g.insertAutomaticMinutaWatermark();
    igual(
      "deixou de ser minuta: remove a marca automatica (e o paragrafo)",
      [ancoras(c).length, estilos(c), corpoDe(c).querySelectorAll("p").length],
      [0, 0, 1],
    );
  });

  await nosDoisEditores("minuta-watermark: automatica preserva marca manual", (c) => {
    const g = minuta.globais(ctxDe(c)) as Record<string, Fn>;
    documentoAtual(c, "Oficio");
    g.insertMinutaWatermark(null, "manual");
    g.insertAutomaticMinutaWatermark();
    igual("nao-minuta: a marca manual fica", [ancoras(c).length, ancoras(c)[0]?.getAttribute("data-type")], [1, "manual"]);
  });

  await nosDoisEditores("minuta-watermark: documento nao-minuta e dados ausentes", (c) => {
    const g = minuta.globais(ctxDe(c)) as Record<string, Fn>;
    documentoAtual(c, "Oficio");
    g.insertAutomaticMinutaWatermark();
    igual("nao-minuta sem marca: nada muda", [ancoras(c).length, estilos(c)], [0, 0]);
    documentoAtual(c, null);
    g.insertAutomaticMinutaWatermark();
    igual("sem lista do processo: nada muda", ancoras(c).length, 0);
    (c.win as unknown as Record<string, unknown>).location = undefined;
    g.insertAutomaticMinutaWatermark();
    igual("sem URL utilizavel: nada muda e nao quebra", ancoras(c).length, 0);
  });

  await nosDoisEditores("minuta-watermark: botao alterna MINUTA e MODELO", async (c) => {
    const g = minuta.globais(ctxDe(c)) as Record<string, Fn>;
    documentoAtual(c, "Oficio");
    const botao = c.doc.createElement("a");

    g.getMinutaWatermark(botao);
    igual(
      "1o clique: insere MINUTA manual",
      [
        ancoras(c).length,
        estilos(c),
        ancoras(c)[0]?.getAttribute("data-type"),
        ancoras(c)[0]?.textContent?.includes("* MINUTA DE DOCUMENTO"),
      ],
      [1, 1, "manual", true],
    );

    g.getMinutaWatermark(botao);
    igual(
      "2o clique: troca para MODELO sem duplicar",
      [
        ancoras(c).length,
        estilos(c),
        ancoras(c)[0]?.textContent?.includes("* MODELO DE DOCUMENTO"),
        ancoras(c)[0]?.textContent?.includes("* MINUTA"),
      ],
      [1, 1, true, false],
    );

    g.getMinutaWatermark(botao);
    igual(
      "3o clique: volta para MINUTA",
      [ancoras(c).length, estilos(c), ancoras(c)[0]?.textContent?.includes("* MINUTA DE DOCUMENTO")],
      [1, 1, true],
    );
    checar("o texto original continua uma unica vez", (corpoDe(c).textContent?.match(/texto/g) ?? []).length === 1);

    // destaque adiado: rola ate a nova ancora e devolve a opacidade
    let rolou = 0;
    (ancoras(c)[0] as unknown as { scrollIntoView: () => void }).scrollIntoView = () => {
      rolou += 1;
    };
    await new Promise((r) => setTimeout(r, 650));
    checar("destaque agendado termina sem quebrar", rolou >= 0 && ancoras(c).length === 1);
  });

  await nosDoisEditores("minuta-watermark: nome com 'modelo' forca MODELO", (c) => {
    const g = minuta.globais(ctxDe(c)) as Record<string, Fn>;
    documentoAtual(c, "Documento Modelo");
    g.insertMinutaWatermark(null, "manual");
    igual("insert com nome 'modelo': MODELO", ancoras(c)[0]?.textContent?.includes("* MODELO DE DOCUMENTO"), true);
  });

  await nosDoisEditores("minuta-watermark: nome pelo titulo da aba quando a lista nao tem o documento", (c) => {
    const g = minuta.globais(ctxDe(c)) as Record<string, Fn>;
    documentoAtual(c, null);
    c.doc.title = "SEI - 0000005 - Modelo de Ofício";
    g.insertMinutaWatermark(null, "manual");
    igual(
      "minuta: nome pelo titulo da aba (sem listDocumentos): MODELO",
      ancoras(c)[0]?.textContent?.includes("* MODELO DE DOCUMENTO"),
      true,
    );
  });

  await nosDoisEditores("minuta-watermark: insercao direta usa o modo pedido", (c) => {
    const g = minuta.globais(ctxDe(c)) as Record<string, Fn>;
    documentoAtual(c, "Oficio");
    g.insertMinutaWatermark(null, "manual", "modelo");
    igual("mode=modelo: MODELO", ancoras(c)[0]?.textContent?.includes("* MODELO DE DOCUMENTO"), true);
  });

  await nosDoisEditores("minuta-watermark: tema escuro e claro no style persistido", (c) => {
    const g = minuta.globais(ctxDe(c)) as Record<string, Fn>;
    documentoAtual(c, "Minuta X");
    g.insertAutomaticMinutaWatermark();
    const css = corpoDe(c).querySelector('style[data-style="seipro-watermark"]')?.textContent ?? "";
    checar(
      "regras html.dark-mode e tema claro presentes",
      css.includes("html.dark-mode .minutaAncora") && css.includes("background: #e4e4e4"),
    );
  });

  // PR #205: o <style> da marca que sobra sozinho tambem sai
  {
    const { document: d } = parseHTML(
      `<html><body><p><style data-style="seipro-watermark">x</style>&nbsp;</p><p>texto <style data-style="seipro-watermark">y</style></p><p>outro</p></body></html>`,
    );
    igual(
      "removerEstilosOrfaos: sem ancora, tira os <style> da marca e o paragrafo que ficou vazio (o com texto fica)",
      [
        removerEstilosOrfaos(d.body as unknown as ParentNode),
        d.querySelectorAll("style").length,
        [...d.querySelectorAll("p")].map((p) => p.textContent?.trim()),
      ],
      [2, 0, ["texto", "outro"]],
    );
    const { document: d2 } = parseHTML(
      `<html><body><p><span class="minutaAncora">* MINUTA</span></p><p><style data-style="seipro-watermark">x</style></p></body></html>`,
    );
    igual(
      "removerEstilosOrfaos: com ancora no corpo nada sai",
      [removerEstilosOrfaos(d2.body as unknown as ParentNode), d2.querySelectorAll("style").length],
      [0, 1],
    );
  }

  await nosDoisEditores("minuta-watermark: remover a marca leva junto o <style> separado dela", (c) => {
    const g = minuta.globais(ctxDe(c)) as Record<string, Fn>;
    documentoAtual(c, "Minuta de Oficio");
    g.insertAutomaticMinutaWatermark();
    // como o CK5 pode guardar: o <style> num paragrafo proprio, fora do span da ancora
    const st = corpoDe(c).querySelector('style[data-style="seipro-watermark"]') as Element;
    const solto = c.doc.createElement("p");
    corpoDe(c).append(solto);
    solto.append(st);
    if (c.versao === 5) (c.ed as FalsoCk5).instancia().dadosPorRaiz.main = corpoDe(c).innerHTML;
    documentoAtual(c, "Oficio");
    g.insertAutomaticMinutaWatermark();
    igual(
      "deixou de ser minuta: ancora, <style> solto e paragrafo vazio saem",
      [ancoras(c).length, estilos(c), corpoDe(c).querySelectorAll("p").length],
      [0, 0, 1],
    );
  });

  await nosDoisEditores("minuta-watermark: ancora apagada a mao -> o <style> orfao sai depois da mudanca", async (c) => {
    const ctx = ctxDe(c);
    const g = minuta.globais(ctx) as Record<string, Fn>;
    minuta.iniciar?.(ctx);
    documentoAtual(c, "Oficio");
    g.insertMinutaWatermark(null, "manual", "modelo");
    // o usuario apaga so o span (o <style> fica, num paragrafo proprio)
    const st = corpoDe(c).querySelector('style[data-style="seipro-watermark"]') as Element;
    const solto = c.doc.createElement("p");
    corpoDe(c).prepend(solto);
    solto.append(st);
    for (const a of ancoras(c)) a.closest("p")?.remove();
    mudou(c);
    await new Promise((r) => setTimeout(r, 350));
    igual(
      "sem ancora: o <style> e o paragrafo dele saem",
      [estilos(c), corpoDe(c).querySelectorAll("p").length, corpoDe(c).textContent?.includes("texto")],
      [0, 1, true],
    );
    if (c.versao === 5) {
      igual(
        "CK5: estilo de supressao no head segue intacto apos limpar <style> orfao",
        c.doc.head.querySelectorAll(`style[data-style="${ID_ESTILO_EDITOR}"]`).length,
        1,
      );
    }

    g.insertMinutaWatermark(null, "manual", "modelo");
    mudou(c);
    await new Promise((r) => setTimeout(r, 350));
    igual(
      "com a ancora no lugar: nada sai, e o modo MODELO continua",
      [
        ancoras(c).length,
        estilos(c),
        ancoras(c)[0]?.textContent?.includes("* MODELO DE DOCUMENTO"),
        ancoras(c)[0]?.getAttribute("contenteditable"),
      ],
      [1, 1, true, "false"],
    );
  });

  await nosDoisEditores("minuta-watermark: iniciar injeta folha de supressao no head apenas no CK5", (c) => {
    const ctx = ctxDe(c);
    minuta.iniciar?.(ctx);
    const estilosEditor = () => c.doc.head.querySelectorAll(`style[data-style="${ID_ESTILO_EDITOR}"]`);
    if (c.versao === 5) {
      igual("CK5: injeta 1 style de supressao no head", estilosEditor().length, 1);
      const css = estilosEditor()[0]?.textContent ?? "";
      checar(
        "CK5: suprime apenas .ck-editor__editable_inline::after quando ha seipro-watermark",
        css.includes('body:has(style[data-style="seipro-watermark"]) .ck-editor__editable_inline::after') &&
          css.includes("content: none !important; display: none !important;"),
      );
      minuta.iniciar?.(ctx);
      igual("CK5: iniciar de novo nao duplica o style do head", estilosEditor().length, 1);
    } else {
      igual("CK4: nao injeta style de supressao do CK5", estilosEditor().length, 0);
    }
  });

  await nosDoisEditores("minuta-watermark: editor ausente", (c) => {
    const g = minuta.globais(ctxDe(c)) as Record<string, Fn>;
    (c.win as unknown as Record<string, unknown>).CKEDITOR = undefined;
    (c.win as unknown as Record<string, unknown>).INFRA_EDITOR_CONFIG = undefined;
    let erro = "";
    try {
      g.insertAutomaticMinutaWatermark();
      g.insertMinutaWatermark(null, "auto");
      g.getMinutaWatermark(c.doc.createElement("a"));
    } catch (e) {
      erro = String(e);
    }
    igual("sem editor: nao lanca", erro, "");
  });
}
