import { parseHTML } from "linkedom";
import { criarAdaptador } from "../../src/adaptador";
import { CSS_CK4, cssCk5, recurso as frequentes, reordenarCk4, reordenarCk5 } from "../../src/recursos/styles-frequentes";
import type { Contexto } from "../../src/recursos/tipos";
import { CHAVE_USO, LIMITE_FREQUENTES, lerUso, ordenarEstilos, registrarUso } from "../../src/util/estilos-frequentes";
import { criarCk4, criarCk5 } from "../falsos";
import { checar, igual, secao } from "../util";
import { armazemFalso } from "./mini-toolbar";

// biome-ignore lint/suspicious/noExplicitAny: os falsos do CKEditor sao dinamicos
type Qualquer = any;

const CATALOGO = ["Texto_Justificado", "Texto_Centralizado", "Item_Nivel1", "Citacao", "Tabela_Texto"];

/** `Collection` do CK5 reduzida: so o que o recurso usa; conta as remocoes (mexer = remover tudo e readicionar). */
function colecao<T>(itens: T[]) {
  const c = {
    itens: [...itens],
    remocoes: 0,
    get length() {
      return c.itens.length;
    },
    remove(i: number) {
      c.remocoes += 1;
      c.itens.splice(i, 1);
    },
    addMany(novos: T[]) {
      c.itens.push(...novos);
    },
    [Symbol.iterator]() {
      return c.itens[Symbol.iterator]();
    },
  };
  return c;
}

function editorCk5(armazem: Storage) {
  const objetos = CATALOGO.map((nome) => ({ nome }));
  const col = colecao(objetos);
  const ouvintes: Array<{ ev: string; fn: Qualquer; prioridade?: string; de: string }> = [];
  const cmd = {
    on: (ev: string, fn: Qualquer, o?: { priority?: string }) => ouvintes.push({ ev, fn, prioridade: o?.priority, de: "estilo" }),
  };
  const ed: Qualquer = {
    plugins: {
      has: (n: string) => n === "EstiloUI" || n === "EstiloEditing",
      get: (n: string) =>
        n === "EstiloUI"
          ? { estilosPermitidos: col }
          : { getEstilosPermitidos: () => objetos, estilos: Object.fromEntries(CATALOGO.map((n2) => [n2, {}])) },
    },
    commands: { get: (n: string) => (n === "estilo" ? cmd : undefined) },
    model: {
      document: {
        selection: {
          anchor: { root: { rootName: "main" } },
          on: (ev: string, fn: Qualquer, o?: { priority?: string }) => ouvintes.push({ ev, fn, prioridade: o?.priority, de: "selecao" }),
        },
      },
    },
  };
  return { ed, col, ouvintes, armazem };
}

export async function verificarStylesFrequentes(): Promise<void> {
  secao("estilos frequentes: ordem (PR #205)");

  igual("sem uso: nada sobe e a ordem do catalogo fica intacta", ordenarEstilos(CATALOGO, {}), { frequentes: [], outros: CATALOGO });
  igual(
    "com uso: mais usados no topo (empate pelo mais recente) e o resto NA ORDEM DO CATALOGO (nao alfabetica)",
    ordenarEstilos(CATALOGO, { Citacao: { count: 3, last: 1 }, Item_Nivel1: { count: 1, last: 9 }, Tabela_Texto: { count: 1, last: 5 } }),
    { frequentes: ["Citacao", "Item_Nivel1", "Tabela_Texto"], outros: ["Texto_Justificado", "Texto_Centralizado"] },
  );
  const muitos = Array.from({ length: 12 }, (_, i) => `E${i}`);
  igual(
    `limite de ${LIMITE_FREQUENTES} no topo; excedente volta ao seu lugar do catalogo`,
    ordenarEstilos(muitos, Object.fromEntries(muitos.map((n, i) => [n, { count: 20 - i, last: 0 }]))).outros,
    ["E8", "E9", "E10", "E11"],
  );
  igual("repetidos e vazios saem", ordenarEstilos(["A", "", "A", " B "], {}).outros, ["A", "B"]);
  const arm = armazemFalso({ [CHAVE_USO]: '{"A":2,"B":{"count":1,"last":7},"C":"x","D":{"count":0}}' });
  igual("lerUso: aceita o formato antigo {nome: n} e ignora lixo", lerUso(arm), { A: { count: 2, last: 0 }, B: { count: 1, last: 7 } });
  igual("lerUso: JSON invalido conta como vazio", lerUso(armazemFalso({ [CHAVE_USO]: "{" })), {});
  registrarUso("B", arm, 99);
  igual("registrarUso soma e guarda o momento", lerUso(arm).B, { count: 2, last: 99 });

  secao("estilos frequentes: CK5 (colecao do dropdown estilo do SEI 5)");
  {
    const vazio = editorCk5(armazemFalso());
    igual(
      "sem uso: a colecao nao e tocada e o CSS do separador fica vazio",
      [reordenarCk5(vazio.ed, vazio.armazem), vazio.col.remocoes, cssCk5(0)],
      [0, 0, ""],
    );
    const { ed, col, armazem } = editorCk5(armazemFalso());
    registrarUso("Citacao", armazem, 1);
    registrarUso("Citacao", armazem, 2);
    registrarUso("Item_Nivel1", armazem, 3);
    const n = reordenarCk5(ed, armazem);
    igual(
      "com uso: frequentes no topo DA COLECAO (o CK5 recria os itens e o teclado segue a mesma ordem)",
      [n, col.itens.map((e) => e.nome)],
      [2, ["Citacao", "Item_Nivel1", "Texto_Justificado", "Texto_Centralizado", "Tabela_Texto"]],
    );
    const antes = col.remocoes;
    reordenarCk5(ed, armazem);
    checar("ja na ordem: nao mexe de novo", col.remocoes === antes);
    checar(
      "separador so por CSS, depois do N-esimo item, e rotulo 'Mais usados'",
      cssCk5(2).includes("li:nth-child(2)") && cssCk5(2).includes('content: "Mais usados"'),
    );
    armazem.removeItem(CHAVE_USO);
    reordenarCk5(ed, armazem);
    igual(
      "uso apagado: volta a ordem do catalogo",
      col.itens.map((e) => e.nome),
      CATALOGO,
    );
  }

  {
    const f = criarCk5({ secoes: [{ raiz: "main", label: "Corpo do Texto", html: "<p>texto</p>", principal: true }] });
    const armazem = armazemFalso();
    (f.win as Qualquer).localStorage = armazem;
    const { ed, col, ouvintes } = editorCk5(armazem);
    const el = f.elemento("main") as Qualquer;
    Object.assign(f.instancia(), ed);
    el.ckeditorInstance = f.instancia();
    const ctx = (opcoes: Record<string, boolean>): Contexto => ({
      adaptador: criarAdaptador(f.win),
      doc: f.doc,
      win: f.win,
      base: "",
      checkOpcao: () => true,
      verifyOpcao: (nome) => opcoes[nome] ?? false,
    });
    frequentes.iniciar?.(ctx({}));
    checar("opcao estilosfrequentes desligada (padrao): nenhum gancho", ouvintes.length === 0);
    frequentes.iniciar?.(ctx({ estilosfrequentes: true }));
    igual(
      "ligada: conta no execute do comando estilo e reordena na mudanca de selecao, ambos com prioridade low (depois do SEI)",
      ouvintes.map((o) => [o.de, o.ev, o.prioridade]),
      [
        ["estilo", "execute", "low"],
        ["selecao", "change", "low"],
      ],
    );
    frequentes.iniciar?.(ctx({ estilosfrequentes: true }));
    checar("idempotente: iniciar de novo nao duplica ganchos", ouvintes.length === 2);
    const execute = ouvintes[0]?.fn;
    execute({}, ["Tabela_Texto"]);
    execute({}, ["Inexistente"]);
    igual("conta so estilo que existe no catalogo, uma vez por execucao", lerUso(armazem), {
      Tabela_Texto: { count: 1, last: lerUso(armazem).Tabela_Texto?.last },
    });
    ouvintes[1]?.fn();
    checar(
      "mudanca de selecao: Tabela_Texto sobe e o CSS entra na pagina",
      col.itens[0]?.nome === "Tabela_Texto" &&
        (f.doc.getElementById("seipro-estilos-frequentes-css")?.textContent ?? "").includes("nth-child(1)"),
    );
  }

  secao("estilos frequentes: CK4 (painel do stylescombo)");
  {
    const { document: painel } = parseHTML(
      `<html><head></head><body><div id="bloco"><h1 class="cke_panel_grouptitle">Estilos de bloco</h1><ul class="cke_panel_list">${CATALOGO.map(
        (n, i) => `<li id="li${i}" class="cke_panel_listItem"><a title="${n}" href="#">${n}</a></li>`,
      ).join("")}</ul></div></body></html>`,
    );
    const items = Object.fromEntries(CATALOGO.map((n, i) => [n, `li${i}`]));
    const abertos: number[] = [];
    const clicados: string[] = [];
    const combo: Qualquer = {
      _: { list: { _: { items }, element: { $: painel.getElementById("bloco") } } },
      onOpen() {
        abertos.push(1);
      },
      onClick(v: string) {
        clicados.push(v);
      },
    };
    const ordem = () => [...painel.querySelectorAll("ul a")].map((a) => a.getAttribute("title"));
    const arm = armazemFalso();
    igual("sem uso: o painel nao muda", [reordenarCk4(combo, arm), ordem()], [0, CATALOGO]);
    registrarUso("Tabela_Texto", arm);
    reordenarCk4(combo, arm);
    igual("com uso: o <li> sobe; os <a> (que o CK4 percorre no teclado) ficam na mesma ordem da lista", ordem(), [
      "Tabela_Texto",
      "Texto_Justificado",
      "Texto_Centralizado",
      "Item_Nivel1",
      "Citacao",
    ]);
    checar(
      "marca o ultimo frequente (borda) e poe o CSS no documento do painel",
      painel.getElementById("li4")?.classList.contains("spro-estilo-frequente-ultimo") === true &&
        painel.getElementById("seipro-estilos-frequentes-css")?.textContent === CSS_CK4,
    );

    const f = criarCk4({ secoes: [{ nome: "txaEditor_1", titulo: "Corpo do Texto", html: "<p>t</p>" }] });
    const armazem = armazemFalso();
    (f.win as Qualquer).localStorage = armazem;
    (f.instancia("txaEditor_1") as Qualquer).ui = { get: (n: string) => (n === "Styles" ? combo : null) };
    // painel novo, na ordem do catalogo
    const ul = painel.querySelector("ul") as Element;
    for (const id of Object.values(items)) ul.appendChild(painel.getElementById(id) as Element);
    const ctx: Contexto = {
      adaptador: criarAdaptador(f.win),
      doc: f.doc,
      win: f.win,
      base: "",
      checkOpcao: () => true,
      verifyOpcao: (n) => n === "estilosfrequentes",
    };
    frequentes.iniciar?.(ctx);
    frequentes.iniciar?.(ctx);
    combo.onClick("Citacao");
    igual("onClick do combo: chama o original e conta um uso", [clicados, lerUso(armazem).Citacao?.count], [["Citacao"], 1]);
    combo.onOpen();
    igual("onOpen do combo: chama o original e reordena", [abertos.length, ordem()[0]], [1, "Citacao"]);
  }
}
